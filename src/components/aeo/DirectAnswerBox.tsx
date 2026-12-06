interface DirectAnswerBoxProps {
  directAnswer: string;
  keyMetricBadge?: string;
  dateModified: string;
}

export function DirectAnswerBox({
  directAnswer,
  keyMetricBadge,
  dateModified,
}: DirectAnswerBoxProps) {
  return (
    <aside
      aria-label="Respuesta rápida"
      data-aeo="direct-answer"
      className="rounded-r-2xl border border-slate-200 border-l-4 border-l-[var(--theme-accent)] bg-slate-50 p-6 shadow-xs"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
          Respuesta directa · Datos verificados
        </span>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          {keyMetricBadge ? (
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 font-bold text-emerald-800">
              {keyMetricBadge}
            </span>
          ) : null}
          <time dateTime={dateModified} className="font-medium text-slate-600">
            Act. {dateModified}
          </time>
        </div>
      </div>
      <p className="text-base sm:text-[17px] leading-relaxed text-slate-900 font-medium">
        {directAnswer}
      </p>
    </aside>
  );
}
