import "server-only";
import { cache } from "react";
import { asc, desc, eq } from "drizzle-orm";
import { getDb, type Database } from "@/lib/db";
import { ensureDatabaseReady } from "@/lib/db/bootstrap";
import { discounts, products, type DiscountRow } from "@/lib/db/schema";
import {
  DISCOUNT_SCOPES,
  DISCOUNT_TYPES,
  getDiscountStatus,
  productsAffectedByDiscount,
  type DiscountLike,
  type DiscountRecord,
  type DiscountScope,
  type DiscountType,
  type DiscountView,
} from "@/lib/discounts";
import type { DiscountInput, DiscountPatch } from "@/lib/discount-validation";

type Result<T> = { ok: true; value: T } | { ok: false; status: number; error: string };

async function readyDb(): Promise<Database | null> {
  const db = getDb();
  if (!db) return null;
  await ensureDatabaseReady();
  return db;
}

const asStringArray = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

const iso = (d: Date | string | null): string | null => (d ? new Date(d).toISOString() : null);

export function toDiscountRecord(row: DiscountRow): DiscountRecord {
  return {
    id: row.id,
    name: row.name,
    badgeText: row.badgeText,
    type: (DISCOUNT_TYPES as readonly string[]).includes(row.type) ? (row.type as DiscountType) : "percentage",
    value: row.value,
    scope: (DISCOUNT_SCOPES as readonly string[]).includes(row.scope) ? (row.scope as DiscountScope) : "all",
    targetCategories: asStringArray(row.targetCategories),
    targetProductIds: asStringArray(row.targetProductIds),
    startsAt: iso(row.startsAt),
    endsAt: iso(row.endsAt),
    isActive: row.isActive,
    createdAt: iso(row.createdAt) ?? new Date().toISOString(),
    updatedAt: iso(row.updatedAt) ?? new Date().toISOString(),
  };
}

/** All discounts, newest first. Throws on DB errors (admin). */
export async function listDiscounts(): Promise<DiscountRecord[]> {
  const db = await readyDb();
  if (!db) return [];
  const rows = await db.select().from(discounts).orderBy(desc(discounts.createdAt), desc(discounts.id));
  return rows.map(toDiscountRecord);
}

/** Discounts for the storefront. Never throws: returns [] if the DB is unavailable. */
export const getStorefrontDiscounts = cache(async (): Promise<DiscountLike[]> => {
  try {
    const db = await readyDb();
    if (!db) return [];
    const rows = await db.select().from(discounts).where(eq(discounts.isActive, true));
    return rows.map(toDiscountRecord);
  } catch (err) {
    console.error("[discounts-data] storefront discounts unavailable:", err);
    return [];
  }
});

export interface DiscountProductRef {
  id: string;
  shortName: string;
  category: string;
  price: number;
  image: string;
  isVisible: boolean;
}

export async function getDiscountProductRefs(): Promise<DiscountProductRef[]> {
  const db = await readyDb();
  if (!db) return [];
  return db
    .select({
      id: products.id,
      shortName: products.shortName,
      category: products.category,
      price: products.price,
      image: products.image,
      isVisible: products.isVisible,
    })
    .from(products)
    .orderBy(asc(products.sortOrder), asc(products.createdAt));
}

export function withComputed(list: DiscountRecord[], refs: Pick<DiscountProductRef, "id" | "category">[], now = new Date()): DiscountView[] {
  return list.map((d) => ({
    ...d,
    status: getDiscountStatus(d, now),
    affectedCount: productsAffectedByDiscount(d, refs).length,
  }));
}

async function getById(db: Database, id: number): Promise<DiscountRecord | null> {
  const rows = await db.select().from(discounts).where(eq(discounts.id, id)).limit(1);
  return rows[0] ? toDiscountRecord(rows[0]) : null;
}

/** Validates targets against current products/categories and returns a Spanish error if invalid. */
async function validateTargets(input: { scope: string; targetCategories: string[]; targetProductIds: string[] }): Promise<string | null> {
  const refs = await getDiscountProductRefs();
  if (input.scope === "category") {
    if (input.targetCategories.length === 0) return "Selecciona al menos una categoría.";
    const known = new Set(refs.map((r) => r.category.trim().toLowerCase()));
    const unknown = input.targetCategories.filter((c) => !known.has(c.trim().toLowerCase()));
    if (unknown.length) return "Estas categorías no existen: " + unknown.join(", ");
  }
  if (input.scope === "products") {
    if (input.targetProductIds.length === 0) return "Selecciona al menos un producto.";
    const known = new Set(refs.map((r) => r.id));
    if (input.targetProductIds.some((id) => !known.has(id))) return "Alguno de los productos seleccionados ya no existe. Recarga la página.";
  }
  return null;
}

const uniq = (arr: string[]) => Array.from(new Set(arr.map((s) => s.trim()).filter(Boolean)));

export async function createDiscount(input: DiscountInput): Promise<Result<DiscountRecord>> {
  const db = await readyDb();
  if (!db) return { ok: false, status: 503, error: "La base de datos no está conectada." };
  const targetCategories = input.scope === "category" ? uniq(input.targetCategories) : [];
  const targetProductIds = input.scope === "products" ? uniq(input.targetProductIds) : [];
  const err = await validateTargets({ scope: input.scope, targetCategories, targetProductIds });
  if (err) return { ok: false, status: 400, error: err };
  const [row] = await db
    .insert(discounts)
    .values({
      name: input.name,
      badgeText: input.badgeText,
      type: input.type,
      value: input.value,
      scope: input.scope,
      targetCategories,
      targetProductIds,
      startsAt: input.startsAt ? new Date(input.startsAt) : null,
      endsAt: input.endsAt ? new Date(input.endsAt) : null,
      isActive: input.isActive,
    })
    .returning();
  return { ok: true, value: toDiscountRecord(row) };
}

export async function updateDiscount(id: number, patch: DiscountPatch): Promise<Result<DiscountRecord>> {
  const db = await readyDb();
  if (!db) return { ok: false, status: 503, error: "La base de datos no está conectada." };
  const current = await getById(db, id);
  if (!current) return { ok: false, status: 404, error: "Descuento no encontrado." };

  const merged = {
    name: patch.name ?? current.name,
    badgeText: patch.badgeText !== undefined ? patch.badgeText : current.badgeText,
    type: patch.type ?? current.type,
    value: patch.value ?? current.value,
    scope: patch.scope ?? current.scope,
    targetCategories: patch.targetCategories ?? current.targetCategories,
    targetProductIds: patch.targetProductIds ?? current.targetProductIds,
    startsAt: patch.startsAt !== undefined ? patch.startsAt : current.startsAt,
    endsAt: patch.endsAt !== undefined ? patch.endsAt : current.endsAt,
    isActive: patch.isActive ?? current.isActive,
  };

  if (merged.type === "percentage" && (merged.value < 1 || merged.value > 95)) {
    return { ok: false, status: 400, error: "El porcentaje debe estar entre 1 y 95." };
  }
  if (merged.type === "fixed" && merged.value < 100) {
    return { ok: false, status: 400, error: "El valor fijo debe ser de al menos $100." };
  }
  if (merged.startsAt && merged.endsAt && new Date(merged.endsAt) <= new Date(merged.startsAt)) {
    return { ok: false, status: 400, error: "La fecha de fin debe ser posterior a la de inicio." };
  }
  const targetCategories = merged.scope === "category" ? uniq(merged.targetCategories) : [];
  const targetProductIds = merged.scope === "products" ? uniq(merged.targetProductIds) : [];
  // Only re-check targets when the scope/targets change, so old targets of deleted products don't block a pause.
  if (patch.scope !== undefined || patch.targetCategories !== undefined || patch.targetProductIds !== undefined) {
    const err = await validateTargets({ scope: merged.scope, targetCategories, targetProductIds });
    if (err) return { ok: false, status: 400, error: err };
  }

  const [row] = await db
    .update(discounts)
    .set({
      name: merged.name,
      badgeText: merged.badgeText,
      type: merged.type,
      value: merged.value,
      scope: merged.scope,
      targetCategories,
      targetProductIds,
      startsAt: merged.startsAt ? new Date(merged.startsAt) : null,
      endsAt: merged.endsAt ? new Date(merged.endsAt) : null,
      isActive: merged.isActive,
      updatedAt: new Date(),
    })
    .where(eq(discounts.id, id))
    .returning();
  return { ok: true, value: toDiscountRecord(row) };
}

export async function deleteDiscount(id: number): Promise<Result<{ id: number }>> {
  const db = await readyDb();
  if (!db) return { ok: false, status: 503, error: "La base de datos no está conectada." };
  const deleted = await db.delete(discounts).where(eq(discounts.id, id)).returning({ id: discounts.id });
  if (!deleted.length) return { ok: false, status: 404, error: "Descuento no encontrado." };
  return { ok: true, value: { id } };
}

export interface DiscountsSummary {
  active: number;
  scheduled: number;
  paused: number;
  expired: number;
  total: number;
  productsOnPromo: number;
}

export function summarizeDiscounts(list: DiscountView[], refs: Pick<DiscountProductRef, "id" | "category">[], all: DiscountRecord[], now = new Date()): DiscountsSummary {
  const promo = new Set<string>();
  for (const d of all) {
    if (getDiscountStatus(d, now) !== "active") continue;
    for (const p of productsAffectedByDiscount(d, refs)) promo.add(p.id);
  }
  return {
    active: list.filter((d) => d.status === "active").length,
    scheduled: list.filter((d) => d.status === "scheduled").length,
    paused: list.filter((d) => d.status === "paused").length,
    expired: list.filter((d) => d.status === "expired").length,
    total: list.length,
    productsOnPromo: promo.size,
  };
}

/** Dashboard helper. Never throws. */
export async function getDiscountsOverview(): Promise<{ active: number; scheduled: number; productsOnPromo: number; total: number }> {
  try {
    const [all, refs] = await Promise.all([listDiscounts(), getDiscountProductRefs()]);
    const now = new Date();
    const views = withComputed(all, refs, now);
    const s = summarizeDiscounts(views, refs, all, now);
    return { active: s.active, scheduled: s.scheduled, productsOnPromo: s.productsOnPromo, total: s.total };
  } catch (err) {
    console.error("[discounts-data] overview unavailable:", err);
    return { active: 0, scheduled: 0, productsOnPromo: 0, total: 0 };
  }
}
