import { requireAdminPage } from "@/lib/auth";
import PageHeader from "@/components/admin/page-header";
import PasswordForm from "@/components/admin/password-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Configuración" };

export default async function AdminSettingsPage() {
  const session = await requireAdminPage();
  return (
    <>
      <PageHeader eyebrow="Cuenta" title="Configuración" subtitle={`Sesión iniciada como ${session.email}`} />
      <div className="bg-white border border-stone rounded-2xl p-5 sm:p-6">
        <h2 className="font-serif text-xl mb-4">Cambiar contraseña</h2>
        <PasswordForm />
      </div>
    </>
  );
}
