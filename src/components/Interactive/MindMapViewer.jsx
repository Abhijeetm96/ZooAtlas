import React, { useState } from 'react';
import {
  Network,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronRight,
  ChevronDown,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

function MindMapNode({ node, depth = 0, expandedMap, onToggle }) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedMap[node.id] ?? depth < 2;

  const depthColors = [
    'bg-teal-700 text-white border-teal-800 shadow-sm',
    'bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 border-teal-300 dark:border-teal-700',
    'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700',
    'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700/80',
  ];

  const badgeStyle = depthColors[Math.min(depth, depthColors.length - 1)];

  return (
    <div className="relative">
      <div className="flex items-start gap-2">
        {hasChildren ? (
          <button
            type="button"
            onClick={() => onToggle(node.id)}
            className={`mt-1 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors cursor-pointer ${
              isExpanded
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-600 hover:border-teal-500'
            }`}
            aria-label={isExpanded ? 'Collapse node' : 'Expand node'}
          >
            {isExpanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>
        ) : (
          <span className="mt-2.5 w-2 h-2 rounded-full bg-teal-500/60 shrink-0 ml-1.5 mr-1.5" />
        )}

        <div
          onClick={() => hasChildren && onToggle(node.id)}
          className={`rounded-xl border px-3 py-2 text-xs sm:text-sm transition-all ${badgeStyle} ${
            hasChildren ? 'cursor-pointer hover:shadow-xs' : ''
          }`}
        >
          <div className="font-semibold leading-snug">
            <FormattedText text={node.label} />
          </div>
          {node.note && (
            <div
              className={`text-[11px] mt-0.5 leading-snug ${
                depth === 0
                  ? 'text-teal-100'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <FormattedText text={node.note} />
            </div>
          )}
        </div>
      </div>

      {hasChildren && isExpanded && (
        <div className="ml-4 pl-4 mt-2 space-y-2 border-l-2 border-teal-200 dark:border-teal-800/70">
          {node.children.map((child) => (
            <MindMapNode
              key={child.id}
              node={child}
              depth={depth + 1}
              expandedMap={expandedMap}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function collectAllIds(node, acc = {}) {
  if (!node) return acc;
  acc[node.id] = true;
  (node.children || []).forEach((c) => collectAllIds(c, acc));
  return acc;
}

export function MindMapViewer({ mindMaps = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [expandedMap, setExpandedMap] = useState({});

  if (!mindMaps.length) return null;

  const activeMap = mindMaps[activeIndex] || mindMaps[0];

  const handleToggle = (id) => {
    setExpandedMap((prev) => {
      const current = prev[id];
      return { ...prev, [id]: current === undefined ? false : !current };
    });
  };

  const expandAll = () => {
    setExpandedMap(collectAllIds(activeMap.root, {}));
  };

  const collapseAll = () => {
    const collapsed = {};
    const walk = (n) => {
      collapsed[n.id] = false;
      (n.children || []).forEach(walk);
    };
    walk(activeMap.root);
    collapsed[activeMap.root.id] = true;
    setExpandedMap(collapsed);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <Network className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              <FormattedText text={activeMap.title} />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any branch to expand or collapse hierarchy
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={expandAll}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            Collapse
          </button>
          <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
              aria-label="Zoom out"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.3, +(z + 0.1).toFixed(2)))}
              aria-label="Zoom in"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="p-1.5 border-l border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Multi-map selector tabs */}
      {mindMaps.length > 1 && (
        <div className="no-print px-5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5 bg-white dark:bg-slate-900">
          {mindMaps.map((mm, idx) => (
            <button
              key={mm.id || idx}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setExpandedMap({});
              }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                idx === activeIndex
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <FormattedText text={mm.tabLabel || mm.title} />
            </button>
          ))}
        </div>
      )}

      {/* Tree Canvas */}
      <div className="p-5 overflow-x-auto bg-slate-50/40 dark:bg-slate-950/40">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top left',
          }}
          className="transition-transform duration-150 min-w-[320px]"
        >
          <MindMapNode
            node={activeMap.root}
            depth={0}
            expandedMap={expandedMap}
            onToggle={handleToggle}
          />
        </div>
      </div>
    </div>
  );
}

export default MindMapViewer;
