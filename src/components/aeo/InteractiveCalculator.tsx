"use client";

import { useState } from "react";
import { nicheConfig } from "@/config/niche.config";

export function InteractiveCalculator() {
  const { calculator, areaServed } = nicheConfig;
  const [units, setUnits] = useState<number>(calculator.defaultUnits);
  const [selectedId, setSelectedId] = useState<string>(calculator.options[1]?.id ?? calculator.options[0].id);
  const [city, setCity] = useState<string>(areaServed[0] ?? "Málaga");

  const activeOption =
    calculator.options.find((opt) => opt.id === selectedId) ?? calculator.options[0];

  const minTotal = Math.round(units * activeOption.minPerUnit);
  const maxTotal = Math.round(units * activeOption.maxPerUnit);

  return (
    <section
      id="calculadora"
      className="my-8 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-xl font-bold text-white">{calculator.title}</h2>
        <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          Estimación instantánea
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label
            htmlFor="calc-units"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Superficie: <span className="text-white text-sm">{units} {calculator.unitLabel}</span>
          </label>
          <input
            id="calc-units"
            type="range"
            min={calculator.minUnits}
            max={calculator.maxUnits}
            step={5}
            value={units}
            onChange={(e) => setUnits(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>{calculator.minUnits}</span>
            <span>{calculator.maxUnits}</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="calc-option"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Sistema / Solución
          </label>
          <select
            id="calc-option"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-slate-400">{activeOption.notes}</p>
        </div>

        <div>
          <label
            htmlFor="calc-city"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Municipio
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-slate-800/90 p-4 border border-slate-700">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400">
            Rango orientativo en {city} ({units} m²)
          </p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-0.5">
            {minTotal.toLocaleString("es-ES")} € – {maxTotal.toLocaleString("es-ES")} €
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            IVA aparte · Incluye limpieza, imprimación y aplicación sin demolición
          </p>
        </div>
        <a
          href="#presupuesto"
          onClick={() => {
            const summary = `${units} m², ${activeOption.label} (est. ${minTotal.toLocaleString("es-ES")}–${maxTotal.toLocaleString("es-ES")} €)`;
            window.dispatchEvent(
              new CustomEvent("terrazas:prefill-lead", {
                detail: { city, details: summary },
              })
            );
          }}
          className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors shrink-0"
        >
          Pedir precio cerrado en {city}
        </a>
      </div>
    </section>
  );
}
