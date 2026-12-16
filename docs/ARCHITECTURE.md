# AUREVÉ — Production & Prototype Software Architecture

**Brand**: **AUREVÉ** (*The Malaysian Gift Atelier* — *"Gifting, Composed."*)  
**Parent Documents**: [PRD.md (v1.1)](file:///o:/Projects/Web-Development/Gift%20Website/docs/PRD.md) · [DESIGN_SYSTEM.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/DESIGN_SYSTEM.md) · [CREATIVE_DIRECTION.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/CREATIVE_DIRECTION.md) · [DATABASE_SCHEMA.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/DATABASE_SCHEMA.md)  
**Status**: Production & Prototype Architecture — **Approved & Locked**

---

## 0. Preferred Stack Evaluation & Finalization

Before finalizing the architecture, each preferred technology was evaluated for production readiness, Malaysian market latency, maintainability, and investor-prototype agility:

| Technology | Evaluation & Strengths | Trade-offs & Guardrails | Verdict |
| :--- | :--- | :--- | :--- |
| **Next.js (App Router) + React + TypeScript** | Unified SSR/RSC luxury storefront, strong SEO, colocated API Route Handlers, end-to-end type safety. | Strict boundary required between Server Components (data fetching) and Client Components (GSAP/Framer Motion). | **Approved** |
| **Tailwind CSS** | Direct mapping to `DESIGN_SYSTEM.md` CSS custom properties; zero runtime CSS overhead. | Enforce semantic design tokens rather than arbitrary hex values. | **Approved** |
| **GSAP (`ScrollTrigger`) + Framer Motion** | GSAP delivers cinema-grade scrubbed scroll storytelling; Framer Motion excels at React layout/drawer transitions. | Shipping two animation engines risks bundle bloat if overlapped. **Rule**: **GSAP** is lazy-loaded *exclusively* on `/` for the 7-part scroll narrative (paired with Lenis smooth scroll); **Framer Motion** handles UI drawers, modals, Gift Atelier, and Mira cards. | **Approved (Strict Boundary)** |
| **Supabase + PostgreSQL** | Production-grade Postgres, native Row Level Security (RLS), built-in Email + Google OAuth, and S3-compatible Storage. Replaces earlier Stage 1 SQLite/Prisma draft cleanly. | Never expose `SUPABASE_SERVICE_ROLE_KEY` to client; use `@supabase/ssr` for secure HttpOnly cookie sessions; deploy in Singapore (`ap-southeast-1`) for optimal Malaysian latency. | **Approved** |
| **Gemini API** | Native Function Calling (tool use), low-latency streaming (`gemini-2.5-flash` recommended), strong structured output. | Production requires PDPA cross-border transfer disclosure and strict PII scrubbing. Prototype includes a deterministic DB-grounded fallback if no API key is configured. | **Approved** |
| **Zod** | Single source of truth for API payload validation, Builder config schemas, and Mira tool arguments. | Share pure Zod schemas between frontend forms and backend route handlers. | **Approved** |
| **Playwright** | Real-browser E2E testing for scroll storytelling, `prefers-reduced-motion`, Gift Atelier, Mira confirmation gate, and Checkout. | Run against seeded test DB with deterministic payment simulation. | **Approved** |

---

## 1. Application Architecture

AUREVÉ uses a **Modular Monolith** built on Next.js App Router backed by Supabase (PostgreSQL, Auth, Storage) and Gemini API. Business rules live in pure TypeScript modules and pluggable service adapters so **Prototype Mode** (`APP_MODE=prototype`) and **Production Mode** (`APP_MODE=production`) share the exact same UI, database schema, and domain logic.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    Client Browser (Desktop / Mobile)                    │
│  Storefront (RSC + Client) │ Gift Atelier │ Mira Drawer │ Admin Portal  │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ HTTPS (SSR / JSON API / SSE Stream)
┌────────────────────────────────────▼────────────────────────────────────┐
│               Next.js App Router (Vercel — Singapore sin1)              │
│  ┌──────────────────────┐  ┌─────────────────────────────────────────┐  │
│  │  Route Handlers      │  │  Pure Shared Domain Engines (TS + Zod)  │  │
│  │  /api/* (Zod Valid.) │──│  • BuilderEngine (CU, Weight, RM Sen)   │  │
│  └──────────┬───────────┘  │  • DeliveryRuleEngine (MY Postcodes)    │  │
│             │              └─────────────────────────────────────────┘  │
│  ┌──────────▼────────────────────────────────────────────────────────┐  │
│  │                Pluggable Backend Service Layer                    │  │
│  │  CatalogService │ CartCheckoutService │ OrderService │ AdminSvc   │  │
│  │  PaymentAdapter │ DeliveryAdapter     │ MiraConciergeService      │  │
│  └──────┬───────────────────┬──────────────────────────┬─────────────┘  │
└─────────┼───────────────────┼──────────────────────────┼────────────────┘
          │                   │                          │
┌─────────▼─────────┐ ┌───────▼──────────┐ ┌─────────────▼───────────────┐
│  Supabase (SG)    │ │  Gemini API      │ │  External Commercial Rails  │
│  • PostgreSQL+RLS │ │  (Tool Calling)  │ │  • Prototype: Simulated MY  │
│  • Auth (Google)  │ │  + Deterministic │ │    Gateway & Manual Track   │
│  • Storage (CDN)  │ │    Demo Fallback │ │  • Production: MY Gateway   │
└───────────────────┘ └──────────────────┘ │    (Curlec/Stripe) & Courier│
                                           └─────────────────────────────┘
```

---

## 2. Frontend Folder Structure

```text
src/
├── app/
│   ├── (storefront)/
│   │   ├── page.tsx                    # 7-Part Cinematic Storytelling Homepage
│   │   ├── discover/[slug]/page.tsx    # Recipient & Occasion Discovery
│   │   ├── collections/page.tsx        # Ready-Made & Full Faceted Catalog
│   │   ├── products/[slug]/page.tsx    # Product Detail Page (PDP)
│   │   ├── build-a-box/page.tsx        # Gift Atelier (Custom Box Builder)
│   │   ├── mira/page.tsx               # Dedicated Mira AI Concierge Hub
│   │   ├── cart/page.tsx               # Full Cart Page
│   │   ├── checkout/page.tsx           # Malaysian Checkout Flow
│   │   ├── order-confirmation/[id]/    # Receipt & Guest-to-Account Prompt
│   │   ├── track/page.tsx              # Basic Public Order Tracking
│   │   ├── account/                    # Profile, Wishlist, Saved Boxes, Orders
│   │   └── (info)/                     # Delivery FAQ, Contact, Legal/PDPA
│   ├── (admin)/admin/                  # Protected Admin Dashboard
│   │   ├── page.tsx                    # Overview & Low-Stock/Order Summary
│   │   ├── products/page.tsx           # Products, Sets & Compatibility Rules
│   │   ├── inventory/page.tsx          # Stock Levels & Derived Set Availability
│   │   ├── orders/page.tsx             # Order Pipeline, Packing Slip, Tracking
│   │   ├── delivery/page.tsx           # Configurable Malaysian Delivery Zones
│   │   └── promos/page.tsx             # Promo Codes
│   └── api/                            # Next.js Route Handlers (see Section 13)
├── components/
│   ├── home/                           # GSAP ScrollTrigger + Lenis Scenes (Lazy)
│   ├── layout/                         # Header, Mega-Menu, Footer, Cart & Mira Drawers
│   ├── catalog/                        # Product Cards, Filter Sidebar, PDP Gallery
│   ├── builder/                        # Box Canvas, Capacity Meter, Ivory Card Preview
│   ├── mira/                           # Chat Thread, Grounded Cards, Confirmation Card
│   ├── checkout/                       # MY Address Form, Delivery Picker, Payment Modal
│   ├── admin/                          # Data Tables, Packing Slip View, Rule Editors
│   └── ui/                             # Primitive Tokens (Button, Input, Modal, Toast)
├── services/                           # Pluggable Backend Adapters
│   ├── payment/                        # PaymentProvider + Simulated / Production
│   ├── delivery/                       # DeliveryRuleEngine + Future Courier Adapters
│   ├── mira/                           # Gemini Tool Orchestrator + Deterministic Fallback
│   └── catalog/                        # Catalog, Inventory & BOM Queries
├── lib/
│   ├── supabase/                       # client.ts, server.ts (@supabase/ssr), admin.ts
│   ├── engines/                        # Pure builder-engine.ts, pricing.ts, postcodes.ts
│   ├── validation/                     # Shared Zod Schemas
│   └── logger.ts                       # Structured JSON Logger with PII Redaction
├── supabase/
│   ├── migrations/                     # Versioned SQL DDL + RLS Policies + RPCs
│   └── seed.sql                        # Realistic Malaysian Demo Dataset
└── tests/
    ├── unit/                           # Vitest Unit Tests
    └── e2e/                            # Playwright E2E Suites
```

---

## 3. Backend Service Architecture

All Route Handlers delegate to thin, testable domain services under `src/services/`:
- **`CatalogService`**: Queries `v_product_availability` (real-time SKU + Ready-Made BOM stock), applies faceted filtering (category, recipient, RM range, dietary tags, zone eligibility).
- **`BuilderEngine`** (`src/lib/engines/builder-engine.ts`): Pure deterministic calculator shared by UI and API. Validates Box Size capacity (`CU`), weight (`weight_grams`), item compatibility flags, zone propagation, personalization lead times, and integer-sen `RM` totals.
- **`CartCheckoutService`**: Manages guest/authenticated carts, merges guest cart on login, validates promo codes, computes final server-authoritative totals, and creates idempotent `pending_payment` orders.
- **`PaymentService` (`PaymentProvider` interface)**: Abstracts `createPaymentSession()`, `processCallback()`, and `verifyStatus()`.
- **`DeliveryRuleService`**: Evaluates Malaysian 5-digit postcodes against DB `delivery_zones`, calculates fees, free-delivery thresholds, `MYT` cutoffs, blackout dates, and item-zone conflicts.
- **`MiraConciergeService`**: Runs Gemini Function Calling (or deterministic fallback) against live read-only catalog/builder/delivery tools, post-validates every SKU/price against Postgres, and emits explicit confirmation actions.
- **`OrderService` & `AdminService`**: Handles atomic order confirmation RPCs, status transitions, public tracking lookups, and Admin CRUD.

---

## 4. Database Schema & Relationships

Full PostgreSQL DDL, constraints, indexes, views, atomic RPCs, and RLS policies are specified in [DATABASE_SCHEMA.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/DATABASE_SCHEMA.md).

Core conventions:
- **Integer Sen Currency**: All monetary amounts are stored as `integer` in **Malaysian Sen** (`price_sen`, e.g., `RM 189.00` = `18900`) to eliminate floating-point rounding drift.
- **Component BOM Integrity**: `ready_made_set_items` links Ready-Made Sets to component SKUs; `v_product_availability` computes real-time set stock dynamically.
- **Immutable Order Snapshots**: `order_items.box_config_snapshot` stores the exact custom box items, add-ons, and card message at purchase time so future catalog edits never alter historical orders.

---

## 5. Authentication & Authorization

- **Provider**: **Supabase Auth** using `@supabase/ssr` with `HttpOnly`, `Secure`, `SameSite=Lax` cookies (refreshed via Next.js `middleware.ts`).
- **Roles**: Stored in `public.profiles.role` (`customer` | `admin`) with a PostgreSQL `public.is_admin()` helper.
- **Prototype vs. Production**:
  - **Prototype**: Supports Email/Password, real Google OAuth (when env keys are configured), plus clearly labeled **Demo Quick-Login** (`Demo Customer: aina@demo.my`, `Demo Admin: admin@aureve.my`) and a **Demo Google Sign-In** flow so investors can test all roles immediately.
  - **Production**: Disables all demo quick-login shortcuts (`APP_MODE=production`), enforces strict Google OAuth redirect allowlists, strong password policies, and **mandatory MFA (TOTP)** via Supabase Auth MFA for all `admin` accounts.

---

## 6. Row Level Security (RLS) Policies

Defense-in-depth is enforced directly in PostgreSQL via RLS enabled on **every** `public.*` table (full policy matrix in [DATABASE_SCHEMA.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/DATABASE_SCHEMA.md)):
- **Public Catalog (`products`, `box_sizes`, `personalization_addons`, `delivery_zones`)**: `SELECT` allowed for `anon` and `authenticated` where `is_active = true`; mutations restricted to `is_admin()`.
- **User-Owned Data (`profiles`, `wishlist_items`, `saved_box_configs`, `recipient_profiles`)**: Strict `auth.uid() = user_id` on `SELECT`, `INSERT`, `UPDATE`, `DELETE`.
- **Orders (`orders`, `order_items`, `order_status_history`)**: Owners can `SELECT` their own orders (`auth.uid() = user_id`); Admins have full access; public guest tracking uses a tightly scoped `SECURITY DEFINER` RPC (`track_order_public`) that validates `order_number` + `email/phone` and returns only non-PII tracking milestones.
- **Service Role Isolation**: `SUPABASE_SERVICE_ROLE_KEY` is restricted exclusively to server-side payment webhooks and trusted Admin/Checkout routes—never bundled to the client.

---

## 7. Product & Inventory Logic

- **Single Source of Truth**: Physical stock lives on individual component SKUs (`products.stock_qty`).
- **Derived Ready-Made Availability**: A Ready-Made Set's available stock equals $\min_i \lfloor \text{component}_i.\text{stock\_qty} / \text{bom}_i.\text{quantity} \rfloor$. If any component reaches `0`, the Ready-Made Set automatically marks `Out of Stock`.
- **Atomic Stock Decrement**: On payment confirmation, PostgreSQL RPC `confirm_order_and_decrement_stock()` locks all required component rows (`SELECT ... FOR UPDATE`), verifies sufficient stock, decrements quantities atomically, and transitions the order to `confirmed`—preventing overselling under concurrent checkouts.
- **Prototype vs. Production**:
  - *Prototype*: Real SKU stock tracking, automatic BOM availability, and atomic decrement on simulated payment approval.
  - *Production*: Adds 10-minute checkout soft-lock reservation TTL during FPX bank redirects, configurable safety stock buffer, and Phase 2 FEFO batch/expiry tracking.

---

## 8. Gift Configuration & Pricing Engine

Implemented as a pure, shared TypeScript module (`src/lib/engines/builder-engine.ts`) validated by Zod:
1. **Capacity & Weight Check**: Sums `item.capacity_units * qty` against `box_size.max_capacity_units` and `item.weight_grams * qty` against `box_size.max_weight_grams`.
2. **Compatibility & Zone Propagation**: Computes the intersection of `allowed_zone_codes` across all selected items (e.g., adding fresh flowers or melt-risk chocolates restricts the box to `ZONE_A_KV` and returns structured warning flags).
3. **Lead-Time Propagation**: Takes $\max(\text{item.lead\_time\_days}, \text{addon.lead\_time\_days})$ and passes it to `DeliveryRuleEngine`.
4. **Live Integer-Sen Pricing**:
   $$\text{Total (Sen)} = \text{box\_size.base\_price\_sen} + \sum(\text{item.price\_sen} \times \text{qty}) + \sum(\text{addon.price\_sen})$$
5. **Server Re-Validation**: Client computes live UI previews instantaneously; Cart and Checkout re-run the exact same engine against fresh Postgres rows so manipulated client payloads are impossible.

---

## 9. Cart & Checkout Architecture

- **Cart Persistence**: Guest carts bind to an `HttpOnly` signed `cart_token` cookie linked to `public.carts`. Upon login/registration, guest cart items merge automatically into the authenticated user's cart.
- **Checkout Flow**:
  1. Contact & Sender details (Guest or Logged-in).
  2. Malaysian Address entry (5-digit postcode auto-resolves City, State, and Delivery Zone).
  3. Delivery Date & Time Window selection (validated against `DeliveryRuleEngine`).
  4. Surprise Mode toggle (defaults `true`; hides prices on printable packing slip) & Promo Code validation.
  5. Order creation with client-generated `idempotency_key` → transitions to `pending_payment` → launches Payment Provider.

---

## 10. Payment Gateway Integration Approach

| Dimension | Prototype Mode (`PAYMENT_PROVIDER=simulated`) | Production Mode (`PAYMENT_PROVIDER=curlec \| stripe`) |
| :--- | :--- | :--- |
| **User Experience** | Realistic Malaysian Gateway Modal supporting FPX (Maybank2u, CIMB, Public Bank, RHB), DuitNow QR, Touch 'n Go eWallet, GrabPay, Card with clear *"Investor Demo"* banner. | Hosted/redirect or tokenized checkout from **one** licensed Malaysian gateway (e.g., Curlec by Razorpay, Stripe Malaysia, or Billplz). |
| **Test / Settlement Flow** | Selectable `Approve`, `Pending`, or `Declined` buttons calling `/api/payments/simulate`. | HMAC-signed idempotent webhook handler (`/api/webhooks/payment`) + async reconciliation cron for delayed FPX callbacks. |
| **Compliance** | No real money or card numbers processed. | PCI-DSS SAQ-A (zero raw card data stored); SSM + corporate bank merchant onboarding required. |

---

## 11. Delivery Integration Approach

- **Prototype & MVP (`DeliveryRuleEngine`)**:
  - Admin configures `delivery_zones` in PostgreSQL (e.g., Klang Valley, Peninsular Malaysia, East Malaysia) with postcode prefixes/states, `fee_sen`, `free_above_sen`, `cutoff_hour_myt`, `base_lead_time_days`, selectable windows, and `blackout_dates`.
  - Checkout enforces item-zone compatibility (blocking invalid postcodes with actionable explanations).
  - **Basic Order Tracking**: Admin updates order milestones (`confirmed` → `preparing` → `dispatched` → `delivered`) and optionally enters a manual tracking code/URL visible on `/track`.
- **Production Phase 2**: Plug in courier/on-demand adapters (`LalamoveAdapter`, `NinjaVanAdapter`) behind the same `DeliveryAdapter` interface for live AWB generation and automated tracking webhooks.

---

## 12. Mira's Tool-Calling Architecture (Gemini API)

Mira runs server-side at `POST /api/mira/chat` using the **Gemini API** with strict function calling and a **two-layer anti-hallucination design**:

1. **Context Extraction**: Understands recipient, occasion, `RM` budget, preferences (categories/dietary/Halal), and delivery postcode/date.
2. **Live Read-Only Tools Exposed to Gemini**:
   - `search_catalog({ query, category, max_price_rm, dietary_tags, zone_code })`
   - `assemble_custom_box({ budget_rm, preferred_categories, dietary_tags, zone_code })`
   - `evaluate_delivery_rules({ postcode, item_ids })`
   - `get_recipient_context({ recipient_id })` *(authenticated + `ai_memory_consent = true` only; strips street address & phone before sending to Gemini)*
3. **Zero-Fabrication Post-Validator**: Before streaming/returning any response, the server cross-checks every referenced `product_id`, `price_sen`, `stock_qty`, and `dietary_tags` against PostgreSQL. Unverified claims are stripped/corrected.
4. **Mandatory Customer Confirmation Gate**: Mira **never** writes to `carts`, `saved_box_configs`, or `recipient_profiles` directly. She returns a typed `proposed_action` object:
   - `LOAD_BUILDER_DRAFT` | `ADD_TO_CART` | `SAVE_RECIPIENT_NOTE`
   The frontend renders the gold-bordered **Confirmation Action Card**; execution occurs only when the user clicks **Confirm**.
5. **Prototype vs. Production**:
   - *Prototype*: Uses Gemini API when `GEMINI_API_KEY` is present; automatically falls back to a **Deterministic Live-DB Concierge Engine** (using the exact same Postgres tools) if offline or no key is set—guaranteeing 100% reliable investor demos.
   - *Production*: Enforces Upstash Redis rate limiting, PII scrubbing middleware, prompt-injection delimiters, and anonymized quality telemetry.

---

## 13. API Routes & Validation

All routes validate inputs with **Zod** and return a consistent envelope: `{ data: T | null, error: { code: string, message: string, details?: unknown } | null }`.

| Group | Endpoints | Auth / Access |
| :--- | :--- | :--- |
| **Catalog & Builder** | `GET /api/products`, `GET /api/products/[slug]`, `GET /api/builder/config`, `POST /api/builder/validate` | Public (Anon + Auth) |
| **Mira AI** | `POST /api/mira/chat` | Public (Rate-limited) / Auth (with recipient memory) |
| **Cart & Checkout** | `GET/POST/PATCH/DELETE /api/cart`, `POST /api/delivery/evaluate`, `POST /api/promos/validate`, `POST /api/checkout` | Public (`cart_token`) + Auth |
| **Payments & Tracking** | `POST /api/payments/simulate` *(Prototype)*, `POST /api/webhooks/payment` *(Production)*, `GET /api/orders/track` | Signed Webhook / Public RPC |
| **Account** | `GET/POST/DELETE /api/wishlist`, `GET/POST/DELETE /api/saved-boxes`, `GET/POST/PATCH/DELETE /api/recipients`, `GET /api/account/orders` | Authenticated (`CUSTOMER`) |
| **Admin** | `GET/POST/PATCH/DELETE /api/admin/products`, `PATCH /api/admin/inventory`, `GET/PATCH /api/admin/orders`, `GET/POST/PATCH /api/admin/delivery-zones`, `GET/POST/PATCH /api/admin/promos` | Authenticated (`ADMIN` + RLS) |

---

## 14. Storage & Image Optimization

- **Supabase Storage Buckets**:
  - `product-media` (Public read, Admin write): `4:5` product/set photography and `1:1` Builder cutouts on `#1B1821`.
  - `editorial-media` (Public read, Admin write): `16:9` / `3:2` homepage storytelling visuals.
  - `personalization-uploads` (Private bucket, signed URL access): customer-uploaded Polaroid print images (auto-purged 30 days post-delivery in Production).
- **Optimization**: Next.js `<Image>` with `AVIF` / `WebP` formats, responsive `sizes`, explicit `width`/`height` (`CLS = 0`), and priority preload on Hero only.

---

## 15. Logging & Error Handling

- **Structured JSON Logging** (`src/lib/logger.ts`): Emits `{ timestamp, level, requestId, route, durationMs, errorCode }` with automatic redaction of emails, `+60` phones, addresses, and tokens.
- **Error Handling**: Typed domain errors (`OUT_OF_STOCK`, `CAPACITY_EXCEEDED`, `ZONE_RESTRICTED`, `PAYMENT_FAILED`) map cleanly to HTTP 4xx responses and user-friendly UI banners. React Error Boundaries isolate non-critical widgets (e.g., Mira or scroll effects) so Cart and Checkout never crash.
- **Production Observability**: Hook `logger.ts` and Next.js `instrumentation.ts` into Sentry + Vercel Log Drains.

---

## 16. Testing Strategy

1. **Unit Tests (Vitest)**:
   - `builder-engine.ts`: capacity limits, weight limits, Flowers/Chocolates zone propagation, lead-time offsets, integer-sen `RM` math.
   - `delivery-rule-engine.ts`: Malaysian postcode-to-state/zone resolution, `MYT` cutoff logic, blackout dates.
   - `mira` post-validator: verifies zero fabricated SKUs/prices.
2. **Integration Tests**:
   - API Route Handlers with Zod schema rejection tests.
   - PostgreSQL RLS policy verification (customer cannot read another customer's orders/saved boxes; non-admin blocked from `/api/admin/*`).
3. **End-to-End Tests (Playwright)**:
   - Homepage 7-part scroll storytelling + `prefers-reduced-motion` parity + mobile viewport check.
   - Catalog faceted filtering (`Halal Certified`, RM budget) & PDP view.
   - Gift Atelier full flow (Box → Items → Compatibility warning → Personalization → Live RM price → Add to Cart).
   - Mira AI grounded recommendation + **Confirmation Action Card** gating.
   - Checkout + Malaysian postcode validation + Simulated Malaysian Payment (`Approve` & `Declined`) + Basic Order Tracking.
   - Admin Dashboard product/stock edit & order status update reflected on storefront.

---

## 17. Deployment & Environment Configuration

- **Hosting**: **Vercel** (`sin1` Singapore region) for Next.js + **Supabase** (`ap-southeast-1` Singapore) for PostgreSQL, Auth, and Storage — minimizing round-trip latency across Malaysia (`< 30ms`).
- **Environment Variables Contract**:
  - Public: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_APP_MODE` (`prototype` | `production`)
  - Server-Only: `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `PAYMENT_PROVIDER` (`simulated` | `curlec` | `stripe`), `PAYMENT_WEBHOOK_SECRET`, `CART_COOKIE_SECRET`
- **Environments**: Local Dev → Vercel Preview (per PR) → Staging (Supabase Staging project) → Production (Supabase Pro with daily backups & PITR).

---

## 18. Security & Data Protection

- **PDPA 2010 & 2024 Amendment Readiness**: Consent flags stored on `profiles`, PII stripped before Gemini API calls, manual deletion/export workflow in Prototype (automated in Phase 2), cross-border LLM disclosure in Privacy Notice *(requires legal sign-off before commercial launch)*.
- **Defense-in-Depth**: Supabase RLS on every table + Zod input validation + parameterized Postgres queries (zero raw SQL string interpolation) + CSP/HSTS/X-Frame-Options security headers + rate limiting on `/api/auth/*`, `/api/mira/chat`, and `/api/orders/track`.
- **Payment Security**: Hosted/tokenized payment gateway flow (PCI-DSS SAQ-A); zero card data touches Next.js or Postgres.

---

## 19. Architectural Decisions — Resolved & Locked

All five architectural decisions have been reviewed and confirmed by the project owner:

| ID | Decision Topic | Locked Decision | Implementation Impact |
| :--- | :--- | :--- | :--- |
| **AD-01** | **Supabase Setup & GitHub Portability** | **Supabase Cloud Free Tier (`ap-southeast-1`) or Local Supabase** with versioned `supabase/migrations/` and `supabase/seed.sql` committed to GitHub. | Clean `.env.example` + portable SQL migrations; prototype also supports seamless local fallback seeding if env vars are not yet configured. |
| **AD-02** | **Database Query Layer** | **`@supabase/supabase-js` with typed DB schema & SQL migrations**. | Natively respects PostgreSQL Row Level Security (RLS) on every request with minimal boilerplate. |
| **AD-03** | **Mira AI Engine (No Gemini Key Provided)** | **Automatic Deterministic Live-DB Concierge Engine** as primary prototype runtime (Gemini API adapter retained as optional upgrade if a key is added later). | Zero external API keys required; 100% live-catalog grounded, zero-fabrication, and reliable for investor demos. |
| **AD-04** | **Single Malaysian Payment Gateway** | **Touch 'n Go eWallet** (Simulated in Prototype Mode; primary target for Production). | Focused, simple Touch 'n Go eWallet QR/confirmation flow in Prototype Mode without unnecessary multi-gateway complexity; `PaymentProvider` adapter remains extensible for future rails. |
| **AD-05** | **Visitor Access & Admin Login** | **Open storefront exploration for all visitors** + dedicated **Admin Login** with one-click Demo Admin access in Prototype Mode (TOTP MFA enforced in Production only). | Investors can explore the full storefront, Gift Atelier, Mira, Checkout, and Admin Dashboard effortlessly. |
