import "server-only";
import { cache } from "react";
import { asc, desc, eq, or } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { ensureDatabaseReady } from "@/lib/db/bootstrap";
import { products, siteContent, stockMovements } from "@/lib/db/schema";
import { DEFAULT_PRODUCTS } from "@/lib/products";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";
import type { SiteContent, SiteContentKey, StoreProduct } from "@/lib/types";
import { findProductByPublicParam } from "@/lib/seo";
import { applyDiscountsToProduct, type DiscountLike } from "@/lib/discounts";
import { getStorefrontDiscounts } from "@/lib/discounts-data";
import { SITE_CONTENT_KEYS } from "@/lib/types";

export { formatCOP, isSoldOut } from "@/lib/format";

function fallbackProducts(): StoreProduct[] {
  return DEFAULT_PRODUCTS.map((p) => ({ ...p }));
}

/** Attaches computed campaign pricing (effectivePrice, originalPrice, activeDiscount...). */
function withPricing(p: StoreProduct, discounts: DiscountLike[], now = new Date()): StoreProduct {
  return { ...p, ...applyDiscountsToProduct(p, discounts, now) };
}

function normalize(row: typeof products.$inferSelect): StoreProduct {
  const images = Array.isArray(row.images) ? row.images.filter(Boolean) : [];
  return {
    ...row,
    isVisible: row.isVisible ?? true,
    benefits: Array.isArray(row.benefits) ? row.benefits : [],
    keyIngredients: Array.isArray(row.keyIngredients) ? row.keyIngredients : [],
    images: images.length > 0 ? images : row.image ? [row.image] : [],
  };
}

async function readyDb() {
  const db = getDb();
  if (!db) return null;
  await ensureDatabaseReady();
  return db;
}

/** Every product (including hidden ones), for the admin. Throws on DB errors. */
export async function getAllProductsAdmin(): Promise<StoreProduct[]> {
  const db = await readyDb();
  if (!db) return fallbackProducts();
  const rows = await db
    .select()
    .from(products)
    .orderBy(asc(products.sortOrder), asc(products.createdAt));
  return rows.map(normalize);
}

/** Products visible in the storefront. Never throws. */
export const getProducts = cache(async (): Promise<StoreProduct[]> => {
  try {
    const [all, discounts] = await Promise.all([getAllProductsAdmin(), getStorefrontDiscounts()]);
    const now = new Date();
    return all.filter((p) => p.isVisible).map((p) => withPricing(p, discounts, now));
  } catch (err) {
    console.error("[store-data] getProducts fallback:", err);
    return fallbackProducts()
      .filter((p) => p.isVisible)
      .map((p) => withPricing(p, []));
  }
});

/** One product by id or slug (storefront: only visible ones unless includeHidden). */
export const getProductByIdOrSlug = cache(
  async (idOrSlug: string, includeHidden = false): Promise<StoreProduct | null> => {
    try {
      const db = await readyDb();
      if (db) {
        const rows = await db
          .select()
          .from(products)
          .where(or(eq(products.id, idOrSlug), eq(products.slug, idOrSlug)))
          .limit(1);
        const p = rows[0] ? normalize(rows[0]) : null;
        if (!p) return null;
        if (!(includeHidden || p.isVisible)) return null;
        return withPricing(p, await getStorefrontDiscounts());
      }
    } catch (err) {
      console.error("[store-data] getProductByIdOrSlug fallback:", err);
    }
    const p = fallbackProducts().find((x) => x.id === idOrSlug || x.slug === idOrSlug);
    return p ? withPricing(p, []) : null;
  }
);

/** Ficha pública por id antiguo, slug o URL canónica `{id}-{nombre}`. */
export const getProductByPublicParam = cache(
  async (param: string): Promise<StoreProduct | null> => {
    const products = await getProducts();
    const matched = findProductByPublicParam(param, products);
    if (matched) return matched;
    return getProductByIdOrSlug(param);
  }
);

function mergeContent<K extends SiteContentKey>(key: K, value: unknown): SiteContent[K] {
  const def = DEFAULT_SITE_CONTENT[key];
  if (!value || typeof value !== "object") return def;
  return { ...def, ...(value as object) } as SiteContent[K];
}

/** All site copy, merged over defaults. Never throws. */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  try {
    const db = await readyDb();
    if (!db) return DEFAULT_SITE_CONTENT;
    const rows = await db.select().from(siteContent);
    const map = new Map(rows.map((r) => [r.key, r.value]));
    const result = {} as Record<SiteContentKey, unknown>;
    for (const key of SITE_CONTENT_KEYS) {
      result[key] = mergeContent(key, map.get(key));
    }
    return result as unknown as SiteContent;
  } catch (err) {
    console.error("[store-data] getSiteContent fallback:", err);
    return DEFAULT_SITE_CONTENT;
  }
});

export interface StockMovementView {
  id: number;
  productId: string;
  productName: string;
  delta: number;
  previousStock: number;
  newStock: number;
  reason: string;
  createdAt: Date;
}

export async function getRecentStockMovements(limit = 15): Promise<StockMovementView[]> {
  const db = await readyDb();
  if (!db) return [];
  const rows = await db
    .select({
      id: stockMovements.id,
      productId: stockMovements.productId,
      productName: products.shortName,
      delta: stockMovements.delta,
      previousStock: stockMovements.previousStock,
      newStock: stockMovements.newStock,
      reason: stockMovements.reason,
      createdAt: stockMovements.createdAt,
    })
    .from(stockMovements)
    .innerJoin(products, eq(products.id, stockMovements.productId))
    .orderBy(desc(stockMovements.createdAt))
    .limit(limit);
  return rows;
}
