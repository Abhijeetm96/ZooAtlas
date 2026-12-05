import React, { useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  Printer,
  Menu,
  X,
  Maximize2,
  Minimize2,
} from 'lucide-react';

const PRIMARY_TABS = [
  { id: 'learn', label: 'Learn' },
  { id: 'explore', label: 'Explore' },
  { id: 'practice', label: 'Practice' },
  { id: 'revision', label: 'Revision' },
];

export function TopNav({
  activeTab,
  onSelectTab,
  onOpenSearch,
  completedCount,
  totalCount,
  darkMode,
  onToggleDarkMode,
  onPrint,
  showFocusToggle = false,
  focusMode = false,
  onToggleFocusMode,
  onToggleChapterDrawer,
  showChapterDrawerBtn = false,
  textSize = 'md',
  onChangeTextSize,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[var(--za-border)] bg-[var(--za-card)]/95 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand + Mobile Chapter Drawer + 4 Primary Nav Tabs */}
        <div className="flex items-center gap-6 lg:gap-8">
          <div className="flex items-center gap-2.5">
            {showChapterDrawerBtn && (
              <button
                type="button"
                onClick={onToggleChapterDrawer}
                aria-label="Toggle chapter outline"
                className="lg:hidden p-2 rounded-lg border border-[var(--za-border)] text-[var(--za-text)] cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onSelectTab('learn')}
              className="font-heading text-xl font-extrabold tracking-tight text-[#123E33] dark:text-[#E8F0EC] cursor-pointer"
            >
              zoolatlas<span className="text-[#40976D]">.</span>
            </button>
          </div>

          {/* 4 Primary Destinations (Desktop) */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {PRIMARY_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`relative px-3.5 py-5 text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-[#123E33] dark:text-[#D8EDB9]'
                      : 'text-[var(--za-muted)] hover:text-[var(--za-text)]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 rounded-full bg-[#123E33] dark:bg-[#54B384]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Search, Focus Mode, Progress, Theme, Print */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center justify-between gap-3 rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] px-3.5 py-2 text-sm text-[var(--za-muted)] hover:border-[#40976D] transition-colors cursor-pointer sm:min-w-[220px]"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Search anything...</span>
            </span>
            <kbd className="hidden md:inline-block text-xs font-medium opacity-75">
              ⌘ K
            </kbd>
          </button>

          {showFocusToggle && (
            <button
              type="button"
              onClick={onToggleFocusMode}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                focusMode
                  ? 'bg-[#123E33] text-white border-[#123E33]'
                  : 'border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D]'
              }`}
            >
              {focusMode ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" /> Exit focus
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" /> Focus mode
                </>
              )}
            </button>
          )}

          <span
            title={`${completedCount} of ${totalCount} topics revised`}
            className="hidden lg:inline-flex items-center px-2.5 py-1.5 rounded-xl bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9] text-xs font-bold"
          >
            {pct}%
          </span>

          {onChangeTextSize && (
            <div
              role="group"
              aria-label="Reading text size"
              className="hidden sm:inline-flex items-center rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-0.5"
            >
              {[
                { id: 'sm', label: 'A-' },
                { id: 'md', label: 'A' },
                { id: 'lg', label: 'A+' },
              ].map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => onChangeTextSize(sz.id)}
                  title={`Reading font size: ${sz.label}`}
                  className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    textSize === sz.id
                      ? 'bg-[#123E33] text-white'
                      : 'text-[var(--za-muted)] hover:text-[var(--za-text)]'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onPrint}
            aria-label="Print notes"
            title="Print / Export PDF"
            className="hidden sm:inline-flex p-2 rounded-xl border border-[var(--za-border)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-xl border border-[var(--za-border)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-[#D97706]" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((m) => !m)}
            aria-label="Toggle mobile menu"
            className="md:hidden p-2 rounded-xl border border-[var(--za-border)] text-[var(--za-text)] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Primary Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--za-border)] bg-[var(--za-card)] px-4 py-3 flex flex-wrap gap-2">
          {PRIMARY_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onSelectTab(tab.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer ${
                  active
                    ? 'bg-[#123E33] text-white'
                    : 'bg-[var(--za-bg)] text-[var(--za-text)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

export default TopNav;
