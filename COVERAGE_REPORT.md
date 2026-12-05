# Zoology Atlas V5 — Syllabus & Quality Coverage Report

**Course:** B.Sc. Zoology (Third Year, Semester V) — **B050502T: Diversity of Chordates and Comparative Anatomy**

## Summary of V5 Enhancements

| Unit | Topics Covered | Benchmark / Source | V5 Modules & Assets |
|---|---|---|---|
| **Unit I** | `u1-origin`, `u1-classification`, `u1-hemichordata` | *Chordates & Hemichordata* PDF (55 pp, Refs 1–17) | Learning Objectives, In Simple Terms, Technical Definition, Structure–Function Table, Common Mistakes, Quick Recall, Worked 2M/4M/8M Answers, Advanced Notes, 17 References |
| **Unit II** | `u2-cephalochordata`, `u2-urochordata` | *Cephalochordata & Urochordata* PDF (47 pp, Refs 1–14) | Full *Branchiostoma* & *Herdmania* coverage (*cyrtopodocytes*, *ileo-colon ring*, *synapticula*, *bulbilli*, *Oikopleura*, *dorsal tubercle*, retrogressive metamorphosis), 14 References |
| **Unit III** | `u3-classification`, `u3-snakes`, `u3-neoteny`, `u3-migration`, `u3-dentition` | Pough et al. (2019), Whitaker & Captain (2004), Ali (2002), Gould (1977), Young (1981) | Order-level classification, Indian snake key + field safety warning, Neoteny vs. Progenesis vs. Paedogenesis, Indian bird migration, Mammalian dentition |
| **Unit IV** | `u4-integument`, `u4-skeletal` | Kardong (2019), Kent & Carr (2001) | Epidermal vs. dermal derivatives, true horns vs. antlers, jaw suspension & Reichert-Gaupp middle ear ossicles |
| **Unit V** | `u5-alimentary`, `u5-glands-dentition` | Kardong (2019), Stevens & Hume (1995) | Spiral valve, avian crop/gizzard, 4-chambered ruminant stomach, oral/venom glands, acrodont/pleurodont/thecodont |
| **Unit VI** | `u6-comp-resp`, `u6-accessory-fish` | Maina (2006), Randall et al. (2002) | External vs. cellular respiration distinction, counter-current gills, avian parabronchial 2-cycle ventilation, Indian air-breathing fishes |
| **Unit VII** | `u7-circulatory`, `u7-urinogenital` | Burggren (1988), Kardong (2019) | Heart evolution + amphibian ventricular separation, Aortic Arches I–VI, portal systems, Pronephros–Metanephros, mammalian uteri |
| **Unit VIII** | `u8-brain-plan`, `u8-brain-comparative` | Butler & Hodos (2005), Jerison (1973) | 3 primary -> 5 secondary vesicles, ventricles, 10 vs. 12 cranial nerves, Pisces–Mammalia brain shifts & EQ caveats |

## Platform Features Added in V5
- **Design Tokens & Typography (`src/index.css`, `TopNav.jsx`)**: Warm `#FAFAF8` paper background, adjustable reading font size (`A- / A / A+` persisted in `localStorage`).
- **3 Reading Depth Modes (`TopicPage.jsx`)**: `Quick Revision`, `Detailed Study` (default), and `Advanced Understanding`.
- **Classification Explorer (`ExploreWorkspace.jsx`)**: Interactive toggle between B.Sc. Taxonomy (up to Orders) and Modern Phylogenomic Clades (*Ambulacraria*, *Olfactores*, *Amniota*, *Sauropsida*).
- **Scientific Glossary (`RevisionCentre.jsx`, `CommandSearch.jsx`)**: Alphabetical A–Z glossary with plain-language explanations, exam context, and `Ctrl+K` global search integration.
- **Exam Diagram Drawing Drills (`ExamCentre.jsx`)**: 8 high-yield 4M/8M university diagram checklists with mandatory labels and examiner tips.
