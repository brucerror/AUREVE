import type { BoxSizeCode, OccasionSlug, ProductCategory, RecipientSlug } from "./catalog";
import type { BuilderEvaluationResult, GiftBuilderConfigInput } from "./builder";

export type MiraToolName =
  | "search_products"
  | "check_inventory"
  | "calculate_gift_budget"
  | "compare_products"
  | "recommend_gift_combination"
  | "create_gift_draft"
  | "update_gift_draft"
  | "add_to_cart";

export interface MiraToolTrace {
  tool: MiraToolName;
  args: Record<string, unknown>;
  ok: boolean;
  summary: string;
}

export interface MiraSlots {
  recipient?: RecipientSlug;
  genderHint?: "her" | "him";
  occasion?: OccasionSlug;
  budgetSen?: number;
  strictBudget?: boolean;
  preferredCategories: ProductCategory[];
  preferences: string[];
  boxSize?: BoxSizeCode;
}

export interface MiraRecommendationOption {
  id: string;
  label: string;
  rationale: string;
  config: GiftBuilderConfigInput;
  evaluation: BuilderEvaluationResult;
}

export interface MiraComparisonRow {
  productId: string;
  slug: string;
  name: string;
  category: ProductCategory;
  priceSen: number;
  capacityUnits: number;
  weightGrams: number;
  inventory: number;
  compatibleBoxSizes: BoxSizeCode[];
  editionBadge: string;
  imageUrl: string;
}

export interface MiraPendingConfirmation {
  id: string;
  action: "add_to_cart" | "update_gift_draft";
  draftId: string;
  summary: string;
  totalSen: number;
  proposedConfig?: GiftBuilderConfigInput;
}

export interface MiraMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  toolTraces?: MiraToolTrace[];
  recommendations?: MiraRecommendationOption[];
  comparison?: MiraComparisonRow[];
  followUpQuestions?: string[];
  draftId?: string;
}

export interface MiraConversationState {
  conversationId: string;
  createdAt: string;
  updatedAt: string;
  slots: MiraSlots;
  activeDraftId?: string;
  activeConfig?: GiftBuilderConfigInput;
  lastRecommendations: MiraRecommendationOption[];
  pendingConfirmation?: MiraPendingConfirmation | null;
  redactedPiiCount: number;
  messages: MiraMessage[];
}
