import type { ComparisonTableData } from "@/types/seo";

interface ComparisonTableProps {
  table: ComparisonTableData;
}

export function ComparisonTable({ table }: ComparisonTableProps) {
  return (
    <section className="my-8">
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <table className="min-w-full border-collapse text-left text-sm">
          <caption className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-left text-base font-semibold text-slate-900">
            {table.caption}
          </caption>
          <thead className="bg-slate-100/80 text-xs uppercase tracking-wide text-slate-700">
            <tr>
              {table.headers.map((header) => (
                <th key={header} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  row.highlighted
                    ? "bg-emerald-50/50 font-medium text-slate-900"
                    : "hover:bg-slate-50/70 text-slate-800"
                }
              >
                {row.cells.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-3 ${cellIndex === 0 ? "font-semibold text-slate-900" : ""}`}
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
        <p className="mt-2 text-xs text-slate-500">{table.footnote}</p>
      ) : null}
    </section>
  );
}
