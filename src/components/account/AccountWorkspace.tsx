"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Edit3,
  Loader2,
  LogOut,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  Trash2,
  UserCog,
} from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Card, Eyebrow, Heading, PriceText } from "@/components/ui";
import { useAuth } from "@/components/auth/AuthProvider";

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 5.04c1.9 0 3.6.65 4.94 1.93l3.7-3.7C18.4 1.19 15.4 0 12 0 7.31 0 3.26 2.69 1.28 6.61l4.31 3.35C6.6 6.89 9.08 5.04 12 5.04z"
      />
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.28 1.48-1.12 2.74-2.39 3.58l3.71 2.88c2.17-2 3.7-4.95 3.7-8.7z"
      />
      <path
        fill="#FBBC05"
        d="M5.59 14.04A7.18 7.18 0 0 1 5.21 12c0-.71.13-1.4.38-2.04L1.28 6.61A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.28 5.39l4.31-3.35z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.71-2.88c-1.08.72-2.46 1.15-4.24 1.15-2.92 0-5.4-1.85-6.41-4.42l-4.31 3.35C3.26 21.31 7.31 24 12 24z"
      />
    </svg>
  );
}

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

export function AccountWorkspace() {
  const {
    user,
    addresses,
    orders,
    isLoading,
    signInWithGoogle,
    loginWithEmail,
    registerWithEmail,
    logout,
    updateProfile,
    addAddress,
    updateAddress,
    deleteAddress,
  } = useAuth();

  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  // Personal Information Editor State
  const [profName, setProfName] = useState("");
  const [profEmail, setProfEmail] = useState("");
  const [profPhone, setProfPhone] = useState("");
  const [profDob, setProfDob] = useState("");
  const [profGender, setProfGender] = useState<"female" | "male" | "prefer_not_to_say">(
    "prefer_not_to_say"
  );
  const [profSignOff, setProfSignOff] = useState("");
  const [profNewsletter, setProfNewsletter] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Address Form State (Add / Edit)
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [editingAddrId, setEditingAddrId] = useState<string | null>(null);
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrName, setAddrName] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [addrLine1, setAddrLine1] = useState("");
  const [addrCity, setAddrCity] = useState("");
  const [addrState, setAddrState] = useState("WP Kuala Lumpur");
  const [addrPostcode, setAddrPostcode] = useState("");
  const [addrError, setAddrError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setProfName(user.name);
    setProfEmail(user.email);
    setProfPhone(user.phone ?? "");
    setProfDob(user.dateOfBirth ?? "");
    setProfGender(user.gender ?? "prefer_not_to_say");
    setProfSignOff(user.defaultGiftSignOff ?? "");
    setProfNewsletter(Boolean(user.newsletterOptIn));
  }, [user]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res =
      authMode === "login"
        ? await loginWithEmail(email, password)
        : await registerWithEmail({ name, email, password, phone });
    if (!res.ok) {
      setAuthError(res.error ?? "Authentication failed.");
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileFeedback(null);
    setIsSavingProfile(true);
    try {
      const res = await updateProfile({
        name: profName,
        email: profEmail,
        phone: profPhone,
        dateOfBirth: profDob,
        gender: profGender,
        defaultGiftSignOff: profSignOff,
        newsletterOptIn: profNewsletter,
      });
      if (!res.ok) {
        setProfileFeedback({
          type: "error",
          text: res.error ?? "Unable to save personal information.",
        });
        return;
      }
      setProfileFeedback({
        type: "success",
        text: "Personal information updated and saved to your account.",
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddrError(null);
    const payload = {
      label: addrLabel,
      recipientName: addrName,
      phone: addrPhone,
      line1: addrLine1,
      city: addrCity,
      state: addrState,
      postcode: addrPostcode,
    };

    const res = editingAddrId
      ? await updateAddress(editingAddrId, payload)
      : await addAddress({ ...payload, isDefault: addresses.length === 0 });

    if (!res.ok) {
      setAddrError(res.error ?? "Unable to save address.");
      return;
    }
    setShowAddrForm(false);
    setEditingAddrId(null);
    setAddrLabel("Home");
    setAddrName("");
    setAddrPhone("");
    setAddrLine1("");
    setAddrCity("");
    setAddrPostcode("");
  };

  return (
    <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
      <Container size="wide">
        {!user ? (
          <div className="mx-auto max-w-xl space-y-8">
            <div className="space-y-3 text-center">
              <Eyebrow>AUREVÉ · Customer Account</Eyebrow>
              <Heading as="h1" className="text-4xl sm:text-5xl">
                Sign in to your Atelier.
              </Heading>
              <BodyText size="sm" muted>
                Manage your personal details, Malaysian delivery addresses, and order history — or
                continue exploring freely as a guest.
              </BodyText>
            </div>

            <Card variant="elevated" className="space-y-6 border-gold-500/20 p-6 sm:p-8">
              {/* Google Sign-In Button */}
              <div className="space-y-2.5">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="w-full border-ivory/25 bg-surface hover:border-gold-500"
                  disabled={isLoading}
                  onClick={async () => {
                    setAuthError(null);
                    const res = await signInWithGoogle();
                    if (!res.ok) setAuthError(res.error ?? "Google sign-in failed.");
                  }}
                >
                  <GoogleMark />
                  <span>Continue with Google</span>
                </Button>
                <p className="text-center text-[11px] text-mist">
                  Investor Prototype OAuth Demo · Signs in as Aina Nurul (Kuala Lumpur)
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs text-mist">
                <span className="h-px flex-1 bg-ivory/10" />
                <span>OR USE EMAIL</span>
                <span className="h-px flex-1 bg-ivory/10" />
              </div>

              {/* Tabs */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setAuthError(null);
                  }}
                  className={`rounded-[2px] border py-2.5 text-xs font-semibold uppercase tracking-[0.1em] ${
                    authMode === "login"
                      ? "border-gold-500 bg-surface-hover text-ivory"
                      : "border-ivory/[0.08] bg-surface text-pearl"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("register");
                    setAuthError(null);
                  }}
                  className={`rounded-[2px] border py-2.5 text-xs font-semibold uppercase tracking-[0.1em] ${
                    authMode === "register"
                      ? "border-gold-500 bg-surface-hover text-ivory"
                      : "border-ivory/[0.08] bg-surface text-pearl"
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === "register" && (
                  <div>
                    <label htmlFor="auth-name" className="mb-1.5 block text-xs text-pearl">
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Daniel Hakim"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-surface px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="mb-1.5 block text-xs text-pearl">
                    Email Address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-surface px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="auth-password" className="mb-1.5 block text-xs text-pearl">
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="h-11 w-full rounded-[2px] border border-ivory/15 bg-surface px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {authMode === "register" && (
                  <div>
                    <label htmlFor="auth-phone" className="mb-1.5 block text-xs text-pearl">
                      Malaysian Mobile (Optional)
                    </label>
                    <input
                      id="auth-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+6012-345 6789"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-surface px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                )}

                {authError && (
                  <div
                    role="alert"
                    className="rounded-[4px] border border-error/40 bg-error/10 p-3 text-xs text-ivory"
                  >
                    {authError}
                  </div>
                )}

                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isLoading}>
                  <span>{authMode === "login" ? "Sign In" : "Create Account"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </form>
            </Card>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Signed-In Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-ivory/[0.08] pb-8 sm:flex-row sm:items-end">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-gold-500/15 font-serif text-2xl text-gold-300">
                  {user.avatarInitials}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Heading as="h1" className="text-3xl sm:text-4xl">
                      {user.name}
                    </Heading>
                    <Badge variant="gold">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {user.provider === "google_demo" ? "Google Account (Demo)" : "Member"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-pearl">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link href="/builder">
                  <Button variant="primary" size="sm">
                    Open Gift Builder
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={() => void logout()}>
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </Button>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Column: Personal Information Editor + Order History */}
              <div className="space-y-8 lg:col-span-7">
                {/* Personal Information Customization */}
                <Card className="space-y-5 border-gold-500/20 p-6">
                  <div className="flex items-center gap-2 text-gold-500">
                    <UserCog className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Personal Information
                    </span>
                  </div>

                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="prof-name" className="mb-1.5 block text-xs text-pearl">
                          Full Name
                        </label>
                        <input
                          id="prof-name"
                          type="text"
                          required
                          minLength={2}
                          value={profName}
                          onChange={(e) => setProfName(e.target.value)}
                          className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="prof-email" className="mb-1.5 block text-xs text-pearl">
                          Email Address
                        </label>
                        <input
                          id="prof-email"
                          type="email"
                          required
                          value={profEmail}
                          onChange={(e) => setProfEmail(e.target.value)}
                          className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="prof-phone" className="mb-1.5 block text-xs text-pearl">
                          Malaysian Mobile Number
                        </label>
                        <input
                          id="prof-phone"
                          type="tel"
                          value={profPhone}
                          onChange={(e) => setProfPhone(e.target.value)}
                          placeholder="+6012-345 6789"
                          className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="prof-dob" className="mb-1.5 block text-xs text-pearl">
                          Date of Birth
                        </label>
                        <input
                          id="prof-dob"
                          type="date"
                          value={profDob}
                          onChange={(e) => setProfDob(e.target.value)}
                          className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 font-mono text-sm text-ivory focus:border-gold-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="prof-gender" className="mb-1.5 block text-xs text-pearl">
                          Personalisation Preference
                        </label>
                        <select
                          id="prof-gender"
                          value={profGender}
                          onChange={(e) =>
                            setProfGender(
                              e.target.value as "female" | "male" | "prefer_not_to_say"
                            )
                          }
                          className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                        >
                          <option value="prefer_not_to_say">Prefer not to say</option>
                          <option value="female">Female</option>
                          <option value="male">Male</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="prof-signoff" className="mb-1.5 block text-xs text-pearl">
                          Default Gift Card Sign-Off
                        </label>
                        <input
                          id="prof-signoff"
                          type="text"
                          maxLength={60}
                          value={profSignOff}
                          onChange={(e) => setProfSignOff(e.target.value)}
                          placeholder="e.g. Warmly, Aina"
                          className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-center gap-3 rounded-[4px] border border-ivory/[0.08] bg-canvas p-3.5 text-xs text-ivory-soft">
                      <input
                        type="checkbox"
                        checked={profNewsletter}
                        onChange={(e) => setProfNewsletter(e.target.checked)}
                        className="h-4 w-4 accent-[#D4AF72]"
                      />
                      <span>
                        Receive seasonal AUREVÉ gift lookbooks &amp; festive reminders
                      </span>
                    </label>

                    {profileFeedback && (
                      <div
                        role="status"
                        className={`flex items-center gap-2 rounded-[4px] border p-3 text-xs ${
                          profileFeedback.type === "success"
                            ? "border-success/40 bg-success/10 text-ivory"
                            : "border-error/40 bg-error/10 text-ivory"
                        }`}
                      >
                        {profileFeedback.type === "success" && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                        )}
                        <span>{profileFeedback.text}</span>
                      </div>
                    )}

                    <Button type="submit" variant="primary" size="md" disabled={isSavingProfile}>
                      {isSavingProfile ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>Save Personal Information</span>
                    </Button>
                  </form>
                </Card>

                {/* Orders */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-gold-500">
                    <Package className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Order History ({orders.length})
                    </span>
                  </div>

                  {orders.length === 0 ? (
                    <Card className="p-6 text-sm text-pearl">
                      No orders placed yet. Compose a gift box or visit Checkout to place your first
                      order.
                    </Card>
                  ) : (
                    <div className="space-y-3">
                      {orders.map((order) => (
                        <Card key={order.orderNumber} className="p-5">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-mono text-sm font-semibold text-gold-300">
                                  {order.orderNumber}
                                </p>
                                <Badge variant="success">Confirmed</Badge>
                              </div>
                              <p className="mt-1 text-xs text-pearl">
                                {order.paymentMethodLabel} · Ref: {order.paymentReference}
                              </p>
                              <p className="mt-0.5 text-xs text-mist">
                                Delivery: {order.deliveryDate} ({order.quote.zoneLabel})
                              </p>
                            </div>

                            <div className="text-right">
                              <PriceText sen={order.quote.totalSen} className="block text-lg" />
                              <Link
                                href={`/orders/${encodeURIComponent(order.orderNumber)}`}
                                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gold-500 hover:text-gold-300"
                              >
                                <span>Track Receipt</span>
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Saved Malaysian Addresses */}
              <div className="space-y-4 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Malaysian Addresses ({addresses.length})
                  </span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setEditingAddrId(null);
                      setShowAddrForm((prev) => !prev);
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Address</span>
                  </Button>
                </div>

                {showAddrForm && (
                  <Card className="space-y-3 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-gold-300">
                      {editingAddrId ? "Edit Address" : "New Malaysian Address"}
                    </p>
                    <form onSubmit={handleSaveAddress} className="space-y-3 text-xs">
                      <input
                        type="text"
                        required
                        value={addrLabel}
                        onChange={(e) => setAddrLabel(e.target.value)}
                        placeholder="Label (e.g. Home, Office)"
                        className="h-10 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3 text-ivory"
                      />
                      <input
                        type="text"
                        required
                        value={addrName}
                        onChange={(e) => setAddrName(e.target.value)}
                        placeholder="Recipient Name"
                        className="h-10 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3 text-ivory"
                      />
                      <input
                        type="tel"
                        required
                        value={addrPhone}
                        onChange={(e) => setAddrPhone(e.target.value)}
                        placeholder="+6012-345 6789"
                        className="h-10 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3 text-ivory"
                      />
                      <input
                        type="text"
                        required
                        value={addrLine1}
                        onChange={(e) => setAddrLine1(e.target.value)}
                        placeholder="Street Address"
                        className="h-10 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3 text-ivory"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          value={addrCity}
                          onChange={(e) => setAddrCity(e.target.value)}
                          placeholder="City"
                          className="h-10 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3 text-ivory"
                        />
                        <input
                          type="text"
                          required
                          pattern="\d{5}"
                          value={addrPostcode}
                          onChange={(e) => setAddrPostcode(e.target.value)}
                          placeholder="5-digit Postcode"
                          className="h-10 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3 font-mono text-ivory"
                        />
                      </div>
                      <select
                        value={addrState}
                        onChange={(e) => setAddrState(e.target.value)}
                        className="h-10 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3 text-ivory"
                      >
                        {MALAYSIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {addrError && <p className="text-error">{addrError}</p>}
                      <div className="flex gap-2">
                        <Button type="submit" variant="primary" size="sm" className="flex-1">
                          {editingAddrId ? "Update Address" : "Save Address"}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setShowAddrForm(false);
                            setEditingAddrId(null);
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  </Card>
                )}

                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <Card key={addr.id} className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-ivory">{addr.label}</span>
                            {addr.isDefault && <Badge variant="gold">Default</Badge>}
                          </div>
                          <p className="text-ivory-soft">
                            {addr.recipientName} · {addr.phone}
                          </p>
                          <p className="text-pearl">
                            {addr.line1}
                            {addr.line2 ? `, ${addr.line2}` : ""}
                          </p>
                          <p className="text-pearl">
                            {addr.postcode} {addr.city}, {addr.state}
                          </p>

                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingAddrId(addr.id);
                                setAddrLabel(addr.label);
                                setAddrName(addr.recipientName);
                                setAddrPhone(addr.phone);
                                setAddrLine1(addr.line1);
                                setAddrCity(addr.city);
                                setAddrState(addr.state);
                                setAddrPostcode(addr.postcode);
                                setShowAddrForm(true);
                              }}
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-gold-500 hover:text-gold-300"
                            >
                              <Edit3 className="h-3 w-3" />
                              <span>Edit</span>
                            </button>
                            {!addr.isDefault && (
                              <button
                                type="button"
                                onClick={() => void updateAddress(addr.id, { isDefault: true })}
                                className="text-[11px] font-medium text-pearl underline underline-offset-4 hover:text-ivory"
                              >
                                Set as Default
                              </button>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={`Delete ${addr.label}`}
                          onClick={() => void deleteAddress(addr.id)}
                          className="p-1.5 text-mist hover:text-error"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
