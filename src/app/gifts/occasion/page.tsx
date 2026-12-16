import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, SiteShell } from "@/components/layout";
import { Badge, BodyText, Card, CardContent, CardHeader, Eyebrow, Heading } from "@/components/ui";
import { OCCASION_METADATA } from "@/data/fixtures/catalog.fixtures";
import type { OccasionSlug } from "@/types/catalog";

export const metadata = {
  title: "Gifts by Occasion",
  description:
    "Discover Malaysian curated gifts tailored for birthdays, anniversaries, celebrations, appreciation, and festive gatherings.",
};

export default function OccasionsHubPage() {
  const occasions = Object.entries(OCCASION_METADATA) as [
    OccasionSlug,
    (typeof OCCASION_METADATA)[OccasionSlug],
  ][];

  return (
    <SiteShell>
      <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
        <Container size="wide">
          <div className="mb-12 max-w-2xl space-y-3 border-b border-ivory/[0.08] pb-8">
            <Eyebrow>Gifts by Occasion</Eyebrow>
            <Heading as="h1">Composed for every milestone.</Heading>
            <BodyText size="lead" muted>
              Select an occasion to explore tailored ready-made sets and compatible atelier pieces.
            </BodyText>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map(([slug, meta]) => (
              <Link key={slug} href={`/gifts/occasion/${slug}`} className="group block">
                <Card interactive className="h-full">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <Badge variant="gold">{meta.subtitle}</Badge>
                    <ArrowUpRight
                      className="h-4 w-4 text-pearl transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-500"
                      aria-hidden="true"
                    />
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Heading as="h2" className="text-3xl group-hover:text-gold-300">
                      {meta.label}
                    </Heading>
                    <BodyText size="sm" muted>
                      {meta.description}
                    </BodyText>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
