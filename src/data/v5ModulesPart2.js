// Zoology Atlas V5 — Pedagogical Enrichment Modules (Units V–VIII)

export const V5_MODULES_PART2 = {
  // ══════════════════════════════════════════════════════════════
  // UNIT V: Digestive System
  // ══════════════════════════════════════════════════════════════
  'u5-alimentary': {
    learningObjectives: [
      'Compare regional specializations of the vertebrate alimentary canal (oesophagus, stomach, spiral valve, caeca, cloaca).',
      'Explain how herbivore ruminant stomachs and avian crop/proventriculus/gizzard adapt to diet.',
    ],
    prerequisites: [
      'Basic gut tube regions (foregut, midgut, hindgut) and digestive enzyme classes.',
    ],
    inSimpleTerms:
      'Every vertebrate gut is a variation on one tube modified for its menu: sharks pack extra surface area into a spiral staircase inside the intestine, birds store seeds in a crop and grind them in a muscular gizzard, and cows run a four-chambered fermentation vat to digest grass.',
    technicalDefinition:
      'The vertebrate alimentary canal comprises buccopharyngeal cavity, oesophagus, stomach (absent in agnathans, chimaeras, lungfishes), small and large intestines, and cloaca (or separate anus in eutherian mammals), specialized for mechanical, chemical, and microbial digestion.',
    structureFunctionTable: [
      { structure: 'Spiral Valve (Typhlosole)', location: 'Chondrichthyes, Dipnoi, Cyclostomes', function: 'Helical mucosal fold slowing chyme and increasing absorptive area' },
      { structure: 'Crop, Proventriculus & Gizzard', location: 'Avian foregut/stomach', function: 'Storage/softening (crop), enzymatic secretion (proventriculus), mechanical grinding (gizzard)' },
      { structure: 'Ruminant Stomach (4 chambers)', location: 'Artiodactyls (Bos, Ovis)', function: 'Microbial cellulose fermentation (rumen, reticulum, omasum) + true acid digestion (abomasum)' },
      { structure: 'Pyloric Caeca', location: 'Teleosts', function: 'Blind finger-like pouches increasing digestive & absorptive surface area' },
    ],
    commonMistakes: [
      'Calling the entire four-chambered ruminant stomach "four true stomachs"—only the abomasum is glandular/acidic; rumen, reticulum, and omasum are oesophageal/non-glandular fermentation chambers.',
    ],
    quickRecall: [
      { q: 'Which chamber of the ruminant stomach is the true enzymatic stomach?', a: 'The fourth chamber, the abomasum.' },
      { q: 'Which vertebrates lack a true stomach?', a: 'Cyclostomes, holocephalans (chimaeras), lungfishes, and some teleosts (e.g., carps).' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Define peristalsis.',
        answer: 'A coordinated wave of smooth-muscle contraction that propels contents forward along the alimentary canal (distinct from local mixing by segmentation).',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Distinguish the spiral valve and pyloric caeca.',
        answer: 'A spiral valve is an internal helical fold inside the intestine (as in the dogfish Scoliodon). Pyloric caeca are external blind pouches near the stomach–intestinal junction (as in many stomach-bearing teleosts).',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Name the glandular and muscular parts of the avian stomach.',
        answer: 'The proventriculus is the glandular part (secreting acid and protease precursors); the ventriculus or gizzard (lined with koilin) is the muscular grinding part.',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Name the four cattle stomach compartments.',
        answer: 'Rumen, reticulum, omasum, and abomasum, with the abomasum serving as the sole glandular compartment.',
      },
      {
        marks: '4M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Describe the tunics of the alimentary wall.',
        answer: 'From the lumen outward (Mu–Sub–Mus–Sur): (1) Mucosa (epithelium, lamina propria, muscularis mucosae); (2) Submucosa (connective tissue, blood/lymph vessels, submucosal plexus); (3) Muscularis externa (inner circular & outer longitudinal smooth muscle with myenteric plexus between); (4) Outer serosa (mesothelium) or adventitia.',
      },
      {
        marks: '4M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Compare the crop, proventriculus and gizzard.',
        answer: 'In birds such as a chicken: the crop (oesophageal enlargement) holds and softens contents; the glandular proventriculus produces gastric acid and protease precursors; the muscular gizzard grinds food against a tough koilin lining with grit before digesta enters the duodenal loop.',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Describe the structure and function of the ruminant stomach.',
        answer: 'Ruminants possess a four-chambered stomach: (1) Rumen (paunch): largest fermentation vat hosting cellulolytic bacteria and ciliates that produce volatile fatty acids (acetate, propionate, butyrate); (2) Reticulum (honeycomb): mixes, sorts, and returns regurgitated cuds for re-chewing; (3) Omasum (psalterium): book-like laminae handle fluid and solute absorption; (4) Abomasum (rennet): true glandular stomach secreting HCl and enzymes.',
      },
      {
        marks: '8M',
        sourceLabel: 'Original Unit V Question',
        question: 'Describe the ruminant stomach and explain rumination. Add a labelled diagram.',
        answer: 'Organisation: Cattle have one stomach with three non-glandular forestomach compartments (rumen, reticulum, omasum) and a glandular abomasum. Rumen: hosts microbes that ferment plant cellulose/carbohydrates; papillae absorb SCFAs. Reticulum & cud: honeycomb wall mixes and sorts with the rumen (reticulorumen); during rumination, coarse cud returns to the mouth, is rechewed, resalivated, and reswallowed. Omasum: book-like laminae handle fluid/solutes. Abomasum: secretes acid and enzymes before digesta enters the small intestine.',
      },
    ],
    advancedNotes:
      'Foregut fermenters (ruminants) detoxify plant secondary metabolites prior to intestinal absorption, whereas hindgut fermenters (equids, lagomorphs) rely on an enlarged caecum/colon and caecotrophy (second pass of soft caecotrophs in rabbits).',
    referenceIds: ['u5-r1', 'u5-r2', 'u5-r3', 'u5-r4', 'u5-r5', 'u5-r6', 'u5-r7', 'u5-r8', 'u5-r9', 'u5-r10', 'u5-r11'],
  },

  'u5-glands-dentition': {
    learningObjectives: [
      'Compare oral, salivary, gastric, hepatic, and pancreatic glands across vertebrate classes.',
      'Differentiate acrodont, pleurodont, thecodont, homodont, heterodont, polyphyodont, diphyodont, and monophyodont dentition.',
    ],
    prerequisites: [
      'Alimentary canal regions and basic tooth tissue layers (enamel, dentine, cementum).',
    ],
    inSimpleTerms:
      'Digestive glands evolved from simple mucus cells in fish mouths to specialized salivary glands (including venom glands in snakes!), a massive bile-producing liver, and a dual endocrine-exocrine pancreas. Teeth similarly shifted from endless simple cones in fishes to socketed, multi-tasking mammalian teeth.',
    technicalDefinition:
      'Vertebrate digestive glands include buccal/salivary glands (absent in most fishes, specialized as parotid/submandibular/sublingual in mammals and Duvernoy/venom glands in snakes), liver with gallbladder, and pancreas (exocrine acini + endocrine islets).',
    structureFunctionTable: [
      { structure: 'Acrodont', location: 'Teleosts, Sphenodon, Agamids', function: 'Teeth fused to crest of jawbone; weak attachment' },
      { structure: 'Pleurodont', location: 'Lizards, snakes, urodeles', function: 'Teeth attached to inner shelf of jawbone' },
      { structure: 'Thecodont', location: 'Crocodilians, Mammals', function: 'Teeth rooted in deep bony alveolar sockets' },
      { structure: 'Liver & Pancreas', location: 'Foregut–midgut junction', function: 'Bile emulsification + amylase/lipase/protease & insulin/glucagon secretion' },
    ],
    commonMistakes: [
      'Assuming all reptiles have acrodont teeth—crocodilians have true thecodont teeth in sockets, and most lizards/snakes are pleurodont.',
    ],
    quickRecall: [
      { q: 'Which gland in snakes is modified into the venom gland?', a: 'Superior labial / parotid-homologous oral gland.' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'Original Unit V Practice',
        question: 'State two functions of pancreatic juice.',
        answer: 'Bicarbonate neutralises acidic gastric chyme in the duodenum, and pancreatic enzymes/zymogens (amylase, lipase, trypsinogen, nucleases) break down food macromolecules.',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Distinguish thecodont and pleurodont teeth.',
        answer: 'Thecodont teeth are lodged in bony alveolar sockets (mammals, crocodilians). Pleurodont teeth attach along the inner face of the outer jaw wall (many lizards).',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Write the permanent human dental formula.',
        answer: '2.1.2.3 / 2.1.2.3 in I–C–P–M order. Two times (8 + 8) gives 32 teeth (including all four third molars).',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit V Practice',
        question: 'What are carnassials?',
        answer: 'A specialised shearing pair in typical carnivorans comprising the fourth upper premolar (P4) and first lower molar (M1).',
      },
      {
        marks: '4M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Explain the digestive roles of liver and pancreas.',
        answer: 'The liver produces bile (bile salts aid lipid emulsification and mixed micelle formation; a gallbladder stores and concentrates bile when present). The pancreas delivers digestive enzymes/proenzymes (activated via brush-border enteropeptidase) plus bicarbonate to buffer gastric acid into the duodenum, while endocrine islets release insulin/glucagon into blood.',
      },
      {
        marks: '4M',
        sourceLabel: 'Original Unit V Practice',
        question: 'Explain three tooth implantation types.',
        answer: 'Acrodont teeth sit on the jaw crest (many chameleons); pleurodont teeth lie against the inner side of the outer jaw wall (many lizards); thecodont teeth sit inside bony sockets anchored by periodontal ligaments (crocodilians and mammals).',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Compare tooth attachment types (Acrodont, Pleurodont, Thecodont) with examples.',
        answer: 'Acrodont teeth sit fused to the biting edge of the jaw without sockets (e.g., many teleosts, Sphenodon, chameleons). Pleurodont teeth attach along the inner lingual wall of the jawbone (e.g., Hemidactylus, snakes). Thecodont teeth sit in deep bony alveoli (sockets) anchored by periodontal ligaments (e.g., Crocodylus, mammals).',
      },
    ],
    advancedNotes:
      'Enamel is ectodermal (ameloblasts), whereas dentine and cementum are neural-crest/ectomesenchymal (odontoblasts), reflecting the ancient placoid-scale origin of vertebrate teeth.',
    referenceIds: ['u5-r1', 'u5-r12', 'u5-r13', 'u5-r14', 'u5-r15', 'u5-r16', 'u5-r17', 'u5-r18', 'u3-r1'],
  },

  // ══════════════════════════════════════════════════════════════
  // UNIT VI: Respiratory System
  // ══════════════════════════════════════════════════════════════
  'u6-comp-resp': {
    learningObjectives: [
      'Distinguish external/internal respiratory gas exchange from intracellular cellular respiration.',
      'Explain counter-current exchange in teleost gills, buccal-pump vs. aspiration ventilation, and unidirectional parabronchial airflow in birds.',
    ],
    prerequisites: [
      'Fick’s law of diffusion (surface area, thickness, partial pressure gradient).',
    ],
    inSimpleTerms:
      'Breathing organs work by maximizing thin, moist surface area for oxygen and carbon dioxide diffusion (external respiration)—not to be confused with cellular respiration inside mitochondria! Fishes use counter-current gills, frogs push air with throat pumps across skin and simple lungs, and birds use a two-breath cycle with air sacs so fresh air flows one-way through rigid lungs.',
    technicalDefinition:
      'Vertebrate external respiration utilizes cutaneous, branchial (gill lamellae with counter-current blood-water flow), or pulmonary gas-exchange surfaces (faveolar/septate lungs in amphibians/reptiles, unidirectional parabronchial lungs with air sacs in birds, and tidal alveolar lungs with muscular diaphragm in mammals).',
    structureFunctionTable: [
      { structure: 'Cutaneous Respiration', location: 'Amphibians, eels, softshell turtles', function: 'Thin vascularized moist skin supporting O2 uptake & CO2 elimination' },
      { structure: 'Branchial Secondary Lamellae', location: 'Fish gill filaments', function: 'Counter-current exchange extracting >80% dissolved O2' },
      { structure: 'Avian Parabronchi & Air Sacs', location: 'Aves thorax/abdomen', function: 'Two-cycle unidirectional airflow with cross-current gas exchange' },
      { structure: 'Mammalian Alveoli & Diaphragm', location: 'Mammalia thorax', function: 'Negative-pressure tidal ventilation across vast alveolar surface' },
    ],
    commonMistakes: [
      'Confusing organismal respiration (ventilation + gas exchange across gills/lungs/skin) with cellular respiration (mitochondrial ATP synthesis).',
      'Thinking avian air sacs themselves perform gas exchange—air sacs act as avascular bellows; gas exchange occurs strictly in the rigid parabronchial lungs.',
    ],
    quickRecall: [
      { q: 'How many breaths (inhalation-exhalation cycles) does one bolus of air take to pass completely through an avian respiratory system?', a: 'Two complete cycles (4 steps: Inhale 1 -> Posterior sacs -> Exhale 1 -> Parabronchi -> Inhale 2 -> Anterior sacs -> Exhale 2 -> Out).' },
    ],
    workedExamAnswers: [
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Explain counter-current exchange in teleost gills.',
        answer: 'In teleost secondary gill lamellae, water flows anteriorly-to-posteriorly over the lamellar surface while deoxygenated blood flows posteriorly-to-anteriorly inside the lamellar capillaries. Because water and blood move in opposite directions, a positive partial-pressure gradient for O2 is maintained along the entire capillary length, allowing arterial blood to approach the PO2 of incoming water and achieving >80% O2 extraction.',
      },
    ],
    advancedNotes:
      'Maina (2006) emphasizes that avian cross-current gas exchange (blood capillaries crossing parabronchial air capillaries at ~90°) outperforms mammalian alveolar pools at high altitude (e.g., Bar-headed Geese crossing the Himalayas).',
    referenceIds: ['u6-r1', 'u6-r2'],
  },

  'u6-accessory-fish': {
    learningObjectives: [
      'Classify accessory air-breathing organs in Indian freshwater fishes (Anabas, Clarias, Heteropneustes, Channa, Boleophthalmus).',
      'Compare physostomous and physoclistous swim bladders and their evolutionary homology with tetrapod lungs.',
    ],
    prerequisites: [
      'Standard branchial gill structure and aquatic hypoxia in tropical swamps.',
    ],
    inSimpleTerms:
      'Fishes living in muddy, oxygen-poor tropical ponds evolved clever "snorkel" organs from mouth skin, throat pouches, or gut walls—like the labyrinth organ in Climbing Perch (Anabas) or tree-like gill fans in Walking Catfish (Clarias)—to gulp air directly.',
    technicalDefinition:
      'Accessory respiratory organs in fishes are vascularized buccopharyngeal, opercular, branchial, or gastrointestinal modifications enabling aerial O2 uptake in hypoxic habitats; swim bladders (physostomous with pneumatic duct vs. physoclistous with gas gland and oval) are homologous to lungs as foregut outpocketings.',
    structureFunctionTable: [
      { structure: 'Labyrinthine Organ', location: 'Suprabranchial cavity of Anabas', function: 'Concentric rosette-like vascular bony plates for air breathing' },
      { structure: 'Arborescent (Dendritic) Organ', location: 'Gill arches II & IV of Clarias batrachus', function: 'Tree-like vascular tufts inside suprabranchial chambers' },
      { structure: 'Tubular Air Sac', location: 'Post-branchial myotomes of Heteropneustes', function: 'Paired vascularized sacs extending into trunk musculature' },
      { structure: 'Physostomous vs. Physoclistous Swim Bladder', location: 'Dorsal coelom of Osteichthyes', function: 'Hydrostatic buoyancy (with pneumatic duct vs. rete mirabile gas gland)' },
    ],
    commonMistakes: [
      'Assuming all swim bladders evolved into lungs—phylogenetically, paired ventral lungs arose in basal osteichthyans and were later modified into dorsal buoyancy swim bladders in actinopterygians.',
    ],
    quickRecall: [
      { q: 'Which Indian catfish has long tubular air sacs extending back into the trunk muscles?', a: 'Heteropneustes fossilis (Singhi).' },
    ],
    workedExamAnswers: [
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Describe three accessory respiratory organs in Indian fishes with examples.',
        answer: '1. Labyrinthine organ (Anabas testudineus): Concentric folded bony plates covered by vascular epithelium inside suprabranchial chambers. 2. Arborescent organs (Clarias batrachus): Branched, tree-like vascular outgrowths on the 2nd and 4th gill arches. 3. Tubular pneumatic sacs (Heteropneustes fossilis): Paired cylindrical sacs extending from the gill chamber posteriorly into trunk musculature.',
      },
    ],
    advancedNotes:
      'Even in air-breathing fishes, most CO2 elimination still occurs across the gills or skin because CO2 is ~25× more soluble in water than O2.',
    referenceIds: ['u6-r2', 'u3-r1'],
  },

  // ══════════════════════════════════════════════════════════════
  // UNIT VII: Circulatory & Urinogenital Systems
  // ══════════════════════════════════════════════════════════════
  'u7-circulatory': {
    learningObjectives: [
      'Trace heart evolution from single-circuit 2-chambered (Pisces) to transitional 3-chambered (Amphibia, Reptilia) and complete 4-chambered double-circuit (Crocodilia, Aves, Mammalia).',
      'Note the physiological separation of oxygenated and deoxygenated blood in the undivided amphibian ventricle.',
      'Follow the fate of aortic arches I–VI and compare hepatic vs. renal portal systems.',
    ],
    prerequisites: [
      'Pharyngeal arches and basic systemic vs. pulmonary circulation.',
    ],
    inSimpleTerms:
      'Vertebrate hearts evolved from a single in-line pump in fishes to a double pump in birds and mammals so oxygenated blood from lungs doesn’t mix with body blood. Even in a frog’s single ventricle, spongy ridges and a spiral valve keep the two bloodstreams remarkably separate!',
    technicalDefinition:
      'Vertebrate cardiovascular evolution transitions from single-circulation branchial hearts (sinus venosus, atrium, ventricle, conus/bulbus arteriosus) to septated pulmonary-systemic double circulation, accompanied by remodeling of the six embryonic aortic arches (I–VI) and reduction of the renal portal system in mammals.',
    structureFunctionTable: [
      { structure: 'Pisces Heart (2-chambered)', location: 'Pericardial cavity', function: 'Single venous circuit pumping deoxygenated blood to gills' },
      { structure: 'Amphibian Heart (3-chambered + Spiral Valve)', location: '2 atria, 1 trabeculated ventricle', function: 'Ventricular trabeculae & conus spiral valve minimize mixing of pulmocutaneous & systemic streams' },
      { structure: 'Crocodilian Heart (4-chambered + Foramen of Panizza)', location: 'Complete ventricular septum', function: 'Allows right-to-left pulmonary bypass during diving' },
      { structure: 'Aortic Arches III, IV, VI', location: 'Embryonic pharynx -> thorax', function: 'Carotid (III), Systemic (IV: right in birds, left in mammals), Pulmocutaneous/Pulmonary (VI)' },
      { structure: 'Hepatic & Renal Portal Systems', location: 'Gut->Liver; Tail/Hindlimbs->Kidneys', function: 'Hepatic portal universal; renal portal reduced in birds, absent in adult mammals' },
    ],
    commonMistakes: [
      'Claiming blood mixes completely in the amphibian ventricle—spongy trabeculae, timing of atrial contraction, and the spiral valve in the conus arteriosus maintain functional separation (Burggren, 1988).',
      'Reversing systemic arch persistence: Birds retain the RIGHT 4th aortic arch; Mammals retain the LEFT 4th aortic arch.',
    ],
    quickRecall: [
      { q: 'Which embryonic aortic arch forms the carotid arch?', a: 'Aortic Arch III.' },
      { q: 'Which portal system is lost in adult mammals?', a: 'The renal portal system (hepatic portal system is retained).' },
    ],
    workedExamAnswers: [
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Trace the fate of Aortic Arches III, IV, V, and VI in mammals.',
        answer: 'Arch I & II degenerate early; Arch III forms the common and internal carotid arteries; Arch IV is asymmetric—the LEFT 4th arch forms the single systemic aortic arch, while the right 4th forms the right subclavian base; Arch V disappears; Arch VI forms the pulmonary arteries (and its left dorsal connection, the ductus arteriosus, closes at birth into the ligamentum arteriosum).',
      },
    ],
    advancedNotes:
      'In fishes and amphibians, the renal portal vein delivers venous blood from the tail/hindlimbs to peritubular capillaries around kidney tubules, supporting tubular secretion during low glomerular filtration.',
    referenceIds: ['u7-r1', 'u7-r2'],
  },

  'u7-urinogenital': {
    learningObjectives: [
      'Trace the tripartite vertebrate kidney succession (archinephros -> pronephros -> mesonephros/opisthonephros -> metanephros).',
      'Compare Müllerian (oviduct) and Wolffian (vas deferens / ureter) duct fates in male and female anamniotes vs. amniotes.',
      'Classify mammalian uteri (duplex, bipartite, bicornuate, simplex) with examples.',
    ],
    prerequisites: [
      'Intermediate mesoderm (nephrotome) and basic nephron structure.',
    ],
    inSimpleTerms:
      'Vertebrates build up to three sets of kidneys from front to back during development: a larval head kidney (pronephros), a trunk kidney used by adult fishes and frogs (mesonephros/opisthonephros), and a compact pelvic kidney in reptiles, birds, and mammals (metanephros) that frees the old kidney duct to carry sperm.',
    technicalDefinition:
      'Vertebrate kidneys differentiate antero-posteriorly from the nephrogenic ridge as pronephros (functional in embryos/hagfishes), mesonephros/opisthonephros (adult anamniotes), and metanephros (adult amniotes drained by a new metanephric ureter), closely integrated with Wolffian (mesonephric) and Müllerian (paramesonephric) reproductive ducts.',
    structureFunctionTable: [
      { structure: 'Pronephros', location: 'Anterior trunk (larval fishes/amphibians)', function: 'Ciliated nephrostomes; transient head kidney' },
      { structure: 'Opisthonephros (Mesonephros)', location: 'Mid/posterior trunk (adult Pisces, Amphibia)', function: 'Drained by Wolffian duct (shared urinary + sperm duct in male anamniotes)' },
      { structure: 'Metanephros', location: 'Posterior pelvic region (Amniotes)', function: 'High-density nephrons drained by metanephric ureter; water conservation' },
      { structure: 'Duplex -> Simplex Uteri', location: 'Eutherian female tract', function: 'Progressive fusion of paired Müllerian ducts from rabbit/rodent (duplex) to human (simplex)' },
    ],
    commonMistakes: [
      'Assuming adult fishes and frogs have a purely embryonic "mesonephros"—anatomists term the extended adult anamniote kidney an opisthonephros.',
    ],
    quickRecall: [
      { q: 'Which type of uterus is found in humans and higher primates?', a: 'Simplex uterus (completely fused uterine body, single cervix).' },
      { q: 'Which duct becomes the vas deferens in male amniotes?', a: 'The Wolffian (mesonephric) duct.' },
    ],
    workedExamAnswers: [
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Classify mammalian uteri based on the degree of fusion of Müllerian ducts.',
        answer: '1. Duplex: Two completely separate uteri opening via two cervices into vagina (e.g., Rattus, Oryctolagus). 2. Bipartite: Two uterine horns fused only near the single cervix with an internal septum (e.g., carnivores, pigs). 3. Bicornuate: Lower uterine body fused, upper horns separate (e.g., ruminants, horses). 4. Simplex: Complete fusion into one median uterus without horns (e.g., Homo sapiens, apes).',
      },
    ],
    advancedNotes:
      'In male amniotes, freeing the Wolffian duct exclusively for sperm transport became possible only after the metanephric bud formed a dedicated ureter.',
    referenceIds: ['u7-r2', 'u4-r1'],
  },

  // ══════════════════════════════════════════════════════════════
  // UNIT VIII: Nervous System
  // ══════════════════════════════════════════════════════════════
  'u8-brain-plan': {
    learningObjectives: [
      'Map the 3 primary embryonic brain vesicles (prosencephalon, mesencephalon, rhombencephalon) to the 5 secondary vesicles (telencephalon, diencephalon, mesencephalon, metencephalon, myelencephalon) and their ventricles.',
      'Summarize the 12 cranial nerves (I–XII) and their anamniote (10) vs. amniote (12) distribution.',
    ],
    prerequisites: [
      'Dorsal hollow nerve cord and neurulation.',
    ],
    inSimpleTerms:
      'Every vertebrate brain starts as three simple swellings at the front of the spinal cord—forebrain, midbrain, and hindbrain—that split into five regions with fluid-filled spaces inside. Fishes and amphibians have 10 pairs of cranial nerves, while reptiles, birds, and mammals add two more (XI and XII).',
    technicalDefinition:
      'The vertebrate encephalon differentiates from three primary vesicles—prosencephalon, mesencephalon, and rhombencephalon—into five secondary vesicles (telencephalon, diencephalon, mesencephalon, metencephalon, myelencephalon) enclosing ventricles I–IV connected by the cerebral aqueduct of Sylvius.',
    structureFunctionTable: [
      { structure: 'Telencephalon (from Prosencephalon)', location: 'Cerebral hemispheres, olfactory bulbs', function: 'Ventricles I & II (lateral); olfaction, memory, executive pallium' },
      { structure: 'Diencephalon (from Prosencephalon)', location: 'Epithalamus, Thalamus, Hypothalamus', function: 'Ventricle III; sensory relay, homeostasis, pineal & pituitary integration' },
      { structure: 'Mesencephalon', location: 'Optic lobes / Corpora quadrigemina', function: 'Cerebral aqueduct (iter); visual & auditory reflex processing' },
      { structure: 'Metencephalon (from Rhombencephalon)', location: 'Cerebellum & Pons', function: 'Ventricle IV (anterior); motor coordination & equilibrium' },
      { structure: 'Myelencephalon (from Rhombencephalon)', location: 'Medulla oblongata', function: 'Ventricle IV (posterior); vital autonomic centres & cranial nerve nuclei' },
    ],
    commonMistakes: [
      'Thinking all vertebrates have 12 cranial nerves—anamniotes (fishes and amphibians) classically possess 10 pairs (I–X), whereas amniotes add Spinal Accessory (XI) and Hypoglossal (XII).',
    ],
    quickRecall: [
      { q: 'Which ventricle lies inside the diencephalon?', a: 'The third ventricle (diocoel).' },
      { q: 'Which two cranial nerves are present in amniotes but absent as distinct cranial nerves in anamniotes?', a: 'XI (Spinal Accessory) and XII (Hypoglossal).' },
    ],
    workedExamAnswers: [
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Outline the embryonic subdivisions of the vertebrate brain and their ventricles.',
        answer: 'Three primary vesicles divide into five secondary vesicles: (1) Prosencephalon -> Telencephalon (cerebrum, olfactory lobes; lateral ventricles I & II) + Diencephalon (epithalamus, thalamus, hypothalamus; third ventricle III); (2) Mesencephalon -> Midbrain (optic lobes / corpora quadrigemina; cerebral aqueduct); (3) Rhombencephalon -> Metencephalon (cerebellum, pons) + Myelencephalon (medulla oblongata; both enclosing fourth ventricle IV).',
      },
    ],
    advancedNotes:
      'Note that the terminal nerve (Cranial Nerve 0 / Nervus terminalis) is an additional conserved anterior nerve associated with GnRH neuromodulation in most gnathostomes.',
    referenceIds: ['u8-r1', 'u4-r1'],
  },

  'u8-brain-comparative': {
    learningObjectives: [
      'Compare relative proportions and structural shifts of olfactory lobes, cerebral hemispheres (pallium/neocortex), optic tectum, and cerebellum from Pisces to Mammalia.',
      'Critically evaluate brain-body scaling and Encephalization Quotient (EQ) caveats.',
    ],
    prerequisites: [
      'Five secondary brain vesicles and major sensory modalities.',
    ],
    inSimpleTerms:
      'Across vertebrate evolution, control shifted upward: fishes and frogs rely heavily on smell lobes and midbrain optic lobes, reptiles enlarge the corpus striatum, birds supercharge the cerebellum for 3D flight balance, and mammals expand the folded cerebral neocortex and corpus callosum.',
    technicalDefinition:
      'Comparative vertebrate neuroanatomy demonstrates encephalization—progressive expansion of the telencephalic pallium (six-layered mammalian neocortex with corpus callosum in eutherians; dorsal ventricular ridge in sauropsids) and cerebellar foliation—while raw brain size must be interpreted via allometric scaling (Encephalization Quotient) rather than absolute mass alone.',
    structureFunctionTable: [
      { structure: 'Pisces & Amphibia', location: 'Large olfactory/optic lobes, small cerebellum (except active sharks)', function: 'Tectum-dominated visuomotor & olfactory integration' },
      { structure: 'Reptilia', location: 'Enlarged dorsal ventricular ridge (DVR), small cerebellum', function: 'Complex instinctive & spatial behaviors; paraphysis/parietal eye' },
      { structure: 'Aves', location: 'Huge foliated cerebellum, large optic lobes, hyperpallium (wulst)', function: '3D flight coordination, acute vision, vocal/spatial learning' },
      { structure: 'Mammalia', location: 'Gyrencephalic 6-layered neocortex, corpora quadrigemina, corpus callosum (eutherians), pons', function: 'Associative cognition, fine motor control, interhemispheric integration' },
    ],
    commonMistakes: [
      'Comparing raw brain weight directly across species (e.g., elephant vs. mouse)—large bodies require larger brains for somatic maintenance; Encephalization Quotient (EQ) adjusts for body mass allometry, and even EQ has caveats across distinct clades like birds vs. mammals due to differences in neuronal packing density (Jerison, 1973; Butler & Hodos, 2005).',
    ],
    quickRecall: [
      { q: 'Which structure connects the two cerebral hemispheres exclusively in eutherian mammals?', a: 'The corpus callosum.' },
      { q: 'What replaces the two optic lobes (corpora bigemina) of lower vertebrates in mammals?', a: 'Four corpora quadrigemina (superior & inferior colliculi).' },
    ],
    workedExamAnswers: [
      {
        marks: '8M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Give a comparative account of the vertebrate brain from Pisces to Mammalia.',
        answer: '1. Olfactory lobes: Prominent in Pisces/Amphibia, reduced in birds and microsmatic primates. 2. Cerebral hemispheres: Small smooth pallium in fishes/amphibians; expanded corpus striatum/DVR in reptiles and birds (hypertrophied wulst); massive convoluted 6-layered neocortex with corpus callosum in eutherian mammals. 3. Midbrain: Large optic lobes (corpora bigemina) in fishes, frogs, reptiles, and birds; divided into 4 corpora quadrigemina in mammals as visual processing shifts to visual cortex. 4. Cerebellum: Small in amphibians/reptiles, large and foliated in active sharks, birds (flight balance), and mammals (with pons Varolii). 5. Caveat: Brain-to-body scaling (EQ) rather than absolute brain mass reflects relative encephalization, accounting for clade-specific neuron density.',
      },
    ],
    advancedNotes:
      'Recent comparative neuron-counting studies confirm that avian pallia achieve mammalian-like forebrain neuron counts within smaller volumes due to higher neuronal packing density—an essential caveat when interpreting simple brain-to-body ratios.',
    referenceIds: ['u8-r1', 'u8-r2'],
  },
};
