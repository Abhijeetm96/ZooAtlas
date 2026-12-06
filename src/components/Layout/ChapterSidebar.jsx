import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Search,
  ChevronsUpDown,
  PanelLeftClose,
  X,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';
import { ALL_CONCEPTS } from '../../data/concepts/index';

const EXPANDED_STORAGE_KEY = 'zoo_atlas_expanded_tree_v1';

function loadExpanded() {
  try {
    const raw = localStorage.getItem(EXPANDED_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function ChapterSidebar({
  units = [],
  unit: activeUnit,
  activeTopicId,
  activeSectionId,
  activeConceptId,
  revisedTopics = {},
  onBackToSyllabus,
  onSelectUnitOverview,
  onSelectTopic,
  onSelectConcept,
  mobileOpen,
  onCloseMobile,
  desktopCollapsed = false,
  onToggleDesktopCollapse,
}) {
  const [treeQuery, setTreeQuery] = useState('');
  const [expanded, setExpanded] = useState(() => {
    const saved = loadExpanded();
    if (Object.keys(saved).length > 0) return saved;
    const init = {};
    if (activeUnit?.id) init[activeUnit.id] = true;
    if (activeTopicId) init[activeTopicId] = true;
    return init;
  });

  // Automatically expand active unit & topic when navigating
  useEffect(() => {
    setExpanded((prev) => {
      const next = { ...prev };
      let changed = false;
      if (activeUnit?.id && !next[activeUnit.id]) {
        next[activeUnit.id] = true;
        changed = true;
      }
      if (activeTopicId && !next[activeTopicId]) {
        next[activeTopicId] = true;
        changed = true;
      }
      return changed ? next : prev;
    });
  }, [activeUnit?.id, activeTopicId]);

  useEffect(() => {
    try {
      localStorage.setItem(EXPANDED_STORAGE_KEY, JSON.stringify(expanded));
    } catch {}
  }, [expanded]);

  const conceptsByTopic = useMemo(() => {
    const map = {};
    for (const c of ALL_CONCEPTS) {
      if (!map[c.parentTopicId]) map[c.parentTopicId] = [];
      map[c.parentTopicId].push(c);
    }
    return map;
  }, []);

  const toggleNode = (e, key) => {
    e.stopPropagation();
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAll = () => {
    const next = {};
    for (const u of units) {
      next[u.id] = true;
      for (const t of u.topics || []) next[t.id] = true;
    }
    setExpanded(next);
  };

  const collapseAll = () => {
    setExpanded({});
  };

  const q = treeQuery.trim().toLowerCase();

  const totalRevised = useMemo(() => {
    let count = 0;
    for (const u of units) {
      for (const t of u.topics || []) {
        if (revisedTopics[t.id]) count++;
      }
    }
    return count;
  }, [units, revisedTopics]);

  const totalTopics = useMemo(
    () => units.reduce((acc, u) => acc + (u.topics?.length || 0), 0),
    [units]
  );

  if (desktopCollapsed && !mobileOpen) {
    return null;
  }

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden no-print"
        />
      )}

      <aside
        aria-label="Complete Textbook Table of Contents"
        className={`no-print fixed lg:sticky top-16 left-0 z-40 lg:z-10 h-[calc(100vh-4rem)] w-72 shrink-0 border-r border-[var(--za-border)] bg-[var(--za-card)] flex flex-col justify-between transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Controls: Title, Collapse, Search, Expand/Collapse All */}
        <div className="p-3.5 border-b border-[var(--za-border)] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                onBackToSyllabus();
                onCloseMobile?.();
              }}
              className="text-xs font-bold uppercase tracking-wider text-[#40976D] hover:underline cursor-pointer flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Complete Syllabus (8 Units)
            </button>

            <div className="flex items-center gap-1">
              {onToggleDesktopCollapse && (
                <button
                  type="button"
                  onClick={onToggleDesktopCollapse}
                  title="Collapse sidebar"
                  aria-label="Collapse sidebar"
                  className="hidden lg:inline-flex p-1 rounded-lg text-[var(--za-muted)] hover:text-[var(--za-text)] hover:bg-[var(--za-bg)] cursor-pointer"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onCloseMobile}
                className="lg:hidden p-1 text-[var(--za-muted)] cursor-pointer"
                aria-label="Close chapter menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[var(--za-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={treeQuery}
              onChange={(e) => setTreeQuery(e.target.value)}
              placeholder="Filter chapters & concepts..."
              aria-label="Filter chapters and concepts"
              className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-[var(--za-border)] bg-[var(--za-bg)] text-xs text-[var(--za-text)] placeholder:text-[var(--za-muted)] focus:border-[#40976D] outline-none"
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-[var(--za-muted)]">
            <span className="inline-flex items-center gap-1 font-medium">
              <ChevronsUpDown className="w-3 h-3 text-[#40976D]" />
              {ALL_CONCEPTS.length} concepts
            </span>
            <div className="flex items-center gap-2 font-semibold">
              <button
                type="button"
                onClick={expandAll}
                className="hover:text-[#123E33] dark:hover:text-[#D8EDB9] cursor-pointer"
              >
                Expand all
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={collapseAll}
                className="hover:text-[#123E33] dark:hover:text-[#D8EDB9] cursor-pointer"
              >
                Collapse all
              </button>
            </div>
          </div>
        </div>

        {/* Hierarchical Tree: All 8 Units -> Topics -> Normalized Concepts */}
        <nav aria-label="Syllabus tree" className="flex-1 overflow-y-auto p-3 space-y-2">
          {units.map((u) => {
            const isUnitActive = activeUnit?.id === u.id && !activeTopicId && !activeConceptId;
            const unitTopics = u.topics || [];

            // Filter match when searching inside sidebar
            const matchingTopics = q
              ? unitTopics.filter((t) => {
                  const tMatch = t.title.toLowerCase().includes(q);
                  const cs = conceptsByTopic[t.id] || [];
                  const cMatch = cs.some((c) => c.title.toLowerCase().includes(q));
                  return tMatch || cMatch || u.shortTitle.toLowerCase().includes(q);
                })
              : unitTopics;

            if (q && matchingTopics.length === 0 && !u.shortTitle.toLowerCase().includes(q)) {
              return null;
            }

            const isUnitExpanded = q ? true : Boolean(expanded[u.id]);

            return (
              <div key={u.id} className="space-y-1">
                {/* Unit Row */}
                <div
                  className={`flex items-start gap-1 rounded-xl transition-colors ${
                    isUnitActive
                      ? 'bg-[#123E33] text-white'
                      : activeUnit?.id === u.id
                      ? 'bg-[var(--za-sage)]/70 text-[#123E33] dark:text-[#D8EDB9]'
                      : 'text-[var(--za-text)] hover:bg-[var(--za-bg)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => toggleNode(e, u.id)}
                    aria-label={isUnitExpanded ? `Collapse Unit ${u.number}` : `Expand Unit ${u.number}`}
                    className="p-2 shrink-0 cursor-pointer opacity-75 hover:opacity-100"
                  >
                    {isUnitExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setExpanded((prev) => ({ ...prev, [u.id]: true }));
                      onSelectUnitOverview(u.id);
                      onCloseMobile?.();
                    }}
                    className="flex-1 text-left py-1.5 pr-2 text-xs font-bold leading-snug cursor-pointer"
                  >
                    <span className="block text-[10px] uppercase tracking-wider opacity-75">
                      Unit {String(u.number).padStart(2, '0')}
                    </span>
                    <span>{u.shortTitle}</span>
                  </button>
                </div>

                {/* Topics under Unit */}
                {isUnitExpanded && (
                  <div className="ml-3 pl-2.5 border-l border-[var(--za-border)] space-y-1">
                    {matchingTopics.map((topic) => {
                      const topicConcepts = conceptsByTopic[topic.id] || [];
                      const filteredConcepts = q
                        ? topicConcepts.filter(
                            (c) =>
                              c.title.toLowerCase().includes(q) ||
                              topic.title.toLowerCase().includes(q)
                          )
                        : topicConcepts;

                      const isTopicSelected =
                        activeTopicId === topic.id && !activeConceptId && !activeSectionId;
                      const isTopicExpanded = q ? true : Boolean(expanded[topic.id]);
                      const isRev = Boolean(revisedTopics[topic.id]);

                      return (
                        <div key={topic.id} className="space-y-0.5">
                          <div
                            className={`flex items-start gap-0.5 rounded-lg transition-colors ${
                              isTopicSelected
                                ? 'bg-[var(--za-sage)] text-[#123E33] dark:text-[#D8EDB9] font-semibold'
                                : 'text-[var(--za-text)] hover:bg-[var(--za-bg)]'
                            }`}
                          >
                            {topicConcepts.length > 0 && (
                              <button
                                type="button"
                                onClick={(e) => toggleNode(e, topic.id)}
                                aria-label={isTopicExpanded ? 'Collapse concepts' : 'Expand concepts'}
                                className="p-1.5 shrink-0 text-[var(--za-muted)] hover:text-[var(--za-text)] cursor-pointer"
                              >
                                {isTopicExpanded ? (
                                  <ChevronDown className="w-3 h-3" />
                                ) : (
                                  <ChevronRight className="w-3 h-3" />
                                )}
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                setExpanded((prev) => ({
                                  ...prev,
                                  [u.id]: true,
                                  [topic.id]: true,
                                }));
                                onSelectTopic(u.id, topic.id);
                                onCloseMobile?.();
                              }}
                              className="flex-1 text-left flex items-start gap-1.5 py-1.5 pr-2 text-[12.5px] leading-snug cursor-pointer"
                            >
                              {isRev ? (
                                <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#16A34A] shrink-0" />
                              ) : (
                                <Circle
                                  className={`w-3 h-3 mt-0.5 shrink-0 ${
                                    activeTopicId === topic.id
                                      ? 'text-[#40976D]'
                                      : 'text-[var(--za-muted)]/45'
                                  }`}
                                />
                              )}
                              <span>
                                <FormattedText text={topic.title.replace(/^\d+\.\s*/, '')} />
                              </span>
                            </button>
                          </div>

                          {/* Individual Normalized Concepts */}
                          {isTopicExpanded && filteredConcepts.length > 0 && (
                            <div className="ml-3.5 pl-2 border-l border-[var(--za-border)]/80 space-y-0.5 py-0.5">
                              {filteredConcepts.map((concept) => {
                                const isActiveConcept =
                                  activeConceptId === concept.id ||
                                  (!activeConceptId &&
                                    activeSectionId &&
                                    concept.sectionId === activeSectionId &&
                                    filteredConcepts.filter((x) => x.sectionId === activeSectionId)
                                      .length === 1);
                                const isConceptStudied = Boolean(revisedTopics[concept.id]);

                                return (
                                  <button
                                    key={concept.id}
                                    type="button"
                                    onClick={() => {
                                      onSelectConcept(u.id, topic.id, concept.id);
                                      onCloseMobile?.();
                                    }}
                                    className={`w-full text-left px-2 py-1 rounded-md text-[12px] leading-snug flex items-start gap-1.5 transition-colors cursor-pointer ${
                                      isActiveConcept
                                        ? 'bg-[#123E33] text-white font-semibold'
                                        : 'text-[var(--za-muted)] hover:text-[var(--za-text)] hover:bg-[var(--za-bg)]'
                                    }`}
                                  >
                                    <span
                                      className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                                        isActiveConcept
                                          ? 'bg-[#D8EDB9]'
                                          : isConceptStudied
                                          ? 'bg-[#16A34A]'
                                          : 'bg-[var(--za-border)]'
                                      }`}
                                    />
                                    <span>{concept.title}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Course Progress Footer */}
        <div className="p-3.5 border-t border-[var(--za-border)] space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--za-muted)]">
            <span>Course progress</span>
            <span>
              {totalRevised}/{totalTopics} topics
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[var(--za-border)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#40976D] transition-all"
              style={{
                width: `${totalTopics > 0 ? Math.round((totalRevised / totalTopics) * 100) : 0}%`,
              }}
            />
          </div>
        </div>
      </aside>
    </>
  );
}

export default ChapterSidebar;
