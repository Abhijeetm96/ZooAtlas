import React from 'react';
import {
  ListOrdered,
  Eye,
  Sparkles,
  Bookmark,
  Award,
  X,
  CheckCircle2,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function TableOfContents({
  unit,
  topic,
  sections = [],
  diagrams = [],
  mnemonics = [],
  isBookmarked,
  isRevised,
  onJumpToSection,
  onJumpToVisuals,
  onToggleBookmark,
  isOpen,
  onClose,
}) {
  if (!unit || !isOpen) return null;

  const doneCount = (unit.topics || []).filter((t) => isRevised?.(t.id)).length;
  const totalCount = unit.topics?.length || 0;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  // Extract key bolded terms from current topic/sections
  const keyTerms = [];
  const termSet = new Set();
  for (const sec of sections) {
    for (const pt of sec.points || []) {
      const str = typeof pt === 'string' ? pt : pt.text;
      const matches = str.match(/\*\*([^*]{3,32})\*\*/g) || [];
      for (const m of matches) {
        const clean = m.slice(2, -2).replace(/:$/, '');
        if (!termSet.has(clean) && keyTerms.length < 8) {
          termSet.add(clean);
          keyTerms.push(clean);
        }
      }
    }
  }

  const content = (
    <div className="p-4 space-y-5 text-xs">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#657C72] dark:text-[#9DB3A8]">
          On This Page
        </span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-md text-[#657C72] hover:text-[#203B35] dark:hover:text-white cursor-pointer"
          aria-label="Collapse right panel"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Chapter Progress */}
      <div className="rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5]/70 dark:bg-[#0E1B17] p-3 space-y-2">
        <div className="flex items-center justify-between font-semibold text-[#203B35] dark:text-[#E6EFEA]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#40976D]" />
            Unit {unit.number} Progress
          </span>
          <span>{pct}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-[#E0E7E1] dark:bg-[#20382F] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#40976D]"
            style={{ width: `${pct}%` }}
          />
        </div>
        {topic && (
          <button
            type="button"
            onClick={onToggleBookmark}
            className={`w-full mt-1 py-1.5 px-2.5 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-[#D8EDB9] border-[#40976D] text-[#123E33]'
                : 'bg-white dark:bg-[#11211C] border-[#E0E7E1] dark:border-[#20382F] text-[#203B35] dark:text-[#E6EFEA]'
            }`}
          >
            <Bookmark className="w-3 h-3" />
            {isBookmarked ? 'Bookmarked Topic' : 'Bookmark Topic'}
          </button>
        )}
      </div>

      {/* Chapter Contents */}
      {sections.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#203B35] dark:text-[#E6EFEA]">
            <ListOrdered className="w-3.5 h-3.5 text-[#40976D]" />
            Chapter Contents
          </div>
          <div className="space-y-1 pl-1">
            {sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onJumpToSection?.(sec.id)}
                className="w-full text-left py-1 px-2 rounded-lg text-[#657C72] dark:text-[#9DB3A8] hover:text-[#123E33] dark:hover:text-[#D8EDB9] hover:bg-[#F5F7F5] dark:hover:bg-[#162B24] transition-colors leading-snug cursor-pointer"
              >
                <FormattedText text={sec.title} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Key Terminology */}
      {keyTerms.length > 0 && (
        <div className="space-y-2">
          <div className="font-bold text-[#203B35] dark:text-[#E6EFEA]">
            Key Terminology
          </div>
          <div className="flex flex-wrap gap-1.5">
            {keyTerms.map((term, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md bg-[#F5F7F5] dark:bg-[#162B24] border border-[#E0E7E1] dark:border-[#20382F] text-[11px] font-medium text-[#203B35] dark:text-[#CBDAD2]"
              >
                {term}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Related Diagrams */}
      {diagrams.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#203B35] dark:text-[#E6EFEA]">
            <Eye className="w-3.5 h-3.5 text-[#40976D]" />
            Related Diagrams ({diagrams.length})
          </div>
          <div className="space-y-1">
            {diagrams.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onJumpToVisuals?.()}
                className="w-full text-left px-2.5 py-1.5 rounded-lg border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5]/60 dark:bg-[#162B24] hover:border-[#40976D] text-[11px] font-medium text-[#203B35] dark:text-[#CBDAD2] cursor-pointer"
              >
                <FormattedText text={d.tabLabel || d.title} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Exam Tags */}
      {topic?.examTags?.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#203B35] dark:text-[#E6EFEA]">
            <Award className="w-3.5 h-3.5 text-[#D97706]" />
            Exam Weightage
          </div>
          <div className="flex flex-wrap gap-1.5">
            {topic.examTags.map((tag, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#D8EDB9]/60 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Memory Shortcuts */}
      {mnemonics.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#203B35] dark:text-[#E6EFEA]">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            Memory Shortcuts
          </div>
          {mnemonics.slice(0, 2).map((mn) => (
            <div
              key={mn.id}
              className="rounded-xl border border-[#D97706]/30 bg-amber-50/60 dark:bg-amber-950/20 p-2.5 text-[11px] text-[#203B35] dark:text-[#E6EFEA]"
            >
              <div className="font-bold text-[#D97706] mb-0.5">{mn.title}</div>
              <FormattedText text={mn.trick} />
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <aside
      aria-label="Contextual chapter outline"
      className="no-print hidden xl:block w-64 shrink-0 border-l border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] h-[calc(100vh-3.5rem)] sticky top-14 overflow-y-auto"
    >
      {content}
    </aside>
  );
}

export default TableOfContents;
