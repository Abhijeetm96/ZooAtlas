import React, { useState, useEffect, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Clock,
  CheckCircle2,
  Circle,
  ArrowLeft,
  BookOpen,
  Eye,
  Network,
  Brain,
  Layers,
} from 'lucide-react';
import { UNITS } from './data';
import { UNIT_EXTRAS } from './data/quizAndSpecs';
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
import { QuickSpecCard } from './components/Interactive/QuickSpecCard';
import { ExamQuizPanel } from './components/Interactive/ExamQuizPanel';
import { SnakeIdentificationKey } from './components/Interactive/SnakeIdentificationKey';
import { DentalFormulaExplorer } from './components/Interactive/DentalFormulaExplorer';
import { AorticArchesExplorer } from './components/Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from './components/Interactive/BrainComparisonViewer';

const STORAGE_REVISED_KEY = 'zoo_b050502t_revised_topics_v1';
const STORAGE_DARK_KEY = 'zoo_b050502t_dark_mode_v1';

const TOPIC_VISUAL_IDS = {
  // Unit 1
  'u1-origin': { diagrams: ['diag-chordate-plan'], sims: ['sim-chordate-fate'], tables: ['u1-comp-chord-nonchord'] },
  'u1-classification': { mindMaps: ['mm-chordata'] },
  'u1-hemichordata': { diagrams: ['diag-balanoglossus', 'diag-tornaria', 'diag-balano-ls', 'diag-balano-ts'] },
  // Unit 2
  'u2-cephalochordata': { diagrams: ['diag-amphioxus', 'diag-amphioxus-ts', 'diag-amphioxus-circ'], tables: ['u2-comp-proto'] },
  'u2-urochordata': { diagrams: ['diag-herdmania', 'diag-ascidian-tadpole'], sims: ['sim-herdmania-heart'], walkthroughs: ['wt-retrogressive'] },
  // Unit 3
  'u3-classification': { mindMaps: ['mm-pisces', 'mm-amphibia', 'mm-reptilia', 'mm-aves', 'mm-mammalia'] },
  'u3-snakes': { diagrams: ['diag-snake-fangs', 'diag-snake-scales', 'diag-snake-skull'], walkthroughs: ['wt-snake-bite'], tables: ['u3-comp-snakes'], snakeKey: true },
  'u3-neoteny': { diagrams: ['diag-axolotl'], sims: ['sim-axolotl'] },
  'u3-migration': { diagrams: ['diag-bird-migration'] },
  'u3-dentition': { dentalExplorer: true },
  // Unit 4
  'u4-integument': { diagrams: ['diag-mammalian-skin', 'diag-fish-scales', 'diag-feather'], tables: ['u4-comp-integument'] },
  'u4-skeletal': { diagrams: ['diag-visceral-arches'], sims: ['sim-jaw-ear'], tables: ['u4-comp-jaw-susp'] },
  // Unit 5
  'u5-alimentary': { diagrams: ['diag-bird-ruminant', 'diag-spiral-valve'], sims: ['sim-ruminant-gut'], walkthroughs: ['wt-ruminant-cud'], tables: ['u5-comp-digestive'], mindMaps: ['mm-digestive-trends'] },
  'u5-glands-dentition': { diagrams: ['diag-tooth-attach', 'diag-tooth-ls'] },
  // Unit 6
  'u6-comp-resp': { diagrams: ['diag-avian-airsacs', 'diag-gill-types'], sims: ['sim-gill-exchange'], walkthroughs: ['wt-avian-respiration'], tables: ['u6-comp-resp-table'] },
  'u6-accessory-fish': { diagrams: ['diag-fish-accessory'], mindMaps: ['mm-respiration'] },
  // Unit 7
  'u7-circulatory': { diagrams: ['diag-heart-evol'], sims: ['sim-heart-mixing'], walkthroughs: ['wt-heart-evolution'], aorticExplorer: true },
  'u7-urinogenital': { diagrams: ['diag-mammalian-uteri', 'diag-kidney-succession'], tables: ['u7-comp-kidney'] },
  // Unit 8
  'u8-brain-plan': { diagrams: ['diag-brain-ventricles'], mindMaps: ['mm-brain-divisions'] },
  'u8-brain-comparative': { diagrams: ['diag-mammal-brain-sagittal'], sims: ['sim-brain-enceph'], walkthroughs: ['wt-brain-trends'], tables: ['u8-comp-brain'], brainViewer: true },
};

function TopicVisuals({ unit, topicId }) {
  const cfg = TOPIC_VISUAL_IDS[topicId];
  if (!cfg) return null;

  const diagrams = (unit.diagrams || []).filter((d) => cfg.diagrams?.includes(d.id));
  const sims = (unit.simulations || []).filter((s) => cfg.sims?.includes(s.id));
  const walkthroughs = (unit.walkthroughs || []).filter((w) => cfg.walkthroughs?.includes(w.id));
  const mindMaps = (unit.mindMaps || []).filter((m) => cfg.mindMaps?.includes(m.id));
  const tables = (unit.comparativeTables || []).filter((t) => cfg.tables?.includes(t.id));

  return (
    <div className="space-y-5">
      {diagrams.length > 0 && <InteractiveDiagram diagrams={diagrams} />}
      {sims.length > 0 && <InteractiveSimulation simulations={sims} />}
      {walkthroughs.map((wt) => (
        <StepWalkthrough key={wt.id} walkthrough={wt} />
      ))}
      {cfg.snakeKey && <SnakeIdentificationKey />}
      {cfg.dentalExplorer && <DentalFormulaExplorer />}
      {cfg.aorticExplorer && <AorticArchesExplorer />}
      {cfg.brainViewer && <BrainComparisonViewer />}
      {mindMaps.length > 0 && <MindMapViewer mindMaps={mindMaps} />}
      {tables.map((tbl) => (
        <ComparativeTable key={tbl.id} tableData={tbl} />
      ))}
    </div>
  );
}

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { unitId: UNITS[0].id, topicId: null, sectionId: null };
  const [unitId, topicId = null, sectionId = null] = raw.split('/');
  const validUnit = UNITS.some((u) => u.id === unitId) ? unitId : UNITS[0].id;
  return { unitId: validUnit, topicId: topicId || null, sectionId: sectionId || null };
}

function writeHashRoute(unitId, topicId = null, sectionId = null) {
  const parts = [unitId];
  if (topicId) parts.push(topicId);
  if (sectionId) parts.push(sectionId);
  const nextHash = `#/${parts.join('/')}`;
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  }
}

export function App() {
  const initialRoute = parseHashRoute();
  const [activeUnitId, setActiveUnitId] = useState(initialRoute.unitId);
  const [activeTopicId, setActiveTopicId] = useState(initialRoute.topicId);
  const [activeSectionId, setActiveSectionId] = useState(initialRoute.sectionId);
  const [unitTab, setUnitTab] = useState('topics'); // 'topics' | 'visuals' | 'maps' | 'recall' | 'all'
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const onHashChange = () => {
      const r = parseHashRoute();
      setActiveUnitId(r.unitId);
      setActiveTopicId(r.topicId);
      setActiveSectionId(r.sectionId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_DARK_KEY, String(darkMode));
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REVISED_KEY, JSON.stringify(revisedTopics));
    } catch {
      // ignore
    }
  }, [revisedTopics]);

  const activeUnitIndex = UNITS.findIndex((u) => u.id === activeUnitId);
  const activeUnit = UNITS[activeUnitIndex] || UNITS[0];
  const unitExtras = UNIT_EXTRAS[activeUnit.id] || {};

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

  const navigateTo = (unitId, topicId = null, sectionId = null) => {
    setActiveUnitId(unitId);
    setActiveTopicId(topicId);
    setActiveSectionId(sectionId);
    if (!topicId && !sectionId) setUnitTab('topics');
    writeHashRoute(unitId, topicId, sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSearchResult = (res) => {
    if (res.topicId) {
      navigateTo(res.unitId, res.topicId, null);
    } else if (res.section === 'mnemonics') {
      setActiveUnitId(res.unitId);
      setActiveTopicId(null);
      setActiveSectionId(null);
      setUnitTab('recall');
      writeHashRoute(res.unitId);
    } else {
      navigateTo(res.unitId);
    }
  };

  const unitDoneCount = (activeUnit.topics || []).filter(
    (t) => revisedTopics[t.id]
  ).length;
  const unitTotalCount = activeUnit.topics?.length || 0;

  const isSubtopicPage = Boolean(activeSectionEntry);
  const isTopicPage = !activeSectionEntry && Boolean(activeTopic);
  const isUnitPage = !isSubtopicPage && !isTopicPage;

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      <Sidebar
        units={UNITS}
        activeUnitId={activeUnit.id}
        activeTopicId={activeTopicId}
        activeSectionId={activeSectionId}
        revisedTopics={revisedTopics}
        onSelectUnit={(uId) => navigateTo(uId)}
        onSelectTopic={(uId, tId) => navigateTo(uId, tId)}
        onSelectSection={(uId, tId, sId) => navigateTo(uId, tId, sId)}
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
          {/* Breadcrumb Bar for Topic / Subtopic pages */}
          {(isTopicPage || isSubtopicPage) && (
            <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={() => navigateTo(activeUnit.id)}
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
                      onClick={() => navigateTo(activeUnit.id, activeTopic.id)}
                      className={`hover:underline cursor-pointer ${
                        isTopicPage
                          ? 'font-bold text-slate-900 dark:text-white'
                          : 'font-medium text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <FormattedText text={activeTopic.title} />
                    </button>
                  </>
                )}
                {isSubtopicPage && (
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
                  setUnitTab('all');
                  writeHashRoute(activeUnit.id);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-teal-600" />
                Full Unit Print View
              </button>
            </div>
          )}

          {/* PAGE 1: DEDICATED SUBTOPIC PAGE */}
          {isSubtopicPage && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-teal-800 to-emerald-800 text-white flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-200">
                      Unit {activeUnit.number} · <FormattedText text={activeSectionEntry.topic.title} className="[&_em]:text-amber-200" />
                    </div>
                    <h1 className="text-xl sm:text-2xl font-bold mt-1">
                      <FormattedText text={activeSectionEntry.section.title} className="[&_em]:text-amber-200" />
                    </h1>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleRevised(activeSectionEntry.topic.id)}
                    className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      revisedTopics[activeSectionEntry.topic.id]
                        ? 'bg-emerald-500 text-white border-emerald-400'
                        : 'bg-white/15 text-white border-white/25 hover:bg-white/25'
                    }`}
                  >
                    {revisedTopics[activeSectionEntry.topic.id] ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Topic Revised
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5" />
                        Mark Topic Revised
                      </>
                    )}
                  </button>
                </div>

                <div className="p-6">
                  <ul className="space-y-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {(activeSectionEntry.section.points || []).map((pt, pIdx) => {
                      const text = typeof pt === 'string' ? pt : pt.text;
                      const subpoints = typeof pt === 'string' ? [] : pt.subpoints || [];
                      return (
                        <li key={pIdx} className="flex items-start gap-3">
                          <span className="mt-2 w-2 h-2 rounded-full bg-teal-600 dark:bg-teal-400 shrink-0" />
                          <div className="flex-1">
                            <FormattedText text={text} />
                            {subpoints.length > 0 && (
                              <ul className="mt-2 space-y-1.5 pl-4 border-l-2 border-teal-200 dark:border-teal-800/70 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                                {subpoints.map((sub, sIdx) => (
                                  <li key={sIdx} className="flex items-start gap-2">
                                    <span className="text-teal-600 dark:text-teal-400 font-bold">›</span>
                                    <span><FormattedText text={sub} /></span>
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

              <TopicVisuals unit={activeUnit} topicId={activeSectionEntry.topic.id} />

              <div className="no-print flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeSectionIndex <= 0}
                  onClick={() => {
                    const prev = flatSections[activeSectionIndex - 1];
                    if (prev) navigateTo(activeUnit.id, prev.topic.id, prev.section.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Subtopic
                </button>
                <span className="text-xs text-slate-500 font-medium">
                  Subtopic {activeSectionIndex + 1} of {flatSections.length}
                </span>
                <button
                  type="button"
                  disabled={activeSectionIndex >= flatSections.length - 1}
                  onClick={() => {
                    const next = flatSections[activeSectionIndex + 1];
                    if (next) navigateTo(activeUnit.id, next.topic.id, next.section.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-40 cursor-pointer"
                >
                  Next Subtopic
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* PAGE 2: DEDICATED TOPIC PAGE */}
          {isTopicPage && (
            <div className="space-y-5">
              <PointerAccordion
                key={activeTopic.id}
                topic={activeTopic}
                isRevised={Boolean(revisedTopics[activeTopic.id])}
                onToggleRevised={toggleRevised}
                defaultOpen={true}
                activeSectionId={activeSectionId}
              />

              <TopicVisuals unit={activeUnit} topicId={activeTopic.id} />

              {unitExtras.quiz?.length > 0 && (
                <ExamQuizPanel
                  questions={unitExtras.quiz}
                  unitTitle={`Unit ${activeUnit.number}`}
                  videoQuery={unitExtras.videoQuery}
                />
              )}

              <div className="no-print flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeTopicIndex <= 0}
                  onClick={() => {
                    const prev = activeUnit.topics[activeTopicIndex - 1];
                    if (prev) navigateTo(activeUnit.id, prev.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Topic
                </button>
                <span className="text-xs text-slate-500 font-medium">
                  Topic {activeTopicIndex + 1} of {activeUnit.topics.length}
                </span>
                <button
                  type="button"
                  disabled={activeTopicIndex >= activeUnit.topics.length - 1}
                  onClick={() => {
                    const next = activeUnit.topics[activeTopicIndex + 1];
                    if (next) navigateTo(activeUnit.id, next.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-40 cursor-pointer"
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* PAGE 3: TABBED UNIT DASHBOARD (Separated cleanly by tabs!) */}
          {isUnitPage && (
            <>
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
                  <FormattedText text={activeUnit.title} className="[&_em]:text-amber-200" />
                </h1>
                <p className="mt-1.5 text-sm text-teal-100/95 leading-relaxed max-w-3xl">
                  <FormattedText text={activeUnit.subtitle} className="[&_em]:text-amber-200" />
                </p>
              </div>

              {(unitExtras.specs?.length > 0 || unitExtras.videoQuery) && (
                <QuickSpecCard
                  specs={unitExtras.specs}
                  title={unitExtras.specTitle}
                  videoQuery={unitExtras.videoQuery}
                />
              )}

              {/* Clean Unit Section Tabs */}
              <div className="no-print flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                {[
                  { id: 'topics', label: 'Topics & Subtopics', icon: BookOpen },
                  { id: 'visuals', label: 'Diagrams & Virtual Labs', icon: Eye },
                  { id: 'maps', label: 'Mind Maps & Tables', icon: Network },
                  { id: 'recall', label: 'Quiz, Mnemonics & Flashcards', icon: Brain },
                  { id: 'all', label: 'Full Unit (Print)', icon: Layers },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = unitTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setUnitTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {unitTab === 'topics' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(activeUnit.topics || []).map((topic) => (
                    <div
                      key={topic.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3"
                    >
                      <button
                        type="button"
                        onClick={() => navigateTo(activeUnit.id, topic.id)}
                        className="text-left text-base font-bold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer block"
                      >
                        <FormattedText text={topic.title} />
                      </button>
                      {topic.summary && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          <FormattedText text={topic.summary} />
                        </p>
                      )}
                      <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        {(topic.pointers || []).map((sec) => (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => navigateTo(activeUnit.id, topic.id, sec.id)}
                            className="w-full text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-teal-50/60 dark:hover:bg-teal-950/30 px-2.5 py-1.5 rounded-lg flex items-start gap-2 transition-colors cursor-pointer"
                          >
                            <span className="text-teal-600 font-bold">›</span>
                            <span><FormattedText text={sec.title} /></span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {(unitTab === 'visuals' || unitTab === 'all') && (
                <div className="space-y-6">
                  {activeUnit.diagrams?.length > 0 && (
                    <InteractiveDiagram diagrams={activeUnit.diagrams} />
                  )}
                  {activeUnit.simulations?.length > 0 && (
                    <InteractiveSimulation simulations={activeUnit.simulations} />
                  )}
                  {(activeUnit.walkthroughs || []).map((wt) => (
                    <StepWalkthrough key={wt.id} walkthrough={wt} />
                  ))}
                  {activeUnit.hasSnakeKey && <SnakeIdentificationKey />}
                  {activeUnit.hasDentalExplorer && <DentalFormulaExplorer />}
                  {activeUnit.hasAorticExplorer && <AorticArchesExplorer />}
                  {activeUnit.hasBrainViewer && <BrainComparisonViewer />}
                </div>
              )}

              {(unitTab === 'maps' || unitTab === 'all') && (
                <div className="space-y-6">
                  {activeUnit.mindMaps?.length > 0 && (
                    <MindMapViewer mindMaps={activeUnit.mindMaps} />
                  )}
                  {(activeUnit.comparativeTables || []).map((tbl) => (
                    <ComparativeTable key={tbl.id} tableData={tbl} />
                  ))}
                </div>
              )}

              {(unitTab === 'recall' || unitTab === 'all') && (
                <div className="space-y-6">
                  {unitExtras.quiz?.length > 0 && (
                    <ExamQuizPanel
                      questions={unitExtras.quiz}
                      unitTitle={`Unit ${activeUnit.number}`}
                      videoQuery={unitExtras.videoQuery}
                    />
                  )}
                  {activeUnit.mnemonics?.length > 0 && (
                    <div id="unit-mnemonics" className="space-y-3">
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
                  {activeUnit.flashcards?.length > 0 && (
                    <FlashcardDeck
                      flashcards={activeUnit.flashcards}
                      unitTitle={`Unit ${activeUnit.number}`}
                    />
                  )}
                </div>
              )}

              {unitTab === 'all' && (
                <div className="space-y-5">
                  {(activeUnit.topics || []).map((topic, idx) => (
                    <PointerAccordion
                      key={topic.id}
                      topic={topic}
                      isRevised={Boolean(revisedTopics[topic.id])}
                      onToggleRevised={toggleRevised}
                      defaultOpen={idx === 0}
                    />
                  ))}
                </div>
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
                navigateTo(UNITS[activeUnitIndex - 1].id)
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
                navigateTo(UNITS[activeUnitIndex + 1].id)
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
