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
      title: 'Comparative Respiratory System',
      benchmarkSource: 'Vertebrate_Respiratory_System_BSc_Illustrated_Study_Guide.pdf (46 pages, pp. 02–46; Refs u6-r1–u6-r15)',
      studyGuidePages: 'pp. 02–46',
      referenceCoverage: 'u6-r1..u6-r15 (15 references, p. 46)',
      visualAtlasStatus: 'pp. 38–43: 3 comparison atlas matrices (u6-comp-resp-table, u6-comp-bird-pathways, u6-comp-accessory-organs), expanded mm-respiration mind map, 8 interactive practice diagrams (diag-fick-cutaneous, diag-gill-types, diag-countercurrent-gill, diag-swimbladder-lung-buds, diag-buccal-pump-faveolar, diag-avian-airsacs, diag-bohr-haldane, diag-fish-accessory) + 2 curated plates (diag-amphibian-lung, diag-mammalian-alveoli)',
      examCoverage: 'pp. 43–45: 8x2M, 4M (incl. paraphrased DCZO-502 Feb/Mar 2024 Q19 bird lung diagram prompt), 8M parcel-model & comparative plans, and 12 MCQs (u6-q1..u6-q12)',
      conceptsCovered: [
        'u6-c06-respiratory-surface-mechanics',
        'u6-c01-cutaneous-respiration',
        'u6-c02-branchial-countercurrent',
        'u6-c07-chondrichthyes-vs-teleost-gills',
        'u6-c03-pulmonary-amphibia-reptilia-mammalia',
        'u6-c04-avian-parabronchial-lungs',
        'u6-c08-mammalian-alveoli-diaphragm',
        'u6-c09-blood-gas-transport',
        'u6-c05-accessory-fish-swim-bladder',
      ],
      topics: [
        {
          topicId: 'u6-comp-resp',
          status: 'verified-v5',
          pdfPages: 'pp. 02–31',
          includes: [
            'V–D–T–U & Fick’s First Law (J = D · A · ΔP / Δx)',
            'Cutaneous & buccopharyngeal split (Plethodontidae, Rana hibernation)',
            'External gills, lamprey pouch gills, elasmobranch septate vs. teleost opercular gills',
            'Counter-current exchange (>80% O₂)',
            'Ventral lung vs. dorsal gas bladder buds & physostomous/physoclistous condition',
            'Amphibian 4-stroke buccal pump, reptilian faveolar lungs & crocodilian hepatic piston',
            'Avian 9/8-sac two-cycle unidirectional airflow, parabronchi, crosscurrent exchange & syrinx',
            'Mammalian airways, Type I/II pneumocytes, surfactant & diaphragmatic mechanics',
            'Bohr effect, Haldane effect, RBC carbonic anhydrase & chloride shift',
          ],
        },
        {
          topicId: 'u6-accessory-fish',
          status: 'verified-v5',
          pdfPages: 'pp. 32–37',
          includes: [
            'A–C–H–Ch organs (Anabas labyrinth, Clarias arborescent, Heteropneustes sacs, Channa suprabranchial)',
            'Weatherloach (Misgurnus) intestinal breathing',
            'Gar (Lepisosteus), Amia, Polypterus & Dipnoi vascular air bladders/lungs',
            'Mudskippers (Periophthalmus, Boleophthalmus) & Fitzroy River turtle (Rheodytes leukops) cloacal bursae',
          ],
        },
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
