import React, { useState } from 'react';
import { PenTool, CheckCircle2, Circle } from 'lucide-react';

const DRAWING_PLATES = [
  {
    id: 'draw-balano',
    unit: 'Unit I',
    title: 'Balanoglossus — External Morphology & Proboscis Complex',
    marks: '4M / 8M',
    mustLabel: ['Proboscis', 'Proboscis pore', 'Collar', 'Mouth', 'Branchiogenital region', 'Gill pores', 'Genital wings', 'Hepatic caeca', 'Post-hepatic trunk', 'Anus'],
    tips: 'Draw the three divisions in clear proportion (short acorn proboscis, short collar, long trunk); show paired dorsal gill pores and undulating hepatic caeca.',
  },
  {
    id: 'draw-tornaria',
    unit: 'Unit I',
    title: 'Tornaria Larva of Balanoglossus',
    marks: '4M',
    mustLabel: ['Apical plate', 'Apical tuft of cilia', 'Eye spots', 'Circumoral band (neotroch)', 'Mouth', 'Stomach', 'Telotroch', 'Anus', 'Protocoel & Hydropore'],
    tips: 'Highlight the sinuous preoral circumoral band and the circular posterior telotroch ring—these distinguish it clearly in exam diagrams.',
  },
  {
    id: 'draw-amphioxus',
    unit: 'Unit II',
    title: 'Branchiostoma (Amphioxus) — Sagittal / Lateral Anatomy',
    marks: '8M',
    mustLabel: ['Rostrum', 'Notochord (tip-to-tip)', 'Dorsal nerve cord', 'Oral hood & buccal cirri', 'Wheel organ', 'Velum', 'Pharynx & gill slits', 'Endostyle', 'Atrium & Atriopore', 'Midgut caecum', 'Myotomes', 'Anus'],
    tips: 'Always extend the notochord anteriorly ahead of the nerve cord into the rostrum, and show the atriopore anterior to the anus.',
  },
  {
    id: 'draw-tadpole',
    unit: 'Unit II',
    title: 'Ascidian Tadpole Larva (Herdmania)',
    marks: '4M',
    mustLabel: ['3 Adhesive papillae', 'Sensory vesicle (ocellus + otocyst)', 'Branchial & atrial siphons (rudiments)', 'Pharynx & endostyle', 'Dorsal hollow nerve cord', 'Tail notochord', 'Caudal fin'],
    tips: 'Restrict the notochord strictly to the tail region (Uro-chordata) and label the three anterior adhesive papillae used for settlement.',
  },
  {
    id: 'draw-ruminant',
    unit: 'Unit V',
    title: 'Four-Chambered Ruminant Stomach',
    marks: '4M',
    mustLabel: ['Oesophagus', 'Rumen (largest sac)', 'Reticulum (honeycomb)', 'Omasum (laminae)', 'Abomasum (true glandular stomach)', 'Duodenum'],
    tips: 'Use arrows to trace the initial swallow -> rumen/reticulum -> regurgitation for cud chewing -> omasum -> abomasum.',
  },
  {
    id: 'draw-avian-lung',
    unit: 'Unit VI',
    title: 'Avian Parabronchial Lung & Air Sacs',
    marks: '4M / 8M',
    mustLabel: ['Trachea & Syrinx', 'Posterior air sacs (abdominal, post. thoracic)', 'Parabronchi (rigid lung)', 'Anterior air sacs (interclavicular, cervical, ant. thoracic)'],
    tips: 'Include a 2-breath flow diagram showing unidirectional airflow through parabronchi during both inspiration and expiration.',
  },
  {
    id: 'draw-aortic',
    unit: 'Unit VII',
    title: 'Evolution of Vertebrate Aortic Arches (I–VI)',
    marks: '8M',
    mustLabel: ['Ventral aorta', 'Dorsal aorta', 'Carotid arch (III)', 'Systemic arch (IV — right in birds, left in mammals)', 'Pulmonary arch (VI)', 'Ductus arteriosus / Ligamentum arteriosum'],
    tips: 'Draw side-by-side schematic ladders for Elasmobranch, Amphibia, Reptilia, Aves, and Mammalia using dashed lines for degenerated arches.',
  },
  {
    id: 'draw-brain',
    unit: 'Unit VIII',
    title: 'Vertebrate Brain — Sagittal Plan & Comparative Proportions',
    marks: '8M',
    mustLabel: ['Olfactory lobe', 'Cerebral hemisphere (Telencephalon)', 'Diencephalon (Pineal + Pituitary)', 'Optic lobe / Corpora quadrigemina', 'Cerebellum', 'Medulla oblongata', 'Ventricles I–IV'],
    tips: 'Emphasize the progressive enlargement of the cerebral hemispheres and cerebellum from Pisces -> Aves/Mammalia.',
  },
];

export function DiagramDrawingGuide() {
  const [checked, setChecked] = useState({});

  const toggle = (id) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#123E33] dark:text-[#D8EDB9]">
          University Exam Diagram Drawing Drills
        </h2>
        <p className="text-sm text-[var(--za-muted)]">
          High-yield labelled diagrams frequently asked in 4M and 8M B.Sc. Zoology papers. Check off each plate after practising it on paper.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DRAWING_PLATES.map((plate) => {
          const done = Boolean(checked[plate.id]);
          return (
            <div
              key={plate.id}
              className="rounded-2xl border border-[var(--za-border)] bg-[var(--za-card)] p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#40976D]">
                    <span>{plate.unit}</span>
                    <span>·</span>
                    <span>{plate.marks}</span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-[var(--za-text)] mt-0.5">
                    {plate.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(plate.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    done
                      ? 'bg-[#16A34A] text-white'
                      : 'border border-[var(--za-border)] bg-[var(--za-bg)] text-[var(--za-text)]'
                  }`}
                >
                  {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                  {done ? 'Practised' : 'Mark practised'}
                </button>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--za-muted)] mb-1.5 flex items-center gap-1">
                  <PenTool className="w-3 h-3" /> Mandatory Labels
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {plate.mustLabel.map((lbl) => (
                    <span
                      key={lbl}
                      className="px-2 py-0.5 rounded-md bg-[var(--za-sage)] text-xs text-[#123E33] dark:text-[#D8EDB9]"
                    >
                      {lbl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-xs text-[var(--za-muted)] pt-2 border-t border-[var(--za-border)]">
                <strong className="text-[var(--za-text)]">Examiner tip:</strong> {plate.tips}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DiagramDrawingGuide;
