export type SkinType = 'sensible' | 'grasa' | 'mixta' | 'seca' | 'normal' | 'todo-tipo';
export type RoutineStep = 'limpiar' | 'tonificar' | 'tratar' | 'hidratar' | 'contorno' | 'proteger' | 'mascarilla';
export type SkinConcern = 'poros' | 'imperfecciones' | 'hidratacion' | 'envejecimiento' | 'sensibilidad' | 'manchas' | 'oleosidad';

export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  price: string;
  priceNumber: number;
  image: string;
  images?: string[];
  
  // Optional enriched fields - to be filled by owner for phase 2
  description?: string;
  shortDescription?: string;
  benefits?: string[];
  keyIngredients?: string[];
  howToUse?: string;
  volumeMl?: number;
  skinTypes?: SkinType[];
  routineStep?: RoutineStep;
  skinConcerns?: SkinConcern[];
  isNew?: boolean;
  isBestSeller?: boolean;
  inStock?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "SKIN1004 Madagascar Centella Light Cleansing Oil",
    slug: "centella-light-cleansing-oil",
    category: "Aceite limpiador",
    price: "$94.800",
    priceNumber: 94800,
    image: "/skin1004-cleanser-centella-light-cleansing-oil.jpg",
    images: [
      "/skin1004-cleanser-centella-light-cleansing-oil.jpg",
      "/skin1004-cleanser-centella-light-cleansing-oil-2.jpg",
      "/skin1004-cleanser-centella-light-cleansing-oil-3.jpg",
    ],
    shortDescription: "Piel sensible, deshidratada",
    routineStep: "limpiar",
    skinTypes: ["sensible"],
    inStock: true,
  },
  {
    id: 2,
    name: "SKIN1004 Madagascar Centella Tea-Trica BHA Foam",
    slug: "tea-trica-bha-foam",
    category: "Foam limpiador",
    price: "$75.000",
    priceNumber: 75000,
    image: "/skin1004-tea-trica-bha-foam.png",
    images: [
      "/skin1004-tea-trica-bha-foam.png",
      "/skin1004-tea-trica-bha-foam-2.jpg",
      "/skin1004-tea-trica-bha-foam-3.png",
    ],
    shortDescription: "Piel con imperfecciones, con BHA",
    routineStep: "limpiar",
    skinConcerns: ["imperfecciones"],
    inStock: true,
  },
  {
    id: 3,
    name: "SKIN1004 Madagascar Centella Tea-Trica Purifying Toner",
    slug: "tea-trica-purifying-toner",
    category: "Tónico purificante",
    price: "$91.900",
    priceNumber: 91900,
    image: "/skin1004-ampoule-serum-210ml-coming-soon-tea-trica-purifying-toner.png",
    images: [
      "/skin1004-ampoule-serum-210ml-coming-soon-tea-trica-purifying-toner.png",
      "/skin1004-toner-210ml-tea-trica-purifying-toner-2.jpg",
      "/skin1004-toner-210ml-tea-trica-purifying-toner-3.png",
    ],
    shortDescription: "Piel con imperfecciones, purificante",
    routineStep: "tonificar",
    skinConcerns: ["imperfecciones"],
    inStock: true,
  },
  {
    id: 4,
    name: "SKIN1004 Madagascar Centella Poremizing Clear Toner",
    slug: "poremizing-clear-toner",
    category: "Tónico clarificante",
    price: "$86.800",
    priceNumber: 86800,
    image: "/skin1004-toner-poremizing-clear-toner.png",
    images: [
      "/skin1004-toner-poremizing-clear-toner.png",
      "/skin1004-toner-210ml-coming-soon-poremizing-clear-toner-2.png",
      "/skin1004-toner-210ml-coming-soon-poremizing-clear-toner-3.png",
    ],
    shortDescription: "Piel con poros, clarificante",
    routineStep: "tonificar",
    skinConcerns: ["poros"],
    inStock: true,
  },
  {
    id: 5,
    name: "SKIN1004 Madagascar Centella Probio-Cica Bakuchiol Eye Cream",
    slug: "probio-cica-bakuchiol-eye-cream",
    category: "Crema para ojos",
    price: "$84.800",
    priceNumber: 84800,
    image: "/skin1004-cream-probio-cica-bakuchiol-eye-cream.png",
    images: [
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream.png",
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream-2.png",
      "/skin1004-cream-probio-cica-bakuchiol-eye-cream-3.png",
    ],
    shortDescription: "Contorno de ojos, con bakuchiol",
    routineStep: "contorno",
    inStock: true,
  },
  {
    id: 6,
    name: "SKIN1004 Madagascar Centella Poremizing Quick Clay Stick Mask",
    slug: "poremizing-quick-clay-stick-mask",
    category: "Mascarilla de arcilla",
    price: "$86.400",
    priceNumber: 86400,
    image: "/skin1004-poremizing-quick-clay-stick-mask.jpg",
    images: [
      "/skin1004-poremizing-quick-clay-stick-mask.jpg",
      "/skin1004-poremizing-quick-clay-stick-mask-2.jpg",
      "/skin1004-poremizing-quick-clay-stick-mask-3.jpg",
    ],
    shortDescription: "Piel con poros, mascarilla en stick",
    routineStep: "mascarilla",
    skinConcerns: ["poros"],
    inStock: true,
  },
];

// Helper functions for filtering and finding products
export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByRoutineStep(step: RoutineStep): Product[] {
  return products.filter((p) => p.routineStep === step);
}

export function getProductsBySkinConcern(concern: SkinConcern): Product[] {
  return products.filter((p) => p.skinConcerns?.includes(concern));
}

export function getProductsBySkinType(skinType: SkinType): Product[] {
  return products.filter((p) => p.skinTypes?.includes(skinType) || p.skinTypes?.includes('todo-tipo'));
}

export function getRelatedProducts(currentProduct: Product, limit: number = 3): Product[] {
  const related = products
    .filter((p) => p.id !== currentProduct.id)
    .sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;
      
      // Prioritize same routine step
      if (a.routineStep === currentProduct.routineStep) scoreA += 2;
      if (b.routineStep === currentProduct.routineStep) scoreB += 2;
      
      // Then same skin concerns
      const concernsA = a.skinConcerns?.filter(c => currentProduct.skinConcerns?.includes(c)).length || 0;
      const concernsB = b.skinConcerns?.filter(c => currentProduct.skinConcerns?.includes(c)).length || 0;
      scoreA += concernsA;
      scoreB += concernsB;
      
      return scoreB - scoreA;
    });
  
  return related.slice(0, limit);
}

// Site constants
export const SITE_CONFIG = {
  name: "DO DO I",
  tagline: "Skincare coreano original con asesoría personalizada",
  description: "Distribuidores oficiales de SKIN1004 en Colombia. Productos originales con asesoría personalizada para tu tipo de piel.",
  phone: "+573001273555",
  whatsappUrl: "https://wa.me/+573001273555",
  instagram: "@dodo_iskin",
  instagramUrl: "https://instagram.com/dodo_iskin",
  email: "dodoiskincare1009@gmail.com",
  
  shipping: {
    coverage: "Todo Colombia",
    time: "2-5 días hábiles",
    returnDays: 15,
  },
  
  payments: ["Nequi", "Daviplata", "Transferencia bancaria"],
  
  trustBadges: [
    { icon: "shield", text: "100% Originales", subtext: "Distribuidores oficiales SKIN1004" },
    { icon: "truck", text: "Envío nacional", subtext: "A todo Colombia" },
    { icon: "credit-card", text: "Pago seguro", subtext: "Nequi, Daviplata, transferencia" },
    { icon: "refresh", text: "15 días", subtext: "Para devoluciones" },
  ],
};
