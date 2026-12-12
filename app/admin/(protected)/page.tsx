import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { formatCOP, getAllProductsAdmin, getRecentStockMovements } from "@/lib/store-data";
import PageHeader from "@/components/admin/page-header";
import { StockBadge } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Resumen" };

const dateFmt = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Bogota",
});

export default async function AdminDashboard() {
  const session = await requireAdminPage();
  const [items, movements] = await Promise.all([getAllProductsAdmin(), getRecentStockMovements(12)]);

  const active = items.filter((p) => p.isAvailable && p.isFeatured);
  const units = items.reduce((s, p) => s + Math.max(p.stock, 0), 0);
  const value = items.reduce((s, p) => s + Math.max(p.stock, 0) * p.price, 0);
  const out = items.filter((p) => p.stock <= 0);
  const low = items.filter((p) => p.stock > 0 && p.stock <= p.lowStockThreshold);
  const alerts = [...out, ...low];

  const cards = [
    { label: "Productos activos", value: String(active.length), sub: `de ${items.length} en total` },
    { label: "Unidades en inventario", value: units.toLocaleString("es-CO"), sub: "sumando todos los productos" },
    { label: "Valor del inventario", value: formatCOP(value), sub: "a precio de venta" },
    { label: "Alertas de stock", value: String(alerts.length), sub: `${out.length} agotados · ${low.length} bajos`, warn: alerts.length > 0 },
  ];

  return (
    <>
      <PageHeader eyebrow="Resumen" title={`Hola, ${session.name.split(" ")[0]}`} subtitle="Así va tu tienda hoy." />

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className={`bg-white border rounded-2xl p-4 sm:p-5 ${c.warn ? "border-amber-200" : "border-stone"}`}>
            <p className="text-[11px] sm:text-xs tracking-[0.12em] uppercase text-taupe font-bold">{c.label}</p>
            <p className={`font-serif text-[26px] sm:text-[34px] mt-1.5 leading-none ${c.warn ? "text-amber-800" : ""}`}>{c.value}</p>
            <p className="text-xs text-taupe mt-2">{c.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_1fr] gap-6">
        <section className="bg-white border border-stone rounded-2xl p-5 sm:p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-serif text-xl">Stock bajo y agotados</h2>
            <Link href="/admin/productos" className="text-[13px] font-bold text-taupe hover:text-foreground">Ver inventario →</Link>
          </div>
          {alerts.length === 0 ? (
            <p className="text-sm text-taupe py-6 text-center">Todo en orden: ningún producto con stock bajo.</p>
          ) : (
            <ul className="divide-y divide-stone">
              {alerts.map((p) => (
                <li key={p.id} className="flex items-center gap-3 py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" className="w-11 h-11 rounded-lg object-cover bg-sand" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[14px] truncate">{p.shortName}</p>
                    <p className="text-xs text-taupe">Alerta en {p.lowStockThreshold} unidades</p>
                  </div>
                  <StockBadge stock={p.stock} threshold={p.lowStockThreshold} isAvailable={true} />
                  <Link href={`/admin/productos/${p.id}`} className="text-[13px] font-bold text-taupe hover:text-foreground whitespace-nowrap">Editar</Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-white border border-stone rounded-2xl p-5 sm:p-6">
          <h2 className="font-serif text-xl mb-4">Movimientos recientes</h2>
          {movements.length === 0 ? (
            <p className="text-sm text-taupe py-6 text-center">Aún no hay movimientos de inventario.</p>
          ) : (
            <ul className="space-y-3">
              {movements.map((m) => (
                <li key={m.id} className="flex items-start gap-3">
                  <span
                    className={`shrink-0 w-12 text-center text-[13px] font-bold rounded-full py-0.5 ${
                      m.delta > 0 ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"
                    }`}
                  >
                    {m.delta > 0 ? `+${m.delta}` : m.delta}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold truncate">{m.productName}</p>
                    <p className="text-xs text-taupe">
                      {m.reason} · {m.previousStock} → {m.newStock} · {dateFmt.format(new Date(m.createdAt))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
