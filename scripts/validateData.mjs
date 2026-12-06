import fs from 'fs';
import { unit1 } from '../src/data/unit1.js';
import { unit2 } from '../src/data/unit2.js';
import { unit3 } from '../src/data/unit3.js';
import { unit4 } from '../src/data/unit4.js';
import { unit5 } from '../src/data/unit5.js';
import { unit6 } from '../src/data/unit6.js';
import { unit7 } from '../src/data/unit7.js';
import { unit8 } from '../src/data/unit8.js';
import { UNIT_EXTRAS } from '../src/data/quizAndSpecs.js';
import { ALL_CONCEPTS } from '../src/data/concepts/index.js';
import { FIGURE_MANIFEST } from '../src/data/figureManifest.js';
import { SCIENTIFIC_REFERENCES } from '../src/data/references.js';
import { GLOSSARY_ENTRIES } from '../src/data/glossary.js';
import { TOPIC_MAPPINGS, SECTION_OVERRIDES, CONCEPT_OVERRIDES } from '../src/data/conceptMap.js';
import { V5_TOPIC_MODULES } from '../src/data/v5Modules.js';
import { MODERN_PHYLOGENETIC_CLADES, CONVENTIONAL_CLASSIFICATION } from '../src/data/classificationTree.js';

const scientificIllustrations = JSON.parse(
  fs.readFileSync(new URL('../src/data/scientificIllustrations.json', import.meta.url), 'utf8')
);

const UNITS = [unit1, unit2, unit3, unit4, unit5, unit6, unit7, unit8];
const errors = [];

const unitIds = new Set(UNITS.map((u) => u.id));
const topicIds = new Set();
const sectionIds = new Set();
const diagramIds = new Set();
const simIds = new Set();
const walkthroughIds = new Set();
const mindMapIds = new Set();
const tableIds = new Set();
const mnemonicIds = new Set();
const flashcardIds = new Set();
const quizIds = new Set();

function checkUnique(set, id, label) {
  if (set.has(id)) errors.push(`Duplicate ${label}: ${id}`);
  set.add(id);
}

for (const u of UNITS) {
  for (const t of u.topics || []) {
    checkUnique(topicIds, t.id, 'topicId');
    for (const s of t.pointers || []) {
      checkUnique(sectionIds, s.id, 'sectionId');
    }
  }
  for (const d of u.diagrams || []) checkUnique(diagramIds, d.id, 'diagramId');
  for (const s of u.simulations || []) checkUnique(simIds, s.id, 'simId');
  for (const w of u.walkthroughs || []) checkUnique(walkthroughIds, w.id, 'walkthroughId');
  for (const m of u.mindMaps || []) checkUnique(mindMapIds, m.id, 'mindMapId');
  for (const tb of u.comparativeTables || []) checkUnique(tableIds, tb.id, 'tableId');
  for (const mn of u.mnemonics || []) checkUnique(mnemonicIds, mn.id, 'mnemonicId');
  for (const fc of u.flashcards || []) checkUnique(flashcardIds, fc.id, 'flashcardId');
  for (const q of UNIT_EXTRAS[u.id]?.quiz || []) checkUnique(quizIds, q.id, 'quizId');
}

// Register curated Wikimedia illustrations & verify local asset files exist
for (const ill of scientificIllustrations) {
  diagramIds.add(ill.id);
  const fullPath = new URL(`../public/${ill.localImagePath}`, import.meta.url);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing local illustration file: public/${ill.localImagePath}`);
  }
}

// Validate concepts
const conceptIds = new Set();
for (const c of ALL_CONCEPTS) {
  checkUnique(conceptIds, c.id, 'conceptId');
  if (!unitIds.has(c.unitId)) errors.push(`Concept ${c.id} invalid unitId: ${c.unitId}`);
  if (!topicIds.has(c.parentTopicId)) errors.push(`Concept ${c.id} invalid parentTopicId: ${c.parentTopicId}`);
  if (c.sectionId && !sectionIds.has(c.sectionId)) errors.push(`Concept ${c.id} invalid sectionId: ${c.sectionId}`);
  if (c.primaryDiagramId && !diagramIds.has(c.primaryDiagramId)) errors.push(`Concept ${c.id} invalid primaryDiagramId: ${c.primaryDiagramId}`);
  for (const r of c.referenceIds || []) {
    if (!SCIENTIFIC_REFERENCES[r]) errors.push(`Concept ${c.id} invalid referenceId: ${r}`);
  }
}

// Validate figure manifest
const figIds = new Set();
for (const f of FIGURE_MANIFEST) {
  checkUnique(figIds, f.id, 'figureId');
  if (!diagramIds.has(f.id)) errors.push(`FigureManifest ${f.id} missing in unit diagrams`);
  if (!unitIds.has(f.unitId)) errors.push(`FigureManifest ${f.id} invalid unitId: ${f.unitId}`);
  for (const cid of f.conceptIds || []) {
    if (!conceptIds.has(cid) && !sectionIds.has(cid) && !topicIds.has(cid)) {
      errors.push(`FigureManifest ${f.id} invalid target ID: ${cid}`);
    }
  }
}

// Validate glossary
const glosIds = new Set();
for (const g of GLOSSARY_ENTRIES) {
  checkUnique(glosIds, g.id, 'glossaryId');
  if (!unitIds.has(g.unitId)) errors.push(`Glossary ${g.id} invalid unitId: ${g.unitId}`);
  if (!topicIds.has(g.topicId)) errors.push(`Glossary ${g.id} invalid topicId: ${g.topicId}`);
  for (const r of g.refIds || []) {
    if (!SCIENTIFIC_REFERENCES[r]) errors.push(`Glossary ${g.id} invalid refId: ${r}`);
  }
}

// Validate classification references
for (const cl of [...MODERN_PHYLOGENETIC_CLADES, ...CONVENTIONAL_CLASSIFICATION]) {
  for (const r of cl.refIds || []) {
    if (!SCIENTIFIC_REFERENCES[r]) errors.push(`Classification ${cl.id} invalid refId: ${r}`);
  }
}

// Validate conceptMap mappings
for (const [key, cfg] of [...Object.entries(TOPIC_MAPPINGS), ...Object.entries(SECTION_OVERRIDES), ...Object.entries(CONCEPT_OVERRIDES)]) {
  if (!topicIds.has(key) && !sectionIds.has(key) && !conceptIds.has(key)) errors.push(`conceptMap key not found in UNITS/CONCEPTS: ${key}`);
  for (const d of cfg.diagrams || []) if (!diagramIds.has(d)) errors.push(`conceptMap ${key} invalid diagram: ${d}`);
  for (const s of cfg.sims || []) if (!simIds.has(s)) errors.push(`conceptMap ${key} invalid sim: ${s}`);
  for (const w of cfg.walkthroughs || []) if (!walkthroughIds.has(w)) errors.push(`conceptMap ${key} invalid walkthrough: ${w}`);
  for (const m of cfg.mindMaps || []) if (!mindMapIds.has(m)) errors.push(`conceptMap ${key} invalid mindMap: ${m}`);
  for (const t of cfg.tables || []) if (!tableIds.has(t)) errors.push(`conceptMap ${key} invalid table: ${t}`);
  for (const mn of cfg.mnemonics || []) if (!mnemonicIds.has(mn)) errors.push(`conceptMap ${key} invalid mnemonic: ${mn}`);
  for (const fc of cfg.flashcardIds || []) if (!flashcardIds.has(fc)) errors.push(`conceptMap ${key} invalid flashcardId: ${fc}`);
  for (const q of cfg.quizIds || []) if (!quizIds.has(q)) errors.push(`conceptMap ${key} invalid quizId: ${q}`);
}

// Generate live per-unit audit table
const rows = [];
for (const u of UNITS) {
  const concepts = ALL_CONCEPTS.filter((c) => c.unitId === u.id);
  const glossary = GLOSSARY_ENTRIES.filter((g) => g.unitId === u.id);
  const refs = Object.values(SCIENTIFIC_REFERENCES).filter((r) => r.unitId === u.id);
  const quizCount = (UNIT_EXTRAS[u.id]?.quiz || []).length;
  let w2 = 0, w4 = 0, w8 = 0;
  for (const t of u.topics || []) {
    const mod = V5_TOPIC_MODULES[t.id];
    for (const a of mod?.workedExamAnswers || []) {
      if (a.marks === '2M') w2++;
      else if (a.marks === '4M') w4++;
      else if (a.marks === '8M') w8++;
    }
  }
  for (const c of concepts) {
    w2 += (c.worked2M || []).length;
    w4 += (c.worked4M || []).length;
    w8 += (c.worked8M || []).length;
  }
  rows.push({
    unit: `Unit ${u.number}`,
    concepts: concepts.length,
    diagrams: (u.diagrams || []).length,
    sims: (u.simulations || []).length,
    glossary: glossary.length,
    flashcards: (u.flashcards || []).length,
    quizzes: quizCount,
    w2,
    w4,
    w8,
    refs: refs.length,
  });
}

console.table(rows);
console.log(`Total concepts: ${ALL_CONCEPTS.length} | Figures: ${FIGURE_MANIFEST.length} | Glossary: ${GLOSSARY_ENTRIES.length} | Refs: ${Object.keys(SCIENTIFIC_REFERENCES).length}`);
console.log(`Validation errors: ${errors.length}`);
if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

// Write auto-generated COVERAGE_REPORT.md
const mdLines = [
  '# Zoology Atlas V6 — Automated Academic Coverage & Integrity Audit',
  '',
  'Generated directly from live repository datasets via `node scripts/validateData.mjs`.',
  '',
  '| Unit | Concepts | Diagrams | Simulations | Glossary Terms | Flashcards | MCQs | 2M Answers | 4M Answers | 8M Answers | References |',
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...rows.map((r) => `| ${r.unit} | ${r.concepts} | ${r.diagrams} | ${r.sims} | ${r.glossary} | ${r.flashcards} | ${r.quizzes} | ${r.w2} | ${r.w4} | ${r.w8} | ${r.refs} |`),
  '',
  `**Totals:** ${ALL_CONCEPTS.length} normalized concepts · ${FIGURE_MANIFEST.length} audited figures · ${GLOSSARY_ENTRIES.length} glossary entries · ${Object.keys(SCIENTIFIC_REFERENCES).length} scientific references · **${errors.length} validation errors**.`,
  '',
  '## Remaining Honest Scope Notes',
  '- Unit I (24 concepts) and Unit II (20 concepts) map 1:1 to all 44 illustrated concepts across the supplied 102 pages of study guides.',
  '- Live Chrome DevTools visual inspection was not performed in this environment because `DevToolsActivePort` was unavailable.',
];

fs.writeFileSync('COVERAGE_REPORT.md', mdLines.join('\n') + '\n');
console.log('Updated COVERAGE_REPORT.md');

// Write auto-generated IMAGE_COVERAGE_REPORT.md
const imgUnitRows = UNITS.map((u) => {
  const unitConcepts = ALL_CONCEPTS.filter((c) => c.unitId === u.id);
  const withDiag = unitConcepts.filter((c) => (CONCEPT_OVERRIDES[c.id]?.diagrams?.length || 0) > 0).length;
  const missingDiag = unitConcepts.length - withDiag;
  const curated = scientificIllustrations.filter((i) => i.unitId === u.id);
  const checked = curated.filter((i) => i.verificationStatus === 'anatomy-checked-against-source').length;
  const metaOnly = curated.length - checked;
  const keyCount = curated.reduce((acc, i) => acc + (i.anatomicalKey?.length || 0), 0);
  return `| Unit ${u.number} | ${unitConcepts.length} | ${withDiag} | ${missingDiag} | ${curated.length} | ${checked} | ${metaOnly} | ${keyCount} |`;
});

const missingConceptRows = ALL_CONCEPTS
  .filter((c) => !(CONCEPT_OVERRIDES[c.id]?.diagrams?.length))
  .map((c) => `| ${c.unitId} | \`${c.id}\` | ${c.title} | Dedicated open-licensed figure pending |`);

const imgMd = [
  '# ZooAtlas V10 — Scientific Illustration Coverage & Relevance Audit',
  '',
  'Generated directly from `src/data/scientificIllustrations.json`, `src/data/conceptMap.js`, and `src/data/concepts/`.',
  '',
  '| Unit | Concepts | With Relevant Figure | Missing Dedicated Figure | Curated Wikimedia Plates | Anatomy Checked vs. Source | Metadata-Verified | Numbered Key Labels |',
  '|---|---:|---:|---:|---:|---:|---:|---:|',
  ...imgUnitRows,
  '',
  '## Concepts Pending Dedicated Open-Licensed Illustrations',
  '',
  missingConceptRows.length > 0
    ? '| Unit | Concept ID | Concept Title | Status |\n|---|---|---|---|\n' + missingConceptRows.join('\n')
    : 'All concepts have relevant illustrations assigned.',
  '',
  '## Imported Curated Figures (Wikimedia Commons)',
  '',
  '| ID | Unit | Concept | Title | Author | License | Dimensions | Local Path | Status |',
  '|---|---|---|---|---|---|---|---|---|',
  ...scientificIllustrations.map((i) =>
    `| \`${i.id}\` | ${i.unitId} | \`${i.conceptId}\` | [${i.title}](${i.sourcePageUrl}) | ${i.author} | ${i.license} | ${i.width}×${i.height} | \`public/${i.localImagePath}\` | ${i.verificationStatus} |`
  ),
];

fs.writeFileSync('IMAGE_COVERAGE_REPORT.md', imgMd.join('\n') + '\n');
console.log('Updated IMAGE_COVERAGE_REPORT.md');
