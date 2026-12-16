import React from "react";
import { Quote } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { BodyText, Card, CardContent, Eyebrow, Heading } from "@/components/ui";
import { SoftBlurIn } from "@/components/ui/SoftBlurIn";
import { TESTIMONIALS } from "@/data/homepage";

export function TestimonialsSection() {
  return (
    <Section surface="canvas" spacing="lg" className="border-t border-ivory/[0.06]">
      <Container size="wide">
        <div className="mb-8 max-w-2xl space-y-3 sm:mb-12">
          <Eyebrow>06 · Client Impressions</Eyebrow>
          <Heading as="h2">
            <SoftBlurIn triggerOnView>Words from across Malaysia.</SoftBlurIn>
          </Heading>
          <BodyText muted>
            Sample impressions reflecting how young Malaysian adults gift for birthdays,
            anniversaries, and family milestones.
          </BodyText>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item) => (
            <Card key={item.id} variant="surface" className="flex flex-col justify-between p-5 sm:p-6">
              <CardContent className="space-y-4 p-0">
                <Quote className="h-5 w-5 text-gold-500/60" aria-hidden="true" />
                <p className="font-serif text-lg leading-relaxed text-ivory sm:text-xl sm:leading-snug">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </CardContent>
              <div className="mt-6 border-t border-ivory/[0.08] pt-4">
                <p className="font-sans text-sm font-semibold text-ivory">{item.author}</p>
                <p className="text-xs text-pearl">{item.location}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-gold-500">
                  {item.occasion}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
