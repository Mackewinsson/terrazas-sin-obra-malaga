import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const corePages = nichePages.filter((p) => !p.slug.startsWith("zonas/"));
  const zonePages = nichePages.filter((p) => p.slug.startsWith("zonas/"));

  return (
    <footer className="mt-auto border-t border-[var(--theme-border)] bg-[var(--theme-surface)] pb-20 md:pb-0 text-xs text-[var(--theme-muted)]">
      <div className="mx-auto max-w-5xl px-4 py-10 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="font-bold text-sm text-[var(--theme-text)]">{nicheConfig.brandName}</p>
          <p className="mt-1.5 leading-relaxed">{nicheConfig.description}</p>
          <p className="mt-3 font-bold text-sm text-[var(--theme-text)]">Zonas Costa del Sol</p>
          <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
            {zonePages.map((z) => (
              <Link
                key={z.slug}
                href={`/${z.slug}/`}
                className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
              >
                {z.breadcrumbs[z.breadcrumbs.length - 1]?.label ?? z.slug}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-bold text-sm text-[var(--theme-text)] mb-2.5">Guías y comparativas</p>
          <ul className="space-y-1.5">
            {corePages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}/`}
                  className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                >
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
