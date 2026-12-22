"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Package, FileText, Settings, ExternalLink, LogOut, Menu, X, ShoppingBag, PackagePlus, Percent } from "lucide-react";
import { toast } from "sonner";

const LINKS = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard, exact: true },
  { href: "/admin/productos", label: "Productos e Inventario", icon: Package },
  { href: "/admin/ventas", label: "Ventas", icon: ShoppingBag },
  { href: "/admin/compras", label: "Compras / Restock", icon: PackagePlus },
  { href: "/admin/descuentos", label: "Descuentos", icon: Percent },
  { href: "/admin/contenido", label: "Copys y Contenido", icon: FileText },
  { href: "/admin/configuracion", label: "Configuración", icon: Settings },
];

export default function AdminNav({ userName, userEmail }: { userName: string; userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const logout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } finally {
      toast.success("Sesión cerrada");
      router.replace("/admin/login");
      router.refresh();
    }
  };

  const nav = (
    <nav className="flex flex-col gap-1">
      {LINKS.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-semibold transition-colors ${
              active ? "bg-sand text-foreground" : "text-taupe hover:text-foreground hover:bg-sand/60"
            }`}
          >
            <Icon size={18} strokeWidth={1.8} />
            {label}
          </Link>
        );
      })}
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-taupe hover:text-foreground hover:bg-sand/60"
      >
        <ExternalLink size={18} strokeWidth={1.8} />
        Ver tienda
      </a>
      <button
        type="button"
        onClick={logout}
        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-taupe hover:text-red-700 hover:bg-red-50 text-left"
      >
        <LogOut size={18} strokeWidth={1.8} />
        Cerrar sesión
      </button>
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-[260px] flex-col border-r border-stone bg-white p-5">
        <Link href="/admin" className="flex items-center gap-2.5 px-2 mb-8 mt-1">
          <Image src="/logo.png" alt="DO DO I" width={90} height={26} className="h-[24px] w-auto" />
          <span className="text-[11px] tracking-[0.18em] uppercase text-taupe font-bold">Admin</span>
        </Link>
        {nav}
        <div className="mt-auto px-2 pt-6 border-t border-stone text-xs text-taupe">
          <p className="font-semibold text-foreground text-[13px]">{userName}</p>
          <p className="truncate">{userEmail}</p>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone">
        <div className="flex items-center justify-between h-16 px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <Image src="/logo.png" alt="DO DO I" width={80} height={22} className="h-[22px] w-auto" />
            <span className="text-[10px] tracking-[0.18em] uppercase text-taupe font-bold">Admin</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-sand"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && <div className="px-4 pb-4 border-t border-stone pt-3">{nav}</div>}
      </header>
    </>
  );
}
