import scientificIllustrations from './scientificIllustrations.json' with { type: 'json' };

// Zoology Atlas V9 — Scientific Figure Manifest
// Combines curated Wikimedia Commons plates (scientificIllustrations.json) with retained unit plates.

const RETAINED_PLATES = [
  { id: 'diag-balanoglossus', unitId: 'unit-1', conceptIds: ['u1-c11-balano-habitat-morphology', 'u1-balano-morph'], source: 'Zoology Atlas Scientific Illustration (public/diagrams/balanoglossus-external.jpg)', license: 'Original Educational Asset', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-balano-ts', unitId: 'unit-1', conceptIds: ['u1-c16-balano-branchial', 'u1-c19-balano-nervous', 'u1-balano-anat'], source: 'Zoology Atlas Vector Schematic (Unit I Study Guide)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-tornaria', unitId: 'unit-1', conceptIds: ['u1-c21-tornaria-anatomy', 'u1-c22-tornaria-metamorphosis', 'u1-balano-dev'], source: 'Zoology Atlas Scientific Illustration (public/diagrams/tornaria-larva.jpg)', license: 'Original Educational Asset', verificationStatus: 'scientifically-reviewed' },

  { id: 'diag-amphioxus-circ', unitId: 'unit-2', conceptIds: ['u2-c07-amphioxus-circulation', 'u2-c08-amphioxus-hepatic-portal', 'u2-amphioxus-phys'], source: 'Zoology Atlas Vector Schematic (Moller & Philpott, 1973)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-herdmania', unitId: 'unit-2', conceptIds: ['u2-c14-herdmania-morphology', 'u2-c15-herdmania-tunic-mantle', 'u2-c16-herdmania-branchial-digestive', 'u2-uro-gen'], source: 'Zoology Atlas Vector Schematic (Das, 1936)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-ascidian-tadpole', unitId: 'unit-2', conceptIds: ['u2-c19-herdmania-reproduction-tadpole', 'u2-c20-retrogressive-metamorphosis', 'u2-retro-meta'], source: 'Wikimedia Commons (public/diagrams/ascidian-tadpole.jpg)', license: 'CC BY-SA', verificationStatus: 'scientifically-reviewed' },

  { id: 'diag-snake-scales', unitId: 'unit-3', conceptIds: ['u3-snake-id', 'u3-c07-snake-identification'], source: 'Zoology Atlas Vector Schematic (Whitaker & Captain, 2004)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-snake-skull', unitId: 'unit-3', conceptIds: ['u3-snake-fangs', 'u3-c08-snake-biting-mechanism'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-bird-migration', unitId: 'unit-3', conceptIds: ['u3-migration', 'u3-c10-bird-migration-dentition'], source: 'Zoology Atlas Vector Schematic (Ali, 2002)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },

  { id: 'diag-mammalian-skin', unitId: 'unit-4', conceptIds: ['u4-skin-basic', 'u4-c01-integument-structure'], source: 'Wikimedia Commons (public/diagrams/mammalian-skin.jpg)', license: 'CC BY (Sunshineconnelly / Ruth Lawson)', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-feather', unitId: 'unit-4', conceptIds: ['u4-epidermal-deriv', 'u4-c02-epidermal-derivatives'], source: 'Wikimedia Commons (public/diagrams/feather-structure.png)', license: 'CC BY-SA', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-visceral-arches', unitId: 'unit-4', conceptIds: ['u4-visceral-arches', 'u4-c06-visceral-arches-ear-ossicles'], source: 'Zoology Atlas Vector Schematic (Kent & Carr, 2001)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },

  { id: 'diag-bird-ruminant', unitId: 'unit-5', conceptIds: ['u5-oesophagus-stomach', 'u5-c02-stomach-ruminant'], source: 'Zoology Atlas / Wikimedia (public/diagrams/ruminant-stomach.png)', license: 'CC BY-SA / Original', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-spiral-valve', unitId: 'unit-5', conceptIds: ['u5-intestine-cloaca', 'u5-c03-intestine-spiral-valve-cloaca'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-tooth-attach', unitId: 'unit-5', conceptIds: ['u5-comp-dentition', 'u5-c05-comparative-dentition'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-tooth-ls', unitId: 'unit-5', conceptIds: ['u5-comp-dentition', 'u5-c05-comparative-dentition'], source: 'Wikimedia Commons (public/diagrams/tooth-anatomy.svg)', license: 'Public Domain', verificationStatus: 'scientifically-reviewed' },

  { id: 'diag-fick-cutaneous', unitId: 'unit-6', conceptIds: ['u6-cutaneous', 'u6-c06-respiratory-surface-mechanics', 'u6-c01-cutaneous-respiration'], source: 'Zoology Atlas Vector Schematic (Unit VI Study Guide, pp. 02–07)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-gill-types', unitId: 'unit-6', conceptIds: ['u6-branchial', 'u6-c02-branchial-countercurrent', 'u6-c07-chondrichthyes-vs-teleost-gills'], source: 'Zoology Atlas Vector Schematic (Randall et al., 2002)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-countercurrent-gill', unitId: 'unit-6', conceptIds: ['u6-branchial', 'u6-c02-branchial-countercurrent'], source: 'Zoology Atlas Vector Schematic (Randall et al., 2002; Unit VI Study Guide, pp. 11–13)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-swimbladder-lung-buds', unitId: 'unit-6', conceptIds: ['u6-branchial', 'u6-acc-types', 'u6-c07-chondrichthyes-vs-teleost-gills', 'u6-c05-accessory-fish-swim-bladder'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019; Unit VI Study Guide, pp. 14–17)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-buccal-pump-faveolar', unitId: 'unit-6', conceptIds: ['u6-pulmonary', 'u6-c03-pulmonary-amphibia-reptilia-mammalia'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019; Farmer, 2015)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-avian-airsacs', unitId: 'unit-6', conceptIds: ['u6-pulmonary', 'u6-c04-avian-parabronchial-lungs'], source: 'Wikimedia Commons (public/diagrams/avian-lungs.jpg)', license: 'CC BY-SA', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-bohr-haldane', unitId: 'unit-6', conceptIds: ['u6-gas-transport', 'u6-c09-blood-gas-transport'], source: 'Zoology Atlas Vector Schematic (Hill et al., 2016; Unit VI Study Guide, pp. 30–31)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-fish-accessory', unitId: 'unit-6', conceptIds: ['u6-accessory-fish', 'u6-acc-types', 'u6-c05-accessory-fish-swim-bladder'], source: 'Zoology Atlas Vector Schematic (Jordan & Verma, 2018)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },

  { id: 'diag-heart-evol', unitId: 'unit-7', conceptIds: ['u7-heart-evol', 'u7-c01-heart-evolution'], source: 'Zoology Atlas Vector Schematic (Burggren, 1988; Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-kidney-succession', unitId: 'unit-7', conceptIds: ['u7-kidney-succ', 'u7-c04-kidney-succession'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-mammalian-uteri', unitId: 'unit-7', conceptIds: ['u7-uteri', 'u7-c06-mammalian-uteri'], source: 'Zoology Atlas Vector Schematic (Kent & Carr, 2001)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },

  { id: 'diag-mammal-brain-sagittal', unitId: 'unit-8', conceptIds: ['u8-brain-comparative', 'u8-brain-mammalia', 'u8-c04-brain-aves-mammalia'], source: 'Wikimedia Commons (public/diagrams/brain-sagittal.svg)', license: 'CC BY (Patrick J. Lynch)', verificationStatus: 'scientifically-reviewed' },
];

const CURATED_IDS = new Set(scientificIllustrations.map((i) => i.id));
const CURATED_PLATES = scientificIllustrations.map((item) => ({
  id: item.id,
  unitId: item.unitId,
  conceptIds: [item.conceptId, item.sectionId].filter(Boolean),
  source: item.sourcePageUrl,
  license: item.license,
  verificationStatus: item.verificationStatus,
}));

export const FIGURE_MANIFEST = [
  ...CURATED_PLATES,
  ...RETAINED_PLATES.filter((p) => !CURATED_IDS.has(p.id)),
];

export const FIGURE_MANIFEST_BY_ID = Object.fromEntries(
  FIGURE_MANIFEST.map((f) => [f.id, f])
);
