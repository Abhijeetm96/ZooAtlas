import React, { useState } from 'react';
import { Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function MnemonicCard({ mnemonic }) {
  const [showBreakdown, setShowBreakdown] = useState(true);

  if (!mnemonic) return null;

  return (
    <div className="print-break-inside-avoid rounded-xl border border-amber-300/80 dark:border-amber-700/60 bg-gradient-to-br from-amber-50 to-orange-50/60 dark:from-amber-950/40 dark:to-slate-900 p-4 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Memory Hack · Mnemonic
            </span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
              <FormattedText text={mnemonic.title} />
            </h4>
          </div>
        </div>

        {mnemonic.breakdown?.length > 0 && (
          <button
            type="button"
            onClick={() => setShowBreakdown((v) => !v)}
            className="no-print text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
          >
            {showBreakdown ? (
              <>
                Hide <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Decode <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        )}
      </div>

      <div className="mt-3 rounded-lg bg-white/80 dark:bg-slate-900/70 border border-amber-200/80 dark:border-amber-800/50 px-3.5 py-2.5 text-sm font-semibold text-amber-950 dark:text-amber-200">
        <FormattedText text={mnemonic.trick} />
      </div>

      {mnemonic.explanation && (
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <FormattedText text={mnemonic.explanation} />
        </p>
      )}

      {showBreakdown && mnemonic.breakdown?.length > 0 && (
        <div className="print-expand mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {mnemonic.breakdown.map((item, idx) => (
            <div
              key={idx}
              className="flex items-baseline gap-2 text-xs bg-white/60 dark:bg-slate-800/50 rounded-md px-2.5 py-1.5 border border-amber-200/50 dark:border-amber-900/40"
            >
              <span className="font-bold text-amber-700 dark:text-amber-400 shrink-0">
                {item.key}
              </span>
              <span className="text-slate-400">→</span>
              <span className="text-slate-700 dark:text-slate-200">
                <FormattedText text={item.value} />
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MnemonicCard;
