import React from "react";
import { SiteShell } from "@/components/layout";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export const metadata = {
  title: "Ready-Made Gift Collections",
  description:
    "Explore signature AUREVÉ ready-made gift boxes wrapped in matte obsidian and champagne silk.",
};

export default function ReadyMadeCollectionsPage() {
  return (
    <SiteShell>
      <CatalogExplorer
        eyebrow="Curated Gift Boxes"
        title="Curated Gift Boxes"
        description="Complete pre-composed AUREVÉ gift boxes for her and for him, wrapped in matte obsidian with personalised ivory cards."
        lockedCategory="curated-boxes"
      />
    </SiteShell>
  );
}
