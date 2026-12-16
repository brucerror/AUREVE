"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Box,
  Check,
  Flower2,
  Gift,
  HeartHandshake,
  MessageSquareHeart,
  PackageCheck,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Card, CardContent, Eyebrow, Heading, PriceText } from "@/components/ui";
import { useCart } from "@/components/cart/CartProvider";
import { CatalogService } from "@/services/catalog/catalog.service";
import {
  BOX_TIER_SPECS,
  BuilderService,
  LINER_OPTIONS,
  MAX_BUDGET_SEN,
  MIN_BUDGET_SEN,
  RIBBON_OPTIONS,
  WAX_SEAL_OPTIONS,
} from "@/services/builder/builder.service";
import { BuilderSummaryPanel } from "./BuilderSummaryPanel";
import type { BoxSizeCode, OccasionSlug, RecipientSlug } from "@/types/catalog";
import type {
  BuilderEvaluationResult,
  GiftBuilderConfigInput,
  LinerOptionId,
  RibbonOptionId,
  SavedGiftDraft,
  WaxSealOptionId,
} from "@/types/builder";

const STEPS = [
  { id: 1, title: "Recipient & Budget", short: "01" },
  { id: 2, title: "Gift Box", short: "02" },
  { id: 3, title: "Main Pieces", short: "03" },
  { id: 4, title: "Flowers & Sweets", short: "04" },
  { id: 5, title: "Packaging", short: "05" },
  { id: 6, title: "Message Card", short: "06" },
  { id: 7, title: "Review & Drafts", short: "07" },
];

const RECIPIENTS: { id: RecipientSlug; label: string; note: string }[] = [
  { id: "her", label: "For Her", note: "Women's fragrances, watches, jewellery & beauty" },
  { id: "him", label: "For Him", note: "Men's fragrances, chronographs & accessories" },
  { id: "friend", label: "Best Friend", note: "Thoughtful pairings, blooms & pralines" },
  { id: "parents", label: "Parents", note: "Timeless keepsakes & family treats" },
  { id: "colleague", label: "Colleague & Client", note: "Refined executive gifting" },
];

const OCCASIONS: { id: OccasionSlug; label: string }[] = [
  { id: "birthday", label: "Birthday" },
  { id: "anniversary", label: "Anniversary" },
  { id: "celebrations", label: "Celebrations & Graduation" },
  { id: "appreciation", label: "Appreciation & Thank You" },
  { id: "festive", label: "Festive Edition" },
];

const BUDGET_PRESETS_SEN = [20000, 35000, 50000, 75000];

const MESSAGE_INSPIRATION: Record<OccasionSlug, string[]> = {
  birthday: [
    "For quiet evenings and bright mornings ahead—happy birthday.",
    "Wishing you a year filled with calm moments and things worth keeping.",
  ],
  anniversary: [
    "Every year with you is my favourite chapter. Thank you for every detail.",
    "To more shared mornings, quiet laughs, and timeless memories.",
  ],
  celebrations: [
    "So proud of everything you worked for. Celebrate this milestone well.",
    "Here is to your next chapter—thoughtfully chosen for the occasion.",
  ],
  appreciation: [
    "A small token for the kindness and care you always bring.",
    "Thank you for being steady, generous, and endlessly appreciated.",
  ],
  festive: [
    "Warmest wishes to you and your home this season.",
    "May this gathering bring warmth, peace, and shared sweetness.",
  ],
};

interface GiftBuilderWorkspaceProps {
  preselectProductId?: string;
  initialBoxSize?: BoxSizeCode;
  initialDraftId?: string;
}

export function GiftBuilderWorkspace({
  preselectProductId,
  initialBoxSize,
  initialDraftId,
}: GiftBuilderWorkspaceProps) {
  const { addCustomGift } = useCart();

  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<GiftBuilderConfigInput>(() => {
    const base = BuilderService.getDefaultConfig(preselectProductId);
    if (initialBoxSize && BOX_TIER_SPECS[initialBoxSize]) {
      base.boxSize = initialBoxSize;
    }
    return base;
  });

  // Authoritative evaluation state (updated via POST /api/builder/price)
  const [evaluation, setEvaluation] = useState<BuilderEvaluationResult>(() =>
    BuilderService.evaluateConfiguration(BuilderService.getDefaultConfig(preselectProductId))
  );
  const [isSyncingPrice, setIsSyncingPrice] = useState(false);

  // Filters inside Step 3 & Step 4
  const [showAllRecipients, setShowAllRecipients] = useState(false);
  const [withinBudgetOnly, setWithinBudgetOnly] = useState(true);
  const [extrasTab, setExtrasTab] = useState<"flowers" | "chocolates" | "cards">("flowers");

  // Drafts & Actions
  const [drafts, setDrafts] = useState<SavedGiftDraft[]>([]);
  const [draftName, setDraftName] = useState("");
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Load saved drafts on mount
  const loadDrafts = useCallback(async () => {
    try {
      const res = await fetch("/api/builder/drafts", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json?.data?.drafts) {
        setDrafts(json.data.drafts);
        if (initialDraftId) {
          const matched = (json.data.drafts as SavedGiftDraft[]).find(
            (d) => d.id === initialDraftId
          );
          if (matched) {
            setConfig(matched.config);
            setStep(7);
            setActionFeedback({
              type: "success",
              text: `Loaded Mira draft "${matched.name}".`,
            });
          }
        }
      }
    } catch {
      // Ignore transient load failure
    }
  }, [initialDraftId]);

  useEffect(() => {
    void loadDrafts();
  }, [loadDrafts]);

  // Debounced server-authoritative pricing & validation sync
  useEffect(() => {
    let cancelled = false;
    setIsSyncingPrice(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/builder/price", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(config),
        });
        const json = await res.json();
        if (!cancelled && res.ok && json?.data?.evaluation) {
          setEvaluation(json.data.evaluation);
        }
      } catch {
        // Keep last valid evaluation
      } finally {
        if (!cancelled) setIsSyncingPrice(false);
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [config]);

  const allEligibleProducts = useMemo(
    () => CatalogService.listProducts().filter((p) => p.packagingCompatibility.builderEligible),
    []
  );

  const selectedQtyMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of config.items) {
      map.set(item.productId, item.quantity);
    }
    return map;
  }, [config.items]);

  const remainingBudgetSen = Math.max(0, config.budgetSen - evaluation.pricing.totalSen);
  const overBudgetSen = Math.max(0, evaluation.pricing.totalSen - config.budgetSen);
  const maxAffordableForStep1 = Math.max(
    0,
    config.budgetSen - evaluation.pricing.boxFeeSen - evaluation.pricing.packagingFeeSen
  );

  const recipientFilteredMainProducts = useMemo(() => {
    const base = allEligibleProducts.filter(
      (p) => p.category === "fragrance" || p.category === "accessories"
    );
    const filtered =
      showAllRecipients || (config.recipient !== "him" && config.recipient !== "her")
        ? base
        : base.filter((p) => p.attributes.recipientTags.includes(config.recipient));
    return [...filtered].sort((a, b) => a.priceSen - b.priceSen);
  }, [allEligibleProducts, config.recipient, showAllRecipients]);

  const mainEligibleProducts = useMemo(() => {
    if (!withinBudgetOnly) return recipientFilteredMainProducts;
    return recipientFilteredMainProducts.filter(
      (p) => (selectedQtyMap.get(p.id) ?? 0) > 0 || p.priceSen <= remainingBudgetSen
    );
  }, [recipientFilteredMainProducts, withinBudgetOnly, selectedQtyMap, remainingBudgetSen]);

  const hiddenOverBudgetMainCount = useMemo(() => {
    return recipientFilteredMainProducts.filter(
      (p) => (selectedQtyMap.get(p.id) ?? 0) === 0 && p.priceSen > remainingBudgetSen
    ).length;
  }, [recipientFilteredMainProducts, selectedQtyMap, remainingBudgetSen]);

  const step1MainAffordableCount = useMemo(
    () =>
      recipientFilteredMainProducts.filter((p) => p.priceSen <= maxAffordableForStep1).length,
    [recipientFilteredMainProducts, maxAffordableForStep1]
  );

  const extrasCounts = useMemo(() => {
    const counts = { flowers: 0, chocolates: 0, cards: 0 };
    for (const p of allEligibleProducts) {
      if (p.category === "flowers" || p.category === "chocolates" || p.category === "cards") {
        const isSelected = (selectedQtyMap.get(p.id) ?? 0) > 0;
        if (!withinBudgetOnly || isSelected || p.priceSen <= remainingBudgetSen) {
          counts[p.category] += 1;
        }
      }
    }
    return counts;
  }, [allEligibleProducts, withinBudgetOnly, selectedQtyMap, remainingBudgetSen]);

  const step1ExtrasAffordableCount = useMemo(
    () =>
      allEligibleProducts.filter(
        (p) =>
          (p.category === "flowers" || p.category === "chocolates" || p.category === "cards") &&
          p.priceSen <= maxAffordableForStep1
      ).length,
    [allEligibleProducts, maxAffordableForStep1]
  );

  const allExtrasByTab = useMemo(
    () =>
      allEligibleProducts
        .filter((p) => p.category === extrasTab)
        .sort((a, b) => a.priceSen - b.priceSen),
    [allEligibleProducts, extrasTab]
  );

  const extraProducts = useMemo(() => {
    if (!withinBudgetOnly) return allExtrasByTab;
    return allExtrasByTab.filter(
      (p) => (selectedQtyMap.get(p.id) ?? 0) > 0 || p.priceSen <= remainingBudgetSen
    );
  }, [allExtrasByTab, withinBudgetOnly, selectedQtyMap, remainingBudgetSen]);

  const hiddenOverBudgetExtrasCount = useMemo(() => {
    return allExtrasByTab.filter(
      (p) => (selectedQtyMap.get(p.id) ?? 0) === 0 && p.priceSen > remainingBudgetSen
    ).length;
  }, [allExtrasByTab, selectedQtyMap, remainingBudgetSen]);

  const recommendedBoxSize: BoxSizeCode =
    config.budgetSen <= 22000 ? "petite" : config.budgetSen <= 50000 ? "signature" : "grand";

  const getSelectedQty = (productId: string) =>
    config.items.find((i) => i.productId === productId)?.quantity ?? 0;

  const updateItemQty = (productId: string, delta: number) => {
    setActionFeedback(null);
    setConfig((prev) => {
      const existing = prev.items.find((i) => i.productId === productId);
      if (!existing && delta > 0) {
        return { ...prev, items: [...prev.items, { productId, quantity: delta }] };
      }
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        return { ...prev, items: prev.items.filter((i) => i.productId !== productId) };
      }
      return {
        ...prev,
        items: prev.items.map((i) => (i.productId === productId ? { ...i, quantity: nextQty } : i)),
      };
    });
  };

  const removeItem = (productId: string) => {
    setActionFeedback(null);
    setConfig((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.productId !== productId),
    }));
  };

  const handleSaveDraft = async () => {
    setActionFeedback(null);
    setIsSavingDraft(true);
    try {
      const res = await fetch("/api/builder/drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draftName.trim() || undefined,
          config,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setActionFeedback({
          type: "error",
          text: json?.error?.message ?? "Unable to save gift draft.",
        });
        return;
      }
      setDrafts(json.data.drafts ?? []);
      setDraftName("");
      setActionFeedback({
        type: "success",
        text: `Draft "${json.data.draft.name}" saved.`,
      });
    } catch {
      setActionFeedback({ type: "error", text: "Network error while saving draft." });
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handleDeleteDraft = async (id: string) => {
    const res = await fetch(`/api/builder/drafts/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const json = await res.json();
      setDrafts(json.data.drafts ?? []);
    }
  };

  const handleAddToCart = async () => {
    setActionFeedback(null);
    setIsAddingToCart(true);
    try {
      const res = await addCustomGift(config);
      if (!res.ok) {
        setActionFeedback({
          type: "error",
          text: res.error ?? "Configuration failed validation.",
        });
        return;
      }
      setActionFeedback({
        type: "success",
        text: "Custom gift box verified and added to your bag.",
      });
    } finally {
      setIsAddingToCart(false);
    }
  };

  const budgetRm = Math.round(config.budgetSen / 100);

  return (
    <Section surface="canvas" spacing="lg" className="pb-32 pt-32 sm:pt-36 lg:pb-20">
      <Container size="wide">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-ivory/[0.08] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <Eyebrow>The Gift Atelier · Guided Builder</Eyebrow>
            <Heading as="h1" className="text-4xl sm:text-5xl">
              Compose your bespoke gift box.
            </Heading>
            <BodyText size="sm" muted>
              Every selection, box fit, inventory limit, and MYR total is validated server-side in
              real time.
            </BodyText>
          </div>
          <Badge variant="gold" className="self-start lg:self-auto">
            {drafts.length} Saved {drafts.length === 1 ? "Draft" : "Drafts"}
          </Badge>
        </div>

        {/* Stepper Bar */}
        <nav aria-label="Gift Builder Steps" className="mb-8 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ol className="flex min-w-max items-center gap-2">
            {STEPS.map((s) => {
              const active = step === s.id;
              const completed = step > s.id;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setStep(s.id)}
                    className={`inline-flex items-center gap-2 rounded-[2px] border px-3.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "border-gold-500 bg-surface-hover text-ivory"
                        : completed
                          ? "border-gold-500/35 bg-surface text-gold-300"
                          : "border-ivory/[0.08] bg-elevated text-pearl hover:text-ivory"
                    }`}
                  >
                    <span className="font-mono text-[11px] text-gold-500">{s.short}</span>
                    <span>{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Main 2-Column Workspace */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {/* STEP 1: RECIPIENT, OCCASION & BUDGET */}
            {step === 1 && (
              <div className="space-y-8 rounded-[6px] border border-ivory/[0.08] bg-elevated p-6 sm:p-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-gold-500">
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                      1. Who is this gift for?
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {RECIPIENTS.map((rec) => {
                      const active = config.recipient === rec.id;
                      return (
                        <button
                          key={rec.id}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, recipient: rec.id }))}
                          className={`rounded-[4px] border p-4 text-left transition-all ${
                            active
                              ? "border-gold-500 bg-surface-hover text-ivory"
                              : "border-ivory/[0.08] bg-surface text-pearl hover:border-ivory/25"
                          }`}
                        >
                          <p className="font-serif text-xl text-ivory">{rec.label}</p>
                          <p className="mt-1 text-xs text-pearl">{rec.note}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3 border-t border-ivory/[0.08] pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    2. Select Occasion
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {OCCASIONS.map((occ) => {
                      const active = config.occasion === occ.id;
                      return (
                        <button
                          key={occ.id}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, occasion: occ.id }))}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                            active
                              ? "border-gold-500 bg-gold-500/15 text-gold-300"
                              : "border-ivory/15 bg-surface text-pearl hover:text-ivory"
                          }`}
                        >
                          {occ.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4 border-t border-ivory/[0.08] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                      3. Set Target Budget (RM {MIN_BUDGET_SEN / 100} – RM {MAX_BUDGET_SEN / 100})
                    </p>
                    <span className="font-mono text-lg font-semibold text-ivory">
                      RM {budgetRm}
                    </span>
                  </div>

                  <input
                    type="range"
                    aria-label="Target budget in MYR"
                    min={MIN_BUDGET_SEN / 100}
                    max={MAX_BUDGET_SEN / 100}
                    step={10}
                    value={Math.min(MAX_BUDGET_SEN / 100, Math.max(MIN_BUDGET_SEN / 100, budgetRm))}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        budgetSen: Number(e.target.value) * 100,
                      }))
                    }
                    className="w-full accent-[#D4AF72]"
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    {BUDGET_PRESETS_SEN.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, budgetSen: preset }))}
                        className={`rounded-[2px] border px-3 py-1.5 font-mono text-xs transition-colors ${
                          config.budgetSen === preset
                            ? "border-gold-500 bg-gold-500/15 text-gold-300"
                            : "border-ivory/15 bg-surface text-pearl hover:text-ivory"
                        }`}
                      >
                        RM {preset / 100}
                      </button>
                    ))}
                    <div className="ml-auto flex items-center gap-2">
                      <label htmlFor="budget-input" className="text-xs text-pearl">
                        Exact RM:
                      </label>
                      <input
                        id="budget-input"
                        type="number"
                        min={MIN_BUDGET_SEN / 100}
                        max={MAX_BUDGET_SEN / 100}
                        value={budgetRm}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            budgetSen: Math.max(0, Math.round(Number(e.target.value) || 0) * 100),
                          }))
                        }
                        className="h-9 w-24 rounded-[2px] border border-ivory/20 bg-surface px-2.5 font-mono text-xs text-ivory focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Live Budget Impact Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-gold-500/25 bg-surface px-4 py-3 text-xs">
                    <span className="text-ivory-soft">
                      At <strong className="font-mono text-gold-300">RM {budgetRm}</strong> (after{" "}
                      {evaluation.box.name} &amp; packaging):{" "}
                      <strong className="text-ivory">
                        {step1MainAffordableCount} main pieces
                      </strong>{" "}
                      &amp;{" "}
                      <strong className="text-ivory">
                        {step1ExtrasAffordableCount} finishing touches
                      </strong>{" "}
                      fit your budget.
                    </span>
                    <span className="font-mono text-[11px] text-gold-500">
                      Gift allowance: RM {(maxAffordableForStep1 / 100).toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: GIFT BOX TIER */}
            {step === 2 && (
              <div className="space-y-6 rounded-[6px] border border-ivory/[0.08] bg-elevated p-6 sm:p-8">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    Choose Rigid Presentation Box
                  </p>
                  <Heading as="h2" className="text-3xl">
                    Select Box Size &amp; Capacity
                  </Heading>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {(Object.values(BOX_TIER_SPECS) as (typeof BOX_TIER_SPECS)["petite"][]).map(
                    (tier) => {
                      const active = config.boxSize === tier.id;
                      const isRecommendedForBudget = recommendedBoxSize === tier.id;
                      const leftForGiftsRm = Math.max(
                        0,
                        Math.round((config.budgetSen - tier.basePriceSen) / 100)
                      );
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, boxSize: tier.id }))}
                          className={`flex flex-col justify-between rounded-[6px] border p-5 text-left transition-all ${
                            active
                              ? "border-gold-500 bg-surface-hover"
                              : "border-ivory/[0.08] bg-surface hover:border-ivory/25"
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <Box className="h-5 w-5 text-gold-500" aria-hidden="true" />
                              <div className="flex items-center gap-1.5">
                                {isRecommendedForBudget && (
                                  <Badge variant="gold">Best Fit</Badge>
                                )}
                                <Badge variant={active ? "gold" : "neutral"}>
                                  {tier.capacityUnits} CU
                                </Badge>
                              </div>
                            </div>
                            <p className="font-serif text-2xl text-ivory">{tier.name}</p>
                            <p className="font-mono text-xs text-pearl">
                              {tier.dimensions} · Max {(tier.maxWeightGrams / 1000).toFixed(1)} kg
                            </p>
                            <p className="text-xs leading-relaxed text-ivory-muted">
                              {tier.idealFor}
                            </p>
                            <p className="font-mono text-[11px] text-gold-300">
                              Left for gifts: RM {leftForGiftsRm}
                            </p>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-ivory/[0.08] pt-3">
                            <PriceText sen={tier.basePriceSen} />
                            {active && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-300">
                                <Check className="h-3.5 w-3.5" /> Selected
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            )}

            {/* STEP 3: MAIN CATALOGUE PRODUCTS */}
            {step === 3 && (
              <div className="space-y-6 rounded-[6px] border border-ivory/[0.08] bg-elevated p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                      Eligible Fragrance, Watches &amp; Jewellery
                    </p>
                    <Heading as="h2" className="text-3xl">
                      Select Main Gift Pieces
                    </Heading>
                  </div>

                  {(config.recipient === "him" || config.recipient === "her") && (
                    <button
                      type="button"
                      onClick={() => setShowAllRecipients((prev) => !prev)}
                      className="rounded-[2px] border border-ivory/15 bg-surface px-3 py-2 text-xs text-ivory-soft hover:border-gold-500"
                    >
                      {showAllRecipients
                        ? `Filter: Strictly ${config.recipient === "him" ? "For Him" : "For Her"}`
                        : "Show All Eligible Pieces"}
                    </button>
                  )}
                </div>

                {/* Budget Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-ivory/[0.08] bg-surface px-4 py-3 text-xs">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-ivory-soft">
                      Budget: <strong className="text-gold-300">RM {budgetRm}</strong>
                    </span>
                    <span className="text-ivory/25">·</span>
                    {overBudgetSen > 0 ? (
                      <span className="font-mono text-warning">
                        Over budget by RM {(overBudgetSen / 100).toFixed(2)}
                      </span>
                    ) : (
                      <span className="font-mono text-success">
                        Remaining: RM {(remainingBudgetSen / 100).toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWithinBudgetOnly((prev) => !prev)}
                      aria-pressed={withinBudgetOnly}
                      className={`rounded-[2px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                        withinBudgetOnly
                          ? "border-gold-500 bg-gold-500/15 text-gold-300"
                          : "border-ivory/20 bg-canvas text-pearl hover:text-ivory"
                      }`}
                    >
                      {withinBudgetOnly ? "Within Budget Only" : "Showing All · Filter to Budget"}
                    </button>
                    {withinBudgetOnly && hiddenOverBudgetMainCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setWithinBudgetOnly(false)}
                        className="rounded-[2px] border border-ivory/15 bg-canvas px-3 py-1.5 text-xs text-pearl hover:border-gold-500 hover:text-ivory"
                      >
                        Show Over-Budget (+{hiddenOverBudgetMainCount})
                      </button>
                    )}
                  </div>
                </div>

                {mainEligibleProducts.length === 0 ? (
                  <div className="space-y-3 rounded-[4px] border border-ivory/[0.08] bg-surface p-6 text-center">
                    <p className="font-serif text-xl text-ivory">
                      No remaining main pieces fit within RM {(remainingBudgetSen / 100).toFixed(2)}.
                    </p>
                    <p className="text-xs text-pearl">
                      Increase your target budget or reveal over-budget items to continue composing.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-1">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() =>
                          setConfig((prev) => ({
                            ...prev,
                            budgetSen: Math.min(MAX_BUDGET_SEN, prev.budgetSen + 10000),
                          }))
                        }
                      >
                        Increase Budget (+RM 100)
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setWithinBudgetOnly(false)}
                      >
                        Show Over-Budget Items
                      </Button>
                    </div>
                  </div>
                ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {mainEligibleProducts.map((product) => {
                    const qty = getSelectedQty(product.id);
                    const fitsBox = product.packagingCompatibility.compatibleBoxSizes.includes(
                      config.boxSize
                    );
                    const outOfStock =
                      product.availability === "out_of_stock" || product.inventory <= 0;
                    const itemOverBudgetSen =
                      qty === 0 && product.priceSen > remainingBudgetSen
                        ? product.priceSen - remainingBudgetSen
                        : 0;

                    return (
                      <Card key={product.id} className="flex flex-col overflow-hidden">
                        <div className="flex gap-4 p-4">
                          <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[3px] bg-elevated">
                            <Image
                              src={product.images[0].url}
                              alt={product.images[0].alt}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>

                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Badge variant="gold">
                                  {product.packagingCompatibility.capacityUnits} CU
                                </Badge>
                                {itemOverBudgetSen > 0 && (
                                  <Badge variant="warning">
                                    Over by +RM {(itemOverBudgetSen / 100).toFixed(0)}
                                  </Badge>
                                )}
                              </div>
                              <span className="text-[11px] text-pearl">
                                {product.inventory} in stock
                              </span>
                            </div>
                            <p className="truncate font-serif text-xl text-ivory">{product.name}</p>
                            <p className="line-clamp-2 text-xs text-pearl">{product.subtitle}</p>
                            <PriceText sen={product.priceSen} className="block pt-1 text-sm" />
                          </div>
                        </div>

                        <div className="mt-auto flex items-center justify-between border-t border-ivory/[0.06] px-4 py-3">
                          {!fitsBox ? (
                            <button
                              type="button"
                              onClick={() =>
                                setConfig((prev) => ({
                                  ...prev,
                                  boxSize:
                                    product.packagingCompatibility.compatibleBoxSizes[0] ?? "grand",
                                }))
                              }
                              className="text-xs font-medium text-warning underline underline-offset-4"
                            >
                              Needs{" "}
                              {product.packagingCompatibility.compatibleBoxSizes.join("/")} box —
                              Switch box
                            </button>
                          ) : (
                            <span className="text-[11px] capitalize text-mist">
                              Fits {product.packagingCompatibility.compatibleBoxSizes.join(", ")}
                            </span>
                          )}

                          {qty > 0 ? (
                            <div className="flex items-center gap-2">
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => updateItemQty(product.id, -1)}
                              >
                                −
                              </Button>
                              <span className="font-mono text-xs text-ivory">{qty}</span>
                              <Button
                                variant="secondary"
                                size="sm"
                                disabled={qty >= product.inventory}
                                onClick={() => updateItemQty(product.id, 1)}
                              >
                                +
                              </Button>
                            </div>
                          ) : (
                            <Button
                              variant="primary"
                              size="sm"
                              disabled={outOfStock || !fitsBox}
                              onClick={() => updateItemQty(product.id, 1)}
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add</span>
                            </Button>
                          )}
                        </div>
                      </Card>
                    );
                  })}
                </div>
                )}
              </div>
            )}

            {/* STEP 4: FLOWERS, CHOCOLATES & PERSONALISED CARDS */}
            {step === 4 && (
              <div className="space-y-6 rounded-[6px] border border-ivory/[0.08] bg-elevated p-6 sm:p-8">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    Optional Finishing Touches
                  </p>
                  <Heading as="h2" className="text-3xl">
                    Add Flowers, Chocolates &amp; Cards
                  </Heading>
                </div>

                {/* Budget Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-ivory/[0.08] bg-surface px-4 py-3 text-xs">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-ivory-soft">
                      Budget: <strong className="text-gold-300">RM {budgetRm}</strong>
                    </span>
                    <span className="text-ivory/25">·</span>
                    {overBudgetSen > 0 ? (
                      <span className="font-mono text-warning">
                        Over budget by RM {(overBudgetSen / 100).toFixed(2)}
                      </span>
                    ) : (
                      <span className="font-mono text-success">
                        Remaining: RM {(remainingBudgetSen / 100).toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWithinBudgetOnly((prev) => !prev)}
                      aria-pressed={withinBudgetOnly}
                      className={`rounded-[2px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                        withinBudgetOnly
                          ? "border-gold-500 bg-gold-500/15 text-gold-300"
                          : "border-ivory/20 bg-canvas text-pearl hover:text-ivory"
                      }`}
                    >
                      {withinBudgetOnly ? "Within Budget Only" : "Showing All · Filter to Budget"}
                    </button>
                    {withinBudgetOnly && hiddenOverBudgetExtrasCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setWithinBudgetOnly(false)}
                        className="rounded-[2px] border border-ivory/15 bg-canvas px-3 py-1.5 text-xs text-pearl hover:border-gold-500 hover:text-ivory"
                      >
                        Show Over-Budget (+{hiddenOverBudgetExtrasCount})
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2" role="tablist">
                  {[
                    { id: "flowers" as const, label: `Flowers (${extrasCounts.flowers})`, icon: Flower2 },
                    { id: "chocolates" as const, label: `Chocolates (${extrasCounts.chocolates})`, icon: Gift },
                    {
                      id: "cards" as const,
                      label: `Personalised Cards (${extrasCounts.cards})`,
                      icon: MessageSquareHeart,
                    },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = extrasTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setExtrasTab(tab.id)}
                        className={`inline-flex items-center gap-2 rounded-[2px] border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                          active
                            ? "border-gold-500 bg-surface-hover text-ivory"
                            : "border-ivory/[0.08] bg-surface text-pearl hover:text-ivory"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {extraProducts.length === 0 ? (
                  <div className="space-y-3 rounded-[4px] border border-ivory/[0.08] bg-surface p-6 text-center">
                    <p className="font-serif text-xl text-ivory">
                      No remaining items in this tab fit within RM {(remainingBudgetSen / 100).toFixed(2)}.
                    </p>
                    <p className="text-xs text-pearl">
                      Increase your target budget or reveal over-budget items to add this finishing touch.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-1">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() =>
                          setConfig((prev) => ({
                            ...prev,
                            budgetSen: Math.min(MAX_BUDGET_SEN, prev.budgetSen + 10000),
                          }))
                        }
                      >
                        Increase Budget (+RM 100)
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setWithinBudgetOnly(false)}
                      >
                        Show Over-Budget Items
                      </Button>
                    </div>
                  </div>
                ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {extraProducts.map((product) => {
                    const qty = getSelectedQty(product.id);
                    const fitsBox = product.packagingCompatibility.compatibleBoxSizes.includes(
                      config.boxSize
                    );
                    const itemOverBudgetSen =
                      qty === 0 && product.priceSen > remainingBudgetSen
                        ? product.priceSen - remainingBudgetSen
                        : 0;

                    return (
                      <Card key={product.id} className="flex flex-col overflow-hidden">
                        <div className="flex gap-4 p-4">
                          <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[3px] bg-elevated">
                            <Image
                              src={product.images[0].url}
                              alt={product.images[0].alt}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <Badge variant="gold">
                                {product.packagingCompatibility.capacityUnits} CU
                              </Badge>
                              {itemOverBudgetSen > 0 && (
                                <Badge variant="warning">
                                  Over by +RM {(itemOverBudgetSen / 100).toFixed(0)}
                                </Badge>
                              )}
                            </div>
                            <p className="truncate font-serif text-xl text-ivory">{product.name}</p>
                            <p className="line-clamp-2 text-xs text-pearl">{product.subtitle}</p>
                            <PriceText sen={product.priceSen} className="block pt-1 text-sm" />
                          </div>
                        </div>

                        <div className="mt-auto flex items-center justify-between border-t border-ivory/[0.06] px-4 py-3">
                          {!fitsBox ? (
                            <button
                              type="button"
                              onClick={() =>
                                setConfig((prev) => ({
                                  ...prev,
                                  boxSize:
                                    product.packagingCompatibility.compatibleBoxSizes[0] ?? "grand",
                                }))
                              }
                              className="text-xs font-medium text-warning underline underline-offset-4"
                            >
                              Requires {product.packagingCompatibility.compatibleBoxSizes.join("/")} box
                            </button>
                          ) : (
                            <span className="text-[11px] text-mist">
                              {product.inventory} available
                            </span>
                          )}

                          {qty > 0 ? (
                            <div className="flex items-center gap-2">
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => updateItemQty(product.id, -1)}
                              >
                                −
                              </Button>
                              <span className="font-mono text-xs text-ivory">{qty}</span>
                              <Button
                                variant="secondary"
                                size="sm"
                                disabled={qty >= product.inventory}
                                onClick={() => updateItemQty(product.id, 1)}
                              >
                                +
                              </Button>
                            </div>
                          ) : (
                            <Button
                              variant="primary"
                              size="sm"
                              disabled={!fitsBox || product.inventory <= 0}
                              onClick={() => updateItemQty(product.id, 1)}
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add</span>
                            </Button>
                          )}
                        </div>
                      </Card>
                    );
                  })}
                </div>
                )}
              </div>
            )}
            {step === 5 && (
              <div className="space-y-8 rounded-[6px] border border-ivory/[0.08] bg-elevated p-6 sm:p-8">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    1. Ribbon Finish
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {(Object.values(RIBBON_OPTIONS) as (typeof RIBBON_OPTIONS)[RibbonOptionId][]).map(
                      (opt) => {
                        const active = config.packaging.ribbonId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setConfig((prev) => ({
                                ...prev,
                                packaging: { ...prev.packaging, ribbonId: opt.id },
                              }))
                            }
                            className={`flex items-center gap-3 rounded-[4px] border p-4 text-left ${
                              active
                                ? "border-gold-500 bg-surface-hover"
                                : "border-ivory/[0.08] bg-surface hover:border-ivory/25"
                            }`}
                          >
                            <span
                              className="h-7 w-7 shrink-0 rounded-full border border-white/20"
                              style={{ backgroundColor: opt.swatchHex }}
                            />
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-ivory">{opt.label}</p>
                              <p className="text-xs text-pearl">{opt.description}</p>
                            </div>
                            <span className="font-mono text-xs text-gold-300">
                              {opt.feeSen === 0 ? "Included" : `+RM ${(opt.feeSen / 100).toFixed(0)}`}
                            </span>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="space-y-3 border-t border-ivory/[0.08] pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    2. Interior Box Lining
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {(Object.values(LINER_OPTIONS) as (typeof LINER_OPTIONS)[LinerOptionId][]).map(
                      (opt) => {
                        const active = config.packaging.linerId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setConfig((prev) => ({
                                ...prev,
                                packaging: { ...prev.packaging, linerId: opt.id },
                              }))
                            }
                            className={`rounded-[4px] border p-4 text-left ${
                              active
                                ? "border-gold-500 bg-surface-hover"
                                : "border-ivory/[0.08] bg-surface hover:border-ivory/25"
                            }`}
                          >
                            <span
                              className="mb-2 block h-5 w-10 rounded-[2px] border border-white/20"
                              style={{ backgroundColor: opt.swatchHex }}
                            />
                            <p className="text-sm font-semibold text-ivory">{opt.label}</p>
                            <p className="mt-0.5 text-xs text-pearl">{opt.description}</p>
                            <p className="mt-2 font-mono text-xs text-gold-300">
                              {opt.feeSen === 0 ? "Included" : `+RM ${(opt.feeSen / 100).toFixed(0)}`}
                            </p>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="space-y-3 border-t border-ivory/[0.08] pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    3. Wax Seal &amp; Gift Slip
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {(Object.values(WAX_SEAL_OPTIONS) as (typeof WAX_SEAL_OPTIONS)[WaxSealOptionId][]).map(
                      (opt) => {
                        const active = config.packaging.waxSealId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setConfig((prev) => ({
                                ...prev,
                                packaging: { ...prev.packaging, waxSealId: opt.id },
                              }))
                            }
                            className={`rounded-[4px] border p-4 text-left ${
                              active
                                ? "border-gold-500 bg-surface-hover"
                                : "border-ivory/[0.08] bg-surface hover:border-ivory/25"
                            }`}
                          >
                            <p className="text-sm font-semibold text-ivory">{opt.label}</p>
                            <p className="mt-0.5 text-xs text-pearl">{opt.description}</p>
                            <p className="mt-2 font-mono text-xs text-gold-300">
                              {opt.feeSen === 0 ? "Included" : `+RM ${(opt.feeSen / 100).toFixed(0)}`}
                            </p>
                          </button>
                        );
                      }
                    )}
                  </div>

                  <label className="mt-3 flex cursor-pointer items-center gap-3 rounded-[4px] border border-ivory/[0.08] bg-surface p-4 text-xs text-ivory-soft">
                    <input
                      type="checkbox"
                      checked={config.packaging.priceHiddenSlip}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          packaging: { ...prev.packaging, priceHiddenSlip: e.target.checked },
                        }))
                      }
                      className="h-4 w-4 accent-[#D4AF72]"
                    />
                    <span>
                      Include price-hidden unboxing slip (recommended for direct Malaysian delivery)
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* STEP 6: PERSONALISED MESSAGE */}
            {step === 6 && (
              <div className="space-y-6 rounded-[6px] border border-ivory/[0.08] bg-elevated p-6 sm:p-8">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    Uncoated Ivory Cotton Card
                  </p>
                  <Heading as="h2" className="text-3xl">
                    Write Your Personalised Message
                  </Heading>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="recipient-name" className="mb-1.5 block text-xs text-pearl">
                      Recipient Name
                    </label>
                    <input
                      id="recipient-name"
                      type="text"
                      maxLength={60}
                      value={config.messageCard.recipientName}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          messageCard: { ...prev.messageCard, recipientName: e.target.value },
                        }))
                      }
                      placeholder="e.g. Daniel"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-surface px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="sender-name" className="mb-1.5 block text-xs text-pearl">
                      From (Sender Name)
                    </label>
                    <input
                      id="sender-name"
                      type="text"
                      maxLength={60}
                      value={config.messageCard.senderName}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          messageCard: { ...prev.messageCard, senderName: e.target.value },
                        }))
                      }
                      placeholder="e.g. Aina"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-surface px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-pearl">
                    <label htmlFor="card-message">Card Message</label>
                    <span className="font-mono">{config.messageCard.message.length}/240</span>
                  </div>
                  <textarea
                    id="card-message"
                    rows={4}
                    maxLength={240}
                    value={config.messageCard.message}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        messageCard: { ...prev.messageCard, message: e.target.value },
                      }))
                    }
                    placeholder="Write a personal note to be printed on your ivory cotton card..."
                    className="w-full rounded-[2px] border border-ivory/15 bg-surface p-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-pearl">Need inspiration? Tap to insert:</p>
                  <div className="flex flex-wrap gap-2">
                    {MESSAGE_INSPIRATION[config.occasion].map((line) => (
                      <button
                        key={line}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({
                            ...prev,
                            messageCard: { ...prev.messageCard, message: line },
                          }))
                        }
                        className="rounded-[2px] border border-ivory/15 bg-surface px-3 py-1.5 text-left text-xs text-ivory-muted hover:border-gold-500 hover:text-ivory"
                      >
                        &ldquo;{line}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Ivory Paper Card Preview */}
                <Card variant="paper">
                  <CardContent className="space-y-3 p-6">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-paper-muted">
                      <span>Ivory Cotton Card Preview</span>
                      <span>A U R E V É</span>
                    </div>
                    {config.messageCard.recipientName && (
                      <p className="font-serif text-base text-paper-ink">
                        Dear {config.messageCard.recipientName},
                      </p>
                    )}
                    <p className="font-serif text-xl italic text-paper-ink">
                      {config.messageCard.message.trim() ||
                        "Your handwritten-style message will appear here."}
                    </p>
                    {config.messageCard.senderName && (
                      <p className="text-right font-serif text-base text-paper-ink">
                        — {config.messageCard.senderName}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* STEP 7: REVIEW & SAVED DRAFTS */}
            {step === 7 && (
              <div className="space-y-6 rounded-[6px] border border-ivory/[0.08] bg-elevated p-6 sm:p-8">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    Final Verification &amp; Persistence
                  </p>
                  <Heading as="h2" className="text-3xl">
                    Review Your Gift &amp; Saved Drafts
                  </Heading>
                </div>

                <div className="grid gap-4 rounded-[4px] border border-ivory/[0.08] bg-surface p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.1em] text-mist">
                      Recipient &amp; Occasion
                    </p>
                    <p className="mt-1 font-serif text-xl capitalize text-ivory">
                      {config.recipient} · {config.occasion}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.1em] text-mist">
                      Box &amp; Finishing
                    </p>
                    <p className="mt-1 text-sm text-ivory-soft">
                      {evaluation.box.name} · {RIBBON_OPTIONS[config.packaging.ribbonId].label} ·{" "}
                      {LINER_OPTIONS[config.packaging.linerId].label}
                    </p>
                  </div>
                </div>

                {/* Save Named Draft */}
                <div className="space-y-3 rounded-[4px] border border-gold-500/20 bg-surface p-5">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    <Bookmark className="h-3.5 w-3.5" />
                    Save This Configuration as a Draft
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="text"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      placeholder="Optional draft title (e.g. Daniel's Birthday Box)"
                      className="h-11 flex-1 rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                    <Button variant="secondary" disabled={isSavingDraft} onClick={handleSaveDraft}>
                      <Bookmark className="h-4 w-4" />
                      <span>Save Draft</span>
                    </Button>
                  </div>
                </div>

                {/* Saved Drafts List */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pearl">
                    Saved Gift Drafts ({drafts.length})
                  </p>
                  {drafts.length === 0 ? (
                    <p className="rounded-[4px] border border-dashed border-ivory/15 p-4 text-xs text-mist">
                      No saved drafts yet. Save your configuration above to resume it anytime.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {drafts.map((draft) => (
                        <div
                          key={draft.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-ivory/[0.08] bg-surface p-4"
                        >
                          <div>
                            <p className="font-serif text-lg text-ivory">{draft.name}</p>
                            <p className="text-xs text-pearl">
                              {draft.evaluation.items.length} item(s) ·{" "}
                              <PriceText
                                sen={draft.evaluation.pricing.totalSen}
                                className="text-xs"
                              />
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => {
                                setConfig(draft.config);
                                setActionFeedback({
                                  type: "success",
                                  text: `Loaded draft "${draft.name}".`,
                                });
                              }}
                            >
                              Load Draft
                            </Button>
                            <button
                              type="button"
                              aria-label={`Delete draft ${draft.name}`}
                              onClick={() => void handleDeleteDraft(draft.id)}
                              className="p-2 text-mist hover:text-error"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-pearl">
                  <PackageCheck className="h-4 w-4 text-gold-500" aria-hidden="true" />
                  <span>
                    Ready? Use &ldquo;Add Custom Gift to Bag&rdquo; in the summary panel to place
                    this server-verified gift box into your bag.
                  </span>
                </div>
              </div>
            )}

            {/* Step Navigation Footer */}
            <div className="flex items-center justify-between border-t border-ivory/[0.08] pt-4">
              <Button
                variant="ghost"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Step</span>
              </Button>

              {step < STEPS.length ? (
                <Button
                  variant="primary"
                  onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
                >
                  <span>Next: {STEPS[step].title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  variant="primary"
                  disabled={!evaluation.isValidForCart || isAddingToCart || isSyncingPrice}
                  onClick={handleAddToCart}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Add Custom Gift to Bag</span>
                </Button>
              )}
            </div>
          </div>

          {/* Right: Persistent Desktop Summary & Mobile Expandable Sheet */}
          <div className="lg:col-span-4">
            <BuilderSummaryPanel
              config={config}
              evaluation={evaluation}
              isSyncingPrice={isSyncingPrice}
              isSavingDraft={isSavingDraft}
              isAddingToCart={isAddingToCart}
              actionFeedback={actionFeedback}
              onUpdateQty={updateItemQty}
              onRemoveItem={removeItem}
              onSaveDraft={handleSaveDraft}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
