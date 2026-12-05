export const unit8 = {
  id: 'unit-8',
  number: 8,
  shortTitle: 'Comparative Nervous System (Brain)',
  title: 'UNIT VIII: Comparative Anatomy — Nervous System',
  subtitle:
    'Comparative account of the Vertebrate Brain (Prosencephalon, Mesencephalon, Rhombencephalon) across Pisces, Amphibia, Reptilia, Aves, and Mammalia, plus major evolutionary trends.',
  lectures: 8,
  hasBrainViewer: true,
  topics: [
    {
      id: 'u8-brain-plan',
      title: '1. Basic Organization & Subdivisions of the Vertebrate Brain',
      examTags: ['Short Note - 5M', 'Diagram Important'],
      summary:
        'Embryonic 3-vesicle and 5-vesicle divisions of the vertebrate brain, ventricles, and cranial nerve count.',
      pointers: [
        {
          id: 'u8-vesicles',
          title: 'Primary & Secondary Brain Vesicles, Meninges & Cranial Nerves',
          points: [
            {
              text: '**1. Forebrain (Prosencephalon):** Divides into:',
              subpoints: [
                '**Telencephalon:** **Olfactory lobes** (rhinencephalon) + **Cerebral hemispheres** (cerebrum, containing **lateral ventricles I & II** communicating via **Foramina of Monro**).',
                '**Diencephalon (Thalamencephalon):** Epithalamus (**pineal body** + **anterior choroid plexus**), Thalamus (sensory relay), Hypothalamus (**infundibulum + pituitary**); encloses **3rd ventricle (diocoel)**.',
              ],
            },
            {
              text: '**2. Midbrain (Mesencephalon):** Dorsal **Optic lobes** (**corpora bigemina** in lower vertebrates; **4 corpora quadrigemina** in mammals) + ventral **Crura cerebri**; encloses **Iter / Cerebral aqueduct of Sylvius**.',
            },
            {
              text: '**3. Hindbrain (Rhombencephalon):** Divides into:',
              subpoints: [
                '**Metencephalon:** Dorsal **Cerebellum** (coordination & equilibrium) + ventral **Pons Varolii** (mammals only).',
                '**Myelencephalon:** **Medulla oblongata** (cardiac, respiratory & vasomotor centres); encloses **4th ventricle (metacoel)** roofed by **posterior choroid plexus**.',
              ],
            },
            {
              text: '**4. Evolution of Meninges (Protective Membranes):** Single **meninx primitiva** in Fishes → **2 layers** (**dura mater** + **pia-arachnoid**) in Amphibians, Reptiles, Birds → **3 distinct layers** (**Dura mater, Arachnoid mater, Pia mater**) in **Mammals**.',
            },
            {
              text: '**5. Cranial Nerves (10 Pairs in Anamniotes → 12 Pairs in Amniotes):**',
              subpoints: [
                '**Sensory:** **I Olfactory**, **II Optic**, **VIII Auditory (Vestibulocochlear)**.',
                '**Motor:** **III Oculomotor**, **IV Trochlear**, **VI Abducens**, **XI Spinal Accessory** *(amniotes only)*, **XII Hypoglossal** *(amniotes only)*.',
                '**Mixed:** **V Trigeminal**, **VII Facial**, **IX Glossopharyngeal**, **X Vagus** (longest visceral nerve).',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'u8-brain-comparative',
      title: '2. Comparative Account of Brain Across Vertebrate Classes',
      examTags: ['Long Answer - 15M', 'Diagram Important'],
      summary:
        'Class-by-class structural & functional evolution of Forebrain, Midbrain, and Hindbrain from Fishes to Mammals.',
      pointers: [
        {
          id: 'u8-brain-pisces',
          title: 'Pisces (*Scoliodon* / Bony Fishes)',
          points: [
            {
              text: '**Olfactory Lobes:** **Huge** & connected by long olfactory tracts (smell-dominated **olfactory brain**).',
            },
            {
              text: '**Cerebrum:** Small, smooth, thin-roofed (**pallium** non-nervous; floor has **corpora striata**).',
            },
            {
              text: '**Optic Lobes & Cerebellum:** **Large optic lobes** (vision) and **well-developed cerebellum** (3D swimming balance); restiform bodies prominent.',
            },
          ],
        },
        {
          id: 'u8-brain-amphibia',
          title: 'Amphibia (*Rana* / Frog)',
          points: [
            {
              text: '**Olfactory Lobes:** Medium-sized and **fused** in the midline.',
            },
            {
              text: '**Cerebrum:** Elongated, smooth hemispheres; first appearance of nervous tissue in roof (**archipallium**).',
            },
            {
              text: '**Cerebellum:** **Extremely rudimentary** — reduced to a **mere transverse band** (due to sluggish, simple locomotion).',
            },
          ],
        },
        {
          id: 'u8-brain-reptilia',
          title: 'Reptilia (*Calotes* / Lizard)',
          points: [
            {
              text: '**Cerebrum:** Larger & broader than amphibians; first appearance of **true cerebral cortex (Neopallium)** in traces.',
            },
            {
              text: '**Diencephalon:** Bears well-developed **paraphysis** & **parietal/pineal eye** (*Sphenodon*, lizards).',
            },
            {
              text: '**Cerebellum:** Small, pear-shaped (better than frog, smaller than fishes/birds).',
            },
          ],
        },
        {
          id: 'u8-brain-aves',
          title: 'Aves (*Columba* / Pigeon)',
          points: [
            {
              text: '**Olfactory Lobes:** **Extremely reduced** (very poor sense of smell in most birds).',
            },
            {
              text: '**Cerebrum:** Large, **smooth** (no convolutions), enlarged due to massive **corpora striata** (governs complex **instinctive behavior** like nest-building & migration).',
            },
            {
              text: '**Optic Lobes:** **Exceptionally large** and pushed **ventro-laterally** (sharp aerial vision).',
            },
            {
              text: '**Cerebellum:** **Huge, folded (folia)** with **flocculi** (essential for aerial **flight coordination** & balance).',
            },
          ],
        },
        {
          id: 'u8-brain-mammalia',
          title: 'Mammalia (*Oryctolagus* / Rabbit & Human)',
          points: [
            {
              text: '**Cerebrum (Telencephalization):** Enormously enlarged **Neopallium (Neocortex)** thrown into folds (**gyri**) and grooves (**sulci**) to maximize cortical surface area (intelligence, memory, reasoning).',
              subpoints: [
                '**Four Lobes of Human Cerebrum (`[2M]`):** **Frontal lobe** (motor & reasoning), **Parietal lobe** (touch & spatial sense), **Temporal lobe** (hearing & memory), and **Occipital lobe** (vision).',
              ],
            },
            {
              text: '**Corpus Callosum:** Thick transverse band of nerve fibres connecting the two cerebral hemispheres (**unique to Placental/Eutherian mammals**; absent in Monotremes & Marsupials).',
            },
            {
              text: '**Midbrain:** Optic lobes divided into **4 solid lobes — Corpora Quadrigemina** (superior = visual reflexes, inferior = auditory reflexes), completely covered by cerebrum.',
            },
            {
              text: '**Hindbrain:** **3-lobed Cerebellum** (central vermis + 2 lateral hemispheres) with internal branching white matter (**Arbor vitae** = "Tree of Life"); ventral **Pons Varolii**.',
            },
          ],
        },
      ],
    },
  ],
  comparativeTables: [
    {
      id: 'u8-comp-brain',
      title: 'Comparative Vertebrate Brain Matrix',
      subtitle: 'Regional size & evolutionary landmarks across all 5 classes',
      columns: [
        { key: 'pisces', label: 'Pisces' },
        { key: 'amphibia', label: 'Amphibia' },
        { key: 'reptilia', label: 'Reptilia' },
        { key: 'aves', label: 'Aves' },
        { key: 'mammalia', label: 'Mammalia' },
      ],
      rows: [
        {
          feature: 'Olfactory Lobes',
          values: {
            pisces: '**Huge** (olfactory-dominant)',
            amphibia: 'Moderate, **fused**',
            reptilia: 'Moderate, long-stalked',
            aves: '**Extremely reduced**',
            mammalia: 'Small (large in macrosmatic mammals)',
          },
        },
        {
          feature: 'Cerebral Hemispheres',
          values: {
            pisces: 'Small, smooth; non-nervous pallium',
            amphibia: 'Elongated, smooth; archipallium',
            reptilia: 'Larger; **first traces of Neopallium**',
            aves: 'Large, smooth; huge **corpora striata**',
            mammalia: '**Massive, convoluted (gyri/sulci)** + **Corpus Callosum**',
          },
        },
        {
          feature: 'Optic Lobes (Midbrain)',
          values: {
            pisces: 'Large (**2 hollow** lobes)',
            amphibia: 'Prominent (2 hollow lobes)',
            reptilia: 'Well-developed (2 lobes)',
            aves: '**Huge, laterally displaced**',
            mammalia: '**4 solid Corpora Quadrigemina** (hidden)',
          },
        },
        {
          feature: 'Cerebellum',
          values: {
            pisces: 'Large (3D swimming balance)',
            amphibia: '**Rudimentary transverse band**',
            reptilia: 'Small, pear-shaped',
            aves: '**Huge, convoluted** with flocculi (flight)',
            mammalia: 'Large, 3-lobed (**Arbor vitae**) + **Pons Varolii**',
          },
        },
        {
          feature: 'Cranial Nerves',
          values: {
            pisces: '10 pairs',
            amphibia: '10 pairs',
            reptilia: '12 pairs',
            aves: '12 pairs',
            mammalia: '12 pairs',
          },
        },
      ],
    },
  ],
  mindMaps: [
    {
      id: 'mm-brain-divisions',
      title: 'Subdivisions & Ventricles of the Vertebrate Brain',
      root: {
        id: 'b-root',
        label: 'Vertebrate Brain (Encephalon)',
        note: '10 cranial nerves (Anamniotes) → 12 cranial nerves (Amniotes)',
        children: [
          {
            id: 'b-pros',
            label: '1. Prosencephalon (Forebrain)',
            note: 'Smell, intelligence, homeostasis',
            children: [
              { id: 'b-tel', label: 'Telencephalon', note: 'Olfactory lobes + **Cerebrum** (Ventricles I & II)' },
              { id: 'b-die', label: 'Diencephalon', note: 'Thalamus, Hypothalamus, **Pineal**, **Pituitary** (3rd Ventricle)' },
            ],
          },
          {
            id: 'b-mes',
            label: '2. Mesencephalon (Midbrain)',
            note: 'Vision & auditory reflexes',
            children: [
              { id: 'b-opt', label: 'Optic Lobes / Corpora Quadrigemina', note: '2 hollow (lower) → 4 solid (Mammals); **Iter**' },
            ],
          },
          {
            id: 'b-rho',
            label: '3. Rhombencephalon (Hindbrain)',
            note: 'Equilibrium & autonomic vitals',
            children: [
              { id: 'b-met', label: 'Metencephalon', note: '**Cerebellum** (**Arbor vitae**) + **Pons Varolii**' },
              { id: 'b-mye', label: 'Myelencephalon', note: '**Medulla oblongata** (4th Ventricle)' },
            ],
          },
        ],
      },
    },
  ],
  diagrams: [
    {
      id: 'diag-mammal-brain-sagittal',
      title: 'Sagittal Section of Mammalian Brain (Key Landmarks)',
      tabLabel: 'Mammalian Brain L.S.',
      subtitle: 'Click pins 1–5 to inspect Corpus Callosum, Corpora Quadrigemina, Cerebellum (Arbor vitae), Pituitary & Medulla',
      viewBox: '0 0 800 320',
      svgElements: [
        // Cerebrum (convoluted gyri/sulci dome)
        { tag: 'path', d: 'M 145 170 C 135 72, 275 30, 455 48 C 585 62, 635 128, 595 188 L 210 188 Z', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '3' },
        // Sulci folds on cerebrum
        { tag: 'path', d: 'M 215 92 Q 250 112 280 86 M 325 65 Q 355 96 390 70 M 440 68 Q 475 98 510 78 M 205 135 Q 245 148 275 125 M 515 118 Q 545 140 570 115', fill: 'none', stroke: '#0F766E', strokeWidth: '2', opacity: '0.55', strokeLinecap: 'round' },
        // Corpus Callosum (C-shaped band)
        { tag: 'path', d: 'M 268 142 C 285 104, 445 100, 495 140 C 460 128, 305 128, 268 142 Z', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2.5' },
        // Diencephalon + Pituitary
        { tag: 'ellipse', cx: '380', cy: '165', rx: '48', ry: '26', fill: '#DDD6FE', stroke: '#6D28D9', strokeWidth: '2' },
        { tag: 'path', d: 'M 365 188 L 356 212', stroke: '#6D28D9', strokeWidth: '4' },
        { tag: 'circle', cx: '355', cy: '220', r: '14', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2' },
        // Corpora Quadrigemina
        { tag: 'circle', cx: '455', cy: '165', r: '12', fill: '#EC4899', stroke: '#9D174D', strokeWidth: '2' },
        { tag: 'circle', cx: '475', cy: '175', r: '11', fill: '#EC4899', stroke: '#9D174D', strokeWidth: '2' },
        // Cerebellum (Folia + Arbor vitae)
        { tag: 'ellipse', cx: '555', cy: '215', rx: '56', ry: '42', fill: '#BAE6FD', stroke: '#0369A1', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 522 215 L 584 215 M 550 215 L 538 186 M 550 215 L 572 190 M 550 215 L 564 244 M 538 186 L 525 180 M 572 190 L 588 184', stroke: '#FFFFFF', strokeWidth: '3', strokeLinecap: 'round' },
        // Pons & Medulla
        { tag: 'path', d: 'M 420 206 C 402 216, 405 240, 428 248 L 462 296 L 495 290 L 456 210 Z', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2.5' },
      ],
      hotspots: [
        {
          id: 'mb-callosum',
          x: 380,
          y: 115,
          label: 'Corpus Callosum',
          structure: 'Corpus Callosum (Eutherian Hallmark)',
          functionText: 'Thick transverse commissure of myelinated fibres uniting the **left and right cerebral hemispheres**.',
          examRelevance: 'Present **only in Placental (Eutherian) mammals**.',
        },
        {
          id: 'mb-pituitary',
          x: 355,
          y: 220,
          label: 'Pituitary Gland',
          structure: 'Hypothalamus & Pituitary (Hypophysis)',
          functionText: 'Master endocrine gland suspended from diencephalon floor via **infundibulum**.',
          examRelevance: 'Controls growth, thyroid, and reproduction.',
        },
        {
          id: 'mb-quadrigemina',
          x: 465,
          y: 170,
          label: 'Corpora Quadrigemina',
          structure: '4 Solid Corpora Quadrigemina (Midbrain)',
          functionText: 'Superior colliculi mediate **visual reflexes**; inferior colliculi mediate **auditory reflexes**.',
          examRelevance: 'Replaces 2 hollow optic lobes of lower vertebrates.',
        },
        {
          id: 'mb-cerebellum',
          x: 555,
          y: 215,
          label: 'Arbor Vitae',
          structure: 'Cerebellum with Arbor Vitae ("Tree of Life")',
          functionText: 'Branched white matter core surrounded by folded grey cortex (**folia**); coordinates **posture & fine motor balance**.',
          examRelevance: 'Classic sagittal-section exam diagram.',
        },
        {
          id: 'mb-medulla',
          x: 455,
          y: 260,
          label: 'Pons & Medulla',
          structure: 'Pons Varolii & Medulla Oblongata',
          functionText: '**Pons** relays signals between cerebrum & cerebellum (mammals); **Medulla** controls **heartbeat, respiration & swallowing**.',
          examRelevance: 'Encloses **4th ventricle**.',
        },
      ],
    },
    {
      id: 'diag-brain-ventricles',
      title: 'Ventricular System of the Vertebrate Brain (Cavities & CSF Flow)',
      tabLabel: 'Brain Ventricles',
      subtitle: 'Click pins 1–4 to inspect Lateral Ventricles (I & II), 3rd Ventricle, Iter, and 4th Ventricle',
      viewBox: '0 0 800 250',
      svgElements: [
        // Lateral ventricles (I & II)
        { tag: 'ellipse', cx: '200', cy: '95', rx: '65', ry: '34', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '200', cy: '155', rx: '65', ry: '34', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2.5' },
        // Foramen of Monro -> 3rd Ventricle
        { tag: 'line', x1: '265', y1: '105', x2: '355', y2: '125', stroke: '#0284C7', strokeWidth: '6' },
        { tag: 'line', x1: '265', y1: '145', x2: '355', y2: '125', stroke: '#0284C7', strokeWidth: '6' },
        { tag: 'ellipse', cx: '390', cy: '125', rx: '40', ry: '28', fill: '#DDD6FE', stroke: '#6D28D9', strokeWidth: '2.5' },
        // Iter (Aqueduct of Sylvius)
        { tag: 'rect', x: '430', y: '117', width: '130', height: '16', rx: '5', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2.5' },
        // 4th Ventricle
        { tag: 'polygon', points: '560,125 635,85 685,125 635,165', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2.5' },
        // Central canal of spinal cord
        { tag: 'line', x1: '685', y1: '125', x2: '760', y2: '125', stroke: '#64748B', strokeWidth: '6' },
      ],
      hotspots: [
        {
          id: 'bv-lateral',
          x: 200,
          y: 125,
          label: 'Ventricles I & II',
          structure: 'Lateral Ventricles (Paracoels / I & II)',
          functionText: 'Paired cavities inside the **cerebral hemispheres**; communicate with 3rd ventricle via **Foramina of Monro**.',
          examRelevance: 'Contain **anterior choroid plexus** secreting CSF.',
        },
        {
          id: 'bv-third',
          x: 390,
          y: 125,
          label: '3rd Ventricle',
          structure: 'Third Ventricle (Diocoel)',
          functionText: 'Narrow vertical cavity of the **diencephalon**; extends ventrally into the infundibulum.',
          examRelevance: 'Lies between right & left thalami.',
        },
        {
          id: 'bv-iter',
          x: 495,
          y: 125,
          label: 'Iter (Aqueduct)',
          structure: 'Iter / Cerebral Aqueduct of Sylvius',
          functionText: 'Narrow canal through **midbrain** connecting 3rd and 4th ventricles (expands into **optocoel** in lower vertebrates).',
          examRelevance: 'Important 2M/5M exam term.',
        },
        {
          id: 'bv-fourth',
          x: 635,
          y: 125,
          label: '4th Ventricle',
          structure: 'Fourth Ventricle (Metacoel)',
          functionText: 'Diamond-shaped cavity of **medulla oblongata**; contains **posterior choroid plexus** and continues into **spinal central canal**.',
          examRelevance: 'CSF exits to subarachnoid space.',
        },
      ],
    },
  ],
  walkthroughs: [
    {
      id: 'wt-brain-trends',
      title: 'Step-by-Step: Evolutionary Trends in the Vertebrate Brain',
      subtitle: 'From olfactory-dominated fish brain to neocortical telencephalization in mammals',
      steps: [
        {
          shortLabel: 'Pisces (Olfactory)',
          title: 'Olfactory Dominance & Swimming Balance',
          badge: 'Anamniote · 10 Cranial Nerves',
          visualNote: '**Olfactory lobes** and **cerebellum** dominate; cerebrum is small with non-nervous pallium.',
          points: ['Brain functions primarily via **olfactory & optic reflexes** in aquatic 3D space.'],
        },
        {
          shortLabel: 'Amphibia–Reptilia',
          title: 'Emergence of Archipallium → Neopallium',
          badge: 'Transition to Land',
          visualNote: 'In **Reptiles**, **true cerebral cortex (Neopallium)** appears for the first time; **12 cranial nerves** appear in amniotes.',
          points: ['Frog has a **rudimentary transverse cerebellum**; reptiles gain a pear-shaped cerebellum.'],
        },
        {
          shortLabel: 'Aves (Striatal)',
          title: 'Hypertrophy of Corpora Striata & Flight Cerebellum',
          badge: 'Instinct & Aerial Vision',
          visualNote: 'Avian cerebrum is large & smooth (**corpora striata**), **optic lobes** are huge & lateral, and **cerebellum** is massively folded for flight.',
          points: ['**Olfactory lobes** are extremely reduced in most birds.'],
        },
        {
          shortLabel: 'Mammalia (Neocortical)',
          title: 'Telencephalization & Corpus Callosum',
          badge: 'Intelligence & Reasoning',
          visualNote: '**Neopallium** expands enormously into convoluted **gyri & sulci**, linked by **Corpus Callosum**; midbrain forms **4 Corpora Quadrigemina**.',
          points: ['**Pons Varolii** and **Arbor vitae** refine complex motor learning.'],
        },
      ],
    },
  ],
  simulations: [
    {
      id: 'sim-brain-enceph',
      title: 'Vertebrate Brain Stimulus & Encephalization Lab',
      description: 'Select a sensory or cognitive stimulus to see which brain region dominates and which vertebrate class is most specialized.',
      type: 'brain-encephalization',
    },
  ],
  mnemonics: [
    {
      id: 'mn-u8-vesicles',
      title: 'Brain Subdivisions (3 Primary → 5 Secondary)',
      trick: '**P**rosencephalon = **T**el + **D**i; **M**esencephalon = **M**id; **R**hombencephalon = **M**et + **M**yel (**T**om **D**rinks **M**ilk **M**orning **M**idnight)',
      explanation: 'Recall the 5 secondary brain vesicles in anterior-to-posterior order:',
      breakdown: [
        { key: 'Telencephalon', value: 'Olfactory lobes + **Cerebrum** (Ventricles I & II)' },
        { key: 'Diencephalon', value: 'Thalamus + Hypothalamus + Pineal (3rd Ventricle)' },
        { key: 'Mesencephalon', value: '**Optic lobes / Corpora quadrigemina** (Iter)' },
        { key: 'Metencephalon', value: '**Cerebellum** + Pons Varolii' },
        { key: 'Myelencephalon', value: '**Medulla oblongata** (4th Ventricle)' },
      ],
    },
    {
      id: 'mn-u8-trends',
      title: 'Class-Wise Brain Signature',
      trick: '**F**ish = **S**mell, **F**rog = **F**lat Cerebellum, **R**eptile = **N**eopallium begins, **B**ird = **S**triata + **C**erebellum, **M**ammal = **C**ortex + **C**allosum',
      explanation: 'One-line exam clincher for each vertebrate class:',
      breakdown: [
        { key: 'Pisces', value: 'Huge **olfactory lobes** + large cerebellum' },
        { key: 'Amphibia', value: '**Rudimentary transverse** cerebellum' },
        { key: 'Reptilia', value: 'First **neopallium** + parietal eye' },
        { key: 'Aves', value: 'Tiny olfactory + **corpora striata** + **lateral optic lobes**' },
        { key: 'Mammalia', value: '**Gyri/sulci**, **Corpus callosum**, **Corpora quadrigemina**, **Arbor vitae**' },
      ],
    },
  ],
  flashcards: [
    {
      id: 'u8-fc1',
      tag: 'Mammalia',
      question: 'What is the Corpus Callosum, and in which mammals is it absent?',
      answer: 'A thick transverse commissure connecting the two cerebral hemispheres; present in **Eutherians (placental mammals)** and **absent in Prototheria & Metatheria**.',
    },
    {
      id: 'u8-fc2',
      tag: 'Midbrain',
      question: 'How do the optic lobes of Mammals differ from those of Birds and Reptiles?',
      answer: 'Mammals have **4 solid lobes (Corpora Quadrigemina)** covered by the cerebrum, whereas birds/reptiles have **2 hollow optic lobes (corpora bigemina)**.',
    },
    {
      id: 'u8-fc3',
      tag: 'Amphibia',
      question: 'Why is the cerebellum of a Frog (*Rana*) reduced to a mere transverse band?',
      answer: 'Due to simple, sluggish terrestrial/aquatic locomotion requiring minimal complex muscular coordination.',
    },
    {
      id: 'u8-fc4',
      tag: 'Aves',
      question: 'Why is the avian cerebrum large yet smooth (unconvoluted)?',
      answer: 'Its enlargement is due to hypertrophied **corpora striata** (instinctive behavior) rather than folded cerebral cortex (neopallium).',
    },
    {
      id: 'u8-fc5',
      tag: 'Cranial Nerves',
      question: 'Which two cranial nerves are added in Amniotes (12 pairs) compared to Anamniotes (10 pairs)?',
      answer: '**XI (Spinal Accessory)** and **XII (Hypoglossal)** nerves.',
    },
  ],
};

export default unit8;
