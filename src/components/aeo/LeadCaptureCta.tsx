"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CALCULATOR_PREFILL_EVENT,
  LEGACY_CALCULATOR_PREFILL_EVENT,
  type CalculatorPrefillDetail,
} from "@/components/aeo/InteractiveCalculator";
import { nicheConfig } from "@/config/niche.config";

export function LeadCaptureCta() {
  const { monetization, areaServed } = nicheConfig;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(areaServed[0] ?? "Málaga");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    function onPrefill(event: Event) {
      const customEvent = event as CustomEvent<Partial<CalculatorPrefillDetail>>;
      if (!customEvent.detail) return;
      if (customEvent.detail.city) setCity(customEvent.detail.city);
      if (customEvent.detail.details) setDetails(customEvent.detail.details);
      setStatus("idle");
    }

    window.addEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
    window.addEventListener(LEGACY_CALCULATOR_PREFILL_EVENT, onPrefill);
    return () => {
      window.removeEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
      window.removeEventListener(LEGACY_CALCULATOR_PREFILL_EVENT, onPrefill);
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    if (monetization.webhookUrl) {
      try {
        const res = await fetch(monetization.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            city,
            details,
            sourceUrl: typeof window !== "undefined" ? window.location.href : "",
            timestamp: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Webhook error");
        setStatus("sent");
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    // Fallback cero-backend: abre WhatsApp con los datos estructurados del lead
    const text = encodeURIComponent(
      `Hola, solicito presupuesto en ${city}.\nNombre: ${name}\nTeléfono: ${phone}\nDetalles: ${details}`
    );
    window.open(`https://wa.me/${monetization.whatsappNumber}?text=${text}`, "_blank", "noopener");
    setStatus("sent");
  }

  return (
    <section
      id="presupuesto"
      aria-labelledby="lead-cta-heading"
      className="bg-slate-50 border-t border-slate-200 py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800 mb-3">
            Presupuesto técnico gratuito
          </span>
          <h2 id="lead-cta-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {monetization.ctaTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            {monetization.ctaSubtitle}
          </p>

          <ul className="mt-6 space-y-3 text-sm font-medium text-slate-700">
            {[
              "Diagnóstico técnico de humedad y soporte sin coste",
              "Comparativa de poliuretano, poliurea o resina transparente",
              "Garantía escrita de 10 a 15 años por aplicador homologado",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-5 w-5 shrink-0 text-[var(--theme-accent)] mt-0.5"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-2xs">
            <p className="font-bold text-slate-900">{nicheConfig.author.name}</p>
            <p className="mt-0.5">{nicheConfig.author.role}</p>
            <p className="mt-2 pt-2 border-t border-slate-100 font-medium text-slate-700">
              Cobertura: {areaServed.join(" · ")}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 rounded-2xl border border-slate-200 bg-white shadow-lg p-6 sm:p-8">
          {status === "sent" ? (
            <div
              role="status"
              className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-sm text-emerald-900 font-medium flex flex-wrap items-center justify-between gap-3"
            >
              <span>
                Solicitud recibida. Un técnico especialista en {city} se pondrá en contacto contigo.
              </span>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-xs font-bold text-[var(--theme-accent)] underline underline-offset-2 hover:text-slate-900 cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2" aria-labelledby="lead-cta-heading">
              <div>
                <label
                  htmlFor="lead-name"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Nombre <span aria-hidden="true" className="text-[var(--theme-accent)]">*</span>
                </label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Carlos"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-phone"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Teléfono / WhatsApp <span aria-hidden="true" className="text-[var(--theme-accent)]">*</span>
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="600 000 000"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-city"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Municipio
                </label>
                <select
                  id="lead-city"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
                >
                  {areaServed.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="lead-details"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Metros aproximados y tipo de suelo <span aria-hidden="true" className="text-[var(--theme-accent)]">*</span>
                </label>
                <input
                  id="lead-details"
                  name="details"
                  type="text"
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ej. 75 m², gres con filtraciones"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                <p className="text-xs text-slate-600">
                  Sin spam · Comparativa independiente · Respuesta en &lt;24 h
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full sm:w-auto min-h-[44px] rounded-lg bg-[var(--theme-accent)] px-6 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors cursor-pointer disabled:opacity-50 shadow-xs"
                >
                  {status === "sending" ? "Enviando..." : monetization.ctaButtonText}
                </button>
              </div>

              {status === "error" ? (
                <p role="alert" className="sm:col-span-2 text-xs font-semibold text-red-700">
                  Error al enviar. Inténtalo de nuevo o contáctanos por WhatsApp.
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
