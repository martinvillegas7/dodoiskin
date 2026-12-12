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
