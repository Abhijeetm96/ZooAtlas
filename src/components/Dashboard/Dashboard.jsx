import React from 'react';
import {
  ArrowRight,
  Microscope,
  Network,
  Brain,
  Table2,
  Award,
  Sparkles,
  RotateCcw,
  Eye,
  Dna,
  Fish,
  Bone,
  Utensils,
  Wind,
  HeartPulse,
  Cpu,
  Compass,
} from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

const UNIT_ICONS = {
  1: Compass,
  2: Dna,
  3: Fish,
  4: Bone,
  5: Utensils,
  6: Wind,
  7: HeartPulse,
  8: Cpu,
};

function ChordateHeroIllustration() {
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full max-w-[330px] h-auto select-none"
      aria-hidden="true"
    >
      {/* Orbital rings */}
      <circle cx="180" cy="110" r="88" fill="none" stroke="#40976D" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.65" />
      <circle cx="180" cy="110" r="64" fill="none" stroke="#D8EDB9" strokeWidth="1" opacity="0.35" />
      {/* Lancelet (Branchiostoma) silhouette */}
      <path
        d="M 42 110 C 95 62, 230 58, 322 110 C 230 162, 95 158, 42 110 Z"
        fill="#40976D"
        fillOpacity="0.65"
        stroke="#D8EDB9"
        strokeWidth="1.8"
      />
      {/* Dorsal nerve cord */}
      <path d="M 75 95 Q 180 86 302 107" fill="none" stroke="#D8EDB9" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      {/* Notochord */}
      <path d="M 52 108 Q 180 100 315 110" fill="none" stroke="#D8EDB9" strokeWidth="5.5" strokeLinecap="round" />
      {/* V-shaped Myotomes */}
      {[100, 122, 144, 166, 188, 210, 232, 254, 276].map((x) => (
        <path
          key={x}
          d={`M ${x - 10} 86 L ${x + 4} 110 L ${x - 10} 134`}
          fill="none"
          stroke="#D8EDB9"
          strokeWidth="1.5"
          opacity="0.55"
          strokeLinecap="round"
        />
      ))}
      {/* Pigment spot / Ocellus */}
      <circle cx="72" cy="103" r="3.5" fill="#FFFFFF" />
    </svg>
  );
}

export function Dashboard({
  units,
  revisedTopics,
  recentTopic,
  onSelectUnit,
  onSelectTopic,
  onSelectView,
}) {
  const totalTopics = units.reduce((s, u) => s + (u.topics?.length || 0), 0);
  const completedTopics = units.reduce(
    (s, u) => s + (u.topics || []).filter((t) => Boolean(revisedTopics[t.id])).length,
    0
  );
  const completionPct =
    totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  const totalDiagrams = units.reduce((s, u) => s + (u.diagrams?.length || 0), 0);

  const hasProgress = completedTopics > 0 || Boolean(recentTopic);

  const toolkitCards = [
    {
      id: 'visual-lab',
      title: 'Interactive Diagrams',
      desc: `${totalDiagrams} anatomical viewers with pins & label quiz mode`,
      icon: Eye,
      action: () => onSelectView('visual-lab'),
    },
    {
      id: 'simulations',
      title: 'Virtual Simulations',
      desc: 'Live morphing labs for heart, gills, metamorphosis & jaws',
      icon: Microscope,
      action: () => onSelectView('visual-lab'),
    },
    {
      id: 'mind-maps',
      title: 'Mind Maps',
      desc: 'Expandable classification trees & anatomical hierarchies',
      icon: Network,
      action: () => onSelectView('mind-maps'),
    },
    {
      id: 'flashcards',
      title: 'Flashcards',
      desc: '3D active-recall cards with Easy / Medium / Difficult ratings',
      icon: Brain,
      action: () => onSelectView('flashcards'),
    },
    {
      id: 'comparisons',
      title: 'Comparative Anatomy',
      desc: 'Side-by-side matrices across Pisces to Mammalia',
      icon: Table2,
      action: () => onSelectView('comparisons'),
    },
    {
      id: 'exam',
      title: 'Exam Practice',
      desc: 'MCQs, short notes, long answers & definition drills',
      icon: Award,
      action: () => onSelectView('exam'),
    },
    {
      id: 'mnemonics',
      title: 'Memory Techniques',
      desc: 'High-retention mnemonics for aortic arches, uteri & scales',
      icon: Sparkles,
      action: () => onSelectView('revision'),
    },
    {
      id: 'revision',
      title: 'Quick Revision',
      desc: 'Track revised topics, bookmarks & difficult cards',
      icon: RotateCcw,
      action: () => onSelectView('revision'),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-[#203B35] dark:text-white">
          Explore the living world.
        </h1>
      </div>

      {/* Forest Green Hero Banner */}
      <section className="rounded-2xl bg-[#123E33] text-white p-6 sm:p-8 border border-[#1B5345] shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D8EDB9]">
              B.Sc. Zoology · Semester V · Course B050502T
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
              Biology, beyond the textbook.
            </h2>
            <p className="text-sm sm:text-base text-[#D8EDB9]/90 max-w-xl leading-relaxed">
              Chordates and Comparative Anatomy — structured pointer notes, interactive anatomical diagrams, virtual biology labs, and active-recall exam prep.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (recentTopic) {
                    onSelectTopic(recentTopic.unitId, recentTopic.topicId);
                  } else {
                    onSelectUnit(units[0].id);
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D8EDB9] text-[#123E33] font-bold text-sm hover:bg-[#c8e49f] transition-colors cursor-pointer"
              >
                {hasProgress ? 'Continue learning' : 'Start learning'}
                <ArrowRight className="w-4 h-4" />
              </button>

              {hasProgress && (
                <button
                  type="button"
                  onClick={() => onSelectUnit(units[0].id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Browse Unit 1
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <ChordateHeroIllustration />
          </div>
        </div>
      </section>

      {/* Learning Statistics (100% Real Calculated Metrics) */}
      <section aria-label="Learning statistics" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Study units', value: String(units.length).padStart(2, '0') },
          { label: 'Total topics', value: String(totalTopics) },
          { label: 'Completed', value: String(completedTopics) },
          { label: 'Study progress', value: `${completionPct}%` },
          { label: 'Diagrams', value: String(totalDiagrams) },
          {
            label: 'Revision centre',
            value: completedTopics > 0 ? 'Active' : 'Start',
            onClick: () => onSelectView('revision'),
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            onClick={stat.onClick}
            className={`rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-4 shadow-2xs ${
              stat.onClick ? 'cursor-pointer hover:border-[#40976D] transition-colors' : ''
            }`}
          >
            <div className="text-xs font-medium text-[#657C72] dark:text-[#9DB3A8]">
              {stat.label}
            </div>
            <div className="font-heading text-2xl font-extrabold text-[#203B35] dark:text-white mt-1">
              {stat.value}
            </div>
          </div>
        ))}
      </section>

      {/* Syllabus Bento Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold text-[#203B35] dark:text-white">
            Explore your syllabus
          </h2>
          <span className="text-xs font-medium text-[#657C72] dark:text-[#9DB3A8]">
            8 Units · 60 Lectures
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {units.map((unit) => {
            const Icon = UNIT_ICONS[unit.number] || Dna;
            const uTopics = unit.topics?.length || 0;
            const uDone = (unit.topics || []).filter((t) =>
              Boolean(revisedTopics[t.id])
            ).length;
            const uPct = uTopics > 0 ? Math.round((uDone / uTopics) * 100) : 0;
            const visualCount =
              (unit.diagrams?.length || 0) +
              (unit.simulations?.length || 0) +
              (unit.mindMaps?.length || 0);

            return (
              <div
                key={unit.id}
                onClick={() => onSelectUnit(unit.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectUnit(unit.id);
                  }
                }}
                className="group rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-5 flex flex-col justify-between gap-4 hover:border-[#40976D] hover:shadow-sm transition-all cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#657C72] dark:text-[#9DB3A8]">
                        UNIT {String(unit.number).padStart(2, '0')}
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#203B35] dark:text-white mt-0.5 leading-snug group-hover:text-[#123E33] dark:group-hover:text-[#D8EDB9]">
                        {unit.shortTitle || unit.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#D8EDB9]/55 dark:bg-[#1E3B30] text-[#123E33] dark:text-[#D8EDB9] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <p className="text-xs text-[#657C72] dark:text-[#9DB3A8] line-clamp-2 leading-relaxed">
                    <FormattedText text={unit.subtitle} />
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#657C72] dark:text-[#9DB3A8]">
                    <span>
                      {uTopics} topics · {visualCount} visuals
                    </span>
                    <span className="font-semibold text-[#123E33] dark:text-[#D8EDB9]">
                      {uDone}/{uTopics} ({uPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#E0E7E1] dark:bg-[#20382F] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#40976D] transition-all"
                      style={{ width: `${uPct}%` }}
                    />
                  </div>
                  <div className="text-xs font-semibold text-[#40976D] group-hover:text-[#123E33] dark:group-hover:text-[#D8EDB9] flex items-center gap-1 pt-0.5">
                    {uDone > 0 ? 'Continue learning' : 'Start exploring'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Learning Toolkit Bento Grid */}
      <section className="space-y-4 pb-6">
        <h2 className="font-heading text-xl font-bold text-[#203B35] dark:text-white">
          Learning toolkit
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {toolkitCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={card.action}
                className="text-left rounded-2xl border border-[#E0E7E1] dark:border-[#20382F] bg-white dark:bg-[#11211C] p-4 hover:border-[#40976D] transition-all space-y-2 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-[#F5F7F5] dark:bg-[#162B24] text-[#123E33] dark:text-[#D8EDB9] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="font-heading text-sm font-bold text-[#203B35] dark:text-white">
                  {card.title}
                </div>
                <p className="text-xs text-[#657C72] dark:text-[#9DB3A8] leading-relaxed">
                  {card.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
