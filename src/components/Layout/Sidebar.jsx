import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  BookOpen,
  X,
  Dna,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function Sidebar({
  units,
  activeUnitId,
  activeTopicId,
  activeSectionId,
  revisedTopics,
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

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30 lg:hidden no-print"
        />
      )}

      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-40 h-screen w-76 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:hidden'
        }`}
      >
        {/* Brand Header */}
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shadow-sm">
              <Dna className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                B050502T · Sem V
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                Chordates &amp; Anatomy
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Unit List */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {units.map((unit) => {
            const isActive = unit.id === activeUnitId;
            const isExpanded = expandedUnits[unit.id] ?? isActive;
            const topicCount = unit.topics?.length || 0;
            const doneCount = (unit.topics || []).filter(
              (t) => revisedTopics[t.id]
            ).length;

            return (
              <div
                key={unit.id}
                className={`rounded-xl border transition-colors ${
                  isActive
                    ? 'border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/25'
                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-1 p-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectUnit(unit.id);
                      setExpandedUnits((prev) => ({ ...prev, [unit.id]: true }));
                      onCloseMobile?.();
                    }}
                    className="flex-1 text-left flex items-start gap-2.5 min-w-0 cursor-pointer"
                  >
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-teal-700 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {unit.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-xs font-semibold leading-snug line-clamp-2 ${
                          isActive
                            ? 'text-teal-900 dark:text-teal-200'
                            : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {unit.shortTitle || unit.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                        <span>{unit.lectures} Lectures</span>
                        <span>·</span>
                        <span
                          className={
                            doneCount === topicCount && topicCount > 0
                              ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                              : ''
                          }
                        >
                          {doneCount}/{topicCount} revised
                        </span>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleExpand(unit.id)}
                    aria-label={`Toggle Unit ${unit.number} subtopics`}
                    className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {isExpanded && unit.topics?.length > 0 && (
                  <div className="px-2 pb-2 pt-1 space-y-1.5 border-t border-slate-100 dark:border-slate-800/80">
                    {unit.topics.map((topic) => {
                      const isRevised = Boolean(revisedTopics[topic.id]);
                      const isTopicActive = activeTopicId === topic.id && isActive;
                      return (
                        <div key={topic.id} className="space-y-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectTopic(unit.id, topic.id);
                              onCloseMobile?.();
                            }}
                            className={`w-full text-left flex items-start gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                              isTopicActive && !activeSectionId
                                ? 'bg-teal-100/80 dark:bg-teal-900/50 text-teal-900 dark:text-teal-100 font-semibold'
                                : 'text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800/70'
                            }`}
                          >
                            {isRevised ? (
                              <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 mt-0.5 text-slate-300 dark:text-slate-600 shrink-0" />
                            )}
                            <span className="leading-snug">
                              <FormattedText text={topic.title} />
                            </span>
                          </button>

                          {topic.pointers?.length > 0 && (
                            <div className="ml-4 pl-2.5 border-l border-slate-200 dark:border-slate-700/80 space-y-0.5">
                              {topic.pointers.map((sec) => {
                                const isSecActive =
                                  isActive && activeSectionId === sec.id;
                                return (
                                  <button
                                    key={sec.id}
                                    type="button"
                                    onClick={() => {
                                      onSelectSection?.(unit.id, topic.id, sec.id);
                                      onCloseMobile?.();
                                    }}
                                    className={`w-full text-left flex items-start gap-1.5 px-2 py-1 rounded-md text-[11px] leading-snug transition-colors cursor-pointer ${
                                      isSecActive
                                        ? 'bg-teal-600 text-white font-semibold'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/50'
                                    }`}
                                  >
                                    <span className="opacity-60 shrink-0">›</span>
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
        </nav>

        {/* Footer Exam Info */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>75-Mark University Theory Format</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
