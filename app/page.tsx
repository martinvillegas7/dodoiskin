import Header from "@/components/header";
import Hero from "@/components/hero";
import TrustStrip from "@/components/trust-strip";
import ConcernsSection from "@/components/concerns-section";
import ProductsSection from "@/components/products-section";
import RoutineSection from "@/components/routine-section";
import HowToBuySection from "@/components/how-to-buy-section";
import TestimonialsSection from "@/components/testimonials-section";
import AboutSection from "@/components/about-section";
import FAQSection from "@/components/faq-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import WhatsAppFloat from "@/components/whatsapp-float";
import JsonLd from "@/components/json-ld";
import { getProducts, getSiteContent } from "@/lib/store-data";
import { homeJsonLd } from "@/lib/seo";

export const revalidate = 60;

export default async function Home() {
  const [products, content] = await Promise.all([getProducts(), getSiteContent()]);

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={homeJsonLd(content, products)} />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <TrustStrip />
        <ConcernsSection />
        <ProductsSection />
        <RoutineSection />
        <HowToBuySection />
        <TestimonialsSection />
        <AboutSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
