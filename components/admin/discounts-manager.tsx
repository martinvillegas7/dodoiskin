"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Percent, Store, Layers, Tag } from "lucide-react";
import Modal from "@/components/admin/modal";
import KpiCards from "@/components/admin/kpi-cards";
import { Button, Card, ConfirmDialog, Field, TextInput, Toggle, apiFetch } from "@/components/admin/ui";
import { formatCOP } from "@/lib/format";
import {
  DISCOUNT_SCOPE_LABELS,
  DISCOUNT_STATUS_LABELS,
  DISCOUNT_STATUS_STYLES,
  discountAppliesToProduct,
  bogotaLocalToIso,
  computeDiscountedPrice,
  formatDiscountDateTime,
  getDiscountBadgeLabel,
  isoToBogotaLocal,
  productsAffectedByDiscount,
  scopeSummary,
  validitySummary,
  type DiscountScope,
  type DiscountStatus,
  type DiscountType,
  type DiscountView,
} from "@/lib/discounts";

export interface DiscountProductOption {
  id: string;
  shortName: string;
  category: string;
  price: number;
  image: string;
  isVisible: boolean;
}

export interface DiscountsSummaryView {
  active: number;
  scheduled: number;
  paused: number;
  expired: number;
  total: number;
  productsOnPromo: number;
}

type ListResponse = { discounts: DiscountView[]; summary: DiscountsSummaryView };

type Filter = "all" | DiscountStatus;
const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Todos" },
  { key: "active", label: "Activos" },
  { key: "scheduled", label: "Programados" },
  { key: "paused", label: "Pausados" },
  { key: "expired", label: "Vencidos" },
];

function StatusPill({ status }: { status: DiscountStatus }) {
  return (
    <span className={"inline-flex px-2.5 py-1 rounded-full text-[11.5px] font-bold border whitespace-nowrap " + DISCOUNT_STATUS_STYLES[status]}>
      {DISCOUNT_STATUS_LABELS[status]}
    </span>
  );
}

function BadgePreview({ label }: { label: string }) {
  return (
    <span className="inline-flex px-2.5 py-1 rounded-full text-[11.5px] font-bold bg-charcoal text-white whitespace-nowrap">
      {label}
    </span>
  );
}

export default function DiscountsManager({
  products,
  initialDiscounts,
  initialSummary,
  openNew = false,
}: {
  products: DiscountProductOption[];
  initialDiscounts: DiscountView[];
  initialSummary: DiscountsSummaryView;
  openNew?: boolean;
}) {
  const router = useRouter();
  const [list, setList] = useState(initialDiscounts);
  const [summary, setSummary] = useState(initialSummary);
  const [filter, setFilter] = useState<Filter>("all");
  const [formOpen, setFormOpen] = useState(openNew);
  const [editing, setEditing] = useState<DiscountView | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DiscountView | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const visible = filter === "all" ? list : list.filter((d) => d.status === filter);
  const counts: Record<Filter, number> = {
    all: list.length,
    active: summary.active,
    scheduled: summary.scheduled,
    paused: summary.paused,
    expired: summary.expired,
  };

  const applyResponse = (data: ListResponse) => {
    setList(data.discounts);
    setSummary(data.summary);
    router.refresh();
  };

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (d: DiscountView) => {
    setEditing(d);
    setFormOpen(true);
  };

  const toggleActive = async (d: DiscountView, isActive: boolean) => {
    setBusyId(d.id);
    try {
      const data = await apiFetch<ListResponse>("/api/admin/discounts/" + d.id, {
        method: "PATCH",
        body: JSON.stringify({ isActive }),
      });
      applyResponse(data);
      toast.success(isActive ? "Descuento activado: " + d.name : "Descuento pausado: " + d.name);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const data = await apiFetch<ListResponse>("/api/admin/discounts/" + deleteTarget.id, { method: "DELETE" });
      applyResponse(data);
      toast.success("Descuento eliminado");
      setDeleteTarget(null);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setDeleting(false);
    }
  };

  const cards = [
    { label: "Activos ahora", value: String(summary.active), sub: "aplicándose en la tienda", border: "border-[#7C9A82]", accent: "bg-[#7C9A82]" },
    { label: "Programados", value: String(summary.scheduled), sub: "empiezan más adelante", border: "border-[#5E7A8C]", accent: "bg-[#5E7A8C]" },
    {
      label: "Productos en promoción",
      value: String(summary.productsOnPromo),
      sub: "de " + products.length + " productos",
      border: "border-[#B39B7D]",
      accent: "bg-[#B39B7D]",
    },
    { label: "Total campañas", value: String(summary.total), sub: summary.paused + " pausadas · " + summary.expired + " vencidas", border: "border-charcoal/80", accent: "bg-charcoal" },
  ];

  return (
    <>
      <KpiCards cards={cards} className="mb-6" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1" role="tablist" aria-label="Filtrar descuentos">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={
                "shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-bold border transition-colors " +
                (filter === f.key ? "bg-charcoal text-white border-charcoal" : "bg-white text-taupe border-stone hover:text-foreground hover:bg-sand")
              }
            >
              {f.label} <span className="opacity-70">· {counts[f.key]}</span>
            </button>
          ))}
        </div>
        <Button onClick={openCreate} className="shrink-0">
          <Plus size={16} /> Nuevo descuento
        </Button>
      </div>

      {visible.length === 0 ? (
        <Card className="p-10 text-center">
          <div className="mx-auto w-12 h-12 rounded-full bg-sand flex items-center justify-center text-taupe mb-3">
            <Percent size={22} />
          </div>
          <p className="font-serif text-xl">{list.length === 0 ? "Aún no tienes descuentos" : "No hay descuentos en este filtro"}</p>
          <p className="text-sm text-taupe mt-1.5 max-w-md mx-auto">
            {list.length === 0
              ? "Crea una promoción para toda la tienda, una categoría o productos puntuales, y programa cuándo empieza y termina."
              : "Prueba con otro filtro."}
          </p>
          {list.length === 0 && (
            <Button onClick={openCreate} className="mt-5">
              <Plus size={16} /> Crear el primero
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid gap-3">
          {visible.map((d) => (
            <Card key={d.id} className={"p-4 sm:p-5 " + (d.status === "expired" ? "opacity-80" : "")}>
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-[20px] leading-tight truncate">{d.name}</h3>
                    <StatusPill status={d.status} />
                    <BadgePreview label={getDiscountBadgeLabel(d)} />
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[13px] text-taupe">
                    <span className="font-semibold text-foreground">
                      {d.type === "percentage" ? d.value + "% de descuento" : formatCOP(d.value) + " de descuento"}
                    </span>
                    <span>{scopeSummary(d, d.affectedCount)}</span>
                    <span>{validitySummary(d)}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0">
                  <Toggle
                    checked={d.isActive}
                    disabled={busyId === d.id}
                    onChange={(v) => toggleActive(d, v)}
                    label="Activo"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(d)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone bg-white px-3.5 py-2 text-[13px] font-bold hover:bg-sand transition-colors"
                    >
                      <Pencil size={14} /> Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(d)}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone text-taupe hover:text-red-600 hover:border-red-200 transition-colors"
                      aria-label={"Eliminar " + d.name}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <p className="text-xs text-taupe mt-4">Todas las fechas se muestran en hora de Colombia (Bogotá).</p>

      <DiscountFormModal
        key={editing ? "edit-" + editing.id : "new"}
        open={formOpen}
        editing={editing}
        products={products}
        onClose={() => setFormOpen(false)}
        onSaved={(data, wasEdit) => {
          applyResponse(data);
          setFormOpen(false);
          toast.success(wasEdit ? "Descuento actualizado" : "Descuento creado");
        }}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="¿Eliminar este descuento?"
        description={
          deleteTarget
            ? "Se eliminará “" + deleteTarget.name + "”. Los productos volverán a su precio normal en la tienda. Tus precios base no cambian."
            : undefined
        }
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*                               Form                                  */
/* ------------------------------------------------------------------ */

type FormState = {
  name: string;
  badgeText: string;
  type: DiscountType;
  value: string;
  scope: DiscountScope;
  targetCategories: string[];
  targetProductIds: string[];
  startsLocal: string;
  endsLocal: string;
  isActive: boolean;
};

function initialForm(d: DiscountView | null): FormState {
  if (!d) {
    return {
      name: "",
      badgeText: "",
      type: "percentage",
      value: "10",
      scope: "all",
      targetCategories: [],
      targetProductIds: [],
      startsLocal: "",
      endsLocal: "",
      isActive: true,
    };
  }
  return {
    name: d.name,
    badgeText: d.badgeText ?? "",
    type: d.type,
    value: String(d.value),
    scope: d.scope,
    targetCategories: d.targetCategories,
    targetProductIds: d.targetProductIds,
    startsLocal: isoToBogotaLocal(d.startsAt),
    endsLocal: isoToBogotaLocal(d.endsAt),
    isActive: d.isActive,
  };
}

const SCOPE_ICONS: Record<DiscountScope, typeof Store> = { all: Store, category: Layers, products: Tag };

function pad(n: number) {
  return String(n).padStart(2, "0");
}
function localFromDate(d: Date) {
  return isoToBogotaLocal(d);
}
/** Bogotá "YYYY-MM-DDTHH:mm" of the last minute of the current month. */
function endOfMonthLocal(): string {
  const nowLocal = isoToBogotaLocal(new Date());
  const [y, m] = nowLocal.split("T")[0].split("-").map(Number);
  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return y + "-" + pad(m) + "-" + pad(lastDay) + "T23:59";
}

function DiscountFormModal({
  open,
  editing,
  products,
  onClose,
  onSaved,
}: {
  open: boolean;
  editing: DiscountView | null;
  products: DiscountProductOption[];
  onClose: () => void;
  onSaved: (data: ListResponse, wasEdit: boolean) => void;
}) {
  const [form, setForm] = useState<FormState>(() => initialForm(editing));
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (open) setForm(initialForm(editing));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const set = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [products]);

  const value = Math.round(Number(form.value));
  const valueOk =
    Number.isFinite(value) && (form.type === "percentage" ? value >= 1 && value <= 95 : value >= 100);

  const draft = useMemo(
    () => ({
      id: editing?.id ?? Number.MAX_SAFE_INTEGER,
      name: form.name || "Nuevo descuento",
      badgeText: form.badgeText,
      type: form.type,
      value: valueOk ? value : 0,
      scope: form.scope,
      targetCategories: form.targetCategories,
      targetProductIds: form.targetProductIds,
      startsAt: bogotaLocalToIso(form.startsLocal),
      endsAt: bogotaLocalToIso(form.endsLocal),
      isActive: true,
    }),
    [editing, form, value, valueOk]
  );

  const affected = productsAffectedByDiscount(draft, products);
  const preview = affected.slice(0, 3);
  const startsIso = draft.startsAt;
  const endsIso = draft.endsAt;
  const datesOk = !(startsIso && endsIso && new Date(endsIso) <= new Date(startsIso));
  const scopeOk =
    form.scope === "all" ||
    (form.scope === "category" && form.targetCategories.length > 0) ||
    (form.scope === "products" && form.targetProductIds.length > 0);
  const valid = form.name.trim().length >= 2 && valueOk && scopeOk && datesOk;

  const preset = (kind: "24h" | "7d" | "month") => {
    const startLocal = form.startsLocal || isoToBogotaLocal(new Date());
    const startIso = bogotaLocalToIso(startLocal) ?? new Date().toISOString();
    if (kind === "24h") set({ startsLocal: form.startsLocal, endsLocal: localFromDate(new Date(new Date(startIso).getTime() + 24 * 3600 * 1000)) });
    if (kind === "7d") set({ startsLocal: form.startsLocal, endsLocal: localFromDate(new Date(new Date(startIso).getTime() + 7 * 24 * 3600 * 1000)) });
    if (kind === "month") set({ endsLocal: endOfMonthLocal() });
  };

  const toggleIn = (key: "targetCategories" | "targetProductIds", v: string) => {
    const cur = form[key];
    set({ [key]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] } as Partial<FormState>);
  };

  const submit = async () => {
    if (!valid) {
      toast.error("Revisa el nombre, el valor, el alcance y las fechas del descuento.");
      return;
    }
    setSaving(true);
    try {
      const body = {
        name: form.name.trim(),
        badgeText: form.badgeText.trim() || null,
        type: form.type,
        value,
        scope: form.scope,
        targetCategories: form.scope === "category" ? form.targetCategories : [],
        targetProductIds: form.scope === "products" ? form.targetProductIds : [],
        startsAt: startsIso,
        endsAt: endsIso,
        isActive: form.isActive,
      };
      const data = editing
        ? await apiFetch<ListResponse>("/api/admin/discounts/" + editing.id, { method: "PATCH", body: JSON.stringify(body) })
        : await apiFetch<ListResponse>("/api/admin/discounts", { method: "POST", body: JSON.stringify(body) });
      onSaved(data, !!editing);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? "Editar descuento" : "Nuevo descuento"}
      subtitle="El precio base de tus productos no cambia: el descuento se calcula encima."
      footer={
        <div className="flex justify-end gap-2.5">
          <Button variant="outline" onClick={onClose} disabled={saving} className="flex-1 sm:flex-none">
            Cancelar
          </Button>
          <Button onClick={submit} disabled={saving || !valid} className="flex-1 sm:flex-none">
            {saving ? "Guardando..." : editing ? "Guardar cambios" : "Crear descuento"}
          </Button>
        </div>
      }
    >
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        <Field label="Nombre *">
          <TextInput value={form.name} maxLength={120} onChange={(e) => set({ name: e.target.value })} placeholder="Ej. Navidad y lanzamiento" />
        </Field>
        <Field label="Etiqueta (opcional)" hint="Texto de la insignia en la tienda. Si la dejas vacía se usa “-10%” o “-$10.000”.">
          <TextInput value={form.badgeText} maxLength={40} onChange={(e) => set({ badgeText: e.target.value })} placeholder="Ej. 10% OFF · Navidad" />
        </Field>
      </div>

      <h3 className="text-[11px] tracking-[0.14em] uppercase text-taupe font-bold mb-3">Tipo de descuento</h3>
      <div className="grid sm:grid-cols-[1fr_180px] gap-3 mb-6">
        <div className="grid grid-cols-2 gap-2">
          {(["percentage", "fixed"] as DiscountType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set({ type: t, value: t === form.type ? form.value : t === "percentage" ? "10" : "" })}
              aria-pressed={form.type === t}
              className={
                "rounded-xl border-2 px-3 py-2.5 text-[13.5px] font-bold transition-colors " +
                (form.type === t ? "border-charcoal bg-sand" : "border-stone bg-white text-taupe hover:text-foreground")
              }
            >
              {t === "percentage" ? "Porcentaje (%)" : "Valor fijo ($ COP)"}
            </button>
          ))}
        </div>
        <Field label={form.type === "percentage" ? "Porcentaje (1–95)" : "Valor en COP"}>
          <TextInput
            type="number"
            inputMode="numeric"
            min={form.type === "percentage" ? 1 : 100}
            max={form.type === "percentage" ? 95 : undefined}
            step={form.type === "percentage" ? 1 : 100}
            value={form.value}
            onChange={(e) => set({ value: e.target.value })}
            placeholder={form.type === "percentage" ? "10" : "10000"}
          />
        </Field>
      </div>

      <h3 className="text-[11px] tracking-[0.14em] uppercase text-taupe font-bold mb-3">Alcance</h3>
      <div className="grid sm:grid-cols-3 gap-2 mb-3">
        {(["all", "category", "products"] as DiscountScope[]).map((s) => {
          const Icon = SCOPE_ICONS[s];
          return (
            <button
              key={s}
              type="button"
              onClick={() => set({ scope: s })}
              aria-pressed={form.scope === s}
              className={
                "flex items-center gap-2.5 rounded-xl border-2 px-3.5 py-3 text-left text-[13.5px] font-bold transition-colors " +
                (form.scope === s ? "border-charcoal bg-sand" : "border-stone bg-white text-taupe hover:text-foreground")
              }
            >
              <Icon size={17} strokeWidth={1.8} />
              {DISCOUNT_SCOPE_LABELS[s]}
            </button>
          );
        })}
      </div>

      {form.scope === "category" && (
        <div className="border border-stone rounded-xl p-3 mb-6 bg-sand/30">
          {categories.length === 0 ? (
            <p className="text-sm text-taupe">No hay categorías disponibles.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-1.5">
              {categories.map((c) => (
                <label key={c.name} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-white cursor-pointer text-[14px]">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-[#1C1B19]"
                    checked={form.targetCategories.includes(c.name)}
                    onChange={() => toggleIn("targetCategories", c.name)}
                  />
                  <span className="flex-1">{c.name}</span>
                  <span className="text-xs text-taupe">{c.count}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {form.scope === "products" && (
        <div className="border border-stone rounded-xl p-2 mb-6 bg-sand/30 max-h-[280px] overflow-y-auto">
          {products.map((p) => (
            <label key={p.id} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 accent-[#1C1B19]"
                checked={form.targetProductIds.includes(p.id)}
                onChange={() => toggleIn("targetProductIds", p.id)}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover bg-sand" />
              <span className="flex-1 min-w-0">
                <span className="block text-[14px] font-semibold truncate">{p.shortName}</span>
                <span className="block text-xs text-taupe truncate">
                  {p.category}
                  {!p.isVisible ? " · oculto" : ""}
                </span>
              </span>
              <span className="text-[13px] font-semibold whitespace-nowrap">{formatCOP(p.price)}</span>
            </label>
          ))}
        </div>
      )}
      {form.scope === "all" && <div className="mb-6" />}

      <h3 className="text-[11px] tracking-[0.14em] uppercase text-taupe font-bold mb-3">Vigencia (opcional)</h3>
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Fecha y hora de inicio" hint="Si lo dejas vacío, empieza de inmediato.">
          <TextInput type="datetime-local" value={form.startsLocal} onChange={(e) => set({ startsLocal: e.target.value })} />
        </Field>
        <Field label="Fecha y hora de fin" hint="Si pones fecha límite, se apaga automáticamente.">
          <TextInput type="datetime-local" value={form.endsLocal} onChange={(e) => set({ endsLocal: e.target.value })} />
        </Field>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-3">
        <span className="text-xs text-taupe">Terminar en:</span>
        {[
          ["24h", "24 horas"],
          ["7d", "7 días"],
          ["month", "Hasta fin de mes"],
        ].map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => preset(k as "24h" | "7d" | "month")}
            className="rounded-full border border-stone bg-white px-3 py-1 text-[12.5px] font-bold text-taupe hover:text-foreground hover:bg-sand"
          >
            {label}
          </button>
        ))}
        {(form.startsLocal || form.endsLocal) && (
          <button type="button" onClick={() => set({ startsLocal: "", endsLocal: "" })} className="text-[12.5px] font-bold text-taupe underline hover:text-foreground">
            Quitar fechas
          </button>
        )}
      </div>
      <p className="text-xs text-taupe mt-2">Las horas se interpretan en hora de Colombia (Bogotá).</p>
      {!datesOk && <p className="text-xs text-red-700 font-semibold mt-1">La fecha de fin debe ser posterior a la de inicio.</p>}

      <div className="mt-5">
        <Toggle checked={form.isActive} onChange={(v) => set({ isActive: v })} label={form.isActive ? "Activo" : "Pausado"} />
      </div>

      {/* Live preview */}
      <div className="mt-6 rounded-2xl border border-stone bg-sand/50 p-4">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 className="text-[11px] tracking-[0.14em] uppercase text-taupe font-bold">Vista previa</h3>
          {valueOk && <BadgePreview label={getDiscountBadgeLabel(draft)} />}
        </div>
        {!valueOk ? (
          <p className="text-sm text-taupe">Escribe un valor válido para ver la vista previa.</p>
        ) : affected.length === 0 ? (
          <p className="text-sm text-taupe">Ningún producto entra en este alcance todavía.</p>
        ) : (
          <>
            <ul className="space-y-2">
              {preview.map((p) => {
                const applies = discountAppliesToProduct(draft, p);
                const next = applies ? computeDiscountedPrice(p.price, draft) : p.price;
                return (
                  <li key={p.id} className="flex items-center gap-3 bg-white rounded-xl px-3 py-2 border border-stone">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt="" className="w-9 h-9 rounded-lg object-cover bg-sand" />
                    <span className="flex-1 min-w-0 text-[13.5px] font-semibold truncate">{p.shortName}</span>
                    <span className="text-[13px] whitespace-nowrap">
                      <span className="text-taupe line-through">{formatCOP(p.price)}</span>
                      <span className="mx-1.5 text-taupe">→</span>
                      <span className="font-bold">{formatCOP(next)}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-taupe mt-2.5">
              Aplica a {affected.length} {affected.length === 1 ? "producto" : "productos"}
              {affected.length > preview.length ? " (mostrando " + preview.length + ")" : ""}.
              {startsIso && new Date(startsIso) > new Date() ? " Empieza el " + formatDiscountDateTime(startsIso) + "." : ""}
              {endsIso ? " Termina el " + formatDiscountDateTime(endsIso) + "." : ""}
              {!form.isActive ? " Está pausado: no se mostrará hasta que lo actives." : ""}
            </p>
          </>
        )}
      </div>
    </Modal>
  );
}

