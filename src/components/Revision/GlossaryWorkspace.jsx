import React, { useState, useMemo } from 'react';
import { Search, BookOpen, ArrowUpRight } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../../data/glossary';

export function GlossaryWorkspace({ onOpenTopic }) {
  const [query, setQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState('ALL');

  const letters = useMemo(() => {
    const set = new Set(GLOSSARY_ENTRIES.map((e) => e.term[0].toUpperCase()));
    return ['ALL', ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const matchesLetter =
        activeLetter === 'ALL' || entry.term[0].toUpperCase() === activeLetter;
      if (!matchesLetter) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.simpleExplanation.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, activeLetter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
            Scientific Zoology Glossary
          </h2>
          <p className="text-sm text-[var(--za-muted)]">
            Technical definitions, plain-language explanations, and evolutionary context across Units I–VIII.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[var(--za-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter terms..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[var(--za-border)] bg-[var(--za-card)] text-sm text-[var(--za-text)]"
          />
        </div>
      </div>

      {/* A-Z Jump Pills */}
      <div className="flex flex-wrap gap-1.5">
        {letters.map((lt) => (
          <button
            key={lt}
            type="button"
            onClick={() => setActiveLetter(lt)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
              activeLetter === lt
                ? 'bg-[#123E33] text-white'
                : 'bg-[var(--za-card)] border border-[var(--za-border)] text-[var(--za-muted)] hover:text-[var(--za-text)]'
            }`}
          >
            {lt}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((entry) => (
          <div
            key={entry.id}
            className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-heading text-lg font-bold text-[#123E33] dark:text-[#D8EDB9] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#40976D] shrink-0" />
                {entry.term}
              </h3>
              {onOpenTopic && entry.unitId && entry.topicId && (
                <button
                  type="button"
                  onClick={() => onOpenTopic(entry.unitId.replace('unit', 'unit-'), entry.topicId)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#40976D] hover:underline shrink-0 cursor-pointer"
                >
                  Open unit <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <p className="text-sm text-[var(--za-text)] leading-relaxed">{entry.definition}</p>

            <div className="rounded-xl bg-[var(--za-sage)] p-3 text-xs text-[#123E33] dark:text-[#D8EDB9]">
              <strong>In simple terms:</strong> {entry.simpleExplanation}
            </div>

            {entry.context && (
              <div className="text-xs text-[var(--za-muted)]">
                <strong>Exam context:</strong> {entry.context}
              </div>
            )}

            {entry.relatedTerms?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {entry.relatedTerms.map((rt) => (
                  <button
                    key={rt}
                    type="button"
                    onClick={() => {
                      setActiveLetter('ALL');
                      setQuery(rt);
                    }}
                    className="px-2 py-0.5 rounded-md bg-[var(--za-bg)] border border-[var(--za-border)] text-[11px] text-[var(--za-muted)] hover:text-[var(--za-text)] cursor-pointer"
                  >
                    {rt}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-8 text-center text-sm text-[var(--za-muted)]">
          No glossary terms match "{query}".
        </div>
      )}
    </div>
  );
}

export default GlossaryWorkspace;
