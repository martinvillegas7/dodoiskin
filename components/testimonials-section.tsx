import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  type: string;
  comment?: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Manuela Sánchez",
    type: "Piel sensible",
    comment:
      "Finalmente encontré productos que respetan mi piel. Los cambios son notables en dos semanas.",
    rating: 5,
  },
  {
    name: "Ana Isabel Aristizábal",
    type: "Piel mixta",
    comment:
      "La asesoría personalizada fue clave. Me recomendaron una rutina perfecta para mí.",
    rating: 5,
  },
  {
    name: "Martín Villegas",
    type: "Piel grasa",
    comment:
      "Creía que skincare no era para mí hasta que probé DO DO I. Ahora es mi ritual diario.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const validTestimonials = testimonials.filter(
    (t) => t.comment && t.comment.trim().length > 0
  );

  if (validTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">
            Lo que dicen nuestras clientes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experiencias reales de personas que transformaron su rutina de cuidado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {validTestimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-6 md:p-8 bg-card rounded-xl border border-border space-y-4"
            >
              {/* Rating */}
              <div className="flex gap-1" aria-label={`${testimonial.rating} de 5 estrellas`}>
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-primary fill-primary"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Comment */}
              <blockquote className="text-foreground leading-relaxed">
                &ldquo;{testimonial.comment}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="pt-2 border-t border-border">
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.type}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
