"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, Sparkles, User, X } from "lucide-react";
import { useWishlist } from "@/components/catalog/WishlistProvider";
import { useCart } from "@/components/cart/CartProvider";
import { useAuth } from "@/components/auth/AuthProvider";
import { Container } from "./Container";

const navLinks = [
  { label: "Shop All", href: "/shop" },
  { label: "Gift Builder", href: "/builder" },
  { label: "For Her", href: "/gifts/for-her" },
  { label: "For Him", href: "/gifts/for-him" },
  { label: "Flowers", href: "/shop/category/flowers" },
  { label: "Chocolates", href: "/shop/category/chocolates" },
  { label: "Cards", href: "/shop/category/cards" },
  { label: "Story", href: "/#storytelling" },
];

export function Header() {
  const router = useRouter();
  const { count: wishlistCount } = useWishlist();
  const { itemCount: cartCount, openCart } = useCart();
  const { user } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-all duration-300 ${
        scrolled || mobileOpen || searchOpen
          ? "border-b border-ivory/[0.08] bg-elevated/95 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-canvas/85 to-transparent"
      }`}
    >
      {/* 32px–36px Announcement Bar */}
      <div className="flex min-h-8 items-center justify-center border-b border-ivory/[0.06] bg-elevated/95 px-3 py-1.5 text-center sm:h-9 sm:px-4">
        <p className="max-w-full overflow-hidden text-ellipsis whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.08em] text-pearl sm:text-[11px] sm:tracking-[0.12em]">
          A Malaysian Gifting Atelier · Malaysian Curated Gifts
        </p>
      </div>

      <Container size="wide">
        <div className="relative flex h-[56px] items-center justify-between lg:h-[72px]">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-ivory hover:text-gold-500 sm:h-11 sm:w-11 lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Wordmark — dead-center on mobile, left-aligned on desktop */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 font-serif text-xl font-medium tracking-[0.14em] text-ivory transition-colors hover:text-gold-300 sm:text-2xl lg:static lg:translate-x-0"
          >
            AUREVÉ
          </Link>

          {/* Desktop Primary Nav */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-ivory-muted transition-colors hover:text-gold-500"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Utility Actions */}
          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <Link
              href="/mira"
              className="hidden h-11 items-center gap-1.5 rounded-[2px] px-2.5 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-gold-500 transition-colors hover:bg-gold-500/10 xl:inline-flex"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Mira</span>
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search gifts"
              aria-expanded={searchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-ivory transition-colors hover:text-gold-500 sm:h-11 sm:w-11"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-ivory transition-colors hover:text-gold-500 sm:h-11 sm:w-11"
            >
              <Heart className="h-5 w-5" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute right-1 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold-500 px-1 font-sans text-[10px] font-bold text-canvas sm:right-1.5 sm:top-2">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/account"
              aria-label={user ? `Account (${user.name})` : "Customer account and sign in"}
              className="hidden h-11 items-center justify-center rounded-[2px] px-2 text-ivory transition-colors hover:text-gold-500 sm:inline-flex"
            >
              {user ? (
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gold-500/60 bg-gold-500/15 font-mono text-[11px] font-semibold text-gold-300">
                  {user.avatarInitials}
                </span>
              ) : (
                <User className="h-5 w-5" strokeWidth={1.5} />
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-ivory transition-colors hover:text-gold-500 sm:h-11 sm:w-11"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold-500 px-1 font-sans text-[10px] font-bold text-canvas sm:right-1.5 sm:top-2">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-ivory/[0.08] bg-canvas px-4 py-4">
          <Container size="wide">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
              <label htmlFor="header-search-input" className="sr-only">
                Search gifts
              </label>
              <input
                id="header-search-input"
                type="search"
                autoFocus
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search fragrance, watches, flowers, chocolates..."
                className="h-11 flex-1 rounded-[2px] border border-ivory/20 bg-surface px-4 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 rounded-[2px] bg-gold-500 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-canvas hover:bg-gold-300"
              >
                Search
              </button>
            </form>
          </Container>
        </div>
      )}

      {/* Mobile Full-Screen Navigation Sheet */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-88px)] overflow-y-auto overscroll-contain border-t border-ivory/[0.08] bg-canvas/98 px-5 py-6 backdrop-blur-lg lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-2xl text-ivory transition-colors hover:text-gold-500"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/mira"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-2xl text-gold-500 transition-colors hover:text-gold-300"
            >
              Mira Concierge
            </Link>
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-2xl text-ivory transition-colors hover:text-gold-500"
            >
              {user ? `Account (${user.avatarInitials})` : "Account & Sign In"}
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-2xl text-gold-300 transition-colors hover:text-gold-500"
            >
              Wishlist ({wishlistCount})
            </Link>
            <div className="flex flex-wrap gap-4 border-t border-ivory/[0.08] pt-4 text-sm text-pearl">
              <Link href="/about" onClick={() => setMobileOpen(false)} className="hover:text-ivory">
                About Us
              </Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="hover:text-ivory">
                Contact
              </Link>
              <Link href="/faq" onClick={() => setMobileOpen(false)} className="hover:text-ivory">
                FAQs
              </Link>
              <Link href="/policies" onClick={() => setMobileOpen(false)} className="hover:text-ivory">
                Policies
              </Link>
            </div>
          </nav>
        </div>
      )}

    </header>
  );
}
