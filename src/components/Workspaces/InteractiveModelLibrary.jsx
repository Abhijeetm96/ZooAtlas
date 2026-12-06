import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, FlaskConical, Search } from 'lucide-react';
import { MODEL_TYPES, PHASE_ONE_MODELS, filterInteractiveModels } from '../../data/interactiveModels';
import scientificIllustrations from '../../data/scientificIllustrations.json' with { type: 'json' };
import { AnatomicalOverlayViewer, InteractiveModelViewer } from '../Interactive/InteractiveModelViewer';
import { InteractiveDiagram } from '../Interactive/InteractiveDiagram';
import { InteractiveSimulation } from '../Interactive/InteractiveSimulation';
import { AorticArchesExplorer } from '../Interactive/AorticArchesExplorer';
import { BrainComparisonViewer } from '../Interactive/BrainComparisonViewer';
import { DentalFormulaExplorer } from '../Interactive/DentalFormulaExplorer';
import { ClassificationExplorer } from '../Explore/ClassificationExplorer';

const MODEL_STATUS_LABELS = [
  ['scientificReferenceIdentified', 'Scientific reference identified'],
  ['staticIllustrationAvailable', 'Static illustration available'],
  ['textInteractionAvailable', 'Text interaction available'],
  ['verifiedVisualInteractionAvailable', 'Verified visual interaction available'],
  ['scientificReviewPending', 'Scientific review pending'],
  ['productionTested', 'Production tested'],
];

function ModelStatuses({ model }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={`${model.title} implementation status`}>
      {MODEL_STATUS_LABELS.map(([key, label]) => {
        const available = model.statuses[key];
        const statusLabel = key === 'verifiedVisualInteractionAvailable' && !available
          ? 'Visual interaction verification pending'
          : key === 'productionTested' && !available
            ? 'Production testing pending'
            : key === 'staticIllustrationAvailable' && !available
              ? 'Static illustration pending'
              : key === 'scientificReferenceIdentified' && !available
                ? 'Scientific reference pending'
                : key === 'textInteractionAvailable' && !available
                  ? 'Text interaction pending'
                  : label;
        return (
          <li
            key={key}
            className={`rounded-full border px-2 py-1 text-[10px] ${available ? 'border-[#a7d6b7] bg-[#e6f4ea] text-[#123E33]' : 'border-[var(--za-border)] text-[var(--za-muted)]'}`}
          >
            {statusLabel}
          </li>
        );
      })}
    </ul>
  );
}

function ModelFigures({ model, units }) {
  const lessonDiagram = model.diagramId
    ? units.flatMap((unit) => unit.diagrams || []).find((item) => item.id === model.diagramId)
    : null;
  const sourceIllustration = model.illustrationId
    ? scientificIllustrations.find((item) => item.id === model.illustrationId)
    : null;

  if ((model.diagramId && !lessonDiagram) || (model.illustrationId && !sourceIllustration)) {
    return (
      <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        A figure referenced by this model is missing from the curriculum data.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {model.interactiveFigure && sourceIllustration && (
        <section>
          <p className="mb-2 text-xs font-semibold text-[var(--za-muted)]">
            Click a numbered callout or use the 32-entry key. The overlay marks the illustration's original labels; it does not outline organ boundaries.
          </p>
          <AnatomicalOverlayViewer figure={sourceIllustration} />
        </section>
      )}
      {lessonDiagram && (
        model.interactiveFigure ? (
          <details className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-3">
            <summary className="cursor-pointer text-xs font-semibold text-[var(--za-text)]">
              Open curriculum schematic
            </summary>
            <div className="mt-3">
              <InteractiveDiagram diagrams={[lessonDiagram]} preferRawDiagram />
            </div>
          </details>
        ) : (
          <section>
            <p className="mb-2 text-xs font-semibold text-[var(--za-muted)]">
              Interactive lesson diagram: click numbered structures or choose <strong>Identify</strong> to practise.
            </p>
            <InteractiveDiagram diagrams={[lessonDiagram]} preferRawDiagram />
          </section>
        )
      )}
      {sourceIllustration && !model.interactiveFigure && (
        <details className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-3">
          <summary className="cursor-pointer text-xs font-semibold text-[var(--za-text)]">
            Open source illustration and attribution
          </summary>
          <div className="mt-3">
            <InteractiveDiagram diagrams={[sourceIllustration]} />
          </div>
        </details>
      )}
    </div>
  );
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

export function InteractiveModelLibrary({ units, onSelectTopic, initialModelId = null }) {
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [modelTypeFilter, setModelTypeFilter] = useState('all');
  const [activeModel, setActiveModel] = useState(
    () => PHASE_ONE_MODELS.find((model) => model.id === initialModelId) || null
  );
  const openedFromLibrary = useRef(false);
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
        modelType: modelTypeFilter,
      }),
    [query, unitFilter, categoryFilter, modelTypeFilter]
  );

  useEffect(() => {
    setActiveModel(PHASE_ONE_MODELS.find((model) => model.id === initialModelId) || null);
  }, [initialModelId]);

  const openModel = (model) => {
    openedFromLibrary.current = true;
    setActiveModel(model);
    const modelRoute = `#/interactive-models/${model.id}`;
    if (window.location.hash !== modelRoute) window.location.hash = modelRoute;
  };

  const closeModel = () => {
    if (openedFromLibrary.current && window.history.length > 1) {
      openedFromLibrary.current = false;
      window.history.back();
      return;
    }
    window.location.hash = '#/interactive-models';
  };

  if (activeModel) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={closeModel}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] px-3 py-2 text-xs font-semibold hover:border-[#40976D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to model library
        </button>
        <article className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
                Unit {activeModel.unit} · {activeModel.category} · {activeModel.modelType} · Phase 1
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
          <div className="mt-3">
            <ModelStatuses model={activeModel} />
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
        <ModelFigures model={activeModel} units={units} />
        {activeModel.native && <NativeModel model={activeModel} units={units} />}
        {activeModel.mode && <InteractiveModelViewer model={activeModel} units={units} />}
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
        <p className="mt-2 text-xs font-semibold text-[var(--za-muted)]">
          Genuine 3D models are planned; no scientifically vetted GLB/GLTF assets are currently registered.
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
        <select
          value={modelTypeFilter}
          onChange={(event) => setModelTypeFilter(event.target.value)}
          aria-label="Filter models by visualization type"
          className="rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] px-3 py-2 text-xs text-[var(--za-text)]"
        >
          <option value="all">All model types</option>
          {MODEL_TYPES.map((modelType) => (
            <option key={modelType} value={modelType}>
              {modelType}{modelType === 'Genuine 3D model' ? ' (planned)' : ''}
            </option>
          ))}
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
                  <span>{model.modelType}</span>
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
                <p className="text-[10px] font-semibold text-[var(--za-muted)]">
                  {model.statuses.verifiedVisualInteractionAvailable
                    ? 'Verified visual interaction available'
                    : 'Visual interaction verification pending'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openModel(model)}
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
