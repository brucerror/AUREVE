import React from "react";
import { SiteShell } from "@/components/layout";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export const metadata = {
  title: "Gifts for Her",
  description:
    "Fine fragrance, sculptural blooms, jewellery, silk keepsakes, and curated gift sets composed for her.",
};

export default function GiftsForHerPage() {
  return (
    <SiteShell>
      <CatalogExplorer
        eyebrow="Recipient Edit · For Her"
        title="Gifts for Her"
        description="Warm fragrance, sculptural botanicals, fine links, and single-origin cacao—thoughtfully composed for birthdays, anniversaries, and quiet milestones."
        lockedRecipient="her"
      />
    </SiteShell>
  );
}
