// Zoology Atlas V5 — Syllabus & Academic Coverage Manifest
// Maps every B.Sc. Zoology (Semester V, Course B050502T) topic to its V5 module,
// benchmark reference source, and verification status.

export const COVERAGE_MANIFEST = {
  courseCode: 'B050502T',
  courseTitle: 'Diversity of Chordates and Comparative Anatomy',
  programme: 'B.Sc. Zoology — Third Year, Semester V (60 Lectures, 4 Credits)',
  version: 'V5',
  units: [
    {
      unitId: 'unit-1',
      unitNumber: 1,
      title: 'Origin of Chordates & Hemichordata',
      benchmarkSource: 'Chordates_and_Hemichordata_BSc_Illustrated_Study_Guide.pdf (55 pages, Refs 1–17)',
      topics: [
        { topicId: 'u1-origin', status: 'verified-v5', pdfPages: 'pp. 02–11', includes: ['Four characters + endostyle', 'Olfactores vs Ambulacraria', 'Pax1/9', 'Garstang 1928', 'Romer 1972', 'Axis inversion', 'Pikaia 2024'] },
        { topicId: 'u1-classification', status: 'verified-v5', pdfPages: 'pp. 12–17', includes: ['Acrania vs Craniata', 'Agnatha vs Gnathostomata', 'Anamniota vs Amniota', 'Modern clade notes'] },
        { topicId: 'u1-hemichordata', status: 'verified-v5', pdfPages: 'pp. 18–54', includes: ['Enteropneusta vs Pterobranchia', 'Rhabdopleura graptolite', 'Planctosphaera', 'Balanoglossus systems', 'Pygochord', 'Podocytes', 'Tornaria 6 stages + B. misakiensis'] },
      ],
    },
    {
      unitId: 'unit-2',
      unitNumber: 2,
      title: 'Cephalochordata & Urochordata',
      benchmarkSource: 'Cephalochordata_and_Urochordata_BSc_Illustrated_Study_Guide.pdf (47 pages, Refs 1–14)',
      topics: [
        { topicId: 'u2-cephalochordata', status: 'verified-v5', pdfPages: 'pp. 02–19', includes: ['Branchiostoma morphology', 'Wheel organ & Hatschek’s pit', 'Synapticula & ileo-colon ring', 'Bulbilli', 'Cyrtopodocytes vs solenocytes', 'Hatschek’s nephridium', 'Larval asymmetry'] },
        { topicId: 'u2-urochordata', status: 'verified-v5', pdfPages: 'pp. 20–46', includes: ['Stolidobranchia/Pyuridae', 'Oikopleura house', 'Tunicin test', 'Periodic heartbeat reversal', 'Dorsal tubercle vs uncertain neural gland', 'Ascidian tadpole & retrogressive metamorphosis'] },
      ],
    },
    {
      unitId: 'unit-3',
      unitNumber: 3,
      title: 'Vertebrata: Classification & Special Topics',
      benchmarkSource: 'Pough et al. (2019), Whitaker & Captain (2004), Ali (2002), Gould (1977), Young (1981)',
      topics: [
        { topicId: 'u3-classification', status: 'verified-v5', includes: ['Pisces–Mammalia up to orders', 'Osmoregulation', 'Sauropsida clade note'] },
        { topicId: 'u3-snakes', status: 'verified-v5', includes: ['Indian venomous vs non-venomous keys', 'Viperid biting mechanism', 'Field safety warning'] },
        { topicId: 'u3-neoteny', status: 'verified-v5', includes: ['Neoteny vs Progenesis vs Paedomorphosis vs Paedogenesis', 'Axolotl HPT axis'] },
        { topicId: 'u3-migration', status: 'verified-v5', includes: ['Types of migration', 'Indian migrants', 'Zugunruhe & navigation'] },
        { topicId: 'u3-dentition', status: 'verified-v5', includes: ['Thecodont/heterodont/diphyodont', 'Crown types & dental formulae'] },
      ],
    },
    {
      unitId: 'unit-4',
      unitNumber: 4,
      title: 'Integumentary & Skeletal Systems',
      benchmarkSource: 'Kardong (2019), Kent & Carr (2001)',
      topics: [
        { topicId: 'u4-integument', status: 'verified-v5', includes: ['Epidermal vs dermal derivatives', 'True horns vs antlers', 'Alpha/beta keratin'] },
        { topicId: 'u4-skeletal', status: 'verified-v5', includes: ['Jaw suspension series', 'Visceral arches I–VII', 'Reichert-Gaupp ear ossicles'] },
      ],
    },
    {
      unitId: 'unit-5',
      unitNumber: 5,
      title: 'Digestive System',
      benchmarkSource: 'Kardong (2019), Stevens & Hume (1995)',
      topics: [
        { topicId: 'u5-alimentary', status: 'verified-v5', includes: ['Spiral valve', 'Avian crop/gizzard', '4-chambered ruminant stomach'] },
        { topicId: 'u5-glands-dentition', status: 'verified-v5', includes: ['Oral/venom glands', 'Liver & pancreas', 'Acrodont/pleurodont/thecodont'] },
      ],
    },
    {
      unitId: 'unit-6',
      unitNumber: 6,
      title: 'Respiratory System',
      benchmarkSource: 'Maina (2006), Randall et al. (2002)',
      topics: [
        { topicId: 'u6-comp-resp', status: 'verified-v5', includes: ['External vs cellular respiration', 'Counter-current gills', 'Avian parabronchi & air sacs'] },
        { topicId: 'u6-accessory-fish', status: 'verified-v5', includes: ['Anabas, Clarias, Heteropneustes organs', 'Physostomous vs physoclistous swim bladder'] },
      ],
    },
    {
      unitId: 'unit-7',
      unitNumber: 7,
      title: 'Circulatory & Urinogenital Systems',
      benchmarkSource: 'Burggren (1988), Kardong (2019)',
      topics: [
        { topicId: 'u7-circulatory', status: 'verified-v5', includes: ['Heart evolution', 'Amphibian ventricular separation', 'Aortic arches I–VI', 'Hepatic & renal portal systems'] },
        { topicId: 'u7-urinogenital', status: 'verified-v5', includes: ['Pronephros–Opisthonephros–Metanephros', 'Wolffian & Müllerian ducts', 'Mammalian uteri'] },
      ],
    },
    {
      unitId: 'unit-8',
      unitNumber: 8,
      title: 'Nervous System',
      benchmarkSource: 'Butler & Hodos (2005), Jerison (1973)',
      topics: [
        { topicId: 'u8-brain-plan', status: 'verified-v5', includes: ['3 primary -> 5 secondary vesicles', 'Ventricles I–IV', 'Cranial nerves (10 vs 12)'] },
        { topicId: 'u8-brain-comparative', status: 'verified-v5', includes: ['Pisces to Mammalia brain shifts', 'Encephalization Quotient (EQ) & neuron density caveats'] },
      ],
    },
  ],
};
