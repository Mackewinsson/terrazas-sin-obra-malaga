import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const corePages = nichePages.filter((p) => !p.slug.startsWith("zonas/"));
  const zonePages = nichePages.filter((p) => p.slug.startsWith("zonas/"));

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 py-8 text-xs text-slate-600">
      <div className="mx-auto max-w-4xl px-4 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="font-semibold text-slate-900">{nicheConfig.brandName}</p>
          <p className="mt-1 leading-relaxed">{nicheConfig.description}</p>
          <p className="mt-3 font-semibold text-slate-900">Zonas Costa del Sol</p>
          <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
            {zonePages.map((z) => (
              <Link
                key={z.slug}
                href={`/${z.slug}/`}
                className="hover:text-slate-900 underline-offset-2 hover:underline"
              >
                {z.breadcrumbs[z.breadcrumbs.length - 1]?.label ?? z.slug}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold text-slate-900 mb-2">Guías y comparativas</p>
          <ul className="space-y-1.5">
            {corePages.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}/`} className="hover:text-slate-900 underline-offset-2 hover:underline">
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
