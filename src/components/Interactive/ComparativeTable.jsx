import React, { useState, useMemo } from 'react';
import { Table2, Filter, Search } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

const DEFAULT_CLASSES = ['Pisces', 'Amphibia', 'Reptilia', 'Aves', 'Mammalia'];

export function ComparativeTable({ tableData }) {
  const [selectedColumns, setSelectedColumns] = useState(
    () => tableData?.columns?.map((c) => c.key) || DEFAULT_CLASSES
  );
  const [filterText, setFilterText] = useState('');

  if (!tableData) return null;

  const columns = tableData.columns || [];
  const rows = tableData.rows || [];

  const toggleColumn = (key) => {
    setSelectedColumns((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev; // Keep at least 1 column
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  };

  const visibleColumns = columns.filter((c) => selectedColumns.includes(c.key));

  const filteredRows = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) =>
        row.feature.toLowerCase().includes(q) ||
        columns.some((col) =>
          String(row.values?.[col.key] || '')
            .toLowerCase()
            .includes(q)
        )
    );
  }, [rows, columns, filterText]);

  return (
    <div className="print-break-inside-avoid rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <Table2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              <FormattedText text={tableData.title} />
            </h3>
            {tableData.subtitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <FormattedText text={tableData.subtitle} />
              </p>
            )}
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter features..."
              className="pl-8 pr-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
            />
          </div>
        </div>
      </div>

      {/* Column Filter Pills */}
      <div className="no-print px-5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-1.5 bg-white dark:bg-slate-900">
        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
          <Filter className="w-3 h-3" /> Compare:
        </span>
        {columns.map((col) => {
          const active = selectedColumns.includes(col.key);
          return (
            <button
              key={col.key}
              type="button"
              onClick={() => toggleColumn(col.key)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                active
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-500'
              }`}
            >
              {col.label}
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
              <th className="py-3 px-4 font-bold text-slate-800 dark:text-slate-100 min-w-[150px] sticky left-0 bg-slate-100 dark:bg-slate-800 z-10">
                Feature / Character
              </th>
              {visibleColumns.map((col) => (
                <th
                  key={col.key}
                  className="py-3 px-4 font-bold text-teal-800 dark:text-teal-300 min-w-[160px]"
                >
                  {col.label}
                  {col.sublabel && (
                    <div className="text-[10px] font-normal text-slate-500 dark:text-slate-400">
                      <FormattedText text={col.sublabel} />
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredRows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-teal-50/30 dark:hover:bg-teal-950/20 transition-colors"
              >
                <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-100 align-top sticky left-0 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800">
                  <FormattedText text={row.feature} />
                </td>
                {visibleColumns.map((col) => (
                  <td
                    key={col.key}
                    className="py-3 px-4 text-slate-700 dark:text-slate-300 align-top leading-relaxed"
                  >
                    <FormattedText text={row.values?.[col.key] || '—'} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComparativeTable;
