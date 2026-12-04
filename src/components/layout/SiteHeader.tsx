import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        <Link href="/" className="text-base font-bold tracking-tight text-slate-900">
          {nicheConfig.brandName}
        </Link>
        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          {nicheConfig.navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-slate-900 transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
