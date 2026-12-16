import React from "react";
import Link from "next/link";
import { CheckCircle2, PackageCheck, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { Container, Section, SiteShell } from "@/components/layout";
import { Badge, BodyText, Button, Card, Eyebrow, Heading } from "@/components/ui";

export const metadata = {
  title: "Delivery, Fulfilment & Return Policies",
  description:
    "AUREVÉ's Malaysian delivery rates, order fulfilment workflow, return & refund policy, complaints escalation, and after-sales service plan.",
};

export default function PoliciesPage() {
  return (
    <SiteShell>
      <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
        <Container size="wide">
          <div className="mb-8 max-w-3xl space-y-3 border-b border-ivory/[0.08] pb-8">
            <Eyebrow>Operations &amp; Care · Malaysian Policies</Eyebrow>
            <Heading as="h1" className="text-4xl sm:text-5xl">
              Delivery, Fulfilment &amp; Return Policies
            </Heading>
            <BodyText size="lead" muted>
              Transparent Malaysian shipping zones, order fulfilment standards, return eligibility,
              and after-sales service commitments.
            </BodyText>
          </div>

          {/* Anchor Jump Pills */}
          <nav aria-label="Policy sections" className="mb-10 flex flex-wrap gap-2">
            {[
              { href: "#delivery", label: "Malaysian Delivery" },
              { href: "#fulfilment", label: "Order Fulfilment Plan" },
              { href: "#returns", label: "Returns & Refunds" },
              { href: "#after-sales", label: "Complaints & After-Sales" },
              { href: "#privacy", label: "Privacy & PDPA" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-ivory/15 bg-surface px-4 py-1.5 text-xs text-ivory-soft hover:border-gold-500"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-8">
            {/* 1. Delivery Zones */}
            <Card id="delivery" className="space-y-4 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-gold-500">
                <Truck className="h-5 w-5" aria-hidden="true" />
                <Heading as="h2" className="text-2xl sm:text-3xl">
                  1. Malaysian Delivery Zones &amp; Rates
                </Heading>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-[4px] border border-ivory/[0.08] bg-canvas p-4 text-xs">
                  <Badge variant="gold">Klang Valley</Badge>
                  <p className="mt-2 font-serif text-xl text-ivory">RM 12.00</p>
                  <p className="text-gold-300">Free on orders RM 300+</p>
                  <p className="mt-2 text-pearl">
                    KL, Selangor &amp; Putrajaya. Same-Day / Next-Day Express (1:00 PM MYT cut-off).
                  </p>
                </div>
                <div className="rounded-[4px] border border-ivory/[0.08] bg-canvas p-4 text-xs">
                  <Badge variant="neutral">Peninsular Malaysia</Badge>
                  <p className="mt-2 font-serif text-xl text-ivory">RM 18.00</p>
                  <p className="text-gold-300">Free on orders RM 350+</p>
                  <p className="mt-2 text-pearl">
                    Outstation states (Penang, Johor, Perak, etc.). 1–3 Business Days Courier.
                  </p>
                </div>
                <div className="rounded-[4px] border border-ivory/[0.08] bg-canvas p-4 text-xs">
                  <Badge variant="neutral">East Malaysia</Badge>
                  <p className="mt-2 font-serif text-xl text-ivory">RM 28.00</p>
                  <p className="text-mist">Air Courier</p>
                  <p className="mt-2 text-pearl">
                    Sabah, Sarawak &amp; Labuan. 3–5 Business Days Air Courier.
                  </p>
                </div>
              </div>
            </Card>

            {/* 2. Order Fulfilment Plan */}
            <Card id="fulfilment" className="space-y-4 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-gold-500">
                <PackageCheck className="h-5 w-5" aria-hidden="true" />
                <Heading as="h2" className="text-2xl sm:text-3xl">
                  2. Order Fulfilment Workflow
                </Heading>
              </div>
              <div className="grid gap-4 sm:grid-cols-4 text-xs">
                {[
                  {
                    step: "01",
                    title: "Order Confirmed",
                    desc: "Server verifies stock, box capacity, and payment reference.",
                  },
                  {
                    step: "02",
                    title: "Atelier Composing",
                    desc: "Items placed in velvet/silk compartments, card printed & wax-sealed.",
                  },
                  {
                    step: "03",
                    title: "Out for Delivery",
                    desc: "Dispatched via Klang Valley rider or tracked Malaysian courier.",
                  },
                  {
                    step: "04",
                    title: "Delivered",
                    desc: "Price-hidden unboxing slip and delivery confirmation logged.",
                  },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="rounded-[4px] border border-ivory/[0.08] bg-canvas p-4"
                  >
                    <p className="font-mono text-gold-500">{s.step}</p>
                    <p className="mt-1 font-semibold text-ivory">{s.title}</p>
                    <p className="mt-1 text-pearl">{s.desc}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* 3. Returns & Refunds */}
            <Card id="returns" className="space-y-3 p-6 sm:p-8 text-sm text-pearl">
              <div className="flex items-center gap-2 text-gold-500">
                <RefreshCw className="h-5 w-5" aria-hidden="true" />
                <Heading as="h2" className="text-2xl sm:text-3xl">
                  3. Return, Exchange &amp; Refund Policy
                </Heading>
              </div>
              <ul className="space-y-2.5 pt-2">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>
                    <strong className="text-ivory">7-Day Sealed Returns:</strong> Unopened watches,
                    jewellery organisers, and sealed fragrances may be returned or exchanged within 7
                    days of receipt.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>
                    <strong className="text-ivory">Perishables &amp; Personalised Cards:</strong>{" "}
                    Chocolates, fresh bouquets, and custom-printed message cards are non-returnable
                    unless damaged or incorrect upon arrival.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>
                    <strong className="text-ivory">48-Hour Transit Protection:</strong> Any item
                    that arrives damaged or missing is eligible for a priority replacement or full
                    refund when reported within 48 hours via our Support Desk.
                  </span>
                </li>
              </ul>
            </Card>

            {/* 4. Complaints & After-Sales Service */}
            <Card id="after-sales" className="space-y-3 p-6 sm:p-8 text-sm text-pearl">
              <div className="flex items-center gap-2 text-gold-500">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <Heading as="h2" className="text-2xl sm:text-3xl">
                  4. Enquiries, Complaints &amp; After-Sales Service Plan
                </Heading>
              </div>
              <p>
                All customer enquiries and complaints logged via{" "}
                <Link href="/contact" className="text-gold-300 underline underline-offset-4">
                  Contact &amp; Support
                </Link>{" "}
                receive a traceable ticket number (`SUP-2026-XXXX`). Complaints and order
                fulfilment escalations are reviewed within{" "}
                <strong className="text-ivory">4 business hours</strong> (Monday–Saturday, 9:30 AM –
                6:30 PM MYT), and general enquiries within{" "}
                <strong className="text-ivory">1 business day</strong>.
              </p>
            </Card>

            {/* 5. Privacy & PDPA */}
            <Card id="privacy" className="space-y-2 p-6 sm:p-8 text-sm text-pearl">
              <Heading as="h2" className="text-2xl">
                5. Privacy &amp; Malaysian PDPA Notice
              </Heading>
              <p>
                Customer contact details and Malaysian delivery addresses are used strictly for
                order fulfilment and account management. Mira automatically redacts sensitive NRIC,
                card, email, and phone patterns before conversation logging.
              </p>
            </Card>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact">
              <Button variant="primary">Submit an Enquiry or Complaint</Button>
            </Link>
            <Link href="/faq">
              <Button variant="secondary">Browse FAQs</Button>
            </Link>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
