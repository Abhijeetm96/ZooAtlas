import { UNIT1_CONCEPTS } from './unit1Concepts.js';
import { UNIT2_CONCEPTS } from './unit2Concepts.js';
import { UNIT3_CONCEPTS } from './unit3Concepts.js';
import { UNIT4_CONCEPTS } from './unit4Concepts.js';
import { UNIT5_CONCEPTS } from './unit5Concepts.js';
import { UNIT6_CONCEPTS } from './unit6Concepts.js';
import { UNIT7_CONCEPTS } from './unit7Concepts.js';
import { UNIT8_CONCEPTS } from './unit8Concepts.js';
import { unit1 } from '../unit1.js';
import { unit2 } from '../unit2.js';
import { unit3 } from '../unit3.js';
import { unit4 } from '../unit4.js';
import { unit5 } from '../unit5.js';
import { unit6 } from '../unit6.js';
import { unit7 } from '../unit7.js';
import { unit8 } from '../unit8.js';
import { resolveConceptResources } from '../conceptMap.js';
import { UNIT_EXTRAS } from '../quizAndSpecs.js';
import { buildStandaloneBlocksForConcept } from './standaloneLessons.js';

const UNIT_BY_ID = {
  'unit-1': unit1,
  'unit-2': unit2,
  'unit-3': unit3,
  'unit-4': unit4,
  'unit-5': unit5,
  'unit-6': unit6,
  'unit-7': unit7,
  'unit-8': unit8,
};

const RAW_CONCEPTS = [
  ...UNIT1_CONCEPTS,
  ...UNIT2_CONCEPTS,
  ...UNIT3_CONCEPTS,
  ...UNIT4_CONCEPTS,
  ...UNIT5_CONCEPTS,
  ...UNIT6_CONCEPTS,
  ...UNIT7_CONCEPTS,
  ...UNIT8_CONCEPTS,
];

export const ALL_CONCEPTS = RAW_CONCEPTS.map((c) => {
  if (c.detailedContentBlocks && c.detailedContentBlocks.length > 0) return c;
  const unit = UNIT_BY_ID[c.unitId];
  const extras = UNIT_EXTRAS[c.unitId] || {};
  const resolved = unit
    ? resolveConceptResources(unit, extras, c.parentTopicId, c.sectionId, c.id)
    : {};
  return {
    ...c,
    detailedContentBlocks: buildStandaloneBlocksForConcept(c, UNIT_BY_ID, {}, resolved),
  };
});

export const CONCEPTS_BY_ID = Object.fromEntries(ALL_CONCEPTS.map((c) => [c.id, c]));

export function getConceptsForTopic(topicId, sectionId = null) {
  if (sectionId) {
    const exact = ALL_CONCEPTS.filter((c) => c.sectionId === sectionId);
    if (exact.length > 0) return exact;
  }
  return ALL_CONCEPTS.filter((c) => c.parentTopicId === topicId);
}
