import React, { useState, useMemo } from 'react';
import { Microscope, Eye, PlayCircle, Compass, ArrowLeft } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { InteractiveDiagram } from '../Interactive/InteractiveDiagram';
import { InteractiveSimulation } from '../Interactive/InteractiveSimulation';
import { StepWalkthrough } from '../Interactive/StepWalkthrough';
import { SnakeIdentificationKey } from '../Interactive/SnakeIdentificationKey';
import { DentalFormulaExplorer } from '../Interactive/DentalFormulaExplorer';
import { AorticArchesExplorer } from '../Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from '../Interactive/BrainComparisonViewer';

const SYSTEM_BY_UNIT = {
  1: 'Chordate Origins & Hemichordata',
  2: 'Protochordates',
  3: 'Vertebrate Diversity',
  4: 'Integument & Skeletal',
  5: 'Digestive System',
  6: 'Respiratory System',
  7: 'Circulatory & Urinogenital',
  8: 'Nervous System',
};

export function VisualLab({ units }) {
  const [unitFilter, setUnitFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [activeResource, setActiveResource] = useState(null);

  const resources = useMemo(() => {
    const list = [];
    for (const u of units) {
      const system = SYSTEM_BY_UNIT[u.number] || u.shortTitle;
      for (const d of u.diagrams || []) {
        list.push({
          id: `diag-${u.id}-${d.id}`,
          type: 'Diagram',
          unitId: u.id,
          unitNumber: u.number,
          system,
          title: d.title,
          subtitle: d.subtitle || `${d.hotspots?.length || 0} interactive pins`,
          thumbnail: d.imageUrl || null,
          payload: d,
        });
      }
      for (const s of u.simulations || []) {
        list.push({
          id: `sim-${u.id}-${s.id}`,
          type: 'Simulation',
          unitId: u.id,
          unitNumber: u.number,
          system,
          title: s.title,
          subtitle: s.description || 'Interactive virtual biology lab',
          payload: s,
        });
      }
      for (const w of u.walkthroughs || []) {
        list.push({
          id: `wt-${u.id}-${w.id}`,
          type: 'Walkthrough',
          unitId: u.id,
          unitNumber: u.number,
          system,
          title: w.title,
          subtitle: w.subtitle || `${w.steps?.length || 0} interactive stages`,
          payload: w,
        });
      }
      if (u.hasSnakeKey) {
        list.push({
          id: 'exp-snake-key',
          type: 'Explorer',
          unitId: u.id,
          unitNumber: u.number,
          system,
          title: 'Interactive Snake Identification Key',
          subtitle: 'Dichotomous morphological key (poisonous vs. non-poisonous)',
          explorerKey: 'snake',
        });
      }
      if (u.hasDentalExplorer) {
        list.push({
          id: 'exp-dental',
          type: 'Explorer',
          unitId: u.id,
          unitNumber: u.number,
          system,
          title: 'Mammalian Dental Formula Explorer',
          subtitle: 'Interactive dental formula calculator (Rabbit, Human, Dog, Horse, Elephant)',
          explorerKey: 'dental',
        });
      }
      if (u.hasAorticExplorer) {
        list.push({
          id: 'exp-aortic',
          type: 'Explorer',
          unitId: u.id,
          unitNumber: u.number,
          system,
          title: 'Evolution of Aortic Arches Explorer',
          subtitle: 'Class-by-class fate of the 6 primitive aortic arches',
          explorerKey: 'aortic',
        });
      }
      if (u.hasBrainViewer) {
        list.push({
          id: 'exp-brain',
          type: 'Explorer',
          unitId: u.id,
          unitNumber: u.number,
          system,
          title: 'Side-by-Side Vertebrate Brain Comparator',
          subtitle: 'Compare dorsal brain regions across Fish, Frog, Lizard, Bird & Mammal',
          explorerKey: 'brain',
        });
      }
    }
    return list;
  }, [units]);

  const filtered = useMemo(
    () =>
      resources.filter((r) => {
        if (unitFilter !== 'all' && r.unitId !== unitFilter) return false;
        if (typeFilter !== 'all' && r.type !== typeFilter) return false;
        return true;
      }),
    [resources, unitFilter, typeFilter]
  );

  if (activeResource) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setActiveResource(null)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Visual Laboratory ({resources.length} resources)
        </button>

        {activeResource.type === 'Diagram' && (
          <InteractiveDiagram diagrams={[activeResource.payload]} />
        )}
        {activeResource.type === 'Simulation' && (
          <InteractiveSimulation simulations={[activeResource.payload]} />
        )}
        {activeResource.type === 'Walkthrough' && (
          <StepWalkthrough walkthrough={activeResource.payload} />
        )}
        {activeResource.explorerKey === 'snake' && <SnakeIdentificationKey />}
        {activeResource.explorerKey === 'dental' && <DentalFormulaExplorer />}
        {activeResource.explorerKey === 'aortic' && <AorticArchesExplorer />}
        {activeResource.explorerKey === 'brain' && <BrainComparisonViewer />}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
          Zoology Atlas · Interactive Workspace
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#203B35] dark:text-white">
          Visual Laboratory
        </h1>
        <p className="text-sm text-[#657C72] dark:text-[#9DB3A8]">
          {resources.length} anatomical diagrams, virtual biology labs, step-by-step walkthroughs, and interactive explorers.
        </p>
      </header>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-4 flex flex-wrap items-center gap-3">
        <select
          value={unitFilter}
          onChange={(e) => setUnitFilter(e.target.value)}
          aria-label="Filter by unit"
          className="rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5] dark:bg-[#162B24] px-3 py-1.5 text-xs font-semibold text-[#203B35] dark:text-[#E6EFEA]"
        >
          <option value="all">All 8 Units / Organ Systems</option>
          {units.map((u) => (
            <option key={u.id} value={u.id}>
              Unit {u.number}: {u.shortTitle}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-1.5">
          {['all', 'Diagram', 'Simulation', 'Walkthrough', 'Explorer'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                typeFilter === t
                  ? 'bg-[#123E33] text-white border-[#123E33]'
                  : 'bg-[#F5F7F5] dark:bg-[#162B24] text-[#657C72] dark:text-[#9DB3A8] border-[#E0E7E1] dark:border-[#20382F]'
              }`}
            >
              {t === 'all' ? 'All Types' : `${t}s`}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((res) => {
          const Icon =
            res.type === 'Diagram'
              ? Eye
              : res.type === 'Simulation'
              ? Microscope
              : res.type === 'Walkthrough'
              ? PlayCircle
              : Compass;

          return (
            <div
              key={res.id}
              className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 flex flex-col justify-between gap-4 hover:border-[#40976D] transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#D8EDB9]/70 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9]">
                    Unit {res.unitNumber} · {res.type}
                  </span>
                  <Icon className="w-4 h-4 text-[#40976D]" />
                </div>

                {res.thumbnail && (
                  <div className="rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-white p-2 h-28 flex items-center justify-center overflow-hidden">
                    <img
                      src={res.thumbnail}
                      alt={res.title}
                      className="max-h-full w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                )}

                <div>
                  <h3 className="font-heading text-sm font-bold text-[#203B35] dark:text-white leading-snug">
                    <FormattedText text={res.title} />
                  </h3>
                  <p className="text-xs text-[#657C72] dark:text-[#9DB3A8] mt-1 line-clamp-2">
                    <FormattedText text={res.subtitle} />
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveResource(res)}
                className="w-full py-2 rounded-xl text-xs font-bold bg-[#123E33] text-white hover:bg-[#185243] transition-colors cursor-pointer"
              >
                Launch {res.type} →
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default VisualLab;
