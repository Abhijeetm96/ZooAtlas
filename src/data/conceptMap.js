/**
 * Zoology Atlas V6 — Explicit Concept-Level Resource Resolver
 * Every concept/subtopic (sectionId) and parent topic (topicId) has explicit mappings
 * to diagrams, simulations, walkthroughs, mind maps, tables, mnemonics, flashcards,
 * and stable quiz question IDs (quizIds). No indiscriminate parent inheritance.
 */

export const DIAGRAM_ATTRIBUTIONS = {
  'diag-balanoglossus': 'Zoology Atlas Scientific Illustration (Nano Banana)',
  'diag-tornaria': 'Zoology Atlas Scientific Illustration (Nano Banana)',
  'diag-ascidian-tadpole': 'Wikimedia Commons (CC BY-SA — Tunicate Larva)',
  'diag-mammalian-skin': 'Wikimedia Commons (CC BY — Sunshineconnelly / Ruth Lawson)',
  'diag-feather': 'Wikimedia Commons (CC BY-SA — Feather Scheme)',
  'diag-tooth-ls': 'Wikimedia Commons (Public Domain — Schematic Tooth Section)',
  'diag-avian-airsacs': 'Wikimedia Commons (CC BY-SA — Bird Respiratory System)',
  'diag-mammal-brain-sagittal': 'Wikimedia Commons (CC BY — Patrick J. Lynch, Medical Illustrator)',
};

export const TOPIC_MAPPINGS = {
  // UNIT 1
  'u1-origin': {
    diagrams: ['diag-chordate-plan'],
    sims: ['sim-chordate-fate'],
    tables: ['u1-comp-chord-nonchord'],
    mnemonics: ['mn-u1-chars'],
    flashcardIds: ['u1-fc1', 'u1-fc2'],
    quizIds: ['u1-q1', 'u1-q2'],
  },
  'u1-classification': {
    mindMaps: ['mm-chordata'],
    mnemonics: ['mn-u1-classes'],
    flashcardIds: ['u1-fc6'],
    quizIds: ['u1-q4'],
  },
  'u1-hemichordata': {
    diagrams: ['diag-balanoglossus', 'diag-tornaria', 'diag-balano-ls', 'diag-balano-ts'],
    flashcardIds: ['u1-fc3', 'u1-fc4', 'u1-fc5'],
    quizIds: ['u1-q3'],
  },

  // UNIT 2
  'u2-cephalochordata': {
    diagrams: ['diag-amphioxus', 'diag-amphioxus-ts', 'diag-amphioxus-circ'],
    tables: ['u2-comp-proto'],
    mnemonics: ['mn-u2-diff'],
    flashcardIds: ['u2-fc1', 'u2-fc2'],
    quizIds: ['u2-q1'],
  },
  'u2-urochordata': {
    diagrams: ['diag-herdmania', 'diag-ascidian-tadpole'],
    sims: ['sim-herdmania-heart'],
    walkthroughs: ['wt-retrogressive'],
    mnemonics: ['mn-u2-diff', 'mn-u2-tadpole'],
    flashcardIds: ['u2-fc3', 'u2-fc4', 'u2-fc5'],
    quizIds: ['u2-q2', 'u2-q3', 'u2-q4'],
  },

  // UNIT 3
  'u3-classification': {
    mindMaps: ['mm-pisces', 'mm-amphibia', 'mm-reptilia', 'mm-aves', 'mm-mammalia'],
    mnemonics: ['mn-u3-reptilia'],
    flashcardIds: ['u3-fc3'],
    quizIds: ['u3-q2', 'u3-q4'],
  },
  'u3-snakes': {
    diagrams: ['diag-snake-fangs', 'diag-snake-scales', 'diag-snake-skull'],
    walkthroughs: ['wt-snake-bite'],
    tables: ['u3-comp-snakes'],
    mnemonics: ['mn-u3-snakes'],
    flashcardIds: ['u3-fc1'],
    quizIds: ['u3-q1'],
    snakeKey: true,
  },
  'u3-neoteny': {
    diagrams: ['diag-axolotl'],
    sims: ['sim-axolotl'],
    flashcardIds: ['u3-fc2'],
    quizIds: ['u3-q3'],
  },
  'u3-migration': {
    diagrams: ['diag-bird-migration'],
    flashcardIds: ['u3-fc5'],
    quizIds: [],
  },
  'u3-dentition': {
    flashcardIds: ['u3-fc4'],
    dentalExplorer: true,
    quizIds: [],
  },

  // UNIT 4
  'u4-integument': {
    diagrams: ['diag-mammalian-skin', 'diag-feather', 'diag-fish-scales'],
    tables: ['u4-comp-integument'],
    flashcardIds: ['u4-fc1', 'u4-fc2'],
    quizIds: ['u4-q1'],
  },
  'u4-skeletal': {
    diagrams: ['diag-visceral-arches'],
    sims: ['sim-jaw-ear'],
    tables: ['u4-comp-jaw-susp'],
    mnemonics: ['mn-u4-jaw', 'mn-u4-ear'],
    flashcardIds: ['u4-fc3', 'u4-fc4', 'u4-fc5'],
    quizIds: ['u4-q2', 'u4-q3'],
  },

  // UNIT 5
  'u5-alimentary': {
    diagrams: ['diag-bird-ruminant', 'diag-spiral-valve'],
    sims: ['sim-ruminant-gut'],
    walkthroughs: ['wt-ruminant-cud'],
    tables: ['u5-comp-digestive'],
    mnemonics: ['mn-u5-ruminant', 'mn-u5-bird'],
    flashcardIds: ['u5-fc1', 'u5-fc2', 'u5-fc3'],
    quizIds: ['u5-q1', 'u5-q2'],
  },
  'u5-glands-dentition': {
    diagrams: ['diag-tooth-attach', 'diag-tooth-ls'],
    flashcardIds: ['u5-fc4', 'u5-fc5'],
    quizIds: ['u5-q3'],
  },

  // UNIT 6
  'u6-comp-resp': {
    diagrams: ['diag-avian-airsacs', 'diag-gill-types'],
    sims: ['sim-gill-exchange'],
    walkthroughs: ['wt-avian-respiration'],
    tables: ['u6-comp-resp-table'],
    flashcardIds: ['u6-fc2', 'u6-fc3', 'u6-fc4'],
    quizIds: ['u6-q2', 'u6-q3'],
  },
  'u6-accessory-fish': {
    diagrams: ['diag-fish-accessory'],
    mindMaps: ['mm-respiration'],
    mnemonics: ['mn-u6-fish'],
    flashcardIds: ['u6-fc1'],
    quizIds: ['u6-q1'],
  },

  // UNIT 7
  'u7-circulatory': {
    diagrams: ['diag-heart-evol'],
    sims: ['sim-heart-mixing'],
    walkthroughs: ['wt-heart-evolution'],
    mnemonics: ['mn-u7-aortic'],
    flashcardIds: ['u7-fc1', 'u7-fc2'],
    quizIds: ['u7-q1', 'u7-q2'],
    aorticExplorer: true,
  },
  'u7-urinogenital': {
    diagrams: ['diag-mammalian-uteri', 'diag-kidney-succession'],
    tables: ['u7-comp-kidney'],
    mnemonics: ['mn-u7-uteri'],
    flashcardIds: ['u7-fc3', 'u7-fc4', 'u7-fc5'],
    quizIds: ['u7-q3'],
  },

  // UNIT 8
  'u8-brain-plan': {
    diagrams: ['diag-brain-ventricles'],
    mindMaps: ['mm-brain-divisions'],
    mnemonics: ['mn-u8-vesicles'],
    flashcardIds: ['u8-fc2', 'u8-fc5'],
    quizIds: ['u8-q1'],
  },
  'u8-brain-comparative': {
    diagrams: ['diag-mammal-brain-sagittal'],
    sims: ['sim-brain-enceph'],
    walkthroughs: ['wt-brain-trends'],
    tables: ['u8-comp-brain'],
    mnemonics: ['mn-u8-trends'],
    flashcardIds: ['u8-fc1', 'u8-fc3', 'u8-fc4'],
    quizIds: ['u8-q2', 'u8-q3'],
    brainViewer: true,
  },
};

/**
 * Explicit concept/subtopic (sectionId) mappings.
 * Does NOT inherit unrelated parent resources.
 */
export const SECTION_OVERRIDES = {
  // Unit 1 subtopics
  'u1-origin-chars': { diagrams: ['diag-chordate-plan'], sims: ['sim-chordate-fate'], mnemonics: ['mn-u1-chars'], flashcardIds: ['u1-fc1'], quizIds: ['u1-q1'] },
  'u1-origin-phylogenomics': { tables: ['u1-comp-chord-nonchord'], diagrams: ['diag-chordate-plan'], flashcardIds: ['u1-fc2'] },
  'u1-origin-theories': { tables: ['u1-comp-chord-nonchord'], flashcardIds: ['u1-fc2'], quizIds: ['u1-q2'] },
  'u1-origin-fossils': { diagrams: ['diag-chordate-plan'] },
  'u1-class-proto': { mindMaps: ['mm-chordata'], mnemonics: ['mn-u1-classes'] },
  'u1-class-vert': { mindMaps: ['mm-chordata'], mnemonics: ['mn-u1-classes'], quizIds: ['u1-q4'] },
  'u1-hemi-gen': { flashcardIds: ['u1-fc3'] },
  'u1-balano-morph': { diagrams: ['diag-balanoglossus'], flashcardIds: ['u1-fc4'] },
  'u1-balano-anat': { diagrams: ['diag-balano-ls', 'diag-balano-ts'], flashcardIds: ['u1-fc4'] },
  'u1-balano-dev': { diagrams: ['diag-tornaria'], flashcardIds: ['u1-fc5'], quizIds: ['u1-q3'] },

  // Unit 2 subtopics
  'u2-ceph-gen': { tables: ['u2-comp-proto'] },
  'u2-amphioxus-morph': { diagrams: ['diag-amphioxus'] },
  'u2-amphioxus-anat': { diagrams: ['diag-amphioxus-ts'], mnemonics: ['mn-u2-diff'], flashcardIds: ['u2-fc1', 'u2-fc2'], quizIds: ['u2-q1'] },
  'u2-amphioxus-phys': { diagrams: ['diag-amphioxus-circ'] },
  'u2-uro-gen': { diagrams: ['diag-herdmania'], mnemonics: ['mn-u2-diff'], flashcardIds: ['u2-fc3'], quizIds: ['u2-q3'] },
  'u2-herd-phys': { sims: ['sim-herdmania-heart'], flashcardIds: ['u2-fc4'], quizIds: ['u2-q2'] },
  'u2-retro-meta': { diagrams: ['diag-ascidian-tadpole'], walkthroughs: ['wt-retrogressive'], mnemonics: ['mn-u2-tadpole'], flashcardIds: ['u2-fc5'], quizIds: ['u2-q4'] },

  // Unit 3 subtopics
  'u3-class-pisces': { mindMaps: ['mm-pisces'], quizIds: ['u3-q2'] },
  'u3-class-amphibia': { mindMaps: ['mm-amphibia'] },
  'u3-class-reptilia': { mindMaps: ['mm-reptilia'], mnemonics: ['mn-u3-reptilia'], quizIds: ['u3-q4'] },
  'u3-class-aves': { mindMaps: ['mm-aves'] },
  'u3-class-mammalia': { mindMaps: ['mm-mammalia'] },
  'u3-snake-id': { diagrams: ['diag-snake-scales'], tables: ['u3-comp-snakes'], snakeKey: true, mnemonics: ['mn-u3-snakes'], flashcardIds: ['u3-fc1'], quizIds: ['u3-q1'] },
  'u3-snake-fangs': { diagrams: ['diag-snake-fangs', 'diag-snake-skull'], walkthroughs: ['wt-snake-bite'] },

  // Unit 4 subtopics
  'u4-skin-basic': { diagrams: ['diag-mammalian-skin'], flashcardIds: ['u4-fc1'] },
  'u4-epidermal-deriv': { diagrams: ['diag-feather'], tables: ['u4-comp-integument'], quizIds: ['u4-q1'] },
  'u4-dermal-deriv': { diagrams: ['diag-fish-scales'], flashcardIds: ['u4-fc2'] },
  'u4-jaw-susp': { sims: ['sim-jaw-ear'], tables: ['u4-comp-jaw-susp'], mnemonics: ['mn-u4-jaw'], flashcardIds: ['u4-fc3'], quizIds: ['u4-q2'] },
  'u4-visceral-arches': { diagrams: ['diag-visceral-arches'], mnemonics: ['mn-u4-ear'], flashcardIds: ['u4-fc4', 'u4-fc5'], quizIds: ['u4-q3'] },

  // Unit 5 subtopics
  'u5-oesophagus-stomach': { diagrams: ['diag-bird-ruminant'], sims: ['sim-ruminant-gut'], walkthroughs: ['wt-ruminant-cud'], mnemonics: ['mn-u5-ruminant', 'mn-u5-bird'], flashcardIds: ['u5-fc1', 'u5-fc2'], quizIds: ['u5-q1'] },
  'u5-intestine-cloaca': { diagrams: ['diag-spiral-valve'], tables: ['u5-comp-digestive'], flashcardIds: ['u5-fc3'], quizIds: ['u5-q2'] },
  'u5-comp-dentition': { diagrams: ['diag-tooth-attach', 'diag-tooth-ls'], flashcardIds: ['u5-fc4', 'u5-fc5'], quizIds: ['u5-q3'] },

  // Unit 6 subtopics
  'u6-branchial': { diagrams: ['diag-gill-types'], sims: ['sim-gill-exchange'], flashcardIds: ['u6-fc2'], quizIds: ['u6-q2'] },
  'u6-pulmonary': { diagrams: ['diag-avian-airsacs'], walkthroughs: ['wt-avian-respiration'], tables: ['u6-comp-resp-table'], flashcardIds: ['u6-fc3', 'u6-fc4'], quizIds: ['u6-q3'] },
  'u6-acc-types': { diagrams: ['diag-fish-accessory'], mnemonics: ['mn-u6-fish'], flashcardIds: ['u6-fc1'], quizIds: ['u6-q1'] },

  // Unit 7 subtopics
  'u7-heart-evol': { diagrams: ['diag-heart-evol'], sims: ['sim-heart-mixing'], walkthroughs: ['wt-heart-evolution'], flashcardIds: ['u7-fc1'], quizIds: ['u7-q1'] },
  'u7-aortic-arches': { aorticExplorer: true, mnemonics: ['mn-u7-aortic'], flashcardIds: ['u7-fc2'], quizIds: ['u7-q2'] },
  'u7-kidney-succ': { diagrams: ['diag-kidney-succession'], tables: ['u7-comp-kidney'], flashcardIds: ['u7-fc3', 'u7-fc4'] },
  'u7-uteri': { diagrams: ['diag-mammalian-uteri'], mnemonics: ['mn-u7-uteri'], flashcardIds: ['u7-fc5'], quizIds: ['u7-q3'] },

  // Unit 8 subtopics
  'u8-vesicles': { diagrams: ['diag-brain-ventricles'], mindMaps: ['mm-brain-divisions'], mnemonics: ['mn-u8-vesicles'], flashcardIds: ['u8-fc2', 'u8-fc5'], quizIds: ['u8-q1'] },
  'u8-brain-mammalia': { diagrams: ['diag-mammal-brain-sagittal'], sims: ['sim-brain-enceph'], brainViewer: true, flashcardIds: ['u8-fc3', 'u8-fc4'], quizIds: ['u8-q2', 'u8-q3'] },
};

export function resolveConceptResources(unit, unitExtras, topicId, sectionId = null) {
  // Explicit resolution: if sectionId is active, use ONLY SECTION_OVERRIDES[sectionId] (no parent bleed).
  const cfg = sectionId ? (SECTION_OVERRIDES[sectionId] || {}) : (TOPIC_MAPPINGS[topicId] || {});

  const diagrams = (unit.diagrams || []).filter((d) => cfg.diagrams?.includes(d.id));
  const sims = (unit.simulations || []).filter((s) => cfg.sims?.includes(s.id));
  const walkthroughs = (unit.walkthroughs || []).filter((w) => cfg.walkthroughs?.includes(w.id));
  const mindMaps = (unit.mindMaps || []).filter((m) => cfg.mindMaps?.includes(m.id));
  const tables = (unit.comparativeTables || []).filter((t) => cfg.tables?.includes(t.id));

  const mnemonics = (unit.mnemonics || []).filter((m) => cfg.mnemonics?.includes(m.id));
  const isUnitFallbackMnemonics = mnemonics.length === 0 && (unit.mnemonics?.length || 0) > 0;

  const conceptFlashcards = (unit.flashcards || []).filter((f) =>
    cfg.flashcardIds?.includes(f.id)
  );
  const isUnitFallbackFlashcards =
    conceptFlashcards.length === 0 && (unit.flashcards?.length || 0) > 0;

  const allQuiz = unitExtras?.quiz || [];
  const quizById = Object.fromEntries(allQuiz.map((q) => [q.id, q]));
  const conceptQuiz = (cfg.quizIds || []).map((qid) => quizById[qid]).filter(Boolean);
  const isUnitFallbackQuiz = conceptQuiz.length === 0 && allQuiz.length > 0;

  return {
    diagrams,
    sims,
    walkthroughs,
    mindMaps,
    tables,
    mnemonics: isUnitFallbackMnemonics ? [] : mnemonics,
    unitMnemonics: isUnitFallbackMnemonics ? unit.mnemonics || [] : [],
    flashcards: isUnitFallbackFlashcards ? unit.flashcards || [] : conceptFlashcards,
    isUnitFallbackFlashcards,
    quiz: isUnitFallbackQuiz ? allQuiz : conceptQuiz,
    isUnitFallbackQuiz,
    snakeKey: Boolean(cfg.snakeKey),
    dentalExplorer: Boolean(cfg.dentalExplorer),
    aorticExplorer: Boolean(cfg.aorticExplorer),
    brainViewer: Boolean(cfg.brainViewer),
  };
}
