export function StickyMobileCta() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-[var(--theme-border)] bg-[var(--theme-bg)]/95 backdrop-blur-lg pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.35)]"
      role="region"
      aria-label="Solicitud rápida de presupuesto"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-[var(--theme-text)]">
            Presupuesto técnico gratis
          </p>
          <p className="truncate text-[11px] text-[var(--theme-muted)]">
            Málaga y Costa del Sol · Respuesta &lt;24 h
          </p>
        </div>
        <a
          href="#presupuesto"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap shadow-sm"
        >
          Pedir presupuesto
        </a>
      </div>
    </div>
  );
}
