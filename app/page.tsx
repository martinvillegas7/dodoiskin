import Header from "@/components/header";
import Hero from "@/components/hero";
import TrustStrip from "@/components/trust-strip";
import ProductsSection from "@/components/products-section";
import RoutineSection from "@/components/routine-section";
import HowToBuySection from "@/components/how-to-buy-section";
import AboutSection from "@/components/about-section";
import TestimonialsSection from "@/components/testimonials-section";
import FAQSection from "@/components/faq-section";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";
import SectionWrapper from "@/components/section-wrapper";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <SectionWrapper>
          <ProductsSection />
        </SectionWrapper>
        <SectionWrapper delay={50}>
          <RoutineSection />
        </SectionWrapper>
        <SectionWrapper delay={50}>
          <HowToBuySection />
        </SectionWrapper>
        <SectionWrapper delay={50}>
          <AboutSection />
        </SectionWrapper>
        <SectionWrapper delay={50}>
          <TestimonialsSection />
        </SectionWrapper>
        <SectionWrapper delay={50}>
          <FAQSection />
        </SectionWrapper>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
