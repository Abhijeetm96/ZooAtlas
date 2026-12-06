import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { UNITS } from './data';
import { UNIT_EXTRAS } from './data/quizAndSpecs';
import { resolveConceptResources } from './data/conceptMap';
import { ALL_CONCEPTS, CONCEPTS_BY_ID } from './data/concepts/index';
import { TopNav } from './components/Layout/TopNav';
import { ChapterSidebar } from './components/Layout/ChapterSidebar';
import { Dashboard } from './components/Dashboard/Dashboard';
import { PointerAccordion } from './components/Interactive/PointerAccordion';

const CommandSearch = lazy(() =>
  import('./components/Layout/CommandSearch').then((m) => ({ default: m.CommandSearch }))
);
const SyllabusPage = lazy(() =>
  import('./components/Dashboard/SyllabusPage').then((m) => ({ default: m.SyllabusPage }))
);
const UnitOverviewPage = lazy(() =>
  import('./components/Unit/UnitOverviewPage').then((m) => ({ default: m.UnitOverviewPage }))
);
const TopicPage = lazy(() =>
  import('./components/Topic/TopicPage').then((m) => ({ default: m.TopicPage }))
);
const ExploreWorkspace = lazy(() =>
  import('./components/Workspaces/ExploreWorkspace').then((m) => ({ default: m.ExploreWorkspace }))
);
const RevisionCentre = lazy(() =>
  import('./components/Workspaces/RevisionCentre').then((m) => ({ default: m.RevisionCentre }))
);
const ExamCentre = lazy(() =>
  import('./components/Workspaces/ExamCentre').then((m) => ({ default: m.ExamCentre }))
);

function RouteFallback() {
  return (
    <div className="py-12 flex items-center justify-center text-sm text-[var(--za-muted)]">
      Loading module…
    </div>
  );
}

const STORAGE_REVISED_KEY = 'zoo_b050502t_revised_topics_v1';
const STORAGE_DARK_KEY = 'zoo_b050502t_dark_mode_v1';
const STORAGE_BOOKMARKS_KEY = 'zoo_atlas_bookmarks_v1';
const STORAGE_RECENT_KEY = 'zoo_atlas_recent_v1';
const STORAGE_FC_RATINGS_KEY = 'zoo_atlas_fc_ratings_v1';
const STORAGE_POSITION_KEY = 'zoo_atlas_position_v1';
const STORAGE_VIEWED_KEY = 'zoo_atlas_viewed_v1';
const STORAGE_SAVED_DIAG_KEY = 'zoo_atlas_saved_diagrams_v1';
const STORAGE_RECENT_DIAG_KEY = 'zoo_atlas_recent_diagrams_v1';

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'overview' || raw === 'learn') {
    return { tab: 'learn', subview: 'home', unitId: UNITS[0].id, topicId: null, sectionId: null };
  }
  const [first, second = null, third = null] = raw.split('/');

  if (first === 'study-units' || first === 'syllabus') {
    return { tab: 'learn', subview: 'syllabus', unitId: UNITS[0].id, topicId: null, sectionId: null };
  }
  if (first === 'explore' || first === 'visual-lab') {
    return { tab: 'explore', subview: 'anatomy', unitId: UNITS[0].id, topicId: null, sectionId: null };
  }
  if (first === 'interactive-models' || first === 'models') {
    return { tab: 'explore', subview: 'models', unitId: UNITS[0].id, topicId: null, sectionId: null, modelId: second };
  }
  if (first === 'mind-maps') {
    return { tab: 'explore', subview: 'mind-maps', unitId: UNITS[0].id, topicId: null, sectionId: null };
  }
  if (first === 'comparisons') {
    return { tab: 'explore', subview: 'comparisons', unitId: UNITS[0].id, topicId: null, sectionId: null };
  }
  if (first === 'practice' || first === 'exam') {
    return { tab: 'practice', subview: 'exam', unitId: UNITS[0].id, topicId: null, sectionId: null };
  }
  if (first === 'revision' || first === 'flashcards' || first === 'bookmarks') {
    return { tab: 'revision', subview: first, unitId: UNITS[0].id, topicId: null, sectionId: null };
  }

  const validUnit = UNITS.some((u) => u.id === first) ? first : UNITS[0].id;
  const isConcept = third && Boolean(CONCEPTS_BY_ID[third]);
  return {
    tab: 'learn',
    subview: 'unit',
    unitId: validUnit,
    topicId: second || null,
    sectionId: isConcept ? null : (third || null),
    conceptId: isConcept ? third : null,
  };
}

function loadJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const initial = parseHashRoute();
  const [activeTab, setActiveTab] = useState(initial.tab);
  const [subview, setSubview] = useState(initial.subview);
  const [activeUnitId, setActiveUnitId] = useState(initial.unitId);
  const [activeTopicId, setActiveTopicId] = useState(initial.topicId);
  const [activeSectionId, setActiveSectionId] = useState(initial.sectionId);
  const [activeConceptId, setActiveConceptId] = useState(initial.conceptId || null);
  const [activeModelId, setActiveModelId] = useState(initial.modelId || null);
  const [learningMode, setLearningMode] = useState('understand');
  const [fullChapterMode, setFullChapterMode] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [chapterDrawerOpen, setChapterDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => loadJson(STORAGE_DARK_KEY, false) === true);
  const [revisedTopics, setRevisedTopics] = useState(() => loadJson(STORAGE_REVISED_KEY, {}));
  const [bookmarks, setBookmarks] = useState(() => loadJson(STORAGE_BOOKMARKS_KEY, {}));
  const [recentTopics, setRecentTopics] = useState(() => loadJson(STORAGE_RECENT_KEY, []));
  const [flashcardRatings, setFlashcardRatings] = useState(() => loadJson(STORAGE_FC_RATINGS_KEY, {}));
  const [lastPosition, setLastPosition] = useState(() => loadJson(STORAGE_POSITION_KEY, null));
  const [conceptsViewed, setConceptsViewed] = useState(() => loadJson(STORAGE_VIEWED_KEY, {}));
  const [savedDiagrams, setSavedDiagrams] = useState(() => loadJson(STORAGE_SAVED_DIAG_KEY, {}));
  const [recentDiagrams, setRecentDiagrams] = useState(() => loadJson(STORAGE_RECENT_DIAG_KEY, []));
  const [textSize, setTextSize] = useState(() => loadJson('zoo_atlas_text_size_v1', 'md'));

  useEffect(() => {
    const onGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setActiveTab(parsed.tab);
      setSubview(parsed.subview);
      setActiveUnitId(parsed.unitId);
      setActiveTopicId(parsed.topicId);
      setActiveSectionId(parsed.sectionId);
      setActiveConceptId(parsed.conceptId || null);
      setActiveModelId(parsed.modelId || null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('zoo_atlas_text_size_v1', JSON.stringify(textSize));
    } catch {}
  }, [textSize]);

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
    try { localStorage.setItem(STORAGE_REVISED_KEY, JSON.stringify(revisedTopics)); } catch {}
  }, [revisedTopics]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks)); } catch {}
  }, [bookmarks]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_RECENT_KEY, JSON.stringify(recentTopics)); } catch {}
  }, [recentTopics]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_FC_RATINGS_KEY, JSON.stringify(flashcardRatings)); } catch {}
  }, [flashcardRatings]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_VIEWED_KEY, JSON.stringify(conceptsViewed)); } catch {}
  }, [conceptsViewed]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_SAVED_DIAG_KEY, JSON.stringify(savedDiagrams)); } catch {}
  }, [savedDiagrams]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_RECENT_DIAG_KEY, JSON.stringify(recentDiagrams)); } catch {}
  }, [recentDiagrams]);

  useEffect(() => {
    if (lastPosition) {
      try { localStorage.setItem(STORAGE_POSITION_KEY, JSON.stringify(lastPosition)); } catch {}
    }
  }, [lastPosition]);

  useEffect(() => {
    const onHashChange = () => {
      const r = parseHashRoute();
      setActiveTab(r.tab);
      setSubview(r.subview);
      setActiveUnitId(r.unitId);
      setActiveTopicId(r.topicId);
      setActiveSectionId(r.sectionId);
      setActiveModelId(r.modelId || null);
      setFullChapterMode(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeUnit = UNITS.find((u) => u.id === activeUnitId) || UNITS[0];
  const unitExtras = UNIT_EXTRAS[activeUnit.id] || {};

  const totalTopics = useMemo(
    () => UNITS.reduce((sum, u) => sum + (u.topics?.length || 0), 0),
    []
  );

  const completedTopics = useMemo(
    () =>
      UNITS.reduce(
        (sum, u) =>
          sum + (u.topics || []).filter((t) => Boolean(revisedTopics[t.id])).length,
        0
      ),
    [revisedTopics]
  );

  const conceptsViewedCount = Object.keys(conceptsViewed).length;
  const masteredCardsCount = Object.values(flashcardRatings).filter((r) => r === 'easy').length;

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

  const activeConcept = useMemo(
    () => (activeConceptId ? CONCEPTS_BY_ID[activeConceptId] || null : null),
    [activeConceptId]
  );

  const activeConceptIndex = useMemo(
    () => (activeConcept ? ALL_CONCEPTS.findIndex((c) => c.id === activeConcept.id) : -1),
    [activeConcept]
  );

  const activeTopicIndex = (activeUnit.topics || []).findIndex(
    (t) => t.id === activeTopicId
  );

  const recordConceptVisit = (unitId, topicId, sectionId = null, mode = 'understand') => {
    const u = UNITS.find((x) => x.id === unitId);
    const t = u?.topics?.find((x) => x.id === topicId);
    if (!u || !t) return;

    const viewedKey = sectionId || topicId;
    setConceptsViewed((prev) => ({ ...prev, [viewedKey]: true }));
    setLastPosition({ unitId, topicId, sectionId, mode, updatedAt: Date.now() });

    setRecentTopics((prev) => {
      const filtered = prev.filter((x) => x.topicId !== topicId);
      return [{ unitId, topicId, unitNumber: u.number, title: t.title }, ...filtered].slice(0, 6);
    });
  };

  const selectPrimaryTab = (tabId) => {
    setActiveTab(tabId);
    setActiveTopicId(null);
    setActiveSectionId(null);
    setActiveConceptId(null);
    setFullChapterMode(false);
    setFocusMode(false);
    if (tabId === 'learn') {
      setSubview('home');
      window.location.hash = '#/';
    } else if (tabId === 'explore') {
      setSubview('anatomy');
      window.location.hash = '#/explore';
    } else if (tabId === 'practice') {
      setSubview('exam');
      window.location.hash = '#/practice';
    } else if (tabId === 'revision') {
      setSubview('revision');
      window.location.hash = '#/revision';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSyllabus = () => {
    setActiveTab('learn');
    setSubview('syllabus');
    setActiveTopicId(null);
    setActiveSectionId(null);
    setActiveConceptId(null);
    setFocusMode(false);
    window.location.hash = '#/study-units';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateUnit = (unitId, topicId = null, targetId = null, mode = 'understand') => {
    const isConcept = targetId && Boolean(CONCEPTS_BY_ID[targetId]);
    setActiveTab('learn');
    setSubview('unit');
    setActiveUnitId(unitId);
    setActiveTopicId(topicId);
    setActiveSectionId(isConcept ? null : targetId);
    setActiveConceptId(isConcept ? targetId : null);
    setLearningMode(mode);
    setFullChapterMode(false);
    if (topicId) recordConceptVisit(unitId, topicId, targetId, mode);
    const parts = [unitId];
    if (topicId) parts.push(topicId);
    if (targetId) parts.push(targetId);
    window.location.hash = `#/${parts.join('/')}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeLastPosition = () => {
    if (lastPosition?.unitId && lastPosition?.topicId) {
      navigateUnit(
        lastPosition.unitId,
        lastPosition.topicId,
        lastPosition.sectionId || null,
        lastPosition.mode || 'understand'
      );
    } else {
      navigateUnit(UNITS[0].id, UNITS[0].topics[0].id);
    }
  };

  const handleSearchSelect = (res) => {
    if (res.workspace === 'visual-lab') {
      setActiveTab('explore');
      setSubview('anatomy');
      window.location.hash = '#/explore';
    } else if (res.workspace === 'mind-maps') {
      setActiveTab('explore');
      setSubview('mind-maps');
      window.location.hash = '#/mind-maps';
    } else if (res.workspace === 'revision') {
      setActiveTab('revision');
      setSubview('revision');
      window.location.hash = '#/revision';
    } else if (res.workspace === 'exam') {
      setActiveTab('practice');
      setSubview('exam');
      window.location.hash = '#/practice';
    } else if (res.topicId) {
      navigateUnit(res.unitId, res.topicId, res.sectionId || null);
    } else {
      navigateUnit(res.unitId);
    }
  };

  const handleViewDiagram = (diagram) => {
    if (!diagram?.id) return;
    setRecentDiagrams((prev) => {
      const filtered = prev.filter((d) => d.id !== diagram.id);
      return [{ id: diagram.id, label: diagram.tabLabel || diagram.title }, ...filtered].slice(0, 5);
    });
  };

  const toggleRevised = (topicId) => {
    setRevisedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const toggleBookmark = (topicId) => {
    setBookmarks((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const toggleSaveDiagram = (diagramId) => {
    setSavedDiagrams((prev) => ({ ...prev, [diagramId]: !prev[diagramId] }));
  };

  const inChapterContext = activeTab === 'learn' && subview === 'unit';

  return (
    <div className={`min-h-screen flex flex-col bg-[var(--za-bg)] text-[var(--za-text)] za-text-${textSize}`}>
      <TopNav
        activeTab={activeTab}
        onSelectTab={selectPrimaryTab}
        onOpenSearch={() => setSearchOpen(true)}
        completedCount={completedTopics}
        totalCount={totalTopics}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onPrint={() => window.print()}
        textSize={textSize}
        onChangeTextSize={setTextSize}
        showFocusToggle={inChapterContext && Boolean(activeTopic || activeSectionEntry)}
        focusMode={focusMode}
        onToggleFocusMode={() => setFocusMode((f) => !f)}
        showChapterDrawerBtn={inChapterContext && !focusMode}
        onToggleChapterDrawer={() => setChapterDrawerOpen((o) => !o)}
      />

      <div className="flex-1 flex min-w-0 max-w-[1440px] w-full mx-auto">
        {inChapterContext && !focusMode && (
          <ChapterSidebar
            units={UNITS}
            unit={activeUnit}
            activeTopicId={activeTopicId}
            activeSectionId={activeSectionId}
            activeConceptId={activeConceptId}
            revisedTopics={revisedTopics}
            onBackToSyllabus={openSyllabus}
            onSelectUnitOverview={(uId) => navigateUnit(uId)}
            onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
            onSelectConcept={(uId, tId, cId) => navigateUnit(uId, tId, cId)}
            mobileOpen={chapterDrawerOpen}
            onCloseMobile={() => setChapterDrawerOpen(false)}
            desktopCollapsed={sidebarCollapsed}
            onToggleDesktopCollapse={() => setSidebarCollapsed((c) => !c)}
          />
        )}

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-7">
          <Suspense fallback={<RouteFallback />}>
          {inChapterContext && !focusMode && sidebarCollapsed && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed(false)}
              className="no-print hidden lg:inline-flex items-center gap-1.5 mb-4 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
            >
              Show textbook index →
            </button>
          )}
          {activeTab === 'learn' && subview === 'home' && (
            <Dashboard
              units={UNITS}
              revisedTopics={revisedTopics}
              recentTopics={recentTopics}
              lastPosition={lastPosition}
              conceptsViewedCount={conceptsViewedCount}
              masteredCardsCount={masteredCardsCount}
              onSelectUnit={(uId) => navigateUnit(uId)}
              onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
              onResumeLastPosition={handleResumeLastPosition}
              onSelectTab={selectPrimaryTab}
              onOpenSyllabus={openSyllabus}
            />
          )}

          {activeTab === 'learn' && subview === 'syllabus' && (
            <SyllabusPage
              units={UNITS}
              revisedTopics={revisedTopics}
              onSelectUnit={(uId) => navigateUnit(uId)}
              onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
              onSelectSection={(uId, tId, sId) => navigateUnit(uId, tId, sId)}
            />
          )}

          {inChapterContext && fullChapterMode && (
            <div className="space-y-6 pb-10">
              <div className="no-print flex items-center justify-between">
                <h1 className="font-heading text-2xl font-bold">
                  Full Chapter Notes — Unit {activeUnit.number}
                </h1>
                <button
                  type="button"
                  onClick={() => setFullChapterMode(false)}
                  className="text-sm font-semibold text-[#40976D] hover:underline cursor-pointer"
                >
                  ← Back to concept view
                </button>
              </div>
              {(activeUnit.topics || []).map((topic) => (
                <PointerAccordion
                  key={topic.id}
                  topic={topic}
                  isRevised={Boolean(revisedTopics[topic.id])}
                  onToggleRevised={toggleRevised}
                  defaultOpen={true}
                />
              ))}
            </div>
          )}

          {inChapterContext && !fullChapterMode && activeConcept && activeTopic && (
            <TopicPage
              unit={activeUnit}
              topic={activeTopic}
              activeConcept={activeConcept}
              conceptNumber={activeConceptIndex + 1}
              visuals={resolveConceptResources(
                activeUnit,
                unitExtras,
                activeTopic.id,
                activeConcept.sectionId || null,
                activeConcept.id
              )}
              unitExtras={unitExtras}
              isRevised={Boolean(revisedTopics[activeConcept.id])}
              isBookmarked={Boolean(bookmarks[activeConcept.id])}
              onToggleRevised={() => toggleRevised(activeConcept.id)}
              onToggleBookmark={() => toggleBookmark(activeConcept.id)}
              savedDiagrams={savedDiagrams}
              onSaveDiagram={toggleSaveDiagram}
              onOpenDiagram={handleViewDiagram}
              onBackToChapter={() => navigateUnit(activeUnit.id)}
              onFullChapterPrint={() => setFullChapterMode(true)}
              hasPrev={activeConceptIndex > 0}
              hasNext={activeConceptIndex < ALL_CONCEPTS.length - 1}
              prevLabel="Previous concept"
              nextLabel="Next concept"
              onPrev={() => {
                const prev = ALL_CONCEPTS[activeConceptIndex - 1];
                if (prev) navigateUnit(prev.unitId, prev.parentTopicId, prev.id);
              }}
              onNext={() => {
                const next = ALL_CONCEPTS[activeConceptIndex + 1];
                if (next) navigateUnit(next.unitId, next.parentTopicId, next.id);
              }}
            />
          )}

          {inChapterContext && !fullChapterMode && !activeConcept && activeSectionEntry && (
            <TopicPage
              unit={activeUnit}
              topic={activeSectionEntry.topic}
              activeSection={activeSectionEntry.section}
              conceptNumber={activeSectionIndex + 1}
              visuals={resolveConceptResources(
                activeUnit,
                unitExtras,
                activeSectionEntry.topic.id,
                activeSectionEntry.section.id
              )}
              unitExtras={unitExtras}
              isRevised={Boolean(revisedTopics[activeSectionEntry.topic.id])}
              isBookmarked={Boolean(bookmarks[activeSectionEntry.topic.id])}
              onToggleRevised={() => toggleRevised(activeSectionEntry.topic.id)}
              onToggleBookmark={() => toggleBookmark(activeSectionEntry.topic.id)}
              savedDiagrams={savedDiagrams}
              onSaveDiagram={toggleSaveDiagram}
              onOpenDiagram={handleViewDiagram}
              onBackToChapter={() => navigateUnit(activeUnit.id)}
              onFullChapterPrint={() => setFullChapterMode(true)}
              hasPrev={activeSectionIndex > 0}
              hasNext={activeSectionIndex < flatSections.length - 1}
              prevLabel="Previous concept"
              nextLabel="Next concept"
              onPrev={() => {
                const prev = flatSections[activeSectionIndex - 1];
                if (prev) navigateUnit(activeUnit.id, prev.topic.id, prev.section.id);
              }}
              onNext={() => {
                const next = flatSections[activeSectionIndex + 1];
                if (next) navigateUnit(activeUnit.id, next.topic.id, next.section.id);
              }}
            />
          )}

          {inChapterContext && !fullChapterMode && !activeConcept && !activeSectionEntry && activeTopic && (
            <TopicPage
              unit={activeUnit}
              topic={activeTopic}
              conceptNumber={activeTopicIndex + 1}
              visuals={resolveConceptResources(activeUnit, unitExtras, activeTopic.id, null)}
              unitExtras={unitExtras}
              isRevised={Boolean(revisedTopics[activeTopic.id])}
              isBookmarked={Boolean(bookmarks[activeTopic.id])}
              onToggleRevised={() => toggleRevised(activeTopic.id)}
              onToggleBookmark={() => toggleBookmark(activeTopic.id)}
              savedDiagrams={savedDiagrams}
              onSaveDiagram={toggleSaveDiagram}
              onOpenDiagram={handleViewDiagram}
              onBackToChapter={() => navigateUnit(activeUnit.id)}
              onFullChapterPrint={() => setFullChapterMode(true)}
              hasPrev={activeTopicIndex > 0}
              hasNext={activeTopicIndex < (activeUnit.topics?.length || 0) - 1}
              prevLabel="Previous topic"
              nextLabel="Next topic"
              onPrev={() => {
                const prev = activeUnit.topics[activeTopicIndex - 1];
                if (prev) navigateUnit(activeUnit.id, prev.id);
              }}
              onNext={() => {
                const next = activeUnit.topics[activeTopicIndex + 1];
                if (next) navigateUnit(activeUnit.id, next.id);
              }}
            />
          )}

          {inChapterContext && !fullChapterMode && !activeConcept && !activeSectionEntry && !activeTopic && (
            <UnitOverviewPage
              unit={activeUnit}
              unitExtras={unitExtras}
              revisedTopics={revisedTopics}
              onToggleRevised={toggleRevised}
              onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
              onSelectConcept={(uId, tId, cId) => navigateUnit(uId, tId, cId)}
              onSelectSection={(uId, tId, sId) => navigateUnit(uId, tId, sId)}
            />
          )}

          {activeTab === 'explore' && (
            <ExploreWorkspace
              key={subview}
              units={UNITS}
              initialSubTab={subview}
              initialModelId={activeModelId}
              savedDiagrams={savedDiagrams}
              recentDiagrams={recentDiagrams}
              onToggleSaveDiagram={toggleSaveDiagram}
              onViewDiagram={handleViewDiagram}
              onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
            />
          )}

          {activeTab === 'practice' && (
            <ExamCentre
              units={UNITS}
              unitExtras={UNIT_EXTRAS}
              onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
            />
          )}

          {activeTab === 'revision' && (
            <RevisionCentre
              units={UNITS}
              mode={subview === 'bookmarks' ? 'bookmarks' : subview === 'flashcards' ? 'flashcards' : 'revision'}
              revisedTopics={revisedTopics}
              bookmarks={bookmarks}
              recentTopics={recentTopics}
              flashcardRatings={flashcardRatings}
              onRateFlashcard={(id, r) =>
                setFlashcardRatings((prev) => ({ ...prev, [id]: r }))
              }
              onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
            />
          )}
          </Suspense>
        </main>
      </div>

      {searchOpen && (
        <Suspense fallback={null}>
          <CommandSearch
            units={UNITS}
            unitExtras={UNIT_EXTRAS}
            isOpen={searchOpen}
            onOpen={() => setSearchOpen(true)}
            onClose={() => setSearchOpen(false)}
            onSelectResult={handleSearchSelect}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
