import React, { useState } from 'react';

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

function TimelineModel({ model }) {
  const [stageIndex, setStageIndex] = useState(0);
  const stage = model.stages[stageIndex];
  return (
    <div className="space-y-4">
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

function SectionModel({ model }) {
  const [sectionIndex, setSectionIndex] = useState(0);
  const section = model.sections[sectionIndex];
  return (
    <div className="space-y-4">
      <label className="block rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-4 text-xs font-semibold">
        Select body level
        <input
          type="range"
          min="0"
          max={model.sections.length - 1}
          value={sectionIndex}
          onChange={(event) => setSectionIndex(Number(event.target.value))}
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
              onClick={() => setSectionIndex(index)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold ${index === sectionIndex ? 'bg-[#123E33] text-white' : 'border border-[var(--za-border)]'}`}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-[var(--za-border)] p-4" aria-live="polite">
          <h4 className="font-bold">{section.title}</h4>
          <p className="mt-1 text-sm">{section.detail}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {section.structures.map((structure) => (
              <span key={structure} className="rounded-full bg-[var(--za-bg)] px-3 py-1 text-xs">{structure}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProcessModel({ model }) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = model.steps[stepIndex];
  return (
    <div className="space-y-4">
      <label className="block text-xs font-semibold">
        Process step {stepIndex + 1} of {model.steps.length}
        <input
          type="range"
          min="0"
          max={model.steps.length - 1}
          value={stepIndex}
          onChange={(event) => setStepIndex(Number(event.target.value))}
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
              onClick={() => setStepIndex(index)}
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

function ComparisonModel({ model }) {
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

export function InteractiveModelViewer({ model }) {
  if (model.mode === 'anatomy') return <AnatomyModel model={model} />;
  if (model.mode === 'timeline') return <TimelineModel model={model} />;
  if (model.mode === 'section') return <SectionModel model={model} />;
  if (model.mode === 'process') return <ProcessModel model={model} />;
  if (model.mode === 'comparison') return <ComparisonModel model={model} />;
  return null;
}

export default InteractiveModelViewer;
