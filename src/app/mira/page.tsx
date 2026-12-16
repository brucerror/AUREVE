import React from "react";
import { SiteShell } from "@/components/layout";
import { MiraConciergeWorkspace } from "@/components/mira/MiraConciergeWorkspace";

export const metadata = {
  title: "Mira — Intelligent Gifting Concierge",
  description:
    "Chat with Mira, AUREVÉ's intelligent Malaysian gifting concierge grounded in live catalogue stock and server-side RM pricing.",
};

export default async function MiraPage({
  searchParams,
}: {
  searchParams: Promise<{ prompt?: string }>;
}) {
  const { prompt } = await searchParams;

  return (
    <SiteShell>
      <MiraConciergeWorkspace initialPrompt={prompt} />
    </SiteShell>
  );
}
