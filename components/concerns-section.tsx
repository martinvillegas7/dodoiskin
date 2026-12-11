import Link from "next/link";
import { getWhatsAppLink } from "@/lib/products";

const CONCERNS = [
  {
    num: "01",
    title: "Piel sensible y deshidratada",
    desc: "Limpieza suave para empezar tu rutina con calma.",
    product: "Light Cleansing Oil",
  },
  {
    num: "02",
    title: "Imperfecciones",
    desc: "Foam con BHA y tónico purificante para pieles con imperfecciones.",
    product: "BHA Foam · Purifying Toner",
  },
  {
    num: "03",
    title: "Poros",
    desc: "Tónico clarificante y mascarilla de arcilla en stick.",
    product: "Clear Toner · Clay Stick Mask",
  },
  {
    num: "04",
    title: "Contorno de ojos",
    desc: "Crema con bakuchiol para el contorno de ojos.",
    product: "Probio-Cica Eye Cream",
  },
];

export default function ConcernsSection() {
  const adviceWhatsApp = getWhatsAppLink(
    "Hola DO DO I, no sé cuál es mi tipo de piel y quiero asesoría"
  );

  return (
    <section id="piel" className="py-26 max-lg:py-17">
      <div className="wrap">
        {/* Section Header */}
        <div className="flex justify-between items-end gap-10 mb-13 max-lg:flex-col max-lg:items-start max-lg:gap-3.5 max-lg:mb-9">
          <div>
            <span className="eyebrow">Compra por necesidad</span>
            <h2 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 max-w-[640px]">
              ¿Qué le pide hoy tu piel?
            </h2>
          </div>
          <p className="max-w-[400px] text-muted-foreground">
            Elige lo que más te preocupa y te mostramos por dónde empezar. Si no
            estás segura, te asesoramos.
          </p>
        </div>

        {/* Concerns Grid */}
        <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-lg:gap-3.5 max-sm:grid-cols-1">
          {CONCERNS.map((concern) => (
            <Link
              key={concern.num}
              href="/#tienda"
              className="group bg-sand rounded-3xl p-7 pb-6.5 flex flex-col min-h-[300px] transition-all duration-250 border border-transparent hover:bg-sand-light hover:border-stone hover:-translate-y-1 max-lg:min-h-[240px] max-lg:p-5"
            >
              <span className="font-serif italic text-taupe text-[15px]">
                {concern.num}
              </span>
              <h3 className="font-serif text-[27px] mt-3 mb-2.5 max-lg:text-[22px]">
                {concern.title}
              </h3>
              <p className="text-muted-foreground text-[14.5px] mb-auto">
                {concern.desc}
              </p>
              <div className="mt-6 pt-4 border-t border-stone flex justify-between items-center font-bold text-sm text-taupe max-lg:text-[12.5px] max-lg:gap-2">
                <span>{concern.product}</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Advice Banner */}
        <div className="mt-5 bg-foreground text-[#EDE6DA] rounded-3xl py-7 px-9 flex justify-between items-center gap-6 max-lg:flex-col max-lg:items-start max-lg:p-6.5">
          <div>
            <h3 className="font-serif text-[26px] text-white">
              ¿No sabes cuál es tu tipo de piel?
            </h3>
            <p className="text-[#B9B6B0] text-[15px] mt-1">
              Sensible, grasa, mixta o seca: cuéntanos y armamos tu rutina
              contigo.
            </p>
          </div>
          <a
            href={adviceWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-white whitespace-nowrap"
          >
            Pedir asesoría
          </a>
        </div>
      </div>
    </section>
  );
}
