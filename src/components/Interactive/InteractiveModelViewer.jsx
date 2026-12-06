import React, { useState } from 'react';

function AnatomySchematic({ model, visibleSystems, selectedStructure, onToggleSystem }) {
  const outlineByShape = {
    acorn: 'M55 100 C55 75 77 63 102 63 C126 63 139 77 145 87 L310 87 L310 113 L145 113 C139 123 126 137 102 137 C77 137 55 125 55 100 Z',
    lancelet: 'M35 100 C78 55 258 55 325 100 C258 145 78 145 35 100 Z',
    ascidian: 'M115 44 C148 31 236 37 255 74 L269 118 C274 147 244 162 188 160 C134 159 99 139 99 111 L104 69 Z',
  };
  const outline = outlineByShape[model.shape] || outlineByShape.lancelet;
  const visible = model.systems.filter((system) => visibleSystems.includes(system.id));

  return (
    <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-bg)] p-3">
      <svg viewBox="0 0 360 200" role="img" aria-label={`${model.title} conceptual anatomy schematic`} className="w-full max-h-56">
        <path d={outline} fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
        {model.shape === 'acorn' && (
          <>
            <path d="M100 64 C82 41 80 22 96 17 C120 9 129 40 112 65 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            <path d="M142 87 L142 113" stroke="#64748b" strokeWidth="2" />
          </>
        )}
        {model.shape === 'ascidian' && (
          <>
            <path d="M130 42 L123 20 M234 44 L247 19" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
            <path d="M110 100 C155 84 207 84 259 100 M112 111 C160 127 214 126 265 108" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
          </>
        )}
        {visible.map((system) => {
          const systemIndex = model.systems.findIndex((item) => item.id === system.id);
          const x = 112 + systemIndex * 42;
          const top = model.shape === 'ascidian' ? 65 : 75;
          const bottom = model.shape === 'ascidian' ? 139 : 126;
          return (
            <g key={system.id} opacity="0.95">
              <path
                d={`M${x} ${top} C${x - 10} 95 ${x + 11} 105 ${x} ${bottom}`}
                fill="none"
                stroke={system.color}
                strokeWidth="5"
                strokeLinecap="round"
              />
              {system.structures.slice(0, 3).map((structure, index) => {
                const y = top + ((bottom - top) / Math.max(system.structures.length - 1, 1)) * index;
                const active = selectedStructure?.id === structure.id;
                return (
                  <circle
                    key={structure.id}
                    cx={x}
                    cy={y}
                    r={active ? 7 : 4.5}
                    fill={active ? '#ffffff' : system.color}
                    stroke={system.color}
                    strokeWidth={active ? 3 : 1}
                  />
                );
              })}
            </g>
          );
        })}
        <text x="180" y="185" textAnchor="middle" fill="#64748b" fontSize="10">
          Conceptual schematic · not to scale
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-2" aria-label="Anatomical system layers">
        {model.systems.map((system) => {
          const active = visibleSystems.includes(system.id);
          return (
            <button
              key={system.id}
              type="button"
              aria-pressed={active}
              onClick={() => onToggleSystem(system.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${active ? 'bg-white dark:bg-slate-900' : 'opacity-55'} border-[var(--za-border)]`}
              style={{ borderLeft: `4px solid ${system.color}` }}
            >
              {active ? 'Hide' : 'Show'} {system.label}
            </button>
          );
        })}
      </div>
    </div>
  );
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
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(240px,0.9fr)]">
      <AnatomySchematic
        model={model}
        visibleSystems={visibleSystems}
        selectedStructure={selectedStructure}
        onToggleSystem={toggleSystem}
      />
      <div className="space-y-3">
        <div className="text-xs font-bold uppercase tracking-wide text-[var(--za-muted)]">Select a structure</div>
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
          <div className="rounded-xl bg-[#e6f4ea] dark:bg-[#123e33] p-3" aria-live="polite">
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
    <div className="grid gap-4 md:grid-cols-[220px_1fr]">
      <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-bg)] p-4">
        <svg viewBox="0 0 180 180" role="img" aria-label={`${section.title} schematic cross-section`} className="mx-auto w-full max-w-40">
          <circle cx="90" cy="90" r="72" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
          <circle cx="90" cy="90" r="53" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          {sectionIndex === 1 ? (
            <g>
              <path d="M40 77 Q90 64 140 77 L140 103 Q90 116 40 103 Z" fill="#99f6e4" stroke="#0f766e" strokeWidth="2" />
              {[52, 67, 82, 97, 112, 127].map((x) => <path key={x} d={`M${x} 77 L${x} 103`} stroke="#0f766e" strokeWidth="2" />)}
            </g>
          ) : sectionIndex === 2 ? (
            <ellipse cx="90" cy="94" rx="22" ry="15" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
          ) : sectionIndex === 3 ? (
            <g>
              <ellipse cx="90" cy="65" rx="8" ry="13" fill="#7c3aed" />
              <ellipse cx="90" cy="88" rx="10" ry="8" fill="#f59e0b" />
              <path d="M51 53 Q28 90 51 127 M129 53 Q152 90 129 127" fill="none" stroke="#64748b" strokeWidth="4" />
            </g>
          ) : (
            <>
              <ellipse cx="90" cy="67" rx="16" ry="12" fill="#99f6e4" stroke="#0f766e" strokeWidth="2" />
              <ellipse cx="90" cy="90" rx="10" ry="7" fill="#f59e0b" />
            </>
          )}
          <text x="90" y="157" textAnchor="middle" fill="#475569" fontSize="9">section schematic</text>
        </svg>
        <label className="mt-3 block text-xs font-semibold">
          Position along body
          <input
            type="range"
            min="0"
            max={model.sections.length - 1}
            value={sectionIndex}
            onChange={(event) => setSectionIndex(Number(event.target.value))}
            className="mt-2 block w-full accent-[#16734b]"
            aria-label="Move the transverse section along the body"
          />
        </label>
      </div>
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
      <div className="grid gap-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-bg)] p-5">
          <svg viewBox="0 0 240 150" role="img" aria-label={`${selected.title} conceptual comparison schematic`} className="mx-auto w-full max-w-60">
            {model.visual === 'fang' ? (
              <>
                <path d="M24 50 Q120 120 216 50" fill="none" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
                {Array.from({ length: 7 }, (_, index) => {
                  const x = 45 + index * 25;
                  const isSpecialFang =
                    (selectedIndex === 1 && index === 5) ||
                    ((selectedIndex === 2 || selectedIndex === 3) && index === 1);
                  const isHinged = selectedIndex === 3 && isSpecialFang;
                  return (
                    <path
                      key={index}
                      d={isSpecialFang ? `M${x} 59 ${isHinged ? `L${x - 5} 93` : `L${x} 96`}` : `M${x} 60 L${x} 76`}
                      stroke={isSpecialFang ? '#dc2626' : '#475569'}
                      strokeWidth={isSpecialFang ? 7 : 3}
                      strokeLinecap="round"
                    />
                  );
                })}
                <text x="120" y="137" textAnchor="middle" fill="#64748b" fontSize="9">Fang position · schematic, not to scale</text>
              </>
            ) : selected.shape === 'fish' ? (
              <>
                <path d="M22 75 C63 42 160 45 204 75 C160 105 63 108 22 75 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
                <path d="M47 75 L184 75 M88 58 L88 92 M104 58 L104 92 M120 58 L120 92 M136 58 L136 92" fill="none" stroke="#0f766e" strokeWidth="3" />
                <path d="M90 69 L116 35 M111 71 L142 42 M135 75 L165 51 M90 81 L117 116 M112 79 L144 108" fill="none" stroke="#64748b" strokeWidth="2" />
                <text x="120" y="137" textAnchor="middle" fill="#64748b" fontSize="9">Axial support and paired fin skeleton · schematic</text>
              </>
            ) : selected.shape === 'bird' ? (
              <>
                <path d="M31 89 C69 72 157 72 207 89 C157 106 69 106 31 89 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
                <path d="M77 83 L117 47 L170 31 M117 47 L148 59 M117 47 L145 22" fill="none" stroke="#0f766e" strokeWidth="5" strokeLinecap="round" />
                <path d="M79 94 L120 94 L169 89 M101 91 L92 119 M151 90 L159 116" fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
                <text x="120" y="137" textAnchor="middle" fill="#64748b" fontSize="9">Wing forelimb and axial outline · schematic</text>
              </>
            ) : (
              <>
                <path d="M29 77 C69 59 154 59 206 77 C154 95 69 95 29 77 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
                <path d="M58 77 L187 77 M77 68 L77 88 M95 66 L95 90 M113 64 L113 91 M131 64 L131 91 M149 66 L149 89" fill="none" stroke="#0f766e" strokeWidth="3" />
                <path d="M70 76 L57 110 L73 117 M160 76 L173 108 L158 117" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <text x="120" y="137" textAnchor="middle" fill="#64748b" fontSize="9">{selected.title} · schematic, not to scale</text>
              </>
            )}
          </svg>
          <div className="text-center text-sm font-bold">{selected.title}</div>
        </div>
        <div className="rounded-xl border border-[var(--za-border)] p-4">
          <h4 className="font-heading text-base font-bold">{selected.title}</h4>
          <p className="mt-1 text-sm leading-relaxed">{selected.detail}</p>
          <ul className="mt-3 space-y-2">
            {selected.traits.map((trait) => (
              <li key={trait} className="rounded-lg bg-[var(--za-bg)] px-3 py-2 text-xs">{trait}</li>
            ))}
          </ul>
        </div>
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
