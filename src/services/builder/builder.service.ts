import { z } from "zod";
import { CatalogService } from "@/services/catalog/catalog.service";
import type { BoxSizeCode, CatalogProduct } from "@/types/catalog";
import type {
  BoxTierSpec,
  BuilderEvaluationResult,
  GiftBuilderConfigInput,
  LinerOptionId,
  PackagingOptionSpec,
  RibbonOptionId,
  ServerEvaluatedItem,
  ValidationIssue,
  WaxSealOptionId,
} from "@/types/builder";

export const MIN_BUDGET_SEN = 10000; // RM 100
export const MAX_BUDGET_SEN = 150000; // RM 1,500

export const BOX_TIER_SPECS: Record<BoxSizeCode, BoxTierSpec> = {
  petite: {
    id: "petite",
    name: "Petite Box",
    capacityUnits: 6,
    maxWeightGrams: 1500,
    basePriceSen: 1800,
    dimensions: "20 × 20 × 9 cm",
    idealFor: "2–3 intimate keepsakes (e.g. Perfume + Chocolates + Card)",
    gridCols: 2,
    slotCount: 4,
  },
  signature: {
    id: "signature",
    name: "Signature Box",
    capacityUnits: 12,
    maxWeightGrams: 3500,
    basePriceSen: 2800,
    dimensions: "28 × 24 × 11 cm",
    idealFor: "4–5 balanced pieces across Fragrance, Watches, Blooms & Cacao",
    gridCols: 3,
    slotCount: 6,
  },
  grand: {
    id: "grand",
    name: "Grand Box",
    capacityUnits: 20,
    maxWeightGrams: 6000,
    basePriceSen: 3800,
    dimensions: "34 × 28 × 13 cm",
    idealFor: "6–8 milestone pieces including full bouquets & jewellery chests",
    gridCols: 4,
    slotCount: 8,
  },
};

export const RIBBON_OPTIONS: Record<RibbonOptionId, PackagingOptionSpec<RibbonOptionId>> = {
  "champagne-satin": {
    id: "champagne-satin",
    label: "Champagne Satin",
    description: "Double-faced champagne gold satin bow",
    feeSen: 0,
    swatchHex: "#D4AF72",
  },
  "obsidian-grosgrain": {
    id: "obsidian-grosgrain",
    label: "Obsidian Grosgrain",
    description: "Architectural matte black woven ribbon",
    feeSen: 0,
    swatchHex: "#1E1C24",
  },
  "crimson-velvet": {
    id: "crimson-velvet",
    label: "Crimson Velvet",
    description: "Plush deep rose-crimson velvet ribbon",
    feeSen: 800,
    swatchHex: "#7A2838",
  },
  "forest-silk": {
    id: "forest-silk",
    label: "Forest Silk",
    description: "Deep emerald-slate silk ribbon",
    feeSen: 800,
    swatchHex: "#1F3A3A",
  },
};

export const LINER_OPTIONS: Record<LinerOptionId, PackagingOptionSpec<LinerOptionId>> = {
  "obsidian-velvet": {
    id: "obsidian-velvet",
    label: "Obsidian Velvet Tray",
    description: "Signature charcoal-black velvet cushioning",
    feeSen: 0,
    swatchHex: "#15131B",
  },
  "warm-ivory-silk": {
    id: "warm-ivory-silk",
    label: "Warm Ivory Silk",
    description: "Pleated ivory silk-touch interior lining",
    feeSen: 1000,
    swatchHex: "#EFE6D8",
  },
  "sandstone-linen": {
    id: "sandstone-linen",
    label: "Sandstone Linen",
    description: "Textured natural linen-weave interior",
    feeSen: 600,
    swatchHex: "#C9BCA6",
  },
};

export const WAX_SEAL_OPTIONS: Record<WaxSealOptionId, PackagingOptionSpec<WaxSealOptionId>> = {
  "gold-aureve": {
    id: "gold-aureve",
    label: "Gold AUREVÉ Seal",
    description: "Hand-stamped champagne gold wax emblem on cotton card",
    feeSen: 600,
    swatchHex: "#D4AF72",
  },
  "ivory-crest": {
    id: "ivory-crest",
    label: "Ivory Crest Seal",
    description: "Warm pearl-ivory wax stamp",
    feeSen: 600,
    swatchHex: "#E8DFD1",
  },
  none: {
    id: "none",
    label: "No Wax Seal",
    description: "Clean minimalist cotton card closure",
    feeSen: 0,
    swatchHex: "#302D38",
  },
};

/**
 * Strict Zod schema for incoming builder configuration.
 * Unknown/client-supplied price fields are stripped automatically so
 * frontend state can never tamper with server-authoritative pricing.
 */
export const BuilderConfigInputSchema = z.object({
  recipient: z.enum(["her", "him", "friend", "parents", "colleague"]),
  occasion: z.enum(["birthday", "anniversary", "celebrations", "appreciation", "festive"]),
  budgetSen: z.number().int(),
  boxSize: z.enum(["petite", "signature", "grand"]),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1).max(10),
      })
    )
    .max(20),
  packaging: z.object({
    ribbonId: z.enum(["champagne-satin", "obsidian-grosgrain", "crimson-velvet", "forest-silk"]),
    linerId: z.enum(["obsidian-velvet", "warm-ivory-silk", "sandstone-linen"]),
    waxSealId: z.enum(["gold-aureve", "ivory-crest", "none"]),
    priceHiddenSlip: z.boolean(),
  }),
  messageCard: z.object({
    recipientName: z.string().max(60),
    senderName: z.string().max(60),
    message: z.string().max(240),
  }),
});

const EXTRA_CATEGORIES = new Set(["flowers", "chocolates", "cards"]);

export const BuilderService = {
  getDefaultConfig(preselectProductId?: string): GiftBuilderConfigInput {
    let recipient: GiftBuilderConfigInput["recipient"] = "her";
    let boxSize: BoxSizeCode = "signature";
    const items: GiftBuilderConfigInput["items"] = [];

    if (preselectProductId) {
      const product = CatalogService.listProducts().find(
        (p) => p.id === preselectProductId && p.packagingCompatibility.builderEligible
      );
      if (product) {
        items.push({ productId: product.id, quantity: 1 });
        if (product.attributes.recipientTags.includes("him")) {
          recipient = "him";
        } else if (product.attributes.recipientTags.includes("her")) {
          recipient = "her";
        }
        if (!product.packagingCompatibility.compatibleBoxSizes.includes(boxSize)) {
          boxSize = product.packagingCompatibility.compatibleBoxSizes[0] ?? "grand";
        }
      }
    }

    return {
      recipient,
      occasion: "birthday",
      budgetSen: 35000,
      boxSize,
      items,
      packaging: {
        ribbonId: "champagne-satin",
        linerId: "obsidian-velvet",
        waxSealId: "gold-aureve",
        priceHiddenSlip: true,
      },
      messageCard: {
        recipientName: "",
        senderName: "",
        message: "",
      },
    };
  },

  evaluateConfiguration(rawInput: GiftBuilderConfigInput): BuilderEvaluationResult {
    const box = BOX_TIER_SPECS[rawInput.boxSize];
    const issues: ValidationIssue[] = [];

    // 1. Budget min/max constraint
    const budgetValid =
      rawInput.budgetSen >= MIN_BUDGET_SEN && rawInput.budgetSen <= MAX_BUDGET_SEN;
    if (!budgetValid) {
      issues.push({
        code: "BUDGET_OUT_OF_RANGE",
        severity: "error",
        message: `Target budget must be between RM ${(MIN_BUDGET_SEN / 100).toFixed(0)} and RM ${(MAX_BUDGET_SEN / 100).toFixed(0)}.`,
      });
    }

    // 2. Empty box check
    if (rawInput.items.length === 0) {
      issues.push({
        code: "EMPTY_BOX",
        severity: "error",
        message: "Select at least one eligible product from the catalogue to compose your box.",
      });
    }

    // Merge duplicate productIds cleanly
    const mergedQuantities = new Map<string, number>();
    for (const item of rawInput.items) {
      mergedQuantities.set(item.productId, (mergedQuantities.get(item.productId) ?? 0) + item.quantity);
    }

    const allProducts = CatalogService.listProducts();
    const productById = new Map<string, CatalogProduct>(allProducts.map((p) => [p.id, p]));

    const evaluatedItems: ServerEvaluatedItem[] = [];
    let itemsSubtotalSen = 0;
    let extrasSubtotalSen = 0;
    let totalCapacityUnits = 0;
    let totalWeightGrams = 0;

    for (const [productId, quantity] of mergedQuantities.entries()) {
      const product = productById.get(productId);
      if (!product || !product.isActive) {
        issues.push({
          code: "PRODUCT_NOT_FOUND",
          severity: "error",
          productId,
          message: `Product "${productId}" is unavailable in the active catalogue.`,
        });
        continue;
      }

      if (!product.packagingCompatibility.builderEligible) {
        issues.push({
          code: "PRODUCT_INELIGIBLE",
          severity: "error",
          productId,
          message: `"${product.name}" is a pre-composed box and cannot be placed inside another custom box.`,
        });
      }

      if (product.availability === "out_of_stock" || product.inventory <= 0) {
        issues.push({
          code: "OUT_OF_STOCK",
          severity: "error",
          productId,
          message: `"${product.name}" is currently out of stock.`,
        });
      } else if (quantity > product.inventory) {
        issues.push({
          code: "INSUFFICIENT_INVENTORY",
          severity: "error",
          productId,
          message: `Only ${product.inventory} unit(s) of "${product.name}" remain in stock (requested ${quantity}).`,
        });
      }

      if (!product.packagingCompatibility.compatibleBoxSizes.includes(box.id)) {
        issues.push({
          code: "INCOMPATIBLE_BOX_SIZE",
          severity: "error",
          productId,
          message: `"${product.name}" requires a ${product.packagingCompatibility.compatibleBoxSizes.join(" or ")} box and does not fit in the ${box.name}.`,
        });
      }

      const lineTotalSen = product.priceSen * quantity;
      const lineCapacityUnits = product.packagingCompatibility.capacityUnits * quantity;
      const lineWeightGrams = product.attributes.weightGrams * quantity;

      if (EXTRA_CATEGORIES.has(product.category)) {
        extrasSubtotalSen += lineTotalSen;
      } else {
        itemsSubtotalSen += lineTotalSen;
      }

      totalCapacityUnits += lineCapacityUnits;
      totalWeightGrams += lineWeightGrams;

      evaluatedItems.push({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        imageUrl: product.images[0]?.url ?? "/images/catalog/him-box-1.jpg",
        imageAlt: product.images[0]?.alt ?? product.name,
        quantity,
        unitPriceSen: product.priceSen,
        lineTotalSen,
        unitCapacityUnits: product.packagingCompatibility.capacityUnits,
        lineCapacityUnits,
        unitWeightGrams: product.attributes.weightGrams,
        lineWeightGrams,
        inventoryAvailable: product.inventory,
        compatibleBoxSizes: product.packagingCompatibility.compatibleBoxSizes,
      });
    }

    // 3. Capacity & Weight validation
    if (totalCapacityUnits > box.capacityUnits) {
      issues.push({
        code: "CAPACITY_EXCEEDED",
        severity: "error",
        message: `Selected items use ${totalCapacityUnits} CU, exceeding the ${box.name} limit of ${box.capacityUnits} CU. Upgrade box size or remove an item.`,
      });
    }

    if (totalWeightGrams > box.maxWeightGrams) {
      issues.push({
        code: "WEIGHT_EXCEEDED",
        severity: "error",
        message: `Total weight (${(totalWeightGrams / 1000).toFixed(2)} kg) exceeds the ${box.name} limit of ${(box.maxWeightGrams / 1000).toFixed(1)} kg.`,
      });
    }

    // 4. Server-authoritative packaging & total pricing
    const ribbon = RIBBON_OPTIONS[rawInput.packaging.ribbonId];
    const liner = LINER_OPTIONS[rawInput.packaging.linerId];
    const waxSeal = WAX_SEAL_OPTIONS[rawInput.packaging.waxSealId];
    const packagingFeeSen = ribbon.feeSen + liner.feeSen + waxSeal.feeSen;
    const boxFeeSen = box.basePriceSen;
    const totalSen = boxFeeSen + itemsSubtotalSen + extrasSubtotalSen + packagingFeeSen;

    const withinBudget = totalSen <= rawInput.budgetSen;
    const remainingBudgetSen = Math.max(0, rawInput.budgetSen - totalSen);
    const overBudgetSen = Math.max(0, totalSen - rawInput.budgetSen);

    if (budgetValid && !withinBudget) {
      issues.push({
        code: "OVER_BUDGET",
        severity: "warning",
        message: `Current composition (RM ${(totalSen / 100).toFixed(2)}) exceeds your RM ${(rawInput.budgetSen / 100).toFixed(2)} target budget by RM ${(overBudgetSen / 100).toFixed(2)}.`,
      });
    }

    const hasBlockingError = issues.some((issue) => issue.severity === "error");

    return {
      box,
      items: evaluatedItems,
      totalCapacityUnits,
      maxCapacityUnits: box.capacityUnits,
      totalWeightGrams,
      maxWeightGrams: box.maxWeightGrams,
      pricing: {
        boxFeeSen,
        itemsSubtotalSen,
        extrasSubtotalSen,
        packagingFeeSen,
        totalSen,
        budgetSen: rawInput.budgetSen,
        withinBudget,
        remainingBudgetSen,
        overBudgetSen,
      },
      issues,
      isValidForCart: !hasBlockingError && evaluatedItems.length > 0,
    };
  },
};
