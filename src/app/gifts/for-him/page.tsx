import React from "react";
import { SiteShell } from "@/components/layout";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export const metadata = {
  title: "Gifts for Him",
  description:
    "Precision timepieces, smoked cedarwood fragrance, matte obsidian vessels, and single-origin cacao composed for him.",
};

export default function GiftsForHimPage() {
  return (
    <SiteShell>
      <CatalogExplorer
        eyebrow="Recipient Edit · For Him"
        title="Gifts for Him"
        description="Architectural timepieces, smoked woods, matte obsidian vessels, and single-origin dark chocolate—refined, grounded, and practical."
        lockedRecipient="him"
      />
    </SiteShell>
  );
}
