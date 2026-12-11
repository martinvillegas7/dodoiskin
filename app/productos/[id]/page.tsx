import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  products,
  getProductById,
  getRelatedProducts,
  getProductWhatsAppLink,
  getWhatsAppLink,
  Product,
} from "@/lib/products";
import Header from "@/components/header";
import Footer from "@/components/footer";
import WhatsAppFloat from "@/components/whatsapp-float";
import ProductGallery from "@/components/product-gallery";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Producto no encontrado",
    };
  }

  return {
    title: `${product.shortName} ${product.priceFormatted}`,
    description: `${product.name} - ${product.category}. ${product.tag || ""} Distribuidor oficial SKIN1004 en Colombia. Compra por WhatsApp.`,
    openGraph: {
      title: `${product.shortName} | DO DO I`,
      description: `${product.name} - ${product.priceFormatted}. Distribuidor oficial SKIN1004 en Colombia.`,
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.shortName} | DO DO I`,
      description: `${product.name} - ${product.priceFormatted}`,
      images: [product.image],
    },
    alternates: {
      canonical: `https://www.dodoiskin.com/productos/${product.id}`,
    },
  };
}

function ProductInfo({ product }: { product: Product }) {
  return (
    <div className="space-y-6">
      {/* Category */}
      <span className="eyebrow">{product.category}</span>

      {/* Name */}
      <h1 className="font-serif text-[clamp(28px,4vw,42px)] leading-[1.1]">
        {product.name}
      </h1>

      {/* Price */}
      <div className="font-serif text-[32px]">{product.priceFormatted}</div>

      {/* Tag */}
      {product.tag && (
        <p className="text-muted-foreground text-[15px]">{product.tag}</p>
      )}

      {/* Description */}
      {product.description && (
        <div className="pt-2">
          <h2 className="font-semibold text-foreground mb-2">Descripción</h2>
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        </div>
      )}

      {/* Benefits */}
      {product.benefits && product.benefits.length > 0 && (
        <div className="pt-2">
          <h2 className="font-semibold text-foreground mb-2">Beneficios</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            {product.benefits.map((benefit, idx) => (
              <li key={idx}>{benefit}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Key Ingredients */}
      {product.keyIngredients && product.keyIngredients.length > 0 && (
        <div className="pt-2">
          <h2 className="font-semibold text-foreground mb-2">
            Ingredientes clave
          </h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            {product.keyIngredients.map((ingredient, idx) => (
              <li key={idx}>{ingredient}</li>
            ))}
          </ul>
        </div>
      )}

      {/* How to Use */}
      {product.howToUse && (
        <div className="pt-2">
          <h2 className="font-semibold text-foreground mb-2">Modo de uso</h2>
          <p className="text-muted-foreground leading-relaxed">
            {product.howToUse}
          </p>
        </div>
      )}

      {/* Volume */}
      {product.volumeMl && (
        <div className="pt-2">
          <h2 className="font-semibold text-foreground mb-2">Contenido</h2>
          <p className="text-muted-foreground">{product.volumeMl} ml</p>
        </div>
      )}

      {/* Skin Type */}
      {product.skinType && product.skinType.length > 0 && (
        <div className="pt-2">
          <h2 className="font-semibold text-foreground mb-2">Tipo de piel</h2>
          <p className="text-muted-foreground capitalize">
            {product.skinType.join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
}: {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-semibold">Cantidad:</span>
      <div className="flex items-center border border-stone rounded-full">
        <button
          onClick={onDecrease}
          disabled={quantity <= 1}
          className="w-10 h-10 flex items-center justify-center text-lg font-semibold disabled:opacity-40 hover:bg-sand transition-colors rounded-l-full"
          aria-label="Disminuir cantidad"
        >
          −
        </button>
        <span className="w-10 text-center font-semibold">{quantity}</span>
        <button
          onClick={onIncrease}
          className="w-10 h-10 flex items-center justify-center text-lg font-semibold hover:bg-sand transition-colors rounded-r-full"
          aria-label="Aumentar cantidad"
        >
          +
        </button>
      </div>
    </div>
  );
}

function ShippingInfo() {
  return (
    <div className="bg-sand rounded-2xl p-5 space-y-3 text-sm">
      <h3 className="font-semibold text-foreground">Envío y devoluciones</h3>
      <ul className="space-y-2 text-muted-foreground">
        <li className="flex items-start gap-2">
          <span className="text-taupe">✓</span>
          Envíos a toda Colombia en 2–5 días hábiles
        </li>
        <li className="flex items-start gap-2">
          <span className="text-taupe">✓</span>
          Devolución en 15 días si el producto no cumple expectativas
        </li>
        <li className="flex items-start gap-2">
          <span className="text-taupe">✓</span>
          Pagos: transferencia, Nequi, Daviplata
        </li>
        <li className="flex items-start gap-2">
          <span className="text-taupe">✓</span>
          100% original, distribuidores oficiales SKIN1004
        </li>
      </ul>
    </div>
  );
}

function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="mt-20 pt-16 border-t border-stone">
      <h2 className="font-serif text-[28px] mb-8">También te puede interesar</h2>
      <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/productos/${product.id}`}
            className="group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-sand-light mb-4">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
              />
            </div>
            <span className="text-xs tracking-[0.14em] uppercase text-taupe font-bold">
              {product.category}
            </span>
            <h3 className="font-serif text-lg mt-1 group-hover:text-taupe transition-colors">
              {product.shortName}
            </h3>
            <p className="font-serif text-xl mt-2">{product.priceFormatted}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 3);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 max-lg:py-8">
        <div className="wrap">
          {/* Breadcrumb */}
          <nav
            className="mb-8 text-sm text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-foreground transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/#tienda"
                  className="hover:text-foreground transition-colors"
                >
                  Productos
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground truncate max-w-[200px]">
                {product.shortName}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-2 gap-12 mb-16 max-lg:grid-cols-1 max-lg:gap-8">
            {/* Product Gallery */}
            <ProductGallery product={product} />

            {/* Product Details */}
            <div className="space-y-8 max-lg:mt-4">
              <ProductInfo product={product} />

              {/* Quantity + CTA */}
              <ProductActions product={product} />

              {/* Shipping Info */}
              <ShippingInfo />
            </div>
          </div>

          {/* Related Products */}
          <RelatedProducts products={relatedProducts} />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function ProductActions({ product }: { product: Product }) {
  return <ProductActionsClient product={product} />;
}

import ProductActionsClient from "@/components/product-actions-client";
