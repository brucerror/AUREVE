import React from "react";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { CATEGORY_METADATA } from "@/data/fixtures/catalog.fixtures";
import type { ProductCategory } from "@/types/catalog";

const VALID_CATEGORIES = Object.keys(CATEGORY_METADATA) as ProductCategory[];

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!VALID_CATEGORIES.includes(category as ProductCategory)) {
    notFound();
  }

  const catKey = category as ProductCategory;
  const meta = CATEGORY_METADATA[catKey];

  return (
    <SiteShell>
      <CatalogExplorer
        eyebrow={meta.eyebrow}
        title={meta.label}
        description={meta.description}
        lockedCategory={catKey}
      />
    </SiteShell>
  );
}
