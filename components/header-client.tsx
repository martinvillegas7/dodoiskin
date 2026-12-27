"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getWhatsAppLink } from "@/lib/products";

const NAV_LINKS = [
  { href: "/#tienda", label: "Tienda" },
  { href: "/#piel", label: "Tu tipo de piel" },
  { href: "/#rutina", label: "Rutina" },
  { href: "/#comprar", label: "Cómo comprar" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#faq", label: "Preguntas" },
  { href: "/#contacto", label: "Contacto" },
];

export default function HeaderClient({
  announcementHighlight,
  announcementText,
  whatsappNumber,
}: {
  announcementHighlight: string;
  announcementText: string;
  whatsappNumber: string;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const whatsAppUrl = getWhatsAppLink(
    "Hola DO DO I, quiero asesoría para mi rutina de skincare",
    whatsappNumber
  );

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-sand text-taupe text-[12.5px] border-b border-stone text-center py-2.5 px-4 tracking-wide">
        {announcementHighlight && (
          <span className="text-foreground font-semibold">
            {announcementHighlight}
          </span>
        )}
        {announcementHighlight && announcementText ? " · " : ""}
        {announcementText}
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone">
        <div className="wrap">
          <nav className="flex items-center justify-between h-[78px] gap-6">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/logo.png"
                alt="DO DO I, skincare coreano original SKIN1004"
                width={90}
                height={26}
                className="h-[26px] w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex items-center gap-8 list-none">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14.5px] font-semibold text-taupe hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA + Mobile Menu */}
            <div className="flex items-center gap-4">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex btn btn-cta !py-2.5 !px-5 !text-sm"
                aria-label="Escribir por WhatsApp"
              >
                Escribir por WhatsApp
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px] cursor-pointer"
                aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isMenuOpen}
                aria-controls="menu-movil"
              >
                <span
                  className={`block w-[22px] h-[2px] bg-foreground transition-transform duration-200 ${isMenuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
                />
                <span
                  className={`block w-[22px] h-[2px] bg-foreground transition-opacity duration-200 ${isMenuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block w-[22px] h-[2px] bg-foreground transition-transform duration-200 ${isMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
                />
              </button>
            </div>
          </nav>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav id="menu-movil" className="lg:hidden py-5 border-t border-stone">
              <ul className="flex flex-col gap-4 list-none">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block text-[15px] font-semibold text-taupe hover:text-foreground transition-colors py-1"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-cta w-full justify-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Escribir por WhatsApp
                  </a>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
