export const unit3 = {
  id: 'unit-3',
  number: 3,
  shortTitle: 'Vertebrate Classification & Adaptations',
  title: 'UNIT III: Classification & General Characteristics of Vertebrates',
  subtitle:
    'Classification up to Orders (Pisces to Mammalia), Poisonous vs. Non-poisonous Snakes & Biting Mechanism, Neoteny & Paedogenesis, Bird Migration, and Mammalian Dentition.',
  lectures: 8,
  hasSnakeKey: true,
  hasDentalExplorer: true,
  topics: [
    {
      id: 'u3-classification',
      title: '1. General Characters & Classification of Vertebrate Classes (Up to Order)',
      examTags: ['Long Answer - 15M'],
      summary:
        'Diagnostic characters and order-level classification of Pisces, Amphibia, Reptilia, Aves, and Mammalia with classic Indian and global examples.',
      pointers: [
        {
          id: 'u3-class-pisces',
          title: 'Superclass Pisces (Chondrichthyes & Osteichthyes)',
          points: [
            {
              text: '**Chondrichthyes (Cartilaginous Fishes):** Endoskeleton cartilaginous, **placoid scales**, **5–7 pairs of gill slits without operculum**, ventral mouth, **heterocercal tail**, **claspers** in males, **no swim bladder**.',
              subpoints: [
                '**Order Selachii (Pleurotremata / Sharks):** Lateral gill slits, spindle-shaped body (*Scoliodon*, *Sphyrna*).',
                '**Order Batoidei (Hypotremata / Rays & Skates):** Dorso-ventrally flattened, ventral gill slits (*Torpedo* [electric ray], *Trygon* [sting ray], *Pristis*).',
                '**Order Chimaeriformes (Holocephali):** Gill slits covered by operculum, rat-like tail (*Chimaera* — King of Herrings).',
              ],
            },
            {
              text: '**Osteichthyes (Bony Fishes):** Bony endoskeleton, **cycloid/ctenoid/ganoid scales**, **4 pairs of gills covered by operculum**, **swim bladder** present, **homocercal** (or diphycercal) tail.',
              subpoints: [
                '**Order Acipenseriformes:** Ganoid scutes, heterocercal tail (*Acipenser* — Sturgeon).',
                '**Order Cypriniformes:** Weberian ossicles, toothless jaws (*Labeo rohita*, *Catla*, *Clarias*).',
                '**Order Anguilliformes:** Eel-like body, pelvic fins absent (*Anguilla* — Freshwater eel).',
                '**Order Syngnathiformes:** Tubular snout, male brood pouch (*Hippocampus* — Sea horse, *Syngnathus*).',
                '**Order Perciformes:** Spiny-rayed fins (*Anabas* — Climbing perch, *Channa*).',
                '**Order Dipnoi (Lungfishes):** **Diphycercal** tail, internal nostrils, **lungs** (*Protopterus*, *Lepidosiren*, *Neoceratodus*).',
              ],
            },
          ],
        },
        {
          id: 'u3-class-amphibia',
          title: 'Class Amphibia (Living Orders — Lissamphibia)',
          points: [
            {
              text: '**General Characters:** Poikilothermic, **moist glandular skin without scales**, **3-chambered heart** (2 auricles, 1 ventricle), **dicondylic skull**, 10 pairs cranial nerves, **mesonephric kidney**.',
            },
            {
              text: '**Order 1. Gymnophiona (Apoda):** Limbless, worm-like, burrowing, blind, dermal scales embedded in skin annuli (*Ichthyophis*, *Uraeotyphlus*).',
            },
            {
              text: '**Order 2. Urodela (Caudata):** Lizard-like with **persistent tail** and 2 pairs of equal limbs (*Salamandra*, *Ambystoma* [Axolotl], *Necturus*, *Triturus*).',
            },
            {
              text: '**Order 3. Anura (Salientia):** **Tailless** adults, hindlimbs elongated for leaping, external fertilization, **tadpole larva** (*Rana tigrina*, *Bufo*, *Hyla*, *Rhacophorus*).',
            },
          ],
        },
        {
          id: 'u3-class-reptilia',
          title: 'Class Reptilia (Living Orders)',
          points: [
            {
              text: '**General Characters:** Poikilothermic, dry cornified skin with **epidermal scales/scutes**, **monocondylic skull**, **cleidoic (amniotic) eggs**, **metanephric kidney** (uricotelic), 12 pairs cranial nerves.',
            },
            {
              text: '**Order 1. Chelonia (Testudines):** Body encased in dorsal **carapace** & ventral **plastron**; toothless jaws with horny beak (*Testudo* [Tortoise], *Chelone* [Turtle], *Trionyx*).',
            },
            {
              text: '**Order 2. Rhynchocephalia:** Living fossil with **3rd parietal eye**, amphicoelous vertebrae (*Sphenodon punctatum* — Tuatara of New Zealand).',
            },
            {
              text: '**Order 3. Squamata:** Epidermal scales shed by **ecdysis**; movable **quadrate** (streptostylic skull). Suborder **Lacertilia** (Lizards: *Calotes*, *Hemidactylus*, *Chamaeleon*, *Varanus*) & Suborder **Ophidia** (Snakes: *Naja*, *Vipera*, *Python*).',
            },
            {
              text: '**Order 4. Crocodilia:** **4-chambered heart**, **thecodont teeth**, muscular diaphragm-like septum (*Crocodylus*, *Gavialis* [Gharial], *Alligator*).',
            },
          ],
        },
        {
          id: 'u3-class-aves',
          title: 'Class Aves (Major Orders)',
          points: [
            {
              text: '**General Characters:** Homeothermic, **feathers**, forelimbs modified into **wings**, **pneumatic bones**, toothless **beak**, **4-chambered heart**, **air sacs** (double respiration), **synsacrum** & **pygostyle**.',
            },
            {
              text: '**Superorder Palaeognathae (Ratitae — Flightless):** Raft-like sternum **without keel**, reduced wings (*Struthio* [Ostrich], *Dromaius* [Emu], *Apteryx* [Kiwi]).',
            },
            {
              text: '**Superorder Neognathae (Carinatae — Flying):** Keeled sternum (**carina**), well-developed flight muscles:',
              subpoints: [
                '**Columbiformes:** *Columba livia* (Pigeon); **Psittaciformes:** *Psittacula* (Parrot); **Galliformes:** *Pavo cristatus* (Peacock); **Falconiformes:** *Milvus* (Kite); **Strigiformes:** *Bubo* (Owl); **Passeriformes:** *Passer* (Sparrow), *Corvus* (Crow); **Sphenisciformes:** *Aptenodytes* (Penguin).',
              ],
            },
          ],
        },
        {
          id: 'u3-class-mammalia',
          title: 'Class Mammalia (Subclasses & Key Orders)',
          points: [
            {
              text: '**General Characters:** Homeothermic, **hair**, **mammary glands**, **muscular diaphragm**, **7 cervical vertebrae**, **dicondylic skull**, **enucleated biconcave RBCs**, **3 ear ossicles** (malleus, incus, stapes).',
            },
            {
              text: '**Subclass Prototheria (Order Monotremata):** **Egg-laying** mammals with **cloaca**, no pinna, nippleless mammary glands (*Ornithorhynchus* [Platypus], *Tachyglossus* [Echidna]).',
            },
            {
              text: '**Subclass Theria — Infraclass Metatheria (Order Marsupialia):** Viviparous, **marsupium (brood pouch)**, yolk-sac placenta (*Macropus* [Kangaroo], *Didelphis* [Opossum]).',
            },
            {
              text: '**Subclass Theria — Infraclass Eutheria (Placental Mammals):** True **chorioallantoic placenta**, corpus callosum present:',
              subpoints: [
                '**Insectivora:** *Suncus*; **Chiroptera:** *Pteropus* (Bat); **Rodentia:** *Rattus*, *Funambulus*; **Lagomorpha:** *Oryctolagus* (Rabbit); **Carnivora:** *Panthera*, *Canis*; **Proboscidea:** *Elephas*; **Perissodactyla:** *Equus* (Horse); **Artiodactyla:** *Bos*, *Camelus*; **Cetacea (`[4M]`):** *Balaenoptera* (Blue Whale), *Delphinus* (Dolphin) — fish-like streamlined body, **blubber** (no hair/sweat glands), forelimbs → **flippers**, hindlimbs absent, horizontal **tail fluke**, dorsal **blowhole**, **echolocation**; **Primates:** *Macaca*, *Homo sapiens*.',
              ],
            },
          ],
        },
        {
          id: 'u3-caudal-fins',
          title: 'Types of Caudal Fins in Fishes',
          tag: 'Short Note - 4M',
          points: [
            {
              text: '**Functional Role:** The caudal (tail) fin is the **primary propulsive organ** and rudder in fishes; its internal skeletal support reflects evolutionary grade.',
            },
            {
              text: '**1. Diphycercal (Protocercal) Tail:** Primitive, both externally and internally **symmetrical**; vertebral column extends straight to the posterior tip, dividing the fin into equal dorsal and ventral lobes (e.g., **Dipnoi / Lungfishes** like *Protopterus*, **Cyclostomes** like *Petromyzon*, *Latimeria*).',
            },
            {
              text: '**2. Heterocercal Tail:** Both externally and internally **asymmetrical**; posterior end of vertebral column bends sharply **upward** into the larger dorsal **epicaudal lobe**, while the ventral **hypocaudal lobe** is smaller (e.g., **Chondrichthyes** like *Scoliodon*, Sturgeons *Acipenser*).',
              subpoints: [
                '**Hydrodynamics:** Generates **upward lift** at the tail (counteracting sinking in sharks that lack a swim bladder!).',
              ],
            },
            {
              text: '**3. Hypocercal (Reversed Heterocercal):** Vertebral column bends **downward** into a larger ventral lobe (seen in extinct **Ostracoderms** like *Pteraspis*).',
            },
            {
              text: '**4. Homocercal Tail:** Externally **symmetrical** (equal dorsal & ventral lobes), but **internally asymmetrical** — terminal vertebrae fuse into an upward-tilted **urostyle** with **hypural bones** supporting fin rays (e.g., most advanced **Teleosts** — *Labeo*, *Catla*, *Salmo*).',
            },
          ],
        },
        {
          id: 'u3-fish-migration',
          title: 'Catadromous vs. Anadromous Migration in Fishes',
          tag: 'Short Note - 4M',
          points: [
            {
              text: '**Definition:** **Diadromous migration** is regular, cyclic movement of fishes between **freshwater and marine** habitats for feeding or breeding, requiring profound **osmoregulatory remodeling** (chloride cells, prolactin, cortisol).',
            },
            {
              text: '**1. Catadromous Migration (Freshwater → Sea):** Fishes spend adult feeding life in **freshwater rivers/ponds** and migrate to the **ocean** solely to spawn.',
              subpoints: [
                '**Classic Example — Freshwater Eel (*Anguilla anguilla*, *A. rostrata*):** Adult **Yellow eels** transform into **Silver eels** (enlarged eyes, fat reserves, gut degenerates), migrate ~5,000 km to the **Sargasso Sea** (Atlantic), spawn at 400 m depth, and **die (semelparous)**.',
                '**Larval Return:** Leaf-like transparent **Leptocephalus larva** drifts via Gulf Stream for 1–3 years → metamorphoses into **Glass eel → Elver** and swims back upstream into freshwater.',
              ],
            },
            {
              text: '**2. Anadromous Migration (Sea → Freshwater):** Fishes grow and mature in **marine waters** and migrate upstream into **freshwater rivers** to spawn.',
              subpoints: [
                '**Examples:** **Atlantic/Pacific Salmon (*Salmo*, *Oncorhynchus*)**, **Hilsa (*Tenualosa ilisha*)**, **Lamprey (*Petromyzon*)**, and **Sturgeon (*Acipenser*)**.',
                '**Homing:** Guided by **olfactory imprinting** of natal stream water chemistry and geomagnetic cues.',
              ],
            },
          ],
        },
        {
          id: 'u3-parental-care',
          title: 'Parental Care in Amphibia',
          tag: 'Short Note - 2M/4M',
          points: [
            {
              text: '**Adaptive Significance:** Amphibians lay soft, shell-less **anamniotic eggs** vulnerable to predators, fungi, and desiccation; parental care dramatically increases offspring survival.',
            },
            {
              text: '**1. Selection of Safe Sites & Nests:**',
              subpoints: [
                '**Mud / Leaf Nests:** *Hyla faber* (Gladiator frog) builds circular **mud craters** in shallow water; *Rhacophorus* (Tree frog) beats secretions into **foam nests** overhanging water.',
                '**Burrow Guarding:** *Ichthyophis* (Apoda) **coils its body around eggs** in damp soil burrows until hatching.',
              ],
            },
            {
              text: '**2. Direct Carrying on or inside Body:**',
              subpoints: [
                '**Midwife Toad (*Alytes obstetricans*):** Male winds fertilized **egg strings around his hindlegs**, keeps them moist, and releases tadpoles into water.',
                '**Surinam Toad (*Pipa americana*):** Eggs sink into spongy **dorsal skin pockets** of female; young emerge as miniature froglets.',
                '**Darwin’s Frog (*Rhinoderma darwinii*):** Male swallows tadpoles into his **enlarged vocal sac** where they complete metamorphosis.',
                '**Gastric Brooding (*Rheobatrachus*):** Female broods embryos inside her **stomach** (acid secretion inhibited by **prostaglandin E2**).',
              ],
            },
          ],
        },
        {
          id: 'u3-reptile-skulls',
          title: 'Anapsid vs. Diapsid Skull in Reptiles (Temporal Fossae)',
          tag: '2M Distinction',
          points: [
            {
              text: '**Basis of Classification:** Amniote skulls are classified by the number and position of **temporal fossae (vacuities)** — openings behind the orbit that allow **jaw adductor muscles** to bulge and lengthen for a stronger bite.',
            },
            {
              text: '**1. Anapsid Skull:** **No temporal fossae** behind the orbit; solid continuous dermal skull roof (e.g., **Order Chelonia** — Turtles *Chelone*, Tortoises *Testudo*, and extinct Cotylosaurs).',
            },
            {
              text: '**2. Diapsid Skull:** **Two temporal fossae** on each side behind the orbit — **supratemporal (upper)** and **infratemporal (lower)** separated by postorbital–squamosal bar (e.g., *Sphenodon*, **Crocodiles**, **Lizards & Snakes** [modified diapsid with lost lower/both bars], and **Birds**).',
            },
            {
              text: '**3. Synapsid Skull (Mammalian Line):** **Single lower (lateral) temporal fossa** bounded above by postorbital–squamosal bar (extinct **Pelycosaurs, Therapsids → Mammals**).',
            },
            {
              text: '**4. Parapsid / Euryapsid Skull:** **Single upper temporal fossa** (extinct marine reptiles like **Ichthyosaurs & Plesiosaurs**).',
            },
          ],
        },
        {
          id: 'u3-archaeopteryx',
          title: '*Archaeopteryx lithographica* (Connecting Link)',
          tag: 'Short Note - 4M',
          points: [
            {
              text: '**Discovery & Age:** Discovered in **1861** in **Upper Jurassic (~150 Ma) Solnhofen lithographic limestone** (Bavaria, Germany); crow-sized transitional fossil (**missing link / connecting link**) between **theropod reptiles and birds**.',
            },
            {
              text: '**Reptilian Characters (Primitive):**',
              subpoints: [
                'Jaws bearing **thecodont conical teeth** (no horny beak).',
                '**Long, lizard-like bony tail** of ~20 free **caudal vertebrae** (no pygostyle).',
                'Forelimbs with **3 free digits ending in sharp claws**; solid (non-pneumatic) bones.',
                '**Flat, keel-less sternum**; **amphicoelous vertebrae**; abdominal ribs (**gastralia**).',
              ],
            },
            {
              text: '**Avian Characters (Derived):**',
              subpoints: [
                'Body covered with **true asymmetrical contour & flight feathers** (remiges on wings, rectrices on tail).',
                'Forelimbs modified into **wings**; clavicles fused into V-shaped **furcula (wishbone)**.',
                '**Opposable hallux (1st toe)** on foot for perching; **fused tarsometatarsus**.',
              ],
            },
            {
              text: '**Evolutionary Significance:** Demonstrates **mosaic evolution** — feathers and flight evolved **before** tooth loss, tail reduction, and keeled sternum.',
            },
          ],
        },
        {
          id: 'u3-bird-flight',
          title: 'Flight Adaptations in Birds',
          tag: 'Long Answer - 8M',
          points: [
            {
              text: '**1. Morphological Adaptations:**',
              subpoints: [
                '**Spindle-shaped (streamlined) body** minimizes air resistance; center of gravity lies low and central.',
                '**Feathers:** Lightweight, waterproof, insulating, interlocking **contour feathers** form broad **wings (airfoils)** and **tail (rectrices for steering/braking)**.',
                '**Bipedalism & Mobile Neck:** Forelimbs completely freed as **wings**; long flexible **S-shaped neck** + **horny beak** replace hands.',
              ],
            },
            {
              text: '**2. Skeletal & Muscular Adaptations (Strength + Lightness):**',
              subpoints: [
                '**Pneumatic Bones:** Hollow medullary cavities filled with **air spaces** and internal struts (**trabeculae**).',
                '**Keeled Sternum (Carina):** Boat-shaped breastbone with deep median **keel** providing attachment for massive **pectoralis major** (downstroke) and **pectoralis minor / supracoracoideus** (upstroke via **triosseal canal** pulley).',
                '**Rigid Trunk Fusion:** **Synsacrum** (fused thoracic/lumbar/sacral/caudal vertebrae), **pygostyle** (tail-feather support), **furcula** (spring-like wishbone), **carpometacarpus**, and **tibiotarsus/tarsometatarsus**; **uncinate processes** on ribs.',
              ],
            },
            {
              text: '**3. Physiological & Visceral Weight-Reduction Adaptations:**',
              subpoints: [
                '**Respiratory:** Compact lungs + **9 Air Sacs** provide **unidirectional double respiration** for continuous O₂ supply at high altitude.',
                '**Circulatory & Thermoregulatory:** Large **4-chambered heart**, rapid pulse, high **BMR (40–42°C)**.',
                '**Weight Reduction:** **No teeth** (replaced by gizzard), **no urinary bladder** (uricotelic semi-solid excreta), **single left ovary & oviduct** in females, **no gall bladder** in pigeons.',
                '**Sensory & Nervous:** Huge **optic lobes** (acute vision + **pecten**), huge **convoluted cerebellum** (3D flight balance).',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'u3-snakes',
      title: '2. Poisonous vs. Non-Poisonous Snakes & Biting Mechanism',
      examTags: ['Long Answer - 15M', 'Diagram Important'],
      summary:
        'Morphological identification key using tail & scale patterns, venom apparatus, fang classification, and kinetic skull mechanics during a snake bite.',
      pointers: [
        {
          id: 'u3-snake-id',
          title: 'Identification Key: Poisonous vs. Non-Poisonous Snakes',
          points: [
            {
              text: '**1. Tail:** **Laterally compressed (oar-like)** → Always **Poisonous Sea Snake** (*Hydrophis*). **Cylindrical/tapering** → check belly scales.',
            },
            {
              text: '**2. Ventral (Belly) Scales:** **Small, narrow** (do not span full belly width) → **Non-Poisonous** (*Python*, *Typhlops*, *Eryx*). **Broad transverse plates** spanning full belly width → check head scales.',
            },
            {
              text: '**3. Head Scales (when belly plates are broad):**',
              subpoints: [
                '**Small scales on triangular head + Loreal Pit** (between eye & nostril) → **Pit Viper** (Poisonous, *Trimeresurus*).',
                '**Small scales on triangular head, NO Loreal Pit** → **Pitless Viper** (Poisonous, *Vipera russelli*, *Echis*).',
                '**Large Head Shields:** Check **3rd supralabial** touching eye & nostril → **Cobra** (*Naja*); check **enlarged hexagonal vertebral scales + largest 4th infralabial** → **Krait** (*Bungarus*); otherwise mostly **Non-Poisonous** (*Ptyas*, *Natrix*).',
              ],
            },
          ],
        },
        {
          id: 'u3-snake-fangs',
          title: 'Venom Apparatus & Types of Fangs',
          tag: 'Short Note - 5M',
          points: [
            {
              text: '**Venom Glands:** Pair of modified **superior labial (parotid) salivary glands** behind eyes; duct opens at the base of the fang. Venom is **neurotoxic** (Cobra, Krait, Sea snake) or **hemotoxic/vasculotoxic** (Vipers).',
            },
            {
              text: '**1. Solenoglyphous:** Single pair of **long, hollow, movable/foldable fangs** on short rotatable maxilla (e.g., **Vipers** — *Vipera*, *Crotalus*).',
            },
            {
              text: '**2. Proteroglyphous:** Short, **permanently erect, grooved/tubular fangs** at the **anterior** end of maxilla (e.g., **Cobra, Krait, Sea Snakes**).',
            },
            {
              text: '**3. Opisthoglyphous:** Enlarged grooved fangs at the **posterior** end of maxilla (mildly venomous rear-fanged colubrids, e.g., *Dryophis*, *Boiga*).',
            },
            {
              text: '**4. Aglyphous:** All teeth solid, uniform, ungrooved; **no fangs** (Non-poisonous snakes, e.g., *Python*, *Ptyas*).',
            },
          ],
        },
      ],
    },
    {
      id: 'u3-neoteny',
      title: '3. Neoteny and Paedogenesis (Axolotl Larva)',
      examTags: ['Short Note - 5M', 'Long Answer - 15M'],
      summary:
        'Retention of larval characters into sexual maturity, exemplified by the Axolotl larva of *Ambystoma tigrinum*, and its hormonal & environmental regulation.',
      pointers: [
        {
          id: 'u3-neoteny-def',
          title: 'Definitions & Types of Neoteny (Kollmann, 1884)',
          points: [
            {
              text: '**Neoteny:** Retention of **larval/juvenile somatic characters** beyond the normal period of metamorphosis (slowing of somatic development relative to reproductive development).',
            },
            {
              text: '**Paedogenesis:** Attainment of **sexual maturity and reproduction in the larval stage** itself (e.g., **Axolotl larva** of *Ambystoma tigrinum* reproduces while retaining external gills and tail fin).',
            },
            {
              text: '**1. Partial Neoteny:** Temporary delay in metamorphosis due to harsh winter or drought (e.g., *Rana* tadpoles wintering before metamorphosing).',
            },
            {
              text: '**2. Intermediate Neoteny:** Larva reproduces sexually (**paedogenesis**) but **can metamorphose** into adult if treated with **thyroxine** or iodine (e.g., **Axolotl larva** of *Ambystoma*).',
            },
            {
              text: '**3. Total (Obligate) Neoteny:** Permanent retention of larval gills throughout life; **never metamorphoses** even with thyroxine due to tissue insensitivity (e.g., *Necturus*, *Proteus*, *Siren*).',
            },
          ],
        },
        {
          id: 'u3-neoteny-factors',
          title: 'Hormonal & Environmental Factors',
          points: [
            {
              text: '**Hormonal Cause:** **Hypothyroidism** — insufficient **thyroxine (T4/T3)** secretion from thyroid gland, or failure of hypothalamus/pituitary (**TSH**) to stimulate thyroid.',
            },
            {
              text: '**Environmental Factors:** **Iodine deficiency** in mountain lakes (Lake Xochimilco, Mexico), **low water temperature** (suppresses thyroid), and abundant aquatic food making terrestrial migration disadvantageous.',
            },
            {
              text: '**Evolutionary Significance:** Basis of **Garstang’s Paedomorphosis theory** for vertebrate origin from ascidian tadpole.',
            },
          ],
        },
      ],
    },
    {
      id: 'u3-migration',
      title: '4. Migration in Birds',
      examTags: ['Long Answer - 15M', 'Short Note - 5M'],
      summary:
        'Regular seasonal two-way movement of birds between breeding and wintering grounds, navigation cues, and adaptive significance.',
      pointers: [
        {
          id: 'u3-mig-types',
          title: 'Types & Causes of Bird Migration',
          points: [
            {
              text: '**Types:** **Latitudinal** (North–South, e.g., Arctic Tern *Sterna paradisaea* — 35,000+ km/yr, Siberian Crane to Bharatpur), **Altitudinal** (mountain slopes to valleys in winter), **Longitudinal** (East–West), and **Vagrant/Irregular**.',
            },
            {
              text: '**Proximate Causes (Triggers):** **Photoperiod** (day-length changes detected by hypothalamus → **pituitary gonadotropins** → gonadal maturation + **premigratory fat deposition** / *Zugunruhe* restlessness).',
            },
            {
              text: '**Ultimate Causes:** Scarcity of food, extreme cold, and reduced daylight hours for foraging in winter.',
            },
          ],
        },
        {
          id: 'u3-mig-nav',
          title: 'Navigation Mechanisms & Significance',
          points: [
            {
              text: '**Navigation Cues:** **Sun compass** (diurnal migrants), **Star/Celestial compass** (nocturnal migrants), **Geomagnetic field** (cryptochrome/magnetite receptors), **Topographical landmarks** (rivers, coastlines), and **Olfactory cues**.',
            },
            {
              text: '**Significance:** Ensures **continuous food supply**, **favourable breeding climate**, **longer daylight hours** for feeding chicks, and reduces interspecific competition.',
            },
          ],
        },
      ],
    },
    {
      id: 'u3-dentition',
      title: '5. Dentition in Mammals',
      examTags: ['Long Answer - 15M', 'Short Note - 5M'],
      summary:
        'Attachment, succession, and crown specialization of mammalian teeth, plus standard dental formulas.',
      pointers: [
        {
          id: 'u3-dent-types',
          title: 'Classification of Mammalian Teeth',
          points: [
            {
              text: '**Morphology:** **Heterodont** (4 distinct types: Incisors, Canines, Premolars, Molars) in most mammals; **Homodont** in toothed whales (*Delphinus*) & armadillos.',
            },
            {
              text: '**Attachment:** **Thecodont** (roots firmly embedded in bony **alveolar sockets** of jawbones).',
            },
            {
              text: '**Succession:** **Diphyodont** (two sets: deciduous/milk teeth replaced by permanent teeth); **Monophyodont** in marsupials/toothed whales; **Polyphyodont** in lower vertebrates.',
            },
            {
              text: '**Cusp Patterns (Cheek Teeth):** **Bunodont** (rounded cusps — Human, Pig), **Secodont** (cutting carnassials — Dog, Cat), **Selenodont** (crescentic ridges — Cow, Deer), **Lophodont** (transverse ridges — Elephant, Horse).',
            },
          ],
        },
      ],
    },
  ],
  mindMaps: [
    {
      id: 'mm-pisces',
      tabLabel: 'Pisces',
      title: 'Classification of Superclass Pisces',
      root: {
        id: 'p-root',
        label: 'Superclass Pisces',
        note: 'Aquatic, gills, fins, 2-chambered venous heart',
        children: [
          {
            id: 'p-chon',
            label: 'Class Chondrichthyes',
            note: 'Cartilaginous, placoid scales, no operculum',
            children: [
              { id: 'p-sel', label: 'Order Selachii', note: 'Sharks (*Scoliodon*, *Sphyrna*)' },
              { id: 'p-bat', label: 'Order Batoidei', note: 'Rays & Skates (*Torpedo*, *Trygon*)' },
              { id: 'p-chi', label: 'Order Chimaeriformes', note: 'Ratfish (*Chimaera*)' },
            ],
          },
          {
            id: 'p-ost',
            label: 'Class Osteichthyes',
            note: 'Bony, operculum, swim bladder, cycloid/ctenoid scales',
            children: [
              { id: 'p-acip', label: 'Order Acipenseriformes', note: 'Sturgeon (*Acipenser*)' },
              { id: 'p-cyp', label: 'Order Cypriniformes', note: 'Carps & Catfish (*Labeo*, *Clarias*)' },
              { id: 'p-ang', label: 'Order Anguilliformes', note: 'Eels (*Anguilla*)' },
              { id: 'p-syn', label: 'Order Syngnathiformes', note: 'Sea horse (*Hippocampus*)' },
              { id: 'p-perc', label: 'Order Perciformes', note: 'Perches (*Anabas*, *Channa*)' },
              { id: 'p-dip', label: 'Order Dipnoi', note: 'Lungfishes (*Protopterus*, *Neoceratodus*)' },
            ],
          },
        ],
      },
    },
    {
      id: 'mm-amphibia',
      tabLabel: 'Amphibia',
      title: 'Classification of Class Amphibia',
      root: {
        id: 'a-root',
        label: 'Class Amphibia (Lissamphibia)',
        note: 'Moist glandular skin, 3-chambered heart, dicondylic skull',
        children: [
          { id: 'a-apo', label: 'Order Gymnophiona (Apoda)', note: 'Limbless burrowing (*Ichthyophis*)' },
          { id: 'a-uro', label: 'Order Urodela (Caudata)', note: 'Tailed (*Salamandra*, *Ambystoma*, *Necturus*)' },
          { id: 'a-anu', label: 'Order Anura (Salientia)', note: 'Tailless (*Rana*, *Bufo*, *Hyla*)' },
        ],
      },
    },
    {
      id: 'mm-reptilia',
      tabLabel: 'Reptilia',
      title: 'Classification of Class Reptilia',
      root: {
        id: 'r-root',
        label: 'Class Reptilia',
        note: 'Epidermal scales, cleidoic egg, monocondylic skull',
        children: [
          { id: 'r-che', label: 'Order Chelonia', note: 'Carapace & Plastron (*Testudo*, *Chelone*)' },
          { id: 'r-rhy', label: 'Order Rhynchocephalia', note: '3rd parietal eye (*Sphenodon*)' },
          {
            id: 'r-squ',
            label: 'Order Squamata',
            note: 'Movable quadrate, ecdysis',
            children: [
              { id: 'r-lac', label: 'Suborder Lacertilia', note: 'Lizards (*Calotes*, *Varanus*)' },
              { id: 'r-oph', label: 'Suborder Ophidia', note: 'Snakes (*Naja*, *Vipera*, *Python*)' },
            ],
          },
          { id: 'r-cro', label: 'Order Crocodilia', note: '4-chambered heart, thecodont (*Crocodylus*, *Gavialis*)' },
        ],
      },
    },
    {
      id: 'mm-aves',
      tabLabel: 'Aves',
      title: 'Classification of Class Aves',
      root: {
        id: 'av-root',
        label: 'Class Aves',
        note: 'Feathers, pneumatic bones, 4-chambered heart, air sacs',
        children: [
          { id: 'av-rat', label: 'Palaeognathae (Ratitae)', note: 'Flightless, keel-less sternum (*Struthio*, *Apteryx*)' },
          {
            id: 'av-car',
            label: 'Neognathae (Carinatae)',
            note: 'Flying birds with keeled sternum',
            children: [
              { id: 'av-col', label: 'Columbiformes', note: '*Columba* (Pigeon)' },
              { id: 'av-psi', label: 'Psittaciformes', note: '*Psittacula* (Parrot)' },
              { id: 'av-gal', label: 'Galliformes', note: '*Pavo* (Peacock)' },
              { id: 'av-pas', label: 'Passeriformes', note: '*Passer*, *Corvus*' },
            ],
          },
        ],
      },
    },
    {
      id: 'mm-mammalia',
      tabLabel: 'Mammalia',
      title: 'Classification of Class Mammalia',
      root: {
        id: 'm-root',
        label: 'Class Mammalia',
        note: 'Hair, mammary glands, diaphragm, enucleated RBCs',
        children: [
          { id: 'm-pro', label: 'Prototheria (Monotremata)', note: 'Egg-laying (*Ornithorhynchus*, *Tachyglossus*)' },
          { id: 'm-met', label: 'Metatheria (Marsupialia)', note: 'Pouched (*Macropus*, *Didelphis*)' },
          {
            id: 'm-eut',
            label: 'Eutheria (Placentalia)',
            note: 'True chorioallantoic placenta',
            children: [
              { id: 'm-chi', label: 'Chiroptera', note: 'Bats (*Pteropus*)' },
              { id: 'm-rod', label: 'Rodentia & Lagomorpha', note: '*Rattus*, *Oryctolagus*' },
              { id: 'm-car', label: 'Carnivora', note: '*Panthera*, *Canis*' },
              { id: 'm-ung', label: 'Perissodactyla & Artiodactyla', note: '*Equus*, *Bos*' },
              { id: 'm-pri', label: 'Primates & Proboscidea', note: '*Homo*, *Elephas*' },
            ],
          },
        ],
      },
    },
  ],
  walkthroughs: [
    {
      id: 'wt-snake-bite',
      title: 'Step-by-Step: Biting Mechanism of a Poisonous Snake (Viper)',
      subtitle: 'Kinetic streptostylic skull mechanics & muscular venom injection',
      steps: [
        {
          shortLabel: 'Mouth Opening',
          title: 'Contraction of Digastric Muscle',
          badge: 'Step 1 · Initiation',
          visualNote: 'The **digastric muscle** contracts, pulling the posterior end of the lower jaw up and dropping the anterior mandible downward to open the mouth widely.',
          points: [
            'Lower jaw rotates downward around the **quadrate-articular joint**.',
            'Prepares the upper jaw kinetic chain for forward rotation.',
          ],
        },
        {
          shortLabel: 'Fang Erection',
          title: 'Protractor Pterygoidei Pushes Palatal Chain Forward',
          badge: 'Step 2 · Skull Kinetics',
          visualNote: 'The **quadrate** swings forward, pushing the **pterygoid**, **ectopterygoid**, and **palatine** anteriorly; this rotates the **maxilla** by 90°!',
          points: [
            'In **Solenoglyphous** vipers, the horizontally folded **fangs snap upright (erect)** perpendicular to the upper jaw.',
            'Simultaneously, the **supratemporal** and **squamosal** provide flexible cranial kinesis.',
          ],
        },
        {
          shortLabel: 'Strike & Penetration',
          title: 'Forward Lunge & Fang Piercing',
          badge: 'Step 3 · Strike',
          visualNote: 'Snake lunges forward with jaws wide open (~180°); **erect hollow fangs** pierce deep into the prey’s tissue.',
          points: [
            'Backward-curved palatine/pterygoid teeth help grip the prey.',
          ],
        },
        {
          shortLabel: 'Venom Injection',
          title: 'Temporal & Masseter Muscles Squeeze Venom Gland',
          badge: 'Step 4 · Envenomation',
          visualNote: 'Contraction of **anterior temporalis / masseter muscles** (compressor glandulae) squeezes the **poison gland**, forcing venom through the **venom duct** and out the **fang tip**.',
          points: [
            'Works like a **hypodermic syringe** injecting neurotoxic or hemotoxic venom.',
          ],
        },
        {
          shortLabel: 'Retraction',
          title: 'Jaw Closure & Fang Folding',
          badge: 'Step 5 · Reset',
          visualNote: '**Retractor pterygoidei** and **temporalis** pull the pterygoid-maxilla chain backward, folding the fangs back into the **gingival sheath** as the mouth closes.',
          points: [
            'Prey is released (vipers) or held until paralyzed, then swallowed whole.',
          ],
        },
      ],
    },
  ],
  diagrams: [
    {
      id: 'diag-snake-fangs',
      title: '4 Types of Snake Dentition & Fangs',
      tabLabel: 'Snake Fang Types',
      subtitle: 'Click pins 1–4 to compare Solenoglyphous, Proteroglyphous, Opisthoglyphous & Aglyphous fangs',
      viewBox: '0 0 820 270',
      svgElements: [
        // 1. Solenoglyphous (Viper)
        { tag: 'rect', x: '45', y: '65', width: '140', height: '24', rx: '6', fill: '#E2E8F0', stroke: '#475569', strokeWidth: '2' },
        { tag: 'path', d: 'M 75 89 Q 65 155 95 170 Q 95 130 98 89 Z', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'text', x: '115', y: '215', textAnchor: 'middle', fill: '#BE123C', fontSize: '12', fontWeight: 'bold', children: 'SOLENOGLYPHOUS' },
        { tag: 'text', x: '115', y: '232', textAnchor: 'middle', fill: '#64748B', fontSize: '11', children: '(Vipers)' },
        // 2. Proteroglyphous (Cobra/Krait)
        { tag: 'rect', x: '240', y: '65', width: '140', height: '24', rx: '6', fill: '#E2E8F0', stroke: '#475569', strokeWidth: '2' },
        { tag: 'path', d: 'M 262 89 L 258 135 L 274 89 Z', fill: '#FDBA74', stroke: '#C2410C', strokeWidth: '2' },
        { tag: 'polygon', points: '305,89 310,108 315,89', fill: '#94A3B8' },
        { tag: 'polygon', points: '330,89 335,108 340,89', fill: '#94A3B8' },
        { tag: 'polygon', points: '355,89 360,108 365,89', fill: '#94A3B8' },
        { tag: 'text', x: '310', y: '215', textAnchor: 'middle', fill: '#C2410C', fontSize: '12', fontWeight: 'bold', children: 'PROTEROGLYPHOUS' },
        { tag: 'text', x: '310', y: '232', textAnchor: 'middle', fill: '#64748B', fontSize: '11', children: '(Cobra, Krait)' },
        // 3. Opisthoglyphous (Rear-fanged)
        { tag: 'rect', x: '435', y: '65', width: '140', height: '24', rx: '6', fill: '#E2E8F0', stroke: '#475569', strokeWidth: '2' },
        { tag: 'polygon', points: '455,89 460,108 465,89', fill: '#94A3B8' },
        { tag: 'polygon', points: '480,89 485,108 490,89', fill: '#94A3B8' },
        { tag: 'polygon', points: '505,89 510,108 515,89', fill: '#94A3B8' },
        { tag: 'path', d: 'M 542 89 L 555 135 L 558 89 Z', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'text', x: '505', y: '215', textAnchor: 'middle', fill: '#B45309', fontSize: '12', fontWeight: 'bold', children: 'OPISTHOGLYPHOUS' },
        { tag: 'text', x: '505', y: '232', textAnchor: 'middle', fill: '#64748B', fontSize: '11', children: '(Rear-fanged)' },
        // 4. Aglyphous (Non-poisonous)
        { tag: 'rect', x: '630', y: '65', width: '140', height: '24', rx: '6', fill: '#E2E8F0', stroke: '#475569', strokeWidth: '2' },
        { tag: 'polygon', points: '650,89 655,110 660,89', fill: '#0F766E' },
        { tag: 'polygon', points: '675,89 680,110 685,89', fill: '#0F766E' },
        { tag: 'polygon', points: '700,89 705,110 710,89', fill: '#0F766E' },
        { tag: 'polygon', points: '725,89 730,110 735,89', fill: '#0F766E' },
        { tag: 'text', x: '700', y: '215', textAnchor: 'middle', fill: '#0F766E', fontSize: '12', fontWeight: 'bold', children: 'AGLYPHOUS' },
        { tag: 'text', x: '700', y: '232', textAnchor: 'middle', fill: '#64748B', fontSize: '11', children: '(Non-Poisonous)' },
      ],
      hotspots: [
        {
          id: 'fg-soleno',
          x: 86,
          y: 130,
          label: 'Solenoglyphous',
          structure: 'Solenoglyphous Fangs (Vipers)',
          functionText: 'Single pair of **long, hollow, canaliculated, hinged fangs** on rotatable maxilla; fold flat when mouth closes.',
          examRelevance: 'Most efficient **hypodermic-needle** venom delivery (*Vipera*, *Crotalus*).',
        },
        {
          id: 'fg-protero',
          x: 266,
          y: 112,
          label: 'Proteroglyphous',
          structure: 'Proteroglyphous Fangs (Elapids)',
          functionText: 'Short, **permanently erect**, anteriorly grooved/tubular fangs at front of maxilla.',
          examRelevance: 'Found in **Cobra (*Naja*), Krait (*Bungarus*), Sea snakes (*Hydrophis*)**.',
        },
        {
          id: 'fg-opistho',
          x: 550,
          y: 112,
          label: 'Opisthoglyphous',
          structure: 'Opisthoglyphous Fangs (Rear-Fanged)',
          functionText: 'Small grooved fangs located at the **posterior end** of maxilla; must chew prey to inject mild venom.',
          examRelevance: 'Seen in *Dryophis* (Whip snake), *Boiga*.',
        },
        {
          id: 'fg-aglyph',
          x: 695,
          y: 102,
          label: 'Aglyphous',
          structure: 'Aglyphous Dentition (No Fangs)',
          functionText: 'All maxillary teeth are **uniform, solid, ungrooved**; no venom apparatus.',
          examRelevance: 'Characteristic of **non-poisonous snakes** (*Python*, *Ptyas*).',
        },
      ],
    },
    {
      id: 'diag-axolotl',
      title: 'Axolotl Larva of *Ambystoma* (Neoteny & Paedogenesis)',
      tabLabel: 'Axolotl Larva',
      subtitle: 'Click pins 1–4 to inspect retained larval traits & gonadal maturity',
      viewBox: '0 0 800 280',
      svgElements: [
        // Body + Tail fin
        { tag: 'path', d: 'M 110 140 C 110 100, 220 95, 380 110 C 520 120, 650 85, 750 140 C 650 195, 520 160, 380 170 C 220 185, 110 180, 110 140 Z', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2.5' },
        // 3 pairs feathery external gills
        { tag: 'path', d: 'M 185 110 Q 160 65 135 55 M 195 106 Q 180 55 160 42 M 205 106 Q 202 58 188 45', fill: 'none', stroke: '#E11D48', strokeWidth: '4', strokeLinecap: 'round' },
        // Eye (no eyelids)
        { tag: 'circle', cx: '142', cy: '126', r: '7', fill: '#0F172A' },
        // Limbs
        { tag: 'path', d: 'M 235 170 L 220 212 M 390 165 L 385 208', stroke: '#B45309', strokeWidth: '7', strokeLinecap: 'round' },
        // Mature gonads inside trunk
        { tag: 'ellipse', cx: '320', cy: '142', rx: '28', ry: '14', fill: '#A855F7', stroke: '#6B21A8', strokeWidth: '2' },
      ],
      hotspots: [
        {
          id: 'ax-gills',
          x: 170,
          y: 70,
          label: '3 External Gills',
          structure: '3 Pairs of Feathery External Gills',
          functionText: 'Retained **aquatic respiratory organs** due to **thyroxine/iodine deficiency**.',
          examRelevance: 'Classic **neotenic** somatic feature.',
        },
        {
          id: 'ax-eyes',
          x: 142,
          y: 126,
          label: 'Lidless Eyes',
          structure: 'Small Eyes Without Eyelids',
          functionText: 'Larval aquatic eye lacking movable eyelids (eyelids develop only after thyroxine-induced metamorphosis).',
          examRelevance: 'Distinguishes larva from terrestrial adult *Ambystoma*.',
        },
        {
          id: 'ax-gonads',
          x: 320,
          y: 142,
          label: 'Mature Gonads',
          structure: 'Functionally Mature Gonads (Paedogenesis)',
          functionText: 'Ovaries/testes mature and produce viable gametes **while still in larval body**.',
          examRelevance: 'Defines **Paedogenesis** (larval sexual reproduction).',
        },
        {
          id: 'ax-tailfin',
          x: 620,
          y: 140,
          label: 'Caudal Fin',
          structure: 'Compressed Tail with Dorsal & Ventral Fins',
          functionText: 'Laterally flattened swimming tail with continuous median fin fold.',
          examRelevance: 'Resorbed if treated with **thyroxine**.',
        },
      ],
    },
    {
      id: 'diag-snake-scales',
      title: 'Visual Key: Poisonous vs. Non-Poisonous Snake Scales',
      tabLabel: 'Snake Scale Key',
      subtitle: 'Click pins 1–4 to inspect Tail, Belly Plates, Viper Loreal Pit, and Cobra/Krait Head Shields',
      viewBox: '0 0 820 270',
      svgElements: [
        // 1. Compressed Sea Snake Tail
        { tag: 'path', d: 'M 50 110 L 145 95 C 165 95, 165 155, 145 155 L 50 140 Z', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2.5' },
        { tag: 'text', x: '105', y: '195', textAnchor: 'middle', fill: '#0369A1', fontSize: '12', fontWeight: 'bold', children: 'OAR-LIKE TAIL' },
        // 2. Broad Belly Plates
        { tag: 'rect', x: '235', y: '65', width: '95', height: '105', rx: '12', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2.5' },
        { tag: 'line', x1: '235', y1: '90', x2: '330', y2: '90', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'line', x1: '235', y1: '115', x2: '330', y2: '115', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'line', x1: '235', y1: '140', x2: '330', y2: '140', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'text', x: '282', y: '195', textAnchor: 'middle', fill: '#B45309', fontSize: '12', fontWeight: 'bold', children: 'BROAD VENTRALS' },
        // 3. Pit Viper Head (Loreal Pit)
        { tag: 'path', d: 'M 405 135 L 495 85 L 545 118 L 495 155 Z', fill: '#FECDD3', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'circle', cx: '435', cy: '122', r: '4', fill: '#0F172A' },
        { tag: 'circle', cx: '458', cy: '118', r: '6', fill: '#BE123C' },
        { tag: 'circle', cx: '482', cy: '110', r: '8', fill: '#F59E0B', stroke: '#0F172A', strokeWidth: '1.5' },
        { tag: 'text', x: '475', y: '195', textAnchor: 'middle', fill: '#BE123C', fontSize: '12', fontWeight: 'bold', children: 'LOREAL PIT (VIPER)' },
        // 4. Krait Hexagonal Dorsals
        { tag: 'rect', x: '615', y: '75', width: '130', height: '90', rx: '10', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2.5' },
        { tag: 'polygon', points: '665,92 695,92 708,118 695,144 665,144 652,118', fill: '#0F766E', opacity: '0.8' },
        { tag: 'text', x: '680', y: '195', textAnchor: 'middle', fill: '#0F766E', fontSize: '12', fontWeight: 'bold', children: 'HEXAGONAL DORSALS' },
      ],
      hotspots: [
        {
          id: 'ss-tail',
          x: 115,
          y: 125,
          label: 'Compressed Tail',
          structure: 'Laterally Compressed (Oar-Like) Tail',
          functionText: 'Paddle-shaped tail for marine swimming; **all sea snakes (*Hydrophis*, *Enhydrina*) are poisonous**.',
          examRelevance: 'First step in the dichotomous snake key.',
        },
        {
          id: 'ss-ventral',
          x: 282,
          y: 115,
          label: 'Broad Ventrals',
          structure: 'Broad Transverse Belly Plates',
          functionText: 'Cover the **entire width of belly** (present in Cobra, Krait, Viper & some non-poisonous colubrids; absent in *Python*/*Typhlops*).',
          examRelevance: 'Small narrow ventrals = **always non-poisonous**.',
        },
        {
          id: 'ss-loreal',
          x: 458,
          y: 118,
          label: 'Loreal Pit',
          structure: 'Loreal Pit (Thermoreceptor) in Pit Vipers',
          functionText: 'Infrared heat-sensing pit between **nostril and eye** on a triangular head covered with **small scales**.',
          examRelevance: 'Diagnostic of **Pit Vipers** (*Trimeresurus*).',
        },
        {
          id: 'ss-hex',
          x: 680,
          y: 118,
          label: 'Hexagonal Scales',
          structure: 'Enlarged Hexagonal Vertebral Scales (Krait)',
          functionText: 'Mid-dorsal row of large **hexagonal scales** + **largest 4th infralabial** + undivided subcaudals.',
          examRelevance: 'Diagnostic of **Common Krait (*Bungarus caeruleus*)**.',
        },
      ],
    },
    {
      id: 'diag-snake-skull',
      title: 'Kinetic Skull & Venom Apparatus of a Viper',
      tabLabel: 'Snake Skull & Venom',
      subtitle: 'Click pins 1–5 to inspect Venom Gland, Quadrate, Pterygoid, Rotatable Maxilla & Erect Fang',
      viewBox: '0 0 800 280',
      svgElements: [
        // Cranium
        { tag: 'ellipse', cx: '520', cy: '110', rx: '95', ry: '42', fill: '#E2E8F0', stroke: '#475569', strokeWidth: '2.5' },
        // Venom gland + duct
        { tag: 'ellipse', cx: '450', cy: '115', rx: '40', ry: '22', fill: '#FDE68A', stroke: '#D97706', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 410 118 L 245 130', stroke: '#D97706', strokeWidth: '4' },
        // Quadrate + Pterygoid lever
        { tag: 'line', x1: '590', y1: '125', x2: '540', y2: '190', stroke: '#0F766E', strokeWidth: '9', strokeLinecap: 'round' },
        { tag: 'line', x1: '540', y1: '175', x2: '260', y2: '138', stroke: '#0284C7', strokeWidth: '7', strokeLinecap: 'round' },
        // Maxilla + Fang
        { tag: 'rect', x: '220', y: '118', width: '42', height: '24', rx: '5', fill: '#99F6E4', stroke: '#0F766E', strokeWidth: '2' },
        { tag: 'path', d: 'M 225 142 Q 212 195 236 210 Q 240 175 245 142 Z', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        // Lower jaw
        { tag: 'line', x1: '540', y1: '190', x2: '235', y2: '235', stroke: '#64748B', strokeWidth: '9', strokeLinecap: 'round' },
      ],
      hotspots: [
        {
          id: 'sk-fang',
          x: 232,
          y: 175,
          label: 'Hollow Fang',
          structure: 'Erect Solenoglyphous Fang',
          functionText: 'Rotates 90° downward during strike; hollow canal delivers venom deep into prey.',
          examRelevance: 'Connected to venom duct at its base.',
        },
        {
          id: 'sk-maxilla',
          x: 242,
          y: 130,
          label: 'Rotatable Maxilla',
          structure: 'Short Rotatable Maxilla',
          functionText: 'Pivots on prefrontal when pushed forward by **ectopterygoid/pterygoid**, erecting the fang.',
          examRelevance: 'Key to **streptostylic** skull kinetics.',
        },
        {
          id: 'sk-gland',
          x: 450,
          y: 115,
          label: 'Venom Gland',
          structure: 'Poison (Venom) Gland & Duct',
          functionText: 'Modified **superior labial (parotid) salivary gland**; squeezed by **compressor glandulae / masseter** muscle.',
          examRelevance: 'Produces neurotoxic or hemotoxic venom.',
        },
        {
          id: 'sk-pterygoid',
          x: 390,
          y: 155,
          label: 'Pterygoid Lever',
          structure: 'Pterygoid–Palatine–Ectopterygoid Bar',
          functionText: 'Pulled forward by **protractor pterygoidei** muscle to transmit force from quadrate to maxilla.',
          examRelevance: 'Essential lever in snake biting mechanism.',
        },
        {
          id: 'sk-quadrate',
          x: 565,
          y: 158,
          label: 'Movable Quadrate',
          structure: 'Freely Movable Quadrate (Streptostyly)',
          functionText: 'Hinged to **supratemporal** above and **articular** of lower jaw below; allows ~180° gape.',
          examRelevance: 'Diagnostic of **Order Squamata**.',
        },
      ],
    },
    {
      id: 'diag-bird-migration',
      title: 'Navigation Mechanisms in Migratory Birds',
      tabLabel: 'Bird Migration Cues',
      subtitle: 'Click pins 1–4 to inspect Sun Compass, Star Compass, Geomagnetic Field & Topographical Landmarks',
      viewBox: '0 0 800 260',
      svgElements: [
        // Sky gradient band
        { tag: 'rect', x: '40', y: '25', width: '720', height: '140', rx: '14', fill: '#E0F2FE', stroke: '#0284C7', strokeWidth: '2' },
        // Sun
        { tag: 'circle', cx: '145', cy: '72', r: '26', fill: '#FDE047', stroke: '#CA8A04', strokeWidth: '2.5' },
        // Stars (night sky patch)
        { tag: 'rect', x: '310', y: '35', width: '165', height: '75', rx: '10', fill: '#1E1B4B' },
        { tag: 'circle', cx: '350', cy: '60', r: '4', fill: '#FEF08A' },
        { tag: 'circle', cx: '390', cy: '50', r: '5', fill: '#FEF08A' },
        { tag: 'circle', cx: '430', cy: '72', r: '4', fill: '#FEF08A' },
        // Magnetic field lines
        { tag: 'path', d: 'M 540 140 Q 620 45 700 140', fill: 'none', stroke: '#E11D48', strokeWidth: '2.5', strokeDasharray: '5 4' },
        // Bird silhouette
        { tag: 'path', d: 'M 365 135 Q 395 112 425 135 Q 395 128 365 135 Z', fill: '#0F766E', stroke: '#115E59', strokeWidth: '2' },
        // Mountains / Coastline landmarks
        { tag: 'polygon', points: '60,225 160,165 260,225', fill: '#94A3B8', stroke: '#475569', strokeWidth: '2' },
        { tag: 'path', d: 'M 260 225 Q 480 190 740 225', fill: '#99F6E4', stroke: '#0F766E', strokeWidth: '2' },
      ],
      hotspots: [
        {
          id: 'bm-sun',
          x: 145,
          y: 72,
          label: 'Sun Compass',
          structure: 'Sun Compass & Circadian Clock (Diurnal Migrants)',
          functionText: 'Birds track the sun’s azimuth while compensating for time of day using an **endogenous circadian clock**.',
          examRelevance: 'Proved by Kramer’s orientation cage experiments.',
        },
        {
          id: 'bm-stars',
          x: 390,
          y: 65,
          label: 'Star Compass',
          structure: 'Celestial / Star Compass (Nocturnal Migrants)',
          functionText: 'Nocturnal songbirds orient by **circumpolar constellations** around the North Star (Polaris).',
          examRelevance: 'Proved by Sauer’s planetarium experiments.',
        },
        {
          id: 'bm-magnet',
          x: 620,
          y: 92,
          label: 'Geomagnetic Field',
          structure: 'Magnetoreception (Earth’s Magnetic Field)',
          functionText: 'Detects magnetic inclination & intensity via **cryptochrome** proteins in the retina and **magnetite** in the beak.',
          examRelevance: 'Works even under overcast skies.',
        },
        {
          id: 'bm-landmarks',
          x: 160,
          y: 195,
          label: 'Landmarks & Olfaction',
          structure: 'Topographical Landmarks & Olfactory Map',
          functionText: 'Coastlines, mountain ranges, river valleys, and **olfactory cues** (e.g., homing pigeons) guide final approach.',
          examRelevance: 'Combined with **Zugunruhe** (migratory restlessness).',
        },
      ],
    },
  ],
  comparativeTables: [
    {
      id: 'u3-comp-snakes',
      title: 'Poisonous vs. Non-Poisonous Snakes (Exam Comparison)',
      subtitle: 'Quick 5M comparison table for theory & practical viva',
      columns: [
        { key: 'pois', label: 'Poisonous Snakes' },
        { key: 'nonpois', label: 'Non-Poisonous Snakes' },
      ],
      rows: [
        { feature: 'Tail', values: { pois: 'Laterally compressed in **Sea Snakes**; cylindrical in land vipers/elapids', nonpois: 'Usually cylindrical & tapering' } },
        { feature: 'Belly (Ventral) Scales', values: { pois: 'Always **broad transverse plates** spanning full belly width', nonpois: 'Often **small/narrow** (*Typhlops*, *Python*), or broad in colubrids' } },
        { feature: 'Venom Glands & Fangs', values: { pois: '**Present** (Solenoglyphous or Proteroglyphous)', nonpois: '**Absent** (Aglyphous solid teeth)' } },
        { feature: 'Bite Mark', values: { pois: '**2 large fang punctures** (with or without small tooth marks)', nonpois: 'Row of **many uniform small punctures** (U-shaped arc)' } },
        { feature: 'Examples', values: { pois: '*Naja naja*, *Bungarus*, *Vipera russelli*, *Hydrophis*', nonpois: '*Ptyas mucosus*, *Python molurus*, *Typhlops*, *Eryx*' } },
      ],
    },
  ],
  simulations: [
    {
      id: 'sim-axolotl',
      title: 'Axolotl Metamorphosis Simulator (Thyroxine & Temperature)',
      description: 'Adjust Thyroxine (T4) / Iodine and Water Temperature sliders to observe when Neoteny vs. Metamorphosis occurs.',
      type: 'axolotl-metamorphosis',
    },
  ],
  mnemonics: [
    {
      id: 'mn-u3-reptilia',
      title: '4 Living Orders of Reptilia',
      trick: '**C**rocodiles **R**emain **S**caly **C**reatures',
      explanation: 'Four living reptilian orders:',
      breakdown: [
        { key: 'C', value: '**Chelonia** (Turtles & Tortoises)' },
        { key: 'R', value: '**Rhynchocephalia** (*Sphenodon* / Tuatara)' },
        { key: 'S', value: '**Squamata** (Lizards & Snakes)' },
        { key: 'C', value: '**Crocodilia** (Crocodiles, Gharial, Alligator)' },
      ],
    },
    {
      id: 'mn-u3-snakes',
      title: 'Snake Scale Identification Hack',
      trick: '**C**obra = **3**rd Supralabial; **K**rait = **4**th Infralabial + **H**exagonal Dorsals; **V**iper = **V**-mark + **T**riangular Head',
      explanation: 'Fastest way to identify India’s Big Four venomous snakes in practicals & theory:',
      breakdown: [
        { key: 'Cobra', value: '**3rd supralabial** touches eye & nostril + **Hood**' },
        { key: 'Krait', value: '**Hexagonal** mid-dorsal scales + **4th infralabial** largest' },
        { key: 'Viper', value: '**Triangular** head with small scales + **Loreal pit** (pit vipers)' },
      ],
    },
  ],
  flashcards: [
    {
      id: 'u3-fc1',
      tag: 'Snakes',
      question: 'Which type of fangs are found in Vipers, and how do they differ from Cobra fangs?',
      answer: 'Vipers have **Solenoglyphous** fangs (long, hollow, **foldable** on rotatable maxilla). Cobras have **Proteroglyphous** fangs (short, **permanently erect**, anterior).',
    },
    {
      id: 'u3-fc2',
      tag: 'Neoteny',
      question: 'Which hormone induces metamorphosis in the Axolotl larva of *Ambystoma*?',
      answer: '**Thyroxine (T4)** (or iodine supplementation) induces the Axolotl larva to lose its external gills and metamorphose into an adult salamander.',
    },
    {
      id: 'u3-fc3',
      tag: 'Reptilia',
      question: 'Which living reptile has a 4-chambered heart and thecodont dentition?',
      answer: 'Members of Order **Crocodilia** (*Crocodylus*, *Gavialis*, *Alligator*).',
    },
    {
      id: 'u3-fc4',
      tag: 'Dentition',
      question: 'What is a diastema, and which mammal exhibits it prominently?',
      answer: 'A **diastema** is a toothless gap between incisors and premolars due to the **absence of canines**, prominently seen in **Rabbit** (*Oryctolagus*, I 2/1, C 0/0, PM 3/2, M 3/3).',
    },
    {
      id: 'u3-fc5',
      tag: 'Bird Migration',
      question: 'What is *Zugunruhe* in migratory birds?',
      answer: 'Premigratory **nocturnal restlessness** triggered by **photoperiod-induced** hormonal changes and fat deposition prior to migration.',
    },
  ],
};

export default unit3;
