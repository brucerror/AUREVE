"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { BodyText, Button, Card, Eyebrow, Heading } from "@/components/ui";

interface FaqItem {
  id: string;
  category: "builder" | "delivery" | "payments" | "returns" | "mira";
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "builder",
    question: "How do Capacity Units (CU) work in the Gift Builder?",
    answer:
      "Each eligible item has a Capacity Unit (CU) footprint and box compatibility rule. Petite boxes hold up to 6 CU (max 1.5 kg), Signature boxes hold up to 12 CU (max 3.5 kg), and Grand boxes hold up to 20 CU (max 6.0 kg). Our server validates fit and weight in real time so every chosen item fits cleanly.",
  },
  {
    id: "faq-2",
    category: "builder",
    question: "Are prices hidden when my gift arrives?",
    answer:
      "Yes. By default, every custom gift box includes a price-hidden unboxing slip and an uncoated ivory cotton card with your personal message.",
  },
  {
    id: "faq-3",
    category: "delivery",
    question: "What are your Malaysian delivery zones, fees, and timelines?",
    answer:
      "Klang Valley (KL, Selangor, Putrajaya) is RM 12.00 (free at RM 300+) with Same-Day / Next-Day Express. Peninsular Malaysia outstation is RM 18.00 (free at RM 350+) in 1–3 business days. Sabah, Sarawak & Labuan is RM 28.00 via 3–5 business days air courier.",
  },
  {
    id: "faq-4",
    category: "delivery",
    question: "How is order fulfilment tracked?",
    answer:
      "Every confirmed order receives a unique AUR-2026-XXXX tracking number and moves through 4 stages: Order Confirmed, Atelier Composing, Out for Delivery, and Delivered. You can view your order status anytime in Customer Account.",
  },
  {
    id: "faq-5",
    category: "payments",
    question: "Which Malaysian payment methods are supported?",
    answer:
      "Checkout supports DuitNow QR, Touch 'n Go eWallet, and Maybank2u / MAE Account. In this investor prototype, all payment methods run as instant server-verified demonstrations without charging real funds.",
  },
  {
    id: "faq-6",
    category: "returns",
    question: "What is your return, refund, and damaged-on-arrival policy?",
    answer:
      "Sealed, non-perishable items (such as watches, jewellery organisers, and unopened fragrances) may be returned or exchanged within 7 days of delivery. Fresh flowers, chocolates, and personalised message cards are non-returnable unless damaged or incorrect on arrival—in which case we provide a priority replacement or refund if reported within 48 hours.",
  },
  {
    id: "faq-7",
    category: "returns",
    question: "How do I log a complaint or after-sales request?",
    answer:
      "Visit our Contact & Support page to submit a ticketed enquiry, complaint, or after-sales request. Complaints and fulfilment issues receive priority review within 4 business hours.",
  },
  {
    id: "faq-8",
    category: "mira",
    question: "Can Mira invent products or modify my cart without asking?",
    answer:
      "No. Mira only searches and recommends real active products from our catalogue, validates totals server-side, and always pauses for your explicit confirmation before modifying your shopping bag.",
  },
];

const CATEGORIES = [
  { id: "all" as const, label: "All Questions" },
  { id: "builder" as const, label: "Gift Builder" },
  { id: "delivery" as const, label: "Delivery & Fulfilment" },
  { id: "payments" as const, label: "Payments" },
  { id: "returns" as const, label: "Returns & After-Sales" },
  { id: "mira" as const, label: "Mira Concierge" },
];

export function FaqAccordion() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]["id"]>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    });
  }, [category, query]);

  return (
    <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
      <Container size="wide">
        <div className="mb-8 max-w-3xl space-y-3 border-b border-ivory/[0.08] pb-8">
          <Eyebrow>Help Centre · Frequently Asked Questions</Eyebrow>
          <Heading as="h1" className="text-4xl sm:text-5xl">
            Answers for every step of gifting.
          </Heading>
          <BodyText size="lead" muted>
            Explore how our Gift Builder, Malaysian delivery zones, payment options, and after-sales
            support work.
          </BodyText>
        </div>

        {/* Search & Category Tabs */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search delivery, returns, DuitNow, CU..."
              className="h-11 w-full rounded-[2px] border border-ivory/15 bg-surface pl-10 pr-4 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-gold-500 bg-gold-500/15 text-gold-300"
                      : "border-ivory/15 bg-surface text-pearl hover:text-ivory"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <Card key={item.id} className="overflow-hidden border-ivory/[0.08]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-serif text-xl text-ivory">{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold-500 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-ivory/[0.06] px-5 pb-5 pt-3 text-sm leading-relaxed text-pearl">
                    {item.answer}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-gold-500/20 bg-elevated p-6">
          <div>
            <p className="font-serif text-2xl text-ivory">Still need help?</p>
            <p className="text-xs text-pearl">
              Submit an enquiry or complaint ticket and our Kuala Lumpur team will respond within
              our published SLA.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact">
              <Button variant="primary" size="sm">
                Contact Support
              </Button>
            </Link>
            <Link href="/policies">
              <Button variant="secondary" size="sm">
                View Policies
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
