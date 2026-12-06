import type { HowToStep } from "@/types/seo";

interface HowToStepsProps {
  title: string;
  steps: HowToStep[];
}

export function HowToSteps({ title, steps }: HowToStepsProps) {
  return (
    <section aria-labelledby="howto-heading">
      <div className="mb-6">
        <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800 mb-3">
          Metodología técnica certificada
        </span>
        <h2 id="howto-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          {title}
        </h2>
      </div>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((step, index) => (
          <li
            key={step.name}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col gap-3 shadow-2xs"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--theme-accent)] text-xs font-extrabold text-white shadow-xs font-mono">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Paso {index + 1}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">{step.name}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
