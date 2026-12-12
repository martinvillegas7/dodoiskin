import type { SiteContent } from "@/lib/types";

/**
 * Copys por defecto (español). Reglas de contenido:
 * - NO hay política de devolución de 15 días.
 * - Pagos: Nequi, Bancolombia, Nu y Bre-B.
 * - Solo "100% originales" / "Enviados por DO DO I" (nunca "directo del fabricante").
 */
export const DEFAULT_SITE_CONTENT: SiteContent = {
  general: {
    announcementHighlight: "Envíos a toda Colombia",
    announcementText:
      "Asesoría personalizada por WhatsApp · Productos 100% originales SKIN1004",
    whatsappNumber: "573001273555",
    whatsappDisplay: "+57 300 127 3555",
    email: "dodoiskincare1009@gmail.com",
    shippingText: "A toda Colombia, 2–5 días hábiles",
    instagramHandle: "dodo_iskin",
  },
  hero: {
    eyebrow: "Productos 100% originales SKIN1004 en Colombia",
    title: "Belleza consciente,",
    titleAccent: "piel real.",
    subtitle:
      "Skincare coreano original, con una asesora que te ayuda a elegir según tu tipo de piel. Pides por WhatsApp y te llega a cualquier ciudad de Colombia.",
    primaryCta: "Ver la tienda",
    secondaryCta: "Hablar con una asesora",
    shippingNote: "Envíos en 2–5 días hábiles a toda Colombia",
    badgeTitle: "100% originales",
    badgeSubtitle: "Enviados por DO DO I",
  },
  trust_strip: {
    items: [
      { title: "100% originales", desc: "Productos SKIN1004 originales" },
      { title: "Envíos a toda Colombia", desc: "2–5 días hábiles" },
      { title: "Asesoría personalizada", desc: "Según tu tipo de piel" },
      { title: "Pagos seguros", desc: "Nequi, Bancolombia, Nu y Bre-B" },
    ],
  },
  how_to_buy: {
    eyebrow: "Cómo comprar",
    title: "Comprar es tan fácil como escribir.",
    subtitle:
      "Sin carrito ni formularios. Hablas con nuestro equipo, eliges y listo.",
    steps: [
      {
        title: "Escríbenos por WhatsApp",
        desc: "Inicia una conversación con nuestro equipo.",
      },
      {
        title: "Te ayudamos a elegir",
        desc: "Recomendaciones según tu tipo de piel.",
      },
      { title: "Confirmas tu pedido", desc: "Datos de envío y forma de pago." },
      {
        title: "Recibes tu rutina",
        desc: "En cualquier ciudad de Colombia, en 2–5 días hábiles.",
      },
    ],
    paymentMethods: [
      "Nequi",
      "Bancolombia",
      "Nu",
      "Bre-B",
      "Envíos 2–5 días hábiles",
    ],
  },
  testimonials: {
    items: [
      {
        name: "Manuela Sánchez",
        skinType: "Piel sensible",
        comment:
          "Finalmente encontré productos que respetan mi piel. Los cambios son notables en dos semanas.",
        rating: 5,
      },
      {
        name: "Ana Isabel Aristizábal",
        skinType: "Piel mixta",
        comment:
          "La asesoría personalizada fue clave. Me recomendaron una rutina perfecta para mí.",
        rating: 5,
      },
      {
        name: "Martín Villegas",
        skinType: "Piel grasa",
        comment:
          "Creía que skincare no era para mí hasta que probé DO DO I. Ahora es mi ritual diario.",
        rating: 5,
      },
    ],
  },
  faq: {
    items: [
      {
        question: "¿Los productos son 100% originales?",
        answer:
          "Sí, todos nuestros productos SKIN1004 son 100% originales y te los enviamos nosotros mismos.",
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
          "Aceptamos pagos por Nequi, Bancolombia, Nu y Bre-B. Todo se coordina por WhatsApp con seguridad.",
      },
      {
        question: "¿Qué hago si tengo un problema con mi pedido?",
        answer:
          "Escríbenos por WhatsApp y te ayudamos a resolverlo. Estamos para acompañarte en todo momento.",
      },
      {
        question: "¿Ofrecen muestras o kits de inicio?",
        answer:
          "Sí, disponemos de kits especiales para que comiences tu rutina con confianza. Consúltanos por WhatsApp.",
      },
    ],
  },
  contact: {
    eyebrow: "Contáctanos",
    title: "Escríbenos un mensaje",
    intro:
      "¿Tienes una pregunta o quieres más información? Completa el formulario y te responderemos pronto.",
    whatsappTitle: "¿Prefieres WhatsApp?",
    whatsappText:
      "Si quieres una respuesta más rápida o asesoría personalizada, escríbenos directamente por WhatsApp.",
  },
};
