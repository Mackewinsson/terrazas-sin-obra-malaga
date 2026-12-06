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
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-900 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{calculator.title}</h2>
        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
          Estimación instantánea
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label
            htmlFor="calc-units"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Superficie:{" "}
            <span className="text-slate-900 text-sm font-extrabold">
              {units} {calculator.unitLabel}
            </span>
          </label>
          <input
            id="calc-units"
            name="calcUnits"
            type="range"
            min={calculator.minUnits}
            max={calculator.maxUnits}
            step={5}
            value={units}
            onChange={(e) => setUnits(Number(e.target.value))}
            className="w-full min-h-[44px] accent-[var(--theme-accent)] cursor-pointer"
          />
          <div className="flex justify-between text-xs font-medium text-slate-600 mt-1">
            <span>{calculator.minUnits} m²</span>
            <span>{calculator.maxUnits} m²</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="calc-option"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Sistema / Solución
          </label>
          <select
            id="calc-option"
            name="calcOption"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">{activeOption.notes}</p>
        </div>

        <div>
          <label
            htmlFor="calc-city"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Municipio
          </label>
          <select
            id="calc-city"
            name="calcCity"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
            Rango orientativo en {city} ({units} m²)
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-accent)] mt-0.5">
            {minTotal.toLocaleString("es-ES")} € – {maxTotal.toLocaleString("es-ES")} €
          </p>
          <p className="text-xs text-slate-600 mt-1">
            IVA aparte · Incluye limpieza, imprimación y aplicación sin demolición
          </p>
        </div>
        <a
          href="#presupuesto"
          onClick={handlePrefill}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0 shadow-xs"
        >
          Pedir precio cerrado en {city}
        </a>
      </div>
    </section>
  );
}
