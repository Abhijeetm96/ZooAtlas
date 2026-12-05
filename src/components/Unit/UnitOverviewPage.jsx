import React, { useState } from 'react';
import {
  BookOpen,
  Eye,
  Network,
  Table2,
  RotateCcw,
  Award,
  Clock,
  CheckCircle2,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { QuickSpecCard } from '../Interactive/QuickSpecCard';
import { InteractiveDiagram } from '../Interactive/InteractiveDiagram';
import { InteractiveSimulation } from '../Interactive/InteractiveSimulation';
import { StepWalkthrough } from '../Interactive/StepWalkthrough';
import { MindMapViewer } from '../Interactive/MindMapViewer';
import { ComparativeTable } from '../Interactive/ComparativeTable';
import { MnemonicCard } from '../Interactive/MnemonicCard';
import { FlashcardDeck } from '../Interactive/FlashcardDeck';
import { ExamQuizPanel } from '../Interactive/ExamQuizPanel';
import { SnakeIdentificationKey } from '../Interactive/SnakeIdentificationKey';
import { DentalFormulaExplorer } from '../Interactive/DentalFormulaExplorer';
import { AorticArchesExplorer } from '../Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from '../Interactive/BrainComparisonViewer';
import { PointerAccordion } from '../Interactive/PointerAccordion';
import { getV5TopicModule } from '../../data/v5Modules';

const UNIT_TABS = [
  { id: 'overview', label: 'Overview', icon: Compass },
  { id: 'topics', label: 'Topics', icon: BookOpen },
  { id: 'visuals', label: 'Visual learning', icon: Eye },
  { id: 'mind-maps', label: 'Mind maps', icon: Network },
  { id: 'comparisons', label: 'Comparisons', icon: Table2 },
  { id: 'revision', label: 'Revision', icon: RotateCcw },
  { id: 'exam', label: 'Exam practice', icon: Award },
];

export function UnitOverviewPage({
  unit,
  unitExtras = {},
  revisedTopics,
  onToggleRevised,
  onSelectTopic,
  onSelectSection,
}) {
  const [tab, setTab] = useState('overview');

  const doneCount = (unit.topics || []).filter((t) =>
    Boolean(revisedTopics[t.id])
  ).length;
  const totalCount = unit.topics?.length || 0;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Unit Header Card */}
      <div className="rounded-2xl bg-[#123E33] text-white p-6 border border-[#1B5345]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#D8EDB9] text-[#123E33]">
            Unit {String(unit.number).padStart(2, '0')} · {unit.lectures} Lectures
          </span>
          <div className="flex items-center gap-4 text-xs font-medium text-[#D8EDB9]">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {totalCount} Core Topics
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
      </div>

      {/* 7-Tab Unit Navigation */}
      <div className="no-print flex flex-wrap gap-1.5 border-b border-[#E0E7E1] dark:border-[#20382F] pb-3">
        {UNIT_TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#123E33] text-white border-[#123E33]'
                  : 'bg-white dark:bg-[#11211C] text-[#657C72] dark:text-[#9DB3A8] border-[#E0E7E1] dark:border-[#20382F] hover:border-[#40976D] hover:text-[#203B35] dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB: OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-6">
          {(unitExtras.specs?.length > 0 || unitExtras.videoQuery) && (
            <QuickSpecCard
              specs={unitExtras.specs}
              title={unitExtras.specTitle}
              videoQuery={unitExtras.videoQuery}
            />
          )}

          {/* Distinct Topic Cards */}
          <div className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-[#203B35] dark:text-white">
              Topics &amp; Subtopics in Unit {unit.number}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(unit.topics || []).map((topic) => {
                const isRev = Boolean(revisedTopics[topic.id]);
                const v5 = getV5TopicModule(topic.id);
                return (
                  <div
                    key={topic.id}
                    className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 space-y-3 hover:border-[#40976D] transition-colors"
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
                      <p className="text-xs text-[#657C72] dark:text-[#9DB3A8] leading-relaxed">
                        <FormattedText text={topic.summary} />
                      </p>
                    )}
                    <div className="space-y-1 pt-2 border-t border-[#E0E7E1] dark:border-[#20382F]">
                      {(topic.pointers || []).map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => onSelectSection(unit.id, topic.id, sec.id)}
                          className="w-full text-left text-xs font-medium text-[#203B35] dark:text-[#CBDAD2] hover:text-[#40976D] hover:bg-[#F5F7F5] dark:hover:bg-[#162B24] px-2 py-1 rounded-lg flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <span className="flex items-start gap-1.5">
                            <span className="text-[#40976D] font-bold">›</span>
                            <span><FormattedText text={sec.title} /></span>
                          </span>
                          <ArrowRight className="w-3 h-3 opacity-50 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB: TOPICS (Full Pointer Notes for Print/Deep Reading) */}
      {tab === 'topics' && (
        <div className="space-y-5">
          {(unit.topics || []).map((topic, idx) => (
            <PointerAccordion
              key={topic.id}
              topic={topic}
              isRevised={Boolean(revisedTopics[topic.id])}
              onToggleRevised={onToggleRevised}
              defaultOpen={idx === 0}
            />
          ))}
        </div>
      )}

      {/* TAB: VISUAL LEARNING */}
      {tab === 'visuals' && (
        <div className="space-y-6">
          {unit.diagrams?.length > 0 && (
            <InteractiveDiagram diagrams={unit.diagrams} />
          )}
          {unit.simulations?.length > 0 && (
            <InteractiveSimulation simulations={unit.simulations} />
          )}
          {(unit.walkthroughs || []).map((wt) => (
            <StepWalkthrough key={wt.id} walkthrough={wt} />
          ))}
          {unit.hasSnakeKey && <SnakeIdentificationKey />}
          {unit.hasDentalExplorer && <DentalFormulaExplorer />}
          {unit.hasAorticExplorer && <AorticArchesExplorer />}
          {unit.hasBrainViewer && <BrainComparisonViewer />}
        </div>
      )}

      {/* TAB: MIND MAPS */}
      {tab === 'mind-maps' && (
        <div className="space-y-6">
          {unit.mindMaps?.length > 0 ? (
            <MindMapViewer mindMaps={unit.mindMaps} />
          ) : (
            <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-6 text-sm text-[#657C72]">
              No mind maps configured for this unit. Explore the Visual Learning tab for interactive diagrams.
            </div>
          )}
        </div>
      )}

      {/* TAB: COMPARISONS */}
      {tab === 'comparisons' && (
        <div className="space-y-6">
          {unit.comparativeTables?.length > 0 ? (
            unit.comparativeTables.map((tbl) => (
              <ComparativeTable key={tbl.id} tableData={tbl} />
            ))
          ) : (
            <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-6 text-sm text-[#657C72]">
              No standalone comparison tables in this unit. Visit the Comparative Anatomy workspace for all vertebrate matrices.
            </div>
          )}
        </div>
      )}

      {/* TAB: REVISION */}
      {tab === 'revision' && (
        <div className="space-y-6">
          {unit.mnemonics?.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {unit.mnemonics.map((mn) => (
                <MnemonicCard key={mn.id} mnemonic={mn} />
              ))}
            </div>
          )}
          {unit.flashcards?.length > 0 && (
            <FlashcardDeck
              flashcards={unit.flashcards}
              unitTitle={`Unit ${unit.number}`}
            />
          )}
        </div>
      )}

      {/* TAB: EXAM PRACTICE */}
      {tab === 'exam' && (
        <div className="space-y-6">
          {unitExtras.quiz?.length > 0 && (
            <ExamQuizPanel
              questions={unitExtras.quiz}
              unitTitle={`Unit ${unit.number}`}
              videoQuery={unitExtras.videoQuery}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default UnitOverviewPage;
