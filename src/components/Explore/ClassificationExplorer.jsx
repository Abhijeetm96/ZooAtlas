import React, { useState } from 'react';
import { GitBranch, Layers, CheckCircle2, Info } from 'lucide-react';
import {
  MODERN_PHYLOGENETIC_CLADES,
  CONVENTIONAL_CLASSIFICATION,
} from '../../data/classificationTree';

export function ClassificationExplorer() {
  const [viewMode, setViewMode] = useState('conventional'); // 'conventional' | 'phylogenetic'
  const [selectedGroupId, setSelectedGroupId] = useState(CONVENTIONAL_CLASSIFICATION[0].id);

  const selectedGroup =
    CONVENTIONAL_CLASSIFICATION.find((g) => g.id === selectedGroupId) ||
    CONVENTIONAL_CLASSIFICATION[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
            Chordate & Deuterostome Classification Explorer
          </h2>
          <p className="text-sm text-[var(--za-muted)]">
            Switch between conventional B.Sc. exam taxonomy (up to Orders) and modern phylogenomic clades.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-1">
          <button
            type="button"
            onClick={() => setViewMode('conventional')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              viewMode === 'conventional'
                ? 'bg-[#123E33] text-white'
                : 'text-[var(--za-muted)] hover:text-[var(--za-text)]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            B.Sc. Taxonomy (Up to Orders)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('phylogenetic')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              viewMode === 'phylogenetic'
                ? 'bg-[#123E33] text-white'
                : 'text-[var(--za-muted)] hover:text-[var(--za-text)]'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            Modern Phylogenomic Clades
          </button>
        </div>
      </div>

      {viewMode === 'phylogenetic' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODERN_PHYLOGENETIC_CLADES.map((clade) => (
            <div
              key={clade.id}
              className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
                    {clade.rank}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[var(--za-text)]">
                    {clade.name}
                  </h3>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--za-muted)] mb-1.5">
                  Diagnostic Synapomorphies
                </div>
                <ul className="space-y-1 text-sm text-[var(--za-text)]">
                  {clade.synapomorphies.map((syn, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#40976D] shrink-0 mt-1" />
                      <span>{syn}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-[var(--za-border)]">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--za-muted)] mb-1">
                  Included Sister Taxa
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {clade.children.map((ch) => (
                    <span
                      key={ch}
                      className="px-2.5 py-1 rounded-lg bg-[var(--za-sage)] text-xs font-semibold text-[#123E33] dark:text-[#D8EDB9]"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>

              {clade.note && (
                <div className="flex items-start gap-2 rounded-xl bg-[var(--za-bg)] p-3 text-xs text-[var(--za-muted)]">
                  <Info className="w-3.5 h-3.5 text-[#40976D] shrink-0 mt-0.5" />
                  <span>{clade.note}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {CONVENTIONAL_CLASSIFICATION.map((grp) => (
              <button
                key={grp.id}
                type="button"
                onClick={() => setSelectedGroupId(grp.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedGroup.id === grp.id
                    ? 'bg-[#123E33] text-white border-[#123E33]'
                    : 'border-[var(--za-border)] bg-[var(--za-card)] text-[var(--za-text)] hover:border-[#40976D]'
                }`}
              >
                {grp.title}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-6 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#40976D]">
                {selectedGroup.division}
              </span>
              <h3 className="font-heading text-2xl font-bold text-[var(--za-text)] mt-0.5">
                {selectedGroup.title}
              </h3>
              <p className="text-sm text-[var(--za-muted)] mt-1">{selectedGroup.summary}</p>
            </div>

            <div className="space-y-4">
              {selectedGroup.classes.map((cls, cIdx) => (
                <div
                  key={cIdx}
                  className="rounded-xl border border-[var(--za-border)] bg-[var(--za-bg)] p-4 space-y-3"
                >
                  <div className="font-heading text-base font-bold text-[#123E33] dark:text-[#D8EDB9]">
                    {cls.name}
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-[var(--za-text)]">
                    {cls.traits.map((tr, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2">
                        <span className="text-[#40976D] font-bold">›</span>
                        <span>{tr}</span>
                      </li>
                    ))}
                  </ul>

                  {cls.examples && (
                    <div className="text-xs text-[var(--za-muted)]">
                      <strong>Examples:</strong>{' '}
                      <span className="italic">{cls.examples.join(', ')}</span>
                    </div>
                  )}

                  {cls.orders && (
                    <div className="space-y-2 pt-2 border-t border-[var(--za-border)]">
                      {cls.orders.map((ord, oIdx) => (
                        <div
                          key={oIdx}
                          className="rounded-lg bg-[var(--za-card)] border border-[var(--za-border)] p-3 text-sm"
                        >
                          <div className="font-semibold text-[var(--za-text)]">{ord.name}</div>
                          <div className="text-xs text-[var(--za-muted)] mt-0.5">{ord.traits}</div>
                          <div className="text-xs text-[#40976D] mt-1">
                            <strong>Examples:</strong> <span className="italic">{ord.examples.join(', ')}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClassificationExplorer;
