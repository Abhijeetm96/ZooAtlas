export const unit1 = {
  id: 'unit-1',
  number: 1,
  shortTitle: 'Origin of Chordates & Hemichordata',
  title: 'UNIT I: Origin of Chordates & Hemichordata',
  subtitle:
    'Fundamental chordate characters, evolutionary theories, Phylum Chordata classification up to classes, and detailed study of *Balanoglossus* & Tornaria larva.',
  lectures: 6,
  topics: [
    {
      id: 'u1-origin',
      title: '1. Origin of Chordates & Fundamental Characters',
      examTags: ['Long Answer - 15M', 'Short Note - 5M'],
      summary:
        'Four diagnostic chordate features present at some stage of life, and major evolutionary hypotheses explaining chordate ancestry from non-chordate invertebrates.',
      pointers: [
        {
          id: 'u1-origin-chars',
          title: 'Four Fundamental Chordate Characters (Diagnostic Trio + Tail)',
          tag: 'Short Note - 5M',
          points: [
            {
              text: '**1. Notochord (Chorda dorsalis):** Solid, unsegmented, elastic, rod-like **mesodermal** supporting structure lying mid-dorsally between the nerve cord and alimentary canal.',
              subpoints: [
                'Composed of large **vacuolated chordal cells** enclosed in a fibrous and elastic **notochordal sheath**.',
                'Persists throughout life in **Cephalochordates** (*Branchiostoma*) and **Cyclostomes** (*Petromyzon*); restricted to larval tail in **Urochordates**; replaced by **vertebral column** in higher vertebrates.',
              ],
            },
            {
              text: '**2. Dorsal Tubular (Hollow) Nerve Cord:** Single, hollow, non-ganglionated **ectodermal** tube lying dorsal to the notochord.',
              subpoints: [
                'Encloses a fluid-filled **neurocoel**; formed by **neurulation** (infolding of neural plate).',
                'Differentiates anteriorly into **brain** and posteriorly into **spinal cord** in vertebrates (contrasts with ventral, solid, ganglionated nerve cord of non-chordates).',
              ],
            },
            {
              text: '**3. Pharyngeal Gill Slits (Visceral Clefts):** Paired lateral perforations in the pharyngeal wall connecting pharynx to exterior (or atrium).',
              subpoints: [
                'Primitively used for **filter feeding** (Protochordates) and **aquatic respiration** (Fishes, larval Amphibians).',
                'In terrestrial amniotes, present only in embryonic life and modified into **Eustachian tube**, **middle ear cavity**, **tonsils**, etc.',
              ],
            },
            {
              text: '**4. Post-Anal Tail:** Muscular, skeletal posterior extension of the body behind the **anus**, lacking viscera/coelom.',
              subpoints: [
                'Contains **notochord/vertebrae**, **myotomes**, and **nerve cord**; primarily aids in **aquatic propulsion** and balance.',
                'Reduced or vestigial in adult **frogs, apes, and humans** (coccyx).',
              ],
            },
            {
              text: '**Additional Chordate Features:** **Ventral myogenic heart** with closed circulation, **hepatic portal system**, **endostyle/thyroid gland**, and **bilateral symmetry** with **deuterostome** development.',
            },
          ],
        },
        {
          id: 'u1-origin-theories',
          title: 'Theories of Origin of Chordates',
          tag: 'Long Answer - 15M',
          points: [
            {
              text: '**1. Echinoderm–Hemichordate Theory (Bateson, 1884; Müller):** Most widely accepted **Deuterostome** ancestry hypothesis.',
              subpoints: [
                '**Embryological Evidences:** Both echinoderms and chordates show **radial, indeterminate cleavage**, **enterocoelic coelom**, and **blastopore forming the anus** (Deuterostomia).',
                '**Larval Resemblance:** **Tornaria larva** of *Balanoglossus* (Hemichordata) closely resembles **Bipinnaria / Auricularia larva** of echinoderms (ciliated bands, apical plate, enterocoel).',
                '**Biochemical Evidence:** Both echinoderms and protochordates possess **creatine phosphate** and **arginine phosphate** in muscles (phosphagens).',
              ],
            },
            {
              text: '**2. Urochordate / Garstang’s Paedomorphosis Theory (Walter Garstang, 1928):** Explains origin of free-swimming vertebrates from sessile tunicate-like ancestors.',
              subpoints: [
                'Ancestral chordates were **sessile filter-feeding tunicates** with a free-swimming **Ascidian tadpole larva** (possessing notochord, dorsal nerve cord, tail).',
                'Through **Neoteny / Paedomorphosis** (sexual maturation of the larva + suppression of adult metamorphosis), the motile larva gave rise to **Cephalochordates** and **early Vertebrates**.',
              ],
            },
            {
              text: '**3. Hemichordate Theory (Bateson):** Proposed that **stomochord** of *Balanoglossus* is homologous to chordate **notochord** (now considered a buccal diverticulum, not true notochord, though gill slits & dorsal nerve cord show true affinity).',
            },
            {
              text: '**4. Older Rejected Theories (Brief Exam Contrast):** **Annelid theory** (Dohrn/Semper — requires dorso-ventral inversion; fails on cleavage/coelom) and **Arachnid/Arthropod theory** (Patten/Gaskell — exoskeleton & compound eye incompatibilities).',
            },
          ],
        },
      ],
    },
    {
      id: 'u1-classification',
      title: '2. Classification of Phylum Chordata (Up to Class Level)',
      examTags: ['Long Answer - 15M', 'Diagram Important'],
      summary:
        'Outline classification of Phylum Chordata into Acrania (Protochordata) and Craniata (Vertebrata) with diagnostic features and classic examples.',
      pointers: [
        {
          id: 'u1-class-proto',
          title: 'Group A: Acrania (Protochordata) — No Cranium, Jaws, or Vertebral Column',
          points: [
            {
              text: '**Subphylum 1. Urochordata (Tunicata):** Marine, sessile/pelagic; body enclosed in **cellulosic tunic/test** (*tunicin*); notochord **only in larval tail**.',
              subpoints: [
                '**Class Ascidiacea:** Sessile, solitary or colonial; numerous gill slits (e.g., *Herdmania*, *Ciona*, *Ascidia*).',
                '**Class Thaliacea:** Pelagic, barrel-shaped, circular muscle bands (e.g., *Salpa*, *Doliolum*, *Pyrosoma*).',
                '**Class Larvacea (Appendicularia):** Tiny pelagic forms retaining **larval tail & notochord** throughout life (**neoteny**), e.g., *Oikopleura*.',
              ],
            },
            {
              text: '**Subphylum 2. Cephalochordata:** Marine, burrowing, fish-like; notochord extends from **rostrum to tail** throughout life; **solenocytes** for excretion.',
              subpoints: [
                '**Class Leptocardii:** Single class with *Branchiostoma* (*Amphioxus* / Lancelet) and *Asymmetron*.',
              ],
            },
          ],
        },
        {
          id: 'u1-class-vert',
          title: 'Group B: Craniata (Vertebrata) — Brain Box (Cranium) & Vertebral Column Present',
          points: [
            {
              text: '**Division 1. Agnatha (Jawless Vertebrates):** True jaws & paired appendages absent; single median nostril.',
              subpoints: [
                '**Class Ostracodermi (Extinct — `[2M]`):** Earliest armoured, jawless fishes of Ordovician–Devonian; heavy **dermal bony head-shield**, hypocercal tail, no paired fins (e.g., *Cephalaspis*, *Pteraspis*).',
                '**Class Cyclostomata (`[2M]`):** Circular **suctorial mouth** without jaws, eel-like **scaleless slimy skin**, 6–14 pairs of **pouch-like gills**, persistent notochord, single median nostril, **Ammocoetes larva** in lamprey (e.g., *Petromyzon* [Lamprey], *Myxine* [Hagfish]).',
              ],
            },
            {
              text: '**Division 2. Gnathostomata (Jawed Vertebrates):** True jaws & paired fins/limbs present; paired nostrils.',
              subpoints: [
                '**Superclass Pisces:** Aquatic, gills, fins, 2-chambered venous heart. Classes: **Placodermi** (extinct armoured, e.g., *Climatius*), **Chondrichthyes** (cartilaginous, placoid scales, e.g., *Scoliodon*, *Torpedo*), **Osteichthyes** (bony, operculum, cycloid/ctenoid scales, e.g., *Labeo*, *Hippocampus*, *Protopterus*).',
                '**Superclass Tetrapoda:** Pentadactyl limbs, lungs. Classes: **Amphibia** (moist glandular skin, 3-chambered heart, e.g., *Rana*, *Ambystoma*), **Reptilia** (dry epidermal scales, cleidoic egg, e.g., *Calotes*, *Naja*, *Crocodylus*), **Aves** (feathers, pneumatic bones, 4-chambered heart, e.g., *Columba*, *Struthio*), **Mammalia** (hair, mammary glands, diaphragm, enucleated RBCs, e.g., *Ornithorhynchus*, *Macropus*, *Homo*).',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'u1-hemichordata',
      title: '3. Hemichordata & Detailed Study of Balanoglossus',
      examTags: ['Long Answer - 15M', 'Diagram Important'],
      summary:
        'Characteristics of Phylum Hemichordata (now treated as an independent invertebrate phylum closely allied to Chordata) and complete biology of *Balanoglossus* (Acorn worm).',
      pointers: [
        {
          id: 'u1-hemi-gen',
          title: 'Hemichordata: General Characters & Classification',
          points: [
            {
              text: '**Taxonomic Status:** Originally placed as a subphylum of Chordata (Bateson, 1885) due to supposed "notochord"; now classified as an **independent invertebrate phylum (Hemichordata)** by **Hyman (1959)** & **Van der Horst**.',
            },
            {
              text: '**General Characteristics:** Exclusively **marine**, solitary or colonial, soft-bodied, **vermiform**, unsegmented, **bilaterally symmetrical**, **triploblastic**, and **enterocoelomate** deuterostomes.',
            },
            {
              text: '**Body Division:** Distinctly divided into three regions — anterior **Proboscis (Protosome)**, middle **Collar (Mesosome)**, and posterior **Trunk (Metasome)**, housing **protocoel, mesocoel, and metacoel** respectively.',
            },
            {
              text: '**Diagnostic Organs:** **Stomochord** (short anterior endodermal buccal diverticulum), **U-shaped pharyngeal gill slits** (1 to many pairs), **open circulatory system** with dorsal **heart vesicle**, **proboscis gland (glomerulus)** for excretion, and **intra-epidermal nerve plexus** (hollow collar cord in some).',
            },
            {
              text: '**Class 1. Enteropneusta (Acorn / Tongue Worms):** Solitary, burrowing, worm-like; no tentacles/lophophore; numerous pairs of gill slits; straight alimentary canal with terminal anus; **Tornaria larva** (e.g., *Balanoglossus*, *Saccoglossus*, *Ptychodera*, *Harrimania*).',
            },
            {
              text: '**Class 2. Pterobranchia:** Colonial or pseudocolonial, **tubicolous** (secretes coenecium); **U-shaped gut** (anus near mouth); **lophophore** with ciliated tentacles; 0–1 pair of gill slits; asexual budding common (e.g., *Cephalodiscus*, *Rhabdopleura*, *Atubaria*).',
            },
            {
              text: '**Class 3. Planctosphaeroidea:** Known only from a single large (10 mm), transparent, spherical pelagic larva (*Planctosphaera pelagica*) with extensively branched **ciliary bands** and L-shaped gut.',
            },
          ],
        },
        {
          id: 'u1-balano-morph',
          title: 'Balanoglossus: Habit, Habitat & External Morphology',
          points: [
            {
              text: '**Habit & Habitat:** Marine, **fossorial** (lives in **U-shaped burrows** in intertidal sand/mud); **ciliary/mucous detritus feeder**; emits **iodoform-like** foul odour.',
            },
            {
              text: '**1. Proboscis (Protosome):** Anterior, conical, muscular organ used for burrowing; opens externally via **proboscis pore**; continuous posteriorly via narrow **proboscis stalk**.',
            },
            {
              text: '**2. Collar (Mesosome):** Short, muscular middle ring overlapping the proboscis stalk (**collarette**); bears **ventral mouth** anteriorly.',
            },
            {
              text: '**3. Trunk (Metasome):** Longest posterior region, subdivided into:',
              subpoints: [
                '**Branchiogenital region:** Anteriorly bears two rows of **gill pores** and lateral **genital wings** (containing gonads).',
                '**Hepatic region:** Middle part with paired dorsal **hepatic caeca** (dark greenish-brown outpocketings).',
                '**Abdominal (Post-hepatic) region:** Tapering posterior part ending in terminal **anus**.',
              ],
            },
          ],
        },
        {
          id: 'u1-balano-anat',
          title: 'Balanoglossus: Internal Anatomy & Physiology',
          points: [
            {
              text: '**Body Wall:** Single-layered **ciliated epidermis** with abundant **mucous glands** (no cuticle), underlying **intra-epidermal nerve plexus**, basement membrane, and smooth musculature (outer circular + inner longitudinal).',
              subpoints: [
                '**Goblet cells** secrete copious mucus that binds sand grains to line the U-shaped burrow and trap food particles.',
              ],
            },
            {
              text: '**Coelom (Enterocoelic):** Tripartite — unpaired **Protocoel** (proboscis coelom, largely obliterated by muscle/connective tissue, opens via **proboscis pore**), paired **Mesocoels** (collar coeloms, open via **collar pores** into 1st gill pouch), and paired **Metacoels** (trunk coeloms, separated by dorsal & ventral mesenteries).',
            },
            {
              text: '**Digestive System & Feeding:** Complete, straight tube — ventral **Mouth** (between proboscis stalk & collar) → **Buccal cavity** (gives off dorsal **Stomochord / Buccal diverticulum** into proboscis) → **Pharynx** (dorsal **branchial** + ventral **digestive** part separated by **parabranchial ridges**) → **Oesophagus** → **Intestine** (with dorsal **hepatic caeca**) → terminal **Anus**.',
              subpoints: [
                '**Ciliary-mucous feeding:** Lateral cilia on gill bars draw water into mouth; food particles entangled in **mucus** pass along **ventral digestive pharynx** while water exits dorsally through gill slits.',
              ],
            },
            {
              text: '**Respiratory System:** **Branchial apparatus** in dorsal pharynx with **U-shaped gill slits** (increasing in number with age) supported by **chitinous skeletal gill bars** (**primary M-shaped bars** alternating with **tongue bars**).',
              subpoints: [
                'Water enters mouth → pharynx → **gill slits** → **branchial sacs** → exits via **dorsal gill pores**; rich capillary network in gill bars performs gas exchange.',
              ],
            },
            {
              text: '**Circulatory System:** Open/lacunar type; colourless blood without corpuscles; **central sinus** + contractile **heart vesicle (pericardium)** above stomochord; **mid-dorsal vessel** (blood flows **anteriorly**) and **mid-ventral vessel** (blood flows **posteriorly**); **glomerular vessels** & **branchial vessels**.',
            },
            {
              text: '**Excretory System:** **Proboscis gland (Glomerulus)** — vascularized folds of coelomic epithelium lying in front of central sinus; filters nitrogenous wastes (ammonia) into **protocoel** → excreted via **proboscis pore**.',
            },
            {
              text: '**Nervous System & Sense Organs:** Primitive intra-epidermal **nerve plexus** thickened into **mid-dorsal** and **mid-ventral nerve cords** connected by a **circum-enteric nerve ring** in collar; **collar cord** is hollow (**neurocoel**) in some species (chordate affinity!). Sense organs: **pre-oral ciliary organ** (chemoreceptor on proboscis base) + neurosensory cells.',
            },
            {
              text: '**Reproduction & Affinities:** Sexes separate (dioecious); **paired gonads** in genital wings; external fertilization in seawater.',
              subpoints: [
                '**Affinities with Chordates:** Pharyngeal gill slits, hollow collar nerve cord, post-anal tail in *Harrimania* larva (though stomochord is NOT a true notochord).',
                '**Affinities with Echinoderms:** **Tornaria–Bipinnaria** larval similarity, enterocoelic coelom, radial indeterminate cleavage, **creatine/arginine phosphate** biochemistry.',
              ],
            },
          ],
        },
        {
          id: 'u1-balano-dev',
          title: 'Development & Tornaria Larva (Affinities)',
          tag: 'Short Note - 5M',
          points: [
            {
              text: '**Fertilization & Cleavage:** Sexes separate (dioecious); external fertilization; **holoblastic, radial, equal** cleavage; **enterocoelic** coelom.',
            },
            {
              text: '**Tornaria Larva (Müller, 1850):** Free-swimming, transparent, oval pelagic larva in indirect development (e.g., *B. clavigerus*).',
              subpoints: [
                '**Apical plate** at anterior pole with **apical tuft of cilia** and **eye spots**.',
                'Two ciliated bands: **Circumoral band** (longitudinal/sinuous, for feeding) and **Telotroch** (posterior circular ring, for locomotion).',
                'Complete gut (mouth, oesophagus, stomach, intestine, posterior anus) and **hydrocoel/protocoel** opening via **hydropore**.',
              ],
            },
            {
              text: '**Affinities of *Balanoglossus*:** Shares **Deuterostome** traits & **Tornaria–Bipinnaria** similarity with **Echinoderms**; shares **gill slits, hollow collar nerve cord** with **Chordates** — hence placed as an **independent phylum Hemichordata** linking invertebrates & chordates.',
            },
          ],
        },
      ],
    },
  ],
  mindMaps: [
    {
      id: 'mm-chordata',
      title: 'Classification of Phylum Chordata (Up to Classes)',
      root: {
        id: 'chordata',
        label: 'Phylum Chordata',
        note: 'Notochord, Dorsal tubular nerve cord, Pharyngeal gill slits, Post-anal tail',
        children: [
          {
            id: 'acrania',
            label: 'Group A: Acrania (Protochordata)',
            note: 'Marine, no cranium, no jaws, no vertebral column',
            children: [
              {
                id: 'urochordata',
                label: 'Subphylum Urochordata (Tunicata)',
                note: 'Notochord only in larval tail; cellulosic test',
                children: [
                  { id: 'ascidiacea', label: 'Class Ascidiacea', note: 'Sessile (*Herdmania*, *Ciona*)' },
                  { id: 'thaliacea', label: 'Class Thaliacea', note: 'Pelagic (*Salpa*, *Doliolum*)' },
                  { id: 'larvacea', label: 'Class Larvacea', note: 'Neotenic (*Oikopleura*)' },
                ],
              },
              {
                id: 'cephalochordata',
                label: 'Subphylum Cephalochordata',
                note: 'Notochord head-to-tail throughout life; solenocytes',
                children: [
                  { id: 'leptocardii', label: 'Class Leptocardii', note: '*Branchiostoma* (*Amphioxus*)' },
                ],
              },
            ],
          },
          {
            id: 'craniata',
            label: 'Group B: Craniata (Vertebrata)',
            note: 'Cranium (brain box) & vertebral column present',
            children: [
              {
                id: 'agnatha',
                label: 'Division Agnatha (Jawless)',
                note: 'No true jaws, no paired fins',
                children: [
                  { id: 'ostracodermi', label: 'Class Ostracodermi (Extinct)', note: '*Cephalaspis*' },
                  { id: 'cyclostomata', label: 'Class Cyclostomata', note: '*Petromyzon*, *Myxine*' },
                ],
              },
              {
                id: 'gnathostomata',
                label: 'Division Gnathostomata (Jawed)',
                note: 'True jaws & paired appendages',
                children: [
                  {
                    id: 'pisces',
                    label: 'Superclass Pisces',
                    note: 'Fins, gills, 2-chambered heart',
                    children: [
                      { id: 'placodermi', label: 'Class Placodermi (Extinct)', note: '*Climatius*' },
                      { id: 'chondrichthyes', label: 'Class Chondrichthyes', note: 'Cartilaginous (*Scoliodon*)' },
                      { id: 'osteichthyes', label: 'Class Osteichthyes', note: 'Bony (*Labeo*, *Protopterus*)' },
                    ],
                  },
                  {
                    id: 'tetrapoda',
                    label: 'Superclass Tetrapoda',
                    note: 'Pentadactyl limbs, lungs',
                    children: [
                      { id: 'amphibia', label: 'Class Amphibia', note: '*Rana*, *Ambystoma*' },
                      { id: 'reptilia', label: 'Class Reptilia', note: '*Calotes*, *Naja*, *Crocodylus*' },
                      { id: 'aves', label: 'Class Aves', note: '*Columba*, *Struthio*' },
                      { id: 'mammalia', label: 'Class Mammalia', note: '*Ornithorhynchus*, *Homo*' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
  ],
  diagrams: [
    {
      id: 'diag-chordate-plan',
      title: 'Generalized Chordate Body Plan (4 Fundamental Characters)',
      tabLabel: 'Chordate Blueprint',
      subtitle: 'Click pins 1–6 to inspect the 4 diagnostic chordate landmarks + ventral heart & endostyle',
      viewBox: '0 0 800 300',
      svgElements: [
        // Body outline
        { tag: 'path', d: 'M 60 150 C 110 95, 260 85, 480 95 C 630 102, 710 125, 760 150 C 710 175, 630 198, 480 205 C 260 215, 110 205, 60 150 Z', fill: '#F8FAFC', stroke: '#475569', strokeWidth: '2.5' },
        // Dorsal Tubular Nerve Cord
        { tag: 'path', d: 'M 105 124 L 710 142', stroke: '#7C3AED', strokeWidth: '7', strokeLinecap: 'round' },
        // Notochord
        { tag: 'path', d: 'M 95 144 L 735 149', stroke: '#F59E0B', strokeWidth: '10', strokeLinecap: 'round' },
        // Pharynx + Gill Slits
        { tag: 'rect', x: '155', y: '160', width: '190', height: '38', rx: '8', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'line', x1: '185', y1: '165', x2: '178', y2: '192', stroke: '#0F766E', strokeWidth: '3' },
        { tag: 'line', x1: '215', y1: '165', x2: '208', y2: '192', stroke: '#0F766E', strokeWidth: '3' },
        { tag: 'line', x1: '245', y1: '165', x2: '238', y2: '192', stroke: '#0F766E', strokeWidth: '3' },
        { tag: 'line', x1: '275', y1: '165', x2: '268', y2: '192', stroke: '#0F766E', strokeWidth: '3' },
        { tag: 'line', x1: '305', y1: '165', x2: '298', y2: '192', stroke: '#0F766E', strokeWidth: '3' },
        // Intestine & Anus
        { tag: 'path', d: 'M 345 178 L 560 178', stroke: '#15803D', strokeWidth: '10', strokeLinecap: 'round' },
        { tag: 'circle', cx: '565', cy: '185', r: '5', fill: '#334155' },
        // Ventral Heart
        { tag: 'ellipse', cx: '260', cy: '208', rx: '20', ry: '10', fill: '#FB7185', stroke: '#BE123C', strokeWidth: '2' },
      ],
      hotspots: [
        {
          id: 'cp-nervecord',
          x: 340,
          y: 129,
          label: 'Dorsal Nerve Cord',
          structure: 'Dorsal Tubular (Hollow) Nerve Cord',
          functionText: '**Ectodermal**, single, hollow tube enclosing **neurocoel**; lies dorsal to notochord.',
          examRelevance: 'Forms **brain & spinal cord** in vertebrates.',
        },
        {
          id: 'cp-notochord',
          x: 420,
          y: 146,
          label: 'Notochord',
          structure: 'Notochord (Chorda Dorsalis)',
          functionText: '**Mesodermal**, solid, elastic, vacuolated rod between nerve cord and gut.',
          examRelevance: 'Replaced by **vertebral column** in most vertebrates.',
        },
        {
          id: 'cp-gillslits',
          x: 245,
          y: 178,
          label: 'Pharyngeal Gill Slits',
          structure: 'Paired Pharyngeal Gill Slits',
          functionText: 'Lateral perforations of pharynx for **filter feeding** (protochordates) or **aquatic respiration** (fishes).',
          examRelevance: 'Present at least in **embryonic stage** of all chordates.',
        },
        {
          id: 'cp-tail',
          x: 660,
          y: 150,
          label: 'Post-Anal Tail',
          structure: 'Muscular Post-Anal Tail',
          functionText: 'Posterior extension behind the **anus** containing notochord, nerve cord, and myotomes (no viscera).',
          examRelevance: 'Aids in **aquatic propulsion** & balance.',
        },
        {
          id: 'cp-heart',
          x: 260,
          y: 208,
          label: 'Ventral Heart',
          structure: 'Ventral Myogenic Heart',
          functionText: 'Pumps blood **anteriorly** through ventral aorta into gills/systemic arches.',
          examRelevance: 'Opposite to dorsal heart of non-chordates.',
        },
        {
          id: 'cp-anus',
          x: 565,
          y: 185,
          label: 'Anus',
          structure: 'Anus (Deuterostome Origin)',
          functionText: 'Develops from or near the embryonic **blastopore** (**Deuterostomia**).',
          examRelevance: 'Separates trunk from post-anal tail.',
        },
      ],
    },
    {
      id: 'diag-balanoglossus',
      title: '*Balanoglossus* — External Morphology',
      tabLabel: 'Balanoglossus External',
      subtitle: 'Click pins 1–6 to inspect the three body divisions and key external landmarks',
      viewBox: '0 0 800 320',
      svgElements: [
        // Proboscis
        { tag: 'path', d: 'M 70 160 C 70 115, 145 110, 175 135 L 175 185 C 145 210, 70 205, 70 160 Z', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2.5' },
        // Proboscis stalk
        { tag: 'rect', x: '172', y: '146', width: '16', height: '28', fill: '#FCD34D', stroke: '#B45309', strokeWidth: '2' },
        // Collar
        { tag: 'path', d: 'M 188 128 C 205 122, 235 122, 250 132 L 250 188 C 235 198, 205 198, 188 192 Z', fill: '#FDBA74', stroke: '#C2410C', strokeWidth: '2.5' },
        // Branchiogenital trunk + genital wings
        { tag: 'path', d: 'M 250 136 C 310 105, 385 108, 430 136 L 430 184 C 385 212, 310 215, 250 184 Z', fill: '#99F6E4', stroke: '#0F766E', strokeWidth: '2.5' },
        // Gill pores row
        { tag: 'circle', cx: '275', cy: '148', r: '3.5', fill: '#0F766E' },
        { tag: 'circle', cx: '290', cy: '148', r: '3.5', fill: '#0F766E' },
        { tag: 'circle', cx: '305', cy: '148', r: '3.5', fill: '#0F766E' },
        { tag: 'circle', cx: '320', cy: '148', r: '3.5', fill: '#0F766E' },
        { tag: 'circle', cx: '335', cy: '148', r: '3.5', fill: '#0F766E' },
        // Hepatic region
        { tag: 'rect', x: '430', y: '136', width: '140', height: '48', rx: '6', fill: '#86EFAC', stroke: '#15803D', strokeWidth: '2.5' },
        // Hepatic caeca bumps
        { tag: 'path', d: 'M 445 136 Q 455 122 465 136 Q 475 122 485 136 Q 495 122 505 136 Q 515 122 525 136 Q 535 122 545 136', fill: '#4ADE80', stroke: '#15803D', strokeWidth: '2' },
        // Abdominal region
        { tag: 'path', d: 'M 570 138 L 720 148 C 735 150, 735 170, 720 172 L 570 182 Z', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2.5' },
        // Anus
        { tag: 'circle', cx: '730', cy: '160', r: '4', fill: '#334155' },
      ],
      hotspots: [
        {
          id: 'bg-proboscis',
          x: 118,
          y: 160,
          label: 'Proboscis',
          structure: 'Proboscis (Protosome)',
          functionText: 'Conical, muscular burrowing organ containing the **stomochord**, **protocoel**, and **proboscis gland (glomerulus)**.',
          examRelevance: 'Frequently asked in 5M short notes on *Balanoglossus* burrowing & excretory organ.',
        },
        {
          id: 'bg-collar',
          x: 218,
          y: 160,
          label: 'Collar',
          structure: 'Collar (Mesosome)',
          functionText: 'Short muscular ring; bears **ventral mouth** anteriorly and encloses the **hollow collar nerve cord**.',
          examRelevance: 'Hollow collar nerve cord is a key chordate affinity.',
        },
        {
          id: 'bg-gillpores',
          x: 305,
          y: 136,
          label: 'Gill Pores',
          structure: 'Branchial Region & Gill Pores',
          functionText: 'Paired dorsal openings of the **U-shaped pharyngeal gill slits** for respiratory water exit.',
          examRelevance: 'Pharyngeal gill slits are a primary chordate character.',
        },
        {
          id: 'bg-genital',
          x: 365,
          y: 192,
          label: 'Genital Wings',
          structure: 'Genital Wings',
          functionText: 'Lateral flap-like extensions of the branchiogenital region housing **gonads** (ovaries/testes).',
          examRelevance: 'Key external landmark of the trunk.',
        },
        {
          id: 'bg-hepatic',
          x: 495,
          y: 130,
          label: 'Hepatic Caeca',
          structure: 'Hepatic Region (Hepatic Caeca)',
          functionText: 'Dark greenish-brown dorsal sacculations of the intestine secreting digestive enzymes.',
          examRelevance: 'Characteristic middle region of *Balanoglossus* trunk.',
        },
        {
          id: 'bg-anus',
          x: 726,
          y: 160,
          label: 'Anus',
          structure: 'Abdominal Region & Terminal Anus',
          functionText: 'Tapering posterior trunk ending in terminal **anus**; no post-anal tail in adult.',
          examRelevance: 'Complete straight alimentary canal.',
        },
      ],
    },
    {
      id: 'diag-tornaria',
      title: 'Tornaria Larva of *Balanoglossus*',
      tabLabel: 'Tornaria Larva',
      subtitle: 'Pelagic larva showing Echinoderm affinities (Bipinnaria/Auricularia resemblance)',
      viewBox: '0 0 800 340',
      svgElements: [
        // Outer body
        { tag: 'ellipse', cx: '400', cy: '170', rx: '125', ry: '135', fill: '#E0F2FE', stroke: '#0284C7', strokeWidth: '2.5' },
        // Apical plate & cilia
        { tag: 'rect', x: '382', y: '34', width: '36', height: '10', rx: '4', fill: '#F59E0B', stroke: '#B45309', strokeWidth: '1.5' },
        { tag: 'line', x1: '392', y1: '34', x2: '386', y2: '14', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'line', x1: '400', y1: '34', x2: '400', y2: '10', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'line', x1: '408', y1: '34', x2: '414', y2: '14', stroke: '#B45309', strokeWidth: '2' },
        // Gut: Mouth -> Stomach -> Intestine -> Anus
        { tag: 'path', d: 'M 335 160 L 375 160 Q 400 135 425 160 Q 435 190 400 205 L 400 295', fill: 'none', stroke: '#0F766E', strokeWidth: '14', strokeLinecap: 'round' },
        { tag: 'ellipse', cx: '400', cy: '165', rx: '26', ry: '22', fill: '#99F6E4', stroke: '#0F766E', strokeWidth: '2' },
        // Circumoral ciliated band
        { tag: 'path', d: 'M 320 110 Q 360 135 400 105 Q 440 135 480 110', fill: 'none', stroke: '#EC4899', strokeWidth: '3', strokeDasharray: '4 3' },
        // Telotroch
        { tag: 'ellipse', cx: '400', cy: '252', rx: '96', ry: '14', fill: 'none', stroke: '#7C3AED', strokeWidth: '3.5', strokeDasharray: '6 4' },
        // Protocoel
        { tag: 'ellipse', cx: '400', cy: '86', rx: '14', ry: '18', fill: '#FDE68A', stroke: '#D97706', strokeWidth: '2' },
      ],
      hotspots: [
        {
          id: 'tl-apical',
          x: 400,
          y: 38,
          label: 'Apical Plate',
          structure: 'Apical Plate with Ciliary Tuft & Eye Spots',
          functionText: 'Sensory thickening at anterior pole bearing photoreceptive **eye spots** and **apical tuft**.',
          examRelevance: 'Identical to apical organ of Echinoderm Bipinnaria larva.',
        },
        {
          id: 'tl-protocoel',
          x: 400,
          y: 86,
          label: 'Protocoel',
          structure: 'Protocoel (Hydrocoel) & Hydropore',
          functionText: 'Anterior coelomic sac opening dorsally via **hydropore**; develops into proboscis coelom.',
          examRelevance: 'Key embryological link to Echinoderm water vascular system.',
        },
        {
          id: 'tl-circumoral',
          x: 340,
          y: 120,
          label: 'Circumoral Band',
          structure: 'Circumoral Ciliated Band',
          functionText: 'Sinuous pre-oral/post-oral ciliary band creating feeding currents to sweep plankton into the **mouth**.',
          examRelevance: 'Major diagnostic feature of Tornaria larva.',
        },
        {
          id: 'tl-stomach',
          x: 400,
          y: 165,
          label: 'Stomach',
          structure: 'Alimentary Canal (Mouth → Stomach → Anus)',
          functionText: 'Complete, curved digestive tract with ventral mouth and posterior terminal **anus**.',
          examRelevance: 'Shows **Deuterostome** gut plan.',
        },
        {
          id: 'tl-telotroch',
          x: 465,
          y: 252,
          label: 'Telotroch',
          structure: 'Telotroch (Posterior Ciliated Ring)',
          functionText: 'Circular band of strong cilia near the posterior end; primary organ of **swimming locomotion**.',
          examRelevance: 'Distinguishes Tornaria from Bipinnaria (which lacks telotroch).',
        },
      ],
    },
    {
      id: 'diag-balano-ls',
      title: 'L.S. of Proboscis & Collar of *Balanoglossus*',
      tabLabel: 'Proboscis & Collar L.S.',
      subtitle: 'Click pins 1–5 to inspect Stomochord, Heart Vesicle, Glomerulus, Collar Nerve Cord & Buccal Cavity',
      viewBox: '0 0 800 300',
      svgElements: [
        // Proboscis outline
        { tag: 'path', d: 'M 70 150 C 70 80, 260 75, 310 120 L 310 180 C 260 225, 70 220, 70 150 Z', fill: '#FEF3C7', stroke: '#B45309', strokeWidth: '2.5' },
        // Collar outline
        { tag: 'rect', x: '310', y: '95', width: '160', height: '110', rx: '12', fill: '#FFEDD5', stroke: '#C2410C', strokeWidth: '2.5' },
        // Stomochord
        { tag: 'path', d: 'M 330 152 L 195 145 C 180 144, 180 162, 195 162 L 330 165 Z', fill: '#FDE68A', stroke: '#D97706', strokeWidth: '2' },
        // Heart vesicle + Central sinus
        { tag: 'ellipse', cx: '225', cy: '126', rx: '24', ry: '14', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2' },
        // Glomerulus (Proboscis gland)
        { tag: 'ellipse', cx: '165', cy: '148', rx: '18', ry: '22', fill: '#A7F3D0', stroke: '#059669', strokeWidth: '2' },
        // Collar nerve cord (hollow)
        { tag: 'rect', x: '325', y: '108', width: '130', height: '14', rx: '5', fill: '#DDD6FE', stroke: '#6D28D9', strokeWidth: '2' },
        // Buccal cavity & ventral mouth
        { tag: 'path', d: 'M 310 188 L 470 188 L 470 158 L 325 158 Z', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2' },
      ],
      hotspots: [
        {
          id: 'ls-glomerulus',
          x: 165,
          y: 148,
          label: 'Proboscis Gland',
          structure: 'Proboscis Gland (Glomerulus)',
          functionText: 'Excretory organ formed of vascularized peritoneal folds in front of central sinus; filters wastes into **protocoel**.',
          examRelevance: 'Excretes via **proboscis pore**.',
        },
        {
          id: 'ls-heart',
          x: 225,
          y: 126,
          label: 'Heart Vesicle',
          structure: 'Heart Vesicle & Central Sinus',
          functionText: 'Contractile muscular sac dorsal to stomochord; drives blood through open lacunar sinuses.',
          examRelevance: 'Not a true ventral chordate heart (lies **dorsally**).',
        },
        {
          id: 'ls-stomochord',
          x: 260,
          y: 154,
          label: 'Stomochord',
          structure: 'Stomochord (Buccal Diverticulum)',
          functionText: 'Hollow **endodermal** forward projection of buccal roof into proboscis; supports proboscis stalk.',
          examRelevance: 'Historically mistaken for notochord; lacks notochordal sheath.',
        },
        {
          id: 'ls-collarcord',
          x: 390,
          y: 115,
          label: 'Collar Nerve Cord',
          structure: 'Hollow Collar Nerve Cord (Neurocoel)',
          functionText: 'Dorsal nerve cord inside collar enclosing a lumen (**neurocoel**) in several species.',
          examRelevance: 'Strongest **chordate affinity** in Hemichordata.',
        },
        {
          id: 'ls-buccal',
          x: 395,
          y: 172,
          label: 'Buccal Cavity',
          structure: 'Ventral Mouth & Buccal Cavity',
          functionText: 'Wide ventral mouth at collar base leads into ciliated buccal cavity and pharynx.',
          examRelevance: 'Continuous intake of sand/detritus.',
        },
      ],
    },
    {
      id: 'diag-balano-ts',
      title: 'T.S. of *Balanoglossus* through Branchial Region',
      tabLabel: 'Branchial T.S.',
      subtitle: 'Click pins 1–5 to inspect Dorsal/Ventral Nerve Cords, Branchial vs. Digestive Pharynx, and Genital Wings',
      viewBox: '0 0 800 310',
      svgElements: [
        // Outer body wall with genital wings
        { tag: 'path', d: 'M 250 110 C 170 85, 130 140, 175 195 C 230 245, 310 265, 400 265 C 490 265, 570 245, 625 195 C 670 140, 630 85, 550 110 C 490 130, 440 100, 400 100 C 360 100, 310 130, 250 110 Z', fill: '#E2E8F0', stroke: '#475569', strokeWidth: '2.5' },
        // Dorsal nerve cord
        { tag: 'circle', cx: '400', cy: '102', r: '8', fill: '#7C3AED' },
        // Ventral nerve cord
        { tag: 'circle', cx: '400', cy: '262', r: '8', fill: '#7C3AED' },
        // Pharynx (figure-8: dorsal branchial + ventral digestive)
        { tag: 'ellipse', cx: '400', cy: '150', rx: '46', ry: '34', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '400', cy: '212', rx: '42', ry: '28', fill: '#FEF3C7', stroke: '#D97706', strokeWidth: '2.5' },
        // Gonads in genital wings
        { tag: 'ellipse', cx: '210', cy: '165', rx: '26', ry: '34', fill: '#FBCFE8', stroke: '#BE185D', strokeWidth: '2' },
        { tag: 'ellipse', cx: '590', cy: '165', rx: '26', ry: '34', fill: '#FBCFE8', stroke: '#BE185D', strokeWidth: '2' },
      ],
      hotspots: [
        {
          id: 'ts-dnc',
          x: 400,
          y: 102,
          label: 'Dorsal Nerve Cord',
          structure: 'Mid-Dorsal Nerve Cord & Dorsal Vessel',
          functionText: 'Thickening of epidermal nerve plexus above dorsal mesentery; **dorsal blood vessel** carries blood **anteriorly**.',
          examRelevance: 'Shows dual dorsal + ventral nerve cords.',
        },
        {
          id: 'ts-branchial',
          x: 400,
          y: 150,
          label: 'Branchial Pharynx',
          structure: 'Dorsal Branchial Pharynx & Gill Bars',
          functionText: 'Perforated by **U-shaped gill slits** opening into branchial sacs and out via dorsal **gill pores**.',
          examRelevance: 'Separated from digestive part by **parabranchial ridges**.',
        },
        {
          id: 'ts-digestive',
          x: 400,
          y: 212,
          label: 'Digestive Pharynx',
          structure: 'Ventral Digestive Pharynx',
          functionText: 'Non-perforated ventral channel lined by mucous cells; conducts food posteriorly to oesophagus.',
          examRelevance: 'Separates respiratory water from food stream.',
        },
        {
          id: 'ts-gonads',
          x: 210,
          y: 165,
          label: 'Gonads (Genital Wings)',
          structure: 'Gonads in Lateral Genital Wings',
          functionText: 'Sac-like **ovaries or testes** embedded in metacoel of genital wings; open via minute dorsal **gonopores**.',
          examRelevance: 'Sexes are separate (dioecious).',
        },
        {
          id: 'ts-vnc',
          x: 400,
          y: 262,
          label: 'Ventral Nerve Cord',
          structure: 'Mid-Ventral Nerve Cord & Ventral Vessel',
          functionText: 'Runs along mid-ventral line; **ventral blood vessel** carries blood **posteriorly**.',
          examRelevance: 'Non-chordate-like ventral nerve cord.',
        },
      ],
    },
  ],
  simulations: [
    {
      id: 'sim-chordate-fate',
      title: 'Evolutionary Fate of the 4 Fundamental Chordate Characters',
      description: 'Select an organism to simulate how the Notochord, Nerve Cord, Gill Slits, and Tail transform from Protochordates to Mammals.',
      type: 'chordate-fate',
    },
  ],
  comparativeTables: [
    {
      id: 'u1-comp-chord-nonchord',
      title: 'Chordates vs. Non-Chordates (Exam Comparison)',
      subtitle: 'Essential 5M/10M comparative table for Unit I',
      columns: [
        { key: 'chord', label: 'Chordates' },
        { key: 'nonchord', label: 'Non-Chordates' },
      ],
      rows: [
        { feature: 'Notochord', values: { chord: '**Present** at some stage of life', nonchord: '**Absent**' } },
        { feature: 'Central Nervous System', values: { chord: '**Dorsal, hollow (tubular)**, single, non-ganglionated', nonchord: '**Ventral, solid**, double, ganglionated' } },
        { feature: 'Pharyngeal Gill Slits', values: { chord: '**Present** (embryonic or adult)', nonchord: '**Absent**' } },
        { feature: 'Heart Position', values: { chord: '**Ventral** (blood flows anteriorly in ventral vessel)', nonchord: '**Dorsal** (if present) or absent' } },
        { feature: 'Post-Anal Tail', values: { chord: '**Present** (may be reduced in adults)', nonchord: '**Absent**' } },
        { feature: 'Hepatic Portal System', values: { chord: '**Present**', nonchord: '**Absent**' } },
      ],
    },
  ],
  mnemonics: [
    {
      id: 'mn-u1-chars',
      title: '4 Fundamental Chordate Characters',
      trick: '**N**ew **D**octors **P**ractice **P**hysiology',
      explanation: 'Always remember the 4 diagnostic hallmarks present in every chordate at some life stage:',
      breakdown: [
        { key: 'N', value: '**Notochord** (solid, elastic, mesodermal rod)' },
        { key: 'D', value: '**Dorsal** tubular (hollow) nerve cord' },
        { key: 'P', value: '**Pharyngeal** gill slits (paired clefts)' },
        { key: 'P', value: '**Post-anal** muscular tail' },
      ],
    },
    {
      id: 'mn-u1-classes',
      title: 'Chordata Subphyla & Vertebrate Classes',
      trick: '**U**nder **C**lear **V**ision: **O**ld **C**yclists **P**edal **C**arefully **O**ver **A**ll **R**oads, **A**lways **M**oving',
      explanation: 'Sequence from Protochordates through Agnatha & Pisces to Tetrapods:',
      breakdown: [
        { key: 'U · C · V', value: '**Urochordata**, **Cephalochordata**, **Vertebrata**' },
        { key: 'O · C', value: '**Ostracodermi** (extinct), **Cyclostomata** (Agnatha)' },
        { key: 'P · C · O', value: '**Placodermi**, **Chondrichthyes**, **Osteichthyes** (Pisces)' },
        { key: 'A · R · A · M', value: '**Amphibia**, **Reptilia**, **Aves**, **Mammalia** (Tetrapoda)' },
      ],
    },
  ],
  flashcards: [
    {
      id: 'u1-fc1',
      tag: 'Fundamental',
      question: 'What is the embryonic germ-layer origin of the Notochord and Dorsal Nerve Cord?',
      answer: '**Notochord** is **mesodermal** in origin, whereas the **Dorsal tubular nerve cord** is **ectodermal** in origin.',
    },
    {
      id: 'u1-fc2',
      tag: 'Origin Theory',
      question: 'Who proposed the Paedomorphosis (Neoteny) theory of chordate origin, and from which larva?',
      answer: '**Walter Garstang (1928)** proposed that vertebrates evolved via **paedomorphosis/neoteny** from the **Ascidian tadpole larva** of sessile tunicates.',
    },
    {
      id: 'u1-fc3',
      tag: 'Hemichordata',
      question: 'Why was the stomochord of *Balanoglossus* removed from true notochord status?',
      answer: 'The **stomochord** is an **endodermal** buccal diverticulum lacking a notochordal sheath and vacuolated chordal cells, unlike a true mesodermal notochord.',
    },
    {
      id: 'u1-fc4',
      tag: 'Excretion',
      question: 'Name the excretory organ of *Balanoglossus* and where it is located.',
      answer: 'The **Proboscis gland (Glomerulus)**, located in the **proboscis (protocoel)** in front of the central sinus.',
    },
    {
      id: 'u1-fc5',
      tag: 'Larva',
      question: 'Which ciliated band in Tornaria larva is responsible for locomotion and absent in Bipinnaria?',
      answer: 'The **Telotroch** (posterior circular ciliated ring) drives swimming locomotion in Tornaria.',
    },
    {
      id: 'u1-fc6',
      tag: 'Classification',
      question: 'Give one example each of Class Thaliacea and Class Larvacea.',
      answer: '**Thaliacea:** *Salpa* / *Doliolum* / *Pyrosoma*. **Larvacea:** *Oikopleura*.',
    },
  ],
};

export default unit1;
