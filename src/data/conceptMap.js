/**
 * Zoology Atlas V7 — Explicit Concept-Level Resource Resolver
 * Maps normalized concept IDs (u1-c01..u8-c05), legacy section IDs, and parent topic IDs
 * to their exact diagrams, simulations, walkthroughs, mind maps, tables, mnemonics,
 * flashcards, and stable quiz question IDs (quizIds).
 * Zero indiscriminate parent inheritance.
 */

import scientificIllustrations from './scientificIllustrations.json' with { type: 'json' };
import { unit1 } from './unit1.js';
import { unit2 } from './unit2.js';
import { unit3 } from './unit3.js';
import { unit4 } from './unit4.js';
import { unit5 } from './unit5.js';
import { unit6 } from './unit6.js';
import { unit7 } from './unit7.js';
import { unit8 } from './unit8.js';

const ALL_UNITS_LIST = [unit1, unit2, unit3, unit4, unit5, unit6, unit7, unit8];

const ILLUSTRATIONS_BY_ID = Object.fromEntries(
  scientificIllustrations.map((item) => [item.id, item])
);

export const GLOBAL_DIAGRAMS_BY_ID = Object.fromEntries(
  ALL_UNITS_LIST.flatMap((u) => (u.diagrams || []).map((d) => [d.id, d]))
);

export const DIAGRAM_ATTRIBUTIONS = {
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
    diagrams: [
      'diag-ch1-provided-01',
      'diag-chordate-plan',
      'diag-ch1-provided-02',
      'diag-ch1-provided-03',
      'diag-ch1-provided-04',
      'diag-ch1-provided-05',
      'diag-ch1-provided-24',
    ],
    sims: ['sim-chordate-fate'],
    tables: ['u1-comp-chord-nonchord'],
    mnemonics: ['mn-u1-chars'],
    flashcardIds: ['u1-fc1', 'u1-fc2'],
    quizIds: ['u1-q1', 'u1-q2'],
  },
  'u1-classification': {
    diagrams: ['diag-ch1-provided-06', 'diag-ch1-provided-07'],
    mindMaps: ['mm-chordata'],
    mnemonics: ['mn-u1-classes'],
    flashcardIds: ['u1-fc6'],
    quizIds: ['u1-q4'],
  },
  'u1-hemichordata': {
    diagrams: [
      'diag-ch1-provided-08',
      'diag-ch1-provided-09',
      'diag-ch1-provided-10',
      'diag-ch1-provided-11',
      'diag-ch1-provided-12',
      'diag-ch1-provided-13',
      'diag-ch1-provided-14',
      'diag-ch1-provided-15',
      'diag-ch1-provided-16',
      'diag-ch1-provided-17',
      'diag-ch1-provided-18',
      'diag-ch1-provided-19',
      'diag-ch1-provided-20',
      'diag-ch1-provided-21',
      'diag-ch1-provided-22',
      'diag-ch1-provided-23',
      'diag-balanoglossus',
      'diag-tornaria',
      'diag-balano-ls',
      'diag-balano-ts',
    ],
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
    diagrams: [
      'diag-fick-cutaneous',
      'diag-gill-types',
      'diag-countercurrent-gill',
      'diag-swimbladder-lung-buds',
      'diag-buccal-pump-faveolar',
      'diag-avian-airsacs',
      'diag-bohr-haldane',
      'diag-amphibian-lung',
      'diag-mammalian-alveoli',
    ],
    sims: ['sim-gill-exchange'],
    walkthroughs: ['wt-avian-respiration'],
    mindMaps: ['mm-respiration'],
    tables: ['u6-comp-resp-table', 'u6-comp-bird-pathways'],
    mnemonics: ['mn-u6-vdtu', 'mn-u6-bohr-haldane'],
    flashcardIds: [
      'u6-fc2',
      'u6-fc3',
      'u6-fc4',
      'u6-fc5',
      'u6-fc6',
      'u6-fc7',
      'u6-fc8',
      'u6-fc9',
      'u6-fc10',
      'u6-fc11',
    ],
    quizIds: [
      'u6-q2',
      'u6-q3',
      'u6-q4',
      'u6-q5',
      'u6-q6',
      'u6-q7',
      'u6-q8',
      'u6-q9',
      'u6-q10',
      'u6-q11',
    ],
  },
  'u6-accessory-fish': {
    diagrams: ['diag-fish-accessory', 'diag-swimbladder-lung-buds'],
    mindMaps: ['mm-respiration'],
    tables: ['u6-comp-accessory-organs'],
    mnemonics: ['mn-u6-fish'],
    flashcardIds: ['u6-fc1', 'u6-fc6', 'u6-fc12'],
    quizIds: ['u6-q1', 'u6-q12'],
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
  'u3-neoteny-def': { diagrams: ['diag-axolotl'], sims: ['sim-axolotl'], flashcardIds: ['u3-fc2'], quizIds: ['u3-q3'] },
  'u3-mig-types': { diagrams: ['diag-bird-migration'], flashcardIds: ['u3-fc5'] },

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
  'u6-cutaneous': { diagrams: ['diag-fick-cutaneous', 'diag-amphibian-lung'], tables: ['u6-comp-resp-table'], mnemonics: ['mn-u6-vdtu'], flashcardIds: ['u6-fc7'], quizIds: ['u6-q6'] },
  'u6-branchial': { diagrams: ['diag-gill-types', 'diag-countercurrent-gill', 'diag-swimbladder-lung-buds'], sims: ['sim-gill-exchange'], tables: ['u6-comp-resp-table'], flashcardIds: ['u6-fc4', 'u6-fc6', 'u6-fc8'], quizIds: ['u6-q3', 'u6-q7', 'u6-q8'] },
  'u6-pulmonary': { diagrams: ['diag-buccal-pump-faveolar', 'diag-amphibian-lung', 'diag-avian-airsacs', 'diag-mammalian-alveoli'], walkthroughs: ['wt-avian-respiration'], tables: ['u6-comp-resp-table', 'u6-comp-bird-pathways'], mnemonics: ['mn-u6-bohr-haldane'], flashcardIds: ['u6-fc2', 'u6-fc3', 'u6-fc5', 'u6-fc9', 'u6-fc10'], quizIds: ['u6-q2', 'u6-q4', 'u6-q5', 'u6-q9', 'u6-q10'] },
  'u6-gas-transport': { diagrams: ['diag-bohr-haldane'], mindMaps: ['mm-respiration'], mnemonics: ['mn-u6-bohr-haldane'], flashcardIds: ['u6-fc11'], quizIds: ['u6-q11'] },
  'u6-acc-types': { diagrams: ['diag-fish-accessory', 'diag-swimbladder-lung-buds'], mindMaps: ['mm-respiration'], tables: ['u6-comp-accessory-organs'], mnemonics: ['mn-u6-fish'], flashcardIds: ['u6-fc1', 'u6-fc6', 'u6-fc12'], quizIds: ['u6-q1', 'u6-q12'] },

  // Unit 7 subtopics
  'u7-heart-evol': { diagrams: ['diag-heart-evol'], sims: ['sim-heart-mixing'], walkthroughs: ['wt-heart-evolution'], flashcardIds: ['u7-fc1'], quizIds: ['u7-q1'] },
  'u7-aortic-arches': { aorticExplorer: true, mnemonics: ['mn-u7-aortic'], flashcardIds: ['u7-fc2'], quizIds: ['u7-q2'] },
  'u7-kidney-succ': { diagrams: ['diag-kidney-succession'], tables: ['u7-comp-kidney'], flashcardIds: ['u7-fc3', 'u7-fc4'] },
  'u7-uteri': { diagrams: ['diag-mammalian-uteri'], mnemonics: ['mn-u7-uteri'], flashcardIds: ['u7-fc5'], quizIds: ['u7-q3'] },

  // Unit 8 subtopics
  'u8-vesicles': { diagrams: ['diag-brain-ventricles'], mindMaps: ['mm-brain-divisions'], mnemonics: ['mn-u8-vesicles'], flashcardIds: ['u8-fc2', 'u8-fc5'], quizIds: ['u8-q1'] },
  'u8-brain-mammalia': { diagrams: ['diag-mammal-brain-sagittal'], sims: ['sim-brain-enceph'], brainViewer: true, flashcardIds: ['u8-fc3', 'u8-fc4'], quizIds: ['u8-q2', 'u8-q3'] },
};

// Explicit concept-level resource mappings for normalized V6/V7 concepts
export const CONCEPT_OVERRIDES = {
  // Unit 1 (24 concepts)
  'u1-c01-chordate-body-plan': { diagrams: ['diag-ch1-provided-01', 'diag-chordate-plan'], sims: ['sim-chordate-fate'], mnemonics: ['mn-u1-chars'], flashcardIds: ['u1-fc1'], quizIds: ['u1-q1'] },
  'u1-c02-phylogenetic-tree': { diagrams: ['diag-ch1-provided-02'], mindMaps: ['mm-chordata'], tables: ['u1-comp-chord-nonchord'] },
  'u1-c03-embryology-pax': { diagrams: ['diag-ch1-provided-03'], tables: ['u1-comp-chord-nonchord'] },
  'u1-c04-historical-theories': { diagrams: ['diag-ch1-provided-04', 'diag-ascidians-balano-1905'], tables: ['u1-comp-chord-nonchord'], flashcardIds: ['u1-fc2'], quizIds: ['u1-q2'] },
  'u1-c05-paedomorphosis-fossils': { diagrams: ['diag-ch1-provided-05', 'diag-pikaia-fossil'], flashcardIds: ['u1-fc2'] },
  'u1-c06-protochordates-overview': { diagrams: ['diag-ch1-provided-06', 'diag-ascidians-balano-1905'], mindMaps: ['mm-chordata'], mnemonics: ['mn-u1-classes'] },
  'u1-c07-vertebrate-classes': { diagrams: ['diag-ch1-provided-07'], mindMaps: ['mm-chordata'], mnemonics: ['mn-u1-classes'], quizIds: ['u1-q4'] },
  'u1-c08-hemichordata-status': { diagrams: ['diag-ch1-provided-08', 'diag-acorn-worm-wikimedia'], flashcardIds: ['u1-fc3'] },
  'u1-c09-enteropneusta-pterobranchia': { diagrams: ['diag-ch1-provided-09', 'diag-acorn-worm-wikimedia'], flashcardIds: ['u1-fc3'] },
  'u1-c10-stomochord-vs-notochord': { diagrams: ['diag-ch1-provided-10', 'diag-balano-ls'], flashcardIds: ['u1-fc4'], quizIds: ['u1-q1'] },
  'u1-c11-balano-habitat-morphology': { diagrams: ['diag-ch1-provided-11', 'diag-acorn-worm-wikimedia'] },
  'u1-c12-balano-coelom': { diagrams: ['diag-ch1-provided-12'] },
  'u1-c13-balano-anterior-complex': { diagrams: ['diag-ch1-provided-13', 'diag-balano-ls'] },
  'u1-c14-balano-digestive': { diagrams: ['diag-ch1-provided-14', 'diag-balano-ls'] },
  'u1-c15-balano-feeding': { diagrams: ['diag-ch1-provided-15', 'diag-balano-ls'] },
  'u1-c16-balano-branchial': { diagrams: ['diag-ch1-provided-16', 'diag-balano-ts'] },
  'u1-c17-balano-circulation': { diagrams: ['diag-ch1-provided-17', 'diag-balano-ls'] },
  'u1-c18-balano-excretion': { diagrams: ['diag-ch1-provided-18', 'diag-balano-ls'], flashcardIds: ['u1-fc4'] },
  'u1-c19-balano-nervous': { diagrams: ['diag-ch1-provided-19', 'diag-balano-ts'] },
  'u1-c20-balano-reproduction': { diagrams: ['diag-ch1-provided-20', 'diag-acorn-worm-wikimedia'] },
  'u1-c21-tornaria-anatomy': { diagrams: ['diag-ch1-provided-21', 'diag-tornaria-wikimedia'], flashcardIds: ['u1-fc5'], quizIds: ['u1-q3'] },
  'u1-c22-tornaria-metamorphosis': { diagrams: ['diag-ch1-provided-22', 'diag-tornaria-wikimedia'], flashcardIds: ['u1-fc5'] },
  'u1-c23-balano-affinities': { diagrams: ['diag-ch1-provided-23', 'diag-ascidians-balano-1905'], flashcardIds: ['u1-fc3'] },
  'u1-c24-chordate-vs-nonchordate': { diagrams: ['diag-ch1-provided-24', 'diag-chordate-plan'], tables: ['u1-comp-chord-nonchord'] },

  // Unit 2 (20 concepts)
  'u2-c01-ceph-general': { diagrams: ['diag-amphioxus-external'], tables: ['u2-comp-proto'] },
  'u2-c02-amphioxus-habitat-morph': { diagrams: ['diag-amphioxus', 'diag-amphioxus-external'] },
  'u2-c03-amphioxus-axial-myotomes': { diagrams: ['diag-amphioxus-external', 'diag-amphioxus-dorsal-cs'] },
  'u2-c04-amphioxus-digestive-anatomy': { diagrams: ['diag-amphioxus', 'diag-amphioxus-ts'] },
  'u2-c05-amphioxus-feeding': { diagrams: ['diag-amphioxus-pharynx-cs', 'diag-amphioxus-endostyle-cs'], flashcardIds: ['u2-fc1'], quizIds: ['u2-q1'] },
  'u2-c06-amphioxus-respiration': { diagrams: ['diag-amphioxus-pharynx-cs'] },
  'u2-c07-amphioxus-circulation': { diagrams: ['diag-amphioxus-circ', 'diag-amphioxus-1911-dissection'] },
  'u2-c08-amphioxus-hepatic-portal': { diagrams: ['diag-amphioxus-circ', 'diag-amphioxus'] },
  'u2-c09-amphioxus-excretion': { diagrams: ['diag-amphioxus-ts'], flashcardIds: ['u2-fc2'] },
  'u2-c10-amphioxus-branchial-nephridia': { diagrams: ['diag-amphioxus-ts'], flashcardIds: ['u2-fc1', 'u2-fc2'], quizIds: ['u2-q1'] },
  'u2-c11-amphioxus-nervous-sensory': { diagrams: ['diag-amphioxus', 'diag-amphioxus-dorsal-cs'] },
  'u2-c12-amphioxus-reproduction': { diagrams: ['diag-amphioxus-1911-dissection'] },
  'u2-c13-uro-classification': { diagrams: ['diag-tunicate-internal', 'diag-ascidian-tadpole'], tables: ['u2-comp-proto'] },
  'u2-c14-herdmania-morphology': { diagrams: ['diag-herdmania'] },
  'u2-c15-herdmania-tunic-mantle': { diagrams: ['diag-herdmania'], flashcardIds: ['u2-fc3'], quizIds: ['u2-q3'] },
  'u2-c16-herdmania-branchial-digestive': { diagrams: ['diag-herdmania'] },
  'u2-c17-herdmania-circulation': { sims: ['sim-herdmania-heart'], flashcardIds: ['u2-fc4'], quizIds: ['u2-q2'] },
  'u2-c18-herdmania-neural-complex': { diagrams: [] },
  'u2-c19-herdmania-reproduction-tadpole': { diagrams: ['diag-ascidian-tadpole'], mnemonics: ['mn-u2-tadpole'] },
  'u2-c20-retrogressive-metamorphosis': { diagrams: ['diag-ascidian-tadpole'], walkthroughs: ['wt-retrogressive'], tables: ['u2-comp-proto'], mnemonics: ['mn-u2-diff', 'mn-u2-tadpole'], flashcardIds: ['u2-fc5'], quizIds: ['u2-q4'] },

  // Unit 3 (10 concepts)
  'u3-c01-agnatha-cyclostomata': { diagrams: ['diag-lamprey-anatomy'], mindMaps: ['mm-pisces'] },
  'u3-c02-pisces-classification-osmo': { diagrams: ['diag-fish-scales', 'diag-gill-types'], mindMaps: ['mm-pisces'], quizIds: ['u3-q2'] },
  'u3-c03-amphibia-classification': { diagrams: ['diag-axolotl', 'diag-axolotl-dev'], mindMaps: ['mm-amphibia'] },
  'u3-c04-reptilia-classification-skulls': { diagrams: ['diag-snake-skull', 'diag-snake-fangs'], mindMaps: ['mm-reptilia'], mnemonics: ['mn-u3-reptilia'], quizIds: ['u3-q4'] },
  'u3-c05-aves-flight-archaeopteryx': { diagrams: ['diag-archaeopteryx-fossil', 'diag-feather', 'diag-avian-airsacs'], mindMaps: ['mm-aves'] },
  'u3-c06-mammalia-classification': { diagrams: ['diag-mammalia-phylogeny'], mindMaps: ['mm-mammalia'] },
  'u3-c07-snake-identification': { diagrams: ['diag-snake-scales'], tables: ['u3-comp-snakes'], snakeKey: true, mnemonics: ['mn-u3-snakes'], flashcardIds: ['u3-fc1'], quizIds: ['u3-q1'] },
  'u3-c08-snake-biting-mechanism': { diagrams: ['diag-snake-fangs', 'diag-snake-skull'], walkthroughs: ['wt-snake-bite'] },
  'u3-c09-neoteny-paedogenesis': { diagrams: ['diag-axolotl', 'diag-axolotl-dev'], sims: ['sim-axolotl'], flashcardIds: ['u3-fc2'], quizIds: ['u3-q3'] },
  'u3-c10-bird-migration-dentition': { diagrams: ['diag-bird-migration-flyways', 'diag-bird-migration'], flashcardIds: ['u3-fc5'] },
  'u3-c11-mammalian-dentition-formulas': { diagrams: ['diag-mammal-dentition', 'diag-tooth-ls'], dentalExplorer: true, flashcardIds: ['u3-fc4', 'u3-fc6'] },
  'u3-c12-vertebrate-order-atlas': { diagrams: ['diag-archaeopteryx-fossil', 'diag-fish-scales'], mnemonics: ['mn-u3-study-guide'], flashcardIds: ['u3-fc7'] },

  // Unit 4 (8 concepts)
  'u4-c01-integument-structure': { diagrams: ['diag-mammalian-skin'], flashcardIds: ['u4-fc1'] },
  'u4-c02-epidermal-derivatives': { diagrams: ['diag-feather'], tables: ['u4-comp-integument'], quizIds: ['u4-q1'] },
  'u4-c03-dermal-derivatives': { diagrams: ['diag-fish-scales', 'diag-fish-scales-1905'], flashcardIds: ['u4-fc2'] },
  'u4-c04-axial-appendicular-skeleton': { diagrams: ['diag-comparative-skeleton-1936'], tables: ['u4-comp-jaw-susp'] },
  'u4-c05-jaw-suspensorium': { diagrams: ['diag-autodiastyly'], sims: ['sim-jaw-ear'], tables: ['u4-comp-jaw-susp'], mnemonics: ['mn-u4-jaw'], flashcardIds: ['u4-fc3'], quizIds: ['u4-q2'] },
  'u4-c06-visceral-arches-ear-ossicles': { diagrams: ['diag-visceral-arches'], mnemonics: ['mn-u4-ear'], flashcardIds: ['u4-fc4', 'u4-fc5'], quizIds: ['u4-q3'] },
  'u4-c07-feathers-hair-digits-horns': { diagrams: ['diag-feather', 'diag-mammalian-skin'], mnemonics: ['mn-u4-study-guide'], flashcardIds: ['u4-fc1', 'u4-fc5'] },
  'u4-c08-girdles-limbs-tetrapod-plan': { diagrams: ['diag-comparative-skeleton-1936'], mnemonics: ['mn-u4-study-guide'], flashcardIds: ['u4-fc6'] },

  // Unit 5 (7 concepts)
  'u5-c01-buccal-oesophagus': { diagrams: ['diag-tooth-ls'], mnemonics: ['mn-u5-bird'] },
  'u5-c02-stomach-ruminant': { diagrams: ['diag-ruminant-mammal-stomachs', 'diag-bird-ruminant'], sims: ['sim-ruminant-gut'], walkthroughs: ['wt-ruminant-cud'], mnemonics: ['mn-u5-ruminant', 'mn-u5-bird'], flashcardIds: ['u5-fc1', 'u5-fc2'], quizIds: ['u5-q1'] },
  'u5-c03-intestine-spiral-valve-cloaca': { diagrams: ['diag-intestinal-villi', 'diag-spiral-valve'], tables: ['u5-comp-digestive'], flashcardIds: ['u5-fc3'], quizIds: ['u5-q2'] },
  'u5-c04-digestive-glands': { diagrams: ['diag-liver-gallbladder'], tables: ['u5-comp-digestive'] },
  'u5-c05-comparative-dentition': { diagrams: ['diag-mammal-dentition', 'diag-tooth-attach', 'diag-tooth-ls'], flashcardIds: ['u5-fc4', 'u5-fc5'], quizIds: ['u5-q3'] },
  'u5-c06-gut-wall-embryology-absorption': { diagrams: ['diag-intestinal-villi', 'diag-spiral-valve'], mnemonics: ['mn-u5-study-guide'], flashcardIds: ['u5-fc6'] },
  'u5-c07-pancreas-zymogens-hormones': { diagrams: [], mnemonics: ['mn-u5-study-guide'], flashcardIds: ['u5-fc4'] },

  // Unit 6 (9 concepts)
  'u6-c06-respiratory-surface-mechanics': { diagrams: ['diag-fick-cutaneous'], tables: ['u6-comp-resp-table'], mnemonics: ['mn-u6-vdtu'], flashcardIds: ['u6-fc7'], quizIds: ['u6-q6'] },
  'u6-c01-cutaneous-respiration': { diagrams: ['diag-fick-cutaneous', 'diag-amphibian-lung'], tables: ['u6-comp-resp-table'], mnemonics: ['mn-u6-vdtu'], flashcardIds: ['u6-fc7'], quizIds: ['u6-q6'] },
  'u6-c02-branchial-countercurrent': { diagrams: ['diag-countercurrent-gill', 'diag-gill-types'], sims: ['sim-gill-exchange'], tables: ['u6-comp-resp-table'], flashcardIds: ['u6-fc4', 'u6-fc8'], quizIds: ['u6-q3', 'u6-q7'] },
  'u6-c07-chondrichthyes-vs-teleost-gills': { diagrams: ['diag-gill-types', 'diag-swimbladder-lung-buds'], sims: ['sim-gill-exchange'], tables: ['u6-comp-resp-table'], flashcardIds: ['u6-fc6', 'u6-fc8'], quizIds: ['u6-q7', 'u6-q8'] },
  'u6-c03-pulmonary-amphibia-reptilia-mammalia': { diagrams: ['diag-buccal-pump-faveolar', 'diag-amphibian-lung'], tables: ['u6-comp-resp-table'], flashcardIds: ['u6-fc5', 'u6-fc9'], quizIds: ['u6-q5', 'u6-q9'] },
  'u6-c04-avian-parabronchial-lungs': { diagrams: ['diag-avian-airsacs'], walkthroughs: ['wt-avian-respiration'], tables: ['u6-comp-bird-pathways', 'u6-comp-resp-table'], mnemonics: ['mn-u6-bohr-haldane'], flashcardIds: ['u6-fc2', 'u6-fc3'], quizIds: ['u6-q2', 'u6-q10'] },
  'u6-c08-mammalian-alveoli-diaphragm': { diagrams: ['diag-mammalian-alveoli'], tables: ['u6-comp-resp-table'], flashcardIds: ['u6-fc5', 'u6-fc10'], quizIds: ['u6-q4'] },
  'u6-c09-blood-gas-transport': { diagrams: ['diag-bohr-haldane'], mindMaps: ['mm-respiration'], mnemonics: ['mn-u6-bohr-haldane'], flashcardIds: ['u6-fc11'], quizIds: ['u6-q11'] },
  'u6-c05-accessory-fish-swim-bladder': { diagrams: ['diag-fish-accessory', 'diag-swimbladder-lung-buds'], mindMaps: ['mm-respiration'], tables: ['u6-comp-accessory-organs'], mnemonics: ['mn-u6-fish'], flashcardIds: ['u6-fc1', 'u6-fc6', 'u6-fc12'], quizIds: ['u6-q1', 'u6-q12'] },

  // Unit 7 (8 concepts)
  'u7-c01-heart-evolution': { diagrams: ['diag-heart-evol'], sims: ['sim-heart-mixing'], walkthroughs: ['wt-heart-evolution'], flashcardIds: ['u7-fc1'], quizIds: ['u7-q1'] },
  'u7-c02-aortic-arches-evolution': { diagrams: [], aorticExplorer: true, mnemonics: ['mn-u7-aortic'], flashcardIds: ['u7-fc7'], quizIds: ['u7-q2'] },
  'u7-c03-portal-systems': { diagrams: ['diag-hepatic-portal-vein'], flashcardIds: ['u7-fc6'] },
  'u7-c04-kidney-succession': { diagrams: ['diag-embryo-pronephros-metanephros', 'diag-kidney-succession'], tables: ['u7-comp-kidney'], flashcardIds: ['u7-fc3', 'u7-fc4'], quizIds: ['u7-q5'] },
  'u7-c05-urinogenital-ducts': { diagrams: ['diag-embryo-pronephros-metanephros'], tables: ['u7-comp-kidney'], flashcardIds: ['u7-fc4'] },
  'u7-c06-mammalian-uteri': { diagrams: ['diag-mammalian-uteri'], mnemonics: ['mn-u7-uteri'], flashcardIds: ['u7-fc5'], quizIds: ['u7-q3'] },
  'u7-c07-crocodilian-foramen-panizza': { diagrams: ['diag-foramen-panizza'], walkthroughs: ['wt-heart-evolution'], flashcardIds: ['u7-fc2'], quizIds: ['u7-q4'] },
  'u7-c08-nephron-osmoregulation-excretion': { diagrams: ['diag-kidney-succession'], tables: ['u7-comp-kidney'], flashcardIds: ['u7-fc3'] },

  // Unit 8 (7 concepts)
  'u8-c01-brain-vesicles-ventricles': { diagrams: ['diag-brain-ventricles', 'diag-brain-morph-units'], mindMaps: ['mm-brain-divisions'], mnemonics: ['mn-u8-vesicles'], flashcardIds: ['u8-fc6'], quizIds: ['u8-q1', 'u8-q5'] },
  'u8-c02-cranial-nerves': { diagrams: [], mindMaps: ['mm-brain-divisions'], flashcardIds: ['u8-fc5'] },
  'u8-c03-brain-pisces-amphibia-reptilia': { diagrams: ['diag-encephalon'], tables: ['u8-comp-brain'], flashcardIds: ['u8-fc3'] },
  'u8-c04-brain-aves-mammalia': { diagrams: ['diag-bird-brain', 'diag-mammal-brain-sagittal'], sims: ['sim-brain-enceph'], walkthroughs: ['wt-brain-trends'], tables: ['u8-comp-brain'], mnemonics: ['mn-u8-trends'], flashcardIds: ['u8-fc1', 'u8-fc2', 'u8-fc4'], quizIds: ['u8-q2', 'u8-q3'], brainViewer: true },
  'u8-c05-encephalization-allometry': { diagrams: ['diag-mammal-brain-sagittal', 'diag-encephalon'], sims: ['sim-brain-enceph'], brainViewer: true, flashcardIds: ['u8-fc7'] },
  'u8-c06-cerebral-cortex-pallium-evolution': { diagrams: ['diag-mammal-brain-sagittal'], tables: ['u8-comp-brain'], mnemonics: ['mn-u8-trends'], flashcardIds: ['u8-fc4'], quizIds: ['u8-q4'] },
  'u8-c07-cerebellum-optic-olfactory-trends': { diagrams: ['diag-bird-brain', 'diag-encephalon'], walkthroughs: ['wt-brain-trends'], flashcardIds: ['u8-fc2', 'u8-fc3'] },
};

export function resolveConceptResources(unit, unitExtras, topicId, sectionId = null, conceptId = null) {
  // Explicit priority: conceptId -> sectionId -> topicId (no indiscriminate parent bleed)
  const cfg = conceptId
    ? (CONCEPT_OVERRIDES[conceptId] || {})
    : sectionId
      ? (SECTION_OVERRIDES[sectionId] || {})
      : (TOPIC_MAPPINGS[topicId] || {});

  const unitDiagById = Object.fromEntries((unit.diagrams || []).map((d) => [d.id, d]));
  const diagrams = (cfg.diagrams || [])
    .map((id) => {
      const ill = ILLUSTRATIONS_BY_ID[id];
      const legacyDiag = unitDiagById[id] || GLOBAL_DIAGRAMS_BY_ID[id];
      if (ill) {
        return {
          ...(legacyDiag || {}),
          ...ill,
          imageUrl: ill.localImagePath,
          hotspots: [],
        };
      }
      return legacyDiag || null;
    })
    .filter(Boolean);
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
