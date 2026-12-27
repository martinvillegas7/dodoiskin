import Link from "next/link";
import Image from "next/image";
import { getWhatsAppLink } from "@/lib/products";
import { getSiteContent } from "@/lib/store-data";

export default async function Footer() {
  const { general, how_to_buy } = await getSiteContent();
  const currentYear = new Date().getFullYear();
  const whatsAppUrl = getWhatsAppLink(
    "Hola DO DO I, quiero asesoría para mi rutina de skincare",
    general.whatsappNumber
  );
  const payments = how_to_buy.paymentMethods.filter(
    (m) => m && !/env[ií]o/i.test(m)
  );
  const paymentsText =
    payments.length > 1
      ? `${payments.slice(0, -1).join(", ")} y ${payments[payments.length - 1]}`
      : payments[0] ?? "";
  const instagram = general.instagramHandle.replace(/^@/, "");

  return (
    <footer className="bg-charcoal text-[#C4BDB5] pt-20 pb-9">
      <div className="wrap">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 pb-14 border-b border-white/[0.12] max-lg:grid-cols-2 max-lg:gap-9 max-sm:grid-cols-1">
          {/* Brand */}
          <div>
            <Image
              src="/logo.png"
              alt="DO DO I, skincare coreano original SKIN1004"
              width={90}
              height={26}
              className="h-[26px] w-auto brightness-0 invert mb-5"
            />
            <p className="text-[14.5px] max-w-[280px]">
              Skincare coreano original para tu rutina diaria. Belleza
              consciente, piel real.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-white font-serif font-normal text-lg mb-4">
              Navegación
            </h2>
            <ul className="space-y-2.5 text-[14.5px] list-none">
              <li>
                <Link
                  href="/#tienda"
                  className="hover:text-sand-light transition-colors"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  href="/#nosotros"
                  className="hover:text-sand-light transition-colors"
                >
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="hover:text-sand-light transition-colors"
                >
                  Preguntas
                </Link>
              </li>
              <li>
                <Link
                  href="/#contacto"
                  className="hover:text-sand-light transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h2 className="text-white font-serif font-normal text-lg mb-4">
              Síguenos
            </h2>
            <ul className="space-y-2.5 text-[14.5px] list-none">
              <li>
                <a
                  href={`https://www.instagram.com/${instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sand-light transition-colors"
                >
                  Instagram @{instagram}
                </a>
              </li>
              <li>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sand-light transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-white font-serif font-normal text-lg mb-4">
              Contacto
            </h2>
            <ul className="space-y-2.5 text-[14.5px] list-none">
              <li>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sand-light transition-colors"
                >
                  {general.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${general.email}`}
                  className="hover:text-sand-light transition-colors"
                >
                  {general.email}
                </a>
              </li>
              {paymentsText && <li>Pagos: {paymentsText}</li>}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex justify-between pt-7 text-[13px] gap-5 flex-wrap">
          <span>© {currentYear} DO DO I. Todos los derechos reservados.</span>
          <span>Productos 100% originales SKIN1004 · Envíos a toda Colombia</span>
        </div>
      </div>
    </footer>
  );
}
