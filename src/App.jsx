import React, { useState, useEffect, useMemo } from 'react';
import { UNITS } from './data';
import { UNIT_EXTRAS } from './data/quizAndSpecs';
import { TopNav } from './components/Layout/TopNav';
import { ChapterSidebar } from './components/Layout/ChapterSidebar';
import { CommandSearch } from './components/Layout/CommandSearch';
import { Dashboard } from './components/Dashboard/Dashboard';
import { SyllabusPage } from './components/Dashboard/SyllabusPage';
import { UnitOverviewPage } from './components/Unit/UnitOverviewPage';
import { TopicPage } from './components/Topic/TopicPage';
import { ExploreWorkspace } from './components/Workspaces/ExploreWorkspace';
import { RevisionCentre } from './components/Workspaces/RevisionCentre';
import { ExamCentre } from './components/Workspaces/ExamCentre';
import { PointerAccordion } from './components/Interactive/PointerAccordion';

const STORAGE_REVISED_KEY = 'zoo_b050502t_revised_topics_v1';
const STORAGE_DARK_KEY = 'zoo_b050502t_dark_mode_v1';
const STORAGE_BOOKMARKS_KEY = 'zoo_atlas_bookmarks_v1';
const STORAGE_RECENT_KEY = 'zoo_atlas_recent_v1';
const STORAGE_FC_RATINGS_KEY = 'zoo_atlas_fc_ratings_v1';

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
  return {
    tab: 'learn',
    subview: 'unit',
    unitId: validUnit,
    topicId: second || null,
    sectionId: third || null,
  };
}

export function App() {
  const initial = parseHashRoute();
  const [activeTab, setActiveTab] = useState(initial.tab);
  const [subview, setSubview] = useState(initial.subview);
  const [activeUnitId, setActiveUnitId] = useState(initial.unitId);
  const [activeTopicId, setActiveTopicId] = useState(initial.topicId);
  const [activeSectionId, setActiveSectionId] = useState(initial.sectionId);
  const [fullChapterMode, setFullChapterMode] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [chapterDrawerOpen, setChapterDrawerOpen] = useState(false);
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
      setActiveTab(r.tab);
      setSubview(r.subview);
      setActiveUnitId(r.unitId);
      setActiveTopicId(r.topicId);
      setActiveSectionId(r.sectionId);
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
      return [{ unitId, topicId, unitNumber: u.number, title: t.title }, ...filtered].slice(0, 6);
    });
  };

  const selectPrimaryTab = (tabId) => {
    setActiveTab(tabId);
    setActiveTopicId(null);
    setActiveSectionId(null);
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
    setFocusMode(false);
    window.location.hash = '#/study-units';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateUnit = (unitId, topicId = null, sectionId = null) => {
    setActiveTab('learn');
    setSubview('unit');
    setActiveUnitId(unitId);
    setActiveTopicId(topicId);
    setActiveSectionId(sectionId);
    setFullChapterMode(false);
    if (topicId) recordRecent(unitId, topicId);
    const parts = [unitId];
    if (topicId) parts.push(topicId);
    if (sectionId) parts.push(sectionId);
    window.location.hash = `#/${parts.join('/')}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const toggleRevised = (topicId) => {
    setRevisedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const toggleBookmark = (topicId) => {
    setBookmarks((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const getVisualsForTopic = (unit, topicId) => {
    const cfg = TOPIC_VISUAL_IDS[topicId];
    if (!cfg) return {};
    return {
      diagrams: (unit.diagrams || []).filter((d) => cfg.diagrams?.includes(d.id)),
      sims: (unit.simulations || []).filter((s) => cfg.sims?.includes(s.id)),
      walkthroughs: (unit.walkthroughs || []).filter((w) => cfg.walkthroughs?.includes(w.id)),
      mindMaps: (unit.mindMaps || []).filter((m) => cfg.mindMaps?.includes(m.id)),
      tables: (unit.comparativeTables || []).filter((t) => cfg.tables?.includes(t.id)),
      snakeKey: cfg.snakeKey,
      dentalExplorer: cfg.dentalExplorer,
      aorticExplorer: cfg.aorticExplorer,
      brainViewer: cfg.brainViewer,
    };
  };

  const inChapterContext = activeTab === 'learn' && subview === 'unit';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--za-bg)] text-[var(--za-text)]">
      <TopNav
        activeTab={activeTab}
        onSelectTab={selectPrimaryTab}
        onOpenSearch={() => setSearchOpen(true)}
        completedCount={completedTopics}
        totalCount={totalTopics}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onPrint={() => window.print()}
        showFocusToggle={inChapterContext && Boolean(activeTopic || activeSectionEntry)}
        focusMode={focusMode}
        onToggleFocusMode={() => setFocusMode((f) => !f)}
        showChapterDrawerBtn={inChapterContext && !focusMode}
        onToggleChapterDrawer={() => setChapterDrawerOpen((o) => !o)}
      />

      <div className="flex-1 flex min-w-0 max-w-[1440px] w-full mx-auto">
        {inChapterContext && !focusMode && (
          <ChapterSidebar
            unit={activeUnit}
            activeTopicId={activeTopicId}
            activeSectionId={activeSectionId}
            revisedTopics={revisedTopics}
            onBackToSyllabus={openSyllabus}
            onSelectUnitOverview={(uId) => navigateUnit(uId)}
            onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
            onSelectSection={(uId, tId, sId) => navigateUnit(uId, tId, sId)}
            mobileOpen={chapterDrawerOpen}
            onCloseMobile={() => setChapterDrawerOpen(false)}
          />
        )}

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-7">
          {activeTab === 'learn' && subview === 'home' && (
            <Dashboard
              units={UNITS}
              revisedTopics={revisedTopics}
              recentTopics={recentTopics}
              onSelectUnit={(uId) => navigateUnit(uId)}
              onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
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

          {inChapterContext && !fullChapterMode && activeSectionEntry && (
            <TopicPage
              unit={activeUnit}
              topic={activeSectionEntry.topic}
              activeSection={activeSectionEntry.section}
              conceptNumber={activeSectionIndex + 1}
              visuals={getVisualsForTopic(activeUnit, activeSectionEntry.topic.id)}
              unitExtras={unitExtras}
              isRevised={Boolean(revisedTopics[activeSectionEntry.topic.id])}
              isBookmarked={Boolean(bookmarks[activeSectionEntry.topic.id])}
              onToggleRevised={() => toggleRevised(activeSectionEntry.topic.id)}
              onToggleBookmark={() => toggleBookmark(activeSectionEntry.topic.id)}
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

          {inChapterContext && !fullChapterMode && !activeSectionEntry && activeTopic && (
            <TopicPage
              unit={activeUnit}
              topic={activeTopic}
              conceptNumber={activeTopicIndex + 1}
              visuals={getVisualsForTopic(activeUnit, activeTopic.id)}
              unitExtras={unitExtras}
              isRevised={Boolean(revisedTopics[activeTopic.id])}
              isBookmarked={Boolean(bookmarks[activeTopic.id])}
              onToggleRevised={() => toggleRevised(activeTopic.id)}
              onToggleBookmark={() => toggleBookmark(activeTopic.id)}
              onFullChapterPrint={() => setFullChapterMode(true)}
              hasPrev={activeTopicIndex > 0}
              hasNext={activeTopicIndex < (activeUnit.topics?.length || 0) - 1}
              prevLabel="Previous concept"
              nextLabel="Next concept"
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

          {inChapterContext && !fullChapterMode && !activeSectionEntry && !activeTopic && (
            <UnitOverviewPage
              unit={activeUnit}
              unitExtras={unitExtras}
              revisedTopics={revisedTopics}
              onToggleRevised={toggleRevised}
              onSelectTopic={(uId, tId) => navigateUnit(uId, tId)}
              onSelectSection={(uId, tId, sId) => navigateUnit(uId, tId, sId)}
            />
          )}

          {activeTab === 'explore' && (
            <ExploreWorkspace key={subview} units={UNITS} initialSubTab={subview} />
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
        </main>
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
