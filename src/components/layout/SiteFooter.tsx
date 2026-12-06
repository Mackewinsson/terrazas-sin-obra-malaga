import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const corePages = nichePages.filter((p) => p.slug !== "" && !p.slug.startsWith("zonas/"));
  const zonePages = nichePages.filter((p) => p.slug.startsWith("zonas/"));

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 text-slate-600 pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-xs">
        <div className="min-w-0">
          <Link href="/" className="inline-flex items-center gap-2 font-extrabold text-sm text-slate-900">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--theme-accent)] text-[11px] font-black text-white">
              TM
            </span>
            <span>{nicheConfig.brandName}</span>
          </Link>
          <p className="mt-3 leading-relaxed text-slate-600">{nicheConfig.description}</p>
          <p className="mt-3 font-semibold text-slate-800">{nicheConfig.author.role}</p>
        </div>

        <div className="min-w-0">
          <p className="font-bold text-sm text-slate-900 mb-3">Guías y precios</p>
          <ul className="space-y-2">
            {corePages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}/`}
                  className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors leading-snug inline-block"
                >
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="font-bold text-sm text-slate-900 mb-3">Zonas Costa del Sol</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
            {zonePages.map((z) => (
              <li key={z.slug}>
                <Link
                  href={`/${z.slug}/`}
                  className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                >
                  {z.breadcrumbs[z.breadcrumbs.length - 1]?.label ?? z.slug}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="font-bold text-sm text-slate-900 mb-3">Atención técnica</p>
          <ul className="space-y-2 text-slate-600">
            <li>Cobertura: Málaga y Costa del Sol</li>
            <li>Respuesta estimada: menos de 24 h</li>
            <li>Sistemas certificados sin demolición</li>
          </ul>
          <a
            href="#presupuesto"
            className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shadow-xs"
          >
            Solicitar presupuesto
          </a>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © 2026 {nicheConfig.brandName} · {nicheConfig.author.name}.
          </p>
          <p>Precios técnicos orientativos por m² · Visita técnica sin compromiso.</p>
        </div>
      </div>
    </footer>
  );
}
