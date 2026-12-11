"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

const faqs = [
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
      "Por supuesto, ese es nuestro fuerte. Nuestro equipo te asesorará personalmente por WhatsApp para crear tu rutina ideal.",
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

  return (
    <section id="faq" className="py-16 md:py-24 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-muted-foreground">
            Resolvemos tus dudas más comunes
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-border rounded-xl overflow-hidden bg-card"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                aria-expanded={openIndex === idx}
              >
                <span className="font-medium text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`flex-shrink-0 text-muted-foreground transition-transform duration-200 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === idx ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-5 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-10 text-center p-6 bg-muted rounded-xl">
          <p className="text-foreground font-medium mb-3">
            ¿Tienes otra pregunta?
          </p>
          <a
            href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("Hola, tengo una pregunta sobre los productos")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
