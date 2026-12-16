import { describe, expect, it } from "vitest";
import { CatalogService } from "@/services/catalog/catalog.service";

describe("CatalogService", () => {
  it("contains all 54 ASSETS products with no inactive items", () => {
    const all = CatalogService.listProducts();
    expect(all.length).toBe(54);
    expect(all.some((p) => p.slug === "archived-seasonal-edition")).toBe(false);
    expect(CatalogService.getProductBySlug("archived-seasonal-edition")).toBeNull();
  });

  it("enforces strict gender separation between For Him and For Her", () => {
    const him = CatalogService.listProducts({ recipient: "him" });
    const her = CatalogService.listProducts({ recipient: "her" });

    expect(him.length).toBe(17);
    expect(her.length).toBe(20);

    expect(him.every((p) => p.attributes.recipientTags.includes("him"))).toBe(true);
    expect(him.some((p) => p.attributes.recipientTags.includes("her"))).toBe(false);
    expect(him.some((p) => p.slug === "obsidian-ember-eau-de-parfum")).toBe(true);

    expect(her.every((p) => p.attributes.recipientTags.includes("her"))).toBe(true);
    expect(her.some((p) => p.attributes.recipientTags.includes("him"))).toBe(false);
    expect(her.some((p) => p.slug === "obsidian-ember-eau-de-parfum")).toBe(false);
    expect(her.some((p) => p.slug === "crimson-beauty-makeup-set")).toBe(true);
  });

  it("separates Flowers, Chocolates, and Personalised Cards into dedicated categories", () => {
    const flowers = CatalogService.listProducts({ category: "flowers" });
    const chocolates = CatalogService.listProducts({ category: "chocolates" });
    const cards = CatalogService.listProducts({ category: "cards" });

    expect(flowers.length).toBe(6);
    expect(chocolates.length).toBe(5);
    expect(cards.length).toBe(6);

    expect([...flowers, ...chocolates, ...cards].some((p) => p.attributes.recipientTags.includes("him"))).toBe(
      false
    );
    expect([...flowers, ...chocolates, ...cards].some((p) => p.attributes.recipientTags.includes("her"))).toBe(
      false
    );
  });

  it("filters by search query and boxSize and sorts prices accurately", () => {
    const velvet = CatalogService.listProducts({ q: "Velvet" });
    expect(velvet.length).toBeGreaterThan(0);

    const petite = CatalogService.listProducts({ boxSize: "petite" });
    expect(petite.every((p) => p.packagingCompatibility.compatibleBoxSizes.includes("petite"))).toBe(
      true
    );

    const asc = CatalogService.listProducts({ sort: "price_asc" });
    const desc = CatalogService.listProducts({ sort: "price_desc" });

    expect(asc[0].priceSen).toBeLessThanOrEqual(asc[asc.length - 1].priceSen);
    expect(desc[0].priceSen).toBeGreaterThanOrEqual(desc[desc.length - 1].priceSen);
  });
});
