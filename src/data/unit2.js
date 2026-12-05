export const unit2 = {
  id: 'unit-2',
  number: 2,
  shortTitle: 'Cephalochordata & Urochordata',
  title: 'UNIT II: Cephalochordata and Urochordata',
  subtitle:
    'Detailed biology of *Branchiostoma* (*Amphioxus*) and *Herdmania*, ciliary filter feeding, periodic blood-flow reversal, Ascidian tadpole larva & retrogressive metamorphosis.',
  lectures: 6,
  topics: [
    {
      id: 'u2-cephalochordata',
      title: '1. Cephalochordata & Detailed Study of Branchiostoma (Amphioxus)',
      examTags: ['Long Answer - 15M', 'Diagram Important'],
      summary:
        'Type-study of *Branchiostoma* (Lancelet) — the textbook blueprint of primitive chordate organization with persistent head-to-tail notochord.',
      pointers: [
        {
          id: 'u2-ceph-gen',
          title: 'General Characteristics & Classification of Cephalochordata',
          points: [
            {
              text: '**Diagnostic Features:** Exclusively marine, small (5–8 cm), translucent, fish-like; **notochord extends from anterior rostrum to posterior tail** throughout life (hence *Cephalo-chordata*).',
            },
            {
              text: '**Musculature & Fins:** **V-shaped (<) myotomes** separated by myocommata; median dorsal, ventral, and caudal fins without true fin rays (supported by fin-ray boxes); paired **metapleural folds**.',
            },
            {
              text: '**Classification:** Single **Class Leptocardii** (Family Branchiostomidae), e.g., *Branchiostoma lanceolatum* (*Amphioxus*), *Asymmetron*.',
            },
          ],
        },
        {
          id: 'u2-amphioxus-morph',
          title: 'Branchiostoma: Habit, Habitat & External Morphology',
          points: [
            {
              text: '**Habit & Habitat:** Marine, **burrowing** in clean coastal sand with only the anterior end protruding; nocturnal swimmer; **microphagous ciliary filter feeder**.',
            },
            {
              text: '**External Landmarks:** Pointed anterior **rostrum**; ventral **oral hood** fringed with 10–12 pairs of **buccal cirri**; **atriopore** (mid-ventral exit for water); **anus** (slightly to left of caudal fin base).',
            },
            {
              text: '**Notochord:** Lies mid-dorsally above gut, extending **ahead of brain** into rostrum — aids in **burrowing** without crushing the nerve cord.',
            },
          ],
        },
        {
          id: 'u2-amphioxus-anat',
          title: 'Specialized Organs: Wheel Organ, Hatschek’s Pit, Endostyle, Atrium & Solenocytes',
          tag: 'Short Note - 5M',
          points: [
            {
              text: '**1. Wheel Organ (Müller’s Organ):** Ciliated grooves on the inner wall of the oral hood; beating of cilia creates a **whirling water current** directing food into the mouth.',
            },
            {
              text: '**2. Hatschek’s Pit & Groove:** Ciliated glandular depression on the roof of the oral hood; secretes **mucus** to trap food and is considered **homologous to the vertebrate adenohypophysis (pituitary)**.',
            },
            {
              text: '**3. Velum & Velar Tentacles:** Muscular ring separating vestibule from pharynx; bears 10–12 sensory **velar tentacles** that strain out large sand particles.',
            },
            {
              text: '**4. Endostyle:** Mid-ventral ciliated glandular groove on the pharyngeal floor; secretes **mucus** to entangle food particles and **binds iodine** (**homologous to vertebrate thyroid gland**).',
            },
            {
              text: '**5. Atrium & Atriopore:** Ectoderm-lined cavity surrounding the pharynx laterally and ventrally; protects delicate **150–200 pairs of gill slits** from sand; opens out via **atriopore**.',
            },
            {
              text: '**6. Excretory System (Solenocytes / Protonephridia):** ~90 pairs of segmentally arranged **nephridia** above the pharynx bearing flame-like **solenocytes** (flagellated cells) — an **annelid/platyhelminth-like** feature!',
            },
          ],
        },
        {
          id: 'u2-amphioxus-phys',
          title: 'Physiology: Filter Feeding & Closed Circulation',
          points: [
            {
              text: '**Filter Feeding:** Water drawn by **wheel organ** & **pharyngeal cilia** → strained by **buccal cirri & velar tentacles** → enters pharynx → food trapped in **endostyle mucus** → carried dorsally by **peripharyngeal bands** to **epipharyngeal groove** → swept into oesophagus & midgut (**hepatic caecum** secretes enzymes); water exits gill slits → **atrium → atriopore**.',
            },
            {
              text: '**Circulatory System:** **Closed** type, colourless blood **without RBCs or haemoglobin**; **no true heart** (pulsatile **sinus venosus** + contractile ventral aorta & bulbilli at gill bar bases).',
              subpoints: [
                'Blood flows **anteriorly in ventral aorta** and **posteriorly in dorsal aortae** (typical chordate plan); **hepatic portal system** present.',
              ],
            },
            {
              text: '**Nervous System & Sense Organs:** Anterior **cerebral vesicle** (rudimentary brain); **Kölliker’s pit** (olfactory), **pigment spot** (anterior photoreceptive shield), **infundibular organ**, and **Ocelli of Hesse** (photoreceptors along spinal cord).',
            },
          ],
        },
      ],
    },
    {
      id: 'u2-urochordata',
      title: '2. Urochordata & Detailed Study of Herdmania',
      examTags: ['Long Answer - 15M', 'Diagram Important'],
      summary:
        'Biology of the sea squirt *Herdmania pallida* — leathery tunicin test, neural gland, periodic reversal of blood flow, and retrogressive metamorphosis.',
      pointers: [
        {
          id: 'u2-uro-gen',
          title: 'Urochordata: General Characters & Herdmania Morphology',
          points: [
            {
              text: '**Habit & Habitat:** *Herdmania* (Sea Squirt) is a **sessile, solitary marine** filter feeder attached to rocky substrata by a **foot**.',
            },
            {
              text: '**Test / Tunic:** Leathery, translucent outer covering composed of **tunicin** (animal cellulose — rare in animals!), vascularized by **blood vessels** and armed with **calcareous spicules** (microscleres & megascleres).',
            },
            {
              text: '**Siphons (Apertures):** **Branchial siphon** (anterior, 4-lobed, incurrent mouth) and **Atrial siphon** (dorsal, 4-lobed, excurrent cloacal opening).',
            },
          ],
        },
        {
          id: 'u2-herd-phys',
          title: 'Neural Gland & Blood Vascular System (Periodic Reversal)',
          tag: 'Short Note - 5M',
          points: [
            {
              text: '**Nervous System & Neural Gland:** Adult has a single solid **cerebral ganglion** (brain) between the two siphons. Below it lies the **neural gland** (excretory + endocrine; **homologous to vertebrate pituitary**); **nephrocytes** also store urates.',
            },
            {
              text: '**Heart & Pericardium:** Tubular, U-shaped, **valveless** myogenic heart enclosed in a pericardium.',
            },
            {
              text: '**Periodic Reversal of Blood Flow:** Unique hallmark of ascidians! Heart beats **alternately** in opposite directions every **2–3 minutes**:',
              subpoints: [
                '**Advisceral phase:** Pumps blood from ventral to dorsal vessel (viscera → branchial sac for oxygenation).',
                '**Abvisceral phase:** Reverses direction, pumping blood from branchial sac → viscera & test.',
              ],
            },
            {
              text: '**Blood:** Colourless plasma with green/orange corpuscles (**vanadocytes** containing **vanadium** in some ascidians).',
            },
          ],
        },
        {
          id: 'u2-retro-meta',
          title: 'Ascidian Tadpole Larva & Retrogressive Metamorphosis',
          tag: 'Long Answer - 15M',
          points: [
            {
              text: '**Ascidian Tadpole Larva:** Free-swimming, non-feeding, pelagic larva (1.5 mm) displaying **all 4 chordate characters** clearly:',
              subpoints: [
                '3 anterior **adhesive papillae** for attachment.',
                'Anterior **sensory vesicle** with **statocyst (otocyst)** and **ocellus (eye)**. ',
                '**Dorsal hollow nerve cord** extending into tail; **notochord** restricted to **tail** (*Uro-chordata*).',
                '**Pharyngeal gill slits** (stigmata) + **endostyle**.',
              ],
            },
            {
              text: '**Retrogressive Metamorphosis:** Transformation of an **active, advanced chordate larva** into a **sessile, degenerate adult** lacking notochord, dorsal nerve cord, tail, and sense organs.',
            },
          ],
        },
      ],
    },
  ],
  comparativeTables: [
    {
      id: 'u2-comp-proto',
      title: 'Urochordata (*Herdmania*) vs. Cephalochordata (*Branchiostoma*)',
      subtitle: 'High-frequency 5M/10M exam comparison',
      columns: [
        { key: 'uro', label: 'Urochordata (*Herdmania*)' },
        { key: 'ceph', label: 'Cephalochordata (*Branchiostoma*)' },
      ],
      rows: [
        {
          feature: 'Habit & Body Form',
          values: {
            uro: 'Sessile (adult), bag-like; attached by foot',
            ceph: 'Free-swimming/burrowing, fish-like, streamlined',
          },
        },
        {
          feature: 'Outer Covering',
          values: {
            uro: 'Thick leathery **test/tunic** made of **tunicin** (cellulose)',
            ceph: 'No tunic; thin ciliated epidermis with cuticle',
          },
        },
        {
          feature: 'Notochord',
          values: {
            uro: 'Present **only in larval tail**; disappears in adult',
            ceph: 'Extends **from rostrum to tail** throughout life',
          },
        },
        {
          feature: 'Nerve Cord',
          values: {
            uro: 'Dorsal tubular in larva; reduced to **solid ganglion** in adult',
            ceph: 'Dorsal tubular nerve cord persists throughout life',
          },
        },
        {
          feature: 'Circulatory System',
          values: {
            uro: 'Open type; **tubular heart with periodic reversal** of blood flow',
            ceph: 'Closed type; **no true heart** (pulsatile sinus venosus)',
          },
        },
        {
          feature: 'Excretion',
          values: {
            uro: '**Neural gland**, pyloric gland, nephrocytes',
            ceph: '**Solenocytes (protonephridia)** — ~90 pairs',
          },
        },
        {
          feature: 'Metamorphosis',
          values: {
            uro: '**Retrogressive metamorphosis** (Ascidian tadpole → adult)',
            ceph: 'Progressive metamorphosis (no regression)',
          },
        },
      ],
    },
  ],
  walkthroughs: [
    {
      id: 'wt-retrogressive',
      title: 'Step-by-Step: Retrogressive Metamorphosis in *Herdmania*',
      subtitle: 'How an advanced free-swimming chordate larva degenerates into a sessile adult',
      steps: [
        {
          shortLabel: 'Free Larva',
          title: 'Active Pelagic Ascidian Tadpole Stage',
          badge: 'All 4 Chordate Features Present',
          visualNote: 'Larva swims actively for ~3 hours using its muscular tail with **notochord** and **dorsal nerve cord**; non-feeding (mouth closed by test membrane).',
          points: [
            'Possesses **notochord** in tail, **hollow dorsal nerve cord**, **sensory vesicle (ocellus + statocyst)**, and **3 adhesive papillae**.',
            'Shows **positive phototaxis** and **negative geotaxis** initially, then reverses to seek a dark rocky substrate.',
          ],
        },
        {
          shortLabel: 'Attachment',
          title: 'Fixation to Substratum',
          badge: 'Triggering Phase',
          visualNote: 'Larva settles head-down onto a rock using its **3 anterior adhesive papillae** (chin warts) which secrete sticky cement.',
          points: [
            'Tail points upward/outward; adhesive papillae undergo rapid **cytolysis** after anchorage.',
            'Rapid differential growth begins between the point of attachment and the mouth.',
          ],
        },
        {
          shortLabel: 'Degeneration',
          title: 'Histolysis of Larval Chordate Organs',
          badge: 'Retrogressive Changes',
          visualNote: 'Larval **tail**, **notochord**, **caudal muscles**, and **dorsal nerve cord** break down via **autolysis & phagocytosis**.',
          points: [
            'Tail shortens and is completely **resorbed** into the trunk.',
            'Sense organs (**ocellus** and **statocyst**) degenerate completely.',
            'Hollow neural tube shrinks into a tiny **solid cerebral ganglion**.',
          ],
        },
        {
          shortLabel: 'Rotation',
          title: '180° Rotation of Visceral Mass',
          badge: 'Morphological Shift',
          visualNote: 'Rapid growth of the ventral region between adhesive papillae and mouth rotates the **mouth upward through 180°**.',
          points: [
            'Point of attachment elongates into the **adult foot**.',
            'Branchial siphon (mouth) and atrial siphon come to lie at the **free upper end**.',
          ],
        },
        {
          shortLabel: 'Progressive Adult',
          title: 'Formation of Sessile Filter-Feeding Adult',
          badge: 'Adult Specialization',
          visualNote: 'While chordate locomotory organs regress, **feeding & reproductive organs** enlarge progressively.',
          points: [
            '**Pharynx** enlarges into a huge **branchial sac** with numerous stigmata (gill slits).',
            '**Endostyle**, **stomach**, **liver**, **atrium**, **test (tunicin)**, and **hermaphrodite gonads** develop fully.',
            'Adult becomes a sessile, filter-feeding **sea squirt** (*Herdmania*).',
          ],
        },
      ],
    },
  ],
  diagrams: [
    {
      id: 'diag-amphioxus',
      title: '*Branchiostoma* (*Amphioxus*) — Internal Anatomy',
      tabLabel: 'Amphioxus Anatomy',
      subtitle: 'Click pins 1–7 to explore key chordate & protochordate structures',
      viewBox: '0 0 820 300',
      svgElements: [
        // Body outline
        { tag: 'path', d: 'M 40 155 C 90 105, 220 90, 460 95 C 620 100, 720 125, 780 155 C 720 185, 620 210, 460 215 C 220 220, 90 205, 40 155 Z', fill: '#F1F5F9', stroke: '#475569', strokeWidth: '2.5' },
        // Dorsal nerve cord
        { tag: 'path', d: 'M 75 135 L 740 146', stroke: '#7C3AED', strokeWidth: '5', strokeLinecap: 'round' },
        // Notochord (extends to rostrum!)
        { tag: 'path', d: 'M 46 150 L 765 153', stroke: '#F59E0B', strokeWidth: '9', strokeLinecap: 'round' },
        // Oral hood & cirri
        { tag: 'path', d: 'M 65 162 L 125 162 L 125 198 L 80 188 Z', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2' },
        // Pharynx with gill bars
        { tag: 'rect', x: '145', y: '160', width: '250', height: '42', rx: '8', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '170', y1: '164', x2: '162', y2: '198', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '195', y1: '164', x2: '187', y2: '198', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '220', y1: '164', x2: '212', y2: '198', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '245', y1: '164', x2: '237', y2: '198', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '270', y1: '164', x2: '262', y2: '198', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '295', y1: '164', x2: '287', y2: '198', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '320', y1: '164', x2: '312', y2: '198', stroke: '#0F766E', strokeWidth: '2' },
        // Endostyle
        { tag: 'line', x1: '150', y1: '200', x2: '390', y2: '200', stroke: '#DC2626', strokeWidth: '3.5' },
        // Hepatic caecum + Intestine
        { tag: 'path', d: 'M 395 178 L 660 178', stroke: '#15803D', strokeWidth: '10', strokeLinecap: 'round' },
        { tag: 'path', d: 'M 405 176 L 340 164', stroke: '#16A34A', strokeWidth: '8', strokeLinecap: 'round' },
        // Atriopore & Anus
        { tag: 'circle', cx: '520', cy: '212', r: '4', fill: '#0284C7' },
        { tag: 'circle', cx: '665', cy: '185', r: '4', fill: '#334155' },
      ],
      hotspots: [
        {
          id: 'am-notochord',
          x: 60,
          y: 150,
          label: 'Notochord (Rostrum)',
          structure: 'Notochord extending into Rostrum',
          functionText: 'Extends ahead of the nerve cord into the **rostrum**; provides stiff axial support for **sand burrowing**.',
          examRelevance: 'Diagnostic hallmark of **Cephalochordata**.',
        },
        {
          id: 'am-nervecord',
          x: 240,
          y: 135,
          label: 'Dorsal Nerve Cord',
          structure: 'Dorsal Tubular Nerve Cord',
          functionText: 'Lies directly above notochord; lacks a true brain (only slight anterior cerebral vesicle).',
          examRelevance: 'Shows primitive chordate CNS organization.',
        },
        {
          id: 'am-wheel',
          x: 96,
          y: 176,
          label: 'Wheel Organ',
          structure: 'Oral Hood, Buccal Cirri & Wheel Organ',
          functionText: '**Wheel organ** (Müller’s organ) creates whirling water currents; **Hatschek’s pit** on its roof secretes mucus.',
          examRelevance: 'Hatschek’s pit is homologous to **vertebrate pituitary**.',
        },
        {
          id: 'am-pharynx',
          x: 265,
          y: 180,
          label: 'Pharynx & Gill Slits',
          structure: 'Pharyngeal Basket (150–200 Gill Slits)',
          functionText: 'Perforated by oblique **gill slits** (primary & tongue bars); primary **filter-feeding** organ.',
          examRelevance: 'Protected externally by the **atrium**.',
        },
        {
          id: 'am-endostyle',
          x: 265,
          y: 202,
          label: 'Endostyle',
          structure: 'Endostyle (Mid-ventral Groove)',
          functionText: 'Ciliated glandular groove secreting **mucus** for food trapping; concentrates **iodine**.',
          examRelevance: 'Evolutionary forerunner of the **vertebrate thyroid gland**.',
        },
        {
          id: 'am-caecum',
          x: 375,
          y: 168,
          label: 'Hepatic Caecum',
          structure: 'Midgut (Hepatic) Diverticulum',
          functionText: 'Blind pouch extending forward on the right side of pharynx; secretes digestive enzymes.',
          examRelevance: 'Considered homologous to **vertebrate liver**.',
        },
        {
          id: 'am-atriopore',
          x: 520,
          y: 212,
          label: 'Atriopore',
          structure: 'Atriopore (Excurrent Opening)',
          functionText: 'Mid-ventral aperture through which filtered water exits the **atrium**.',
          examRelevance: 'Distinct from **anus** (which opens further posteriorly).',
        },
      ],
    },
    {
      id: 'diag-herdmania',
      title: '*Herdmania* — External & Internal Structure',
      tabLabel: 'Herdmania Structure',
      subtitle: 'Click pins 1–6 to inspect the tunic, siphons, branchial sac, neural gland & heart',
      viewBox: '0 0 760 360',
      svgElements: [
        // Foot
        { tag: 'path', d: 'M 320 290 L 440 290 L 460 335 L 300 335 Z', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2.5' },
        // Outer Test / Tunic
        { tag: 'path', d: 'M 250 130 C 230 200, 260 290, 320 295 L 440 295 C 510 290, 530 190, 490 120 L 470 70 L 430 75 L 420 115 L 340 115 L 325 65 L 285 72 Z', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '3' },
        // Inner Mantle / Branchial Sac
        { tag: 'ellipse', cx: '380', cy: '205', rx: '95', ry: '68', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2' },
        // Branchial stigmata grid
        { tag: 'line', x1: '320', y1: '185', x2: '440', y2: '185', stroke: '#0F766E', strokeWidth: '1.5', strokeDasharray: '5 4' },
        { tag: 'line', x1: '315', y1: '205', x2: '445', y2: '205', stroke: '#0F766E', strokeWidth: '1.5', strokeDasharray: '5 4' },
        { tag: 'line', x1: '320', y1: '225', x2: '440', y2: '225', stroke: '#0F766E', strokeWidth: '1.5', strokeDasharray: '5 4' },
        // Neural gland + ganglion between siphons
        { tag: 'ellipse', cx: '380', cy: '118', rx: '16', ry: '10', fill: '#A855F7', stroke: '#6B21A8', strokeWidth: '2' },
        // Heart (tubular)
        { tag: 'path', d: 'M 340 255 Q 380 272 420 255', fill: 'none', stroke: '#E11D48', strokeWidth: '6', strokeLinecap: 'round' },
      ],
      hotspots: [
        {
          id: 'hd-branchial',
          x: 305,
          y: 72,
          label: 'Branchial Siphon',
          structure: 'Branchial (Incurrent) Siphon',
          functionText: '4-lobed anterior aperture drawing water and plankton into the pharynx.',
          examRelevance: 'Surrounded by delicate **branchial tentacles** acting as a sieve.',
        },
        {
          id: 'hd-atrial',
          x: 450,
          y: 74,
          label: 'Atrial Siphon',
          structure: 'Atrial (Excurrent) Siphon',
          functionText: '4-lobed dorsal aperture expelling filtered water, faeces, and gametes.',
          examRelevance: 'Acts as a **cloacal** opening.',
        },
        {
          id: 'hd-neural',
          x: 380,
          y: 118,
          label: 'Neural Gland',
          structure: 'Cerebral Ganglion & Neural Gland',
          functionText: 'Solid ganglion (reduced brain) + **neural gland** (excretory & endocrine).',
          examRelevance: 'Neural gland is **homologous to vertebrate pituitary (hypophysis)**.',
        },
        {
          id: 'hd-sac',
          x: 380,
          y: 205,
          label: 'Branchial Sac',
          structure: 'Pharyngeal Branchial Sac & Stigmata',
          functionText: 'Huge perforated pharynx with ciliated **stigmata** and ventral **endostyle** for filter feeding & respiration.',
          examRelevance: 'Progressively enlarged during adult metamorphosis.',
        },
        {
          id: 'hd-heart',
          x: 380,
          y: 263,
          label: 'Tubular Heart',
          structure: 'Valveless Tubular Heart',
          functionText: 'Myogenic heart showing **periodic reversal of blood flow** every 2–3 minutes.',
          examRelevance: 'Classic 5M short note in Urochordata!',
        },
        {
          id: 'hd-test',
          x: 252,
          y: 215,
          label: 'Test (Tunicin)',
          structure: 'Leathery Test / Tunic with Spicules',
          functionText: 'Protective outer coat made of **tunicin** (animal cellulose) containing **calcareous spicules**.',
          examRelevance: 'Gives the subphylum its alternate name **Tunicata**.',
        },
      ],
    },
    {
      id: 'diag-ascidian-tadpole',
      title: 'Ascidian Tadpole Larva of *Herdmania*',
      tabLabel: 'Ascidian Tadpole Larva',
      subtitle: 'Click pins 1–6 to inspect the 4 chordate hallmarks & larval sensory structures',
      viewBox: '0 0 800 300',
      svgElements: [
        // Trunk (oval) + Tail
        { tag: 'ellipse', cx: '230', cy: '150', rx: '115', ry: '72', fill: '#FEF3C7', stroke: '#B45309', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 335 125 L 740 146 C 755 150, 755 155, 740 158 L 335 178 Z', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2.5' },
        // 3 Adhesive papillae
        { tag: 'ellipse', cx: '112', cy: '132', rx: '12', ry: '6', fill: '#F59E0B', stroke: '#92400E', strokeWidth: '1.5' },
        { tag: 'ellipse', cx: '108', cy: '150', rx: '12', ry: '6', fill: '#F59E0B', stroke: '#92400E', strokeWidth: '1.5' },
        { tag: 'ellipse', cx: '112', cy: '168', rx: '12', ry: '6', fill: '#F59E0B', stroke: '#92400E', strokeWidth: '1.5' },
        // Sensory vesicle (Ocellus + Statocyst)
        { tag: 'ellipse', cx: '205', cy: '118', rx: '26', ry: '18', fill: '#DDD6FE', stroke: '#6D28D9', strokeWidth: '2' },
        { tag: 'circle', cx: '214', cy: '115', r: '5', fill: '#1E1B4B' },
        { tag: 'circle', cx: '196', cy: '124', r: '4', fill: '#F59E0B' },
        // Dorsal Nerve Cord
        { tag: 'path', d: 'M 230 118 L 710 148', stroke: '#7C3AED', strokeWidth: '5', strokeLinecap: 'round' },
        // Notochord (tail only!)
        { tag: 'path', d: 'M 342 153 L 725 153', stroke: '#F59E0B', strokeWidth: '9', strokeLinecap: 'round' },
        // Pharynx + Endostyle
        { tag: 'ellipse', cx: '235', cy: '165', rx: '46', ry: '26', fill: '#99F6E4', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '205', y1: '185', x2: '265', y2: '185', stroke: '#DC2626', strokeWidth: '3' },
      ],
      hotspots: [
        {
          id: 'at-papillae',
          x: 112,
          y: 150,
          label: '3 Adhesive Papillae',
          structure: '3 Anterior Adhesive Papillae (Chin Warts)',
          functionText: 'Ectodermal glandular cones at the anterior tip that secrete **sticky cement** to anchor the larva onto a rock.',
          examRelevance: 'Initiates **retrogressive metamorphosis** upon fixation.',
        },
        {
          id: 'at-sensory',
          x: 205,
          y: 118,
          label: 'Sensory Vesicle',
          structure: 'Sensory Vesicle (Ocellus + Statocyst)',
          functionText: 'Enlarged anterior brain vesicle containing a photoreceptive **ocellus** and gravity-sensing **statocyst (otocyst)**.',
          examRelevance: 'Degenerates completely in the sessile adult.',
        },
        {
          id: 'at-pharynx',
          x: 235,
          y: 165,
          label: 'Pharynx & Stigmata',
          structure: 'Pharynx, Gill Slits & Endostyle',
          functionText: 'Contains **6 pairs of stigmata** and ventral **endostyle**; mouth is closed by test (non-feeding larva).',
          examRelevance: 'Enlarges progressively into the adult branchial sac.',
        },
        {
          id: 'at-nervecord',
          x: 450,
          y: 132,
          label: 'Dorsal Nerve Cord',
          structure: 'Dorsal Hollow Nerve Cord',
          functionText: 'Extends from sensory vesicle into the tail; coordinates swimming.',
          examRelevance: 'Shrinks into a solid **cerebral ganglion** in adult.',
        },
        {
          id: 'at-notochord',
          x: 520,
          y: 153,
          label: 'Notochord (Tail)',
          structure: 'Notochord (Restricted to Tail)',
          functionText: 'Rigid axial rod confined **only to the tail** (*Uro-chordata*), providing leverage for caudal muscle swimming.',
          examRelevance: 'Completely **resorbed via autolysis** during metamorphosis.',
        },
      ],
    },
  ],
  simulations: [
    {
      id: 'sim-herdmania-heart',
      title: '*Herdmania* Heartbeat & Periodic Blood-Flow Reversal Simulator',
      description: 'Watch how the valveless tubular heart reverses blood flow every 2–3 minutes between Advisceral and Abvisceral phases.',
      type: 'herdmania-heart',
    },
  ],
  mnemonics: [
    {
      id: 'mn-u2-diff',
      title: 'Urochordata vs. Cephalochordata',
      trick: '**U**ro = **U**-turn (Retrogressive, **Tail-only** notochord, **Tunicin**); **C**ephalo = **C**omplete (**Crown-to-tail** notochord, **Closed** blood, **Solenocytes**)',
      explanation: 'Anchor the two subphyla by their prefixes and signature organs:',
      breakdown: [
        { key: 'Uro- (Tail)', value: 'Notochord only in **larval tail**; **tunic** + **periodic heart reversal**' },
        { key: 'Cephalo- (Head)', value: 'Notochord **head-to-tail** for life; **closed blood**, **no heart**, **solenocytes**' },
      ],
    },
    {
      id: 'mn-u2-tadpole',
      title: 'Ascidian Tadpole Larva Key Organs',
      trick: '**3-A-S-O-N-E**: **3** **A**dhesive papillae, **S**tatocyst, **O**cellus, **N**otochord (tail), **E**ndostyle',
      explanation: 'Every diagnostic structure to draw and label in the Ascidian tadpole diagram:',
      breakdown: [
        { key: '3 A', value: '**3 Adhesive papillae** (for rock fixation)' },
        { key: 'S · O', value: '**Statocyst** (balance) & **Ocellus** (light) in sensory vesicle' },
        { key: 'N · E', value: '**Notochord** in tail & **Endostyle** in pharynx' },
      ],
    },
  ],
  flashcards: [
    {
      id: 'u2-fc1',
      tag: 'Homology',
      question: 'Which two structures in *Branchiostoma* are homologous to the vertebrate thyroid gland and pituitary gland?',
      answer: '**Endostyle** → homologous to **thyroid gland**; **Hatschek’s pit** → homologous to **adenohypophysis (pituitary)**.',
    },
    {
      id: 'u2-fc2',
      tag: 'Excretion',
      question: 'Name the excretory organs of *Branchiostoma* (*Amphioxus*).',
      answer: '~90 pairs of segmental **Protonephridia with Solenocytes** (and Hatschek’s nephridium + Brown funnels).',
    },
    {
      id: 'u2-fc3',
      tag: 'Urochordata',
      question: 'What is "tunicin" and which animal group secretes it?',
      answer: '**Tunicin** is an **animal cellulose** polysaccharide forming the protective outer **test/tunic** of **Urochordates** (*Herdmania*).',
    },
    {
      id: 'u2-fc4',
      tag: 'Circulation',
      question: 'What is unique about the heart beat in *Herdmania*?',
      answer: 'The valveless tubular heart exhibits **periodic reversal of blood flow** every **2–3 minutes** (alternating advisceral and abvisceral phases).',
    },
    {
      id: 'u2-fc5',
      tag: 'Metamorphosis',
      question: 'Define Retrogressive Metamorphosis with an example.',
      answer: 'A metamorphosis where an **active, advanced chordate larva** (Ascidian tadpole of *Herdmania*) loses its **notochord, dorsal nerve cord, tail, and sense organs** to become a **sessile, degenerate adult**.',
    },
  ],
};

export default unit2;
