"use client";

import { useState } from "react";
import { getWhatsAppLink } from "@/lib/products";

const FAQS = [
  {
    question: "¿Los productos son 100% originales?",
    answer:
      "Sí, somos distribuidores oficiales de SKIN1004. Todos nuestros productos llegan directamente del fabricante y cuentan con garantía de autenticidad.",
  },
  {
    question: "¿Hacen envíos a todo el país?",
    answer:
      "Sí, realizamos envíos a toda Colombia. Los tiempos varían según tu ubicación, generalmente de 2-5 días hábiles.",
  },
  {
    question: "¿Me ayudan a armar una rutina según mi tipo de piel?",
    answer:
      "Sí. Escríbenos por WhatsApp, cuéntanos cómo es tu piel y te ayudamos a elegir los productos que mejor te funcionan.",
  },
  {
    question: "¿Cómo pago mi pedido?",
    answer:
      "Aceptamos transferencia bancaria, Nequi, Daviplata y otros métodos. Todo se coordina por WhatsApp con seguridad.",
  },
  {
    question: "¿Puedo devolver un producto?",
    answer:
      "Sí, contamos con política de devolución en los primeros 15 días si el producto no cumple con tus expectativas.",
  },
  {
    question: "¿Ofrecen muestras o kits de inicio?",
    answer:
      "Sí, disponemos de kits especiales para que comiences tu rutina con confianza. Consúltanos por WhatsApp.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const whatsAppUrl = getWhatsAppLink(
    "Hola DO DO I, quiero asesoría para mi rutina de skincare"
  );

  return (
    <section id="faq" className="py-26 bg-white border-t border-stone max-lg:py-17">
      <div className="wrap">
        <div className="grid grid-cols-[0.7fr_1.3fr] gap-20 max-lg:grid-cols-1 max-lg:gap-10">
          {/* Left Column */}
          <div>
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 mb-4.5">
              Resolvemos tus dudas
            </h2>
            <p className="text-muted-foreground mb-6.5">
              ¿Algo más? Escríbenos y respondemos por WhatsApp.
            </p>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Preguntar por WhatsApp
            </a>
          </div>

          {/* Right Column - FAQs */}
          <div>
            {FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={openIndex === idx}
                className="border-t border-stone py-6 last:border-b"
              >
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenIndex(openIndex === idx ? null : idx);
                  }}
                  className="list-none cursor-pointer font-serif text-[22px] flex justify-between gap-5 items-center"
                >
                  {faq.question}
                  <span
                    className="text-taupe text-[26px] font-sans transition-transform duration-200"
                    style={{
                      transform:
                        openIndex === idx ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    +
                  </span>
                </summary>
                {openIndex === idx && (
                  <p className="mt-3 text-muted-foreground max-w-[620px]">
                    {faq.answer}
                  </p>
                )}
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
