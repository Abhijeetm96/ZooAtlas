import React from 'react';
import { ArrowLeft, CheckCircle2, Circle, X } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function ChapterSidebar({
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
  if (!unit) return null;

  const topics = unit.topics || [];
  const doneCount = topics.filter((t) => Boolean(revisedTopics[t.id])).length;
  const pct = topics.length > 0 ? Math.round((doneCount / topics.length) * 100) : 0;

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
        className={`no-print fixed lg:sticky top-16 left-0 z-40 lg:z-10 h-[calc(100vh-4rem)] w-56 shrink-0 border-r border-[var(--za-border)] bg-[var(--za-card)] flex flex-col justify-between transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 overflow-y-auto space-y-5">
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

          {/* Current Unit Title */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
              UNIT {String(unit.number).padStart(2, '0')}
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectUnitOverview(unit.id);
                onCloseMobile?.();
              }}
              className="text-left font-heading text-base font-bold text-[var(--za-text)] hover:text-[#40976D] mt-0.5 leading-snug cursor-pointer"
            >
              {unit.shortTitle || unit.title}
            </button>
          </div>

          {/* Ordered Chapter Topics */}
          <nav className="space-y-1.5">
            {topics.map((topic) => {
              const isRev = Boolean(revisedTopics[topic.id]);
              const isTopicActive = activeTopicId === topic.id;
              return (
                <div key={topic.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTopic(unit.id, topic.id);
                      onCloseMobile?.();
                    }}
                    className={`w-full text-left flex items-start gap-2 px-2.5 py-2 rounded-xl text-[13.5px] leading-snug transition-colors cursor-pointer ${
                      isTopicActive && !activeSectionId
                        ? 'bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9] font-semibold'
                        : 'text-[var(--za-text)] hover:bg-[var(--za-bg)]'
                    }`}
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

                  {/* Show subtopics ONLY for the currently active topic to avoid clutter */}
                  {isTopicActive && topic.pointers?.length > 1 && (
                    <div className="ml-4 pl-2.5 border-l border-[var(--za-border)] space-y-0.5">
                      {topic.pointers.map((sec) => {
                        const isSecActive = activeSectionId === sec.id;
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => {
                              onSelectSection(unit.id, topic.id, sec.id);
                              onCloseMobile?.();
                            }}
                            className={`w-full text-left px-2 py-1 rounded-lg text-[12.5px] leading-snug transition-colors cursor-pointer ${
                              isSecActive
                                ? 'bg-[#123E33] text-white font-semibold'
                                : 'text-[var(--za-muted)] hover:text-[var(--za-text)]'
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
            Chapter progress
          </div>
          <div className="h-1.5 w-full rounded-full bg-[var(--za-border)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#40976D] transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="text-xs text-[var(--za-muted)]">
            {doneCount} of {topics.length} concepts studied
          </div>
        </div>
      </aside>
    </>
  );
}

export default ChapterSidebar;
