import type { Metadata } from "next";
import Link from "next/link";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

const blogCanonical = getCanonicalUrl("blog");
const blogTitle = "Blog Técnico sobre Impermeabilización de Terrazas sin Obras en Málaga";
const blogDescription =
  "Guías prácticas, comparativas de materiales y precios reales por m² para quitar goteras y humedades en terrazas transitables de Málaga sin levantar el suelo.";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: blogCanonical,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: nicheConfig.locale,
    url: blogCanonical,
    siteName: nicheConfig.brandName,
    title: blogTitle,
    description: blogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
  },
};

export default function BlogIndexPage() {
  const articles = nichePages.filter((page) => page.slug.startsWith("blog/"));

  return (
    <main className="w-full min-w-0">
      <header className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 min-w-0">
          <nav aria-label="Migas de pan" className="mb-4 text-xs font-medium text-slate-600">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="hover:text-[var(--theme-accent)] transition-colors">
                  Inicio
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-slate-400" aria-hidden="true">/</span>
                <Link href="/blog/" className="hover:text-[var(--theme-accent)] transition-colors">
                  Blog
                </Link>
              </li>
            </ol>
          </nav>

          <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
            Guías Técnicas · Málaga y Costa del Sol
          </p>

          <h1 className="text-[clamp(1.7rem,3.2vw,2.5rem)] font-extrabold tracking-tight text-slate-900 leading-tight max-w-4xl">
            Blog técnico: goteras, precios y sistemas para impermeabilizar terrazas sin obras
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Análisis independientes con precios actualizados por m², diagnóstico de humedades bajo terraza y comparativas de poliuretano, poliurea y membranas transparentes en el clima de Málaga.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
            <a
              href="#presupuesto"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shadow-xs"
            >
              Pedir presupuesto en tu zona
            </a>
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-colors"
            >
              Ir a la calculadora por m²
            </Link>
          </div>
        </div>
      </header>

      <section aria-label="Artículos técnicos publicados" className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 min-w-0">
          <div className="grid md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:shadow-md hover:border-emerald-200 transition-all flex flex-col justify-between gap-4 min-w-0"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {article.kicker ? (
                      <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                        {article.kicker}
                      </span>
                    ) : null}
                    <time
                      dateTime={article.dateModified}
                      className="text-xs font-medium text-slate-500"
                    >
                      {article.dateModified}
                    </time>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 leading-snug">
                    <Link
                      href={`/${article.slug}/`}
                      className="hover:text-[var(--theme-accent)] transition-colors"
                    >
                      {article.h1}
                    </Link>
                  </h2>

                  {article.keyMetricBadge ? (
                    <p className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
                      {article.keyMetricBadge}
                    </p>
                  ) : null}

                  <p className="text-sm leading-relaxed text-slate-600">
                    {article.metaDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/${article.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--theme-accent)] hover:text-[var(--theme-accent-hover)] transition-colors"
                  >
                    <span>Leer guía completa</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LeadCaptureCta />
    </main>
  );
}
