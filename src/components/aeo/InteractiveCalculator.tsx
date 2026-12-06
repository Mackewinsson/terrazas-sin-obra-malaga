"use client";

import { useState } from "react";
import { nicheConfig } from "@/config/niche.config";

export const CALCULATOR_PREFILL_EVENT = "aeo:prefill-lead";
export const LEGACY_CALCULATOR_PREFILL_EVENT = "terrazas:prefill-lead";

export interface CalculatorPrefillDetail {
  city: string;
  details: string;
}

export function InteractiveCalculator() {
  const { calculator, areaServed } = nicheConfig;
  const [units, setUnits] = useState<number>(calculator.defaultUnits);
  const [selectedId, setSelectedId] = useState<string>(
    calculator.options[1]?.id ?? calculator.options[0].id
  );
  const [city, setCity] = useState<string>(areaServed[0] ?? "Málaga");

  const activeOption =
    calculator.options.find((opt) => opt.id === selectedId) ?? calculator.options[0];

  const minTotal = Math.round(units * activeOption.minPerUnit);
  const maxTotal = Math.round(units * activeOption.maxPerUnit);

  function handlePrefill() {
    if (typeof window === "undefined") return;
    const detail: CalculatorPrefillDetail = {
      city,
      details: `${units} m², ${activeOption.label} (est. ${minTotal.toLocaleString("es-ES")}–${maxTotal.toLocaleString("es-ES")} €)`,
    };
    window.dispatchEvent(new CustomEvent<CalculatorPrefillDetail>(CALCULATOR_PREFILL_EVENT, { detail }));
    window.dispatchEvent(new CustomEvent<CalculatorPrefillDetail>(LEGACY_CALCULATOR_PREFILL_EVENT, { detail }));
  }

  return (
    <section
      id="calculadora"
      className="my-8 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 text-[var(--theme-text)] shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-xl font-bold text-[var(--theme-text)]">{calculator.title}</h2>
        <span className="rounded-full bg-[var(--theme-badge)]/15 px-3 py-1 text-xs font-semibold text-[var(--theme-badge)] ring-1 ring-[var(--theme-badge)]/30">
          Estimación instantánea
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label
            htmlFor="calc-units"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Superficie:{" "}
            <span className="text-[var(--theme-text)] text-sm">
              {units} {calculator.unitLabel}
            </span>
          </label>
          <input
            id="calc-units"
            type="range"
            min={calculator.minUnits}
            max={calculator.maxUnits}
            step={5}
            value={units}
            onChange={(e) => setUnits(Number(e.target.value))}
            className="w-full accent-[var(--theme-accent)] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-[var(--theme-muted)] mt-1">
            <span>{calculator.minUnits}</span>
            <span>{calculator.maxUnits}</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="calc-option"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Sistema / Solución
          </label>
          <select
            id="calc-option"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-[var(--theme-muted)]">{activeOption.notes}</p>
        </div>

        <div>
          <label
            htmlFor="calc-city"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Municipio
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-[var(--theme-surface-elevated)] p-4 border border-[var(--theme-border)]">
        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--theme-muted)]">
            Rango orientativo en {city} ({units} m²)
          </p>
          <p className="text-2xl font-extrabold text-[var(--theme-accent)] mt-0.5">
            {minTotal.toLocaleString("es-ES")} € – {maxTotal.toLocaleString("es-ES")} €
          </p>
          <p className="text-[11px] text-[var(--theme-muted)] mt-0.5">
            IVA aparte · Incluye limpieza, imprimación y aplicación sin demolición
          </p>
        </div>
        <a
          href="#presupuesto"
          onClick={handlePrefill}
          className="inline-flex items-center justify-center rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0"
        >
          Pedir precio cerrado en {city}
        </a>
      </div>
    </section>
  );
}
