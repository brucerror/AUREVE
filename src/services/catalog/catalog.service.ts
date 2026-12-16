import { CATALOG_DEVELOPMENT_FIXTURES } from "@/data/fixtures/catalog.fixtures";
import type { CatalogFilterParams, CatalogProduct } from "@/types/catalog";

/**
 * Clean CatalogService repository layer.
 * Currently backed by clearly identified development fixtures; ready to swap
 * to Supabase PostgreSQL queries once the database schema is approved & seeded.
 */
export const CatalogService = {
  listProducts(params: CatalogFilterParams = {}): CatalogProduct[] {
    const query = params.q?.trim().toLowerCase() ?? "";

    const filtered = CATALOG_DEVELOPMENT_FIXTURES.filter((product) => {
      if (!product.isActive) return false;

      if (params.category && product.category !== params.category) {
        return false;
      }

      if (params.recipient && !product.attributes.recipientTags.includes(params.recipient)) {
        return false;
      }

      if (params.occasion && !product.attributes.occasionTags.includes(params.occasion)) {
        return false;
      }

      if (typeof params.minPriceSen === "number" && product.priceSen < params.minPriceSen) {
        return false;
      }

      if (typeof params.maxPriceSen === "number" && product.priceSen > params.maxPriceSen) {
        return false;
      }

      if (
        params.boxSize &&
        !product.packagingCompatibility.compatibleBoxSizes.includes(params.boxSize)
      ) {
        return false;
      }

      if (params.inStockOnly && (product.inventory <= 0 || product.availability === "out_of_stock")) {
        return false;
      }

      if (query) {
        const haystack = [
          product.name,
          product.subtitle,
          product.description,
          product.sku,
          product.category,
          product.attributes.editionBadge,
          product.attributes.craftNotes,
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });

    const sort = params.sort ?? "featured";
    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case "price_asc":
          return a.priceSen - b.priceSen;
        case "price_desc":
          return b.priceSen - a.priceSen;
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "featured":
        default:
          return a.featuredOrder - b.featuredOrder;
      }
    });

    return sorted;
  },

  getProductBySlug(slug: string): CatalogProduct | null {
    return (
      CATALOG_DEVELOPMENT_FIXTURES.find((product) => product.isActive && product.slug === slug) ??
      null
    );
  },

  getProductsByIds(ids: string[]): CatalogProduct[] {
    const idSet = new Set(ids);
    return CATALOG_DEVELOPMENT_FIXTURES.filter(
      (product) => product.isActive && idSet.has(product.id)
    );
  },

  getRelatedProducts(product: CatalogProduct, limit = 3): CatalogProduct[] {
    return CATALOG_DEVELOPMENT_FIXTURES.filter(
      (candidate) =>
        candidate.isActive &&
        candidate.id !== product.id &&
        (candidate.category === product.category ||
          candidate.attributes.recipientTags.some((t) =>
            product.attributes.recipientTags.includes(t)
          ))
    )
      .sort((a, b) => a.featuredOrder - b.featuredOrder)
      .slice(0, limit);
  },
};
