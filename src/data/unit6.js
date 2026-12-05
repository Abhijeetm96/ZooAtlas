export const unit6 = {
  id: 'unit-6',
  number: 6,
  shortTitle: 'Comparative Respiratory System',
  title: 'UNIT VI: Comparative Anatomy — Respiratory System',
  subtitle:
    'Comparative evolution of Cutaneous, Branchial (gill), and Pulmonary (lung) respiration, Avian Air Sacs & Double Respiration, and Accessory Respiratory Organs in Fishes.',
  lectures: 8,
  topics: [
    {
      id: 'u6-comp-resp',
      title: '1. Comparative Account: Cutaneous, Branchial & Pulmonary Respiration',
      examTags: ['Long Answer - 15M'],
      summary:
        'Structural transition from aquatic gill-breathing to terrestrial lung-breathing and high-efficiency avian double respiration.',
      pointers: [
        {
          id: 'u6-cutaneous',
          title: 'Cutaneous Respiration (Skin)',
          points: [
            {
              text: '**Mechanism:** Gaseous exchange across thin, moist, scaleless, highly vascularized skin.',
            },
            {
              text: '**Examples:** **Amphibians** (*Rana* — vital during **hibernation & aestivation**, accounts for ~30–35% of O₂ uptake; lungless salamanders like *Plethodon* rely 100% on skin + buccopharynx); **Eels** (*Anguilla*) and **Mudskippers** (*Periophthalmus*).',
            },
          ],
        },
        {
          id: 'u6-branchial',
          title: 'Branchial Respiration (Gills)',
          points: [
            {
              text: '**External Gills:** Vascularized ectodermal/epidermal projections directly exposed to water; seen in **larval amphibians** (tadpoles), **neotenic urodeles** (*Necturus*, *Proteus*, Axolotl), and larval lungfishes.',
            },
            {
              text: '**Internal Gills (Fishes):** Endodermal **gill lamellae** arranged on **branchial arches** inside pharyngeal pouches; employ **counter-current exchange** (blood flows opposite to water, extracting >80% O₂).',
              subpoints: [
                '**Elasmobranchs (*Scoliodon*):** **Lamelliform gills** with **long interbranchial septa**; 5–7 pairs of **naked gill slits** (no operculum).',
                '**Teleosts (*Labeo*):** **Filiform/pectinate gills** with **reduced interbranchial septum**; 4 pairs covered by a bony **operculum**.',
              ],
            },
          ],
        },
        {
          id: 'u6-pulmonary',
          title: 'Pulmonary Respiration (Lungs — Amphibians to Mammals)',
          points: [
            {
              text: '**Amphibia:** Simple **saccular lungs** with shallow internal septa; **positive-pressure buccal force pumping** (swallowing air; no ribs/diaphragm).',
            },
            {
              text: '**Reptilia:** Spongy lungs with **internal septa & alveoli** (incomplete partition in snakes — left lung reduced/absent); **negative-pressure aspiration** using **ribs & intercostal muscles**.',
            },
            {
              text: '**Aves:** Compact, **inelastic** lungs tightly pressed to ribs; bronchi branch into **parabronchi** (air capillaries — **no blind alveoli**); connected to **9 Air Sacs** enabling **unidirectional airflow & Double Respiration**.',
            },
            {
              text: '**Mammalia:** Highly elastic, **alveolar lungs** (huge surface area) enclosed in **pleural cavities**; **negative-pressure breathing** driven by **muscular diaphragm** and **intercostal muscles**.',
            },
          ],
        },
      ],
    },
    {
      id: 'u6-accessory-fish',
      title: '2. Accessory Respiratory Organs in Fishes',
      examTags: ['Long Answer - 15M', 'Short Note - 5M'],
      summary:
        'Specialized aerial breathing organs evolved by freshwater tropical fishes inhabiting oxygen-depleted, muddy, or drying ponds.',
      pointers: [
        {
          id: 'u6-acc-types',
          title: 'Major Types & Classical Indian Fish Examples',
          points: [
            {
              text: '**1. Suprabranchial / Labyrinthine Organ (*Anabas testudineus* — Climbing Perch):** Pair of **labyrinthine organs** (concentric **rosette-like bony plates** covered by vascular mucosa) inside suprabranchial cavities above gills; lets *Anabas* survive out of water for hours.',
            },
            {
              text: '**2. Arborescent / Dendritic Organ (*Clarias batrachus* — Magur Catfish):** Two **branched, tree-like (coralliform)** vascular structures arising from the **2nd & 4th gill arches** inside suprabranchial chambers.',
            },
            {
              text: '**3. Tubular Air Sacs (*Heteropneustes fossilis* — Singhi):** Pair of long **tubular, muscular, vascularized sacs** extending backward from the gill chamber deep into the **trunk musculature** up to the tail.',
            },
            {
              text: '**4. Buccopharyngeal Epithelium (*Channa / Ophiocephalus*, *Monopterus / Amphipnous*, *Periophthalmus*):** Highly vascularized folds of mouth & pharyngeal roof acting as an aerial lung (*Channa* also has suprabranchial cavities).',
            },
            {
              text: '**5. Swim Bladder / Air Bladder as Lung (*Dipnoi* — *Protopterus*, *Lepidosiren*, *Neoceratodus*; *Polypterus*, *Amia*):** Vascularized, **alveolated** air bladder connected to pharynx via **ductus pneumaticus**.',
            },
            {
              text: '**6. Gastrointestinal Breathing (*Misgurnus* — Loach, *Callichthys*):** Fish swallows air bubbles; O₂ absorbed across vascularized **stomach or intestine**; spent gas expelled via anus.',
            },
          ],
        },
      ],
    },
  ],
  comparativeTables: [
    {
      id: 'u6-comp-resp-table',
      title: 'Comparative Respiratory Organs Across Vertebrates',
      subtitle: 'Primary organs, breathing mechanics & key specializations',
      columns: [
        { key: 'pisces', label: 'Pisces' },
        { key: 'amphibia', label: 'Amphibia' },
        { key: 'reptilia', label: 'Reptilia' },
        { key: 'aves', label: 'Aves' },
        { key: 'mammalia', label: 'Mammalia' },
      ],
      rows: [
        {
          feature: 'Primary Respiratory Organ',
          values: {
            pisces: '**Internal gills** (+ accessory organs in air-breathers)',
            amphibia: '**Skin + Buccopharynx + Saccular lungs** (larva: gills)',
            reptilia: '**Spongy lungs** (aquatic turtles also use cloacal bursae)',
            aves: '**Inelastic parabronchial lungs + 9 Air Sacs**',
            mammalia: '**Spongy alveolar lungs**',
          },
        },
        {
          feature: 'Ventilation Mechanism',
          values: {
            pisces: 'Buccal-opercular pump (counter-current flow)',
            amphibia: '**Positive-pressure** buccal force pump',
            reptilia: '**Negative-pressure** (ribs + intercostals)',
            aves: '**Unidirectional airflow** via bellows-like Air Sacs',
            mammalia: '**Negative-pressure** (muscular **diaphragm** + ribs)',
          },
        },
        {
          feature: 'Vocal Organ',
          values: {
            pisces: 'Absent (sound via swim bladder/stridulation)',
            amphibia: '**Larynx** with vocal cords + vocal sacs (male frog)',
            reptilia: 'Larynx (mostly silent; hissing in snakes)',
            aves: '**Syrinx** (at tracheal bifurcation — sound box)',
            mammalia: '**Larynx** with vocal cords (glottis + epiglottis)',
          },
        },
      ],
    },
  ],
  walkthroughs: [
    {
      id: 'wt-avian-respiration',
      title: 'Step-by-Step: Avian Double Respiration (2-Cycle Unidirectional Flow)',
      subtitle: 'Why birds extract oxygen during BOTH inspiration and expiration without dead-air mixing',
      steps: [
        {
          shortLabel: 'Inspiration 1',
          title: 'First Inspiration — Air Enters Posterior Air Sacs',
          badge: 'Cycle 1 · Inhalation',
          visualNote: 'Sternum lowers, expanding **posterior air sacs** (abdominal & posterior thoracic). Fresh inhaled air travels down the trachea & primary bronchi **bypassing the lungs** straight into the **posterior air sacs**.',
          points: [
            'Meanwhile, stale air from the previous cycle moves from the lungs into the **anterior air sacs**.',
          ],
        },
        {
          shortLabel: 'Expiration 1',
          title: 'First Expiration — Fresh Air Flows Through Lungs',
          badge: 'Cycle 1 · Exhalation',
          visualNote: 'Air sacs compress; **fresh O₂-rich air** is pushed from **posterior air sacs → dorsobronchi → parabronchi (gas exchange!)**, flowing **posterior-to-anterior**.',
          points: [
            'Simultaneously, stale air in the **anterior air sacs** is expelled out through the trachea.',
          ],
        },
        {
          shortLabel: 'Inspiration 2',
          title: 'Second Inspiration — Air Moves to Anterior Air Sacs',
          badge: 'Cycle 2 · Inhalation',
          visualNote: 'As the bird inhales a second time, the now-deoxygenated air from the **parabronchi** is drawn forward into the **anterior air sacs** (interclavicular, cervical, anterior thoracic).',
          points: [
            'Fresh air from this 2nd breath simultaneously fills the **posterior air sacs**.',
          ],
        },
        {
          shortLabel: 'Expiration 2',
          title: 'Second Expiration — Spent Air Expelled',
          badge: 'Cycle 2 · Exhalation',
          visualNote: 'Spent air from the **anterior air sacs** exits via the trachea; fresh air from the posterior sacs enters the parabronchi.',
          points: [
            '**Result:** Fresh air passes through the **parabronchi** continuously in **one direction** during both inhalation and exhalation (**Double Respiration**) — supporting high-altitude flight!',
          ],
        },
      ],
    },
  ],
  diagrams: [
    {
      id: 'diag-avian-airsacs',
      title: 'Avian Lungs & 9 Air Sacs (Unidirectional Airflow)',
      tabLabel: 'Avian Lungs & Air Sacs',
      subtitle: 'Click pins 1–5 to inspect the trachea, syrinx, parabronchial lung, and anterior/posterior air sacs',
      viewBox: '0 0 800 330',
      svgElements: [
        // Trachea
        { tag: 'rect', x: '70', y: '140', width: '170', height: '24', rx: '6', fill: '#E2E8F0', stroke: '#475569', strokeWidth: '2.5' },
        // Syrinx
        { tag: 'ellipse', cx: '250', cy: '152', rx: '18', ry: '20', fill: '#FDE68A', stroke: '#D97706', strokeWidth: '2.5' },
        // Anterior Air Sacs
        { tag: 'ellipse', cx: '350', cy: '95', rx: '55', ry: '34', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '335', cy: '215', rx: '48', ry: '30', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2.5' },
        // Compact Parabronchial Lung
        { tag: 'rect', x: '420', y: '115', width: '125', height: '75', rx: '16', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        // Parabronchi lines inside lung
        { tag: 'line', x1: '435', y1: '135', x2: '530', y2: '135', stroke: '#9F1239', strokeWidth: '2', strokeDasharray: '4 3' },
        { tag: 'line', x1: '435', y1: '152', x2: '530', y2: '152', stroke: '#9F1239', strokeWidth: '2', strokeDasharray: '4 3' },
        { tag: 'line', x1: '435', y1: '170', x2: '530', y2: '170', stroke: '#9F1239', strokeWidth: '2', strokeDasharray: '4 3' },
        // Mesobronchus tube to posterior sacs
        { tag: 'path', d: 'M 268 152 L 590 152', stroke: '#0F766E', strokeWidth: '6', strokeLinecap: 'round' },
        // Posterior Air Sacs (Posterior Thoracic + Abdominal)
        { tag: 'ellipse', cx: '630', cy: '115', rx: '52', ry: '36', fill: '#99F6E4', stroke: '#0F766E', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '655', cy: '215', rx: '72', ry: '44', fill: '#99F6E4', stroke: '#0F766E', strokeWidth: '2.5' },
      ],
      hotspots: [
        {
          id: 'av-trachea',
          x: 150,
          y: 152,
          label: 'Trachea',
          structure: 'Trachea (Complete Cartilaginous Rings)',
          functionText: 'Long windpipe supported by **complete bony/cartilaginous rings** (unlike C-shaped rings in mammals).',
          examRelevance: 'Conducts air to and from the syrinx.',
        },
        {
          id: 'av-syrinx',
          x: 250,
          y: 152,
          label: 'Syrinx',
          structure: 'Syrinx (Avian Voice Box)',
          functionText: 'Located at the **bifurcation of trachea into bronchi**; contains vibratory tympaniform membranes.',
          examRelevance: 'Unique sound-producing organ of birds (larynx has no vocal cords).',
        },
        {
          id: 'av-ant-sacs',
          x: 350,
          y: 95,
          label: 'Anterior Air Sacs',
          structure: 'Anterior Air Sacs (4–5: Cervical, Interclavicular, Ant. Thoracic)',
          functionText: 'Thin-walled, avascular bellows that receive **stale air** from the lungs during Inspiration 2 and expel it during Expiration 2.',
          examRelevance: 'Air sacs do NOT perform gas exchange themselves.',
        },
        {
          id: 'av-lung',
          x: 482,
          y: 152,
          label: 'Parabronchial Lung',
          structure: 'Compact Inelastic Lung (Parabronchi)',
          functionText: 'Lacks blind alveoli; composed of open-ended **parabronchi** & **air capillaries** where **cross-current gas exchange** occurs.',
          examRelevance: 'Highest respiratory efficiency among all vertebrates.',
        },
        {
          id: 'av-post-sacs',
          x: 655,
          y: 215,
          label: 'Posterior Air Sacs',
          structure: 'Posterior Air Sacs (Post. Thoracic & Abdominal)',
          functionText: 'Receive **fresh O₂-rich air** on Inspiration 1 and push it forward through the lungs on Expiration 1.',
          examRelevance: 'Also reduce specific gravity for flight & aid thermoregulation.',
        },
      ],
    },
  ],
  mnemonics: [
    {
      id: 'mn-u6-fish',
      title: 'Accessory Respiratory Organs in Fishes',
      trick: '**A**na’s **L**ab, **C**lara’s **T**ree (**A**rborescent), **H**etero’s **T**ube, **C**hanna’s **B**uccal',
      explanation: 'Match each Indian air-breathing fish genus to its exact organ (guaranteed 5M/MCQ!):',
      breakdown: [
        { key: 'Anabas (Climbing Perch)', value: '**Labyrinthine organ** (rosette plates)' },
        { key: 'Clarias (Magur)', value: '**Arborescent / Dendritic** (tree-like) organ' },
        { key: 'Heteropneustes (Singhi)', value: '**Tubular air sacs** extending to tail' },
        { key: 'Channa (Murrel)', value: '**Buccopharyngeal** + suprabranchial chambers' },
      ],
    },
  ],
  flashcards: [
    {
      id: 'u6-fc1',
      tag: 'Fish Accessory',
      question: 'Name the accessory respiratory organs in *Anabas*, *Clarias*, and *Heteropneustes*.',
      answer: '*Anabas*: **Labyrinthine organ**; *Clarias*: **Arborescent (dendritic) organ**; *Heteropneustes*: **Tubular air sacs**.',
    },
    {
      id: 'u6-fc2',
      tag: 'Aves',
      question: 'How many air sacs are typically present in a pigeon (*Columba*), and do they perform gas exchange?',
      answer: '**9 air sacs** (4 paired + 1 unpaired interclavicular). They are **avascular** and act purely as **bellows** (no gas exchange occurs inside them).',
    },
    {
      id: 'u6-fc3',
      tag: 'Aves',
      question: 'Where is the Syrinx located in birds?',
      answer: 'At the **junction (bifurcation) of the trachea and primary bronchi**.',
    },
    {
      id: 'u6-fc4',
      tag: 'Pisces',
      question: 'What is the advantage of counter-current blood flow in fish gills?',
      answer: 'Blood flows **opposite** to water across gill lamellae, maintaining a continuous O₂ diffusion gradient and extracting **>80% of dissolved O₂**.',
    },
  ],
};

export default unit6;
