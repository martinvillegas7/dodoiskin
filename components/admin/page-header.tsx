export default function PageHeader({ title, subtitle, eyebrow }: { title: string; subtitle?: string; eyebrow?: string }) {
  return (
    <div className="mb-6 sm:mb-8">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1 className="font-serif text-[clamp(30px,3.6vw,42px)] leading-tight mt-1">{title}</h1>
      {subtitle && <p className="text-taupe mt-1.5">{subtitle}</p>}
    </div>
  );
}
