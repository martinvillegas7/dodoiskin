import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";

export default function ProductsSection() {
  return (
    <section
      id="productos"
      className="py-16 md:py-24 px-4 md:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
            Nuestros productos SKIN1004
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Productos cuidadosamente seleccionados, 100% originales y con toda la potencia de la centella asiática de Madagascar
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/productos/${product.id}`}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative aspect-square bg-muted overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {product.isNew && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    Nuevo
                  </span>
                )}
                {product.isBestSeller && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    Más vendido
                  </span>
                )}
              </div>

              {/* Product Info */}
              <div className="p-5 space-y-3">
                <p className="text-xs text-primary font-semibold uppercase tracking-wider">
                  {product.category}
                </p>
                <h3 className="font-medium text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                {product.shortDescription && (
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {product.shortDescription}
                  </p>
                )}

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xl font-semibold text-foreground">
                    {product.price}
                  </span>
                  <span className="text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
                    Ver detalles →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
