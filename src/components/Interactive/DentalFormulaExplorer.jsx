import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

const MAMMALS_DENTAL = [
  {
    id: 'human',
    name: 'Human (*Homo sapiens*)',
    diet: 'Omnivorous',
    upper: { I: 2, C: 1, PM: 2, M: 3 },
    lower: { I: 2, C: 1, PM: 2, M: 3 },
    notes: 'Bunodont, brachyodont, heterodont, thecodont, diphyodont. Milk teeth formula: 2.1.0.2 / 2.1.0.2 × 2 = 20.',
  },
  {
    id: 'rabbit',
    name: 'Rabbit (*Oryctolagus cuniculus*)',
    diet: 'Herbivorous (Lagomorpha)',
    upper: { I: 2, C: 0, PM: 3, M: 3 },
    lower: { I: 1, C: 0, PM: 2, M: 3 },
    notes: '**Canines absent** → wide gap called **Diastema** between incisors and premolars. Upper 2nd incisors are small peg-like teeth behind 1st incisors.',
  },
  {
    id: 'dog',
    name: 'Dog (*Canis familiaris*)',
    diet: 'Carnivorous',
    upper: { I: 3, C: 1, PM: 4, M: 2 },
    lower: { I: 3, C: 1, PM: 4, M: 3 },
    notes: '**Carnassial teeth** (last upper premolar PM4 & first lower molar M1) are enlarged and blade-like for shearing flesh (**Secodont**).',
  },
  {
    id: 'horse',
    name: 'Horse (*Equus caballus*)',
    diet: 'Herbivorous (Grazing)',
    upper: { I: 3, C: 1, PM: 3, M: 3 },
    lower: { I: 3, C: 1, PM: 3, M: 3 },
    notes: '**Hypsodont** (high-crowned) & **Lophodont** (transverse enamel ridges) cheek teeth for grinding tough grasses; canines often rudimentary in females.',
  },
  {
    id: 'elephant',
    name: 'Elephant (*Elephas maximus*)',
    diet: 'Herbivorous',
    upper: { I: 1, C: 0, PM: 0, M: 3 },
    lower: { I: 0, C: 0, PM: 0, M: 3 },
    notes: '**Tusks** are modified **upper incisors (I2)** growing continuously (rootless). Molars erupt sequentially (horizontal replacement); **Lophodont**.',
  },
];

export function DentalFormulaExplorer() {
  const [selectedId, setSelectedId] = useState('rabbit');
  const m = MAMMALS_DENTAL.find((x) => x.id === selectedId) || MAMMALS_DENTAL[0];

  const halfUpper = m.upper.I + m.upper.C + m.upper.PM + m.upper.M;
  const halfLower = m.lower.I + m.lower.C + m.lower.PM + m.lower.M;
  const totalTeeth = (halfUpper + halfLower) * 2;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Mammalian Dental Formula Explorer
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select a mammal to inspect its half-jaw formula, total teeth &amp; specializations
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Selector Pills */}
        <div className="no-print flex flex-wrap gap-2">
          {MAMMALS_DENTAL.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                item.id === selectedId
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-500'
              }`}
            >
              <FormattedText text={item.name.split(' (')[0]} />
            </button>
          ))}
        </div>

        {/* Formula Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center rounded-xl border border-teal-200/70 dark:border-teal-800/60 bg-teal-50/40 dark:bg-teal-950/25 p-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              {m.diet}
            </div>
            <div className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              <FormattedText text={m.name} />
            </div>
          </div>

          {/* Fraction Box */}
          <div className="flex items-center justify-center gap-3 font-mono">
            <div className="text-center">
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                I · C · PM · M
              </div>
              <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white border-b-2 border-slate-800 dark:border-slate-200 pb-1 px-2">
                {m.upper.I} · {m.upper.C} · {m.upper.PM} · {m.upper.M}
              </div>
              <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white pt-1 px-2">
                {m.lower.I} · {m.lower.C} · {m.lower.PM} · {m.lower.M}
              </div>
            </div>
            <div className="text-sm font-bold text-slate-600 dark:text-slate-300">
              × 2 =
            </div>
            <div className="px-3 py-2 rounded-xl bg-teal-700 text-white text-xl font-bold">
              {totalTeeth}
            </div>
          </div>

          <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <FormattedText text={m.notes} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DentalFormulaExplorer;
