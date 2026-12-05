import React, { useState } from 'react';
import { GitBranch, RotateCcw, AlertTriangle, ShieldCheck } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

const KEY_NODES = {
  start: {
    question: 'Step 1: Examine the **Tail** shape of the snake.',
    options: [
      {
        label: 'Tail is laterally compressed, flat, and oar-like (paddle-shaped)',
        next: 'sea_snake',
      },
      {
        label: 'Tail is cylindrical and tapering towards the tip',
        next: 'belly_scales',
      },
    ],
  },
  sea_snake: {
    result: true,
    poisonous: true,
    title: 'Poisonous Sea Snake (e.g., *Hydrophis*, *Enhydrina*)',
    details: [
      'Marine habitat; nostrils valvular and placed on top of snout.',
      'Tail is laterally compressed for swimming.',
      '**All sea snakes are poisonous** (neurotoxic venom).',
    ],
  },
  belly_scales: {
    question: 'Step 2: Examine the **Ventral (Belly) Scales**.',
    options: [
      {
        label: 'Ventral scales are small, uniform, and do NOT cover the full width of the belly',
        next: 'non_poisonous_small_ventrals',
      },
      {
        label: 'Ventral scales are broad plates covering the entire width of the belly',
        next: 'head_scales',
      },
    ],
  },
  non_poisonous_small_ventrals: {
    result: true,
    poisonous: false,
    title: 'Non-Poisonous Snake (e.g., *Typhlops*, *Python*, *Eryx*)',
    details: [
      'Small belly scales (or slightly enlarged in *Python* but not full-width) indicate a non-poisonous burrowing or constrictor snake.',
      '*Python* has vestigial hindlimb spurs near the cloaca.',
    ],
  },
  head_scales: {
    question: 'Step 3: Examine the **Head Shields (Scales)** and **Loreal Pit**.',
    options: [
      {
        label: 'Head covered with small scales (no large shields); triangular head',
        next: 'loreal_pit',
      },
      {
        label: 'Head covered with large shields; check dorsal & labial scales',
        next: 'large_shields',
      },
    ],
  },
  loreal_pit: {
    question: 'Step 3a: Check for a **Loreal Pit** between nostril and eye.',
    options: [
      {
        label: 'Loreal pit PRESENT (thermoreceptor organ)',
        next: 'pit_viper',
      },
      {
        label: 'Loreal pit ABSENT',
        next: 'pitless_viper',
      },
    ],
  },
  pit_viper: {
    result: true,
    poisonous: true,
    title: 'Poisonous Pit Viper (e.g., *Trimeresurus*, *Ancistrodon*)',
    details: [
      'Triangular head with small scales + **loreal pit** (heat-sensing organ).',
      'Solenoglyphous (foldable, hollow) fangs; hemotoxic venom.',
    ],
  },
  pitless_viper: {
    result: true,
    poisonous: true,
    title: 'Poisonous Pitless Viper (e.g., *Vipera russelli* / Russell’s Viper, *Echis carinatus*)',
    details: [
      'Head triangular, covered with small scales; **V-mark** on head in *Vipera*.',
      '3 rows of large diamond/chain-like spots on body; hemotoxic venom.',
    ],
  },
  large_shields: {
    question: 'Step 4: Inspect **3rd Supralabial**, **Vertebral Scales**, and **4th Infralabial**.',
    options: [
      {
        label: '3rd supralabial touches eye & nasal shield; hood with spectacle mark often present',
        next: 'cobra',
      },
      {
        label: 'Middorsal (vertebral) scales enlarged & hexagonal; 4th infralabial largest',
        next: 'krait',
      },
      {
        label: 'None of the above specialized scale patterns (e.g., *Ptyas*, *Natrix*, *Lycodon*)',
        next: 'non_poisonous_colubrid',
      },
    ],
  },
  cobra: {
    result: true,
    poisonous: true,
    title: 'Poisonous Cobra (*Naja naja*) / King Cobra (*Ophiophagus hannah*)',
    details: [
      'Large **3rd supralabial** touches both eye and nasal shield.',
      'Neck dilates into a **hood** (monocellate or binocellate spectacle mark).',
      'Proteroglyphous fangs; **neurotoxic venom**.',
    ],
  },
  krait: {
    result: true,
    poisonous: true,
    title: 'Poisonous Krait (*Bungarus caeruleus*)',
    details: [
      'Row of **enlarged hexagonal vertebral scales** along mid-dorsal line.',
      '**4th infralabial** is the largest; subcaudals undivided (single row).',
      'Potent **neurotoxic venom**.',
    ],
  },
  non_poisonous_colubrid: {
    result: true,
    poisonous: false,
    title: 'Non-Poisonous Snake (e.g., *Ptyas mucosus* Rat Snake, *Xenochrophis* Water Snake)',
    details: [
      'Broad belly plates + large head shields, but lacks cobra/krait/coral snake key characters.',
      'Aglyphous dentition (solid teeth without venom glands).',
    ],
  },
};

export function SnakeIdentificationKey() {
  const [history, setHistory] = useState(['start']);
  const currentId = history[history.length - 1];
  const node = KEY_NODES[currentId];

  const handleChoose = (nextId) => {
    setHistory((prev) => [...prev, nextId]);
  };

  const handleReset = () => {
    setHistory(['start']);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <GitBranch className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Interactive Snake Identification Key
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dichotomous morphological key to distinguish poisonous vs. non-poisonous snakes
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restart Key
        </button>
      </div>

      <div className="p-5 space-y-4">
        {!node.result ? (
          <>
            <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
              <FormattedText text={node.question} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {node.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChoose(opt.next)}
                  className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:border-teal-600 hover:bg-teal-50/60 dark:hover:bg-teal-950/40 transition-all text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <FormattedText text={opt.label} />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div
            className={`rounded-xl border p-4 space-y-2.5 ${
              node.poisonous
                ? 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30'
                : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
            }`}
          >
            <div className="flex items-center gap-2">
              {node.poisonous ? (
                <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
              ) : (
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                <FormattedText text={node.title} />
              </h4>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 pl-7">
              {node.details.map((d, i) => (
                <li key={i} className="list-disc">
                  <FormattedText text={d} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {history.length > 1 && (
          <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
            <button
              type="button"
              onClick={() => setHistory((h) => h.slice(0, -1))}
              className="text-teal-700 dark:text-teal-400 font-semibold hover:underline cursor-pointer"
            >
              ← Back one step
            </button>
            <span>Step {history.length}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default SnakeIdentificationKey;
