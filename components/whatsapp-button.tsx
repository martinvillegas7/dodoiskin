"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

export default function WhatsAppButton() {
  return (
    <a
      href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("Hola, me gustaría saber más sobre sus productos")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform whatsapp-pulse"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} aria-hidden="true" />
    </a>
  );
}
