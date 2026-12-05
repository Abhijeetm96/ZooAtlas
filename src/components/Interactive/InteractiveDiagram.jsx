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
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { DIAGRAM_ATTRIBUTIONS } from '../../data/conceptMap';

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
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [showPins, setShowPins] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  const [quizMode, setQuizMode] = useState(false);
  const [quizQueue, setQuizQueue] = useState([]);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState(null);

  if (!diagrams.length) return null;

  const diagram = diagrams[activeIdx] || diagrams[0];
  const hotspots = diagram.hotspots || [];
  const selectedHotspot =
    hotspots.find((h) => h.id === selectedHotspotId) || hotspots[0] || null;
  const attribution =
    diagram.attribution || DIAGRAM_ATTRIBUTIONS[diagram.id] || 'Zoology Atlas Vector Plate';
  const isSaved = Boolean(savedDiagrams[diagram.id]);

  useEffect(() => {
    setQuizMode(false);
    setQuizFeedback(null);
    setSelectedHotspotId(null);
    setZoom(1);
    onView?.(diagram);
  }, [activeIdx, diagram.id]);

  const startQuiz = () => {
    const shuffled = [...hotspots].sort(() => Math.random() - 0.5);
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
            Interactive Anatomy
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
              <span>{showPins ? 'Hide' : 'Labels'}</span>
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
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="px-1.5 text-[11px] font-semibold text-[var(--za-muted)] hover:text-[var(--za-text)] cursor-pointer"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in"
              className="p-1.5 text-[var(--za-text)] hover:bg-[var(--za-bg)] cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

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

      {/* Canvas */}
      <div className="p-4 bg-white flex items-center justify-center overflow-auto border-b border-[var(--za-border)]">
        <svg
          viewBox={diagram.viewBox || '0 0 800 500'}
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
          className="w-full h-auto max-h-[420px] select-none transition-transform duration-150"
          role="img"
          aria-label={diagram.title}
        >
          {diagram.imageUrl ? (
            <image
              href={diagram.imageUrl}
              x="0"
              y="0"
              width="800"
              height="500"
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            (diagram.svgElements || []).map((el, i) => (
              <SvgPrimitive key={i} el={el} />
            ))
          )}

          {showPins &&
            hotspots.map((hs, idx) => {
              const isSelected = !quizMode && selectedHotspot?.id === hs.id;
              const isQuizReveal = quizMode && quizFeedback && currentTarget?.id === hs.id;

              return (
                <g
                  key={hs.id}
                  transform={`translate(${hs.x}, ${hs.y})`}
                  onClick={() => handlePinClick(hs)}
                  onMouseEnter={() => {
                    if (!quizMode) setSelectedHotspotId(hs.id);
                  }}
                  className="cursor-pointer group"
                >
                  {(isSelected || isQuizReveal) && (
                    <circle r="17" fill="#40976D" opacity="0.25" />
                  )}
                  <circle
                    r="12"
                    fill={isQuizReveal ? '#16A34A' : isSelected ? '#D97706' : '#123E33'}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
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
                </g>
              );
            })}
        </svg>
      </div>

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

        <div className="text-[11px] text-[var(--za-muted)] pt-1 border-t border-[var(--za-border)]/60 flex items-center justify-between">
          <span>Source: {attribution}</span>
        </div>
      </div>
    </div>
  );
}

export default InteractiveDiagram;
