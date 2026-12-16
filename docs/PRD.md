# Product Requirements Document (PRD): Premium Malaysian Personalized Gifting Platform

---

## 1. Document Control & Executive Summary

| Attribute | Details |
| :--- | :--- |
| **Document Title** | Product Requirements Document — Premium Malaysian Personalized Gifting Platform |
| **Version** | 1.1 (Reviewed & Refined — Pending Project-Owner Approval) |
| **Status** | Draft v1.1 — Pending Sign-Off on Open Decisions & Verifications |
| **Target Market** | Malaysia `[Confirmed]` (Initial geographic rollout configurable in Admin; see `OPEN_BUSINESS_DECISIONS.md`) |
| **Target Demographic** | Young Adults in Malaysia `[Confirmed]` (Ages 21–35 `[Assumption]`) |
| **Primary Language** | English-first `[Confirmed]` (i18n-ready for Bahasa Malaysia & Mandarin in Phase 3 `[Recommendation]`) |
| **Currency & Timezone** | Malaysian Ringgit (`MYR` / `RM`) `[Confirmed]`, `MYT (UTC+8)`, Date Format `DD/MM/YYYY` `[Recommendation]` |
| **Last Updated** | 2026-12-09 |

### Governance Classification Legend
To ensure complete clarity between established requirements and unverified proposals, every business-specific statement, pricing example, delivery rule, supplier model, or regulatory claim in this PRD is classified as follows:
- **`[Confirmed]`**: Explicitly established by the project owner.
- **`[Recommendation]`**: A sensible product or architectural proposal requiring project-owner approval before implementation.
- **`[Assumption]`**: Introduced without confirmation; must be validated, adjusted, or replaced by the project owner.
- **`[Verification Required]`**: A legal, financial, tax, payment, or operational claim requiring external verification from qualified Malaysian counsel, tax advisors, payment gateways, or logistics/supplier partners.

### Companion Documents
- [PRD_CHANGELOG.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/PRD_CHANGELOG.md) — Detailed log of all v1.0 → v1.1 refinements and scope adjustments.
- [OPEN_BUSINESS_DECISIONS.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/OPEN_BUSINESS_DECISIONS.md) — Actionable register of unresolved commercial, operational, and legal/financial decisions.
- [MVP_ROADMAP.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/MVP_ROADMAP.md) — Staged release plan (Phase 1 MVP vs. Phase 2 Growth vs. Phase 3 Scale) preserving all long-term ideas.

### Executive Summary
This document defines the product, operational, and compliance requirements for a **Premium Malaysian Personalized Gifting Platform** targeting young adults in Malaysia `[Confirmed]`. The platform combines five integrated pillars `[Confirmed]`:

1. **Ready-Made Gift Collections**: Curated, ready-to-ship gift sets tailored to Malaysian recipients and occasions.
2. **Custom Gift Box Builder (Gift Atelier)**: An interactive, rule-enforced builder where customers select box sizes, curate compatible items (including **perfume, accessories, flowers, and chocolates**), add **personalization add-ons**, and see **live pricing**.
3. **Mira — AI Gifting Concierge**: An intelligent gifting concierge that understands recipient, occasion, budget, preferences, and delivery requirements; recommends only real, available products; calculates accurate combinations; explains recommendations; creates gift drafts; never fabricates data; and requires customer confirmation for consequential actions.
4. **Complete Malaysian E-Commerce Experience**: Support for `MYR`, Malaysian addresses, local payment methods via **one properly integrated Malaysian payment gateway**, **configurable Malaysian delivery rules**, **basic order tracking**, and English-first localization.
5. **Recipient Profiles & Personalized Discovery**: Customer accounts (with **Google Sign-In**), **wishlist**, **saved gift configurations**, and recipient-based gift discovery.

A **cinematic, scroll-driven editorial homepage** serves as the platform's signature brand differentiator `[Confirmed]`, guiding visitors emotionally from recipient discovery through tactile product storytelling (perfume, accessories, flowers, chocolate) into the Gift Atelier and Mira.

---

## 2. Product Vision, Positioning & Market Strategy

### 2.1 Vision Statement
> *"To make thoughtful, culturally fluent, and deeply personal gifting effortless for every young Malaysian—combining editorial curation, intelligent AI guidance, and reliable doorstep delivery."* `[Recommendation]`

### 2.2 Brand Positioning
The platform targets the **"Accessible Luxury & Thoughtful Personalization"** segment in Malaysia `[Recommendation]`:
- **Above mass marketplaces**, which suffer from inconsistent packaging, visible price tags, and fragmented sellers `[Assumption]`.
- **More modern, flexible, and personal than traditional hamper houses and florists**, which often rely on rigid pre-packed hampers or floral-only catalogs `[Assumption]`.
- **More reliable and scalable than boutique social-media sellers**, which typically lack live inventory, instant local checkout, and structured order tracking `[Assumption]`.

### 2.3 Core Value Propositions `[Recommendation]`
| Stakeholder | Value Proposition |
| :--- | :--- |
| **For Senders** | Stress-free discovery via Mira and recipient-based browsing; creative control via the Custom Gift Box Builder; clear dietary/Halal labeling; configurable Malaysian delivery scheduling; surprise-safe unboxing (hidden prices). |
| **For Recipients** | Editorial, memorable unboxing; curated products (perfume, accessories, flowers, chocolates); personalized touches and heartfelt cards; dietary clarity. |

### 2.4 Target Metrics & KPIs `[Assumption — To Be Baselined at Launch]`
*Note: The targets below are illustrative planning benchmarks, not confirmed business commitments.*
- **North Star Metric**: Completed Thoughtful Deliveries per Month `[Recommendation]`.
- **Illustrative Commercial Targets** `[Assumption]`:
  - Storefront Checkout Conversion Rate: `2.5%–3.5%` baseline; higher lift on Mira-assisted sessions.
  - Average Order Value (AOV): Ready-Made Sets `RM 150–RM 220`; Custom Gift Boxes `RM 200–RM 320`.
  - Repeat Gifting Rate: `>= 25%–30%` within 6 months.
- **Illustrative Operational Targets** `[Assumption]`:
  - On-Time Delivery Rate: `>= 97%` within configured service zones.
  - Damage / Wrong-Item Claim Rate: `< 1.0%`.

---

## 3. Target Customer Personas `[Assumption — Hypothesized Personas]`

*Note: Age ranges, income brackets, and RM budget figures below are `[Assumption]` hypotheses to be validated through early customer interviews and launch analytics.*

1. **The Thoughtful Urban Professional ("Aina, 28")** `[Assumption]`
   - *Context*: Urban Klang Valley professional; buys for birthdays, farewells, Hari Raya, and housewarmings.
   - *Needs*: Fast mobile browsing, clear Halal/dietary tags, reliable scheduled delivery, local eWallet/FPX payment.
2. **The Last-Minute Romantic ("Daniel, 26")** `[Assumption]`
   - *Context*: Needs anniversary, Valentine's, or "just because" gifts quickly; struggles with choosing items and writing cards.
   - *Needs*: Mira AI concierge for fast, accurate gift drafts and card messages; clear delivery cutoff visibility.
3. **The Long-Distance / Outstation Gifter ("Wei Ming, 30")** `[Assumption]`
   - *Context*: Working/studying away from family in another Malaysian state.
   - *Needs*: Postcode-aware compatibility filtering (knowing what ships safely outstation), price-hidden gift receipts, basic order tracking.
4. **The Aesthetic Gen-Z Customizer ("Siti, 23")** `[Assumption]`
   - *Context*: University student / young graduate; values unboxing aesthetics and personalization (flowers, chocolates, accessories, photo/engraving add-ons).
   - *Needs*: Interactive Custom Gift Box Builder with live RM pricing, wishlist, and saved gift configurations.
5. **The Office / Group Co-Gifter ("Priya, 31")** *(Phase 2/3 primary target)* `[Assumption]`
   - *Context*: Organizes team/colleague gifts; needs inclusive dietary options and formal receipts.

---

## 4. Flagship Creative Experience: Homepage Storytelling Concept `[Confirmed]`

The homepage is a **major differentiating feature** of the platform `[Confirmed]`. Rather than a generic e-commerce grid, it delivers a **premium responsive, cinematic scroll-storytelling experience** that emotionally frames gifting before transitioning into commerce:

### 4.1 Required Homepage Narrative Sequence `[Confirmed]`
1. **Cinematic Editorial Hero**
   - Full-bleed atmospheric visual opening establishing the brand's modern Malaysian luxury aesthetic, paired with primary CTAs to explore Ready-Made Collections, enter the Gift Atelier, or consult Mira.
2. **Recipient Discovery**
   - Interactive, recipient-first entry points (e.g., *For Her*, *For Him*, *Best Friend*, *Parents*, *Colleague*, *Celebrations*) allowing visitors to start from *who* they are gifting to.
3. **Scroll-Driven Product Storytelling (Perfume, Accessories, Flowers, Chocolate)**
   - Choreographed scroll narrative spotlighting the platform's signature sensory categories: **perfume**, **accessories**, **flowers**, and **chocolate**—highlighting craft, texture, and emotional meaning.
4. **Progressive Visual Assembly of a Complete Gift**
   - Scroll-linked visual progression where individual elements (box, perfume, accessories, flowers, chocolates, ribbon, personalized card) visually come together step-by-step into a finished, cohesive gift box.
5. **Gift Atelier Introduction**
   - Editorial transition introducing the **Custom Gift Box Builder ("Gift Atelier")**, explaining how customers can curate their own box with live pricing and compatibility rules, with a direct CTA into `/build-a-box`.
6. **Mira Introduction**
   - Dedicated editorial spotlight introducing **Mira**, the AI gifting concierge, showcasing example prompts (recipient, occasion, RM budget, preferences) and a direct trigger to start chatting.
7. **Ready-Made Collections**
   - Curated showcase of shoppable Ready-Made Gift Collections for effortless, one-click gifting.

### 4.2 Creative Experience Guardrails `[Recommendation]`
- **Responsive Choreography**: Scroll storytelling must adapt cleanly across desktop and mobile viewports without horizontal overflow or trapped scroll.
- **Accessibility (`prefers-reduced-motion`)**: Users with reduced-motion OS settings must see a clean, static/fade-based editorial layout without losing any content or CTAs.
- **Performance Protection**: Progressive media loading and GPU-friendly transforms so cinematic storytelling does not degrade Core Web Vitals or delay access to shopping actions.

---

## 5. End-to-End Customer Journeys

### 5.1 Journey 1: Ready-Made Gift Collection Purchase *(MVP)*
1. **Discovery**: Customer enters via Homepage Ready-Made Collections, Recipient Discovery, or `/collections`, filtering by occasion, RM budget, recipient, or dietary tags.
2. **PDP Evaluation**: Views gallery, itemized *"What's Inside"* list, dietary badges, personalization add-ons, and delivery zone eligibility.
3. **Card & Add-to-Cart**: Selects/writes gift card message (optionally assisted by Mira) and adds to cart.
4. **Checkout**: Enters Malaysian delivery address, selects from **configurable delivery dates/windows**, chooses **Surprise Mode** (hide prices), and pays via the single integrated Malaysian payment gateway.
5. **Tracking**: Receives order confirmation and tracks status milestones via **Basic Order Tracking**.

### 5.2 Journey 2: Custom Gift Box Builder (Gift Atelier) *(MVP)*
1. **Entry**: Customer clicks `Build Your Box` from Homepage Gift Atelier intro or header.
2. **Step 1 — Box Size & Style**: Selects box size (e.g., Petite / Signature / Grand `[Recommendation]`) and style; sees base price and capacity limits.
3. **Step 2 — Curate Items**: Adds compatible items across **perfume, accessories, flowers, chocolates**, and lifestyle goods `[Confirmed]`. Compatibility rules (capacity, weight, item-zone conflicts) and **live RM pricing** update in real time.
4. **Step 3 — Personalization & Card**: Adds personalization add-ons (e.g., card message, ribbon, custom tag/engraving/photo print `[Recommendation]`) with live price updates.
5. **Step 4 — Review & Action**: Reviews itemized box summary; adds to Cart or saves to **Wishlist / Saved Gift Configurations** `[Confirmed]`.

### 5.3 Journey 3: Mira AI Concierge Discovery-to-Draft *(MVP)*
1. **Trigger**: Customer opens Mira from Homepage Mira intro, floating widget, or `/mira`.
2. **Context Gathering**: Mira understands recipient, occasion, RM budget, preferences, and delivery requirements `[Confirmed]`.
3. **Grounded Recommendation & Explanation**: Mira queries live catalog/inventory/delivery rules and presents real, in-stock options or a calculated custom box combination, explaining *why* each fits `[Confirmed]`.
4. **Gift Draft Creation**: Mira prepares a gift draft (custom box configuration and/or card message draft) `[Confirmed]`.
5. **Mandatory Confirmation Gate**: Before modifying the user's active Builder workspace, adding to Cart, or saving profile data, Mira asks for **explicit customer confirmation** `[Confirmed]`.

### 5.4 Journey 4: Returning Customer with Saved Configurations & Wishlist *(MVP)* / Occasion Reminders *(Phase 2)*
- **MVP**: Logged-in customer (via Email or Google Sign-In) accesses saved recipient notes, Wishlist, and Saved Gift Configurations to resume or reorder quickly.
- **Phase 2+**: Automated email/WhatsApp Occasion Reminders (`14d`, `7d`, `2d` before saved birthdays/anniversaries) with non-duplicate recommendations.

### 5.5 Journey 5: Recipient Unboxing & Basic Tracking *(MVP)* / Post-Delivery Automation *(Phase 2)*
- **MVP**: Recipient receives surprise-safe box (no prices on packing slip); sender tracks order status milestones (`Confirmed` → `Preparing` → `Dispatched` → `Delivered`) on `/track`.
- **Phase 2+**: Automated courier webhook updates, live rider GPS, and studio QC photo sharing.

---

## 6. Complete Website Sitemap & Page-by-Page Specifications

### 6.1 Global Shell *(MVP)*
- **Announcement Bar** `[Recommendation]`: Configurable banner for delivery cutoffs or seasonal notices.
- **Primary Header**: Brand logo, navigation (`Ready-Made`, `Gift Atelier`, `Ask Mira`, `Recipient Discovery`), Search, Account/Wishlist, Cart Drawer trigger.
- **Floating Mira Entry**: Collapsible `Ask Mira` trigger persistent across storefront pages.
- **Footer**: Navigation, accepted Malaysian payment badges, support contact, legal/PDPA links.

### 6.2 Page-by-Page Matrix
| Page | Route | Release Phase | Purpose & Key Modules | Primary CTAs | Required UI States |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Home Page** | `/` | **MVP** `[Confirmed]` | 7-part Cinematic Storytelling experience (Hero, Recipient Discovery, Scroll Storytelling for Perfume/Accessories/Flowers/Chocolate, Progressive Gift Assembly, Gift Atelier Intro, Mira Intro, Ready-Made Collections). | `Explore Collections`, `Enter Gift Atelier`, `Ask Mira` | Loading skeleton, `prefers-reduced-motion` static fallback, mobile-responsive scroll |
| **Recipient Discovery / Occasions** | `/discover/:slug` | **MVP** `[Confirmed]` | Recipient-focused and occasion-focused landing views filtering curated sets and builder items. | `Shop for [Recipient]`, `Ask Mira` | Empty filter fallback, OOS badges |
| **Ready-Made Catalog & All Products** | `/collections`, `/collections/:slug` | **MVP** `[Confirmed]` | Faceted catalog (Occasion, Recipient, RM Budget, Dietary/Halal, Category: Perfume/Accessories/Flowers/Chocolate, Delivery Eligibility). | `Quick View`, `Add to Cart` | Loading skeleton, Zero-results state, OOS badge |
| **Product Detail Page (PDP)** | `/products/:slug` | **MVP** `[Confirmed]` | Gallery, RM price, dietary/Halal badges, *"What's Inside"* (for sets), compatibility/delivery notes, personalization add-ons, card composer, Wishlist button. | `Add to Cart`, `Save to Wishlist` | Variant OOS, Delivery zone notice |
| **Custom Gift Box Builder** | `/build-a-box` | **MVP** `[Confirmed]` | Interactive multi-step Gift Atelier: Box Size/Style, Item Curation (Perfume, Accessories, Flowers, Chocolates, etc.), Compatibility Rules, Personalization Add-ons, Live Pricing, Review. | `Add Box to Cart`, `Save Configuration` | Capacity full, Compatibility warning, Component OOS swap |
| **Mira AI Concierge** | `/mira` + Drawer | **MVP** `[Confirmed]` | Conversational UI with quick prompts, live-grounded product/box cards, clear explanations, draft preview, explicit confirmation buttons. | `Confirm & Load Draft`, `Confirm & Add to Cart` | Streaming indicator, Rate-limit notice, LLM fallback |
| **Shopping Cart (Drawer & Page)** | `/cart` | **MVP** `[Confirmed]` | Line items (Ready-Made + expandable Custom Box breakdown), Edit Box, Gift Card preview, Surprise Mode toggle, Promo Code input, estimated subtotal. | `Proceed to Checkout` | Empty cart, Stock re-validation alert |
| **Checkout** | `/checkout` | **MVP** `[Confirmed]` | Contact/Sender (Guest or Logged-in), Malaysian Address (5-digit postcode), Configurable Delivery Date/Window, Surprise Mode, Single Malaysian Payment Gateway. | `Pay RM XXX.XX` | Delivery rule conflict, Payment pending/retry |
| **Order Confirmation** | `/order-confirmation/:id` | **MVP** `[Confirmed]` | Order summary, Order ID, selected delivery window, receipt summary, Guest-to-Account prompt. | `Track Order` | Pending payment verification state |
| **Basic Order Tracking** | `/track`, `/track/:id` | **MVP** `[Confirmed]` | Public lookup (Order ID + Email/Phone) & authenticated view showing Admin-updated status milestones + optional manual tracking link/reference. | `Contact Support` | Not found error |
| **Customer Account** | `/account` | **MVP** `[Confirmed]` | Profile, Google Sign-In / Email auth, Order History, **Wishlist**, **Saved Gift Configurations**, Saved Addresses, Basic Recipient Profiles. | `Resume Configuration`, `Reorder` | Empty states per tab |
| **Delivery Info, FAQ & Support** | `/delivery-faq`, `/contact` | **MVP** `[Recommendation]` | Configurable delivery zone info, FAQ accordion, WhatsApp/Email support contact, PDPA Privacy Policy, Terms, Refund Policy. | `Contact Support` | Static/accordion |
| **Corporate & Bulk Inquiry** | `/corporate` | **Phase 2/3** | Bulk/corporate lead capture, MOQ info, CSV multi-address upload. *(MVP: handle via Contact page)* | `Request Quote` | Form validation |
| **Automated Occasion Calendar** | `/account/reminders` | **Phase 2** | Automated 14d/7d/2d email/WhatsApp reminders for saved recipient dates. | `Enable Reminders` | Empty onboarding |

---

## 7. Functional Requirements (FRs)

| ID | Domain | Requirement Description | Phase |
| :--- | :--- | :--- | :--- |
| **FR-01** | Homepage | System shall render the 7-part responsive cinematic scroll-storytelling homepage (Hero, Recipient Discovery, Perfume/Accessories/Flowers/Chocolate storytelling, Progressive Gift Assembly, Gift Atelier Intro, Mira Intro, Ready-Made Collections) with `prefers-reduced-motion` support. | **MVP** `[Confirmed]` |
| **FR-02** | Discovery | System shall support recipient-based gift discovery, ready-made gift collections, and faceted catalog filtering in `MYR` (`RM`). | **MVP** `[Confirmed]` |
| **FR-03** | Catalog | Ready-Made Sets shall link to underlying component SKUs and reflect `Out of Stock` when any mandatory component has 0 available stock. | **MVP** `[Recommendation]` |
| **FR-04** | Box Builder | System shall provide an interactive Custom Gift Box Builder supporting box size selection, product compatibility rules, flowers, chocolates, perfume, accessories, personalization add-ons, and live RM pricing. | **MVP** `[Confirmed]` |
| **FR-05** | Accounts | System shall support Guest Checkout, Email/Password registration, **Google Sign-In**, Wishlist, and Saved Gift Configurations. | **MVP** `[Confirmed]` |
| **FR-06** | Mira AI | Mira shall understand recipient, occasion, budget, preferences, and delivery requirements; recommend only real available products; calculate accurate combinations; explain recommendations; and create gift drafts. | **MVP** `[Confirmed]` |
| **FR-07** | Mira AI | Mira shall never fabricate prices, products, stock, or delivery promises, and shall require explicit customer confirmation before any consequential action. | **MVP** `[Confirmed]` |
| **FR-08** | Cart & Checkout | Cart and Checkout shall support mixed Ready-Made and Custom Box items, gift card messages, Surprise Mode (hidden prices), and promo codes. | **MVP** `[Confirmed]` |
| **FR-09** | Payments | Checkout shall integrate **one Malaysian payment gateway** supporting `MYR` and its available local payment methods. | **MVP** `[Confirmed]` |
| **FR-10** | Delivery | Checkout shall enforce **configurable Malaysian delivery rules** (postcode/state mapping, zone fees, cutoffs, lead times, item-zone compatibility). | **MVP** `[Confirmed]` |
| **FR-11** | Tracking | System shall provide **basic order tracking** displaying order status milestones updated by Admin (plus optional manual tracking code/URL). | **MVP** `[Confirmed]` |
| **FR-12** | Admin | System shall provide a secure Admin Dashboard to manage products, inventory, custom builder rules, delivery rules, and orders. | **MVP** `[Confirmed]` |
| **FR-13** | Retention | Automated Occasion Reminders (email/WhatsApp) & AI-driven proactive gift suggestions. | **Phase 2** |
| **FR-14** | Logistics | Live multi-courier & on-demand rider API integrations (automated AWB, live GPS, webhook tracking, mandatory studio QC photos). | **Phase 2** |
| **FR-15** | Compliance | Automated LHDN MyInvois e-Invoice API submission & self-serve PDPA data export portal. | **Phase 2 / 3** |

---

## 8. Major Features & Interaction Specifications

- **Search & Faceted Filtering (MVP)** `[Recommendation]`: Instant search + URL-persisted filters for Occasion, Recipient, RM Budget, Category (`Perfume`, `Accessories`, `Flowers`, `Chocolate`, etc.), and Dietary/Halal tags.
- **Gift Card Composer (MVP)** `[Recommendation]`: Card template selector, message input (recommended max `350 characters` for clean A6 print layout), optional `"From"` signature, and optional `"Write with Mira"` helper.
- **Surprise / Gift-Receipt Mode (MVP)** `[Recommendation]`: Default ON; printable Admin packing slip omits item prices, subtotals, and discounts.
- **Configurable Delivery Date & Window Picker (MVP)** `[Confirmed]`: Driven by Admin-configured rules (postcode/state → zone, lead-time offsets, cutoff times, blackout dates, and available date/time windows).
- **Wishlist & Saved Gift Configurations (MVP)** `[Confirmed]`: Logged-in users can heart individual products/sets to Wishlist and save custom boxes (complete or in-progress) to resume later.
- **Promo Codes (MVP)** `[Recommendation]`: Basic percentage or fixed-RM discount codes with minimum spend and expiry validation.

---

## 9. Custom Gift Box Builder (Gift Atelier) Business Rules

### 9.1 Supported Categories & Add-Ons `[Confirmed]`
The Builder must seamlessly support curating items across core categories—including **perfume, accessories, flowers, and chocolates**—alongside lifestyle items and **personalization add-ons** (e.g., gift card, ribbon styling, custom message tag, engraving/foil/photo print `[Recommendation]`).

### 9.2 Box Size & Product Compatibility Rules `[Confirmed]`
- **Box Size & Capacity Model** `[Recommendation]`:
  - Each box size (illustrative tiers: `Petite`, `Signature`, `Grand` `[Recommendation]`) has an Admin-configurable **Capacity Limit** (e.g., Capacity Units `CU` and/or `Max Weight kg`) and **Base Packaging Price (RM)**.
  - Exact box dimensions, `CU` values, `RM` base fees, and minimum item/spend thresholds (e.g., min 2 items or `RM 60` `[Assumption]`) must be **Admin-configurable**, not hardcoded.
- **Product Compatibility Rules** `[Confirmed]`:
  1. **Physical Fit**: Adding an item that exceeds the selected box's remaining capacity or weight is blocked, with a prompt to upgrade box size or swap an item.
  2. **Category / Handling Compatibility**: Certain items (e.g., delicate fresh flowers or melt-sensitive chocolates) carry Admin-configured **handling/zone flags** (e.g., `Restricted to Configured Local Zone` or `Requires Chilled/Express Window`). Adding such an item dynamically updates the box's delivery eligibility and warns the customer immediately.
  3. **Lead-Time Propagation**: Personalization add-ons (e.g., engraving/custom print) propagate their configured lead time (e.g., `+1–2 business days` `[Assumption]`) to the box's earliest selectable delivery date.
  4. **Dietary / Halal Integrity** `[Recommendation]`: An optional `"Halal-Safe Filter"` hides/locks non-certified items; mixing incompatible dietary tags triggers a clear warning.

### 9.3 Live Pricing & Stock Validation `[Confirmed]`
- **Live Pricing Formula**:
  $$\text{Box Total (RM)} = \text{Box Base Fee} + \sum(\text{Item Price} \times \text{Qty}) + \sum(\text{Personalization Add-on Fees})$$
  Displayed in real time as items/add-ons are toggled.
- **Stock Validation**: Backend re-validates all component SKUs on Cart view and Checkout initiation; if a component becomes out of stock, the user is guided to swap that specific item inside the Builder without losing the rest of their box.

---

## 10. Product, Catalog & Inventory Requirements

### 10.1 SKU Taxonomy `[Recommendation]`
1. **Box / Packaging SKUs** (Box sizes/colors, ribbons).
2. **Builder-Eligible Item SKUs** (Perfume, Accessories, Flowers, Chocolates, Lifestyle).
3. **Ready-Made Set SKUs** (Virtual parent mapped to component SKUs).
4. **Personalization & Card Add-On SKUs** (Greeting cards, foil/engraving, photo print).

### 10.2 Required Product Attributes `[Recommendation]`
- `sku_code`, `name`, `category`, `retail_price_myr`, `cost_price_myr` (admin-only)
- `capacity_units`, `weight_kg`
- `compatibility_tags` (e.g., `heat_sensitive`, `fresh_floral`, `fragile`)
- `delivery_zone_eligibility` (linked to Admin-configurable zones)
- `personalization_lead_time_days`
- `dietary_tags`: `Halal Certified`, `Muslim-Friendly (Pork-Free & Alcohol-Free)`, `Vegetarian`, `Allergen Warnings`
  - *Note* `[Verification Required]`: Legal/compliance review required on Malaysia's Trade Descriptions (Certification and Marking of Halal) Order 2011 before publishing "Halal" or "Muslim-Friendly" claims.

### 10.3 Inventory Scope: MVP vs. Phase 2
- **MVP** `[Recommendation]`: Real-time stock counts at SKU level, automatic Ready-Made Set availability derived from component stock, low-stock alerts in Admin, and atomic stock decrement on payment confirmation.
- **Phase 2**: Batch/expiry FEFO tracking, safety stock buffers, and automated supplier restock workflows.

---

## 11. Mira AI Gifting Concierge — Refined Functional Requirements

### 11.1 Core Role & Capabilities `[Confirmed]`
Mira is an intelligent gifting concierge that:
1. **Understands Full Context**: Captures the customer's **recipient** (relationship, traits), **occasion**, **budget (`RM`)**, **preferences** (style, categories, dietary/Halal), and **delivery requirements** (destination postcode/area, target date).
2. **Recommends Only Real, Available Products**: Queries live catalog and inventory data; never suggests out-of-stock or discontinued items as available.
3. **Calculates Accurate Combinations**: Computes exact `RM` totals for Ready-Made Sets or Custom Gift Box combinations (Box Base Fee + Items + Personalization Add-ons), respecting box capacity, product compatibility rules, and delivery zone rules.
4. **Explains Recommendations**: Provides clear, concise reasoning for *why* each product or custom combination fits the recipient, occasion, and budget.
5. **Creates Gift Drafts**: Generates actionable drafts—a pre-assembled Custom Gift Box draft, a curated Ready-Made selection, and/or a tailored Gift Card message draft.

### 11.2 Strict Integrity & Confirmation Rules `[Confirmed]`
- **Zero Fabrication**: Mira must **never** fabricate product names, SKUs, `RM` prices, stock availability, Halal/dietary certifications, or delivery promises. All factual claims must come directly from live backend tool responses.
- **Mandatory Customer Confirmation for Consequential Actions**: Mira must **never** autonomously execute consequential state changes. She must present the exact summary (items, total `RM`, delivery constraints) and require **explicit customer confirmation** (e.g., clicking a `"Confirm & Add to Cart"` or `"Confirm & Load into Builder"` button, or explicit affirmative confirmation) before:
  - Adding any product or custom box to the Shopping Cart.
  - Overwriting or replacing an existing Custom Gift Box draft in the Builder.
  - Saving or modifying Recipient Profile preferences/notes.
  - Initiating an external support escalation.

### 11.3 Safety, Privacy & Operational Controls
- **Scope & Escalation** `[Recommendation]`: Politely redirects off-topic queries back to gifting; offers a clear human support handoff for order complaints or bulk corporate requests.
- **PDPA & PII Minimization** `[Verification Required]`: Do not transmit full recipient street addresses, full names, or `+60` phone numbers to external LLM inference endpoints; pass only anonymized zone/state, budget, and preference tags. Requires legal review under PDPA 2010 / 2024 Amendment.
- **Fallback & Rate Limiting** `[Recommendation]`: Session rate limits and graceful fallback to guided catalog links if the LLM provider is unavailable—never blocking checkout.

---

## 12. Authentication & Customer Account Requirements

### 12.1 MVP Account Features `[Confirmed]`
- **Guest Checkout**: Allowed without forced registration; optional post-checkout prompt to create an account.
- **Sign-In Methods**: Email + Password and **Google Sign-In** `[Confirmed]`.
- **Account Dashboard (MVP)**:
  - **Wishlist** (saved individual products & ready-made sets) `[Confirmed]`
  - **Saved Gift Configurations** (saved custom boxes from Builder or Mira drafts) `[Confirmed]`
  - **Order History & Basic Tracking** `[Confirmed]`
  - **Saved Malaysian Addresses & Basic Recipient Notes** `[Recommendation]`
- **Security** `[Recommendation]`: `HttpOnly` secure session cookies, password hashing, rate-limited auth endpoints, and mandatory MFA for Admin accounts.

### 12.2 Deferred to Phase 2+
- Apple Sign-In, automated Occasion Reminder email/WhatsApp scheduler, automated self-serve PDPA JSON data-export tool (MVP handles PDPA access/deletion requests via support contact `[Verification Required]`).

---

## 13. Malaysian Payment & Configurable Delivery Requirements

### 13.1 Single Malaysian Payment Gateway (MVP) `[Confirmed]`
- **MVP Scope**: Integrate **one properly implemented Malaysian payment gateway** `[Confirmed]` (specific provider selection is an open decision in `OPEN_BUSINESS_DECISIONS.md`).
- **Currency**: `MYR` (`RM`) `[Confirmed]`.
- **Payment Methods**: Support the Malaysian payment methods exposed by the chosen gateway (typically FPX online banking, DuitNow QR, major Malaysian eWallets such as Touch 'n Go / GrabPay, and Visa/Mastercard) `[Recommendation]`.
- **Technical Reliability** `[Recommendation]`: Idempotent webhook handling, server-side payment verification before marking an order `Paid`, and pending payment reconciliation for delayed FPX callbacks.
- **Tax & e-Invoicing** `[Verification Required]`: SST applicability and LHDN MyInvois e-Invoicing requirements depend on business registration and annual turnover thresholds—must be verified with a Malaysian tax advisor before launch. (Automated MyInvois API integration is deferred to Phase 2/3 unless legally mandatory at launch).

### 13.2 Configurable Malaysian Delivery Rules (MVP) `[Confirmed]`
Instead of hardcoding unverified courier contracts or fixed schedules, the MVP implements an **Admin-Configurable Delivery Rules Engine** `[Confirmed]`:
- **Malaysian Address Schema** `[Recommendation]`: Recipient Name, `+60` Mobile, Address Line 1 & 2, Condo/Building/Office Name, 5-digit Postcode (mapping to City & State/Federal Territory), Delivery Instructions (e.g., guardhouse/reception).
- **Configurable Rules in Admin**:
  - **Zones**: Admin defines delivery zones mapped by State or Postcode prefix/range (e.g., Zone 1: Klang Valley, Zone 2: Other Peninsular States, Zone 3: East Malaysia—enabled/disabled per business readiness).
  - **Fee Rules**: Flat rate, zone-based rate, and optional free-delivery threshold per zone.
  - **Scheduling & Cutoffs**: Configurable operating days, daily order cutoff time (`MYT`), minimum preparation lead time (plus item/personalization lead-time offsets), available delivery windows, and blackout dates.
  - **Item-Zone Restrictions**: Products tagged as zone-restricted (e.g., fresh flowers or heat-sensitive chocolates) are validated against the recipient's postcode at checkout.

### 13.3 Basic Order Tracking (MVP) `[Confirmed]`
- Customers can view order progress on `/track` (via Order ID + Email/Phone or inside `/account`) showing Admin-updated milestones (`Order Confirmed` → `Preparing` → `Out for Delivery / Dispatched` → `Delivered`) plus an optional manual courier tracking number/URL entered by Admin.

---

## 14. Business Operations & Fulfillment (MVP vs. Future-State)

*Note: Operational workflows below are `[Recommendation]` / `[Assumption]` until the project owner confirms studio vs. 3PL/partner fulfillment and supplier terms.*

- **MVP Lean Fulfillment Workflow** `[Recommendation]`:
  1. Order confirmed via payment gateway → appears in Admin Order Queue.
  2. Team prints packing slip (price-hidden if Surprise Mode) and gift card message.
  3. Team picks items, applies personalization add-ons, assembles box, and packs appropriately for weather/fragility.
  4. Team books delivery manually (with chosen on-demand/courier partner) and updates order status (+ optional tracking link) in Admin.
- **Deferred to Phase 2+**: Mandatory studio QC photo upload before dispatch, FEFO barcode scanning, automated multi-courier AWB/rider dispatch APIs, and dedicated chilled-van fleet routing.

---

## 15. Secure Admin Dashboard Requirements

### 15.1 MVP Admin Scope `[Confirmed]`
- **Authentication**: Dedicated Admin login with strong password policy and MFA `[Recommendation]`.
- **Product & Catalog Management**: Create/edit/archive products, Ready-Made Sets (and component links), box sizes, personalization add-ons, dietary tags, and compatibility/zone flags.
- **Inventory Management**: View and adjust SKU stock levels, view low-stock indicators.
- **Order Management**: Filter/search orders, view full Custom Box component breakdown and gift card message, print price-hidden packing slip, update order status (`Confirmed`, `Preparing`, `Dispatched`, `Delivered`, `Cancelled/Refunded`), enter optional manual tracking number/URL.
- **Configurable Delivery Rules**: Manage postcode/state zones, delivery fees, cutoffs, lead times, and blackout dates.
- **Basic Promotions** `[Recommendation]`: Create/disable promo codes.

### 15.2 Deferred to Phase 2+
- Granular 5-role RBAC, Mira AI Control Center & Prompt CMS, automated gateway refund triggers (MVP can handle refunds via gateway merchant portal `[Recommendation]`), and financial/e-Invoice export suites.

---

## 16. Non-Functional Requirements (NFRs)

- **Security & Privacy**:
  - HTTPS/TLS in transit, encrypted sensitive data at rest, OWASP Top 10 protections, rate limiting `[Recommendation]`.
  - **PDPA 2010 & 2024 Amendment Compliance** `[Verification Required]`: Privacy notice, consent capture, DPO designation if applicable, cross-border data transfer disclosures (for cloud hosting/LLM APIs), and breach response procedures must be verified by Malaysian legal counsel.
  - **PCI-DSS** `[Verification Required]`: Use gateway-hosted/tokenized payment flows so raw card data never touches platform servers.
- **Accessibility (WCAG 2.1 Level AA)** `[Recommendation]`: Keyboard navigation across Builder and Mira, ARIA live regions for dynamic price/cart updates and Mira streaming, `prefers-reduced-motion` support for homepage scroll storytelling, `4.5:1` contrast, `44x44px` mobile touch targets.
- **Performance** `[Recommendation]`: Mobile-first optimization targeting Core Web Vitals (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`), lazy-loaded storytelling media, and circuit breakers so LLM downtime never impacts Cart or Checkout.

---

## 17. MVP vs. Later-Stage Roadmap Summary

| Pillar | Phase 1: MVP Commercial Release | Phase 2 & 3: Later-Stage Roadmap |
| :--- | :--- | :--- |
| **Homepage & Discovery** | Cinematic 7-part scroll storytelling, Recipient Discovery, Ready-Made Collections, Faceted Catalog & PDPs | Seasonal interactive campaigns, Personalized homepage feeds, Bahasa Malaysia & Mandarin (Phase 3) |
| **Gift Atelier (Builder)** | Box sizes, compatibility rules, Perfume/Accessories/Flowers/Chocolate + Personalization add-ons, Live pricing | Live engraving/foil visual preview, Shareable box links, Custom photo sleeves |
| **Mira AI Concierge** | Context discovery, real-product recommendations, accurate combinations, explanations, gift drafts, zero fabrication, confirmation gate | Proactive occasion reminders, cross-session memory, Mira Admin Control Center, Voice Mira (Phase 3) |
| **Accounts & Retention** | Guest checkout, Email + Google Sign-In, Wishlist, Saved Gift Configurations, Basic Order History | Apple Sign-In, Automated Occasion Reminders (Email/WhatsApp), Loyalty Points, Group Gifting |
| **Payments & Delivery** | **One** Malaysian payment gateway, **Configurable** Malaysian delivery rules, **Basic** order tracking | BNPL (Atome/SPayLater), Live Courier/On-Demand APIs & GPS tracking, East Malaysia air-freight automation, LHDN MyInvois automation |
| **Admin & Operations** | Secure Admin Dashboard (Products, Inventory, Orders, Delivery Rules, Basic Promos) | Multi-role RBAC, QC Photo workflow, FEFO expiry tracking, Corporate Portal, Artisan Vendor Portal |

*(Full details in [MVP_ROADMAP.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/MVP_ROADMAP.md))*

---

## 18. Acceptance Criteria (MVP-Focused)

- **AC-01 (Cinematic Homepage Storytelling)**: Given a visitor loads `/` on desktop or mobile, all 7 storytelling sections (Hero, Recipient Discovery, Perfume/Accessories/Flowers/Chocolate scroll narrative, Progressive Gift Assembly, Gift Atelier Intro, Mira Intro, Ready-Made Collections) render smoothly without layout shift; with `prefers-reduced-motion: reduce`, static equivalents display with full CTA functionality.
- **AC-02 (Custom Gift Box Builder)**: Given a customer selects a box size and adds items (e.g., flowers, chocolates, perfume, accessories) and personalization add-ons, live `RM` pricing updates immediately; attempting to exceed box capacity or combine incompatible/zone-restricted items triggers a clear rule explanation and blocks invalid checkout states.
- **AC-03 (Mira Grounding & Confirmation Gate)**: Given a customer asks Mira for a gift within a specific RM budget, recipient, occasion, and delivery area, every recommended product and calculated total matches live database stock and pricing (`0%` fabrication). When Mira prepares a gift draft, she does not add it to Cart or overwrite the Builder until the customer explicitly confirms.
- **AC-04 (Accounts, Google Sign-In, Wishlist & Saved Configs)**: Given a customer signs in with Google or Email, they can save products to their Wishlist, save custom box configurations, and reload/edit them later.
- **AC-05 (Single Payment Gateway & Checkout)**: Given a valid Malaysian address and delivery window, completing payment via the single integrated Malaysian payment gateway creates exactly one confirmed order (idempotent webhook handling) and decrements stock once.
- **AC-06 (Configurable Delivery Rules)**: Given an Admin updates a delivery zone fee, cutoff time, blackout date, or item-zone restriction in Admin, Checkout immediately enforces the updated rule for matching postcodes.
- **AC-07 (Basic Order Tracking)**: Given an Admin updates an order status and optional tracking reference, the customer sees the updated milestone on `/track` and in `/account`.

---

## 19. Risks, Dependencies & Simpler MVP Alternatives

| Category | Key Items Identified |
| :--- | :--- |
| **Expensive / Difficult to Implement** | High-framerate 3D/scroll-linked homepage storytelling across low-end mobile devices; automated multi-courier AWB & live GPS tracking; live visual engraving previews; automated LHDN MyInvois ERP sync. |
| **External Merchant Accounts Required** | Malaysian Payment Gateway merchant onboarding (requires SSM registration, corporate bank account, KYC); Google OAuth Cloud project; LLM API billing account; optional WhatsApp Business API (Phase 2). |
| **Supplier Agreements Required** | Wholesale/consignment terms, shelf-life guarantees, and restock SLAs with perfume, accessory, florist, and chocolate suppliers; custom box packaging MOQs & lead times; courier/on-demand delivery rate cards. |
| **Verified Local Legal / Financial Guidance Required** | PDPA 2010 & 2024 Amendment compliance + cross-border LLM data transfer; LHDN MyInvois e-Invoicing applicability & timeline; SST threshold rules; JAKIM Halal vs. "Muslim-Friendly" labeling legality; Consumer Protection Act 1999 refund rules for perishables/custom items. |
| **Simpler MVP Alternatives Adopted** | (1) Admin-configurable delivery rules instead of live courier APIs; (2) Basic status milestones + manual tracking link instead of live GPS tracking; (3) Single Malaysian payment gateway instead of multi-gateway/BNPL; (4) Curated static/SVG/video scroll frames instead of heavy WebGL 3D; (5) Manual PDPA email workflow instead of self-serve export portal. |

*(Full decision and verification register in [OPEN_BUSINESS_DECISIONS.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/OPEN_BUSINESS_DECISIONS.md))*
