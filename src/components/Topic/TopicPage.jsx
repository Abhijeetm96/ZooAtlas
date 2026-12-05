import React, { useMemo } from 'react';
import {
  BookOpen,
  Clock,
  Bookmark,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Award,
  Layers,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

function computeReadingMinutes(sections) {
  let words = 0;
  for (const sec of sections) {
    words += (sec.title || '').split(/\s+/).length;
    for (const pt of sec.points || []) {
      const t = typeof pt === 'string' ? pt : pt.text || '';
      words += t.split(/\s+/).length;
      if (typeof pt !== 'string' && pt.subpoints) {
        for (const sub of pt.subpoints) {
          words += sub.split(/\s+/).length;
        }
      }
    }
  }
  return Math.max(1, Math.ceil(words / 170));
}

function isDefinitionPoint(text) {
  const lower = text.toLowerCase();
  return (
    lower.startsWith('**definition') ||
    lower.startsWith('**status') ||
    lower.startsWith('**taxonomic status')
  );
}

export function TopicPage({
  unit,
  topic,
  activeSection = null,
  isRevised,
  isBookmarked,
  onToggleRevised,
  onToggleBookmark,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  hasPrev,
  hasNext,
  positionLabel,
  children,
}) {
  const sectionsToRender = useMemo(
    () => (activeSection ? [activeSection] : topic.pointers || []),
    [activeSection, topic]
  );

  const readingMinutes = useMemo(
    () => computeReadingMinutes(sectionsToRender),
    [sectionsToRender]
  );

  return (
    <article className="space-y-6">
      {/* Digital Textbook Header */}
      <header className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#D8EDB9]/70 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9]">
              Unit {String(unit.number).padStart(2, '0')}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#657C72] dark:text-[#9DB3A8]">
              <Clock className="w-3.5 h-3.5" />
              {readingMinutes} min read
            </span>
            {(topic.examTags || []).map((tag, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F5F7F5] dark:bg-[#162B24] border border-[#E0E7E1] dark:border-[#20382F] text-[#203B35] dark:text-[#CBDAD2]"
              >
                <Award className="w-3 h-3 text-[#D97706]" />
                {tag}
              </span>
            ))}
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#D8EDB9] border-[#40976D] text-[#123E33]'
                  : 'bg-white dark:bg-[#162B24] border-[#E0E7E1] dark:border-[#20382F] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              type="button"
              onClick={onToggleRevised}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isRevised
                  ? 'bg-[#16A34A] text-white border-[#16A34A]'
                  : 'bg-[#123E33] text-white border-[#123E33] hover:bg-[#185243]'
              }`}
            >
              {isRevised ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Revised
                </>
              ) : (
                <>
                  <Circle className="w-3.5 h-3.5" />
                  Mark as Revised
                </>
              )}
            </button>
          </div>
        </div>

        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-[#203B35] dark:text-white leading-snug">
            <FormattedText
              text={activeSection ? activeSection.title : topic.title}
            />
          </h1>
          {activeSection && (
            <p className="text-xs font-medium text-[#657C72] dark:text-[#9DB3A8] mt-1">
              Part of <FormattedText text={topic.title} />
            </p>
          )}
          {topic.summary && !activeSection && (
            <p className="mt-2 text-sm text-[#657C72] dark:text-[#9DB3A8] leading-relaxed max-w-3xl">
              <FormattedText text={topic.summary} />
            </p>
          )}
        </div>
      </header>

      {/* Textbook Content Body */}
      <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-6 sm:p-8 shadow-2xs space-y-8">
        {sectionsToRender.map((sec, sIdx) => {
          const points = sec.points || [];
          const isCharGrid =
            sec.title.toLowerCase().includes('character') && points.length >= 4;

          return (
            <section
              key={sec.id || sIdx}
              id={sec.id}
              className={`scroll-mt-20 space-y-4 ${
                sIdx > 0 ? 'pt-6 border-t border-[#E0E7E1] dark:border-[#20382F]' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-xl font-bold text-[#123E33] dark:text-[#D8EDB9] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#40976D] shrink-0" />
                  <FormattedText text={sec.title} />
                </h2>
                {sec.tag && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#D8EDB9]/60 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9]">
                    {sec.tag}
                  </span>
                )}
              </div>

              {isCharGrid ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {points.map((pt, pIdx) => {
                    const text = typeof pt === 'string' ? pt : pt.text;
                    const subpoints =
                      typeof pt === 'string' ? [] : pt.subpoints || [];
                    return (
                      <div
                        key={pIdx}
                        className="rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5]/60 dark:bg-[#0E1B17] p-4 space-y-2"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="w-6 h-6 rounded-lg bg-[#123E33] text-[#D8EDB9] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {pIdx + 1}
                          </span>
                          <div className="reading-prose text-[#203B35] dark:text-[#E6EFEA]">
                            <FormattedText text={text} />
                          </div>
                        </div>
                        {subpoints.length > 0 && (
                          <ul className="pl-8 space-y-1 text-sm text-[#657C72] dark:text-[#9DB3A8]">
                            {subpoints.map((sub, subIdx) => (
                              <li key={subIdx} className="flex items-start gap-2">
                                <span className="text-[#40976D] font-bold">›</span>
                                <span><FormattedText text={sub} /></span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-4 max-w-3xl">
                  {points.map((pt, pIdx) => {
                    const text = typeof pt === 'string' ? pt : pt.text;
                    const subpoints =
                      typeof pt === 'string' ? [] : pt.subpoints || [];

                    if (isDefinitionPoint(text)) {
                      return (
                        <div
                          key={pIdx}
                          className="rounded-xl border-l-4 border-[#123E33] dark:border-[#40976D] bg-[#F5F7F5] dark:bg-[#162B24] p-4 space-y-2"
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                            <BookOpen className="w-3.5 h-3.5" />
                            Technical Definition
                          </div>
                          <div className="reading-prose text-[#203B35] dark:text-[#E6EFEA]">
                            <FormattedText text={text} />
                          </div>
                          {subpoints.length > 0 && (
                            <ul className="pl-4 space-y-1 text-sm text-[#657C72] dark:text-[#9DB3A8]">
                              {subpoints.map((sub, subIdx) => (
                                <li key={subIdx} className="flex items-start gap-2">
                                  <span className="text-[#40976D] font-bold">›</span>
                                  <span><FormattedText text={sub} /></span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    }

                    return (
                      <div key={pIdx} className="flex items-start gap-3">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#40976D] shrink-0" />
                        <div className="flex-1 space-y-2">
                          <div className="reading-prose text-[#203B35] dark:text-[#E6EFEA]">
                            <FormattedText text={text} />
                          </div>
                          {subpoints.length > 0 && (
                            <ul className="pl-4 border-l-2 border-[#D8EDB9] dark:border-[#20382F] space-y-1.5 text-[14.5px] leading-relaxed text-[#657C72] dark:text-[#CBDAD2]">
                              {subpoints.map((sub, subIdx) => (
                                <li key={subIdx} className="flex items-start gap-2">
                                  <span className="text-[#40976D] font-bold">›</span>
                                  <span><FormattedText text={sub} /></span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Topic Visuals, Interactive Labs & Quizzes */}
      {children}

      {/* Previous / Next Navigation */}
      <nav className="no-print flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={!hasPrev}
          onClick={onPrev}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          {prevLabel || 'Previous'}
        </button>

        {positionLabel && (
          <span className="text-xs font-medium text-[#657C72] dark:text-[#9DB3A8]">
            {positionLabel}
          </span>
        )}

        <button
          type="button"
          disabled={!hasNext}
          onClick={onNext}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#123E33] text-white hover:bg-[#185243] disabled:opacity-40 cursor-pointer"
        >
          {nextLabel || 'Next'}
          <ChevronRight className="w-4 h-4" />
        </button>
      </nav>
    </article>
  );
}

export default TopicPage;
