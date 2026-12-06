import type { FaqItem } from "@/types/seo";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 min-w-0">
        <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800 mb-3">
          Resolvemos tus dudas
        </span>
        <h2 id="faq-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Preguntas frecuentes
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          Criterios técnicos reales sobre durabilidad, precios por m² y compatibilidad con baldosas en Málaga.
        </p>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-bold text-slate-900">¿Tu terraza tiene charcos o juntas abiertas?</p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Solicita una inspección técnica gratuita para confirmar si tu pavimento admite membrana continua sin obra.
          </p>
          <a
            href="#presupuesto"
            className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shadow-xs"
          >
            Consultar con un técnico
          </a>
        </div>
      </div>

      <div className="lg:col-span-8 min-w-0 space-y-3">
        {faqs.map((faq, index) => (
          <details
            key={faq.question}
            open={index === 0}
            className="group rounded-xl border border-slate-200 bg-white shadow-2xs open:border-emerald-300 open:shadow-sm transition-all"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-bold text-slate-900 select-none [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[var(--theme-accent)]"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <div className="px-5 pb-5 pt-3 border-t border-slate-100 text-sm leading-relaxed text-slate-600">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
