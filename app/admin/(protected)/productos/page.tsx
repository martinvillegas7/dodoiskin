import { requireAdminPage } from "@/lib/auth";
import { getAllProductsAdmin } from "@/lib/store-data";
import PageHeader from "@/components/admin/page-header";
import ProductsManager from "@/components/admin/products-manager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Productos e Inventario" };

export default async function AdminProductsPage() {
  await requireAdminPage();
  const items = await getAllProductsAdmin();
  return (
    <>
      <PageHeader eyebrow="Catálogo" title="Productos e Inventario" subtitle="Precios, stock, fotos y disponibilidad." />
      <ProductsManager initialProducts={items} />
    </>
  );
}
