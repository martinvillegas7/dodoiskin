interface Testimonial {
  name: string;
  skinType: string;
  comment: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Manuela Sánchez",
    skinType: "Piel sensible",
    comment:
      "Finalmente encontré productos que respetan mi piel. Los cambios son notables en dos semanas.",
    rating: 5,
  },
  {
    name: "Ana Isabel Aristizábal",
    skinType: "Piel mixta",
    comment:
      "La asesoría personalizada fue clave. Me recomendaron una rutina perfecta para mí.",
    rating: 5,
  },
  {
    name: "Martín Villegas",
    skinType: "Piel grasa",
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
    <section className="py-26 bg-white max-lg:py-17">
      <div className="wrap">
        {/* Section Header */}
        <div className="flex justify-between items-end gap-10 mb-13 max-lg:flex-col max-lg:items-start max-lg:gap-3.5 max-lg:mb-9">
          <div>
            <span className="eyebrow">Lo que dicen nuestras clientes</span>
            <h2 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 max-w-[640px]">
              Voces reales de DO DO I
            </h2>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
          {validTestimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="border-[1.5px] border-dashed border-dash rounded-3xl p-9 px-7.5 text-center min-h-[220px] flex flex-col justify-center items-center gap-2.5 bg-sand"
            >
              <span className="font-serif text-[60px] leading-[0.6] text-dash">
                "
              </span>
              <p className="text-foreground italic text-[15px] leading-relaxed max-w-[280px]">
                {testimonial.comment}
              </p>
              <span className="text-xs tracking-[0.16em] uppercase text-taupe font-bold mt-2">
                {testimonial.name}
              </span>
              <span className="text-muted-foreground text-[13.5px]">
                {testimonial.skinType}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
