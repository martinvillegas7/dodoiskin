const STEPS = [
  {
    num: 1,
    title: "Limpia",
    desc: "Empieza retirando el día, con aceite y foam.",
    products: ["Light Cleansing Oil", "Tea-Trica BHA Foam"],
  },
  {
    num: 2,
    title: "Tonifica",
    desc: "Prepara la piel según lo que ella necesita.",
    products: ["Tea-Trica Purifying Toner", "Poremizing Clear Toner"],
  },
  {
    num: 3,
    title: "Trata",
    desc: "Un paso extra cuando tu piel lo pide.",
    products: ["Poremizing Quick Clay Stick Mask"],
  },
  {
    num: 4,
    title: "Cuida los ojos",
    desc: "Cierra tu rutina con el contorno de ojos.",
    products: ["Probio-Cica Bakuchiol Eye Cream"],
  },
];

export default function RoutineSection() {
  return (
    <section id="rutina" className="py-26 bg-white max-lg:py-17">
      <div className="wrap">
        {/* Section Header */}
        <div className="flex justify-between items-end gap-10 mb-13 max-lg:flex-col max-lg:items-start max-lg:gap-3.5 max-lg:mb-9">
          <div>
            <span className="eyebrow">Rutina por pasos</span>
            <h2 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 max-w-[640px]">
              Una rutina simple, paso a paso
            </h2>
          </div>
          <p className="max-w-[400px] text-muted-foreground">
            Un orden de referencia para empezar. Tu asesora lo ajusta a tu piel.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-4 gap-0 relative max-lg:grid-cols-2 max-lg:gap-y-9 max-sm:grid-cols-1">
          {STEPS.map((step, idx) => (
            <div
              key={step.num}
              className={`pr-7 relative max-lg:pr-0 max-sm:grid max-sm:grid-cols-[64px_1fr] max-sm:gap-x-4.5`}
            >
              {/* Number Circle */}
              <div className="w-16 h-16 rounded-full bg-white border border-foreground flex items-center justify-center font-serif text-[26px] relative z-10 max-sm:row-span-3">
                {step.num}
              </div>

              {/* Connector Line (not on last item) */}
              {idx < STEPS.length - 1 && (
                <div
                  className={`hidden lg:block absolute left-16 right-0 top-8 border-t-[1.5px] border-dashed border-dash ${
                    idx === 1 ? "max-lg:hidden" : ""
                  }`}
                />
              )}

              {/* Content */}
              <h3 className="font-serif text-[25px] mt-6.5 mb-2 max-sm:mt-0 max-sm:mb-1.5">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-[15px]">{step.desc}</p>
              <div className="mt-4 text-[13px] text-taupe font-bold leading-[1.5] max-sm:mt-2">
                {step.products.map((p, i) => (
                  <span key={p}>
                    {p}
                    {i < step.products.length - 1 && <br />}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-11 py-4.5 px-6 border-l-[3px] border-dash bg-sand rounded-r-[14px] max-w-[700px] text-sm text-muted-foreground">
          Esta es una guía general de orden. La rutina final se define contigo
          por WhatsApp según tu tipo de piel.
        </div>
      </div>
    </section>
  );
}
