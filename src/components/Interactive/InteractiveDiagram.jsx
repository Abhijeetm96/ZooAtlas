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
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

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

export function InteractiveDiagram({ diagrams = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [showPins, setShowPins] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  // Label Quiz Mode state
  const [quizMode, setQuizMode] = useState(false);
  const [quizQueue, setQuizQueue] = useState([]);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState(null); // { correct: bool, clickedLabel: string }

  if (!diagrams.length) return null;

  const diagram = diagrams[activeIdx] || diagrams[0];
  const hotspots = diagram.hotspots || [];
  const selectedHotspot =
    hotspots.find((h) => h.id === selectedHotspotId) || hotspots[0] || null;

  const startQuiz = () => {
    const shuffled = [...hotspots].sort(() => Math.random() - 0.5);
    setQuizQueue(shuffled);
    setQuizStep(0);
    setQuizScore(0);
    setQuizFeedback(null);
    setQuizMode(true);
  };

  useEffect(() => {
    setQuizMode(false);
    setQuizFeedback(null);
    setSelectedHotspotId(null);
    setZoom(1);
  }, [activeIdx, diagrams]);

  const currentTarget = quizQueue[quizStep] || null;
  const quizFinished = quizMode && quizQueue.length > 0 && quizStep >= quizQueue.length;

  const handlePinClick = (hs) => {
    if (!quizMode) {
      setSelectedHotspotId(hs.id);
      return;
    }
    if (quizFinished || !currentTarget || quizFeedback) return;

    const isCorrect = hs.id === currentTarget.id;
    if (isCorrect) {
      setQuizScore((s) => s + 1);
    }
    setQuizFeedback({
      correct: isCorrect,
      clickedLabel: hs.label,
    });
  };

  const handleNextQuiz = () => {
    setQuizFeedback(null);
    setQuizStep((s) => s + 1);
  };

  return (
    <div
      className={`${
        fullscreen
          ? 'fixed inset-4 z-50 flex flex-col shadow-2xl overflow-auto'
          : 'print-break-inside-avoid'
      } rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] shadow-2xs overflow-hidden`}
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              <FormattedText text={diagram.title} />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {quizMode
                ? 'Quiz Mode: Click the numbered pin matching the structure asked on the right!'
                : diagram.subtitle ||
                  'Click any numbered anatomical pin to inspect structure, function & exam relevance'}
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          {/* Show / Hide Labels */}
          {!quizMode && hotspots.length > 0 && (
            <button
              type="button"
              onClick={() => setShowPins((s) => !s)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] cursor-pointer"
            >
              {showPins ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showPins ? 'Hide Pins' : 'Show Pins'}
            </button>
          )}

          {/* Explore vs Quiz Mode toggle */}
          {hotspots.length > 1 && (
            <button
              type="button"
              onClick={() => {
                setShowPins(true);
                quizMode ? setQuizMode(false) : startQuiz();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                quizMode
                  ? 'bg-[#D97706] text-white border-[#D97706]'
                  : 'bg-white dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] border-[#E0E7E1] dark:border-[#20382F] hover:border-[#40976D]'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              {quizMode ? 'Exit Quiz' : 'Practice Labels'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen diagram'}
            className="p-1.5 rounded-lg border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#162B24] text-[#203B35] dark:text-[#E6EFEA] hover:border-[#40976D] cursor-pointer"
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          {/* Zoom Controls */}
          <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out diagram"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in diagram"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset diagram zoom"
              className="p-1.5 border-l border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Multi-diagram tabs */}
      {diagrams.length > 1 && (
        <div className="no-print px-5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5 bg-white dark:bg-slate-900">
          {diagrams.map((d, idx) => (
            <button
              key={d.id || idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                idx === activeIdx
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <FormattedText text={d.tabLabel || d.title} />
            </button>
          ))}
        </div>
      )}

      {/* Diagram + Info / Quiz Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-slate-800">
        {/* SVG Canvas */}
        <div className="lg:col-span-2 p-4 sm:p-6 bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-center overflow-auto">
          <svg
            viewBox={diagram.viewBox || '0 0 800 500'}
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
            className="w-full h-auto max-h-[440px] select-none transition-transform duration-150 bg-white rounded-xl"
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

            {showPins && hotspots.map((hs, idx) => {
              const isSelected = !quizMode && selectedHotspot?.id === hs.id;
              const isQuizTargetReveal =
                quizMode && quizFeedback && currentTarget?.id === hs.id;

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
                  {(isSelected || isQuizTargetReveal) && (
                    <circle r="17" className="fill-teal-500/20 animate-ping" />
                  )}
                  <circle
                    r="12"
                    className={`transition-all ${
                      isQuizTargetReveal
                        ? 'fill-emerald-600 stroke-white'
                        : isSelected
                        ? 'fill-amber-500 stroke-white'
                        : 'fill-teal-700 stroke-white group-hover:fill-amber-500'
                    }`}
                    strokeWidth="2.5"
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-white text-[11px] font-bold pointer-events-none"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Panel: Explore Info OR Quiz Challenge */}
        <div className="p-4 sm:p-5 flex flex-col justify-between bg-white dark:bg-slate-900">
          {quizMode ? (
            <div className="space-y-4">
              {quizFinished ? (
                <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 text-center space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Label Quiz Complete!
                  </div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">
                    {quizScore} / {quizQueue.length}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {quizScore === quizQueue.length
                      ? '100% anatomical accuracy! Ready for the diagram question.'
                      : 'Great practice! Retry to lock in every label.'}
                  </p>
                  <button
                    type="button"
                    onClick={startQuiz}
                    className="w-full py-2 rounded-lg text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 cursor-pointer"
                  >
                    Retry Label Quiz
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span>
                      Question {quizStep + 1} of {quizQueue.length}
                    </span>
                    <span className="text-teal-700 dark:text-teal-400">
                      Score: {quizScore}
                    </span>
                  </div>

                  <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
                      Locate on Diagram:
                    </div>
                    <div className="text-base font-bold text-slate-900 dark:text-white">
                      <FormattedText text={currentTarget?.structure} />
                    </div>
                  </div>

                  {quizFeedback && (
                    <div
                      className={`rounded-xl border p-3.5 text-xs space-y-2 ${
                        quizFeedback.correct
                          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                          : 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold">
                        {quizFeedback.correct ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            Correct!
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-rose-600" />
                            You clicked: {quizFeedback.clickedLabel} (Green pin shows correct spot)
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={handleNextQuiz}
                        className="w-full py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 cursor-pointer"
                      >
                        Next Structure →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : selectedHotspot ? (
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    Pin #{hotspots.findIndex((h) => h.id === selectedHotspot.id) + 1} · Anatomical Structure
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    <FormattedText text={selectedHotspot.structure} />
                  </h4>
                </div>
                {selectedHotspotId && (
                  <button
                    type="button"
                    onClick={() => setSelectedHotspotId(null)}
                    className="no-print p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                    aria-label="Reset pin selection"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-100 dark:border-slate-800 space-y-2 text-xs leading-relaxed">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1 mb-0.5">
                    <Info className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    Structure &amp; Function
                  </span>
                  <p className="text-slate-600 dark:text-slate-300">
                    <FormattedText text={selectedHotspot.functionText} />
                  </p>
                </div>

                {selectedHotspot.examRelevance && (
                  <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700">
                    <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1 mb-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Exam Relevance
                    </span>
                    <p className="text-slate-700 dark:text-slate-200">
                      <FormattedText text={selectedHotspot.examRelevance} />
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-500">
              Click any pin on the diagram to view anatomical details.
            </div>
          )}

          {/* Quick Pin Pills (hidden in Quiz Mode so labels aren't spoiled!) */}
          {!quizMode && (
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Labeled Parts ({hotspots.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {showPins && hotspots.map((hs, idx) => {
                  const active = selectedHotspot?.id === hs.id;
                  return (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(hs.id)}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                      }`}
                    >
                      {idx + 1}. <FormattedText text={hs.label} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default InteractiveDiagram;
