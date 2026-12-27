"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { canOptimizeImage } from "@/lib/format";
import { productImageAlt } from "@/lib/seo";

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const productImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setSelectedIndex(
      (prev) => (prev - 1 + productImages.length) % productImages.length
    );
  };

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-sand group">
        <div
          ref={imageRef}
          className="relative w-full h-full cursor-zoom-in"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsZooming(true)}
          onMouseLeave={() => setIsZooming(false)}
        >
          <div
            className="relative w-full h-full"
            style={{
              transform: isZooming ? "scale(1.5)" : "scale(1)",
              transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
              transition: "transform 0.1s ease-out",
            }}
          >
            <Image
              src={productImages[selectedIndex]}
              alt={productImageAlt(product, selectedIndex + 1)}
              fill
              className="object-cover"
              priority
              fetchPriority="high"
              sizes="(max-width: 980px) 100vw, 50vw"
              unoptimized={!canOptimizeImage(productImages[selectedIndex])}
            />
          </div>
        </div>

        {/* Navigation Arrows */}
        {productImages.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground p-2 rounded-full shadow-lg transition-colors"
              aria-label="Imagen anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground p-2 rounded-full shadow-lg transition-colors"
              aria-label="Imagen siguiente"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {productImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {productImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`relative aspect-square rounded-xl overflow-hidden bg-sand transition-all ${
                selectedIndex === idx
                  ? "ring-2 ring-foreground opacity-100"
                  : "hover:opacity-80 opacity-60"
              }`}
              aria-label={`Ver imagen ${idx + 1}`}
              aria-current={selectedIndex === idx ? "true" : undefined}
            >
              <Image
                src={img}
                alt={productImageAlt(product, idx + 1)}
                fill
                className="object-cover"
                sizes="(max-width: 980px) 25vw, 12vw"
                unoptimized={!canOptimizeImage(img)}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
