import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import unit1 from '../src/data/unit1.js';
import { CONCEPT_OVERRIDES, resolveConceptResources } from '../src/data/conceptMap.js';

const chapter1Figures = unit1.diagrams.filter((diagram) =>
  diagram.id.startsWith('diag-ch1-provided-')
);

test('all supplied Chapter 1 diagrams exist and are linked to their matching concepts', () => {
  const conceptIds = [
    'u1-c01-chordate-body-plan',
    'u1-c02-phylogenetic-tree',
    'u1-c03-embryology-pax',
    'u1-c04-historical-theories',
    'u1-c05-paedomorphosis-fossils',
    'u1-c06-protochordates-overview',
    'u1-c07-vertebrate-classes',
    'u1-c08-hemichordata-status',
    'u1-c09-enteropneusta-pterobranchia',
    'u1-c10-stomochord-vs-notochord',
    'u1-c11-balano-habitat-morphology',
    'u1-c12-balano-coelom',
    'u1-c13-balano-anterior-complex',
    'u1-c14-balano-digestive',
    'u1-c15-balano-feeding',
    'u1-c16-balano-branchial',
    'u1-c17-balano-circulation',
    'u1-c18-balano-excretion',
    'u1-c19-balano-nervous',
    'u1-c20-balano-reproduction',
    'u1-c21-tornaria-anatomy',
    'u1-c22-tornaria-metamorphosis',
    'u1-c23-balano-affinities',
    'u1-c24-chordate-vs-nonchordate',
  ];
  const publicDirectory = new URL('../public/', import.meta.url);

  assert.equal(chapter1Figures.length, 24);
  chapter1Figures.forEach((diagram, index) => {
    const expectedId = `diag-ch1-provided-${String(index + 1).padStart(2, '0')}`;
    const concept = CONCEPT_OVERRIDES[conceptIds[index]];
    const resources = resolveConceptResources(
      unit1,
      undefined,
      unit1.topics[0].id,
      null,
      conceptIds[index]
    );
    const resolvedFigure = resources.diagrams.find((item) => item.id === diagram.id);

    assert.equal(diagram.id, expectedId);
    assert.ok(
      existsSync(fileURLToPath(new URL(diagram.imageUrl.replace('./', ''), publicDirectory))),
      `${diagram.id} image should exist`
    );
    assert.ok(concept.diagrams.includes(diagram.id), `${diagram.id} should be linked to ${conceptIds[index]}`);
    assert.ok(resolvedFigure, `${diagram.id} should resolve as a lesson resource`);
    assert.equal(resolvedFigure.imageUrl, diagram.imageUrl);
    assert.equal(diagram.imageType, 'user-provided-diagram');
    assert.match(diagram.attribution, /license were not supplied and remain unverified/);
  });
});

test('all supplied figures are available from the Chapter 1 topic routes', () => {
  const topicFigureIds = {
    'u1-origin': [1, 2, 3, 4, 5, 24],
    'u1-classification': [6, 7],
    'u1-hemichordata': Array.from({ length: 16 }, (_, index) => index + 8),
  };

  for (const [topicId, figureNumbers] of Object.entries(topicFigureIds)) {
    const diagrams = resolveConceptResources(unit1, undefined, topicId).diagrams;
    const resolvedIds = new Set(diagrams.map((diagram) => diagram.id));

    for (const figureNumber of figureNumbers) {
      const id = `diag-ch1-provided-${String(figureNumber).padStart(2, '0')}`;
      assert.ok(resolvedIds.has(id), `${id} should appear on the ${topicId} route`);
    }
  }

  const firstOriginFigure = resolveConceptResources(unit1, undefined, 'u1-origin').diagrams[0];
  assert.equal(firstOriginFigure.id, 'diag-ch1-provided-01');
});
