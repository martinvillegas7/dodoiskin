import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { formatCOP, getAllProductsAdmin, getRecentStockMovements } from "@/lib/store-data";
import PageHeader from "@/components/admin/page-header";
import { StockBadge } from "@/components/admin/ui";
import KpiCards from "@/components/admin/kpi-cards";
import { getPurchasesSummary, getSalesSummary } from "@/lib/commerce-data";
import { ShoppingBag, PackagePlus, Plus, Percent } from "lucide-react";
import { getDiscountsOverview } from "@/lib/discounts-data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Resumen" };

const dateFmt = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Bogota",
});

export default async function AdminDashboard() {
  const session = await requireAdminPage();
  const [items, movements, salesSummary, purchasesSummary, discountsOverview] = await Promise.all([
    getAllProductsAdmin(),
    getRecentStockMovements(12),
    getSalesSummary(),
    getPurchasesSummary(),
    getDiscountsOverview(),
  ]);

  const active = items.filter((p) => p.isAvailable && p.isVisible);
  const units = items.reduce((s, p) => s + Math.max(p.stock, 0), 0);
  const value = items.reduce((s, p) => s + Math.max(p.stock, 0) * p.price, 0);
  const out = items.filter((p) => p.stock <= 0);
  const low = items.filter((p) => p.stock > 0 && p.stock <= p.lowStockThreshold);
  const alerts = [...out, ...low];

  const cards = [
    { label: "Productos activos", value: String(active.length), sub: `de ${items.length} en total`, border: "border-charcoal/80", accent: "bg-charcoal" },
    { label: "Unidades en inventario", value: units.toLocaleString("es-CO"), sub: "sumando todos los productos", border: "border-[#7C9A82]", accent: "bg-[#7C9A82]" },
    { label: "Valor del inventario", value: formatCOP(value), sub: "a precio de venta", border: "border-[#B39B7D]", accent: "bg-[#B39B7D]" },
    { label: "Alertas de stock", value: String(alerts.length), sub: `${out.length} agotados · ${low.length} bajos`, warn: alerts.length > 0, border: alerts.length > 0 ? "border-amber-400" : "border-[#C9BBA8]", accent: alerts.length > 0 ? "bg-amber-400" : "bg-[#C9BBA8]" },
  ];

  const salesCards = [
    { label: "Ventas del mes", value: formatCOP(salesSummary.monthTotal), sub: salesSummary.monthUnits.toLocaleString("es-CO") + " unidades vendidas", border: "border-[#5E7A8C]", accent: "bg-[#5E7A8C]" },
    { label: "Transacciones del mes", value: salesSummary.monthCount.toLocaleString("es-CO"), sub: "ventas activas", border: "border-[#7C9A82]", accent: "bg-[#7C9A82]" },
    { label: "Ticket promedio", value: formatCOP(salesSummary.averageTicket), sub: "histórico, sin anuladas", border: "border-[#B39B7D]", accent: "bg-[#B39B7D]" },
    { label: "Invertido este mes", value: formatCOP(purchasesSummary.monthTotal), sub: purchasesSummary.monthCount + " compras / restock", border: "border-[#C9BBA8]", accent: "bg-[#C9BBA8]" },
  ];

  return (
    <>
      <PageHeader eyebrow="Resumen" title={`Hola, ${session.name.split(" ")[0]}`} subtitle="Así va tu tienda hoy." />

      <div className="flex flex-wrap gap-2.5 mb-6">
        <Link href="/admin/ventas?nueva=1" className="inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-[13.5px] font-bold bg-charcoal text-white hover:bg-black transition-colors">
          <ShoppingBag size={16} /> Nueva venta
        </Link>
        <Link href="/admin/compras?nueva=1" className="inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-[13.5px] font-bold border border-stone bg-white hover:bg-sand transition-colors">
          <PackagePlus size={16} /> Registrar compra / restock
        </Link>
        <Link href="/admin/descuentos?nuevo=1" className="inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-[13.5px] font-bold border border-stone bg-white hover:bg-sand transition-colors">
          <Percent size={16} /> Nuevo descuento
        </Link>
        <Link href="/admin/productos/nuevo" className="inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-[13.5px] font-bold border border-stone bg-white hover:bg-sand transition-colors">
          <Plus size={16} /> Nuevo producto
        </Link>
      </div>

      <KpiCards cards={cards} className="mb-4" />

      <div className="flex items-center justify-between mb-3 mt-7">
        <h2 className="font-serif text-xl">Ventas y compras del mes</h2>
        <Link href="/admin/ventas" className="text-[13px] font-bold text-taupe hover:text-foreground">Ver ventas →</Link>
      </div>
      <KpiCards compact cards={salesCards} className="mb-8" />

      <Link
        href="/admin/descuentos"
        className={
          "flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border-2 bg-white p-4 sm:px-5 mb-8 transition-colors hover:bg-sand/40 " +
          (discountsOverview.active > 0 ? "border-[#7C9A82]" : "border-stone")
        }
      >
        <div className="flex items-center gap-3">
          <span
            className={
              "shrink-0 w-10 h-10 rounded-full flex items-center justify-center " +
              (discountsOverview.active > 0 ? "bg-emerald-50 text-emerald-800" : "bg-sand text-taupe")
            }
          >
            <Percent size={18} />
          </span>
          <div>
            <p className="font-semibold text-[14.5px]">
              {discountsOverview.active > 0
                ? discountsOverview.active + (discountsOverview.active === 1 ? " descuento activo" : " descuentos activos") + " en la tienda"
                : "Sin descuentos activos"}
            </p>
            <p className="text-xs text-taupe">
              {discountsOverview.productsOnPromo} {discountsOverview.productsOnPromo === 1 ? "producto en promoción" : "productos en promoción"}
              {discountsOverview.scheduled > 0 ? " · " + discountsOverview.scheduled + (discountsOverview.scheduled === 1 ? " programado" : " programados") : ""}
              {" · " + discountsOverview.total + (discountsOverview.total === 1 ? " campaña en total" : " campañas en total")}
            </p>
          </div>
        </div>
        <span className="text-[13px] font-bold text-taupe whitespace-nowrap">Gestionar descuentos →</span>
      </Link>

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
