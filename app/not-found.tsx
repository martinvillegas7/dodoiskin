import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="contenido" tabIndex={-1} className="min-h-screen bg-background flex items-center">
      <div className="wrap py-20">
        <p className="eyebrow">DO DO I</p>
        <h1 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 mb-4">
          Página no encontrada
        </h1>
        <p className="text-muted-foreground max-w-[520px] mb-8">
          El enlace no existe o el producto ya no está visible. Vuelve a la tienda
          para ver el catálogo de SKIN1004.
        </p>
        <Link href="/" className="btn btn-cta">
          Ir a la tienda
        </Link>
      </div>
    </main>
  );
}
