import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Clock,
  Bookmark,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  FileText,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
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

const MODES = [
  { id: 'understand', label: 'Understand' },
  { id: 'visualize', label: 'Visualize' },
  { id: 'remember', label: 'Remember' },
  { id: 'test', label: 'Test yourself' },
];

function computeReadingMinutes(sections) {
  let words = 0;
  for (const sec of sections) {
    words += (sec.title || '').split(/\s+/).length;
    for (const pt of sec.points || []) {
      const t = typeof pt === 'string' ? pt : pt.text || '';
      words += t.split(/\s+/).length;
      if (typeof pt !== 'string' && pt.subpoints) {
        for (const sub of pt.subpoints) words += sub.split(/\s+/).length;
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
  conceptNumber = 1,
  visuals = {},
  unitExtras = {},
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
  onFullChapterPrint,
}) {
  const [mode, setMode] = useState('understand');

  useEffect(() => {
    setMode('understand');
  }, [topic.id, activeSection?.id]);

  const sectionsToRender = useMemo(
    () => (activeSection ? [activeSection] : topic.pointers || []),
    [activeSection, topic]
  );

  const readingMinutes = useMemo(
    () => computeReadingMinutes(sectionsToRender),
    [sectionsToRender]
  );

  const {
    diagrams = [],
    sims = [],
    walkthroughs = [],
    mindMaps = [],
    tables = [],
    snakeKey,
    dentalExplorer,
    aorticExplorer,
    brainViewer,
  } = visuals;

  const hasSplitVisual = diagrams.length > 0 || sims.length > 0;
  const primaryMnemonic = unit.mnemonics?.[0] || null;

  return (
    <article className="space-y-6 pb-10">
      {/* Concept Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[var(--za-muted)]">
            <span className="text-[#40976D]">
              CHAPTER {String(unit.number).padStart(2, '0')} · CONCEPT {String(conceptNumber).padStart(2, '0')}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 normal-case font-medium">
              <Clock className="w-3.5 h-3.5" />
              {readingMinutes} min read
            </span>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            {onFullChapterPrint && (
              <button
                type="button"
                onClick={onFullChapterPrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Full chapter notes
              </button>
            )}

            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                isBookmarked
                  ? 'bg-[#D8EDB9] border-[#40976D] text-[#123E33]'
                  : 'border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isBookmarked ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={onToggleRevised}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                isRevised
                  ? 'bg-[#16A34A] text-white border-[#16A34A]'
                  : 'bg-[#123E33] text-white border-[#123E33] hover:bg-[#185243]'
              }`}
            >
              {isRevised ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Revised
                </>
              ) : (
                <>
                  <Circle className="w-3.5 h-3.5" /> Mark revised
                </>
              )}
            </button>
          </div>
        </div>

        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--za-text)] leading-tight">
            <FormattedText
              text={
                activeSection
                  ? activeSection.title
                  : topic.title.replace(/^\d+\.\s*/, '')
              }
            />
          </h1>
          {topic.summary && (
            <p className="mt-2 text-base text-[var(--za-muted)] max-w-3xl leading-relaxed">
              <FormattedText text={topic.summary} />
            </p>
          )}
        </div>

        {/* 4 Learning Mode Pills */}
        <div className="no-print flex flex-wrap gap-2 pt-1">
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#123E33] text-white'
                    : 'bg-[var(--za-sage)] text-[var(--za-text)] hover:bg-[var(--za-lime)]/60'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* MODE 1: UNDERSTAND (Split View: Editorial Text Left + Sticky Interactive Visual Right) */}
      {mode === 'understand' && (
        <div className="space-y-6">
          <div
            className={`grid grid-cols-1 ${
              hasSplitVisual ? 'lg:grid-cols-12 gap-6 items-start' : ''
            }`}
          >
            {/* Left: Clean Editorial Textbook Prose */}
            <div
              className={`${
                hasSplitVisual ? 'lg:col-span-7' : 'max-w-3xl'
              } rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-6 sm:p-8 space-y-8`}
            >
              {sectionsToRender.map((sec, sIdx) => (
                <section
                  key={sec.id || sIdx}
                  id={sec.id}
                  className={`space-y-5 ${
                    sIdx > 0 ? 'pt-7 border-t border-[var(--za-border)]' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
                      <FormattedText text={sec.title} />
                    </h2>
                    {sec.tag && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9]">
                        {sec.tag}
                      </span>
                    )}
                  </div>

                  <div className="space-y-5">
                    {(sec.points || []).map((pt, pIdx) => {
                      const text = typeof pt === 'string' ? pt : pt.text;
                      const subpoints =
                        typeof pt === 'string' ? [] : pt.subpoints || [];

                      if (isDefinitionPoint(text)) {
                        return (
                          <div
                            key={pIdx}
                            className="rounded-xl bg-[var(--za-sage)] border border-[var(--za-border)] p-5 space-y-2"
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                              <BookOpen className="w-3.5 h-3.5" />
                              Technical Definition
                            </div>
                            <div className="reading-prose">
                              <FormattedText text={text} />
                            </div>
                            {subpoints.length > 0 && (
                              <ul className="pl-4 space-y-1.5 text-[15px] text-[var(--za-muted)]">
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
                        <div key={pIdx} className="space-y-2">
                          <div className="reading-prose">
                            <FormattedText text={text} />
                          </div>
                          {subpoints.length > 0 && (
                            <ul className="pl-5 border-l-2 border-[#D8EDB9] dark:border-[#284737] space-y-2 text-[15.5px] leading-relaxed text-[var(--za-muted)]">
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
                </section>
              ))}
            </div>

            {/* Right: Sticky Interactive Anatomy / Lab */}
            {hasSplitVisual && (
              <aside className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
                {diagrams.length > 0 && (
                  <InteractiveDiagram diagrams={diagrams} />
                )}
                {diagrams.length === 0 && sims.length > 0 && (
                  <InteractiveSimulation simulations={sims} />
                )}
              </aside>
            )}
          </div>

          {/* Inline Memory Boost Bar */}
          {primaryMnemonic && (
            <div className="rounded-2xl border border-[#D97706]/30 bg-amber-50/60 dark:bg-amber-950/20 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#D97706] mt-1 shrink-0" />
                <div className="text-sm">
                  <span className="font-bold uppercase tracking-wider text-xs text-[#D97706] mr-2">
                    MEMORY BOOST
                  </span>
                  <span className="font-semibold text-[var(--za-text)]">
                    <FormattedText text={primaryMnemonic.trick} />
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMode('remember')}
                className="text-xs font-bold text-[#D97706] hover:underline cursor-pointer"
              >
                Decode &amp; flashcards →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: VISUALIZE */}
      {mode === 'visualize' && (
        <div className="space-y-6">
          {diagrams.length > 0 && <InteractiveDiagram diagrams={diagrams} />}
          {sims.length > 0 && <InteractiveSimulation simulations={sims} />}
          {walkthroughs.map((wt) => (
            <StepWalkthrough key={wt.id} walkthrough={wt} />
          ))}
          {snakeKey && <SnakeIdentificationKey />}
          {dentalExplorer && <DentalFormulaExplorer />}
          {aorticExplorer && <AorticArchesExplorer />}
          {brainViewer && <BrainComparisonViewer />}
          {mindMaps.length > 0 && <MindMapViewer mindMaps={mindMaps} />}
          {tables.map((tbl) => (
            <ComparativeTable key={tbl.id} tableData={tbl} />
          ))}
        </div>
      )}

      {/* MODE 3: REMEMBER */}
      {mode === 'remember' && (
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

      {/* MODE 4: TEST YOURSELF */}
      {mode === 'test' && (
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

      {/* Previous / Next Concept Footer */}
      <nav className="no-print flex items-center justify-between gap-3 pt-4 border-t border-[var(--za-border)]">
        <button
          type="button"
          disabled={!hasPrev}
          onClick={onPrev}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          {prevLabel || 'Previous concept'}
        </button>

        <button
          type="button"
          disabled={!hasNext}
          onClick={onNext}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#123E33] text-white hover:bg-[#185243] disabled:opacity-40 cursor-pointer"
        >
          {nextLabel || 'Next concept'}
          <ChevronRight className="w-4 h-4" />
        </button>
      </nav>
    </article>
  );
}

export default TopicPage;
