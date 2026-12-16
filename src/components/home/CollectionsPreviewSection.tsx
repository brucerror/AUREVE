"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Eye, X } from "lucide-react";
import { Container, Section } from "@/components/layout";
import {
  Badge,
  BodyText,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Eyebrow,
  Heading,
  PriceText,
} from "@/components/ui";
import { READY_MADE_COLLECTIONS, type ReadyMadeCollection } from "@/data/homepage";

interface CollectionsPreviewSectionProps {
  selectedRecipient: string | null;
  onClearRecipient: () => void;
}

export function CollectionsPreviewSection({
  selectedRecipient,
  onClearRecipient,
}: CollectionsPreviewSectionProps) {
  const [previewItem, setPreviewItem] = useState<ReadyMadeCollection | null>(null);

  const visibleCollections = selectedRecipient
    ? READY_MADE_COLLECTIONS.filter((item) => item.recipientTags.includes(selectedRecipient))
    : READY_MADE_COLLECTIONS;

  return (
    <Section id="collections" surface="elevated" spacing="lg" className="border-t border-ivory/[0.06]">
      <Container size="wide">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>03 · Ready-Made Collections</Eyebrow>
            <Heading as="h2">Curated sets, ready to send.</Heading>
            <BodyText muted>
              Thoughtfully balanced compositions crafted for every occasion, wrapped in our
              signature matte obsidian rigid box with a personalised ivory card.
            </BodyText>
          </div>

          {selectedRecipient ? (
            <div className="flex items-center gap-3">
              <Badge variant="gold">Filtered: {selectedRecipient}</Badge>
              <Button variant="ghost" size="sm" onClick={onClearRecipient}>
                Show All
              </Button>
            </div>
          ) : (
            <Link href="/shop" className="w-full sm:w-auto">
              <Button variant="secondary" size="sm" className="w-full sm:w-auto">
                <span>Browse All Gifts</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </Link>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCollections.map((item) => (
            <Card key={item.id} interactive className="group flex flex-col overflow-hidden">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-elevated">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                  <Badge variant="gold">{item.editionBadge}</Badge>
                  {item.zoneBadge && <Badge variant="forest">{item.zoneBadge}</Badge>}
                </div>
              </div>

              <CardHeader className="space-y-2 pb-2 pt-5">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-pearl">
                  Curated Set · {item.itemCount} Items
                </p>
                <Heading as="h3" className="text-2xl">
                  {item.title}
                </Heading>
              </CardHeader>

              <CardContent className="flex-1 pb-4">
                <BodyText size="sm" muted>
                  {item.subtitle}
                </BodyText>
              </CardContent>

              <CardFooter className="border-t border-ivory/[0.06] pt-4">
                <PriceText sen={item.priceSen} />
                <Button variant="secondary" size="sm" onClick={() => setPreviewItem(item)}>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quick Preview</span>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>

      {/* Quick Preview Modal (Honest Preview — No Fake Cart/Checkout) */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C0B12]/80 p-4 backdrop-blur-md"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[6px] border border-gold-500/25 bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Close quick preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-canvas/80 text-ivory hover:text-gold-500 sm:right-4 sm:top-4 sm:h-11 sm:w-11"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[16/10] w-full bg-elevated md:aspect-[4/5]">
                <Image
                  src={previewItem.image}
                  alt={previewItem.alt}
                  fill
                  sizes="(min-width: 768px) 320px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div className="space-y-4">
                  <Badge variant="gold">{previewItem.editionBadge}</Badge>
                  <Heading as="h3" className="text-3xl" >
                    <span id="preview-modal-title">{previewItem.title}</span>
                  </Heading>
                  <PriceText sen={previewItem.priceSen} className="block text-xl" />
                  <BodyText size="sm" muted>
                    {previewItem.subtitle}
                  </BodyText>

                  <div className="space-y-2 border-t border-ivory/[0.08] pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                      What&apos;s Inside
                    </p>
                    <ul className="space-y-2">
                      {previewItem.whatsInside.map((line) => (
                        <li key={line} className="flex items-start gap-2 text-sm text-ivory-soft">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Link href={`/products/${previewItem.slug}`} className="block">
                    <Button variant="primary" className="w-full">
                      <span>View Product Page</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Link>
                  <div className="rounded-[4px] border border-gold-500/20 bg-elevated p-3 text-xs leading-relaxed text-pearl">
                    <span className="font-semibold text-gold-300">Catalogue Ready:</span> Shopping bag
                    &amp; Touch &apos;n Go checkout arrive in the next build stage.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
