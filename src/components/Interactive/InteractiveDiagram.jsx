import React, { useState } from 'react';
import { Eye, Info, X, Sparkles } from 'lucide-react';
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

  if (!diagrams.length) return null;

  const diagram = diagrams[activeIdx] || diagrams[0];
  const hotspots = diagram.hotspots || [];
  const selectedHotspot =
    hotspots.find((h) => h.id === selectedHotspotId) || hotspots[0] || null;

  return (
    <div className="print-break-inside-avoid rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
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
              {diagram.subtitle ||
                'Click any numbered anatomical pin to inspect structure, function & exam relevance'}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-700 border border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70">
          Diagram Important
        </span>
      </div>

      {/* Multi-diagram tabs */}
      {diagrams.length > 1 && (
        <div className="no-print px-5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5 bg-white dark:bg-slate-900">
          {diagrams.map((d, idx) => (
            <button
              key={d.id || idx}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setSelectedHotspotId(null);
              }}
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

      {/* Diagram + Info Card Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-slate-800">
        {/* SVG Canvas */}
        <div className="lg:col-span-2 p-4 sm:p-6 bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-center relative">
          <svg
            viewBox={diagram.viewBox || '0 0 800 380'}
            className="w-full h-auto max-h-[420px] select-none"
            role="img"
            aria-label={diagram.title}
          >
            {/* Base anatomical shapes */}
            {(diagram.svgElements || []).map((el, i) => (
              <SvgPrimitive key={i} el={el} />
            ))}

            {/* Clickable Hotspot Pins */}
            {hotspots.map((hs, idx) => {
              const isSelected = selectedHotspot?.id === hs.id;
              return (
                <g
                  key={hs.id}
                  transform={`translate(${hs.x}, ${hs.y})`}
                  onClick={() => setSelectedHotspotId(hs.id)}
                  onMouseEnter={() => setSelectedHotspotId(hs.id)}
                  className="cursor-pointer group"
                >
                  {isSelected && (
                    <circle
                      r="17"
                      className="fill-teal-500/20 animate-ping"
                    />
                  )}
                  <circle
                    r="12"
                    className={`transition-all ${
                      isSelected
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

        {/* Info Card + Hotspot Index */}
        <div className="p-4 sm:p-5 flex flex-col justify-between bg-white dark:bg-slate-900">
          {selectedHotspot ? (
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

          {/* Quick Pin Pills */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
              Labeled Parts ({hotspots.length})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {hotspots.map((hs, idx) => {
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
        </div>
      </div>
    </div>
  );
}

export default InteractiveDiagram;
