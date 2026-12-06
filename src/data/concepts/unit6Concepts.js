// Zoology Atlas V14 — Unit VI Normalized Concept Modules (9 Core Concepts)
// Mapped page-by-page to the 46-page B.Sc. Zoology Semester V Unit VI Illustrated Study Guide (pp. 02–37)
// Note: All plain-text fields below render without <FormattedText> — use plain text + Unicode ONLY (no *, **, $, or backticks).
// Note: Worked exam answers (2M/4M/8M) reside exclusively in src/data/v5ModulesPart2.js to prevent duplicate rendering.

export const UNIT6_CONCEPTS = [
  {
    id: 'u6-c01-cutaneous-respiration',
    unitId: 'unit-6',
    parentTopicId: 'u6-comp-resp',
    sectionId: 'u6-cutaneous',
    title: 'Cutaneous & Buccopharyngeal Respiration Across Vertebrates',
    subtitle: 'Plethodontidae lungless salamanders, amphibian O₂/CO₂ partitioning & aquatic reptiles',
    sourcePages: 'Unit VI Study Guide pp. 04–07',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r2', 'u6-r3', 'u6-r6', 'u6-r8'],
    primaryDiagramId: 'diag-fick-cutaneous',
    learningObjectives: [
      'Explain why effective cutaneous respiration requires a thin, scaleless, richly vascularized epidermis kept moist by mucous glands.',
      'Contrast 100% lungless Plethodontidae salamanders with the physiological O₂/CO₂ partitioning and hibernation shift of adult frogs.',
      'Identify representative cutaneous and buccopharyngeal breathers among fishes and aquatic reptiles.',
    ],
    simpleExplanation:
      'Skin breathing works only when the outer skin is thin, scale-free, wet with mucus, and packed with tiny blood vessels. Lungless salamanders (Plethodontidae) rely 100% on skin and mouth linings for all breathing, whereas adult frogs take in most O₂ via lungs when active but dump >75% of CO₂ across skin—and switch to 100% skin breathing while hibernating or aestivating in damp mud.',
    technicalDefinition:
      'Cutaneous and buccopharyngeal gas exchange uses a non-keratinized or thinly keratinized, mucous-moistened epidermis and oral/pharyngeal mucosa underlain by dense subepidermal capillary beds (fed in amphibians by the pulmocutaneous arch), enabling passive O₂ uptake and high-solubility CO₂ elimination across Lissamphibia (Plethodontidae, Rana, Bufo), selected fishes (Anguilla, Periophthalmus), and aquatic reptiles (Trionyx, sea snakes).',
    structureFunction: [
      {
        structure: 'Plethodontidae (e.g., Plethodon)',
        location: 'Moist skin + buccopharyngeal mucosa',
        function: 'Completely lack lungs and adult gills; 100% of O₂ uptake and CO₂ elimination occurs across skin and throat',
      },
      {
        structure: 'Adult Frog (Rana, Bufo) Skin',
        location: 'Scaleless epidermis + dermal mucous glands + capillary plexus',
        function: 'Supplies ~30–35% O₂ and >75% CO₂ when active; becomes 100% sole respiratory route during winter hibernation and summer aestivation',
      },
      {
        structure: 'Buccopharyngeal Lining',
        location: 'Floor and roof of mouth/pharynx',
        function: 'Rhythmic throat oscillations ventilate moist vascular mucosa with glottis closed',
      },
      {
        structure: 'Eels (Anguilla) & Mudskippers (Periophthalmus)',
        location: 'Vascularized epidermis & opercular/buccal linings',
        function: 'Eels absorb up to ~60% of O₂ through wet skin during damp overland migrations; mudskippers pair skin with buccal water/air storage',
      },
      {
        structure: 'Softshell Turtles (Trionyx) & Sea Snakes (Hydrophis, Pelamis)',
        location: 'Thinned vascular skin & pharyngeal papillae',
        function: 'Supplement submerged diving with aquatic CO₂ offloading and partial O₂ uptake (unlike dry keratinized amniote skin, <1–2%)',
      },
    ],
    commonMistakes: [
      'Claiming frogs breathe equally with skin and lungs for both gases—active frogs use lungs primarily for O₂ (~65–70%) while eliminating >75% of CO₂ across the moist skin because CO₂ is ~25–30× more soluble in water/tissue than O₂.',
      'Confusing buccopharyngeal oscillations in frogs (which move air only in and out of the mouth with the glottis shut) with true pulmonary buccal pumping (which forces air into the lungs).',
    ],
    quickRecall: [
      {
        q: 'Which vertebrate family lacks both lungs and gills as adults and relies 100% on cutaneous/buccopharyngeal respiration?',
        a: 'Family Plethodontidae (lungless salamanders, e.g., Plethodon).',
      },
      {
        q: 'Why does cutaneous CO₂ elimination exceed cutaneous O₂ uptake in active frogs?',
        a: 'CO₂ has much higher aqueous solubility and diffusivity in moist tissue than O₂, so >75% of CO₂ leaves through skin while lungs supply most O₂ (shifting to 100% skin exchange in hibernation/aestivation).',
      },
    ],
  },
  {
    id: 'u6-c02-branchial-countercurrent',
    unitId: 'unit-6',
    parentTopicId: 'u6-comp-resp',
    sectionId: 'u6-branchial',
    title: 'Branchial Respiration: External, Pouch & Internal Gills and Counter-Current Exchange',
    subtitle: 'External gills, lamprey marsipobranchs, dual buccal-opercular pump, ram ventilation & >80% O₂ extraction',
    sourcePages: 'Unit VI Study Guide pp. 08–13',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r2', 'u6-r3', 'u6-r8', 'u6-r10', 'u6-r11'],
    primaryDiagramId: 'diag-countercurrent-gill',
    learningObjectives: [
      'Distinguish ectodermal external gills (tadpoles, neotenic urodeles, larval lungfishes) from lamprey pouch gills and gnathostome internal gills.',
      'Explain how the teleost dual buccal-opercular two-pump system and ram ventilation sustain continuous unidirectional water flow.',
      'Prove why counter-current blood-water flow across secondary lamellae extracts >80% of dissolved O₂ whereas co-current flow plateaus at ~50%.',
    ],
    simpleExplanation:
      'Water holds far less oxygen than air, so fishes pump a steady one-way stream of water over delicate gill curtains. Because blood inside microscopic secondary lamellae flows in the opposite direction to the passing water (counter-current exchange), fresh water always meets slightly less oxygenated blood, pulling >80% of the available oxygen into the fish instead of stopping halfway at 50%.',
    technicalDefinition:
      'Branchial respiration encompasses ectodermal external gills (amphibian larvae, Necturus, Proteus, Ambystoma, larval Dipnoi), 7 pairs of endodermal spherical pouch gills (marsipobranchs) ventilated by a velar pump in lampreys (Petromyzon), and gnathostome internal gills whose primary filaments bear pillar-cell-supported secondary lamellae executing counter-current O₂ exchange alongside ionoregulation, acid-base balance, and ammonia excretion.',
    structureFunction: [
      {
        structure: 'External Gills',
        location: 'Ectodermal outgrowths of tadpoles, Necturus, Proteus, Ambystoma, larval Dipnoi',
        function: 'Project directly into stagnant water without gill covers; effective in low-flow larvae but fragile and prone to predation',
      },
      {
        structure: 'Lamprey Pouch Gills (Marsipobranchs)',
        location: 'Petromyzon (7 pairs of spherical muscular pouches)',
        function: 'Endodermal pleated lamellae ventilated by a velar pump and branchial basket (tidal pore flow when attached parasitically)',
      },
      {
        structure: 'Secondary Gill Lamellae & Pillar Cells',
        location: 'Upper and lower faces of primary filaments (holobranchs)',
        function: 'Ultra-thin blood channels separated by spool-shaped pillar cells; site of counter-current O₂ uptake (>80%) and CO₂/NH₃/ion exchange',
      },
      {
        structure: 'Dual Buccal-Opercular Two-Pump System',
        location: 'Teleost oral valve, buccal cavity & opercular cavity',
        function: 'Alternating pressure-suction phases keep water moving almost continuously in one direction across gill curtains',
      },
      {
        structure: 'Ram Ventilation',
        location: 'Fast pelagic teleosts & sharks (tuna, mackerel, mako)',
        function: 'Swimming forward with mouth open forces water continuously over gills, saving pumping energy at high speed',
      },
    ],
    commonMistakes: [
      'Confusing counter-current gill exchange (water and blood flow in opposite directions at 180°, >80% O₂ extraction) with avian crosscurrent exchange (blood crosses air capillaries at ~90°).',
      'Stating that gills perform only gas exchange—gill epithelia (mitochondria-rich ionocytes/chloride cells) are equally vital for Na⁺/Cl⁻ osmoregulation, acid-base buffering, and NH₃/NH₄⁺ excretion.',
    ],
    quickRecall: [
      {
        q: 'Why does counter-current flow extract >80% of O₂ while co-current flow stops at ~50%?',
        a: 'Opposing flow keeps water PO₂ higher than blood PO₂ across the entire lamellar length (positive ΔP everywhere), whereas co-current streams equilibrate halfway down the lamella (ΔP = 0).',
      },
      {
        q: 'How do lampreys ventilate their 7 pairs of pouch gills while attached to a host fish?',
        a: 'Muscular branchial basket compression and relaxation drives tidal inflow and outflow directly through the external gill pores (unlike free-swimming pharyngeal inflow).',
      },
    ],
  },
  {
    id: 'u6-c03-pulmonary-amphibia-reptilia-mammalia',
    unitId: 'unit-6',
    parentTopicId: 'u6-comp-resp',
    sectionId: 'u6-pulmonary',
    title: 'Amphibian Buccal Pumping & Reptilian Faveolar / Hepatic-Piston Lungs',
    subtitle: '4-stroke positive-pressure buccal force pump, faveolar lungs, snake asymmetry, turtle visceral shift & crocodilian unidirectional flow',
    sourcePages: 'Unit VI Study Guide pp. 18–23',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r3', 'u6-r8', 'u6-r9', 'u6-r11', 'u6-r12'],
    primaryDiagramId: 'diag-buccal-pump-faveolar',
    learningObjectives: [
      'Trace all four strokes of the amphibian positive-pressure buccal force pump and passive elastic recoil.',
      'Compare saccular amphibian lungs with honeycomb-like reptilian faveolar lungs ventilated by negative-pressure aspiration.',
      'Explain the specialized ventilatory modifications of snakes, turtles/tortoises, and crocodilians (hepatic piston and unidirectional airflow).',
    ],
    simpleExplanation:
      'Frogs have no ribs or diaphragm, so they swallow air into simple sac-like lungs in four throat-pump strokes using positive pressure. Reptiles switch to suction (negative pressure) and pack far more surface area into honeycomb faveolar lungs—expanding ribs in lizards, using only the right lung in long snakes, shifting limbs/organs inside a rigid turtle shell, or pulling the liver backward like a syringe plunger in crocodiles.',
    technicalDefinition:
      'Tetrapod pulmonary ventilation transitions from the amphibian 4-stroke positive-pressure buccal force pump (paired with elastic lung recoil across shallowly septate saccular lungs) to reptilian negative-pressure aspiration across subdivided faveolar (edicular/trabecular) lungs—via intercostal costal expansion (lizards/snakes), pectoral/pelvic girdle and visceral shifts (chelonians), or diaphragmaticus-driven hepatic piston movement plus non-air-sac unidirectional bronchial airflow (Crocodylia).',
    structureFunction: [
      {
        structure: '4-Stroke Buccal Force Pump',
        location: 'Lissamphibia (Rana, Bufo)',
        function: '1. Buccal floor lowers (nares open, glottis shut); 2. Glottis opens for lung elastic recoil; 3. Nares shut, floor rises pushing air into lungs (+ve pressure); 4. Glottis shuts for exchange',
      },
      {
        structure: 'Faveolar (Honeycomb) Lung',
        location: 'Squamates, Testudines, Crocodylia',
        function: 'Deep branching partitions create dense capillary-lined faveoli, greatly expanding A over amphibian saccular lungs',
      },
      {
        structure: 'Asymmetric Snake Lung',
        location: 'Serpentes (Naja, Vipera)',
        function: 'Left lung vestigial or absent to fit elongate body; right lung extends caudally as an avascular saccular air reservoir',
      },
      {
        structure: 'Chelonian Visceral Piston',
        location: 'Testudines (ribs fused to carapace)',
        function: 'Limb/girdle movements and abdominal muscles shift viscera to compress or expand lungs inside the rigid shell',
      },
      {
        structure: 'Crocodilian Hepatic Piston & Unidirectional Loop',
        location: 'Crocodylia (Crocodylus, Alligator)',
        function: 'Diaphragmaticus muscle pulls liver caudally to expand pleural space; bronchial aerodynamics generate unidirectional airflow without avian air sacs',
      },
    ],
    commonMistakes: [
      'Calling the crocodilian diaphragmaticus muscle homologous to the mammalian diaphragm—they have different embryonic origins (rectus abdominis/abdominal musculature vs. septum transversum + pleuroperitoneal folds) and pull the liver rather than forming a dome partition.',
      'Assuming unidirectional pulmonary airflow exists exclusively in birds—Farmer & Sanders (2010) demonstrated unidirectional airflow in alligator (and later varanid/iguana) lungs without avian air sacs.',
    ],
    quickRecall: [
      {
        q: 'Which lung is reduced or absent in most advanced snakes, and why?',
        a: 'The left lung is vestigial or absent due to lateral body elongation, while the right lung is elongated posteriorly.',
      },
      {
        q: 'How do crocodilians supplement costal breathing, and what drives the hepatic piston?',
        a: 'Contraction of the diaphragmaticus muscle pulls the liver caudally (like a piston), enlarging the thoracic/pleural cavity under negative pressure.',
      },
    ],
  },
  {
    id: 'u6-c04-avian-parabronchial-lungs',
    unitId: 'unit-6',
    parentTopicId: 'u6-comp-resp',
    sectionId: 'u6-pulmonary',
    title: 'Avian Parabronchial Lungs, 9/8 Air Sacs, Two-Cycle Flow & Crosscurrent Exchange',
    subtitle: 'Paleopulmo vs. neopulmo, syrinx, aerodynamic valving, parcel model & high-altitude efficiency',
    sourcePages: 'Unit VI Study Guide pp. 24–27',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r1', 'u6-r3', 'u6-r9', 'u6-r13'],
    primaryDiagramId: 'diag-avian-airsacs',
    learningObjectives: [
      'Distinguish the rigid parabronchial lung (paleopulmo + neopulmo, atria, infundibula, air capillaries) from the avascular 9-sac standard plan and 8-sac variant.',
      'Trace one air parcel across two full breaths (In 1 → Out 1 → In 2 → Out 2) using aerodynamic valving and note parcel-model caveats.',
      'Explain why ~90° serial crosscurrent gas exchange allows avian arterial PO₂ to exceed end-expired parabronchial PO₂ during high-altitude flight.',
    ],
    simpleExplanation:
      'Birds do not inflate blind elastic balloons. Instead, their compact lungs stay rigid while 9 (or 8) thin-walled air sacs act like bellows—pushing fresh air one-way from back to front through open parabronchial tubes across two breaths (In 1 back → Out 1 lung → In 2 front → Out 2 outside). Blood capillaries cross the air capillaries at right angles (~90° crosscurrent), extracting far more oxygen at high altitudes than mammalian lungs.',
    technicalDefinition:
      'The avian respiratory system couples rigid, non-alveolar parabronchial lungs (unidirectional caudocranial paleopulmo plus bidirectional neopulmo; hexagonal atria → infundibula → air capillaries) with 9 (standard: paired cervical, interclavicular, paired cranial thoracic, paired caudal thoracic, paired abdominal) or 8 (cervical-fused) avascular bellows air sacs, aerodynamic valving across two respiratory cycles, a tracheobronchial syrinx, and ~90° serial crosscurrent gas exchange (Maina, 2006; König et al., 2016).',
    structureFunction: [
      {
        structure: 'Syrinx',
        location: 'Tracheobronchial bifurcation (unique to Aves)',
        function: 'Sound-producing vocal organ controlled by syringeal muscles and tympaniform membranes (trachea has complete cartilaginous rings)',
      },
      {
        structure: 'Caudal (Posterior) Air Sacs',
        location: 'Paired caudal thoracic + paired abdominal sacs',
        function: 'Avascular bellows expanding on In 1 to receive fresh air via primary bronchus, then compressing on Out 1 to drive air caudocranially through parabronchi',
      },
      {
        structure: 'Cranial (Anterior) Air Sacs',
        location: 'Unpaired interclavicular + paired cervical + paired cranial thoracic (8 sacs if cervical fused)',
        function: 'Avascular bellows receiving spent parabronchial air on In 2 and expelling it out the trachea on Out 2; send pneumatic diverticula into bones',
      },
      {
        structure: 'Paleopulmo & Neopulmo Parabronchi',
        location: 'Compact dorsal lung fused to ribs/vertebrae',
        function: 'Paleopulmo conducts strictly unidirectional caudocranial flow in all birds; neopulmo adds bidirectional branching in passerines/galliforms',
      },
      {
        structure: 'Air Capillaries & Blood Capillaries',
        location: 'Radiating from parabronchial atria & infundibula',
        function: 'Cross at ~90° (serial crosscurrent exchange), enabling arterial PO₂ to exceed end-expired parabronchial PO₂ (e.g., Bar-headed Goose)',
      },
    ],
    commonMistakes: [
      'Claiming avian air sacs perform gas exchange—air sacs are avascular bellows; all O₂/CO₂ diffusion occurs in the microscopic air capillaries of the parabronchial lungs.',
      'Invoking mechanical anatomical flap valves inside bird bronchi—unidirectional flow is driven by aerodynamic valving (gas momentum and bronchial junction geometry) plus pressure phase coupling.',
      'Assuming all birds have exactly 9 air sacs or zero mixing—several lineages (passerines, turkeys) have 8 sacs via cervical fusion, and the neat 4-step parcel model simplifies minor mixing and bidirectional flow through the neopulmo.',
    ],
    quickRecall: [
      {
        q: 'Trace Parcel 1 across the four strokes of the avian two-cycle model.',
        a: 'In 1 (Back): trachea/mesobronchus → posterior air sacs; Out 1 (Lung): caudocranially through paleopulmo parabronchi (gas exchange); In 2 (Front): anterior air sacs; Out 2 (Outside): medioventral bronchi → trachea → outside.',
      },
      {
        q: 'Why can avian arterial PO₂ exceed end-expired parabronchial gas PO₂?',
        a: 'In ~90° serial crosscurrent exchange, blood flowing past early parabronchial segments picks up near-maximal O₂ before mixing with blood from downstream segments.',
      },
    ],
  },
  {
    id: 'u6-c05-accessory-fish-swim-bladder',
    unitId: 'unit-6',
    parentTopicId: 'u6-accessory-fish',
    sectionId: 'u6-acc-types',
    title: 'Accessory Air-Breathing Organs (A–C–H–Ch), Gut/Bladder Breathers & Cloacal Bursae',
    subtitle: 'Anabas, Clarias, Heteropneustes, Channa, Misgurnus, Lepisosteus, Periophthalmus & Rheodytes leukops',
    sourcePages: 'Unit VI Study Guide pp. 32–37',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r2', 'u6-r4', 'u6-r5', 'u6-r8', 'u6-r9', 'u6-r14', 'u6-r15'],
    primaryDiagramId: 'diag-fish-accessory',
    learningObjectives: [
      'Distinguish obligate vs. facultative bimodal air breathers and explain why gills still clear most CO₂.',
      'Contrast the A–C–H–Ch gill-region organs of Anabas, Clarias, Heteropneustes, and Channa.',
      'Identify non-branchial accessory organs in weatherloach (Misgurnus), gar (Lepisosteus), mudskippers (Periophthalmus), and Fitzroy River turtle (Rheodytes leukops).',
    ],
    simpleExplanation:
      'Tropical swamps and drying muddy ponds often run out of dissolved oxygen and fill with CO₂ and toxic H₂S. Indian swamp fishes solve this using bimodal breathing—gills dump CO₂ into water while special accessory organs gulp O₂ from air: Anabas uses rosette plates (labyrinth), Clarias uses gill-arch trees (arborescent), Heteropneustes runs long trunk tubes, and Channa uses folded throat chambers. Other champions breathe air through the hindgut (weatherloach), swim bladder (gar), wet skin (mudskipper), or water-pumped cloacal pouches (Fitzroy River turtle).',
    technicalDefinition:
      'Bimodal accessory air breathing in hypoxic freshwater fishes and aquatic chelonians pairs gill/cutaneous CO₂ and NH₃ excretion with aerial O₂ uptake across suprabranchial labyrinthine plates (Anabas testudineus), 2nd/4th-arch arborescent dendritic organs (Clarias batrachus), post-branchial tubular trunk sacs (Heteropneustes fossilis), folded vascular suprabranchial/buccopharyngeal mucosa (Channa/Ophiocephalus), posterior intestinal mucosa (Misgurnus), trabeculated dorsal gas bladders (Lepisosteus, Amia), amphibious epidermis/opercular chambers (Periophthalmus), and papilla-lined cloacal bursae (Rheodytes leukops).',
    structureFunction: [
      {
        structure: 'A: Labyrinthine Organ (Anabas testudineus)',
        location: 'Paired suprabranchial cavities (1st epibranchial)',
        function: 'Concentric folded rosette-like bony plates covered by vascular epithelium; obligate air breather able to cross damp land',
      },
      {
        structure: 'C: Arborescent / Dendritic Organ (Clarias batrachus)',
        location: '2nd & 4th gill arches inside suprabranchial chambers',
        function: 'Branched tree-like/coralliform vascular structures on cartilaginous axes; facultative air breather in hypoxic mud',
      },
      {
        structure: 'H: Tubular Air Sacs (Heteropneustes fossilis)',
        location: 'Extending from gill chamber into caudal trunk muscles',
        function: 'Paired muscular, richly vascularized tubular pouches reaching nearly to tail; bimodal air breather',
      },
      {
        structure: 'Ch: Vascular Suprabranchial Chamber (Channa / Ophiocephalus)',
        location: 'Dorsal to gills, continuous with buccopharynx',
        function: 'Lacks labyrinth plates; folded alveolar-like vascular mucosa supports obligate air breathing',
      },
      {
        structure: 'Posterior Intestine (Misgurnus — Weatherloach)',
        location: 'Thinned vascular hindgut wall',
        function: 'Swallowed air bubbles diffuse O₂ across posterior intestine and exit via anus (McMahon & Burggren, 1987)',
      },
      {
        structure: 'Gas Bladder / Ventral Lungs (Lepisosteus, Amia, Polypterus, Dipnoi)',
        location: 'Dorsal trabeculated bladder (gar/bowfin) or ventral lungs (bichir/lungfish)',
        function: 'Physostomous vascular sacs enable facultative or obligate aerial O₂ uptake',
      },
      {
        structure: 'Cloacal Bursae (Rheodytes leukops — Fitzroy River Turtle)',
        location: 'Paired muscular pouches off the cloaca',
        function: 'Papilla-lined vascular bursae pump oxygenated river water underwater, supplying ~70% of O₂ without surfacing (Gordos et al., 2003)',
      },
    ],
    commonMistakes: [
      'Assuming air-breathing fishes eliminate all CO₂ through their accessory organs—even in obligate air breathers like Anabas and Channa, most CO₂ still exits via the gills or skin because CO₂ dissolves readily in water.',
      'Confusing Channa (folded vascular suprabranchial chamber without bony plates) with Anabas (concentric bony labyrinthine rosette plates).',
    ],
    quickRecall: [
      {
        q: 'Decode the A–C–H–Ch mnemonic for Indian air-breathing fishes.',
        a: 'A = Anabas (Labyrinthine organ); C = Clarias (Arborescent/dendritic organ); H = Heteropneustes (Tubular trunk air sacs); Ch = Channa (Vascular suprabranchial chamber).',
      },
      {
        q: 'What distinguishes an obligate air breather from a facultative air breather, and what happens to Rheodytes leukops underwater?',
        a: 'Obligate breathers (Anabas, Channa, Protopterus) drown if denied surface access, whereas facultative breathers (Clarias, Misgurnus, Lepisosteus) breathe air mainly during hypoxia. Rheodytes leukops pumps river water across vascular cloacal bursae for ~70% of its O₂ underwater.',
      },
    ],
  },
  {
    id: 'u6-c06-respiratory-surface-mechanics',
    unitId: 'unit-6',
    parentTopicId: 'u6-comp-resp',
    sectionId: 'u6-cutaneous',
    title: 'Biophysical Principles: V–D–T–U Respiratory Sequence, Fick’s Law & External vs. Cellular Respiration',
    subtitle: 'Ventilate → Diffuse → Transport → Use, diffusion physics & aquatic vs. aerial medium constraints',
    sourcePages: 'Unit VI Study Guide pp. 02–03',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r2', 'u6-r6', 'u6-r8', 'u6-r9'],
    primaryDiagramId: 'diag-fick-cutaneous',
    learningObjectives: [
      'Trace the four sequential V–D–T–U stages (Ventilate → Diffuse → Transport → Use) and distinguish external respiration from mitochondrial cellular respiration.',
      'Apply Fick’s First Law of Diffusion (J = D · A · ΔP / Δx) to explain why respiratory membranes must be moist, thin (minimal Δx), large in area (A), and richly vascularized.',
      'Compare O₂ content, diffusivity, density, and viscosity of water vs. air.',
    ],
    simpleExplanation:
      'Respiration runs as a four-step relay remembered by V–D–T–U: Ventilate (move air or water over the breathing surface) → Diffuse (O₂ and CO₂ cross a moist, paper-thin, large, blood-rich membrane by Fick’s Law) → Transport (blood carries gases between lungs/gills and body) → Use (mitochondria burn fuel with O₂ to make ATP, which is cellular respiration). Because air holds ~25–30× more O₂ and flows 50× more easily than water, aquatic gills and air-breathing lungs solve V–D–T–U very differently.',
    technicalDefinition:
      'Vertebrate respiration integrates four sequential stages—V–D–T–U (Ventilate → Diffuse → Transport → Use)—separating organismal external respiration (convective ventilation + diffusive membrane exchange + circulatory perfusion) from intracellular mitochondrial Use (cellular respiration). Diffusive flux obeys Fick’s First Law, J = D · A · ΔP / Δx, selecting for moist, ultra-thin (Δx ~0.2–2 µm), large-area (A), richly vascularized membranes under contrasting aquatic (~6–9 mL O₂/L, ~800× denser, ~50× more viscous, ~8,000–10,000× slower O₂ diffusion) and aerial (~209 mL O₂/L) constraints.',
    structureFunction: [
      {
        structure: 'V — Ventilate (Bulk Convection)',
        location: 'Oral/opercular pumps, buccal pump, air sacs, thoracic diaphragm',
        function: 'Moves water or air continuously across the respiratory surface to maintain high ambient PO₂ and low PCO₂ (steep ΔP)',
      },
      {
        structure: 'D — Diffuse (Fick’s Law: J = D · A · ΔP / Δx)',
        location: 'Moist, thin (0.2–2 µm), large-area respiratory epithelia',
        function: 'Passive gas transfer across aqueous film + squamous membrane (skin, secondary lamellae, faveoli, air capillaries, alveoli)',
      },
      {
        structure: 'T — Transport (Circulatory Perfusion)',
        location: 'Dense capillary beds, erythrocytes & plasma',
        function: 'Sweeps O₂ away via haemoglobin (and returns CO₂ as HCO₃⁻/carbamino-Hb), linking exchange surfaces to tissues',
      },
      {
        structure: 'U — Use (Cellular Respiration)',
        location: 'Intracellular mitochondria across all body tissues',
        function: 'Oxidative phosphorylation consumes O₂ as terminal electron acceptor to synthesize ATP and generate metabolic CO₂',
      },
      {
        structure: 'Aquatic vs. Aerial Media',
        location: 'Gills vs. Internal Lungs',
        function: 'Water holds ~25–30× less O₂ and is ~800× denser than air, requiring unidirectional counter-current gills instead of tidal lungs',
      },
    ],
    commonMistakes: [
      'Equating organismal external respiration (Ventilate → Diffuse → Transport) with intracellular cellular respiration (Use: mitochondrial oxidative phosphorylation generating ATP).',
      'Forgetting why air-breathing lungs must be invaginated internally—an exposed thin wet surface in air rapidly desiccates, halting the Diffuse (D) step of V–D–T–U.',
    ],
    quickRecall: [
      {
        q: 'What does V–D–T–U stand for, and how does it relate to Fick’s First Law?',
        a: 'V–D–T–U stands for the four sequential respiratory stages: Ventilate → Diffuse → Transport → Use. The Diffuse step obeys Fick’s First Law (J = D · A · ΔP / Δx), requiring a moist, thin (minimal Δx), large-area (A), richly vascularized membrane.',
      },
      {
        q: 'Why is gill ventilation far more energetically costly than lung ventilation?',
        a: 'Water contains ~25–30× less O₂ per litre than air while being ~800× denser and ~50× more viscous, forcing fishes to pump huge water volumes unidirectionally.',
      },
    ],
  },
  {
    id: 'u6-c07-chondrichthyes-vs-teleost-gills',
    unitId: 'unit-6',
    parentTopicId: 'u6-comp-resp',
    sectionId: 'u6-branchial',
    title: 'Elasmobranch vs. Teleost Gills & Foregut Buds (Ventral Lungs vs. Dorsal Gas Bladders)',
    subtitle: 'Interbranchial septum, spiracles, operculum, Dipnoi/Polypterus lungs & physostomous vs. physoclistous bladders',
    sourcePages: 'Unit VI Study Guide pp. 10–11, 14–17',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r2', 'u6-r3', 'u6-r4', 'u6-r10'],
    primaryDiagramId: 'diag-gill-types',
    learningObjectives: [
      'Compare Chondrichthyes septate/lamelliform gills (5–7 naked slits, spiracle) with Teleost filiform/pectinate gills (reduced septum, 4 holobranchs, operculum).',
      'Distinguish embryonic ventral lung buds (tetrapods, Dipnoi, Polypterus) from dorsal gas bladder buds (actinopterygians) and explain their molecular homology.',
      'Contrast physostomous (open pneumatic duct) and physoclistous (gas gland + rete mirabile + oval) swim bladders.',
    ],
    simpleExplanation:
      'Sharks (Chondrichthyes) keep a long fleshy partition between gill slits with no gill cover—plus a dorsal spiracle in bottom-dwelling rays—whereas bony fishes (teleosts) shrink that partition so free gill tips hang inside a chamber shielded by a bony operculum. Embryonically, true lungs sprout ventrally from the throat floor (kept in bichirs, lungfishes, and tetrapods), while the teleost swim bladder buds dorsally—either keeping a throat tube (physostomous) or inflating via blood vessels (physoclistous).',
    technicalDefinition:
      'Gnathostome internal gills diverge into septate lamelliform gills (Chondrichthyes, e.g., Scoliodon: 5–7 naked clefts, extended interbranchial septum, anterior spiracle) and operculate filiform/pectinate gills (Teleostei, e.g., Labeo: 4 holobranch pairs, reduced interbranchial septum, bony operculum). Foregut diverticula form paired ventral lungs (Polypterus, Protopterus, Lepidosiren, Tetrapoda; Neoceratodus shifts dorsally) versus dorsal gas bladders (Zheng et al., 2011), bifurcating into physostomous (ductus pneumaticus) and physoclistous (gas gland + rete mirabile + resorptive oval) buoyancy organs.',
    structureFunction: [
      {
        structure: 'Elasmobranch Lamelliform Gill (Scoliodon)',
        location: '5–7 pairs of naked lateral/ventral gill slits',
        function: 'Long interbranchial septum extends beyond filaments as an external flap valve; dorsal spiracle draws clean water in benthic rays/skates',
      },
      {
        structure: 'Teleost Filiform Gill (Labeo)',
        location: '4 pairs of holobranchs under bony operculum',
        function: 'Reduced interbranchial septum leaves filament tips free for high-efficiency dual buccal-opercular suction pumping',
      },
      {
        structure: 'Ventral Foregut Lung Bud',
        location: 'Polypterus (bichir), Dipnoi (Protopterus, Lepidosiren), Tetrapoda',
        function: 'True paired ventral respiratory lungs (Australian Neoceratodus possesses a single dorsal-to-ventral lung for facultative air breathing)',
      },
      {
        structure: 'Physostomous Swim Bladder',
        location: 'Dorsal coelom of carps, salmonids, eels, Lepisosteus',
        function: 'Retains open pneumatic duct to oesophagus for surface air gulping/burping (vascularized for aerial breathing in Lepisosteus & Amia)',
      },
      {
        structure: 'Physoclistous Swim Bladder',
        location: 'Dorsal coelom of advanced teleosts (perch, cod)',
        function: 'Loses pneumatic duct in adults; gas gland + counter-current rete mirabile secrete O₂ via Root effect, and muscular oval resorbs gas',
      },
    ],
    commonMistakes: [
      'Claiming tetrapod lungs evolved from teleost swim bladders—lungs appeared first in basal osteichthyans as ventral foregut pouches (shared with Polypterus and Dipnoi), whereas teleost swim bladders are dorsal homologues specialized later for buoyancy.',
      'Confusing physostomous (open pneumatic duct) with physoclistous (closed duct, Root-effect gas gland + rete mirabile + oval).',
    ],
    quickRecall: [
      {
        q: 'Which structure extends beyond the gill filaments in Scoliodon but is greatly reduced in Labeo?',
        a: 'The interbranchial septum (long flap-forming septum in elasmobranchs vs. greatly reduced septum under the operculum in teleosts).',
      },
      {
        q: 'How do physoclistous fishes inflate and deflate their swim bladder without a pneumatic duct?',
        a: 'Acidification from the gas gland triggers the Root effect in a counter-current rete mirabile to secrete O₂ in, while the muscular oval resorbs O₂ back into venous blood.',
      },
    ],
  },
  {
    id: 'u6-c08-mammalian-alveoli-diaphragm',
    unitId: 'unit-6',
    parentTopicId: 'u6-comp-resp',
    sectionId: 'u6-pulmonary',
    title: 'Mammalian Airways, Alveolar Pneumocytes, Surfactant & Diaphragmatic Mechanics',
    subtitle: 'Conducting vs. respiratory zones, Type I/II cells, DPPC & Laplace’s Law, pleural negative pressure',
    sourcePages: 'Unit VI Study Guide pp. 28–30',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r3', 'u6-r6', 'u6-r7', 'u6-r9'],
    primaryDiagramId: 'diag-mammalian-alveoli',
    learningObjectives: [
      'Trace the mammalian bronchial tree, distinguishing the conducting zone (dead space) from the respiratory zone.',
      'Contrast Type I squamous pneumocytes, Type II surfactant-secreting pneumocytes, and alveolar macrophages using Laplace’s Law (P = 2T / r).',
      'Explain negative-pressure inhalation via muscular diaphragm and external intercostals within sealed pleural cavities.',
    ],
    simpleExplanation:
      'Air travels down a branching airway tree into ~300–480 million microscopic alveoli. Paper-thin Type I cells pass O₂ and CO₂ into blood, while Type II cells coat the wet lining with soapy surfactant (DPPC) so small alveoli do not snap shut. Flattening the dome-shaped diaphragm and lifting the ribs lowers chest pressure below outside air, sucking fresh air gently into the lungs.',
    technicalDefinition:
      'Mammalian bronchoalveolar lungs divide into a conducting zone (nasal cavity → pharynx → larynx → trachea → bronchi → terminal bronchioles) and a respiratory zone (respiratory bronchioles → alveolar ducts → alveoli lined by squamous Type I pneumocytes, cuboidal Type II pneumocytes secreting DPPC-rich surfactant per Laplace’s Law P = 2T / r, and dust-clearing macrophages), ventilated by negative-pressure expansion via the diaphragm and external intercostals across fluid-coupled pleural membranes (P_tp = P_alv − P_ip).',
    structureFunction: [
      {
        structure: 'Conducting Zone (Nose → Terminal Bronchioles)',
        location: 'Upper & lower airways lacking alveoli',
        function: 'Warms, humidifies, and filters inspired air via mucociliary escalator; forms anatomical dead space',
      },
      {
        structure: 'Type I Pneumocytes',
        location: '>90% of alveolar surface area',
        function: 'Ultra-thin squamous epithelial cells fused to capillary basement membrane (~0.5 µm total Δx) for rapid diffusion',
      },
      {
        structure: 'Type II Pneumocytes & Surfactant (DPPC)',
        location: 'Cuboidal cells at alveolar corners',
        function: 'Secrete dipalmitoylphosphatidylcholine (DPPC) surfactant, reducing surface tension T in small alveoli (P = 2T/r) to prevent atelectasis',
      },
      {
        structure: 'Alveolar Macrophages (Dust Cells)',
        location: 'Free inside alveolar lumen/septa',
        function: 'Phagocytose inhaled particulates and pathogens reaching the respiratory zone',
      },
      {
        structure: 'Muscular Diaphragm & Pleural Cavities',
        location: 'Thoracoabdominal partition + visceral/parietal pleurae',
        function: 'Active diaphragm flattening + external intercostal rib elevation drop alveolar pressure (−1 to −2 mmHg) for inhalation; passive elastic recoil drives quiet expiration',
      },
    ],
    commonMistakes: [
      'Thinking pulmonary surfactant increases surface tension or shrinks alveoli—surfactant lowers surface tension T disproportionately in smaller alveoli (small r), equalizing collapsing pressure P = 2T / r and boosting compliance.',
      'Confusing quiet expiration (passive elastic recoil of lungs and chest wall) with forced expiration (active contraction of internal intercostals and abdominal muscles).',
    ],
    quickRecall: [
      {
        q: 'Which alveolar cell type secretes pulmonary surfactant (DPPC), and what happens if it is deficient?',
        a: 'Type II pneumocytes; deficiency raises surface tension (Laplace’s Law P = 2T / r), causing small alveoli to collapse (atelectasis / neonatal RDS).',
      },
      {
        q: 'How does quiet inspiration differ mechanically from quiet expiration in mammals?',
        a: 'Quiet inspiration is active (diaphragm flattens + external intercostals raise ribs, creating negative alveolar pressure); quiet expiration is passive via elastic recoil.',
      },
    ],
  },
  {
    id: 'u6-c09-blood-gas-transport',
    unitId: 'unit-6',
    parentTopicId: 'u6-comp-resp',
    sectionId: 'u6-gas-transport',
    title: 'Blood Gas Transport: Haemoglobin, Bohr/Root Effects, Chloride Shift & Haldane Effect',
    subtitle: 'Sigmoidal O₂-Hb vs. myoglobin, ~7/23/70% CO₂ partitioning, RBC carbonic anhydrase & reciprocal coupling',
    sourcePages: 'Unit VI Study Guide pp. 30–31',
    verificationStatus: 'reference-based',
    referenceIds: ['u6-r2', 'u6-r6', 'u6-r7', 'u6-r8'],
    primaryDiagramId: 'diag-bohr-haldane',
    learningObjectives: [
      'Compare cooperative sigmoidal Hb–O₂ binding against hyperbolic myoglobin storage.',
      'Explain how low pH, high PCO₂, increased temperature, and 2,3-BPG shift the curve rightward (Bohr effect), and contrast with the teleost Root effect.',
      'Trace CO₂ transport (~7–10% dissolved, ~20–23% carbamino-Hb, ~70% HCO₃⁻) via RBC carbonic anhydrase, Band 3 chloride shift, and the reciprocal Haldane effect.',
    ],
    simpleExplanation:
      'Haemoglobin loads O₂ tightly at the lungs or gills and drops it off generously inside hard-working tissues because tissue acidity, heat, CO₂, and 2,3-BPG push its curve to the right (Bohr effect). Meanwhile, ~70% of tissue CO₂ enters red blood cells, turns into bicarbonate via carbonic anhydrase, and swaps out for chloride ions (chloride shift), helped along because oxygen-free haemoglobin binds H⁺ and CO₂ far better (Haldane effect).',
    technicalDefinition:
      'Tetrameric haemoglobin (4 Fe²⁺ haem subunits) binds O₂ cooperatively along a sigmoidal dissociation curve shifted rightward (increased P₅₀) by ↓pH, ↑PCO₂, ↑temperature, and ↑2,3-BPG (Bohr effect; exaggerated into reduced O₂-carrying capacity in the teleost Root effect). CO₂ travels as ~7–10% dissolved gas, ~20–23% carbamino-Hb, and ~70% plasma HCO₃⁻ generated by erythrocyte carbonic anhydrase and exported via the Band 3 Cl⁻/HCO₃⁻ antiporter (Hamburger chloride shift), tightly coupled to increased H⁺/CO₂ affinity of deoxy-Hb (Haldane effect).',
    structureFunction: [
      {
        structure: 'Haemoglobin (Tetrameric) vs. Myoglobin (Monomeric)',
        location: 'Erythrocytes vs. skeletal/cardiac muscle',
        function: 'Cooperative sigmoidal Hb curve unloads O₂ sharply in tissues; hyperbolic myoglobin stores O₂ at low PO₂',
      },
      {
        structure: 'Bohr Effect (Rightward Shift)',
        location: 'Active metabolizing tissues (↓pH, ↑PCO₂, ↑Temp, ↑2,3-BPG)',
        function: 'Lowers Hb–O₂ affinity (raises P₅₀) to accelerate O₂ delivery precisely where aerobic demand peaks',
      },
      {
        structure: 'Teleost Root Effect',
        location: 'Bony fish gas gland / rete mirabile & choroid rete',
        function: 'Acidification reduces both O₂ affinity and maximum O₂ capacity, forcing O₂ into the physoclistous swim bladder at high pressure',
      },
      {
        structure: 'RBC Carbonic Anhydrase (CA) & Band 3 Chloride Shift',
        location: 'Erythrocyte cytoplasm & plasma membrane (~70% CO₂ route)',
        function: 'CA converts CO₂ + H₂O → H⁺ + HCO₃⁻; HCO₃⁻ exits to plasma in 1:1 exchange for Cl⁻ influx (Hamburger shift), reversing at lungs/gills',
      },
      {
        structure: 'Haldane Effect',
        location: 'Deoxy-Hb in systemic capillaries vs. Oxy-Hb in lungs/gills',
        function: 'Deoxygenated Hb buffers more H⁺ and binds more carbamino-CO₂, boosting CO₂ uptake in tissues and CO₂ release in lungs',
      },
    ],
    commonMistakes: [
      'Reversing the Bohr and Haldane effects—remember: Bohr Boots O₂ off Hb in acidic/CO₂-rich tissues; Haldane Holds H⁺ and CO₂ onto deoxygenated Hb.',
      'Thinking most CO₂ travels dissolved in plasma or inside red blood cells—~70% is transported in plasma as HCO₃⁻ after conversion inside the RBC (while only ~7–10% is dissolved and ~20–23% forms carbamino-Hb).',
    ],
    quickRecall: [
      {
        q: 'State the three transport forms of CO₂ in blood and their approximate percentages.',
        a: '~7–10% physically dissolved in plasma, ~20–23% bound as carbamino-haemoglobin, and ~70% as plasma bicarbonate (HCO₃⁻) via RBC carbonic anhydrase and the chloride shift.',
      },
      {
        q: 'How does the teleost Root effect differ from the standard mammalian Bohr effect?',
        a: 'While the Bohr effect shifts Hb–O₂ right (lowering affinity without lowering 100% capacity at high PO₂), the teleost Root effect also reduces maximum O₂-carrying capacity upon acidification, driving high-pressure O₂ secretion into the swim bladder.',
      },
    ],
  },
];
