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
      className="my-12 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-[var(--theme-text)]">{monetization.ctaTitle}</h2>
      <p className="mt-1 text-sm text-[var(--theme-muted)]">{monetization.ctaSubtitle}</p>

      {status === "sent" ? (
        <div className="mt-4 rounded-lg bg-[var(--theme-badge)]/15 border border-[var(--theme-badge)]/30 p-4 text-sm text-[var(--theme-badge)] font-medium flex flex-wrap items-center justify-between gap-3">
          <span>
            Solicitud recibida. Un técnico especialista en {city} se pondrá en contacto contigo.
          </span>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-xs font-semibold text-[var(--theme-accent)] underline underline-offset-2 hover:text-[var(--theme-text)] cursor-pointer"
          >
            Enviar otra consulta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-name"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Nombre
            </label>
            <input
              id="lead-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Carlos"
              className="w-full min-h-[44px] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="lead-phone"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Teléfono / WhatsApp
            </label>
            <input
              id="lead-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="600 000 000"
              className="w-full min-h-[44px] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="lead-city"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Municipio
            </label>
            <select
              id="lead-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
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
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Metros aproximados y tipo de suelo
            </label>
            <input
              id="lead-details"
              type="text"
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Ej. 75 m², gres con filtraciones"
              className="w-full min-h-[44px] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-[var(--theme-muted)]">
              Sin spam · Comparativa independiente · Presupuesto gratuito en &lt;24 h
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full sm:w-auto min-h-[44px] rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors cursor-pointer disabled:opacity-50"
            >
              {status === "sending" ? "Enviando..." : monetization.ctaButtonText}
            </button>
          </div>

          {status === "error" ? (
            <p className="sm:col-span-2 text-xs text-red-400">
              Error al enviar. Inténtalo de nuevo o contáctanos por WhatsApp.
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}
