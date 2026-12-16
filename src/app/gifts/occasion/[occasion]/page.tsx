import React from "react";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { OCCASION_METADATA } from "@/data/fixtures/catalog.fixtures";
import type { OccasionSlug } from "@/types/catalog";

const VALID_OCCASIONS = Object.keys(OCCASION_METADATA) as OccasionSlug[];

export default async function OccasionDetailPage({
  params,
}: {
  params: Promise<{ occasion: string }>;
}) {
  const { occasion } = await params;

  if (!VALID_OCCASIONS.includes(occasion as OccasionSlug)) {
    notFound();
  }

  const occKey = occasion as OccasionSlug;
  const meta = OCCASION_METADATA[occKey];

  return (
    <SiteShell>
      <CatalogExplorer
        eyebrow={`Occasion · ${meta.subtitle}`}
        title={meta.label}
        description={meta.description}
        lockedOccasion={occKey}
      />
    </SiteShell>
  );
}
