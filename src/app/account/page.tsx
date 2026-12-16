import React from "react";
import { SiteShell } from "@/components/layout";
import { AccountWorkspace } from "@/components/account/AccountWorkspace";

export const metadata = {
  title: "Customer Account & Sign In",
  description:
    "Sign in with Google or email to manage your Malaysian delivery addresses and track AUREVÉ gift orders.",
};

export default function AccountPage() {
  return (
    <SiteShell>
      <AccountWorkspace />
    </SiteShell>
  );
}
