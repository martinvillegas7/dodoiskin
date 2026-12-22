import { requireAdminPage } from "@/lib/auth";
import PageHeader from "@/components/admin/page-header";
import DiscountsManager from "@/components/admin/discounts-manager";
import { getDiscountProductRefs, listDiscounts, summarizeDiscounts, withComputed } from "@/lib/discounts-data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Descuentos" };

export default async function AdminDiscountsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage();
  const sp = await searchParams;
  const [products, list] = await Promise.all([getDiscountProductRefs(), listDiscounts()]);
  const now = new Date();
  const views = withComputed(list, products, now);
  return (
    <>
      <PageHeader
        eyebrow="Promociones"
        title="Descuentos"
        subtitle="Aplica descuentos a toda la tienda, por categoría o a productos puntuales, y programa su vigencia."
      />
      <DiscountsManager
        products={products}
        initialDiscounts={views}
        initialSummary={summarizeDiscounts(views, products, list, now)}
        openNew={sp.nuevo === "1"}
      />
    </>
  );
}
