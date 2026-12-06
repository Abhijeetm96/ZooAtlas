import React, { useMemo, useState } from 'react';
import { ArrowLeft, FlaskConical, Search } from 'lucide-react';
import { PHASE_ONE_MODELS, filterInteractiveModels } from '../../data/interactiveModels';
import scientificIllustrations from '../../data/scientificIllustrations.json' with { type: 'json' };
import { InteractiveModelViewer } from '../Interactive/InteractiveModelViewer';
import { InteractiveDiagram } from '../Interactive/InteractiveDiagram';
import { InteractiveSimulation } from '../Interactive/InteractiveSimulation';
import { AorticArchesExplorer } from '../Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from '../Interactive/BrainComparisonViewer';
import { DentalFormulaExplorer } from '../Interactive/DentalFormulaExplorer';
import { ClassificationExplorer } from '../Explore/ClassificationExplorer';

function ModelFigure({ model, units }) {
  const diagramId = model.illustrationId || model.diagramId;
  if (!diagramId) return null;

  const diagram =
    scientificIllustrations.find((item) => item.id === diagramId) ||
    units.flatMap((unit) => unit.diagrams || []).find((item) => item.id === diagramId);

  if (!diagram) {
    return (
      <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        The referenced figure is missing from the illustration and lesson data.
      </div>
    );
  }

  return <InteractiveDiagram diagrams={[diagram]} />;
}

function NativeModel({ model, units }) {
  if (model.native.type === 'simulation') {
    const simulation = units
      .flatMap((unit) => unit.simulations || [])
      .find((item) => item.type === model.native.id);
    if (simulation) return <InteractiveSimulation key={simulation.id} simulations={[simulation]} />;
  }

  if (model.native.type === 'explorer') {
    if (model.native.id === 'classification') return <ClassificationExplorer />;
    if (model.native.id === 'dental') return <DentalFormulaExplorer />;
    if (model.native.id === 'aortic') return <AorticArchesExplorer />;
    if (model.native.id === 'brain') return <BrainComparisonViewer />;
  }

  return (
    <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
      This model is not available in the current curriculum data.
    </div>
  );
}

export function InteractiveModelLibrary({ units, onSelectTopic }) {
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeModel, setActiveModel] = useState(null);
  const categories = useMemo(
    () => [...new Set(PHASE_ONE_MODELS.map((model) => model.category))],
    []
  );
  const filteredModels = useMemo(
    () =>
      filterInteractiveModels(PHASE_ONE_MODELS, {
        query,
        unit: unitFilter,
        category: categoryFilter,
      }),
    [query, unitFilter, categoryFilter]
  );

  if (activeModel) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setActiveModel(null)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] px-3 py-2 text-xs font-semibold hover:border-[#40976D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to model library
        </button>
        <article className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
                Unit {activeModel.unit} · {activeModel.category} · Phase 1
              </div>
              <h2 className="mt-1 font-heading text-xl font-extrabold text-[var(--za-text)]">
                {activeModel.title}
              </h2>
              <p className="mt-1 max-w-3xl text-sm text-[var(--za-muted)]">{activeModel.summary}</p>
            </div>
            <FlaskConical className="h-5 w-5 shrink-0 text-[#40976D]" aria-hidden="true" />
          </div>
          <div className="mt-4 rounded-xl bg-[var(--za-bg)] px-4 py-3 text-xs">
            <span className="font-bold">Learning objective: </span>
            {activeModel.objective}
          </div>
          {activeModel.topicId && onSelectTopic && (
            <button
              type="button"
              onClick={() => {
                const unit = units.find((item) => item.number === activeModel.unit);
                if (unit) onSelectTopic(unit.id, activeModel.topicId);
              }}
              className="mt-3 text-xs font-bold text-[#40976D] hover:underline"
            >
              Open Unit {activeModel.unit} source lesson
            </button>
          )}
          {activeModel.note && (
            <p className="mt-3 text-xs leading-relaxed text-[var(--za-muted)]">{activeModel.note}</p>
          )}
        </article>
        <ModelFigure model={activeModel} units={units} />
        {activeModel.native && <NativeModel model={activeModel} units={units} />}
        {activeModel.mode && <InteractiveModelViewer model={activeModel} />}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
          Zoology Atlas · Scientific Laboratory
        </div>
        <h2 className="font-heading text-2xl font-extrabold text-[var(--za-text)]">
          Interactive Model Library
        </h2>
        <p className="max-w-3xl text-sm text-[var(--za-muted)]">
          Phase 1 brings together 20 interactive models across all eight syllabus units. Source-backed figures are distinguished from conceptual process models and lesson diagrams; 3D assets are deferred until appropriately licensed models are available.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-3">
        <label className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--za-muted)]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search models"
            aria-label="Search interactive models"
            className="w-full rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] py-2 pl-9 pr-3 text-xs text-[var(--za-text)]"
          />
        </label>
        <select
          value={unitFilter}
          onChange={(event) => setUnitFilter(event.target.value)}
          aria-label="Filter models by unit"
          className="rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] px-3 py-2 text-xs text-[var(--za-text)]"
        >
          <option value="all">All units</option>
          {units.map((unit) => (
            <option key={unit.id} value={unit.number}>Unit {unit.number}: {unit.shortTitle}</option>
          ))}
        </select>
        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          aria-label="Filter models by category"
          className="rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] px-3 py-2 text-xs text-[var(--za-text)]"
        >
          <option value="all">All categories</option>
          {categories.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
      </div>

      <p className="text-xs text-[var(--za-muted)]" aria-live="polite">
        Showing {filteredModels.length} of {PHASE_ONE_MODELS.length} Phase 1 models
      </p>

      {filteredModels.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filteredModels.map((model) => (
            <article key={model.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-[#40976D]">
                  <span>Unit {model.unit}</span>
                  <span aria-hidden="true">·</span>
                  <span>{model.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {model.illustrationId
                      ? 'Source-backed figure'
                      : model.diagramId
                        ? 'Interactive lesson diagram'
                        : model.native?.type === 'simulation'
                          ? 'Interactive simulation'
                          : model.native?.type === 'explorer'
                            ? 'Interactive explorer'
                            : 'Conceptual model'}
                  </span>
                </div>
                <h3 className="font-heading text-sm font-bold text-[var(--za-text)]">{model.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--za-muted)]">{model.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModel(model)}
                className="w-full rounded-xl bg-[#123E33] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#185243]"
              >
                Explore model
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--za-border)] p-8 text-center text-sm text-[var(--za-muted)]">
          No models match these filters.
        </div>
      )}
    </div>
  );
}

export default InteractiveModelLibrary;
