import React from 'react';
import { PanelLeft, Printer } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { ProgressBar } from './ProgressBar';
import { DarkModeToggle } from './DarkModeToggle';

export function TopNav({
  units,
  onSelectResult,
  completedCount,
  totalCount,
  darkMode,
  onToggleDarkMode,
  onToggleSidebar,
  onPrint,
}) {
  return (
    <header className="no-print sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
      <div className="px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-1 min-w-[240px]">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle navigation sidebar"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <PanelLeft className="w-4 h-4" />
          </button>

          <SearchBar units={units} onSelectResult={onSelectResult} />
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <ProgressBar
              completedCount={completedCount}
              totalCount={totalCount}
            />
          </div>

          <button
            type="button"
            onClick={onPrint}
            title="Print or Export current unit to PDF"
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-700/20 dark:border-teal-500/30 bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/70 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / Export PDF</span>
          </button>

          <DarkModeToggle darkMode={darkMode} onToggle={onToggleDarkMode} />
        </div>
      </div>

      {/* Mobile progress bar */}
      <div className="md:hidden px-4 pb-2.5">
        <ProgressBar completedCount={completedCount} totalCount={totalCount} />
      </div>
    </header>
  );
}

export default TopNav;
