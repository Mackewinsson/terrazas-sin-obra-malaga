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
      className="my-6 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-5 shadow-xs"
    >
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--theme-badge)]">
          <span className="h-2 w-2 rounded-full bg-[var(--theme-badge)]" />
          Respuesta directa · Datos verificados
        </span>
        <div className="flex items-center gap-2 text-xs text-[var(--theme-muted)]">
          {keyMetricBadge ? (
            <span className="rounded-md bg-[var(--theme-surface-elevated)] px-2.5 py-0.5 font-semibold text-[var(--theme-accent)] ring-1 ring-[var(--theme-border)]">
              {keyMetricBadge}
            </span>
          ) : null}
          <time dateTime={dateModified} className="text-[var(--theme-muted)]">
            Act. {dateModified}
          </time>
        </div>
      </div>
      <p className="text-base leading-relaxed text-[var(--theme-text)] font-medium">
        {directAnswer}
      </p>
    </aside>
  );
}
