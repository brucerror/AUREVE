import React from "react";
import Link from "next/link";
import { ArrowRight, Box, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { Container, Section, SiteShell } from "@/components/layout";
import { Badge, BodyText, Button, Card, Eyebrow, Heading } from "@/components/ui";

export const metadata = {
  title: "About Us — The Malaysian Gift Atelier",
  description:
    "Discover AUREVÉ's story, Malaysian gifting craft, order fulfilment standards, and Mira concierge.",
};

const PILLARS = [
  {
    icon: Box,
    title: "Physical-Fit Precision",
    body: "Every custom gift box is checked for Capacity Units (CU), weight limits, and item compatibility before leaving our Kuala Lumpur atelier.",
  },
  {
    icon: Sparkles,
    title: "Stock-Grounded Concierge",
    body: "Mira only recommends real, available pieces with server-verified MYR totals—never fabricating products, stock, or delivery promises.",
  },
  {
    icon: HeartHandshake,
    title: "Price-Hidden Unboxing",
    body: "Every gift includes an uncoated ivory cotton message card and an optional price-hidden gift slip so your recipient experiences the gesture, not the receipt.",
  },
  {
    icon: ShieldCheck,
    title: "Structured After-Sales Care",
    body: "From same-day Klang Valley express courier to 48-hour damaged-on-arrival replacement support, our team stands behind every box.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
        <Container size="wide">
          <div className="max-w-3xl space-y-4 border-b border-ivory/[0.08] pb-10">
            <Eyebrow>About AUREVÉ · Malaysian Gifting Atelier</Eyebrow>
            <Heading as="h1" className="text-4xl sm:text-5xl">
              Thoughtful gifting, composed with restraint.
            </Heading>
            <BodyText size="lead" muted>
              AUREVÉ was designed for young adults in Malaysia who want to send meaningful,
              well-proportioned gifts without sifting through cluttered marketplaces or guessing
              what fits together.
            </BodyText>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <Heading as="h2" className="text-3xl">
                Why we built the Atelier
              </Heading>
              <BodyText muted>
                Sending a memorable gift often meant buying a perfume from one store, a watch from
                another, flowers from a third, and hoping everything arrived intact. AUREVÉ brings
                curated fragrances, timepieces, jewellery organisers, floral bouquets, chocolates,
                and personalised cotton cards into one cohesive Malaysian gifting experience.
              </BodyText>
              <BodyText muted>
                Whether you prefer to compose your own box step-by-step in our{" "}
                <Link href="/builder" className="text-gold-300 underline underline-offset-4">
                  Gift Builder
                </Link>{" "}
                or chat with{" "}
                <Link href="/mira" className="text-gold-300 underline underline-offset-4">
                  Mira
                </Link>{" "}
                for tailored ideas within a strict MYR budget, every price and stock check is
                verified server-side.
              </BodyText>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/builder">
                  <Button variant="primary" size="lg">
                    <span>Compose a Gift Box</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="secondary" size="lg">
                    Contact Support
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="space-y-3 p-5">
                    <Icon className="h-5 w-5 text-gold-500" aria-hidden="true" />
                    <p className="font-serif text-2xl text-ivory">{item.title}</p>
                    <p className="text-xs leading-relaxed text-pearl">{item.body}</p>
                  </Card>
                );
              })}
            </div>
          </div>

          <Card className="mt-12 border-gold-500/20 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <Badge variant="gold">Prototype Transparency</Badge>
                <Heading as="h2" className="text-2xl sm:text-3xl">
                  Investor-Ready Demonstration Platform
                </Heading>
                <BodyText size="sm" muted className="max-w-2xl">
                  This site demonstrates the complete end-to-end AUREVÉ platform—from 3D editorial
                  storytelling and rule-checked gift building to Mira AI and Malaysian checkout.
                  Catalogue pricing, inventory, and payment rails are clearly marked demonstration
                  fixtures.
                </BodyText>
              </div>
              <div className="flex items-center gap-2 text-xs text-success">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>MYR · English (en-MY)</span>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </SiteShell>
  );
}
