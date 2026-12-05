// Zoology Atlas V6 — Scientific Figure Manifest
// Tracks every diagram's ID, unit, mapped concept/topic IDs, source, license, and verification status.

export const FIGURE_MANIFEST = [
  // Unit 1
  { id: 'diag-chordate-plan', unitId: 'unit-1', conceptIds: ['u1-c01-chordate-body-plan', 'u1-origin-chars'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-balanoglossus', unitId: 'unit-1', conceptIds: ['u1-c11-balano-habitat-morphology', 'u1-balano-morph'], source: 'Zoology Atlas Scientific Illustration (public/diagrams/balanoglossus-external.jpg)', license: 'Original Educational Asset', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-balano-ls', unitId: 'unit-1', conceptIds: ['u1-c13-balano-anterior-complex', 'u1-c14-balano-digestive', 'u1-c18-balano-excretion', 'u1-balano-anat'], source: 'Zoology Atlas Vector Schematic (Unit I Study Guide)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-balano-ts', unitId: 'unit-1', conceptIds: ['u1-c16-balano-branchial', 'u1-c19-balano-nervous', 'u1-balano-anat'], source: 'Zoology Atlas Vector Schematic (Unit I Study Guide)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-tornaria', unitId: 'unit-1', conceptIds: ['u1-c21-tornaria-anatomy', 'u1-c22-tornaria-metamorphosis', 'u1-balano-dev'], source: 'Zoology Atlas Scientific Illustration (public/diagrams/tornaria-larva.jpg)', license: 'Original Educational Asset', verificationStatus: 'scientifically-reviewed' },

  // Unit 2
  { id: 'diag-amphioxus', unitId: 'unit-2', conceptIds: ['u2-c02-amphioxus-habitat-morph', 'u2-c03-amphioxus-axial-myotomes', 'u2-amphioxus-morph'], source: 'Zoology Atlas Vector Schematic (Unit II Study Guide)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-amphioxus-ts', unitId: 'unit-2', conceptIds: ['u2-c04-amphioxus-digestive-anatomy', 'u2-c05-amphioxus-feeding', 'u2-c09-amphioxus-excretion', 'u2-amphioxus-anat'], source: 'Zoology Atlas Vector Schematic (Ruppert, 1997)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-amphioxus-circ', unitId: 'unit-2', conceptIds: ['u2-c07-amphioxus-circulation', 'u2-c08-amphioxus-hepatic-portal', 'u2-amphioxus-phys'], source: 'Zoology Atlas Vector Schematic (Moller & Philpott, 1973)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-herdmania', unitId: 'unit-2', conceptIds: ['u2-c14-herdmania-morphology', 'u2-c15-herdmania-tunic-mantle', 'u2-c16-herdmania-branchial-digestive', 'u2-uro-gen'], source: 'Zoology Atlas Vector Schematic (Das, 1936)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-ascidian-tadpole', unitId: 'unit-2', conceptIds: ['u2-c19-herdmania-reproduction-tadpole', 'u2-c20-retrogressive-metamorphosis', 'u2-retro-meta'], source: 'Wikimedia Commons (public/diagrams/ascidian-tadpole.jpg)', license: 'CC BY-SA', verificationStatus: 'scientifically-reviewed' },

  // Unit 3
  { id: 'diag-snake-scales', unitId: 'unit-3', conceptIds: ['u3-snake-id'], source: 'Zoology Atlas Vector Schematic (Whitaker & Captain, 2004)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-snake-fangs', unitId: 'unit-3', conceptIds: ['u3-snake-fangs'], source: 'Zoology Atlas Vector Schematic (Pough et al., 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-snake-skull', unitId: 'unit-3', conceptIds: ['u3-snake-fangs'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-axolotl', unitId: 'unit-3', conceptIds: ['u3-neoteny'], source: 'Zoology Atlas Vector Schematic (Gould, 1977)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-bird-migration', unitId: 'unit-3', conceptIds: ['u3-migration'], source: 'Zoology Atlas Vector Schematic (Ali, 2002)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },

  // Unit 4
  { id: 'diag-mammalian-skin', unitId: 'unit-4', conceptIds: ['u4-skin-basic'], source: 'Wikimedia Commons (public/diagrams/mammalian-skin.jpg)', license: 'CC BY (Sunshineconnelly / Ruth Lawson)', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-feather', unitId: 'unit-4', conceptIds: ['u4-epidermal-deriv'], source: 'Wikimedia Commons (public/diagrams/feather-structure.png)', license: 'CC BY-SA', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-fish-scales', unitId: 'unit-4', conceptIds: ['u4-dermal-deriv'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-visceral-arches', unitId: 'unit-4', conceptIds: ['u4-visceral-arches'], source: 'Zoology Atlas Vector Schematic (Kent & Carr, 2001)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },

  // Unit 5
  { id: 'diag-bird-ruminant', unitId: 'unit-5', conceptIds: ['u5-oesophagus-stomach'], source: 'Zoology Atlas / Wikimedia (public/diagrams/ruminant-stomach.png)', license: 'CC BY-SA / Original', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-spiral-valve', unitId: 'unit-5', conceptIds: ['u5-intestine-cloaca'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-tooth-attach', unitId: 'unit-5', conceptIds: ['u5-comp-dentition'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-tooth-ls', unitId: 'unit-5', conceptIds: ['u5-comp-dentition'], source: 'Wikimedia Commons (public/diagrams/tooth-anatomy.svg)', license: 'Public Domain', verificationStatus: 'scientifically-reviewed' },

  // Unit 6
  { id: 'diag-gill-types', unitId: 'unit-6', conceptIds: ['u6-branchial'], source: 'Zoology Atlas Vector Schematic (Randall et al., 2002)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-avian-airsacs', unitId: 'unit-6', conceptIds: ['u6-pulmonary'], source: 'Wikimedia Commons (public/diagrams/avian-lungs.jpg)', license: 'CC BY-SA', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-fish-accessory', unitId: 'unit-6', conceptIds: ['u6-accessory-fish', 'u6-acc-types'], source: 'Zoology Atlas Vector Schematic (Jordan & Verma, 2018)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },

  // Unit 7
  { id: 'diag-heart-evol', unitId: 'unit-7', conceptIds: ['u7-heart-evol'], source: 'Zoology Atlas Vector Schematic (Burggren, 1988; Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-kidney-succession', unitId: 'unit-7', conceptIds: ['u7-kidney-succ'], source: 'Zoology Atlas Vector Schematic (Kardong, 2019)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-mammalian-uteri', unitId: 'unit-7', conceptIds: ['u7-uteri'], source: 'Zoology Atlas Vector Schematic (Kent & Carr, 2001)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },

  // Unit 8
  { id: 'diag-brain-ventricles', unitId: 'unit-8', conceptIds: ['u8-brain-plan', 'u8-vesicles'], source: 'Zoology Atlas Vector Schematic (Butler & Hodos, 2005)', license: 'Original Educational Vector', verificationStatus: 'scientifically-reviewed' },
  { id: 'diag-mammal-brain-sagittal', unitId: 'unit-8', conceptIds: ['u8-brain-comparative', 'u8-brain-mammalia'], source: 'Wikimedia Commons (public/diagrams/brain-sagittal.svg)', license: 'CC BY (Patrick J. Lynch)', verificationStatus: 'scientifically-reviewed' },
];

export const FIGURE_MANIFEST_BY_ID = Object.fromEntries(
  FIGURE_MANIFEST.map((f) => [f.id, f])
);
