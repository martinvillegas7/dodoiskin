"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

const navLinks = [
  { href: "/#productos", label: "Tienda" },
  { href: "/#rutina", label: "Rutinas" },
  { href: "/#sobre", label: "Nosotros" },
  { href: "/#faq", label: "Preguntas" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isProductPage = pathname?.startsWith("/productos/");

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground text-center py-2 px-4 text-sm">
        <span className="hidden sm:inline">
          ENVÍOS A TODO COLOMBIA · PRODUCTOS 100% ORIGINALES · ASESORÍA PERSONALIZADA
        </span>
        <span className="sm:hidden">
          ENVÍOS COLOMBIA · 100% ORIGINALES
        </span>
      </div>

      {/* Main header */}
      <div className="px-4 md:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="Ir al inicio">
            <Image
              src="/logo.png"
              alt="DO DO I"
              width={100}
              height={28}
              className="h-6 md:h-7 lg:h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* WhatsApp Button - Desktop */}
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("Hola, me interesa conocer más sobre sus productos")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
              aria-label="Contactar por WhatsApp"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            {/* WhatsApp Button - Mobile (icon only) */}
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("Hola, me interesa conocer más sobre sus productos")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
              aria-label="Contactar por WhatsApp"
            >
              <MessageCircle size={20} aria-hidden="true" />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X size={24} className="text-foreground" aria-hidden="true" />
              ) : (
                <Menu size={24} className="text-foreground" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav 
            className="md:hidden mt-4 flex flex-col gap-1 pb-4 border-t border-border pt-4"
            aria-label="Navegación móvil"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-4 py-3 text-foreground hover:bg-muted rounded-lg transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
