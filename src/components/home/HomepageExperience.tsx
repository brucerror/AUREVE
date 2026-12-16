"use client";

import React, { useState } from "react";
import { SiteShell } from "@/components/layout";
import { SmoothScrollProvider } from "@/components/home/SmoothScrollProvider";
import { HeroSection } from "@/components/home/HeroSection";
import { RecipientDiscoverySection } from "@/components/home/RecipientDiscoverySection";
import { GiftStorytellingSection } from "@/components/home/GiftStorytellingSection";
import { CollectionsPreviewSection } from "@/components/home/CollectionsPreviewSection";
import { GiftAtelierPromoSection } from "@/components/home/GiftAtelierPromoSection";
import { MiraIntroSection } from "@/components/home/MiraIntroSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export function HomepageExperience() {
  const [selectedRecipient, setSelectedRecipient] = useState<string | null>(null);

  return (
    <SmoothScrollProvider>
      <SiteShell>
        <HeroSection />
        <RecipientDiscoverySection
          selectedRecipient={selectedRecipient}
          onSelectRecipient={(key) => setSelectedRecipient(key || null)}
        />
        <GiftStorytellingSection />
        <CollectionsPreviewSection
          selectedRecipient={selectedRecipient}
          onClearRecipient={() => setSelectedRecipient(null)}
        />
        <GiftAtelierPromoSection />
        <MiraIntroSection />
        <TestimonialsSection />
        <NewsletterSection />
      </SiteShell>
    </SmoothScrollProvider>
  );
}
