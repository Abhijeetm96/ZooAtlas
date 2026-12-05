import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { getV5TopicModule } from '../../data/v5Modules';

export function SyllabusPage({
  units,
  revisedTopics,
  onSelectUnit,
  onSelectTopic,
  onSelectSection,
}) {
  return (
    <div className="space-y-8 pb-10">
      <header className="space-y-2 border-b border-[var(--za-border)] pb-6">
        <div className="text-xs font-bold uppercase tracking-wider text-[#40976D]">
          B.Sc. Zoology · Semester V · Course B050502T
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--za-text)]">
          Complete Course Syllabus
        </h1>
        <p className="text-base text-[var(--za-muted)] max-w-2xl">
          8 structured units (60 lectures) covering Protochordates, Vertebrate Classification, and Comparative Anatomy. Select any unit, topic, or concept to begin.
        </p>
      </header>

      <div className="space-y-6">
        {units.map((unit) => {
          const done = (unit.topics || []).filter((t) =>
            Boolean(revisedTopics[t.id])
          ).length;
          const total = unit.topics?.length || 0;

          return (
            <section
              key={unit.id}
              className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--za-border)] pb-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#40976D]">
                    <span>Unit {String(unit.number).padStart(2, '0')}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1 text-[var(--za-muted)]">
                      <Clock className="w-3.5 h-3.5" /> {unit.lectures} Lectures
                    </span>
                    <span>·</span>
                    <span className="text-[var(--za-muted)]">
                      {done}/{total} Revised
                    </span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[var(--za-text)]">
                    <FormattedText text={unit.title} />
                  </h2>
                  <p className="text-sm text-[var(--za-muted)] leading-relaxed">
                    <FormattedText text={unit.subtitle} />
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectUnit(unit.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123E33] text-white text-xs font-semibold hover:bg-[#185243] cursor-pointer shrink-0"
                >
                  Open Unit Overview
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(unit.topics || []).map((topic) => {
                  const isRev = Boolean(revisedTopics[topic.id]);
                  const v5 = getV5TopicModule(topic.id);
                  return (
                    <div
                      key={topic.id}
                      className="rounded-xl bg-[var(--za-bg)] p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectTopic(unit.id, topic.id)}
                          className="flex-1 text-left flex items-start gap-2 font-heading text-sm font-bold text-[#123E33] dark:text-[#D8EDB9] hover:underline cursor-pointer"
                        >
                          {isRev ? (
                            <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#16A34A] shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 mt-0.5 text-[var(--za-muted)] shrink-0" />
                          )}
                          <span><FormattedText text={topic.title} /></span>
                        </button>
                        {v5 && (
                          <span className="px-2 py-0.5 rounded-md bg-[var(--za-sage)] text-[10px] font-bold text-[#123E33] dark:text-[#D8EDB9] shrink-0">
                            {(topic.pointers || []).length} subchapters
                          </span>
                        )}
                      </div>

                      <div className="pl-6 space-y-1">
                        {(topic.pointers || []).map((sec) => (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => onSelectSection(unit.id, topic.id, sec.id)}
                            className="w-full text-left text-xs text-[var(--za-muted)] hover:text-[#123E33] dark:hover:text-white flex items-start gap-1.5 py-0.5 cursor-pointer"
                          >
                            <span className="text-[#40976D] font-bold">›</span>
                            <span><FormattedText text={sec.title} /></span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default SyllabusPage;
