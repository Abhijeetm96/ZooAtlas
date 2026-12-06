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
    id: 'draw-fick-cutaneous',
    unit: 'Unit VI',
    title: 'V–D–T–U (Ventilate → Diffuse → Transport → Use), Fick’s Law & Cutaneous Exchange (Rana / Plethodon)',
    marks: '2M / 4M',
    mustLabel: ['V–D–T–U steps (Ventilate → Diffuse → Transport → Use)', 'Fick’s Law: J = D · A · ΔP / Δx', 'Moist mucous film & dermal mucous gland', 'Thin scaleless epidermis (minimal Δx)', 'Subepidermal capillary bed (perfusion / Transport)', 'O₂ inward & CO₂ outward flux arrows', 'Plethodontidae (100% skin) vs. Rana O₂/CO₂ split'],
    tips: 'Write V–D–T–U (Ventilate → Diffuse → Transport → Use) and J = D · A · ΔP / Δx above the skin cross-section, keep the epidermis thin (minimal Δx) and moist over dense capillaries, and note that Plethodontidae lack lungs while Rana shifts to 100% skin during hibernation.',
  },
  {
    id: 'draw-gill-types',
    unit: 'Unit VI',
    title: 'Lamprey Pouch, Elasmobranch (Lamelliform) vs. Teleost (Filiform) Gill',
    marks: '4M / 8M',
    mustLabel: ['Lamprey spherical gill pouch (7 pairs) & external pore', 'Visceral gill arch & gill rakers', 'Elasmobranch long interbranchial septum (naked slit flap)', 'Teleost reduced interbranchial septum', 'Two hemibranchs forming one holobranch', 'Free primary filament tips & bony operculum'],
    tips: 'Draw the three gill plans side by side in cross-section: emphasize the long septum extending beyond filaments in Scoliodon (no operculum) versus the short septum and free filament tips beneath the operculum in Labeo.',
  },
  {
    id: 'draw-countercurrent-gill',
    unit: 'Unit VI',
    title: 'Counter-Current vs. Co-Current Exchange in Fish Gill Lamellae',
    marks: '4M / 8M',
    mustLabel: ['Secondary lamella & pillar cells', 'Water stream (100% → 65% → 40% → 15%)', 'Opposing blood stream (5% → 30% → 55% → 85%)', 'Sustained ΔPO₂ diffusion arrows along full length', 'Hypothetical co-current ceiling (50% equilibrium)'],
    tips: 'Use opposing arrows so 85% oxygenated blood meets 100% incoming water (>80% O₂ extraction); contrast directly below with a parallel co-current panel stalling at 50%.',
  },
  {
    id: 'draw-swimbladder-lung-buds',
    unit: 'Unit VI',
    title: 'Foregut Buds: Ventral Lung vs. Dorsal Gas Bladder (Physostomous & Physoclistous)',
    marks: '4M',
    mustLabel: ['Foregut / oesophagus tube', 'Ventral paired lung bud (Dipnoi, Polypterus, Tetrapods)', 'Dorsal gas bladder bud (Actinopterygii)', 'Ductus pneumaticus (Physostomous)', 'Gas gland & rete mirabile (Physoclistous)', 'Resorptive oval'],
    tips: 'Clearly orient dorsal above and ventral below the foregut tube; in panel B show the open pneumatic duct in physostomes versus the closed Root-effect rete mirabile and oval in physoclists.',
  },
  {
    id: 'draw-buccal-pump-faveolar',
    unit: 'Unit VI',
    title: 'Amphibian 4-Stroke Buccal Pump & Reptilian Faveolar / Hepatic Piston',
    marks: '4M / 8M',
    mustLabel: ['External nares & glottis', 'Buccal cavity floor (positive-pressure stroke)', 'Amphibian saccular lung with shallow septa', 'Reptilian honeycomb faveolar lung', 'Crocodilian liver & diaphragmaticus muscle (hepatic piston)', 'Unidirectional bronchial loop arrow'],
    tips: 'Number the 4 amphibian strokes (nares open/floor down → glottis open/recoil → nares shut/floor up → glottis shut), then draw the crocodilian diaphragmaticus pulling the liver caudally for negative-pressure aspiration.',
  },
  {
    id: 'draw-avian-lung',
    unit: 'Unit VI',
    title: 'Avian Parabronchial Lung & 9/8 Air Sacs (DCZO-502 Feb/Mar 2024 Q19 Drill)',
    marks: '4M / 8M',
    mustLabel: ['Trachea & Syrinx (at bifurcation)', 'Primary bronchus (mesobronchus)', 'Posterior air sacs (caudal thoracic + abdominal)', 'Rigid lung: paleopulmo & neopulmo parabronchi', 'Anterior air sacs (interclavicular, cervical, cranial thoracic)', 'Two-cycle parcel arrows (In 1 → Out 1 → In 2 → Out 2)', 'Crosscurrent ~90° air-blood capillary inset'],
    tips: 'High-yield DCZO-502 Feb/Mar 2024 Q19 drill: place the syrinx at the tracheobronchial bifurcation, distinguish the 9-sac plan from the 8-sac cervical-fusion variant, and trace Parcel 1 across both breath cycles with caudocranial flow through parabronchi.',
  },
  {
    id: 'draw-bohr-haldane',
    unit: 'Unit VI',
    title: 'Blood Gas Transport: Bohr Shift, Haldane Effect & RBC Chloride Shift',
    marks: '4M',
    mustLabel: ['Sigmoidal Hb–O₂ curve vs. hyperbolic myoglobin', 'Bohr rightward shift (↓pH, ↑PCO₂, ↑Temp, ↑2,3-BPG)', 'Teleost Root effect note', 'Erythrocyte carbonic anhydrase (CO₂ + H₂O → H⁺ + HCO₃⁻)', 'Band 3 antiporter (HCO₃⁻ out / Cl⁻ in — Chloride shift)', 'Haldane effect (deoxy-Hb buffering H⁺ & carbamino-Hb)'],
    tips: 'Split into two clean panels: Panel A plots % O₂ saturation vs. PO₂ showing the rightward Bohr shift in active tissues; Panel B draws an RBC showing ~70% HCO₃⁻ export balanced by Cl⁻ influx.',
  },
  {
    id: 'draw-fish-accessory',
    unit: 'Unit VI',
    title: 'Accessory Respiratory Organs in Air-Breathing Fishes (A–C–H–Ch Drill)',
    marks: '4M / 8M',
    mustLabel: ['A — Anabas: labyrinthine rosette plates (1st epibranchial)', 'C — Clarias: arborescent dendritic tree (2nd & 4th gill arches)', 'H — Heteropneustes: paired tubular trunk air sacs', 'Ch — Channa: vascular suprabranchial chamber + buccopharynx', 'Misgurnus (hindgut), Lepisosteus (gas bladder) & Rheodytes (cloacal bursae)'],
    tips: 'Draw a 4-panel A–C–H–Ch grid comparing concentric labyrinth plates (Anabas), coralliform trees (Clarias), caudal trunk tubes (Heteropneustes), and plate-free vascular chambers (Channa), noting obligate vs. facultative breathers.',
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
