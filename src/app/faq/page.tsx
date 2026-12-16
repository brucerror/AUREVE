import React from "react";
import { SiteShell } from "@/components/layout";
import { FaqAccordion } from "@/components/support/FaqAccordion";

export const metadata = {
  title: "FAQs — Help Centre",
  description:
    "Frequently asked questions about AUREVÉ Gift Builder, Malaysian delivery zones, DuitNow QR / Touch 'n Go / Maybank payments, and returns.",
};

export default function FaqPage() {
  return (
    <SiteShell>
      <FaqAccordion />
    </SiteShell>
  );
}
