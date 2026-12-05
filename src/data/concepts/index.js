import { UNIT1_CONCEPTS } from './unit1Concepts.js';
import { UNIT2_CONCEPTS } from './unit2Concepts.js';
import { UNIT3_CONCEPTS } from './unit3Concepts.js';
import { UNIT4_CONCEPTS } from './unit4Concepts.js';
import { UNIT5_CONCEPTS } from './unit5Concepts.js';
import { UNIT6_CONCEPTS } from './unit6Concepts.js';
import { UNIT7_CONCEPTS } from './unit7Concepts.js';
import { UNIT8_CONCEPTS } from './unit8Concepts.js';

export const ALL_CONCEPTS = [
  ...UNIT1_CONCEPTS,
  ...UNIT2_CONCEPTS,
  ...UNIT3_CONCEPTS,
  ...UNIT4_CONCEPTS,
  ...UNIT5_CONCEPTS,
  ...UNIT6_CONCEPTS,
  ...UNIT7_CONCEPTS,
  ...UNIT8_CONCEPTS,
];

export const CONCEPTS_BY_ID = Object.fromEntries(ALL_CONCEPTS.map((c) => [c.id, c]));

export function getConceptsForTopic(topicId, sectionId = null) {
  if (sectionId) {
    const exact = ALL_CONCEPTS.filter((c) => c.sectionId === sectionId);
    if (exact.length > 0) return exact;
  }
  return ALL_CONCEPTS.filter((c) => c.parentTopicId === topicId);
}
