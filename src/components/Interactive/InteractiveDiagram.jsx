import React, { useState, useEffect } from 'react';
import {
  Eye,
  EyeOff,
  Info,
  X,
  Sparkles,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Target,
  CheckCircle2,
  XCircle,
  Maximize2,
  Minimize2,
  Bookmark,
  ExternalLink,
  Download,
  Printer,
  Search,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { DIAGRAM_ATTRIBUTIONS } from '../../data/conceptMap';
import scientificIllustrations from '../../data/scientificIllustrations.json';

const ILLUSTRATIONS_BY_ID = Object.fromEntries(
  scientificIllustrations.map((item) => [item.id, item])
);

const SYSTEM_LABELS = {
  axial: 'Axial support',
  'body-wall': 'Body form',
  circulatory: 'Circulatory',
  digestive: 'Digestive',
  feeding: 'Feeding',
  sensory: 'Sensory and nervous',
};

function getDiagramViewBox(diagram) {
  if (diagram.viewBox) {
    const values = diagram.viewBox.trim().split(/\s+/).map(Number);
    if (values.length === 4 && values.every(Number.isFinite)) return values;
  }
  return [0, 0, Number(diagram.width) || 800, Number(diagram.height) || 500];
}

function getDiagramHotspots(diagram) {
  if (diagram.hotspots?.length) return diagram.hotspots;
  const positions = diagram.anatomicalKeyPositions || [];
  const keyByNumber = new Map((diagram.anatomicalKey || []).map((entry) => [entry.number, entry]));
  return positions.flatMap((position) => {
    const entry = keyByNumber.get(position.number);
    if (!entry || !Number.isFinite(position.x) || !Number.isFinite(position.y)) return [];
    return [{
      id: `anatomical-${position.number}`,
      number: position.number,
      x: position.x,
      y: position.y,
      systemId: position.systemId,
      label: entry.structure,
      structure: entry.structure,
      functionText: entry.note,
      showNumber: false,
    }];
  });
}

function SvgPrimitive({ el }) {
  const { tag, ...props } = el;
  switch (tag) {
    case 'path':
      return <path {...props} />;
    case 'circle':
      return <circle {...props} />;
    case 'ellipse':
      return <ellipse {...props} />;
    case 'rect':
      return <rect {...props} />;
    case 'polygon':
      return <polygon {...props} />;
    case 'polyline':
      return <polyline {...props} />;
    case 'line':
      return <line {...props} />;
    case 'text':
      return <text {...props}>{el.children}</text>;
    default:
      return null;
  }
}

export function InteractiveDiagram({
  diagrams = [],
  savedDiagrams = {},
  onToggleSave,
  onView,
  preferRawDiagram = false,
  initialSelectedHotspotId = null,
  initialSelectedKeyNumber = null,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState(null);
  const [selectedKeyNumber, setSelectedKeyNumber] = useState(null);
  const [keyFilter, setKeyFilter] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [draggingPan, setDraggingPan] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [showPins, setShowPins] = useState(true);
  const [systemFilter, setSystemFilter] = useState('all');
  const [fullscreen, setFullscreen] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  const [quizMode, setQuizMode] = useState(false);
  const [quizQueue, setQuizQueue] = useState([]);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState(null);

  const rawDiagram = diagrams[activeIdx] || diagrams[0] || null;
  const manifestEntry = rawDiagram && !preferRawDiagram ? ILLUSTRATIONS_BY_ID[rawDiagram.id] || null : null;
  const diagram = rawDiagram && manifestEntry
    ? {
        ...rawDiagram,
        ...manifestEntry,
        imageUrl: manifestEntry.localImagePath || rawDiagram.imageUrl,
        hotspots: rawDiagram.hotspots?.length ? rawDiagram.hotspots : manifestEntry.hotspots || [],
      }
    : rawDiagram;
  const hotspots = diagram ? getDiagramHotspots(diagram) : [];
  const anatomicalKey = diagram?.anatomicalKey || [];
  const systems = [...new Set(hotspots.map((hotspot) => hotspot.systemId).filter(Boolean))];
  const visibleHotspots = systemFilter === 'all'
    ? hotspots
    : hotspots.filter((hotspot) => hotspot.systemId === systemFilter);
  const visibleKey = systemFilter === 'all'
    ? anatomicalKey
    : anatomicalKey.filter((entry) =>
        visibleHotspots.some((hotspot) => hotspot.number === entry.number)
      );
  const selectedHotspot =
    visibleHotspots.find((h) => h.id === selectedHotspotId) || visibleHotspots[0] || null;
  const viewBox = diagram ? getDiagramViewBox(diagram) : [0, 0, 800, 500];
  const attribution =
    diagram?.attribution || DIAGRAM_ATTRIBUTIONS[diagram?.id] || 'Zoology Atlas Vector Plate';
  const isSaved = Boolean(diagram && savedDiagrams[diagram.id]);

  useEffect(() => {
    if (!diagram) return;
    setQuizMode(false);
    setQuizFeedback(null);
    setSelectedHotspotId(initialSelectedHotspotId);
    setSelectedKeyNumber(initialSelectedKeyNumber);
    setKeyFilter('');
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSystemFilter('all');
    setShowCredits(false);
    onView?.(diagram);
  }, [activeIdx, diagram?.id, initialSelectedHotspotId, initialSelectedKeyNumber]);

  if (!diagram) return null;

  const startQuiz = () => {
    const shuffled = [...visibleHotspots].sort(() => Math.random() - 0.5);
    setQuizQueue(shuffled);
    setQuizStep(0);
    setQuizScore(0);
    setQuizFeedback(null);
    setQuizMode(true);
    setShowPins(true);
  };

  const currentTarget = quizQueue[quizStep] || null;
  const quizFinished = quizMode && quizQueue.length > 0 && quizStep >= quizQueue.length;

  const handlePinClick = (hs) => {
    if (!quizMode) {
      setSelectedHotspotId(hs.id);
      if (hs.number) setSelectedKeyNumber(hs.number);
      return;
    }
    if (quizFinished || !currentTarget || quizFeedback) return;
    const isCorrect = hs.id === currentTarget.id;
    if (isCorrect) setQuizScore((s) => s + 1);
    setQuizFeedback({ correct: isCorrect, clickedLabel: hs.label });
  };

  return (
    <div
      className={`${
        fullscreen
          ? 'fixed inset-4 z-50 flex flex-col shadow-2xl overflow-auto'
          : 'print-break-inside-avoid'
      } rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] overflow-hidden`}
    >
      {/* Unified Scientific Toolbar */}
      <div className="px-4 py-3.5 border-b border-[var(--za-border)] bg-[var(--za-bg)]/70 flex flex-wrap items-center justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#40976D]">
            {hotspots.length > 0
              ? 'Interactive Anatomy'
              : diagram.imageType === 'user-provided-diagram'
              ? 'User-Provided Diagram'
              : diagram.imageType === 'specimen-photograph'
              ? 'Specimen Photograph'
              : diagram.imageType === 'conceptual-schematic' || (!diagram.imageUrl && hotspots.length === 0)
              ? 'Conceptual Schematic'
              : anatomicalKey.length > 0
              ? `Scientific Illustration · ${anatomicalKey.length}-Label Key`
              : 'Scientific Illustration'}
          </div>
          <h3 className="font-heading text-sm sm:text-base font-bold text-[var(--za-text)] leading-snug">
            <FormattedText text={diagram.title} />
          </h3>
        </div>

        <div className="no-print flex flex-wrap items-center gap-1.5">
          {!quizMode && hotspots.length > 0 && (
            <button
              type="button"
              onClick={() => setShowPins((s) => !s)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
            >
              {showPins ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>              {showPins ? 'Hide hotspots' : 'Show hotspots'}</span>
            </button>
          )}

          {hotspots.length > 1 && (
            <button
              type="button"
              onClick={() => (quizMode ? setQuizMode(false) : startQuiz())}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                quizMode
                  ? 'bg-[#D97706] text-white border-[#D97706]'
                  : 'bg-[var(--za-card)] text-[var(--za-text)] border-[var(--za-border)] hover:border-[#40976D]'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              <span>{quizMode ? 'Exit' : 'Identify'}</span>
            </button>
          )}

          <div className="flex items-center rounded-lg border border-[var(--za-border)] bg-[var(--za-card)] overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out"
              className="p-1.5 text-[var(--za-text)] hover:bg-[var(--za-bg)] cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              aria-label="Reset zoom"
              className="px-1.5 text-[11px] font-semibold text-[var(--za-muted)] hover:text-[var(--za-text)] cursor-pointer"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
              aria-label="Zoom in"
              className="p-1.5 text-[var(--za-text)] hover:bg-[var(--za-bg)] cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {diagram.originalImageUrl && (
            <a
              href={diagram.originalImageUrl}
              target="_blank"
              rel="noreferrer"
              title="Open original high-resolution figure"
              aria-label="Open original high-resolution figure"
              className="p-1.5 rounded-lg border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {diagram.imageUrl && (
            <a
              href={diagram.imageUrl}
              download
              title="Download figure"
              aria-label="Download figure"
              className="p-1.5 rounded-lg border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D]"
            >
              <Download className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            title="Print page"
            aria-label="Print page"
            className="p-1.5 rounded-lg border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>

          {onToggleSave && (
            <button
              type="button"
              onClick={() => onToggleSave(diagram.id)}
              aria-label={isSaved ? 'Remove diagram bookmark' : 'Save diagram'}
              className={`p-1.5 rounded-lg border cursor-pointer ${
                isSaved
                  ? 'bg-[#D8EDB9] border-[#40976D] text-[#123E33]'
                  : 'border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="p-1.5 rounded-lg border border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D] cursor-pointer"
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Multi-diagram tabs */}
      {diagrams.length > 1 && (
        <div className="no-print px-4 py-2 border-b border-[var(--za-border)] flex flex-wrap gap-1.5 bg-[var(--za-card)]">
          {diagrams.map((d, idx) => (
            <button
              key={d.id || idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                idx === activeIdx
                  ? 'bg-[#123E33] text-white'
                  : 'bg-[var(--za-bg)] text-[var(--za-muted)] hover:text-[var(--za-text)]'
              }`}
            >
              <FormattedText text={d.tabLabel || d.title} />
            </button>
          ))}
        </div>
      )}

      {systems.length > 1 && (
        <div className="flex flex-wrap gap-1.5 border-b border-[var(--za-border)] bg-[var(--za-bg)] px-4 py-2.5" aria-label="Filter figure hotspots by system">
          <button
            type="button"
            aria-pressed={systemFilter === 'all'}
            onClick={() => {
              setSystemFilter('all');
              setSelectedHotspotId(null);
              setSelectedKeyNumber(null);
            }}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${systemFilter === 'all' ? 'border-[#16734b] bg-[#e6f4ea] dark:bg-[#123e33]' : 'border-[var(--za-border)]'}`}
          >
            All systems
          </button>
          {systems.map((system) => (
            <button
              key={system}
              type="button"
              aria-pressed={systemFilter === system}
              onClick={() => {
                setSystemFilter(system);
                setSelectedHotspotId(null);
                setSelectedKeyNumber(null);
              }}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${systemFilter === system ? 'border-[#16734b] bg-[#e6f4ea] dark:bg-[#123e33]' : 'border-[var(--za-border)]'}`}
            >
              {SYSTEM_LABELS[system] || system}
            </button>
          ))}
          {diagram.hotspotCoordinateSource && (
            <span className="self-center text-[10px] text-[var(--za-muted)]">
              Pins mark numbered callouts; they do not outline organs.
            </span>
          )}
        </div>
      )}

      {/* Canvas */}
      <div
        onMouseDown={(e) => {
          if (zoom <= 1) return;
          setDraggingPan(true);
          setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }}
        onMouseMove={(e) => {
          if (!draggingPan) return;
          setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
        }}
        onMouseUp={() => setDraggingPan(false)}
        onMouseLeave={() => setDraggingPan(false)}
        className={`p-4 bg-white flex items-center justify-center overflow-hidden border-b border-[var(--za-border)] ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {diagram.imageUrl && hotspots.length === 0 ? (
          <img
            src={diagram.imageUrl}
            alt={diagram.title}
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center',
            }}
            className={`w-full h-auto object-contain select-none transition-transform duration-150 ${
              fullscreen ? 'max-h-[75vh]' : 'max-h-[460px]'
            }`}
          />
        ) : (
          <svg
            viewBox={`${viewBox[0]} ${viewBox[1]} ${viewBox[2]} ${viewBox[3]}`}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center',
            }}
            className="w-full h-auto max-h-[420px] select-none transition-transform duration-150"
            role="img"
            aria-label={diagram.title}
          >
          {diagram.imageUrl ? (
            <image
              href={diagram.imageUrl}
              x={viewBox[0]}
              y={viewBox[1]}
              width={viewBox[2]}
              height={viewBox[3]}
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            (diagram.svgElements || []).map((el, i) => (
              <SvgPrimitive key={i} el={el} />
            ))
          )}

          {(showPins ? visibleHotspots : visibleHotspots.filter((hs) => hs.number === selectedKeyNumber))
            .map((hs, idx) => {
              const isSelected = !quizMode && selectedHotspot?.id === hs.id;
              const isQuizReveal = quizMode && quizFeedback && currentTarget?.id === hs.id;
              const x = diagram.hotspotCoordinateSpace === 'normalized'
                ? viewBox[0] + hs.x * viewBox[2]
                : hs.x;
              const y = diagram.hotspotCoordinateSpace === 'normalized'
                ? viewBox[1] + hs.y * viewBox[3]
                : hs.y;
              const calloutOnly = hs.showNumber === false;

              return (
                <g
                  key={hs.id}
                  transform={`translate(${x}, ${y})`}
                  onClick={() => handlePinClick(hs)}
                  onMouseEnter={() => {
                    if (!quizMode) setSelectedHotspotId(hs.id);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${hs.number ? `figure label ${hs.number}: ` : ''}${hs.label}`}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handlePinClick(hs);
                    }
                  }}
                  className="cursor-pointer group"
                >
                  {(isSelected || isQuizReveal) && (
                    <circle r={calloutOnly ? 82 : 17} fill="#40976D" opacity="0.25" />
                  )}
                  <circle
                    r={calloutOnly ? 60 : 12}
                    fill={calloutOnly ? 'transparent' : isQuizReveal ? '#16A34A' : isSelected ? '#D97706' : '#123E33'}
                    stroke={calloutOnly ? isSelected || isQuizReveal ? '#D97706' : '#40976D' : '#FFFFFF'}
                    strokeWidth={calloutOnly ? 8 : 2.5}
                  />
                  {!calloutOnly && (
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="bold"
                      className="pointer-events-none"
                    >
                      {idx + 1}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Numbered Anatomical Key (for reference-based plates like 32-label Amphioxus) */}
      {anatomicalKey.length > 0 && (
        <div className="p-4 bg-[var(--za-bg)] border-b border-[var(--za-border)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
              Anatomical Key ({anatomicalKey.length} Labelled Structures)
            </div>
            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 text-[var(--za-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={keyFilter}
                onChange={(e) => setKeyFilter(e.target.value)}
                placeholder="Filter structure or #..."
                className="w-full pl-8 pr-2.5 py-1 rounded-lg border border-[var(--za-border)] bg-[var(--za-card)] text-xs text-[var(--za-text)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 max-h-48 overflow-y-auto pr-1">
            {visibleKey
              .filter((k) => {
                const q = keyFilter.trim().toLowerCase();
                if (!q) return true;
                return (
                  String(k.number).includes(q) ||
                  k.structure.toLowerCase().includes(q) ||
                  (k.note || '').toLowerCase().includes(q)
                );
              })
              .map((k) => {
                const active = selectedKeyNumber === k.number;
                return (
                  <button
                    key={k.number}
                    type="button"
                    onClick={() => {
                      const nextNumber = active ? null : k.number;
                      setSelectedKeyNumber(nextNumber);
                      setSelectedHotspotId(
                        nextNumber
                          ? hotspots.find((hotspot) => hotspot.number === nextNumber)?.id || null
                          : null
                      );
                    }}
                    className={`text-left px-2.5 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#123E33] text-white border-[#123E33]'
                        : 'bg-[var(--za-card)] border-[var(--za-border)] text-[var(--za-text)] hover:border-[#40976D]'
                    }`}
                  >
                    <span className="font-bold mr-1">{k.number}.</span>
                    <span>{k.structure}</span>
                  </button>
                );
              })}
          </div>

          {selectedKeyNumber && (
            <div className="rounded-xl bg-[var(--za-card)] border border-[var(--za-border)] p-3 text-xs text-[var(--za-text)]">
              {(() => {
                const entry = anatomicalKey.find((k) => k.number === selectedKeyNumber);
                if (!entry) return null;
                return (
                  <>
                    <strong className="text-[#123E33] dark:text-[#D8EDB9]">
                      #{entry.number} {entry.structure}:
                    </strong>{' '}
                    {entry.note}
                  </>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {/* Structure Inspector / Quiz Footer */}
      <div className="p-4 bg-[var(--za-card)] space-y-3">
        {quizMode ? (
          quizFinished ? (
            <div className="rounded-xl bg-[var(--za-sage)] p-4 text-center space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                Identification Complete
              </div>
              <div className="font-heading text-2xl font-extrabold text-[var(--za-text)]">
                {quizScore} / {quizQueue.length}
              </div>
              <button
                type="button"
                onClick={startQuiz}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#123E33] text-white cursor-pointer"
              >
                Retry Identification
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-semibold text-[var(--za-muted)]">
                <span>Locate structure {quizStep + 1} of {quizQueue.length}</span>
                <span>Score: {quizScore}</span>
              </div>
              <div className="rounded-xl bg-[var(--za-sage)] p-3 text-sm font-bold text-[#123E33] dark:text-[#D8EDB9]">
                <FormattedText text={currentTarget?.structure} />
              </div>
              {quizFeedback && (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={`font-semibold flex items-center gap-1 ${quizFeedback.correct ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                    {quizFeedback.correct ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {quizFeedback.correct ? 'Correct!' : `Clicked ${quizFeedback.clickedLabel} (green = correct)`}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizFeedback(null);
                      setQuizStep((s) => s + 1);
                    }}
                    className="px-3 py-1 rounded-lg bg-[#123E33] text-white font-semibold cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          )
        ) : (
          selectedHotspot && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-heading text-sm font-bold text-[var(--za-text)]">
                  <FormattedText text={selectedHotspot.structure} />
                </div>
                {selectedHotspotId && (
                  <button
                    type="button"
                    onClick={() => setSelectedHotspotId(null)}
                    className="no-print text-[var(--za-muted)] hover:text-[var(--za-text)] cursor-pointer"
                    aria-label="Reset pin"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="text-xs text-[var(--za-muted)] leading-relaxed">
                <FormattedText text={selectedHotspot.functionText} />
              </p>
              {selectedHotspot.examRelevance && (
                <div className="text-xs text-[#D97706] font-medium flex items-start gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <span><FormattedText text={selectedHotspot.examRelevance} /></span>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--za-border)]">
                {hotspots.map((hs, idx) => {
                  const active = selectedHotspot?.id === hs.id;
                  return (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(hs.id)}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium border cursor-pointer ${
                        active
                          ? 'bg-[#D97706] text-white border-[#D97706]'
                          : 'bg-[var(--za-bg)] text-[var(--za-text)] border-[var(--za-border)] hover:border-[#40976D]'
                      }`}
                    >
                      {idx + 1}. <FormattedText text={hs.label} />
                    </button>
                  );
                })}
              </div>
            </div>
          )
        )}

        <div className="pt-2 border-t border-[var(--za-border)]/60">
          <button
            type="button"
            onClick={() => setShowCredits((c) => !c)}
            className="no-print inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--za-muted)] hover:text-[#123E33] dark:hover:text-[#D8EDB9] cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-[#40976D]" />
            <span>Image credits &amp; license</span>
          </button>

          {showCredits && (
            <div className="mt-2 rounded-xl bg-[var(--za-bg)] border border-[var(--za-border)] p-3 text-[11px] text-[var(--za-muted)] space-y-1">
              <div>
                <strong className="text-[var(--za-text)]">Author:</strong>{' '}
                {diagram.author || 'See attribution'}
              </div>
              {attribution && attribution !== diagram.author && (
                <div>
                  <strong className="text-[var(--za-text)]">Attribution:</strong> {attribution}
                </div>
              )}
              {diagram.language && (
                <div>
                  <strong className="text-[var(--za-text)]">Label Language:</strong>{' '}
                  {diagram.language.toUpperCase()}
                </div>
              )}
              {diagram.width && diagram.height && (
                <div>
                  <strong className="text-[var(--za-text)]">Resolution:</strong>{' '}
                  {diagram.width}×{diagram.height} px
                </div>
              )}
              {diagram.license && (
                <div>
                  <strong className="text-[var(--za-text)]">License:</strong>{' '}
                  {diagram.licenseUrl ? (
                    <a
                      href={diagram.licenseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#40976D] hover:underline"
                    >
                      {diagram.license}
                    </a>
                  ) : (
                    diagram.license
                  )}
                </div>
              )}
              {(diagram.sourcePageUrl || diagram.originalImageUrl) && (
                <div className="flex flex-wrap gap-3 pt-0.5">
                  {diagram.sourcePageUrl && (
                    <a
                      href={diagram.sourcePageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#40976D] hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      Source page <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {diagram.originalImageUrl && (
                    <a
                      href={diagram.originalImageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#40976D] hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      Original file <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}
              {diagram.verificationStatus && (
                <div>
                  <strong className="text-[var(--za-text)]">Verification:</strong> {diagram.verificationStatus}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default InteractiveDiagram;
