import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function SearchBar({ units, onSelectResult }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const matches = [];
    for (const unit of units) {
      // Check unit title
      if (
        unit.title.toLowerCase().includes(q) ||
        unit.subtitle?.toLowerCase().includes(q)
      ) {
        matches.push({
          type: 'Unit',
          unitId: unit.id,
          unitNumber: unit.number,
          title: unit.title,
          snippet: unit.subtitle || '',
        });
      }

      // Check subtopics & pointers
      for (const topic of unit.topics || []) {
        let matchedSnippet = '';
        if (topic.title.toLowerCase().includes(q)) {
          matchedSnippet = topic.summary || topic.title;
        } else {
          const pointerText = (topic.pointers || [])
            .flatMap((p) => [p.title, ...(p.points || []).map((pt) => (typeof pt === 'string' ? pt : pt.text)), ...(p.points || []).flatMap((pt) => pt.subpoints || [])])
            .filter(Boolean)
            .find((str) => str.toLowerCase().includes(q));
          if (pointerText) matchedSnippet = pointerText;
        }

        if (matchedSnippet) {
          matches.push({
            type: 'Topic',
            unitId: unit.id,
            unitNumber: unit.number,
            topicId: topic.id,
            title: topic.title,
            snippet: matchedSnippet,
          });
        }
      }

      // Check mnemonics
      for (const mn of unit.mnemonics || []) {
        if (
          mn.title.toLowerCase().includes(q) ||
          mn.trick.toLowerCase().includes(q) ||
          (mn.explanation && mn.explanation.toLowerCase().includes(q))
        ) {
          matches.push({
            type: 'Mnemonic',
            unitId: unit.id,
            unitNumber: unit.number,
            section: 'mnemonics',
            title: mn.title,
            snippet: mn.trick,
          });
        }
      }
    }
    return matches.slice(0, 14);
  }, [query, units]);

  return (
    <div ref={containerRef} className="relative flex-1 max-w-md">
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search topics, scientific names, mnemonics..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 pl-9 pr-8 py-1.5 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/40 focus:border-teal-600 transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 mt-1.5 max-h-96 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl z-50 divide-y divide-slate-100 dark:divide-slate-800">
          {results.length === 0 ? (
            <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
              No matches found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            results.map((res, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onSelectResult(res);
                  setOpen(false);
                }}
                className="w-full text-left px-3.5 py-2.5 hover:bg-teal-50/70 dark:hover:bg-teal-950/40 transition-colors flex items-start gap-2.5 cursor-pointer"
              >
                <span className="mt-0.5 shrink-0">
                  {res.type === 'Mnemonic' ? (
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  ) : (
                    <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      Unit {res.unitNumber} · {res.type}
                    </span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                      <FormattedText text={res.title} />
                    </span>
                  </div>
                  {res.snippet && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                      <FormattedText text={res.snippet} />
                    </p>
                  )}
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" />
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
