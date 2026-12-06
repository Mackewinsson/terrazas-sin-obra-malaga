import Link from "next/link";
import { ComparisonTable } from "@/components/aeo/ComparisonTable";
import { DirectAnswerBox } from "@/components/aeo/DirectAnswerBox";
import { FaqSection } from "@/components/aeo/FaqSection";
import { HowToSteps } from "@/components/aeo/HowToSteps";
import { InteractiveCalculator } from "@/components/aeo/InteractiveCalculator";
import { JsonLd } from "@/components/aeo/JsonLd";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { getPageBySlug } from "@/data/pages";
import type { NichePageData } from "@/types/seo";

interface NichePageTemplateProps {
  page: NichePageData;
}

export function NichePageTemplate({ page }: NichePageTemplateProps) {
  const isHome = page.slug === "";
  const relatedPages = (page.relatedSlugs ?? [])
    .map((slug) => getPageBySlug(slug))
    .filter((p): p is NichePageData => Boolean(p));

  const trustKpis = [
    { label: "Sin obras ni escombros", detail: "Aplicación en 24–48 h" },
    { label: "Garantía 10–15 años", detail: "Sistemas certificados UV" },
    { label: "Visita técnica en Málaga", detail: "Málaga y Costa del Sol" },
    { label: "Respuesta en 24 h", detail: "Presupuesto gratuito" },
  ];

  return (
    <>
      <JsonLd page={page} />
      <main className="mx-auto w-full max-w-4xl min-w-0 px-4 py-6 sm:py-10">
        {!isHome ? (
          <nav aria-label="Migas de pan" className="mb-4 text-xs text-[var(--theme-muted)]">
            <ol className="flex flex-wrap items-center gap-1.5">
              {page.breadcrumbs.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {index > 0 ? <span className="opacity-50">/</span> : null}
                  <Link href={crumb.href} className="hover:text-[var(--theme-text)] transition-colors">
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        {isHome ? (
          <section className="mb-8 overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-xl">
            <div className="relative isolate min-h-[420px] sm:min-h-[460px] flex flex-col justify-end">
              <img
                src="/images/hero.jpg"
                alt="Terraza impermeabilizada sin obras en Málaga y Costa del Sol"
                width={1344}
                height={768}
                fetchPriority="high"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090D12] via-[#090D12]/80 to-[#090D12]/50"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#090D12]/90 via-[#090D12]/55 to-transparent"
              />

              <div className="relative z-10 p-6 sm:p-9 lg:p-10 max-w-3xl">
                {page.kicker ? (
                  <p className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-accent)]/40 bg-[#090D12]/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--theme-badge)] backdrop-blur-sm mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" />
                    {page.kicker}
                  </p>
                ) : null}

                <h1 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold tracking-tight text-white leading-[1.12]">
                  {page.h1}
                </h1>

                <p className="mt-3 text-xs sm:text-sm text-slate-200">
                  Por <span className="font-semibold text-white">{nicheConfig.author.name}</span> ·{" "}
                  {nicheConfig.author.role}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <a
                    href="#presupuesto"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors shadow-sm"
                  >
                    Pedir presupuesto sin compromiso
                  </a>
                  <a
                    href={page.showCalculator ? "#calculadora" : "#comparativa"}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                  >
                    {page.showCalculator ? "Calcular precio por m²" : "Ver comparativa técnica"}
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--theme-border)] border-t border-[var(--theme-border)] bg-[var(--theme-surface)]">
              {trustKpis.map((item) => (
                <div key={item.label} className="px-4 py-3.5">
                  <p className="text-xs font-extrabold text-[var(--theme-text)]">{item.label}</p>
                  <p className="mt-0.5 text-[11px] font-mono text-[var(--theme-badge)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <header className="mb-6 rounded-2xl border border-[var(--theme-border)] border-l-4 border-l-[var(--theme-accent)] bg-[var(--theme-surface)] p-5 sm:p-7 shadow-sm">
            {page.kicker ? (
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-2">
                {page.kicker}
              </p>
            ) : null}
            <h1 className="text-[clamp(1.6rem,3vw,2.35rem)] font-extrabold tracking-tight text-[var(--theme-text)] leading-tight">
              {page.h1}
            </h1>
            <p className="mt-2.5 text-xs text-[var(--theme-muted)]">
              Por <span className="font-semibold text-[var(--theme-text)]">{nicheConfig.author.name}</span> ·{" "}
              {nicheConfig.author.role}
            </p>
          </header>
        )}

        <DirectAnswerBox
          directAnswer={page.directAnswer}
          keyMetricBadge={page.keyMetricBadge}
          dateModified={page.dateModified}
        />

        {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}

        {page.showCalculator ? <InteractiveCalculator /> : null}

        {page.sections?.map((sec) => (
          <section key={sec.heading} className="my-8 space-y-3">
            <h2 className="text-2xl font-bold text-[var(--theme-text)]">{sec.heading}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-[var(--theme-muted)]">
                {p}
              </p>
            ))}
            {sec.bullets ? (
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[var(--theme-muted)] marker:text-[var(--theme-accent)]">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {page.howTo ? (
          <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
        ) : null}

        <FaqSection faqs={page.faqs} />

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section className="my-8 border-t border-[var(--theme-border)] pt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--theme-muted)] mb-3">
              Lecturas relacionadas
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {relatedPages.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    href={`/${rel.slug}/`}
                    className="block rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 text-sm font-semibold text-[var(--theme-text)] hover:border-[var(--theme-accent)] hover:bg-[var(--theme-surface-hover)] transition-colors"
                  >
                    {rel.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </>
  );
}
