import React, { useState, useEffect, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Clock,
  CheckCircle2,
  Layers,
  ArrowLeft,
  BookOpen,
} from 'lucide-react';
import { UNITS } from './data';
import { Sidebar } from './components/Layout/Sidebar';
import { TopNav } from './components/Layout/TopNav';
import { FormattedText } from './components/common/FormattedText';
import { PointerAccordion } from './components/Interactive/PointerAccordion';
import { MindMapViewer } from './components/Interactive/MindMapViewer';
import { InteractiveDiagram } from './components/Interactive/InteractiveDiagram';
import { ComparativeTable } from './components/Interactive/ComparativeTable';
import { MnemonicCard } from './components/Interactive/MnemonicCard';
import { FlashcardDeck } from './components/Interactive/FlashcardDeck';
import { StepWalkthrough } from './components/Interactive/StepWalkthrough';
import { InteractiveSimulation } from './components/Interactive/InteractiveSimulation';
import { SnakeIdentificationKey } from './components/Interactive/SnakeIdentificationKey';
import { DentalFormulaExplorer } from './components/Interactive/DentalFormulaExplorer';
import { AorticArchesExplorer } from './components/Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from './components/Interactive/BrainComparisonViewer';

const STORAGE_REVISED_KEY = 'zoo_b050502t_revised_topics_v1';
const STORAGE_DARK_KEY = 'zoo_b050502t_dark_mode_v1';

export function App() {
  const [activeUnitId, setActiveUnitId] = useState(UNITS[0].id);
  const [activeTopicId, setActiveTopicId] = useState(null);
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [fullUnitMode, setFullUnitMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_DARK_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [revisedTopics, setRevisedTopics] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REVISED_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_DARK_KEY, String(darkMode));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REVISED_KEY, JSON.stringify(revisedTopics));
    } catch {
      // ignore storage errors
    }
  }, [revisedTopics]);

  const activeUnitIndex = UNITS.findIndex((u) => u.id === activeUnitId);
  const activeUnit = UNITS[activeUnitIndex] || UNITS[0];

  const totalTopics = useMemo(
    () => UNITS.reduce((sum, u) => sum + (u.topics?.length || 0), 0),
    []
  );

  const completedTopics = useMemo(
    () =>
      UNITS.reduce(
        (sum, u) =>
          sum +
          (u.topics || []).filter((t) => Boolean(revisedTopics[t.id])).length,
        0
      ),
    [revisedTopics]
  );

  // Flatten all subtopics (sections) in the active unit for Prev/Next Subtopic navigation
  const flatSections = useMemo(() => {
    const list = [];
    for (const t of activeUnit.topics || []) {
      for (const s of t.pointers || []) {
        list.push({ topic: t, section: s });
      }
    }
    return list;
  }, [activeUnit]);

  const activeTopic = useMemo(
    () => (activeUnit.topics || []).find((t) => t.id === activeTopicId) || null,
    [activeUnit, activeTopicId]
  );

  const activeSectionEntry = useMemo(
    () => flatSections.find((item) => item.section.id === activeSectionId) || null,
    [flatSections, activeSectionId]
  );

  const activeSectionIndex = flatSections.findIndex(
    (item) => item.section.id === activeSectionId
  );

  const activeTopicIndex = (activeUnit.topics || []).findIndex(
    (t) => t.id === activeTopicId
  );

  const toggleRevised = (topicId) => {
    setRevisedTopics((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }));
  };

  const handleSelectUnit = (unitId) => {
    setActiveUnitId(unitId);
    setActiveTopicId(null);
    setActiveSectionId(null);
    setFullUnitMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTopic = (unitId, topicId) => {
    setActiveUnitId(unitId);
    setActiveTopicId(topicId);
    setActiveSectionId(null);
    setFullUnitMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSection = (unitId, topicId, sectionId) => {
    setActiveUnitId(unitId);
    setActiveTopicId(topicId);
    setActiveSectionId(sectionId);
    setFullUnitMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSearchResult = (res) => {
    setActiveUnitId(res.unitId);
    setFullUnitMode(false);
    if (res.topicId) {
      setActiveTopicId(res.topicId);
      setActiveSectionId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (res.section === 'mnemonics') {
      setActiveTopicId(null);
      setActiveSectionId(null);
      setTimeout(() => {
        document.getElementById('unit-mnemonics')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      setActiveTopicId(null);
      setActiveSectionId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const unitDoneCount = (activeUnit.topics || []).filter(
    (t) => revisedTopics[t.id]
  ).length;
  const unitTotalCount = activeUnit.topics?.length || 0;

  const isFocusedSubtopic = !fullUnitMode && Boolean(activeSectionEntry);
  const isFocusedTopic = !fullUnitMode && !activeSectionEntry && Boolean(activeTopic);
  const isUnitOverview = fullUnitMode || (!activeSectionEntry && !activeTopic);

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      <Sidebar
        units={UNITS}
        activeUnitId={activeUnit.id}
        activeTopicId={activeTopicId}
        activeSectionId={activeSectionId}
        revisedTopics={revisedTopics}
        onSelectUnit={handleSelectUnit}
        onSelectTopic={handleSelectTopic}
        onSelectSection={handleSelectSection}
        isOpen={sidebarOpen}
        onCloseMobile={() => {
          if (window.innerWidth < 1024) {
            setSidebarOpen(false);
          }
        }}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopNav
          units={UNITS}
          onSelectResult={handleSelectSearchResult}
          completedCount={completedTopics}
          totalCount={totalTopics}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
          onPrint={() => window.print()}
        />

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Breadcrumb & View Mode Bar */}
          {(isFocusedTopic || isFocusedSubtopic) && (
            <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={() => handleSelectUnit(activeUnit.id)}
                  className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Unit {activeUnit.number}
                </button>
                {activeTopic && (
                  <>
                    <span>›</span>
                    <button
                      type="button"
                      onClick={() => handleSelectTopic(activeUnit.id, activeTopic.id)}
                      className={`hover:underline cursor-pointer ${
                        isFocusedTopic
                          ? 'font-bold text-slate-900 dark:text-white'
                          : 'font-medium text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <FormattedText text={activeTopic.title} />
                    </button>
                  </>
                )}
                {isFocusedSubtopic && (
                  <>
                    <span>›</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      <FormattedText text={activeSectionEntry.section.title} />
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveTopicId(null);
                  setActiveSectionId(null);
                  setFullUnitMode(true);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-teal-600" />
                View Full Unit
              </button>
            </div>
          )}

          {/* Unit Hero Banner */}
          <div className="rounded-2xl border border-teal-700/20 dark:border-teal-700/40 bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-800 text-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-white/15 text-teal-50 backdrop-blur-xs">
                <GraduationCap className="w-3.5 h-3.5" />
                B.Sc. Zoology (Sem V) · Course B050502T
              </span>

              <div className="flex items-center gap-3 text-xs font-medium text-teal-100">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {activeUnit.lectures} Lectures
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {unitDoneCount}/{unitTotalCount} Revised
                </span>
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              <FormattedText
                text={activeUnit.title}
                className="[&_em]:text-amber-200"
              />
            </h1>
            <p className="mt-1.5 text-sm text-teal-100/95 leading-relaxed max-w-3xl">
              <FormattedText
                text={activeUnit.subtitle}
                className="[&_em]:text-amber-200"
              />
            </p>
          </div>

          {/* MODE 1: FOCUSED SINGLE SUBTOPIC VIEW */}
          {isFocusedSubtopic && (
            <div className="space-y-5">
              <PointerAccordion
                key={activeSectionEntry.section.id}
                topic={{
                  ...activeSectionEntry.topic,
                  pointers: [activeSectionEntry.section],
                }}
                isRevised={Boolean(revisedTopics[activeSectionEntry.topic.id])}
                onToggleRevised={toggleRevised}
                defaultOpen={true}
                activeSectionId={activeSectionEntry.section.id}
              />

              {/* Prev / Next Subtopic Navigation */}
              <div className="no-print flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={activeSectionIndex <= 0}
                  onClick={() => {
                    const prev = flatSections[activeSectionIndex - 1];
                    if (prev) handleSelectSection(activeUnit.id, prev.topic.id, prev.section.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Subtopic
                </button>

                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Subtopic {activeSectionIndex + 1} of {flatSections.length}
                </span>

                <button
                  type="button"
                  disabled={activeSectionIndex >= flatSections.length - 1}
                  onClick={() => {
                    const next = flatSections[activeSectionIndex + 1];
                    if (next) handleSelectSection(activeUnit.id, next.topic.id, next.section.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-40 cursor-pointer"
                >
                  Next Subtopic
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* MODE 2: FOCUSED SINGLE TOPIC VIEW */}
          {isFocusedTopic && (
            <div className="space-y-5">
              <PointerAccordion
                key={activeTopic.id}
                topic={activeTopic}
                isRevised={Boolean(revisedTopics[activeTopic.id])}
                onToggleRevised={toggleRevised}
                defaultOpen={true}
                activeSectionId={activeSectionId}
              />

              {/* Prev / Next Topic Navigation */}
              <div className="no-print flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={activeTopicIndex <= 0}
                  onClick={() => {
                    const prev = activeUnit.topics[activeTopicIndex - 1];
                    if (prev) handleSelectTopic(activeUnit.id, prev.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Topic
                </button>

                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Topic {activeTopicIndex + 1} of {activeUnit.topics.length}
                </span>

                <button
                  type="button"
                  disabled={activeTopicIndex >= activeUnit.topics.length - 1}
                  onClick={() => {
                    const next = activeUnit.topics[activeTopicIndex + 1];
                    if (next) handleSelectTopic(activeUnit.id, next.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-40 cursor-pointer"
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* MODE 3: UNIT OVERVIEW (Topics Index + Interactive Visuals, or Full Unit when toggled) */}
          {isUnitOverview && (
            <>
              {!fullUnitMode ? (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                      <h2 className="text-base font-bold text-slate-900 dark:text-white">
                        Topics &amp; Subtopics in Unit {activeUnit.number}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFullUnitMode(true)}
                      className="no-print text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                    >
                      Expand All Topics on One Page →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {(activeUnit.topics || []).map((topic) => (
                      <div
                        key={topic.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectTopic(activeUnit.id, topic.id)}
                          className="text-left text-sm font-bold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer block"
                        >
                          <FormattedText text={topic.title} />
                        </button>
                        <div className="space-y-1">
                          {(topic.pointers || []).map((sec) => (
                            <button
                              key={sec.id}
                              type="button"
                              onClick={() =>
                                handleSelectSection(activeUnit.id, topic.id, sec.id)
                              }
                              className="w-full text-left text-xs text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 flex items-start gap-1.5 py-0.5 cursor-pointer"
                            >
                              <span className="text-teal-600 font-bold">›</span>
                              <span>
                                <FormattedText text={sec.title} />
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="no-print flex justify-end">
                    <button
                      type="button"
                      onClick={() => setFullUnitMode(false)}
                      className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                    >
                      ← Back to Unit Overview
                    </button>
                  </div>
                  {(activeUnit.topics || []).map((topic, idx) => (
                    <PointerAccordion
                      key={topic.id}
                      topic={topic}
                      isRevised={Boolean(revisedTopics[topic.id])}
                      onToggleRevised={toggleRevised}
                      defaultOpen={idx === 0}
                      activeSectionId={activeSectionId}
                    />
                  ))}
                </div>
              )}

              {/* Interactive Mind Maps */}
              {activeUnit.mindMaps?.length > 0 && (
                <MindMapViewer mindMaps={activeUnit.mindMaps} />
              )}

              {/* Interactive Diagrams */}
              {activeUnit.diagrams?.length > 0 && (
                <InteractiveDiagram diagrams={activeUnit.diagrams} />
              )}

              {/* Interactive Simulations */}
              {activeUnit.simulations?.length > 0 && (
                <InteractiveSimulation simulations={activeUnit.simulations} />
              )}

              {/* Step-by-Step Walkthroughs */}
              {(activeUnit.walkthroughs || []).map((wt) => (
                <StepWalkthrough key={wt.id} walkthrough={wt} />
              ))}

              {/* Unit-Specific Interactive Explorers */}
              {activeUnit.hasSnakeKey && <SnakeIdentificationKey />}
              {activeUnit.hasDentalExplorer && <DentalFormulaExplorer />}
              {activeUnit.hasAorticExplorer && <AorticArchesExplorer />}
              {activeUnit.hasBrainViewer && <BrainComparisonViewer />}

              {/* Comparative Tables */}
              {(activeUnit.comparativeTables || []).map((tbl) => (
                <ComparativeTable key={tbl.id} tableData={tbl} />
              ))}

              {/* Mnemonics */}
              {activeUnit.mnemonics?.length > 0 && (
                <div id="unit-mnemonics" className="space-y-3 scroll-mt-20">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Exam Memory Hacks &amp; Mnemonics
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeUnit.mnemonics.map((mn) => (
                      <MnemonicCard key={mn.id} mnemonic={mn} />
                    ))}
                  </div>
                </div>
              )}

              {/* Active-Recall Flashcards */}
              {activeUnit.flashcards?.length > 0 && (
                <FlashcardDeck
                  flashcards={activeUnit.flashcards}
                  unitTitle={`Unit ${activeUnit.number}`}
                />
              )}
            </>
          )}

          {/* Unit Footer Navigation */}
          <div className="no-print pt-4 pb-8 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeUnitIndex <= 0}
              onClick={() =>
                activeUnitIndex > 0 &&
                handleSelectUnit(UNITS[activeUnitIndex - 1].id)
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              {activeUnitIndex > 0
                ? `Unit ${UNITS[activeUnitIndex - 1].number}: ${UNITS[activeUnitIndex - 1].shortTitle}`
                : 'Previous Unit'}
            </button>

            <button
              type="button"
              disabled={activeUnitIndex >= UNITS.length - 1}
              onClick={() =>
                activeUnitIndex < UNITS.length - 1 &&
                handleSelectUnit(UNITS[activeUnitIndex + 1].id)
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {activeUnitIndex < UNITS.length - 1
                ? `Unit ${UNITS[activeUnitIndex + 1].number}: ${UNITS[activeUnitIndex + 1].shortTitle}`
                : 'Course Complete'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
