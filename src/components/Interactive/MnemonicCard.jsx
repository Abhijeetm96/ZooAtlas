import React, { useState } from 'react';
import { Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function MnemonicCard({ mnemonic }) {
  const [showBreakdown, setShowBreakdown] = useState(true);

  if (!mnemonic) return null;

  return (
    <div className="print-break-inside-avoid rounded-2xl border border-[#D97706]/35 bg-amber-50/50 dark:bg-amber-950/20 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#D97706]/15 text-[#D97706] flex items-center justify-center shrink-0">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97706]">
              Memory Shortcut
            </span>
            <h4 className="font-heading text-sm font-bold text-[var(--za-text)] leading-snug">
              <FormattedText text={mnemonic.title} />
            </h4>
          </div>
        </div>

        {mnemonic.breakdown?.length > 0 && (
          <button
            type="button"
            onClick={() => setShowBreakdown((v) => !v)}
            className="no-print text-xs font-semibold text-[#D97706] hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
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

      <div className="mt-3 rounded-xl bg-[var(--za-card)] border border-[var(--za-border)] px-3.5 py-2.5 text-sm font-semibold text-[var(--za-text)]">
        <FormattedText text={mnemonic.trick} />
      </div>

      {mnemonic.explanation && (
        <p className="mt-2 text-xs text-[var(--za-muted)] leading-relaxed">
          <FormattedText text={mnemonic.explanation} />
        </p>
      )}

      {showBreakdown && mnemonic.breakdown?.length > 0 && (
        <div className="print-expand mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {mnemonic.breakdown.map((item, idx) => (
            <div
              key={idx}
              className="flex items-baseline gap-2 text-xs bg-[var(--za-card)] rounded-lg px-3 py-2 border border-[var(--za-border)]"
            >
              <span className="font-bold text-[#D97706] shrink-0">
                {item.key}
              </span>
              <span className="text-[var(--za-muted)]">→</span>
              <span className="text-[var(--za-text)]">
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
