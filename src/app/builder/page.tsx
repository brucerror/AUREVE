import React from "react";
import { SiteShell } from "@/components/layout";
import { GiftBuilderWorkspace } from "@/components/builder/GiftBuilderWorkspace";
import type { BoxSizeCode } from "@/types/catalog";

export const metadata = {
  title: "The Gift Atelier — Custom Gift Box Builder",
  description:
    "Compose a bespoke AUREVÉ gift box with real fragrance, watches, jewellery, flowers, chocolates, and personalised cotton cards.",
};

export default async function GiftBuilderPage({
  searchParams,
}: {
  searchParams: Promise<{ preselect?: string; box?: string; draft?: string }>;
}) {
  const { preselect, box, draft } = await searchParams;
  const validBox: BoxSizeCode | undefined =
    box === "petite" || box === "signature" || box === "grand" ? box : undefined;

  return (
    <SiteShell>
      <GiftBuilderWorkspace
        preselectProductId={preselect}
        initialBoxSize={validBox}
        initialDraftId={draft}
      />
    </SiteShell>
  );
}
