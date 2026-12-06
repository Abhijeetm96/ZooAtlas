import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { filterInteractiveModels, PHASE_ONE_MODELS } from '../src/data/interactiveModels.js';
import scientificIllustrations from '../src/data/scientificIllustrations.json' with { type: 'json' };
import unit2 from '../src/data/unit2.js';
import unit6 from '../src/data/unit6.js';
import unit7 from '../src/data/unit7.js';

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

test('source-backed model figures resolve to licensed illustration records', () => {
  const modelsWithFigures = PHASE_ONE_MODELS.filter((model) => model.illustrationId);
  const publicDirectory = new URL('../public/', import.meta.url);

  assert.ok(modelsWithFigures.length > 0);
  for (const model of modelsWithFigures) {
    const illustration = scientificIllustrations.find((item) => item.id === model.illustrationId);
    assert.ok(illustration, `${model.id} references an unknown illustration`);
    assert.ok(illustration.license, `${model.id} figure has no license record`);
    assert.ok(
      existsSync(fileURLToPath(new URL(illustration.localImagePath, publicDirectory))),
      `${model.id} figure image is missing`
    );
  }
});

test('lesson diagram references in models resolve to curriculum diagrams', () => {
  const lessonDiagramIds = new Set(
    [unit2, unit6, unit7].flatMap((unit) => (unit.diagrams || []).map((diagram) => diagram.id))
  );
  const modelsWithLessonDiagrams = PHASE_ONE_MODELS.filter((model) => model.diagramId);

  assert.ok(modelsWithLessonDiagrams.length > 0);
  assert.ok(
    modelsWithLessonDiagrams.every((model) => lessonDiagramIds.has(model.diagramId)),
    'every model lesson diagram should resolve to a curriculum diagram'
  );
});
