import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";

function getBrandInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function SiteHeader() {
  const initials = getBrandInitials(nicheConfig.brandName);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[var(--theme-bg)]/85 border-b border-[var(--theme-border)] transition-all">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--theme-accent)] to-[var(--theme-accent-hover)] text-sm font-black text-[var(--theme-accent-text)] shadow-sm transition-transform group-hover:scale-105">
            {initials}
          </span>
          <span className="text-base font-extrabold tracking-tight text-[var(--theme-text)]">
            {nicheConfig.brandName}
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--theme-muted)]"
        >
          {nicheConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[var(--theme-text)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href="#presupuesto"
          className="inline-flex items-center justify-center rounded-full bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap"
        >
          Pedir presupuesto
        </a>
      </div>
    </header>
  );
}
