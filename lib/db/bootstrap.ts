import "server-only";
import { sql } from "drizzle-orm";
import { getDb } from "./index";
import { products, siteContent } from "./schema";
import { DEFAULT_PRODUCTS } from "@/lib/products";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";
import { SITE_CONTENT_KEYS } from "@/lib/types";

const DDL = [
  `CREATE TABLE IF NOT EXISTS products (
    id text PRIMARY KEY,
    slug text NOT NULL UNIQUE,
    name text NOT NULL,
    short_name text NOT NULL,
    brand text NOT NULL DEFAULT 'SKIN1004',
    line text NOT NULL DEFAULT 'Madagascar Centella',
    category text NOT NULL,
    tag text,
    price integer NOT NULL,
    compare_at_price integer,
    stock integer NOT NULL DEFAULT 0,
    low_stock_threshold integer NOT NULL DEFAULT 5,
    description text,
    benefits jsonb NOT NULL DEFAULT '[]'::jsonb,
    key_ingredients jsonb NOT NULL DEFAULT '[]'::jsonb,
    how_to_use text,
    volume_ml text,
    skin_type text,
    routine_step text,
    image text NOT NULL,
    images jsonb NOT NULL DEFAULT '[]'::jsonb,
    is_available boolean NOT NULL DEFAULT true,
    is_featured boolean NOT NULL DEFAULT true,
    sort_order integer NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )`,
  `ALTER TABLE products ADD COLUMN IF NOT EXISTS is_visible boolean NOT NULL DEFAULT true`,
  `CREATE TABLE IF NOT EXISTS stock_movements (
    id serial PRIMARY KEY,
    product_id text NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    delta integer NOT NULL,
    previous_stock integer NOT NULL,
    new_stock integer NOT NULL,
    reason text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS stock_movements_product_idx ON stock_movements (product_id, created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS site_content (
    key text PRIMARY KEY,
    value jsonb NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS admin_users (
    id serial PRIMARY KEY,
    email text NOT NULL UNIQUE,
    name text NOT NULL,
    password_hash text NOT NULL,
    role text NOT NULL DEFAULT 'admin',
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  // ---- Ventas (additive, never touches existing rows) ----
  `CREATE TABLE IF NOT EXISTS sales (
    id serial PRIMARY KEY,
    code text NOT NULL UNIQUE,
    customer_name text NOT NULL,
    customer_phone text,
    customer_city text,
    payment_method text NOT NULL,
    status text NOT NULL DEFAULT 'pagada',
    subtotal integer NOT NULL,
    shipping_cost integer NOT NULL DEFAULT 0,
    discount integer NOT NULL DEFAULT 0,
    total integer NOT NULL,
    notes text,
    sale_date timestamptz NOT NULL DEFAULT now(),
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS sales_sale_date_idx ON sales (sale_date DESC)`,
  `CREATE TABLE IF NOT EXISTS sale_items (
    id serial PRIMARY KEY,
    sale_id integer NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
    product_id text REFERENCES products(id) ON DELETE SET NULL,
    product_name text NOT NULL,
    quantity integer NOT NULL,
    unit_price integer NOT NULL,
    line_total integer NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS sale_items_sale_idx ON sale_items (sale_id)`,
  // ---- Compras / Restock ----
  `CREATE TABLE IF NOT EXISTS purchases (
    id serial PRIMARY KEY,
    code text NOT NULL UNIQUE,
    supplier text NOT NULL,
    invoice_number text,
    invoice_url text,
    invoice_file_name text,
    status text NOT NULL DEFAULT 'recibida',
    total_cost integer NOT NULL DEFAULT 0,
    total_units integer NOT NULL DEFAULT 0,
    notes text,
    purchase_date timestamptz NOT NULL DEFAULT now(),
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS purchases_purchase_date_idx ON purchases (purchase_date DESC)`,
  `CREATE TABLE IF NOT EXISTS purchase_items (
    id serial PRIMARY KEY,
    purchase_id integer NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,
    product_id text REFERENCES products(id) ON DELETE SET NULL,
    product_name text NOT NULL,
    quantity integer NOT NULL,
    unit_cost integer NOT NULL DEFAULT 0,
    line_total integer NOT NULL DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS purchase_items_purchase_idx ON purchase_items (purchase_id)`,
  // ---- Descuentos (additive, never touches products or prices) ----
  `CREATE TABLE IF NOT EXISTS discounts (
    id serial PRIMARY KEY,
    name text NOT NULL,
    badge_text text,
    type text NOT NULL,
    value integer NOT NULL,
    scope text NOT NULL,
    target_categories jsonb NOT NULL DEFAULT '[]'::jsonb,
    target_product_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    starts_at timestamptz,
    ends_at timestamptz,
    is_active boolean NOT NULL DEFAULT true,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS discounts_created_at_idx ON discounts (created_at DESC)`,
];

let readyPromise: Promise<boolean> | null = null;

async function runBootstrap(): Promise<boolean> {
  const db = getDb();
  if (!db) return false;

  for (const statement of DDL) {
    await db.execute(sql.raw(statement));
  }

  // Seed products only when the table is empty.
  const countRes = await db.execute<{ count: number }>(
    sql`SELECT count(*)::int AS count FROM products`
  );
  const count = Number(countRes.rows?.[0]?.count ?? 0);
  if (count === 0) {
    await db
      .insert(products)
      .values(DEFAULT_PRODUCTS.map((p) => ({ ...p })))
      .onConflictDoNothing();
  }

  // Seed each content key only if it does not exist yet.
  await db
    .insert(siteContent)
    .values(
      SITE_CONTENT_KEYS.map((key) => ({
        key,
        value: DEFAULT_SITE_CONTENT[key] as unknown,
      }))
    )
    .onConflictDoNothing();

  return true;
}

/**
 * Idempotent: creates tables (IF NOT EXISTS) and seeds defaults once per
 * server instance. Returns false when no database is configured.
 */
export function ensureDatabaseReady(): Promise<boolean> {
  if (!readyPromise) {
    readyPromise = runBootstrap().catch((err) => {
      readyPromise = null; // allow retry on next call
      throw err;
    });
  }
  return readyPromise;
}
