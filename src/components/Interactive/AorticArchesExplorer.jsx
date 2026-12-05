import React, { useState } from 'react';
import { HeartPulse } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

const AORTIC_CLASSES = [
  {
    id: 'pisces',
    label: 'Pisces (Teleosts)',
    summary: '4 functional pairs (III, IV, V, VI) supply gills; I & II disappear (II forms hyoidean/spiracular in elasmobranchs).',
    arches: [
      { num: 'I (Mandibular)', status: 'lost', fate: 'Disappears completely in adults.' },
      { num: 'II (Hyoid)', status: 'lost', fate: 'Disappears in teleosts (persists as spiracular/hyoidean in elasmobranchs).' },
      { num: 'III', status: 'persist', fate: 'Persists as **1st Branchial Arch** (supplies 1st gill).' },
      { num: 'IV', status: 'persist', fate: 'Persists as **2nd Branchial Arch** (supplies 2nd gill).' },
      { num: 'V', status: 'persist', fate: 'Persists as **3rd Branchial Arch** (supplies 3rd gill).' },
      { num: 'VI', status: 'persist', fate: 'Persists as **4th Branchial Arch** (supplies 4th gill).' },
    ],
  },
  {
    id: 'amphibia',
    label: 'Amphibia (Frog)',
    summary: '3 pairs persist (III, IV, VI); I, II & V disappear (V persists in some urodeles). Ductus caroticus disappears.',
    arches: [
      { num: 'I (Mandibular)', status: 'lost', fate: 'Disappears.' },
      { num: 'II (Hyoid)', status: 'lost', fate: 'Disappears.' },
      { num: 'III (Carotid)', status: 'persist', fate: 'Forms **Carotid Arch** (internal & external carotids to head).' },
      { num: 'IV (Systemic)', status: 'persist', fate: 'Forms **Both Left & Right Systemic Arches** (unite to form dorsal aorta).' },
      { num: 'V', status: 'lost', fate: 'Disappears in Anura (persists in some Urodela like *Salamandra*).' },
      { num: 'VI (Pulmocutaneous)', status: 'persist', fate: 'Forms **Pulmocutaneous Arch** (supplies lungs & skin).' },
    ],
  },
  {
    id: 'reptilia',
    label: 'Reptilia (Lizard/Crocodile)',
    summary: '3 pairs persist (III, IV, VI); Ventral aorta splits into **3 trunks** (Left systemic, Right systemic, Pulmonary).',
    arches: [
      { num: 'I & II', status: 'lost', fate: 'Disappear.' },
      { num: 'III (Carotid)', status: 'persist', fate: 'Forms **Carotid Arch** (arises from right systemic arch).' },
      { num: 'IV (Systemic)', status: 'persist', fate: '**Both Left & Right Systemic Arches** persist (cross at base; Foramen of Panizza in crocodiles).' },
      { num: 'V', status: 'lost', fate: 'Disappears (except traces in some lizards).' },
      { num: 'VI (Pulmonary)', status: 'persist', fate: 'Forms **Pulmonary Arch** (supplies lungs only; no cutaneous branch).' },
    ],
  },
  {
    id: 'aves',
    label: 'Aves (Birds)',
    summary: 'Only **Right Systemic Arch (IV)** persists! Left systemic arch disappears completely.',
    arches: [
      { num: 'I & II', status: 'lost', fate: 'Disappear.' },
      { num: 'III (Carotid)', status: 'persist', fate: 'Forms **Carotid Arches** (via innominate arteries).' },
      { num: 'IV (Systemic)', status: 'partial', fate: '**ONLY Right Systemic Arch persists** (forms aortic arch); Left IV disappears.' },
      { num: 'V', status: 'lost', fate: 'Disappears.' },
      { num: 'VI (Pulmonary)', status: 'persist', fate: 'Forms **Pulmonary Trunk** (to lungs).' },
    ],
  },
  {
    id: 'mammalia',
    label: 'Mammalia (Mammals)',
    summary: 'Only **Left Systemic Arch (IV)** persists! Right IV forms base of right subclavian artery.',
    arches: [
      { num: 'I & II', status: 'lost', fate: 'Disappear.' },
      { num: 'III (Carotid)', status: 'persist', fate: 'Forms **Common & Internal Carotid Arteries**.' },
      { num: 'IV (Systemic)', status: 'partial', fate: '**ONLY Left Systemic Arch persists** as Aortic Arch; Right IV forms right subclavian base.' },
      { num: 'V', status: 'lost', fate: 'Disappears completely.' },
      { num: 'VI (Pulmonary)', status: 'persist', fate: 'Forms **Pulmonary Trunk** (Ductus arteriosus closes after birth → Ligamentum arteriosum).' },
    ],
  },
];

export function AorticArchesExplorer() {
  const [selectedId, setSelectedId] = useState('amphibia');
  const cls = AORTIC_CLASSES.find((c) => c.id === selectedId) || AORTIC_CLASSES[0];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <HeartPulse className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Evolution of Aortic Arches (6 Primitive Pairs → Adult Fate)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select a vertebrate class to inspect which of the 6 embryonic arches persist or disappear
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div className="no-print flex flex-wrap gap-2">
          {AORTIC_CLASSES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                c.id === selectedId
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-500'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/60 p-3.5 text-xs sm:text-sm font-medium text-teal-950 dark:text-teal-200">
          <FormattedText text={cls.summary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {cls.arches.map((arch, i) => {
            const statusStyles =
              arch.status === 'persist'
                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30'
                : arch.status === 'partial'
                ? 'border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 opacity-75';

            const badge =
              arch.status === 'persist'
                ? { text: 'Persists', cls: 'bg-emerald-600 text-white' }
                : arch.status === 'partial'
                ? { text: 'Asymmetrical', cls: 'bg-amber-600 text-white' }
                : { text: 'Disappears', cls: 'bg-slate-400 text-white dark:bg-slate-700' };

            return (
              <div key={i} className={`rounded-xl border p-3.5 space-y-1.5 ${statusStyles}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Arch {arch.num}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badge.cls}`}>
                    {badge.text}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <FormattedText text={arch.fate} />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AorticArchesExplorer;
