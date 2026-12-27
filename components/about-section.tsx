import Image from "next/image";
import { getWhatsAppLink } from "@/lib/products";

const FEATURES = [
  "Productos 100% originales SKIN1004",
  "Asesoría personalizada según tu tipo de piel",
  "Envíos a nivel nacional, rápidos y seguros",
];

export default function AboutSection() {
  const whatsAppUrl = getWhatsAppLink(
    "Hola DO DO I, quiero asesoría para mi rutina de skincare"
  );

  return (
    <section id="nosotros" className="py-26 bg-white max-lg:py-17">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-20 items-center max-lg:grid-cols-1 max-lg:gap-10">
          {/* Left - Images */}
          <div className="relative h-[640px] max-lg:h-[440px]">
            {/* Main Image */}
            <div className="absolute left-0 top-0 w-[68%] h-[80%] rounded-[28px] overflow-hidden">
              <Image
                src="/toda-piel.jpg"
                alt="Selección de skincare coreano SKIN1004 para todo tipo de piel"
                fill
                className="object-cover"
                sizes="(max-width: 980px) 60vw, 35vw"
              />
            </div>

            {/* Overlay Image */}
            <div className="absolute right-0 bottom-0 w-[48%] h-[52%] rounded-[28px] overflow-hidden border-8 border-white">
              <Image
                src="/filosofia2.png"
                alt="Filosofía de cuidado de la piel de DO DO I"
                fill
                className="object-cover"
                sizes="(max-width: 980px) 40vw, 25vw"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <span className="eyebrow">Sobre DO DO I</span>
            <h2 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 mb-6">
              Skincare coreano original, con acompañamiento real.
            </h2>

            <p className="text-muted-foreground text-[16.5px] mb-4.5">
              Somos una marca enfocada en traer skincare coreano original y de
              calidad a Colombia. Creemos que la belleza verdadera viene del
              cuidado consistente y los ingredientes adecuados.
            </p>

            <p className="text-muted-foreground text-[16.5px] mb-6.5">
              Priorizamos ingredientes suaves pero efectivos, rutinas
              sostenibles y un enfoque en el cuidado a largo plazo.
            </p>

            {/* Features List */}
            <ul className="list-none space-y-3.5 mb-8.5">
              {FEATURES.map((feature, idx) => (
                <li key={idx} className="flex gap-3.5 items-start font-semibold">
                  <span className="flex-none w-6.5 h-6.5 rounded-full bg-sand-light border border-stone flex items-center justify-center text-foreground text-[13px] mt-0.5">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cta"
            >
              Hablar con una asesora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
