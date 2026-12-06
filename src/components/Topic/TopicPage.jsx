import React, { useState, useMemo, useEffect, lazy, Suspense } from 'react';
import {
  BookOpen,
  Clock,
  Bookmark,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  FileText,
  Target,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  GraduationCap,
  Layers,
  BookMarked,
  Sparkles,
  Award,
  ArrowLeft,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { getV5TopicModule } from '../../data/v5Modules';
import { getConceptsForTopic } from '../../data/concepts/index';
import { SCIENTIFIC_REFERENCES } from '../../data/references';
import { GLOSSARY_ENTRIES } from '../../data/glossary';
import { InteractiveDiagram } from '../Interactive/InteractiveDiagram';
import { StepWalkthrough } from '../Interactive/StepWalkthrough';
import { MindMapViewer } from '../Interactive/MindMapViewer';
import { ComparativeTable } from '../Interactive/ComparativeTable';
import { MnemonicCard } from '../Interactive/MnemonicCard';
import { FlashcardDeck } from '../Interactive/FlashcardDeck';
import { ExamQuizPanel } from '../Interactive/ExamQuizPanel';
import { AcademicContentRenderer } from './AcademicContentRenderer';

const InteractiveSimulation = lazy(() =>
  import('../Interactive/InteractiveSimulation').then((m) => ({ default: m.InteractiveSimulation }))
);
const SnakeIdentificationKey = lazy(() =>
  import('../Interactive/SnakeIdentificationKey').then((m) => ({ default: m.SnakeIdentificationKey }))
);
const DentalFormulaExplorer = lazy(() =>
  import('../Interactive/DentalFormulaExplorer').then((m) => ({ default: m.DentalFormulaExplorer }))
);
const AorticArchesExplorer = lazy(() =>
  import('../Interactive/AorticArchesExplorer').then((m) => ({ default: m.AorticArchesExplorer }))
);
const BrainComparisonViewer = lazy(() =>
  import('../Interactive/BrainComparisonViewer').then((m) => ({ default: m.BrainComparisonViewer }))
);

function computeReadingMinutes(sections, concept) {
  let words = 0;
  if (concept) {
    words += (concept.simpleExplanation || '').split(/\s+/).length;
    words += (concept.technicalDefinition || '').split(/\s+/).length;
  }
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
  return Math.max(2, Math.ceil(words / 160));
}

function isDefinitionPoint(text) {
  const lower = text.toLowerCase();
  return (
    lower.startsWith('**definition') ||
    lower.startsWith('**status') ||
    lower.startsWith('**taxonomic status')
  );
}

function ExpandableDefinition({ text, subpoints = [] }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="rounded-xl bg-[var(--za-sage)] border border-[var(--za-border)] overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer"
      >
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
          <BookOpen className="w-3.5 h-3.5" />
          Scientific Definition
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[var(--za-muted)] transition-transform ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>
      {expanded && (
        <div className="px-5 pb-4 space-y-2">
          <div className="reading-prose text-[#123E33] dark:text-[#E8F0EC]">
            <FormattedText text={text} />
          </div>
          {subpoints.length > 0 && (
            <ul className="pl-4 border-l-2 border-[#40976D] space-y-1.5 text-sm text-[var(--za-muted)]">
              {subpoints.map((sub, i) => (
                <li key={i}>
                  <FormattedText text={sub} />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function TopicPage({
  unit,
  unitExtras = {},
  topic,
  activeSection = null,
  activeConcept = null,
  conceptNumber = 1,
  visuals = {},
  isRevised,
  isBookmarked,
  savedDiagrams = {},
  onSaveDiagram,
  onOpenDiagram,
  onToggleRevised,
  onToggleBookmark,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  prevLabel,
  nextLabel,
  onBackToChapter,
  onFullChapterPrint,
}) {
  const [depthMode, setDepthMode] = useState('detailed'); // 'quick' | 'detailed' | 'advanced'
  const [revealedRecall, setRevealedRecall] = useState({});
  const [expandedAnswers, setExpandedAnswers] = useState({});

  useEffect(() => {
    setRevealedRecall({});
    setExpandedAnswers({});
  }, [topic.id, activeSection?.id, activeConcept?.id]);

  const v5 = useMemo(() => getV5TopicModule(topic.id), [topic.id]);

  // Resolve matching section(s) from topic.pointers so full academic prose is preserved
  const sectionsToRender = useMemo(() => {
    if (activeSection) return [activeSection];
    if (activeConcept?.sectionId) {
      const matched = (topic.pointers || []).find((p) => p.id === activeConcept.sectionId);
      if (matched) return [matched];
    }
    return topic.pointers || [];
  }, [activeSection, activeConcept, topic]);

  const conceptList = useMemo(() => {
    if (activeConcept) return [activeConcept];
    return getConceptsForTopic(topic.id, activeSection?.id);
  }, [activeConcept, topic.id, activeSection?.id]);

  const readingMinutes = useMemo(
    () => computeReadingMinutes(sectionsToRender, activeConcept),
    [sectionsToRender, activeConcept]
  );

  // Merge references from active concept + parent topic module
  const mergedRefs = useMemo(() => {
    const ids = new Set([
      ...(activeConcept?.referenceIds || []),
      ...(v5?.referenceIds || []),
    ]);
    return Array.from(ids)
      .map((id) => SCIENTIFIC_REFERENCES[id])
      .filter(Boolean);
  }, [activeConcept, v5]);

  // Terminology from GLOSSARY_ENTRIES matching this topic/unit
  const relatedTerminology = useMemo(() => {
    const byTopic = GLOSSARY_ENTRIES.filter((g) => g.topicId === topic.id);
    if (byTopic.length > 0) return byTopic;
    return GLOSSARY_ENTRIES.filter((g) => g.unitId === unit.id).slice(0, 6);
  }, [topic.id, unit.id]);

  const {
    diagrams = [],
    sims = [],
    walkthroughs = [],
    mindMaps = [],
    tables = [],
    mnemonics = [],
    unitMnemonics = [],
    flashcards = [],
    isUnitFallbackFlashcards = false,
    quiz = [],
    isUnitFallbackQuiz = false,
    snakeKey,
    dentalExplorer,
    aorticExplorer,
    brainViewer,
  } = visuals;

  const primaryDiagram = diagrams.length > 0 ? diagrams[0] : null;
  const secondaryDiagrams = diagrams.length > 1 ? diagrams.slice(1) : [];
  const diagramsById = useMemo(
    () => Object.fromEntries(diagrams.map((d) => [d.id, d])),
    [diagrams]
  );
  const hasStandaloneLesson = Boolean(activeConcept?.detailedContentBlocks?.length > 0);
  const inlineBlockDiagramIds = useMemo(() => {
    if (!hasStandaloneLesson) return new Set();
    return new Set(
      activeConcept.detailedContentBlocks
        .filter((b) => ['scientificFigure', 'specimenPhoto', 'interactiveDiagram'].includes(b.type))
        .map((b) => b.diagramId)
    );
  }, [hasStandaloneLesson, activeConcept]);
  const remainingSecondaryDiagrams = secondaryDiagrams.filter(
    (d) => !inlineBlockDiagramIds.has(d.id)
  );

  const learningObjectives =
    activeConcept?.learningObjectives?.length > 0
      ? activeConcept.learningObjectives
      : v5?.learningObjectives || [];

  const simpleExplanation =
    activeConcept?.simpleExplanation || v5?.inSimpleTerms || null;

  const technicalDefinition =
    activeConcept?.technicalDefinition || v5?.technicalDefinition || null;

  const structureFunctionRows =
    activeConcept?.structureFunction?.length > 0
      ? activeConcept.structureFunction
      : v5?.structureFunctionTable || [];

  const commonMistakes =
    activeConcept?.commonMistakes?.length > 0
      ? activeConcept.commonMistakes
      : v5?.commonMistakes || [];

  const quickRecallItems = [
    ...(activeConcept?.quickRecall || []),
    ...(activeConcept ? [] : v5?.quickRecall || []),
  ];

  const workedAnswers = useMemo(() => {
    const list = [];
    if (activeConcept) {
      for (const a of activeConcept.worked2M || []) list.push({ marks: '2M', ...a });
      for (const a of activeConcept.worked4M || []) list.push({ marks: '4M', ...a });
      for (const a of activeConcept.worked8M || []) list.push({ marks: '8M', ...a });
    }
    if (list.length === 0 && v5?.workedExamAnswers) {
      return v5.workedExamAnswers;
    }
    return list;
  }, [activeConcept, v5]);

  const pageTitle = activeConcept
    ? activeConcept.title
    : activeSection
      ? activeSection.title
      : topic.title.replace(/^\d+\.\s*/, '');

  const pageSubtitle = activeConcept
    ? activeConcept.subtitle
    : topic.summary;

  return (
    <article className="space-y-8 pb-12 max-w-5xl">
      {/* ── HEADER: Breadcrumb, Title, Actions & Reading Depth ── */}
      <header className="space-y-4 border-b border-[var(--za-border)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--za-muted)]">
            {onBackToChapter && (
              <>
                <button
                  type="button"
                  onClick={onBackToChapter}
                  className="text-[#40976D] hover:underline cursor-pointer"
                >
                  Unit {String(unit.number).padStart(2, '0')}
                </button>
                <span>/</span>
              </>
            )}
            <span className="text-[var(--za-text)]">
              {topic.title.replace(/^\d+\.\s*/, '')}
            </span>
            {(activeConcept || activeSection) && (
              <>
                <span>/</span>
                <span className="text-[#40976D]">
                  Concept {String(conceptNumber).padStart(2, '0')}
                </span>
              </>
            )}
            <span>·</span>
            <span className="inline-flex items-center gap-1 normal-case font-medium">
              <Clock className="w-3.5 h-3.5" />
              {readingMinutes} min read
            </span>
            {activeConcept?.sourcePages && (
              <>
                <span>·</span>
                <span className="px-2 py-0.5 rounded-md bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9] normal-case font-semibold">
                  {activeConcept.sourcePages}
                </span>
              </>
            )}
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            {onFullChapterPrint && (
              <button
                type="button"
                onClick={onFullChapterPrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Full chapter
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
                  <CheckCircle2 className="w-3.5 h-3.5" /> Studied
                </>
              ) : (
                <>
                  <Circle className="w-3.5 h-3.5" /> Mark as studied
                </>
              )}
            </button>
          </div>
        </div>

        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--za-text)] leading-tight">
            <FormattedText text={pageTitle} />
          </h1>
          {pageSubtitle && (
            <p className="mt-2 text-base text-[var(--za-muted)] max-w-3xl leading-relaxed">
              <FormattedText text={pageSubtitle} />
            </p>
          )}
        </div>

        {/* Reading Depth Mode Selector */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-1">
          <div
            role="group"
            aria-label="Reading depth mode"
            className="inline-flex items-center rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-1 text-xs"
          >
            {[
              { id: 'detailed', label: 'Detailed Study' },
              { id: 'quick', label: 'Quick Revision' },
              { id: 'advanced', label: 'Advanced Understanding' },
            ].map((dm) => (
              <button
                key={dm.id}
                type="button"
                onClick={() => setDepthMode(dm.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  depthMode === dm.id
                    ? 'bg-[#123E33] text-white'
                    : 'text-[var(--za-muted)] hover:text-[var(--za-text)]'
                }`}
              >
                {dm.label}
              </button>
            ))}
          </div>

          {depthMode === 'quick' && (
            <span className="text-xs text-[var(--za-muted)] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#40976D]" />
              Showing essential definitions, figures &amp; exam traps
            </span>
          )}
        </div>
      </header>

      {/* ── SECTIONS 1–3: INTRO, SIMPLE EXPLANATION, TECHNICAL DEFINITION + PRIMARY ILLUSTRATION ── */}
      {!hasStandaloneLesson && (
        <section
          className={`${
            primaryDiagram ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start' : 'space-y-4'
          }`}
        >
        <div className={`${primaryDiagram ? 'lg:col-span-6' : 'max-w-3xl'} space-y-4`}>
          {depthMode !== 'quick' && learningObjectives.length > 0 && (
            <div className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                <Target className="w-3.5 h-3.5 text-[#40976D]" />
                Learning Objectives
              </div>
              <ul className="space-y-1 text-sm text-[var(--za-text)]">
                {learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#40976D] font-bold">•</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
              {v5?.prerequisites?.length > 0 && (
                <div className="pt-2 border-t border-[var(--za-border)]/70 text-xs text-[var(--za-muted)]">
                  <strong className="text-[var(--za-text)]">Prerequisites:</strong>{' '}
                  {v5.prerequisites.join(' · ')}
                </div>
              )}
            </div>
          )}

          {simpleExplanation && (
            <div className="rounded-xl bg-[var(--za-cat-bio)] border border-[var(--za-border)] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                <Lightbulb className="w-3.5 h-3.5 text-[#40976D]" />
                In Simple Terms
              </div>
              <p className="reading-body text-[var(--za-text)]">{simpleExplanation}</p>
            </div>
          )}

          {technicalDefinition && (
            <div className="rounded-xl bg-[var(--za-sage)] border border-[var(--za-border)] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                <BookOpen className="w-3.5 h-3.5 text-[#40976D]" />
                Technical Definition
              </div>
              <p className="reading-prose text-[var(--za-text)]">{technicalDefinition}</p>
            </div>
          )}
        </div>

        {/* Primary Scientific Illustration integrated directly alongside intro */}
        {primaryDiagram && (
          <div className="lg:col-span-6">
            <InteractiveDiagram
              diagrams={[primaryDiagram]}
              savedDiagrams={savedDiagrams}
              onToggleSave={onSaveDiagram}
              onView={onOpenDiagram}
            />
          </div>
        )}
      </section>
      )}

      {/* ── SECTION 4: STANDALONE CONCEPT LESSON (AcademicContentRenderer) OR LEGACY SECTIONS ── */}
      {hasStandaloneLesson ? (
        <section className="space-y-6 pt-2">
          <AcademicContentRenderer
            blocks={activeConcept.detailedContentBlocks}
            depthMode={depthMode}
            diagramsById={diagramsById}
            savedDiagrams={savedDiagrams}
            onToggleSaveDiagram={onSaveDiagram}
            onOpenDiagram={onOpenDiagram}
          />
        </section>
      ) : (
        sectionsToRender.length > 0 && (
          <section className="space-y-6 pt-6 border-t border-[var(--za-border)]">
          {sectionsToRender.map((sec, sIdx) => (
            <div
              key={sec.id || sIdx}
              id={sec.id}
              className={`space-y-4 ${
                sIdx > 0 ? 'pt-6 border-t border-[var(--za-border)]/70' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-2xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
                  <FormattedText text={sec.title} />
                </h2>
                {sec.tag && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9]">
                    {sec.tag}
                  </span>
                )}
              </div>

              <div className="space-y-4 max-w-3xl">
                {(sec.points || []).map((pt, pIdx) => {
                  const text = typeof pt === 'string' ? pt : pt.text;
                  const subpoints = typeof pt === 'string' ? [] : pt.subpoints || [];

                  if (isDefinitionPoint(text)) {
                    return (
                      <ExpandableDefinition key={pIdx} text={text} subpoints={subpoints} />
                    );
                  }

                  return (
                    <div key={pIdx} className="space-y-2">
                      <div className="reading-prose">
                        <FormattedText text={text} />
                      </div>
                      {depthMode !== 'quick' && subpoints.length > 0 && (
                        <ul className="pl-5 border-l-2 border-[#D8EDB9] dark:border-[#284737] space-y-2 text-[15.5px] leading-relaxed text-[var(--za-muted)]">
                          {subpoints.map((sub, subIdx) => (
                            <li key={subIdx} className="flex items-start gap-2">
                              <span className="text-[#40976D] font-bold">›</span>
                              <span>
                                <FormattedText text={sub} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
        )
      )}

      {/* ── SECTION 5: SUPPORTING FIGURES, MIND MAPS & SPECIALIZED EXPLORERS ── */}
      {(remainingSecondaryDiagrams.length > 0 ||
        mindMaps.length > 0 ||
        snakeKey ||
        dentalExplorer ||
        aorticExplorer ||
        brainViewer) && (
        <section className="space-y-6 pt-6 border-t border-[var(--za-border)]">
          {remainingSecondaryDiagrams.length > 0 && (
            <InteractiveDiagram
              diagrams={remainingSecondaryDiagrams}
              savedDiagrams={savedDiagrams}
              onToggleSave={onSaveDiagram}
              onView={onOpenDiagram}
            />
          )}
          <Suspense fallback={null}>
            {snakeKey && <SnakeIdentificationKey />}
            {dentalExplorer && <DentalFormulaExplorer />}
            {aorticExplorer && <AorticArchesExplorer />}
            {brainViewer && <BrainComparisonViewer />}
          </Suspense>
          {mindMaps.length > 0 && <MindMapViewer mindMaps={mindMaps} />}
        </section>
      )}

      {/* ── SECTION 6: STRUCTURE-FUNCTION RELATIONSHIPS & COMPARATIVE TABLES ── */}
      {depthMode !== 'quick' &&
        (structureFunctionRows.length > 0 || tables.length > 0) && (
          <section className="space-y-5 pt-6 border-t border-[var(--za-border)]">
            {structureFunctionRows.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="font-heading text-xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
                  Structure &amp; Function Relationships
                </h3>
                <div className="overflow-x-auto rounded-xl border border-[var(--za-border)] bg-[var(--za-card)]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[var(--za-sage)] text-xs uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                      <tr>
                        <th className="px-4 py-2.5 font-bold">Structure / Taxon</th>
                        <th className="px-4 py-2.5 font-bold">Location / Scope</th>
                        <th className="px-4 py-2.5 font-bold">Function / Significance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--za-border)]">
                      {structureFunctionRows.map((row, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 font-semibold text-[var(--za-text)]">
                            {row.structure}
                          </td>
                          <td className="px-4 py-2.5 text-[var(--za-muted)]">{row.location}</td>
                          <td className="px-4 py-2.5 text-[var(--za-text)]">{row.function}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tables.map((tbl) => (
              <ComparativeTable key={tbl.id} tableData={tbl} />
            ))}
          </section>
        )}

      {/* ── SECTION 7: PHYSIOLOGICAL MECHANISMS (INLINE SIMULATIONS & WALKTHROUGHS) ── */}
      {(sims.length > 0 || walkthroughs.length > 0) && (
        <section className="space-y-6 pt-6 border-t border-[var(--za-border)]">
          {sims.length > 0 && (
            <Suspense fallback={null}>
              <InteractiveSimulation simulations={sims} />
            </Suspense>
          )}
          {walkthroughs.map((wt) => (
            <StepWalkthrough key={wt.id} walkthrough={wt} />
          ))}
        </section>
      )}

      {/* ── SECTION 8: SCIENTIFIC TERMINOLOGY ── */}
      {depthMode !== 'quick' && relatedTerminology.length > 0 && (
        <section className="space-y-3 pt-6 border-t border-[var(--za-border)]">
          <h3 className="font-heading text-xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
            Key Scientific Terminology
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relatedTerminology.slice(0, 6).map((term) => (
              <div
                key={term.id}
                className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 space-y-1"
              >
                <div className="font-heading text-sm font-bold text-[#123E33] dark:text-[#D8EDB9]">
                  {term.term}
                </div>
                <p className="text-xs text-[var(--za-text)] leading-relaxed">
                  {term.definition}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── SECTION 9: MEMORY SHORTCUTS & FLASHCARDS ── */}
      {(mnemonics.length > 0 || unitMnemonics.length > 0 || flashcards.length > 0) && (
        <section className="space-y-5 pt-6 border-t border-[var(--za-border)]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#40976D]" />
            <h3 className="font-heading text-xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
              Memory Shortcuts &amp; Active Recall
            </h3>
          </div>

          {mnemonics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mnemonics.map((mn) => (
                <MnemonicCard key={mn.id} mnemonic={mn} />
              ))}
            </div>
          ) : unitMnemonics.length > 0 ? (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--za-muted)]">
                Optional Unit {unit.number} memory shortcuts:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {unitMnemonics.map((mn) => (
                  <MnemonicCard key={mn.id} mnemonic={mn} />
                ))}
              </div>
            </div>
          ) : null}

          {flashcards.length > 0 && (
            <div className="space-y-2">
              {isUnitFallbackFlashcards && (
                <div className="text-xs font-semibold text-[var(--za-muted)]">
                  Optional Unit {unit.number} flashcards (no concept-specific deck mapped):
                </div>
              )}
              <FlashcardDeck
                flashcards={flashcards}
                unitTitle={
                  isUnitFallbackFlashcards
                    ? `Unit ${unit.number} (Optional)`
                    : pageTitle
                }
              />
            </div>
          )}
        </section>
      )}

      {/* ── ADVANCED UNDERSTANDING BLOCK (shown when Advanced Understanding selected) ── */}
      {depthMode === 'advanced' && v5?.advancedNotes && (
        <section className="rounded-xl bg-[var(--za-cat-neuro)] border border-[var(--za-border)] p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
            <GraduationCap className="w-4 h-4" />
            Advanced Evolutionary &amp; Research Perspective
          </div>
          <p className="reading-body text-[var(--za-text)]">{v5.advancedNotes}</p>
        </section>
      )}

      {/* ── SECTION 10: COMMON MISTAKES ── */}
      {commonMistakes.length > 0 && (
        <section className="rounded-xl bg-[var(--za-cat-circ)] border border-[var(--za-border)] p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#FDBA74]">
            <AlertTriangle className="w-4 h-4" />
            Common Mistakes &amp; Exam Traps
          </div>
          <ul className="space-y-1.5 text-sm text-[var(--za-text)]">
            {commonMistakes.map((m, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-bold text-[#D97706]">!</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── SECTION 11: QUICK RECALL ── */}
      {quickRecallItems.length > 0 && (
        <section className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
            <HelpCircle className="w-4 h-4 text-[#40976D]" />
            Quick Recall Check
          </div>
          <div className="space-y-2.5">
            {quickRecallItems.map((item, idx) => {
              const key = `${topic.id}-${activeConcept?.id || 't'}-${idx}`;
              const open = Boolean(revealedRecall[key]);
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-3.5 space-y-2"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedRecall((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                    className="w-full text-left flex items-center justify-between gap-3 text-sm font-semibold text-[var(--za-text)] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span className="text-xs font-bold text-[#40976D] shrink-0">
                      {open ? 'Hide' : 'Reveal Answer'}
                    </span>
                  </button>
                  {open && (
                    <div className="pt-2 border-t border-[var(--za-border)] text-sm text-[#123E33] dark:text-[#D8EDB9]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── SECTION 12: EXAMINATION PREPARATION ── */}
      {(workedAnswers.length > 0 || quiz.length > 0) && (
        <section className="space-y-5 pt-6 border-t border-[var(--za-border)]">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#40976D]" />
            <h3 className="font-heading text-xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
              Examination Preparation
            </h3>
          </div>

          {workedAnswers.length > 0 && (
            <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                <GraduationCap className="w-4 h-4 text-[#40976D]" />
                Worked University Exam Answers (2M / 4M / 8M)
              </div>
              <div className="space-y-2.5">
                {workedAnswers.map((ans, idx) => {
                  const key = `${topic.id}-ans-${idx}`;
                  const open = Boolean(expandedAnswers[key]);
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-4 space-y-2"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedAnswers((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className="w-full text-left flex items-start justify-between gap-3 cursor-pointer"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-[#123E33] text-white text-[11px] font-bold">
                              {ans.marks}
                            </span>
                            <span className="text-[11px] font-semibold text-[var(--za-muted)]">
                              {ans.sourceLabel}
                            </span>
                          </div>
                          <div className="text-sm font-semibold text-[var(--za-text)]">
                            {ans.question}
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--za-muted)] shrink-0 mt-1 transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="pt-2.5 border-t border-[var(--za-border)] text-sm text-[var(--za-text)] whitespace-pre-line leading-relaxed">
                          {ans.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {quiz.length > 0 && (
            <div className="space-y-2">
              {isUnitFallbackQuiz && (
                <div className="text-xs font-semibold text-[var(--za-muted)]">
                  Optional Unit {unit.number} practice MCQs (no concept-specific MCQ mapped):
                </div>
              )}
              <ExamQuizPanel
                questions={quiz}
                unitTitle={isUnitFallbackQuiz ? `Unit ${unit.number} (Optional)` : pageTitle}
                videoQuery={unitExtras.videoQuery}
              />
            </div>
          )}
        </section>
      )}

      {/* ── SECTION 13: REFERENCES ── */}
      {mergedRefs.length > 0 && (
        <section className="pt-4 border-t border-[var(--za-border)]">
          <details className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4">
            <summary className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--za-muted)] cursor-pointer">
              <BookMarked className="w-3.5 h-3.5 text-[#40976D]" />
              Scientific References &amp; Sources ({mergedRefs.length})
            </summary>
            <ol className="mt-3 space-y-1.5 text-xs text-[var(--za-muted)] list-decimal pl-5">
              {mergedRefs.map((ref) => (
                <li key={ref.id}>{ref.citation}</li>
              ))}
            </ol>
          </details>
        </section>
      )}

      {/* ── SECTION 14: LESSON NAVIGATION ── */}
      <nav className="no-print flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-[var(--za-border)]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            {prevLabel || 'Previous concept'}
          </button>

          {onBackToChapter && (
            <button
              type="button"
              onClick={onBackToChapter}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[var(--za-muted)] hover:text-[var(--za-text)] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Chapter overview
            </button>
          )}
        </div>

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
