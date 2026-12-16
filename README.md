# AUREVÉ — The Malaysian Gift Atelier

An investor-ready functional prototype for a premium personalized gifting platform targeting young adults in Malaysia.

## Tech Stack
- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 with AUREVÉ Dark Luxury design tokens (`#09080B` Obsidian Noir, `#D4AF72` Champagne Gold, `#F5EFE6` Warm Ivory)
- **Motion**: Lenis + GSAP (`ScrollTrigger` for `/` storytelling) + Framer Motion (UI transitions)
- **Backend & Data**: Supabase + PostgreSQL (with automatic prototype fallback when env keys are not yet configured)
- **AI Concierge**: Mira (Deterministic Live-DB Concierge Engine by default; optional Gemini API upgrade)
- **Validation & Testing**: Zod, Vitest, Playwright, ESLint, Prettier

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment** (optional in prototype mode):
   ```bash
   cp .env.example .env.local
   ```
3. **Run local dev server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) and check `/api/health`.

## Scripts
- `npm run dev` — Start local development server
- `npm run build` — Create production build
- `npm run typecheck` — Run TypeScript type check
- `npm run lint` — Run ESLint
- `npm run format:check` — Verify Prettier formatting
- `npm run test:unit` — Run Vitest unit tests
- `npm run test:e2e` — Run Playwright end-to-end tests

## Documentation
- [PRD.md](docs/PRD.md)
- [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- [CREATIVE_DIRECTION.md](docs/CREATIVE_DIRECTION.md)
- [ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md)
- [IMPLEMENTATION_STATUS.md](docs/IMPLEMENTATION_STATUS.md)
