import Link from "next/link";
import { Instagram, MessageCircle, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-16 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-medium">{SITE_CONFIG.name}</h3>
            <p className="text-sm text-background/80 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-background/10 hover:bg-background/20 rounded-full transition-colors"
                aria-label="Seguir en Instagram"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-background/10 hover:bg-background/20 rounded-full transition-colors"
                aria-label="Contactar por WhatsApp"
              >
                <MessageCircle size={20} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="p-2 bg-background/10 hover:bg-background/20 rounded-full transition-colors"
                aria-label="Enviar correo electrónico"
              >
                <Mail size={20} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-semibold">Navegación</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/#productos"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  href="/#rutina"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Rutinas
                </Link>
              </li>
              <li>
                <Link
                  href="/#sobre"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">Información</h4>
            <ul className="space-y-3 text-sm text-background/80">
              <li>Envíos a {SITE_CONFIG.shipping.coverage}</li>
              <li>Entrega: {SITE_CONFIG.shipping.time}</li>
              <li>Devoluciones: {SITE_CONFIG.shipping.returnDays} días</li>
              <li>Pagos: {SITE_CONFIG.payments.join(", ")}</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("Hola, tengo una pregunta")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-background/80 hover:text-background transition-colors"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp: +57 300 127 3555</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-background/80 hover:text-background transition-colors"
                >
                  <Instagram size={16} aria-hidden="true" />
                  <span>{SITE_CONFIG.instagram}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2 text-background/80 hover:text-background transition-colors"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/70">
            <p>© {currentYear} {SITE_CONFIG.name}. Todos los derechos reservados.</p>
            <p>Distribuidores oficiales de SKIN1004 en Colombia</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
