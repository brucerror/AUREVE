"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Card, CardContent, CardHeader, Eyebrow, Heading } from "@/components/ui";
import { SoftBlurIn } from "@/components/ui/SoftBlurIn";
import { formatMYR } from "@/lib/currency";
import { RECIPIENT_DISCOVERY_ITEMS } from "@/data/homepage";

interface RecipientDiscoverySectionProps {
  selectedRecipient: string | null;
  onSelectRecipient: (filterKey: string) => void;
}

export function RecipientDiscoverySection({
  selectedRecipient,
  onSelectRecipient,
}: RecipientDiscoverySectionProps) {
  const handleSelect = (filterKey: string) => {
    onSelectRecipient(filterKey);
    const collectionsEl = document.getElementById("collections");
    if (collectionsEl) {
      collectionsEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section id="discover" surface="elevated" spacing="lg" className="border-t border-ivory/[0.06]">
      <Container size="wide">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>01 · Recipient Discovery</Eyebrow>
            <Heading as="h2">
              <SoftBlurIn triggerOnView>Who are you composing for?</SoftBlurIn>
            </Heading>
            <BodyText muted>
              Begin with the person in mind. Select a recipient below to preview tailored
              ready-made collections.
            </BodyText>
          </div>
          {selectedRecipient && (
            <button
              type="button"
              onClick={() => onSelectRecipient("")}
              className="self-start text-xs font-semibold uppercase tracking-[0.12em] text-gold-500 underline underline-offset-4 hover:text-gold-300 md:self-auto"
            >
              Clear Recipient Filter
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {RECIPIENT_DISCOVERY_ITEMS.map((item) => {
            const isActive = selectedRecipient === item.filterKey;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.filterKey)}
                className="group text-left focus-visible:outline-none"
              >
                <Card
                  interactive
                  className={`h-full transition-colors ${
                    isActive
                      ? "border-gold-500/60 bg-surface-hover shadow-[0_0_24px_rgba(212,175,114,0.12)]"
                      : ""
                  }`}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <Badge variant={item.id === "him" || item.id === "colleague" ? "forest" : "gold"}>
                      {item.toneTag}
                    </Badge>
                    <ArrowUpRight
                      className="h-4 w-4 text-pearl transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-500"
                      aria-hidden="true"
                    />
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Heading as="h3" className="text-2xl group-hover:text-gold-300">
                      {item.title}
                    </Heading>
                    <BodyText size="sm" muted>
                      {item.subtitle}
                    </BodyText>
                    <p className="pt-2 font-sans text-xs font-medium uppercase tracking-[0.1em] text-gold-500 tabular-nums">
                      From {formatMYR(item.startingSen)}
                    </p>
                  </CardContent>
                </Card>
              </button>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
