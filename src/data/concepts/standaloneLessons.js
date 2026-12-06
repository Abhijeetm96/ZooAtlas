// Zoology Atlas V14 — Standalone Ordered Academic Content Blocks (`detailedContentBlocks`)
// Eliminates shared legacy-section dependence so every normalized concept is a self-contained lesson.

export const BESPOKE_CONTENT_BLOCKS = {
  'u3-c12-vertebrate-order-atlas': [
    {
      type: 'heading',
      level: 2,
      text: 'Complete Vertebrate Order Atlas (Cyclostomata & Pisces to Mammalia)',
    },
    {
      type: 'paragraph',
      text: 'This standalone order atlas unifies living vertebrate orders across **Fishes** (Eschmeyer’s Catalog of Fishes, accessed 2026), **Amphibia & Reptilia** (Australian Museum Herpetology), **Aves** (IOC World Bird List v14.2), and **Mammalia** (ASM Mammal Diversity Database, accessed 2026). Where traditional B.Sc. exam headings differ from modern phylogenetic classifications, both are explicitly noted.',
    },
    {
      type: 'comparativeTable',
      title: 'Cartilaginous & Bony Fish Orders (Representative Scheme)',
      columns: ['Group / Order', 'Representative Example', 'Key Diagnostic Cue'],
      rows: [
        ['Chondrichthyes · Carcharhiniformes', 'Dogfish (Scyliorhinus), Hammerhead', 'Ground sharks; 5 lateral gill slits, nictitating fold'],
        ['Chondrichthyes · Lamniformes / Squaliformes', 'Great white / Spiny dogfish (Squalus)', 'Mackerel sharks / dorsal fin spines, anal fin absent'],
        ['Chondrichthyes · Rajiformes / Myliobatiformes', 'Skate / Stingray, Manta', 'Ventral gill slits; skates lay egg cases; stingrays have tail spine'],
        ['Chondrichthyes · Torpediniformes / Rhinopristiformes', 'Electric ray (Torpedo) / Sawfish (Pristis)', 'Paired electric organs / toothed rostrum with ventral gills'],
        ['Chondrichthyes · Chimaeriformes (Holocephali)', 'Rabbitfish (Chimaera)', 'Fleshy gill cover + crushing tooth plates'],
        ['Actinopterygii · Polypteriformes / Acipenseriformes', 'Bichir / Sturgeon (Acipenser)', 'Dorsal finlets / bony scutes & heterocercal tail'],
        ['Actinopterygii · Cypriniformes / Siluriformes', 'Rohu (Labeo rohita) / Catfish (Clarias)', 'Pharyngeal teeth / sensory barbels (Clarias is Siluriformes, not Cypriniformes)'],
        ['Actinopterygii · Anguilliformes / Syngnathiformes', 'Freshwater eel (Anguilla) / Seahorse', 'Catadromous, pelvic fins absent / tubular snout, male brooding'],
        ['Sarcopterygii · Coelacanthiformes / Ceratodontiformes', 'Latimeria / Neoceratodus, Protopterus, Lepidosiren', 'Fleshy lobed fins; living lungfishes with diphycercal tail & lungs'],
      ],
    },
    {
      type: 'comparativeTable',
      title: 'Living Amphibian (3 Orders) & Non-Avian Reptile (4 Orders)',
      columns: ['Class / Order', 'Representative Example', 'Key Diagnostic Cue'],
      rows: [
        ['Amphibia · Anura (Salientia)', 'Hoplobatrachus, Duttaphrynus, Alytes', 'Tailless adults, elongated hindlimbs for jumping; tadpole larva'],
        ['Amphibia · Caudata (Urodela)', 'Ambystoma, Salamandra, Tylototriton', 'Retain post-cloacal tail as adults; limbs usually present'],
        ['Amphibia · Gymnophiona (Apoda)', 'Ichthyophis, Uraeotyphlus', 'Limbless burrowing caecilians with ring-like annuli & sensory tentacles'],
        ['Reptilia · Testudines (Chelonia)', 'Testudo, Chelonia', 'Dorsal carapace + ventral plastron; nested within Diapsida phylogenetically'],
        ['Reptilia · Rhynchocephalia', 'Sphenodon punctatum (Tuatara)', 'Sister lineage to Squamata; 3rd parietal eye'],
        ['Reptilia · Squamata', 'Calotes, Varanus, Naja naja', 'Periodic ecdysis & skull kinesis (lizards & Serpentes)'],
        ['Reptilia · Crocodylia', 'Crocodylus, Gavialis (Gharial)', 'Dermal armour, secondary bony palate, 4-chambered heart (Archosauria)'],
      ],
    },
    {
      type: 'comparativeTable',
      title: 'Living Bird Orders (IOC Scheme) & Mammal Orders (MDD Scheme)',
      columns: ['Group / Order', 'Representative Example', 'Key Diagnostic Cue'],
      rows: [
        ['Aves · Palaeognathae (Struthioniformes–Tinamiformes)', 'Ostrich, Emu, Kiwi, Tinamou', 'Ratites are flightless, but Tinamiformes can fly'],
        ['Aves · Galloanserae (Galliformes & Anseriformes)', 'Indian peafowl, Bar-headed goose', 'Landfowl & waterfowl clade'],
        ['Aves · Neoaves (Accipitriformes vs. Falconiformes)', 'Black kite, Golden eagle vs. Peregrine falcon', 'Convergent raptorial habit; separate orders in IOC classification'],
        ['Aves · Neoaves (Passeriformes, Columbiformes, Sphenisciformes)', 'House sparrow, Rock pigeon, Penguin', 'Perching songbirds / pigeons / flightless wing-propelled divers'],
        ['Mammalia · Monotremata', 'Platypus, Short-beaked echidna', 'Egg-laying mammals with cloaca & nippleless mammary glands'],
        ['Mammalia · Marsupialia (Diprotodontia, Didelphimorphia)', 'Kangaroo, Koala, Opossum', 'Early birth, prolonged suckling; forward lower incisors in Diprotodontia'],
        ['Mammalia · Placentalia (Chiroptera, Rodentia, Lagomorpha)', 'Bat, Rat, Rabbit', 'Powered flight / 1 pair upper incisors / 2 pairs upper incisors (peg teeth)'],
        ['Mammalia · Placentalia (Artiodactyla incl. Cetacea, Perissodactyla)', 'Cattle, Deer, Whale, Dolphin; Horse, Rhino', 'Cetaceans nest inside Artiodactyla in MDD (traditional exams list Cetacea separately)'],
      ],
    },
    {
      type: 'scientificNote',
      title: 'Taxonomy Version & Exam Framing Note',
      text: 'Traditional B.Sc. syllabi list Pisces, Reptilia, and Aves as separate classes and Cetacea as a separate mammalian order. Modern phylogenetics recognises Pisces and non-avian Reptilia as paraphyletic (tetrapods nest inside Sarcopterygii; birds nest inside Sauropsida/Archosauria) and places Cetacea inside Artiodactyla. Always state the syllabus heading clearly and add the modern clade relationship in one sentence.',
    },
  ],

  'u5-c07-pancreas-zymogens-hormones': [
    {
      type: 'heading',
      level: 2,
      text: 'Pancreatic Exocrine Acini, Zymogen Activation & Gut Hormones',
    },
    {
      type: 'detailedExplanation',
      text: 'The vertebrate pancreas is a dual **exocrine–endocrine** organ. Exocrine **acinar cells** synthesise digestive enzymes—including amylase, lipase, nucleases, and inactive protease precursors (**zymogens** such as trypsinogen, chymotrypsinogen, and procarboxypeptidase)—while **ductal cells** secrete **bicarbonate-rich fluid** into the duodenum to neutralise acidic gastric chyme. Separately, endocrine **Islets of Langerhans** release **insulin** and **glucagon** directly into the bloodstream (not into pancreatic juice).',
    },
    {
      type: 'physiologicalFlowchart',
      title: 'Luminal Zymogen Activation Cascade (Autodigestion Prevention)',
      steps: [
        'Pancreatic acini secrete inactive Trypsinogen into pancreatic duct',
        'Duodenal brush-border Enteropeptidase cleaves Trypsinogen -> active Trypsin',
        'Active Trypsin autocatalyses more Trypsinogen & activates Chymotrypsinogen / Procarboxypeptidase',
        'Active proteases hydrolyse dietary proteins into small peptides & amino acids',
      ],
    },
    {
      type: 'comparativeTable',
      title: 'Hormonal Coordination of Upper Gastrointestinal Secretion',
      columns: ['Hormone', 'Primary Stimulus', 'Target Organ & Action'],
      rows: [
        ['Gastrin', 'Peptides / stomach distension', 'Stimulates gastric parietal cells (HCl) & motility'],
        ['Secretin', 'Acidic chyme entering duodenum', 'Stimulates pancreatic duct cells & biliary ducts to secrete bicarbonate'],
        ['Cholecystokinin (CCK)', 'Fat & protein digestion products in duodenum', 'Stimulates pancreatic acinar enzyme secretion & gallbladder contraction'],
      ],
    },
    {
      type: 'scientificNote',
      title: 'Physiological Precision Note',
      text: 'Brush-border **enteropeptidase** (enterokinase) *initiates* trypsinogen activation in the intestinal lumen; newly formed **trypsin** then amplifies the cascade by activating additional trypsinogen and all other pancreatic zymogens.',
    },
  ],

  'u6-c01-cutaneous-respiration': [
    {
      type: 'heading',
      level: 2,
      text: 'External vs. Cellular Respiration & Comparative Cutaneous Gas Exchange',
    },
    {
      type: 'detailedExplanation',
      text: '**External respiration** encompasses bulk ventilation of air or water and passive diffusion of O₂ and CO₂ across a wet respiratory membrane into blood, whereas **cellular respiration** refers to intracellular mitochondrial oxidation of organic fuels to synthesise ATP. Across vertebrates, **cutaneous respiration** uses a thin, moist, well-perfused epidermis as a gas-exchange surface.',
    },
    {
      type: 'bullets',
      title: 'Comparative Vertebrate Respiratory Skin',
      items: [
        '**Lissamphibia (Frogs, Salamanders, Caecilians):** Thin, non-keratinised, mucous-gland-rich skin with dense subepidermal capillaries; lungless salamanders (Plethodontidae) perform **100% cutaneous + buccopharyngeal** gas exchange, while frogs eliminate most CO₂ across skin even when using lungs for O₂.',
        '**Fishes (*Anguilla*, *Periophthalmus*):** Eels and amphibious mudskippers obtain substantial O₂ across vascularised skin during overland or hypoxic excursions.',
        '**Reptiles (Softshell Turtles *Trionyx*, Sea Snakes *Hydrophis*):** Most reptiles have thick β-keratinised scales that block cutaneous diffusion, but aquatic softshell turtles and sea snakes exchange gases across vascular buccopharyngeal linings or thinner skin.',
      ],
    },
  ],

  'u6-c06-respiratory-surface-mechanics': [
    {
      type: 'heading',
      level: 2,
      text: 'Biophysical Principles of Respiratory Surface Design',
    },
    {
      type: 'detailedExplanation',
      text: 'Every vertebrate gas-exchange organ—whether amphibian skin, teleost gill lamellae, avian parabronchi, or mammalian alveoli—is constrained by **Fick’s First Law of Diffusion**: rate of gas transfer is proportional to diffusion coefficient ($D$), surface area ($A$), and partial-pressure gradient ($\\Delta P$), and inversely proportional to diffusion distance ($\\Delta x$).',
    },
    {
      type: 'comparativeTable',
      title: 'Four Design Rules & Vertebrate Solutions',
      columns: ['Design Requirement', 'Biophysical Role', 'Vertebrate Structural Solution'],
      rows: [
        ['Large Surface Area (A)', 'Maximises sites for O₂/CO₂ flux', 'Secondary gill lamellae; ~300–480 million mammalian alveoli'],
        ['Thin Diffusion Barrier (Δx)', 'Minimises diffusion time (scales with Δx²)', 'Squamous lamellar epithelium / alveolar Type I pneumocyte + capillary endothelium (<1 μm)'],
        ['Moist Surface Film', 'Gases must dissolve in water before crossing membranes', 'Mucous skin glands (amphibians); aquatic medium (fishes); alveolar surfactant lining (mammals)'],
        ['Ventilation–Perfusion Gradient (ΔP)', 'Prevents equilibration stagnation', 'Counter-current gill flow (fishes); unidirectional air-sac flow (birds); tidal negative pressure (mammals)'],
      ],
    },
  ],

  'u6-c07-chondrichthyes-vs-teleost-gills': [
    {
      type: 'heading',
      level: 2,
      text: 'Cartilaginous vs. Bony Fish Gills & Swim Bladder Evolution',
    },
    {
      type: 'detailedExplanation',
      text: 'In **Chondrichthyes** (*Scoliodon*), each gill arch bears a fleshy **interbranchial septum** that extends beyond the gill filaments and forms external flaps protecting **5–7 pairs of uncovered gill slits** (plus an anterior **spiracle**). In **Osteichthyes** (teleosts like *Labeo*), the interbranchial septum is reduced so **4 pairs of holobranchs** hang freely inside a single chamber covered by a bony **operculum**, enabling a continuous dual-pump buccal–opercular suction stream.',
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-gill-types',
      caption: 'Comparative septate elasmobranch gill vs. operculate teleost gill and counter-current lamellar flow.',
    },
    {
      type: 'bullets',
      title: 'Swim Bladder Types & Lung Homology',
      items: [
        '**Evolutionary Homology:** Paired ventral lungs arose in basal osteichthyans (retained in Dipnoi and tetrapods) and shifted dorsally in actinopterygians to form the hydrostatic **swim bladder**.',
        '**Physostomous Swim Bladder:** Retains an open **pneumatic duct** to the oesophagus (e.g., carps, eels); filled by gulping air at the surface.',
        '**Physoclistous Swim Bladder:** Duct closes in adults; gas volume is regulated by O₂ secretion from a vascular **gas gland / rete mirabile** and resorption via the **oval**.',
      ],
    },
  ],

  'u6-c08-mammalian-alveoli-diaphragm': [
    {
      type: 'heading',
      level: 2,
      text: 'Mammalian Alveolar Lungs & Diaphragmatic Negative-Pressure Ventilation',
    },
    {
      type: 'detailedExplanation',
      text: 'Mammalian lungs are **bronchoalveolar** organs branching dichotomously (`Trachea → bronchi → bronchioles → terminal & respiratory bronchioles → alveolar ducts → alveoli`). Gas exchange occurs across paper-thin **Type I squamous pneumocytes**, while **Type II pneumocytes** secrete **pulmonary surfactant** (dipalmitoylphosphatidylcholine + proteins) to lower surface tension and prevent alveolar collapse.',
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-mammalian-alveoli',
      caption: 'Mammalian bronchoalveolar unit and alveolar-capillary gas exchange interface.',
    },
    {
      type: 'physiologicalFlowchart',
      title: 'Negative-Pressure Diaphragmatic Inspiration',
      steps: [
        'Muscular diaphragm contracts & flattens; external intercostals elevate ribcage',
        'Thoracic cavity volume increases -> intrapleural & intra-alveolar pressure drops below atmospheric',
        'Air flows passively down pressure gradient into alveoli',
        'Elastic recoil & diaphragm relaxation drive passive quiet expiration',
      ],
    },
  ],

  'u7-c07-crocodilian-foramen-panizza': [
    {
      type: 'heading',
      level: 2,
      text: 'Crocodilian Four-Chambered Heart, Foramen of Panizza & Diving Shunts',
    },
    {
      type: 'detailedExplanation',
      text: 'Unlike lizards, snakes, and turtles, **Crocodylia** (*Crocodylus*, *Gavialis*, *Alligator*) possess a **complete interventricular septum** separating left and right ventricles. However, two systemic aortae arise separately: the **right systemic aorta** exits the left ventricle, whereas the **left systemic aorta** exits the right ventricle alongside the pulmonary trunk, linked at their base by the **Foramen of Panizza**.',
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-foramen-panizza',
      caption: 'Crocodilian cardiac septation, Foramen of Panizza, and right-to-left shunting during apnoea.',
    },
    {
      type: 'bullets',
      title: 'Air-Breathing vs. Diving Physiology (Axelsson et al., 1996)',
      items: [
        '**Normal Air Breathing:** High left-ventricular systemic pressure keeps the left aortic valve closed and pushes oxygenated blood through the Foramen of Panizza into both systemic aortae.',
        '**Submerged Diving (Apnoea):** Contraction of the **cog-tooth valve** at the base of the pulmonary trunk raises pulmonary resistance, diverting right-ventricular venous blood directly into the left systemic aorta (**right-to-left shunt**), conserving energy and supplying O₂-depleted blood for digestive acid secretion.',
      ],
    },
  ],

  'u7-c08-nephron-osmoregulation-excretion': [
    {
      type: 'heading',
      level: 2,
      text: 'Nitrogenous Waste Strategies & Comparative Renal Osmoregulation',
    },
    {
      type: 'detailedExplanation',
      text: 'Vertebrate kidneys integrate metabolic nitrogen disposal with water balance. While all nephrons perform ultrafiltration, tubular reabsorption, and tubular secretion, only **birds and mammals** possess a **Loop of Henle** capable of generating a hyperosmotic renal medulla to produce concentrated urine.',
    },
    {
      type: 'comparativeTable',
      title: 'Ammonotelism, Ureotelism & Uricotelism Across Vertebrates',
      columns: ['Strategy', 'Primary Waste', 'Water Cost & Toxicity', 'Representative Vertebrates'],
      rows: [
        ['Ammonotelism', 'Ammonia (NH₃ / NH₄⁺)', 'Highly toxic; requires abundant water', 'Most teleost fishes, aquatic amphibian larvae (tadpoles)'],
        ['Ureotelism', 'Urea', 'Moderate toxicity; water-soluble; osmoregulatory role in sharks', 'Elasmobranchs (retain urea + TMAO), adult amphibians, mammals'],
        ['Uricotelism', 'Uric acid', 'Low toxicity; precipitates as semisolid paste; ideal for cleidoic eggs', 'Non-avian reptiles, birds (Aves)'],
      ],
    },
  ],

  'u8-c06-cerebral-cortex-pallium-evolution': [
    {
      type: 'heading',
      level: 2,
      text: 'Telencephalic Pallium Evolution: Archipallium, Paleopallium, Neopallium & DVR',
    },
    {
      type: 'detailedExplanation',
      text: 'The dorsal roof of the telencephalon (**pallium**) diversifies dramatically across vertebrates. In anamniotes, the pallium remains thin and unlayered; in sauropsids (reptiles and birds), the **dorsal ventricular ridge (DVR)** and **hyperpallium (wulst)** expand internally; in mammals, the **neopallium (neocortex)** expands externally into a **six-layered** sheet folded into gyri and sulci.',
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-mammal-brain-sagittal',
      caption: 'Mammalian sagittal brain showing expanded convoluted neocortex and corpus callosum.',
    },
    {
      type: 'comparativeTable',
      title: 'Three Pallial Divisions & Sauropsid–Mammalian Homology',
      columns: ['Pallial Region', 'Mammalian Derivative', 'Primary Function / Evolutionary Note'],
      rows: [
        ['Medial Pallium (Archipallium)', 'Hippocampal formation', 'Spatial memory, navigation, limbic consolidation'],
        ['Lateral Pallium (Paleopallium)', 'Piriform / olfactory cortex', 'Primary olfactory processing'],
        ['Dorsal Pallium (Neopallium)', '6-layered Neocortex (Isocortex)', 'Sensory integration, motor planning, cognition; linked by corpus callosum in eutherians'],
        ['Ventral/Lateral Pallium (Sauropsids)', 'Dorsal Ventricular Ridge (DVR) & Nidopallium', 'Formerly mislabelled "striatum" in birds; Reiner et al. (2004) showed true pallial circuits'],
      ],
    },
  ],

  'u8-c07-cerebellum-optic-olfactory-trends': [
    {
      type: 'heading',
      level: 2,
      text: 'Comparative Olfactory, Optic & Cerebellar Trends Across Vertebrates',
    },
    {
      type: 'detailedExplanation',
      text: 'Comparative neuroanatomy reveals a clear **encephalization** and **sensorimotor shift**: (1) **Olfactory bulbs** dominate fishes and amphibians but shrink in microsmatic birds and primates; (2) **Optic lobes (corpora bigemina)** in the midbrain serve as the primary visual centre in fishes, amphibians, reptiles, and birds, whereas mammals shift primary vision to the occipital neocortex and subdivide the midbrain roof into **four corpora quadrigemina**; (3) **Cerebellar size and foliation** track 3D locomotor complexity—huge in active sharks, birds (flight), and mammals (paired with pons Varolii).',
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-bird-brain',
      caption: 'Avian brain showing hypertrophied foliated cerebellum and large optic lobes.',
    },
  ],
};

function scopePointersForConcept(concept, pointer) {
  if (!pointer || !pointer.points) return [];
  const rawPoints = pointer.points.map((pt) => {
    const text = typeof pt === 'string' ? pt : pt.text || '';
    const subpoints = typeof pt === 'string' ? [] : pt.subpoints || [];
    return { text, subpoints };
  });

  // If the concept has bespoke keywords/title focus inside a shared section, prioritize matching points first
  const titleWords = (concept.title || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 5 && !['system', 'evolution', 'comparative', 'anatomy', 'across', 'vertebrates'].includes(w));

  if (titleWords.length === 0) return rawPoints;

  const matched = rawPoints.filter((p) => {
    const hay = `${p.text} ${p.subpoints.join(' ')}`.toLowerCase();
    return titleWords.some((w) => hay.includes(w));
  });

  return matched.length > 0 ? matched : rawPoints;
}

export function buildStandaloneBlocksForConcept(concept, unitById, v5Modules, resolvedResources) {
  const bespoke = BESPOKE_CONTENT_BLOCKS[concept.id];
  const blocks = [];

  if (concept.learningObjectives?.length > 0) {
    blocks.push({
      type: 'bullets',
      title: 'Learning Objectives',
      items: concept.learningObjectives,
    });
  }

  // Core conceptual framing unique to this concept
  blocks.push({
    type: 'definition',
    simpleExplanation: concept.simpleExplanation,
    technicalDefinition: concept.technicalDefinition,
  });

  // Primary scientific figure right beside/after the core explanation it supports
  if (concept.primaryDiagramId) {
    const primaryFig = (resolvedResources?.diagrams || []).find((d) => d.id === concept.primaryDiagramId)
      || (resolvedResources?.diagrams || [])[0];
    if (primaryFig) {
      blocks.push({
        type: 'scientificFigure',
        diagramId: primaryFig.id,
        caption: primaryFig.title || concept.title,
      });
    }
  }

  if (bespoke && bespoke.length > 0) {
    blocks.push(...bespoke);
  } else {
    // Scoped structured academic content extracted specifically for this concept
    const unit = unitById[concept.unitId];
    const topic = unit?.topics?.find((t) => t.id === concept.parentTopicId);
    const pointer = topic?.pointers?.find((p) => p.id === concept.sectionId);
    const scopedPoints = scopePointersForConcept(concept, pointer);

    if (scopedPoints.length > 0) {
      blocks.push({
        type: 'heading',
        level: 2,
        text: concept.title,
      });
      for (const sp of scopedPoints) {
        blocks.push({
          type: 'detailedExplanation',
          text: sp.text,
          subpoints: sp.subpoints,
        });
      }
    }

    // Supporting figures (excluding primaryDiagramId already placed above)
    const secondaryFigs = (resolvedResources?.diagrams || []).filter(
      (d) => d.id !== concept.primaryDiagramId
    );
    for (const fig of secondaryFigs) {
      blocks.push({
        type: 'scientificFigure',
        diagramId: fig.id,
        caption: fig.title,
      });
    }
  }

  // Concept-level structure-function table if present
  if (concept.structureFunction?.length > 0) {
    blocks.push({
      type: 'comparativeTable',
      title: 'Structure & Function Relationships',
      columns: ['Structure / Taxon', 'Location / Scope', 'Function / Significance'],
      rows: concept.structureFunction.map((r) => [r.structure, r.location, r.function]),
    });
  }

  // Concept-level common mistakes / caveats
  if (concept.commonMistakes?.length > 0) {
    blocks.push({
      type: 'scientificNote',
      title: 'Common Exam Traps & Scientific Caveats',
      items: concept.commonMistakes,
    });
  }

  // Concept-level quick recall
  if (concept.quickRecall?.length > 0) {
    for (const qr of concept.quickRecall) {
      blocks.push({
        type: 'recallQuestion',
        question: qr.q,
        answer: qr.a,
      });
    }
  }

  // Concept-level worked exam answers
  const worked = [
    ...(concept.worked2M || []).map((a) => ({ marks: '2M', ...a })),
    ...(concept.worked4M || []).map((a) => ({ marks: '4M', ...a })),
    ...(concept.worked8M || []).map((a) => ({ marks: '8M', ...a })),
  ];
  for (const w of worked) {
    blocks.push({
      type: 'workedExamAnswer',
      ...w,
    });
  }

  return blocks;
}
