import type { FaqItem } from "@/types/seo";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section className="my-10" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-2xl font-bold text-[var(--theme-text)] mb-5">
        Preguntas frecuentes
      </h2>
      <div className="divide-y divide-[var(--theme-border)] rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)]">
        {faqs.map((faq) => (
          <article key={faq.question} className="p-5">
            <h3 className="text-base font-semibold text-[var(--theme-text)]">{faq.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--theme-muted)]">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
