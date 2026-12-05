import React, { useState } from 'react';
import {
  Home,
  BookOpen,
  Microscope,
  Network,
  Table2,
  Brain,
  Award,
  Bookmark,
  RotateCcw,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  X,
  Sun,
  Moon,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

function ZoologyAtlasMark() {
  return (
    <div className="w-8 h-8 rounded-lg bg-[#123E33] text-[#D8EDB9] flex items-center justify-center shrink-0 shadow-xs">
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const WORKSPACE_ITEMS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'study-units', label: 'Study units', icon: BookOpen },
  { id: 'visual-lab', label: 'Visual laboratory', icon: Microscope },
  { id: 'mind-maps', label: 'Mind maps', icon: Network },
  { id: 'comparisons', label: 'Comparisons', icon: Table2 },
  { id: 'flashcards', label: 'Flashcards', icon: Brain },
  { id: 'exam', label: 'Exam practice', icon: Award },
  { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
  { id: 'revision', label: 'Revision centre', icon: RotateCcw },
];

export function SidebarNavigation({
  units,
  activeView,
  activeUnitId,
  activeTopicId,
  activeSectionId,
  revisedTopics,
  completedCount,
  totalCount,
  bookmarkCount,
  darkMode,
  onToggleDarkMode,
  onSelectView,
  onSelectUnit,
  onSelectTopic,
  onSelectSection,
  isOpen,
  onCloseMobile,
}) {
  const [expandedUnits, setExpandedUnits] = useState(() =>
    units.reduce((acc, u) => ({ ...acc, [u.id]: u.id === activeUnitId }), {})
  );

  const toggleExpand = (unitId) => {
    setExpandedUnits((prev) => ({ ...prev, [unitId]: !prev[unitId] }));
  };

  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <>
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-[#123E33]/35 dark:bg-black/60 backdrop-blur-xs z-30 lg:hidden no-print"
        />
      )}

      <aside
        aria-label="Primary sidebar"
        className={`no-print fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 border-r border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] flex flex-col transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:hidden'
        }`}
      >
        {/* Brand Header */}
        <div className="px-4 py-3.5 border-b border-[#E0E7E1] dark:border-[#20382F] flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onSelectView('overview');
              onCloseMobile?.();
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <ZoologyAtlasMark />
            <div>
              <div className="font-heading text-base font-extrabold tracking-tight text-[#123E33] dark:text-white leading-none">
                zoology atlas
              </div>
              <div className="text-[10px] font-medium text-[#657C72] dark:text-[#9DB3A8] mt-0.5">
                B050502T · Sem V
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-[#657C72] hover:text-[#203B35] dark:hover:text-white cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Nav */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
          {/* Workspace Section */}
          <div>
            <div className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#657C72] dark:text-[#9DB3A8]">
              Workspace
            </div>
            <nav className="space-y-0.5">
              {WORKSPACE_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectView(item.id);
                      onCloseMobile?.();
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#D8EDB9]/65 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9] font-semibold'
                        : 'text-[#203B35] dark:text-[#CBDAD2] hover:bg-[#F5F7F5] dark:hover:bg-[#162B24]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? 'text-[#123E33] dark:text-[#D8EDB9]'
                            : 'text-[#657C72] dark:text-[#9DB3A8]'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.id === 'bookmarks' && bookmarkCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E0E7E1] dark:bg-[#20382F] text-[#203B35] dark:text-[#D8EDB9]">
                        {bookmarkCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Syllabus Tree */}
          <div>
            <div className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#657C72] dark:text-[#9DB3A8]">
              Your Syllabus
            </div>
            <div className="space-y-1">
              {units.map((unit) => {
                const isUnitRoute =
                  activeView === 'unit' && unit.id === activeUnitId;
                const isExpanded = expandedUnits[unit.id] ?? isUnitRoute;
                const unitNum = String(unit.number).padStart(2, '0');

                return (
                  <div key={unit.id} className="rounded-xl">
                    <div
                      className={`flex items-center gap-1 px-2 py-1.5 rounded-xl transition-colors ${
                        isUnitRoute && !activeTopicId
                          ? 'bg-[#D8EDB9]/55 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9] font-semibold'
                          : 'hover:bg-[#F5F7F5] dark:hover:bg-[#162B24] text-[#203B35] dark:text-[#CBDAD2]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onSelectUnit(unit.id);
                          setExpandedUnits((prev) => ({
                            ...prev,
                            [unit.id]: true,
                          }));
                          onCloseMobile?.();
                        }}
                        className="flex-1 text-left flex items-center gap-2 min-w-0 text-[12.5px] cursor-pointer"
                      >
                        <span className="text-[11px] font-bold text-[#40976D] shrink-0">
                          {unitNum}
                        </span>
                        <span className="truncate">
                          {unit.shortTitle || unit.title}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(unit.id)}
                        aria-label={`Expand Unit ${unit.number}`}
                        className="p-1 rounded-md text-[#657C72] hover:text-[#123E33] dark:hover:text-white cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {isExpanded && unit.topics?.length > 0 && (
                      <div className="ml-3 pl-2.5 mt-1 mb-1.5 border-l border-[#E0E7E1] dark:border-[#20382F] space-y-1">
                        {unit.topics.map((topic) => {
                          const isRevised = Boolean(revisedTopics[topic.id]);
                          const isTopicActive =
                            isUnitRoute && activeTopicId === topic.id;
                          return (
                            <div key={topic.id} className="space-y-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectTopic(unit.id, topic.id);
                                  onCloseMobile?.();
                                }}
                                className={`w-full text-left flex items-start gap-1.5 px-2 py-1 rounded-lg text-[11.5px] leading-snug transition-colors cursor-pointer ${
                                  isTopicActive && !activeSectionId
                                    ? 'bg-[#D8EDB9]/55 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9] font-semibold'
                                    : 'text-[#203B35] dark:text-[#CBDAD2] hover:bg-[#F5F7F5] dark:hover:bg-[#162B24]'
                                }`}
                              >
                                {isRevised ? (
                                  <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#16A34A] shrink-0" />
                                ) : (
                                  <Circle className="w-3 h-3 mt-0.5 text-[#657C72]/50 shrink-0" />
                                )}
                                <span>
                                  <FormattedText text={topic.title} />
                                </span>
                              </button>

                              {topic.pointers?.length > 0 && (
                                <div className="ml-3 pl-2 border-l border-[#E0E7E1] dark:border-[#20382F] space-y-0.5">
                                  {topic.pointers.map((sec) => {
                                    const isSecActive =
                                      isUnitRoute && activeSectionId === sec.id;
                                    return (
                                      <button
                                        key={sec.id}
                                        type="button"
                                        onClick={() => {
                                          onSelectSection(unit.id, topic.id, sec.id);
                                          onCloseMobile?.();
                                        }}
                                        className={`w-full text-left flex items-start gap-1 px-1.5 py-0.5 rounded-md text-[11px] leading-snug transition-colors cursor-pointer ${
                                          isSecActive
                                            ? 'bg-[#123E33] text-white font-semibold'
                                            : 'text-[#657C72] dark:text-[#9DB3A8] hover:text-[#123E33] dark:hover:text-[#D8EDB9]'
                                        }`}
                                      >
                                        <span className="opacity-60">›</span>
                                        <span>
                                          <FormattedText text={sec.title} />
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Progress & Theme Settings */}
        <div className="p-3 border-t border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5]/60 dark:bg-[#0E1B17] space-y-2.5">
          <div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#657C72] dark:text-[#9DB3A8] mb-1">
              <span>Study Progress</span>
              <span className="text-[#123E33] dark:text-[#D8EDB9]">
                {completedCount}/{totalCount} ({pct}%)
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E0E7E1] dark:bg-[#20382F] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#40976D] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] text-xs font-medium text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              {darkMode ? (
                <Sun className="w-3.5 h-3.5 text-[#D97706]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#657C72]" />
              )}
              {darkMode ? 'Light Theme' : 'Dark Theme'}
            </span>
            <span className="text-[10px] text-[#657C72] dark:text-[#9DB3A8]">
              Settings
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default SidebarNavigation;
