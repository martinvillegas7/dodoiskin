import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

export default function AboutSection() {
  return (
    <section id="sobre" className="py-16 md:py-24 px-4 md:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                <Image
                  src="/filosofia1.jpg"
                  alt="Rutina de skincare"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                <Image
                  src="/filosofia2.png"
                  alt="Productos SKIN1004"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Sobre nosotros
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground leading-tight">
              Belleza consciente con productos originales
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                En DO DO I somos distribuidores oficiales de SKIN1004 en Colombia. 
                Traemos lo mejor del skincare coreano directamente del fabricante, 
                garantizando productos 100% auténticos.
              </p>
              <p>
                Creemos que cada piel es única. Por eso ofrecemos asesoría personalizada 
                por WhatsApp para ayudarte a encontrar la rutina perfecta según tu tipo 
                de piel y objetivos.
              </p>
            </div>

            {/* Benefits List */}
            <ul className="space-y-3 py-4">
              {[
                "Distribuidores oficiales SKIN1004",
                "Productos 100% originales con garantía",
                "Asesoría personalizada gratuita",
                "Envíos a todo Colombia",
                "Devoluciones en 15 días",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-foreground">
                  <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center bg-primary/10 text-primary rounded-full text-xs font-bold">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("Hola, me gustaría recibir asesoría sobre mi rutina")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Pedir asesoría gratuita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
