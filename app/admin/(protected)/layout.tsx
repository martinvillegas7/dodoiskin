import { requireAdminPage } from "@/lib/auth";
import AdminNav from "@/components/admin/admin-nav";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdminPage();
  return (
    <div className="min-h-screen">
      <AdminNav userName={session.name} userEmail={session.email} />
      <main className="lg:pl-[260px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-10">{children}</div>
      </main>
    </div>
  );
}
