import Image from "next/image";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import LoginForm from "@/components/admin/login-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Iniciar sesión" };

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");
  return (
    <main className="min-h-screen flex items-center justify-center p-5 bg-sand">
      <div className="w-full max-w-[400px] bg-white border border-stone rounded-3xl p-8 sm:p-10 shadow-[0_24px_60px_-30px_rgba(31,36,48,0.35)]">
        <div className="text-center mb-8">
          <Image src="/logo.png" alt="DO DO I" width={110} height={32} className="h-[30px] w-auto mx-auto" priority />
          <h1 className="font-serif text-3xl mt-6">Panel de administración</h1>
          <p className="text-sm text-taupe mt-2">Ingresa para gestionar productos, inventario y contenido.</p>
        </div>
        <LoginForm dbReady={isDatabaseConfigured()} />
      </div>
    </main>
  );
}
