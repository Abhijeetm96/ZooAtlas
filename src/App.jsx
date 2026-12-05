import React, { useState, useEffect, useMemo } from 'react';
import { UNITS } from './data';
import { UNIT_EXTRAS } from './data/quizAndSpecs';
import { SidebarNavigation } from './components/Layout/SidebarNavigation';
import { TopNav } from './components/Layout/TopNav';
import { CommandSearch } from './components/Layout/CommandSearch';
import { TableOfContents } from './components/Layout/TableOfContents';
import { Dashboard } from './components/Dashboard/Dashboard';
import { UnitOverviewPage } from './components/Unit/UnitOverviewPage';
import { TopicPage } from './components/Topic/TopicPage';
import { VisualLab } from './components/Workspaces/VisualLab';
import { MindMapWorkspace } from './components/Workspaces/MindMapWorkspace';
import { ComparisonWorkspace } from './components/Workspaces/ComparisonWorkspace';
import { RevisionCentre } from './components/Workspaces/RevisionCentre';
import { ExamCentre } from './components/Workspaces/ExamCentre';
import { MindMapViewer } from './components/Interactive/MindMapViewer';
import { InteractiveDiagram } from './components/Interactive/InteractiveDiagram';
import { ComparativeTable } from './components/Interactive/ComparativeTable';
import { StepWalkthrough } from './components/Interactive/StepWalkthrough';
import { InteractiveSimulation } from './components/Interactive/InteractiveSimulation';
import { ExamQuizPanel } from './components/Interactive/ExamQuizPanel';
import { MnemonicCard } from './components/Interactive/MnemonicCard';
import { SnakeIdentificationKey } from './components/Interactive/SnakeIdentificationKey';
import { DentalFormulaExplorer } from './components/Interactive/DentalFormulaExplorer';
import { AorticArchesExplorer } from './components/Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from './components/Interactive/BrainComparisonViewer';

const STORAGE_REVISED_KEY = 'zoo_b050502t_revised_topics_v1';
const STORAGE_DARK_KEY = 'zoo_b050502t_dark_mode_v1';
const STORAGE_BOOKMARKS_KEY = 'zoo_atlas_bookmarks_v1';
const STORAGE_RECENT_KEY = 'zoo_atlas_recent_v1';
const STORAGE_FC_RATINGS_KEY = 'zoo_atlas_fc_ratings_v1';

const WORKSPACE_VIEWS = [
  'overview',
  'study-units',
  'visual-lab',
  'mind-maps',
  'comparisons',
  'flashcards',
  'exam',
  'bookmarks',
  'revision',
];

const TOPIC_VISUAL_IDS = {
  'u1-origin': { diagrams: ['diag-chordate-plan'], sims: ['sim-chordate-fate'], tables: ['u1-comp-chord-nonchord'] },
  'u1-classification': { mindMaps: ['mm-chordata'] },
  'u1-hemichordata': { diagrams: ['diag-balanoglossus', 'diag-tornaria', 'diag-balano-ls', 'diag-balano-ts'] },
  'u2-cephalochordata': { diagrams: ['diag-amphioxus', 'diag-amphioxus-ts', 'diag-amphioxus-circ'], tables: ['u2-comp-proto'] },
  'u2-urochordata': { diagrams: ['diag-herdmania', 'diag-ascidian-tadpole'], sims: ['sim-herdmania-heart'], walkthroughs: ['wt-retrogressive'] },
  'u3-classification': { mindMaps: ['mm-pisces', 'mm-amphibia', 'mm-reptilia', 'mm-aves', 'mm-mammalia'] },
  'u3-snakes': { diagrams: ['diag-snake-fangs', 'diag-snake-scales', 'diag-snake-skull'], walkthroughs: ['wt-snake-bite'], tables: ['u3-comp-snakes'], snakeKey: true },
  'u3-neoteny': { diagrams: ['diag-axolotl'], sims: ['sim-axolotl'] },
  'u3-migration': { diagrams: ['diag-bird-migration'] },
  'u3-dentition': { dentalExplorer: true },
  'u4-integument': { diagrams: ['diag-mammalian-skin', 'diag-fish-scales', 'diag-feather'], tables: ['u4-comp-integument'] },
  'u4-skeletal': { diagrams: ['diag-visceral-arches'], sims: ['sim-jaw-ear'], tables: ['u4-comp-jaw-susp'] },
  'u5-alimentary': { diagrams: ['diag-bird-ruminant', 'diag-spiral-valve'], sims: ['sim-ruminant-gut'], walkthroughs: ['wt-ruminant-cud'], tables: ['u5-comp-digestive'], mindMaps: ['mm-digestive-trends'] },
  'u5-glands-dentition': { diagrams: ['diag-tooth-attach', 'diag-tooth-ls'] },
  'u6-comp-resp': { diagrams: ['diag-avian-airsacs', 'diag-gill-types'], sims: ['sim-gill-exchange'], walkthroughs: ['wt-avian-respiration'], tables: ['u6-comp-resp-table'] },
  'u6-accessory-fish': { diagrams: ['diag-fish-accessory'], mindMaps: ['mm-respiration'] },
  'u7-circulatory': { diagrams: ['diag-heart-evol'], sims: ['sim-heart-mixing'], walkthroughs: ['wt-heart-evolution'], aorticExplorer: true },
  'u7-urinogenital': { diagrams: ['diag-mammalian-uteri', 'diag-kidney-succession'], tables: ['u7-comp-kidney'] },
  'u8-brain-plan': { diagrams: ['diag-brain-ventricles'], mindMaps: ['mm-brain-divisions'] },
  'u8-brain-comparative': { diagrams: ['diag-mammal-brain-sagittal'], sims: ['sim-brain-enceph'], walkthroughs: ['wt-brain-trends'], tables: ['u8-comp-brain'], brainViewer: true },
};

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'overview') {
    return { view: 'overview', unitId: UNITS[0].id, topicId: null, sectionId: null };
  }
  const [first, second = null, third = null] = raw.split('/');
  if (WORKSPACE_VIEWS.includes(first)) {
    return { view: first, unitId: UNITS[0].id, topicId: null, sectionId: null };
  }
  const validUnit = UNITS.some((u) => u.id === first) ? first : UNITS[0].id;
  return {
    view: 'unit',
    unitId: validUnit,
    topicId: second || null,
    sectionId: third || null,
  };
}

function TopicVisuals({ unit, topicId }) {
  const cfg = TOPIC_VISUAL_IDS[topicId];
  if (!cfg) return null;

  const diagrams = (unit.diagrams || []).filter((d) => cfg.diagrams?.includes(d.id));
  const sims = (unit.simulations || []).filter((s) => cfg.sims?.includes(s.id));
  const walkthroughs = (unit.walkthroughs || []).filter((w) => cfg.walkthroughs?.includes(w.id));
  const mindMaps = (unit.mindMaps || []).filter((m) => cfg.mindMaps?.includes(m.id));
  const tables = (unit.comparativeTables || []).filter((t) => cfg.tables?.includes(t.id));

  return (
    <div id="topic-visuals" className="space-y-5 scroll-mt-20">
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

export function App() {
  const initialRoute = parseHashRoute();
  const [activeView, setActiveView] = useState(initialRoute.view);
  const [activeUnitId, setActiveUnitId] = useState(initialRoute.unitId);
  const [activeTopicId, setActiveTopicId] = useState(initialRoute.topicId);
  const [activeSectionId, setActiveSectionId] = useState(initialRoute.sectionId);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);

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

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [recentTopics, setRecentTopics] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RECENT_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [flashcardRatings, setFlashcardRatings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FC_RATINGS_KEY);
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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RECENT_KEY, JSON.stringify(recentTopics));
    } catch {
      // ignore
    }
  }, [recentTopics]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FC_RATINGS_KEY, JSON.stringify(flashcardRatings));
    } catch {
      // ignore
    }
  }, [flashcardRatings]);

  useEffect(() => {
    const onHashChange = () => {
      const r = parseHashRoute();
      setActiveView(r.view);
      setActiveUnitId(r.unitId);
      setActiveTopicId(r.topicId);
      setActiveSectionId(r.sectionId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeUnit =
    UNITS.find((u) => u.id === activeUnitId) || UNITS[0];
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

  const bookmarkCount = Object.values(bookmarks).filter(Boolean).length;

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

  const recordRecent = (unitId, topicId) => {
    const u = UNITS.find((x) => x.id === unitId);
    const t = u?.topics?.find((x) => x.id === topicId);
    if (!u || !t) return;
    setRecentTopics((prev) => {
      const filtered = prev.filter((x) => x.topicId !== topicId);
      return [
        { unitId, topicId, unitNumber: u.number, title: t.title },
        ...filtered,
      ].slice(0, 6);
    });
  };

  const navigateView = (viewId) => {
    setActiveView(viewId);
    setActiveTopicId(null);
    setActiveSectionId(null);
    window.location.hash = viewId === 'overview' ? '#/' : `#/${viewId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateUnit = (unitId, topicId = null, sectionId = null) => {
    setActiveView('unit');
    setActiveUnitId(unitId);
    setActiveTopicId(topicId);
    setActiveSectionId(sectionId);
    if (topicId) recordRecent(unitId, topicId);
    const parts = [unitId];
    if (topicId) parts.push(topicId);
    if (sectionId) parts.push(sectionId);
    window.location.hash = `#/${parts.join('/')}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSelect = (res) => {
    if (res.workspace) {
      navigateView(res.workspace);
    } else if (res.topicId) {
      navigateUnit(res.unitId, res.topicId, res.sectionId || null);
    } else {
      navigateUnit(res.unitId);
    }
  };

  const toggleRevised = (topicId) => {
    setRevisedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const toggleBookmark = (topicId) => {
    setBookmarks((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const handleRateFlashcard = (cardId, rating) => {
    setFlashcardRatings((prev) => ({ ...prev, [cardId]: rating }));
  };

  // Breadcrumbs
  const breadcrumbs = [{ label: 'B.Sc. Zoology', onClick: () => navigateView('overview') }];
  if (activeView === 'overview') {
    breadcrumbs.push({ label: 'Overview' });
  } else if (activeView !== 'unit') {
    const labels = {
      'study-units': 'Study Units',
      'visual-lab': 'Visual Laboratory',
      'mind-maps': 'Mind Maps',
      comparisons: 'Comparative Anatomy',
      flashcards: 'Flashcards',
      exam: 'Exam Practice',
      bookmarks: 'Bookmarks',
      revision: 'Revision Centre',
    };
    breadcrumbs.push({ label: labels[activeView] || activeView });
  } else {
    breadcrumbs.push({
      label: `Unit ${activeUnit.number}: ${activeUnit.shortTitle}`,
      onClick: activeTopic ? () => navigateUnit(activeUnit.id) : undefined,
    });
    if (activeTopic) {
      breadcrumbs.push({
        label: activeTopic.title.replace(/^\d+\.\s*/, ''),
        onClick: activeSectionEntry
          ? () => navigateUnit(activeUnit.id, activeTopic.id)
          : undefined,
      });
    }
    if (activeSectionEntry) {
      breadcrumbs.push({ label: activeSectionEntry.section.title });
    }
  }

  const showRightContext = activeView === 'unit';
  const topicVisualCfg = activeTopic ? TOPIC_VISUAL_IDS[activeTopic.id] : null;
  const contextDiagrams = topicVisualCfg?.diagrams
    ? (activeUnit.diagrams || []).filter((d) => topicVisualCfg.diagrams.includes(d.id))
    : activeUnit.diagrams || [];

  return (
    <div className="min-h-screen flex bg-[#F5F7F5] dark:bg-[#0B1512] text-[#203B35] dark:text-[#E6EFEA]">
      <SidebarNavigation
        units={UNITS}
        activeView={activeView}
        activeUnitId={activeUnit.id}
        activeTopicId={activeTopicId}
        activeSectionId={activeSectionId}
        revisedTopics={revisedTopics}
        completedCount={completedTopics}
        totalCount={totalTopics}
        bookmarkCount={bookmarkCount}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onSelectView={navigateView}
        onSelectUnit={(uId) => navigateUnit(uId)}
        onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
        onSelectSection={(uId, tId, sId) => navigateUnit(uId, tId, sId)}
        isOpen={sidebarOpen}
        onCloseMobile={() => {
          if (window.innerWidth < 1024) setSidebarOpen(false);
        }}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopNav
          breadcrumbs={breadcrumbs}
          onOpenSearch={() => setSearchOpen(true)}
          completedCount={completedTopics}
          totalCount={totalTopics}
          bookmarkCount={bookmarkCount}
          onOpenBookmarks={() => navigateView('bookmarks')}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
          onToggleRightPanel={() => setRightPanelOpen((p) => !p)}
          showRightPanelToggle={showRightContext}
          onPrint={() => window.print()}
        />

        <div className="flex-1 flex min-w-0">
          <main className="flex-1 min-w-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {activeView === 'overview' && (
              <Dashboard
                units={UNITS}
                revisedTopics={revisedTopics}
                recentTopic={recentTopics[0] || null}
                onSelectUnit={(uId) => navigateUnit(uId)}
                onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
                onSelectView={navigateView}
              />
            )}

            {activeView === 'study-units' && (
              <Dashboard
                units={UNITS}
                revisedTopics={revisedTopics}
                recentTopic={recentTopics[0] || null}
                onSelectUnit={(uId) => navigateUnit(uId)}
                onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
                onSelectView={navigateView}
              />
            )}

            {activeView === 'visual-lab' && <VisualLab units={UNITS} />}
            {activeView === 'mind-maps' && <MindMapWorkspace units={UNITS} />}
            {activeView === 'comparisons' && <ComparisonWorkspace units={UNITS} />}
            {(activeView === 'flashcards' ||
              activeView === 'bookmarks' ||
              activeView === 'revision') && (
              <RevisionCentre
                units={UNITS}
                mode={activeView}
                revisedTopics={revisedTopics}
                bookmarks={bookmarks}
                recentTopics={recentTopics}
                flashcardRatings={flashcardRatings}
                onRateFlashcard={handleRateFlashcard}
                onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
              />
            )}
            {activeView === 'exam' && (
              <ExamCentre
                units={UNITS}
                unitExtras={UNIT_EXTRAS}
                onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
              />
            )}

            {activeView === 'unit' && activeSectionEntry && (
              <TopicPage
                unit={activeUnit}
                topic={activeSectionEntry.topic}
                activeSection={activeSectionEntry.section}
                isRevised={Boolean(revisedTopics[activeSectionEntry.topic.id])}
                isBookmarked={Boolean(bookmarks[activeSectionEntry.topic.id])}
                onToggleRevised={() => toggleRevised(activeSectionEntry.topic.id)}
                onToggleBookmark={() => toggleBookmark(activeSectionEntry.topic.id)}
                hasPrev={activeSectionIndex > 0}
                hasNext={activeSectionIndex < flatSections.length - 1}
                prevLabel="Previous Subtopic"
                nextLabel="Next Subtopic"
                positionLabel={`Subtopic ${activeSectionIndex + 1} of ${flatSections.length}`}
                onPrev={() => {
                  const prev = flatSections[activeSectionIndex - 1];
                  if (prev) navigateUnit(activeUnit.id, prev.topic.id, prev.section.id);
                }}
                onNext={() => {
                  const next = flatSections[activeSectionIndex + 1];
                  if (next) navigateUnit(activeUnit.id, next.topic.id, next.section.id);
                }}
              >
                <TopicVisuals unit={activeUnit} topicId={activeSectionEntry.topic.id} />
              </TopicPage>
            )}

            {activeView === 'unit' && !activeSectionEntry && activeTopic && (
              <TopicPage
                unit={activeUnit}
                topic={activeTopic}
                isRevised={Boolean(revisedTopics[activeTopic.id])}
                isBookmarked={Boolean(bookmarks[activeTopic.id])}
                onToggleRevised={() => toggleRevised(activeTopic.id)}
                onToggleBookmark={() => toggleBookmark(activeTopic.id)}
                hasPrev={activeTopicIndex > 0}
                hasNext={activeTopicIndex < (activeUnit.topics?.length || 0) - 1}
                prevLabel="Previous Topic"
                nextLabel="Next Topic"
                positionLabel={`Topic ${activeTopicIndex + 1} of ${activeUnit.topics?.length || 0}`}
                onPrev={() => {
                  const prev = activeUnit.topics[activeTopicIndex - 1];
                  if (prev) navigateUnit(activeUnit.id, prev.id);
                }}
                onNext={() => {
                  const next = activeUnit.topics[activeTopicIndex + 1];
                  if (next) navigateUnit(activeUnit.id, next.id);
                }}
              >
                <TopicVisuals unit={activeUnit} topicId={activeTopic.id} />
                {activeUnit.mnemonics?.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeUnit.mnemonics.map((mn) => (
                      <MnemonicCard key={mn.id} mnemonic={mn} />
                    ))}
                  </div>
                )}
                {unitExtras.quiz?.length > 0 && (
                  <ExamQuizPanel
                    questions={unitExtras.quiz}
                    unitTitle={`Unit ${activeUnit.number}`}
                    videoQuery={unitExtras.videoQuery}
                  />
                )}
              </TopicPage>
            )}

            {activeView === 'unit' && !activeSectionEntry && !activeTopic && (
              <UnitOverviewPage
                unit={activeUnit}
                unitExtras={unitExtras}
                revisedTopics={revisedTopics}
                onToggleRevised={toggleRevised}
                onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
                onSelectSection={(uId, tId, sId) => navigateUnit(uId, tId, sId)}
              />
            )}
          </main>

          {showRightContext && (
            <TableOfContents
              unit={activeUnit}
              topic={activeTopic || activeSectionEntry?.topic}
              sections={
                activeTopic
                  ? activeTopic.pointers || []
                  : activeUnit.topics?.flatMap((t) => t.pointers || []) || []
              }
              diagrams={contextDiagrams}
              mnemonics={activeUnit.mnemonics || []}
              isBookmarked={Boolean(
                bookmarks[(activeTopic || activeSectionEntry?.topic)?.id]
              )}
              isRevised={(tId) => Boolean(revisedTopics[tId])}
              onJumpToSection={(secId) => {
                document.getElementById(secId)?.scrollIntoView({ behavior: 'smooth' });
              }}
              onJumpToVisuals={() => {
                document.getElementById('topic-visuals')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onToggleBookmark={() => {
                const tId = (activeTopic || activeSectionEntry?.topic)?.id;
                if (tId) toggleBookmark(tId);
              }}
              isOpen={rightPanelOpen}
              onClose={() => setRightPanelOpen(false)}
            />
          )}
        </div>
      </div>

      <CommandSearch
        units={UNITS}
        unitExtras={UNIT_EXTRAS}
        isOpen={searchOpen}
        onOpen={() => setSearchOpen(true)}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSearchSelect}
      />
    </div>
  );
}

export default App;
