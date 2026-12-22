import type { ActiveDiscountInfo } from "@/lib/discounts";

export interface StoreProduct {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  line: string;
  category: string;
  tag: string | null;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  lowStockThreshold: number;
  description: string | null;
  benefits: string[];
  keyIngredients: string[];
  howToUse: string | null;
  volumeMl: string | null;
  skinType: string | null;
  routineStep: string | null;
  image: string;
  images: string[];
  isAvailable: boolean;
  isFeatured: boolean;
  isVisible: boolean;
  sortOrder: number;
  createdAt?: string | Date | null;
  updatedAt?: string | Date | null;
  /** Computed by the storefront loaders from active discounts (not stored). */
  effectivePrice?: number;
  originalPrice?: number | null;
  activeDiscount?: ActiveDiscountInfo | null;
  savingsAmount?: number;
  savingsPercent?: number;
}

/** Display pricing for a product, with safe fallbacks when discounts were not computed. */
export function productPricing(p: StoreProduct): {
  effectivePrice: number;
  originalPrice: number | null;
  hasDiscount: boolean;
  badgeLabel: string | null;
  savingsAmount: number;
} {
  const effectivePrice = p.effectivePrice ?? p.price;
  const originalPrice =
    p.originalPrice !== undefined
      ? p.originalPrice
      : p.compareAtPrice !== null && p.compareAtPrice > p.price
        ? p.compareAtPrice
        : null;
  const hasDiscount = originalPrice !== null && originalPrice > effectivePrice;
  const badgeLabel = !hasDiscount
    ? null
    : p.activeDiscount
      ? p.activeDiscount.badgeLabel
      : "-" + (p.savingsPercent || Math.round(((originalPrice! - effectivePrice) / originalPrice!) * 100)) + "%";
  return {
    effectivePrice,
    originalPrice: hasDiscount ? originalPrice : null,
    hasDiscount,
    badgeLabel,
    savingsAmount: hasDiscount ? originalPrice! - effectivePrice : 0,
  };
}

/** Backwards-compatible alias used by storefront components. */
export type Product = StoreProduct;

export interface GeneralContent {
  announcementHighlight: string;
  announcementText: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  shippingText: string;
  instagramHandle: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  shippingNote: string;
  badgeTitle: string;
  badgeSubtitle: string;
}

export interface TrustItem {
  title: string;
  desc: string;
}
export interface TrustStripContent {
  items: TrustItem[];
}

export interface HowToBuyStep {
  title: string;
  desc: string;
}
export interface HowToBuyContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: HowToBuyStep[];
  paymentMethods: string[];
}

export interface Testimonial {
  name: string;
  skinType: string;
  comment: string;
  rating: number;
}
export interface TestimonialsContent {
  items: Testimonial[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
export interface FaqContent {
  items: FaqItem[];
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  intro: string;
  whatsappTitle: string;
  whatsappText: string;
}

export interface SiteContent {
  general: GeneralContent;
  hero: HeroContent;
  trust_strip: TrustStripContent;
  how_to_buy: HowToBuyContent;
  testimonials: TestimonialsContent;
  faq: FaqContent;
  contact: ContactContent;
}

export type SiteContentKey = keyof SiteContent;

export const SITE_CONTENT_KEYS: SiteContentKey[] = [
  "general",
  "hero",
  "trust_strip",
  "how_to_buy",
  "testimonials",
  "faq",
  "contact",
];
