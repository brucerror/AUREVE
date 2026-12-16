# PRD Changelog: Version 1.0 → Version 1.1

**Document**: [PRD.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/PRD.md)  
**Date**: 2026-12-09  
**Review Type**: Critical Senior PM Review & Refinement

---

## 1. Governance & Epistemic Hygiene
In v1.0, several illustrative numbers, operational workflows, and regulatory details were written as if already decided. In v1.1, every business-specific statement is now explicitly tagged using four classifications:
- **`[Confirmed]`**: Explicitly established by the project owner.
- **`[Recommendation]`**: Sensible product/architectural proposal awaiting owner approval.
- **`[Assumption]`**: Unconfirmed placeholder (e.g., illustrative RM prices, persona income brackets, target AOVs, box capacity tiers) requiring validation.
- **`[Verification Required]`**: Legal, tax, payment, or operational claims requiring external professional verification (e.g., PDPA 2010/2024 Amendment, LHDN MyInvois, SST, JAKIM Halal vs. "Muslim-Friendly" labeling, Consumer Protection Act 1999, PCI-DSS).

**Removed Unverified Facts**: Removed hardcoded claims of specific courier contracts (Lalamove/GrabExpress/chilled vans/NinjaVan) and fixed studio schedules, replacing them with **Admin-Configurable Delivery Rules** `[Confirmed]` and moving external logistics integrations to Phase 2.

---

## 2. Creative Experience Elevated (New Section 4)
Added a dedicated section specifying the **7-part Cinematic Homepage Storytelling Concept** `[Confirmed]` as a core brand differentiator:
1. Cinematic Editorial Hero
2. Recipient Discovery
3. Scroll-Driven Storytelling (Perfume, Accessories, Flowers, Chocolate)
4. Progressive Visual Assembly of a Complete Gift
5. Gift Atelier Introduction
6. Mira Introduction
7. Ready-Made Collections

Added accessibility (`prefers-reduced-motion`) and mobile performance guardrails `[Recommendation]`.

---

## 3. MVP Scope Tightening (Moved to Phase 2/3 — Nothing Deleted)
To ensure a focused, high-quality first commercial release, advanced operational and enterprise features were moved to [MVP_ROADMAP.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/MVP_ROADMAP.md) without losing any v1.0 detail:

| Feature from v1.0 | v1.1 Status | Rationale & Simpler MVP Alternative |
| :--- | :--- | :--- |
| Multi-courier / on-demand rider APIs & automated AWB | **Moved to Phase 2** | High integration complexity before courier contracts are finalized. **MVP**: Configurable delivery rules + manual booking & optional tracking link. |
| Mandatory Studio QC Photo Upload workflow | **Moved to Phase 2** | Adds studio operational overhead at launch. **MVP**: Standard order status updates (`Preparing` → `Dispatched` → `Delivered`). |
| FEFO Batch & Expiry Barcode Tracking | **Moved to Phase 2** | Over-engineered for initial SKU count. **MVP**: Clean SKU-level stock tracking. |
| Automated Occasion Reminder Engine (14d/7d/2d) | **Moved to Phase 2** | Requires background job scheduler & email/WhatsApp templates. **MVP**: Wishlist, Saved Gift Configurations, and basic recipient notes. |
| Multi-gateway + BNPL (Atome / SPayLater) | **Moved to Phase 2** | Commercial fees & multiple merchant integrations delay launch. **MVP**: **One** properly integrated Malaysian payment gateway. |
| Automated LHDN MyInvois e-Invoice API | **Moved to Phase 2/3** | Requires tax threshold verification & LHDN API onboarding. **MVP**: Verify obligation first; handle manually if needed. |
| Apple Sign-In | **Moved to Phase 2** | **MVP**: Email/Password + **Google Sign-In** + Guest Checkout. |
| Granular 5-Role Admin RBAC & Mira Prompt CMS | **Moved to Phase 2** | Small launch team does not need 5 distinct permission tiers. **MVP**: Secure Admin Dashboard for products, inventory, orders, and delivery rules. |
| Self-serve PDPA JSON Export Portal | **Moved to Phase 2** | **MVP**: Manual privacy request workflow via support email, pending legal review. |
| Corporate Portal, Shareable Box Links, East Malaysia Automation | **Moved to Phase 2/3** | Preserved in roadmap; corporate inquiries handled via Contact page in MVP. |

---

## 4. Mira AI Concierge Refinements (Section 11)
- Strengthened functional specification around understanding **recipient, occasion, budget, preferences, and delivery requirements**.
- Mandated **live catalog/stock grounding**, **accurate combination calculations**, **clear recommendation explanations**, and **gift draft creation**.
- Added an explicit **Zero-Fabrication Rule** (prices, products, stock, delivery promises).
- Added a **Mandatory Customer Confirmation Gate** for all consequential actions (adding to cart, replacing an active Builder draft, saving recipient data, escalating to support).

---

## 5. New Companion Documents Created
- [OPEN_BUSINESS_DECISIONS.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/OPEN_BUSINESS_DECISIONS.md) — Tracks all unresolved decisions and external verifications.
- [MVP_ROADMAP.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/MVP_ROADMAP.md) — Maps Phase 1 MVP, Phase 2 Growth, and Phase 3 Scale, plus simpler MVP alternatives and risk/dependency matrix.
