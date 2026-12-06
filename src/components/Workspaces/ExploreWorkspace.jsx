import React, { lazy, Suspense, useState, useMemo } from 'react';
import {
  Eye,
  Microscope,
  Network,
  Table2,
  Search,
  Bookmark,
  Clock,
  ArrowRight,
  GitBranch,
  Layers,
} from 'lucide-react';
import { InteractiveDiagram } from '../Interactive/InteractiveDiagram';
import { InteractiveSimulation } from '../Interactive/InteractiveSimulation';
import { StepWalkthrough } from '../Interactive/StepWalkthrough';
import { SnakeIdentificationKey } from '../Interactive/SnakeIdentificationKey';
import { DentalFormulaExplorer } from '../Interactive/DentalFormulaExplorer';
import { AorticArchesExplorer } from '../Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from '../Interactive/BrainComparisonViewer';
import { MindMapWorkspace } from './MindMapWorkspace';
import { ComparisonWorkspace } from './ComparisonWorkspace';
import { ClassificationExplorer } from '../Explore/ClassificationExplorer';
import { FormattedText } from '../common/FormattedText';
import { TOPIC_MAPPINGS } from '../../data/conceptMap';
import scientificIllustrations from '../../data/scientificIllustrations.json' with { type: 'json' };

const InteractiveModelLibrary = lazy(() => import('./InteractiveModelLibrary'));

const SUB_TABS = [
  { id: 'anatomy', label: 'Anatomy & Diagrams', icon: Eye },
  { id: 'simulations', label: 'Simulations & Explorers', icon: Microscope },
  { id: 'models', label: 'Interactive Models', icon: Layers },
  { id: 'mind-maps', label: 'Mind Maps', icon: Network },
  { id: 'comparisons', label: 'Comparative Anatomy', icon: Table2 },
  { id: 'classification', label: 'Classification Tree', icon: GitBranch },
];

function findRelatedTopic(units, diagramId) {
  for (const [topicId, cfg] of Object.entries(TOPIC_MAPPINGS)) {
    if (cfg.diagrams?.includes(diagramId)) {
      for (const u of units) {
        const t = (u.topics || []).find((x) => x.id === topicId);
        if (t) return { unit: u, topic: t };
      }
    }
  }
  return null;
}

export function ExploreWorkspace({
  units,
  initialSubTab = 'anatomy',
  initialModelId = null,
  savedDiagrams = {},
  recentDiagrams = [],
  onToggleSaveDiagram,
  onViewDiagram,
  onSelectTopic,
}) {
  const [subTab, setSubTab] = useState(initialSubTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState('all');
  const [onlySaved, setOnlySaved] = useState(false);

  const allDiagrams = useMemo(() => {
    const base = units.flatMap((u) =>
      (u.diagrams || []).map((d) => ({
        ...d,
        unitId: u.id,
        unitNumber: u.number,
        unitTitle: u.shortTitle,
        related: findRelatedTopic(units, d.id),
      }))
    );
    const seenIds = new Set(base.map((d) => d.id));
    for (const ill of scientificIllustrations) {
      if (seenIds.has(ill.id)) continue;
      const u = units.find((x) => x.id === ill.unitId);
      base.push({
        ...ill,
        imageUrl: ill.localImagePath,
        unitNumber: u?.number || Number(ill.unitId.replace('unit-', '')),
        unitTitle: u?.shortTitle || ill.unitId,
        related: findRelatedTopic(units, ill.id),
      });
    }
    return base;
  }, [units]);

  const filteredDiagrams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allDiagrams.filter((d) => {
      if (unitFilter !== 'all' && d.unitId !== unitFilter) return false;
      if (onlySaved && !savedDiagrams[d.id]) return false;
      if (q) {
        const match =
          d.title.toLowerCase().includes(q) ||
          (d.tabLabel || '').toLowerCase().includes(q) ||
          (d.hotspots || []).some((h) => h.structure.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }, [allDiagrams, unitFilter, onlySaved, savedDiagrams, searchQuery]);

  const [selectedDiagramId, setSelectedDiagramId] = useState(
    () => allDiagrams[0]?.id || null
  );

  const activeDiagram =
    filteredDiagrams.find((d) => d.id === selectedDiagramId) ||
    filteredDiagrams[0] ||
    null;

  const allLabs = useMemo(() => {
    const list = [];
    for (const u of units) {
      for (const s of u.simulations || []) {
        list.push({ id: s.id, kind: 'sim', unitNumber: u.number, title: s.title, payload: s });
      }
      for (const w of u.walkthroughs || []) {
        list.push({ id: w.id, kind: 'walkthrough', unitNumber: u.number, title: w.title, payload: w });
      }
      if (u.hasSnakeKey) {
        list.push({ id: 'exp-snake', kind: 'snake', unitNumber: u.number, title: 'Snake Identification Key' });
      }
      if (u.hasDentalExplorer) {
        list.push({ id: 'exp-dental', kind: 'dental', unitNumber: u.number, title: 'Mammalian Dental Formula Explorer' });
      }
      if (u.hasAorticExplorer) {
        list.push({ id: 'exp-aortic', kind: 'aortic', unitNumber: u.number, title: 'Evolution of Aortic Arches Explorer' });
      }
      if (u.hasBrainViewer) {
        list.push({ id: 'exp-brain', kind: 'brain', unitNumber: u.number, title: 'Side-by-Side Vertebrate Brain Comparator' });
      }
    }
    return list;
  }, [units]);
  const [selectedLabIdx, setSelectedLabIdx] = useState(0);
  const activeLab = allLabs[selectedLabIdx] || allLabs[0];

  const savedCount = Object.values(savedDiagrams).filter(Boolean).length;

  return (
    <div className="space-y-6 pb-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--za-border)] pb-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#40976D]">
            Zoology Atlas · Scientific Laboratory
          </div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--za-text)] mt-0.5">
            Explore Anatomy &amp; Systems
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SUB_TABS.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSubTab(t.id);
                  if (t.id === 'models' && !window.location.hash.startsWith('#/interactive-models')) {
                    window.location.hash = '#/interactive-models';
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#123E33] text-white border-[#123E33]'
                    : 'bg-[var(--za-card)] text-[var(--za-muted)] border-[var(--za-border)] hover:border-[#40976D] hover:text-[var(--za-text)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* 1. Searchable Scientific Atlas */}
      {subTab === 'anatomy' && (
        <div className="space-y-4">
          {/* Atlas Filter Bar */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="w-4 h-4 text-[var(--za-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search specimens or structures..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] text-xs text-[var(--za-text)] focus:outline-none focus:border-[#40976D]"
              />
            </div>

            <select
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              aria-label="Filter specimens by unit"
              className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] px-3 py-2 text-xs font-semibold text-[var(--za-text)]"
            >
              <option value="all">All Units ({allDiagrams.length})</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  Unit {u.number}: {u.shortTitle}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setOnlySaved((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                onlySaved
                  ? 'bg-[#D8EDB9] border-[#40976D] text-[#123E33]'
                  : 'bg-[var(--za-card)] border-[var(--za-border)] text-[var(--za-text)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              Saved ({savedCount})
            </button>

            {recentDiagrams.length > 0 && (
              <div className="hidden xl:flex items-center gap-1.5 text-xs text-[var(--za-muted)] ml-auto">
                <Clock className="w-3.5 h-3.5" />
                <span>Recent:</span>
                {recentDiagrams.slice(0, 2).map((rd) => (
                  <button
                    key={rd.id}
                    type="button"
                    onClick={() => setSelectedDiagramId(rd.id)}
                    className="px-2 py-1 rounded-lg bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9] font-medium hover:underline cursor-pointer"
                  >
                    <FormattedText text={rd.label} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Specimen Catalogue with Thumbnails */}
            <div className="lg:col-span-4 rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-3 max-h-[640px] overflow-y-auto space-y-1.5">
              <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--za-muted)]">
                Anatomy Catalogue ({filteredDiagrams.length})
              </div>
              {filteredDiagrams.length === 0 ? (
                <div className="p-4 text-xs text-[var(--za-muted)]">
                  No specimens match your filter.
                </div>
              ) : (
                filteredDiagrams.map((d) => {
                  const active = activeDiagram?.id === d.id;
                  return (
                    <button
                      key={`${d.unitNumber}-${d.id}`}
                      type="button"
                      onClick={() => setSelectedDiagramId(d.id)}
                      className={`w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#123E33] text-white'
                          : 'hover:bg-[var(--za-bg)] text-[var(--za-text)]'
                      }`}
                    >
                      {d.imageUrl ? (
                        <img
                          src={d.imageUrl}
                          alt={d.tabLabel || d.title}
                          className="w-12 h-10 rounded-lg object-contain bg-white border border-[var(--za-border)] shrink-0 p-0.5"
                        />
                      ) : (
                        <div className="w-12 h-10 rounded-lg bg-[var(--za-sage)] text-[#123E33] flex items-center justify-center shrink-0">
                          <Eye className="w-4 h-4" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-[10px] font-bold uppercase ${
                            active ? 'text-[#D8EDB9]' : 'text-[#40976D]'
                          }`}
                        >
                          Unit {String(d.unitNumber).padStart(2, '0')} · {d.hotspots?.length || 0} pins
                        </div>
                        <div className="text-xs font-semibold leading-snug truncate">
                          <FormattedText text={d.tabLabel || d.title} />
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Large Scientific Visualization Canvas + Related Concept Link */}
            <div className="lg:col-span-8 space-y-3">
              {activeDiagram && (
                <>
                  <InteractiveDiagram
                    diagrams={[activeDiagram]}
                    savedDiagrams={savedDiagrams}
                    onToggleSave={onToggleSaveDiagram}
                    onView={onViewDiagram}
                  />
                  {activeDiagram.related && onSelectTopic && (
                    <div className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--za-muted)]">
                        Related Concept:{' '}
                        <strong className="text-[var(--za-text)]">
                          <FormattedText text={activeDiagram.related.topic.title} />
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectTopic(
                            activeDiagram.related.unit.id,
                            activeDiagram.related.topic.id
                          )
                        }
                        className="font-bold text-[#40976D] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        Study concept <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. Single-Model Simulations & Explorers */}
      {subTab === 'simulations' && activeLab && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-3 rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-3 max-h-[600px] overflow-y-auto space-y-1">
            <div className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--za-muted)]">
              Interactive Labs ({allLabs.length})
            </div>
            {allLabs.map((lab, idx) => {
              const active = idx === selectedLabIdx;
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => setSelectedLabIdx(idx)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#123E33] text-white font-semibold'
                      : 'text-[var(--za-text)] hover:bg-[var(--za-bg)]'
                  }`}
                >
                  <div className={`text-[10px] font-bold uppercase ${active ? 'text-[#D8EDB9]' : 'text-[#40976D]'}`}>
                    Unit {String(lab.unitNumber).padStart(2, '0')}
                  </div>
                  <div className="leading-snug mt-0.5">
                    <FormattedText text={lab.title} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-9">
            {activeLab.kind === 'sim' && (
              <InteractiveSimulation simulations={[activeLab.payload]} />
            )}
            {activeLab.kind === 'walkthrough' && (
              <StepWalkthrough walkthrough={activeLab.payload} />
            )}
            {activeLab.kind === 'snake' && <SnakeIdentificationKey />}
            {activeLab.kind === 'dental' && <DentalFormulaExplorer />}
            {activeLab.kind === 'aortic' && <AorticArchesExplorer />}
            {activeLab.kind === 'brain' && <BrainComparisonViewer />}
          </div>
        </div>
      )}

      {subTab === 'mind-maps' && <MindMapWorkspace units={units} />}
      {subTab === 'models' && (
        <Suspense fallback={<div role="status" className="p-6 text-sm text-[var(--za-muted)]">Loading interactive models…</div>}>
          <InteractiveModelLibrary
            units={units}
            onSelectTopic={onSelectTopic}
            initialModelId={initialModelId}
          />
        </Suspense>
      )}
      {subTab === 'comparisons' && <ComparisonWorkspace units={units} />}
      {subTab === 'classification' && <ClassificationExplorer />}
    </div>
  );
}

export default ExploreWorkspace;
