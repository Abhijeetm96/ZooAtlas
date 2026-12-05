import React, { useState, useMemo } from 'react';
import { Eye, Microscope, Network, Table2 } from 'lucide-react';
import { InteractiveDiagram } from '../Interactive/InteractiveDiagram';
import { InteractiveSimulation } from '../Interactive/InteractiveSimulation';
import { StepWalkthrough } from '../Interactive/StepWalkthrough';
import { SnakeIdentificationKey } from '../Interactive/SnakeIdentificationKey';
import { DentalFormulaExplorer } from '../Interactive/DentalFormulaExplorer';
import { AorticArchesExplorer } from '../Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from '../Interactive/BrainComparisonViewer';
import { MindMapWorkspace } from './MindMapWorkspace';
import { ComparisonWorkspace } from './ComparisonWorkspace';
import { FormattedText } from '../common/FormattedText';

const SUB_TABS = [
  { id: 'anatomy', label: 'Anatomy & Diagrams', icon: Eye },
  { id: 'simulations', label: 'Simulations & Explorers', icon: Microscope },
  { id: 'mind-maps', label: 'Mind Maps', icon: Network },
  { id: 'comparisons', label: 'Comparative Anatomy', icon: Table2 },
];

export function ExploreWorkspace({ units, initialSubTab = 'anatomy' }) {
  const [subTab, setSubTab] = useState(initialSubTab);

  // Flatten all diagrams so student focuses on 1 diagram at a time
  const allDiagrams = useMemo(
    () =>
      units.flatMap((u) =>
        (u.diagrams || []).map((d) => ({
          ...d,
          unitNumber: u.number,
          unitTitle: u.shortTitle,
        }))
      ),
    [units]
  );
  const [selectedDiagramIdx, setSelectedDiagramIdx] = useState(0);

  // Flatten all simulations, walkthroughs & explorers so student focuses on 1 model at a time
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

  const activeDiagram = allDiagrams[selectedDiagramIdx] || allDiagrams[0];
  const activeLab = allLabs[selectedLabIdx] || allLabs[0];

  return (
    <div className="space-y-6 pb-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--za-border)] pb-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#40976D]">
            Zoology Atlas · Visual Laboratory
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
                onClick={() => setSubTab(t.id)}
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

      {/* 1. Anatomy-First Single-Model Diagram Workspace */}
      {subTab === 'anatomy' && activeDiagram && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-3 rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-3 max-h-[600px] overflow-y-auto space-y-1">
            <div className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--za-muted)]">
              Specimens ({allDiagrams.length})
            </div>
            {allDiagrams.map((d, idx) => {
              const active = idx === selectedDiagramIdx;
              return (
                <button
                  key={`${d.unitNumber}-${d.id}`}
                  type="button"
                  onClick={() => setSelectedDiagramIdx(idx)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#123E33] text-white font-semibold'
                      : 'text-[var(--za-text)] hover:bg-[var(--za-bg)]'
                  }`}
                >
                  <div className={`text-[10px] font-bold uppercase ${active ? 'text-[#D8EDB9]' : 'text-[#40976D]'}`}>
                    Unit {String(d.unitNumber).padStart(2, '0')}
                  </div>
                  <div className="leading-snug mt-0.5">
                    <FormattedText text={d.tabLabel || d.title} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-9">
            <InteractiveDiagram diagrams={[activeDiagram]} />
          </div>
        </div>
      )}

      {/* 2. Single-Model Simulations & Explorers Workspace */}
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

      {/* 3. Mind Maps */}
      {subTab === 'mind-maps' && <MindMapWorkspace units={units} />}

      {/* 4. Comparative Anatomy */}
      {subTab === 'comparisons' && <ComparisonWorkspace units={units} />}
    </div>
  );
}

export default ExploreWorkspace;
