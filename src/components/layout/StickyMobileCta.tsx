export function StickyMobileCta() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] shadow-lg"
      role="region"
      aria-label="Solicitud rápida de presupuesto"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 min-w-0">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-slate-900">
            Presupuesto técnico gratis
          </p>
          <p className="truncate text-[11px] text-slate-600">
            Málaga y Costa del Sol · Respuesta &lt;24 h
          </p>
        </div>
        <a
          href="#presupuesto"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-extrabold text-white hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap shadow-xs"
        >
          Pedir presupuesto
        </a>
      </div>
    </div>
  );
}
