"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Trash2 } from "lucide-react";
import type { StoreProduct } from "@/lib/types";
import { formatCOP } from "@/lib/format";
import { Button, Card, ConfirmDialog, Field, ListEditor, TextArea, TextInput, Toggle, apiFetch, inputClass } from "@/components/admin/ui";
import GalleryManager from "@/components/admin/gallery-manager";

type FormState = {
  name: string;
  shortName: string;
  slug: string;
  brand: string;
  line: string;
  category: string;
  tag: string;
  price: string;
  compareAtPrice: string;
  stock: string;
  lowStockThreshold: string;
  isAvailable: boolean;
  isFeatured: boolean;
  isVisible: boolean;
  sortOrder: string;
  skinType: string;
  routineStep: string;
  volumeMl: string;
  description: string;
  benefits: string[];
  keyIngredients: string[];
  howToUse: string;
  images: string[];
};

function toState(p?: StoreProduct): FormState {
  return {
    name: p?.name ?? "",
    shortName: p?.shortName ?? "",
    slug: p?.slug ?? "",
    brand: p?.brand ?? "SKIN1004",
    line: p?.line ?? "Madagascar Centella",
    category: p?.category ?? "",
    tag: p?.tag ?? "",
    price: p ? String(p.price) : "",
    compareAtPrice: p?.compareAtPrice ? String(p.compareAtPrice) : "",
    stock: p ? String(p.stock) : "0",
    lowStockThreshold: p ? String(p.lowStockThreshold) : "5",
    isAvailable: p?.isAvailable ?? true,
    isFeatured: p?.isFeatured ?? true,
    isVisible: p?.isVisible ?? true,
    sortOrder: p ? String(p.sortOrder) : "0",
    skinType: p?.skinType ?? "",
    routineStep: p?.routineStep ?? "",
    volumeMl: p?.volumeMl ?? "",
    description: p?.description ?? "",
    benefits: p?.benefits ?? [],
    keyIngredients: p?.keyIngredients ?? [],
    howToUse: p?.howToUse ?? "",
    images: p?.images?.length ? p.images : p?.image ? [p.image] : [],
  };
}

const ROUTINE_STEPS = [
  { value: "", label: "Sin paso" },
  { value: "limpia", label: "Limpia" },
  { value: "tonifica", label: "Tonifica" },
  { value: "trata", label: "Trata" },
  { value: "cuida", label: "Cuida" },
];

export default function ProductForm({ product }: { product?: StoreProduct }) {
  const router = useRouter();
  const isNew = !product;
  const [f, setF] = useState<FormState>(() => toState(product));
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setF((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const price = Number(f.price);
    if (!f.name.trim() || !f.shortName.trim() || !f.category.trim()) return toast.error("Nombre, nombre corto y categoría son obligatorios.");
    if (!Number.isInteger(price) || price < 0) return toast.error("El precio debe ser un número entero en pesos (sin puntos).");
    if (f.images.length === 0) return toast.error("Agrega al menos una foto.");
    setSaving(true);
    try {
      const payload = {
        name: f.name,
        shortName: f.shortName,
        slug: f.slug || undefined,
        brand: f.brand || "SKIN1004",
        line: f.line,
        category: f.category,
        tag: f.tag || null,
        price,
        compareAtPrice: f.compareAtPrice ? Number(f.compareAtPrice) : null,
        stock: Number(f.stock || 0),
        lowStockThreshold: Number(f.lowStockThreshold || 0),
        isAvailable: f.isAvailable,
        isFeatured: f.isFeatured,
        isVisible: f.isVisible,
        sortOrder: Number(f.sortOrder || 0),
        skinType: f.skinType || null,
        routineStep: f.routineStep || null,
        volumeMl: f.volumeMl || null,
        description: f.description || null,
        benefits: f.benefits.map((s) => s.trim()).filter(Boolean),
        keyIngredients: f.keyIngredients.map((s) => s.trim()).filter(Boolean),
        howToUse: f.howToUse || null,
        images: f.images,
      };
      const res = await apiFetch<{ product: StoreProduct }>(isNew ? "/api/admin/products" : `/api/admin/products/${product!.id}`, {
        method: isNew ? "POST" : "PUT",
        body: JSON.stringify(payload),
      });
      toast.success(isNew ? "Producto creado" : "Cambios guardados");
      if (isNew) {
        router.replace(`/admin/productos/${res.product.id}`);
      } else {
        setF(toState({ ...product!, ...res.product } as StoreProduct));
      }
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!product) return;
    setDeleting(true);
    try {
      await apiFetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
      toast.success("Producto eliminado");
      router.replace("/admin/productos");
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message);
      setDeleting(false);
    }
  };

  const price = Number(f.price);
  const compare = Number(f.compareAtPrice);

  return (
    <form onSubmit={onSubmit} className="space-y-6 pb-28">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Link href="/admin/productos" className="inline-flex items-center gap-1.5 text-sm font-semibold text-taupe hover:text-foreground">
          <ArrowLeft size={16} /> Productos
        </Link>
        {!isNew && (
          <div className="flex gap-2">
            <a href={`/productos/${product!.id}`} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-taupe hover:text-foreground px-3 py-2">
              Ver en la tienda ↗
            </a>
            <Button variant="ghost" className="!text-red-600" onClick={() => setConfirmDelete(true)}>
              <Trash2 size={15} /> Eliminar
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6 items-start">
        <div className="space-y-6">
          <Card className="p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl">Información básica</h2>
            <Field label="Nombre completo *">
              <TextInput value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="SKIN1004 Madagascar Centella ..." required />
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nombre corto *" hint="Se muestra en las tarjetas.">
                <TextInput value={f.shortName} onChange={(e) => set("shortName", e.target.value)} required />
              </Field>
              <Field label="Categoría *">
                <TextInput value={f.category} onChange={(e) => set("category", e.target.value)} placeholder="Tónico, Sérum..." required />
              </Field>
              <Field label="Marca">
                <TextInput value={f.brand} onChange={(e) => set("brand", e.target.value)} />
              </Field>
              <Field label="Línea">
                <TextInput value={f.line} onChange={(e) => set("line", e.target.value)} />
              </Field>
              <Field label="Etiqueta" hint="Ej: Piel sensible, deshidratada">
                <TextInput value={f.tag} onChange={(e) => set("tag", e.target.value)} />
              </Field>
              <Field label="Slug (URL)" hint={isNew ? "Opcional, se genera solo." : undefined}>
                <TextInput value={f.slug} onChange={(e) => set("slug", e.target.value.toLowerCase())} placeholder="light-cleansing-oil" />
              </Field>
            </div>
          </Card>

          <Card className="p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl">Fotos</h2>
            <GalleryManager images={f.images} onChange={(imgs) => set("images", imgs)} />
          </Card>

          <Card className="p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl">Detalle del producto</h2>
            <Field label="Descripción">
              <TextArea rows={4} value={f.description} onChange={(e) => set("description", e.target.value)} />
            </Field>
            <ListEditor label="Beneficios" items={f.benefits} onChange={(v) => set("benefits", v)} placeholder="Ej: Calma la piel sensible" />
            <ListEditor label="Ingredientes clave" items={f.keyIngredients} onChange={(v) => set("keyIngredients", v)} placeholder="Ej: Centella asiática" />
            <Field label="Modo de uso">
              <TextArea rows={3} value={f.howToUse} onChange={(e) => set("howToUse", e.target.value)} />
            </Field>
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Contenido (ml)">
                <TextInput value={f.volumeMl} onChange={(e) => set("volumeMl", e.target.value)} placeholder="200" />
              </Field>
              <Field label="Tipo de piel">
                <TextInput value={f.skinType} onChange={(e) => set("skinType", e.target.value)} placeholder="Sensible, mixta" />
              </Field>
              <Field label="Paso de rutina">
                <select className={inputClass} value={f.routineStep} onChange={(e) => set("routineStep", e.target.value)}>
                  {ROUTINE_STEPS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </Field>
            </div>
          </Card>
        </div>

        <div className="space-y-6 xl:sticky xl:top-6">
          <Card className="p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl">Precio</h2>
            <Field label="Precio (COP) *" hint={price > 0 ? formatCOP(price) : "Solo números, sin puntos."}>
              <TextInput type="number" inputMode="numeric" min={0} step={1} value={f.price} onChange={(e) => set("price", e.target.value)} required />
            </Field>
            <Field label="Precio antes (opcional)" hint={compare > price ? `Se mostrará tachado: ${formatCOP(compare)}` : "Para mostrar un descuento."}>
              <TextInput type="number" inputMode="numeric" min={0} step={1} value={f.compareAtPrice} onChange={(e) => set("compareAtPrice", e.target.value)} />
            </Field>
          </Card>

          <Card className="p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl">Inventario</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Unidades en stock">
                <TextInput type="number" inputMode="numeric" min={0} step={1} value={f.stock} onChange={(e) => set("stock", e.target.value)} />
              </Field>
              <Field label="Alerta stock bajo">
                <TextInput type="number" inputMode="numeric" min={0} step={1} value={f.lowStockThreshold} onChange={(e) => set("lowStockThreshold", e.target.value)} />
              </Field>
            </div>
            {!isNew && <p className="text-xs text-taupe">Los cambios de stock quedan registrados en el historial de movimientos.</p>}
          </Card>

          <Card className="p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl">Visibilidad</h2>
            <div className="flex flex-col gap-3">
              <Toggle checked={f.isAvailable} onChange={(v) => set("isAvailable", v)} label="Disponible para la venta" />
              <Toggle checked={f.isVisible} onChange={(v) => set("isVisible", v)} label="Visible en la tienda" />
            </div>
            <Field label="Orden" hint="Los números menores aparecen primero.">
              <TextInput type="number" step={1} value={f.sortOrder} onChange={(e) => set("sortOrder", e.target.value)} />
            </Field>
          </Card>
        </div>
      </div>

      <div className="fixed bottom-0 inset-x-0 lg:left-[260px] z-30 bg-white/95 backdrop-blur border-t border-stone">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-end gap-3">
          <Link href="/admin/productos" className="text-sm font-semibold text-taupe hover:text-foreground px-3">Cancelar</Link>
          <Button type="submit" disabled={saving} className="min-w-[160px]">
            {saving ? "Guardando..." : isNew ? "Crear producto" : "Guardar cambios"}
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="¿Eliminar producto?"
        description={`Se eliminará "${product?.shortName ?? ""}", su historial de inventario y sus fotos subidas. Esta acción no se puede deshacer.`}
        busy={deleting}
        onConfirm={onDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </form>
  );
}
