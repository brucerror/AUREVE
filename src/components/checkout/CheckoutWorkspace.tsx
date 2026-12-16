"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  CalendarClock,
  CheckCircle2,
  Loader2,
  MapPin,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Card, Eyebrow, Heading, PriceText } from "@/components/ui";
import { useAuth } from "@/components/auth/AuthProvider";
import { useCart } from "@/components/cart/CartProvider";
import type { CheckoutQuoteResult, DeliverySlotCode, PaymentMethodCode } from "@/types/checkout";

const MALAYSIAN_STATES = [
  "WP Kuala Lumpur",
  "Selangor",
  "WP Putrajaya",
  "Pulau Pinang",
  "Johor",
  "Perak",
  "Negeri Sembilan",
  "Melaka",
  "Pahang",
  "Kedah",
  "Terengganu",
  "Kelantan",
  "Perlis",
  "Sabah",
  "Sarawak",
  "WP Labuan",
];

function DuitNowQrGraphic() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-36 w-36 rounded-[4px] bg-white p-2 text-[#16141A]"
      aria-label="DuitNow QR Code Preview"
    >
      <rect x="6" y="6" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="15" y="15" width="14" height="14" fill="currentColor" />
      <rect x="82" y="6" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="91" y="15" width="14" height="14" fill="currentColor" />
      <rect x="6" y="82" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="15" y="91" width="14" height="14" fill="currentColor" />
      <rect x="46" y="10" width="8" height="8" fill="currentColor" />
      <rect x="62" y="10" width="8" height="8" fill="currentColor" />
      <rect x="50" y="26" width="16" height="8" fill="currentColor" />
      <rect x="10" y="48" width="16" height="8" fill="currentColor" />
      <rect x="34" y="48" width="12" height="12" fill="currentColor" />
      <rect x="54" y="46" width="14" height="14" fill="#D41B5C" />
      <rect x="76" y="48" width="10" height="8" fill="currentColor" />
      <rect x="96" y="48" width="16" height="12" fill="currentColor" />
      <rect x="12" y="66" width="22" height="8" fill="currentColor" />
      <rect x="46" y="68" width="18" height="10" fill="currentColor" />
      <rect x="74" y="66" width="14" height="16" fill="currentColor" />
      <rect x="96" y="70" width="14" height="10" fill="currentColor" />
      <rect x="46" y="88" width="10" height="22" fill="currentColor" />
      <rect x="64" y="92" width="18" height="12" fill="currentColor" />
      <rect x="90" y="88" width="22" height="22" fill="currentColor" />
    </svg>
  );
}

function getTomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function CheckoutWorkspace() {
  const router = useRouter();
  const { user, addresses, signInWithGoogle, refreshSession } = useAuth();
  const { items, subtotalSen, refreshCart } = useCart();

  const [recipientName, setRecipientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("Kuala Lumpur");
  const [state, setState] = useState("WP Kuala Lumpur");
  const [postcode, setPostcode] = useState("59200");

  const [deliveryDate, setDeliveryDate] = useState(getTomorrowIsoDate);
  const [deliverySlot, setDeliverySlot] = useState<DeliverySlotCode>("afternoon_14_18");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("duitnow_qr");
  const [tngPhone, setTngPhone] = useState("+6012-345 6789");
  const [maybankAccount, setMaybankAccount] = useState("Maybank Savings · **** 4829");

  const [quote, setQuote] = useState<CheckoutQuoteResult | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);

  // Autofill from signed-in user & default Malaysian address
  useEffect(() => {
    if (!user) return;
    setEmail((prev) => prev || user.email);
    setRecipientName((prev) => prev || user.name);
    if (user.phone) {
      setPhone((prev) => prev || user.phone || "");
      setTngPhone(user.phone);
    }
    const def = addresses.find((a) => a.isDefault) ?? addresses[0];
    if (def) {
      setRecipientName(def.recipientName);
      setPhone(def.phone);
      setLine1(def.line1);
      setLine2(def.line2 ?? "");
      setCity(def.city);
      setState(def.state);
      setPostcode(def.postcode);
    }
  }, [user, addresses]);

  // Live server delivery quote whenever postcode, state, or cart changes
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/checkout/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ postcode, state }),
        });
        const json = await res.json();
        if (!cancelled && res.ok && json?.data?.quote) {
          setQuote(json.data.quote);
        }
      } catch {
        // Ignore transient quote failure
      }
    }, 150);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [postcode, state, items.length, subtotalSen]);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setPayError(null);
    setIsPaying(true);
    try {
      const res = await fetch("/api/checkout/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentMethod,
          deliveryDate,
          deliverySlot,
          shippingAddress: {
            recipientName,
            email,
            phone,
            line1,
            line2: line2 || undefined,
            city,
            state,
            postcode,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPayError(json?.error?.message ?? "Payment could not be processed.");
        return;
      }

      await Promise.all([refreshCart(), refreshSession()]);
      router.push(`/orders/${encodeURIComponent(json.data.order.orderNumber)}`);
    } catch {
      setPayError("Network error while completing checkout.");
    } finally {
      setIsPaying(false);
    }
  };

  if (items.length === 0) {
    return (
      <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
        <Container size="wide">
          <div className="mx-auto max-w-lg rounded-[6px] border border-ivory/[0.08] bg-elevated p-10 text-center">
            <ShoppingBag className="mx-auto h-9 w-9 text-gold-500" aria-hidden="true" />
            <Heading as="h1" className="mt-4 text-3xl">
              Your bag is empty.
            </Heading>
            <BodyText size="sm" muted className="mt-2">
              Add a custom gift box from the Gift Builder or select a piece from the catalogue before
              checking out.
            </BodyText>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/builder">
                <Button variant="primary">Open Gift Builder</Button>
              </Link>
              <Link href="/shop">
                <Button variant="secondary">Browse Shop</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
      <Container size="wide">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-ivory/[0.08] pb-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <Eyebrow>AUREVÉ · Malaysian Checkout</Eyebrow>
            <Heading as="h1" className="text-4xl sm:text-5xl">
              Delivery &amp; Payment
            </Heading>
            <BodyText size="sm" muted>
              Complete your gift order using DuitNow QR, Touch &apos;n Go eWallet, or Maybank2u /
              MAE (prototype payment simulation).
            </BodyText>
          </div>
          <Badge variant="gold">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Server-Verified MYR Total
          </Badge>
        </div>

        <form onSubmit={handlePay} className="grid gap-8 lg:grid-cols-12">
          {/* Left: Delivery & Payment */}
          <div className="space-y-8 lg:col-span-7">
            {/* Quick Google Sign-In Autofill */}
            {!user ? (
              <Card className="flex flex-wrap items-center justify-between gap-4 border-gold-500/25 p-5">
                <div>
                  <p className="font-serif text-xl text-ivory">Have an AUREVÉ account?</p>
                  <p className="text-xs text-pearl">
                    Sign in with Google to autofill your saved Kuala Lumpur address.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => void signInWithGoogle()}
                >
                  Continue with Google (Autofill)
                </Button>
              </Card>
            ) : (
              <div className="flex items-center justify-between rounded-[4px] border border-gold-500/25 bg-elevated px-4 py-3 text-xs">
                <span className="text-ivory-soft">
                  Signed in as <strong className="text-gold-300">{user.name}</strong> ({user.email})
                </span>
                <Link href="/account" className="text-gold-500 underline underline-offset-4">
                  Manage Account
                </Link>
              </div>
            )}

            {/* 1. Shipping Address */}
            <Card className="space-y-5 p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  1. Malaysian Delivery Address
                </span>
                {quote && <Badge variant="neutral">{quote.zoneLabel}</Badge>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-name" className="mb-1.5 block text-xs text-pearl">
                    Recipient Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Aina Nurul"
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-email" className="mb-1.5 block text-xs text-pearl">
                    Confirmation Email
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-phone" className="mb-1.5 block text-xs text-pearl">
                    Malaysian Phone
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+6012-345 6789"
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-postcode" className="mb-1.5 block text-xs text-pearl">
                    Postcode (5 digits)
                  </label>
                  <input
                    id="chk-postcode"
                    type="text"
                    required
                    pattern="\d{5}"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="59200"
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 font-mono text-sm text-ivory focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="chk-line1" className="mb-1.5 block text-xs text-pearl">
                  Address Line 1
                </label>
                <input
                  id="chk-line1"
                  type="text"
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="Unit / Street / Building"
                  className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-city" className="mb-1.5 block text-xs text-pearl">
                    City
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-state" className="mb-1.5 block text-xs text-pearl">
                    State / Federal Territory
                  </label>
                  <select
                    id="chk-state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                  >
                    {MALAYSIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </Card>

            {/* 2. Delivery Schedule */}
            <Card className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  2. Delivery Schedule
                </span>
                {quote && <span className="text-xs text-pearl">{quote.etaLabel}</span>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-date" className="mb-1.5 block text-xs text-pearl">
                    Preferred Delivery Date
                  </label>
                  <input
                    id="chk-date"
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 font-mono text-sm text-ivory focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="chk-slot" className="mb-1.5 block text-xs text-pearl">
                    Time Window
                  </label>
                  <select
                    id="chk-slot"
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value as DeliverySlotCode)}
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                  >
                    <option value="morning_10_13">Morning (10:00 AM – 1:00 PM)</option>
                    <option value="afternoon_14_18">Afternoon (2:00 PM – 6:00 PM)</option>
                    <option value="evening_18_21">Evening (6:00 PM – 9:00 PM)</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* 3. Payment Method: DuitNow QR, Touch 'n Go eWallet, Maybank */}
            <Card className="space-y-5 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                3. Select Malaysian Payment Method
              </p>

              <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Payment method">
                {[
                  {
                    id: "duitnow_qr" as const,
                    title: "DuitNow QR",
                    sub: "Scan with any MY bank or eWallet",
                    icon: QrCode,
                  },
                  {
                    id: "tng_ewallet" as const,
                    title: "Touch 'n Go",
                    sub: "TNG eWallet instant approval",
                    icon: Smartphone,
                  },
                  {
                    id: "maybank" as const,
                    title: "Maybank Account",
                    sub: "Maybank2u / MAE Secure2u",
                    icon: Building2,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`rounded-[4px] border p-4 text-left transition-all ${
                        active
                          ? "border-gold-500 bg-surface-hover"
                          : "border-ivory/[0.08] bg-canvas hover:border-ivory/25"
                      }`}
                    >
                      <Icon className="h-5 w-5 text-gold-500" aria-hidden="true" />
                      <p className="mt-2 font-sans text-sm font-semibold text-ivory">{opt.title}</p>
                      <p className="mt-0.5 text-[11px] text-pearl">{opt.sub}</p>
                    </button>
                  );
                })}
              </div>

              {/* Active Payment Method Interactive Panel */}
              {paymentMethod === "duitnow_qr" && (
                <div className="flex flex-col items-center gap-5 rounded-[4px] border border-gold-500/25 bg-canvas p-5 sm:flex-row">
                  <DuitNowQrGraphic />
                  <div className="space-y-2 text-xs">
                    <Badge variant="gold">DuitNow National QR (Demo)</Badge>
                    <p className="font-serif text-xl text-ivory">AUREVÉ ATELIER SDN BHD (DEMO)</p>
                    <p className="text-pearl">
                      Scan with MAE, Touch &apos;n Go, GrabPay, CIMB Octo, or any DuitNow-enabled
                      banking app, then click Confirm below.
                    </p>
                    <p className="font-mono text-gold-300">
                      Amount Due: RM {((quote?.totalSen ?? subtotalSen) / 100).toFixed(2)}
                    </p>
                  </div>
                </div>
              )}

              {paymentMethod === "tng_ewallet" && (
                <div className="space-y-3 rounded-[4px] border border-gold-500/25 bg-canvas p-5 text-xs">
                  <Badge variant="gold">Touch &apos;n Go eWallet (Demo)</Badge>
                  <p className="font-serif text-xl text-ivory">TNG eWallet Express Pay</p>
                  <div>
                    <label htmlFor="tng-mobile" className="mb-1 block text-pearl">
                      Registered TNG Mobile Number
                    </label>
                    <input
                      id="tng-mobile"
                      type="tel"
                      value={tngPhone}
                      onChange={(e) => setTngPhone(e.target.value)}
                      className="h-10 w-full max-w-xs rounded-[2px] border border-ivory/15 bg-surface px-3 font-mono text-ivory"
                    />
                  </div>
                  <p className="text-pearl">
                    Clicking Pay below simulates an instant Touch &apos;n Go eWallet 6-digit PIN
                    authorisation for{" "}
                    <strong className="text-gold-300">
                      RM {((quote?.totalSen ?? subtotalSen) / 100).toFixed(2)}
                    </strong>
                    .
                  </p>
                </div>
              )}

              {paymentMethod === "maybank" && (
                <div className="space-y-3 rounded-[4px] border border-gold-500/25 bg-canvas p-5 text-xs">
                  <Badge variant="gold">Maybank2u / MAE Secure2u (Demo)</Badge>
                  <p className="font-serif text-xl text-ivory">Maybank Online Transfer</p>
                  <div>
                    <label htmlFor="mbb-acc" className="mb-1 block text-pearl">
                      Select Account
                    </label>
                    <select
                      id="mbb-acc"
                      value={maybankAccount}
                      onChange={(e) => setMaybankAccount(e.target.value)}
                      className="h-10 w-full max-w-sm rounded-[2px] border border-ivory/15 bg-surface px-3 text-ivory"
                    >
                      <option value="Maybank Savings · **** 4829">
                        Maybank Savings Account · **** 4829
                      </option>
                      <option value="MAE Wallet · **** 9014">MAE Wallet · **** 9014</option>
                      <option value="Maybank Premier · **** 1102">
                        Maybank Premier Current · **** 1102
                      </option>
                    </select>
                  </div>
                  <p className="text-pearl">
                    Authorisation will be simulated via Maybank Secure2u for{" "}
                    <strong className="text-gold-300">
                      RM {((quote?.totalSen ?? subtotalSen) / 100).toFixed(2)}
                    </strong>
                    .
                  </p>
                </div>
              )}

              {payError && (
                <div
                  role="alert"
                  className="rounded-[4px] border border-error/40 bg-error/10 p-3 text-xs text-ivory"
                >
                  {payError}
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isPaying}>
                {isPaying ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {paymentMethod === "duitnow_qr"
                    ? "Confirm DuitNow QR Payment (Demo)"
                    : paymentMethod === "tng_ewallet"
                      ? "Pay with Touch 'n Go eWallet (Demo)"
                      : "Approve via Maybank MAE (Demo)"}
                </span>
              </Button>
            </Card>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-5 rounded-[6px] border border-ivory/[0.08] bg-elevated p-6">
              <div className="border-b border-ivory/[0.08] pb-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-500">
                  Order Summary
                </p>
                <p className="font-serif text-2xl text-ivory">
                  {items.length} {items.length === 1 ? "Item" : "Items"} in Bag
                </p>
              </div>

              <ul className="max-h-80 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => {
                  if (item.type === "custom_gift_box") {
                    return (
                      <li
                        key={item.id}
                        className="space-y-1.5 rounded-[4px] border border-gold-500/20 bg-surface p-3 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-base text-ivory">
                            {item.evaluation.box.name}
                          </span>
                          <PriceText sen={item.evaluation.pricing.totalSen} className="text-xs" />
                        </div>
                        <p className="text-[11px] capitalize text-pearl">
                          Custom Box · For {item.config.recipient} · {item.config.occasion}
                        </p>
                        <p className="text-[11px] text-mist">
                          {item.evaluation.items.map((i) => i.name).join(", ")}
                        </p>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 rounded-[4px] border border-ivory/[0.08] bg-surface p-3 text-xs"
                    >
                      <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-[2px] bg-elevated">
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-ivory">{item.name}</p>
                        <p className="text-pearl">Qty: {item.quantity}</p>
                      </div>
                      <PriceText sen={item.lineTotalSen} className="text-xs" />
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-2 border-t border-ivory/[0.08] pt-4 text-xs">
                <div className="flex justify-between text-pearl">
                  <span>Merchandise Subtotal</span>
                  <PriceText sen={quote?.subtotalSen ?? subtotalSen} className="text-xs text-ivory-muted" />
                </div>
                <div className="flex justify-between text-pearl">
                  <span>
                    Malaysian Delivery ({quote?.zoneLabel ?? "Klang Valley"})
                  </span>
                  {quote?.freeDeliveryApplied ? (
                    <span className="font-mono text-success">FREE</span>
                  ) : (
                    <PriceText
                      sen={quote?.deliveryFeeSen ?? 1200}
                      className="text-xs text-ivory-muted"
                    />
                  )}
                </div>
                <div className="flex items-baseline justify-between border-t border-ivory/[0.08] pt-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory">
                    Total Payable (MYR)
                  </span>
                  <PriceText sen={quote?.totalSen ?? subtotalSen} className="text-2xl" />
                </div>
              </div>
            </div>
          </aside>
        </form>
      </Container>
    </Section>
  );
}
