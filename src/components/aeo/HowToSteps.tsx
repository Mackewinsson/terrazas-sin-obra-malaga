import type { HowToStep } from "@/types/seo";

interface HowToStepsProps {
  title: string;
  steps: HowToStep[];
}

export function HowToSteps({ title, steps }: HowToStepsProps) {
  return (
    <section className="my-10 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 shadow-xs">
      <h2 className="text-xl font-bold text-[var(--theme-text)] mb-4">{title}</h2>
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step.name} className="flex gap-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--theme-accent)] text-xs font-extrabold text-[var(--theme-accent-text)]">
              {index + 1}
            </span>
            <div>
              <h3 className="text-base font-semibold text-[var(--theme-text)]">{step.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--theme-muted)]">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
