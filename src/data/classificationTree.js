// Classification Tree Dataset — Zoology Atlas V5
// Compares Conventional B.Sc. Taxonomy (up to Orders with diagnostic traits & Indian/classic examples)
// alongside Modern Phylogenetic Clades (Ambulacraria, Olfactores, Gnathostomata, Amniota, Sauropsida).

export const MODERN_PHYLOGENETIC_CLADES = [
  {
    id: 'clade-deuterostomia',
    name: 'Deuterostomia',
    rank: 'Superphylum / Clade',
    synapomorphies: ['Blastopore becomes anus (typically)', 'Radial/indeterminate cleavage', 'Enterocoelous mesoderm', 'Pharyngeal gill slits (ancestral)'],
    children: ['Ambulacraria', 'Chordata'],
    note: 'Xenacoelomorpha placement remains debated in phylogenomics.',
    refIds: ['u1-r8', 'u1-r2'],
  },
  {
    id: 'clade-ambulacraria',
    name: 'Ambulacraria',
    rank: 'Clade (Sister to Chordata)',
    synapomorphies: ['Tripartite coelom (axocoel, hydrocoel, somatocoel)', 'Dipleurula-type larva (tornaria / auricularia / bipinnaria)', 'Axial complex / glomerulus with podocytes'],
    children: ['Phylum Echinodermata', 'Phylum Hemichordata (Enteropneusta + Pterobranchia)'],
    note: 'Confirms Hemichordata is NOT a chordate subphylum, despite superficial pharyngeal gill slits and stomochord.',
    refIds: ['u1-r8', 'u1-r9', 'u1-r10'],
  },
  {
    id: 'clade-olfactores',
    name: 'Olfactores',
    rank: 'Clade within Chordata',
    synapomorphies: ['Migratory neural crest-like / placodal precursors', 'Pharyngeal sensory specializations', 'Phylogenomic protein-coding & microRNA signatures'],
    children: ['Subphylum Tunicata (Urochordata)', 'Subphylum Vertebrata (Craniata)'],
    note: 'Delsuc et al. (2006) overturned the classic Cephalochordata-sister-to-Vertebrata view.',
    refIds: ['u1-r1', 'u1-r2'],
  },
  {
    id: 'clade-amniota',
    name: 'Amniota',
    rank: 'Clade within Tetrapoda',
    synapomorphies: ['Extra-embryonic membranes (amnion, chorion, allantois, yolk sac)', 'Keratinized skin derivatives', 'Metanephric kidney', 'Coastal aspiration ventilation'],
    children: ['Sauropsida (Reptilia + Aves)', 'Synapsida (Mammalia)'],
    note: 'Reptilia in the traditional sense is paraphyletic unless Aves is included inside Sauropsida/Archosauria.',
    refIds: ['u3-r1', 'u4-r1'],
  },
];

export const CONVENTIONAL_CLASSIFICATION = [
  {
    id: 'grp-hemichordata',
    title: 'Phylum Hemichordata',
    division: 'Non-Chordate Deuterostome (Ambulacraria)',
    summary: 'Worm-like or colonial marine deuterostomes with proboscis, collar, trunk, pharyngeal gill slits, and stomochord.',
    classes: [
      {
        name: 'Class Enteropneusta',
        traits: ['Solitary, burrowing acorn worms', 'Numerous gill slits', 'Straight gut, terminal anus', 'Tornaria larva in indirect developers'],
        examples: ['Balanoglossus', 'Saccoglossus', 'Ptychodera'],
      },
      {
        name: 'Class Pterobranchia',
        traits: ['Colonial, tube-dwelling (coenecium)', 'Tentaculated lophophore arms on collar', '0–1 pair of gill slits', 'Includes extant graptolite Rhabdopleura'],
        examples: ['Cephalodiscus', 'Rhabdopleura', 'Atubaria'],
      },
      {
        name: 'Class Planctosphaeroidea (uncertain)',
        traits: ['Known only from large planktonic larva (Planctosphaera pelagica)', 'Often treated as specialized tornaria'],
        examples: ['Planctosphaera pelagica'],
      },
    ],
    refIds: ['u1-r9', 'u1-r10'],
  },
  {
    id: 'grp-protochordata',
    title: 'Protochordata (Acrania)',
    division: 'Phylum Chordata — Invertebrate Chordates',
    summary: 'Chordates lacking cranium, vertebrae, and paired appendages; marine filter-feeders with endostyle.',
    classes: [
      {
        name: 'Subphylum Urochordata (Tunicata)',
        traits: ['Cellulose-like tunicin test', 'Notochord restricted to larval tail', 'Retrogressive metamorphosis (except Larvacea)', 'Open/lacunar circulation with heartbeat reversal'],
        orders: [
          { name: 'Class Ascidiacea (e.g., Order Stolidobranchia)', traits: 'Sessile sea squirts, large branchial basket, atrial siphon', examples: ['Herdmania pallida', 'Ciona', 'Ascidia'] },
          { name: 'Class Thaliacea', traits: 'Pelagic, barrel-shaped, muscle bands, metagenesis', examples: ['Salpa', 'Doliolum', 'Pyrosoma'] },
          { name: 'Class Appendicularia (Larvacea)', traits: 'Neotenic pelagic adults retaining tail & notochord; secrete mucopolysaccharide house', examples: ['Oikopleura', 'Appendicularia'] },
        ],
      },
      {
        name: 'Subphylum Cephalochordata',
        traits: ['Notochord persistent from rostrum to tail tip', 'Myotomes (V-shaped), oral hood, wheel organ', 'Closed circulation with bulbilli, no heart', 'Cyrtopodocytes & Hatschek\'s nephridium'],
        orders: [
          { name: 'Family Branchiostomidae / Epigonichthyidae', traits: 'Symmetric or asymmetric gonads, marine benthic burrowing lancelets', examples: ['Branchiostoma lanceolatum', 'B. indicum', 'Asymmetron'] },
        ],
      },
    ],
    refIds: ['u2-r3', 'u2-r8', 'u2-r9'],
  },
  {
    id: 'grp-agnatha',
    title: 'Superclass Agnatha',
    division: 'Subphylum Vertebrata — Jawless Vertebrates',
    summary: 'Primitive jawless vertebrates lacking paired fins, with persistent notochord and circular suctorial mouth.',
    classes: [
      {
        name: 'Class Cyclostomata',
        traits: ['Eel-like scaleless body with slime glands', 'Single median nostril (monorhinal)', 'Cartilaginous branchial basket', 'Ammocoete larva in lampreys'],
        orders: [
          { name: 'Order Petromyzontiformes (Lampreys)', traits: '7 pairs of gill pouches, parasitic suctorial disc, ammocoete larva', examples: ['Petromyzon marinus', 'Lampetra'] },
          { name: 'Order Myxiniformes (Hagfishes)', traits: '5–15 pairs of gill pouches, marine scavengers, copious slime, direct development', examples: ['Myxine glutinosa', 'Eptatretus'] },
        ],
      },
    ],
    refIds: ['u3-r1', 'u3-r5'],
  },
  {
    id: 'grp-pisces',
    title: 'Superclass Pisces (Gnathostomata)',
    division: 'Jawed Aquatic Vertebrates',
    summary: 'Poikilothermic aquatic gnathostomes with gills, paired & median fins, and dermal scales.',
    classes: [
      {
        name: 'Class Chondrichthyes (Cartilaginous Fishes)',
        traits: ['Cartilaginous endoskeleton', 'Placoid scales', '5–7 uncovered gill slits (except Holocephali)', 'Spiral valve in intestine, ureotelic, claspers in males'],
        orders: [
          { name: 'Subclass Elasmobranchii (Sharks, Skates, Rays)', traits: '5–7 naked gill slits, hyostylic jaw suspension', examples: ['Scoliodon', 'Sphyrna', 'Torpedo', 'Pristis'] },
          { name: 'Subclass Holocephali (Chimaeras)', traits: 'Fleshy operculum, autostylic jaw suspension, tooth plates', examples: ['Chimaera', 'Hydrolagus'] },
        ],
      },
      {
        name: 'Class Osteichthyes (Bony Fishes)',
        traits: ['Ossified endoskeleton', 'Cycloid/ctenoid/ganoid scales', '4 pairs of gills covered by bony operculum', 'Swim bladder/lung present'],
        orders: [
          { name: 'Subclass Actinopterygii (Ray-finned fishes)', traits: 'Fins supported by lepidotrichia rays; includes Chondrostei, Holostei, Teleostei', examples: ['Labeo rohita', 'Catla', 'Exocoetus', 'Hippocampus'] },
          { name: 'Subclass Sarcopterygii (Lobe-finned fishes)', traits: 'Muscular paired fin lobes; Dipnoi (lungfishes) & Coelacanthiformes', examples: ['Protopterus', 'Lepidosiren', 'Neoceratodus', 'Latimeria'] },
        ],
      },
    ],
    refIds: ['u3-r1', 'u3-r5'],
  },
  {
    id: 'grp-amphibia',
    title: 'Class Amphibia',
    division: 'Anamniote Tetrapods',
    summary: 'First terrestrial vertebrates with dual aquatic-terrestrial life, moist glandular scaleless skin, 3-chambered heart.',
    classes: [
      {
        name: 'Living Orders (Lissamphibia)',
        traits: ['Pedicellate teeth, green rods in retina, dual cutaneous + pulmonary respiration'],
        orders: [
          { name: 'Order Gymnophiona (Apoda)', traits: 'Limbless, burrowing caecilians with dermal scales in skin folds and sensory tentacle', examples: ['Ichthyophis', 'Uraeotyphlus'] },
          { name: 'Order Caudata (Urodela)', traits: 'Tailed amphibians (newts & salamanders); equal limbs; neoteny common', examples: ['Ambystoma (Axolotl)', 'Salamandra', 'Necturus', 'Tylototriton'] },
          { name: 'Order Anura (Salientia)', traits: 'Tailless frogs & toads; elongated hindlimbs for jumping; urostyle', examples: ['Hoplobatrachus tigerinus', 'Duttaphrynus', 'Hyla', 'Rhacophorus'] },
        ],
      },
    ],
    refIds: ['u3-r1', 'u3-r4'],
  },
  {
    id: 'grp-reptilia',
    title: 'Class Reptilia',
    division: 'Amniote Tetrapods (Paraphyletic without Aves in Sauropsida)',
    summary: 'Dry cornified epidermal scales, cleidoic amniotic egg, metanephric kidney, uricotelism, monocondylic skull.',
    classes: [
      {
        name: 'Extant Orders',
        traits: ['Grouped classically by temporal fenestration (anapsid-like, diapsid)'],
        orders: [
          { name: 'Order Testudines (Chelonia)', traits: 'Carapace & plastron shell, toothless keratinous beak, anapsid-like skull', examples: ['Chelone', 'Testudo', 'Trionyx'] },
          { name: 'Order Rhynchocephalia', traits: 'Living fossil tuatara; well-developed pineal/parietal eye; acrodont teeth', examples: ['Sphenodon punctatus'] },
          { name: 'Order Squamata', traits: 'Kinetic diapsid skull, hemipenes, transverse cloacal aperture (lizards & snakes)', examples: ['Hemidactylus', 'Calotes', 'Varanus', 'Naja naja', 'Daboia russelii'] },
          { name: 'Order Crocodilia', traits: 'Thecodont teeth, complete 4-chambered heart (foramen of Panizza), secondary palate', examples: ['Crocodylus palustris', 'Gavialis gangeticus'] },
        ],
      },
    ],
    refIds: ['u3-r1', 'u3-r2'],
  },
  {
    id: 'grp-aves',
    title: 'Class Aves',
    division: 'Feathered Flying Sauropsids (Amniotes)',
    summary: 'Endothermic bipedal archosaurs with feathers, forelimbs modified into wings, pneumatic bones, syrinx, and parabronchial lungs.',
    classes: [
      {
        name: 'Superorders',
        traits: ['Divided classically into Archaeornithes (extinct) and Neornithes (living)'],
        orders: [
          { name: 'Superorder Palaeognathae (Ratites)', traits: 'Flightless running birds; raft-like sternum lacking keel; palaeognathous palate', examples: ['Struthio', 'Rhea', 'Casuarius', 'Apteryx'] },
          { name: 'Superorder Neognathae (Carinates)', traits: 'Keeled sternum for pectoralis attachment; pygostyle; diverse orders (Passeriformes, Columbiformes, Falconiformes, Anseriformes)', examples: ['Columba livia', 'Pavo cristatus', 'Corvus splendens', 'Anas'] },
        ],
      },
    ],
    refIds: ['u3-r1', 'u3-r3'],
  },
  {
    id: 'grp-mammalia',
    title: 'Class Mammalia',
    division: 'Synapsid Amniotes',
    summary: 'Hair, mammary glands, diphyodont heterodont thecodont dentition, muscular diaphragm, 3 ear ossicles, anucleate RBCs.',
    classes: [
      {
        name: 'Subclasses & Infraclasses',
        traits: ['Classified by reproductive mode and placentation'],
        orders: [
          { name: 'Subclass Prototheria (Order Monotremata)', traits: 'Oviparous egg-laying mammals; cloaca present; mammary glands lack nipples', examples: ['Ornithorhynchus (Platypus)', 'Tachyglossus (Echidna)'] },
          { name: 'Infraclass Metatheria (Marsupials)', traits: 'Viviparous with short gestation; altricial young nourished in marsupium; choriovitelline placenta', examples: ['Macropus (Kangaroo)', 'Didelphis (Opossum)'] },
          { name: 'Infraclass Eutheria (Placental Mammals)', traits: 'True chorioallantoic placenta, corpus callosum, diverse orders (Chiroptera, Rodentia, Carnivora, Artiodactyla, Primates, Cetacea)', examples: ['Pteropus', 'Rattus', 'Panthera', 'Bos', 'Macaca'] },
        ],
      },
    ],
    refIds: ['u3-r1', 'u3-r5'],
  },
];
