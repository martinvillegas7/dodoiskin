import Image from "next/image";
import Link from "next/link";
import { getWhatsAppLink, getProductWhatsAppLink } from "@/lib/products";
import { getProducts, getSiteContent, formatCOP, isSoldOut } from "@/lib/store-data";
import { canOptimizeImage } from "@/lib/format";
import { productPricing } from "@/lib/types";
import { productImageAlt, productPath } from "@/lib/seo";

export default async function ProductsSection() {
  const [products, { general }] = await Promise.all([
    getProducts(),
    getSiteContent(),
  ]);
  const kitsWhatsApp = getWhatsAppLink(
    "Hola DO DO I, quiero info de los kits de inicio",
    general.whatsappNumber
  );

  return (
    <section
      id="tienda"
      className="py-26 bg-sand border-y border-stone max-lg:py-17"
    >
      <div className="wrap">
        {/* Section Header */}
        <div className="flex justify-between items-end gap-10 mb-13 max-lg:flex-col max-lg:items-start max-lg:gap-3.5 max-lg:mb-9">
          <div>
            <span className="eyebrow">Nuestros favoritos de SKIN1004</span>
            <h2 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 max-w-[640px]">
              Productos cuidadosamente seleccionados
            </h2>
          </div>
          <p className="max-w-[400px] text-muted-foreground">
            Precios en pesos colombianos. Todo el pedido se coordina por
            WhatsApp.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-3 gap-x-7 gap-y-10 max-lg:grid-cols-2 max-lg:gap-x-3.5 max-lg:gap-y-7">
          {products.map((product) => {
            const soldOut = isSoldOut(product);
            const { effectivePrice, originalPrice, hasDiscount, badgeLabel } = productPricing(product);
            return (
            <article key={product.id} className="group">
              {/* Product Image */}
              <Link
                href={productPath(product)}
                className="block relative aspect-[1/1.1] rounded-[22px] overflow-hidden bg-sand-light"
              >
                <Image
                  src={product.image}
                  alt={productImageAlt(product)}
                  fill
                  className="object-cover transition-transform duration-600 group-hover:scale-[1.04]"
                  sizes="(max-width: 980px) 50vw, 33vw"
                  unoptimized={!canOptimizeImage(product.image)}
                />
                {soldOut && (
                  <span className="absolute right-3.5 top-3.5 bg-charcoal text-white text-[11.5px] font-bold py-1.5 px-3 rounded-full tracking-[0.02em] max-lg:text-[10px] max-lg:right-2 max-lg:top-2 max-lg:py-1 max-lg:px-2">
                    Agotado
                  </span>
                )}
                {hasDiscount && badgeLabel && !soldOut && (
                  <span className="absolute left-3.5 bottom-3.5 bg-charcoal text-white text-[11.5px] font-bold py-1.5 px-3 rounded-full tracking-[0.02em] shadow-sm max-lg:text-[10px] max-lg:left-2 max-lg:bottom-2 max-lg:py-1 max-lg:px-2">
                    {badgeLabel}
                  </span>
                )}
                {product.tag && (
                  <span className="absolute left-3.5 top-3.5 bg-white/95 text-[11.5px] font-bold py-1.5 px-3 rounded-full tracking-[0.02em] max-lg:text-[10px] max-lg:left-2 max-lg:top-2 max-lg:py-1 max-lg:px-2">
                    {product.tag}
                  </span>
                )}
              </Link>

              {/* Product Info */}
              <div className="mt-5 max-lg:mt-4">
                <span className="text-xs tracking-[0.14em] uppercase text-taupe font-bold">
                  {product.category}
                </span>
                <Link href={productPath(product)}>
                  <h3 className="font-serif text-[21px] mt-1.5 mb-1 leading-[1.25] hover:text-taupe transition-colors max-lg:text-[17px]">
                    {product.shortName}
                  </h3>
                </Link>
                <p className="text-[13px] text-muted-foreground">
                  {product.brand} · {product.line}
                </p>
              </div>

              {/* Price and CTA */}
              <div className="flex justify-between items-center mt-4 max-lg:flex-col max-lg:items-start max-lg:gap-2">
                <span className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-serif text-[26px] max-lg:text-[21px]">
                    {formatCOP(effectivePrice)}
                  </span>
                  {hasDiscount && (
                    <span className="text-[14px] text-taupe line-through max-lg:text-[12.5px]">
                      {formatCOP(originalPrice)}
                    </span>
                  )}
                </span>
                <a
                  href={getProductWhatsAppLink(product, 1, general.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] font-bold text-taupe border-b-[1.5px] border-taupe pb-[1px] hover:text-foreground hover:border-foreground transition-colors"
                >
                  {soldOut ? "Consultar disponibilidad" : "Pedir por WhatsApp"}
                </a>
              </div>
            </article>
            );
          })}
        </div>

        {/* Kits Banner */}
        <div className="mt-14 border-[1.5px] border-dashed border-dash bg-sand-light rounded-3xl py-7 px-9 flex justify-between items-center gap-6 max-lg:flex-col max-lg:items-start max-lg:p-6.5">
          <div>
            <h3 className="font-serif text-[26px]">Kits de inicio disponibles</h3>
            <p className="text-muted-foreground mt-1">
              Empieza tu rutina con confianza. Pregúntanos por WhatsApp qué kit
              va con tu piel.
            </p>
          </div>
          <a
            href={kitsWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cta whitespace-nowrap"
          >
            Consultar kits
          </a>
        </div>
      </div>
    </section>
  );
}
