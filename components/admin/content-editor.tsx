"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { SiteContent, SiteContentKey } from "@/lib/types";
import { Button, Card, Field, ListEditor, TextArea, TextInput } from "@/components/admin/ui";
import { apiFetch } from "@/components/admin/ui";

type Tab = "general" | "hero" | "testimonials" | "faq" | "trust";
const TABS: { key: Tab; label: string }[] = [
  { key: "general", label: "General" },
  { key: "hero", label: "Hero" },
  { key: "testimonials", label: "Testimonios" },
  { key: "faq", label: "FAQ" },
  { key: "trust", label: "Confianza y Cómo comprar" },
];

function moveItem<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = [...arr];
  const [x] = next.splice(from, 1);
  next.splice(to, 0, x);
  return next;
}

function ItemActions({ idx, total, onMove, onDelete }: { idx: number; total: number; onMove: (to: number) => void; onDelete: () => void }) {
  return (
    <div className="flex gap-1">
      <button type="button" onClick={() => onMove(idx - 1)} disabled={idx === 0} className="p-1.5 rounded-lg hover:bg-sand disabled:opacity-30" aria-label="Subir">
        <ArrowUp size={15} />
      </button>
      <button type="button" onClick={() => onMove(idx + 1)} disabled={idx === total - 1} className="p-1.5 rounded-lg hover:bg-sand disabled:opacity-30" aria-label="Bajar">
        <ArrowDown size={15} />
      </button>
      <button type="button" onClick={onDelete} className="p-1.5 rounded-lg text-red-600 hover:bg-red-50" aria-label="Eliminar">
        <Trash2 size={15} />
      </button>
    </div>
  );
}

export default function ContentEditor({ initial }: { initial: SiteContent }) {
  const [tab, setTab] = useState<Tab>("general");
  const [c, setC] = useState<SiteContent>(initial);
  const [saving, setSaving] = useState<string | null>(null);

  const patch = <K extends SiteContentKey>(key: K, value: Partial<SiteContent[K]>) =>
    setC((prev) => ({ ...prev, [key]: { ...prev[key], ...value } }));

  const save = async (keys: SiteContentKey[]) => {
    setSaving(keys.join(","));
    try {
      for (const key of keys) {
        const res = await apiFetch<{ value: SiteContent[typeof key] }>(`/api/admin/content/${key}`, {
          method: "PUT",
          body: JSON.stringify(c[key]),
        });
        setC((prev) => ({ ...prev, [key]: res.value }));
      }
      toast.success("Guardado. Ya se ve en la tienda.");
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(null);
    }
  };

  const SaveBar = ({ keys }: { keys: SiteContentKey[] }) => (
    <div className="flex justify-end pt-2">
      <Button onClick={() => save(keys)} disabled={saving !== null} className="min-w-[150px]">
        {saving === keys.join(",") ? "Guardando..." : "Guardar y publicar"}
      </Button>
    </div>
  );

  const g = c.general;
  const h = c.hero;

  return (
    <div className="space-y-5">
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-[13.5px] font-semibold border transition-colors ${
              tab === t.key ? "bg-charcoal text-white border-charcoal" : "bg-white border-stone text-taupe hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "general" && (
        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-serif text-xl">Barra de anuncio y datos de contacto</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Anuncio (texto en negrilla)">
              <TextInput value={g.announcementHighlight} onChange={(e) => patch("general", { announcementHighlight: e.target.value })} />
            </Field>
            <Field label="Anuncio (resto del texto)">
              <TextInput value={g.announcementText} onChange={(e) => patch("general", { announcementText: e.target.value })} />
            </Field>
            <Field label="Número de WhatsApp" hint="Solo dígitos con indicativo, ej. 573001273555">
              <TextInput inputMode="numeric" value={g.whatsappNumber} onChange={(e) => patch("general", { whatsappNumber: e.target.value.replace(/\D/g, "") })} />
            </Field>
            <Field label="WhatsApp como se muestra">
              <TextInput value={g.whatsappDisplay} onChange={(e) => patch("general", { whatsappDisplay: e.target.value })} />
            </Field>
            <Field label="Correo">
              <TextInput type="email" value={g.email} onChange={(e) => patch("general", { email: e.target.value })} />
            </Field>
            <Field label="Instagram (sin @)">
              <TextInput value={g.instagramHandle} onChange={(e) => patch("general", { instagramHandle: e.target.value.replace(/^@/, "") })} />
            </Field>
            <Field label="Texto de envíos" className="sm:col-span-2">
              <TextInput value={g.shippingText} onChange={(e) => patch("general", { shippingText: e.target.value })} />
            </Field>
          </div>
          <div className="border-t border-stone pt-4 space-y-4">
            <h3 className="font-serif text-lg">Sección de contacto</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Etiqueta">
                <TextInput value={c.contact.eyebrow} onChange={(e) => patch("contact", { eyebrow: e.target.value })} />
              </Field>
              <Field label="Título">
                <TextInput value={c.contact.title} onChange={(e) => patch("contact", { title: e.target.value })} />
              </Field>
              <Field label="Texto introductorio" className="sm:col-span-2">
                <TextArea value={c.contact.intro} onChange={(e) => patch("contact", { intro: e.target.value })} />
              </Field>
              <Field label="Título tarjeta WhatsApp">
                <TextInput value={c.contact.whatsappTitle} onChange={(e) => patch("contact", { whatsappTitle: e.target.value })} />
              </Field>
              <Field label="Texto tarjeta WhatsApp">
                <TextArea value={c.contact.whatsappText} onChange={(e) => patch("contact", { whatsappText: e.target.value })} />
              </Field>
            </div>
          </div>
          <SaveBar keys={["general", "contact"]} />
        </Card>
      )}

      {tab === "hero" && (
        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-serif text-xl">Portada (hero)</h2>
          <Field label="Texto superior (eyebrow)">
            <TextInput value={h.eyebrow} onChange={(e) => patch("hero", { eyebrow: e.target.value })} />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Título">
              <TextInput value={h.title} onChange={(e) => patch("hero", { title: e.target.value })} />
            </Field>
            <Field label="Título (parte en cursiva)">
              <TextInput value={h.titleAccent} onChange={(e) => patch("hero", { titleAccent: e.target.value })} />
            </Field>
          </div>
          <Field label="Subtítulo">
            <TextArea value={h.subtitle} onChange={(e) => patch("hero", { subtitle: e.target.value })} />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Botón principal">
              <TextInput value={h.primaryCta} onChange={(e) => patch("hero", { primaryCta: e.target.value })} />
            </Field>
            <Field label="Botón secundario (WhatsApp)">
              <TextInput value={h.secondaryCta} onChange={(e) => patch("hero", { secondaryCta: e.target.value })} />
            </Field>
            <Field label="Nota de envío" className="sm:col-span-2">
              <TextInput value={h.shippingNote} onChange={(e) => patch("hero", { shippingNote: e.target.value })} />
            </Field>
            <Field label="Sello: título">
              <TextInput value={h.badgeTitle} onChange={(e) => patch("hero", { badgeTitle: e.target.value })} />
            </Field>
            <Field label="Sello: subtítulo">
              <TextInput value={h.badgeSubtitle} onChange={(e) => patch("hero", { badgeSubtitle: e.target.value })} />
            </Field>
          </div>
          <SaveBar keys={["hero"]} />
        </Card>
      )}

      {tab === "testimonials" && (
        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-serif text-xl">Testimonios</h2>
          {c.testimonials.items.map((t, idx) => (
            <div key={idx} className="border border-stone rounded-xl p-4 space-y-3 bg-sand/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-taupe">Testimonio {idx + 1}</span>
                <ItemActions
                  idx={idx}
                  total={c.testimonials.items.length}
                  onMove={(to) => patch("testimonials", { items: moveItem(c.testimonials.items, idx, to) })}
                  onDelete={() => patch("testimonials", { items: c.testimonials.items.filter((_, i) => i !== idx) })}
                />
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <Field label="Nombre">
                  <TextInput
                    value={t.name}
                    onChange={(e) => {
                      const items = [...c.testimonials.items];
                      items[idx] = { ...t, name: e.target.value };
                      patch("testimonials", { items });
                    }}
                  />
                </Field>
                <Field label="Tipo de piel">
                  <TextInput
                    value={t.skinType}
                    onChange={(e) => {
                      const items = [...c.testimonials.items];
                      items[idx] = { ...t, skinType: e.target.value };
                      patch("testimonials", { items });
                    }}
                  />
                </Field>
                <Field label="Calificación">
                  <select
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone bg-white text-[14.5px]"
                    value={t.rating}
                    onChange={(e) => {
                      const items = [...c.testimonials.items];
                      items[idx] = { ...t, rating: Number(e.target.value) };
                      patch("testimonials", { items });
                    }}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{"★".repeat(n)} ({n})</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Comentario">
                <TextArea
                  value={t.comment}
                  onChange={(e) => {
                    const items = [...c.testimonials.items];
                    items[idx] = { ...t, comment: e.target.value };
                    patch("testimonials", { items });
                  }}
                />
              </Field>
            </div>
          ))}
          <Button variant="outline" onClick={() => patch("testimonials", { items: [...c.testimonials.items, { name: "", skinType: "", comment: "", rating: 5 }] })}>
            <Plus size={15} /> Agregar testimonio
          </Button>
          <SaveBar keys={["testimonials"]} />
        </Card>
      )}

      {tab === "faq" && (
        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-serif text-xl">Preguntas frecuentes</h2>
          {c.faq.items.map((q, idx) => (
            <div key={idx} className="border border-stone rounded-xl p-4 space-y-3 bg-sand/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-taupe">Pregunta {idx + 1}</span>
                <ItemActions
                  idx={idx}
                  total={c.faq.items.length}
                  onMove={(to) => patch("faq", { items: moveItem(c.faq.items, idx, to) })}
                  onDelete={() => patch("faq", { items: c.faq.items.filter((_, i) => i !== idx) })}
                />
              </div>
              <Field label="Pregunta">
                <TextInput
                  value={q.question}
                  onChange={(e) => {
                    const items = [...c.faq.items];
                    items[idx] = { ...q, question: e.target.value };
                    patch("faq", { items });
                  }}
                />
              </Field>
              <Field label="Respuesta">
                <TextArea
                  value={q.answer}
                  onChange={(e) => {
                    const items = [...c.faq.items];
                    items[idx] = { ...q, answer: e.target.value };
                    patch("faq", { items });
                  }}
                />
              </Field>
            </div>
          ))}
          <Button variant="outline" onClick={() => patch("faq", { items: [...c.faq.items, { question: "", answer: "" }] })}>
            <Plus size={15} /> Agregar pregunta
          </Button>
          <SaveBar keys={["faq"]} />
        </Card>
      )}

      {tab === "trust" && (
        <div className="space-y-5">
          <Card className="p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl">Franja de confianza</h2>
            {c.trust_strip.items.map((it, idx) => (
              <div key={idx} className="grid sm:grid-cols-[1fr_1.4fr_auto] gap-3 items-end">
                <Field label={`Título ${idx + 1}`}>
                  <TextInput
                    value={it.title}
                    onChange={(e) => {
                      const items = [...c.trust_strip.items];
                      items[idx] = { ...it, title: e.target.value };
                      patch("trust_strip", { items });
                    }}
                  />
                </Field>
                <Field label="Descripción">
                  <TextInput
                    value={it.desc}
                    onChange={(e) => {
                      const items = [...c.trust_strip.items];
                      items[idx] = { ...it, desc: e.target.value };
                      patch("trust_strip", { items });
                    }}
                  />
                </Field>
                <ItemActions
                  idx={idx}
                  total={c.trust_strip.items.length}
                  onMove={(to) => patch("trust_strip", { items: moveItem(c.trust_strip.items, idx, to) })}
                  onDelete={() => patch("trust_strip", { items: c.trust_strip.items.filter((_, i) => i !== idx) })}
                />
              </div>
            ))}
            {c.trust_strip.items.length < 8 && (
              <Button variant="outline" onClick={() => patch("trust_strip", { items: [...c.trust_strip.items, { title: "", desc: "" }] })}>
                <Plus size={15} /> Agregar elemento
              </Button>
            )}
            <SaveBar keys={["trust_strip"]} />
          </Card>

          <Card className="p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-xl">Cómo comprar</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Etiqueta">
                <TextInput value={c.how_to_buy.eyebrow} onChange={(e) => patch("how_to_buy", { eyebrow: e.target.value })} />
              </Field>
              <Field label="Título">
                <TextInput value={c.how_to_buy.title} onChange={(e) => patch("how_to_buy", { title: e.target.value })} />
              </Field>
              <Field label="Texto" className="sm:col-span-2">
                <TextArea value={c.how_to_buy.subtitle} onChange={(e) => patch("how_to_buy", { subtitle: e.target.value })} />
              </Field>
            </div>
            <ListEditor
              label="Métodos de pago y chips"
              items={c.how_to_buy.paymentMethods}
              onChange={(v) => patch("how_to_buy", { paymentMethods: v })}
              placeholder="Ej: Bre-B"
            />
            <div className="space-y-3">
              <span className="block text-[13px] font-semibold">Pasos</span>
              {c.how_to_buy.steps.map((s, idx) => (
                <div key={idx} className="grid sm:grid-cols-[1fr_1.4fr_auto] gap-3 items-end">
                  <Field label={`Paso ${String(idx + 1).padStart(2, "0")}`}>
                    <TextInput
                      value={s.title}
                      onChange={(e) => {
                        const steps = [...c.how_to_buy.steps];
                        steps[idx] = { ...s, title: e.target.value };
                        patch("how_to_buy", { steps });
                      }}
                    />
                  </Field>
                  <Field label="Descripción">
                    <TextInput
                      value={s.desc}
                      onChange={(e) => {
                        const steps = [...c.how_to_buy.steps];
                        steps[idx] = { ...s, desc: e.target.value };
                        patch("how_to_buy", { steps });
                      }}
                    />
                  </Field>
                  <ItemActions
                    idx={idx}
                    total={c.how_to_buy.steps.length}
                    onMove={(to) => patch("how_to_buy", { steps: moveItem(c.how_to_buy.steps, idx, to) })}
                    onDelete={() => patch("how_to_buy", { steps: c.how_to_buy.steps.filter((_, i) => i !== idx) })}
                  />
                </div>
              ))}
              {c.how_to_buy.steps.length < 8 && (
                <Button variant="outline" onClick={() => patch("how_to_buy", { steps: [...c.how_to_buy.steps, { title: "", desc: "" }] })}>
                  <Plus size={15} /> Agregar paso
                </Button>
              )}
            </div>
            <SaveBar keys={["how_to_buy"]} />
          </Card>
        </div>
      )}
    </div>
  );
}
