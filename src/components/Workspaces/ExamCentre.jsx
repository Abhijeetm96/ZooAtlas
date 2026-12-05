import React, { useState, useMemo } from 'react';
import { Award, BookOpen, Table2, Eye, ArrowRight } from 'lucide-react';
import { ExamQuizPanel } from '../Interactive/ExamQuizPanel';
import { DiagramDrawingGuide } from '../Practice/DiagramDrawingGuide';
import { FormattedText } from '../common/FormattedText';

export function ExamCentre({ units, unitExtras = {}, onSelectTopic }) {
  const [category, setCategory] = useState('mcq'); // 'mcq' | 'short-long' | 'definitions' | 'comparisons' | 'diagrams'
  const [unitFilter, setUnitFilter] = useState('all');

  const mcqBank = useMemo(() => {
    return units
      .filter((u) => unitFilter === 'all' || u.id === unitFilter)
      .flatMap((u) =>
        (unitExtras[u.id]?.quiz || []).map((q) => ({
          ...q,
          question: `[Unit ${u.number}] ${q.question}`,
        }))
      );
  }, [units, unitExtras, unitFilter]);

  const taggedTopics = useMemo(() => {
    const list = [];
    for (const u of units) {
      if (unitFilter !== 'all' && u.id !== unitFilter) continue;
      for (const t of u.topics || []) {
        if (t.examTags?.length > 0) {
          list.push({ unit: u, topic: t });
        }
      }
    }
    return list;
  }, [units, unitFilter]);

  const definitionsList = useMemo(() => {
    const list = [];
    for (const u of units) {
      if (unitFilter !== 'all' && u.id !== unitFilter) continue;
      for (const t of u.topics || []) {
        for (const sec of t.pointers || []) {
          for (const pt of sec.points || []) {
            const str = typeof pt === 'string' ? pt : pt.text;
            if (
              str.toLowerCase().startsWith('**definition') ||
              str.toLowerCase().includes('homologous')
            ) {
              list.push({ unitNumber: u.number, title: sec.title, text: str });
            }
          }
        }
      }
    }
    return list;
  }, [units, unitFilter]);

  const diagramQuestions = useMemo(() => {
    return units
      .filter((u) => unitFilter === 'all' || u.id === unitFilter)
      .flatMap((u) =>
        (u.diagrams || []).map((d) => ({
          unit: u,
          diagram: d,
        }))
      );
  }, [units, unitFilter]);

  const comparisonList = useMemo(() => {
    return units
      .filter((u) => unitFilter === 'all' || u.id === unitFilter)
      .flatMap((u) =>
        (u.comparativeTables || []).map((tbl) => ({ unit: u, tbl }))
      );
  }, [units, unitFilter]);

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
          Zoology Atlas · Assessment
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#203B35] dark:text-white">
          Exam Preparation Centre
        </h1>
        <p className="text-sm text-[#657C72] dark:text-[#9DB3A8]">
          Practice MCQs, high-weightage essay &amp; short-note topics, definitions, comparisons, and diagram-based questions.
        </p>
      </header>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'mcq', label: 'Multiple-Choice (MCQ)', icon: Award },
            { id: 'short-long', label: 'Short & Long Answer Topics', icon: BookOpen },
            { id: 'definitions', label: 'Definitions', icon: BookOpen },
            { id: 'comparisons', label: 'Differences & Comparisons', icon: Table2 },
            { id: 'diagrams', label: 'Diagram-Based', icon: Eye },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  category === c.id
                    ? 'bg-[#123E33] text-white border-[#123E33]'
                    : 'bg-[#F5F7F5] dark:bg-[#162B24] text-[#657C72] dark:text-[#9DB3A8] border-[#E0E7E1] dark:border-[#20382F]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {c.label}
              </button>
            );
          })}
        </div>

        <select
          value={unitFilter}
          onChange={(e) => setUnitFilter(e.target.value)}
          aria-label="Filter exam questions by unit"
          className="rounded-xl border border-[#E0E7E1] dark:border-[#20382F] bg-[#F5F7F5] dark:bg-[#162B24] px-3 py-1.5 text-xs font-semibold text-[#203B35] dark:text-[#E6EFEA]"
        >
          <option value="all">All 8 Units</option>
          {units.map((u) => (
            <option key={u.id} value={u.id}>
              Unit {u.number}: {u.shortTitle}
            </option>
          ))}
        </select>
      </div>

      {category === 'mcq' && (
        <ExamQuizPanel
          questions={mcqBank}
          unitTitle={unitFilter === 'all' ? 'Full Syllabus Mock Test' : 'Unit Practice'}
        />
      )}

      {category === 'short-long' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {taggedTopics.map(({ unit, topic }) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(unit.id, topic.id)}
              className="text-left rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 hover:border-[#40976D] transition-colors space-y-2 cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#40976D]">
                  Unit {unit.number}
                </span>
                {topic.examTags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D8EDB9]/70 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="font-heading text-sm font-bold text-[#203B35] dark:text-white flex items-center justify-between gap-2">
                <span><FormattedText text={topic.title} /></span>
                <ArrowRight className="w-4 h-4 text-[#40976D] shrink-0" />
              </div>
            </button>
          ))}
        </div>
      )}

      {category === 'definitions' && (
        <div className="space-y-3">
          {definitionsList.map((def, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-4 space-y-1"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
                Unit {def.unitNumber} · <FormattedText text={def.title} />
              </div>
              <div className="text-sm text-[#203B35] dark:text-[#E6EFEA] leading-relaxed">
                <FormattedText text={def.text} />
              </div>
            </div>
          ))}
        </div>
      )}

      {category === 'comparisons' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {comparisonList.map(({ unit, tbl }) => (
            <div
              key={tbl.id}
              className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 space-y-1.5"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#40976D]">
                Unit {unit.number} · {tbl.rows?.length || 0} Comparison Criteria
              </span>
              <div className="font-heading text-sm font-bold text-[#203B35] dark:text-white">
                <FormattedText text={tbl.title} />
              </div>
              {tbl.subtitle && (
                <p className="text-xs text-[#657C72] dark:text-[#9DB3A8]">
                  <FormattedText text={tbl.subtitle} />
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {category === 'diagrams' && (
        <div className="space-y-8">
          <DiagramDrawingGuide />

          <div className="space-y-3">
            <h3 className="font-heading text-lg font-bold text-[#123E33] dark:text-[#D8EDB9]">
              Interactive Diagram Label Checklists
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {diagramQuestions.map(({ unit, diagram }) => (
                <div
                  key={diagram.id}
                  className="rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 space-y-1.5"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#40976D]">
                    Unit {unit.number} · {diagram.hotspots?.length || 0} Key Labels
                  </span>
                  <div className="font-heading text-sm font-bold text-[#203B35] dark:text-white">
                    <FormattedText text={diagram.title} />
                  </div>
                  <p className="text-xs text-[#657C72] dark:text-[#9DB3A8]">
                    Practice labeling: {(diagram.hotspots || []).map((h) => h.label).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExamCentre;
