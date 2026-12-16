"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Box, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Card, CardContent, Eyebrow, Heading, PriceText } from "@/components/ui";
import { SoftBlurIn } from "@/components/ui/SoftBlurIn";
import { ATELIER_BOX_TIERS } from "@/data/homepage";

const ATELIER_STEPS = [
  { num: "01", label: "Select Box Size" },
  { num: "02", label: "Curate Compatible Items" },
  { num: "03", label: "Add Personalisation" },
  { num: "04", label: "Review Live Pricing" },
];

export function GiftAtelierPromoSection() {
  const [selectedTierId, setSelectedTierId] = useState(ATELIER_BOX_TIERS[1].id);
  const tier = ATELIER_BOX_TIERS.find((t) => t.id === selectedTierId) ?? ATELIER_BOX_TIERS[1];

  const sampleFillRatio = tier.id === "petite" ? 66 : tier.id === "signature" ? 75 : 60;

  return (
    <Section id="atelier" surface="canvas" spacing="lg" className="border-t border-ivory/[0.06]">
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Pitch */}
          <div className="space-y-6 lg:col-span-6">
            <Eyebrow>04 · The Gift Atelier</Eyebrow>
            <Heading as="h2">
              <SoftBlurIn triggerOnView>Compose your own box, rule-checked in real time.</SoftBlurIn>
            </Heading>
            <BodyText size="lead" muted>
              Pair artisanal fragrance, accessories, fresh or preserved blooms, and single-origin
              chocolates inside our Gift Atelier. Physical fit, zone compatibility, and RM pricing
              calculate live as you build.
            </BodyText>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {ATELIER_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-[4px] border border-ivory/[0.08] bg-surface p-3.5"
                >
                  <p className="font-mono text-xs text-gold-500">{step.num}</p>
                  <p className="mt-1 font-sans text-xs font-medium text-ivory-soft">{step.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-pearl">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                Capacity &amp; Weight Validated
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                Live RM Total
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                Ivory Paper Card Preview
              </span>
            </div>

            <div className="pt-2">
              <Link href={`/builder?box=${tier.id}`} className="block w-full sm:inline-block sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  <span>Launch Gift Atelier</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Interactive Tier & Ivory Card Preview */}
          <div className="lg:col-span-6">
            <Card variant="elevated" className="border-gold-500/20 p-5 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                  <Box className="h-4 w-4" aria-hidden="true" />
                  Interactive Box Preview
                </span>
                <Badge variant="gold">Atelier Preview</Badge>
              </div>

              {/* Box Tier Tabs */}
              <div className="mb-6 grid grid-cols-3 gap-2" role="tablist" aria-label="Box sizes">
                {ATELIER_BOX_TIERS.map((item) => {
                  const active = item.id === tier.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTierId(item.id)}
                      className={`rounded-[2px] border px-2.5 py-2.5 text-center transition-all sm:px-3 sm:py-3 sm:text-left ${
                        active
                          ? "border-gold-500 bg-surface-hover text-ivory"
                          : "border-ivory/[0.08] bg-surface text-pearl hover:border-ivory/25"
                      }`}
                    >
                      <p className="font-sans text-xs font-semibold uppercase tracking-[0.08em]">
                        {item.name}
                      </p>
                      <p className="mt-1 font-mono text-xs text-gold-500">
                        {item.capacityUnits} CU
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Capacity Meter & Specs */}
              <div className="space-y-4 rounded-[4px] border border-ivory/[0.08] bg-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-serif text-2xl text-ivory">{tier.name}</p>
                    <p className="text-xs text-pearl">
                      {tier.dimensions} · Max {tier.maxWeightKg}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-[0.1em] text-mist">Base Box</p>
                    <PriceText sen={tier.basePriceSen} />
                  </div>
                </div>

                {/* Segmented Gold Capacity Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-pearl">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
                      Capacity Units
                    </span>
                    <span className="font-mono text-ivory">
                      {Math.round((tier.capacityUnits * sampleFillRatio) / 100)} /{" "}
                      {tier.capacityUnits} CU
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-canvas">
                    <div
                      className="h-full rounded-full bg-gold-500 transition-all duration-300"
                      style={{ width: `${sampleFillRatio}%` }}
                    />
                  </div>
                </div>

                <p className="text-xs text-ivory-muted">{tier.idealFor}</p>
              </div>

              {/* Ivory Paper Card Preview */}
              <Card variant="paper" className="mt-5">
                <CardContent className="flex items-start justify-between gap-4 p-5">
                  <div className="space-y-1">
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-paper-muted">
                      Ivory Paper Card Preview
                    </p>
                    <p className="font-serif text-lg italic text-paper-ink">
                      &ldquo;For quiet evenings and bright mornings ahead—happy birthday.&rdquo;
                    </p>
                  </div>
                  <Sparkles className="h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                </CardContent>
              </Card>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
