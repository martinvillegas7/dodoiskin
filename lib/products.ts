export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  line: string;
  category: string;
  tag?: string;
  price: number;
  priceFormatted: string;
  image: string;
  images?: string[];
  description?: string;
  benefits?: string[];
  keyIngredients?: string[];
  howToUse?: string;
  volumeMl?: number;
  skinType?: string[];
  routineStep?: "limpia" | "tonifica" | "trata" | "cuida";
  isAvailable: boolean;
  isFeatured: boolean;
}

export const WHATSAPP_NUMBER = "573001273555";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function getWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppLink(
  product: Product,
  quantity: number = 1
): string {
  const message = `Hola DO DO I, quiero pedir: ${product.shortName}${quantity > 1 ? ` (${quantity} unidades)` : ""}`;
  return getWhatsAppLink(message);
}

export const products: Product[] = [
  {
    id: "1",
    slug: "light-cleansing-oil",
    name: "SKIN1004 Madagascar Centella Light Cleansing Oil",
    shortName: "Light Cleansing Oil",
    brand: "SKIN1004",
    line: "Madagascar Centella",
    category: "Aceite limpiador",
    tag: "Piel sensible, deshidratada",
    price: 94800,
    priceFormatted: "$94.800",
    image: "/skin1004-cleanser-centella-light-cleansing-oil.jpg",
    images: [
      "/skin1004-cleanser-centella-light-cleansing-oil.jpg",
      "/skin1004-cleanser-centella-light-cleansing-oil-2.jpg",
      "/skin1004-cleanser-centella-light-cleansing-oil-3.jpg",
    ],
    skinType: ["sensible", "deshidratada"],
    routineStep: "limpia",
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: "2",
    slug: "tea-trica-bha-foam",
    name: "SKIN1004 Madagascar Centella Tea-Trica BHA Foam",
    shortName: "Tea-Trica BHA Foam",
    brand: "SKIN1004",
    line: "Madagascar Centella",
    category: "Foam limpiador",
    tag: "Piel con imperfecciones, con BHA",
    price: 75000,
    priceFormatted: "$75.000",
    image: "/skin1004-tea-trica-bha-foam.png",
    images: [
      "/skin1004-tea-trica-bha-foam.png",
      "/skin1004-tea-trica-bha-foam-2.jpg",
      "/skin1004-tea-trica-bha-foam-3.png",
    ],
    skinType: ["imperfecciones"],
    routineStep: "limpia",
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: "3",
    slug: "tea-trica-purifying-toner",
    name: "SKIN1004 Madagascar Centella Tea-Trica Purifying Toner",
    shortName: "Tea-Trica Purifying Toner",
    brand: "SKIN1004",
    line: "Madagascar Centella",
    category: "Tónico purificante",
    tag: "Piel con imperfecciones, purificante",
    price: 91900,
    priceFormatted: "$91.900",
    image:
      "/skin1004-ampoule-serum-210ml-coming-soon-tea-trica-purifying-toner.png",
    images: [
      "/skin1004-ampoule-serum-210ml-coming-soon-tea-trica-purifying-toner.png",
      "/skin1004-toner-210ml-tea-trica-purifying-toner-2.jpg",
      "/skin1004-toner-210ml-tea-trica-purifying-toner-3.png",
    ],
    skinType: ["imperfecciones"],
    routineStep: "tonifica",
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: "4",
    slug: "poremizing-clear-toner",
    name: "SKIN1004 Madagascar Centella Poremizing Clear Toner",
    shortName: "Poremizing Clear Toner",
    brand: "SKIN1004",
    line: "Madagascar Centella",
    category: "Tónico clarificante",
    tag: "Piel con poros, clarificante",
    price: 86800,
    priceFormatted: "$86.800",
    image: "/skin1004-toner-poremizing-clear-toner.png",
    images: [
      "/skin1004-toner-poremizing-clear-toner.png",
      "/skin1004-toner-210ml-coming-soon-poremizing-clear-toner-2.png",
      "/skin1004-toner-210ml-coming-soon-poremizing-clear-toner-3.png",
    ],
    skinType: ["poros"],
    routineStep: "tonifica",
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: "5",
    slug: "probio-cica-bakuchiol-eye-cream",
    name: "SKIN1004 Madagascar Centella Probio-Cica Bakuchiol Eye Cream",
    shortName: "Probio-Cica Bakuchiol Eye Cream",
    brand: "SKIN1004",
    line: "Madagascar Centella",
    category: "Crema para ojos",
    tag: "Contorno de ojos, con bakuchiol",
    price: 84800,
    priceFormatted: "$84.800",
    image: "/skin1004-cream-probio-cica-bakuchiol-eye-cream.png",
    images: [
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream.png",
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream-2.png",
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream-3.png",
    ],
    skinType: ["contorno"],
    routineStep: "cuida",
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: "6",
    slug: "poremizing-quick-clay-stick-mask",
    name: "SKIN1004 Madagascar Centella Poremizing Quick Clay Stick Mask",
    shortName: "Poremizing Quick Clay Stick Mask",
    brand: "SKIN1004",
    line: "Madagascar Centella",
    category: "Mascarilla de arcilla",
    tag: "Piel con poros, mascarilla en stick",
    price: 86400,
    priceFormatted: "$86.400",
    image: "/skin1004-poremizing-quick-clay-stick-mask.jpg",
    images: [
      "/skin1004-poremizing-quick-clay-stick-mask.jpg",
      "/skin1004-poremizing-quick-clay-stick-mask-2.jpg",
      "/skin1004-poremizing-quick-clay-stick-mask-3.jpg",
    ],
    skinType: ["poros"],
    routineStep: "trata",
    isAvailable: true,
    isFeatured: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(
  currentProduct: Product,
  limit: number = 3
): Product[] {
  return products.filter((p) => p.id !== currentProduct.id).slice(0, limit);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured && p.isAvailable);
}
