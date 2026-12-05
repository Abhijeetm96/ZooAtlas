/**
 * Explicit concept-level mappings between every Topic / Subtopic (sectionId)
 * and its relevant diagrams, simulations, walkthroughs, mind maps, tables,
 * mnemonics, flashcards, and quiz questions.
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
    quizIndices: [0, 1],
  },
  'u1-classification': {
    mindMaps: ['mm-chordata'],
    mnemonics: ['mn-u1-classes'],
    flashcardIds: ['u1-fc6'],
    quizIndices: [3],
  },
  'u1-hemichordata': {
    diagrams: ['diag-balanoglossus', 'diag-tornaria', 'diag-balano-ls', 'diag-balano-ts'],
    flashcardIds: ['u1-fc3', 'u1-fc4', 'u1-fc5'],
    quizIndices: [2],
  },

  // UNIT 2
  'u2-cephalochordata': {
    diagrams: ['diag-amphioxus', 'diag-amphioxus-ts', 'diag-amphioxus-circ'],
    tables: ['u2-comp-proto'],
    mnemonics: ['mn-u2-diff'],
    flashcardIds: ['u2-fc1', 'u2-fc2'],
    quizIndices: [0],
  },
  'u2-urochordata': {
    diagrams: ['diag-herdmania', 'diag-ascidian-tadpole'],
    sims: ['sim-herdmania-heart'],
    walkthroughs: ['wt-retrogressive'],
    mnemonics: ['mn-u2-diff', 'mn-u2-tadpole'],
    flashcardIds: ['u2-fc3', 'u2-fc4', 'u2-fc5'],
    quizIndices: [1, 2, 3],
  },

  // UNIT 3
  'u3-classification': {
    mindMaps: ['mm-pisces', 'mm-amphibia', 'mm-reptilia', 'mm-aves', 'mm-mammalia'],
    mnemonics: ['mn-u3-reptilia'],
    flashcardIds: ['u3-fc3'],
    quizIndices: [1, 3],
  },
  'u3-snakes': {
    diagrams: ['diag-snake-fangs', 'diag-snake-scales', 'diag-snake-skull'],
    walkthroughs: ['wt-snake-bite'],
    tables: ['u3-comp-snakes'],
    mnemonics: ['mn-u3-snakes'],
    flashcardIds: ['u3-fc1'],
    quizIndices: [0],
    snakeKey: true,
  },
  'u3-neoteny': {
    diagrams: ['diag-axolotl'],
    sims: ['sim-axolotl'],
    flashcardIds: ['u3-fc2'],
  },
  'u3-migration': {
    diagrams: ['diag-bird-migration'],
    flashcardIds: ['u3-fc5'],
  },
  'u3-dentition': {
    dentalExplorer: true,
    flashcardIds: ['u3-fc4'],
    quizIndices: [2],
  },

  // UNIT 4
  'u4-integument': {
    diagrams: ['diag-mammalian-skin', 'diag-fish-scales', 'diag-feather'],
    tables: ['u4-comp-integument'],
    flashcardIds: ['u4-fc1', 'u4-fc2', 'u4-fc5'],
    quizIndices: [2],
  },
  'u4-skeletal': {
    diagrams: ['diag-visceral-arches'],
    sims: ['sim-jaw-ear'],
    tables: ['u4-comp-jaw-susp'],
    mnemonics: ['mn-u4-ear', 'mn-u4-jaw'],
    flashcardIds: ['u4-fc3', 'u4-fc4'],
    quizIndices: [0, 1],
  },

  // UNIT 5
  'u5-alimentary': {
    diagrams: ['diag-bird-ruminant', 'diag-spiral-valve'],
    sims: ['sim-ruminant-gut'],
    walkthroughs: ['wt-ruminant-cud'],
    tables: ['u5-comp-digestive'],
    mindMaps: ['mm-digestive-trends'],
    mnemonics: ['mn-u5-ruminant', 'mn-u5-bird'],
    flashcardIds: ['u5-fc1', 'u5-fc2', 'u5-fc3'],
    quizIndices: [0, 1],
  },
  'u5-glands-dentition': {
    diagrams: ['diag-tooth-attach', 'diag-tooth-ls'],
    flashcardIds: ['u5-fc4', 'u5-fc5'],
    quizIndices: [2],
  },

  // UNIT 6
  'u6-comp-resp': {
    diagrams: ['diag-avian-airsacs', 'diag-gill-types'],
    sims: ['sim-gill-exchange'],
    walkthroughs: ['wt-avian-respiration'],
    tables: ['u6-comp-resp-table'],
    flashcardIds: ['u6-fc2', 'u6-fc3', 'u6-fc4'],
    quizIndices: [1, 2],
  },
  'u6-accessory-fish': {
    diagrams: ['diag-fish-accessory'],
    mindMaps: ['mm-respiration'],
    mnemonics: ['mn-u6-fish'],
    flashcardIds: ['u6-fc1'],
    quizIndices: [0],
  },

  // UNIT 7
  'u7-circulatory': {
    diagrams: ['diag-heart-evol'],
    sims: ['sim-heart-mixing'],
    walkthroughs: ['wt-heart-evolution'],
    mnemonics: ['mn-u7-aortic'],
    flashcardIds: ['u7-fc1', 'u7-fc2'],
    quizIndices: [0, 1],
    aorticExplorer: true,
  },
  'u7-urinogenital': {
    diagrams: ['diag-mammalian-uteri', 'diag-kidney-succession'],
    tables: ['u7-comp-kidney'],
    mnemonics: ['mn-u7-uteri'],
    flashcardIds: ['u7-fc3', 'u7-fc4', 'u7-fc5'],
    quizIndices: [2],
  },

  // UNIT 8
  'u8-brain-plan': {
    diagrams: ['diag-brain-ventricles'],
    mindMaps: ['mm-brain-divisions'],
    mnemonics: ['mn-u8-vesicles'],
    flashcardIds: ['u8-fc2', 'u8-fc5'],
    quizIndices: [0],
  },
  'u8-brain-comparative': {
    diagrams: ['diag-mammal-brain-sagittal'],
    sims: ['sim-brain-enceph'],
    walkthroughs: ['wt-brain-trends'],
    tables: ['u8-comp-brain'],
    mnemonics: ['mn-u8-trends'],
    flashcardIds: ['u8-fc1', 'u8-fc3', 'u8-fc4'],
    quizIndices: [1, 2],
    brainViewer: true,
  },
};

/**
 * Granular subtopic (sectionId) overrides so each individual subtopic page
 * shows ONLY its exact matching diagram/simulation/table rather than all unit visuals.
 */
export const SECTION_OVERRIDES = {
  // Unit 1 subtopics
  'u1-origin-chars': { diagrams: ['diag-chordate-plan'], sims: ['sim-chordate-fate'], mnemonics: ['mn-u1-chars'] },
  'u1-origin-phylogenomics': { tables: ['u1-comp-chord-nonchord'], diagrams: ['diag-chordate-plan'], mnemonics: [] },
  'u1-origin-theories': { tables: ['u1-comp-chord-nonchord'], mnemonics: [] },
  'u1-origin-fossils': { diagrams: ['diag-chordate-plan'], mnemonics: [] },
  'u1-balano-morph': { diagrams: ['diag-balanoglossus'], mnemonics: [] },
  'u1-balano-anat': { diagrams: ['diag-balano-ls', 'diag-balano-ts'], mnemonics: [] },
  'u1-balano-dev': { diagrams: ['diag-tornaria'], mnemonics: [] },

  // Unit 2 subtopics
  'u2-amphioxus-morph': { diagrams: ['diag-amphioxus'], mnemonics: [] },
  'u2-amphioxus-anat': { diagrams: ['diag-amphioxus-ts'], mnemonics: ['mn-u2-diff'] },
  'u2-amphioxus-phys': { diagrams: ['diag-amphioxus-circ'], mnemonics: [] },
  'u2-uro-gen': { diagrams: ['diag-herdmania'], mnemonics: ['mn-u2-diff'] },
  'u2-herd-phys': { sims: ['sim-herdmania-heart'], mnemonics: [] },
  'u2-retro-meta': { diagrams: ['diag-ascidian-tadpole'], walkthroughs: ['wt-retrogressive'], mnemonics: ['mn-u2-tadpole'] },

  // Unit 3 subtopics
  'u3-snake-id': { diagrams: ['diag-snake-scales'], tables: ['u3-comp-snakes'], snakeKey: true, mnemonics: ['mn-u3-snakes'] },
  'u3-snake-fangs': { diagrams: ['diag-snake-fangs', 'diag-snake-skull'], walkthroughs: ['wt-snake-bite'], mnemonics: [] },
  'u3-caudal-fins': { diagrams: [], mnemonics: [] },
  'u3-bird-flight': { diagrams: [], mnemonics: [] },

  // Unit 4 subtopics
  'u4-skin-basic': { diagrams: ['diag-mammalian-skin'], mnemonics: [] },
  'u4-epidermal-deriv': { diagrams: ['diag-feather'], tables: ['u4-comp-integument'], mnemonics: [] },
  'u4-dermal-deriv': { diagrams: ['diag-fish-scales'], mnemonics: [] },
  'u4-jaw-susp': { sims: ['sim-jaw-ear'], tables: ['u4-comp-jaw-susp'], mnemonics: ['mn-u4-jaw'] },
  'u4-visceral-arches': { diagrams: ['diag-visceral-arches'], mnemonics: ['mn-u4-ear'] },

  // Unit 5 subtopics
  'u5-oesophagus-stomach': { diagrams: ['diag-bird-ruminant'], sims: ['sim-ruminant-gut'], walkthroughs: ['wt-ruminant-cud'], mnemonics: ['mn-u5-ruminant', 'mn-u5-bird'] },
  'u5-intestine-cloaca': { diagrams: ['diag-spiral-valve'], tables: ['u5-comp-digestive'], mnemonics: [] },
  'u5-comp-dentition': { diagrams: ['diag-tooth-attach', 'diag-tooth-ls'], mnemonics: [] },

  // Unit 6 subtopics
  'u6-branchial': { diagrams: ['diag-gill-types'], sims: ['sim-gill-exchange'], mnemonics: [] },
  'u6-pulmonary': { diagrams: ['diag-avian-airsacs'], walkthroughs: ['wt-avian-respiration'], tables: ['u6-comp-resp-table'], mnemonics: [] },

  // Unit 7 subtopics
  'u7-heart-evol': { diagrams: ['diag-heart-evol'], sims: ['sim-heart-mixing'], walkthroughs: ['wt-heart-evolution'], mnemonics: [] },
  'u7-aortic-arches': { aorticExplorer: true, mnemonics: ['mn-u7-aortic'] },
  'u7-kidney-succ': { diagrams: ['diag-kidney-succession'], tables: ['u7-comp-kidney'], mnemonics: [] },
  'u7-uteri': { diagrams: ['diag-mammalian-uteri'], mnemonics: ['mn-u7-uteri'] },
};

export function resolveConceptResources(unit, unitExtras, topicId, sectionId = null) {
  const topicCfg = TOPIC_MAPPINGS[topicId] || {};
  const secCfg = sectionId ? SECTION_OVERRIDES[sectionId] || {} : {};
  const merged = { ...topicCfg, ...secCfg };

  const diagrams = (unit.diagrams || []).filter((d) => merged.diagrams?.includes(d.id));
  const sims = (unit.simulations || []).filter((s) => merged.sims?.includes(s.id));
  const walkthroughs = (unit.walkthroughs || []).filter((w) => merged.walkthroughs?.includes(w.id));
  const mindMaps = (unit.mindMaps || []).filter((m) => merged.mindMaps?.includes(m.id));
  const tables = (unit.comparativeTables || []).filter((t) => merged.tables?.includes(t.id));

  const mnemonics = (unit.mnemonics || []).filter((m) => merged.mnemonics?.includes(m.id));
  const isUnitFallbackMnemonics = mnemonics.length === 0 && (unit.mnemonics?.length || 0) > 0;

  const conceptFlashcards = (unit.flashcards || []).filter((f) =>
    merged.flashcardIds?.includes(f.id)
  );
  const isUnitFallbackFlashcards =
    conceptFlashcards.length === 0 && (unit.flashcards?.length || 0) > 0;

  const allQuiz = unitExtras?.quiz || [];
  const conceptQuiz = (merged.quizIndices || [])
    .map((idx) => allQuiz[idx])
    .filter(Boolean);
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
    snakeKey: Boolean(merged.snakeKey),
    dentalExplorer: Boolean(merged.dentalExplorer),
    aorticExplorer: Boolean(merged.aorticExplorer),
    brainViewer: Boolean(merged.brainViewer),
  };
}

export default TOPIC_MAPPINGS;
