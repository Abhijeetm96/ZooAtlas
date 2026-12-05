import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  BookOpen,
  Clock,
  Bookmark,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  FileText,
  Maximize2,
  Minimize2,
  GripVertical,
  Target,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  GraduationCap,
  Layers,
  BookMarked,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { getV5TopicModule } from '../../data/v5Modules';
import { getConceptsForTopic } from '../../data/concepts/index';
import { SCIENTIFIC_REFERENCES } from '../../data/references';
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

const STAGES = [
  {
    id: 'understand',
    step: 1,
    label: 'Understand',
    objective: 'Read the core biological principles, definitions & anatomical explanations.',
  },
  {
    id: 'visualize',
    step: 2,
    label: 'Visualize',
    objective: 'Explore interactive specimens, simulations, mind maps & comparative tables.',
  },
  {
    id: 'remember',
    step: 3,
    label: 'Remember',
    objective: 'Reinforce key terms using concept-specific mnemonics & active-recall flashcards.',
  },
  {
    id: 'test',
    step: 4,
    label: 'Test Yourself',
    objective: 'Verify conceptual mastery with targeted examination questions.',
  },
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
        <div className="px-5 pb-4 space-y-2 border-t border-[var(--za-border)]/60 pt-3">
          <div className="reading-prose">
            <FormattedText text={text} />
          </div>
          {subpoints.length > 0 && (
            <ul className="pl-4 space-y-1.5 text-[15px] text-[var(--za-muted)]">
              {subpoints.map((sub, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#40976D] font-bold">›</span>
                  <span><FormattedText text={sub} /></span>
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
  topic,
  activeSection = null,
  conceptNumber = 1,
  initialMode = 'understand',
  onModeChange,
  visuals = {},
  unitExtras = {},
  isRevised,
  isBookmarked,
  onToggleRevised,
  onToggleBookmark,
  onSaveDiagram,
  savedDiagrams = {},
  onOpenDiagram,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  hasPrev,
  hasNext,
  onFullChapterPrint,
}) {
  const [mode, setMode] = useState(initialMode || 'understand');
  const [visitedStages, setVisitedStages] = useState({ [initialMode || 'understand']: true });
  const [splitPercent, setSplitPercent] = useState(56);
  const [wideVisual, setWideVisual] = useState(false);
  const splitContainerRef = useRef(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const nextMode = initialMode || 'understand';
    setMode(nextMode);
    setVisitedStages({ [nextMode]: true });
    setWideVisual(false);
  }, [topic.id, activeSection?.id]);

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setVisitedStages((prev) => ({ ...prev, [nextMode]: true }));
    onModeChange?.(nextMode);
  };

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!draggingRef.current || !splitContainerRef.current) return;
      const rect = splitContainerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPercent(Math.min(70, Math.max(38, Math.round(pct))));
    };
    const onMouseUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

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

  const hasSplitVisual =
    diagrams.length > 0 ||
    sims.length > 0 ||
    walkthroughs.length > 0 ||
    mindMaps.length > 0 ||
    snakeKey ||
    dentalExplorer ||
    aorticExplorer ||
    brainViewer;

  const v5 = useMemo(() => getV5TopicModule(topic.id), [topic.id]);
  const conceptModules = useMemo(
    () => getConceptsForTopic(topic.id, activeSection?.id),
    [topic.id, activeSection?.id]
  );
  const [depthMode, setDepthMode] = useState('detailed'); // 'quick' | 'detailed' | 'advanced'
  const [revealedRecall, setRevealedRecall] = useState({});
  const [expandedAnswers, setExpandedAnswers] = useState({});

  const v5Refs = useMemo(() => {
    if (!v5?.referenceIds) return [];
    return v5.referenceIds.map((id) => SCIENTIFIC_REFERENCES[id]).filter(Boolean);
  }, [v5]);

  const currentStageIndex = STAGES.findIndex((s) => s.id === mode);
  const currentStage = STAGES[currentStageIndex] || STAGES[0];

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

        {/* Guided 4-Stage Journey Bar + Depth Mode */}
        <div className="no-print rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
            {STAGES.map((st, idx) => {
              const active = mode === st.id;
              const visited = Boolean(visitedStages[st.id]);
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => changeMode(st.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#123E33] text-white'
                      : visited
                      ? 'bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9]'
                      : 'bg-[var(--za-bg)] text-[var(--za-muted)] hover:text-[var(--za-text)]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center ${
                      active
                        ? 'bg-[#D8EDB9] text-[#123E33]'
                        : visited
                        ? 'bg-[#40976D] text-white'
                        : 'bg-[var(--za-border)] text-[var(--za-text)]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  {st.label}
                </button>
              );
            })}
            </div>

            {mode === 'understand' && v5 && (
              <div
                role="group"
                aria-label="Reading depth mode"
                className="inline-flex items-center rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-0.5 text-xs"
              >
                {[
                  { id: 'quick', label: 'Quick Revision' },
                  { id: 'detailed', label: 'Detailed Study' },
                  { id: 'advanced', label: 'Advanced' },
                ].map((dm) => (
                  <button
                    key={dm.id}
                    type="button"
                    onClick={() => setDepthMode(dm.id)}
                    className={`px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                      depthMode === dm.id
                        ? 'bg-[#123E33] text-white'
                        : 'text-[var(--za-muted)] hover:text-[var(--za-text)]'
                    }`}
                  >
                    {dm.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--za-muted)] pt-1 border-t border-[var(--za-border)]/70">
            <span>
              <strong className="text-[var(--za-text)]">Stage {currentStage.step} Objective:</strong>{' '}
              {currentStage.objective}
            </span>
            <div className="flex items-center gap-2">
              {currentStageIndex > 0 && (
                <button
                  type="button"
                  onClick={() => changeMode(STAGES[currentStageIndex - 1].id)}
                  className="font-semibold hover:text-[var(--za-text)] cursor-pointer"
                >
                  ← {STAGES[currentStageIndex - 1].label}
                </button>
              )}
              {currentStageIndex < STAGES.length - 1 && (
                <button
                  type="button"
                  onClick={() => changeMode(STAGES[currentStageIndex + 1].id)}
                  className="font-bold text-[#40976D] hover:underline cursor-pointer"
                >
                  Next: {STAGES[currentStageIndex + 1].label} →
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* STAGE 1: UNDERSTAND (Resizable Desktop Split View + Full-Width Diagram Toggle) */}
      {mode === 'understand' && (
        <div className="space-y-6">
          {hasSplitVisual && (
            <div className="no-print hidden lg:flex justify-end">
              <button
                type="button"
                onClick={() => setWideVisual((w) => !w)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
              >
                {wideVisual ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" /> Restore split reading view
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" /> Full-width diagram mode
                  </>
                )}
              </button>
            </div>
          )}

          <div
            ref={splitContainerRef}
            className={`${
              hasSplitVisual && !wideVisual ? 'lg:flex lg:items-start lg:gap-2' : 'space-y-6'
            }`}
          >
            {/* Left: Editorial Prose Column */}
            <div
              style={
                hasSplitVisual && !wideVisual
                  ? { flexBasis: `${splitPercent}%` }
                  : undefined
              }
              className={`${
                hasSplitVisual && !wideVisual ? 'lg:min-w-[340px]' : 'max-w-3xl'
              } space-y-8 py-2`}
            >
              {/* V5 Concept Anchors: Learning Objectives, Prerequisites, Simple Terms & Technical Definition */}
              {v5 && (
                <div className="space-y-4">
                  {depthMode !== 'quick' && v5.learningObjectives?.length > 0 && (
                    <div className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                        <Target className="w-3.5 h-3.5 text-[#40976D]" />
                        Learning Objectives
                      </div>
                      <ul className="space-y-1 text-sm text-[var(--za-text)]">
                        {v5.learningObjectives.map((obj, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#40976D] font-bold">•</span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                      {v5.prerequisites?.length > 0 && (
                        <div className="pt-2 border-t border-[var(--za-border)]/70 text-xs text-[var(--za-muted)]">
                          <strong className="text-[var(--za-text)]">Prerequisites:</strong>{' '}
                          {v5.prerequisites.join(' · ')}
                        </div>
                      )}
                    </div>
                  )}

                  {v5.inSimpleTerms && (
                    <div className="rounded-xl bg-[var(--za-cat-bio)] border border-[var(--za-border)] p-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                        <Lightbulb className="w-3.5 h-3.5 text-[#40976D]" />
                        In Simple Terms
                      </div>
                      <p className="reading-body text-[var(--za-text)]">{v5.inSimpleTerms}</p>
                    </div>
                  )}

                  {v5.technicalDefinition && (
                    <div className="rounded-xl bg-[var(--za-sage)] border border-[var(--za-border)] p-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                        <BookOpen className="w-3.5 h-3.5 text-[#40976D]" />
                        Technical Definition
                      </div>
                      <p className="reading-prose text-[var(--za-text)]">{v5.technicalDefinition}</p>
                    </div>
                  )}

                  {depthMode === 'quick' && (
                    <div className="text-xs text-[var(--za-muted)] flex items-center gap-1.5 px-1">
                      <Layers className="w-3.5 h-3.5 text-[#40976D]" />
                      <span>
                        <strong>Quick Revision mode:</strong> Showing core takeaways & exam traps. Switch to <strong>Detailed Study</strong> for full subpoints and structure tables.
                      </span>
                    </div>
                  )}
                </div>
              )}

              {sectionsToRender.map((sec, sIdx) => (
                <section
                  key={sec.id || sIdx}
                  id={sec.id}
                  className={`space-y-5 ${
                    sIdx > 0 ? 'pt-8 border-t border-[var(--za-border)]' : ''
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

                  <div className="space-y-5">
                    {(sec.points || []).map((pt, pIdx) => {
                      const text = typeof pt === 'string' ? pt : pt.text;
                      const subpoints =
                        typeof pt === 'string' ? [] : pt.subpoints || [];

                      if (isDefinitionPoint(text)) {
                        return (
                          <ExpandableDefinition
                            key={pIdx}
                            text={text}
                            subpoints={subpoints}
                          />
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

              {/* V5 Concept Modules Breakdown (from normalized concept dataset) */}
              {conceptModules.length > 0 && depthMode !== 'quick' && (
                <div className="space-y-3 pt-4 border-t border-[var(--za-border)]">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#40976D]">
                    Core Concepts in This {activeSection ? 'Subchapter' : 'Chapter'} ({conceptModules.length})
                  </div>
                  <div className="space-y-3">
                    {conceptModules.map((cm) => (
                      <div
                        key={cm.id}
                        className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-heading text-base font-bold text-[#123E33] dark:text-[#D8EDB9]">
                            {cm.title}
                          </h4>
                          <div className="flex items-center gap-1.5 text-[11px]">
                            {cm.sourcePages && (
                              <span className="px-2 py-0.5 rounded-md bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9] font-semibold">
                                {cm.sourcePages}
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded-md bg-[#16A34A]/10 text-[#16A34A] font-semibold">
                              {cm.verificationStatus}
                            </span>
                          </div>
                        </div>
                        {cm.subtitle && (
                          <p className="text-xs text-[var(--za-muted)]">{cm.subtitle}</p>
                        )}
                        {cm.simpleExplanation && (
                          <p className="text-sm text-[var(--za-text)] leading-relaxed">
                            <strong className="text-[#40976D]">In simple terms: </strong>
                            {cm.simpleExplanation}
                          </p>
                        )}
                        {cm.technicalDefinition && (
                          <p className="text-xs text-[var(--za-muted)] leading-relaxed border-l-2 border-[#40976D] pl-3">
                            <strong className="text-[var(--za-text)]">Technical definition: </strong>
                            {cm.technicalDefinition}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* V5 Structure-Function Table, Advanced Notes, Common Mistakes & References */}
              {v5 && (
                <div className="space-y-6 pt-6 border-t border-[var(--za-border)]">
                  {depthMode !== 'quick' && v5.structureFunctionTable?.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="font-heading text-lg font-bold text-[#123E33] dark:text-[#D8EDB9]">
                        Structure & Function Summary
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
                            {v5.structureFunctionTable.map((row, idx) => (
                              <tr key={idx}>
                                <td className="px-4 py-2.5 font-semibold text-[var(--za-text)]">{row.structure}</td>
                                <td className="px-4 py-2.5 text-[var(--za-muted)]">{row.location}</td>
                                <td className="px-4 py-2.5 text-[var(--za-text)]">{row.function}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {depthMode === 'advanced' && v5.advancedNotes && (
                    <div className="rounded-xl bg-[var(--za-cat-neuro)] border border-[var(--za-border)] p-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                        <GraduationCap className="w-4 h-4" />
                        Advanced Evolutionary & Research Perspective
                      </div>
                      <p className="reading-body text-[var(--za-text)]">{v5.advancedNotes}</p>
                    </div>
                  )}

                  {v5.commonMistakes?.length > 0 && (
                    <div className="rounded-xl bg-[var(--za-cat-circ)] border border-[var(--za-border)] p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#FDBA74]">
                        <AlertTriangle className="w-4 h-4" />
                        Common Mistakes & Exam Traps
                      </div>
                      <ul className="space-y-1.5 text-sm text-[var(--za-text)]">
                        {v5.commonMistakes.map((m, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-bold text-[#D97706]">!</span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {v5Refs.length > 0 && (
                    <details className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4">
                      <summary className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--za-muted)] cursor-pointer">
                        <BookMarked className="w-3.5 h-3.5 text-[#40976D]" />
                        Scientific References ({v5Refs.length})
                      </summary>
                      <ol className="mt-3 space-y-1.5 text-xs text-[var(--za-muted)] list-decimal pl-5">
                        {v5Refs.map((ref) => (
                          <li key={ref.id}>{ref.citation}</li>
                        ))}
                      </ol>
                    </details>
                  )}
                </div>
              )}
            </div>

            {/* Resizable Divider Handle (Desktop Only) */}
            {hasSplitVisual && !wideVisual && (
              <div
                onMouseDown={() => {
                  draggingRef.current = true;
                }}
                title="Drag to resize reading & diagram panels"
                className="no-print hidden lg:flex items-center justify-center w-4 self-stretch cursor-col-resize group shrink-0"
              >
                <div className="w-1 h-16 rounded-full bg-[var(--za-border)] group-hover:bg-[#40976D] flex items-center justify-center">
                  <GripVertical className="w-3 h-3 text-[var(--za-muted)]" />
                </div>
              </div>
            )}

            {/* Right: Sticky Concept-Specific Visual Canvas */}
            {hasSplitVisual && (
              <aside
                style={
                  !wideVisual
                    ? { flexBasis: `${100 - splitPercent}%` }
                    : undefined
                }
                className={`${
                  !wideVisual ? 'lg:sticky lg:top-20 lg:min-w-[320px]' : ''
                } mt-6 lg:mt-0 space-y-5`}
              >
                {diagrams.length > 0 && (
                  <InteractiveDiagram
                    diagrams={diagrams}
                    savedDiagrams={savedDiagrams}
                    onToggleSave={onSaveDiagram}
                    onView={onOpenDiagram}
                  />
                )}
                {diagrams.length === 0 && sims.length > 0 && (
                  <InteractiveSimulation simulations={sims} />
                )}
                {diagrams.length === 0 && sims.length === 0 && walkthroughs.length > 0 && (
                  <StepWalkthrough walkthrough={walkthroughs[0]} />
                )}
                {diagrams.length === 0 && sims.length === 0 && walkthroughs.length === 0 && mindMaps.length > 0 && (
                  <MindMapViewer mindMaps={mindMaps} />
                )}
                {diagrams.length === 0 && dentalExplorer && <DentalFormulaExplorer />}
                {diagrams.length === 0 && aorticExplorer && <AorticArchesExplorer />}
                {diagrams.length === 0 && snakeKey && <SnakeIdentificationKey />}
                {diagrams.length === 0 && brainViewer && <BrainComparisonViewer />}
              </aside>
            )}
          </div>

          {/* Concept-Specific Mnemonic ONLY (never falls back to unrelated unit mnemonic) */}
          {mnemonics.length > 0 && (
            <div className="space-y-3 pt-2">
              {mnemonics.map((mn) => (
                <MnemonicCard key={mn.id} mnemonic={mn} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* STAGE 2: VISUALIZE */}
      {mode === 'visualize' && (
        <div className="space-y-6">
          {diagrams.length > 0 && (
            <InteractiveDiagram
              diagrams={diagrams}
              savedDiagrams={savedDiagrams}
              onToggleSave={onSaveDiagram}
              onView={onOpenDiagram}
            />
          )}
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
          {!hasSplitVisual && tables.length === 0 && (
            <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-6 text-sm text-[var(--za-muted)]">
              No standalone diagram is mapped to this specific subtopic. Switch to <strong>Understand</strong> or explore the full Unit in the <strong>Explore</strong> workspace.
            </div>
          )}
        </div>
      )}

      {/* STAGE 3: REMEMBER */}
      {mode === 'remember' && (
        <div className="space-y-6">
          {v5?.quickRecall?.length > 0 && (
            <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                <HelpCircle className="w-4 h-4 text-[#40976D]" />
                Quick Recall Check (Click to Reveal)
              </div>
              <div className="space-y-2.5">
                {v5.quickRecall.map((item, idx) => {
                  const open = Boolean(revealedRecall[`${topic.id}-${idx}`]);
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-3.5 space-y-2"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedRecall((prev) => ({
                            ...prev,
                            [`${topic.id}-${idx}`]: !prev[`${topic.id}-${idx}`],
                          }))
                        }
                        className="w-full text-left flex items-center justify-between gap-3 text-sm font-semibold text-[var(--za-text)] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <span className="text-xs font-bold text-[#40976D] shrink-0">
                          {open ? 'Hide' : 'Reveal'}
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
            </div>
          )}

          {mnemonics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mnemonics.map((mn) => (
                <MnemonicCard key={mn.id} mnemonic={mn} />
              ))}
            </div>
          ) : unitMnemonics.length > 0 ? (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[var(--za-muted)]">
                No concept-specific mnemonic for this subtopic — showing <strong>Unit {unit.number}-level</strong> memory shortcuts:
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
                  Showing <strong>Unit {unit.number}-level</strong> flashcards (covers full unit):
                </div>
              )}
              <FlashcardDeck
                flashcards={flashcards}
                unitTitle={
                  isUnitFallbackFlashcards
                    ? `Unit ${unit.number}`
                    : `Concept: ${topic.title.replace(/^\d+\.\s*/, '')}`
                }
              />
            </div>
          )}
        </div>
      )}

      {/* STAGE 4: TEST YOURSELF */}
      {mode === 'test' && (
        <div className="space-y-6">
          {v5?.workedExamAnswers?.length > 0 && (
            <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                  <GraduationCap className="w-4 h-4 text-[#40976D]" />
                  Worked University Exam Answers (2M / 4M / 8M)
                </div>
              </div>
              <div className="space-y-2.5">
                {v5.workedExamAnswers.map((ans, idx) => {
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

          {isUnitFallbackQuiz && (
            <div className="text-xs font-semibold text-[var(--za-muted)]">
              Showing <strong>Unit {unit.number}-level</strong> assessment questions:
            </div>
          )}
          {quiz.length > 0 && (
            <ExamQuizPanel
              questions={quiz}
              unitTitle={
                isUnitFallbackQuiz
                  ? `Unit ${unit.number}`
                  : `Concept: ${topic.title.replace(/^\d+\.\s*/, '')}`
              }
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
