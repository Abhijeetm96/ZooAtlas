# ZooAtlas

**Biology, beyond the textbook.**

An interactive B.Sc. Zoology (Semester V, Course **B050502T: Diversity of Chordates and Comparative Anatomy**) digital textbook, scientific atlas, and examination preparation platform.

🌐 **Live Site:** https://abhijeetm96.github.io/ZooAtlas/

---

## Key Features

- **Unified Single-Page Illustrated Lessons**: Detailed academic explanations paired inline with interactive anatomical diagrams, physiological simulations, structure–function tables, memory shortcuts, common exam traps, quick recall checks, worked 2M/4M/8M answers, and scientific references.
- **Complete 8-Unit Textbook Sidebar**: Persistent hierarchical index (`Unit → Topic → Concept`) covering all **81 normalized concepts** across Units I–VIII, expanded by default with instant filtering and direct concept routes.
- **Reading Depth & Accessibility**: Switch between *Detailed Study*, *Quick Revision*, and *Advanced Understanding*, plus adjustable reading font sizes (`A- / A / A+`), light/dark themes, focus mode, and `Ctrl+K` / `⌘K` global search.
- **Explore, Practice & Revision Workspaces**:
  - Interactive diagrams, simulations, mind maps, and comparative anatomy tables
  - **Interactive Model Library (Phase 1)**: 20 models across all eight syllabus units, combining source-backed scientific illustrations, interactive lesson diagrams, process/timeline controls, comparative explorers, and existing simulations. Conceptual controls are identified separately from anatomical figures; 3D models are deferred until appropriately licensed assets are available.
  - Conventional B.Sc. Taxonomy (up to Orders) vs. Modern Phylogenomic Clades (*Ambulacraria*, *Olfactores*, *Amniota*, *Sauropsida*)
  - Alphabetical Scientific Glossary (`35` entries) and Exam Diagram Drawing Drills
  - Active-recall flashcards (`40` cards) and CBT practice MCQs (`27` questions)

---

## Syllabus Coverage (8 Units · 60 Lectures)

1. **Unit I:** Origin of Chordates & Hemichordata (*Balanoglossus*, *Tornaria* larva)
2. **Unit II:** Cephalochordata & Urochordata (*Branchiostoma* / *Amphioxus*, *Herdmania*, retrogressive metamorphosis)
3. **Unit III:** Classification of Vertebrates & Special Topics (snakes & biting mechanism, neoteny/axolotl, avian migration, mammalian dentition)
4. **Unit IV:** Integumentary & Skeletal Systems (epidermal/dermal derivatives, jaw suspensorium, visceral arches)
5. **Unit V:** Digestive System (alimentary canal, ruminant stomach, glands, dentition)
6. **Unit VI:** Respiratory System (cutaneous, branchial counter-current, avian parabronchial lungs, accessory organs in fishes)
7. **Unit VII:** Circulatory & Urinogenital Systems (heart evolution, aortic arches, kidney succession, urinogenital ducts, mammalian uteri)
8. **Unit VIII:** Nervous System (brain vesicles, cranial nerves, comparative vertebrate brains)

---

## Local Development & Validation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run automated data integrity validator
node scripts/validateData.mjs

# Run focused model-library tests
npm test

# Build for production
npm run build
```

See [COVERAGE_REPORT.md](./COVERAGE_REPORT.md) for the automated per-unit academic coverage audit.
