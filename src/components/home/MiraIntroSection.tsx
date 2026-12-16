"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Eyebrow, Heading } from "@/components/ui";
import { SoftBlurIn } from "@/components/ui/SoftBlurIn";
import { formatMYR } from "@/lib/currency";
import { MIRA_PREVIEW_PROMPTS } from "@/data/homepage";

function MiraMonogram() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-gold-500"
    >
      <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
      <circle cx="14" cy="14" r="7" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M14 3V7M14 21V25M3 14H7M21 14H25"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MiraIntroSection() {
  const [selectedPromptId, setSelectedPromptId] = useState(MIRA_PREVIEW_PROMPTS[0].id);
  const [confirmedDraftId, setConfirmedDraftId] = useState<string | null>(null);

  const active =
    MIRA_PREVIEW_PROMPTS.find((p) => p.id === selectedPromptId) ?? MIRA_PREVIEW_PROMPTS[0];

  return (
    <Section id="mira" surface="elevated" spacing="lg" className="border-t border-ivory/[0.06]">
      <Container size="wide">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Mira Identity & Starter Prompts */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-3">
              <MiraMonogram />
              <Eyebrow>05 · Meet Mira</Eyebrow>
            </div>

            <Heading as="h2">
              <SoftBlurIn triggerOnView>An intelligent concierge grounded in live stock.</SoftBlurIn>
            </Heading>
            <BodyText muted>
              Tell Mira your recipient, occasion, RM budget, and delivery area. She recommends only
              real, available items, calculates exact box totals, explains every choice, and waits
              for your confirmation before touching your cart.
            </BodyText>

            <div className="space-y-2.5 pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-mist">
                Try a Malaysian Gifting Prompt
              </p>
              <div className="space-y-2">
                {MIRA_PREVIEW_PROMPTS.map((item) => {
                  const isSelected = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedPromptId(item.id);
                        setConfirmedDraftId(null);
                      }}
                      className={`w-full rounded-[4px] border px-4 py-3 text-left font-sans text-sm transition-all ${
                        isSelected
                          ? "border-gold-500/60 bg-surface-hover text-ivory"
                          : "border-ivory/[0.08] bg-surface text-pearl hover:border-ivory/25 hover:text-ivory"
                      }`}
                    >
                      &ldquo;{item.prompt}&rdquo;
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Dark-Glass Mira Conversation & Confirmation Gate Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-gold-500/20 bg-canvas/90 p-4 shadow-2xl sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-ivory/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <MiraMonogram />
                  <div>
                    <p className="font-sans text-sm font-semibold text-ivory">Mira</p>
                    <p className="text-[11px] text-pearl">AUREVÉ Gifting Concierge</p>
                  </div>
                </div>
                <Badge variant="success">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Zero-Fabrication Grounded
                </Badge>
              </div>

              {/* User Prompt Bubble */}
              <div className="mb-6 flex justify-end">
                <div className="max-w-md rounded-[4px] border border-ivory/15 bg-surface px-4 py-3 text-sm text-ivory">
                  {active.prompt}
                </div>
              </div>

              {/* Mira Unbubbled Editorial Response with Gold Rule */}
              <div className="space-y-4 border-l-2 border-gold-500 pl-3.5 sm:pl-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-gold-300">
                  Understood: {active.recipientSummary}
                </p>
                <BodyText size="sm" className="text-ivory-soft">
                  {active.explanation}
                </BodyText>

                {/* Calculated Gift Draft Breakdown */}
                <div className="rounded-[4px] border border-ivory/[0.08] bg-surface p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-gold-500">
                      Composed Gift Draft
                    </span>
                    <span className="text-xs text-pearl">{active.zoneNote}</span>
                  </div>
                  <ul className="space-y-1.5 text-sm">
                    {active.items.map((prod) => (
                      <li key={prod.name} className="flex justify-between gap-4 text-ivory-muted">
                        <span>{prod.name}</span>
                        <span className="font-mono tabular-nums">{formatMYR(prod.priceSen)}</span>
                      </li>
                    ))}
                    <li className="flex justify-between gap-4 text-pearl">
                      <span>Signature Rigid Box &amp; Ribbon</span>
                      <span className="font-mono tabular-nums">{formatMYR(active.boxFeeSen)}</span>
                    </li>
                  </ul>
                  <div className="mt-3 flex items-center justify-between border-t border-ivory/[0.08] pt-3 font-semibold text-ivory">
                    <span>Calculated Total</span>
                    <span className="font-sans text-base text-gold-500 tabular-nums">
                      {formatMYR(active.totalSen)}
                    </span>
                  </div>
                </div>

                {/* Mandatory Confirmation Gate Preview */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-gold-500/30 bg-gold-500/[0.07] p-4">
                  <p className="text-xs text-ivory-soft">
                    {confirmedDraftId === active.id
                      ? "Draft confirmed! In the full platform, this opens inside your Gift Atelier."
                      : "Confirmation required before loading draft or modifying your cart."}
                  </p>
                  <Link
                    href={`/mira?prompt=${encodeURIComponent(active.prompt)}`}
                    className="w-full sm:w-auto"
                  >
                    <Button variant="primary" size="sm" className="w-full sm:w-auto">
                      <span>Chat with Mira</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmedDraftId(active.id)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-gold-500/40 bg-surface px-4 text-xs font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:border-gold-500"
                  >
                    {confirmedDraftId === active.id && <Check className="h-3.5 w-3.5" />}
                    <span>
                      {confirmedDraftId === active.id ? "Draft Confirmed" : "Confirm Draft"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
