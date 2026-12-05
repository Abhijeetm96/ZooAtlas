import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export function ProgressBar({ completedCount, totalCount }) {
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="flex items-center gap-3 min-w-[160px] sm:min-w-[210px]">
      <div className="flex-1">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            Syllabus Revised
          </span>
          <span className="font-semibold text-teal-700 dark:text-teal-400">
            {completedCount}/{totalCount} ({pct}%)
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;
