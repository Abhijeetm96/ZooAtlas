import { V5_MODULES_PART1 } from './v5ModulesPart1.js';
import { V5_MODULES_PART2 } from './v5ModulesPart2.js';

export const V5_TOPIC_MODULES = {
  ...V5_MODULES_PART1,
  ...V5_MODULES_PART2,
};

export function getV5TopicModule(topicId) {
  return V5_TOPIC_MODULES[topicId] || null;
}
