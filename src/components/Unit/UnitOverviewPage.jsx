import React, { useMemo } from 'react';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  ArrowRight,
  Target,
  Network,
  Table2,
  Sparkles,
  Award,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { QuickSpecCard } from '../Interactive/QuickSpecCard';
import { MindMapViewer } from '../Interactive/MindMapViewer';
import { ComparativeTable } from '../Interactive/ComparativeTable';
import { MnemonicCard } from '../Interactive/MnemonicCard';
import { FlashcardDeck } from '../Interactive/FlashcardDeck';
import { ExamQuizPanel } from '../Interactive/ExamQuizPanel';
import { getV5TopicModule } from '../../data/v5Modules';
import { ALL_CONCEPTS } from '../../data/concepts/index';

export function UnitOverviewPage({
  unit,
  unitExtras = {},
  revisedTopics = {},
  onSelectTopic,
  onSelectSection,
  onSelectConcept,
}) {
  const unitConcepts = useMemo(
    () => ALL_CONCEPTS.filter((c) => c.unitId === unit.id),
    [unit.id]
  );

  const doneCount = (unit.topics || []).filter((t) =>
    Boolean(revisedTopics[t.id])
  ).length;
  const totalCount = unit.topics?.length || 0;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const chapterObjectives = useMemo(() => {
    const list = [];
    for (const t of unit.topics || []) {
      const mod = getV5TopicModule(t.id);
      if (mod?.learningObjectives) {
        list.push(...mod.learningObjectives.slice(0, 2));
      }
    }
    return list.slice(0, 5);
  }, [unit.topics]);

  return (
    <div className="space-y-8 pb-12 max-w-5xl">
      {/* Unit Header */}
      <header className="rounded-2xl bg-[#123E33] text-white p-6 border border-[#1B5345]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#D8EDB9] text-[#123E33]">
            Unit {String(unit.number).padStart(2, '0')} · {unit.lectures} Lectures
          </span>
          <div className="flex items-center gap-4 text-xs font-medium text-[#D8EDB9]">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {totalCount} Topics · {unitConcepts.length} Concepts
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {doneCount}/{totalCount} Revised ({pct}%)
            </span>
          </div>
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
          <FormattedText text={unit.title} className="[&_em]:text-[#D8EDB9]" />
        </h1>
        <p className="mt-2 text-sm text-[#D8EDB9]/90 leading-relaxed max-w-3xl">
          <FormattedText text={unit.subtitle} className="[&_em]:text-white" />
        </p>
      </header>

      {/* Chapter Learning Objectives */}
      {chapterObjectives.length > 0 && (
        <section className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
            <Target className="w-4 h-4 text-[#40976D]" />
            Chapter Learning Objectives
          </div>
          <ul className="space-y-1.5 text-sm text-[var(--za-text)]">
            {chapterObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#40976D] font-bold">•</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Quick-Spec Profile */}
      {(unitExtras.specs?.length > 0 || unitExtras.videoQuery) && (
        <QuickSpecCard
          specs={unitExtras.specs}
          title={unitExtras.specTitle}
          videoQuery={unitExtras.videoQuery}
        />
      )}

      {/* Complete Chapter Contents: Topics & Normalized Concepts */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#40976D]" />
          <h2 className="font-heading text-xl font-bold text-[var(--za-text)]">
            Topics &amp; Concepts in Unit {unit.number}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(unit.topics || []).map((topic) => {
            const isRev = Boolean(revisedTopics[topic.id]);
            const v5 = getV5TopicModule(topic.id);
            const topicConcepts = unitConcepts.filter((c) => c.parentTopicId === topic.id);

            return (
              <div
                key={topic.id}
                className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-3 hover:border-[#40976D] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectTopic(unit.id, topic.id)}
                    className="text-left font-heading text-base font-bold text-[#123E33] dark:text-[#D8EDB9] hover:underline cursor-pointer"
                  >
                    <FormattedText text={topic.title} />
                  </button>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {v5?.workedExamAnswers?.length > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9]">
                        {v5.workedExamAnswers.length} Worked Qs
                      </span>
                    )}
                    {isRev && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D8EDB9] text-[#123E33]">
                        Revised
                      </span>
                    )}
                  </div>
                </div>

                {topic.summary && (
                  <p className="text-xs text-[var(--za-muted)] leading-relaxed">
                    <FormattedText text={topic.summary} />
                  </p>
                )}

                <div className="space-y-1 pt-2 border-t border-[var(--za-border)]">
                  {topicConcepts.length > 0
                    ? topicConcepts.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() =>
                            onSelectConcept
                              ? onSelectConcept(unit.id, topic.id, c.id)
                              : onSelectSection(unit.id, topic.id, c.sectionId)
                          }
                          className="w-full text-left text-xs font-medium text-[var(--za-text)] hover:text-[#40976D] hover:bg-[var(--za-bg)] px-2 py-1 rounded-lg flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <span className="flex items-start gap-1.5">
                            <span className="text-[#40976D] font-bold">›</span>
                            <span>{c.title}</span>
                          </span>
                          <ArrowRight className="w-3 h-3 opacity-50 shrink-0" />
                        </button>
                      ))
                    : (topic.pointers || []).map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => onSelectSection(unit.id, topic.id, sec.id)}
                          className="w-full text-left text-xs font-medium text-[var(--za-text)] hover:text-[#40976D] hover:bg-[var(--za-bg)] px-2 py-1 rounded-lg flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <span className="flex items-start gap-1.5">
                            <span className="text-[#40976D] font-bold">›</span>
                            <span>
                              <FormattedText text={sec.title} />
                            </span>
                          </span>
                          <ArrowRight className="w-3 h-3 opacity-50 shrink-0" />
                        </button>
                      ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chapter Mind Maps */}
      {unit.mindMaps?.length > 0 && (
        <section className="space-y-3 pt-4 border-t border-[var(--za-border)]">
          <div className="flex items-center gap-2">
            <Network className="w-4 h-4 text-[#40976D]" />
            <h2 className="font-heading text-xl font-bold text-[var(--za-text)]">
              Chapter Mind Maps
            </h2>
          </div>
          <MindMapViewer mindMaps={unit.mindMaps} />
        </section>
      )}

      {/* Chapter Comparative Tables */}
      {unit.comparativeTables?.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-[var(--za-border)]">
          <div className="flex items-center gap-2">
            <Table2 className="w-4 h-4 text-[#40976D]" />
            <h2 className="font-heading text-xl font-bold text-[var(--za-text)]">
              Comparative Summaries
            </h2>
          </div>
          {unit.comparativeTables.map((tbl) => (
            <ComparativeTable key={tbl.id} tableData={tbl} />
          ))}
        </section>
      )}

      {/* Chapter Revision: Mnemonics & Flashcards */}
      {(unit.mnemonics?.length > 0 || unit.flashcards?.length > 0) && (
        <section className="space-y-4 pt-4 border-t border-[var(--za-border)]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#40976D]" />
            <h2 className="font-heading text-xl font-bold text-[var(--za-text)]">
              Chapter Memory Shortcuts &amp; Flashcards
            </h2>
          </div>
          {unit.mnemonics?.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {unit.mnemonics.map((mn) => (
                <MnemonicCard key={mn.id} mnemonic={mn} />
              ))}
            </div>
          )}
          {unit.flashcards?.length > 0 && (
            <FlashcardDeck flashcards={unit.flashcards} unitTitle={`Unit ${unit.number}`} />
          )}
        </section>
      )}

      {/* Chapter Examination Practice */}
      {unitExtras.quiz?.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-[var(--za-border)]">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#40976D]" />
            <h2 className="font-heading text-xl font-bold text-[var(--za-text)]">
              Chapter Practice Quiz
            </h2>
          </div>
          <ExamQuizPanel
            questions={unitExtras.quiz}
            unitTitle={`Unit ${unit.number}`}
            videoQuery={unitExtras.videoQuery}
          />
        </section>
      )}
    </div>
  );
}

export default UnitOverviewPage;
