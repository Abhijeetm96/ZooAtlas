import test from 'node:test';
import assert from 'node:assert/strict';
import { filterInteractiveModels, PHASE_ONE_MODELS } from '../src/data/interactiveModels.js';

test('model search, unit, and category filters can be combined', () => {
  const results = filterInteractiveModels(PHASE_ONE_MODELS, {
    query: 'atriopore',
    unit: 2,
    category: 'Physiology',
  });

  assert.deepEqual(results.map((model) => model.id), ['amphioxus-filter-feeding']);
});

test('the first-phase catalog covers all eight units with renderable model definitions', () => {
  const units = new Set(PHASE_ONE_MODELS.map((model) => model.unit));

  assert.equal(PHASE_ONE_MODELS.length, 20);
  assert.deepEqual([...units].sort(), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.ok(PHASE_ONE_MODELS.every((model) => model.mode || model.native));
  assert.ok(PHASE_ONE_MODELS.every((model) => model.title && model.summary && model.objective));
  assert.ok(PHASE_ONE_MODELS.every((model) => model.topicId));
});
