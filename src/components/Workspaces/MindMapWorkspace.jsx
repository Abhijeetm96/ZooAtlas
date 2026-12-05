import React, { useState, useMemo } from 'react';
import { Network, Maximize2, Minimize2, List, GitBranch } from 'lucide-react';
import { MindMapViewer } from '../Interactive/MindMapViewer';
import { FormattedText } from '../common/FormattedText';

function flattenTree(node, depth = 0, acc = []) {
  if (!node) return acc;
  acc.push({ ...node, depth });
  for (const child of node.children || []) {
    flattenTree(child, depth + 1, acc);
  }
  return acc;
}

export function MindMapWorkspace({ units }) {
  const allMaps = useMemo(
    () =>
      units.flatMap((u) =>
        (u.mindMaps || []).map((mm) => ({
          ...mm,
          unitNumber: u.number,
          unitTitle: u.shortTitle,
          tabLabel: `U${u.number}: ${mm.tabLabel || mm.title}`,
        }))
      ),
    [units]
  );

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [viewMode, setViewMode] = useState('tree'); // 'tree' | 'list'
  const [fullscreen, setFullscreen] = useState(false);

  const activeMap = allMaps[selectedIdx] || allMaps[0];
  const flatNodes = useMemo(
    () => (activeMap ? flattenTree(activeMap.root, 0, []) : []),
    [activeMap]
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
            Zoology Atlas · Concept Hierarchies
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#203B35] dark:text-white">
            Mind Maps Workspace
          </h1>
          <p className="text-sm text-[#657C72] dark:text-[#9DB3A8] mt-1">
            {allMaps.length} interactive classification &amp; anatomical mind maps across the syllabus.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode((v) => (v === 'tree' ? 'list' : 'tree'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] text-[#203B35] dark:text-[#E6EFEA] cursor-pointer"
          >
            {viewMode === 'tree' ? (
              <>
                <List className="w-3.5 h-3.5" /> Structured List Mode
              </>
            ) : (
              <>
                <GitBranch className="w-3.5 h-3.5" /> Interactive Tree Mode
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] text-[#203B35] dark:text-[#E6EFEA] cursor-pointer"
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
        </div>
      </header>

      {/* Map Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {allMaps.map((mm, idx) => (
          <button
            key={mm.id || idx}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
              idx === selectedIdx
                ? 'bg-[#123E33] text-white border-[#123E33]'
                : 'bg-white dark:bg-[#11211C] text-[#657C72] dark:text-[#9DB3A8] border-[#E0E7E1] dark:border-[#20382F] hover:border-[#40976D]'
            }`}
          >
            <FormattedText text={mm.tabLabel} />
          </button>
        ))}
      </div>

      <div
        className={
          fullscreen
            ? 'fixed inset-4 z-50 bg-white dark:bg-[#11211C] rounded-2xl p-4 overflow-auto shadow-2xl border border-[#E0E7E1] dark:border-[#20382F]'
            : ''
        }
      >
        {fullscreen && (
          <div className="flex justify-end mb-3">
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#123E33] text-white cursor-pointer"
            >
              Close Fullscreen
            </button>
          </div>
        )}

        {viewMode === 'tree' && activeMap ? (
          <MindMapViewer mindMaps={[activeMap]} />
        ) : (
          <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 space-y-2">
            <div className="flex items-center gap-2 font-heading text-base font-bold text-[#203B35] dark:text-white mb-3">
              <Network className="w-4 h-4 text-[#40976D]" />
              <FormattedText text={activeMap?.title} />
            </div>
            {flatNodes.map((n) => (
              <div
                key={n.id}
                style={{ marginLeft: `${n.depth * 18}px` }}
                className="rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5]/60 dark:bg-[#0E1B17] px-3.5 py-2 text-xs"
              >
                <div className="font-bold text-[#123E33] dark:text-[#D8EDB9]">
                  <FormattedText text={n.label} />
                </div>
                {n.note && (
                  <div className="text-[#657C72] dark:text-[#9DB3A8] mt-0.5">
                    <FormattedText text={n.note} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MindMapWorkspace;
