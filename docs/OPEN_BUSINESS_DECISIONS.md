# Open Business Decisions & External Verifications Register

**Parent Document**: [PRD.md (v1.1)](file:///o:/Projects/Web-Development/Gift%20Website/docs/PRD.md)  
**Purpose**: Track every unresolved business decision (`[Assumption]` / `[Recommendation]`) and external legal, financial, or operational claim (`[Verification Required]`) before proceeding to technical architecture, UI design, or commercial launch.

---

## 1. Commercial & Pricing Decisions (`[Assumption]` / `[Recommendation]`)

| ID | Decision Topic | Current Placeholder / Proposal | Options to Decide | Blocking For | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BD-01** | **Custom Box Tiers & Base Pricing** | `[Recommendation]` 3 sizes (`Petite`, `Signature`, `Grand`) with illustrative `RM 18 / RM 28 / RM 38` fees | Confirm number of box tiers, exact physical capacity rules, and base packaging pricing (`RM`) | Builder Config & Margins | Project Owner / Merchandising |
| **BD-02** | **Minimum Box Assembly Rule** | `[Assumption]` Min 2 items or `RM 60` item subtotal | Confirm minimum item count or minimum `RM` spend to protect unit economics | Builder Rules | Project Owner / Finance |
| **BD-03** | **Personalization Add-On Pricing & Lead Times** | `[Assumption]` `+1–2 business days` for engraving/foil/photo print | Confirm exact add-ons offered at MVP (e.g., card, ribbon, photo, engraving) and their `RM` prices & lead times | Builder & Delivery Rules | Project Owner / Operations |
| **BD-04** | **Free Delivery Threshold & Zone Fees** | `[Assumption]` Configurable flat/tiered rates | Define initial `RM` fee per zone and whether a free-delivery threshold applies | Checkout & Unit Economics | Project Owner / Finance |
| **BD-05** | **Target Commercial KPIs** | `[Assumption]` Illustrative AOV (`RM 150–320`) and `2.5–3.5%` conversion | Establish actual launch targets based on COGS and marketing budget | Analytics & Planning | Project Owner |

---

## 2. Payment & Merchant Account Decisions (`[Verification Required]` / `[Recommendation]`)

| ID | Decision Topic | What Must Be Decided / Verified | Blocking For | Simpler MVP Fallback | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PM-01** | **Single Malaysian Payment Gateway Selection** | Select **one** gateway for MVP (e.g., Curlec by Razorpay, Stripe Malaysia, Billplz, iPay88, or SenangPay) based on MDR fees, settlement `T+N` days, and supported rails (FPX, DuitNow QR, TnG, GrabPay, Cards). | Checkout Integration | N/A (Required for MVP) | Project Owner / Finance |
| **PM-02** | **Merchant Onboarding & SSM Readiness** | `[Verification Required]` Confirm SSM business registration, corporate bank account, and KYC documents required by the chosen Malaysian payment gateway (onboarding often takes 2–4 weeks). | Live Payment Processing | Sandbox/test mode during build; cannot launch commercially without merchant approval | Project Owner |
| **PM-03** | **BNPL Timing** | `[Recommendation]` Defer Atome / SPayLater to Phase 2 due to higher merchant fees (typically 4–6% `[Assumption]`). | Checkout Scope | Standard FPX/eWallet/Card via single gateway | Project Owner / Finance |

---

## 3. Fulfillment, Delivery & Supplier Decisions (`[Assumption]` / `[Verification Required]`)

| ID | Decision Topic | Options / What Must Be Verified | Blocking For | Simpler MVP Fallback | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **OP-01** | **Fulfillment Model** | In-house packing studio vs. third-party fulfillment / partner florist assembly. | Operations & Admin Flow | Central single-location packing workflow managed via Admin Order Queue | Project Owner / Operations |
| **OP-02** | **Launch Geographic Coverage** | Launch Klang Valley only vs. Klang Valley + Peninsular Malaysia vs. All Malaysia (including Sabah/Sarawak). | Delivery Rules Config | Launch with Zone 1 (Klang Valley) + Zone 2 (Peninsular) via Admin config; toggle East Malaysia later | Project Owner |
| **OP-03** | **Flowers & Chocolates Sourcing & Climate Handling** | `[Verification Required]` Secure supplier agreements for fresh/preserved flowers, chocolates, perfumes, and accessories; verify shelf life, insulated packaging costs, and tropical melt-risk rules. | Catalog & Delivery Compatibility | Use preserved/dried flowers or non-perishable chocolates if cold-chain is not ready at MVP | Project Owner / Operations |
| **OP-04** | **Courier / On-Demand Delivery Partners** | Establish commercial accounts/rate cards with local on-demand (e.g., Lalamove/Grab) and parcel couriers (e.g., NinjaVan/DHL/PosLaju). | Live Operations | Manual rider/courier booking in MVP + manual tracking link in Admin | Operations |
| **OP-05** | **Failed Delivery & Redelivery Policy** | Define guardhouse/reception drop-off policy, wait time, and who bears redelivery fees if recipient is unreachable. | Refund Policy & Terms | Publish clear policy on `/delivery-faq` before launch | Project Owner / Legal |

---

## 4. Legal, Tax & Regulatory Verifications (`[Verification Required]`)

*Important: None of the regulatory items below have been externally verified. Qualified Malaysian legal and tax counsel must review before commercial launch.*

| ID | Regulatory Area | Claim / Requirement to Verify | Impact if Unverified | MVP Mitigation / Simpler Approach |
| :--- | :--- | :--- | :--- | :--- |
| **LG-01** | **PDPA 2010 & 2024 Amendment** | Verify consent wording, Privacy Notice requirements, Data Protection Officer (DPO) threshold/appointment, breach notification timelines, and **cross-border data transfer** rules for cloud hosting & LLM APIs. | Regulatory non-compliance / fines | Minimize PII sent to LLM (strip names, addresses, phones); manual PDPA request email workflow |
| **LG-02** | **LHDN MyInvois e-Invoicing** | Verify whether the business's annual turnover/entity type triggers mandatory LHDN MyInvois e-Invoicing at launch date, and whether consolidated monthly e-Invoices are permitted for B2C. | Tax compliance penalty | Verify with Malaysian tax advisor; defer automated MyInvois API to Phase 2/3 unless legally mandatory at launch |
| **LG-03** | **SST (Sales & Service Tax)** | Verify whether product sales or packaging/personalization services cross Malaysian SST registration thresholds. | Pricing & tax calculation errors | Keep tax rate configurable in Admin (`0%` until registered) |
| **LG-04** | **Halal & "Muslim-Friendly" Labeling** | Verify legal boundaries under Malaysia's *Trade Descriptions (Certification and Marking of Halal) Order 2011* regarding displaying `Halal Certified` vs. `Muslim-Friendly / Pork-Free` badges. | Legal liability / misleading representation | Only display `Halal Certified` when backed by verified supplier JAKIM/recognized cert; get legal sign-off on `Pork-Free / Alcohol-Free` wording |
| **LG-05** | **Consumer Protection Act 1999** | Verify statutory return/refund obligations for perishable goods (flowers/chocolates) and personalized/custom-made items. | Dispute exposure | Draft clear Refund & Perishables Policy reviewed by Malaysian counsel |
| **LG-06** | **PCI-DSS Scope** | Confirm SAQ-A eligibility when using the chosen Malaysian payment gateway's hosted/redirect/tokenized checkout. | Security & merchant compliance | Never collect or store raw card numbers on platform servers |

---

## 5. Product & AI Governance Decisions (`[Recommendation]`)

| ID | Decision Topic | Recommendation to Approve | Owner |
| :--- | :--- | :--- | :--- |
| **AI-01** | **Mira Conversation Retention & Logging** | Retain anonymized/redacted Mira transcripts for `30–90 days` for quality/safety auditing, with zero PII stored in prompt logs. | Project Owner / Tech Lead |
| **AI-02** | **Mira Rate Limits** | Cap guest sessions (e.g., `25–30 messages/hour`) and authenticated users (`60 messages/hour`) to control LLM API costs. | Project Owner |
| **AI-03** | **Card Message Character Limit** | Set `350 characters` max for printed gift cards to preserve typography and prevent overflow. | Project Owner / Design |
