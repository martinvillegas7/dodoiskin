import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-block px-4 py-1.5 bg-secondary/50 rounded-full text-sm font-medium text-foreground">
              Distribuidores oficiales SKIN1004
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-foreground leading-tight">
              Skincare coreano original, con asesoría según tu piel
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Productos SKIN1004 auténticos, envíos a todo Colombia y asesoría personalizada para descubrir tu rutina ideal.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Link
                href="/#productos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-full font-medium text-base hover:bg-primary/90 transition-colors"
              >
                Ver productos
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("Hola, quiero asesoría para mi rutina de skincare")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border-2 border-foreground text-foreground rounded-full font-medium text-base hover:bg-foreground hover:text-background transition-colors"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Asesoría gratis
              </a>
            </div>
          </div>

          {/* Right - Product Image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
              {/* Background decorative element */}
              <div className="absolute inset-4 bg-secondary/30 rounded-3xl -rotate-3" />
              
              {/* Main image container */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
                <Image
                  src="/skin1004-original.webp"
                  alt="Productos SKIN1004 originales"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
