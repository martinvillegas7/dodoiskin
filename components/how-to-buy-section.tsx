import { getWhatsAppLink } from "@/lib/products";

function WhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.56 4.19 1.61 6.01L4 29l8.13-1.57a12.02 12.02 0 0 0 3.9.65h.01C22.68 28.08 28 22.68 28 16.05 28 9.4 22.68 3 16.04 3Zm0 22.1h-.01c-1.2 0-2.37-.32-3.4-.93l-.24-.15-4.82.93.97-4.7-.16-.25a9.9 9.9 0 0 1-1.52-5.27c0-5.5 4.48-9.97 9.99-9.97 5.5 0 9.96 4.47 9.96 9.98 0 5.5-4.46 10.36-9.96 10.36Zm5.47-7.48c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const STEPS = [
  {
    num: "01",
    title: "Escríbenos por WhatsApp",
    desc: "Inicia una conversación con nuestro equipo.",
  },
  {
    num: "02",
    title: "Te ayudamos a elegir",
    desc: "Recomendaciones según tu tipo de piel.",
  },
  {
    num: "03",
    title: "Confirmas tu pedido",
    desc: "Datos de envío y forma de pago.",
  },
  {
    num: "04",
    title: "Recibes tu rutina",
    desc: "En cualquier ciudad de Colombia, en 2–5 días hábiles.",
  },
];

const PAYMENT_METHODS = [
  "Nequi",
  "Bancolombia",
  "Nu",
  "Bre-B",
  "Envíos 2–5 días hábiles",
];

export default function HowToBuySection() {
  const whatsAppUrl = getWhatsAppLink(
    "Hola DO DO I, quiero asesoría para mi rutina de skincare"
  );

  return (
    <section id="comprar" className="py-26 bg-dark text-[#E4E4E4] max-lg:py-17">
      <div className="wrap">
        <div className="grid grid-cols-[0.8fr_1.2fr] gap-20 items-start max-lg:grid-cols-1 max-lg:gap-10">
          {/* Left Column */}
          <div>
            <span className="eyebrow !text-[#BFBFBF]">Cómo comprar</span>
            <h2 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 mb-4.5 text-white">
              Comprar es tan fácil como escribir.
            </h2>
            <p className="text-[#CFDAD4]">
              Sin carrito ni formularios. Hablas con nuestro equipo, eliges y
              listo.
            </p>

            {/* Payment Methods */}
            <div className="flex flex-wrap gap-2.5 mt-7.5 mb-8.5">
              {PAYMENT_METHODS.map((method) => (
                <span
                  key={method}
                  className="border border-white/35 rounded-full py-2 px-4 text-[13.5px] font-semibold"
                >
                  {method}
                </span>
              ))}
            </div>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Iniciar chat en WhatsApp
            </a>
          </div>

          {/* Right Column - Steps */}
          <ol className="list-none">
            {STEPS.map((step, idx) => (
              <li
                key={step.num}
                className={`grid grid-cols-[64px_1fr] gap-5 py-6 border-t border-white/[0.18] ${
                  idx === STEPS.length - 1 ? "border-b border-white/[0.18]" : ""
                }`}
              >
                <span className="font-serif text-[34px] text-[#BFBFBF] leading-none">
                  {step.num}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-white mb-0.5">
                    {step.title}
                  </h3>
                  <p className="text-[15px] text-[#CFDAD4]">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
