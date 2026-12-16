"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Box, Check, Heart, Package, ShoppingBag, Truck } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Eyebrow, Heading, PriceText } from "@/components/ui";
import { useWishlist } from "./WishlistProvider";
import { useCart } from "@/components/cart/CartProvider";
import { ProductCard } from "./ProductCard";
import type { CatalogProduct } from "@/types/catalog";

interface ProductDetailViewProps {
  product: CatalogProduct;
  related: CatalogProduct[];
}

export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addStandardProduct, isLoading } = useCart();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [bagError, setBagError] = useState<string | null>(null);

  const saved = isWishlisted(product.id);
  const activeImage = product.images[selectedImageIdx] ?? product.images[0];
  const isOutOfStock = product.availability === "out_of_stock" || product.inventory <= 0;

  return (
    <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
      <Container size="wide">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-pearl">
          <Link href="/" className="hover:text-ivory">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" className="hover:text-ivory">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/shop/category/${product.category}`} className="capitalize hover:text-ivory">
            {product.category.replace("-", " ")}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-gold-300">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Gallery */}
          <div className="space-y-4 lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-ivory/[0.08] bg-surface">
              <Image
                src={activeImage.url}
                alt={activeImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative aspect-[4/5] w-20 overflow-hidden rounded-[2px] border transition-colors ${
                      idx === selectedImageIdx
                        ? "border-gold-500"
                        : "border-ivory/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={img.url} alt={img.alt} fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info & Compatibility */}
          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold">{product.attributes.editionBadge}</Badge>
              {isOutOfStock ? (
                <Badge variant="error">Out of Stock</Badge>
              ) : product.availability === "low_stock" ? (
                <Badge variant="warning">Low Stock · {product.inventory} Left</Badge>
              ) : (
                <Badge variant="success">In Stock · {product.inventory} Available</Badge>
              )}
              <Badge variant="neutral">Development Fixture</Badge>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-mist">
                SKU {product.sku}
              </p>
              <Heading as="h1" className="text-4xl sm:text-5xl">
                {product.name}
              </Heading>
              <PriceText sen={product.priceSen} className="block pt-2 text-2xl" />
            </div>

            <BodyText size="lead" muted>
              {product.description}
            </BodyText>

            {/* Primary Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                disabled={isOutOfStock || isLoading}
                onClick={async () => {
                  setBagError(null);
                  const res = await addStandardProduct(product.id, 1);
                  if (!res.ok) setBagError(res.error ?? "Unable to add item to bag.");
                }}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>{isOutOfStock ? "Currently Unavailable" : "Add to Bag"}</span>
              </Button>

              {product.packagingCompatibility.builderEligible && (
                <Link href={`/builder?preselect=${product.id}`}>
                  <Button variant="secondary" size="lg">
                    <Box className="h-4 w-4" aria-hidden="true" />
                    <span>Compose in Gift Builder</span>
                  </Button>
                </Link>
              )}

              <Button
                variant="secondary"
                size="lg"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={saved}
              >
                <Heart
                  className={`h-4 w-4 ${saved ? "fill-gold-500 text-gold-500" : ""}`}
                  aria-hidden="true"
                />
                <span>{saved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
              </Button>
            </div>

            {bagError && (
              <div
                role="alert"
                className="rounded-[4px] border border-error/40 bg-elevated p-4 text-xs leading-relaxed text-error"
              >
                {bagError}
              </div>
            )}

            {/* What's Inside (Ready-Made Sets) */}
            {product.whatsInside && (
              <div className="space-y-3 rounded-[4px] border border-ivory/[0.08] bg-elevated p-5">
                <Eyebrow>What&apos;s Inside This Set</Eyebrow>
                <ul className="space-y-2">
                  {product.whatsInside.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ivory-soft">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Attributes & Packaging Compatibility */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 rounded-[4px] border border-ivory/[0.08] bg-surface p-4">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-gold-500">
                  <Box className="h-4 w-4" aria-hidden="true" />
                  Packaging Compatibility
                </p>
                <p className="text-xs text-ivory-muted">
                  {product.packagingCompatibility.builderEligible
                    ? `Gift Atelier Eligible · ${product.packagingCompatibility.capacityUnits} Capacity Units`
                    : "Pre-Composed Ready-Made Set"}
                </p>
                <p className="text-xs capitalize text-pearl">
                  Fits: {product.packagingCompatibility.compatibleBoxSizes.join(", ")} Box
                </p>
                {product.packagingCompatibility.handlingNote && (
                  <p className="text-xs text-warning">{product.packagingCompatibility.handlingNote}</p>
                )}
              </div>

              <div className="space-y-2 rounded-[4px] border border-ivory/[0.08] bg-surface p-4">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-gold-500">
                  <Package className="h-4 w-4" aria-hidden="true" />
                  Specifications
                </p>
                <p className="text-xs text-ivory-muted">
                  Dimensions: {product.attributes.dimensionsLabel}
                </p>
                <p className="text-xs text-pearl">
                  Weight: {product.attributes.weightGrams}g · {product.attributes.craftNotes}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-[4px] border border-ivory/[0.08] bg-elevated p-4 text-xs text-pearl">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ivory-soft">
                  Eligible Delivery: {product.attributes.deliveryZones.join(" · ")}
                </p>
                <p className="mt-0.5">
                  Includes price-hidden gift slip and optional personalised greeting card.
                </p>
              </div>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-500 hover:text-gold-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Shop All</span>
            </Link>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20 border-t border-ivory/[0.08] pt-14">
            <div className="mb-8 space-y-2">
              <Eyebrow>Curated Pairings</Eyebrow>
              <Heading as="h2">You may also compose with</Heading>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
