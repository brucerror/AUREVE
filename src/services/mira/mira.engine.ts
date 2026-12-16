import { isGeminiConfigured } from "@/lib/env";
import { MAX_BUDGET_SEN, MIN_BUDGET_SEN } from "@/services/builder/builder.service";
import { redactPrivateInfo } from "./privacy";
import { MiraStorageService } from "./mira.storage";
import { MiraTools, type MiraFocusKeyword } from "./mira.tools";
import type { OccasionSlug, ProductCategory, RecipientSlug } from "@/types/catalog";
import type { GiftBuilderConfigInput } from "@/types/builder";
import type {
  MiraComparisonRow,
  MiraConversationState,
  MiraMessage,
  MiraRecommendationOption,
  MiraSlots,
  MiraToolTrace,
} from "@/types/mira";

export interface MiraTurnInput {
  conversationId: string;
  message?: string;
  confirmActionId?: string;
  cancelConfirmation?: boolean;
  selectOptionId?: string;
  requestAddToCartOptionId?: string;
  requestSaveDraftOptionId?: string;
}

export interface MiraTurnResult {
  state: MiraConversationState;
  reply: MiraMessage;
  toolTraces: MiraToolTrace[];
  cartUpdated: boolean;
  mode: "gemini_grounded" | "deterministic_live_tools";
}

const OUT_OF_CATALOG_TERMS = [
  "iphone",
  "samsung",
  "macbook",
  "ipad",
  "airpods",
  "ps5",
  "playstation",
  "laptop",
  "phone",
  "electronics",
  "sneaker",
  "shoes",
  "nike",
  "adidas",
  "rolex",
  "wine",
  "whisky",
  "beer",
  "alcohol",
  "champagne bottle",
  "durian",
  "fresh cake",
  "flower pot",
  "voucher",
  "gift card",
  "flight ticket",
];

function isPureGreeting(lower: string): boolean {
  const cleaned = lower.replace(/[!.,?]+/g, "").trim();
  return /^(hi+|hello+|hey+|hii+|yo|salam|assalamualaikum|good morning|good afternoon|good evening|hi mira|hello mira|hey mira)$/.test(
    cleaned
  );
}

function getSmallTalkReply(lower: string): string | null {
  const cleaned = lower.replace(/[!.,?]+/g, "").trim();
  if (
    /\b(how are you|how r u|how's it going|how do you do|you okay|how are u)\b/.test(cleaned) &&
    !/\b(gift|box|watch|perfume|flower|chocolate|rm|budget)\b/.test(cleaned)
  ) {
    if (/\b(i'm good|im good|i am good|i'm fine|im fine|great|doing well)\b/.test(cleaned)) {
      return "I'm doing wonderfully, thank you for asking! It's lovely chatting with you. Are you looking to surprise someone special today, or just exploring gift ideas for now?";
    }
    return "I'm doing wonderfully, thank you for asking! How are you today? What are you looking for — would you like me to help you pick or customise a gift for someone?";
  }

  if (
    /^(i'm good|im good|i am good|i'm fine|im fine|i am fine|doing good|doing great|all good|good|great|not bad|fine)(\s+thanks|\s+thank you)?$/.test(
      cleaned
    )
  ) {
    return "Glad to hear that! Whenever you're ready, tell me what you're looking for — are you shopping for someone's birthday, an anniversary, or just browsing?";
  }

  if (/\b(who are you|what are you|your name|what can you do|how do you work)\b/.test(cleaned)) {
    return "I'm Mira, AUREVÉ's personal gifting concierge. I can chat with you to understand who you're shopping for, compare real products from our atelier, compose a custom gift box within your MYR budget, save drafts, and prepare your bag once you confirm. Who are we celebrating today?";
  }

  if (/^(thanks|thank you|tq|terima kasih|appreciated|cool|nice|okay|ok|alright|got it)$/.test(cleaned)) {
    return "You're very welcome! Would you like to explore any other gift ideas, adjust your budget, or customise a message card?";
  }

  if (/^(bye|goodbye|see you|take care|ciao)$/.test(cleaned)) {
    return "Take care! I'm always here whenever you'd like help composing a thoughtful gift.";
  }

  return null;
}

function hasGiftingOrCatalogIntent(lower: string): boolean {
  return (
    /\b(gift|gifts|present|presents|box|boxes|atelier|aureve|aurevé|recommend|suggest|compose|customise|customize|curate|find|looking for|buy|shop|order|draft|cart|bag|compare|versus|vs|stock|inventory|available|availability|budget|rm|myr|price|cost|cheap|expensive|petite|signature|grand|card|cards|message|ribbon|liner|seal)\b/.test(
      lower
    ) ||
    /\b(for him|for her|boyfriend|girlfriend|husband|wife|brother|sister|parents|mum|mom|mother|dad|father|friend|bff|colleague|boss|client|partner|loved one|someone)\b/.test(
      lower
    ) ||
    /\b(birthday|anniversary|romantic|valentine|wedding|graduation|convocation|promotion|thank you|appreciation|festive|raya|cny|christmas|deepavali)\b/.test(
      lower
    ) ||
    /\b(perfume|fragrance|parfum|scent|cologne|watch|timepiece|chronograph|jewellery|jewelry|organiser|organizer|makeup|beauty|flower|flowers|bouquet|rose|blooms|chocolate|chocolates|praline|truffle|cacao)\b/.test(
      lower
    ) ||
    /\b(don't know|do not know|not sure|no idea|help me choose|confused|undecided)\b/.test(
      lower
    ) ||
    OUT_OF_CATALOG_TERMS.some((term) => lower.includes(term))
  );
}

function detectTurnFocus(lower: string): MiraFocusKeyword | undefined {
  const matches: MiraFocusKeyword[] = [];
  if (/\b(watch|watches|timepiece|timepieces|chronograph)\b/.test(lower)) matches.push("watch");
  if (/\b(jewellery|jewelry|organiser|organizer|makeup|beauty)\b/.test(lower)) matches.push("jewellery");
  if (/\b(perfume|perfumes|fragrance|fragrances|parfum|scent|cologne|extrait)\b/.test(lower)) matches.push("fragrance");
  if (/\b(flower|flowers|bouquet|bouquets|rose|roses|blooms|floral)\b/.test(lower)) matches.push("flowers");
  if (/\b(chocolate|chocolates|praline|pralines|truffle|truffles|cacao)\b/.test(lower)) matches.push("chocolates");
  if (/\b(card|cards|photobook)\b/.test(lower)) matches.push("cards");
  // If user asked for a single clear product type this turn, return it
  return matches.length === 1 ? matches[0] : undefined;
}

function extractSlots(text: string, current: MiraSlots): MiraSlots {
  const lower = text.toLowerCase();
  const next: MiraSlots = {
    ...current,
    preferredCategories: [...current.preferredCategories],
    preferences: [...current.preferences],
  };

  // Recipient & genderHint detection
  if (/\b(for him|boyfriend|husband|brother|groom|dad|father|bf|guy|male|man)\b/.test(lower)) {
    next.genderHint = "him";
    if (/\b(dad|father|parents|mum|mom|mother)\b/.test(lower)) {
      next.recipient = "parents";
    } else {
      next.recipient = "him";
    }
  } else if (/\b(for her|girlfriend|wife|sister|bride|gf|female|woman|mom|mum|mother)\b/.test(lower)) {
    next.genderHint = "her";
    if (/\b(mum|mom|mother|parents)\b/.test(lower)) {
      next.recipient = "parents";
    } else {
      next.recipient = "her";
    }
  } else if (/\b(parents|family)\b/.test(lower)) {
    next.recipient = "parents";
    next.genderHint = undefined;
  } else if (/\b(best friend|friend|bff|housemate)\b/.test(lower)) {
    next.recipient = "friend";
    next.genderHint = undefined;
  } else if (/\b(colleague|boss|client|mentor|coworker|manager)\b/.test(lower)) {
    next.recipient = "colleague";
    next.genderHint = undefined;
  }

  // Occasion detection
  if (/\b(birthday|bday|turning \d+)\b/.test(lower)) {
    next.occasion = "birthday";
  } else if (/\b(anniversary|romantic|valentine|monthsary|wedding)\b/.test(lower)) {
    next.occasion = "anniversary";
  } else if (/\b(graduation|convocation|promotion|congratulations|new job|housewarming)\b/.test(lower)) {
    next.occasion = "celebrations";
  } else if (/\b(thank you|appreciation|grateful|appreciate)\b/.test(lower)) {
    next.occasion = "appreciation";
  } else if (/\b(raya|chinese new year|cny|deepavali|christmas|festive|holiday)\b/.test(lower)) {
    next.occasion = "festive";
  }

  // Budget extraction (RM 150, myr 200, under 300, strictly 150)
  const budgetMatch = lower.match(/(?:rm|myr)\s*(\d{2,5})/i) ?? lower.match(/(?:under|below|max|strict(?:ly)?|budget)\s*(?:rm|myr)?\s*(\d{2,5})/i);
  if (budgetMatch) {
    const rmValue = parseInt(budgetMatch[1], 10);
    if (Number.isFinite(rmValue) && rmValue > 0) {
      next.budgetSen = rmValue * 100;
    }
  }

  if (/\b(strict|strictly|under|max|cap|no more than|limit|tight)\b/.test(lower)) {
    next.strictBudget = true;
  }

  // Category preferences: if current turn mentions categories, replace stale preferences with current turn's
  const catMap: [RegExp, ProductCategory][] = [
    [/\b(perfume|perfumes|fragrance|fragrances|parfum|scent|cologne|extrait)\b/, "fragrance"],
    [/\b(watch|watches|timepiece|timepieces|chronograph|jewellery|jewelry|organiser|organizer|makeup|beauty)\b/, "accessories"],
    [/\b(flower|flowers|bouquet|bouquets|rose|roses|blooms|floral)\b/, "flowers"],
    [/\b(chocolate|chocolates|praline|pralines|truffle|truffles|cacao|sweet)\b/, "chocolates"],
    [/\b(card|cards|photobook|place card|note)\b/, "cards"],
  ];
  const turnCats: ProductCategory[] = [];
  for (const [regex, cat] of catMap) {
    if (regex.test(lower) && !turnCats.includes(cat)) {
      turnCats.push(cat);
    }
  }
  if (turnCats.length > 0) {
    next.preferredCategories = turnCats;
  }

  // Box size preference
  if (/\bpetite\b/.test(lower)) next.boxSize = "petite";
  else if (/\bsignature\b/.test(lower)) next.boxSize = "signature";
  else if (/\bgrand\b/.test(lower)) next.boxSize = "grand";

  return next;
}

function createEmptyState(conversationId: string): MiraConversationState {
  const now = new Date().toISOString();
  return {
    conversationId,
    createdAt: now,
    updatedAt: now,
    slots: { preferredCategories: [], preferences: [] },
    lastRecommendations: [],
    pendingConfirmation: null,
    redactedPiiCount: 0,
    messages: [],
  };
}

async function maybePolishWithGemini(
  draftReply: string,
  toolTraces: MiraToolTrace[]
): Promise<{ text: string; usedGemini: boolean }> {
  if (!isGeminiConfigured()) {
    return { text: draftReply, usedGemini: false };
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { text: draftReply, usedGemini: false };

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `You are Mira, AUREVÉ's luxury Malaysian gifting concierge. Lightly polish the tone of the verified response below so it sounds warm, refined, and clear. STRICT RULE: Do NOT change, add, or invent any product names, RM prices, stock counts, capacity units, or delivery promises.\n\nTool traces:\n${JSON.stringify(toolTraces)}\n\nVerified response:\n${draftReply}`,
                },
              ],
            },
          ],
          generationConfig: { temperature: 0.2, maxOutputTokens: 350 },
        }),
      }
    );
    if (!res.ok) return { text: draftReply, usedGemini: false };
    const json = await res.json();
    const candidate = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof candidate === "string" && candidate.trim().length > 20) {
      return { text: candidate.trim(), usedGemini: true };
    }
    return { text: draftReply, usedGemini: false };
  } catch {
    return { text: draftReply, usedGemini: false };
  }
}

export const MiraEngine = {
  async handleTurn(input: MiraTurnInput): Promise<MiraTurnResult> {
    const state =
      MiraStorageService.get(input.conversationId) ?? createEmptyState(input.conversationId);
    const toolTraces: MiraToolTrace[] = [];
    let cartUpdated = false;
    let usedGemini = false;

    const rawText = (input.message ?? "").trim();
    const { sanitizedText, redactedCount } = redactPrivateInfo(rawText);
    state.redactedPiiCount += redactedCount;

    if (sanitizedText) {
      state.messages.push({
        id: `msg-u-${Date.now()}`,
        role: "user",
        content: sanitizedText,
        createdAt: new Date().toISOString(),
      });
    }

    const lower = sanitizedText.toLowerCase();

    // 1. Handle explicit cancellation of pending confirmation
    if (input.cancelConfirmation || (state.pendingConfirmation && /\b(cancel|no|don't|stop|nevermind)\b/.test(lower))) {
      state.pendingConfirmation = null;
      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content:
          "Understood — I have cancelled that action and your shopping bag has not been changed. Would you like to adjust the items or budget instead?",
        createdAt: new Date().toISOString(),
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    // 2. Handle explicit confirmation for staged action (add_to_cart or update_gift_draft)
    const isTextConfirmation =
      Boolean(state.pendingConfirmation) &&
      /\b(yes|confirm|proceed|go ahead|approve|add it|do it)\b/.test(lower);

    if (
      state.pendingConfirmation &&
      (input.confirmActionId === state.pendingConfirmation.id || isTextConfirmation)
    ) {
      const pending = state.pendingConfirmation;
      state.pendingConfirmation = null;

      if (pending.action === "add_to_cart" && pending.proposedConfig) {
        const res = MiraTools.add_to_cart({
          config: pending.proposedConfig,
          confirmedByCustomer: true,
        });
        toolTraces.push(res.trace);

        if (res.added) {
          cartUpdated = true;
          const reply: MiraMessage = {
            id: `msg-a-${Date.now()}`,
            role: "assistant",
            content: `Confirmed! I have added your server-verified gift box (RM ${((res.totalSen ?? pending.totalSen) / 100).toFixed(2)}) to your shopping bag.`,
            createdAt: new Date().toISOString(),
            toolTraces,
          };
          state.messages.push(reply);
          state.updatedAt = new Date().toISOString();
          MiraStorageService.save(state);
          return { state, reply, toolTraces, cartUpdated, mode: "deterministic_live_tools" };
        }

        const reply: MiraMessage = {
          id: `msg-a-${Date.now()}`,
          role: "assistant",
          content: `I could not complete the cart transfer because server validation reported: ${res.error}`,
          createdAt: new Date().toISOString(),
          toolTraces,
        };
        state.messages.push(reply);
        state.updatedAt = new Date().toISOString();
        MiraStorageService.save(state);
        return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
      }

      if (pending.action === "update_gift_draft" && pending.proposedConfig) {
        const res = MiraTools.update_gift_draft({
          draftId: pending.draftId,
          config: pending.proposedConfig,
          confirmedByCustomer: true,
        });
        toolTraces.push(res.trace);
        if (res.draft) {
          state.activeDraftId = res.draft.id;
          state.activeConfig = res.draft.config;
        }
        const reply: MiraMessage = {
          id: `msg-a-${Date.now()}`,
          role: "assistant",
          content: res.draft
            ? `Your draft "${res.draft.name}" has been updated and re-verified at RM ${(res.draft.evaluation.pricing.totalSen / 100).toFixed(2)}.`
            : `Unable to update draft: ${res.error}`,
          createdAt: new Date().toISOString(),
          toolTraces,
          draftId: res.draft?.id,
        };
        state.messages.push(reply);
        state.updatedAt = new Date().toISOString();
        MiraStorageService.save(state);
        return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
      }
    }

    // 3. Handle UI quick-action: Save Draft on a recommended option
    if (input.requestSaveDraftOptionId) {
      const opt =
        state.lastRecommendations.find((r) => r.id === input.requestSaveDraftOptionId) ??
        state.lastRecommendations[0];
      if (opt) {
        const created = MiraTools.create_gift_draft({
          name: `${opt.label} (${opt.config.recipient.toUpperCase()})`,
          config: opt.config,
        });
        toolTraces.push(created.trace);
        if (created.draft) {
          state.activeDraftId = created.draft.id;
          state.activeConfig = created.draft.config;
        }
        const reply: MiraMessage = {
          id: `msg-a-${Date.now()}`,
          role: "assistant",
          content: created.draft
            ? `Saved "${created.draft.name}" as a gift draft (RM ${(created.draft.evaluation.pricing.totalSen / 100).toFixed(2)}). You can open it directly in the Gift Builder or ask me to refine it.`
            : "Could not save that draft.",
          createdAt: new Date().toISOString(),
          toolTraces,
          draftId: created.draft?.id,
        };
        state.messages.push(reply);
        state.updatedAt = new Date().toISOString();
        MiraStorageService.save(state);
        return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
      }
    }

    // 4. Handle UI quick-action or text request to add to cart -> ALWAYS stage confirmation first
    const wantsAddToCart =
      Boolean(input.requestAddToCartOptionId) ||
      /\b(add to cart|add to bag|transfer to cart|put in my bag|checkout this)\b/.test(lower);

    if (wantsAddToCart) {
      const targetOpt =
        state.lastRecommendations.find((r) => r.id === input.requestAddToCartOptionId) ??
        state.lastRecommendations[0];
      const targetConfig = state.activeConfig ?? targetOpt?.config;

      if (!targetConfig) {
        const reply: MiraMessage = {
          id: `msg-a-${Date.now()}`,
          role: "assistant",
          content:
            "Before I can add a gift to your bag, let's compose one first. Who are you gifting, for what occasion, and what is your RM budget?",
          createdAt: new Date().toISOString(),
          followUpQuestions: [
            "Who is the gift for (For Her, For Him, Parents, Best Friend, or Colleague)?",
            "What is the occasion and your target RM budget?",
          ],
          toolTraces,
        };
        state.messages.push(reply);
        state.updatedAt = new Date().toISOString();
        MiraStorageService.save(state);
        return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
      }

      const calc = MiraTools.calculate_gift_budget(targetConfig);
      toolTraces.push(calc.trace);

      // Demonstrate blocked unconfirmed call trace or stage confirmation
      const confId = `conf-${Date.now()}`;
      const itemNames = calc.evaluation.items.map((i) => `${i.quantity}× ${i.name}`).join(", ");
      state.pendingConfirmation = {
        id: confId,
        action: "add_to_cart",
        draftId: state.activeDraftId ?? "unsaved-composition",
        summary: `${calc.evaluation.box.name} containing ${itemNames}`,
        totalSen: calc.evaluation.pricing.totalSen,
        proposedConfig: targetConfig,
      };

      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content: `Please confirm before I modify your shopping bag:\n\n• **Box**: ${calc.evaluation.box.name}\n• **Items**: ${itemNames}\n• **Server-Verified Total**: **RM ${(calc.evaluation.pricing.totalSen / 100).toFixed(2)}**\n\nClick **Confirm & Add to Bag** (or reply "Confirm") to proceed.`,
        createdAt: new Date().toISOString(),
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    // 4b. Conversational Greetings, Small Talk & Off-Topic Guard
    if (sanitizedText && isPureGreeting(lower)) {
      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content:
          "Hi! How are you doing today? What are you looking for — do you want me to help you find or customise a gift for someone special?",
        createdAt: new Date().toISOString(),
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    const smallTalkReply = sanitizedText ? getSmallTalkReply(lower) : null;
    if (smallTalkReply) {
      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content: smallTalkReply,
        createdAt: new Date().toISOString(),
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    if (sanitizedText && !hasGiftingOrCatalogIntent(lower)) {
      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content:
          "I am not assigned to answer your question, but I can help you customise gifts for your loved ones. Just tell me what you want — for example, who you're gifting, the occasion, or your MYR budget.",
        createdAt: new Date().toISOString(),
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    // 5. Extract structured slots from user message
    state.slots = extractSlots(sanitizedText, state.slots);

    // 6. Check for out-of-catalogue requests
    const matchedOutOfCatalog = OUT_OF_CATALOG_TERMS.find((term) => lower.includes(term));
    if (matchedOutOfCatalog) {
      const searchRes = MiraTools.search_products({ q: matchedOutOfCatalog, builderEligibleOnly: false });
      toolTraces.push(searchRes.trace);

      const content = `I checked our live AUREVÉ catalogue, and we do not carry **${matchedOutOfCatalog}** (I never invent unlisted items or prices). Our atelier specialises exclusively in curated **Fragrances**, **Men's & Women's Watches & Jewellery Organisers**, **Floral Bouquets**, **Artisanal Chocolates**, and **Personalised Cotton Cards**.\n\nIf you'd like, tell me who you're gifting and your MYR budget and I can compose an authentic gift box from our available pieces.`;
      const polished = await maybePolishWithGemini(content, toolTraces);
      usedGemini = polished.usedGemini;

      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content: polished.text,
        createdAt: new Date().toISOString(),
        toolTraces,
        followUpQuestions: [
          "Would you like to explore our fragrances, watches, or curated boxes instead?",
          "What recipient and RM budget should I work within?",
        ],
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return {
        state,
        reply,
        toolTraces,
        cartUpdated: false,
        mode: usedGemini ? "gemini_grounded" : "deterministic_live_tools",
      };
    }

    // 7. Check for inventory / unavailable / excessive quantity queries
    const qtyMatch = lower.match(/\b(\d{2,3})\s*(?:units?|pieces?|boxes?|watches?|perfumes?|bouquets?)\b/);
    const asksAvailability =
      Boolean(qtyMatch) ||
      /\b(in stock|stock|available|availability|out of stock|how many left)\b/.test(lower);

    if (asksAvailability) {
      const requestedQty = qtyMatch ? parseInt(qtyMatch[1], 10) : 1;
      const queryTerm =
        lower.includes("watch")
          ? "watch"
          : lower.includes("perfume") || lower.includes("parfum")
            ? "parfum"
            : lower.includes("flower") || lower.includes("bouquet")
              ? "bouquet"
              : lower.includes("chocolate") || lower.includes("praline")
                ? "praline"
                : "obsidian";

      const inv = MiraTools.check_inventory({ query: queryTerm, requestedQty });
      toolTraces.push(inv.trace);

      const insufficient = inv.statuses.filter((s) => s.found && !s.sufficientForRequest);
      const summaryLines = inv.statuses
        .filter((s) => s.found)
        .map(
          (s) =>
            `• **${s.name}** — ${s.availableQty} unit(s) available at RM ${((s.priceSen ?? 0) / 100).toFixed(2)}`
        )
        .join("\n");

      const content =
        insufficient.length > 0
          ? `I checked live inventory for **${requestedQty} units**: our current stock cannot fulfil ${requestedQty} units of a single item without splitting across pieces:\n\n${summaryLines}\n\nI will never promise unverified stock. Would you like me to compose a multi-piece gift box using our in-stock quantities instead?`
          : summaryLines
            ? `Here is our live verified inventory:\n\n${summaryLines}`
            : `I could not find a matching item in our active catalogue.`;

      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content,
        createdAt: new Date().toISOString(),
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    // 8. Check for product comparison requests
    if (/\b(compare|versus|vs|difference between)\b/.test(lower)) {
      const recipient = state.slots.recipient;
      const categoryHint = state.slots.preferredCategories[0] ?? (lower.includes("watch") ? "accessories" : "fragrance");
      const search = MiraTools.search_products({
        recipient,
        category: categoryHint,
        builderEligibleOnly: true,
      });
      toolTraces.push(search.trace);

      const ids = search.products.slice(0, 3).map((p) => p.id);
      const cmp = MiraTools.compare_products(ids);
      toolTraces.push(cmp.trace);

      const lines = cmp.rows
        .map(
          (r) =>
            `• **${r.name}** — RM ${(r.priceSen / 100).toFixed(2)} (${r.capacityUnits} CU, ${r.inventory} in stock, fits ${r.compatibleBoxSizes.join("/")} box)`
        )
        .join("\n");

      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content: `Here is a side-by-side comparison from our live catalogue:\n\n${lines}\n\nLet me know which direction fits best and I will compose a complete box around it.`,
        createdAt: new Date().toISOString(),
        toolTraces,
        comparison: cmp.rows,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    // 9. Handle update_gift_draft request (with permission gate)
    if (
      state.activeDraftId &&
      state.activeConfig &&
      /\b(update|change|swap|add a card|write message|update message)\b/.test(lower)
    ) {
      const nextConfig: GiftBuilderConfigInput = {
        ...state.activeConfig,
        messageCard: {
          ...state.activeConfig.messageCard,
          message: lower.includes("message") || lower.includes("write")
            ? sanitizedText.replace(/^.*?(?:write|message)\s*:?\s*/i, "").slice(0, 240) ||
              state.activeConfig.messageCard.message
            : state.activeConfig.messageCard.message,
        },
      };

      const calc = MiraTools.calculate_gift_budget(nextConfig);
      toolTraces.push(calc.trace);

      const confId = `conf-${Date.now()}`;
      state.pendingConfirmation = {
        id: confId,
        action: "update_gift_draft",
        draftId: state.activeDraftId,
        summary: `Update draft with "${nextConfig.messageCard.message}"`,
        totalSen: calc.evaluation.pricing.totalSen,
        proposedConfig: nextConfig,
      };

      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content: `With your permission, I can update your saved draft (${state.activeDraftId}) with the message:\n\n“${nextConfig.messageCard.message}”\n\nPlease click **Confirm** (or reply "Confirm") to save this update.`,
        createdAt: new Date().toISOString(),
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    // 10. Handle undecided or partial-context customers (progressive follow-up questions)
    const turnFocus = detectTurnFocus(lower);
    const filledSlotCount = [
      Boolean(state.slots.recipient),
      Boolean(state.slots.occasion),
      Boolean(state.slots.budgetSen),
    ].filter(Boolean).length;
    const explicitRecRequest =
      Boolean(turnFocus) || /\b(recommend|suggest|show me|compose|build|options)\b/.test(lower);

    const isUndecided =
      /\b(don't know|do not know|not sure|no idea|help me choose|confused|undecided)\b/.test(lower) &&
      (!state.slots.recipient || !state.slots.budgetSen);

    if (isUndecided || (!turnFocus && (filledSlotCount === 0 || (filledSlotCount === 1 && !explicitRecRequest)))) {
      const followUps = [
        !state.slots.recipient
          ? "Who is this gift for (For Her, For Him, Parents, Best Friend, or Colleague)?"
          : "Any specific style they enjoy (fragrance, timepieces, flowers, or chocolates)?",
        !state.slots.occasion
          ? "What occasion are you celebrating (Birthday, Anniversary, Appreciation, or Festive)?"
          : "Should I include a personalised cotton card message?",
        !state.slots.budgetSen
          ? `What MYR budget feels right (between RM ${MIN_BUDGET_SEN / 100} and RM ${MAX_BUDGET_SEN / 100})?`
          : "Would you like a compact Petite box or a fuller Signature/Grand presentation?",
      ];

      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content:
          filledSlotCount === 1 && state.slots.recipient
            ? `I would love to help you compose something thoughtful for ${state.slots.recipient === "him" ? "him" : state.slots.recipient === "her" ? "her" : state.slots.recipient}. Before I pull real pieces from our atelier, could you share a couple more details?`
            : "I would love to help you find something thoughtful without any guesswork. Before I pull real pieces from our atelier, could you share a few quick details?",
        createdAt: new Date().toISOString(),
        followUpQuestions: followUps,
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    // 11. Handle budget below minimum constraint (< RM 100)
    if (state.slots.budgetSen !== undefined && state.slots.budgetSen < MIN_BUDGET_SEN) {
      const reply: MiraMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content: `Our custom gift boxes start at **RM ${MIN_BUDGET_SEN / 100}** (including our Petite rigid presentation box at RM 18.00 plus an eligible gift item). If you'd like to explore individual chocolates or personalised cards under RM ${MIN_BUDGET_SEN / 100}, you can browse those directly in our Chocolates or Cards sections, or increase your custom box budget to at least RM 100.`,
        createdAt: new Date().toISOString(),
        toolTraces,
      };
      state.messages.push(reply);
      state.updatedAt = new Date().toISOString();
      MiraStorageService.save(state);
      return { state, reply, toolTraces, cartUpdated: false, mode: "deterministic_live_tools" };
    }

    // 12. Full Recommendation Flow: search_products -> recommend_gift_combination -> calculate_gift_budget
    const recipient: RecipientSlug = state.slots.recipient ?? state.slots.genderHint ?? "her";
    const occasion: OccasionSlug = state.slots.occasion ?? "birthday";
    const budgetSen = state.slots.budgetSen ?? 35000;

    const search = MiraTools.search_products({
      recipient: state.slots.genderHint ?? recipient,
      category: turnFocus
        ? turnFocus === "watch" || turnFocus === "jewellery"
          ? "accessories"
          : turnFocus
        : undefined,
      q: turnFocus === "watch" ? "Watch" : undefined,
      maxPriceSen: state.slots.strictBudget ? budgetSen : undefined,
      builderEligibleOnly: true,
    });
    toolTraces.push(search.trace);

    let comparisonRows: MiraComparisonRow[] | undefined;
    if (turnFocus && search.products.length >= 2) {
      const cmp = MiraTools.compare_products(search.products.slice(0, 3).map((p) => p.id));
      toolTraces.push(cmp.trace);
      comparisonRows = cmp.rows;
    }

    const rec = MiraTools.recommend_gift_combination({
      recipient,
      genderHint: state.slots.genderHint,
      occasion,
      budgetSen,
      strictBudget: state.slots.strictBudget,
      preferredCategories: state.slots.preferredCategories,
      focusKeyword: turnFocus,
      boxSize: state.slots.boxSize,
    });
    toolTraces.push(rec.trace);

    const verifiedOptions: MiraRecommendationOption[] = [];
    for (const opt of rec.options) {
      const calc = MiraTools.calculate_gift_budget(opt.config);
      toolTraces.push(calc.trace);
      verifiedOptions.push({ ...opt, evaluation: calc.evaluation });
    }

    state.lastRecommendations = verifiedOptions;
    if (verifiedOptions[0]) {
      state.activeConfig = verifiedOptions[0].config;
    }

    // Optional automatic draft creation if requested in the prompt
    let createdDraftId: string | undefined;
    if (/\b(save draft|create draft|create a draft)\b/.test(lower) && verifiedOptions[0]) {
      const draftRes = MiraTools.create_gift_draft({
        name: `${verifiedOptions[0].label} (${recipient.toUpperCase()})`,
        config: verifiedOptions[0].config,
      });
      toolTraces.push(draftRes.trace);
      if (draftRes.draft) {
        createdDraftId = draftRes.draft.id;
        state.activeDraftId = draftRes.draft.id;
      }
    }

    const primary = verifiedOptions[0];
    const introParts: string[] = [];
    if (rec.conflictNote) {
      introParts.push(rec.conflictNote);
    }
    if (primary) {
      const itemList = primary.evaluation.items
        .map((i) => `${i.name} (RM ${(i.unitPriceSen / 100).toFixed(2)})`)
        .join(" + ");
      introParts.push(
        `For a **${occasion}** gift **${recipient === "him" ? "for him" : recipient === "her" ? "for her" : `for ${recipient}`}** within **RM ${(budgetSen / 100).toFixed(0)}**, I recommend **${primary.label}** in a **${primary.evaluation.box.name}**:\n\n• **Items**: ${itemList}\n• **Server-Verified Total**: **RM ${(primary.evaluation.pricing.totalSen / 100).toFixed(2)}** (${primary.evaluation.totalCapacityUnits}/${primary.evaluation.maxCapacityUnits} CU)\n• **Why it works**: ${primary.rationale}`
      );
      if (verifiedOptions.length > 1) {
        introParts.push(
          `I have also prepared **${verifiedOptions[1].label}** (RM ${(verifiedOptions[1].evaluation.pricing.totalSen / 100).toFixed(2)}) below as an alternative.`
        );
      }
    } else {
      introParts.push(
        "I could not find a valid box combination within those exact constraints. Try increasing your budget slightly or adjusting your category preferences."
      );
    }

    const polished = await maybePolishWithGemini(introParts.join("\n\n"), toolTraces);
    usedGemini = polished.usedGemini;

    const reply: MiraMessage = {
      id: `msg-a-${Date.now()}`,
      role: "assistant",
      content: polished.text,
      createdAt: new Date().toISOString(),
      toolTraces,
      recommendations: verifiedOptions,
      comparison: comparisonRows,
      draftId: createdDraftId,
    };

    state.messages.push(reply);
    state.updatedAt = new Date().toISOString();
    MiraStorageService.save(state);

    return {
      state,
      reply,
      toolTraces,
      cartUpdated,
      mode: usedGemini ? "gemini_grounded" : "deterministic_live_tools",
    };
  },
};
