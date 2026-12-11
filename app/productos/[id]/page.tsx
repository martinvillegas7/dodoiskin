"use client";

import { useState, useRef } from "react";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  ChevronLeft, 
  ChevronRight, 
  MessageCircle, 
  Minus, 
  Plus, 
  Truck, 
  RefreshCw, 
  Shield 
} from "lucide-react";
import { products, getRelatedProducts, SITE_CONFIG, Product } from "@/lib/products";
import Header from "@/components/header";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";

function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === parseInt(id));
}

export default function ProductDetailPage() {
  const params = useParams();
  const product = getProduct(params.id as string);

  if (!product) {
    notFound();
  }

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const relatedProducts = getRelatedProducts(product, 3);
  const productImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const whatsappMessage = `Hola, me interesa el producto:\n\n📦 ${product.name}\n💰 ${product.price}\n🔢 Cantidad: ${quantity}\n\n¿Está disponible?`;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-8 md:py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-muted-foreground" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#productos" className="hover:text-foreground transition-colors">
                  Productos
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground truncate max-w-[200px]">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
                <div
                  ref={imageRef}
                  className="relative w-full h-full cursor-zoom-in"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setIsZooming(true)}
                  onMouseLeave={() => setIsZooming(false)}
                >
                  <div
                    className="relative w-full h-full"
                    style={{
                      transform: isZooming ? "scale(1.5)" : "scale(1)",
                      transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                      transition: "transform 0.1s ease-out",
                    }}
                  >
                    <Image
                      src={productImages[selectedImageIndex]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Navigation Arrows */}
                {productImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background text-foreground p-2 rounded-full shadow-lg transition-colors"
                      aria-label="Imagen anterior"
                    >
                      <ChevronLeft size={20} aria-hidden="true" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background text-foreground p-2 rounded-full shadow-lg transition-colors"
                      aria-label="Imagen siguiente"
                    >
                      <ChevronRight size={20} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Images */}
              {productImages.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {productImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative aspect-square rounded-lg overflow-hidden bg-muted transition-all ${
                        selectedImageIndex === idx
                          ? "ring-2 ring-primary"
                          : "opacity-60 hover:opacity-100"
                      }`}
                      aria-label={`Ver imagen ${idx + 1}`}
                      aria-current={selectedImageIndex === idx ? "true" : undefined}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} - Vista ${idx + 1}`}
                        fill
                        className="object-cover"
                        sizes="100px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category */}
              <p className="text-sm text-primary font-semibold uppercase tracking-wider">
                {product.category}
              </p>

              {/* Name */}
              <h1 className="text-2xl md:text-3xl font-serif font-medium text-foreground leading-tight">
                {product.name}
              </h1>

              {/* Price */}
              <div className="text-3xl font-semibold text-foreground">
                {product.price}
              </div>

              {/* Short Description */}
              {product.shortDescription && (
                <p className="text-muted-foreground leading-relaxed">
                  {product.shortDescription}
                </p>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground">Cantidad:</span>
                <div className="flex items-center border border-border rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-muted rounded-l-full transition-colors"
                    aria-label="Reducir cantidad"
                  >
                    <Minus size={18} aria-hidden="true" />
                  </button>
                  <span className="px-4 py-2 font-medium min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-muted rounded-r-full transition-colors"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* CTA Button */}
              <a
                href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg hover:bg-primary/90 transition-colors"
              >
                <MessageCircle size={22} aria-hidden="true" />
                Pedir por WhatsApp
              </a>

              {/* Trust badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-t border-b border-border">
                <div className="flex items-center gap-3">
                  <Truck size={20} className="text-primary flex-shrink-0" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-medium text-foreground">Envío nacional</p>
                    <p className="text-muted-foreground">2-5 días hábiles</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RefreshCw size={20} className="text-primary flex-shrink-0" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-medium text-foreground">Devoluciones</p>
                    <p className="text-muted-foreground">15 días</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield size={20} className="text-primary flex-shrink-0" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-medium text-foreground">100% Original</p>
                    <p className="text-muted-foreground">Garantizado</p>
                  </div>
                </div>
              </div>

              {/* Product Details Sections */}
              <div className="space-y-6 pt-4">
                {/* Description */}
                {product.description && (
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-2">
                      Descripción
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                )}

                {/* Benefits */}
                {product.benefits && product.benefits.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-2">
                      Beneficios
                    </h2>
                    <ul className="space-y-2">
                      {product.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary mt-1">•</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Key Ingredients */}
                {product.keyIngredients && product.keyIngredients.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-2">
                      Ingredientes clave
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {product.keyIngredients.map((ingredient, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-muted rounded-full text-sm text-foreground"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* How to Use */}
                {product.howToUse && (
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-2">
                      Cómo usar
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.howToUse}
                    </p>
                  </div>
                )}

                {/* Volume & Skin Type */}
                {(product.volumeMl || product.skinTypes) && (
                  <div className="flex flex-wrap gap-4 text-sm">
                    {product.volumeMl && (
                      <div className="px-4 py-2 bg-muted rounded-lg">
                        <span className="text-muted-foreground">Contenido:</span>{" "}
                        <span className="font-medium text-foreground">{product.volumeMl}ml</span>
                      </div>
                    )}
                    {product.skinTypes && (
                      <div className="px-4 py-2 bg-muted rounded-lg">
                        <span className="text-muted-foreground">Tipo de piel:</span>{" "}
                        <span className="font-medium text-foreground capitalize">
                          {product.skinTypes.join(", ")}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="pt-12 border-t border-border">
              <h2 className="text-2xl md:text-3xl font-serif font-medium text-foreground mb-8">
                Productos relacionados
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    href={`/productos/${relatedProduct.id}`}
                    className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                  >
                    <div className="relative aspect-square bg-muted">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <p className="text-xs text-primary font-semibold uppercase tracking-wider">
                        {relatedProduct.category}
                      </p>
                      <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-lg font-semibold text-foreground">
                        {relatedProduct.price}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
