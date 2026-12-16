# Brand Identity & Dark Luxury Design System

> **Note**: Superseded in detail by [DESIGN_SYSTEM.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/DESIGN_SYSTEM.md) and [CREATIVE_DIRECTION.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/CREATIVE_DIRECTION.md); retained as the Stage 1 brand summary.

**Project**: Premium Malaysian Personalized Gifting Platform (Investor-Ready Functional Prototype)  
**Parent Document**: [PRD.md (v1.1)](file:///o:/Projects/Web-Development/Gift%20Website/docs/PRD.md)  
**Status**: Stage 1 Blueprint — Pending Project-Owner Approval

---

## 1. Brand Identity & Naming

### Recommended Flagship Brand Name: **AUREVÉ**
- **Full Wordmark**: `AUREVÉ` *(Sub-line: The Malaysian Gift Atelier)*
- **Tagline**: *"Gifting, Composed."*
- **Pronunciation**: *Aw-reh-vay* (blending *Aura* + *Rêve* [dream], evoking luminous, memorable gifting).
- **Why It Works**: Short, unmistakable, international luxury cadence with effortless resonance in modern Malaysian urban culture (KL, Penang, JB). Looks sculptural in serif typography and foil-stamped on obsidian rigid boxes.

### Curated Alternatives (If You Prefer Another Direction)
1. **SÉRAÏ** (*Seraï — Curated Gifting Maison*): Evokes silk, warmth, and Southeast Asian hospitality; softer and more botanical.
2. **NOIRÉ KL** (*Noiré — Kuala Lumpur*): Unapologetically bold, metropolitan, fashion-forward dark luxury.

### Brand Voice & Tone
- **Refined, Warm & Culturally Fluent**: Speaks modern Malaysian English with natural grace. Understands Hari Raya, CNY, Deepavali, anniversaries, and Klang Valley rhythms without sounding stiff or overly casual.
- **Editorial Precision**: Concise, sensory copy—describing notes of amber, velvet ribbon, single-origin cacao, and hand-tied blooms.

---

## 2. Dark Moody Luxury Color System

The palette pairs deep obsidian surfaces with warm ivory typography and restrained champagne gold accents, ensuring high contrast and zero visual fatigue.

| Token | Name | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | **Obsidian Noir** | `#09080B` | Primary page canvas and hero backdrop |
| `--bg-elevated` | **Velvet Charcoal** | `#131117` | Section backgrounds, drawers, header/footer |
| `--bg-surface` | **Smoked Onyx** | `#1B1821` | Product cards, builder panels, modals |
| `--bg-surface-hover` | **Dusk Slate** | `#24202C` | Interactive hover states |
| `--border-gold` | **Champagne Hairline** | `rgba(212, 175, 114, 0.18)` | Luxury card frames, active dividers |
| `--border-subtle` | **Ivory Hairline** | `rgba(245, 239, 230, 0.08)` | Subtle structural borders |
| `--text-primary` | **Warm Ivory** | `#F5EFE6` | Headlines, primary body copy (`> 14:1` contrast on `#09080B`) |
| `--text-secondary` | **Muted Pearl** | `#B8AFA3` | Descriptions, metadata, labels (`> 7:1` contrast on `#09080B`) |
| `--accent-gold` | **Champagne Gold** | `#D4AF72` | Primary CTAs, active indicators, price highlights |
| `--accent-gold-hover` | **Luminous Gold** | `#E5C58A` | Button hover states |

### Category Storytelling Accents (Subtle Ambient Glows Only)
Used strictly as soft radial gradients behind scroll-storytelling chapters—never as flat neon fills:
- **Perfume**: Amber Mist `#C89B62`
- **Accessories**: Brushed Gold `#D4AF72`
- **Flowers**: Velvet Burgundy `#7A2E3F`
- **Chocolate**: Deep Cacao Bronze `#6B4226`

### Semantic Status Colors
- **Success / Halal Verified / In Stock**: Emerald `#3D8B68`
- **Warning / Limited Slot / Zone Notice**: Warm Amber `#D99B43`
- **Error / Out of Stock / Validation**: Muted Crimson `#C8525A`

---

## 3. Typography System

- **Display / Editorial Serif**: `Cormorant Garamond` (Weights: 400, 500, 600; Italic for emotional emphasis) — used for Hero headlines, storytelling chapter titles, and collection headers.
- **UI / Body Sans**: `Plus Jakarta Sans` (Weights: 400, 500, 600, 700) — crisp geometric legibility for navigation, filters, Gift Atelier controls, Mira chat, and checkout forms.
- **Numeric / Pricing**: `Plus Jakarta Sans` with `font-variant-numeric: tabular-nums` (or `JetBrains Mono` for order IDs/SKUs) so `RM` prices and capacity counters never jitter when updating live.

### Fluid Type Scale
- **Hero Display**: `clamp(2.75rem, 6vw, 5.25rem)` / `line-height: 1.02` / `letter-spacing: -0.02em`
- **Section Heading**: `clamp(2rem, 4vw, 3.5rem)` / `line-height: 1.08`
- **Card Title**: `1.25rem` (`20px`) / `line-height: 1.3`
- **Body**: `1rem` (`16px`) / `line-height: 1.6`
- **Micro Label / Badge**: `0.75rem` (`12px`) uppercase, `letter-spacing: 0.12em`

---

## 4. Cinematic Scroll Storytelling Choreography (7-Part Homepage)

### Motion Stack
1. **Lenis**: Buttery-smooth inertial scrolling across desktop.
2. **GSAP + ScrollTrigger**: Deterministic scroll-scrubbed timelines and pinned storytelling sequences.
3. **Framer Motion**: Snappy UI micro-interactions (Builder item additions, cart drawer, Mira slide-over, modals).

### Scene-by-Scene Homepage Sequence
1. **Scene 1 — Cinematic Editorial Hero**:
   - Full-viewport Obsidian Noir canvas (`#09080B`) with subtle golden ambient light sweep, crisp `Cormorant Garamond` headline (*"Thoughtful Malaysian Gifting, Composed."*), and three clear actions: `Explore Collections`, `Enter Gift Atelier`, and `Ask Mira`.
2. **Scene 2 — Recipient Discovery**:
   - Interactive luxury portrait/editorial cards (*For Her*, *For Him*, *Best Friend*, *Parents*, *Colleague*, *Celebrations*). Hovering illuminates the champagne hairline and reveals curated RM starting points; clicking routes directly to filtered discovery.
3. **Scene 3 — Scroll-Driven Product Storytelling (4 Chapters)**:
   - Pinned split-screen / layered scroll narrative cycling smoothly through:
     - **01 · Perfume**: *Scent & Memory* (Amber Mist glow)
     - **02 · Accessories**: *Tactile Keepsakes* (Brushed Gold glow)
     - **03 · Flowers**: *Fleeting Beauty* (Velvet Burgundy glow)
     - **04 · Chocolate**: *Artisanal Indulgence* (Deep Cacao glow)
4. **Scene 4 — Progressive Visual Assembly of a Complete Gift**:
   - Scrubbed scroll centerpiece where an open Aurevé rigid obsidian box sits center-stage and each signature element (perfume flacon, accessory, floral stem, cacao box, satin ribbon, wax-sealed gold-foil card) glides cleanly into place as the user scrolls, culminating in the closed, ribbon-tied box.
5. **Scene 5 — Gift Atelier Introduction**:
   - Interactive dark-glass preview of the Custom Gift Box Builder showing box tiers (`Petite`, `Signature`, `Grand`), live capacity bar, and `RM` pricing counter, with a primary CTA into `/build-a-box`.
6. **Scene 6 — Mira AI Concierge Introduction**:
   - Dark frosted-glass spotlight introducing Mira with 3 clickable starter prompts (e.g., *"Halal birthday gift for my best friend under RM 200"*), launching the Mira drawer pre-filled with that prompt.
7. **Scene 7 — Ready-Made Collections**:
   - Curated grid/carousel of signature Malaysian ready-made sets with dietary badges, RM price, `Quick View`, and `Add to Cart`.

### Zero-Bug Motion & Performance Guardrails
- **Strict React Cleanup**: Every GSAP timeline wrapped in `gsap.context()` inside `useEffect` with `ctx.revert()` on unmount—eliminating duplicate pins during Next.js route transitions and React Strict Mode.
- **Viewport Adaptation**: Complex horizontal/pinned scrub scenes simplify gracefully on `< 768px` mobile into vertical staggered reveals so touch scrolling is never hijacked or laggy.
- **`prefers-reduced-motion: reduce`**: Disables scrub pinning and transforms, rendering an immediate, refined static editorial layout with all CTAs intact.
- **Media Optimization**: Vector/layered SVG + WebP/AVIF assets with explicit dimensions (`CLS = 0`) and lazy-loading below the fold.

---

## 5. Core Component Patterns

- **Luxury Product & Set Cards**: Smoked Onyx (`#1B1821`) surface, `1px` champagne hairline on hover, clear `Halal Certified` / `Muslim-Friendly` pill, zone badge if restricted, tabular `RM` price, Wishlist heart, and `Quick Add`.
- **Gift Atelier Sticky Dock**: Persistent summary bar showing selected Box Size, `CU` capacity meter (`8 / 12 units`), weight check, compatibility warnings, and live `RM` total.
- **Mira Dark-Glass Drawer**: Translucent `#131117/95` backdrop blur, streaming responses, inline verified product/draft cards, and unmistakable **Confirmation Action Cards** (`Confirm & Load into Builder` / `Confirm & Add to Cart`).
- **Simulated Malaysian Payment Modal**: Clean, realistic bank/eWallet selector (FPX, DuitNow QR, TnG eWallet, GrabPay, Card) with clear *"Investor Demo — Simulated Gateway"* banner and selectable test outcomes (`Approve Payment`, `Simulate Pending`, `Simulate Declined`).
- **Admin Dashboard**: High-contrast dark-slate operational layout (`#0F0E13` + `#181620`) prioritizing scannability for Products, Stock, Orders, Delivery Rules, and Promo Codes.
