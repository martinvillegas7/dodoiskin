import { Shield, Truck, CreditCard, RefreshCw } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

const icons = {
  shield: Shield,
  truck: Truck,
  "credit-card": CreditCard,
  refresh: RefreshCw,
};

export default function TrustStrip() {
  return (
    <section className="bg-muted py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {SITE_CONFIG.trustBadges.map((badge, idx) => {
            const IconComponent = icons[badge.icon as keyof typeof icons];
            return (
              <div key={idx} className="flex items-center gap-3 md:gap-4">
                <div className="flex-shrink-0 p-2.5 bg-primary/10 rounded-full">
                  <IconComponent 
                    size={20} 
                    className="text-primary" 
                    aria-hidden="true" 
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">
                    {badge.text}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {badge.subtext}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
