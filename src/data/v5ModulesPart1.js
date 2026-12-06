// Zoology Atlas V5 — Pedagogical Enrichment Modules (Units I–IV)
// Adds Learning Objectives, Prerequisites, In Simple Terms, Technical Definition,
// Structure–Function Tables, Common Mistakes, Quick Recall, Worked 2M/4M/8M Exam Answers,
// Advanced Notes, and Reference IDs to every topic in Units I–IV.

export const V5_MODULES_PART1 = {
  // ══════════════════════════════════════════════════════════════
  // UNIT I: Origin of Chordates & Hemichordata
  // ══════════════════════════════════════════════════════════════
  'u1-origin': {
    learningObjectives: [
      'Identify and functionally explain the four classical chordate hallmarks plus the endostyle/thyroid.',
      'Compare historical origin theories (Echinoderm–Hemichordate, Garstang’s Auricularia/Paedomorphosis, Romer’s Dual Animal, Dorso-ventral Inversion).',
      'Interpret modern phylogenomic clades (Ambulacraria vs. Olfactores) and Cambrian fossil evidence (Pikaia gracilens).',
    ],
    prerequisites: [
      'Deuterostome vs. Protostome embryology (radial cleavage, enterocoely, blastopore fate).',
      'Basic body symmetry and germ layers (ectoderm, mesoderm, endoderm).',
    ],
    inSimpleTerms:
      'Every chordate—whether a tiny sea squirt, a lancelet, or a blue whale—is built around an internal flexible rod (notochord), a hollow nerve tube on its back, gill slits in the throat, and a tail behind the anus at some point in life. Modern DNA studies show tunicates (sea squirts) are our closest invertebrate cousins (Olfactores), while acorn worms (Hemichordata) sit with starfish in Ambulacraria.',
    technicalDefinition:
      'Phylum Chordata comprises bilaterally symmetrical, triploblastic, enterocoelic deuterostomes diagnosed by a mid-dorsal mesodermal notochord, a dorsal tubular ectodermal nerve cord, pharyngeal gill slits (with Pax1/9 expression), a post-anal muscular tail, and an iodine-binding endostyle (or homologous thyroid gland).',
    structureFunctionTable: [
      { structure: 'Notochord', location: 'Mid-dorsal, between nerve cord and gut', function: 'Elastic axial support preventing body shortening during undulatory swimming' },
      { structure: 'Dorsal Hollow Nerve Cord', location: 'Mid-dorsal above notochord', function: 'Central nervous integration; anteriorly forms brain in vertebrates' },
      { structure: 'Pharyngeal Gill Slits', location: 'Lateral pharyngeal wall', function: 'Filter feeding (protochordates) and aquatic respiration (fishes)' },
      { structure: 'Endostyle / Thyroid', location: 'Ventral pharyngeal floor', function: 'Mucus-assisted food trapping and iodine metabolism' },
      { structure: 'Post-Anal Tail', location: 'Posterior to anus', function: 'Locomotor propulsion and balance in aquatic forms' },
    ],
    commonMistakes: [
      'Confusing the hemichordate stomochord (foregut endoderm) with the true chordate notochord (axial mesoderm).',
      'Assuming Cephalochordata is the sister group to Vertebrata—phylogenomics (Delsuc et al., 2006) places Tunicata + Vertebrata in Olfactores.',
      'Thinking all four chordate characters must persist in the adult—in tunicates, notochord and tail are restricted to the tadpole larva.',
    ],
    quickRecall: [
      { q: 'Which two groups form the clade Olfactores?', a: 'Tunicata (Urochordata) and Vertebrata (Craniata).' },
      { q: 'Which transcription factor network links hemichordate and chordate gill slits?', a: 'The Pax1/9 pharyngeal transcriptional network (Gillis et al., 2012).' },
      { q: 'Who proposed the Auricularia / Paedomorphosis hypothesis?', a: 'Walter Garstang (1928).' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'Exam Practice (Unit I PDF Benchmark)',
        question: 'Distinguish between Ambulacraria and Olfactores.',
        answer: 'Ambulacraria unites Phylum Hemichordata and Phylum Echinodermata as sister deuterostomes sharing a tripartite coelom and dipleurula/tornaria larva. Olfactores is a clade within Phylum Chordata uniting Tunicata and Vertebrata as sister taxa, leaving Cephalochordata basal.',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Unit I PDF Benchmark)',
        question: 'Explain Garstang’s Paedomorphosis Theory of chordate origin.',
        answer: 'Walter Garstang (1928) proposed that ancestral chordates were sessile, filter-feeding tunicate-like animals producing a motile, tailed tadpole larva (or auricularia-like dipleurula whose ciliated bands fused dorsally to form the neural tube). Through paedomorphosis (retention of larval locomotory features in a sexually mature adult), the sessile adult stage was bypassed, giving rise to free-swimming cephalochordates and early vertebrates.',
      },
      {
        marks: '8M',
        sourceLabel: 'Exam Practice (Unit I PDF Benchmark)',
        question: 'Describe the four fundamental chordate characters and discuss modern phylogenomic and fossil evidence for chordate origin.',
        answer: '1. Four Characters: (a) Notochord (mesodermal, vacuolated cells in elastic/fibrous sheaths), (b) Dorsal tubular nerve cord (ectodermal, neurocoel), (c) Pharyngeal gill slits (feeding/respiration; Eustachian tube/middle ear in amniotes), (d) Post-anal tail (myotomes + notochord), plus endostyle/thyroid and ventral myogenic heart.\n2. Origin Theories: Echinoderm-Hemichordate deuterostome evidence (radial cleavage, enterocoely, tornaria-bipinnaria, phosphagens); Garstang’s paedomorphosis; Romer’s dual animal (visceral + somatic); Dorso-ventral axis inversion (BMP4/Chordin).\n3. Modern Evidence: Delsuc et al. (2006) & Satoh et al. (2014) established Olfactores; Gillis et al. (2012) demonstrated Pax1/9 pharyngeal homology; Mussini et al. (2024) reinterpreted Middle Cambrian Pikaia gracilens as a stem-group chordate.',
      },
    ],
    advancedNotes:
      'BMP4/Chordin (dpp/sog) dorso-ventral signaling polarity is inverted between arthropods/annelids (ventral nerve cord) and chordates (dorsal nerve cord), supporting Geoffroy Saint-Hilaire and Nübler-Jung & Arendt (1994). Meanwhile, stem-chordate fossils like Pikaia gracilens (~508 Ma, Burgess Shale) reveal how myomeres and axial structures assembled piecemeal before crown-group Vertebrata.',
    referenceIds: ['u1-r1', 'u1-r2', 'u1-r3', 'u1-r4', 'u1-r5', 'u1-r6', 'u1-r7', 'u1-r8'],
  },

  'u1-classification': {
    learningObjectives: [
      'Outline Phylum Chordata into Acrania (Protochordata) and Craniata (Vertebrata) up to class level.',
      'Differentiate Agnatha from Gnathostomata and Anamniota from Amniota.',
      'Reconcile traditional B.Sc. class divisions with modern clades (Olfactores, Sauropsida).',
    ],
    prerequisites: [
      'Fundamental chordate characters (notochord, nerve cord, gill slits, post-anal tail).',
    ],
    inSimpleTerms:
      'Chordates split into two practical grades: skull-less marine filter-feeders (Protochordata: Urochordata & Cephalochordata) and skull-bearing Vertebrata. Vertebrates divide into jawless fishes (Agnatha) and jawed vertebrates (Gnathostomata), which further branch into fishes (Pisces) and four-limbed land vertebrates (Tetrapoda).',
    technicalDefinition:
      'Phylum Chordata is divided into three subphyla: Urochordata (Tunicata), Cephalochordata (together termed Acrania/Protochordata), and Vertebrata (Craniata), the latter comprising jawless Agnatha (Cyclostomata) and jawed Gnathostomata (Superclasses Pisces and Tetrapoda).',
    structureFunctionTable: [
      { structure: 'Urochordata (Tunicata)', location: 'Marine benthic/pelagic', function: 'Notochord in larval tail only; cellulose-like tunicin test' },
      { structure: 'Cephalochordata', location: 'Marine coastal sand', function: 'Notochord persistent from rostrum to tail tip; V-shaped myotomes' },
      { structure: 'Agnatha (Cyclostomata)', location: 'Marine / freshwater', function: 'No jaws or paired fins; circular suctorial mouth' },
      { structure: 'Pisces (Chondrichthyes, Osteichthyes)', location: 'Aquatic', function: 'Paired fins, gills, dermal scales' },
      { structure: 'Tetrapoda (Amphibia, Reptilia, Aves, Mammalia)', location: 'Terrestrial / aerial / aquatic', function: 'Pentadactyl limbs, lungs, cornified skin' },
    ],
    commonMistakes: [
      'Including Hemichordata as a subphylum of Chordata—modern taxonomy places Hemichordata as an independent phylum in Ambulacraria.',
      'Treating Reptilia as monophyletic—phylogenetically, birds (Aves) are nested inside Sauropsida/Archosauria alongside crocodilians.',
    ],
    quickRecall: [
      { q: 'Which two vertebrate classes are Anamniota (besides fishes)?', a: 'Cyclostomata and Amphibia (plus Pisces) lack an amnion.' },
      { q: 'Name the two divisions of Gnathostomata.', a: 'Superclass Pisces and Superclass Tetrapoda.' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'Exam Practice (Unit I PDF Benchmark)',
        question: 'Differentiate between Acrania and Craniata with examples.',
        answer: 'Acrania (Protochordata) lack a cranium, jaws, and vertebrae (e.g., Herdmania, Branchiostoma). Craniata (Vertebrata) possess a cartilaginous or bony cranium enclosing the brain, paired sense organs, and a chambered ventral heart (e.g., Petromyzon, Scoliodon, Rana, Columba, Rattus).',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Unit I PDF Benchmark)',
        question: 'Give an outline classification of Phylum Chordata up to classes.',
        answer: 'Phylum Chordata -> Subphylum Urochordata (Classes: Ascidiacea, Thaliacea, Appendicularia); Subphylum Cephalochordata (Class: Leptocardii); Subphylum Vertebrata -> Division Agnatha (Class: Cyclostomata) & Division Gnathostomata -> Superclass Pisces (Classes: Chondrichthyes, Osteichthyes) & Superclass Tetrapoda (Classes: Amphibia, Reptilia, Aves, Mammalia).',
      },
    ],
    advancedNotes:
      'Note the distinction between Craniata and Vertebrata: hagfishes (Myxiniformes) possess a cartilaginous cranium but lack true vertebral elements, though molecular phylogenies unite them with lampreys in Cyclostomata as sister to Gnathostomata.',
    referenceIds: ['u1-r2', 'u1-r14', 'u1-r16', 'u1-r17'],
  },

  'u1-hemichordata': {
    learningObjectives: [
      'Justify the placement of Hemichordata as an independent phylum in Ambulacraria rather than a chordate subphylum.',
      'Describe the external morphology, tripartite coelom, digestive (pygochord), circulatory (glomerulus with podocytes), and nervous systems of Balanoglossus.',
      'Trace the development and six metamorphic stages of the Tornaria larva.',
    ],
    prerequisites: [
      'Concept of deuterostome coelom formation (enterocoely) and chordate diagnostic features.',
    ],
    inSimpleTerms:
      'Balanoglossus (the acorn worm) is a soft, burrowing marine worm divided into a snout-like proboscis, a short collar, and a long trunk. It has gill slits and a hollow collar nerve cord like chordates, but its "stomochord" is just a gut pouch, and its Tornaria larva looks almost identical to a starfish larva—making it a bridge between invertebrates and chordates.',
    technicalDefinition:
      'Phylum Hemichordata consists of solitary (Enteropneusta) or colonial (Pterobranchia) marine deuterostomes with a tripartite body and coelom (protocoel, mesocoel, metacoel), pharyngeal gill slits, an endodermal buccal diverticulum (stomochord), and a proboscis glomerulus lined by podocytes.',
    structureFunctionTable: [
      { structure: 'Proboscis & Protocoel', location: 'Anterior region', function: 'Muscular burrowing organ; houses heart-kidney complex (glomerulus)' },
      { structure: 'Stomochord (Buccal Diverticulum)', location: 'Dorsal foregut roof into proboscis', function: 'Stiffens proboscis base; endodermal, NOT homologous to notochord' },
      { structure: 'Proboscis Glomerulus', location: 'Around stomochord & heart vesicle', function: 'Excretory ultrafiltration via podocytes (Balser & Ruppert, 1990)' },
      { structure: 'Collar Cord', location: 'Mid-dorsal collar', function: 'Hollow ectodermal nerve cord formed by invagination' },
      { structure: 'Pygochord', location: 'Ventral post-hepatic intestine', function: 'Vacuolated endodermal rod supporting fragile hindgut' },
    ],
    commonMistakes: [
      'Calling the stomochord a true notochord—it is an endodermal foregut diverticulum lacking a true chordal sheath.',
      'Assuming all enteropneusts pass through every Tornaria stage—Balanoglossus misakiensis skips the Krohn stage (Urata & Yamaguchi, 2004).',
      'Forgetting Class Pterobranchia (Cephalodiscus, Rhabdopleura—extant graptolite) when classifying Hemichordata.',
    ],
    quickRecall: [
      { q: 'List the six metamorphic stages of the Tornaria larva in order.', a: 'Müller -> Heider -> Metschnikoff -> Krohn -> Spengel -> Agassiz.' },
      { q: 'What cells perform ultrafiltration in the Balanoglossus glomerulus?', a: 'Podocytes (Balser & Ruppert, 1990).' },
      { q: 'Which living hemichordate is an extant graptolite?', a: 'Rhabdopleura (Class Pterobranchia; Mitchell et al., 2013).' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'Exam Practice (Unit I PDF Benchmark)',
        question: 'Why is Hemichordata no longer placed under Phylum Chordata?',
        answer: 'Its "stomochord" is an endodermal foregut outgrowth rather than a mesodermal notochord, it lacks a post-anal tail in adults, and molecular phylogenomics plus shared tripartite enterocoely and tornaria-bipinnaria larvae place Hemichordata with Echinodermata in Ambulacraria.',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Unit I PDF Benchmark)',
        question: 'Describe the structure and significance of the Tornaria larva.',
        answer: 'Discovered by Johannes Müller (1850), the tornaria is a transparent, pelagic, ciliated larva of enteropneusts. It bears an anterior apical plate with cilia and eyespots, a sinuous circumoral feeding band (neotroch), a posterior telotroch ring for locomotion, a complete gut, and a protocoel opening via a hydropore. Its close resemblance to echinoderm bipinnaria/auricularia larvae strongly supports Ambulacraria ancestry. It metamorphoses through Müller, Heider, Metschnikoff, Krohn, Spengel, and Agassiz stages.',
      },
      {
        marks: '8M',
        sourceLabel: 'Exam Practice (Unit I PDF Benchmark)',
        question: 'Give a detailed account of the external morphology, internal anatomy, and phylogenetic affinities of Balanoglossus.',
        answer: '1. Morphology: Marine U-shaped burrower; body divided into Proboscis (muscular, proboscis pore), Collar (ventral mouth, collar-trunk septum), and Trunk (branchiogenital region with gill pores & genital wings, hepatic region with hepatic caeca, post-hepatic region with terminal anus).\n2. Internal Systems: Tripartite enterocoelic coelom; straight gut with dorsal stomochord and ventral pygochord; open-lacunar circulation with dorsal/ventral vessels and contractile heart vesicle; proboscis glomerulus with podocytes; dorsal and ventral epidermal nerve cords + hollow collar cord; dioecious with external fertilization.\n3. Affinities: Chordate links (gill slits with Pax1/9, hollow collar cord); Echinoderm links (tornaria-bipinnaria, radial cleavage, tripartite coelom, phosphagens); independent phylum in Ambulacraria.',
      },
    ],
    advancedNotes:
      'Miyamoto & Wada (2013) showed that collar cord neurulation in enteropneusts employs conserved Hedgehog and BMP/Chordin signaling components, suggesting ancient deuterostome origins of neural tube morphogenesis even within Ambulacraria.',
    referenceIds: ['u1-r8', 'u1-r9', 'u1-r10', 'u1-r11', 'u1-r12', 'u1-r13', 'u1-r15'],
  },

  // ══════════════════════════════════════════════════════════════
  // UNIT II: Cephalochordata & Urochordata
  // ══════════════════════════════════════════════════════════════
  'u2-cephalochordata': {
    learningObjectives: [
      'Explain why Branchiostoma (Amphioxus) is the textbook model of the basic chordate body plan.',
      'Trace the ciliary filter-feeding pathway from wheel organ and velum to endostyle, ileo-colon ring, and atriopore.',
      'Contrast classical solenocytes with modern ultrastructural cyrtopodocytes and distinguish Hatschek’s nephridium from Hatschek’s pit.',
    ],
    prerequisites: [
      'Four diagnostic chordate characters and endostyle function.',
    ],
    inSimpleTerms:
      'Amphioxus (Branchiostoma) is a tiny, translucent, sand-burrowing lancelet that keeps all chordate features for life—including a notochord running all the way to the tip of its snout so it can push into sand. It has no heart (blood is pushed by vessel contractions and mini-pumps called bulbilli), no brain-skull, and feeds by filtering seawater through a giant gill basket.',
    technicalDefinition:
      'Subphylum Cephalochordata (Class Leptocardii) comprises marine, fish-like acraniate chordates characterized by a persistent notochord extending anteriorly into the rostrum, V-shaped myotomes, an ectoderm-lined atrium, ciliary pharyngeal filter feeding, closed circulation lacking a heart, and mesodermal cyrtopodocyte nephridia.',
    structureFunctionTable: [
      { structure: 'Wheel Organ (Müller’s Organ)', location: 'Inner wall of oral hood', function: 'Creates whirling water current into mouth' },
      { structure: 'Hatschek’s Pit', location: 'Roof of oral hood', function: 'Ectodermal mucus-secreting pit; adenohypophysis homologue' },
      { structure: 'Endostyle & Synapticula', location: 'Pharyngeal floor / gill bars', function: 'Mucus food trapping (thyroid homologue); transverse bars stiffen gill basket' },
      { structure: 'Ileo-Colon Ring', location: 'Midgut', function: 'Ciliated pigmented band rotating food cord with hepatic caecum enzymes' },
      { structure: 'Bulbilli', location: 'Bases of afferent branchial arteries', function: 'Contractile muscular swellings assisting blood circulation' },
      { structure: 'Cyrtopodocytes & Hatschek’s Nephridium', location: 'Dorsal to pharynx / oral hood roof', function: 'Mesodermal ultrafiltration + flagellated excretion (formerly called solenocytes)' },
    ],
    commonMistakes: [
      'Confusing Hatschek’s nephridium (excretory organ) with Hatschek’s pit (mucus/adenohypophysis homologue).',
      'Assuming Amphioxus gill slits are primarily respiratory—their primary role is ciliary filter feeding; gas exchange occurs mainly across thin body-wall surfaces.',
      'Calling Amphioxus excretory cells purely ectodermal protonephridia—Ruppert (1997) and Brandenburg & Kümmel (1961) showed they are mesodermal cyrtopodocytes.',
    ],
    quickRecall: [
      { q: 'What connects primary and tongue gill bars in Branchiostoma?', a: 'Transverse collagenous bars called synapticula.' },
      { q: 'Why does the notochord extend into the rostrum ahead of the nerve cord?', a: 'To provide rigid anterior support during sand burrowing without crushing the nerve cord.' },
      { q: 'What is the function of the ileo-colon ring?', a: 'Rotates the mucus-bound food cord to mix it with enzymes from the midgut/hepatic caecum.' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'Exam Practice (Unit II PDF Benchmark)',
        question: 'Distinguish between Hatschek’s pit and Hatschek’s nephridium.',
        answer: 'Hatschek’s pit is an ectodermal ciliated glandular depression on the oral hood roof that secretes mucus and is homologous to the vertebrate adenohypophysis. Hatschek’s nephridium is an unpaired, enlarged mesodermal excretory tubule lined by cyrtopodocytes located dorsal to the oral hood/pharynx roof.',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Unit II PDF Benchmark)',
        question: 'Describe the ciliary filter-feeding mechanism in Branchiostoma.',
        answer: 'Water enters the oral hood via ciliary beating of the wheel organ and pharyngeal cilia, strained by buccal cirri and velar tentacles. Inside the pharynx, food particles are trapped in mucus secreted by the ventral endostyle. Lateral pharyngeal cilia sweep the mucus sheet dorsally along peripharyngeal bands into the epipharyngeal groove, then backward into the oesophagus and midgut, where the ciliated ileo-colon ring rotates the food cord with enzymes from the hepatic caecum. Filtered water passes through 150–200 pairs of gill slits (reinforced by synapticula) into the atrium and exits via the atriopore.',
      },
      {
        marks: '8M',
        sourceLabel: 'Exam Practice (Unit II PDF Benchmark)',
        question: 'Give a comprehensive account of the anatomy and affinities of Branchiostoma (Amphioxus).',
        answer: '1. External & Axial: 5–8 cm lancelet; rostrum, oral hood with cirri, dorsal/ventral/caudal fins with fin-ray boxes, metapleural folds, ~60 pairs V-shaped myotomes, persistent head-to-tail notochord.\n2. Feeding & Gut: Wheel organ, velum, endostyle, perforated pharynx with synapticula, atrium/atriopore, midgut caecum, ileo-colon ring.\n3. Circulation & Excretion: Closed circulation, colourless blood, no heart (pulsatile sinus venosus + bulbilli + hepatic portal-like system); ~90 pairs of nephridia with mesodermal cyrtopodocytes + Hatschek’s nephridium.\n4. Nervous & Reproduction: Dorsal nerve cord, cerebral vesicle, Kölliker’s pit, ocelli of Hesse; dioecious, ~26 pairs gonads without gonoducts; asymmetric larva.\n5. Affinities: Basal chordate blueprint (Putnam et al., 2008), though Olfactores places tunicates closer to vertebrates.',
      },
    ],
    advancedNotes:
      'The amphioxus genome (Putnam et al., 2008) retains a single Hox cluster and pre-duplication chordate synteny (prior to the 2R whole-genome duplications of vertebrates), making Branchiostoma indispensable for reconstructing ancestral chordate gene regulation.',
    referenceIds: ['u2-r1', 'u2-r2', 'u2-r3', 'u2-r4', 'u2-r5', 'u2-r6'],
  },

  'u2-urochordata': {
    learningObjectives: [
      'Describe the external tunic, branchial basket, open circulation with heartbeat reversal, and neural complex of Herdmania pallida.',
      'Explain the chordate anatomy of the ascidian tadpole larva and the stages of retrogressive metamorphosis.',
      'Contrast sessile Ascidiacea with pelagic Thaliacea and neotenic Appendicularia (Oikopleura).',
    ],
    prerequisites: [
      'Chordate diagnostic trio + tail and Olfactores phylogenomic placement.',
    ],
    inSimpleTerms:
      'Adult Herdmania (a sea squirt) looks like a leathery potato anchored to the seabed with two water spouts—almost nothing like a chordate! Yet its tiny swimming tadpole larva has a notochord, dorsal nerve tube, and tail. When the larva settles head-first on a rock, it absorbs its tail and notochord in "retrogressive metamorphosis." Even its tubular heart reverses pumping direction every few minutes!',
    technicalDefinition:
      'Subphylum Urochordata (Tunicata) comprises marine Olfactores chordates enclosed in a cellulose-like tunicin test, possessing a perforated branchial sac, an open/lacunar circulatory system with periodic heartbeat reversal, and—in ascidians—a free-swimming chordate tadpole larva that undergoes retrogressive metamorphosis into a sessile adult.',
    structureFunctionTable: [
      { structure: 'Test (Tunic)', location: 'Outer body covering', function: 'Leathery protective coat of tunicin (cellulose-like) with vascular ampullae' },
      { structure: 'Branchial Basket', location: 'Expanded pharynx', function: 'Filter feeding via stigmata, endostyle, and dorsal lamina' },
      { structure: 'U-Shaped Tubular Heart', location: 'Ventral pericardium', function: 'Valveless myogenic heart reversing beat direction every 2–3 min (advisceral/abvisceral)' },
      { structure: 'Neural Complex & Dorsal Tubercle', location: 'Between branchial & atrial siphons', function: 'Cerebral ganglion + neural gland opening via coiled dorsal tubercle' },
      { structure: 'Adhesive Papillae (Larva)', location: 'Anterior larval head', function: 'Secrete cement for head-first benthic attachment during metamorphosis' },
    ],
    commonMistakes: [
      'Stating as absolute fact that the neural gland is excretory—modern ascidian biology regards its excretory role as uncertain, whereas the ciliated dorsal tubercle/duct is definite and nephrocytes store urates.',
      'Forgetting that Appendicularia (e.g., Oikopleura) do NOT undergo retrogressive metamorphosis—they remain neotenic pelagic adults inside a secreted mucopolysaccharide house.',
    ],
    quickRecall: [
      { q: 'What are the two alternating phases of Herdmania heartbeat reversal?', a: 'Advisceral (heart -> viscera) and Abvisceral (heart -> branchial sac).' },
      { q: 'Why are tunicates placed in Chordata despite sessile adults?', a: 'Their free-swimming ascidian tadpole larva possesses a dorsal hollow nerve cord, tail notochord, and pharyngeal gill slits.' },
      { q: 'What is Herdmania pallida’s order and family?', a: 'Order Stolidobranchia, Family Pyuridae.' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'Exam Practice (Unit II PDF Benchmark)',
        question: 'What is periodic reversal of blood flow in Herdmania?',
        answer: 'The valveless tubular heart of Herdmania beats alternately in opposite directions every 2–3 minutes: during the advisceral phase it pumps blood from the branchial sac toward the viscera, and during the abvisceral phase it reverses to pump blood from the viscera back to the branchial sac.',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Unit II PDF Benchmark)',
        question: 'Explain retrogressive metamorphosis in Herdmania.',
        answer: 'The active, non-feeding ascidian tadpole larva possesses chordate features (tail notochord, dorsal hollow nerve cord with sensory vesicle, ocellus, otocyst). Upon settling head-first via three adhesive papillae: (1) the tail, caudal muscles, and notochord degenerate by phagocytosis; (2) the dorsal nerve cord reduces to a solid cerebral ganglion; (3) the sensory vesicle disappears; while (4) the pharynx enlarges into a huge branchial basket, and the body rotates 180° to bring branchial and atrial siphons upward.',
      },
      {
        marks: '8M',
        sourceLabel: 'Exam Practice (Unit II PDF Benchmark)',
        question: 'Describe the structure of Herdmania and compare Cephalochordata with Urochordata.',
        answer: '1. Herdmania Structure: Foot + body proper inside tunicin test with calcareous spicules and vascular ampullae; branchial & atrial siphons; muscular mantle; large branchial sac with stigmata, endostyle, dorsal lamina; U-shaped gut with liver; lacunar blood system with periodic heart reversal; cerebral ganglion + neural gland + dorsal tubercle; protogynous hermaphrodite ovotestes.\n2. Ascidian Tadpole & Retrogressive Metamorphosis: Loss of tail, notochord, and dorsal nerve tube; enlargement of pharynx.\n3. Comparison: Branchiostoma has head-to-tail persistent notochord, closed circulation without heart, separate sexes, and cyrtopodocytes; Herdmania has larval-tail notochord, open circulation with reversing heart, hermaphrodite ovotestes, and tunicin test.',
      },
    ],
    advancedNotes:
      'Sasakura et al. (2012) and Lemaire (2011) highlight ascidians (Ciona, Herdmania) as premier evo-devo models: their embryonic cell lineages are invariant, and larval neural crest-like migratory cells support their sister-group relationship to vertebrates within Olfactores.',
    referenceIds: ['u2-r1', 'u2-r7', 'u2-r8', 'u2-r9', 'u2-r10'],
  },

  // ══════════════════════════════════════════════════════════════
  // UNIT III: Vertebrata — Agnatha to Mammalia
  // ══════════════════════════════════════════════════════════════
  'u3-classification': {
    learningObjectives: [
      'Classify Agnatha, Pisces, Amphibia, Reptilia, Aves, and Mammalia up to orders with Indian and classic examples.',
      'Compare osmotic regulation in marine elasmobranchs, marine teleosts, and freshwater teleosts.',
      'Explain reptilian temporal fenestration patterns and avian flight/ratite adaptations.',
    ],
    prerequisites: [
      'Outline classification of Phylum Chordata (Unit I).',
    ],
    inSimpleTerms:
      'Vertebrates conquered water, land, and air through successive innovations: jaws and paired fins in fishes, lungs and limbs in amphibians, waterproof skin and the shelled amniotic egg in reptiles, feathers and hollow bones in birds, and hair, milk, and warm-blooded metabolism in mammals.',
    technicalDefinition:
      'Subphylum Vertebrata (Craniata) encompasses jawless Cyclostomata and jawed Gnathostomata (Chondrichthyes, Osteichthyes, Amphibia, Reptilia, Aves, Mammalia), unified by a cranium, neural crest derivatives, chambered heart, and tripartite kidney organization.',
    structureFunctionTable: [
      { structure: 'Placoid vs. Cycloid Scales', location: 'Chondrichthyes vs. Teleostei skin', function: 'Dermal denticle hydrodynamics vs. flexible overlapping protection' },
      { structure: 'Temporal Fenestrae', location: 'Lateral skull behind orbit', function: 'Jaw adductor muscle bulging and attachment (Anapsid, Diapsid, Synapsid)' },
      { structure: 'Keeled Sternum & Pygostyle', location: 'Avian thorax & tail', function: 'Pectoralis flight muscle anchorage & tail-feather support' },
      { structure: 'Chorioallantoic Placenta', location: 'Eutherian uterus', function: 'Fetal-maternal gas, nutrient, and waste exchange' },
    ],
    commonMistakes: [
      'Treating Reptilia as a true clade excluding birds—in modern phylogenetics, Aves is nested within Sauropsida/Archosauria.',
      'Confusing osmoregulation in marine elasmobranchs (retain urea/TMAO to stay slightly hyperosmotic) with marine teleosts (drink seawater and excrete excess salt via gill chloride cells).',
    ],
    quickRecall: [
      { q: 'Which living reptile retains a well-developed parietal (pineal) eye?', a: 'Sphenodon punctatus (Order Rhynchocephalia).' },
      { q: 'Name the three living orders of Class Amphibia.', a: 'Gymnophiona (Apoda), Caudata (Urodela), and Anura (Salientia).' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q3, Paraphrased)',
        question: 'Give two cyclostome features.',
        answer: 'Living cyclostomes lack jaws and paired fins. Examples include hagfishes (Myxiniformes) and lampreys (Petromyzontiformes).',
      },
      {
        marks: '2M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q4, Paraphrased)',
        question: 'Give two living reptile orders and examples.',
        answer: 'Testudines includes the tortoise Testudo (with dorsal carapace and ventral plastron). Crocodylia includes the gharial Gavialis (with secondary palate and 4-chambered heart).',
      },
      {
        marks: '2M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q5, Paraphrased)',
        question: 'Define ostracoderms and give an example.',
        answer: 'Ostracoderms are several extinct lineages of armoured jawless vertebrates (early Palaeozoic agnathans). Cephalaspis is a classic example.',
      },
      {
        marks: '2M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q6, Paraphrased)',
        question: 'Name two living lungfish genera.',
        answer: 'Neoceratodus (Australian) and Protopterus (African). Lepidosiren (South American) is also acceptable.',
      },
      {
        marks: '2M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q7, Paraphrased)',
        question: 'Distinguish anapsid and diapsid skull patterns.',
        answer: 'Anapsid skulls have no temporal openings behind the orbit. The ancestral diapsid pattern has two temporal fenestrae per side behind the orbit.',
      },
      {
        marks: '2M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q8, Paraphrased)',
        question: 'Define parental care and give an amphibian example.',
        answer: 'Parental care is behaviour that increases offspring survival. A male midwife toad, Alytes, carries fertilised egg strings wrapped around his hind limbs.',
      },
      {
        marks: '4M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q14, Paraphrased)',
        question: 'Features of Archaeopteryx.',
        answer: 'It had feathered wings and recognisable flight feathers (remiges/rectrices) alongside toothed jaws, clawed fingers, and a long bony tail. This association of derived avian and ancestral theropod traits documents mosaic evolution in an early avialan.',
      },
      {
        marks: '4M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q15, Paraphrased)',
        question: 'Important features of cetaceans.',
        answer: 'Cetaceans have an aquatic streamlined body, forelimb flippers, reduced external hind limbs, and horizontal tail flukes. They breathe air through one or two dorsal blowholes. Odontocetes retain teeth, while mysticetes filter food with baleen (nested in Artiodactyla in MDD).',
      },
      {
        marks: '4M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q16, Paraphrased)',
        question: 'Types of fish caudal fins.',
        answer: 'Heterocercal: vertebral axis bends into one lobe, typically the upper (sharks). Homocercal: externally symmetrical despite internal skeletal asymmetry (typical teleosts). Diphycercal: axis extends straight to the tip with fin lobes around it (lungfishes).',
      },
      {
        marks: '4M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q18, Paraphrased)',
        question: 'Catadromous migration.',
        answer: 'In catadromy a fish grows primarily in freshwater and migrates to the sea to spawn. Many Anguilla eels mature in continental waters, migrate offshore to breed, and their offspring return towards the coast as leptocephalus larvae and glass eels.',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Distinguish between Chondrichthyes and Osteichthyes.',
        answer: 'Chondrichthyes have a cartilaginous endoskeleton, placoid scales, 5–7 uncovered gill slits, ventral mouth, spiral valve in intestine, claspers in males, and lack a swim bladder (e.g., Scoliodon). Osteichthyes have a bony endoskeleton, cycloid/ctenoid/ganoid scales, 4 pairs of gills covered by an operculum, terminal mouth, and usually a swim bladder/lung (e.g., Labeo rohita).',
      },
      {
        marks: '8M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q22, Paraphrased)',
        question: 'Give the general characters of Amphibia and classify the class through its living orders, with examples.',
        answer: 'General organisation: ectothermic tetrapods (caecilians limbless) with moist, permeable, glandular skin (mucous + granular glands) aiding cutaneous gas exchange. Respiration & circulation: larval gills; adult lungs, skin, and buccopharyngeal lining; 3-chambered heart (2 atria, 1 ventricle) with pulmocutaneous circuit. Reproduction: anamniote eggs in water/moist sites, metamorphosis (plus direct development/viviparity). Living orders (A–C–G): (1) Anura — tailless adults, hindlimbs for jumping (Hoplobatrachus, Duttaphrynus); (2) Caudata (Urodela) — adult tail retained, usually limbs (Salamandra, Ambystoma); (3) Gymnophiona (Apoda) — elongate limbless body, annuli, sensory tentacles (Ichthyophis, Uraeotyphlus).',
      },
      {
        marks: '8M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q23, Paraphrased)',
        question: 'Explain the flight adaptations of birds.',
        answer: '1. Aerodynamic surfaces: wing shape and remiges form an airfoil; rectrices steer/brake; contour feathers streamline and down insulates. 2. Skeleton: regional fusion adds rigidity, keeled sternum anchors muscles, furcula braces shoulder, pneumatic bones reduce mass. 3. Flight muscles: pectoralis powers downstroke; supracoracoideus elevates wing via a shoulder tendon. 4. Respiration: air sacs act as bellows driving largely unidirectional airflow through parabronchial lungs across ~2 respiratory cycles. 5. Circulation & metabolism: 4-chambered heart and endothermy sustain high aerobic output.',
      },
    ],
    advancedNotes:
      'Modern cladistics groups Testudines (turtles) as modified diapsids rather than basal anapsids, demonstrating that anapsid-like turtle skulls evolved secondarily via fenestral closure.',
    referenceIds: ['u3-r1', 'u3-r6', 'u3-r7', 'u3-r8', 'u3-r9', 'u3-r10', 'u3-r11', 'u3-r12'],
  },

  'u3-snakes': {
    learningObjectives: [
      'Identify diagnostic morphological features distinguishing Indian venomous snakes (Elapidae, Viperidae) from non-venomous snakes.',
      'Explain the cranial kinesis and muscular lever system of the viperid biting mechanism.',
      'Apply evidence-based field safety principles regarding snake identification.',
    ],
    prerequisites: [
      'Diapsid kinetic skull organization in Squamata.',
    ],
    inSimpleTerms:
      'You can tell major Indian venomous snakes in textbook keys by scale patterns—such as broad belly shields spanning the whole underside, plus third upper-lip shield touching the eye and nose in cobras, hexagonal back scales in kraits, or tiny head scales and a triangular head in vipers. Inside the skull, movable bone levers swing folded fangs forward during a strike.',
    technicalDefinition:
      'Snake envenomation relies on modified maxillary dentition (proteroglyphous fixed anterior fangs in Elapidae; solenoglyphous hinged fangs on a rotatable maxilla in Viperidae; opisthoglyphous rear fangs in some Colubridae) coupled with streptostylic quadrate kinesis and compressor glandulae musculature.',
    structureFunctionTable: [
      { structure: 'Proteroglyphous Fangs', location: 'Anterior fixed maxilla (Cobra, Krait)', function: 'Grooved/hollow short anterior fangs delivering neurotoxic venom' },
      { structure: 'Solenoglyphous Fangs', location: 'Rotatable maxilla (Vipers)', function: 'Long tubular fangs folded against roof of mouth at rest; erected 90° during strike' },
      { structure: '3rd Supralabial Scale', location: 'Upper lip (Naja naja)', function: 'Touches both nasal scale and eye; classic key character for cobras' },
      { structure: 'Loreal Pit', location: 'Between eye & nostril (Pit Vipers)', function: 'Infrared thermoreceptor detecting warm-blooded prey' },
    ],
    commonMistakes: [
      'Relying on any single visual rule (like pupil shape or head shape) in the wild—many harmless colubrids mimic vipers by flattening their heads! Never handle live snakes; always treat unknown snakes as potentially venomous and seek immediate medical care if bitten.',
      'Confusing "poisonous" (toxin ingested/absorbed, e.g., Rhabdophis keelback sequestering toad toxins) with "venomous" (toxin injected via fangs/stingers).',
    ],
    quickRecall: [
      { q: 'Which scale pattern characterizes Bungarus (Krait)?', a: 'Enlarged hexagonal mid-dorsal (vertebral) scales + undivided subcaudals.' },
      { q: 'Which muscle pulls the pterygoid forward to erect viper fangs?', a: 'Protractor pterygoidei (acting through quadrate -> pterygoid -> ectopterygoid -> maxilla).' },
    ],
    workedExamAnswers: [
      {
        marks: '4M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q17, Paraphrased)',
        question: 'Describe the snake venom apparatus.',
        answer: 'In a generalised front-fanged snake, a specialised oral venom gland behind the eye connects by a duct to a modified maxillary fang with a groove or enclosed canal. Elapids (Naja, Bungarus) have relatively fixed proteroglyphous front fangs; vipers (Daboia, Echis) have long solenoglyphous front fangs on a mobile rotatable maxilla. Compressor musculature expels venom during a strike (though a dry bite may inject no venom).',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Explain the biting mechanism in a viperid snake.',
        answer: 'At rest, the long solenoglyphous fangs lie folded backward. During a strike: (1) digastric muscle lowers the mandible; (2) quadrate swings forward (streptostyly); (3) protractor pterygoidei pushes the pterygoid and ectopterygoid anteriorly, rotating the hinged maxilla 90° to erect the fangs; (4) compressor glandulae squeezes the venom gland, injecting venom through the hollow fang canal; (5) retractor muscles fold the fangs back.',
      },
    ],
    advancedNotes:
      'Safety Note: Textbook identification keys (Whitaker & Captain, 2004) are designed for preserved laboratory specimens. In field situations, mimicry and regional variation make single-trait rules unsafe; maintain safe distance and never attempt capture.',
    referenceIds: ['u3-r2', 'u3-r13', 'u3-r14'],
  },

  'u3-neoteny': {
    learningObjectives: [
      'Differentiate neoteny, progenesis, paedomorphosis, and paedogenesis accurately.',
      'Explain the thyroid-pituitary hormonal control and environmental triggers of neoteny in Ambystoma mexicanum.',
    ],
    prerequisites: [
      'Amphibian metamorphosis and thyroid hormone (T3/T4) action.',
    ],
    inSimpleTerms:
      'Some salamanders, like the Mexican Axolotl, never lose their feathery gills or leave the water—yet they grow to full size and reproduce. That is neoteny: slowing down body maturation while the reproductive system matures on schedule.',
    technicalDefinition:
      'Paedomorphosis is the retention of ancestral juvenile traits in sexually mature adults, achieved either via neoteny (retarded somatic development relative to gonadal maturation, as in Ambystoma mexicanum) or progenesis (accelerated sexual maturation while somatically juvenile).',
    structureFunctionTable: [
      { structure: 'Neoteny', location: 'Urodela (e.g., Ambystoma, Necturus)', function: 'Slowed somatic development; adult retains gills, tail fin, aquatic habit' },
      { structure: 'Progenesis', location: 'Various salamanders / invertebrates', function: 'Accelerated gonadal maturation in a small, juvenile body' },
      { structure: 'Paedogenesis', location: 'E.g., Miastor (gall midge) larvae', function: 'Parthenogenetic reproduction by a larval stage (distinct from amphibia neoteny)' },
      { structure: 'HPT Axis (TRH -> TSH -> T4)', location: 'Hypothalamus-Pituitary-Thyroid', function: 'Low TSH/T4 or tissue insensitivity prevents gill resorption' },
    ],
    commonMistakes: [
      'Using "neoteny" and "paedogenesis" interchangeably—axolotls reproduce sexually (not parthenogenetically), so they exhibit neoteny/paedomorphosis, whereas paedogenesis strictly refers to parthenogenetic larval reproduction.',
      'Equating neoteny with progenesis—neoteny slows the body; progenesis speeds up the gonads.',
    ],
    quickRecall: [
      { q: 'Which hormone induces metamorphosis when injected into an axolotl?', a: 'Thyroxine (T4) / triiodothyronine (T3) (though obligate neotenes like Necturus remain unresponsive).' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q9, Paraphrased)',
        question: 'Define paedogenesis and give the larval-form example.',
        answer: 'Paedogenesis is reproduction in a larval or juvenile form (used in older zoology texts for what is often termed progenesis/paedomorphosis). The axolotl, Ambystoma mexicanum, reaches sexual maturity while retaining external gills and other larval traits.',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Distinguish between neoteny and progenesis with reference to the Axolotl larva.',
        answer: 'Both produce paedomorphosis (retention of larval traits in reproducing adults), but by opposite heterochronic mechanisms: Neoteny results from retardation of somatic development (e.g., Ambystoma mexicanum retains external gills, caudal fin, and aquatic life due to reduced hypothalamic TRH/pituitary TSH signaling, while growing to normal adult size and reproducing sexually). Progenesis results from precocious sexual maturation while the body is still juvenile.',
      },
    ],
    advancedNotes:
      'Gould (1977) formalized heterochrony into neoteny (deceleration of somatic rate) vs. progenesis (early offset of somatic growth by precocious maturation).',
    referenceIds: ['u3-r4', 'u3-r15', 'u3-r16'],
  },

  'u3-migration': {
    learningObjectives: [
      'Classify types of avian migration (latitudinal, altitudinal, longitudinal, partial) with Indian examples.',
      'Explain physiological triggers (photoperiod, Zugunruhe, premigratory lipogenesis) and navigation cues.',
    ],
    prerequisites: [
      'Avian flight adaptations and endothermy.',
    ],
    inSimpleTerms:
      'Every autumn, millions of birds—from Siberian Cranes and Bar-headed Geese crossing the Himalayas to Amur Falcons flying across the Arabian Sea—travel thousands of kilometres to escape winter food shortages and return in spring to breed, guided by day-length clocks, stars, sun, and Earth’s magnetic field.',
    technicalDefinition:
      'Avian migration is the regular, seasonal, two-way movement between breeding and non-breeding (wintering) grounds, triggered by photoperiod-mediated neuroendocrine shifts (GnRH, prolactin, corticosterone) causing Zugunruhe (migratory restlessness) and fat deposition.',
    structureFunctionTable: [
      { structure: 'Latitudinal Migration', location: 'North–South (e.g., Siberian Crane, Bar-headed Goose to India)', function: 'Exploits seasonal summer productivity & escapes winter scarcity' },
      { structure: 'Altitudinal Migration', location: 'Himalayan slopes (e.g., Monal pheasant, Snow pigeon)', function: 'Moves down-slope in winter, up-slope in summer' },
      { structure: 'Cryptochrome / Magnetite', location: 'Retina & upper beak', function: 'Quantum radical-pair & magnetite-based geomagnetic compass' },
    ],
    commonMistakes: [
      'Confusing true two-way migration with one-way dispersal or nomadic irruptions.',
    ],
    quickRecall: [
      { q: 'What is Zugunruhe?', a: 'Seasonal nocturnal migratory restlessness exhibited by caged/wild migratory birds prior to departure.' },
      { q: 'Name an Indian high-altitude trans-Himalayan migrant.', a: 'Bar-headed Goose (Anser indicus) or Demoiselle Crane (Anthropoides virgo).' },
    ],
    workedExamAnswers: [
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Discuss the causes and navigation mechanisms of bird migration.',
        answer: 'Causes: Ultimate factors include seasonal food scarcity and optimal breeding conditions; proximate triggers include changing photoperiod acting on hypothalamic photoreceptors, elevating prolactin/corticosterone, fat storage (lipogenesis), and Zugunruhe. Navigation: Birds integrate a sun-azimuth compass (time-compensated), stellar compass (circumpolar stars), geomagnetic inclination compass (retinal cryptochromes), olfactory maps, and topographic landmarks.',
      },
    ],
    advancedNotes:
      'Indian wetlands (Keoladeo Ghana, Chilika, Pulicat) are vital Central Asian Flyway wintering hubs for migratory waterfowl and waders (Ali, 2002).',
    referenceIds: ['u3-r3', 'u3-r17', 'u3-r18'],
  },

  'u3-dentition': {
    learningObjectives: [
      'Define thecodont, heterodont, and diphyodont mammalian dentition and interpret dental formulae.',
      'Relate bunodont, secodont, selenodont, and lophodont crown morphologies to diet.',
    ],
    prerequisites: [
      'Basic tooth anatomy (enamel, dentine, pulp cavity, cementum).',
    ],
    inSimpleTerms:
      'Unlike reptiles that replace uniform cone-shaped teeth endlessly, mammals have two sets of specialized teeth—incisors for cutting, canines for tearing, premolars and molars for grinding—locked into jaw sockets and summarized by a half-jaw dental formula.',
    technicalDefinition:
      'Mammalian dentition is typically thecodont (rooted in alveolar sockets), heterodont (differentiated into I, C, PM, M), and diphyodont (deciduous milk + permanent sets), with occlusal crown specializations reflecting trophic niche.',
    structureFunctionTable: [
      { structure: 'Bunodont', location: 'Humans, pigs', function: 'Low rounded cusps for omnivorous crushing' },
      { structure: 'Secodont (Carnassial)', location: 'Carnivora (P4/m1)', function: 'Blade-like shearing cusps for slicing flesh' },
      { structure: 'Selenodont', location: 'Ruminants (Bos, deer)', function: 'Crescentic enamel ridges for lateral grass grinding' },
      { structure: 'Lophodont', location: 'Elephants, horses', function: 'Transverse enamel lophs for abrasive plant matter' },
    ],
    commonMistakes: [
      'Forgetting to multiply the half-jaw dental formula by 2 to get total tooth count!',
    ],
    quickRecall: [
      { q: 'What is the human permanent dental formula?', a: 'I 2/2, C 1/1, PM 2/2, M 3/3 = 16 × 2 = 32 teeth.' },
      { q: 'Which teeth form the carnassial pair in Carnivora?', a: 'Upper last premolar (P4) and lower first molar (m1).' },
    ],
    workedExamAnswers: [
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Explain the types of mammalian teeth based on crown morphology with examples.',
        answer: '1. Bunodont: Low, rounded cusps for crushing mixed diet (Homo sapiens, Sus). 2. Secodont: Sharp, blade-like cusps for cutting meat; includes carnassials P4/m1 in Felis/Canis. 3. Selenodont: Crescent-shaped vertical enamel folds in cud-chewing ruminants (Bos, Cervus). 4. Lophodont: Transverse ridged lophs for grinding tough vegetation (Elephas, Equus).',
      },
    ],
    advancedNotes:
      'Tribosphenic molars represent the ancestral therian mammal condition combining shearing trigon and crushing talonid basin.',
    referenceIds: ['u3-r1', 'u3-r19', 'u3-r20', 'u3-r21', 'u5-r1'],
  },

  // ══════════════════════════════════════════════════════════════
  // UNIT IV: Integumentary & Skeletal Systems
  // ══════════════════════════════════════════════════════════════
  'u4-integument': {
    learningObjectives: [
      'Compare epidermis and dermis across fishes, amphibians, reptiles, birds, and mammals.',
      'Distinguish epidermal keratinized derivatives (feathers, hair, claws, horns) from dermal ossified derivatives (fish scales, antlers, osteoderms).',
    ],
    prerequisites: [
      'Ectodermal vs. mesodermal tissue origins.',
    ],
    inSimpleTerms:
      'Vertebrate skin has two layers: an outer epidermis (making claws, scales of reptiles, feathers, and hair) and an inner dermis (making bony fish scales, deer antlers, and turtle shell plates). Moving from water to land turned slimy fish/amphibian skin into dry, waterproof keratinized armour.',
    technicalDefinition:
      'The vertebrate integument consists of a stratified ectodermal epidermis (with stratum germinativum and keratinizing stratum corneum in tetrapods) overlying a mesodermal fibrous dermis, giving rise to distinct epidermal and dermal appendages.',
    structureFunctionTable: [
      { structure: 'Placoid / Cycloid / Ctenoid Scales', location: 'Dermis (Pisces)', function: 'Dermal denticles or flexible bony plates' },
      { structure: 'Epidermal Scales & Scutes', location: 'Epidermis (Reptilia)', function: 'Beta-keratinized barrier against desiccation' },
      { structure: 'Feathers (Contour, Down, Filoplume)', location: 'Epidermis (Aves)', function: 'Aerodynamic lift, insulation, display' },
      { structure: 'True Horns vs. Antlers', location: 'Epidermal sheath vs. Dermal bone', function: 'Permanent keratinized sheath over bone core (bovids) vs. shed seasonal dermal bone (cervids)' },
    ],
    commonMistakes: [
      'Confusing fish dermal scales with reptile epidermal scales—they are NOT homologous.',
      'Thinking deer antlers are epidermal horns—antlers are annual dermal bone growths covered temporarily by vascular velvet.',
    ],
    quickRecall: [
      { q: 'Which two skin glands are modified mammary glands in mammals?', a: 'Apocrine/sweat-like mammary glands; sebaceous and eccrine/apocrine sweat glands also characterize mammalian skin.' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Name the layers of skin proper.',
        answer: 'Epidermis (avascular ectodermal epithelium) and dermis (vascular connective tissue). The hypodermis lies beneath them.',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Distinguish a cycloid and a ctenoid scale.',
        answer: 'Cycloid scales have a smooth exposed posterior edge. Ctenoid scales have comb-like ctenii along the exposed posterior margin.',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Differentiate antler and bovid horn.',
        answer: 'An antler (cervids) is solid dermal bone covered temporarily by velvet and cast periodically. A typical bovid horn has a persistent bony core covered by a permanent keratin sheath.',
      },
      {
        marks: '4M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Draw and explain a typical vertebrate skin section.',
        answer: 'Start with the avascular, stratified epithelial epidermis above a basement interface. Beneath it, the dermis contains connective tissue, blood vessels, and nerves. The subcutaneous hypodermis below may contain adipose tissue and joins skin to deeper structures.',
      },
      {
        marks: '4M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Compare the common forms of fish scales.',
        answer: 'Placoid denticles are tooth-like with dentine, pulp, enameloid cap, and basal plate. Ganoid scales are often rhomboid and bear hard ganoine. Classical cosmoid scales contain cosmine. Cycloid and ctenoid are thin elasmoid scales distinguished by smooth vs. combed (ctenii) posterior margins.',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Differentiate between epidermal and dermal derivatives of vertebrate skin.',
        answer: 'Epidermal derivatives arise from stratum corneum/germinativum and consist of keratin: reptilian scales, claws, nails, hooves, avian feathers/beaks, mammalian hair, true bovid horns, and skin glands (mucous, poison, uropygial, sebaceous, sweat, mammary). Dermal derivatives arise from mesodermal dermis and consist of bone/dentine: fish placoid, ganoid, cycloid, and ctenoid scales, osteoderms, and cervid antlers.',
      },
    ],
    advancedNotes:
      'Sauropsids express both alpha- and beta-keratins (forming stiff feathers and claws), whereas mammals rely exclusively on alpha-keratins.',
    referenceIds: ['u4-r1', 'u4-r3', 'u4-r4', 'u4-r5', 'u4-r6', 'u4-r7', 'u4-r8', 'u4-r9'],
  },

  'u4-skeletal': {
    learningObjectives: [
      'Trace the evolution of jaw suspension (autodiastylic, amphistylic, hyostylic, autostylic, craniostylic).',
      'Map the fate of visceral arches I–VII from fishes to mammalian ear ossicles and laryngeal cartilages.',
    ],
    prerequisites: [
      'Three skull components: neurocranium, dermatocranium, splanchnocranium.',
    ],
    inSimpleTerms:
      'Ancient fish gill arches didn’t disappear when vertebrates walked onto land—the first arch became our jaws and two middle-ear bones (malleus and incus), the second arch became the stapes, and the remaining arches became our voice box (larynx) and hyoid.',
    technicalDefinition:
      'The splanchnocranium (visceral skeleton) comprises seven embryonic pharyngeal arch cartilages whose modification explains both vertebrate jaw suspension evolution (Reichert-Gaupp theory of middle ear ossicles) and pharyngeal support.',
    structureFunctionTable: [
      { structure: 'Arch I (Mandibular)', location: 'Palatoquadrate + Meckel’s cartilage', function: 'Jaws in fishes -> Incus (quadrate) & Malleus (articular) in mammals' },
      { structure: 'Arch II (Hyoid)', location: 'Hyomandibula + Ceratohyal', function: 'Jaw prop in sharks -> Columella/Stapes + anterior hyoid in tetrapods' },
      { structure: 'Arches III–VII (Branchial)', location: 'Pharyngeal wall', function: 'Gill support in fishes -> Hyoid body & laryngeal cartilages (thyroid, cricoid, arytenoid)' },
    ],
    commonMistakes: [
      'Reversing the mammalian ossicle homologies: Quadrate = Incus, Articular = Malleus, Hyomandibula = Stapes.',
    ],
    quickRecall: [
      { q: 'Which bone forms the sole jaw joint in mammals (craniostylic suspension)?', a: 'Dentary articulating with the squamosal (temporomandibular joint).' },
    ],
    workedExamAnswers: [
      {
        marks: '2M',
        sourceLabel: 'DCZO-502 Feb/Mar 2024 (Q7, Cross-Unit Paraphrased)',
        question: 'Distinguish anapsid and diapsid skulls.',
        answer: 'An anapsid skull pattern has no temporal fenestrae behind the orbit. The ancestral diapsid pattern has two temporal openings on each side behind the orbit (the eye socket is excluded from the count).',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Name the bones at a mammalian jaw joint.',
        answer: 'Dentary (lower jaw) and squamosal (cranial bone, incorporated into the squamous region of the temporal bone in humans).',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Define hyostyly.',
        answer: 'Jaw suspension in which the hyomandibula of the second (hyoid) arch supplies a principal support of the jaw apparatus.',
      },
      {
        marks: '2M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Give two first-arch mammalian ear derivatives.',
        answer: 'The malleus (homologous to the articular) and the incus (homologous to the quadrate).',
      },
      {
        marks: '4M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'Explain the difference between axial and appendicular skeleton.',
        answer: 'The axial skeleton is the longitudinal framework of skull, vertebral column, ribs, and sternum where present. The appendicular skeleton consists of the paired appendages and their girdles (pectoral girdle supporting forelimbs via glenoid; pelvic girdle supporting hindlimbs via acetabulum).',
      },
      {
        marks: '4M',
        sourceLabel: 'Original Unit IV Practice',
        question: 'What is the fate of the first three arches in a human reference scheme?',
        answer: 'Arch 1 contributes jaw-associated structures, malleus, and incus. Arch 2 (Reichert’s cartilage) contributes the stapes, styloid process/stylohyoid ligament, and lesser horn + upper body of hyoid. Arch 3 contributes the greater horn and lower body of hyoid (Arches 4 & 6 form laryngeal cartilages).',
      },
      {
        marks: '4M',
        sourceLabel: 'Exam Practice (Model Answer)',
        question: 'Explain the fate of the first two visceral arches in mammals (Reichert-Gaupp theory).',
        answer: 'In non-mammalian gnathostomes, the quadrate (posterior palatoquadrate, Arch I) and articular (posterior Meckel’s cartilage, Arch I) form the primary jaw joint, while the hyomandibula (Arch II) forms the columella/stapes. In mammals, the dentary expands to articulate directly with the squamosal (craniostylic suspension), freeing the articular to become the malleus, the quadrate to become the incus, and the hyomandibula/columella to remain as the stapes—forming the three-ossicle middle ear.',
      },
      {
        marks: '8M',
        sourceLabel: 'Original Unit IV Question',
        question: 'Compare vertebrate jaw suspension types and explain the evolutionary transition to the mammalian jaw joint.',
        answer: 'Jaw suspension describes how the mandibular jaws are supported relative to the cranium: (1) Amphistyly: direct palatoquadrate contact plus hyomandibular support (some sharks). (2) Hyostyly: hyomandibula provides principal support while direct ties are loose/reduced (many sharks & teleosts). (3) Holostyly & non-mammalian tetrapods: chimaeras fuse the upper jaw to the braincase; typical non-mammalian tetrapods have direct cranial support (metautostyly) with a quadrate–articular jaw joint. (4) Mammals (craniostyly): secondary dentary–squamosal jaw joint; quadrate → incus, articular → malleus, and hyomandibula → stapes.',
      },
    ],
    advancedNotes:
      'Transition from articular-quadrate to dentary-squamosal jaw articulation is exquisitely preserved in cynodont fossils such as Diarthrognathus, which temporarily possessed a double jaw joint.',
    referenceIds: ['u4-r1', 'u4-r10', 'u4-r11', 'u4-r12', 'u4-r13', 'u4-r14', 'u4-r15', 'u4-r16'],
  },
};
