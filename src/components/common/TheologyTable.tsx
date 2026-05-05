import React from "react";

interface Column {
  header: string;
  accessor: string;
  className?: string;
}

interface TheologyTableProps {
  columns: Column[];
  data: Record<string, string>[];
  caption?: string;
}

export default function TheologyTable({ columns, data, caption }: TheologyTableProps) {
  return (
    <div className="my-10 overflow-x-auto rounded-xl border border-border-light shadow-sm">
      <table className="w-full text-left">
        {caption && (
          <caption className="px-6 py-3 text-sm font-heading font-semibold text-text-muted bg-parchment-deep text-left">
            {caption}
          </caption>
        )}
        <thead>
          <tr className="bg-purple text-parchment">
            {columns.map((col) => (
              <th key={col.accessor} className={`px-5 py-3.5 font-heading font-semibold text-sm tracking-wide ${col.className || ""}`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="font-serif text-[0.95rem] leading-relaxed">
          {data.map((row, i) => (
            <tr key={i} className={`border-b border-border-light ${i % 2 === 0 ? "bg-parchment" : "bg-parchment-deep/50"} hover:bg-gold-faint transition-colors`}>
              {columns.map((col) => (
                <td key={col.accessor} className={`px-5 py-4 ${col.className || ""}`}>
                  {row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
