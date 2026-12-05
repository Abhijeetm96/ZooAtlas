import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  BookmarkCheck,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

function ExamTagBadge({ tag }) {
  const lower = tag.toLowerCase();
  let styles =
    'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';

  if (lower.includes('15m') || lower.includes('long')) {
    styles =
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70';
  } else if (lower.includes('5m') || lower.includes('short')) {
    styles =
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70';
  } else if (lower.includes('diagram')) {
    styles =
      'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70';
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${styles}`}
    >
      {tag}
    </span>
  );
}

export function PointerAccordion({
  topic,
  isRevised,
  onToggleRevised,
  defaultOpen = true,
  activeSectionId = null,
}) {
  const [openSections, setOpenSections] = useState(() => {
    const initial = {};
    (topic.pointers || []).forEach((sec, idx) => {
      initial[sec.id || idx] = defaultOpen && idx === 0;
    });
    return initial;
  });

  useEffect(() => {
    if (activeSectionId && (topic.pointers || []).some((s) => s.id === activeSectionId)) {
      setOpenSections((prev) => ({ ...prev, [activeSectionId]: true }));
    }
  }, [activeSectionId, topic.pointers]);

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAll = () => {
    const all = {};
    (topic.pointers || []).forEach((sec, idx) => {
      all[sec.id || idx] = true;
    });
    setOpenSections(all);
  };

  const collapseAll = () => {
    setOpenSections({});
  };

  return (
    <section
      id={topic.id}
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden scroll-mt-20"
    >
      {/* Topic Header */}
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 flex-1 min-w-[240px]">
          <div className="flex flex-wrap items-center gap-2">
            {(topic.examTags || []).map((tag, i) => (
              <ExamTagBadge key={i} tag={tag} />
            ))}
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
            <FormattedText text={topic.title} />
          </h3>
          {topic.summary && (
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <FormattedText text={topic.summary} />
            </p>
          )}
        </div>

        <div className="no-print flex items-center gap-2">
          {(topic.pointers?.length || 0) > 1 && (
            <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-medium overflow-hidden">
              <button
                type="button"
                onClick={expandAll}
                className="px-2.5 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                Expand all
              </button>
              <span className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
              <button
                type="button"
                onClick={collapseAll}
                className="px-2.5 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                Collapse
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onToggleRevised(topic.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isRevised
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-400'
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

      {/* Collapsible Pointer Sections */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {(topic.pointers || []).map((section, idx) => {
          const key = section.id || idx;
          const isOpen = Boolean(openSections[key]);

          return (
            <div key={key} id={section.id} className="print-break-inside-avoid scroll-mt-20">
              <button
                type="button"
                onClick={() => toggleSection(key)}
                className="w-full px-5 py-3 text-left flex items-center justify-between gap-3 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <BookmarkCheck className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    <FormattedText text={section.title} />
                  </span>
                  {section.tag && <ExamTagBadge tag={section.tag} />}
                </div>
                <span className="no-print text-slate-400">
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </span>
              </button>

              <div
                className={`${
                  isOpen ? 'block' : 'hidden'
                } print-expand px-5 pb-4 pt-1`}
              >
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {(section.points || []).map((pt, pIdx) => {
                    const text = typeof pt === 'string' ? pt : pt.text;
                    const subpoints = typeof pt === 'string' ? [] : pt.subpoints || [];

                    return (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400 shrink-0" />
                        <div className="flex-1">
                          <FormattedText text={text} />
                          {subpoints.length > 0 && (
                            <ul className="mt-1.5 space-y-1 pl-3 border-l-2 border-teal-200 dark:border-teal-800/70 text-[13px] text-slate-600 dark:text-slate-400">
                              {subpoints.map((sub, sIdx) => (
                                <li key={sIdx} className="flex items-start gap-2">
                                  <span className="text-teal-600 dark:text-teal-400 font-bold">
                                    ›
                                  </span>
                                  <span>
                                    <FormattedText text={sub} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PointerAccordion;
