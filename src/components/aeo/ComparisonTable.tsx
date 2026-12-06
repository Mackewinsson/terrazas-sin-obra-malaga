import type { ComparisonTableData } from "@/types/seo";

interface ComparisonTableProps {
  table: ComparisonTableData;
}

export function ComparisonTable({ table }: ComparisonTableProps) {
  return (
    <section id="comparativa" className="my-8 min-w-0">
      <div className="w-full max-w-full overflow-x-auto rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-xs">
        <table className="min-w-full border-collapse text-left text-sm">
          <caption className="border-b border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-4 py-3 text-left text-base font-semibold text-[var(--theme-text)]">
            {table.caption}
          </caption>
          <thead className="bg-[var(--theme-surface-elevated)]/70 text-xs uppercase tracking-wide text-[var(--theme-muted)]">
            <tr>
              {table.headers.map((header) => (
                <th key={header} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--theme-border)]">
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  row.highlighted
                    ? "bg-[var(--theme-accent)]/10 font-medium text-[var(--theme-text)]"
                    : "hover:bg-[var(--theme-surface-hover)] text-[var(--theme-muted)] transition-colors"
                }
              >
                {row.cells.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-3 ${cellIndex === 0 ? "font-semibold text-[var(--theme-text)]" : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.footnote ? (
        <p className="mt-2 text-xs text-[var(--theme-muted)]">{table.footnote}</p>
      ) : null}
    </section>
  );
}
