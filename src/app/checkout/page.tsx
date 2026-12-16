import React from "react";
import { SiteShell } from "@/components/layout";
import { CheckoutWorkspace } from "@/components/checkout/CheckoutWorkspace";

export const metadata = {
  title: "Checkout — DuitNow QR, Touch 'n Go & Maybank",
  description:
    "Complete your AUREVÉ gift order with Malaysian delivery scheduling and DuitNow QR, Touch 'n Go eWallet, or Maybank2u / MAE.",
};

export default function CheckoutPage() {
  return (
    <SiteShell>
      <CheckoutWorkspace />
    </SiteShell>
  );
}
