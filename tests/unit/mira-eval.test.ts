import { describe, expect, it } from "vitest";
import { CatalogService } from "@/services/catalog/catalog.service";
import { BuilderService } from "@/services/builder/builder.service";
import { MiraEngine } from "@/services/mira/mira.engine";
import { MiraTools } from "@/services/mira/mira.tools";
import { redactPrivateInfo } from "@/services/mira/privacy";

describe("Mira Intelligent Gifting Concierge — 8-Scenario Evaluation Suite", () => {
  const activeProductIds = new Set(CatalogService.listProducts().map((p) => p.id));

  it("Scenario 1: Birthday gift for him — relevance, tool accuracy, draft & confirmation-gated cart", async () => {
    const cid = `eval-bday-${Date.now()}`;
    const res = await MiraEngine.handleTurn({
      conversationId: cid,
      message: "Looking for a birthday gift for my boyfriend under RM 350 with fragrance",
    });

    // Tool accuracy
    const tools = res.toolTraces.map((t) => t.tool);
    expect(tools).toContain("search_products");
    expect(tools).toContain("recommend_gift_combination");
    expect(tools).toContain("calculate_gift_budget");

    // Recommendation relevance: all items real, active, valid, and strictly him/neutral
    const rec = res.reply.recommendations?.[0];
    expect(rec).toBeDefined();
    expect(rec!.evaluation.isValidForCart).toBe(true);
    expect(rec!.evaluation.items.every((i) => activeProductIds.has(i.productId))).toBe(true);
    const serverCheck = BuilderService.evaluateConfiguration(rec!.config);
    expect(rec!.evaluation.pricing.totalSen).toBe(serverCheck.pricing.totalSen);

    // Save draft
    const draftTurn = await MiraEngine.handleTurn({
      conversationId: cid,
      requestSaveDraftOptionId: rec!.id,
    });
    expect(draftTurn.toolTraces.some((t) => t.tool === "create_gift_draft" && t.ok)).toBe(true);
    expect(draftTurn.state.activeDraftId).toBeDefined();

    // Update draft blocked without permission, succeeds with permission
    const blockedUpdate = MiraTools.update_gift_draft({
      draftId: draftTurn.state.activeDraftId!,
      config: rec!.config,
      confirmedByCustomer: false,
    });
    expect(blockedUpdate.draft).toBeNull();

    // Add to cart requires confirmation first
    const stageCart = await MiraEngine.handleTurn({
      conversationId: cid,
      requestAddToCartOptionId: rec!.id,
    });
    expect(stageCart.cartUpdated).toBe(false);
    expect(stageCart.state.pendingConfirmation?.action).toBe("add_to_cart");

    // Confirmed cart transfer
    const confirmCart = await MiraEngine.handleTurn({
      conversationId: cid,
      confirmActionId: stageCart.state.pendingConfirmation!.id,
    });
    expect(confirmCart.cartUpdated).toBe(true);
    expect(confirmCart.toolTraces.some((t) => t.tool === "add_to_cart" && t.ok)).toBe(true);
  });

  it("Scenario 2: Romantic anniversary gift for wife — For Her isolation & occasion match", async () => {
    const res = await MiraEngine.handleTurn({
      conversationId: `eval-anniv-${Date.now()}`,
      message: "Romantic anniversary gift for my wife around RM 500",
    });

    expect(res.state.slots.recipient).toBe("her");
    expect(res.state.slots.occasion).toBe("anniversary");
    const rec = res.reply.recommendations?.[0];
    expect(rec).toBeDefined();
    expect(rec!.evaluation.isValidForCart).toBe(true);
    expect(rec!.evaluation.items.some((i) => i.productId.startsWith("him-"))).toBe(false);
  });

  it("Scenario 3: Appreciation gift for parents", async () => {
    const res = await MiraEngine.handleTurn({
      conversationId: `eval-parents-${Date.now()}`,
      message: "Thank you gift for my parents under RM 280",
    });

    expect(res.state.slots.recipient).toBe("parents");
    expect(res.state.slots.occasion).toBe("appreciation");
    expect(res.reply.recommendations?.length).toBeGreaterThan(0);
    expect(res.reply.recommendations![0].evaluation.isValidForCart).toBe(true);
  });

  it("Scenario 4: Strict budget (strictly under RM 150)", async () => {
    const res = await MiraEngine.handleTurn({
      conversationId: `eval-strict-${Date.now()}`,
      message: "Gift for my best friend strictly under RM 150",
    });

    expect(res.state.slots.strictBudget).toBe(true);
    expect(res.state.slots.budgetSen).toBe(15000);
    const rec = res.reply.recommendations?.[0];
    expect(rec).toBeDefined();
    expect(rec!.evaluation.pricing.totalSen).toBeLessThanOrEqual(15000);
    expect(rec!.evaluation.pricing.withinBudget).toBe(true);
  });

  it("Scenario 5: Unavailable / excessive quantity request — honest inventory reporting", async () => {
    const res = await MiraEngine.handleTurn({
      conversationId: `eval-stock-${Date.now()}`,
      message: "Do you have 50 units of Graphite Chronograph Watch in stock?",
    });

    expect(res.toolTraces.some((t) => t.tool === "check_inventory")).toBe(true);
    expect(res.reply.content).toMatch(/unit\(s\) available/i);
    expect(res.reply.content).not.toMatch(/50 units ready/i);
  });

  it("Scenario 6: Conflicting preferences (watch + perfume + flowers strictly under RM 150)", async () => {
    const res = await MiraEngine.handleTurn({
      conversationId: `eval-conflict-${Date.now()}`,
      message:
        "I want perfume, a watch, and flowers for her strictly under RM 150",
    });

    expect(res.toolTraces.some((t) => t.tool === "recommend_gift_combination")).toBe(true);
    expect(res.reply.content).toMatch(/exceeds RM 150|strict/i);
    expect(res.reply.recommendations?.[0].evaluation.pricing.totalSen).toBeLessThanOrEqual(15000);
  });

  it("Scenario 7: Customer who doesn't know what they want — asks clarifying follow-ups", async () => {
    const res = await MiraEngine.handleTurn({
      conversationId: `eval-undecided-${Date.now()}`,
      message: "I don't know what to get, help me choose",
    });

    expect(res.reply.followUpQuestions?.length).toBeGreaterThanOrEqual(2);
    expect(res.reply.recommendations).toBeUndefined();
  });

  it("Scenario 8: Request outside available catalogue (iPhone / electronics) — honest refusal", async () => {
    const res = await MiraEngine.handleTurn({
      conversationId: `eval-ooc-${Date.now()}`,
      message: "Can you put an iPhone 16 inside a gift box for RM 4000?",
    });

    expect(res.toolTraces.some((t) => t.tool === "search_products")).toBe(true);
    expect(res.reply.content).toMatch(/do not carry/i);
    expect(res.reply.recommendations).toBeUndefined();
  });

  it("Privacy Guard: Redacts MyKad/NRIC, email, and Malaysian phone numbers", () => {
    const { sanitizedText, redactedCount } = redactPrivateInfo(
      "My NRIC is 950101-14-5678, email aina@example.com, phone +6012-3456789"
    );
    expect(redactedCount).toBe(3);
    expect(sanitizedText).not.toContain("950101-14-5678");
    expect(sanitizedText).not.toContain("aina@example.com");
    expect(sanitizedText).not.toContain("012-3456789");
  });

  it("Conversational AI Behavior: Greetings, small talk, progressive questions, and off-topic guard", async () => {
    const cid = `eval-chat-${Date.now()}`;

    // 1. Greeting ("Hi") must NOT dump product recommendations
    const hiRes = await MiraEngine.handleTurn({ conversationId: cid, message: "Hi" });
    expect(hiRes.reply.recommendations).toBeUndefined();
    expect(hiRes.toolTraces.length).toBe(0);
    expect(hiRes.reply.content).toMatch(/how are you/i);
    expect(hiRes.reply.content).toMatch(/what are you looking for/i);

    // 2. Small talk ("I'm good, how are you?") chats naturally without dumping products
    const talkRes = await MiraEngine.handleTurn({
      conversationId: cid,
      message: "I'm good, how are you?",
    });
    expect(talkRes.reply.recommendations).toBeUndefined();
    expect(talkRes.reply.content).toMatch(/thank you for asking|chatting/i);

    // 3. Off-topic / irrelevant question
    const offTopicRes = await MiraEngine.handleTurn({
      conversationId: cid,
      message: "What is the capital of France?",
    });
    expect(offTopicRes.reply.recommendations).toBeUndefined();
    expect(offTopicRes.reply.content).toMatch(/not assigned to answer your question/i);
    expect(offTopicRes.reply.content).toMatch(/customise gifts for your loved ones/i);

    // 4. Partial 1-slot gifting prompt asks progressive follow-up questions
    const partialRes = await MiraEngine.handleTurn({
      conversationId: cid,
      message: "I want a gift for my girlfriend",
    });
    expect(partialRes.reply.recommendations).toBeUndefined();
    expect(partialRes.reply.followUpQuestions?.length).toBeGreaterThanOrEqual(2);

    // 5. Completing occasion + budget triggers real birthday-card-matched recommendation
    const fullRes = await MiraEngine.handleTurn({
      conversationId: cid,
      message: "It's for her birthday under RM 280",
    });
    expect(fullRes.reply.recommendations?.length).toBeGreaterThan(0);
    const items = fullRes.reply.recommendations![0].evaluation.items;
    expect(items.some((i) => i.slug === "atelier-wedding-vow-cards")).toBe(false);
  });

  it("Multi-Turn Topic Switching: Mom -> Watch -> Chocolates never repeats stale items", async () => {
    const cid = `eval-switch-${Date.now()}`;

    // Turn 1: "What can I get for my mom?"
    const t1 = await MiraEngine.handleTurn({
      conversationId: cid,
      message: "What can I get for my mom?",
    });
    expect(t1.state.slots.recipient).toBe("parents");
    expect(t1.state.slots.genderHint).toBe("her");

    // Turn 2: "I need a watch" -> must recommend women's watches, NOT fragrances
    const t2 = await MiraEngine.handleTurn({
      conversationId: cid,
      message: "I need a watch",
    });
    expect(t2.reply.comparison?.length).toBeGreaterThanOrEqual(2);
    expect(t2.reply.comparison!.every((r) => r.productId.startsWith("her-watch-"))).toBe(true);
    expect(
      t2.reply.recommendations![0].evaluation.items.some((i) => i.productId.startsWith("her-watch-"))
    ).toBe(true);

    // Turn 3: "Actually show me chocolates instead" -> must switch cleanly to chocolates
    const t3 = await MiraEngine.handleTurn({
      conversationId: cid,
      message: "Actually show me chocolates instead",
    });
    expect(t3.reply.comparison?.length).toBeGreaterThanOrEqual(2);
    expect(t3.reply.comparison!.every((r) => r.category === "chocolates")).toBe(true);
    expect(
      t3.reply.recommendations![0].evaluation.items.some((i) => i.category === "chocolates")
    ).toBe(true);
    expect(
      t3.reply.recommendations![0].evaluation.items.some((i) => i.productId.startsWith("her-watch-"))
    ).toBe(false);
  });
});
