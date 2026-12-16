import React from "react";
import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-ivory/[0.08] bg-elevated py-12 text-pearl sm:py-16">
      <Container size="wide">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-10">
          <div className="col-span-2 space-y-3">
            <p className="font-serif text-2xl tracking-[0.14em] text-ivory">AUREVÉ</p>
            <p className="max-w-md text-sm leading-relaxed text-pearl">
              The Malaysian Gift Atelier — Gifting, Composed. Curated gifts, the Gift Atelier
              builder, and Mira AI concierge.
            </p>
            <div className="pt-2 text-xs text-mist">
              <p>Currency: MYR (RM) · Language: English (en-MY)</p>
              <p>Payments: DuitNow QR · Touch &apos;n Go · Maybank (Demo)</p>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
              Shop &amp; Discover
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="hover:text-ivory">
                  Shop All Gifts
                </Link>
              </li>
              <li>
                <Link href="/builder" className="hover:text-ivory">
                  Gift Builder
                </Link>
              </li>
              <li>
                <Link href="/mira" className="hover:text-ivory">
                  Mira Concierge
                </Link>
              </li>
              <li>
                <Link href="/gifts/for-her" className="hover:text-ivory">
                  Gifts for Her
                </Link>
              </li>
              <li>
                <Link href="/gifts/for-him" className="hover:text-ivory">
                  Gifts for Him
                </Link>
              </li>
              <li>
                <Link href="/shop/category/flowers" className="hover:text-ivory">
                  Flowers
                </Link>
              </li>
              <li>
                <Link href="/shop/category/chocolates" className="hover:text-ivory">
                  Chocolates
                </Link>
              </li>
              <li>
                <Link href="/shop/category/cards" className="hover:text-ivory">
                  Personalised Cards
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
              Atelier &amp; Support
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-ivory">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ivory">
                  Contact Us &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-ivory">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/policies" className="hover:text-ivory">
                  Delivery &amp; Return Policies
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-ivory">
                  Customer Account
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-ivory">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 space-y-2.5 text-sm lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
              Customer Care (MYT)
            </p>
            <p className="text-xs leading-relaxed text-pearl">
              Mon – Sat · 9:30 AM – 6:30 PM MYT
            </p>
            <p className="text-xs leading-relaxed text-pearl">
              Bangsar South, 59200 Kuala Lumpur
            </p>
            <p className="text-xs leading-relaxed text-gold-300">
              Complaints &amp; Fulfilment SLA: 4 business hours
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/[0.08] pt-6 text-xs text-mist sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AUREVÉ — A Malaysian Gifting Atelier.</p>
          <p>Thoughtfully Composed in Malaysia</p>
        </div>
      </Container>
    </footer>
  );
}
