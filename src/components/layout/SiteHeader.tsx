"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nicheConfig } from "@/config/niche.config";

function getBrandInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function SiteHeader() {
  const initials = getBrandInitials(nicheConfig.brandName);
  const pathname = usePathname();
  const currentPath = normalizePath(pathname ?? "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handlePointerDown(e: MouseEvent | TouchEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full">
      <div className="hidden sm:block bg-slate-900 text-slate-200 text-xs py-2">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 min-w-0">
          <p className="truncate">
            <span className="font-semibold text-white">{nicheConfig.author.role}</span>
            <span className="mx-2 text-slate-500" aria-hidden="true">|</span>
            <span>Málaga · Marbella · Costa del Sol</span>
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-slate-300">Atención técnica en 24h</span>
            <a
              href="#presupuesto"
              className="font-semibold text-emerald-300 hover:text-white underline underline-offset-2 transition-colors"
            >
              Solicitar visita
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-3 min-w-0">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex min-w-0 items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--theme-accent)] to-[var(--theme-accent-hover)] text-sm font-black text-white shadow-xs transition-transform group-hover:scale-105">
              {initials}
            </span>
            <span className="truncate text-base font-extrabold tracking-tight text-slate-900">
              {nicheConfig.brandName}
            </span>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-5 min-w-0"
          >
            {nicheConfig.navLinks.map((item) => {
              const isActive = currentPath === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="text-sm font-semibold text-slate-600 hover:text-[var(--theme-accent)] aria-[current=page]:text-[var(--theme-accent)] aria-[current=page]:underline aria-[current=page]:underline-offset-8 aria-[current=page]:decoration-2 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#presupuesto"
              className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-white hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap shadow-xs"
            >
              Pedir presupuesto
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-900 hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
            >
              {menuOpen ? (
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
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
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
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Navegación móvil"
          className="md:hidden border-b border-slate-200 bg-white px-4 py-3 shadow-lg"
        >
          <ul className="flex flex-col gap-1">
            {nicheConfig.navLinks.map((item) => {
              const isActive = currentPath === normalizePath(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:text-[var(--theme-accent)] aria-[current=page]:bg-emerald-50 aria-[current=page]:text-[var(--theme-accent)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 pt-3 border-t border-slate-200">
            <a
              href="#presupuesto"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[var(--theme-accent)] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shadow-xs"
            >
              Pedir presupuesto gratis
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
