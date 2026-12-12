"use client";

import { useState } from "react";
import { getProductWhatsAppLink } from "@/lib/products";
import type { Product } from "@/lib/types";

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

export default function ProductActionsClient({
  product,
  whatsappNumber,
}: {
  product: Product;
  whatsappNumber: string;
}) {
  const soldOut = !product.isAvailable || product.stock <= 0;
  const [quantity, setQuantity] = useState(1);

  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const maxQty = product.stock > 0 ? product.stock : 1;
  const increase = () => {
    if (quantity < maxQty) setQuantity(quantity + 1);
  };

  const whatsAppUrl = getProductWhatsAppLink(product, quantity, whatsappNumber);

  if (soldOut) {
    return (
      <div className="space-y-4">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-taupe">
          <span className="w-2 h-2 rounded-full bg-taupe inline-block" />
          Agotado por ahora
        </p>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline w-full justify-center text-base"
        >
          <WhatsAppIcon className="w-6 h-6" />
          Avísame cuando llegue
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quantity Selector */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold">Cantidad:</span>
        <div className="flex items-center border border-stone rounded-full">
          <button
            onClick={decrease}
            disabled={quantity <= 1}
            className="w-10 h-10 flex items-center justify-center text-lg font-semibold disabled:opacity-40 hover:bg-sand transition-colors rounded-l-full"
            aria-label="Disminuir cantidad"
          >
            −
          </button>
          <span className="w-10 text-center font-semibold">{quantity}</span>
          <button
            onClick={increase}
            disabled={quantity >= maxQty}
            className="w-10 h-10 flex items-center justify-center text-lg font-semibold disabled:opacity-40 hover:bg-sand transition-colors rounded-r-full"
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>
      </div>

      {/* WhatsApp CTA */}
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-cta w-full justify-center text-base"
      >
        <WhatsAppIcon className="w-6 h-6" />
        Pedir por WhatsApp
      </a>
    </div>
  );
}
