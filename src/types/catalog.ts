export type ProductCategory =
  | "curated-boxes"
  | "fragrance"
  | "accessories"
  | "flowers"
  | "chocolates"
  | "cards";

export type RecipientSlug = "her" | "him" | "friend" | "parents" | "colleague";

export type OccasionSlug =
  | "birthday"
  | "anniversary"
  | "celebrations"
  | "appreciation"
  | "festive";

export type BoxSizeCode = "petite" | "signature" | "grand";

export type AvailabilityStatus = "in_stock" | "low_stock" | "out_of_stock";

export type CatalogSortOption = "featured" | "price_asc" | "price_desc" | "newest";

export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductAttributes {
  recipientTags: RecipientSlug[];
  occasionTags: OccasionSlug[];
  editionBadge: string;
  craftNotes: string;
  color?: string;
  dimensionsLabel: string;
  weightGrams: number;
  deliveryZones: string[];
}

export interface PackagingCompatibility {
  builderEligible: boolean;
  capacityUnits: number;
  compatibleBoxSizes: BoxSizeCode[];
  handlingNote?: string;
}

export interface CatalogProduct {
  id: string;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  category: ProductCategory;
  images: ProductImage[];
  priceSen: number;
  availability: AvailabilityStatus;
  inventory: number;
  attributes: ProductAttributes;
  packagingCompatibility: PackagingCompatibility;
  whatsInside?: string[];
  isActive: boolean;
  isDevelopmentFixture: true;
  featuredOrder: number;
  createdAt: string;
}

export interface CatalogFilterParams {
  q?: string;
  category?: ProductCategory;
  recipient?: RecipientSlug;
  occasion?: OccasionSlug;
  minPriceSen?: number;
  maxPriceSen?: number;
  boxSize?: BoxSizeCode;
  inStockOnly?: boolean;
  sort?: CatalogSortOption;
}
