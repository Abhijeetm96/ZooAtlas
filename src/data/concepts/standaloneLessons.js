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
      text: 'Cutaneous & Buccopharyngeal Respiration Across Vertebrates',
    },
    {
      type: 'detailedExplanation',
      text: '**Cutaneous respiration** uses a thin, **scaleless, richly vascularized epidermis** kept continuously moist by dermal **mucous glands**, underlain by dense subepidermal capillary beds (supplied in amphibians by the **pulmocutaneous arch**). Because dry β-keratinized amniote skin restricts gas diffusion to <1–2%, major cutaneous exchange is restricted to lissamphibians, selected amphibious or migratory fishes, and aquatic reptiles.',
    },
    {
      type: 'comparativeTable',
      title: 'Taxonomic Survey of Cutaneous & Buccopharyngeal Gas Exchange',
      columns: ['Group / Example', 'Respiratory Surface', 'Physiological Share & Ecological Context'],
      rows: [
        ['**Plethodontidae** (Lungless salamanders, e.g., *Plethodon*)', 'Moist skin + buccopharyngeal mucosa', 'Completely lack lungs and adult gills; **100% of O₂ uptake and CO₂ elimination** occurs across skin and throat'],
        ['**Adult Frogs** (*Rana*, *Bufo*)', 'Skin + buccopharynx + saccular lungs', 'Active split: skin takes **~30–35% O₂** (higher in cold water) and dumps **>75% CO₂**; switches to **100% cutaneous** during winter hibernation & summer aestivation in damp mud'],
        ['**Buccopharyngeal Cavity** (Frogs & Salamanders)', 'Vascular oral & pharyngeal lining', 'Rhythmic throat floor oscillations ventilate mouth while **glottis stays closed**'],
        ['**Fishes** (*Anguilla*, *Periophthalmus*)', 'Vascularized epidermis & opercular/buccal chambers', 'Eels (*Anguilla*) absorb up to **~60% O₂** via wet skin during damp overland migrations; mudskippers (*Periophthalmus*) combine skin + buccal exchange on mudflats'],
        ['**Aquatic Reptiles** (*Trionyx*, *Hydrophis*, *Pelamis*)', 'Thinned skin & pharyngeal papillae', 'Softshell turtles and sea snakes exchange substantial CO₂ (and supplemental O₂) underwater during prolonged dives'],
      ],
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-amphibian-lung',
      caption: 'Internal anatomy of an anuran amphibian showing the simple saccular lungs that partner with moist vascular skin and buccopharyngeal mucosa.',
    },
    {
      type: 'scientificNote',
      title: 'Physiological Trap: Why Frogs Offload Most CO₂ Through Skin',
      text: 'CO₂ is roughly **25–30× more soluble** in water and hydrated tissue than O₂. Consequently, even while an active frog relies primarily on its lungs for O₂ uptake (~65–70%), **more than 75% of metabolic CO₂** diffuses effortlessly outward across the moist skin.',
    },
  ],

  'u6-c02-branchial-countercurrent': [
    {
      type: 'heading',
      level: 2,
      text: 'External, Pouch & Internal Gills and Counter-Current Exchange',
    },
    {
      type: 'detailedExplanation',
      text: 'Aquatic habitats hold far less O₂ than air, driving specialized **branchial architectures**. **External gills** are filamentous, vascularized **ectodermal outgrowths** projecting freely into stagnant water—seen in **amphibian tadpoles**, **paedomorphic/neotenic urodeles** (*Necturus*, *Proteus*, Axolotl *Ambystoma*), and **larval lungfishes** (*Protopterus*, *Lepidosiren*). By contrast, **internal gills** are endodermal, sheltered inside pharyngeal pouches or an opercular cavity.',
    },
    {
      type: 'bullets',
      title: 'Lamprey Pouch Gills vs. Gnathostome Internal Gill Architecture',
      items: [
        '**Lamprey Pouch Gills** (*Petromyzon* — Agnatha): **7 pairs of spherical, muscular gill pouches (marsipobranchs)** lined by pleated endodermal lamellae; ventilated via a **velar pump** and muscular branchial basket compression (using **tidal pore inflow/outflow** while attached parasitically, or unidirectional pharyngeal flow when free-swimming).',
        '**Gnathostome Holobranch Plan:** Cartilaginous/bony **gill arches** (bearing anterior food-straining **gill rakers**) support primary gill filaments (**holobranchs**, each formed by two **hemibranchs** on an interbranchial septum).',
        '**Secondary Lamellae & Pillar Cells:** Rows of leaf-like **secondary lamellae** sit along both faces of each primary filament; spool-shaped **pillar cells** brace blood channels supplied by **afferent branchial arteries** and drained by **efferent branchial arteries**.',
        '**Multifunctional Gill Epithelium:** Alongside gas exchange, gill **ionocytes (chloride cells)** drive Na⁺/Cl⁻ osmoregulation, acid-base balance, and **ammonia (NH₃/NH₄⁺) excretion**.',
      ],
    },
    {
      type: 'physiologicalFlowchart',
      title: 'Teleost Dual Buccal-Opercular Two-Pump & Ram Ventilation',
      steps: [
        'Buccal Expansion: Oral valve opens & opercular valve closes → negative buccal pressure draws water into mouth',
        'Buccal Compression + Opercular Expansion: Oral valve shuts; water is pushed & pulled continuously across gill lamellae',
        'Opercular Compression: Opercular valve opens → depleted water exits caudally while overlapping buccal phase restarts',
        'Pelagic Ram Ventilation: Fast swimmers (tuna, mackerel, pelagic sharks) hold mouth open so forward swimming drives steady flow',
      ],
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-gill-types',
      caption: 'Comparison of lamprey spherical pouch gills, elasmobranch septate (lamelliform) gills, and teleost reduced-septum (filiform) gills under an operculum.',
    },
    {
      type: 'scientificNote',
      title: 'Counter-Current (>80%) vs. Co-Current (~50%) Extraction',
      text: 'Inside secondary lamellae, **blood flows opposite (180°) to water**, sustaining a positive **ΔPO₂** along the entire lamellar capillary and extracting **>80% (up to 85–90%) of dissolved O₂**. Hypothetical **co-current (parallel)** flow would equilibrate halfway at **~50% saturation**, stalling further diffusion.',
    },
  ],

  'u6-c03-pulmonary-amphibia-reptilia-mammalia': [
    {
      type: 'heading',
      level: 2,
      text: 'Amphibian Buccal Pump & Reptilian Faveolar / Hepatic-Piston Lungs',
    },
    {
      type: 'detailedExplanation',
      text: 'Lacking complete ribs and a muscular diaphragm, adult frogs and salamanders inflate simple, shallowly septate **saccular lungs** via a **4-stroke positive-pressure buccal force pump** paired with passive elastic recoil. Reptiles abandon positive-pressure swallowing for **negative-pressure aspiration**, expanding deeply partitioned honeycomb **faveolar lungs** through diverse thoracic or visceral mechanisms.',
    },
    {
      type: 'physiologicalFlowchart',
      title: 'Amphibian 4-Stroke Positive-Pressure Buccal Force Pump',
      steps: [
        'Stroke 1 (Buccal Intake): Buccal floor lowers with nares open & glottis shut → fresh air fills mouth cavity',
        'Stroke 2 (Pulmonary Expiration): Glottis opens → elastic recoil of lung wall expels stale air past buccal stream through nares',
        'Stroke 3 (Positive-Pressure Push): Nares close & buccal floor elevates → fresh air is forced down trachea into lungs',
        'Stroke 4 (Breath-Hold): Glottis closes → air stays pressurized inside saccular faveoli for O₂/CO₂ exchange',
      ],
    },
    {
      type: 'comparativeTable',
      title: 'Reptilian Faveolar Lungs & Aspiration Specializations',
      columns: ['Reptilian Lineage', 'Lung Morphology', 'Ventilation Mechanism & Special Adaptations'],
      rows: [
        ['**Lizards** (*Calotes*, *Varanus*)', 'Multichambered **faveolar** (edicular/trabecular) lungs', '**Costal aspiration**: intercostal muscles expand ribcage to lower intrapulmonary pressure'],
        ['**Snakes** (*Naja*, *Vipera*)', 'Marked asymmetry: **left lung vestigial/absent**; elongated right lung', 'Costal aspiration along trunk; posterior right lung forms an avascular saccular air reservoir'],
        ['**Turtles & Tortoises**', 'Spongy faveolar lungs beneath rigid shell', 'Ribs fused to carapace → **pectoral/pelvic girdle & visceral piston** shifts compress/expand lungs'],
        ['**Crocodilians** (*Crocodylus*, *Alligator*)', 'Complex multichambered lungs with **unidirectional bronchial loops**', 'Costal aspiration + **hepatic piston** (*diaphragmaticus* muscle pulls liver caudally); **unidirectional airflow without air sacs** (Farmer & Sanders, 2010)'],
      ],
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-amphibian-lung',
      caption: 'Frog internal anatomy highlighting the paired saccular lungs ventilated by the 4-stroke buccal force pump.',
    },
    {
      type: 'scientificNote',
      title: 'Exam Trap: Crocodilian Diaphragmaticus vs. Mammalian Diaphragm',
      text: 'Although both generate negative pressure, the crocodilian *diaphragmaticus* **muscle** derives from abdominal wall musculature and pulls the **liver** backward (**hepatic piston**), whereas the mammalian **diaphragm** forms a dome-shaped musculotendinous partition between thorax and abdomen.',
    },
  ],

  'u6-c04-avian-parabronchial-lungs': [
    {
      type: 'heading',
      level: 2,
      text: 'Avian Parabronchial Lungs, 9/8 Air Sacs & Two-Cycle Crosscurrent Flow',
    },
    {
      type: 'detailedExplanation',
      text: 'To fuel sustained powered flight and high-altitude crossings (e.g., Bar-headed Geese over the Himalayas), birds decouple **gas exchange** from **ventilation**. Compact, **rigid, inelastic lungs** pressed against the dorsal ribs lack blind alveoli; instead, **9 (or 8) thin-walled, avascular air sacs** act as synchronous bellows driving continuous unidirectional airflow across **parabronchi** lined by hexagonal **atria**, **infundibula**, and microscopic **air capillaries**.',
    },
    {
      type: 'comparativeTable',
      title: 'Avian Standard 9-Sac Plan vs. 8-Sac Variant & Functional Zones',
      columns: ['Component', 'Anatomical Divisions', 'Physiological & Diagnostic Role'],
      rows: [
        ['**Cranial (Anterior) Air Sacs**', 'Paired **cervical (2)** + paired **cranial thoracic (2)** + unpaired **interclavicular (1)**', 'Avascular bellows receiving spent parabronchial air on **In 2** and expelling it out trachea on **Out 2**; extend **pneumatic diverticula** into humerus/sternum'],
        ['**Caudal (Posterior) Air Sacs**', 'Paired **caudal thoracic (2)** + paired **abdominal (2)**', 'Avascular bellows receiving fresh air on **In 1** and driving it caudocranially into parabronchi on **Out 1**'],
        ['**8-Sac Variant**', 'Fused cervical–interclavicular (or fused caudal thoracic) sacs', 'Occurs in many **passerines**, **turkeys**, and some owls/ducks while preserving identical cranial-vs-caudal bellows cycling'],
        ['**Paleopulmo vs. Neopulmo**', 'Dorsal parallel **paleopulmo** vs. lateral anastomosing **neopulmo**', '**Paleopulmo** conducts strictly unidirectional caudocranial flow in all birds; **neopulmo** carries minor bidirectional flow (prominent in songbirds/galliforms)'],
        ['**Syrinx**', 'Located at **tracheobronchial bifurcation** (complete tracheal rings)', 'Unique avian vocal organ using tympaniform membranes and syringeal muscles'],
      ],
    },
    {
      type: 'physiologicalFlowchart',
      title: 'Two-Cycle Air Path (In 1 Back → Out 1 Lung → In 2 Front → Out 2 Outside)',
      steps: [
        'In 1 (Cycle 1 Inspiration): Both sac groups expand; aerodynamic valving steers Parcel 1 straight down primary bronchus into Posterior Air Sacs',
        'Out 1 (Cycle 1 Expiration): Sacs compress; aerodynamic valving prevents backflow and pushes Parcel 1 caudocranially through Paleopulmo Parabronchi (O₂/CO₂ exchange!)',
        'In 2 (Cycle 2 Inspiration): Parcel 1 is drawn forward out of parabronchi into Anterior Air Sacs (while fresh Parcel 2 fills Posterior Sacs)',
        'Out 2 (Cycle 2 Expiration): Parcel 1 exits Anterior Air Sacs → medioventral bronchi → trachea → outside (while Parcel 2 sweeps through parabronchi)',
      ],
    },
    {
      type: 'scientificNote',
      title: 'Crosscurrent (~90°) Exchange & Parcel Model Caveats',
      text: 'Within each parabronchus, **blood capillaries cross air capillaries at ~90°** (**serial crosscurrent exchange**), allowing arterialized blood **PO₂ to exceed end-expired parabronchial PO₂**. **Parcel-model caveat:** while the 4-stroke scheme clearly explains **double respiration** (fresh O₂-rich air crosses the paleopulmo during *both* inspiration and expiration), real breaths exhibit minor bronchial mixing and bidirectional flow through the **neopulmo**, and valving is **aerodynamic** (momentum + orifice geometry), not mechanical flaps.',
    },
  ],

  'u6-c05-accessory-fish-swim-bladder': [
    {
      type: 'heading',
      level: 2,
      text: 'Accessory Air-Breathing Organs (A–C–H–Ch), Gut/Bladder Breathers & Cloacal Bursae',
    },
    {
      type: 'detailedExplanation',
      text: 'Tropical swamps, paddy fields, and drying muddy pools experience severe **hypoxia**, **hypercapnia**, and toxic **H₂S**. Fishes evolved **bimodal respiration**—partitioning **aerial O₂ uptake** to specialized vascular accessory chambers while retaining **gills/skin** to offload highly water-soluble **CO₂**, **ammonia**, and ions. **Obligate air breathers** (*Anabas*, *Channa*, *Protopterus*, *Electrophorus*) drown if denied surface access, whereas **facultative air breathers** (*Clarias*, *Misgurnus*, *Lepisosteus*) gulp air mainly during aquatic hypoxia.',
    },
    {
      type: 'comparativeTable',
      title: 'A–C–H–Ch Quartet & Non-Branchial Accessory Respiratory Organs',
      columns: ['Taxon & Mnemonic', 'Accessory Organ & Origin', 'Structure, Mode & Special Adaptation'],
      rows: [
        ['**A —** *Anabas testudineus* (Climbing Perch)', '**Labyrinthine organ** in paired suprabranchial cavities (1st epibranchial)', 'Concentric **rosette-like folded bony plates** with vascular epithelium; **obligate** air breather that "walks" across damp land'],
        ['**C —** *Clarias batrachus* (Magur Catfish)', '**Arborescent (dendritic) organ** from 2nd & 4th gill arches', 'Branched **tree-like/coralliform** vascular tufts on cartilaginous axes inside dorsal chambers; **facultative** mud survivor'],
        ['**H —** *Heteropneustes fossilis* (*Saccobranchus*, Singhi)', '**Paired tubular air sacs** extending from gill chambers', 'Long, muscular, richly vascularized **trunk sacs** running posteriorly through myotomes nearly to the tail; **facultative/bimodal**'],
        ['**Ch —** *Channa* (*Ophiocephalus*, Murrel)', '**Vascular suprabranchial chambers** + buccopharynx', 'Paired dorsal chambers **lacking labyrinth plates**, lined by folded **alveolar-like vascular mucosa**; **obligate** air breather'],
        ['**Weatherloach** (*Misgurnus anguillicaudatus*)', '**Posterior intestine (hindgut)**', 'Swallows air bubbles into thinned, capillary-rich hindgut; O₂ is absorbed and spent gas expelled via **anus**'],
        ['**Gar & Basal Fishes** (*Lepisosteus*, *Amia*, *Polypterus*, Dipnoi)', 'Trabeculated **dorsal gas bladder** (gar/bowfin) or **ventral lungs** (bichir/lungfish)', 'Physostomous vascular sacs used for aerial O₂ uptake during warm hypoxia'],
        ['**Mudskippers** (*Periophthalmus*, *Boleophthalmus*)', '**Skin + buccopharyngeal / opercular cavities**', 'Amphibious gobies retain air/water in expanded throat chambers and absorb O₂ across vascular skin & fin bases'],
        ['**Fitzroy River Turtle** (*Rheodytes leukops*)', '**Paired cloacal bursae**', 'Pumps oxygenated river water over vascular **cloacal papillae**, obtaining **~70% of O₂ underwater** without surfacing'],
      ],
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-swimbladder-lung-buds',
      caption: 'Evolutionary contrast between ventral lung buds (Dipnoi, Polypterus, tetrapods) and dorsal gas bladders (physostomous vs. physoclistous teleosts).',
    },
    {
      type: 'scientificNote',
      title: 'Bimodal Gas-Exchange Trap: Why Gills Still Clear CO₂',
      text: 'Even in obligate air breathers such as *Anabas* and *Channa*, the accessory suprabranchial organs handle primarily **O₂ uptake**, whereas **>70–85% of CO₂ elimination** still occurs across the gills or skin because CO₂ dissolves readily into surrounding water.',
    },
  ],

  'u6-c06-respiratory-surface-mechanics': [
    {
      type: 'heading',
      level: 2,
      text: 'The V–D–T–U Respiratory Sequence, Fick’s Law & Membrane Design',
    },
    {
      type: 'detailedExplanation',
      text: 'Vertebrate respiration unfolds across four sequential physiological stages remembered as **V–D–T–U (Ventilate → Diffuse → Transport → Use)**: (1) **Ventilate** — bulk convective movement of water or air over the exchange organ; (2) **Diffuse** — passive O₂/CO₂ flux across the respiratory membrane governed by **Fick’s First Law (J = D · A · ΔP / Δx)**; (3) **Transport** — convective blood perfusion (haemoglobin, plasma HCO₃⁻) between exchange surfaces and tissues; and (4) **Use** — intracellular mitochondrial oxidative phosphorylation (**cellular respiration**, distinct from organismal external respiration).',
    },
    {
      type: 'comparativeTable',
      title: 'V–D–T–U Four-Stage Pipeline, Fick’s Law Membrane Traits & Medium Constraints',
      columns: ['Stage / Constraint', 'Biophysical Mechanism', 'Vertebrate Anatomical & Physiological Solution'],
      rows: [
        ['**V — Ventilate** (Bulk Flow)', 'Maintains high ambient PO₂ and low PCO₂ at the surface (**ΔP**)', 'Dual buccal-opercular & ram pumps (fishes), 4-stroke buccal pump (frogs), two-cycle air sacs (birds), negative-pressure diaphragm (mammals)'],
        ['**D — Diffuse** (Fick’s Law: J = D · A · ΔP / Δx)', 'Requires a **moist** film (gases dissolve first), **thin** barrier (**Δx** ~0.2–2 µm), **large area (A)**, and steep **ΔP**', 'Mucous skin glands (amphibians), secondary gill lamellae, faveoli, air capillaries, ~300–480 million surfactant-lined alveoli'],
        ['**T — Transport** (Perfusion)', 'Circulatory convection links respiratory capillaries to metabolizing cells', 'Rich **vascular** capillary beds + cooperative **haemoglobin** (Bohr/Haldane shifts) & plasma HCO₃⁻'],
        ['**U — Use** (Cellular Respiration)', 'Mitochondrial ATP synthesis consumes O₂ and generates metabolic CO₂', 'Distinguishes intracellular oxidative phosphorylation from external gas exchange (V–D–T)'],
        ['**Water vs. Air Medium**', 'Air holds **~209 mL O₂/L** (~25–30× more than water at ~6–9 mL/L), diffuses **~8,000–10,000× faster**, and is **~800× less dense** & **~50× less viscous**', 'Aquatic fishes require high-work **unidirectional counter-current gills**; terrestrial amniotes internalize lungs to prevent desiccation'],
      ],
    },
  ],

  'u6-c07-chondrichthyes-vs-teleost-gills': [
    {
      type: 'heading',
      level: 2,
      text: 'Elasmobranch vs. Teleost Gills & Foregut Buds (Ventral Lungs vs. Dorsal Bladders)',
    },
    {
      type: 'detailedExplanation',
      text: 'In **Chondrichthyes** (*Scoliodon*), each gill arch bears a **long interbranchial septum** that projects beyond the **lamelliform** filaments to form external protective flaps over **5–7 pairs of naked gill slits** (no operculum), assisted in benthic sharks and rays by dorsal **spiracles** that draw clean water from above. In **Teleosts** (*Labeo*), the interbranchial septum is **greatly reduced** so **filiform/pectinate** filament tips of **4 pairs of holobranchs** hang freely inside a shared chamber shielded by a bony **operculum**.',
    },
    {
      type: 'comparativeTable',
      title: 'Embryonic Foregut Buds: Ventral Lungs vs. Dorsal Gas Bladders',
      columns: ['Structure / Condition', 'Embryonic Origin & Taxa', 'Mechanism & Function'],
      rows: [
        ['**Ventral Paired Lungs**', '**Ventral** foregut outpocketing: *Polypterus* (bichirs), *Protopterus* & *Lepidosiren* (Dipnoi), all Tetrapoda', 'Obligate/supplemental aerial lungs; Australian *Neoceratodus* has a single dorsal-to-ventral facultative lung'],
        ['**Dorsal Gas Bladder**', '**Dorsal** unpaired foregut outpocketing: Actinopterygii (homology confirmed by Zheng et al., 2011)', 'Primarily hydrostatic buoyancy; trabeculated & vascularized for air breathing in **gars** (*Lepisosteus*) and **bowfin** (*Amia*)'],
        ['**Physostomous Bladder**', 'Retains open **pneumatic duct** (*ductus pneumaticus*) to oesophagus (carps, salmonids, *Lepisosteus*)', 'Fishes gulp air at the surface to inflate and burp gas to deflate'],
        ['**Physoclistous Bladder**', 'Pneumatic duct degenerates in adults (perch, cod, advanced teleosts)', 'Lactic acid from **gas gland** triggers **Root effect** in counter-current **rete mirabile** to secrete O₂; muscular **oval** resorbs gas'],
      ],
    },
    {
      type: 'scientificFigure',
      diagramId: 'diag-swimbladder-lung-buds',
      caption: 'Embryonic foregut ventral lung vs. dorsal gas bladder buds and the physostomous vs. physoclistous swim bladder mechanisms.',
    },
  ],

  'u6-c08-mammalian-alveoli-diaphragm': [
    {
      type: 'heading',
      level: 2,
      text: 'Mammalian Airways, Alveolar Pneumocytes, Surfactant & Diaphragmatic Mechanics',
    },
    {
      type: 'detailedExplanation',
      text: 'Mammalian lungs branch dichotomously from a **conducting zone** (nasal cavity → pharynx → larynx → trachea → bronchi → terminal bronchioles—warming, humidifying, and filtering air as anatomical dead space) into a **respiratory zone** (respiratory bronchioles → alveolar ducts → **~300–480 million blind alveoli**). Ultra-thin **Type I squamous pneumocytes** (>90% of surface area) mediate diffusion, **Type II cuboidal pneumocytes** secrete **pulmonary surfactant** (rich in **DPPC**), and **alveolar macrophages** clear particulates.',
    },
    {
      type: 'bullets',
      title: 'Laplace’s Law, Surfactant & Negative-Pressure Pleural Mechanics',
      items: [
        '**Surfactant & Laplace’s Law (P = 2T / r):** Without surfactant, high surface tension (**T**) in smaller alveoli (small radius **r**) would generate excessive collapsing pressure (**P**), emptying small alveoli into large ones (atelectasis). **DPPC surfactant** lowers **T** disproportionately in small alveoli, equalizing pressure, increasing compliance, and reducing work of breathing.',
        '**Pleural Coupling (P_tp = P_alv − P_ip):** Each lung sits inside a sealed **pleural cavity** where serous fluid couples the visceral and parietal pleurae, keeping lungs expanded against chest-wall recoil.',
        '**Active Inspiration:** Dome-shaped **muscular diaphragm** contracts and flattens while **external intercostals** lift ribs ("pump-handle" & "bucket-handle" motion), enlarging thoracic volume → alveolar pressure drops **−1 to −2 mmHg below atmospheric** → air flows in.',
        '**Passive Quiet vs. Active Forced Expiration:** Quiet expiration relies passively on lung/chest elastic recoil; forced expiration recruits **internal intercostals** and **abdominal wall muscles**.',
      ],
    },
    {
      type: 'physiologicalFlowchart',
      title: 'Negative-Pressure Diaphragmatic Breathing Cycle',
      steps: [
        'Diaphragm flattens + External intercostals elevate ribs → Thoracic volume increases',
        'Intrapleural & alveolar pressure fall below atmospheric (−1 to −2 mmHg) → Air enters alveoli',
        'O₂ diffuses across Type I pneumocyte + capillary endothelium (~0.5 µm Δx) into haemoglobin',
        'Diaphragm relaxes + Elastic recoil compresses alveoli above atmospheric → Quiet expiration',
      ],
    },
  ],

  'u6-c09-blood-gas-transport': [
    {
      type: 'heading',
      level: 2,
      text: 'Blood Gas Transport: Haemoglobin, Bohr/Root Effects, Chloride Shift & Haldane Effect',
    },
    {
      type: 'detailedExplanation',
      text: 'Roughly **98.5% of blood O₂** binds reversibly to tetrameric **haemoglobin (Hb)** (4 Fe²⁺ haem subunits). Positive subunit cooperativity yields a **sigmoidal O₂–Hb dissociation curve**—a high saturation plateau at lungs/gills (PO₂ ≈ 95–100 mmHg) and a steep unloading slope in active tissues (PO₂ ≈ 20–40 mmHg)—contrasting with monomeric **myoglobin**, which shows a **hyperbolic** high-affinity curve suited for intracellular O₂ storage.',
    },
    {
      type: 'comparativeTable',
      title: 'Reciprocal Coupling: Bohr, Root, Chloride Shift & Haldane Mechanisms',
      columns: ['Phenomenon / Form', 'Trigger / Pathway', 'Physiological Outcome'],
      rows: [
        ['**Bohr Effect** (Rightward Shift)', 'Active tissues produce **↓pH (↑H⁺)**, **↑PCO₂**, **↑temperature**, and **↑2,3-BPG**', 'Increases P₅₀ (lowers Hb–O₂ affinity) so Hb **unloads more O₂** exactly where demand is highest'],
        ['**Teleost Root Effect**', 'Acidification (lactic acid) at **gas gland + rete mirabile** or choroid rete', 'Lowers both O₂ affinity and **maximum O₂-carrying capacity**, secreting O₂ at high pressure into the physoclistous swim bladder'],
        ['**CO₂ Partitioning**', 'Dissolved (~7–10%) + Carbamino-Hb (~20–23%) + Plasma **HCO₃⁻ (~70%)**', 'Majority of tissue CO₂ travels safely buffered as plasma bicarbonate'],
        ['**RBC Carbonic Anhydrase & Chloride Shift**', 'CA hydrates CO₂ + H₂O → H₂CO₃ → H⁺ + **HCO₃⁻**; **Band 3** swaps HCO₃⁻ out for **Cl⁻ in**', 'Maintains electroneutrality in venous blood (**Hamburger shift**); reverses in lungs/gills to regenerate CO₂'],
        ['**Haldane Effect**', 'Deoxygenation of Hb in systemic capillaries (**HbO₂ → Hb + O₂**)', 'Deoxy-Hb is a stronger **H⁺ buffer** and forms **carbamino-Hb** faster, promoting tissue CO₂ loading and lung CO₂ unloading'],
      ],
    },
    {
      type: 'physiologicalFlowchart',
      title: 'Systemic Tissue Capillary Gas-Transport Coupling',
      steps: [
        'Tissue metabolism raises PCO₂, H⁺ & heat → Bohr Shift drives O₂ unloading from HbO₂',
        'Tissue CO₂ enters RBC → Carbonic Anhydrase rapidly forms H⁺ + HCO₃⁻',
        'Deoxy-Hb buffers H⁺ and binds carbamino-CO₂ (Haldane Effect)',
        'HCO₃⁻ exits via Band 3 antiporter into plasma while Cl⁻ enters RBC (Chloride Shift) → reversed at lungs/gills',
      ],
    },
    {
      type: 'scientificNote',
      title: 'Memory Anchor: Reciprocal Bohr & Haldane Partnership',
      text: '**Bohr Boots O₂** off haemoglobin in acidic, CO₂-rich tissues; **Haldane Holds H⁺ and CO₂** onto deoxygenated haemoglobin. Together they maximize simultaneous O₂ delivery and CO₂ clearance at both tissue and respiratory capillaries.',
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
