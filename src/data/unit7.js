export const unit7 = {
  id: 'unit-7',
  number: 7,
  shortTitle: 'Circulatory & Urinogenital System',
  title: 'UNIT VII: Comparative Anatomy — Circulatory & Urinogenital System',
  subtitle:
    'Evolution of the Vertebrate Heart (2 → 3 → 4 chambers), fate of the 6 Aortic Arches, Kidney Succession (Archinephros to Metanephros), Urinogenital Ducts & Mammalian Uteri.',
  lectures: 8,
  hasAorticExplorer: true,
  topics: [
    {
      id: 'u7-circulatory',
      title: '1. Circulatory System: Evolution of Heart & Aortic Arches',
      examTags: ['Long Answer - 15M', 'Diagram Important'],
      summary:
        'Transition from single venous circulation in fishes to complete double circulation in birds and mammals, plus the fate of the 6 embryonic aortic arches.',
      pointers: [
        {
          id: 'u7-heart-evol',
          title: 'Evolution of Vertebrate Heart',
          tag: 'Long Answer - 15M',
          points: [
            {
              text: '**Pisces (Single Venous Heart — 2-Chambered):** 1 Auricle + 1 Ventricle (+ accessory **sinus venosus** & **conus arteriosus / bulbus arteriosus**). Receives & pumps **only deoxygenated blood** to gills (**single circulation**).',
              subpoints: [
                '**Dipnoi (Lungfishes):** **Incompletely divided auricle** (interauricular septum) + **spiral valve** in conus arteriosus — transitional to amphibians!',
              ],
            },
            {
              text: '**Amphibia (3-Chambered Heart):** **2 Auricles + 1 Undivided Ventricle** (+ sinus venosus & truncus arteriosus with spiral valve). Right auricle receives venous blood; left auricle receives oxygenated blood from lungs (**incomplete double circulation**).',
            },
            {
              text: '**Reptilia (Incompletely 4-Chambered Heart):** 2 Auricles + Ventricle with **incomplete interventricular septum** (reduces mixing); **sinus venosus** reduced; conus splits into **3 trunks** (left systemic, right systemic, pulmonary).',
              subpoints: [
                '**Crocodilia (*Crocodylus*, *Gavialis*):** **Complete 4-chambered heart** (complete interventricular septum), but retains **Foramen of Panizza** connecting left & right systemic arches at their base.',
              ],
            },
            {
              text: '**Aves & Mammalia (Complete 4-Chambered Heart):** **2 Auricles + 2 completely separated Ventricles**; **no sinus venosus** (absorbed into right auricle as SA node); **no conus arteriosus**; **complete double circulation** (strict separation of oxygenated & deoxygenated blood for endothermy).',
              subpoints: [
                '**Valves of Mammalian Heart (`[2M]`):** **Tricuspid valve** (right AV), **Bicuspid / Mitral valve** (left AV), **Pulmonary & Aortic Semilunar valves**, **Eustachian valve** (inferior vena cava), and **Thebesian valve** (coronary sinus).',
                '**Heart of Lizard vs. Man (`[8M]`):** Lizard has **distinct sinus venosus**, **incomplete interventricular septum** (3.5 chambers, partial mixing), **3 aortic trunks** (left systemic, right systemic, pulmonary), and **ectothermic** slow circulation. Man has **no sinus venosus**, **complete 4 chambers** (zero mixing), **2 trunks** (single left systemic aorta + pulmonary), and **endothermic** high-pressure circulation.',
              ],
            },
          ],
        },
        {
          id: 'u7-aortic-arches',
          title: 'Evolution of Aortic Arches (6 Primitive Pairs)',
          tag: 'Long Answer - 15M',
          points: [
            {
              text: '**Embryonic Plan:** 6 pairs of aortic arches (**I–VI**) connect the **ventral aorta** to the paired **dorsal aortae** through the visceral arches.',
            },
            {
              text: '**Pisces:** Arches **I & II disappear** (in teleosts); **III, IV, V, VI** persist as **4 branchial arches** supplying gills. *(Note **`[2M]`**: In **Scoliodon**, **5 pairs** of functional aortic arches persist to supply 5 gill pairs!)*',
            },
            {
              text: '**Amphibia:** Arches **I, II, V disappear**; **III → Carotid arch**; **IV → Both Systemic arches**; **VI → Pulmocutaneous arch** (lungs + skin).',
            },
            {
              text: '**Reptilia:** **III → Carotid**; **IV → Both Systemic arches** (right carries oxygenated, left carries mixed blood); **VI → Pulmonary arch**.',
            },
            {
              text: '**Aves:** **III → Carotid**; **ONLY Right IV persists** as Systemic (Aortic) Arch (Left IV disappears); **VI → Pulmonary**.',
            },
            {
              text: '**Mammalia:** **III → Carotid**; **ONLY Left IV persists** as Systemic (Aortic) Arch (Right IV forms base of right subclavian); **VI → Pulmonary** (**Ductus arteriosus** closes at birth → **Ligamentum arteriosum**).',
            },
          ],
        },
      ],
    },
    {
      id: 'u7-urinogenital',
      title: '2. Urinogenital System: Kidney Succession, Ducts & Mammalian Uteri',
      examTags: ['Long Answer - 15M', 'Short Note - 5M'],
      summary:
        'Tripartite/triphasic evolution of the vertebrate kidney, repurposing of Wolffian & Müllerian ducts, and fusion trends in mammalian uteri.',
      pointers: [
        {
          id: 'u7-kidney-succ',
          title: 'Succession of Kidney (Archinephros → Metanephros)',
          tag: 'Long Answer - 15M',
          points: [
            {
              text: '**1. Archinephros (Holonephros):** Hypothetical ancestral kidney extending along entire trunk; segmental **nephrostomes** opening into **archinephric duct** (seen in larval **Caecilians** & **Myxine** embryos).',
            },
            {
              text: '**2. Pronephros (Head Kidney):** Anteriorly placed, few tubules with **ciliated nephrostomes** & **external glomerulus**; functional in **adult Cyclostomes** & **embryos/larvae of Fishes & Amphibians**; degenerates in adult amniotes.',
            },
            {
              text: '**3. Mesonephros (Wolffian Body):** Middle trunk region; **internal glomeruli (Bowman’s capsules)**; drains via **Wolffian (Mesonephric) duct**; functional adult kidney in **Fishes & Amphibians** (Opisthonephros), and embryonic kidney in amniotes.',
            },
            {
              text: '**4. Metanephros (Adult Amniote Kidney):** Posterior-most, compact, bean-shaped; **millions of nephrons** with **Loop of Henle** (water conservation) and **no nephrostomes**; drained by a **new duct — Ureter (metanephric duct)**; functional adult kidney in **Reptiles, Birds & Mammals**.',
            },
          ],
        },
        {
          id: 'u7-ducts',
          title: 'Evolution of Urinogenital Ducts (Wolffian & Müllerian)',
          points: [
            {
              text: '**Embryonic Origin:** Primitive **archinephric (pronephric) duct** splits longitudinally in Elasmobranchs (or forms alongside a new groove in tetrapods) into **Wolffian (Mesonephric)** and **Müllerian (Paramesonephric)** ducts.',
            },
            {
              text: '**Wolffian (Mesonephric) Duct:**',
              subpoints: [
                '**Anamniote Males (Fishes & Amphibians):** Acts as a **common urinogenital duct** carrying **both urine and sperm** (in frogs, sperms enter anterior mesonephric tubules via **vasa efferentia → Bidder’s canal → Wolffian duct**).',
                '**Anamniote Females:** Carries **only urine**.',
                '**Amniote Males (Reptiles, Birds, Mammals):** Urine transport is taken over by the new **metanephric ureter**; the Wolffian duct becomes **exclusively genital → Epididymis, Vas deferens, and Seminal vesicle**.',
                '**Amniote Females:** Degenerates (vestigial remnants: **epoophoron, paroophoron, Gartner’s duct**).',
              ],
            },
            {
              text: '**Müllerian (Paramesonephric) Duct:**',
              subpoints: [
                '**Females (all Gnathostomes):** Forms the **Oviduct / Fallopian tube, Uterus, and upper Vagina** (in **Birds**, only **left oviduct** persists; right degenerates to save weight).',
                '**Males:** Degenerates completely (vestigial **uterus masculinus / appendix testis** in mammals).',
              ],
            },
          ],
        },
        {
          id: 'u7-uteri',
          title: 'Types of Mammalian Uteri (Progressive Fusion of Müllerian Ducts)',
          tag: 'Short Note - 5M',
          points: [
            {
              text: '**1. Duplex Uterus:** Two completely separate uteri & **2 cervices** opening independently into vagina (e.g., **Rabbit, Rat, Mouse, Guinea pig, Marsupials**).',
            },
            {
              text: '**2. Bipartite Uterus:** Two uterine horns fused only at the posterior base with **1 shared cervix** and internal septum (e.g., **Carnivores — Dog, Cat; Pig, Cattle**).',
            },
            {
              text: '**3. Bicornuate Uterus:** Extensive fusion of uterine horns forming a single **uterine body**, with two short free horns anteriorly & **1 cervix** (e.g., **Horse, Sheep, Whale, Bats**).',
            },
            {
              text: '**4. Simplex Uterus:** Complete fusion of both Müllerian ducts into a **single pear-shaped uterine chamber** with **no horns** & **1 cervix** (e.g., **Humans, Apes, Monkeys — Primates**).',
            },
          ],
        },
      ],
    },
  ],
  walkthroughs: [
    {
      id: 'wt-heart-evolution',
      title: 'Step-by-Step: Evolution of the Vertebrate Heart (2 → 4 Chambers)',
      subtitle: 'Tracing oxygenated (red) vs. deoxygenated (blue) blood separation across classes',
      steps: [
        {
          shortLabel: 'Pisces (2-Ch)',
          title: '2-Chambered Venous Heart (Single Circulation)',
          badge: '100% Deoxygenated Blood in Heart',
          visualNote: 'Deoxygenated blood: **Body → Sinus Venosus → Auricle → Ventricle → Conus Arteriosus → Gills** (oxygenated) → Body directly.',
          points: [
            'Heart pumps **only venous blood**; low systemic blood pressure after passing through gill capillaries.',
          ],
        },
        {
          shortLabel: 'Amphibia (3-Ch)',
          title: '3-Chambered Heart (Incomplete Double Circulation)',
          badge: 'Mixing in Single Ventricle',
          visualNote: '**Right Auricle** receives deoxygenated body blood; **Left Auricle** receives oxygenated lung blood; both empty into **1 Ventricle** (spongy trabeculae + **spiral valve** minimize mixing).',
          points: [
            'First appearance of **pulmonary circulation** alongside systemic circulation.',
          ],
        },
        {
          shortLabel: 'Reptilia (3.5-Ch)',
          title: 'Incompletely 4-Chambered Heart',
          badge: 'Partial Septum (Complete in Crocodiles)',
          visualNote: 'An **incomplete interventricular septum** partially divides the ventricle; **Crocodilia** achieve a **complete 4-chambered heart** (with Foramen of Panizza).',
          points: [
            'Ventral aorta splits into **3 independent trunks** (Left systemic, Right systemic, Pulmonary).',
          ],
        },
        {
          shortLabel: 'Aves & Mammals (4-Ch)',
          title: 'Complete 4-Chambered Heart (Complete Double Circulation)',
          badge: 'Zero Mixing · High Metabolic Rate',
          visualNote: '**Right side** (RA → RV) pumps **only deoxygenated blood** to lungs; **Left side** (LA → LV) pumps **only oxygenated blood** to body at high pressure.',
          points: [
            '**Endothermy (warm-bloodedness)** in birds and mammals is directly supported by this complete separation.',
          ],
        },
      ],
    },
  ],
  diagrams: [
    {
      id: 'diag-mammalian-uteri',
      title: '4 Types of Mammalian Uteri (Fusion of Müllerian Ducts)',
      tabLabel: 'Mammalian Uteri',
      subtitle: 'Click pins 1–4 to compare Duplex, Bipartite, Bicornuate, and Simplex uteri with examples',
      viewBox: '0 0 820 300',
      svgElements: [
        // 1. Duplex
        { tag: 'path', d: 'M 75 80 L 95 190 M 135 80 L 115 190', stroke: '#0F766E', strokeWidth: '16', strokeLinecap: 'round' },
        { tag: 'rect', x: '82', y: '190', width: '46', height: '55', rx: '8', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2' },
        { tag: 'text', x: '105', y: '270', textAnchor: 'middle', fill: '#0F766E', fontSize: '12', fontWeight: 'bold', children: '1. DUPLEX' },
        // 2. Bipartite
        { tag: 'path', d: 'M 255 80 L 295 160 L 295 190 M 335 80 L 295 160', fill: 'none', stroke: '#0284C7', strokeWidth: '16', strokeLinecap: 'round', strokeLinejoin: 'round' },
        { tag: 'line', x1: '295', y1: '155', x2: '295', y2: '185', stroke: '#FFFFFF', strokeWidth: '2.5' },
        { tag: 'rect', x: '272', y: '190', width: '46', height: '55', rx: '8', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2' },
        { tag: 'text', x: '295', y: '270', textAnchor: 'middle', fill: '#0284C7', fontSize: '12', fontWeight: 'bold', children: '2. BIPARTITE' },
        // 3. Bicornuate
        { tag: 'path', d: 'M 455 85 L 495 135 L 535 85', fill: 'none', stroke: '#D97706', strokeWidth: '15', strokeLinecap: 'round', strokeLinejoin: 'round' },
        { tag: 'rect', x: '475', y: '132', width: '40', height: '58', rx: '10', fill: '#FDE68A', stroke: '#D97706', strokeWidth: '2.5' },
        { tag: 'rect', x: '472', y: '190', width: '46', height: '55', rx: '8', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2' },
        { tag: 'text', x: '495', y: '270', textAnchor: 'middle', fill: '#B45309', fontSize: '12', fontWeight: 'bold', children: '3. BICORNUATE' },
        // 4. Simplex
        { tag: 'path', d: 'M 650 95 C 650 75, 730 75, 730 95 L 712 188 L 668 188 Z', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'rect', x: '667', y: '190', width: '46', height: '55', rx: '8', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2' },
        { tag: 'text', x: '690', y: '270', textAnchor: 'middle', fill: '#BE123C', fontSize: '12', fontWeight: 'bold', children: '4. SIMPLEX' },
      ],
      hotspots: [
        {
          id: 'ut-duplex',
          x: 105,
          y: 140,
          label: 'Duplex Uterus',
          structure: 'Duplex Uterus (2 Uteri + 2 Cervices)',
          functionText: 'Both Müllerian ducts remain **completely separate**, opening via **two distinct cervices** into the vagina.',
          examRelevance: 'Examples: **Rabbit (*Oryctolagus*), Rat, Mouse, Marsupials**.',
        },
        {
          id: 'ut-bipartite',
          x: 295,
          y: 155,
          label: 'Bipartite Uterus',
          structure: 'Bipartite Uterus (Fused Base + 1 Cervix)',
          functionText: 'Two long uterine horns fuse only at the posterior end, separated internally by a **median septum**, sharing **1 cervix**.',
          examRelevance: 'Examples: **Dog, Cat (Carnivores), Pig, Cow**.',
        },
        {
          id: 'ut-bicornuate',
          x: 495,
          y: 155,
          label: 'Bicornuate Uterus',
          structure: 'Bicornuate Uterus (Body + 2 Short Horns)',
          functionText: 'Posterior halves fuse into a **single uterine body** (no septum), leaving two small horns anteriorly; **1 cervix**.',
          examRelevance: 'Examples: **Horse, Sheep, Whale, Bats**.',
        },
        {
          id: 'ut-simplex',
          x: 690,
          y: 140,
          label: 'Simplex Uterus',
          structure: 'Simplex Uterus (Single Chamber, No Horns)',
          functionText: 'Maximum fusion: single pear-shaped **uterine cavity** with **1 cervix**; fallopian tubes open directly into fundus.',
          examRelevance: 'Examples: **Humans, Apes, Monkeys (Primates)**.',
        },
      ],
    },
    {
      id: 'diag-kidney-succession',
      title: 'Succession of Vertebrate Kidney (Pronephros → Mesonephros → Metanephros)',
      tabLabel: 'Kidney Succession',
      subtitle: 'Click pins 1–4 to trace the anterior-to-posterior replacement of embryonic & adult kidneys',
      viewBox: '0 0 820 270',
      svgElements: [
        // Nephrogenic ridge
        { tag: 'rect', x: '70', y: '105', width: '670', height: '70', rx: '14', fill: '#F1F5F9', stroke: '#64748B', strokeWidth: '2' },
        // Pronephros (anterior)
        { tag: 'rect', x: '95', y: '115', width: '110', height: '50', rx: '10', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2.5' },
        // Mesonephros (middle)
        { tag: 'rect', x: '275', y: '115', width: '175', height: '50', rx: '10', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2.5' },
        // Metanephros (posterior)
        { tag: 'ellipse', cx: '635', cy: '140', rx: '65', ry: '34', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        // Wolffian duct
        { tag: 'path', d: 'M 205 160 L 730 160', stroke: '#0F766E', strokeWidth: '5', strokeLinecap: 'round' },
        // Ureter (from metanephros)
        { tag: 'path', d: 'M 635 174 L 635 210 L 730 210', fill: 'none', stroke: '#BE123C', strokeWidth: '4.5', strokeLinecap: 'round' },
      ],
      hotspots: [
        {
          id: 'kd-pro',
          x: 150,
          y: 140,
          label: 'Pronephros',
          structure: 'Pronephros (Head Kidney)',
          functionText: 'Anterior-most; **ciliated nephrostomes** + **external glomerulus**; functional in **adult Cyclostomes** & larval fishes/amphibians.',
          examRelevance: 'Degenerates in adult gnathostomes.',
        },
        {
          id: 'kd-meso',
          x: 362,
          y: 140,
          label: 'Mesonephros',
          structure: 'Mesonephros (Middle Kidney / Wolffian Body)',
          functionText: 'Has **internal glomeruli (Bowman’s capsules)**; functional adult kidney in **Fishes & Amphibians**.',
          examRelevance: 'Drains via **Wolffian (Mesonephric) duct**.',
        },
        {
          id: 'kd-meta',
          x: 635,
          y: 140,
          label: 'Metanephros',
          structure: 'Metanephros (Posterior Adult Amniote Kidney)',
          functionText: 'Compact, non-segmental; **millions of nephrons + Loop of Henle**; **no nephrostomes**; functional in **Reptiles, Birds & Mammals**.',
          examRelevance: 'Conserves water for terrestrial life.',
        },
        {
          id: 'kd-ureter',
          x: 685,
          y: 210,
          label: 'Ureter & Wolffian Duct',
          structure: 'Metanephric Ureter vs. Wolffian Duct',
          functionText: 'New **Ureter** drains metanephros; frees **Wolffian duct** in male amniotes to become **Vas deferens**.',
          examRelevance: 'Key urinogenital duct evolution pointer.',
        },
      ],
    },
    {
      id: 'diag-heart-evol',
      title: 'Evolution of Vertebrate Heart (2 → 3 → 3.5 → 4 Chambers)',
      tabLabel: 'Heart Evolution',
      subtitle: 'Click pins 1–4 to compare Pisces, Amphibia, Reptilia, and Aves/Mammalia hearts',
      viewBox: '0 0 820 270',
      svgElements: [
        // 1. Pisces (2-Ch)
        { tag: 'ellipse', cx: '105', cy: '95', rx: '35', ry: '26', fill: '#93C5FD', stroke: '#1D4ED8', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '105', cy: '165', rx: '40', ry: '34', fill: '#60A5FA', stroke: '#1E40AF', strokeWidth: '2.5' },
        { tag: 'text', x: '105', y: '230', textAnchor: 'middle', fill: '#1E40AF', fontSize: '12', fontWeight: 'bold', children: 'PISCES (2-Ch)' },
        // 2. Amphibia (3-Ch)
        { tag: 'ellipse', cx: '275', cy: '92', rx: '28', ry: '24', fill: '#93C5FD', stroke: '#1D4ED8', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '335', cy: '92', rx: '28', ry: '24', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '305', cy: '165', rx: '48', ry: '36', fill: '#D8B4FE', stroke: '#7E22CE', strokeWidth: '2.5' },
        { tag: 'text', x: '305', y: '230', textAnchor: 'middle', fill: '#7E22CE', fontSize: '12', fontWeight: 'bold', children: 'AMPHIBIA (3-Ch)' },
        // 3. Reptilia (3.5-Ch)
        { tag: 'ellipse', cx: '475', cy: '92', rx: '28', ry: '24', fill: '#93C5FD', stroke: '#1D4ED8', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '535', cy: '92', rx: '28', ry: '24', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '505', cy: '165', rx: '48', ry: '36', fill: '#E9D5FF', stroke: '#7E22CE', strokeWidth: '2.5' },
        { tag: 'line', x1: '505', y1: '198', x2: '505', y2: '155', stroke: '#475569', strokeWidth: '4' },
        { tag: 'text', x: '505', y: '230', textAnchor: 'middle', fill: '#475569', fontSize: '12', fontWeight: 'bold', children: 'REPTILIA (3.5-Ch)' },
        // 4. Aves & Mammalia (4-Ch)
        { tag: 'ellipse', cx: '675', cy: '92', rx: '28', ry: '24', fill: '#93C5FD', stroke: '#1D4ED8', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '735', cy: '92', rx: '28', ry: '24', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 655 128 L 703 128 L 703 200 C 670 200, 655 170, 655 128 Z', fill: '#60A5FA', stroke: '#1E40AF', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 707 128 L 755 128 C 755 170, 740 200, 707 200 Z', fill: '#FB7185', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'text', x: '705', y: '230', textAnchor: 'middle', fill: '#BE123C', fontSize: '12', fontWeight: 'bold', children: 'AVES & MAMMALS (4-Ch)' },
      ],
      hotspots: [
        {
          id: 'ht-pisces',
          x: 105,
          y: 135,
          label: 'Pisces (2-Ch)',
          structure: '2-Chambered Venous Heart (Single Circulation)',
          functionText: '1 Auricle + 1 Ventricle (+ sinus venosus & conus arteriosus); pumps **100% deoxygenated blood** to gills.',
          examRelevance: 'Dipnoi show partial auricular septum.',
        },
        {
          id: 'ht-amphibia',
          x: 305,
          y: 165,
          label: 'Amphibia (3-Ch)',
          structure: '3-Chambered Heart (2 Auricles + 1 Ventricle)',
          functionText: 'Oxygenated & deoxygenated blood enter single ventricle; **spongy trabeculae + spiral valve** reduce mixing.',
          examRelevance: 'Incomplete double circulation.',
        },
        {
          id: 'ht-reptilia',
          x: 505,
          y: 165,
          label: 'Reptilia (3.5-Ch)',
          structure: 'Incompletely 4-Chambered Heart',
          functionText: '**Incomplete interventricular septum** partially separates blood; **Crocodilia** have complete septum + **Foramen of Panizza**.',
          examRelevance: 'Conus splits into 3 aortic trunks.',
        },
        {
          id: 'ht-mammal',
          x: 705,
          y: 165,
          label: 'Aves/Mammals (4-Ch)',
          structure: 'Complete 4-Chambered Heart (Complete Double Circulation)',
          functionText: '**Complete interauricular & interventricular septa**; zero blood mixing; high systemic pressure supports **endothermy**.',
          examRelevance: 'Sinus venosus absorbed as **SA Node (pacemaker)**.',
        },
      ],
    },
  ],
  comparativeTables: [
    {
      id: 'u7-comp-kidney',
      title: 'Succession of Vertebrate Kidneys (Comparative Summary)',
      subtitle: 'High-frequency 15M comparison table for Unit VII',
      columns: [
        { key: 'pos', label: 'Position & Nephrostomes' },
        { key: 'duct', label: 'Drainage Duct' },
        { key: 'occ', label: 'Functional Occurrence' },
      ],
      rows: [
        { feature: '1. Archinephros', values: { pos: 'Entire trunk; **nephrostomes present**', duct: 'Archinephric duct', occ: 'Hypothetical ancestor; larval Caecilians & *Myxine* embryo' } },
        { feature: '2. Pronephros', values: { pos: 'Anterior (head); **ciliated nephrostomes** + external glomerulus', duct: 'Pronephric duct', occ: '**Adult Cyclostomes**; embryos/larvae of Fishes & Amphibians' } },
        { feature: '3. Mesonephros', values: { pos: 'Middle trunk; **internal glomeruli (Bowman’s capsule)**', duct: '**Wolffian (Mesonephric) duct**', occ: '**Adult Fishes & Amphibians**; embryos of Amniotes' } },
        { feature: '4. Metanephros', values: { pos: 'Posterior; **no nephrostomes**; **Loop of Henle** present', duct: '**Ureter (Metanephric duct)**', occ: '**Adult Reptiles, Birds & Mammals**' } },
      ],
    },
  ],
  simulations: [
    {
      id: 'sim-heart-mixing',
      title: 'Vertebrate Heart Chamber & Blood-Mixing Simulator',
      description: 'Compare 2-chambered, 3-chambered, incompletely 4-chambered, and 4-chambered hearts to see O₂ separation and circulation type.',
      type: 'heart-mixing',
    },
  ],
  mnemonics: [
    {
      id: 'mn-u7-aortic',
      title: 'Aortic Arches Fate (3–4–6 Rule)',
      trick: '**3** = **C**arotid, **4** = **S**ystemic (**B**oth in Frog/Reptile; **R**ight in **B**irds; **L**eft in **M**ammals), **6** = **P**ulmonary',
      explanation: 'And remember **1, 2, 5 disappear** in tetrapods!',
      breakdown: [
        { key: 'Arch III', value: '**Carotid Arch** (supplies head)' },
        { key: 'Arch IV', value: '**Systemic Arch** (Right = Birds; Left = Mammals)' },
        { key: 'Arch VI', value: '**Pulmonary Arch** (Pulmocutaneous in Frog)' },
      ],
    },
    {
      id: 'mn-u7-uteri',
      title: '4 Mammalian Uteri (Least → Most Fused)',
      trick: '**D**on’t **B**uy **B**roken **S**hoes → **R**abbits **D**ig **H**oles **H**ere',
      explanation: 'Pair each uterus type with its classic textbook example:',
      breakdown: [
        { key: 'D — Duplex', value: '**Rabbit**, Rat (2 cervices)' },
        { key: 'B — Bipartite', value: '**Dog**, Cat, Pig (1 cervix, septum)' },
        { key: 'B — Bicornuate', value: '**Horse**, Sheep, Whale (body + 2 horns)' },
        { key: 'S — Simplex', value: '**Human**, Apes (single chamber)' },
      ],
    },
  ],
  flashcards: [
    {
      id: 'u7-fc1',
      tag: 'Aortic Arches',
      question: 'Which systemic aortic arch (4th) persists in Birds vs. Mammals?',
      answer: 'In **Birds (Aves)**, **ONLY the Right Systemic Arch** persists. In **Mammals**, **ONLY the Left Systemic Arch** persists.',
    },
    {
      id: 'u7-fc2',
      tag: 'Heart',
      question: 'What is the Foramen of Panizza and where is it found?',
      answer: 'An opening connecting the **left and right systemic arches** at their base in **Crocodilia** (allows blood shunting during diving).',
    },
    {
      id: 'u7-fc3',
      tag: 'Kidney',
      question: 'Which kidney type is functional in adult Amphibians vs. adult Mammals?',
      answer: '**Mesonephros (Opisthonephros)** in adult **Amphibians** (and fishes); **Metanephros** in adult **Mammals** (and reptiles/birds).',
    },
    {
      id: 'u7-fc4',
      tag: 'Urinogenital Ducts',
      question: 'What does the Wolffian (Mesonephric) duct become in male Mammals?',
      answer: '**Vas deferens** and **Epididymis** (exclusively genital, as urine is carried by the metanephric ureter).',
    },
    {
      id: 'u7-fc5',
      tag: 'Uterus',
      question: 'Which type of uterus is found in Rabbit (*Oryctolagus*) and Human (*Homo*)?',
      answer: '**Rabbit:** **Duplex** uterus (2 cervices); **Human:** **Simplex** uterus (single fused chamber).',
    },
    {
      id: 'u7-fc6',
      tag: 'Portal Systems',
      question: 'Which portal system is universal across vertebrates, and which is lost in adult mammals?',
      answer: 'The **hepatic portal system** (gut → liver) is universal; the **renal portal system** (hindlimb/tail → kidneys) is reduced in birds and absent in adult mammals.',
    },
    {
      id: 'u7-fc7',
      tag: 'Aortic Arches',
      question: 'Which 4th aortic arch persists as the systemic arch in Birds vs. Mammals?',
      answer: 'Birds retain the **right 4th aortic arch**; Mammals retain the **left 4th aortic arch**.',
    },
  ],
};

export default unit7;
