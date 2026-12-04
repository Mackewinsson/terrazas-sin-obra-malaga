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
      className="my-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-xs"
    >
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-900">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          Respuesta directa · Datos verificados
        </span>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          {keyMetricBadge ? (
            <span className="rounded-md bg-white px-2.5 py-0.5 font-semibold text-emerald-800 ring-1 ring-emerald-200">
              {keyMetricBadge}
            </span>
          ) : null}
          <time dateTime={dateModified} className="text-slate-500">
            Act. {dateModified}
          </time>
        </div>
      </div>
      <p className="text-base leading-relaxed text-slate-900 font-medium">
        {directAnswer}
      </p>
    </aside>
  );
}
