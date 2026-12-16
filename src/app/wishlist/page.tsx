"use client";

import React from "react";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { Container, Section, SiteShell } from "@/components/layout";
import { BodyText, Button, Eyebrow, Heading } from "@/components/ui";
import { useWishlist } from "@/components/catalog/WishlistProvider";
import { ProductCard } from "@/components/catalog/ProductCard";
import { CatalogService } from "@/services/catalog/catalog.service";

export default function WishlistPage() {
  const { wishlistIds, clearWishlist, hydrated } = useWishlist();
  const savedProducts = CatalogService.getProductsByIds(wishlistIds);

  return (
    <SiteShell>
      <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
        <Container size="wide">
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-ivory/[0.08] pb-8 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <Eyebrow>Saved Selections</Eyebrow>
              <Heading as="h1">Your Wishlist</Heading>
              <BodyText size="lead" muted>
                Keep favourite pieces and ready-made sets close while composing your gift.
              </BodyText>
            </div>
            {savedProducts.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearWishlist}>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Clear Wishlist</span>
              </Button>
            )}
          </div>

          {!hydrated ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="aspect-[4/5] animate-pulse rounded-[4px] border border-ivory/[0.08] bg-surface"
                />
              ))}
            </div>
          ) : savedProducts.length === 0 ? (
            <div className="rounded-[4px] border border-ivory/[0.08] bg-elevated p-12 text-center">
              <Heart className="mx-auto mb-4 h-8 w-8 text-gold-500/70" aria-hidden="true" />
              <Heading as="h2" className="text-3xl">
                Your wishlist is empty.
              </Heading>
              <BodyText size="sm" muted className="mx-auto mt-2 max-w-md">
                Tap the heart icon on any collection or atelier piece to save it here.
              </BodyText>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/shop">
                  <Button variant="primary">Explore Shop All</Button>
                </Link>
                <Link href="/collections">
                  <Button variant="secondary">Ready-Made Collections</Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </SiteShell>
  );
}
