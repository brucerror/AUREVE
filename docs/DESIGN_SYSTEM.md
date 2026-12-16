# AUREVÉ — Visual Identity & UI Design System

**Brand**: **AUREVÉ** (*The Malaysian Gift Atelier* — *"Gifting, Composed."*)  
**Parent Documents**: [PRD.md (v1.1)](file:///o:/Projects/Web-Development/Gift%20Website/docs/PRD.md) · [CREATIVE_DIRECTION.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/CREATIVE_DIRECTION.md) · [ARCHITECTURE.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/ARCHITECTURE.md)  
**Target Audience**: Young Adults in Malaysia (Ages 21–35), Gender-Neutral Sophistication  
**Status**: Complete Design System Specification (Pre-Implementation)

---

## 1. Design Principles

1. **Quiet Luxury**: Let generous negative space, crisp hairlines, and editorial imagery carry prestige. Never clutter viewports with promotional stickers or flashing badges.
2. **Editorial First**: Treat every gift, box, and category as a curated object in a night gallery—inviting emotion before transaction.
3. **Warm, Not Cold**: Dark surfaces (`#09080B`–`#1B1821`) are balanced by Warm Ivory (`#F5EFE6`), Champagne Gold (`#D4AF72`), and grounded Malaysian cultural warmth—never sterile tech-dark or overly feminine pastel.
4. **Clarity at the Till**: While storytelling is atmospheric, commerce controls (prices in `RM`, dietary/Halal tags, capacity meters, delivery compatibility, confirmation gates) are unambiguous and instant to scan.
5. **Motion with Meaning**: Every animation reinforces spatial assembly, narrative pacing, or tactile feedback—with full `prefers-reduced-motion` parity.
6. **Inclusive by Default**: WCAG 2.2 AA contrast, keyboard-navigable Builder and Mira drawer, and gender-neutral sophistication across all touchpoints.

---

## 2. Colour System

### 2.1 Core Surface & Neutral Tokens
| Token | Name | HEX / Value | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--color-bg-canvas` | **Obsidian Noir** | `#09080B` | Primary page canvas, hero backdrop, deep editorial bands |
| `--color-bg-elevated` | **Velvet Charcoal** | `#131117` | Sticky header, footer, drawers, secondary sections |
| `--color-bg-surface` | **Smoked Onyx** | `#1B1821` | Product cards, form inputs, Builder panels, modals |
| `--color-bg-surface-hover` | **Dusk Slate** | `#24202C` | Interactive hover/selected surfaces |
| `--color-text-primary` | **Warm Ivory** | `#F5EFE6` | Headlines, primary body copy, active nav |
| `--color-text-ivory-soft` | **Soft Parchment** | `#EDE5D8` | Secondary editorial copy |
| `--color-text-ivory-muted` | **Warm Taupe** | `#D9CFC1` | Subheadings, card descriptions |
| `--color-text-secondary` | **Muted Pearl** | `#B8AFA3` | Metadata, helper text, timestamps |
| `--color-neutral-mist` | **Graphite Mist** | `#8E8A93` | Disabled text, subtle dividers, placeholder hints (non-critical) |
| `--color-border-subtle` | **Ivory Hairline** | `rgba(245, 239, 230, 0.08)` | Default card/input borders |
| `--color-border-gold` | **Champagne Hairline** | `rgba(212, 175, 114, 0.18)` | Luxury card frames, active dividers, hover borders |

### 2.2 Brand & Gender-Neutral Accent Tokens
| Token | Name | HEX / Value | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--color-gold-100` | **Champagne Tint** | `#F4E7CE` | Subtle gold highlights, active pill text |
| `--color-gold-300` | **Luminous Gold** | `#E5C58A` | Primary CTA hover, active icon glow |
| `--color-gold-500` | **Champagne Gold** | `#D4AF72` | Primary CTAs, active steppers, `RM` price emphasis, focus rings |
| `--color-gold-700` | **Burnished Brass** | `#A88449` | Pressed states, subtle metallic borders |
| `--color-gold-900` | **Deep Bronze** | `#4A391E` | Subtle gold badge fills (`rgba` alternative) |
| `--color-accent-forest` | **Forest Ink** | `#1F3A3A` | Gender-neutral secondary accent (masculine/unisex collection tags, cool contrast) |
| `--color-accent-forest-light` | **Sage Slate** | `#2D5252` | Hover state for Forest Ink surfaces |

### 2.3 Category Storytelling Glows (Radial Ambient Only)
Used strictly as low-opacity (`12%–22%`) radial background glows in Scroll Storytelling—never as flat button fills:
- **Perfume**: Amber Mist `#C89B62`
- **Accessories**: Brushed Gold `#D4AF72`
- **Flowers**: Velvet Burgundy `#7A2E3F` *(used sparingly as an editorial floral accent, never pink-dominant)*
- **Chocolate**: Deep Cacao Bronze `#6B4226`

### 2.4 Light Paper Surface (Gift Card Preview, Packing Slip & Print)
| Token | Name | HEX | Usage |
| :--- | :--- | :--- | :--- |
| `--color-paper-bg` | **Ivory Paper** | `#F5EFE6` | Gift card live preview canvas, printable packing slip, optional light editorial callout |
| `--color-paper-ink` | **Obsidian Ink** | `#16141A` | Text on Ivory Paper |
| `--color-paper-muted` | **Warm Stone** | `#5C564F` | Secondary text on Ivory Paper |

### 2.5 Semantic, Overlay & Focus Tokens
| Token | Name | HEX / Value | Usage |
| :--- | :--- | :--- | :--- |
| `--color-success` | **Emerald** | `#3D8B68` | In stock, Halal verified badge, payment approved |
| `--color-warning` | **Warm Amber** | `#D99B43` | Low stock, capacity ≥ 85%, delivery zone notice |
| `--color-error` | **Muted Crimson** | `#C8525A` | Out of stock, capacity blocked, form validation error |
| `--color-scrim` | **Noir Scrim** | `rgba(9, 8, 11, 0.72)` | Modal/drawer backdrop (`backdrop-filter: blur(8px)`) |
| `--color-focus-ring` | **Gold Focus** | `#D4AF72` | `2px solid #D4AF72` with `2px` offset on `:focus-visible` |

### 2.6 WCAG 2.2 AA Contrast Verification
| Foreground | Background | Approximate Ratio | Compliance Rule |
| :--- | :--- | :--- | :--- |
| `#F5EFE6` (Warm Ivory) | `#09080B` (Obsidian Noir) | `~17.3 : 1` | Passes AAA (all sizes) |
| `#B8AFA3` (Muted Pearl) | `#09080B` (Obsidian Noir) | `~9.1 : 1` | Passes AAA (all sizes) |
| `#B8AFA3` (Muted Pearl) | `#1B1821` (Smoked Onyx) | `~7.7 : 1` | Passes AAA (all sizes) |
| `#D4AF72` (Champagne Gold) | `#09080B` (Obsidian Noir) | `~9.5 : 1` | Passes AAA |
| `#09080B` (Obsidian Noir) | `#D4AF72` (Gold Button) | `~9.5 : 1` | Passes AAA |
| `#D4AF72` (Champagne Gold) | `#24202C` (Dusk Slate) | `~6.8 : 1` | Passes AA; **Rule**: never use `#A88449` (Burnished Brass) for body text `< 18px` on `#1B1821` or `#24202C`. |
| `#16141A` (Obsidian Ink) | `#F5EFE6` (Ivory Paper) | `~15.6 : 1` | Passes AAA |

---

## 3. Typography System

- **Display / Editorial Serif**: `'Cormorant Garamond', Georgia, 'Times New Roman', serif`
  - Weights: `400` (Regular), `500` (Medium), `600` (SemiBold), plus `400 italic` for emotional emphasis.
- **UI / Body Sans**: `'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
  - Weights: `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold).
  - `font-variant-numeric: tabular-nums` enforced on all `RM` prices, cart counts, and capacity meters.
- **Monospace (Technical IDs)**: `'JetBrains Mono', ui-monospace, monospace` (Weight `400`, `500`) — used exclusively for Order IDs (`AUR-2026-0042`), SKUs, and promo codes.
- **Loading Strategy**: Loaded via `next/font/google` with `display: 'swap'`, `latin` subset, and CSS variables (`--font-serif`, `--font-sans`, `--font-mono`).

---

## 4. Heading & Type Hierarchy

| Style | Font Family | Size (`clamp` / Fixed) | Line Height | Letter Spacing | Weight | Case | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display XL** | Cormorant Garamond | `clamp(2.75rem, 6vw, 5.25rem)` | `1.02` | `-0.02em` | `400` / `500` | Sentence | Homepage Cinematic Hero |
| **H1** | Cormorant Garamond | `clamp(2.25rem, 4.5vw, 3.75rem)` | `1.06` | `-0.015em` | `500` | Sentence | Page titles (Catalog, Builder, Mira) |
| **H2** | Cormorant Garamond | `clamp(1.75rem, 3.2vw, 2.75rem)` | `1.12` | `-0.01em` | `500` | Sentence | Section headers, Storytelling chapters |
| **H3** | Cormorant Garamond | `clamp(1.375rem, 2.2vw, 1.875rem)` | `1.20` | `-0.005em` | `500` | Sentence | Sub-sections, Drawer/Modal titles |
| **H4** | Plus Jakarta Sans | `1.125rem` (`18px`) | `1.35` | `0` | `600` | Sentence | Product card titles, Checkout steps |
| **H5** | Plus Jakarta Sans | `1rem` (`16px`) | `1.40` | `0.01em` | `600` | Sentence | Builder panel headers, Admin card titles |
| **H6** | Plus Jakarta Sans | `0.875rem` (`14px`) | `1.40` | `0.02em` | `600` | Sentence | Form section labels, Summary rows |
| **Eyebrow** | Plus Jakarta Sans | `0.75rem` (`12px`) | `1.20` | `0.14em` | `600` | `UPPERCASE` | Category tags, Stepper numbers (`01 · BOX`) |
| **Lead** | Plus Jakarta Sans | `1.125rem` (`18px`) | `1.60` | `0` | `400` | Sentence | Hero subtitles, editorial intros |
| **Body L / M** | Plus Jakarta Sans | `1rem` (`16px`) / `0.9375rem` (`15px`) | `1.60` | `0` | `400` | Sentence | Product descriptions, Mira chat |
| **Body S / Caption** | Plus Jakarta Sans | `0.8125rem` (`13px`) | `1.50` | `0.01em` | `400` | Sentence | Helper text, delivery notes, metadata |
| **Price Display** | Plus Jakarta Sans | `1.125rem`–`1.5rem` | `1.20` | `0` | `600` | `tabular-nums` | `RM 189.00` |
| **Micro-Badge** | Plus Jakarta Sans | `0.6875rem` (`11px`) | `1.10` | `0.08em` | `600` | `UPPERCASE` | `HALAL CERTIFIED`, `KLANG VALLEY` |

---

## 5. Spacing, Grid, Radii & Elevation

- **Spacing Scale (`4px` base)**: `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48`, `64`, `80`, `96`, `128`, `160` px.
- **Border Radii**:
  - Buttons & Form Inputs: `2px` (crisp architectural luxury)
  - Cards & Panels: `4px`
  - Modals: `6px`
  - Mobile Bottom Sheets (top corners): `16px 16px 0 0`
  - Pills, Badges & Swatches: `999px`
- **Elevation & Glows**:
  - Card Rest: `1px solid rgba(245, 239, 230, 0.08)` + `0 8px 24px rgba(0, 0, 0, 0.35)`
  - Card Hover: `1px solid rgba(212, 175, 114, 0.32)` + `0 16px 40px rgba(0, 0, 0, 0.5)`
  - Active Gold Glow: `0 0 24px rgba(212, 175, 114, 0.14)`

---

## 6. Button & Link Styles

*Typography rule: Primary & Secondary action buttons use `0.8125rem` (`13px`) `Plus Jakarta Sans`, `600` weight, `UPPERCASE`, `letter-spacing: 0.12em` for crisp luxury poise.*

| Variant | Default Appearance | Hover | Active | Disabled |
| :--- | :--- | :--- | :--- | :--- |
| **Primary (Gold)** | Fill `#D4AF72`, Text `#09080B` | Fill `#E5C58A`, `translateY(-1px)` | Fill `#A88449` | Fill `rgba(212,175,114,0.28)`, Text `#8E8A93` |
| **Secondary (Ivory Outline)** | `1px solid rgba(245,239,230,0.28)`, Text `#F5EFE6`, Transparent fill | Border `#D4AF72`, Text `#D4AF72`, Fill `rgba(212,175,114,0.06)` | Fill `rgba(212,175,114,0.12)` | Border `rgba(245,239,230,0.1)`, Text `#8E8A93` |
| **Tertiary / Ghost** | Transparent, Text `#F5EFE6` | Fill `rgba(245,239,230,0.06)` | Fill `rgba(245,239,230,0.10)` | Text `#8E8A93` |
| **Destructive** | `1px solid rgba(200,82,90,0.45)`, Text `#C8525A` | Fill `rgba(200,82,90,0.14)` | Fill `rgba(200,82,90,0.22)` | Opacity `0.45` |
| **Demo-Labeled** | Secondary outline + subtle `DEMO` micro-pill (`rgba(212,175,114,0.14)`) | Same as Secondary | Same as Secondary | Same as Secondary |
| **Text Link** | Text `#D4AF72` (or `#F5EFE6`), `1px` animated underline (`underline-offset: 4px`) | Underline expands 0% → 100%, Text `#E5C58A` | Opacity `0.85` | Text `#8E8A93`, no underline |

- **Sizes**:
  - `S`: Height `36px` (desktop compact actions; wrapped in `44px` hit area on mobile), Padding `0 16px`
  - `M` (Default): Height `44px`, Padding `0 24px` (meets `44×44px` touch target)
  - `L`: Height `52px`, Padding `0 32px`
- **States**:
  - `:focus-visible`: `outline: 2px solid #D4AF72; outline-offset: 2px;`
  - **Loading**: Inline `16px` spinner beside retained label (never collapses button width).
  - **Icon Button**: `44×44px` square/circle, `1.5px` stroke Lucide icon (`20px`).

---

## 7. Product Card Designs

**Merchandising Rule**: Maximum **2 badges** per card; price in `RM` always visible; zero cluttered strike-through discount noise.

1. **Standard Product Card** (Catalog & Discovery Grids):
   - `4:5` aspect-ratio image container on `#1B1821` with subtle `200ms` second-image crossfade on desktop hover.
   - Top-left: max 1 dietary/zone pill (e.g., `Halal Certified` in `#3D8B68` tint). Top-right: Wishlist heart icon button (`44×44px` touch target).
   - Body: Category Eyebrow (`PERFUME`), `Cormorant Garamond` title (2-line clamp), `RM XXX.XX` tabular price, subtle `Quick Add` button on hover/bottom.
2. **Ready-Made Collection Card**:
   - Larger editorial `4:5` or `3:4` frame; displays *"Curated Set · 4 Items"* count, 1-line sensory subtitle, `RM` price, and `Explore Set` / `Add to Cart`.
3. **Gift Atelier (Builder) Item Tile**:
   - Compact `1:1` square product tile on `#1B1821`, `CU` badge (`3 CU`) top-left, dietary icon, `RM` price, and `+ Add` / `− 1 +` stepper.
   - **Incompatible / Full State**: Dimmed (`opacity: 0.45`) with a crisp inline reason chip (e.g., `Exceeds capacity` or `Zone A only`).
4. **Mira Recommendation Card**:
   - Compact horizontal card (`72×90px` thumbnail + title + `RM` price + `Verified in stock` emerald dot + 1-line *"Why Mira picked this"* rationale).
- **Card States**: `Loading` (shimmering `#1B1821` → `#24202C` skeleton), `Low Stock` (`Only 3 left` in `#D99B43`), `Out of Stock` (desaturated image + `Sold Out` pill, disabled add), `Added` (brief emerald check feedback).

---

## 8. Navigation Design

- **Announcement Bar (`36px` height)**: `#131117` with `1px` bottom hairline; displays configurable delivery/cutoff notice or prototype banner.
- **Desktop Header (`72px` height)**:
  - Over Homepage Hero: Transparent with subtle top-down gradient; transitions to `rgba(19, 17, 23, 0.88)` + `backdrop-filter: blur(14px)` + bottom hairline after `40px` scroll.
  - Left: `AUREVÉ` serif wordmark.
  - Center: `Ready-Made` · `Gift Atelier` · `Discover` (triggers Mega-Menu: *By Recipient*, *By Occasion*, *By Category* + 1 editorial feature image) · `Ask Mira`.
  - Right: Search trigger, Account/Wishlist icon, Cart icon with live gold count badge.
- **Tablet (`640px–1023px`)**: Condensed links (`Ready-Made`, `Atelier`, `Discover`, `Mira`) + utility icons.
- **Mobile (`< 640px`, `60px` height)**: Hamburger menu (opens full-screen `#09080B` navigation sheet with large serif links), centered `AUREVÉ` wordmark, Search & Cart icons. Persistent bottom-right `Ask Mira` floating pill (`48px` height).
- **Breadcrumbs**: `Home / Collections / Midnight Velvet` in `13px` `#B8AFA3` on Catalog and PDP.
- **Footer**: `#131117`, 4-column desktop grid (Brand & Tagline, Shop, Client Care & Delivery, Legal/PDPA), Malaysian payment method badges, and demo prototype notice.

---

## 9. Form & Input Styles

- **Text Input / Select**: Boxed architectural style on `#1B1821`, `48px` height, `2px` radius, `1px solid rgba(245, 239, 230, 0.14)`. Always displays a **visible label** above the field (never placeholder-only). Focus state: `#D4AF72` border + `0 0 0 3px rgba(212, 175, 114, 0.15)`.
- **Textarea (Gift Card Composer)**: `min-height: 112px`, live `0 / 350` character counter bottom-right.
- **Malaysian-Specific Inputs**:
  - **Postcode**: `5-digit` numeric input that auto-resolves & displays `City, State · Zone` badge inline.
  - **Phone**: Locked `+60` prefix badge inside the left of the input (`+60 12-345 6789`).
  - **Delivery Date & Window Chips**: Selectable `44px`-tall dark-glass chips (`10:00 AM – 2:00 PM`, etc.) with gold border when selected.
- **Checkbox / Radio / Toggle**: Custom `20×20px` (with `44×44px` hit target) in `#D4AF72` when checked.
- **Promo Code Input**: Inline input + `Apply` button returning emerald confirmation (`-RM 20.00 applied`) or crimson reason.
- **Validation**: Crimson `#C8525A` border + `AlertCircle` icon + explicit error text below field (`aria-describedby`).

---

## 10. Modals & Drawers

- **Sizes**: Small `420px` (confirmations), Medium `560px` (Quick View, Simulated Payment), Large `760px` (Packing Slip / Box Preview).
- **Scrim & Motion**: `rgba(9, 8, 11, 0.72)` + `blur(8px)`; scales `0.97 → 1.0` + fade (`240ms`). Focus-trapped with `Esc` close and focus restoration.
- **Cart Drawer**: Right slide-over (`440px` desktop, `100%` mobile); shows Ready-Made & expandable Custom Box breakdown, Surprise Mode toggle, promo code, and `Proceed to Checkout`.
- **Mira Drawer**: Right slide-over (`480px` desktop); Mobile bottom sheet (`92vh`, `16px` top radius, drag handle).
- **Simulated Malaysian Payment Modal**: Persistent top banner: *"Investor Demo — Simulated Malaysian Payment Gateway (No Real Charge)"*. Tabs for FPX, DuitNow QR, Touch 'n Go eWallet, GrabPay, Card, plus explicit `Approve`, `Pending`, `Declined` test buttons.
- **Toasts**: Bottom-right (`32px` offset) on desktop, bottom-center above safe area on mobile; `4000ms` auto-dismiss with manual close.

---

## 11. Gift Builder (Gift Atelier) Visual Language

- **Layout**:
  - **Desktop (`>= 1024px`)**: 3-Zone Workspace — Left (`260px`) Stepper & Category Filters | Center (fluid) Interactive **Box Canvas** showing selected box + slotted items | Right (`360px`) Sticky Summary Dock.
  - **Tablet**: 2-Zone (Top horizontal stepper + Canvas/Catalog | Right sticky dock).
  - **Mobile**: Single-column flow with a sticky bottom bar (`Signature Box · 6/12 CU · RM 188.00` + `Review`) that expands into a full summary sheet.
- **Stepper**: `01 Box` → `02 Curate` → `03 Personalise` → `04 Review`.
- **Capacity Meter**: Segmented Champagne Gold bar (`#D4AF72`); shifts to Warm Amber (`#D99B43`) at `>= 85%` capacity, and Muted Crimson (`#C8525A`) if an action would exceed limits. Paired with `Weight (kg)` readout.
- **Compatibility Warnings**: Inline `#D99B43` notice banner with icon explaining zone/lead-time impact (e.g., *"Fresh flowers restrict delivery to Klang Valley (Zone A)."*).
- **Live Price Ticker**: Tabular `RM` total with smooth `240ms` roll transition on every add/remove.
- **Personalization Previews**:
  - **Gift Card**: Rendered on an **Ivory Paper (`#F5EFE6`)** preview card with Obsidian Ink (`#16141A`) serif typography.
  - **Ribbon / Foil**: Interactive colour swatches (`Champagne`, `Obsidian`, `Forest Ink`, `Burgundy`) + live monogram/foil text preview.

---

## 12. Mira Assistant Interface

- **Identity Mark**: Minimalist geometric **Champagne Gold Dual-Ring / Starburst Monogram** (`24×24px`)—sophisticated, gender-neutral, and never a cartoon avatar or female face.
- **Chat Layout**:
  - User messages: Right-aligned, `#1B1821` bubble with `1px` Warm Ivory subtle border.
  - Mira messages: Left-aligned, unbubbled editorial layout with a `2px` vertical `#D4AF72` accent rule.
  - Streaming state: Three gentle pulsing gold dots (`#D4AF72`).
- **Interactive Elements Inside Chat**:
  - Clickable **Starter Chips** (*"Birthday gift under RM 200"*, *"Halal anniversary box for him"*).
  - **Verified Source Pill**: `Live Catalogue · Verified Stock & RM Pricing`.
  - **Draft Preview Card**: Shows assembled box items, add-ons, and exact `RM` total.
  - **Mandatory Confirmation Action Card**: Distinct gold-bordered panel summarizing the consequential action with primary `Confirm & Load Draft` / `Confirm & Add to Cart` and secondary `Edit` / `Not Now` buttons.
- **Accessibility & Fallback**: `aria-live="polite"` on message stream; clearly labeled demo/grounded badge; graceful fallback links if LLM service is unavailable.

---

## 13. Responsive Layouts (Desktop, Tablet & Mobile)

| Breakpoint | Range | Grid | Gutter | Container Max |
| :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `< 640px` | `4` cols | `16px` | `100%` (`16px` margin) |
| **Tablet** | `640px – 1023px` | `8` cols | `24px` | `100%` (`32px` margin) |
| **Desktop** | `1024px – 1439px` | `12` cols | `24px` | `1280px` |
| **Wide** | `>= 1440px` | `12` cols | `32px` | `1440px` (reading max `680px`) |

- **Catalog**: Desktop `260px` left filter sidebar + `3–4` col grid → Tablet/Mobile `Filter` drawer button + `2` col grid.
- **PDP**: Desktop `7 cols` gallery / `5 cols` sticky product info → Mobile stacked gallery + sticky bottom `Add to Cart` bar.
- **Checkout**: Desktop `7 cols` form steps / `5 cols` sticky order summary → Mobile stacked with collapsible top Order Summary accordion.
- **Admin Dashboard**: Desktop-first `240px` left sidebar + fluid workspace (`1280px+` optimal); responsive horizontal scroll tables on tablet/mobile.

---

## 14. Animation Principles

- **Duration Tokens**: `--dur-fast: 150ms` (hovers/toggles), `--dur-base: 240ms` (drawers/cards/price roll), `--dur-slow: 400ms` (modals/reveals), `--dur-cinematic: 900ms` (hero/chapter entrances).
- **Easing Curves**:
  - `--ease-aureve-out`: `cubic-bezier(0.22, 1, 0.36, 1)` (silky luxury deceleration)
  - `--ease-in-out`: `cubic-bezier(0.65, 0, 0.35, 1)`
- **GPU-Only Rule**: Animate exclusively `transform` and `opacity` (never `width`, `height`, `top`, `left`).
- **Scroll Storytelling Rules**: Summarizes the 7-part homepage choreography in [BRAND_DESIGN_SYSTEM.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/BRAND_DESIGN_SYSTEM.md); **max 1 pinned section active** at a time; mandatory `gsap.context()` cleanup on unmount; simplified vertical reveals below `768px`; static instant layout under `prefers-reduced-motion: reduce`.

---

## 15. Photography & Image Direction (Summary)

*Full art-direction moodboards and shot lists live in [CREATIVE_DIRECTION.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/CREATIVE_DIRECTION.md).*
- **Aspect Ratios**: `4:5` (Products & Sets), `16:9` / `3:2` (Editorial/Hero), `1:1` (Builder item cutouts on `#1B1821`).
- **Lighting & Mood**: Low-key studio lighting, single warm directional key light, deep obsidian shadows (`#09080B`–`#131117`), subtle gold rim highlights.
- **Human Presence**: Diverse Malaysian young adults (Malay, Chinese, Indian, East Malaysian), gender-balanced, candid hands/unboxing framing.
- **File Specs**: `AVIF` / `WebP` (`<= 180KB` hero, `<= 65KB` cards), explicit `width`/`height` for `CLS = 0`, descriptive `alt` text.

---

## 16. Iconography & Illustration

- **Icon Set**: `lucide-react`, `1.5px` stroke weight, `20px` (UI) and `24px` (header/navigation).
- **No UI Emojis**: Never use raw system emojis (`🎁`, `✨`) in luxury UI chrome; use crisp Lucide icons or the custom `AUREVÉ` monogram.

---

## 17. Accessibility Rules (WCAG 2.2 Level AA)

1. **Contrast**: Minimum `4.5:1` for normal text, `3:1` for large text and UI borders/icons.
2. **Keyboard Navigation**: Full `Tab` / `Arrow` / `Enter` / `Esc` support across Gift Atelier (add/remove items, switch steps), Mega-Menu, and Modals/Drawers (with focus trapping and focus return).
3. **Screen Readers**: `<html lang="en-MY">`, semantic landmarks (`header`, `nav`, `main`, `footer`), `aria-live="polite"` on Cart totals, Builder capacity updates, and Mira responses; `RM 189.00` formatted cleanly for speech synthesis.
4. **Forms & Errors**: Visible `<label>` on every input; errors linked via `aria-describedby` with icon + text (never colour alone).
5. **Motion & Touch**: Full `prefers-reduced-motion` parity; minimum `44×44px` touch targets on all mobile interactive elements; Skip-to-Main-Content link as first focusable element.

---

## 18. Consolidated Design Tokens Appendix

```css
:root {
  /* Surfaces */
  --color-bg-canvas: #09080B;
  --color-bg-elevated: #131117;
  --color-bg-surface: #1B1821;
  --color-bg-surface-hover: #24202C;
  --color-paper-bg: #F5EFE6;
  --color-paper-ink: #16141A;

  /* Text */
  --color-text-primary: #F5EFE6;
  --color-text-secondary: #B8AFA3;
  --color-neutral-mist: #8E8A93;

  /* Brand & Accents */
  --color-gold-300: #E5C58A;
  --color-gold-500: #D4AF72;
  --color-gold-700: #A88449;
  --color-accent-forest: #1F3A3A;
  --color-border-gold: rgba(212, 175, 114, 0.18);
  --color-border-subtle: rgba(245, 239, 230, 0.08);

  /* Semantic */
  --color-success: #3D8B68;
  --color-warning: #D99B43;
  --color-error: #C8525A;

  /* Typography */
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-sans: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Radii & Motion */
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 6px;
  --radius-pill: 999px;
  --dur-fast: 150ms;
  --dur-base: 240ms;
  --dur-slow: 400ms;
  --ease-aureve-out: cubic-bezier(0.22, 1, 0.36, 1);
}
```
