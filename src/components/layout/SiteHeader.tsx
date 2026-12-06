"use client";

import { useEffect, useRef, useState } from "react";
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
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[var(--theme-bg)]/85 border-b border-[var(--theme-border)] transition-all"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 group"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--theme-accent)] to-[var(--theme-accent-hover)] text-sm font-black text-[var(--theme-accent-text)] shadow-sm transition-transform group-hover:scale-105">
            {initials}
          </span>
          <span className="truncate text-base font-extrabold tracking-tight text-[var(--theme-text)]">
            {nicheConfig.brandName}
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-5 text-xs font-medium text-[var(--theme-muted)]"
        >
          {nicheConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[var(--theme-text)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#presupuesto"
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap"
          >
            Pedir presupuesto
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-accent)] transition-colors cursor-pointer"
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

      {menuOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Navegación móvil"
          className="md:hidden border-t border-[var(--theme-border)] bg-[var(--theme-surface)]/95 backdrop-blur-xl px-4 py-3"
        >
          <ul className="flex flex-col gap-1">
            {nicheConfig.navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[var(--theme-text)] hover:bg-[var(--theme-surface-hover)] hover:text-[var(--theme-accent)] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-[var(--theme-border)]">
            <a
              href="#presupuesto"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[var(--theme-accent)] px-4 py-2.5 text-sm font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors"
            >
              Pedir presupuesto gratis
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
