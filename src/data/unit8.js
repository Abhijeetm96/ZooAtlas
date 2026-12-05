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
          title: 'Primary & Secondary Brain Vesicles',
          points: [
            {
              text: '**1. Forebrain (Prosencephalon):** Divides into:',
              subpoints: [
                '**Telencephalon:** **Olfactory lobes** (rhinencephalon) + **Cerebral hemispheres** (cerebrum, containing **lateral ventricles I & II**).',
                '**Diencephalon (Thalamencephalon):** Epithalamus (**pineal body**), Thalamus, Hypothalamus (**infundibulum + pituitary**); encloses **3rd ventricle (diocoel)**.',
              ],
            },
            {
              text: '**2. Midbrain (Mesencephalon):** Dorsal **Optic lobes** (**corpora bigemina** in lower vertebrates; **4 corpora quadrigemina** in mammals) + ventral **Crura cerebri**; encloses **Iter / Cerebral aqueduct of Sylvius**.',
            },
            {
              text: '**3. Hindbrain (Rhombencephalon):** Divides into:',
              subpoints: [
                '**Metencephalon:** Dorsal **Cerebellum** (coordination & equilibrium) + ventral **Pons Varolii** (mammals only).',
                '**Myelencephalon:** **Medulla oblongata** (vital autonomic centres); encloses **4th ventricle (metacoel)**.',
              ],
            },
            {
              text: '**Cranial Nerves:** **10 pairs** in **Anamniotes** (Pisces & Amphibia); **12 pairs** in **Amniotes** (Reptilia, Aves & Mammalia — adds XI Spinal Accessory & XII Hypoglossal).',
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
