import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  X,
  BookOpen,
  Eye,
  Network,
  Sparkles,
  Award,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { GLOSSARY_ENTRIES } from '../../data/glossary';
import { MODERN_PHYLOGENETIC_CLADES } from '../../data/classificationTree';
import { ALL_CONCEPTS } from '../../data/concepts/index';

const CATEGORY_META = {
  Concepts: { icon: BookOpen, color: 'text-[#40976D]' },
  Topics: { icon: BookOpen, color: 'text-[#40976D]' },
  Subtopics: { icon: Layers, color: 'text-[#123E33] dark:text-[#7CCFA4]' },
  Glossary: { icon: BookOpen, color: 'text-[#40976D]' },
  Classification: { icon: Network, color: 'text-[#40976D]' },
  Diagrams: { icon: Eye, color: 'text-[#40976D]' },
  'Mind Maps': { icon: Network, color: 'text-[#40976D]' },
  Mnemonics: { icon: Sparkles, color: 'text-[#D97706]' },
  'Exam Questions': { icon: Award, color: 'text-[#16A34A]' },
};

export function CommandSearch({
  units,
  unitExtras = {},
  isOpen,
  onOpen,
  onClose,
  onSelectResult,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onOpen();
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const items = [];

    for (const unit of units) {
      for (const topic of unit.topics || []) {
        if (
          topic.title.toLowerCase().includes(q) ||
          topic.summary?.toLowerCase().includes(q)
        ) {
          items.push({
            category: 'Topics',
            unitId: unit.id,
            unitNumber: unit.number,
            topicId: topic.id,
            title: topic.title,
            subtitle: `Unit ${unit.number} · ${unit.shortTitle}`,
          });
        }

        for (const sec of topic.pointers || []) {
          const textMatch =
            sec.title.toLowerCase().includes(q) ||
            (sec.points || []).some((pt) => {
              const str = typeof pt === 'string' ? pt : pt.text;
              const subStr = typeof pt === 'string' ? '' : (pt.subpoints || []).join(' ');
              return str.toLowerCase().includes(q) || subStr.toLowerCase().includes(q);
            });
          if (textMatch) {
            items.push({
              category: 'Subtopics',
              unitId: unit.id,
              unitNumber: unit.number,
              topicId: topic.id,
              sectionId: sec.id,
              title: sec.title,
              subtitle: `Unit ${unit.number} · ${topic.title}`,
            });
          }
        }
      }

      for (const diag of unit.diagrams || []) {
        const hsMatch = (diag.hotspots || []).some(
          (h) =>
            h.structure.toLowerCase().includes(q) ||
            h.functionText.toLowerCase().includes(q)
        );
        if (diag.title.toLowerCase().includes(q) || hsMatch) {
          items.push({
            category: 'Diagrams',
            unitId: unit.id,
            unitNumber: unit.number,
            diagramId: diag.id,
            workspace: 'visual-lab',
            title: diag.title,
            subtitle: `Unit ${unit.number} · Interactive Diagram`,
          });
        }
      }

      for (const mm of unit.mindMaps || []) {
        if (mm.title.toLowerCase().includes(q)) {
          items.push({
            category: 'Mind Maps',
            unitId: unit.id,
            unitNumber: unit.number,
            workspace: 'mind-maps',
            title: mm.title,
            subtitle: `Unit ${unit.number} · Mind Map`,
          });
        }
      }

      for (const mn of unit.mnemonics || []) {
        if (
          mn.title.toLowerCase().includes(q) ||
          mn.trick.toLowerCase().includes(q)
        ) {
          items.push({
            category: 'Mnemonics',
            unitId: unit.id,
            unitNumber: unit.number,
            workspace: 'revision',
            title: mn.title,
            subtitle: mn.trick,
          });
        }
      }

      const extras = unitExtras[unit.id];
      for (const qItem of extras?.quiz || []) {
        if (
          qItem.question.toLowerCase().includes(q) ||
          qItem.explanation?.toLowerCase().includes(q)
        ) {
          items.push({
            category: 'Exam Questions',
            unitId: unit.id,
            unitNumber: unit.number,
            workspace: 'exam',
            title: qItem.question,
            subtitle: `Unit ${unit.number} · MCQ Practice`,
          });
        }
      }
    }

    for (const c of ALL_CONCEPTS) {
      if (
        c.title.toLowerCase().includes(q) ||
        (c.subtitle || '').toLowerCase().includes(q) ||
        (c.simpleExplanation || '').toLowerCase().includes(q)
      ) {
        items.push({
          category: 'Concepts',
          unitId: c.unitId,
          topicId: c.parentTopicId,
          sectionId: c.sectionId,
          title: c.title,
          subtitle: c.sourcePages ? `${c.unitId.toUpperCase()} · ${c.sourcePages}` : c.subtitle,
        });
      }
    }

    for (const g of GLOSSARY_ENTRIES) {
      if (
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q)
      ) {
        items.push({
          category: 'Glossary',
          unitId: g.unitId,
          topicId: g.topicId,
          title: g.term,
          subtitle: g.simpleExplanation,
        });
      }
    }

    for (const cl of MODERN_PHYLOGENETIC_CLADES) {
      if (
        cl.name.toLowerCase().includes(q) ||
        cl.synapomorphies.some((s) => s.toLowerCase().includes(q))
      ) {
        items.push({
          category: 'Classification',
          workspace: 'explore',
          title: cl.name,
          subtitle: `${cl.rank} · ${cl.children.join(', ')}`,
        });
      }
    }

    return items.slice(0, 24);
  }, [query, units, unitExtras]);

  const grouped = useMemo(() => {
    const map = {};
    results.forEach((item, idx) => {
      if (!map[item.category]) map[item.category] = [];
      map[item.category].push({ ...item, flatIndex: idx });
    });
    return Object.entries(map);
  }, [results]);

  const handleKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) {
        onSelectResult(target);
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-[#123E33]/35 dark:bg-black/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global concept search"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] shadow-2xl overflow-hidden"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E0E7E1] dark:border-[#20382F]">
          <Search className="w-4 h-4 text-[#657C72] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search topics, scientific names, definitions, diagrams, mnemonics..."
            className="flex-1 bg-transparent text-sm text-[#203B35] dark:text-[#E6EFEA] placeholder:text-[#657C72] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-[#657C72] hover:text-[#203B35] dark:hover:text-white cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-semibold rounded border border-[#E0E7E1] dark:border-[#20382F] text-[#657C72]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim().length < 2 ? (
            <div className="py-10 text-center text-xs text-[#657C72] dark:text-[#9DB3A8] space-y-1">
              <p className="font-medium text-[#203B35] dark:text-[#E6EFEA]">
                Type at least 2 characters to search across all 8 units
              </p>
              <p>Try &ldquo;Notochord&rdquo;, &ldquo;Balanoglossus&rdquo;, &ldquo;Aortic&rdquo;, or &ldquo;Solenoglyphous&rdquo;</p>
            </div>
          ) : grouped.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#657C72] dark:text-[#9DB3A8]">
              No matching concepts found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="space-y-3 p-1">
              {grouped.map(([category, catItems]) => {
                const meta = CATEGORY_META[category] || CATEGORY_META.Topics;
                const Icon = meta.icon;
                return (
                  <div key={category}>
                    <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#657C72] dark:text-[#9DB3A8]">
                      {category}
                    </div>
                    <div className="space-y-0.5">
                      {catItems.map((item) => {
                        const isActive = item.flatIndex === activeIndex;
                        return (
                          <button
                            key={`${category}-${item.flatIndex}`}
                            type="button"
                            onMouseEnter={() => setActiveIndex(item.flatIndex)}
                            onClick={() => {
                              onSelectResult(item);
                              onClose();
                            }}
                            className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#D8EDB9]/55 dark:bg-[#1E3B30] text-[#123E33] dark:text-white'
                                : 'hover:bg-[#F5F7F5] dark:hover:bg-[#162B24]'
                            }`}
                          >
                            <Icon className={`w-4 h-4 shrink-0 ${meta.color}`} />
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-medium text-[#203B35] dark:text-[#E6EFEA] truncate">
                                <FormattedText text={item.title} />
                              </div>
                              <div className="text-xs text-[#657C72] dark:text-[#9DB3A8] truncate">
                                <FormattedText text={item.subtitle} />
                              </div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#657C72] shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CommandSearch;
