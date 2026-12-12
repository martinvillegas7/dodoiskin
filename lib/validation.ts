import { z } from "zod";

const trimmed = (max: number) => z.string().trim().max(max);
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => (v ? v : null));

const imageUrl = z
  .string()
  .trim()
  .max(1000)
  .refine((v) => v.startsWith("/") || /^https:\/\//i.test(v), "URL de imagen inválida");

export const productInputSchema = z.object({
  name: trimmed(200).min(2, "El nombre es obligatorio"),
  shortName: trimmed(120).min(2, "El nombre corto es obligatorio"),
  slug: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-z0-9-]*$/, "El slug solo puede tener minúsculas, números y guiones")
    .optional(),
  brand: trimmed(80).min(1).default("SKIN1004"),
  line: trimmed(120).default("Madagascar Centella"),
  category: trimmed(120).min(1, "La categoría es obligatoria"),
  tag: optionalText(160),
  price: z.coerce.number().int("El precio debe ser entero").min(0).max(100_000_000),
  compareAtPrice: z
    .preprocess(
      (val) => (val === "" || val === undefined || val === null ? null : val),
      z.coerce.number().int().min(0).max(100_000_000).nullable()
    )
    .transform((val) => (val ? val : null)),
  stock: z.coerce.number().int().min(0).max(1_000_000),
  lowStockThreshold: z.coerce.number().int().min(0).max(100_000).default(5),
  description: optionalText(5000),
  benefits: z.array(trimmed(300)).max(30).default([]).transform((a) => a.filter(Boolean)),
  keyIngredients: z.array(trimmed(300)).max(30).default([]).transform((a) => a.filter(Boolean)),
  howToUse: optionalText(3000),
  volumeMl: optionalText(40),
  skinType: optionalText(160),
  routineStep: optionalText(40),
  images: z.array(imageUrl).max(12).default([]),
  isAvailable: z.boolean().default(true),
  isFeatured: z.boolean().default(true),
  isVisible: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(-10000).max(10000).default(0),
});

export type ProductInput = z.infer<typeof productInputSchema>;

const str = (max: number) => z.string().trim().max(max);

export const contentSchemas = {
  general: z.object({
    announcementHighlight: str(120),
    announcementText: str(300),
    whatsappNumber: z.string().trim().regex(/^\d{8,15}$/, "Número de WhatsApp: solo dígitos con indicativo, ej. 573001273555"),
    whatsappDisplay: str(40),
    email: z.string().trim().email("Correo inválido"),
    shippingText: str(160),
    instagramHandle: z.string().trim().max(60).transform((s) => s.replace(/^@/, "")),
  }),
  hero: z.object({
    eyebrow: str(160),
    title: str(160),
    titleAccent: str(120),
    subtitle: str(600),
    primaryCta: str(60),
    secondaryCta: str(60),
    shippingNote: str(160),
    badgeTitle: str(60),
    badgeSubtitle: str(80),
  }),
  trust_strip: z.object({
    items: z.array(z.object({ title: str(80), desc: str(160) })).max(8),
  }),
  how_to_buy: z.object({
    eyebrow: str(80),
    title: str(160),
    subtitle: str(400),
    steps: z.array(z.object({ title: str(120), desc: str(300) })).max(8),
    paymentMethods: z.array(str(60)).max(12),
  }),
  testimonials: z.object({
    items: z
      .array(
        z.object({
          name: str(80).min(1, "Nombre obligatorio"),
          skinType: str(80),
          comment: str(600).min(1, "Comentario obligatorio"),
          rating: z.coerce.number().int().min(1).max(5),
        })
      )
      .max(30),
  }),
  faq: z.object({
    items: z
      .array(z.object({ question: str(300).min(1, "Pregunta obligatoria"), answer: str(2000).min(1, "Respuesta obligatoria") }))
      .max(40),
  }),
  contact: z.object({
    eyebrow: str(80),
    title: str(160),
    intro: str(400),
    whatsappTitle: str(120),
    whatsappText: str(400),
  }),
} as const;

export function firstZodError(err: z.ZodError): string {
  const issue = err.issues[0];
  if (!issue) return "Datos inválidos";
  const path = issue.path.join(".");
  return path ? `${issue.message} (${path})` : issue.message;
}
