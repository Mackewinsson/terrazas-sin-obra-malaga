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
  const relatedPages = (page.relatedSlugs ?? [])
    .map((slug) => getPageBySlug(slug))
    .filter((p): p is NichePageData => Boolean(p));

  return (
    <>
      <JsonLd page={page} />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-10">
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

        <header>
          {page.kicker ? (
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-2">
              {page.kicker}
            </p>
          ) : null}
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--theme-text)] leading-tight">
            {page.h1}
          </h1>
          <p className="mt-2.5 text-xs text-[var(--theme-muted)]">
            Por <span className="font-semibold text-[var(--theme-text)]">{nicheConfig.author.name}</span> ·{" "}
            {nicheConfig.author.role}
          </p>
        </header>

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
