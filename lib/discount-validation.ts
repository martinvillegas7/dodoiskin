import { z } from "zod";
import { DISCOUNT_SCOPES, DISCOUNT_TYPES, FIXED_MIN, PERCENTAGE_MAX, PERCENTAGE_MIN } from "@/lib/discounts";

const isoDate = z
  .union([z.string(), z.null()])
  .optional()
  .transform((v, ctx) => {
    if (v === undefined) return undefined;
    if (v === null || v.trim() === "") return null;
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Fecha inválida" });
      return z.NEVER;
    }
    return d.toISOString();
  });

const stringList = z
  .array(z.string().trim().min(1).max(200))
  .max(200)
  .optional()
  .default([]);

const base = {
  name: z.string().trim().min(2, "El nombre del descuento es obligatorio").max(120, "Nombre demasiado largo"),
  badgeText: z
    .string()
    .trim()
    .max(40, "La etiqueta es demasiado larga (máx. 40 caracteres)")
    .nullish()
    .transform((v) => (v ? v : null)),
  type: z.enum(DISCOUNT_TYPES, { errorMap: () => ({ message: "Selecciona el tipo de descuento" }) }),
  value: z.coerce.number({ invalid_type_error: "Escribe el valor del descuento" }).int("Usa un valor entero").positive("El valor debe ser mayor que 0").max(1_000_000_000),
  scope: z.enum(DISCOUNT_SCOPES, { errorMap: () => ({ message: "Selecciona el alcance del descuento" }) }),
  targetCategories: stringList,
  targetProductIds: stringList,
  startsAt: isoDate,
  endsAt: isoDate,
  isActive: z.boolean().optional().default(true),
};

function checkValue(v: { type?: string; value?: number }, ctx: z.RefinementCtx) {
  if (v.value === undefined || v.type === undefined) return;
  if (v.type === "percentage" && (v.value < PERCENTAGE_MIN || v.value > PERCENTAGE_MAX)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El porcentaje debe estar entre " + PERCENTAGE_MIN + " y " + PERCENTAGE_MAX + ".", path: ["value"] });
  }
  if (v.type === "fixed" && v.value < FIXED_MIN) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El valor fijo debe ser de al menos $" + FIXED_MIN + ".", path: ["value"] });
  }
}

function checkDates(v: { startsAt?: string | null; endsAt?: string | null }, ctx: z.RefinementCtx) {
  if (v.startsAt && v.endsAt && new Date(v.endsAt) <= new Date(v.startsAt)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "La fecha de fin debe ser posterior a la de inicio.", path: ["endsAt"] });
  }
}

function checkScope(v: { scope?: string; targetCategories?: string[]; targetProductIds?: string[] }, ctx: z.RefinementCtx) {
  if (v.scope === "category" && !(v.targetCategories && v.targetCategories.length)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Selecciona al menos una categoría.", path: ["targetCategories"] });
  }
  if (v.scope === "products" && !(v.targetProductIds && v.targetProductIds.length)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Selecciona al menos un producto.", path: ["targetProductIds"] });
  }
}

export const discountInputSchema = z
  .object(base)
  .superRefine((v, ctx) => {
    checkValue(v, ctx);
    checkDates(v, ctx);
    checkScope(v, ctx);
  });
export type DiscountInput = z.infer<typeof discountInputSchema>;

export const discountPatchSchema = z
  .object({
    name: base.name.optional(),
    badgeText: z
      .string()
      .trim()
      .max(40, "La etiqueta es demasiado larga (máx. 40 caracteres)")
      .nullish()
      .transform((v) => (v === undefined ? undefined : v ? v : null)),
    type: base.type.optional(),
    value: z.coerce.number().int("Usa un valor entero").positive("El valor debe ser mayor que 0").max(1_000_000_000).optional(),
    scope: base.scope.optional(),
    targetCategories: z.array(z.string().trim().min(1).max(200)).max(200).optional(),
    targetProductIds: z.array(z.string().trim().min(1).max(200)).max(200).optional(),
    startsAt: isoDate,
    endsAt: isoDate,
    isActive: z.boolean().optional(),
  })
  .superRefine((v, ctx) => {
    if (v.type !== undefined && v.value !== undefined) checkValue(v, ctx);
    checkDates(v, ctx);
    if (Object.values(v).every((x) => x === undefined)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "No hay cambios para guardar" });
    }
  });
export type DiscountPatch = z.infer<typeof discountPatchSchema>;
