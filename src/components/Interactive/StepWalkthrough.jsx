import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, PlayCircle } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function StepWalkthrough({ walkthrough }) {
  const [stepIdx, setStepIdx] = useState(0);

  if (!walkthrough || !walkthrough.steps?.length) return null;

  const steps = walkthrough.steps;
  const current = steps[stepIdx] || steps[0];

  return (
    <div className="print-break-inside-avoid rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <PlayCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              <FormattedText text={walkthrough.title} />
            </h3>
            {walkthrough.subtitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <FormattedText text={walkthrough.subtitle} />
              </p>
            )}
          </div>
        </div>

        <span className="text-xs font-semibold text-teal-700 dark:text-teal-400">
          Stage {stepIdx + 1} of {steps.length}
        </span>
      </div>

      {/* Stage Stepper Pills */}
      <div className="no-print px-5 py-3 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5 bg-white dark:bg-slate-900">
        {steps.map((st, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              idx === stepIdx
                ? 'bg-teal-700 text-white shadow-xs'
                : idx < stepIdx
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {idx + 1}. <FormattedText text={st.shortLabel || st.title} />
          </button>
        ))}
      </div>

      {/* Current Stage Body */}
      <div className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-slate-900 dark:text-white">
            Stage {stepIdx + 1}: <FormattedText text={current.title} />
          </h4>
          {current.badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800">
              {current.badge}
            </span>
          )}
        </div>

        {current.visualNote && (
          <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/60 p-3.5 text-xs sm:text-sm text-teal-950 dark:text-teal-200 font-medium">
            <FormattedText text={current.visualNote} />
          </div>
        )}

        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {(current.points || []).map((pt, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400 shrink-0" />
              <span>
                <FormattedText text={pt} />
              </span>
            </li>
          ))}
        </ul>

        <div className="no-print pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous Stage
          </button>

          <button
            type="button"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Next Stage
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default StepWalkthrough;
