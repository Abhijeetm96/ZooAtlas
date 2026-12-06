export const unit5 = {
  id: 'unit-5',
  number: 5,
  shortTitle: 'Comparative Digestive System',
  title: 'UNIT V: Comparative Anatomy — Digestive System',
  subtitle:
    'Evolutionary trends in the vertebrate Alimentary Canal (buccal cavity, pharynx, oesophagus, bird & ruminant stomach modifications, intestine, cloaca), digestive glands & dentition.',
  lectures: 8,
  topics: [
    {
      id: 'u5-alimentary',
      title: '1. Comparative Anatomy of the Alimentary Canal',
      examTags: ['Long Answer - 15M', 'Diagram Important'],
      summary:
        'Regional specialization of the gut from fishes to mammals, highlighting adaptive stomach modifications in birds and ruminants.',
      pointers: [
        {
          id: 'u5-buccal',
          title: 'Buccal Cavity, Tongue & Pharynx',
          points: [
            {
              text: '**Six Digestive Processes & Gut Route:** `Mouth → Pharynx → Oesophagus → Stomach (where present) → Small intestine → Hindgut → Terminal outlet (anus or cloaca)`. Processes: **Ingestion → Propulsion (peristalsis) → Mechanical & Chemical breakdown → Absorption → Egestion** (distinct from renal **excretion** of metabolic wastes).',
            },
            {
              text: '**Gut Wall Plan (`Mu–Sub–Mus–Sur` from Lumen Out):** **Mucosa** (luminal epithelium, **lamina propria**, muscularis mucosae) → **Submucosa** (vessels, **submucosal plexus**) → **Muscularis externa** (inner circular + outer longitudinal smooth muscle + **myenteric plexus** between them; oblique layer in stomach) → **Serosa** (mesothelium) or **Adventitia**. **Peristalsis** propels contents; **segmentation** mixes locally.',
            },
            {
              text: '**Embryonic Gut Regions (Human Reference):** **Endoderm** forms most gut & gland lining; **splanchnic mesoderm** forms muscle/connective tissue/vessels; **neural crest** forms enteric neurons. **Foregut** (oesophagus, stomach, proximal duodenum + **hepatic & pancreatic buds**), **Midgut** (distal duodenum, jejunum, ileum, proximal colon), **Hindgut** (distal colon, upper anal canal).',
            },
            {
              text: '**Comparative Buccopharyngeal & Tongue Specialisations:** **Pisces:** primary non-muscular tongue, pharyngeal gill slits. **Amphibia:** sticky protrusible tongue in frogs; vomerine/maxillary gripping teeth (absent in toads). **Reptilia:** bifid sensory tongue (snakes/lizards → Jacobson’s organ); turtle **rhamphotheca**. **Aves:** keratinous bill, cornified tongue. **Mammalia:** complete **secondary palate** (hard + soft) + muscular tongue with taste papillae.',
            },
          ],
        },
        {
          id: 'u5-oesophagus-stomach',
          title: 'Oesophagus & Stomach Modifications (Bird & Ruminant)',
          tag: 'Long Answer - 15M',
          points: [
            {
              text: '**Simple Glandular Stomach & Agastric Variants:** Regions: **cardiac, fundic/body, pyloric** (pylorus meters **chyme** to duodenum). **Parietal cells** secrete **HCl** + **intrinsic factor**; **chief cells** secrete **pepsinogen** (converted to pepsin); surface mucus & **bicarbonate** protect mucosa. **Agastric fishes:** cyprinids like **rohu** lack a true acid-secreting stomach.',
            },
            {
              text: '**Avian Digestive Tract (Chicken Reference):** `Oesophagus → Crop (if present: holds & softens; pigeon’s milk under prolactin) → Proventriculus (glandular acid + protease precursors) → Gizzard / Ventriculus (muscular grinding against tough koilin lining & grit) → Duodenal loop (enclosing pancreas) → Paired caeca → Cloaca`.',
            },
            {
              text: '**Mammalian Feeding Strategies (Dog vs. Rabbit vs. Cow):** **Monogastric (Dog/Human):** single stomach chamber, enzymatic small-bowel digestion. **Hindgut Fermenter (Rabbit/Horse):** enlarged **caecum** (and colon) ferments fibre into **short-chain fatty acids (SCFAs)**; rabbits practise **caecotrophy** (re-ingesting soft caecotrophs for a second pass—distinct from cud regurgitation).',
            },
            {
              text: '**Ruminant Stomach (`R–R–O–A`, Foregut Fermentation — Cattle):**',
              subpoints: [
                '**1. Rumen:** Largest fermentation vat; **papillae** absorb SCFAs (**acetate, propionate, butyrate**).',
                '**2. Reticulum:** Honeycomb-like chamber cooperating with rumen (**reticulorumen**); sorts & drives **rumination** (`Regurgitate cud → Rechew → Resalivate → Reswallow`).',
                '**3. Omasum:** Book-like **laminae** handling fluid and solute absorption (absent in camels).',
                '**4. Abomasum:** The **only glandular compartment**, secreting acid and enzymes.',
              ],
            },
          ],
        },
        {
          id: 'u5-intestine-cloaca',
          title: 'Intestine, Caecum & Cloaca / Rectum',
          points: [
            {
              text: '**Intestinal Regions, Villus Amplification & Two Uptake Routes:** **Duodenum** receives bile & pancreatic juice; **jejunum & ileum** continue digestion/absorption via folds, **villi**, and **microvilli** (brush border). **Two routes from a villus (mammalian model):** sugars & amino acids enter **blood capillaries → hepatic portal vein → liver**; most long-chain lipids are exported as **chylomicrons → lacteal → lymph**.',
            },
            {
              text: '**Fishes (*Scoliodon*, Teleosts & Agastric Rohu):** Dogfish (*Scoliodon*) has an internal **spiral valve** (helical fold increasing surface in a short gut) + salt-secreting **rectal gland** (NOT a digestive enzyme gland!) opening into **cloaca**. Many stomach-bearing teleosts have external **pyloric caeca** near the proximal intestine and a separate **anus**. Agastric cyprinids (*Labeo rohita*) digest mainly in the intestine.',
            },
            {
              text: '**Amphibian, Reptilian & Terminal Outlets:** Adult frog route: `Buccopharyngeal cavity → oesophagus → stomach → duodenal loop (with lobed liver & pancreas) → coiled ileum → wide rectum → cloaca`. Snakes have distensible oesophagus; plant-eating reptiles have fermenting hindguts. **Cloaca** is shared by digestive/urinary/reproductive ducts in sharks, amphibians, reptiles, birds, and **monotremes**; separate **anus** in teleosts & therian mammals.',
            },
          ],
        },
      ],
    },
    {
      id: 'u5-glands-dentition',
      title: '2. Associated Digestive Glands & Comparative Dentition',
      examTags: ['Short Note - 5M'],
      summary:
        'Evolution of salivary glands, liver, pancreas, and tooth attachment/succession across vertebrate classes.',
      pointers: [
        {
          id: 'u5-glands',
          title: 'Salivary Glands, Liver & Pancreas',
          points: [
            {
              text: '**Salivary (Oral) Glands:** Absent in fishes (mucus cells only); intermaxillary in frogs; venom glands in snakes; **parotid, submandibular, sublingual** in humans (**salivary amylase** begins starch hydrolysis).',
            },
            {
              text: '**Liver, Gallbladder & Bile:** **Hepatocytes** produce bile → **hepatic ducts**; **cystic duct** links **gallbladder** (stores & concentrates bile; **absent in horses, pigeons, rats, whales**); **common bile duct** enters duodenum. **Bile salts** aid lipid **emulsification** & **mixed micelles** (while **lipase** hydrolyses lipids). **Hepatic portal vein** carries nutrient-rich blood from gut to liver (not bile!).',
            },
            {
              text: '**Pancreas, Zymogens & Gut Hormones:** **Exocrine acini** secrete amylase, lipase, nucleases, and **trypsinogen** (inactive **zymogen**; activated in lumen by brush-border **enteropeptidase → trypsin**, preventing gland autodigestion). **Duct cells** secrete **bicarbonate** to buffer gastric acid. **Endocrine islets** release **insulin/glucagon** into blood. **Hormones:** **Gastrin** (supports gastric acid), **Secretin** (duodenal acid → pancreatic bicarbonate), **CCK** (fat/protein → pancreatic enzymes + gallbladder contraction).',
            },
          ],
        },
        {
          id: 'u5-comp-dentition',
          title: 'Comparative Dentition Across Vertebrates',
          points: [
            {
              text: '**Tooth Structure & Implantation (`Acro–Pleuro–Theco`):** **Crown** (**enamel**), **neck**, **root** (**cementum**), **dentine** bulk, central **pulp** (vessels/nerves), anchored in **alveolus** via **periodontal ligament**. **Acrodont** (on jaw crest — chameleons), **Pleurodont** (inner side of outer jaw wall — lizards), **Thecodont** (in sockets — crocodilians & mammals). Replacement is independent: **Polyphyodont** (sharks, crocodilians), **Diphyodont** (mammals; permanent molars lack deciduous predecessors), **Monophyodont**.',
            },
            {
              text: '**Dental Formulas (`I–C–P–M`, one side, add upper + lower & × 2):** Human permanent `2.1.2.3 / 2.1.2.3 = 32`; Human deciduous `2.1.0.2 / 2.1.0.2 = 20`; Dog `3.1.4.2 / 3.1.4.3 = 42`; Rabbit `2.0.3.3 / 1.0.2.3 = 28` (upper **peg teeth** + **diastema**); Cattle `0.0.3.3 / 3.1.3.3 = 32` (upper **dental pad**; incisor-like lower canine often written `4.0.3.3`).',
            },
            {
              text: '**Chewing Surfaces, Crown Height & Diet:** **Bunodont** (rounded cusps — Human, Pig), **Lophodont** (ridges — Tapir, Elephant), **Selenodont** (crescent enamel ridges — Ruminants), **Carnassials** (shearing upper **P4** + lower **M1**). **Brachydont** (low crown), **Hypsodont** (high crown), **Hypselodont** (continuous growth — rabbit teeth, rodent incisors). **Baleen whales** and modern birds lack functional teeth.',
            },
          ],
        },
      ],
    },
  ],
  comparativeTables: [
    {
      id: 'u5-comp-digestive',
      title: 'Comparative Digestive System Across Vertebrates',
      subtitle: 'Key structural & glandular differences from Pisces to Mammalia',
      columns: [
        { key: 'pisces', label: 'Pisces' },
        { key: 'amphibia', label: 'Amphibia' },
        { key: 'reptilia', label: 'Reptilia' },
        { key: 'aves', label: 'Aves' },
        { key: 'mammalia', label: 'Mammalia' },
      ],
      rows: [
        {
          feature: 'Oral / Salivary Glands',
          values: {
            pisces: 'Absent (mucous cells only)',
            amphibia: 'Intermaxillary mucous gland',
            reptilia: 'Labial, sublingual; **venom gland** in snakes',
            aves: 'Sublingual glands (mucus)',
            mammalia: '**Parotid, Submandibular, Sublingual** (amylase)',
          },
        },
        {
          feature: 'Dentition',
          values: {
            pisces: 'Homodont, Acrodont, Polyphyodont',
            amphibia: 'Homodont, Acrodont, Polyphyodont (absent in *Bufo*)',
            reptilia: 'Acrodont / Pleurodont / **Thecodont** (Crocodiles); absent in turtles',
            aves: '**Absent** (horny beak)',
            mammalia: '**Heterodont, Thecodont, Diphyodont**',
          },
        },
        {
          feature: 'Stomach Specialization',
          values: {
            pisces: 'J-shaped / absent in some cyprinids',
            amphibia: 'Simple tubular/saccular',
            reptilia: 'Simple tubular; thick muscular in crocodiles',
            aves: '**Proventriculus** (glandular) + **Gizzard** (grinding)',
            mammalia: 'Simple (carnivores) or **4-chambered Ruminant**',
          },
        },
        {
          feature: 'Intestine & Caecum',
          values: {
            pisces: 'Short; **Spiral valve** in sharks; pyloric caeca in teleosts',
            amphibia: 'Coiled; short rectum',
            reptilia: 'Coiled; small caecum in herbivores',
            aves: 'Coiled; **paired rectal caeca**',
            mammalia: 'Long; large **ileocaecal caecum** in herbivores',
          },
        },
        {
          feature: 'Cloaca',
          values: {
            pisces: 'Present in Chondrichthyes; absent in Teleosts',
            amphibia: 'Present',
            reptilia: 'Present',
            aves: 'Present (3-chambered)',
            mammalia: 'Present in Prototheria; **Absent in Eutheria** (separate anus)',
          },
        },
      ],
    },
  ],
  diagrams: [
    {
      id: 'diag-bird-ruminant',
      title: 'Bird Digestive Tract vs. Ruminant 4-Chambered Stomach',
      tabLabel: 'Bird vs. Ruminant Gut',
      subtitle: 'Click pins 1–7 to inspect specialized chambers for mechanical grinding & cellulose fermentation',
      viewBox: '0 0 820 350',
      svgElements: [
        // Divider
        { tag: 'line', x1: '400', y1: '20', x2: '400', y2: '330', stroke: '#CBD5E1', strokeWidth: '2', strokeDasharray: '6 4' },
        { tag: 'text', x: '200', y: '34', textAnchor: 'middle', fill: '#0F766E', fontSize: '14', fontWeight: 'bold', children: 'AVIAN DIGESTIVE TRACT (PIGEON)' },
        { tag: 'text', x: '610', y: '34', textAnchor: 'middle', fill: '#B45309', fontSize: '14', fontWeight: 'bold', children: 'RUMINANT STOMACH (COW)' },
        // Bird: Oesophagus -> Crop -> Proventriculus -> Gizzard -> Intestine
        { tag: 'path', d: 'M 190 55 L 190 140', stroke: '#64748B', strokeWidth: '14', strokeLinecap: 'round' },
        { tag: 'ellipse', cx: '145', cy: '115', rx: '42', ry: '30', fill: '#FDE68A', stroke: '#D97706', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '195', cy: '175', rx: '22', ry: '28', fill: '#99F6E4', stroke: '#0F766E', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '200', cy: '240', rx: '38', ry: '32', fill: '#FCA5A5', stroke: '#B91C1C', strokeWidth: '3' },
        { tag: 'path', d: 'M 225 260 Q 280 285 250 315', fill: 'none', stroke: '#0F766E', strokeWidth: '10', strokeLinecap: 'round' },
        // Ruminant: Oesophagus -> Rumen -> Reticulum -> Omasum -> Abomasum
        { tag: 'path', d: 'M 470 75 L 545 105', stroke: '#64748B', strokeWidth: '12', strokeLinecap: 'round' },
        // Rumen
        { tag: 'ellipse', cx: '620', cy: '130', rx: '95', ry: '65', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2.5' },
        // Reticulum
        { tag: 'ellipse', cx: '520', cy: '175', rx: '36', ry: '32', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2.5' },
        // Omasum
        { tag: 'ellipse', cx: '585', cy: '235', rx: '38', ry: '30', fill: '#BAE6FD', stroke: '#0369A1', strokeWidth: '2.5' },
        // Abomasum
        { tag: 'path', d: 'M 620 245 Q 695 230 715 280 Q 675 315 625 285 Z', fill: '#FECDD3', stroke: '#BE123C', strokeWidth: '2.5' },
      ],
      hotspots: [
        {
          id: 'br-crop',
          x: 145,
          y: 115,
          label: 'Bird Crop',
          structure: 'Crop (Oesophageal Dilatation)',
          functionText: 'Stores and softens swallowed grains; in pigeons, secretes nutritive **pigeon’s milk** under **prolactin** control.',
          examRelevance: 'Adaptation for rapid feeding & chick nourishment.',
        },
        {
          id: 'br-proven',
          x: 195,
          y: 175,
          label: 'Proventriculus',
          structure: 'Proventriculus (Glandular Stomach)',
          functionText: 'Anterior stomach chamber secreting **gastric juice (HCl + pepsin)** for chemical digestion.',
          examRelevance: 'Distinguish from mechanical gizzard.',
        },
        {
          id: 'br-gizzard',
          x: 200,
          y: 240,
          label: 'Gizzard',
          structure: 'Gizzard / Ventriculus (Muscular Stomach)',
          functionText: 'Thick muscular walls lined by tough **koilin**; uses swallowed **grit/pebbles** to crush seeds.',
          examRelevance: 'Functionally **replaces teeth** in birds.',
        },
        {
          id: 'ru-rumen',
          x: 625,
          y: 125,
          label: 'Rumen',
          structure: 'Rumen (Paunch — Chamber 1)',
          functionText: 'Largest fermentation vat containing **symbiotic bacteria & protozoa** that digest **cellulose** using cellulase.',
          examRelevance: 'Site of cud formation.',
        },
        {
          id: 'ru-reticulum',
          x: 520,
          y: 175,
          label: 'Reticulum',
          structure: 'Reticulum (Honeycomb — Chamber 2)',
          functionText: 'Honeycomb-lined chamber that traps heavy foreign objects and **regurgitates cud** back to mouth.',
          examRelevance: 'Known as "honeycomb stomach".',
        },
        {
          id: 'ru-omasum',
          x: 585,
          y: 235,
          label: 'Omasum',
          structure: 'Omasum (Psalterium — Chamber 3)',
          functionText: 'Contains leaf-like muscular **laminae**; absorbs **excess water** and volatile fatty acids.',
          examRelevance: 'Absent in **camels** (3-chambered stomach).',
        },
        {
          id: 'ru-abomasum',
          x: 670,
          y: 275,
          label: 'Abomasum',
          structure: 'Abomasum (True Stomach — Chamber 4)',
          functionText: 'Only **glandular** chamber; secretes **HCl, pepsin, and rennin** to digest microbial protein & food.',
          examRelevance: 'Homologous to the simple stomach of non-ruminants.',
        },
      ],
    },
    {
      id: 'diag-tooth-attach',
      title: 'Vertebrate Tooth Attachment (Acrodont, Pleurodont & Thecodont)',
      tabLabel: 'Tooth Attachment',
      subtitle: 'Click pins 1–3 to compare jaw-bone attachment across vertebrate classes',
      viewBox: '0 0 800 260',
      svgElements: [
        // 1. Acrodont
        { tag: 'rect', x: '70', y: '140', width: '160', height: '55', rx: '8', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2.5' },
        { tag: 'polygon', points: '125,140 150,70 175,140', fill: '#FEF3C7', stroke: '#B45309', strokeWidth: '2.5' },
        { tag: 'text', x: '150', y: '225', textAnchor: 'middle', fill: '#0F766E', fontSize: '13', fontWeight: 'bold', children: '1. ACRODONT' },
        // 2. Pleurodont
        { tag: 'path', d: 'M 330 95 L 355 95 L 355 155 L 470 155 L 470 195 L 330 195 Z', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2.5' },
        { tag: 'polygon', points: '355,155 375,65 398,155', fill: '#FEF3C7', stroke: '#B45309', strokeWidth: '2.5' },
        { tag: 'text', x: '400', y: '225', textAnchor: 'middle', fill: '#0284C7', fontSize: '13', fontWeight: 'bold', children: '2. PLEURODONT' },
        // 3. Thecodont
        { tag: 'path', d: 'M 570 120 L 620 120 L 620 175 L 670 175 L 670 120 L 720 120 L 720 195 L 570 195 Z', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 624 172 L 628 65 L 662 65 L 666 172 Z', fill: '#FEF3C7', stroke: '#B45309', strokeWidth: '2.5' },
        { tag: 'text', x: '645', y: '225', textAnchor: 'middle', fill: '#BE123C', fontSize: '13', fontWeight: 'bold', children: '3. THECODONT' },
      ],
      hotspots: [
        {
          id: 'ta-acro',
          x: 150,
          y: 112,
          label: 'Acrodont',
          structure: 'Acrodont Attachment (Apex-Fused)',
          functionText: 'Rootless tooth fused directly to the **summit/crest of the jawbone**; breaks easily and is replaced (**polyphyodont**).',
          examRelevance: 'Seen in **Fishes, Amphibians, and Garden Lizard (*Calotes*)**.',
        },
        {
          id: 'ta-pleuro',
          x: 376,
          y: 112,
          label: 'Pleurodont',
          structure: 'Pleurodont Attachment (Side-Fused)',
          functionText: 'Tooth fused by its base & outer side to the **inner shelf/ledge of the jawbone**.',
          examRelevance: 'Characteristic of **Lizards & Snakes**.',
        },
        {
          id: 'ta-theco',
          x: 645,
          y: 120,
          label: 'Thecodont',
          structure: 'Thecodont Attachment (Socketed)',
          functionText: 'Tooth root firmly anchored inside a deep **bony alveolar socket** by periodontal ligament.',
          examRelevance: 'Diagnostic of **Mammals** and **Crocodiles**.',
        },
      ],
    },
    {
      id: 'diag-tooth-ls',
      title: 'L.S. of a Typical Mammalian Tooth (Crown, Neck & Root)',
      tabLabel: 'Mammalian Tooth L.S.',
      subtitle: 'Click pins 1–5 to inspect Enamel, Dentine, Pulp Cavity, Cementum & Gingiva',
      viewBox: '0 0 800 500',
      imageUrl: './diagrams/tooth-anatomy.svg',
      hotspots: [
        {
          id: 'tl-enamel',
          x: 400,
          y: 85,
          label: 'Enamel',
          structure: 'Enamel (Ectodermal — Ameloblasts)',
          functionText: '**Hardest biological substance** (~96% hydroxyapatite); covers the **crown**; non-living and avascular.',
          examRelevance: 'Derived from **ectoderm** (unlike dentine).',
        },
        {
          id: 'tl-dentine',
          x: 355,
          y: 165,
          label: 'Dentine',
          structure: 'Dentine (Mesodermal — Odontoblasts)',
          functionText: 'Ivory-like calcified matrix forming bulk of tooth; traversed by **odontoblast processes**.',
          examRelevance: 'Secreted throughout life from **pulp cavity**.',
        },
        {
          id: 'tl-pulp',
          x: 400,
          y: 215,
          label: 'Pulp Cavity',
          structure: 'Pulp Cavity & Root Canal',
          functionText: 'Central soft connective tissue containing **blood vessels, nerves, and odontoblasts** entering via **apical foramen**.',
          examRelevance: 'Closed in **brachyodont** teeth; open in **tusks/rodent incisors**.',
        },
        {
          id: 'tl-gum',
          x: 310,
          y: 235,
          label: 'Gingiva (Gum)',
          structure: 'Gingiva & Neck of Tooth',
          functionText: 'Vascular oral mucosa surrounding the **neck** (junction of crown and root).',
          examRelevance: 'Protects alveolar socket.',
        },
        {
          id: 'tl-cementum',
          x: 365,
          y: 355,
          label: 'Cementum & Socket',
          structure: 'Cementum & Alveolar Socket',
          functionText: 'Bone-like **cementum** coats the root and anchors **periodontal ligament** fibres into jawbone.',
          examRelevance: 'Defines **thecodont** attachment.',
        },
      ],
    },
    {
      id: 'diag-spiral-valve',
      title: 'Scroll / Spiral Valve of *Scoliodon* (Chondrichthyes)',
      tabLabel: 'Spiral Valve (*Scoliodon*)',
      subtitle: 'Click pins 1–3 to see how the internal spiral fold maximizes absorption in a short intestine',
      viewBox: '0 0 800 250',
      svgElements: [
        // Outer intestinal wall
        { tag: 'rect', x: '140', y: '65', width: '520', height: '120', rx: '28', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '3' },
        // Spiral turns inside
        { tag: 'path', d: 'M 190 68 C 215 125, 215 125, 240 182 M 260 68 C 285 125, 285 125, 310 182 M 330 68 C 355 125, 355 125, 380 182 M 400 68 C 425 125, 425 125, 450 182 M 470 68 C 495 125, 495 125, 520 182 M 540 68 C 565 125, 565 125, 590 182', fill: 'none', stroke: '#D97706', strokeWidth: '8', strokeLinecap: 'round' },
      ],
      hotspots: [
        {
          id: 'sv-wall',
          x: 185,
          y: 125,
          label: 'Short Intestine',
          structure: 'Short, Wide Valvular Intestine',
          functionText: 'Sharks have a **short, straight intestine** to leave room for the huge **oil-rich liver** (buoyancy).',
          examRelevance: 'Compensated by internal spiral fold.',
        },
        {
          id: 'sv-fold',
          x: 390,
          y: 125,
          label: 'Spiral Valve',
          structure: 'Spiral (Scroll) Valve (2.5–3+ Turns)',
          functionText: 'Corkscrew-like mucosal fold forcing chyme to travel a **long helical path**, slowing transit and **increasing absorptive surface area**.',
          examRelevance: 'Characteristic of **Chondrichthyes, Dipnoi, and Cyclostomes**.',
        },
        {
          id: 'sv-rectal',
          x: 615,
          y: 125,
          label: 'To Rectum & Rectal Gland',
          structure: 'Rectum & Salt-Excreting Rectal Gland',
          functionText: 'Leads to rectum bearing the **rectal gland** which excretes excess **NaCl** in marine sharks.',
          examRelevance: 'Key **osmoregulatory** organ in *Scoliodon*.',
        },
      ],
    },
  ],
  mindMaps: [
    {
      id: 'mm-digestive-trends',
      title: 'Comparative Alimentary Canal & Glandular Trends',
      root: {
        id: 'd-root',
        label: 'Vertebrate Digestive System',
        note: 'Specialization from simple fish gut to mammalian heterodonty & rumination',
        children: [
          {
            id: 'd-oral',
            label: 'Buccal Cavity & Teeth',
            note: 'Primary tongue (Fish) → Protrusible (Frog) → Secondary palate (Mammal)',
            children: [
              { id: 'd-t1', label: 'Acrodont / Pleurodont', note: 'Fishes, Amphibians, Lizards/Snakes' },
              { id: 'd-t2', label: 'Beak (Toothless)', note: 'Modern Birds & Turtles' },
              { id: 'd-t3', label: 'Thecodont Heterodont', note: 'Mammals (Crocodiles = Thecodont Homodont)' },
            ],
          },
          {
            id: 'd-stom',
            label: 'Stomach Specializations',
            note: 'Mechanical & fermentative adaptations',
            children: [
              { id: 'd-av', label: 'Avian Foregut', note: '**Crop** (storage) + **Proventriculus** + **Gizzard** (grinding)' },
              { id: 'd-rum', label: 'Ruminant 4-Chambered', note: '**Rumen, Reticulum, Omasum, Abomasum**' },
            ],
          },
          {
            id: 'd-int',
            label: 'Intestine & Termination',
            note: 'Surface-area & osmoregulatory adaptations',
            children: [
              { id: 'd-sp', label: 'Spiral Valve', note: 'Chondrichthyes (*Scoliodon*)' },
              { id: 'd-cl', label: 'Cloaca vs. Anus', note: 'Cloaca in Chondrichthyes–Prototheria; **Separate Anus in Eutheria**' },
            ],
          },
        ],
      },
    },
  ],
  walkthroughs: [
    {
      id: 'wt-ruminant-cud',
      title: 'Step-by-Step: Ruminant Cud-Chewing & Cellulose Digestion',
      subtitle: 'Two-pass digestive pathway in cattle, sheep & deer',
      steps: [
        {
          shortLabel: '1. Grazing & Rumen',
          title: 'Rapid Swallowing into Rumen (Symbiotic Fermentation)',
          badge: 'Pass 1 · Chamber 1',
          visualNote: 'Grass is hastily chewed and swallowed into the **Rumen**, where **symbiotic bacteria & ciliates** secrete **cellulase** to ferment cellulose into volatile fatty acids.',
          points: ['Microbes also synthesize **B-complex vitamins** & **essential amino acids**.'],
        },
        {
          shortLabel: '2. Reticulum & Cud',
          title: 'Reticulum Forms & Regurgitates the Cud',
          badge: 'Rumination',
          visualNote: 'Coarse food enters the honeycomb **Reticulum**, is rolled into boluses (**cud**), and **regurgitated** back to the mouth via anti-peristalsis.',
          points: ['Animal rests and **chews the cud thoroughly**, mixing it with alkaline saliva.'],
        },
        {
          shortLabel: '3. Omasum',
          title: 'Water & Bicarbonate Absorption in Omasum',
          badge: 'Pass 2 · Chamber 3',
          visualNote: 'Re-swallowed fine slurry bypasses rumen via oesophageal groove into the **Omasum**, where muscular laminae squeeze out **water & minerals**.',
          points: ['Note: **Omasum is absent in camels** (3-chambered stomach).'],
        },
        {
          shortLabel: '4. Abomasum',
          title: 'True Enzymatic Digestion in Abomasum',
          badge: 'Chamber 4 · True Stomach',
          visualNote: 'Food enters the glandular **Abomasum**, where **HCl** kills rumen microbes and **pepsin/rennin** digest both plant & microbial protein.',
          points: ['Digested chyme then enters the **duodenum** for intestinal absorption.'],
        },
      ],
    },
  ],
  simulations: [
    {
      id: 'sim-ruminant-gut',
      title: 'Ruminant 4-Chambered Stomach & Cud-Chewing Simulator',
      description: 'Watch the animated food bolus travel through Rumen → Reticulum (cud) → Omasum → Abomasum.',
      type: 'ruminant-gut',
    },
  ],
  mnemonics: [
    {
      id: 'mn-u5-ruminant',
      title: '4 Chambers of Ruminant Stomach (In Order)',
      trick: '**R**abbits **R**un **O**ver **A**nts',
      explanation: 'Exact anatomical sequence from oesophagus to duodenum:',
      breakdown: [
        { key: 'R', value: '**Rumen** (largest; bacterial cellulose fermentation)' },
        { key: 'R', value: '**Reticulum** (honeycomb; sends cud back to mouth)' },
        { key: 'O', value: '**Omasum** (water absorption; absent in camel)' },
        { key: 'A', value: '**Abomasum** (true glandular stomach)' },
      ],
    },
    {
      id: 'mn-u5-bird',
      title: 'Bird Digestive Specializations',
      trick: '**C**hicks **P**refer **G**rinding: **C**rop (stores) → **P**roventriculus (chemical) → **G**izzard (grinds)',
      explanation: 'Remember the division of labour in the avian foregut:',
      breakdown: [
        { key: 'Crop', value: 'Oesophageal pouch — **storage** & **pigeon’s milk**' },
        { key: 'Proventriculus', value: '**Glandular** stomach (HCl + enzymes)' },
        { key: 'Gizzard', value: '**Muscular** grinder with **koilin** & grit' },
      ],
    },
    {
      id: 'mn-u5-study-guide',
      title: 'Unit V Study-Guide Memory Shortcuts',
      trick: '**Mu–Sub–Mus–Sur** (Gut wall) · **Spiral vs. Caeca** (Fish) · **Gastrin=acid, Secretin=buffer, CCK=enzymes**',
      explanation: 'High-yield rapid recall cues from the Unit V Illustrated Study Guide:',
      breakdown: [
        { key: 'Mu–Sub–Mus–Sur', value: '**Mu**cosa → **Sub**mucosa → **Mus**cularis externa → **Ser**osa/adventitia (lumen out)' },
        { key: 'Fish Gut', value: '**Spiral** = internal fold (*Scoliodon*); **Pyloric caeca** = side pouches (teleosts); **Rohu** = agastric' },
        { key: 'Villus Routes', value: 'Sugars/AAs → **capillaries → portal blood**; Long-chain lipids → **chylomicrons → lacteal → lymph**' },
        { key: 'Gut Hormones', value: '**Gastrin** = acid; **Secretin** = duodenal acid → bicarbonate; **CCK** = fat/protein → enzymes + bile' },
      ],
    },
  ],
  flashcards: [
    {
      id: 'u5-fc1',
      tag: 'Stomach',
      question: 'Which chamber of the ruminant stomach is the "true glandular stomach" and which is absent in camels?',
      answer: '**Abomasum** is the true glandular stomach; **Omasum** is absent in camels.',
    },
    {
      id: 'u5-fc2',
      tag: 'Pisces',
      question: 'What is the function of the Spiral (Scroll) Valve in *Scoliodon*, and what does its rectal gland do?',
      answer: 'The **spiral valve** increases **absorptive surface area** internally; the **rectal gland** functions primarily in **salt secretion** (not digestive enzymes).',
    },
    {
      id: 'u5-fc3',
      tag: 'Aves',
      question: 'What is "pigeon’s milk" and what material lines the avian gizzard?',
      answer: 'Pigeon’s milk is a nutrient-rich **crop** secretion (prolactin); the gizzard is lined by tough **koilin**.',
    },
    {
      id: 'u5-fc4',
      tag: 'Glands',
      question: 'Why is trypsinogen secreted as an inactive zymogen, and what activates it?',
      answer: 'Luminal activation prevents **autodigestion** inside pancreatic acini/ducts; intestinal brush-border **enteropeptidase** activates trypsinogen into **trypsin**.',
    },
    {
      id: 'u5-fc5',
      tag: 'Dentition',
      question: 'Differentiate between Acrodont, Pleurodont, and Thecodont teeth attachment.',
      answer: '**Acrodont:** jaw crest (chameleons). **Pleurodont:** inner side of outer jaw wall (lizards). **Thecodont:** bony sockets (crocodilians, mammals).',
    },
    {
      id: 'u5-fc6',
      tag: 'Absorption',
      question: 'Which route takes up most long-chain dietary lipids in the mammalian intestinal villus?',
      answer: '**Lacteals** (lymphatic capillaries) take up **chylomicrons** from absorptive epithelial cells.',
    },
  ],
};

export default unit5;
