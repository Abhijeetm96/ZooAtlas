import React, { useState } from 'react';
import {
  BookOpen,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  GraduationCap,
  ChevronDown,
  ArrowRight,
  GitBranch,
  Info,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { InteractiveDiagram } from '../Interactive/InteractiveDiagram';
import { InteractiveSimulation } from '../Interactive/InteractiveSimulation';
import { MnemonicCard } from '../Interactive/MnemonicCard';

export function AcademicContentRenderer({
  blocks = [],
  depthMode = 'detailed',
  diagramsById = {},
  savedDiagrams = {},
  onToggleSaveDiagram,
  onOpenDiagram,
}) {
  const [revealedRecall, setRevealedRecall] = useState({});
  const [expandedWorked, setExpandedWorked] = useState({});

  if (!blocks || blocks.length === 0) return null;

  return (
    <div className="space-y-5">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'heading': {
            const Tag = block.level === 3 ? 'h3' : 'h2';
            return (
              <Tag
                key={idx}
                className={`font-heading font-bold text-[#123E33] dark:text-[#D8EDB9] pt-2 ${
                  block.level === 3 ? 'text-lg' : 'text-2xl border-b border-[var(--za-border)]/70 pb-2'
                }`}
              >
                <FormattedText text={block.text} />
              </Tag>
            );
          }

          case 'paragraph':
            return (
              <div key={idx} className="reading-prose max-w-3xl text-[var(--za-text)]">
                <FormattedText text={block.text} />
              </div>
            );

          case 'definition':
            return (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {block.simpleExplanation && (
                  <div className="rounded-xl bg-[var(--za-cat-bio)] border border-[var(--za-border)] p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                      <Lightbulb className="w-3.5 h-3.5 text-[#40976D]" />
                      In Simple Terms
                    </div>
                    <p className="reading-body text-[var(--za-text)]">
                      <FormattedText text={block.simpleExplanation} />
                    </p>
                  </div>
                )}
                {block.technicalDefinition && (
                  <div className="rounded-xl bg-[var(--za-sage)] border border-[var(--za-border)] p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                      <BookOpen className="w-3.5 h-3.5 text-[#40976D]" />
                      Technical Definition
                    </div>
                    <p className="reading-prose text-[var(--za-text)]">
                      <FormattedText text={block.technicalDefinition} />
                    </p>
                  </div>
                )}
              </div>
            );

          case 'detailedExplanation':
            return (
              <div key={idx} className="space-y-2 max-w-3xl">
                <div className="reading-prose text-[var(--za-text)]">
                  <FormattedText text={block.text} />
                </div>
                {depthMode !== 'quick' && block.subpoints?.length > 0 && (
                  <ul className="pl-5 border-l-2 border-[#D8EDB9] dark:border-[#284737] space-y-2 text-[15.5px] leading-relaxed text-[var(--za-muted)]">
                    {block.subpoints.map((sub, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <span className="text-[#40976D] font-bold">›</span>
                        <span>
                          <FormattedText text={sub} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );

          case 'bullets':
            if (depthMode === 'quick' && block.title === 'Learning Objectives') return null;
            return (
              <div
                key={idx}
                className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 space-y-2 max-w-3xl"
              >
                {block.title && (
                  <div className="text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                    {block.title}
                  </div>
                )}
                <ul className="space-y-1.5 text-sm text-[var(--za-text)]">
                  {(block.items || []).map((item, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-2">
                      <span className="text-[#40976D] font-bold">•</span>
                      <span>
                        <FormattedText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );

          case 'scientificFigure':
          case 'specimenPhoto':
          case 'interactiveDiagram': {
            const diag = diagramsById[block.diagramId];
            if (!diag) return null;
            return (
              <div key={idx} className="my-2">
                <InteractiveDiagram
                  diagrams={[diag]}
                  savedDiagrams={savedDiagrams}
                  onToggleSave={onToggleSaveDiagram}
                  onView={onOpenDiagram}
                />
              </div>
            );
          }

          case 'comparativeTable':
            if (depthMode === 'quick') return null;
            return (
              <div key={idx} className="space-y-2">
                {block.title && (
                  <h3 className="font-heading text-lg font-bold text-[#123E33] dark:text-[#D8EDB9]">
                    {block.title}
                  </h3>
                )}
                <div className="overflow-x-auto rounded-xl border border-[var(--za-border)] bg-[var(--za-card)]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[var(--za-sage)] text-xs uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                      <tr>
                        {(block.columns || []).map((col, cIdx) => (
                          <th key={cIdx} className="px-4 py-2.5 font-bold">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--za-border)]">
                      {(block.rows || []).map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`px-4 py-2.5 ${
                                cellIdx === 0 ? 'font-semibold text-[var(--za-text)]' : 'text-[var(--za-muted)]'
                              }`}
                            >
                              <FormattedText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

          case 'classificationTree':
            return (
              <div
                key={idx}
                className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 space-y-2 max-w-3xl"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                  <GitBranch className="w-3.5 h-3.5 text-[#40976D]" />
                  {block.title || 'Classification Hierarchy'}
                </div>
                <ul className="space-y-1.5 pl-3 border-l-2 border-[#40976D] text-sm">
                  {(block.branches || []).map((b, bIdx) => (
                    <li key={bIdx}>
                      <FormattedText text={b} />
                    </li>
                  ))}
                </ul>
              </div>
            );

          case 'physiologicalFlowchart':
            return (
              <div
                key={idx}
                className="rounded-xl border border-[var(--za-border)] bg-[var(--za-sage)]/50 p-4 space-y-3"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#123E33] dark:text-[#D8EDB9]">
                  {block.title || 'Physiological Sequence'}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(block.steps || []).map((step, sIdx) => (
                    <React.Fragment key={sIdx}>
                      <div className="rounded-lg bg-[var(--za-card)] border border-[var(--za-border)] px-3 py-2 text-xs sm:text-sm font-medium text-[var(--za-text)]">
                        <span className="text-[#40976D] font-bold mr-1.5">{sIdx + 1}.</span>
                        <FormattedText text={step} />
                      </div>
                      {sIdx < block.steps.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#40976D] shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            );

          case 'scientificNote': {
            const isTrap = (block.title || '').toLowerCase().includes('trap');
            return (
              <div
                key={idx}
                className={`rounded-xl border p-4 space-y-1.5 max-w-3xl ${
                  isTrap
                    ? 'border-[#D97706]/30 bg-[#FFFBEB] dark:bg-[#291F0E]/60'
                    : 'border-[var(--za-border)] bg-[var(--za-cat-bio)]'
                }`}
              >
                <div
                  className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                    isTrap ? 'text-[#B45309] dark:text-[#FCD34D]' : 'text-[#123E33] dark:text-[#D8EDB9]'
                  }`}
                >
                  {isTrap ? <AlertTriangle className="w-3.5 h-3.5" /> : <Info className="w-3.5 h-3.5 text-[#40976D]" />}
                  {block.title || 'Scientific Note'}
                </div>
                {block.text && (
                  <p className="text-sm text-[var(--za-text)]">
                    <FormattedText text={block.text} />
                  </p>
                )}
                {block.items?.length > 0 && (
                  <ul className="space-y-1 text-sm text-[var(--za-text)]">
                    {block.items.map((it, iIdx) => (
                      <li key={iIdx}>• <FormattedText text={it} /></li>
                    ))}
                  </ul>
                )}
              </div>
            );
          }

          case 'simulation':
            return block.sim ? (
              <div key={idx}>
                <InteractiveSimulation simulations={[block.sim]} />
              </div>
            ) : null;

          case 'mnemonic':
            return block.mnemonic ? (
              <div key={idx}>
                <MnemonicCard mnemonic={block.mnemonic} />
              </div>
            ) : null;

          case 'recallQuestion': {
            const isShown = Boolean(revealedRecall[idx]);
            return (
              <div
                key={idx}
                className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 space-y-2 max-w-3xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2 text-sm font-semibold text-[var(--za-text)]">
                    <HelpCircle className="w-4 h-4 text-[#40976D] shrink-0 mt-0.5" />
                    <FormattedText text={block.question} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setRevealedRecall((p) => ({ ...p, [idx]: !p[idx] }))}
                    className="shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9] cursor-pointer"
                  >
                    {isShown ? 'Hide' : 'Show Answer'}
                  </button>
                </div>
                {isShown && (
                  <div className="pt-2 border-t border-[var(--za-border)] text-sm text-[var(--za-text)]">
                    <FormattedText text={block.answer} />
                  </div>
                )}
              </div>
            );
          }

          case 'workedExamAnswer': {
            const isOpen = Boolean(expandedWorked[idx]);
            return (
              <div
                key={idx}
                className="rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] overflow-hidden max-w-3xl"
              >
                <button
                  type="button"
                  onClick={() => setExpandedWorked((p) => ({ ...p, [idx]: !p[idx] }))}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="w-4 h-4 text-[#40976D] shrink-0" />
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#123E33] text-white">
                      {block.marks || '4M'}
                    </span>
                    <span className="text-sm font-semibold text-[var(--za-text)]">
                      <FormattedText text={block.question} />
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--za-muted)] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-[var(--za-border)] space-y-1.5 text-sm text-[var(--za-text)]">
                    {block.sourceLabel && (
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
                        {block.sourceLabel}
                      </div>
                    )}
                    <div className="whitespace-pre-line leading-relaxed">
                      <FormattedText text={block.answer} />
                    </div>
                  </div>
                )}
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
