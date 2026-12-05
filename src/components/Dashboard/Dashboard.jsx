import React from 'react';
import { ArrowRight, Clock, Award, RotateCcw, Eye } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

const UNIT_THEME = {
  1: { bg: 'bg-[var(--za-cat-bio)]', label: 'Evolution' },
  2: { bg: 'bg-[var(--za-cat-resp)]', label: 'Protochordates' },
  3: { bg: 'bg-[var(--za-cat-bio)]', label: 'Vertebrates' },
  4: { bg: 'bg-[var(--za-cat-skel)]', label: 'Skeletal' },
  5: { bg: 'bg-[var(--za-cat-bio)]', label: 'Digestive' },
  6: { bg: 'bg-[var(--za-cat-resp)]', label: 'Respiratory' },
  7: { bg: 'bg-[var(--za-cat-circ)]', label: 'Circulatory' },
  8: { bg: 'bg-[var(--za-cat-neuro)]', label: 'Nervous' },
};

function UnitIllustration({ unitNumber }) {
  const stroke = '#2D5A47';
  switch (unitNumber) {
    case 1:
      // Evolutionary tree / chordate origin
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-16" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <path d="M20 60 C45 60 50 40 60 40 C70 40 75 20 100 20" />
          <path d="M60 40 C70 40 75 56 100 56" />
          <path d="M40 50 C50 50 55 16 85 16" />
          <circle cx="100" cy="20" r="3" fill={stroke} />
          <circle cx="100" cy="56" r="3" fill={stroke} />
          <circle cx="85" cy="16" r="3" fill={stroke} />
        </svg>
      );
    case 2:
      // Amphioxus lancelet silhouette
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-16" fill="none" stroke={stroke} strokeWidth="2">
          <path d="M16 36 C36 20 84 20 104 36 C84 52 36 52 16 36 Z" fill="#40976D" fillOpacity="0.18" />
          <line x1="22" y1="36" x2="98" y2="36" strokeWidth="2.5" />
          <path d="M44 28 L49 36 L44 44 M56 28 L61 36 L56 44 M68 28 L73 36 L68 44" strokeWidth="1.5" />
        </svg>
      );
    case 3:
      // Vertebrate fish silhouette
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-16" fill="none" stroke={stroke} strokeWidth="2">
          <path d="M22 36 C38 18 68 18 84 36 C68 54 38 54 22 36 Z" fill="#40976D" fillOpacity="0.18" />
          <polygon points="84,36 102,22 98,36 102,50" fill="#40976D" fillOpacity="0.22" />
          <circle cx="34" cy="33" r="2.2" fill={stroke} />
        </svg>
      );
    case 4:
      // Skeletal bone
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-16" fill="none" stroke={stroke} strokeWidth="2">
          <path d="M32 22 C24 22 22 30 28 34 C22 38 24 46 32 46 L88 46 C96 46 98 38 92 34 C98 30 96 22 88 22 C82 22 80 28 76 28 L44 28 C40 28 38 22 32 22 Z" fill="#B48A5A" fillOpacity="0.18" />
        </svg>
      );
    case 5:
      // Digestive stomach/tract
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-16" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <path d="M45 12 L45 26 C45 48 82 54 82 36 C82 24 62 24 58 34" fill="#40976D" fillOpacity="0.16" />
          <path d="M58 50 L58 62" />
        </svg>
      );
    case 6:
      // Respiratory lungs
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-16" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <path d="M60 12 L60 28 M60 28 L44 36 M60 28 L76 36" />
          <path d="M52 24 C34 24 26 42 32 54 C38 60 52 56 54 44 Z" fill="#0284C7" fillOpacity="0.15" />
          <path d="M68 24 C86 24 94 42 88 54 C82 60 68 56 66 44 Z" fill="#0284C7" fillOpacity="0.15" />
        </svg>
      );
    case 7:
      // Circulatory heart
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-16" fill="none" stroke={stroke} strokeWidth="2">
          <path d="M60 58 C34 44 32 22 46 18 C54 16 60 24 60 26 C60 24 66 16 74 18 C88 22 86 44 60 58 Z" fill="#BE123C" fillOpacity="0.18" />
          <line x1="60" y1="26" x2="60" y2="56" strokeWidth="1.5" />
        </svg>
      );
    case 8:
    default:
      // Nervous system brain
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-16" fill="none" stroke={stroke} strokeWidth="2">
          <path d="M40 46 C30 46 28 32 36 26 C38 18 50 16 58 22 C66 16 80 18 82 28 C90 34 86 48 76 48 L40 46 Z" fill="#6D28D9" fillOpacity="0.16" />
          <path d="M58 22 L58 47" strokeWidth="1.5" />
        </svg>
      );
  }
}

function HeroBranchiostomaSvg() {
  return (
    <svg viewBox="0 0 340 200" className="w-full max-w-[310px] h-auto select-none" aria-hidden="true">
      <circle cx="170" cy="100" r="82" fill="none" stroke="#40976D" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.6" />
      <path d="M35 100 C90 54 220 50 308 100 C220 150 90 146 35 100 Z" fill="#40976D" fillOpacity="0.58" stroke="#D8EDB9" strokeWidth="1.6" />
      <path d="M66 86 Q170 78 288 97" fill="none" stroke="#D8EDB9" strokeWidth="2.4" opacity="0.85" />
      <path d="M45 98 Q170 90 300 100" fill="none" stroke="#D8EDB9" strokeWidth="5" strokeLinecap="round" />
      {[92, 114, 136, 158, 180, 202, 224, 246, 268].map((x) => (
        <path key={x} d={`M${x - 9} 78 L${x + 4} 100 L${x - 9} 122`} fill="none" stroke="#D8EDB9" strokeWidth="1.4" opacity="0.55" strokeLinecap="round" />
      ))}
      <circle cx="62" cy="94" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export function Dashboard({
  units,
  revisedTopics,
  recentTopics = [],
  lastPosition = null,
  conceptsViewedCount = 0,
  masteredCardsCount = 0,
  onSelectUnit,
  onSelectTopic,
  onResumeLastPosition,
  onSelectTab,
  onOpenSyllabus,
}) {
  const totalTopics = units.reduce((s, u) => s + (u.topics?.length || 0), 0);
  const completedTopics = units.reduce(
    (s, u) => s + (u.topics || []).filter((t) => Boolean(revisedTopics[t.id])).length,
    0
  );
  const pct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  const recent = recentTopics[0] || null;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  return (
    <div className="space-y-10 pb-10">
      {/* Breadcrumb line */}
      <div className="text-xs font-medium text-[var(--za-muted)]">
        B.Sc. Zoology / Semester V / Chordates &amp; Comparative Anatomy
      </div>

      {/* Top Asymmetric Bento: 8-col Hero + 4-col Study Journey */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 rounded-2xl bg-[#123E33] text-white p-7 sm:p-9 flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D8EDB9]">
                {recent ? `RESUME · UNIT ${String(recent.unitNumber).padStart(2, '0')}` : 'YOUR NEXT LESSON'}
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-white">
                {recent ? (
                  <FormattedText text={recent.title.replace(/^\d+\.\s*/, '')} className="[&_em]:text-[#D8EDB9]" />
                ) : (
                  'Discover the origin of chordates.'
                )}
              </h1>
              <p className="text-sm text-[#D8EDB9]/85 leading-relaxed">
                Biology, beyond the textbook — concept-focused anatomy, interactive specimens, and exam mastery.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    if (lastPosition && onResumeLastPosition) onResumeLastPosition();
                    else if (recent) onSelectTopic(recent.unitId, recent.topicId);
                    else onSelectTopic(units[0].id, units[0].topics[0].id);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D8EDB9] text-[#123E33] font-bold text-sm hover:bg-[#c8e49f] transition-colors cursor-pointer"
                >
                  {lastPosition || recent ? 'Continue studying' : 'Start learning'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col items-center">
              <HeroBranchiostomaSvg />
              <span className="text-[10px] font-semibold tracking-widest uppercase text-[#D8EDB9]/70 mt-1">
                BRANCHIOSTOMA · ANATOMICAL STUDY
              </span>
            </div>
          </div>
        </div>

        {/* Study Journey Ring Card */}
        <div className="lg:col-span-4 rounded-2xl bg-[var(--za-sage)] border border-[var(--za-border)] p-6 flex flex-col justify-between gap-5">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--za-muted)]">
            YOUR STUDY JOURNEY
          </div>

          <div className="flex items-center gap-5">
            <div className="relative w-24 h-24 shrink-0">
              <svg viewBox="0 0 96 96" className="w-24 h-24 -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  className="text-[#D4DFD5] dark:text-[#233B32]"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="#40976D"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-heading text-xl font-extrabold text-[var(--za-text)]">
                {pct}%
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-sm font-medium text-[var(--za-muted)]">
                Topics revised
              </div>
              <div className="font-heading text-2xl font-extrabold text-[var(--za-text)]">
                {completedTopics} / {totalTopics}
              </div>
              <div className="text-xs text-[var(--za-muted)]">
                {conceptsViewedCount} concepts viewed · {masteredCardsCount} cards mastered
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('revision')}
            className="w-full py-2.5 px-4 rounded-xl bg-[var(--za-card)] border border-[var(--za-border)] text-sm font-semibold text-[var(--za-text)] hover:border-[#40976D] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Open revision centre
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Explore the Curriculum (Illustration-led 8-Unit Grid) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold text-[var(--za-text)]">
            Explore the curriculum
          </h2>
          <button
            type="button"
            onClick={onOpenSyllabus}
            className="text-sm font-semibold text-[#123E33] dark:text-[#D8EDB9] hover:underline flex items-center gap-1 cursor-pointer"
          >
            All units <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {units.map((unit) => {
            const theme = UNIT_THEME[unit.number] || UNIT_THEME[1];
            const done = (unit.topics || []).filter((t) =>
              Boolean(revisedTopics[t.id])
            ).length;
            const total = unit.topics?.length || 0;

            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onSelectUnit(unit.id)}
                className="group text-left rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-4 hover:border-[#40976D] transition-all flex flex-col justify-between gap-3.5 cursor-pointer"
              >
                <div className={`rounded-xl ${theme.bg} h-28 flex items-center justify-center p-3`}>
                  <UnitIllustration unitNumber={unit.number} />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--za-muted)]">
                    <span>UNIT {String(unit.number).padStart(2, '0')}</span>
                    <span>{done}/{total}</span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-[var(--za-text)] leading-snug group-hover:text-[#123E33] dark:group-hover:text-[#D8EDB9]">
                    {unit.shortTitle}
                  </h3>
                  <div className="text-xs font-semibold text-[#40976D] pt-1 flex items-center gap-1">
                    Explore chapter <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Asymmetric Bento: Featured Interactive Anatomy + Quick Access */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
                Featured Interactive Anatomy
              </span>
              <h3 className="font-heading text-xl font-bold text-[var(--za-text)]">
                Explore specimens in the Visual Laboratory
              </h3>
              <p className="text-sm text-[var(--za-muted)] leading-relaxed">
                Inspect *Balanoglossus*, *Amphioxus*, *Herdmania*, avian air sacs, aortic arches, and vertebrate brains with clickable pins and label practice.
              </p>
            </div>
            <Eye className="w-6 h-6 text-[#40976D] shrink-0" />
          </div>
          <div>
            <button
              type="button"
              onClick={() => onSelectTab('explore')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#123E33] dark:text-[#D8EDB9] hover:underline cursor-pointer"
            >
              Open Visual Laboratory <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--za-muted)]">
                Quick Revision
              </span>
              <RotateCcw className="w-4 h-4 text-[#40976D]" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[var(--za-text)]">
              Flashcards &amp; Mnemonics
            </h3>
            <p className="text-xs text-[var(--za-muted)]">
              {recentTopics.length > 0
                ? `${recentTopics.length} recently studied topics ready for active recall.`
                : 'Drill high-yield definitions and memory shortcuts.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('revision')}
            className="text-left text-sm font-bold text-[#123E33] dark:text-[#D8EDB9] hover:underline flex items-center gap-1 cursor-pointer"
          >
            Start recall <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--za-muted)]">
                Exam Preparation
              </span>
              <Award className="w-4 h-4 text-[#D97706]" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[var(--za-text)]">
              Practice &amp; Mock Tests
            </h3>
            <p className="text-xs text-[var(--za-muted)]">
              MCQs, 2M/4M/8M/15M university topics, and diagram labels.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('practice')}
            className="text-left text-sm font-bold text-[#123E33] dark:text-[#D8EDB9] hover:underline flex items-center gap-1 cursor-pointer"
          >
            Practice now <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
