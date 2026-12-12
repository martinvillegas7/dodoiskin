import { getSiteContent } from "@/lib/store-data";

export default async function TrustStrip() {
  const { trust_strip } = await getSiteContent();
  const items = trust_strip.items.filter((i) => i.title || i.desc);
  if (items.length === 0) return null;

  return (
    <div className="bg-sand text-muted-foreground border-y border-stone">
      <div className="wrap">
        <div className="grid grid-cols-4 max-lg:grid-cols-2">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`py-6 px-6 text-sm leading-[1.4] max-lg:py-5 max-lg:px-4 ${
                idx > 0 ? "border-l border-stone max-lg:border-l-0" : ""
              } ${idx % 2 === 1 ? "max-lg:border-l max-lg:border-stone" : ""} ${
                idx >= 2 ? "max-lg:border-t max-lg:border-stone" : ""
              } ${idx === 0 ? "max-lg:pl-0" : ""}`}
            >
              <span className="block font-serif font-normal text-xl text-foreground mb-0.5">
                {item.title}
              </span>
              {item.desc}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
