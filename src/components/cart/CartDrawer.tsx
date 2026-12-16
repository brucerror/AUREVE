"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Box, ShoppingBag, Trash2, X } from "lucide-react";
import { Badge, BodyText, Button, Heading, PriceText } from "@/components/ui";
import { LINER_OPTIONS, RIBBON_OPTIONS, WAX_SEAL_OPTIONS } from "@/services/builder/builder.service";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { items, subtotalSen, isOpen, closeCart, removeItem, isLoading } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C0B12]/80 backdrop-blur-sm"
      onClick={closeCart}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-ivory/[0.08] bg-elevated shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ivory/[0.08] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-gold-500" aria-hidden="true" />
            <Heading as="h2" className="text-2xl">
              Your Bag ({items.length})
            </Heading>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-ivory hover:text-gold-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="rounded-[4px] border border-ivory/[0.08] bg-surface p-8 text-center">
              <Box className="mx-auto h-8 w-8 text-gold-500" aria-hidden="true" />
              <Heading as="h3" className="mt-4 text-2xl">
                Your bag is empty.
              </Heading>
              <BodyText size="sm" muted className="mt-2">
                Compose a bespoke gift box in the Gift Atelier or add a curated piece from our
                catalogue.
              </BodyText>
              <div className="mt-6 flex flex-col gap-2">
                <Link href="/builder" onClick={closeCart}>
                  <Button variant="primary" className="w-full">
                    Open Gift Builder
                  </Button>
                </Link>
                <Link href="/shop" onClick={closeCart}>
                  <Button variant="secondary" className="w-full">
                    Browse Catalogue
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            items.map((item) => {
              if (item.type === "custom_gift_box") {
                const ribbon = RIBBON_OPTIONS[item.config.packaging.ribbonId];
                const liner = LINER_OPTIONS[item.config.packaging.linerId];
                const seal = WAX_SEAL_OPTIONS[item.config.packaging.waxSealId];

                return (
                  <div
                    key={item.id}
                    className="space-y-3 rounded-[4px] border border-gold-500/25 bg-surface p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="gold">Custom Gift Box</Badge>
                          <span className="font-mono text-[11px] text-pearl">
                            {item.evaluation.totalCapacityUnits}/{item.evaluation.maxCapacityUnits} CU
                          </span>
                        </div>
                        <p className="font-serif text-xl text-ivory">{item.evaluation.box.name}</p>
                        <p className="text-xs capitalize text-pearl">
                          For {item.config.recipient} · {item.config.occasion}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={() => void removeItem(item.id)}
                        aria-label={`Remove ${item.evaluation.box.name}`}
                        className="p-1.5 text-mist hover:text-error"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-4 gap-1.5">
                      {item.evaluation.items.slice(0, 4).map((sub) => (
                        <div
                          key={sub.productId}
                          className="relative aspect-square overflow-hidden rounded-[2px] border border-ivory/10 bg-elevated"
                        >
                          <Image
                            src={sub.imageUrl}
                            alt={sub.imageAlt}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-1 border-t border-ivory/[0.06] pt-2 text-xs text-ivory-muted">
                      {item.evaluation.items.map((sub) => (
                        <li key={sub.productId} className="flex justify-between gap-2">
                          <span className="truncate">
                            {sub.quantity}× {sub.name}
                          </span>
                          <PriceText sen={sub.lineTotalSen} className="shrink-0 text-xs" />
                        </li>
                      ))}
                    </ul>

                    <div className="space-y-1 border-t border-ivory/[0.06] pt-2 text-[11px] text-pearl">
                      <p>
                        Packaging: {ribbon.label} · {liner.label} · {seal.label}
                      </p>
                      {item.config.messageCard.message && (
                        <p className="italic text-gold-300">
                          &ldquo;{item.config.messageCard.message}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t border-ivory/[0.08] pt-2">
                      <span className="text-xs uppercase tracking-[0.1em] text-pearl">
                        Server-Verified Total
                      </span>
                      <PriceText sen={item.evaluation.pricing.totalSen} className="text-base" />
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-[4px] border border-ivory/[0.08] bg-surface p-3"
                >
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[2px] bg-elevated">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="block truncate font-serif text-lg text-ivory hover:text-gold-300"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-pearl">Qty: {item.quantity}</p>
                    <PriceText sen={item.lineTotalSen} className="mt-1 block text-sm" />
                  </div>
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => void removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="p-2 text-mist hover:text-error"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-ivory/[0.08] bg-canvas p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-pearl">
                Subtotal (MYR)
              </span>
              <PriceText sen={subtotalSen} className="text-xl" />
            </div>

            <p className="text-xs text-pearl">
              Pay securely via DuitNow QR, Touch &apos;n Go eWallet, or Maybank2u / MAE.
            </p>

            <Link href="/checkout" onClick={closeCart} className="block">
              <Button variant="primary" size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </Link>

            <Link href="/builder" onClick={closeCart} className="block">
              <Button variant="secondary" size="sm" className="w-full">
                Compose Another Gift Box
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
