export default function TrustStrip() {
  const items = [
    { title: "Distribuidor oficial", desc: "Productos SKIN1004 originales" },
    { title: "Envíos a toda Colombia", desc: "2–5 días hábiles" },
    { title: "Asesoría personalizada", desc: "Según tu tipo de piel" },
    {
      title: "Devolución en 15 días",
      desc: "Pago por Nequi, Daviplata o transferencia",
    },
  ];

  return (
    <div className="bg-sand text-muted-foreground border-y border-stone">
      <div className="wrap">
        <div className="grid grid-cols-4 max-lg:grid-cols-2">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`py-6 px-6 text-sm leading-[1.4] max-lg:py-5 max-lg:px-4 ${
                idx > 0 ? "border-l border-stone max-lg:border-l-0" : ""
              } ${idx % 2 === 1 ? "max-lg:border-l max-lg:border-stone" : ""} ${
                idx >= 2 ? "max-lg:border-t max-lg:border-stone" : ""
              } ${idx === 0 ? "max-lg:pl-0" : ""}`}
            >
              <span className="block font-serif font-normal text-xl text-foreground mb-0.5">
                {item.title}
              </span>
              {item.desc}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
