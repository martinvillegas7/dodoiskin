import { formatCOP, isSoldOut, slugify } from "@/lib/format";
import { productPricing, type FaqItem, type SiteContent, type StoreProduct } from "@/lib/types";

export const SITE_URL = "https://www.dodoiskin.com";
export const SITE_NAME = "DO DO I";
export const SITE_LOCALE = "es_CO";
export const SITE_LANG = "es-CO";

export const DEFAULT_TITLE =
  "DO DO I · Skincare coreano original SKIN1004 en Colombia";
export const DEFAULT_DESCRIPTION =
  "Productos 100% originales SKIN1004 en Colombia. Skincare coreano original con asesoría personalizada por WhatsApp. Envíos a toda Colombia.";

export const PUBLIC_PAYMENT_METHODS = ["Nequi", "Bancolombia", "Nu", "Bre-B"] as const;
export const PUBLIC_PAYMENT_TEXT = "Nequi, Bancolombia, Nu y Bre-B";

const FORBIDDEN_CLAIM =
  /15\s*d[ií]as|directo del fabricante|distribuidor(?:es)? oficial(?:es)?/i;

export function absoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return SITE_URL;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

type ProductSlugSource = Pick<StoreProduct, "id" | "name" | "shortName" | "slug">;

/** Slug legible derivado del nombre actual. Cambia si el admin renombra el producto. */
export function productNameSlug(product: Pick<StoreProduct, "name" | "shortName" | "slug">): string {
  return slugify(product.name) || slugify(product.shortName) || slugify(product.slug) || "producto";
}

/**
 * Segmento canónico `{id}-{slug-del-nombre}`.
 * El id al inicio permite resolver la ficha aunque el nombre (y el slug) cambien.
 */
export function productPublicSlug(product: ProductSlugSource): string {
  return `${product.id}-${productNameSlug(product)}`;
}

export function productPath(product: ProductSlugSource): string {
  return `/productos/${productPublicSlug(product)}`;
}

export function productUrl(product: ProductSlugSource): string {
  return absoluteUrl(productPath(product));
}

export function productImageUrls(
  product: Pick<StoreProduct, "image" | "images">
): string[] {
  const raw = product.images?.length ? product.images : [product.image];
  const seen = new Set<string>();
  const urls: string[] = [];
  for (const src of raw) {
    if (!src) continue;
    const url = absoluteUrl(src);
    if (seen.has(url)) continue;
    seen.add(url);
    urls.push(url);
  }
  return urls;
}

export function productLastModified(
  product: Pick<StoreProduct, "updatedAt" | "createdAt">
): Date | undefined {
  const raw = product.updatedAt ?? product.createdAt;
  if (!raw) return undefined;
  const date = raw instanceof Date ? raw : new Date(raw);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/**
 * Resuelve una ficha por id numérico antiguo, slug de admin, slug del nombre
 * o la URL canónica `{id}-{slug}`. Si el slug no coincide, la página redirige.
 */
export function findProductByPublicParam<T extends ProductSlugSource>(
  param: string,
  products: T[]
): T | null {
  let key = param.trim();
  try {
    key = decodeURIComponent(key).trim();
  } catch {
    // El parámetro ya venía decodificado o no es URI válida.
  }
  if (!key) return null;

  const byId = products.find((product) => product.id === key);
  if (byId) return byId;

  const byPublicSlug = products.find((product) => productPublicSlug(product) === key);
  if (byPublicSlug) return byPublicSlug;

  const byStoredSlug = products.find((product) => product.slug === key);
  if (byStoredSlug) return byStoredSlug;

  const byIdPrefix = [...products]
    .sort((a, b) => b.id.length - a.id.length)
    .find((product) => key.startsWith(`${product.id}-`));
  if (byIdPrefix) return byIdPrefix;

  const byNameSlug = products.find((product) => productNameSlug(product) === key);
  return byNameSlug ?? null;
}

export function productImageAlt(
  product: Pick<StoreProduct, "name" | "category">,
  view?: number
): string {
  const base = `${product.name}, ${product.category} SKIN1004`;
  return view ? `${base}, foto ${view}` : base;
}

const META_DESCRIPTION_MIN = 140;
const META_DESCRIPTION_MAX = 160;

function normalizeMetaToken(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function uniquePhrases(values: Array<string | null | undefined>): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    const trimmed = value?.replace(/\s+/g, " ").trim();
    if (!trimmed) continue;
    const key = normalizeMetaToken(trimmed);
    if (!key || seen.has(key)) continue;
    const overlapped = result.some((existing) => {
      const existingKey = normalizeMetaToken(existing);
      return existingKey.includes(key) || key.includes(existingKey);
    });
    if (overlapped) continue;
    seen.add(key);
    result.push(trimmed);
  }
  return result;
}

function joinSpanishList(parts: string[]): string {
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(", ")} y ${parts[parts.length - 1]}`;
}

const SKIN_ADJECTIVES = new Set([
  "sensible",
  "deshidratada",
  "mixta",
  "grasa",
  "seca",
  "normal",
  "madura",
  "acneica",
  "reactiva",
]);

function skinAudiencePhrase(skinType: string | null | undefined): string | null {
  const raw = skinType?.replace(/\s+/g, " ").trim();
  if (!raw) return null;
  const parts = raw
    .split(/[,;/]| y /i)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) return null;
  const phrase = joinSpanishList(parts.map((part) => part.toLowerCase()));
  const normalized = normalizeMetaToken(phrase);
  if (normalized.startsWith("piel ") || normalized.includes("contorno")) {
    return `para ${phrase}`;
  }
  const allAdjectives = parts.every((part) => SKIN_ADJECTIVES.has(normalizeMetaToken(part)));
  if (allAdjectives) return `para piel ${phrase}`;
  return `para piel con ${phrase}`;
}

function phrasesOverlap(a: string, b: string): boolean {
  const left = new Set(normalizeMetaToken(a).split(" ").filter((token) => token.length > 3));
  const right = normalizeMetaToken(b).split(" ").filter((token) => token.length > 3);
  return right.some((token) => left.has(token));
}

function clipMetaDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= META_DESCRIPTION_MAX) return clean;
  const sliced = clean.slice(0, META_DESCRIPTION_MAX - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const clipped = (lastSpace >= META_DESCRIPTION_MIN - 20 ? sliced.slice(0, lastSpace) : sliced)
    .replace(/[.,;:]+$/g, "")
    .trim();
  return `${clipped}.`;
}

export function productMetaDescription(product: StoreProduct): string {
  const name = product.name.replace(/\s+/g, " ").trim();
  const category = product.category?.replace(/\s+/g, " ").trim();
  const skin = skinAudiencePhrase(product.skinType);
  const categoryAlreadyInName =
    Boolean(category) && normalizeMetaToken(name).includes(normalizeMetaToken(category!));

  const categoryAddsInfo =
    Boolean(category) &&
    !categoryAlreadyInName &&
    !(skin && phrasesOverlap(category!, skin));
  const leadParts = uniquePhrases([name, categoryAddsInfo ? category : null]);
  let lead = leadParts[0] ?? name;
  if (leadParts[1]) {
    lead += `, ${leadParts[1]}`;
  }
  if (skin) lead += ` ${skin}`;
  lead = `${lead.replace(/[.,;:]+$/g, "")}.`;

  const closers = ["100% original.", "Envíos a toda Colombia."];
  const variants = [
    `${lead} Producto 100% original SKIN1004. Envíos a toda Colombia.`,
    `${lead} ${closers.join(" ")}`,
    `${name}. ${closers.join(" ")}`,
    `${name}. 100% original. Envíos a toda Colombia.`,
  ].map((text) => text.replace(/\s+/g, " ").trim());

  const inRange = variants.find(
    (text) => text.length >= META_DESCRIPTION_MIN && text.length <= META_DESCRIPTION_MAX
  );
  if (inRange) return inRange;

  const underMax = variants.find((text) => text.length <= META_DESCRIPTION_MAX);
  if (underMax) {
    if (underMax.length >= META_DESCRIPTION_MIN) return underMax;
    const padded = `${underMax} Enviado por DO DO I.`.replace(/\s+/g, " ").trim();
    if (padded.length <= META_DESCRIPTION_MAX) return padded;
    return underMax;
  }

  return clipMetaDescription(variants[variants.length - 1]);
}

export function publicPaymentMethods(methods: string[] | undefined): string[] {
  const filtered = (methods ?? []).filter((m) => m && !/env[ií]o/i.test(m));
  return filtered.length > 0 ? filtered : [...PUBLIC_PAYMENT_METHODS];
}

export function formatPaymentList(methods: string[]): string {
  if (methods.length === 0) return PUBLIC_PAYMENT_TEXT;
  if (methods.length === 1) return methods[0];
  return `${methods.slice(0, -1).join(", ")} y ${methods[methods.length - 1]}`;
}

export function safeFaqs(items: FaqItem[] | undefined): FaqItem[] {
  return (items ?? []).filter(
    (item) =>
      item.question?.trim() &&
      item.answer?.trim() &&
      !FORBIDDEN_CLAIM.test(item.question) &&
      !FORBIDDEN_CLAIM.test(item.answer)
  );
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function orgId() {
  return `${SITE_URL}/#organization`;
}

function websiteId() {
  return `${SITE_URL}/#website`;
}

export function organizationJsonLd(content: SiteContent) {
  const instagram = content.general.instagramHandle.replace(/^@/, "");
  const payments = formatPaymentList(publicPaymentMethods(content.how_to_buy.paymentMethods));
  return {
    "@type": ["Organization", "OnlineStore"],
    "@id": orgId(),
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/logo.png"),
    image: absoluteUrl("/logo.png"),
    email: content.general.email,
    telephone: content.general.whatsappDisplay,
    description: DEFAULT_DESCRIPTION,
    areaServed: {
      "@type": "Country",
      name: "Colombia",
    },
    paymentAccepted: payments,
    currenciesAccepted: "COP",
    sameAs: [
      `https://www.instagram.com/${instagram}/`,
      `https://wa.me/${content.general.whatsappNumber.replace(/\D/g, "")}`,
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: content.general.whatsappDisplay,
        email: content.general.email,
        availableLanguage: ["es-CO", "Spanish"],
        areaServed: "CO",
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: SITE_LANG,
    publisher: { "@id": orgId() },
    description: DEFAULT_DESCRIPTION,
  };
}

export function faqJsonLd(items: FaqItem[]) {
  const faqs = safeFaqs(items);
  if (faqs.length === 0) return null;
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    url: `${SITE_URL}/#faq`,
    inLanguage: SITE_LANG,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function itemListJsonLd(products: StoreProduct[]) {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#tienda`,
    name: "Catálogo SKIN1004 de DO DO I",
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: productUrl(product),
      name: product.name,
    })),
  };
}

export function homeJsonLd(content: SiteContent, products: StoreProduct[]) {
  const graph: Record<string, unknown>[] = [
    organizationJsonLd(content),
    websiteJsonLd(),
    itemListJsonLd(products),
  ];
  const faq = faqJsonLd(content.faq.items);
  if (faq) graph.push(faq);
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function productJsonLd(product: StoreProduct, content: SiteContent) {
  const pricing = productPricing(product);
  const images = (product.images?.length ? product.images : [product.image])
    .filter(Boolean)
    .map(absoluteUrl);
  const soldOut = isSoldOut(product);
  const description =
    product.description?.trim() ||
    `${product.name}. ${product.category}. Producto 100% original SKIN1004. Enviado por DO DO I.`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(content),
      {
        "@type": "Product",
        "@id": `${productUrl(product)}#product`,
        name: product.name,
        description,
        image: images,
        sku: product.id,
        url: productUrl(product),
        brand: {
          "@type": "Brand",
          name: product.brand || "SKIN1004",
        },
        category: product.category,
        ...(product.volumeMl
          ? {
              size: /^\d+([.,]\d+)?$/.test(product.volumeMl.trim())
                ? `${product.volumeMl.trim()} ml`
                : product.volumeMl,
            }
          : {}),
        offers: {
          "@type": "Offer",
          url: productUrl(product),
          priceCurrency: "COP",
          price: String(pricing.effectivePrice),
          availability: soldOut
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: {
            "@type": "Organization",
            "@id": orgId(),
            name: SITE_NAME,
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "CO",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 2,
                maxValue: 5,
                unitCode: "DAY",
              },
            },
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Productos",
            item: `${SITE_URL}/#tienda`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.shortName,
            item: productUrl(product),
          },
        ],
      },
    ],
  };
}

export function buildLlmsTxt(content: SiteContent, products: StoreProduct[]): string {
  const payments = formatPaymentList(publicPaymentMethods(content.how_to_buy.paymentMethods));
  const instagram = content.general.instagramHandle.replace(/^@/, "");
  const faqs = safeFaqs(content.faq.items);

  const catalog = products
    .map((product) => {
      const pricing = productPricing(product);
      const availability = isSoldOut(product) ? "Agotado" : "Disponible";
      const price = pricing.hasDiscount
        ? `${formatCOP(pricing.effectivePrice)} (antes ${formatCOP(pricing.originalPrice)})`
        : formatCOP(pricing.effectivePrice);
      return `- [${product.name}](${productUrl(product)}): ${product.category}. ${price} COP. ${availability}. Producto 100% original SKIN1004. Enviado por DO DO I.`;
    })
    .join("\n");

  const faqBlock = faqs
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");

  return `# DO DO I

> Tienda colombiana de skincare coreano. Vende productos 100% originales SKIN1004, enviados por DO DO I, con asesoría personalizada por WhatsApp y envíos a toda Colombia.

Base URL: ${SITE_URL}/

DO DO I atiende a compradores en Colombia (es-CO). Los productos son 100% originales SKIN1004 y se envían por DO DO I. El pedido se coordina por WhatsApp.

Pagos: ${payments}.
Envíos: ${content.general.shippingText}.
Contacto: WhatsApp ${content.general.whatsappDisplay}, correo ${content.general.email}, Instagram @${instagram}.

## Catálogo

Productos visibles en la tienda, con precio actual en pesos colombianos y disponibilidad.

${catalog || "- El catálogo se actualiza en la tienda."}

## Páginas

- [Inicio](${SITE_URL}/): Tienda, rutina, preguntas frecuentes y contacto.
- [Preguntas frecuentes](${SITE_URL}/#faq): Originalidad, envíos, pagos y asesoría.
- [Cómo comprar](${SITE_URL}/#comprar): Pedido por WhatsApp, pagos y envíos.
- [Sitemap](${SITE_URL}/sitemap.xml): URLs indexables de la tienda.

## Preguntas frecuentes

${faqBlock || "Consulta las preguntas frecuentes en la página de inicio."}

## Contacto

- WhatsApp: ${content.general.whatsappDisplay} (https://wa.me/${content.general.whatsappNumber.replace(/\D/g, "")})
- Correo: ${content.general.email}
- Instagram: https://www.instagram.com/${instagram}/
`;
}
