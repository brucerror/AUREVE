import React from "react";
import { SiteShell } from "@/components/layout";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export const metadata = {
  title: "Shop All Gifts",
  description:
    "Explore the complete AUREVÉ Malaysian gifting catalogue—fragrance, accessories, flowers, single-origin chocolates, and ready-made collections.",
};

export default async function ShopAllPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  return (
    <SiteShell>
      <CatalogExplorer
        eyebrow="The Complete Catalogue"
        title="Shop All Gifts"
        description="Browse curated ready-made collections and individual atelier pieces designed to compose together."
        initialQuery={q ?? ""}
      />
    </SiteShell>
  );
}
