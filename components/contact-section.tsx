"use client";

import { useState, FormEvent } from "react";
import { getWhatsAppLink } from "@/lib/products";

type FormStatus = "idle" | "loading" | "success" | "error";

function WhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.56 4.19 1.61 6.01L4 29l8.13-1.57a12.02 12.02 0 0 0 3.9.65h.01C22.68 28.08 28 22.68 28 16.05 28 9.4 22.68 3 16.04 3Zm0 22.1h-.01c-1.2 0-2.37-.32-3.4-.93l-.24-.15-4.82.93.97-4.7-.16-.25a9.9 9.9 0 0 1-1.52-5.27c0-5.5 4.48-9.97 9.99-9.97 5.5 0 9.96 4.47 9.96 9.98 0 5.5-4.46 10.36-9.96 10.36Zm5.47-7.48c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    celular: "",
    mensaje: "",
  });

  const whatsAppUrl = getWhatsAppLink(
    "Hola DO DO I, quiero asesoría para mi rutina de skincare"
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "59ab7f93-68bc-4b3e-9735-4d2ec57225de",
          subject: "Nuevo mensaje desde dodoiskin.com",
          from_name: "DO DO I Web",
          name: formData.nombre,
          email: formData.correo,
          celular: formData.celular || "No proporcionado",
          message: formData.mensaje,
          botcheck: "",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setFormData({ nombre: "", correo: "", celular: "", mensaje: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setStatus("idle");
  };

  return (
    <section id="contacto" className="py-26 bg-sand max-lg:py-17">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-16 items-center max-lg:grid-cols-1 max-lg:gap-10">
          {/* Left Column - Form */}
          <div>
            <span className="eyebrow">Contáctanos</span>
            <h2 className="font-serif text-[clamp(34px,4vw,52px)] mt-3.5 mb-4">
              Escríbenos un mensaje
            </h2>
            <p className="text-muted-foreground mb-8">
              ¿Tienes una pregunta o quieres más información? Completa el
              formulario y te responderemos pronto.
            </p>

            {status === "success" ? (
              <div className="bg-white rounded-2xl p-8 border border-stone text-center">
                <div className="w-16 h-16 bg-sand-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">✓</span>
                </div>
                <h3 className="font-serif text-2xl mb-2">
                  ¡Gracias por escribirnos!
                </h3>
                <p className="text-muted-foreground mb-6">
                  Te responderemos pronto a tu correo.
                </p>
                <button
                  onClick={resetForm}
                  className="btn btn-outline"
                  type="button"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot field - hidden from users */}
                <input
                  type="text"
                  name="botcheck"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-semibold mb-2"
                  >
                    Nombre <span className="text-taupe">*</span>
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    required
                    value={formData.nombre}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone bg-white focus:outline-none focus:ring-2 focus:ring-taupe/30 focus:border-taupe transition-colors"
                    placeholder="Tu nombre"
                    disabled={status === "loading"}
                  />
                </div>

                <div>
                  <label
                    htmlFor="correo"
                    className="block text-sm font-semibold mb-2"
                  >
                    Correo electrónico <span className="text-taupe">*</span>
                  </label>
                  <input
                    type="email"
                    id="correo"
                    name="correo"
                    required
                    value={formData.correo}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone bg-white focus:outline-none focus:ring-2 focus:ring-taupe/30 focus:border-taupe transition-colors"
                    placeholder="tu@correo.com"
                    disabled={status === "loading"}
                  />
                </div>

                <div>
                  <label
                    htmlFor="celular"
                    className="block text-sm font-semibold mb-2"
                  >
                    Celular{" "}
                    <span className="text-muted-foreground font-normal">
                      (opcional)
                    </span>
                  </label>
                  <input
                    type="tel"
                    id="celular"
                    name="celular"
                    value={formData.celular}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone bg-white focus:outline-none focus:ring-2 focus:ring-taupe/30 focus:border-taupe transition-colors"
                    placeholder="+57 300 000 0000"
                    disabled={status === "loading"}
                  />
                </div>

                <div>
                  <label
                    htmlFor="mensaje"
                    className="block text-sm font-semibold mb-2"
                  >
                    Mensaje <span className="text-taupe">*</span>
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    required
                    rows={4}
                    value={formData.mensaje}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone bg-white focus:outline-none focus:ring-2 focus:ring-taupe/30 focus:border-taupe transition-colors resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                    disabled={status === "loading"}
                  />
                </div>

                {status === "error" && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
                    <p className="font-semibold mb-1">
                      Hubo un error al enviar tu mensaje.
                    </p>
                    <p>
                      Por favor intenta de nuevo o{" "}
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-semibold"
                      >
                        escríbenos por WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn btn-cta w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    "Enviar mensaje"
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column - WhatsApp Alternative */}
          <div className="bg-white rounded-3xl p-10 border border-stone max-lg:order-first max-lg:p-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-sand rounded-full flex items-center justify-center mx-auto mb-6">
                <WhatsAppIcon className="w-10 h-10 text-foreground" />
              </div>
              <h3 className="font-serif text-2xl mb-3">
                ¿Prefieres WhatsApp?
              </h3>
              <p className="text-muted-foreground mb-6">
                Si quieres una respuesta más rápida o asesoría personalizada,
                escríbenos directamente por WhatsApp.
              </p>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cta w-full justify-center"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Escribir por WhatsApp
              </a>
              <p className="text-sm text-muted-foreground mt-4">
                +57 300 127 3555
              </p>
            </div>

            {/* Additional info */}
            <div className="mt-8 pt-8 border-t border-stone space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-taupe text-lg">✉</span>
                <div>
                  <p className="font-semibold text-sm">Email</p>
                  <p className="text-muted-foreground text-sm">
                    dodoiskincare1009@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-taupe text-lg">📍</span>
                <div>
                  <p className="font-semibold text-sm">Envíos</p>
                  <p className="text-muted-foreground text-sm">
                    A toda Colombia, 2–5 días hábiles
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
