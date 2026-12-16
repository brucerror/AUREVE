"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { Badge, BodyText, Card, CardContent, CardFooter, CardHeader, Heading, PriceText } from "@/components/ui";
import { useWishlist } from "./WishlistProvider";
import type { CatalogProduct } from "@/types/catalog";

interface ProductCardProps {
  product: CatalogProduct;
}

const CATEGORY_LABEL: Record<CatalogProduct["category"], string> = {
  fragrance: "Fragrance",
  accessories: "Watches & Jewellery",
  "curated-boxes": "Curated Box",
  flowers: "Flowers",
  chocolates: "Chocolates",
  cards: "Personalised Card",
};

export function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(product.id);
  const primaryImage = product.images[0] ?? {
    url: "/images/home/hero-atelier.jpg",
    alt: product.name,
  };

  const isOutOfStock = product.availability === "out_of_stock" || product.inventory <= 0;
  const isLowStock = product.availability === "low_stock" && product.inventory > 0;

  return (
    <Card interactive className="group flex h-full flex-col overflow-hidden">
      {/* 4:5 Dark Gallery Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-elevated">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              isOutOfStock ? "opacity-55 grayscale-[35%]" : ""
            }`}
          />
        </Link>

        {/* Max 2 Badges per DESIGN_SYSTEM.md */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant="gold">{product.attributes.editionBadge}</Badge>
          {isOutOfStock && <Badge variant="error">Sold Out</Badge>}
          {isLowStock && <Badge variant="warning">Only {product.inventory} Left</Badge>}
        </div>

        {/* 44x44px Wishlist Touch Target */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute right-2.5 top-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-canvas/75 text-ivory backdrop-blur-sm transition-colors hover:bg-canvas hover:text-gold-500"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${saved ? "fill-gold-500 text-gold-500" : ""}`}
            strokeWidth={1.6}
          />
        </button>
      </div>

      <CardHeader className="space-y-1.5 pb-2 pt-5">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-pearl">
          {CATEGORY_LABEL[product.category]} ·{" "}
          {product.whatsInside
            ? `${product.whatsInside.length} Items`
            : `${product.packagingCompatibility.capacityUnits} CU`}
        </p>
        <Link href={`/products/${product.slug}`} className="block">
          <Heading as="h3" className="line-clamp-2 text-2xl transition-colors group-hover:text-gold-300">
            {product.name}
          </Heading>
        </Link>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <BodyText size="sm" muted className="line-clamp-2">
          {product.subtitle}
        </BodyText>
      </CardContent>

      <CardFooter className="border-t border-ivory/[0.06] pt-4">
        <PriceText sen={product.priceSen} />
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex h-9 items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-ivory-muted transition-colors hover:text-gold-500"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
