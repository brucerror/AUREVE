import type { BoxSizeCode, OccasionSlug, ProductCategory, RecipientSlug } from "./catalog";

export type RibbonOptionId = "champagne-satin" | "obsidian-grosgrain" | "crimson-velvet" | "forest-silk";
export type LinerOptionId = "obsidian-velvet" | "warm-ivory-silk" | "sandstone-linen";
export type WaxSealOptionId = "gold-aureve" | "ivory-crest" | "none";

export interface BoxTierSpec {
  id: BoxSizeCode;
  name: string;
  capacityUnits: number;
  maxWeightGrams: number;
  basePriceSen: number;
  dimensions: string;
  idealFor: string;
  gridCols: number;
  slotCount: number;
}

export interface PackagingOptionSpec<T extends string = string> {
  id: T;
  label: string;
  description: string;
  feeSen: number;
  swatchHex: string;
}

export interface GiftBuilderItemInput {
  productId: string;
  quantity: number;
}

export interface GiftPackagingConfig {
  ribbonId: RibbonOptionId;
  linerId: LinerOptionId;
  waxSealId: WaxSealOptionId;
  priceHiddenSlip: boolean;
}

export interface GiftMessageConfig {
  recipientName: string;
  senderName: string;
  message: string;
}

export interface GiftBuilderConfigInput {
  recipient: RecipientSlug;
  occasion: OccasionSlug;
  budgetSen: number;
  boxSize: BoxSizeCode;
  items: GiftBuilderItemInput[];
  packaging: GiftPackagingConfig;
  messageCard: GiftMessageConfig;
}

export interface ValidationIssue {
  code:
    | "BUDGET_OUT_OF_RANGE"
    | "OVER_BUDGET"
    | "EMPTY_BOX"
    | "PRODUCT_NOT_FOUND"
    | "PRODUCT_INELIGIBLE"
    | "OUT_OF_STOCK"
    | "INSUFFICIENT_INVENTORY"
    | "INCOMPATIBLE_BOX_SIZE"
    | "CAPACITY_EXCEEDED"
    | "WEIGHT_EXCEEDED";
  severity: "error" | "warning";
  message: string;
  productId?: string;
}

export interface ServerEvaluatedItem {
  productId: string;
  slug: string;
  name: string;
  category: ProductCategory;
  imageUrl: string;
  imageAlt: string;
  quantity: number;
  unitPriceSen: number;
  lineTotalSen: number;
  unitCapacityUnits: number;
  lineCapacityUnits: number;
  unitWeightGrams: number;
  lineWeightGrams: number;
  inventoryAvailable: number;
  compatibleBoxSizes: BoxSizeCode[];
}

export interface ServerPricingBreakdown {
  boxFeeSen: number;
  itemsSubtotalSen: number;
  extrasSubtotalSen: number;
  packagingFeeSen: number;
  totalSen: number;
  budgetSen: number;
  withinBudget: boolean;
  remainingBudgetSen: number;
  overBudgetSen: number;
}

export interface BuilderEvaluationResult {
  box: BoxTierSpec;
  items: ServerEvaluatedItem[];
  totalCapacityUnits: number;
  maxCapacityUnits: number;
  totalWeightGrams: number;
  maxWeightGrams: number;
  pricing: ServerPricingBreakdown;
  issues: ValidationIssue[];
  isValidForCart: boolean;
}

export interface SavedGiftDraft {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  config: GiftBuilderConfigInput;
  evaluation: BuilderEvaluationResult;
}

export interface CustomGiftCartItem {
  id: string;
  type: "custom_gift_box";
  createdAt: string;
  config: GiftBuilderConfigInput;
  evaluation: BuilderEvaluationResult;
}

export interface StandardProductCartItem {
  id: string;
  type: "standard_product";
  createdAt: string;
  productId: string;
  slug: string;
  name: string;
  imageUrl: string;
  unitPriceSen: number;
  quantity: number;
  lineTotalSen: number;
}

export type CartItem = CustomGiftCartItem | StandardProductCartItem;
