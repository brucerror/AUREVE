# Staged Product Roadmap: MVP vs. Later-Stage Expansion

**Parent Document**: [PRD.md (v1.1)](file:///o:/Projects/Web-Development/Gift%20Website/docs/PRD.md)  
**Purpose**: Define a disciplined **Phase 1 (MVP)** commercial release while preserving all advanced operational, retention, and enterprise features in **Phase 2** and **Phase 3**.

---

## 1. Phase 1: MVP Commercial Release `[Confirmed]`
*Goal: Launch a memorable, high-converting, end-to-end Malaysian personalized gifting platform without over-engineering operations before product-market fit.*

### Core MVP Deliverables
1. **Premium Responsive Homepage & Cinematic Scroll Storytelling**:
   - Cinematic editorial hero
   - Recipient discovery entry points
   - Scroll-driven storytelling for **perfume, accessories, flowers, and chocolate**
   - Progressive visual assembly of a complete gift
   - Gift Atelier introduction
   - Mira introduction
   - Ready-Made Collections showcase
   - `prefers-reduced-motion` fallback & mobile performance optimization
2. **Discovery, Collections & Catalog**:
   - Recipient-based gift discovery
   - Ready-made gift collections
   - Product catalogue & Product Detail Pages (PDPs) with dietary/Halal tags and compatibility notes
3. **Custom Gift Box Builder (Gift Atelier)**:
   - Box size selection & product compatibility rules (capacity, weight, zone restrictions)
   - Support for flowers, chocolates, perfume, accessories, and personalization add-ons
   - Gift card message composer & Surprise Mode (hide prices on packing slip)
   - Live `RM` pricing
4. **Mira AI Gifting Concierge**:
   - Understands recipient, occasion, RM budget, preferences, and delivery requirements
   - Recommends only real, available products; calculates accurate combinations; explains recommendations; creates gift drafts
   - Zero fabrication + mandatory customer confirmation gate for consequential actions
5. **Accounts & Personalization**:
   - Guest checkout, Email/Password auth, and **Google Sign-In**
   - **Wishlist** and **Saved Gift Configurations**
   - Basic order history
6. **Cart, Checkout, Payments & Delivery**:
   - Shopping cart & checkout with `MYR` pricing and Malaysian address validation
   - **One properly integrated Malaysian payment gateway**
   - **Configurable Malaysian delivery rules** (zones/postcodes, fees, cutoffs, lead times, blackout dates)
   - **Basic order tracking** (Admin-updated status milestones + optional manual tracking reference)
7. **Secure Admin Dashboard**:
   - Products, Ready-Made Sets, and compatibility rule management
   - SKU inventory management
   - Order management (custom box breakdown, printable price-hidden packing slip, status updates)
   - Delivery rules configuration & basic promo codes

### Simpler MVP Alternatives Used
| Complex Feature (Deferred) | Simpler MVP Alternative |
| :--- | :--- |
| Live multi-courier & on-demand rider APIs | Admin-configurable delivery rules + manual courier/rider booking |
| Live GPS & courier webhook tracking | Basic order tracking (Admin status milestones + manual tracking link) |
| Multiple gateways + BNPL | **One** Malaysian payment gateway |
| Mandatory Studio QC photo workflow | Standard manual packing & status update |
| Automated FEFO batch/expiry scanning | Clean SKU-level stock counts |
| Granular 5-role Admin RBAC | Single/dual-tier secure Admin access with MFA |
| Self-serve PDPA JSON export portal | Manual privacy request via support email |

---

## 2. Phase 2: Growth, Retention & Operational Automation
*Trigger to Start: Post-MVP commercial validation, steady daily order volume, and finalized courier/supplier contracts.*

- **Retention & Social Gifting**:
  - Automated **Occasion Reminders** (`14d`, `7d`, `2d` via Email & WhatsApp)
  - Full **Recipient Profiles** with automated past-gift deduplication
  - **Shareable Custom Box Links** (clone/gift-hint URLs)
  - **Group Gifting / Split-Pay** links
  - **Apple Sign-In** & Loyalty/Points program
- **Enhanced Personalization & Storytelling**:
  - Live visual engraving / foil-stamping preview in the Gift Atelier
  - Video / Audio QR code greeting card inside the box
- **Payments & Logistics Automation**:
  - **BNPL** integration (Atome / SPayLater)
  - **Live Courier & On-Demand Rider APIs** (automated AWB generation, live tracking webhooks, rider POD photos)
  - **East Malaysia (Zone C)** expansion with automated air-freight item filtering
- **Operations & AI Scaling**:
  - Studio **QC Photo Capture** enforced before dispatch
  - **FEFO Batch & Expiry Tracking** for perishables/food/skincare
  - **Mira Control Center** in Admin (prompt versioning, campaign boosts, quality analytics) & proactive occasion suggestions
  - Self-serve CSV multi-address upload for small corporate orders (up to 50 recipients)

---

## 3. Phase 3: Scale, Enterprise & Omnichannel
*Trigger to Start: Multi-city expansion, high B2B demand, and multi-language market growth.*

- **Localization**: Bahasa Malaysia (`ms-MY`) and Mandarin (`zh-MY`) storefront + multilingual Mira (including voice input).
- **Enterprise & Tax**: Full **Corporate Gifting Portal** (dedicated invoicing, company branding, approval workflows) and automated **LHDN MyInvois** API integration.
- **Omnichannel & Fulfillment Scale**:
  - Multi-hub fulfillment (Penang & Johor Bahru satellite studios)
  - **Artisan Vendor Portal** (self-serve stock updates & POs for Malaysian makers)
  - **Subscription Gifting** (monthly/quarterly curated boxes)
  - Native Mobile App / PWA with push notifications

---

## 4. Risk, Cost & Dependency Matrix

| Category | Phase 1 (MVP) | Phase 2 / 3 |
| :--- | :--- | :--- |
| **High Technical Effort / Cost** | Cinematic scroll-storytelling optimization on mobile 4G; Mira tool-calling & zero-fabrication guardrails | Live 3D/engraving preview; multi-courier AWB & GPS webhook orchestration; LHDN MyInvois API |
| **External Merchant Accounts** | **One** Malaysian Payment Gateway (SSM + bank account + KYC); Google OAuth; LLM API billing | BNPL merchant accounts; WhatsApp Business API |
| **Supplier Agreements** | Core box packaging MOQ; initial perfume, accessory, flower, and chocolate supplier SLAs | Nationwide courier rate cards; multi-hub 3PLs; vendor portal SLAs |
| **Legal / Financial Verification** | PDPA 2010/2024 & LLM cross-border notice; Halal vs. "Muslim-Friendly" labeling; SST/MyInvois check; Refund policy | Automated e-Invoice tax compliance; BNPL consumer credit disclosures |
