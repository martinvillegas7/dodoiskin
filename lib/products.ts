import { formatCOP } from "@/lib/format";
import type { StoreProduct } from "@/lib/types";

export type { Product, StoreProduct } from "@/lib/types";

export const WHATSAPP_NUMBER = "573001273555";

export function getWhatsAppLink(
  message: string,
  number: string = WHATSAPP_NUMBER
): string {
  const clean = (number || WHATSAPP_NUMBER).replace(/\D/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

/** Price suffix for the order message: discounted price when a promotion applies. */
function priceNote(
  product: { price?: number; effectivePrice?: number; originalPrice?: number | null },
  quantity: number
): string {
  const unit = product.effectivePrice ?? product.price;
  if (unit === undefined || unit === null) return "";
  const discounted =
    product.originalPrice !== undefined && product.originalPrice !== null && product.originalPrice > unit;
  const total = unit * Math.max(1, quantity);
  return (
    " · " +
    formatCOP(unit) +
    " c/u" +
    (discounted ? " (con descuento, antes " + formatCOP(product.originalPrice) + ")" : "") +
    (quantity > 1 ? " · Total " + formatCOP(total) : "")
  );
}

export function getProductWhatsAppLink(
  product: Pick<StoreProduct, "shortName" | "stock" | "isAvailable"> & {
    price?: number;
    effectivePrice?: number;
    originalPrice?: number | null;
  },
  quantity: number = 1,
  number: string = WHATSAPP_NUMBER
): string {
  const soldOut = !product.isAvailable || product.stock <= 0;
  const message = soldOut
    ? `Hola DO DO I, ¿cuándo vuelve a estar disponible el ${product.shortName}?`
    : `Hola DO DO I, quiero pedir: ${product.shortName}${quantity > 1 ? ` (${quantity} unidades)` : ""}${priceNote(product, quantity)}`;
  return getWhatsAppLink(message, number);
}

type Seed = Omit<StoreProduct, "createdAt" | "updatedAt">;

function seed(p: Partial<Seed> & Pick<Seed, "id" | "slug" | "name" | "shortName" | "category" | "price" | "image" | "images">): Seed {
  return {
    brand: "SKIN1004",
    line: "Madagascar Centella",
    tag: null,
    compareAtPrice: null,
    stock: 10,
    lowStockThreshold: 5,
    description: null,
    benefits: [],
    keyIngredients: [],
    howToUse: null,
    volumeMl: null,
    skinType: null,
    routineStep: null,
    isAvailable: true,
    isFeatured: true,
    isVisible: true,
    sortOrder: 0,
    ...p,
  };
}

/**
 * Catálogo por defecto. Se usa para sembrar la base de datos la primera vez y
 * como respaldo si la base de datos no está disponible. Las imágenes son
 * archivos locales en /public (no consumen cuota de Vercel Blob).
 */
export const DEFAULT_PRODUCTS: Seed[] = [
  seed({
    id: "1",
    slug: "light-cleansing-oil",
    name: "SKIN1004 Madagascar Centella Light Cleansing Oil",
    shortName: "Light Cleansing Oil",
    category: "Aceite limpiador",
    tag: "Piel sensible, deshidratada",
    price: 94800,
    image: "/skin1004-cleanser-centella-light-cleansing-oil.jpg",
    images: [
      "/skin1004-cleanser-centella-light-cleansing-oil.jpg",
      "/skin1004-cleanser-centella-light-cleansing-oil-2.jpg",
      "/skin1004-cleanser-centella-light-cleansing-oil-3.jpg",
    ],
    skinType: "Sensible, deshidratada",
    routineStep: "limpia",
    sortOrder: 1,
  }),
  seed({
    id: "2",
    slug: "tea-trica-bha-foam",
    name: "SKIN1004 Madagascar Centella Tea-Trica BHA Foam",
    shortName: "Tea-Trica BHA Foam",
    category: "Foam limpiador",
    tag: "Piel con imperfecciones, con BHA",
    price: 75000,
    image: "/skin1004-tea-trica-bha-foam.png",
    images: [
      "/skin1004-tea-trica-bha-foam.png",
      "/skin1004-tea-trica-bha-foam-2.jpg",
      "/skin1004-tea-trica-bha-foam-3.png",
    ],
    skinType: "Imperfecciones",
    routineStep: "limpia",
    sortOrder: 2,
  }),
  seed({
    id: "3",
    slug: "tea-trica-purifying-toner",
    name: "SKIN1004 Madagascar Centella Tea-Trica Purifying Toner",
    shortName: "Tea-Trica Purifying Toner",
    category: "Tónico purificante",
    tag: "Piel con imperfecciones, purificante",
    price: 91900,
    image: "/skin1004-ampoule-serum-210ml-coming-soon-tea-trica-purifying-toner.png",
    images: [
      "/skin1004-ampoule-serum-210ml-coming-soon-tea-trica-purifying-toner.png",
      "/skin1004-toner-210ml-tea-trica-purifying-toner-2.jpg",
      "/skin1004-toner-210ml-tea-trica-purifying-toner-3.png",
    ],
    skinType: "Imperfecciones",
    routineStep: "tonifica",
    sortOrder: 3,
  }),
  seed({
    id: "4",
    slug: "poremizing-clear-toner",
    name: "SKIN1004 Madagascar Centella Poremizing Clear Toner",
    shortName: "Poremizing Clear Toner",
    category: "Tónico clarificante",
    tag: "Piel con poros, clarificante",
    price: 86800,
    image: "/skin1004-toner-poremizing-clear-toner.png",
    images: [
      "/skin1004-toner-poremizing-clear-toner.png",
      "/skin1004-toner-210ml-coming-soon-poremizing-clear-toner-2.png",
      "/skin1004-toner-210ml-coming-soon-poremizing-clear-toner-3.png",
    ],
    skinType: "Poros",
    routineStep: "tonifica",
    sortOrder: 4,
  }),
  seed({
    id: "5",
    slug: "probio-cica-bakuchiol-eye-cream",
    name: "SKIN1004 Madagascar Centella Probio-Cica Bakuchiol Eye Cream",
    shortName: "Probio-Cica Bakuchiol Eye Cream",
    category: "Crema para ojos",
    tag: "Contorno de ojos, con bakuchiol",
    price: 84800,
    image: "/skin1004-cream-probio-cica-bakuchiol-eye-cream.png",
    images: [
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream.png",
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream-2.png",
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream-3.png",
    ],
    skinType: "Contorno de ojos",
    routineStep: "cuida",
    sortOrder: 5,
  }),
  seed({
    id: "6",
    slug: "poremizing-quick-clay-stick-mask",
    name: "SKIN1004 Madagascar Centella Poremizing Quick Clay Stick Mask",
    shortName: "Poremizing Quick Clay Stick Mask",
    category: "Mascarilla de arcilla",
    tag: "Piel con poros, mascarilla en stick",
    price: 86400,
    image: "/skin1004-poremizing-quick-clay-stick-mask.jpg",
    images: [
      "/skin1004-poremizing-quick-clay-stick-mask.jpg",
      "/skin1004-poremizing-quick-clay-stick-mask-2.jpg",
      "/skin1004-poremizing-quick-clay-stick-mask-3.jpg",
    ],
    skinType: "Poros",
    routineStep: "trata",
    sortOrder: 6,
  }),
];
