# AUREVÉ — PostgreSQL & Supabase Database Schema Plan

**Project**: AUREVÉ — Premium Malaysian Personalized Gifting Platform  
**Parent Document**: [ARCHITECTURE.md](file:///o:/Projects/Web-Development/Gift%20Website/docs/ARCHITECTURE.md)  
**Database Engine**: PostgreSQL 15+ (Managed via Supabase, Singapore `ap-southeast-1`)  
**Status**: Schema Blueprint (Pre-Implementation — Pending Approval)

---

## 1. Schema Design Conventions

1. **Primary Keys**: `uuid` generated via `gen_random_uuid()`.
2. **Monetary Values (`MYR`)**: Stored as `integer` in **Malaysian Sen** (`*_sen`, e.g., `RM 189.00` = `18900`) with `CHECK (>= 0)` to prevent floating-point drift.
3. **Timestamps**: `timestamptz` stored in UTC (`now()`), converted to `Asia/Kuala_Lumpur (MYT, UTC+8)` for delivery cutoffs and UI display.
4. **Soft Archival**: Catalog and rule tables use `is_active boolean DEFAULT true` so historical order references never break.
5. **Security**: Row Level Security (`RLS`) enabled on **every** `public.*` table.

---

## 2. Entity-Relationship Diagram

```mermaid
erDiagram
    PROFILES ||--o{ WISHLIST_ITEMS : saves
    PROFILES ||--o{ SAVED_BOX_CONFIGS : saves
    PROFILES ||--o{ RECIPIENT_PROFILES : manages
    PROFILES ||--o{ ORDERS : places
    PROFILES ||--o{ MIRA_SESSIONS : starts

    PRODUCTS ||--o{ READY_MADE_SET_ITEMS : "parent_set"
    PRODUCTS ||--o{ READY_MADE_SET_ITEMS : "component"
    PRODUCTS ||--o{ WISHLIST_ITEMS : "referenced_by"

    BOX_SIZES ||--o{ SAVED_BOX_CONFIGS : "uses"

    CARTS ||--o{ CART_ITEMS : contains
    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--o{ ORDER_STATUS_HISTORY : tracks
    MIRA_SESSIONS ||--o{ MIRA_MESSAGES : logs
```

---

## 3. Core Tables & Relationships

### 3.1 Auth & User Profiles
- **`public.profiles`** (1:1 with `auth.users(id)` via signup trigger)
  - `id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE`
  - `email text NOT NULL UNIQUE`
  - `full_name text`
  - `phone_my text` *(Malaysian `+60` format)*
  - `role text NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin'))`
  - `marketing_consent boolean NOT NULL DEFAULT false`
  - `ai_memory_consent boolean NOT NULL DEFAULT false`
  - `created_at timestamptz NOT NULL DEFAULT now()`
  - `updated_at timestamptz NOT NULL DEFAULT now()`

### 3.2 Product Catalog, Ready-Made BOM & Gift Atelier Config
- **`public.products`**
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `sku text NOT NULL UNIQUE`
  - `slug text NOT NULL UNIQUE`
  - `name text NOT NULL`
  - `subtitle text`
  - `description text NOT NULL`
  - `category text NOT NULL CHECK (category IN ('perfume', 'accessories', 'flowers', 'chocolate', 'lifestyle', 'ready_made_set'))`
  - `price_sen integer NOT NULL CHECK (price_sen >= 0)`
  - `cost_sen integer NOT NULL DEFAULT 0 CHECK (cost_sen >= 0)` *(admin-only)*
  - `stock_qty integer NOT NULL DEFAULT 0 CHECK (stock_qty >= 0)`
  - `capacity_units integer NOT NULL DEFAULT 1 CHECK (capacity_units >= 0)`
  - `weight_grams integer NOT NULL DEFAULT 100 CHECK (weight_grams >= 0)`
  - `recipient_tags text[] NOT NULL DEFAULT '{}'` *(e.g. `{'her','him','friend','parents','colleague'}`)*
  - `occasion_tags text[] NOT NULL DEFAULT '{}'` *(e.g. `{'birthday','anniversary','raya','cny','deepavali'}`)*
  - `dietary_tags text[] NOT NULL DEFAULT '{}'` *(e.g. `{'halal_certified','muslim_friendly','vegetarian','nut_free'}`)*
  - `compatibility_flags text[] NOT NULL DEFAULT '{}'` *(e.g. `{'heat_sensitive','fresh_floral','fragile'}`)*
  - `allowed_zone_codes text[] NOT NULL DEFAULT '{ZONE_A_KV,ZONE_B_PENINSULAR,ZONE_C_EAST_MY}'`
  - `lead_time_days integer NOT NULL DEFAULT 0 CHECK (lead_time_days >= 0)`
  - `builder_eligible boolean NOT NULL DEFAULT true`
  - `is_featured boolean NOT NULL DEFAULT false`
  - `images jsonb NOT NULL DEFAULT '[]'`
  - `is_active boolean NOT NULL DEFAULT true`
  - `created_at timestamptz NOT NULL DEFAULT now()`
  - **Indexes**: `idx_products_category_active (category, is_active)`, GIN indexes on `recipient_tags`, `occasion_tags`, `dietary_tags`.

- **`public.ready_made_set_items`** *(BOM mapping for Ready-Made Collections)*
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `parent_set_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE`
  - `component_product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT`
  - `quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0)`
  - `UNIQUE (parent_set_id, component_product_id)`

- **`public.box_sizes`**
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `code text NOT NULL UNIQUE` *(e.g. `PETITE`, `SIGNATURE`, `GRAND`)*
  - `name text NOT NULL`
  - `description text`
  - `base_price_sen integer NOT NULL CHECK (base_price_sen >= 0)`
  - `max_capacity_units integer NOT NULL CHECK (max_capacity_units > 0)`
  - `max_weight_grams integer NOT NULL CHECK (max_weight_grams > 0)`
  - `min_items integer NOT NULL DEFAULT 2`
  - `min_subtotal_sen integer NOT NULL DEFAULT 6000`
  - `dimensions_label text NOT NULL`
  - `image_url text`
  - `sort_order integer NOT NULL DEFAULT 0`
  - `is_active boolean NOT NULL DEFAULT true`

- **`public.personalization_addons`**
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `code text NOT NULL UNIQUE`
  - `name text NOT NULL`
  - `description text`
  - `price_sen integer NOT NULL CHECK (price_sen >= 0)`
  - `lead_time_days integer NOT NULL DEFAULT 0 CHECK (lead_time_days >= 0)`
  - `requires_text boolean NOT NULL DEFAULT false`
  - `max_chars integer DEFAULT 350`
  - `is_active boolean NOT NULL DEFAULT true`

### 3.3 Customer Personalization, Wishlists & Saved Boxes
- **`public.wishlist_items`**: `id`, `user_id REFERENCES profiles(id) ON DELETE CASCADE`, `product_id REFERENCES products(id) ON DELETE CASCADE`, `created_at`, `UNIQUE(user_id, product_id)`.
- **`public.saved_box_configs`**: `id`, `user_id REFERENCES profiles(id) ON DELETE CASCADE`, `name text NOT NULL`, `box_size_id REFERENCES box_sizes(id)`, `items_json jsonb NOT NULL`, `addons_json jsonb NOT NULL DEFAULT '[]'`, `card_message text`, `recipient_name text`, `computed_total_sen integer NOT NULL`, `created_at`, `updated_at`.
- **`public.recipient_profiles`**: `id`, `user_id REFERENCES profiles(id) ON DELETE CASCADE`, `name text NOT NULL`, `relationship text`, `occasion_label text`, `occasion_date date`, `dietary_notes text`, `preferences text[] DEFAULT '{}'`, `saved_address jsonb`, `created_at`, `updated_at`.

### 3.4 Cart, Configurable Delivery Rules & Promo Codes
- **`public.carts`**: `id`, `user_id uuid REFERENCES profiles(id) ON DELETE CASCADE`, `cart_token text UNIQUE`, `updated_at timestamptz DEFAULT now()`.
- **`public.cart_items`**: `id`, `cart_id REFERENCES carts(id) ON DELETE CASCADE`, `item_type text CHECK (item_type IN ('ready_made','custom_box','single'))`, `product_id uuid REFERENCES products(id)`, `box_config_json jsonb`, `card_message text`, `quantity integer CHECK (quantity > 0)`, `created_at`.
- **`public.delivery_zones`**:
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `code text NOT NULL UNIQUE` *(`ZONE_A_KV`, `ZONE_B_PENINSULAR`, `ZONE_C_EAST_MY`)*
  - `name text NOT NULL`
  - `states text[] NOT NULL`
  - `postcode_prefixes text[] NOT NULL`
  - `fee_sen integer NOT NULL CHECK (fee_sen >= 0)`
  - `free_above_sen integer` *(nullable if no free threshold)*
  - `cutoff_hour_myt integer NOT NULL DEFAULT 12 CHECK (cutoff_hour_myt BETWEEN 0 AND 23)`
  - `base_lead_time_days integer NOT NULL DEFAULT 0`
  - `available_windows jsonb NOT NULL DEFAULT '[]'`
  - `blackout_dates date[] NOT NULL DEFAULT '{}'`
  - `is_active boolean NOT NULL DEFAULT true`
- **`public.promo_codes`**: `id`, `code text UNIQUE NOT NULL`, `discount_type text CHECK (discount_type IN ('percent','fixed_sen','free_delivery'))`, `discount_value integer NOT NULL`, `min_spend_sen integer NOT NULL DEFAULT 0`, `max_uses integer`, `used_count integer NOT NULL DEFAULT 0`, `is_active boolean DEFAULT true`, `expires_at timestamptz`.

### 3.5 Orders, Snapshots & Basic Tracking
- **`public.orders`**:
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `order_number text NOT NULL UNIQUE` *(e.g., `AUR-2026-0001`)*
  - `idempotency_key text NOT NULL UNIQUE`
  - `user_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL` *(nullable for Guest)*
  - `guest_email text`
  - `sender_name text NOT NULL`
  - `recipient_name text NOT NULL`
  - `recipient_phone text NOT NULL`
  - `shipping_address jsonb NOT NULL`
  - `delivery_zone_code text NOT NULL`
  - `delivery_date date NOT NULL`
  - `delivery_window text NOT NULL`
  - `surprise_mode boolean NOT NULL DEFAULT true`
  - `payment_provider text NOT NULL` *(`simulated` | `curlec` | `stripe`)*
  - `payment_method text NOT NULL` *(`fpx` | `duitnow_qr` | `tng` | `grabpay` | `card`)*
  - `payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','failed','refunded'))`
  - `payment_reference text`
  - `order_status text NOT NULL DEFAULT 'pending_payment' CHECK (order_status IN ('pending_payment','confirmed','preparing','dispatched','delivered','cancelled'))`
  - `tracking_number text`
  - `tracking_url text`
  - `subtotal_sen integer NOT NULL`
  - `delivery_fee_sen integer NOT NULL`
  - `discount_sen integer NOT NULL DEFAULT 0`
  - `total_sen integer NOT NULL`
  - `promo_code text`
  - `created_at timestamptz NOT NULL DEFAULT now()`
  - **Indexes**: `idx_orders_user_created (user_id, created_at DESC)`, `idx_orders_status (order_status)`.

- **`public.order_items`**: `id`, `order_id REFERENCES orders(id) ON DELETE CASCADE`, `item_type`, `product_id REFERENCES products(id) ON DELETE SET NULL`, `title_snapshot text NOT NULL`, `box_config_snapshot jsonb`, `card_message text`, `unit_price_sen integer NOT NULL`, `quantity integer NOT NULL`.
- **`public.order_status_history`**: `id`, `order_id REFERENCES orders(id) ON DELETE CASCADE`, `status text NOT NULL`, `note text`, `changed_by uuid REFERENCES profiles(id)`, `created_at timestamptz DEFAULT now()`.

### 3.6 Mira AI Audit & Confirmation Logs
- **`public.mira_sessions`**: `id`, `user_id uuid REFERENCES profiles(id) ON DELETE SET NULL`, `anon_session_id text`, `created_at`.
- **`public.mira_messages`**: `id`, `session_id REFERENCES mira_sessions(id) ON DELETE CASCADE`, `role text CHECK (role IN ('user','assistant'))`, `content_redacted text NOT NULL`, `recommended_product_ids uuid[] DEFAULT '{}'`, `proposed_action jsonb`, `user_confirmed boolean DEFAULT false`, `feedback text CHECK (feedback IN ('up','down'))`, `created_at`.

---

## 4. Database Views & Atomic RPC Functions

1. **`public.v_product_availability` (View)**:
   - For standard items: `available_stock = products.stock_qty`.
   - For `category = 'ready_made_set'`: `available_stock = COALESCE(MIN(FLOOR(comp.stock_qty / bom.quantity)), 0)`.
2. **`public.confirm_order_and_decrement_stock(p_order_id uuid, p_payment_ref text)` (RPC)**:
   - Idempotent: if `payment_status = 'paid'`, returns success immediately.
   - Expands all `order_items` (single items, Ready-Made Set BOM components, and Custom Box component IDs) into total required quantities per SKU.
   - Executes `SELECT id, stock_qty FROM public.products WHERE id = ANY(...) FOR UPDATE` to prevent race conditions.
   - Verifies all components have `stock_qty >= required_qty` (raises `INSUFFICIENT_STOCK` otherwise), decrements stock, marks order `payment_status = 'paid'`, `order_status = 'confirmed'`, and inserts a `order_status_history` row.
3. **`public.track_order_public(p_order_number text, p_contact text)` (RPC — `SECURITY DEFINER`)**:
   - Matches `order_number` AND (`guest_email` OR `profiles.email` OR `recipient_phone`).
   - Returns only safe tracking fields (`order_number`, `order_status`, `delivery_date`, `delivery_window`, `tracking_number`, `tracking_url`, status history)—never exposing full addresses or PII publicly.

---

## 5. Row Level Security (RLS) Policy Matrix

Helper function:
```sql
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  );
$$;
```

| Table | `anon` (Guest) | `authenticated` (Customer) | `admin` (`is_admin()`) |
| :--- | :--- | :--- | :--- |
| **`products`, `ready_made_set_items`, `box_sizes`, `personalization_addons`, `delivery_zones`** | `SELECT` (`is_active = true`) | `SELECT` (`is_active = true`) | Full CRUD |
| **`promo_codes`** | None (validated via server API) | None (validated via server API) | Full CRUD |
| **`profiles`** | None | `SELECT/UPDATE` (`auth.uid() = id`, cannot self-escalate `role`) | `SELECT/UPDATE` all |
| **`wishlist_items`, `saved_box_configs`, `recipient_profiles`** | None | Full CRUD (`auth.uid() = user_id`) | `SELECT` (support) |
| **`carts`, `cart_items`** | Via server API (`cart_token`) | Full CRUD (`auth.uid() = user_id`) | `SELECT` |
| **`orders`, `order_items`, `order_status_history`** | None (uses `track_order_public` RPC) | `SELECT` (`auth.uid() = user_id`) | Full `SELECT/UPDATE` |
| **`mira_sessions`, `mira_messages`** | Insert/Select via server API | `SELECT` own sessions (`auth.uid() = user_id`) | `SELECT` (anonymized audit) |

---

## 6. Prototype vs. Production Database Evolution

- **Prototype**: Uses this exact PostgreSQL schema + `supabase/seed.sql` (16+ Malaysian products, 6 Ready-Made Sets, 3 Box Sizes, 4 Personalization Add-ons, 3 Delivery Zones, 3 Promo Codes, Demo Customer & Admin accounts, and 4 sample orders).
- **Production**: Retains 100% of core tables with zero structural rewrite; adds daily PITR backups, connection pooling (Supavisor), and Phase 2/3 extension tables (`inventory_batches` for FEFO, `occasion_reminders`, `e_invoice_requests`, `webhook_events`).
