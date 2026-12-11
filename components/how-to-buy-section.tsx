import { MessageCircle, HelpCircle, CreditCard, Package } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Escríbenos",
    description: "Inicia una conversación por WhatsApp",
  },
  {
    icon: HelpCircle,
    number: "02",
    title: "Te asesoramos",
    description: "Recomendaciones según tu tipo de piel",
  },
  {
    icon: CreditCard,
    number: "03",
    title: "Confirma y paga",
    description: "Nequi, Daviplata o transferencia",
  },
  {
    icon: Package,
    number: "04",
    title: "Recibe tu rutina",
    description: "Envío a todo Colombia en 2-5 días",
  },
];

export default function HowToBuySection() {
  return (
    <section className="py-16 md:py-20 px-4 md:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
            Cómo comprar
          </h2>
          <p className="text-muted-foreground">
            Proceso simple y personalizado
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-10">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div key={idx} className="text-center space-y-3">
                <div className="relative mx-auto w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 bg-primary/10 rounded-full" />
                  <IconComponent size={28} className="text-primary relative z-10" aria-hidden="true" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full text-xs font-bold flex items-center justify-center">
                    {step.number.replace("0", "")}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("Hola, quiero hacer un pedido")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg hover:bg-primary/90 transition-colors"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Iniciar pedido por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
