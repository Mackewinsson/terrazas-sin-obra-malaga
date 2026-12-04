import type { HowToStep } from "@/types/seo";

interface HowToStepsProps {
  title: string;
  steps: HowToStep[];
}

export function HowToSteps({ title, steps }: HowToStepsProps) {
  return (
    <section className="my-10 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <h2 className="text-xl font-bold text-slate-900 mb-4">{title}</h2>
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step.name} className="flex gap-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
              {index + 1}
            </span>
            <div>
              <h3 className="text-base font-semibold text-slate-900">{step.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
