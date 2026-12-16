import { CatalogService } from "@/services/catalog/catalog.service";
import {
  BOX_TIER_SPECS,
  BuilderService,
  MIN_BUDGET_SEN,
} from "@/services/builder/builder.service";
import { BuilderStorageService } from "@/services/builder/storage.service";
import type { BoxSizeCode, CatalogProduct, OccasionSlug, ProductCategory, RecipientSlug } from "@/types/catalog";
import type { GiftBuilderConfigInput, SavedGiftDraft } from "@/types/builder";
import type { MiraComparisonRow, MiraRecommendationOption, MiraToolTrace } from "@/types/mira";

export interface SearchProductsArgs {
  q?: string;
  category?: ProductCategory;
  recipient?: RecipientSlug;
  maxPriceSen?: number;
  builderEligibleOnly?: boolean;
  inStockOnly?: boolean;
}

export interface CheckInventoryArgs {
  productIds?: string[];
  query?: string;
  requestedQty?: number;
}

export type MiraFocusKeyword =
  | "watch"
  | "jewellery"
  | "fragrance"
  | "flowers"
  | "chocolates"
  | "cards";

export interface RecommendCombinationArgs {
  recipient: RecipientSlug;
  genderHint?: "her" | "him";
  occasion: OccasionSlug;
  budgetSen?: number;
  strictBudget?: boolean;
  preferredCategories?: ProductCategory[];
  focusKeyword?: MiraFocusKeyword;
  boxSize?: BoxSizeCode;
  message?: string;
}

export interface CreateGiftDraftArgs {
  name?: string;
  config: GiftBuilderConfigInput;
}

export interface UpdateGiftDraftArgs {
  draftId: string;
  name?: string;
  config: GiftBuilderConfigInput;
  confirmedByCustomer: boolean;
}

export interface AddToCartArgs {
  config: GiftBuilderConfigInput;
  confirmedByCustomer: boolean;
}

function buildValidConfig(
  recipient: RecipientSlug,
  occasion: OccasionSlug,
  budgetSen: number,
  boxSize: BoxSizeCode,
  products: CatalogProduct[],
  message?: string
): GiftBuilderConfigInput {
  return {
    recipient,
    occasion,
    budgetSen: Math.max(MIN_BUDGET_SEN, budgetSen),
    boxSize,
    items: products.map((p) => ({ productId: p.id, quantity: 1 })),
    packaging: {
      ribbonId: recipient === "her" ? "crimson-velvet" : "champagne-satin",
      linerId: "obsidian-velvet",
      waxSealId: "gold-aureve",
      priceHiddenSlip: true,
    },
    messageCard: {
      recipientName: "",
      senderName: "",
      message:
        message ??
        (occasion === "anniversary"
          ? "To every shared moment worth celebrating — thoughtfully yours."
          : occasion === "appreciation"
            ? "With gratitude for everything you do."
            : "Wishing you warmth and joy on your special day."),
    },
  };
}

export const MiraTools = {
  /**
   * 1. search_products — retrieves only real active products from CatalogService
   *    while respecting strict For Him / For Her folder boundaries.
   */
  search_products(args: SearchProductsArgs): {
    products: CatalogProduct[];
    trace: MiraToolTrace;
  } {
    let results = CatalogService.listProducts({
      q: args.q,
      category: args.category,
      maxPriceSen: args.maxPriceSen,
      inStockOnly: args.inStockOnly ?? true,
      sort: "featured",
    });

    if (args.recipient === "him" || args.recipient === "her") {
      results = results.filter(
        (p) =>
          p.attributes.recipientTags.includes(args.recipient!) ||
          p.category === "flowers" ||
          p.category === "chocolates" ||
          p.category === "cards"
      );
    }

    if (args.builderEligibleOnly) {
      results = results.filter((p) => p.packagingCompatibility.builderEligible);
    }

    return {
      products: results,
      trace: {
        tool: "search_products",
        args: args as Record<string, unknown>,
        ok: true,
        summary: `Found ${results.length} active product(s) matching filters.`,
      },
    };
  },

  /**
   * 2. check_inventory — checks real stock & availability for product IDs or search terms.
   */
  check_inventory(args: CheckInventoryArgs): {
    statuses: {
      queryOrId: string;
      found: boolean;
      productId?: string;
      name?: string;
      availableQty: number;
      inStock: boolean;
      sufficientForRequest: boolean;
      compatibleBoxSizes?: BoxSizeCode[];
      priceSen?: number;
    }[];
    trace: MiraToolTrace;
  } {
    const all = CatalogService.listProducts();
    const requestedQty = args.requestedQty ?? 1;
    const statuses: {
      queryOrId: string;
      found: boolean;
      productId?: string;
      name?: string;
      availableQty: number;
      inStock: boolean;
      sufficientForRequest: boolean;
      compatibleBoxSizes?: BoxSizeCode[];
      priceSen?: number;
    }[] = [];

    if (args.productIds && args.productIds.length > 0) {
      for (const id of args.productIds) {
        const p = all.find((item) => item.id === id || item.slug === id);
        if (!p) {
          statuses.push({
            queryOrId: id,
            found: false,
            availableQty: 0,
            inStock: false,
            sufficientForRequest: false,
          });
        } else {
          const inStock = p.availability !== "out_of_stock" && p.inventory > 0;
          statuses.push({
            queryOrId: id,
            found: true,
            productId: p.id,
            name: p.name,
            availableQty: p.inventory,
            inStock,
            sufficientForRequest: inStock && p.inventory >= requestedQty,
            compatibleBoxSizes: p.packagingCompatibility.compatibleBoxSizes,
            priceSen: p.priceSen,
          });
        }
      }
    } else if (args.query) {
      const q = args.query.toLowerCase();
      const matched = all.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q)
      );
      if (matched.length === 0) {
        statuses.push({
          queryOrId: args.query,
          found: false,
          availableQty: 0,
          inStock: false,
          sufficientForRequest: false,
        });
      } else {
        for (const p of matched.slice(0, 5)) {
          const inStock = p.availability !== "out_of_stock" && p.inventory > 0;
          statuses.push({
            queryOrId: args.query,
            found: true,
            productId: p.id,
            name: p.name,
            availableQty: p.inventory,
            inStock,
            sufficientForRequest: inStock && p.inventory >= requestedQty,
            compatibleBoxSizes: p.packagingCompatibility.compatibleBoxSizes,
            priceSen: p.priceSen,
          });
        }
      }
    }

    return {
      statuses,
      trace: {
        tool: "check_inventory",
        args: args as Record<string, unknown>,
        ok: true,
        summary: `Checked stock for ${statuses.length} item(s).`,
      },
    };
  },

  /**
   * 3. calculate_gift_budget — authoritative server-side pricing & validation.
   */
  calculate_gift_budget(config: GiftBuilderConfigInput) {
    const evaluation = BuilderService.evaluateConfiguration(config);
    return {
      evaluation,
      trace: {
        tool: "calculate_gift_budget",
        args: { boxSize: config.boxSize, itemCount: config.items.length, budgetSen: config.budgetSen },
        ok: evaluation.isValidForCart,
        summary: `Server calculated RM ${(evaluation.pricing.totalSen / 100).toFixed(2)} (${evaluation.totalCapacityUnits}/${evaluation.maxCapacityUnits} CU).`,
      } satisfies MiraToolTrace,
    };
  },

  /**
   * 4. compare_products — structured comparison of real products.
   */
  compare_products(productIds: string[]): {
    rows: MiraComparisonRow[];
    trace: MiraToolTrace;
  } {
    const all = CatalogService.listProducts();
    const rows: MiraComparisonRow[] = [];

    for (const id of productIds.slice(0, 4)) {
      const p = all.find((item) => item.id === id);
      if (!p) continue;
      rows.push({
        productId: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category,
        priceSen: p.priceSen,
        capacityUnits: p.packagingCompatibility.capacityUnits,
        weightGrams: p.attributes.weightGrams,
        inventory: p.inventory,
        compatibleBoxSizes: p.packagingCompatibility.compatibleBoxSizes,
        editionBadge: p.attributes.editionBadge,
        imageUrl: p.images[0]?.url ?? "/images/catalog/him-box-1.jpg",
      });
    }

    return {
      rows,
      trace: {
        tool: "compare_products",
        args: { productIds },
        ok: rows.length >= 2,
        summary: `Compared ${rows.length} catalogue product(s).`,
      },
    };
  },

  /**
   * 5. recommend_gift_combination — composes real, server-validated gift boxes
   *    respecting strict recipient rules, CU limits, stock, and budget.
   */
  recommend_gift_combination(args: RecommendCombinationArgs): {
    options: MiraRecommendationOption[];
    conflictNote?: string;
    trace: MiraToolTrace;
  } {
    const targetBudgetSen = Math.max(MIN_BUDGET_SEN, args.budgetSen ?? 35000);
    const eligible = CatalogService.listProducts({ inStockOnly: true }).filter(
      (p) => p.packagingCompatibility.builderEligible
    );

    const effectiveGender =
      args.genderHint ??
      (args.recipient === "him" || args.recipient === "her" ? args.recipient : undefined);

    const recipientMainPool = eligible.filter((p) => {
      if (p.category !== "fragrance" && p.category !== "accessories") return false;
      if (effectiveGender) {
        return p.attributes.recipientTags.includes(effectiveGender);
      }
      return true;
    });

    const fragrances = recipientMainPool
      .filter((p) => p.category === "fragrance")
      .sort((a, b) => a.priceSen - b.priceSen);
    const watches = recipientMainPool
      .filter(
        (p) =>
          p.category === "accessories" &&
          /\b(watch|timepiece|chronograph)\b/i.test(`${p.name} ${p.subtitle}`)
      )
      .sort((a, b) => a.priceSen - b.priceSen);
    const jewelleryAndBeauty = recipientMainPool
      .filter(
        (p) =>
          p.category === "accessories" &&
          !/\b(watch|timepiece|chronograph)\b/i.test(`${p.name} ${p.subtitle}`)
      )
      .sort((a, b) => a.priceSen - b.priceSen);
    const watchesAndJewellery = [...watches, ...jewelleryAndBeauty].sort(
      (a, b) => a.priceSen - b.priceSen
    );
    const chocolates = eligible
      .filter((p) => p.category === "chocolates")
      .sort((a, b) => a.priceSen - b.priceSen);
    const flowers = eligible
      .filter((p) => p.category === "flowers")
      .sort((a, b) => a.priceSen - b.priceSen);
    const cards = eligible
      .filter((p) => p.category === "cards")
      .sort((a, b) => a.priceSen - b.priceSen);

    const pickCardForOccasion = (): CatalogProduct | undefined => {
      if (args.occasion === "birthday") {
        return (
          cards.find((c) => c.slug === "editorial-birthday-greeting-card") ??
          cards.find((c) => c.slug === "calligraphy-cotton-greeting-card") ??
          cards[0]
        );
      }
      if (args.occasion === "anniversary") {
        return (
          cards.find((c) => c.slug === "atelier-wedding-vow-cards") ??
          cards.find((c) => c.slug === "calligraphy-cotton-greeting-card") ??
          cards[0]
        );
      }
      if (args.occasion === "festive") {
        return (
          cards.find((c) => c.slug === "vintage-festive-place-cards") ??
          cards.find((c) => c.slug === "calligraphy-cotton-greeting-card") ??
          cards[0]
        );
      }
      return cards.find((c) => c.slug === "calligraphy-cotton-greeting-card") ?? cards[0];
    };
    const occasionCard = pickCardForOccasion();

    const options: MiraRecommendationOption[] = [];
    let conflictNote: string | undefined;

    const tryBuildOption = (
      id: string,
      label: string,
      rationale: string,
      boxSize: BoxSizeCode,
      picks: CatalogProduct[]
    ): MiraRecommendationOption | null => {
      if (picks.length === 0) return null;
      const cfg = buildValidConfig(
        args.recipient,
        args.occasion,
        targetBudgetSen,
        boxSize,
        picks,
        args.message
      );
      const evaluation = BuilderService.evaluateConfiguration(cfg);
      if (!evaluation.isValidForCart) return null;
      if (args.strictBudget && !evaluation.pricing.withinBudget) return null;
      return { id, label, rationale, config: cfg, evaluation };
    };

    // Detect conflicting preference: e.g. user asked for multiple premium items under a strict budget
    const prefs = args.preferredCategories ?? [];
    if (
      args.strictBudget &&
      prefs.length >= 2 &&
      ((targetBudgetSen < 22000) ||
        (prefs.includes("fragrance") && prefs.includes("accessories") && targetBudgetSen < 45000))
    ) {
      conflictNote = `Combining multiple premium main pieces inside a strict RM ${(targetBudgetSen / 100).toFixed(0)} budget exceeds RM ${(targetBudgetSen / 100).toFixed(0)} once the rigid box is included. Below are the closest combinations that strictly stay within your RM ${(targetBudgetSen / 100).toFixed(0)} ceiling.`;
    }

    // Explicit single-category / product-type focus (e.g., "I need a watch", "show me chocolates")
    if (args.focusKeyword === "watch" && watches.length > 0) {
      const w1 = watches[0];
      const w2 = watches[1] ?? watches[0];
      const choc = chocolates[0];
      const card = occasionCard;

      const opt1 =
        (choc && card
          ? tryBuildOption(
              "rec-primary",
              `Timepiece & Cacao Edit (${w1.name})`,
              `Centers on ${w1.name} paired with ${choc.name} and ${card.name} inside a Signature Box.`,
              "signature",
              [w1, choc, card]
            )
          : null) ??
        (card
          ? tryBuildOption(
              "rec-primary",
              `Signature Timepiece Box (${w1.name})`,
              `Features ${w1.name} paired with ${card.name} inside a Petite Box.`,
              "petite",
              [w1, card]
            )
          : null);
      if (opt1) options.push(opt1);

      if (w2 && card) {
        const opt2 = tryBuildOption(
          "rec-alt-1",
          `Alternative Timepiece (${w2.name})`,
          `Features ${w2.name} paired with ${card.name} as a sleek timepiece alternative.`,
          "signature",
          [w2, card]
        );
        if (opt2 && opt2.evaluation.items[0]?.productId !== opt1?.evaluation.items[0]?.productId) {
          options.push(opt2);
        }
      }
    } else if (args.focusKeyword === "jewellery" && jewelleryAndBeauty.length > 0) {
      const j1 = jewelleryAndBeauty[0];
      const j2 = jewelleryAndBeauty[1] ?? jewelleryAndBeauty[0];
      const card = occasionCard;
      const opt1 = card
        ? tryBuildOption(
            "rec-primary",
            `Jewellery & Keepsake Edit (${j1.name})`,
            `Centers on ${j1.name} paired with ${card.name}.`,
            j1.packagingCompatibility.compatibleBoxSizes.includes("signature") ? "signature" : "grand",
            [j1, card]
          )
        : null;
      if (opt1) options.push(opt1);
      if (j2 && j2.id !== j1.id && card) {
        const opt2 = tryBuildOption(
          "rec-alt-1",
          `Alternative Organiser (${j2.name})`,
          `Pairs ${j2.name} with ${card.name}.`,
          j2.packagingCompatibility.compatibleBoxSizes.includes("signature") ? "signature" : "grand",
          [j2, card]
        );
        if (opt2) options.push(opt2);
      }
    } else if (args.focusKeyword === "fragrance" && fragrances.length > 0) {
      const f1 = fragrances[0];
      const f2 = fragrances[1] ?? fragrances[0];
      const choc = chocolates[0];
      const card = occasionCard;
      const opt1 =
        (choc && card
          ? tryBuildOption(
              "rec-primary",
              `Signature Fragrance Edit (${f1.name})`,
              `Centers on ${f1.name} paired with ${choc.name} and ${card.name}.`,
              "signature",
              [f1, choc, card]
            )
          : null) ??
        (card
          ? tryBuildOption(
              "rec-primary",
              `Fragrance & Card Edit (${f1.name})`,
              `Pairs ${f1.name} with ${card.name}.`,
              "petite",
              [f1, card]
            )
          : null);
      if (opt1) options.push(opt1);
      if (f2 && f2.id !== f1.id && card) {
        const opt2 = tryBuildOption(
          "rec-alt-1",
          `Alternative Scent (${f2.name})`,
          `Pairs ${f2.name} with ${card.name}.`,
          "signature",
          [f2, card]
        );
        if (opt2) options.push(opt2);
      }
    } else if (args.focusKeyword === "flowers" && flowers.length > 0) {
      const fl1 = flowers[0];
      const fl2 = flowers[1] ?? flowers[0];
      const card = occasionCard;
      const opt1 = card
        ? tryBuildOption(
            "rec-primary",
            `Atelier Floral Box (${fl1.name})`,
            `Features ${fl1.name} paired with ${card.name}.`,
            fl1.packagingCompatibility.compatibleBoxSizes.includes("signature") ? "signature" : "grand",
            [fl1, card]
          )
        : null;
      if (opt1) options.push(opt1);
      if (fl2 && fl2.id !== fl1.id && card) {
        const opt2 = tryBuildOption(
          "rec-alt-1",
          `Floral Alternative (${fl2.name})`,
          `Pairs ${fl2.name} with ${card.name}.`,
          fl2.packagingCompatibility.compatibleBoxSizes.includes("signature") ? "signature" : "grand",
          [fl2, card]
        );
        if (opt2) options.push(opt2);
      }
    } else if (args.focusKeyword === "chocolates" && chocolates.length > 0) {
      const c1 = chocolates[0];
      const c2 = chocolates[1] ?? chocolates[0];
      const card = occasionCard;
      const opt1 = card
        ? tryBuildOption(
            "rec-primary",
            `Artisanal Cacao Box (${c1.name})`,
            `Features ${c1.name} paired with ${card.name} inside a Petite Box.`,
            "petite",
            [c1, card]
          )
        : null;
      if (opt1) options.push(opt1);
      if (c2 && c2.id !== c1.id && card) {
        const opt2 = tryBuildOption(
          "rec-alt-1",
          `Truffle & Praline Alternative (${c2.name})`,
          `Pairs ${c2.name} with ${card.name} inside a Petite Box.`,
          "petite",
          [c2, card]
        );
        if (opt2) options.push(opt2);
      }
    }

    // Option A: Primary tailored combination within budget (when no focusKeyword matched or options still empty)
    if (options.length === 0 && targetBudgetSen <= 17000) {
      // Strict/compact budget: Petite Box + Chocolates/Jewellery + Card or Fragrance-only Petite
      const smallAcc = watchesAndJewellery.find((p) => p.priceSen <= 13500);
      const choc = chocolates[0];
      const card = occasionCard;
      const opt1 =
        (smallAcc && card
          ? tryBuildOption(
              "rec-primary",
              "Compact Keepsake Pairing",
              `Pairs ${smallAcc.name} with ${card.name} inside a Petite Box to respect your RM ${(targetBudgetSen / 100).toFixed(0)} budget.`,
              "petite",
              [smallAcc, card]
            )
          : null) ??
        (choc && card
          ? tryBuildOption(
              "rec-primary",
              "Artisanal Sweet & Card Edit",
              `Combines ${choc.name} and ${card.name} inside a Petite Box — well within RM ${(targetBudgetSen / 100).toFixed(0)}.`,
              "petite",
              [choc, card]
            )
          : null);
      if (opt1) options.push(opt1);

      const altChoc = chocolates[1] ?? chocolates[0];
      const opt2 =
        flowers[2] && card
          ? tryBuildOption(
              "rec-alt-1",
              "Botanical Stem & Card Alternative",
              `A floral alternative pairing ${flowers[2].name} with ${card.name} in a Signature Box.`,
              "signature",
              [flowers[2], card]
            )
          : altChoc && card
            ? tryBuildOption(
                "rec-alt-1",
                "Truffle & Card Alternative",
                `Pairs ${altChoc.name} with ${card.name} for an understated sweet gesture.`,
                "petite",
                [altChoc, card]
              )
            : null;
      if (opt2) options.push(opt2);
    } else if (options.length === 0 && targetBudgetSen <= 45000) {
      // Mid-upper budget (RM 171 - RM 450): Signature Box + Fragrance (or Watch) + Chocolate + Card
      const mainPerf = fragrances[0];
      const mainWatch = watchesAndJewellery[0];
      const choc = chocolates[0];
      const card = occasionCard;

      const primary =
        mainPerf && choc && card
          ? tryBuildOption(
              "rec-primary",
              "Signature Fragrance & Cacao Edit",
              `Centers on ${mainPerf.name} paired with ${choc.name} and ${card.name} inside our Signature Box.`,
              "signature",
              [mainPerf, choc, card]
            )
          : null;
      if (primary) options.push(primary);

      const alt =
        mainWatch && card
          ? tryBuildOption(
              "rec-alt-1",
              "Timepiece & Card Alternative",
              `Swaps fragrance for ${mainWatch.name} with ${card.name} for a lasting daily keepsake.`,
              "signature",
              [mainWatch, card]
            )
          : null;
      if (alt) options.push(alt);
    } else if (options.length === 0) {
      // Generous budget (> RM 450): Grand Box + Fragrance + Watch/Jewellery + Bouquet/Chocolates + Card
      const mainPerf = fragrances[fragrances.length - 1] ?? fragrances[0];
      const mainAcc = watchesAndJewellery[0];
      const choc = chocolates[0];
      const bouquet = flowers[0];
      const card = occasionCard;

      const primary =
        mainPerf && mainAcc && choc && card
          ? tryBuildOption(
              "rec-primary",
              "Grand Atelier Signature Pairing",
              `Unites ${mainPerf.name}, ${mainAcc.name}, ${choc.name}, and ${card.name} inside our Grand Box.`,
              "grand",
              [mainPerf, mainAcc, choc, card]
            )
          : null;
      if (primary) options.push(primary);

      const alt =
        mainPerf && bouquet && choc
          ? tryBuildOption(
              "rec-alt-1",
              "Fragrance, Blooms & Cacao Alternative",
              `Pairs ${mainPerf.name} with ${bouquet.name} and ${choc.name} in a Grand Box for celebratory impact.`,
              "grand",
              [mainPerf, bouquet, choc]
            )
          : null;
      if (alt) options.push(alt);
    }

    // Fallback guarantee: always produce at least one valid Petite combination if strict filter emptied options
    if (options.length === 0 && chocolates[0] && cards[0]) {
      const safe = tryBuildOption(
        "rec-safe",
        "Essential Cacao & Card Box",
        `A compact Petite Box pairing ${chocolates[0].name} and ${cards[0].name} within your RM ${(targetBudgetSen / 100).toFixed(0)} budget.`,
        "petite",
        [chocolates[0], cards[0]]
      );
      if (safe) options.push(safe);
    }

    return {
      options,
      conflictNote,
      trace: {
        tool: "recommend_gift_combination",
        args: {
          recipient: args.recipient,
          occasion: args.occasion,
          budgetSen: targetBudgetSen,
          strictBudget: Boolean(args.strictBudget),
        },
        ok: options.length > 0,
        summary: `Composed ${options.length} server-validated combination(s) within ${BOX_TIER_SPECS[options[0]?.config.boxSize ?? "signature"].name}.`,
      },
    };
  },

  /**
   * 6. create_gift_draft — validates via BuilderService and persists a draft.
   */
  create_gift_draft(args: CreateGiftDraftArgs): {
    draft: SavedGiftDraft | null;
    trace: MiraToolTrace;
  } {
    const evaluation = BuilderService.evaluateConfiguration(args.config);
    const now = new Date().toISOString();
    const draft: SavedGiftDraft = {
      id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name:
        args.name ||
        `Mira ${evaluation.box.name} · ${args.config.recipient.toUpperCase()} (${args.config.occasion})`,
      createdAt: now,
      updatedAt: now,
      config: args.config,
      evaluation,
    };
    BuilderStorageService.saveDraft(draft);

    return {
      draft,
      trace: {
        tool: "create_gift_draft",
        args: { name: draft.name, totalSen: evaluation.pricing.totalSen },
        ok: true,
        summary: `Saved draft "${draft.name}" (RM ${(evaluation.pricing.totalSen / 100).toFixed(2)}).`,
      },
    };
  },

  /**
   * 7. update_gift_draft — requires customer permission before mutating a saved draft.
   */
  update_gift_draft(args: UpdateGiftDraftArgs): {
    draft: SavedGiftDraft | null;
    error?: string;
    trace: MiraToolTrace;
  } {
    if (!args.confirmedByCustomer) {
      return {
        draft: null,
        error: "Customer permission is required before updating an existing draft.",
        trace: {
          tool: "update_gift_draft",
          args: { draftId: args.draftId, confirmedByCustomer: false },
          ok: false,
          summary: "Blocked draft update: waiting for customer permission.",
        },
      };
    }

    const existing = BuilderStorageService.listDrafts().find((d) => d.id === args.draftId);
    const evaluation = BuilderService.evaluateConfiguration(args.config);
    const now = new Date().toISOString();

    const updated: SavedGiftDraft = {
      id: args.draftId,
      name: args.name ?? existing?.name ?? `Updated ${evaluation.box.name}`,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
      config: args.config,
      evaluation,
    };
    BuilderStorageService.saveDraft(updated);

    return {
      draft: updated,
      trace: {
        tool: "update_gift_draft",
        args: { draftId: updated.id, confirmedByCustomer: true },
        ok: true,
        summary: `Updated draft "${updated.name}" (RM ${(evaluation.pricing.totalSen / 100).toFixed(2)}).`,
      },
    };
  },

  /**
   * 8. add_to_cart — strictly requires explicit customer confirmation and valid BuilderService check.
   */
  add_to_cart(args: AddToCartArgs): {
    added: boolean;
    error?: string;
    totalSen?: number;
    trace: MiraToolTrace;
  } {
    if (!args.confirmedByCustomer) {
      return {
        added: false,
        error: "Explicit customer confirmation is required before adding items to the shopping bag.",
        trace: {
          tool: "add_to_cart",
          args: { confirmedByCustomer: false },
          ok: false,
          summary: "Blocked cart transfer: explicit customer confirmation required.",
        },
      };
    }

    const evaluation = BuilderService.evaluateConfiguration(args.config);
    if (!evaluation.isValidForCart) {
      const blocking = evaluation.issues.find((i) => i.severity === "error");
      return {
        added: false,
        error: blocking?.message ?? "Configuration failed server validation.",
        trace: {
          tool: "add_to_cart",
          args: { confirmedByCustomer: true },
          ok: false,
          summary: `Blocked cart transfer: ${blocking?.message ?? "validation failed"}.`,
        },
      };
    }

    BuilderStorageService.addCartItem({
      id: `cart-box-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: "custom_gift_box",
      createdAt: new Date().toISOString(),
      config: args.config,
      evaluation,
    });

    return {
      added: true,
      totalSen: evaluation.pricing.totalSen,
      trace: {
        tool: "add_to_cart",
        args: { confirmedByCustomer: true, totalSen: evaluation.pricing.totalSen },
        ok: true,
        summary: `Transferred server-verified gift box (RM ${(evaluation.pricing.totalSen / 100).toFixed(2)}) to bag.`,
      },
    };
  },
};
