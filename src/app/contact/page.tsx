import React from "react";
import { SiteShell } from "@/components/layout";
import { ContactWorkspace } from "@/components/support/ContactWorkspace";

export const metadata = {
  title: "Contact Us & Support Plan",
  description:
    "Submit enquiries, complaints, order fulfilment requests, or after-sales support tickets to the AUREVÉ team.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <ContactWorkspace />
    </SiteShell>
  );
}
