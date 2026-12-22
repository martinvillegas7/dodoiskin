/**
 * Shared (client + server) discount logic for DO DO I.
 * Keep this file free of server-only imports: the admin form uses it for the live preview.
 */
import { formatCOP } from "@/lib/format";

export const DISCOUNT_TYPES = ["percentage", "fixed"] as const;
export type DiscountType = (typeof DISCOUNT_TYPES)[number];

export const DISCOUNT_SCOPES = ["all", "category", "products"] as const;
export type DiscountScope = (typeof DISCOUNT_SCOPES)[number];

export const DISCOUNT_STATUSES = ["active", "scheduled", "paused", "expired"] as const;
export type DiscountStatus = (typeof DISCOUNT_STATUSES)[number];

export const DISCOUNT_STATUS_LABELS: Record<DiscountStatus, string> = {
  active: "Activo",
  scheduled: "Programado",
  paused: "Pausado",
  expired: "Vencido",
};

export const DISCOUNT_STATUS_STYLES: Record<DiscountStatus, string> = {
  active: "bg-emerald-50 text-emerald-800 border-emerald-200",
  scheduled: "bg-sky-50 text-sky-800 border-sky-200",
  paused: "bg-stone text-taupe border-stone",
  expired: "bg-[#F1ECE4] text-[#8C8279] border-[#DCD2C4]",
};

export const DISCOUNT_TYPE_LABELS: Record<DiscountType, string> = {
  percentage: "Porcentaje (%)",
  fixed: "Valor fijo ($ COP)",
};

export const DISCOUNT_SCOPE_LABELS: Record<DiscountScope, string> = {
  all: "Toda la tienda",
  category: "Por categoría / bloque",
  products: "Productos puntuales",
};

export const PERCENTAGE_MIN = 1;
export const PERCENTAGE_MAX = 95;
export const FIXED_MIN = 100;

export const BOGOTA_TZ = "America/Bogota";

type DateLike = string | Date | null | undefined;

/** A discount as stored / sent to the client (dates as ISO strings). */
export interface DiscountRecord {
  id: number;
  name: string;
  badgeText: string | null;
  type: DiscountType;
  value: number;
  scope: DiscountScope;
  targetCategories: string[];
  targetProductIds: string[];
  startsAt: string | null;
  endsAt: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/** Discount + computed status and affected product count (admin list). */
export interface DiscountView extends DiscountRecord {
  status: DiscountStatus;
  affectedCount: number;
}

/** Minimal shape needed to evaluate a discount. */
export interface DiscountLike {
  id: number;
  name: string;
  badgeText?: string | null;
  type: DiscountType | string;
  value: number;
  scope: DiscountScope | string;
  targetCategories?: string[] | null;
  targetProductIds?: string[] | null;
  startsAt?: DateLike;
  endsAt?: DateLike;
  isActive: boolean;
}

export interface DiscountProductLike {
  id: string;
  category: string;
  price: number;
  compareAtPrice?: number | null;
}

export interface ActiveDiscountInfo {
  id: number;
  name: string;
  badgeLabel: string;
  type: DiscountType;
  value: number;
  endsAt: string | null;
}

export interface ProductPricing {
  /** Price the customer pays now. */
  effectivePrice: number;
  /** Price to show crossed out, or null if there is nothing to cross out. */
  originalPrice: number | null;
  activeDiscount: ActiveDiscountInfo | null;
  savingsAmount: number;
  savingsPercent: number;
}

function toTime(v: DateLike): number | null {
  if (v === null || v === undefined || v === "") return null;
  const t = new Date(v).getTime();
  return Number.isNaN(t) ? null : t;
}

function toIso(v: DateLike): string | null {
  const t = toTime(v);
  return t === null ? null : new Date(t).toISOString();
}

export function getDiscountStatus(
  d: Pick<DiscountLike, "isActive" | "startsAt" | "endsAt">,
  now: Date = new Date()
): DiscountStatus {
  if (!d.isActive) return "paused";
  const t = now.getTime();
  const start = toTime(d.startsAt);
  const end = toTime(d.endsAt);
  if (start !== null && t < start) return "scheduled";
  if (end !== null && t > end) return "expired";
  return "active";
}

const norm = (s: string | null | undefined) => (s ?? "").trim().toLowerCase();

export function discountAppliesToProduct(
  d: Pick<DiscountLike, "scope" | "targetCategories" | "targetProductIds">,
  product: Pick<DiscountProductLike, "id" | "category">
): boolean {
  if (d.scope === "all") return true;
  if (d.scope === "category") {
    const cat = norm(product.category);
    return (d.targetCategories ?? []).some((c) => norm(c) === cat);
  }
  if (d.scope === "products") {
    return (d.targetProductIds ?? []).includes(product.id);
  }
  return false;
}

/** Final price of one product under one discount (exact math, whole pesos). */
export function computeDiscountedPrice(price: number, d: Pick<DiscountLike, "type" | "value">): number {
  const base = Math.max(0, Math.round(price));
  if (d.type === "percentage") {
    const pct = Math.min(100, Math.max(0, d.value));
    return Math.max(0, Math.round((base * (100 - pct)) / 100));
  }
  if (d.type === "fixed") {
    return Math.max(0, base - Math.max(0, Math.round(d.value)));
  }
  return base;
}

/** Label shown on the storefront badge. */
export function getDiscountBadgeLabel(d: Pick<DiscountLike, "badgeText" | "type" | "value">): string {
  const custom = d.badgeText?.trim();
  if (custom) return custom;
  return d.type === "percentage" ? "-" + d.value + "%" : "-" + formatCOP(d.value);
}

function percentOff(original: number, effective: number): number {
  if (original <= 0 || effective >= original) return 0;
  return Math.round(((original - effective) / original) * 100);
}

/**
 * Applies the campaign discounts to a product.
 * - Only discounts that are active right now and apply to the product are considered.
 * - The single discount that gives the lowest final price wins (never stacked).
 *   Tie-break: the one that ends sooner, then the most recently created (higher id).
 * - With no campaign discount, falls back to the manual compareAtPrice if it is higher than price.
 */
export function applyDiscountsToProduct<P extends DiscountProductLike>(
  product: P,
  discounts: DiscountLike[],
  now: Date = new Date()
): ProductPricing {
  const base = Math.max(0, Math.round(product.price));
  let best: { d: DiscountLike; price: number } | null = null;

  for (const d of discounts) {
    if (getDiscountStatus(d, now) !== "active") continue;
    if (!discountAppliesToProduct(d, product)) continue;
    const price = computeDiscountedPrice(base, d);
    if (price >= base) continue; // no real saving
    if (!best || price < best.price) {
      best = { d, price };
      continue;
    }
    if (price === best.price) {
      const endA = toTime(d.endsAt);
      const endB = toTime(best.d.endsAt);
      const a = endA === null ? Number.POSITIVE_INFINITY : endA;
      const b = endB === null ? Number.POSITIVE_INFINITY : endB;
      if (a < b || (a === b && d.id > best.d.id)) best = { d, price };
    }
  }

  if (best) {
    const compare = product.compareAtPrice ?? null;
    const original = compare !== null && compare > base ? compare : base;
    return {
      effectivePrice: best.price,
      originalPrice: original,
      activeDiscount: {
        id: best.d.id,
        name: best.d.name,
        badgeLabel: getDiscountBadgeLabel(best.d),
        type: best.d.type === "fixed" ? "fixed" : "percentage",
        value: best.d.value,
        endsAt: toIso(best.d.endsAt),
      },
      savingsAmount: original - best.price,
      savingsPercent: percentOff(original, best.price),
    };
  }

  const compare = product.compareAtPrice ?? null;
  if (compare !== null && compare > base) {
    return {
      effectivePrice: base,
      originalPrice: compare,
      activeDiscount: null,
      savingsAmount: compare - base,
      savingsPercent: percentOff(compare, base),
    };
  }

  return { effectivePrice: base, originalPrice: null, activeDiscount: null, savingsAmount: 0, savingsPercent: 0 };
}

/** Products a discount targets (regardless of its status). */
export function productsAffectedByDiscount<P extends Pick<DiscountProductLike, "id" | "category">>(
  d: Pick<DiscountLike, "scope" | "targetCategories" | "targetProductIds">,
  products: P[]
): P[] {
  return products.filter((p) => discountAppliesToProduct(d, p));
}

/* ---------------- Bogotá time helpers (Colombia is UTC-5 all year) ---------------- */

const BOGOTA_OFFSET = "-05:00";

/**
 * Converts a <input type="datetime-local"> value ("YYYY-MM-DDTHH:mm") entered as
 * Colombia time into an ISO UTC timestamp. Returns null for empty/invalid input.
 */
export function bogotaLocalToIso(local: string | null | undefined): string | null {
  const v = (local ?? "").trim();
  if (!v) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(v);
  if (!m) return null;
  const [, y, mo, d, h, mi, s] = m;
  const date = new Date(y + "-" + mo + "-" + d + "T" + h + ":" + mi + ":" + (s ?? "00") + BOGOTA_OFFSET);
  if (Number.isNaN(date.getTime())) return null;
  // Reject impossible calendar dates such as 2026-02-31.
  const check = new Date(date.getTime() - 5 * 60 * 60 * 1000);
  if (check.getUTCFullYear() !== Number(y) || check.getUTCMonth() + 1 !== Number(mo) || check.getUTCDate() !== Number(d)) {
    return null;
  }
  return date.toISOString();
}

/** ISO timestamp -> "YYYY-MM-DDTHH:mm" in Bogotá time (for datetime-local inputs). */
export function isoToBogotaLocal(iso: DateLike): string {
  const t = toTime(iso);
  if (t === null) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BOGOTA_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(t));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hour = get("hour") === "24" ? "00" : get("hour");
  return get("year") + "-" + get("month") + "-" + get("day") + "T" + hour + ":" + get("minute");
}

const dateTimeFmt = new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short", timeZone: BOGOTA_TZ });
const longDateFmt = new Intl.DateTimeFormat("es-CO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: BOGOTA_TZ,
});

export function formatDiscountDateTime(value: DateLike): string {
  const t = toTime(value);
  return t === null ? "" : dateTimeFmt.format(new Date(t));
}

/** "24 de diciembre de 2026, 11:59 p. m." */
export function formatDiscountLongDate(value: DateLike): string {
  const t = toTime(value);
  return t === null ? "" : longDateFmt.format(new Date(t));
}

/** Human summary of the validity window. */
export function validitySummary(d: Pick<DiscountLike, "startsAt" | "endsAt">): string {
  const s = toTime(d.startsAt);
  const e = toTime(d.endsAt);
  if (s === null && e === null) return "Sin límite de tiempo";
  if (s !== null && e !== null) return formatDiscountDateTime(d.startsAt) + " → " + formatDiscountDateTime(d.endsAt);
  if (s !== null) return "Desde " + formatDiscountDateTime(d.startsAt);
  return "Hasta " + formatDiscountDateTime(d.endsAt);
}

export function scopeSummary(d: Pick<DiscountLike, "scope" | "targetCategories" | "targetProductIds">, affectedCount?: number): string {
  const n = affectedCount;
  const plural = (x: number, one: string, many: string) => x + " " + (x === 1 ? one : many);
  if (d.scope === "all") return "Toda la tienda" + (n !== undefined ? " · " + plural(n, "producto", "productos") : "");
  if (d.scope === "category") {
    const cats = d.targetCategories ?? [];
    const label = cats.length <= 2 ? cats.join(", ") : cats.slice(0, 2).join(", ") + " +" + (cats.length - 2);
    return "Categorías: " + (label || "—") + (n !== undefined ? " · " + plural(n, "producto", "productos") : "");
  }
  const count = n !== undefined ? n : (d.targetProductIds ?? []).length;
  return plural(count, "producto", "productos");
}

export function discountValueLabel(d: Pick<DiscountLike, "type" | "value">): string {
  return d.type === "percentage" ? d.value + "%" : formatCOP(d.value);
}
