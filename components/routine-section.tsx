import Image from "next/image";
import Link from "next/link";
import { products, RoutineStep } from "@/lib/products";

interface RoutineStepInfo {
  step: RoutineStep;
  number: string;
  title: string;
  description: string;
}

const routineSteps: RoutineStepInfo[] = [
  {
    step: "limpiar",
    number: "01",
    title: "Limpiar",
    description: "Elimina impurezas y prepara tu piel",
  },
  {
    step: "tonificar",
    number: "02",
    title: "Tonificar",
    description: "Equilibra y prepara para tratamientos",
  },
  {
    step: "contorno",
    number: "03",
    title: "Contorno",
    description: "Cuida la delicada zona de los ojos",
  },
  {
    step: "mascarilla",
    number: "04",
    title: "Tratar",
    description: "Tratamientos intensivos semanales",
  },
];

export default function RoutineSection() {
  return (
    <section id="rutina" className="py-16 md:py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
            Tu rutina paso a paso
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Descubre cómo construir una rutina de skincare efectiva con productos SKIN1004
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {routineSteps.map((stepInfo) => {
            const stepProducts = products.filter(
              (p) => p.routineStep === stepInfo.step
            );
            const featuredProduct = stepProducts[0];

            return (
              <div
                key={stepInfo.step}
                className="bg-card rounded-xl overflow-hidden border border-border"
              >
                {/* Step Header */}
                <div className="p-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-serif text-primary/30 font-medium">
                      {stepInfo.number}
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {stepInfo.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {stepInfo.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Featured Product */}
                {featuredProduct ? (
                  <Link
                    href={`/productos/${featuredProduct.id}`}
                    className="block p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="relative aspect-square rounded-lg overflow-hidden bg-muted mb-3">
                      <Image
                        src={featuredProduct.image}
                        alt={featuredProduct.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                    <p className="text-sm font-medium text-foreground line-clamp-2 mb-1">
                      {featuredProduct.name}
                    </p>
                    <p className="text-sm font-semibold text-primary">
                      {featuredProduct.price}
                    </p>
                  </Link>
                ) : (
                  <div className="p-4 text-center text-muted-foreground text-sm">
                    Próximamente
                  </div>
                )}

                {/* More Products Link */}
                {stepProducts.length > 1 && (
                  <div className="px-4 pb-4">
                    <Link
                      href="/#productos"
                      className="text-xs text-primary hover:underline"
                    >
                      Ver más productos →
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
