import React, { useEffect, useState } from 'react';
import { InteractiveDiagram } from './InteractiveDiagram';
import scientificIllustrations from '../../data/scientificIllustrations.json' with { type: 'json' };

const ILLUSTRATIONS_BY_ID = new Map(
  scientificIllustrations.map((illustration) => [illustration.id, illustration])
);

function getStageFigure(stage, units) {
  if (stage.figureId) return ILLUSTRATIONS_BY_ID.get(stage.figureId) || null;
  if (!stage.diagramId) return null;
  return units.flatMap((unit) => unit.diagrams || []).find((diagram) => diagram.id === stage.diagramId) || null;
}

export function AnatomicalOverlayViewer({ figure, ...viewerProps }) {
  if (!figure) return null;
  return <InteractiveDiagram diagrams={[figure]} {...viewerProps} />;
}

function AnatomyModel({ model }) {
  const [visibleSystems, setVisibleSystems] = useState(() => model.systems.map((system) => system.id));
  const firstSystem = model.systems[0];
  const [selectedStructure, setSelectedStructure] = useState(
    firstSystem?.structures[0] ? { ...firstSystem.structures[0], systemId: firstSystem.id } : null
  );
  const toggleSystem = (systemId) => {
    const willHide = visibleSystems.includes(systemId);
    const nextSystems = willHide
      ? visibleSystems.filter((id) => id !== systemId)
      : [...visibleSystems, systemId];
    setVisibleSystems(nextSystems);
    if (willHide && selectedStructure?.systemId === systemId) {
      const nextSystem = model.systems.find((system) => nextSystems.includes(system.id));
      setSelectedStructure(
        nextSystem?.structures[0] ? { ...nextSystem.structures[0], systemId: nextSystem.id } : null
      );
    }
  };

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-4">
        <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--za-muted)]">Filter structure groups</h3>
        <p className="mt-1 text-xs text-[var(--za-muted)]">
          Select a group to focus the structure guide; this does not alter the source illustration above.
        </p>
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Filter anatomical systems">
          {model.systems.map((system) => {
            const active = visibleSystems.includes(system.id);
            return (
              <button
                key={system.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSystem(system.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${active ? 'bg-[var(--za-card)]' : 'opacity-55'} border-[var(--za-border)]`}
                style={{ borderLeft: `4px solid ${system.color}` }}
              >
                {system.label}
              </button>
            );
          })}
        </div>
      </section>
      <div className="space-y-3">
        {model.systems.filter((system) => visibleSystems.includes(system.id)).map((system) => (
          <section key={system.id} className="rounded-xl border border-[var(--za-border)] p-3">
            <h4 className="mb-2 text-xs font-bold" style={{ color: system.color }}>{system.label}</h4>
            <div className="flex flex-wrap gap-1.5">
              {system.structures.map((structure) => (
                <button
                  key={structure.id}
                  type="button"
                  aria-pressed={selectedStructure?.id === structure.id}
                  onClick={() => setSelectedStructure({ ...structure, systemId: system.id })}
                  className={`rounded-lg px-2.5 py-1.5 text-xs ${selectedStructure?.id === structure.id ? 'bg-[#123E33] text-white' : 'bg-[var(--za-bg)] text-[var(--za-text)]'}`}
                >
                  {structure.label}
                </button>
              ))}
            </div>
          </section>
        ))}
        {selectedStructure && (
          <div className="rounded-xl bg-[#e6f4ea] p-3 dark:bg-[#123e33]" aria-live="polite">
            <h4 className="text-sm font-bold">{selectedStructure.label}</h4>
            <p className="mt-1 text-xs leading-relaxed">{selectedStructure.detail}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function DevelopmentalStageViewer({ model, stageIndex, units = [] }) {
  const stage = model.stages[stageIndex];
  const figure = getStageFigure(stage, units);
  const isRawLessonDiagram = Boolean(stage.diagramId && !stage.figureId);

  return (
    <div className="space-y-3">
      {figure ? (
        <InteractiveDiagram
          diagrams={[figure]}
          preferRawDiagram={isRawLessonDiagram}
          initialSelectedHotspotId={stage.hotspotId}
          initialSelectedKeyNumber={stage.hotspotNumber}
        />
      ) : (
        <div role="status" className="rounded-2xl border border-dashed border-[var(--za-border)] bg-[var(--za-bg)] p-6 text-center">
          <p className="text-sm font-bold text-[var(--za-text)]">Verified stage illustration pending</p>
          <p className="mt-1 text-xs text-[var(--za-muted)]">
            No substitute anatomy is shown for this stage until a relevant figure is verified.
          </p>
        </div>
      )}
      <div className="rounded-xl border border-[var(--za-border)] p-4" aria-live="polite">
        <h4 className="font-heading text-base font-bold">{stage.title}</h4>
        <p className="mt-1 text-sm leading-relaxed">{stage.detail}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {stage.features.map((feature) => (
            <li key={feature} className="rounded-full bg-[var(--za-bg)] px-3 py-1 text-xs">{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TimelineModel({ model, units }) {
  const [stageIndex, setStageIndex] = useState(0);
  return (
    <div className="space-y-4">
      <DevelopmentalStageViewer model={model} stageIndex={stageIndex} units={units} />
      <label className="block text-xs font-semibold">
        Stage {stageIndex + 1} of {model.stages.length}
        <input
          type="range"
          min="0"
          max={model.stages.length - 1}
          value={stageIndex}
          onChange={(event) => setStageIndex(Number(event.target.value))}
          className="mt-2 block w-full accent-[#16734b]"
          aria-label={`Select ${model.title} stage`}
        />
      </label>
      <div className="grid gap-2 sm:grid-cols-3">
        {model.stages.map((item, index) => (
          <button
            type="button"
            key={item.title}
            aria-pressed={index === stageIndex}
            onClick={() => setStageIndex(index)}
            className={`rounded-xl border p-3 text-left text-xs ${index === stageIndex ? 'border-[#16734b] bg-[#e6f4ea] dark:bg-[#123e33]' : 'border-[var(--za-border)]'}`}
          >
            <span className="font-bold">{index + 1}. {item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CrossSectionExplorer({ model }) {
  const [sectionIndex, setSectionIndex] = useState(() =>
    Math.max(model.sections.findIndex((section) => section.figureId), 0)
  );
  const section = model.sections[sectionIndex];
  const sectionFigure = section.figureId ? ILLUSTRATIONS_BY_ID.get(section.figureId) : null;
  const selectSection = (index) => {
    setSectionIndex(index);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-bg)] p-3">
        <svg viewBox="0 0 360 70" role="img" aria-label={`${section.title} position on a schematic body axis`} className="mx-auto w-full max-w-lg">
          <path d="M30 35 H330" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          {model.sections.map((item, index) => (
            <g key={item.title}>
              <circle
                cx={30 + item.position * 300}
                cy="35"
                r={index === sectionIndex ? 11 : 6}
                fill={index === sectionIndex ? '#D97706' : '#64748B'}
              />
              <text
                x={30 + item.position * 300}
                y={index % 2 === 0 ? 17 : 64}
                textAnchor="middle"
                fill="#475569"
                fontSize="8"
              >
                {item.title.replace(' region', '')}
              </text>
            </g>
          ))}
          <text x="30" y="54" textAnchor="start" fill="#64748B" fontSize="8">Anterior</text>
          <text x="330" y="54" textAnchor="end" fill="#64748B" fontSize="8">Posterior</text>
        </svg>
        <p className="mt-1 text-center text-xs text-[var(--za-muted)]">
          Selected section position · schematic locator only, not to scale.
        </p>
      </div>
      {sectionFigure ? (
        <InteractiveDiagram diagrams={[sectionFigure]} />
      ) : (
        <div role="status" className="rounded-2xl border border-dashed border-[var(--za-border)] bg-[var(--za-bg)] p-6 text-center">
          <p className="text-sm font-bold text-[var(--za-text)]">Section image pending</p>
          <p className="mt-1 text-xs text-[var(--za-muted)]">
            No corresponding verified specimen or historical image is registered for {section.title.toLowerCase()}.
          </p>
        </div>
      )}
      <label className="block rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-4 text-xs font-semibold">
        Select body level
        <input
          type="range"
          min="0"
          max={model.sections.length - 1}
          value={sectionIndex}
          onChange={(event) => selectSection(Number(event.target.value))}
          className="mt-2 block w-full accent-[#16734b]"
          aria-label="Select a transverse-section body level"
        />
      </label>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {model.sections.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={index === sectionIndex}
              onClick={() => selectSection(index)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold ${index === sectionIndex ? 'bg-[#123E33] text-white' : 'border border-[var(--za-border)]'}`}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-[var(--za-border)] p-4" aria-live="polite">
          <h4 className="font-bold">{section.title}</h4>
          <p className="mt-1 text-sm">{section.detail}</p>
          <h5 className="mt-3 text-xs font-semibold">Reported structures</h5>
          <ul className="mt-2 flex flex-wrap gap-2">
            {section.structures.map((structure) => (
              <li key={structure} className="rounded-full bg-[var(--za-bg)] px-3 py-1 text-xs">
                {structure}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function PhysiologicalPathwayAnimator({ model }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showMainPath, setShowMainPath] = useState(true);
  const [showFoodPath, setShowFoodPath] = useState(true);
  const step = model.steps[stepIndex];
  const isAvian = model.id === 'avian-respiration';
  const markerStops = [58, 155, 250, 347];
  const markerX = markerStops[stepIndex];
  const foodMarkerX = [145, 195, 260, 315][stepIndex];

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setStepIndex((current) => (current + 1) % model.steps.length);
    }, 1800 / speed);
    return () => window.clearInterval(timer);
  }, [isPlaying, model.steps.length, speed]);

  const selectStep = (index) => {
    setStepIndex(Math.max(0, Math.min(model.steps.length - 1, index)));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-bg)] p-3">
        <svg viewBox="0 0 400 170" role="img" aria-label={`${step.title} conceptual flow model`} className="mx-auto w-full max-w-2xl">
          <defs>
            <marker id={`flow-arrow-${model.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 Z" fill="#0F766E" />
            </marker>
          </defs>
          {showMainPath && (
            <path
              d="M58 83 H347"
              fill="none"
              stroke="#0F766E"
              strokeWidth="4"
              strokeDasharray="7 6"
              markerEnd={`url(#flow-arrow-${model.id})`}
            />
          )}
          {(isAvian
            ? [
                { x: 58, label: 'Trachea' },
                { x: 155, label: 'Posterior air sacs' },
                { x: 250, label: 'Parabronchial lungs' },
                { x: 347, label: 'Anterior air sacs' },
              ]
            : [
                { x: 58, label: 'Oral hood' },
                { x: 155, label: 'Pharynx' },
                { x: 250, label: 'Atrium' },
                { x: 347, label: 'Atriopore' },
              ]
          ).map((node) => (
            <g key={node.label}>
              <rect x={node.x - 39} y="57" width="78" height="52" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x={node.x} y="132" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="bold">{node.label}</text>
            </g>
          ))}
          {!isAvian && showFoodPath && (
            <g>
              <path d="M196 113 C220 144 260 144 286 113" fill="none" stroke="#D97706" strokeWidth="3" strokeDasharray="5 4" markerEnd={`url(#flow-arrow-${model.id})`} />
              <text x="226" y="160" textAnchor="middle" fill="#92400E" fontSize="9">food-bearing mucus → intestine</text>
              <circle cx={foodMarkerX} cy="140" r="7" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" className="transition-all duration-500" />
            </g>
          )}
          {showMainPath && (
            <circle cx={markerX} cy="83" r="10" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="3" className="transition-all duration-500" />
          )}
          <text x="15" y="25" fill="#475569" fontSize="10" fontWeight="bold">{isAvian ? 'Single air parcel' : 'Water flow'}</text>
          {!isAvian && showFoodPath && <text x="15" y="42" fill="#92400E" fontSize="10" fontWeight="bold">Food path</text>}
        </svg>
        <p className="text-center text-xs text-[var(--za-muted)]">
          {isAvian
            ? 'Two-cycle instructional model for one air parcel; it does not show simultaneous whole-system airflow.'
            : 'Qualitative pathway model. Marker positions illustrate sequence and are not measured biological quantities.'}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2" aria-label="Pathway animation controls">
        <button type="button" aria-pressed={isPlaying} onClick={() => setIsPlaying((playing) => !playing)} className="rounded-lg border border-[var(--za-border)] px-3 py-1.5 text-xs font-semibold">
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button type="button" onClick={() => { setIsPlaying(false); selectStep(0); }} className="rounded-lg border border-[var(--za-border)] px-3 py-1.5 text-xs font-semibold">
          Restart
        </button>
        <button type="button" onClick={() => selectStep(stepIndex - 1)} className="rounded-lg border border-[var(--za-border)] px-3 py-1.5 text-xs font-semibold">
          Step back
        </button>
        <button type="button" onClick={() => selectStep(stepIndex + 1)} className="rounded-lg border border-[var(--za-border)] px-3 py-1.5 text-xs font-semibold">
          Step forward
        </button>
        <label className="flex items-center gap-2 text-xs font-semibold">
          Speed
          <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))} className="rounded-lg border border-[var(--za-border)] bg-[var(--za-bg)] px-2 py-1.5">
            <option value="0.5">0.5×</option>
            <option value="1">1×</option>
            <option value="1.5">1.5×</option>
            <option value="2">2×</option>
          </select>
        </label>
        <button type="button" aria-pressed={showMainPath} onClick={() => setShowMainPath((visible) => !visible)} className="rounded-lg border border-[var(--za-border)] px-3 py-1.5 text-xs font-semibold">
          {showMainPath ? 'Hide' : 'Show'} {isAvian ? 'airflow' : 'water'} pathway
        </button>
        {!isAvian && (
          <button type="button" aria-pressed={showFoodPath} onClick={() => setShowFoodPath((visible) => !visible)} className="rounded-lg border border-[var(--za-border)] px-3 py-1.5 text-xs font-semibold">
            {showFoodPath ? 'Hide' : 'Show'} food pathway
          </button>
        )}
      </div>
      <label className="block text-xs font-semibold">
        Process step {stepIndex + 1} of {model.steps.length}
        <input
          type="range"
          min="0"
          max={model.steps.length - 1}
          value={stepIndex}
          onChange={(event) => selectStep(Number(event.target.value))}
          className="mt-2 block w-full accent-[#16734b]"
          aria-label={`Select ${model.title} step`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-2" aria-label="Process pathway">
        {model.steps.map((item, index) => (
          <React.Fragment key={item.title}>
            <button
              type="button"
              aria-pressed={index === stepIndex}
              onClick={() => selectStep(index)}
              className={`min-w-24 flex-1 rounded-xl border p-3 text-left text-xs ${index === stepIndex ? 'border-[#16734b] bg-[#e6f4ea] dark:bg-[#123e33]' : 'border-[var(--za-border)]'}`}
            >
              <span className="font-bold">{item.title}</span>
              <span className="mt-1 block text-[var(--za-muted)]">{item.route}</span>
            </button>
            {index < model.steps.length - 1 && <span aria-hidden="true" className="text-[#16734b]">→</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="rounded-xl border border-[var(--za-border)] p-4" aria-live="polite">
        <h4 className="font-heading text-base font-bold">{step.title}</h4>
        <p className="mt-1 text-sm leading-relaxed">{step.detail}</p>
      </div>
    </div>
  );
}

function SnakeFangVisual({ selectedIndex }) {
  const [fangRaised, setFangRaised] = useState(false);
  const specializedIndex = selectedIndex === 1 ? 5 : selectedIndex > 1 ? 1 : -1;

  return (
    <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-bg)] p-3">
      <svg viewBox="0 0 320 160" role="img" aria-label={`${['Aglyphous', 'Opisthoglyphous', 'Proteroglyphous', 'Solenoglyphous'][selectedIndex]} fang placement schematic`} className="mx-auto w-full max-w-lg">
        <path d="M35 55 Q160 105 285 55" fill="none" stroke="#64748B" strokeWidth="12" strokeLinecap="round" />
        {Array.from({ length: 7 }, (_, index) => {
          const x = 58 + index * 34;
          if (index !== specializedIndex) {
            return <path key={index} d={`M${x} 65 L${x} 86`} stroke="#475569" strokeWidth="4" strokeLinecap="round" />;
          }
          if (selectedIndex === 3) {
            return (
              <g key={index} transform={`rotate(${fangRaised ? 0 : 90} ${x} 65)`} className="transition-transform duration-300">
                <path d={`M${x} 65 L${x} 126`} stroke="#DC2626" strokeWidth="9" strokeLinecap="round" />
                <path d={`M${x - 3} 91 L${x + 3} 91`} stroke="#FECACA" strokeWidth="2" />
              </g>
            );
          }
          const length = selectedIndex === 2 ? 38 : 54;
          return <path key={index} d={`M${x} 65 L${x} ${65 + length}`} stroke="#DC2626" strokeWidth={selectedIndex === 2 ? 6 : 8} strokeLinecap="round" />;
        })}
        <text x="42" y="146" fill="#475569" fontSize="10">Anterior</text>
        <text x="245" y="146" fill="#475569" fontSize="10">Posterior</text>
        <text x="160" y="147" textAnchor="middle" fill="#92400E" fontSize="9">Fang position · schematic, not to scale</text>
      </svg>
      {selectedIndex === 3 && (
        <button
          type="button"
          aria-pressed={fangRaised}
          onClick={() => setFangRaised((raised) => !raised)}
          className="mx-auto mt-2 block rounded-lg border border-[var(--za-border)] px-3 py-1.5 text-xs font-semibold hover:border-[#40976D]"
        >
          {fangRaised ? 'Fold fang at rest' : 'Raise hinged fang'}
        </button>
      )}
    </div>
  );
}

function ComparisonProfile({ model, selectedIndex, onSelect }) {
  if (model.id === 'snake-dentition') {
    return <SnakeFangVisual key={selectedIndex} selectedIndex={selectedIndex} />;
  }
  if (model.id !== 'comparative-skeleton') return null;

  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5" aria-label="Comparative skeletal features">
      {model.items.map((item, index) => (
        <button
          key={item.title}
          type="button"
          aria-pressed={index === selectedIndex}
          onClick={() => onSelect(index)}
          className={`rounded-xl border p-3 text-left text-xs ${index === selectedIndex ? 'border-[#16734b] bg-[#e6f4ea] dark:bg-[#123e33]' : 'border-[var(--za-border)] bg-[var(--za-card)]'}`}
        >
          <span className="font-bold">{item.title}</span>
          <span className="mt-2 block text-[var(--za-muted)]">{item.traits[0]}</span>
        </button>
      ))}
    </div>
  );
}

export function ComparativeAnatomyViewer({ model }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = model.items[selectedIndex];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {model.items.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={index === selectedIndex}
            onClick={() => setSelectedIndex(index)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold ${index === selectedIndex ? 'border-[#16734b] bg-[#e6f4ea] dark:bg-[#123e33]' : 'border-[var(--za-border)]'}`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <ComparisonProfile model={model} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
      <div className="rounded-xl border border-[var(--za-border)] p-4" aria-live="polite">
        <h4 className="font-heading text-base font-bold">{selected.title}</h4>
        <p className="mt-1 text-sm leading-relaxed">{selected.detail}</p>
        <ul className="mt-3 space-y-2">
          {selected.traits.map((trait) => (
            <li key={trait} className="rounded-lg bg-[var(--za-bg)] px-3 py-2 text-xs">{trait}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function InteractiveModelViewer({ model, units = [] }) {
  if (model.mode === 'anatomy') return <AnatomyModel model={model} />;
  if (model.mode === 'timeline') return <TimelineModel model={model} units={units} />;
  if (model.mode === 'section') return <CrossSectionExplorer model={model} />;
  if (model.mode === 'process') return <PhysiologicalPathwayAnimator model={model} />;
  if (model.mode === 'comparison') return <ComparativeAnatomyViewer model={model} />;
  return null;
}

export default InteractiveModelViewer;
