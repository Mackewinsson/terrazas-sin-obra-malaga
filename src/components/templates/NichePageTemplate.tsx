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

  const heroGuarantees = [
    "Sin picar ni escombros",
    "Garantía por escrito",
    "Visita técnica gratis",
  ];

  return (
    <>
      <JsonLd page={page} />
      <main className="w-full min-w-0">
        {isHome ? (
          <>
            <section className="bg-gradient-to-b from-emerald-50/50 via-white to-white border-b border-slate-200">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 lg:py-16">
                <div className="lg:col-span-7 min-w-0">
                  {page.kicker ? (
                    <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider mb-4">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
                      {page.kicker}
                    </p>
                  ) : null}

                  <h1 className="text-[clamp(1.85rem,3.6vw,2.8rem)] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                    {page.h1}
                  </h1>

                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
                    {nicheConfig.tagline}.
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600">
                    Por <span className="font-bold text-slate-900">{nicheConfig.author.name}</span> ·{" "}
                    {nicheConfig.author.role}
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    <a
                      href="#presupuesto"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shadow-sm"
                    >
                      Pedir presupuesto sin compromiso
                    </a>
                    <a
                      href={page.showCalculator ? "#calculadora" : "#comparativa"}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-colors"
                    >
                      {page.showCalculator ? "Calcular precio por m²" : "Ver comparativa técnica"}
                    </a>
                  </div>

                  <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-slate-700">
                    {heroGuarantees.map((item) => (
                      <li key={item} className="inline-flex items-center gap-1.5">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-4 w-4 shrink-0 text-[var(--theme-accent)]"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 min-w-0 relative">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                    <img
                      src="/images/hero.jpg"
                      alt="Terraza impermeabilizada sin obras en Málaga y Costa del Sol"
                      width={1344}
                      height={768}
                      fetchPriority="high"
                      decoding="sync"
                      className="block w-full h-auto aspect-[4/3] sm:aspect-[16/11] object-cover object-center"
                    />
                  </div>
                  <div className="mt-3 sm:mt-0 sm:absolute sm:inset-x-4 sm:bottom-4 bg-white/95 backdrop-blur border border-slate-200 rounded-xl p-3.5 shadow-lg flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-200 text-[var(--theme-accent)]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                        {page.keyMetricBadge ?? "Garantía 10–15 años · Membrana continua"}
                      </p>
                      <p className="text-[11px] font-medium text-slate-600 truncate">
                        Aplicadores homologados en Málaga y Costa del Sol
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="Indicadores clave de servicio" className="bg-white border-b border-slate-200 py-6">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {trustKpis.map((item, idx) => (
                  <div key={item.label} className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-[var(--theme-accent)]">
                      {idx === 0 ? (
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                      ) : idx === 1 ? (
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                        </svg>
                      ) : idx === 2 ? (
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      ) : (
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <path d="m9 11 3 3L22 4" />
                        </svg>
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-slate-900 truncate">{item.label}</p>
                      <p className="text-xs text-slate-600 truncate">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <header className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 min-w-0">
              <nav aria-label="Migas de pan" className="mb-4 text-xs font-medium text-slate-600">
                <ol className="flex flex-wrap items-center gap-1.5">
                  {page.breadcrumbs.map((crumb, index) => (
                    <li key={crumb.href} className="flex items-center gap-1.5">
                      {index > 0 ? <span className="text-slate-400" aria-hidden="true">/</span> : null}
                      <Link href={crumb.href} className="hover:text-[var(--theme-accent)] transition-colors">
                        {crumb.label}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>

              {page.kicker ? (
                <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
                  {page.kicker}
                </p>
              ) : null}

              <h1 className="text-[clamp(1.7rem,3.2vw,2.5rem)] font-extrabold tracking-tight text-slate-900 leading-tight max-w-4xl">
                {page.h1}
              </h1>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-slate-200">
                <p className="text-xs sm:text-sm text-slate-600">
                  Por <span className="font-bold text-slate-900">{nicheConfig.author.name}</span> ·{" "}
                  {nicheConfig.author.role}
                </p>
                <a
                  href="#presupuesto"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0 shadow-xs"
                >
                  Pedir presupuesto en tu zona
                </a>
              </div>
            </div>
          </header>
        )}

        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 min-w-0">
            <DirectAnswerBox
              directAnswer={page.directAnswer}
              keyMetricBadge={page.keyMetricBadge}
              dateModified={page.dateModified}
            />

            {page.sections && page.sections.length > 0 ? (
              <div className="mt-10 grid md:grid-cols-2 gap-6">
                {page.sections.map((sec, index) => (
                  <article
                    key={sec.heading}
                    className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3 min-w-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-[var(--theme-accent)] font-mono">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-xl font-bold text-slate-900 leading-snug">{sec.heading}</h2>
                    </div>

                    {sec.paragraphs.map((p) => (
                      <p key={p} className="text-sm sm:text-base leading-relaxed text-slate-600">
                        {p}
                      </p>
                    ))}

                    {sec.bullets ? (
                      <ul className="mt-1 space-y-2 text-sm leading-relaxed text-slate-700">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className="h-4 w-4 shrink-0 text-[var(--theme-accent)] mt-1"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {page.showCalculator || page.comparisonTable ? (
          <section className="bg-slate-50 border-y border-slate-200 py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10 min-w-0">
              {page.showCalculator ? <InteractiveCalculator /> : null}
              {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}
            </div>
          </section>
        ) : null}

        {page.howTo || page.faqs.length > 0 ? (
          <section className="bg-white py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14 min-w-0">
              {page.howTo ? (
                <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
              ) : null}
              <FaqSection faqs={page.faqs} />
            </div>
          </section>
        ) : null}

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section aria-labelledby="related-heading" className="bg-white border-t border-slate-200 py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 min-w-0">
              <h2 id="related-heading" className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
                Lecturas relacionadas
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPages.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/${rel.slug}/`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-900 hover:border-[var(--theme-accent)] hover:bg-emerald-50/40 hover:text-[var(--theme-accent)] transition-colors h-full"
                    >
                      <span>{rel.h1}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="h-4 w-4 shrink-0 text-slate-400"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
