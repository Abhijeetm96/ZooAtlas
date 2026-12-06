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
    { subject: 'Lamprey (Petromyzon) suctorial oral disc & anatomy', taxon: 'Petromyzon marinus', type: 'scientific-illustration' },
    { subject: 'Hagfish (Myxine) anatomy', taxon: 'Myxiniformes', type: 'scientific-illustration' },
  ],
  'u3-c06-mammalia-classification': [
    { subject: 'Mammalian phylogeny (Prototheria, Metatheria, Eutheria)', taxon: 'Mammalia', type: 'phylogenetic-tree' },
  ],
  'u3-c08-snake-biting-mechanism': [
    { subject: 'Comparative snake fang types (aglyphous, opisthoglyphous, proteroglyphous, solenoglyphous)', taxon: 'Serpentes', type: 'specimen-photograph' },
    { subject: 'Viperid cranial kinesis & biting lever mechanism', taxon: 'Viperidae', type: 'conceptual-schematic' },
  ],

  // Unit 5
  'u5-c02-stomach-ruminant': [
    { subject: 'Four-chambered ruminant stomach (rumen, reticulum, omasum, abomasum)', taxon: 'Ruminantia', type: 'scientific-illustration' },
    { subject: 'Avian crop, proventriculus & muscular gizzard', taxon: 'Aves', type: 'conceptual-schematic' },
  ],
  'u5-c04-digestive-glands': [
    { subject: 'Liver, gallbladder & bile duct anatomy', taxon: 'Vertebrata', type: 'scientific-illustration' },
    { subject: 'Pancreas (exocrine/endocrine) & salivary glands', taxon: 'Vertebrata', type: 'scientific-illustration' },
  ],

  // Unit 6
  'u6-c01-cutaneous-respiration': [
    { subject: 'Amphibian vascularized skin diffusion pathway', taxon: 'Lissamphibia', type: 'anatomical-diagram' },
  ],
  'u6-c03-pulmonary-amphibia-reptilia-mammalia': [
    { subject: 'Amphibian simple saccular lungs', taxon: 'Amphibia', type: 'scientific-illustration' },
    { subject: 'Reptilian faveolar/septate lungs', taxon: 'Reptilia', type: 'scientific-illustration' },
    { subject: 'Mammalian alveolar lungs & capillary gas exchange', taxon: 'Mammalia', type: 'scientific-illustration' },
  ],
  'u6-c05-accessory-fish-swim-bladder': [
    { subject: 'Anabas labyrinth organ, Clarias arborescent organ & Heteropneustes air sac', taxon: 'Air-breathing Teleostei', type: 'scientific-illustration' },
  ],

  // Unit 7
  'u7-c02-aortic-arches-evolution': [
    { subject: 'Comparative aortic arches I–VI across Pisces, Amphibia, Reptilia, Aves & Mammalia', taxon: 'Vertebrata', type: 'comparative-diagram' },
  ],
  'u7-c04-kidney-succession': [
    { subject: 'Pronephros, mesonephros/opisthonephros & metanephros succession', taxon: 'Vertebrata', type: 'scientific-illustration' },
  ],
  'u7-c05-urinogenital-ducts': [
    { subject: 'Comparative male & female Wolffian & Müllerian ducts', taxon: 'Vertebrata', type: 'comparative-diagram' },
  ],
  'u7-c06-mammalian-uteri': [
    { subject: 'Duplex, bipartite, bicornuate & simplex uterine types', taxon: 'Eutheria', type: 'comparative-diagram' },
  ],

  // Unit 8
  'u8-c02-cranial-nerves': [
    { subject: 'Cranial nerves I–X (anamniotes) vs. I–XII (amniotes)', taxon: 'Vertebrata', type: 'anatomical-diagram' },
  ],
  'u8-c04-brain-aves-mammalia': [
    { subject: 'Avian brain (cerebellum & hyperpallium)', taxon: 'Aves', type: 'scientific-illustration' },
    { subject: 'Mammalian sagittal brain (neocortex & corpus callosum)', taxon: 'Mammalia', type: 'scientific-illustration' },
  ],
};
