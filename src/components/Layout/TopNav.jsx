import React from 'react';
import {
  PanelLeft,
  Search,
  Printer,
  Bookmark,
  Sun,
  Moon,
  PanelRight,
} from 'lucide-react';

export function TopNav({
  breadcrumbs = [],
  onOpenSearch,
  completedCount,
  totalCount,
  bookmarkCount,
  onOpenBookmarks,
  darkMode,
  onToggleDarkMode,
  onToggleSidebar,
  onToggleRightPanel,
  showRightPanelToggle = false,
  onPrint,
}) {
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="no-print sticky top-0 z-20 border-b border-[#E0E7E1] dark:border-[#20382F] bg-white/95 dark:bg-[#11211C]/95 backdrop-blur-md">
      <div className="px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: Sidebar toggle + Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle left syllabus sidebar"
            className="p-2 rounded-lg border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] transition-colors cursor-pointer shrink-0"
          >
            <PanelLeft className="w-4 h-4" />
          </button>

          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-[#657C72] dark:text-[#9DB3A8] truncate">
            {breadcrumbs.map((bc, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="opacity-50">/</span>}
                {bc.onClick ? (
                  <button
                    type="button"
                    onClick={bc.onClick}
                    className="hover:text-[#123E33] dark:hover:text-[#D8EDB9] font-medium truncate cursor-pointer"
                  >
                    {bc.label}
                  </button>
                ) : (
                  <span className="font-semibold text-[#203B35] dark:text-[#E6EFEA] truncate">
                    {bc.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>

        {/* Right: Search Trigger, Progress Pill, Bookmarks, Print, DarkMode */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5] dark:bg-[#162B24] px-3 py-1.5 text-xs text-[#657C72] dark:text-[#9DB3A8] hover:border-[#40976D] transition-colors cursor-pointer min-w-[140px] sm:min-w-[220px] justify-between"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Search concepts...</span>
            </span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-semibold rounded bg-white dark:bg-[#11211C] border border-[#E0E7E1] dark:border-[#20382F]">
              Ctrl K
            </kbd>
          </button>

          <div
            title={`Syllabus Progress: ${completedCount}/${totalCount} topics revised`}
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#D8EDB9]/55 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9] text-xs font-bold"
          >
            <span>{pct}%</span>
          </div>

          <button
            type="button"
            onClick={onOpenBookmarks}
            aria-label="Open bookmarks"
            title="Bookmarks"
            className="relative p-2 rounded-lg border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] cursor-pointer"
          >
            <Bookmark className="w-4 h-4" />
            {bookmarkCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#123E33] dark:bg-[#40976D] text-white text-[9px] font-bold flex items-center justify-center">
                {bookmarkCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onPrint}
            aria-label="Print or export to PDF"
            title="Print / Export PDF"
            className="hidden sm:inline-flex p-2 rounded-lg border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] cursor-pointer"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-[#D97706]" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {showRightPanelToggle && (
            <button
              type="button"
              onClick={onToggleRightPanel}
              aria-label="Toggle contextual study panel"
              title="Chapter Context"
              className="p-2 rounded-lg border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] cursor-pointer"
            >
              <PanelRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default TopNav;
