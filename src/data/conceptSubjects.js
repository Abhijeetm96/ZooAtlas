// Explicit Required Visual Subjects per Concept (V12)
// Replaces single-title fallback so multi-subject concepts track each required anatomical subject independently.

export const CONCEPT_REQUIRED_SUBJECTS = {
  // Unit 1
  'u1-c01-chordate-body-plan': [
    { subject: 'Notochord, dorsal hollow nerve cord, pharyngeal slits, post-anal tail & endostyle (lateral)', taxon: 'Generalized Chordate', type: 'scientific-illustration' },
  ],
  'u1-c02-phylogenetic-tree': [
    { subject: 'Deuterostome phylogenetic tree (Ambulacraria vs. Olfactores)', taxon: 'Deuterostomia', type: 'phylogenetic-tree' },
  ],
  'u1-c03-embryology-pax': [
    { subject: 'Radial cleavage, enterocoely & pharyngeal Pax1/9 expression', taxon: 'Deuterostomia', type: 'embryological-diagram' },
  ],
  'u1-c05-paedomorphosis-fossils': [
    { subject: 'Pikaia gracilens Burgess Shale stem-chordate anatomy', taxon: 'Pikaia gracilens', type: 'scientific-illustration' },
  ],
  'u1-c11-balano-habitat-morphology': [
    { subject: 'Balanoglossus external morphology (proboscis, collar, trunk)', taxon: 'Enteropneusta', type: 'scientific-illustration' },
  ],
  'u1-c12-balano-coelom': [
    { subject: 'Tripartite coelom (protocoel, mesocoel, metacoel) sections', taxon: 'Balanoglossus', type: 'anatomical-section' },
  ],
  'u1-c18-balano-excretion': [
    { subject: 'Proboscis glomerulus, central sinus, heart vesicle & podocyte ultrafiltration', taxon: 'Balanoglossus', type: 'anatomical-diagram' },
  ],
  'u1-c21-tornaria-anatomy': [
    { subject: 'Tornaria larva external & internal anatomy (neotroch, telotroch, apical plate)', taxon: 'Balanoglossus', type: 'scientific-illustration' },
  ],

  // Unit 2
  'u2-c02-amphioxus-habitat-morph': [
    { subject: 'Branchiostoma complete internal & external anatomy (32-label plate)', taxon: 'Branchiostoma lanceolatum', type: 'scientific-illustration' },
  ],
  'u2-c04-amphioxus-digestive-anatomy': [
    { subject: 'Amphioxus transverse sections (pharynx, gonads, hepatic caecum)', taxon: 'Branchiostoma', type: 'anatomical-section' },
  ],
  'u2-c05-amphioxus-feeding': [
    { subject: 'Pharyngeal cross-section & ventral endostyle', taxon: 'Branchiostoma', type: 'micrograph' },
  ],
  'u2-c09-amphioxus-excretion': [
    { subject: 'Cyrtopodocytes vs. classical solenocytes ultrastructure', taxon: 'Branchiostoma', type: 'anatomical-diagram' },
  ],
  'u2-c10-amphioxus-branchial-nephridia': [
    { subject: 'Segmental branchial nephridia & Hatschek’s nephridium', taxon: 'Branchiostoma', type: 'anatomical-diagram' },
  ],
  'u2-c17-herdmania-circulation': [
    { subject: 'Herdmania tubular heart & advisceral/abvisceral circulation', taxon: 'Herdmania pallida', type: 'anatomical-diagram' },
  ],
  'u2-c18-herdmania-neural-complex': [
    { subject: 'Herdmania cerebral ganglion, neural gland & dorsal tubercle', taxon: 'Herdmania pallida', type: 'anatomical-diagram' },
  ],

  // Unit 3
  'u3-c01-agnatha-cyclostomata': [
    {
      subject: 'Lamprey (Petromyzon) suctorial oral disc & anatomy',
      taxon: 'Petromyzon marinus',
      type: 'scientific-illustration',
      requiredStructures: ['Buccal funnel', 'Horny teeth', '7 gill pouches', 'Notochord', 'Dorsal nerve cord'],
      primaryFigureIds: ['diag-lamprey-anatomy'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
    {
      subject: 'Hagfish (Myxine) anatomy & slime glands',
      taxon: 'Myxiniformes',
      type: 'scientific-illustration',
      requiredStructures: ['Barbels', 'Slime gland pores', '5–15 gill pouches', 'Rudimentary vertebral elements'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],
  'u3-c06-mammalia-classification': [
    {
      subject: 'Mammalian phylogeny (Prototheria, Metatheria, Eutheria)',
      taxon: 'Mammalia',
      type: 'phylogenetic-tree',
      requiredStructures: ['Monotremata', 'Marsupialia', 'Placentalia', 'Artiodactyla incl. Cetacea'],
      primaryFigureIds: [],
      supportingFigureIds: ['diag-mammal-dentition'],
      relevanceStatus: 'partial-supporting-only',
    },
  ],
  'u3-c08-snake-biting-mechanism': [
    {
      subject: 'Comparative snake fang types (aglyphous, opisthoglyphous, proteroglyphous, solenoglyphous)',
      taxon: 'Serpentes',
      type: 'specimen-photograph',
      requiredStructures: ['Maxilla', 'Venom gland', 'Venom duct', 'Fang canal'],
      primaryFigureIds: ['diag-snake-fangs'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
    {
      subject: 'Viperid cranial kinesis & biting lever mechanism',
      taxon: 'Viperidae',
      type: 'conceptual-schematic',
      requiredStructures: ['Quadrate', 'Pterygoid', 'Ectopterygoid', 'Rotatable maxilla'],
      primaryFigureIds: ['diag-snake-skull'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
  'u3-c12-vertebrate-order-atlas': [
    {
      subject: 'Vertebrate Order Atlas representative gallery (Cyclostomata to Mammalia)',
      taxon: 'Vertebrata',
      type: 'comparative-atlas',
      requiredStructures: ['Cyclostomata', 'Chondrichthyes', 'Osteichthyes', 'Amphibia', 'Reptilia', 'Aves', 'Mammalia'],
      primaryFigureIds: [],
      supportingFigureIds: ['diag-archaeopteryx-fossil', 'diag-fish-scales'],
      relevanceStatus: 'partial-supporting-only',
    },
  ],

  // Unit 4
  'u4-c07-feathers-hair-digits-horns': [
    {
      subject: 'Pennaceous & plumulaceous feather architecture',
      taxon: 'Aves',
      type: 'scientific-illustration',
      requiredStructures: ['Calamus', 'Rachis', 'Barbs', 'Barbules', 'Hooklets'],
      primaryFigureIds: ['diag-feather'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
    {
      subject: 'Mammalian hair follicle & pilosebaceous unit',
      taxon: 'Mammalia',
      type: 'anatomical-diagram',
      requiredStructures: ['Hair shaft', 'Matrix', 'Dermal papilla', 'Sebaceous gland', 'Arrector pili'],
      primaryFigureIds: [],
      supportingFigureIds: ['diag-mammalian-skin'],
      relevanceStatus: 'partial-supporting-only',
    },
    {
      subject: 'Head appendages (bovid horn, cervid antler, pronghorn, ossicone) & digit coverings',
      taxon: 'Amniota',
      type: 'comparative-diagram',
      requiredStructures: ['Bony core', 'Keratin sheath', 'Velvet', 'Terminal phalanx', 'Rhamphotheca'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],
  'u4-c08-girdles-limbs-tetrapod-plan': [
    {
      subject: 'Vertebral centrum shapes (amphicoelous, procoelous, opisthocoelous, heterocoelous, acoelous)',
      taxon: 'Vertebrata',
      type: 'comparative-diagram',
      requiredStructures: ['Centrum', 'Neural arch', 'Neural canal', 'Zygapophysis'],
      primaryFigureIds: [],
      supportingFigureIds: ['diag-comparative-skeleton-1936'],
      relevanceStatus: 'partial-supporting-only',
    },
    {
      subject: 'Pectoral/pelvic girdles & tetrapod limb homology (stylopod, zeugopod, autopod)',
      taxon: 'Tetrapoda',
      type: 'comparative-diagram',
      requiredStructures: ['Glenoid', 'Acetabulum', 'Humerus/Femur', 'Radius-ulna/Tibia-fibula', 'Metapodials'],
      primaryFigureIds: [],
      supportingFigureIds: ['diag-comparative-skeleton-1936'],
      relevanceStatus: 'partial-supporting-only',
    },
  ],

  // Unit 5
  'u5-c02-stomach-ruminant': [
    {
      subject: 'Four-chambered ruminant stomach (rumen, reticulum, omasum, abomasum)',
      taxon: 'Ruminantia',
      type: 'scientific-illustration',
      requiredStructures: ['Rumen', 'Reticulum', 'Omasum', 'Abomasum'],
      primaryFigureIds: ['diag-ruminant-mammal-stomachs'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
    {
      subject: 'Avian crop, proventriculus & muscular gizzard',
      taxon: 'Aves',
      type: 'conceptual-schematic',
      requiredStructures: ['Crop', 'Proventriculus', 'Gizzard', 'Koilin lining'],
      primaryFigureIds: ['diag-bird-ruminant'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
  'u5-c04-digestive-glands': [
    {
      subject: 'Liver, gallbladder & bile duct anatomy',
      taxon: 'Vertebrata',
      type: 'scientific-illustration',
      requiredStructures: ['Liver lobes', 'Hepatic duct', 'Gallbladder', 'Cystic duct', 'Common bile duct'],
      primaryFigureIds: ['diag-liver-gallbladder'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
    {
      subject: 'Salivary glands & biliary variations across vertebrates',
      taxon: 'Vertebrata',
      type: 'anatomical-diagram',
      requiredStructures: ['Parotid', 'Submandibular', 'Sublingual', 'Hepatic portal vein'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],
  'u5-c07-pancreas-zymogens-hormones': [
    {
      subject: 'Pancreatic exocrine acini, endocrine islets & enteropeptidase zymogen activation',
      taxon: 'Vertebrata',
      type: 'anatomical-diagram',
      requiredStructures: ['Exocrine acinus', 'Pancreatic duct', 'Islets of Langerhans', 'Trypsinogen', 'Enteropeptidase'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],

  // Unit 6
  'u6-c01-cutaneous-respiration': [
    {
      subject: 'Amphibian vascularized skin diffusion pathway',
      taxon: 'Lissamphibia',
      type: 'anatomical-diagram',
      requiredStructures: ['Moist epidermis', 'Mucous gland', 'Subepidermal capillary', 'O2/CO2 flux'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],
  'u6-c03-pulmonary-amphibia-reptilia-mammalia': [
    {
      subject: 'Amphibian simple saccular lungs & buccal pump',
      taxon: 'Amphibia',
      type: 'scientific-illustration',
      requiredStructures: ['Glottis', 'Buccal cavity', 'Saccular lung', 'Simple septa'],
      primaryFigureIds: ['diag-amphibian-lung'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
    {
      subject: 'Reptilian faveolar/septate lungs',
      taxon: 'Reptilia',
      type: 'scientific-illustration',
      requiredStructures: ['Faveoli', 'Intrapulmonary bronchus', 'Costal aspiration ribs'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],
  'u6-c05-accessory-fish-swim-bladder': [
    {
      subject: 'Anabas labyrinth organ, Clarias arborescent organ & Heteropneustes air sac',
      taxon: 'Air-breathing Teleostei',
      type: 'scientific-illustration',
      requiredStructures: ['Labyrinthine plates', 'Arborescent gill tufts', 'Tubular air sac'],
      primaryFigureIds: ['diag-fish-accessory'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
  'u6-c06-respiratory-surface-mechanics': [
    {
      subject: 'Fick’s Law diffusion barrier schematic',
      taxon: 'Vertebrata',
      type: 'conceptual-schematic',
      requiredStructures: ['Surface area A', 'Diffusion distance Δx', 'Partial pressure gradient ΔP'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],
  'u6-c07-chondrichthyes-vs-teleost-gills': [
    {
      subject: 'Elasmobranch septate gill vs. teleost opercular gill & swim bladder',
      taxon: 'Pisces',
      type: 'scientific-illustration',
      requiredStructures: ['Interbranchial septum', 'Operculum', 'Holobranch', 'Pneumatic duct'],
      primaryFigureIds: ['diag-gill-types'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
  'u6-c08-mammalian-alveoli-diaphragm': [
    {
      subject: 'Mammalian alveolar lungs, surfactant & diaphragmatic ventilation',
      taxon: 'Mammalia',
      type: 'scientific-illustration',
      requiredStructures: ['Bronchiole', 'Alveolar sac', 'Type I/II pneumocytes', 'Diaphragm'],
      primaryFigureIds: ['diag-mammalian-alveoli'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],

  // Unit 7
  'u7-c02-aortic-arches-evolution': [
    {
      subject: 'Comparative aortic arches I–VI across Pisces, Amphibia, Reptilia, Aves & Mammalia',
      taxon: 'Vertebrata',
      type: 'comparative-diagram',
      requiredStructures: ['Carotid arch III', 'Systemic arch IV', 'Pulmonary arch VI', 'Ductus arteriosus'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],
  'u7-c04-kidney-succession': [
    {
      subject: 'Pronephros, mesonephros/opisthonephros & metanephros succession',
      taxon: 'Vertebrata',
      type: 'scientific-illustration',
      requiredStructures: ['Pronephros', 'Opisthonephros', 'Metanephros', 'Metanephric ureter'],
      primaryFigureIds: ['diag-embryo-pronephros-metanephros', 'diag-kidney-succession'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
  'u7-c05-urinogenital-ducts': [
    {
      subject: 'Comparative male & female Wolffian & Müllerian ducts',
      taxon: 'Vertebrata',
      type: 'comparative-diagram',
      requiredStructures: ['Wolffian duct', 'Müllerian duct', 'Vas deferens', 'Oviduct'],
      primaryFigureIds: ['diag-embryo-pronephros-metanephros'],
      supportingFigureIds: [],
      relevanceStatus: 'partial-supporting-only',
    },
  ],
  'u7-c06-mammalian-uteri': [
    {
      subject: 'Duplex, bipartite, bicornuate & simplex uterine types',
      taxon: 'Eutheria',
      type: 'comparative-diagram',
      requiredStructures: ['Uterine horn', 'Uterine body', 'Cervix', 'Vagina'],
      primaryFigureIds: ['diag-mammalian-uteri'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
  'u7-c07-crocodilian-foramen-panizza': [
    {
      subject: 'Crocodilian 4-chambered heart, Foramen of Panizza & cog-tooth valve',
      taxon: 'Crocodylia',
      type: 'scientific-illustration',
      requiredStructures: ['Left/right systemic aortae', 'Foramen of Panizza', 'Cog-tooth valve'],
      primaryFigureIds: ['diag-foramen-panizza'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
  'u7-c08-nephron-osmoregulation-excretion': [
    {
      subject: 'Vertebrate nephron & Loop of Henle water conservation',
      taxon: 'Vertebrata',
      type: 'anatomical-diagram',
      requiredStructures: ['Glomerulus', 'Proximal tubule', 'Loop of Henle', 'Collecting duct'],
      primaryFigureIds: [],
      supportingFigureIds: ['diag-kidney-succession'],
      relevanceStatus: 'partial-supporting-only',
    },
  ],

  // Unit 8
  'u8-c02-cranial-nerves': [
    {
      subject: 'Cranial nerves I–X (anamniotes) vs. I–XII (amniotes) & Nerve 0',
      taxon: 'Vertebrata',
      type: 'anatomical-diagram',
      requiredStructures: ['Olfactory I', 'Optic II', 'Trigeminal V', 'Vagus X', 'Accessory XI', 'Hypoglossal XII'],
      primaryFigureIds: [],
      supportingFigureIds: [],
      relevanceStatus: 'missing-dedicated-figure',
    },
  ],
  'u8-c04-brain-aves-mammalia': [
    {
      subject: 'Avian brain (cerebellum & hyperpallium)',
      taxon: 'Aves',
      type: 'scientific-illustration',
      requiredStructures: ['Hyperpallium (wulst)', 'Optic lobe', 'Foliated cerebellum'],
      primaryFigureIds: ['diag-bird-brain'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
    {
      subject: 'Mammalian sagittal brain (neocortex & corpus callosum)',
      taxon: 'Mammalia',
      type: 'scientific-illustration',
      requiredStructures: ['Neocortex (gyri/sulci)', 'Corpus callosum', 'Corpora quadrigemina', 'Pons Varolii'],
      primaryFigureIds: ['diag-mammal-brain-sagittal'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
  'u8-c06-cerebral-cortex-pallium-evolution': [
    {
      subject: 'Pallial homology (archipallium, paleopallium, neopallium & sauropsid DVR)',
      taxon: 'Vertebrata',
      type: 'comparative-diagram',
      requiredStructures: ['Archipallium', 'Paleopallium', 'Neopallium', 'Dorsal ventricular ridge'],
      primaryFigureIds: [],
      supportingFigureIds: ['diag-mammal-brain-sagittal'],
      relevanceStatus: 'partial-supporting-only',
    },
  ],
  'u8-c07-cerebellum-optic-olfactory-trends': [
    {
      subject: 'Comparative sensory-motor brain regions (olfactory, optic tectum, cerebellum)',
      taxon: 'Vertebrata',
      type: 'comparative-diagram',
      requiredStructures: ['Olfactory bulb', 'Optic tectum', 'Cerebellar folia'],
      primaryFigureIds: ['diag-bird-brain', 'diag-encephalon'],
      supportingFigureIds: [],
      relevanceStatus: 'exact-anatomical-match',
    },
  ],
};
