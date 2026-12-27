import Image from "next/image";
import Link from "next/link";
import { getWhatsAppLink } from "@/lib/products";
import { getSiteContent } from "@/lib/store-data";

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

export default async function Hero() {
  const { hero, general } = await getSiteContent();
  const whatsAppUrl = getWhatsAppLink(
    "Hola DO DO I, quiero asesoría para mi rutina de skincare",
    general.whatsappNumber
  );

  return (
    <section className="pt-[72px] pb-[88px] max-lg:pt-10 max-lg:pb-14">
      <div className="wrap">
        <div className="grid grid-cols-[1.05fr_0.95fr] gap-16 items-center max-lg:grid-cols-1 max-lg:gap-11">
          {/* Left Content */}
          <div>
            <span className="eyebrow">{hero.eyebrow}</span>

            <h1 className="font-serif text-[clamp(46px,5.6vw,80px)] mt-5 mb-6 max-sm:text-[44px]">
              {hero.title}
              {hero.titleAccent && (
                <>
                  {" "}
                  <em className="italic text-taupe">{hero.titleAccent}</em>
                </>
              )}
            </h1>

            <p className="text-lg text-muted-foreground max-w-[520px] mb-9">
              {hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex gap-3.5 flex-wrap max-sm:flex-col">
              <Link href="/#tienda" className="btn btn-cta max-sm:w-full max-sm:justify-center">
                {hero.primaryCta}
              </Link>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline max-sm:w-full max-sm:justify-center"
              >
                <WhatsAppIcon className="w-6 h-6" />
                {hero.secondaryCta}
              </a>
            </div>

            {/* Shipping Note */}
            <div className="mt-7 text-[13.5px] text-muted-foreground flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-taupe inline-block" />
              {hero.shippingNote}
            </div>
          </div>

          {/* Right Hero Art */}
          <div className="relative h-[620px] max-lg:h-[460px] max-sm:h-[400px]">
            {/* Arch Background with Product Image */}
            <div className="absolute right-0 top-0 w-[78%] h-full rounded-t-[999px] rounded-b-[28px] overflow-hidden bg-sand-light">
              <Image
                src="/skin1004-cleanser-centella-light-cleansing-oil.jpg"
                alt="SKIN1004 Madagascar Centella Light Cleansing Oil, aceite limpiador"
                fill
                className="object-cover object-[50%_70%]"
                priority
                fetchPriority="high"
                sizes="(max-width: 980px) 70vw, 40vw"
              />
            </div>

            {/* Centella Leaf Card */}
            <div className="absolute left-0 bottom-12 w-[46%] aspect-square rounded-3xl overflow-hidden border-8 border-white shadow-[0_24px_50px_-20px_rgba(31,36,48,0.35)]">
              <Image
                src="/Centella.webp"
                alt="Hoja de centella asiática, ingrediente de SKIN1004"
                fill
                className="object-cover"
                sizes="(max-width: 980px) 40vw, 25vw"
              />
            </div>

            {/* Badge */}
            <div className="absolute right-0 bottom-[90px] max-sm:bottom-[60px] bg-white p-3.5 px-5 rounded-[18px] shadow-[0_18px_40px_-16px_rgba(31,36,48,0.3)] border border-stone text-[13px] leading-[1.35]">
              <span className="block font-serif text-xl font-medium text-foreground">
                {hero.badgeTitle}
              </span>
              {hero.badgeSubtitle}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
