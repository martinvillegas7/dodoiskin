import { formatCOP, isSoldOut } from "@/lib/format";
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

export function productPath(product: Pick<StoreProduct, "id">): string {
  return `/productos/${product.id}`;
}

export function productUrl(product: Pick<StoreProduct, "id">): string {
  return absoluteUrl(productPath(product));
}

export function productImageAlt(
  product: Pick<StoreProduct, "name" | "category">,
  view?: number
): string {
  const base = `${product.name}, ${product.category} SKIN1004`;
  return view ? `${base}, foto ${view}` : base;
}

export function productMetaDescription(product: StoreProduct): string {
  const pricing = productPricing(product);
  const price = formatCOP(pricing.effectivePrice);
  const availability = isSoldOut(product) ? "Agotado por ahora" : "Disponible";
  const detail = [product.category, product.tag, product.skinType]
    .filter(Boolean)
    .join(". ");
  const text = `${product.name}. ${detail ? `${detail}. ` : ""}${price}. ${availability}. Producto 100% original SKIN1004. Enviado por DO DO I. Compra por WhatsApp.`;
  return text.replace(/\s+/g, " ").trim();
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
