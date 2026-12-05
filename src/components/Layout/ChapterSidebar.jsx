import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronRight,
  BookOpen,
  X,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function ChapterSidebar({
  units = [],
  unit,
  activeTopicId,
  activeSectionId,
  revisedTopics,
  onBackToSyllabus,
  onSelectUnitOverview,
  onSelectTopic,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
}) {
  const [expandedTopics, setExpandedTopics] = useState({});

  useEffect(() => {
    if (activeTopicId) {
      setExpandedTopics((prev) => ({ ...prev, [activeTopicId]: true }));
    }
  }, [activeTopicId]);

  if (!unit) return null;

  const topics = unit.topics || [];
  const doneCount = topics.filter((t) => Boolean(revisedTopics[t.id])).length;
  const pct = topics.length > 0 ? Math.round((doneCount / topics.length) * 100) : 0;

  const toggleExpand = (e, topicId) => {
    e.stopPropagation();
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden no-print"
        />
      )}

      <aside
        aria-label="Chapter outline"
        className={`no-print fixed lg:sticky top-16 left-0 z-40 lg:z-10 h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-[var(--za-border)] bg-[var(--za-card)] flex flex-col justify-between transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                onBackToSyllabus();
                onCloseMobile?.();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--za-muted)] hover:text-[#123E33] dark:hover:text-[#D8EDB9] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All units
            </button>

            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1 text-[var(--za-muted)] cursor-pointer"
              aria-label="Close chapter menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Unit Switcher in Menu */}
          {units.length > 0 && (
            <div>
              <label htmlFor="za-unit-switcher" className="sr-only">
                Switch Unit
              </label>
              <select
                id="za-unit-switcher"
                value={unit.id}
                onChange={(e) => {
                  onSelectUnitOverview(e.target.value);
                  onCloseMobile?.();
                }}
                className="w-full rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] px-2.5 py-1.5 text-xs font-semibold text-[var(--za-text)] focus:border-[#40976D] outline-none cursor-pointer"
              >
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    Unit {String(u.number).padStart(2, '0')}: {u.shortTitle}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Current Unit Title */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
              UNIT {String(unit.number).padStart(2, '0')} · {unit.lectures} LECTURES
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectUnitOverview(unit.id);
                onCloseMobile?.();
              }}
              className="text-left font-heading text-sm font-bold text-[var(--za-text)] hover:text-[#40976D] mt-1 leading-snug flex items-start gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 mt-0.5 text-[#40976D] shrink-0" />
              <span>{unit.shortTitle || unit.title}</span>
            </button>
          </div>

          {/* Ordered Chapters & Expandable Subchapters */}
          <nav className="space-y-1.5">
            {topics.map((topic) => {
              const isRev = Boolean(revisedTopics[topic.id]);
              const isTopicActive = activeTopicId === topic.id;
              const subchapters = topic.pointers || [];
              const hasSubchapters = subchapters.length > 0;
              const isExpanded =
                expandedTopics[topic.id] !== undefined
                  ? expandedTopics[topic.id]
                  : isTopicActive;

              return (
                <div key={topic.id} className="space-y-1">
                  <div
                    className={`flex items-start gap-1 rounded-xl transition-colors ${
                      isTopicActive && !activeSectionId
                        ? 'bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9] font-semibold'
                        : 'text-[var(--za-text)] hover:bg-[var(--za-bg)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectTopic(unit.id, topic.id);
                        onCloseMobile?.();
                      }}
                      className="flex-1 text-left flex items-start gap-2 px-2.5 py-2 text-[13px] leading-snug cursor-pointer"
                    >
                      {isRev ? (
                        <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-[#16A34A] shrink-0" />
                      ) : (
                        <Circle
                          className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                            isTopicActive ? 'text-[#40976D]' : 'text-[var(--za-muted)]/45'
                          }`}
                        />
                      )}
                      <span>
                        <FormattedText text={topic.title.replace(/^\d+\.\s*/, '')} />
                      </span>
                    </button>

                    {hasSubchapters && (
                      <button
                        type="button"
                        onClick={(e) => toggleExpand(e, topic.id)}
                        aria-label={isExpanded ? 'Collapse subchapters' : 'Expand subchapters'}
                        className="p-2 text-[var(--za-muted)] hover:text-[var(--za-text)] cursor-pointer shrink-0"
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  {hasSubchapters && isExpanded && (
                    <div className="ml-3.5 pl-2.5 border-l border-[var(--za-border)] space-y-0.5">
                      {subchapters.map((sec) => {
                        const isSecActive = activeSectionId === sec.id;
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => {
                              onSelectSection(unit.id, topic.id, sec.id);
                              onCloseMobile?.();
                            }}
                            className={`w-full text-left px-2 py-1.5 rounded-lg text-[12px] leading-snug transition-colors cursor-pointer ${
                              isSecActive
                                ? 'bg-[#123E33] text-white font-semibold'
                                : 'text-[var(--za-muted)] hover:text-[var(--za-text)] hover:bg-[var(--za-bg)]'
                            }`}
                          >
                            <FormattedText text={sec.title} />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Chapter Progress Footer */}
        <div className="p-4 border-t border-[var(--za-border)] space-y-2">
          <div className="text-xs font-semibold text-[var(--za-muted)]">
            Unit {unit.number} progress
          </div>
          <div className="h-1.5 w-full rounded-full bg-[var(--za-border)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#40976D] transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="text-xs text-[var(--za-muted)]">
            {doneCount} of {topics.length} chapters revised
          </div>
        </div>
      </aside>
    </>
  );
}

export default ChapterSidebar;
