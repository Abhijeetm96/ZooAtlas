import React, { useState } from 'react';
import { Brain } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

const BRAIN_DATA = {
  fish: {
    name: 'Pisces (*Scoliodon* / Fish)',
    olfactory: { rx: 14, ry: 12, label: 'Huge Olfactory Lobes (Smell)' },
    cerebrum: { rx: 22, ry: 22, label: 'Small, smooth Cerebral Hemispheres' },
    optic: { rx: 20, ry: 16, label: 'Large Optic Lobes (Vision)' },
    cerebellum: { rx: 24, ry: 22, label: 'Well-developed Cerebellum (Swimming balance)' },
    highlights: [
      '**Olfactory lobes** are disproportionately huge (strong sense of smell).',
      '**Cerebrum** is small with thin roof (pallium) and no convolutions.',
      '**Optic lobes** (corpora bigemina) are large and prominent.',
      '**Cerebellum** is large for 3D aquatic equilibrium.',
    ],
  },
  frog: {
    name: 'Amphibia (*Rana* / Frog)',
    olfactory: { rx: 12, ry: 10, label: 'Fused Olfactory Lobes' },
    cerebrum: { rx: 20, ry: 28, label: 'Elongated, smooth Cerebrum' },
    optic: { rx: 18, ry: 15, label: 'Prominent Optic Lobes' },
    cerebellum: { rx: 16, ry: 8, label: 'Rudimentary transverse Cerebellum' },
    highlights: [
      '**Olfactory lobes** are fused in the midline.',
      '**Cerebral hemispheres** are elongated, smooth, separated by median fissure.',
      '**Cerebellum** is a **mere transverse band** (rudimentary — sluggish locomotion).',
      '10 pairs of cranial nerves.',
    ],
  },
  lizard: {
    name: 'Reptilia (*Calotes* / Lizard)',
    olfactory: { rx: 10, ry: 10, label: 'Long-stalked Olfactory Lobes' },
    cerebrum: { rx: 28, ry: 32, label: 'Larger Cerebrum (Neopallium begins)' },
    optic: { rx: 17, ry: 14, label: 'Well-developed Optic Lobes' },
    cerebellum: { rx: 19, ry: 12, label: 'Small, pear-shaped Cerebellum' },
    highlights: [
      'First appearance of **true cerebral cortex (Neopallium)** in traces.',
      '**Pineal / Parietal eye** well-developed on diencephalon roof (e.g., *Sphenodon*).',
      '**Cerebellum** slightly larger than in amphibians.',
      '12 pairs of cranial nerves.',
    ],
  },
  bird: {
    name: 'Aves (*Columba* / Pigeon)',
    olfactory: { rx: 7, ry: 6, label: 'Reduced Olfactory Lobes (Poor smell)' },
    cerebrum: { rx: 36, ry: 34, label: 'Large smooth Cerebrum (Corpora striata)' },
    optic: { rx: 22, ry: 18, label: 'Huge, laterally displaced Optic Lobes' },
    cerebellum: { rx: 28, ry: 26, label: 'Huge, convoluted Cerebellum (Flight)' },
    highlights: [
      '**Olfactory lobes** are **extremely reduced** (poor sense of smell).',
      '**Cerebrum** is large & smooth due to enlarged **corpora striata** (instinctive behavior).',
      '**Optic lobes** are huge & pushed laterally (sharp vision).',
      '**Cerebellum** is **large & highly convoluted** with flocculi (flight coordination).',
    ],
  },
  mammal: {
    name: 'Mammalia (*Oryctolagus* / Mammal)',
    olfactory: { rx: 10, ry: 9, label: 'Small Olfactory Bulbs' },
    cerebrum: { rx: 48, ry: 44, label: 'Massive Convoluted Cerebrum (Gyri & Sulci)' },
    optic: { rx: 12, ry: 10, label: 'Corpora Quadrigemina (4 solid lobes, hidden)' },
    cerebellum: { rx: 30, ry: 24, label: 'Large 3-lobed Cerebellum (Arbor vitae)' },
    highlights: [
      '**Cerebrum** is **enormously enlarged**, convoluted (**gyri & sulci**), connected by **Corpus Callosum**.',
      '**Optic lobes** form **4 solid Corpora Quadrigemina** (covered by cerebrum).',
      '**Cerebellum** has lateral lobes + vermis + **Arbor vitae** (tree of life).',
      'Pons Varolii present ventrally; 12 pairs of cranial nerves.',
    ],
  },
};

function DorsalBrainSvg({ data, title }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-4 flex flex-col items-center">
      <div className="text-xs font-bold text-slate-800 dark:text-slate-100 mb-2">
        <FormattedText text={title} />
      </div>
      <svg viewBox="0 0 200 240" className="w-full max-w-[190px] h-auto">
        {/* Olfactory Lobes */}
        <ellipse cx="86" cy="26" rx={data.olfactory.rx} ry={data.olfactory.ry} fill="#F59E0B" opacity="0.85" stroke="#B45309" strokeWidth="1.5" />
        <ellipse cx="114" cy="26" rx={data.olfactory.rx} ry={data.olfactory.ry} fill="#F59E0B" opacity="0.85" stroke="#B45309" strokeWidth="1.5" />
        {/* Cerebrum */}
        <ellipse cx="76" cy="76" rx={data.cerebrum.rx * 0.55} ry={data.cerebrum.ry} fill="#0F766E" opacity="0.85" stroke="#115E59" strokeWidth="1.8" />
        <ellipse cx="124" cy="76" rx={data.cerebrum.rx * 0.55} ry={data.cerebrum.ry} fill="#0F766E" opacity="0.85" stroke="#115E59" strokeWidth="1.8" />
        {/* Diencephalon */}
        <ellipse cx="100" cy="112" rx="11" ry="9" fill="#6366F1" opacity="0.85" stroke="#4338CA" strokeWidth="1.5" />
        {/* Optic Lobes */}
        <ellipse cx="77" cy="134" rx={data.optic.rx * 0.65} ry={data.optic.ry * 0.7} fill="#EC4899" opacity="0.8" stroke="#BE185D" strokeWidth="1.5" />
        <ellipse cx="123" cy="134" rx={data.optic.rx * 0.65} ry={data.optic.ry * 0.7} fill="#EC4899" opacity="0.8" stroke="#BE185D" strokeWidth="1.5" />
        {/* Cerebellum */}
        <ellipse cx="100" cy="166" rx={data.cerebellum.rx} ry={data.cerebellum.ry * 0.75} fill="#0EA5E9" opacity="0.85" stroke="#0369A1" strokeWidth="1.5" />
        {/* Medulla Oblongata */}
        <path d="M 86 184 L 114 184 L 108 228 L 92 228 Z" fill="#64748B" opacity="0.8" stroke="#475569" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function BrainComparisonViewer() {
  const [leftId, setLeftId] = useState('fish');
  const [rightId, setRightId] = useState('mammal');

  const keys = Object.keys(BRAIN_DATA);
  const left = BRAIN_DATA[leftId];
  const right = BRAIN_DATA[rightId];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <Brain className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Side-by-Side Vertebrate Brain Dorsal View Comparator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Compare relative enlargement of Olfactory Lobes (amber), Cerebrum (teal), Optic Lobes (pink), and Cerebellum (blue)
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Legend */}
        <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-amber-500" /> Olfactory Lobes</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-teal-700" /> Cerebrum</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-indigo-500" /> Diencephalon</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-pink-500" /> Optic Lobes</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-sky-500" /> Cerebellum</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-slate-500" /> Medulla</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left Brain */}
          <div className="space-y-3">
            <div className="no-print flex flex-wrap gap-1.5">
              {keys.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setLeftId(k)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                    k === leftId
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {k.charAt(0).toUpperCase() + k.slice(1)}
                </button>
              ))}
            </div>
            <DorsalBrainSvg data={left} title={left.name} />
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {left.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                  <span><FormattedText text={h} /></span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Brain */}
          <div className="space-y-3">
            <div className="no-print flex flex-wrap gap-1.5">
              {keys.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRightId(k)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                    k === rightId
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {k.charAt(0).toUpperCase() + k.slice(1)}
                </button>
              ))}
            </div>
            <DorsalBrainSvg data={right} title={right.name} />
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {right.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                  <span><FormattedText text={h} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BrainComparisonViewer;
