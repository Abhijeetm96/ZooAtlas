export const unit6 = {
  id: 'unit-6',
  number: 6,
  shortTitle: 'Comparative Respiratory System',
  title: 'UNIT VI: Comparative Anatomy — Respiratory System',
  subtitle:
    'Four-stage respiratory cascade (V–D–T–U: Ventilate → Diffuse → Transport → Use & Fick’s Law), Cutaneous, Branchial & Pulmonary evolution, Avian 9/8-sac two-cycle crosscurrent lungs, Blood gas transport (Bohr/Haldane), and A–C–H–Ch Accessory Organs.',
  lectures: 8,
  topics: [
    {
      id: 'u6-comp-resp',
      title: '1. Comparative Account: Cutaneous, Branchial, Pulmonary & Blood Gas Transport',
      examTags: ['Long Answer - 8M', 'Short Note - 4M', 'Diagram Important'],
      summary:
        'Four-stage respiratory cascade (V–D–T–U: Ventilate → Diffuse → Transport → Use) & Fick’s Law, transition from aquatic gills to terrestrial lungs, high-efficiency avian crosscurrent lungs, and respiratory gas transport in blood.',
      pointers: [
        {
          id: 'u6-cutaneous',
          title: 'Four-Stage Cascade (V–D–T–U) & Fick’s Law + Cutaneous / Buccopharyngeal Respiration',
          tag: 'Short Note - 4M',
          points: [
            {
              text: '**Definition & External vs. Cellular Respiration:** **External respiration** is bulk ventilation and diffusive gas exchange (O₂ uptake, CO₂ elimination) across a specialized respiratory surface between environment and blood/tissues; **cellular respiration** is intracellular mitochondrial oxidative phosphorylation generating ATP.',
            },
            {
              text: '**Fick’s First Law of Diffusion (J = D · A · ΔP / Δx):** Diffusion rate (**J**) increases directly with diffusion coefficient (**D**), surface area (**A**), and partial pressure gradient (**ΔP**), and inversely with barrier thickness (**Δx**).',
            },
            {
              text: '**V–D–T–U Four-Stage Cascade (Ventilate → Diffuse → Transport → Use):** Vertebrate respiration integrates four sequential processes: (1) **V**entilate — bulk convection of water or air across the respiratory organ; (2) **D**iffuse — passive O₂/CO₂ movement across a **moist, thin (minimal Δx ≈ 0.2–2 µm), large-area (A)** respiratory membrane governed by **Fick’s Law**; (3) **T**ransport — convective blood perfusion (haemoglobin) carrying gases to and from tissues; and (4) **U**se — intracellular mitochondrial **cellular respiration** (ATP synthesis).',
            },
            {
              text: '**Aquatic vs. Aerial Media Constraints:** Air contains **~209 mL O₂/L** (roughly **25–30× more O₂** than well-aerated water at ~6–9 mL O₂/L), diffuses **~8,000–10,000× faster**, and is **~800× less dense** and **~50× less viscous** than water — explaining why aquatic gill breathing demands high ventilatory work and **counter-current flow**, whereas air breathing shifts from dehydration risk to internal lungs.',
            },
            {
              text: '**Cutaneous Respiration (Skin):** Requires a thin, **scaleless, richly vascularized epidermis** kept moist by **mucous glands** (dry keratinized skin of most reptiles, birds, and mammals contributes <1–2% gas exchange).',
              subpoints: [
                '**Lungless Salamanders** (Family Plethodontidae, e.g., *Plethodon*): Completely lack both lungs and gills as adults — perform **100% of gas exchange across moist skin and buccopharyngeal mucosa**.',
                '**Adult Frogs** (*Rana*, *Bufo*): Show a classic physiological split — **skin handles ~30–35% of O₂ uptake** (rising higher in cold water) and **>75% of CO₂ elimination** (due to high CO₂ solubility in water/tissue), becoming the **100% sole respiratory route during winter hibernation and summer aestivation** in damp mud.',
                '**Buccopharyngeal Respiration:** Rhythmic throat oscillations ventilate the richly vascularized mouth and pharyngeal lining in frogs and salamanders while glottis remains closed.',
                '**Fishes & Aquatic Reptiles:** **Eels** (*Anguilla*) absorb up to **60% of O₂** through moist skin during overland damp migrations; **mudskippers** (*Periophthalmus*, *Boleophthalmus*) combine vascularized skin with buccopharyngeal cavities; **soft-shelled turtles** (*Trionyx*) and **sea snakes** (*Hydrophis*, *Pelamis*) obtain substantial aquatic O₂ and offload CO₂ across vascularized skin/pharynx.',
              ],
            },
          ],
        },
        {
          id: 'u6-branchial',
          title: 'Branchial Respiration (External, Pouch & Internal Gills), Counter-Current Exchange & Foregut Buds',
          tag: 'Long Answer - 8M',
          points: [
            {
              text: '**External Gills:** Filamentous vascularized **ectodermal/epidermal outgrowths** projecting directly into water; fragile, unprotected, and prone to predation, yet ideal in stagnant larval habitats — seen in **amphibian tadpoles** (replaced by internal gills/lungs at metamorphosis), **paedomorphic/neotenic urodeles** (*Necturus*, *Proteus*, Axolotl *Ambystoma*), and **larval lungfishes** (*Protopterus*, *Lepidosiren*).',
            },
            {
              text: '**Lamprey Pouch Gills** (*Petromyzon* — Agnatha): Possesses **7 pairs of spherical, muscular gill pouches (marsipobranchs)** lined by pleated endodermal lamellae; ventilated via a **velar pump** and muscular branchial basket compression (tidal inflow/outflow through external gill pores during parasitic attachment, or unidirectional via pharynx when free-swimming).',
            },
            {
              text: '**Internal Gill Architecture (Gnathostome Fishes):** Endodermal **primary gill filaments (holobranchs)** supported by skeletal **gill arches** (bearing protective **gill rakers** anteriorly); each **holobranch** consists of two **hemibranchs** (anterior & posterior) attached to an **interbranchial septum**. Primary filaments bear rows of leaf-like **secondary lamellae** separated by **pillar cells** (forming blood spaces), supplied by **afferent branchial arteries** (deoxygenated) and drained by **efferent branchial arteries** (oxygenated). Beyond gas exchange, gill epithelia execute **ionoregulation (chloride cells/ionocytes)**, **acid-base balance**, and **ammonia excretion**.',
              subpoints: [
                '**Elasmobranchs** (*Scoliodon*): **Lamelliform gills** with a **long interbranchial septum** extending beyond the filaments to form flap-like covers over **5–7 pairs of naked gill slits** (no operculum); benthic sharks & rays also draw clean water via dorsal **spiracles**.',
                '**Teleosts** (*Labeo*): **Filiform/pectinate gills** with a **greatly reduced interbranchial septum** so filament tips hang freely inside a shared branchial chamber covered by a single bony **operculum** (typically **4 pairs of holobranchs**).',
              ],
            },
            {
              text: '**Ventilating Internal Gills:** Teleosts maintain near-continuous unidirectional water flow via a **dual buccal-opercular two-pump system** with **overlapping pressure phases** (buccal expansion draws water in with oral valve open and opercular valve closed → buccal compression + opercular expansion drives water across gills → opercular compression expels water). Fast pelagic predators (mackerel, tuna, pelagic sharks) switch to **ram ventilation**, swimming with mouths open so forward motion forces water over gills.',
            },
            {
              text: '**Counter-Current vs. Co-Current Exchange:** Blood inside **secondary lamellae** flows **opposite** to water passing between lamellae (**counter-current**), sustaining a positive **ΔPO₂** across the entire lamellar length and extracting **>80% (up to 85–90%) of dissolved O₂**. Hypothetical **co-current** (parallel) flow would equilibrate halfway at **~50% saturation**. (Contrast with avian **crosscurrent** exchange, where blood capillaries cross air capillaries at ~90°.)',
            },
            {
              text: '**Foregut Buds & Fish Air Breathing (Ventral Lung vs. Dorsal Gas Bladder):** Embryonically, vertebrate lungs arise as a **ventral (paired) foregut outpocketing**, whereas the teleost **swim/gas bladder** arises as a **dorsal (unpaired) foregut outpocketing** (often dorsal/dorsolateral).',
              subpoints: [
                '**Lungfishes (Dipnoi) & Basal Actinopterygians:** Australian *Neoceratodus* has a **single dorsal-to-ventral lung** (facultative air breather), whereas African *Protopterus* and South American *Lepidosiren* have **paired ventral lungs** (obligate air breathers); **bichirs** (*Polypterus*) retain paired ventral lungs, while **gars** (*Lepisosteus*) and **bowfin** (*Amia*) possess vascularized, trabeculated dorsal gas bladders.',
                '**Physostomous vs. Physoclistous Swim Bladders:** **Physostomous** fishes (e.g., carps, salmonids, *Lepisosteus*) retain an open **pneumatic duct** (*ductus pneumaticus*) linking the bladder to the oesophagus for gulping/burping air; **physoclistous** fishes (e.g., perch, cod) lose the duct as adults and adjust buoyancy via a **gas gland + rete mirabile** (Root-effect O₂ secretion) and resorptive **oval**.',
                '**Gastrointestinal Air Breathing:** Loaches such as weatherloach (*Misgurnus*) swallow air bubbles into a vascularized **posterior intestine** (hindgut), absorbing O₂ and expelling spent gas through the anus.',
              ],
            },
          ],
        },
        {
          id: 'u6-pulmonary',
          title: 'Pulmonary Respiration: Amphibian Buccal Pump, Reptilian Faveoli, Avian Crosscurrent & Mammalian Alveoli',
          tag: 'Long Answer - 8M',
          points: [
            {
              text: '**Amphibian Lungs & 4-Stroke Positive-Pressure Buccal Force Pump:** Frogs and salamanders have simple **saccular lungs** subdivided by shallow septa into vascular chambers (**faveoli**). Lacking complete ribs and a diaphragm, they ventilate via a **4-stroke buccal force pump** paired with passive **elastic recoil**: (1) buccal floor lowers with nares open and glottis closed, drawing fresh air into buccal cavity; (2) glottis opens and lung elastic recoil pushes stale lung air out past/over buccal air; (3) nares close and buccal floor elevates, forcing fresh air under **positive pressure** into lungs; (4) glottis closes, holding air in lungs for gas exchange.',
            },
            {
              text: '**Reptilian Faveolar Lungs & Aspiration Diversity:** Reptiles replace buccal pumping with **negative-pressure aspiration**, expanding honeycomb-like **faveolar** (or edicular/trabecular) lungs via thoracic walls or viscera:',
              subpoints: [
                '**Lizards** (*Calotes*, *Varanus*): **Costal aspiration** — rib cage expansion via **intercostal muscles** lowers intrapulmonary pressure.',
                '**Snakes** (*Naja*, *Vipera*): Elongate body causes **marked lung asymmetry** — the **left lung is vestigial or absent**, while the **right lung** extends posteriorly as an avascular saccular air reservoir.',
                '**Turtles & Tortoises:** Because ribs are **fused into the rigid carapace**, chelonians ventilate by shifting **pectoral/pelvic girdles and abdominal viscera** (visceral piston muscles compressing/expanding lungs).',
                '**Crocodilians** (*Crocodylus*, *Alligator*): Combine **costal aspiration** with a unique **hepatic piston** — contraction of the **diaphragmaticus muscle** pulls the liver caudally, expanding the pleural cavity; remarkably, crocodilian lungs also achieve **unidirectional airflow** through bronchial loops **without avian-style air sacs**.',
              ],
            },
            {
              text: '**Avian Lung & Bronchial Organisation:** Birds possess compact, **rigid, inelastic lungs** pressed against the dorsal ribs and vertebrae, lacking blind alveoli. Air passes from the **trachea** (complete cartilaginous rings) past the **syrinx** (vocal organ at the tracheobronchial bifurcation) into **primary bronchi (mesobronchi)** → **secondary bronchi** (medioventral, mediodorsal, lateroventral) → thousands of open-ended **parabronchi** lined by hexagonal **atria**, **infundibula**, and microscopic **air capillaries** interlaced with **blood capillaries**. Two functional zones exist: **paleopulmo** (strictly unidirectional caudocranial flow in all birds) and **neopulmo** (bidirectional flow network, best developed in songbirds/galliforms).',
            },
            {
              text: '**Avian Air Sacs (9-Sac Standard Plan vs. 8-Sac Variant):** Thin-walled, **avascular** bellows that perform **no direct gas exchange** themselves but drive continuous airflow across the rigid parabronchi and lighten bones via **pneumatic diverticula** (e.g., into humerus, femur, vertebrae).',
              subpoints: [
                '**Standard 9-Sac Plan** (*Columba* / Pigeon): Grouped functionally into **cranial (anterior) sacs** — paired **cervical** (2), paired **cranial thoracic** (2), unpaired **interclavicular** (1) — and **caudal (posterior) sacs** — paired **caudal thoracic** (2) and paired **abdominal** (2).',
                '**8-Sac Variant:** Found in several avian orders (e.g., many **passerines**, **turkeys**, some owls/ducks) where the paired cervical sacs fuse with the interclavicular sac (or caudal thoracic sacs fuse), leaving **8 functional sacs** while preserving the cranial-vs-caudal bellows cycle.',
              ],
            },
            {
              text: '**Avian Two-Cycle Air Path (In 1 back → Out 1 lung → In 2 front → Out 2 outside):** Following one inhaled parcel (**Parcel 1**) requires **two full breaths (4 strokes)**: (1) **In 1:** caudal & cranial sacs expand; Parcel 1 bypasses paleopulmo via primary bronchus into **posterior sacs**; (2) **Out 1:** sacs compress; **aerodynamic valving** (not mechanical flaps) directs Parcel 1 from posterior sacs into mediodorsal secondary bronchi → **caudocranial flow through paleopulmo parabronchi** (gas exchange!); (3) **In 2:** Parcel 1 is drawn forward out of parabronchi into **anterior sacs** (while Parcel 2 enters posterior sacs); (4) **Out 2:** Parcel 1 is expelled out the trachea. *Parcel model caveat:* while cleanly illustrating **double respiration**, part of an actual breath also enters the neopulmo and mixes slightly across bronchi.',
            },
            {
              text: '**Crosscurrent Gas Exchange in Birds:** Within each **parabronchus**, bulk air flows axially while **blood capillaries cross air capillaries at ~90°** along the parabronchial length (**serial crosscurrent** array). Arterialized venous blood leaves with **PO₂ higher than end-expired parabronchial PO₂**, outperforming mammalian uniform-pool alveoli during high-altitude flight (only fish **counter-current** gills achieve a higher extraction ratio per medium volume).',
            },
            {
              text: '**Mammalian Airways & Alveoli:** Air traverses the **conducting zone** (nasal cavity → pharynx → larynx → trachea → bronchi → terminal bronchioles; warms, humidifies, filters air without gas exchange = anatomical dead space) into the **respiratory zone** (respiratory bronchioles → alveolar ducts → **millions of blind alveoli**).',
              subpoints: [
                '**Alveolar Cell Types:** **Type I pneumocytes** (thin squamous cells forming >90% of alveolar surface for rapid diffusion); **Type II pneumocytes** (cuboidal secretory cells producing **pulmonary surfactant**, rich in **DPPC — dipalmitoylphosphatidylcholine**); and patrolling **alveolar macrophages** (dust cells).',
                '**Surfactant & Laplace’s Law (P = 2T / r):** Without surfactant, surface tension (**T**) in smaller alveoli (small radius **r**) would create high collapsing pressure (**P**), causing atelectasis; surfactant lowers **T** disproportionately in small alveoli, equalizing pressure, increasing lung compliance, and preventing alveolar collapse.',
              ],
            },
            {
              text: '**Mammalian Breathing Mechanics:** Negative-pressure ventilation inside sealed **pleural cavities** (visceral & parietal pleurae coupled by serous fluid so **transpulmonary pressure P(tp) = P(alv) − P(ip)** keeps lungs inflated):',
              subpoints: [
                '**Inspiration (Active):** Dome-shaped **muscular diaphragm** contracts and flattens/descends while **external intercostals** elevate ribs ("bucket-handle" & "pump-handle" motion), increasing thoracic volume → **alveolar pressure drops below atmospheric (−1 to −2 mmHg)** → air flows in.',
                '**Expiration:** **Quiet expiration** is passive via **elastic recoil** of lungs and chest wall; **forced expiration** recruits **internal intercostals** and **abdominal wall muscles** to compress thorax and push diaphragm upward. (Sharply contrasts with the **positive-pressure buccal force pump** of frogs.)',
              ],
            },
          ],
        },
        {
          id: 'u6-gas-transport',
          title: 'Respiratory Gases in Blood: Haemoglobin, Bohr/Root Effects, Chloride Shift & Haldane Effect',
          tag: 'Short Note - 4M',
          points: [
            {
              text: '**Oxygen Transport & Sigmoidal O₂–Hb Dissociation Curve:** ~98.5% of blood O₂ binds reversibly to tetrameric **haemoglobin (Hb)** (4 haem groups with Fe²⁺); cooperative subunit binding produces a **sigmoidal curve** — high saturation plateau in lungs/gills (PO₂ ≈ 95–100 mmHg) and steep unloading slope in active tissues (PO₂ ≈ 20–40 mmHg). By contrast, monomeric **myoglobin** shows a **hyperbolic** curve with higher O₂ affinity for muscle storage.',
            },
            {
              text: '**Bohr Effect (Rightward Shift Unloads O₂ at Tissues):** Metabolically active tissues generate **low pH (high H⁺)**, **high PCO₂**, **increased temperature**, and elevated erythrocyte **2,3-BPG** (2,3-bisphosphoglycerate). All four shift the Hb–O₂ curve **to the right** (raising P₅₀, lowering Hb–O₂ affinity) so Hb releases more O₂ precisely where demand is highest.',
              subpoints: [
                '**Teleost Root Effect:** An extreme pH-sensitive variant in bony fishes where acidification lowers not only O₂ affinity but also **maximum O₂-carrying capacity**, driving O₂ secretion at high pressure into the **physoclistous swim bladder** (via **rete mirabile**) and choroid rete of the eye.',
              ],
            },
            {
              text: '**Carbon Dioxide Transport (~7–10% / ~20–23% / ~70%):** Tissue CO₂ travels to lungs/gills in three forms: **~7–10% physically dissolved** in plasma, **~20–23% as carbamino-haemoglobin** (bound to terminal −NH₂ groups of globin), and **~70% as plasma bicarbonate (HCO₃⁻)**.',
            },
            {
              text: '**Erythrocyte Carbonic Anhydrase & Chloride Shift (Hamburger Phenomenon):** Inside RBCs, **carbonic anhydrase (CA)** rapidly hydrates CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻. While deoxy-Hb buffers **H⁺**, **HCO₃⁻** exits into plasma via the **Band 3 (Cl⁻/HCO₃⁻) antiporter**, balanced electrically by **Cl⁻ influx into the RBC (Chloride Shift)**; at the lungs/gills, the process reverses (**reverse chloride shift**) to regenerate and exhale CO₂.',
            },
            {
              text: '**Haldane Effect (Deoxygenation Promotes CO₂ Loading):** Deoxygenated Hb is a **better proton (H⁺) acceptor** and forms **carbamino-Hb more readily** than oxy-Hb. Thus, O₂ unloading in tissues enhances CO₂ uptake into blood (**Haldane effect**), while O₂ binding in lungs/gills displaces H⁺ and CO₂ for rapid exhalation (**Bohr and Haldane effects act as reciprocal partners**).',
            },
          ],
        },
      ],
    },
    {
      id: 'u6-accessory-fish',
      title: '2. Accessory Respiratory Organs in Fishes & Aquatic Turtles',
      examTags: ['Long Answer - 8M', 'Short Note - 4M', 'Diagram Important'],
      summary:
        'Air-breathing adaptations in tropical freshwater fishes (A–C–H–Ch gill-region organs, gut & bladder breathers, mudskippers) and cloacal respiration in aquatic turtles, distinguishing obligate vs. facultative bimodal breathers.',
      pointers: [
        {
          id: 'u6-acc-types',
          title: 'A–C–H–Ch Gill-Region Organs & Other Accessory Air-Breathing Routes',
          tag: 'Long Answer - 8M',
          points: [
            {
              text: '**Ecological & Evolutionary Drivers:** Tropical swamps, paddy fields, and drying muddy pools experience severe **hypoxia**, **hypercapnia**, and high **H₂S**. Fishes evolved **bimodal respiration** — using **gills** primarily for CO₂/ion/ammonia exchange and **accessory organs** for aerial O₂ uptake — divided into **facultative air breathers** (breathe air only during hypoxia, e.g., *Clarias*, *Misgurnus*) and **obligate air breathers** (drown if denied surface access, e.g., *Anabas*, *Channa*, *Protopterus*, *Electrophorus*).',
            },
            {
              text: '**A —** *Anabas testudineus* (Climbing Perch) **— Labyrinthine Organ:** Paired **labyrinthine organs** inside **suprabranchial cavities** above the gills; formed from **concentric, folded rosette-like bony plates** (modified 1st epibranchial) covered by richly vascularized respiratory epithelium. Enables *Anabas* to survive out of water and "walk" across damp land.',
            },
            {
              text: '**C —** *Clarias batrachus* (Magur Catfish) **— Arborescent (Dendritic) Organ:** Paired **branched, tree-like (coralliform)** vascularized structures arising from the **2nd and 4th gill arches** inside dorsal suprabranchial chambers, supported by cartilaginous internal axes.',
            },
            {
              text: '**H —** *Heteropneustes fossilis* (*Saccobranchus*, Singhi Catfish) **— Tubular Air Sacs:** Pair of long, **tubular, muscular, highly vascularized air sacs** extending backward from the gill chambers deep into the **lateral trunk musculature** nearly to the tail.',
            },
            {
              text: '**Ch —** *Channa* (*Ophiocephalus*, Murrel / Snakehead) **— Vascular Suprabranchial Chamber & Buccopharynx:** Paired **suprabranchial cavities** dorsal to the gills lacking labyrinthine plates, lined instead by **thickly folded, highly vascularized respiratory mucosa** (alveolar-like vascular papillae) continuous with the **buccopharyngeal epithelium** (similarly vascularized in *Monopterus*/*Amphipnous*).',
            },
            {
              text: '**Other Specialized Accessory Respiratory Routes:**',
              subpoints: [
                '**Posterior Intestine / Hindgut** (*Misgurnus* — Weatherloach, *Callichthys*): Fish gulps air at the surface; O₂ diffuses across a thin, heavily vascularized **posterior intestinal wall** (with reduced digestive mucosa), and spent gas exits via the **anus**.',
                '**Vascular Gas Bladder** (*Lepisosteus* — Gar, *Amia*, *Erythrinus*): Trabeculated, **honeycomb-vascularized dorsal swim bladder** connected via a short **pneumatic duct** functions as an aerial lung; **Dipnoi** (*Protopterus*, *Lepidosiren*, *Neoceratodus*) and **bichirs** (*Polypterus*) use true **ventral/alveolated lungs**.',
                '**Skin & Buccopharyngeal Cavity** (*Periophthalmus*, *Boleophthalmus* — Mudskippers): Amphibious gobies hold air/water in expanded **buccopharyngeal/opercular chambers** and absorb O₂ across **vascularized epidermis and pectoral fin bases** while hunting on mudflats.',
                '**Cloacal Bursae** (*Rheodytes leukops* — Fitzroy River Turtle): Australian freshwater turtle pumps oxygenated river water in and out of **paired, richly vascularized papilla-lined cloacal bursae**, obtaining up to **~70% of its O₂ underwater** without surfacing.',
              ],
            },
          ],
        },
      ],
    },
  ],
  comparativeTables: [
    {
      id: 'u6-comp-resp-table',
      title: 'Atlas 1: Comparative Vertebrate Exchange Surfaces & Respiratory Systems',
      subtitle: 'Structural organization, ventilation mechanics, gas-exchange pattern & specializations (Agnatha to Mammalia)',
      columns: [
        { key: 'agnatha', label: 'Agnatha (Lamprey)' },
        { key: 'elasmobranch', label: 'Elasmobranch' },
        { key: 'teleost', label: 'Teleost' },
        { key: 'amphibia', label: 'Amphibia' },
        { key: 'reptilia', label: 'Reptilia' },
        { key: 'aves', label: 'Aves' },
        { key: 'mammalia', label: 'Mammalia' },
      ],
      rows: [
        {
          feature: 'Primary Exchange Surface',
          values: {
            agnatha: '**7 pairs of spherical pouch gills** (marsipobranchs)',
            elasmobranch: '**Lamelliform internal gills** (5–7 naked slits)',
            teleost: '**Filiform/pectinate internal gills** (4 holobranchs) + accessory organs',
            amphibia: '**Moist skin + buccopharynx + saccular lungs** (larva: external/internal gills)',
            reptilia: '**Faveolar / honeycomb lungs** (snakes: right lung dominant)',
            aves: '**Rigid parabronchial lungs** (air capillaries; no blind alveoli)',
            mammalia: '**Elastic alveolar lungs** (millions of blind alveoli)',
          },
        },
        {
          feature: 'Interbranchial Septum / Pleura',
          values: {
            agnatha: 'Muscular gill pouches enclosed in branchial basket',
            elasmobranch: '**Long septum** extending past filaments as flap valve; **no operculum**',
            teleost: '**Reduced septum**; free filament tips under bony **operculum**',
            amphibia: 'Lungs in pleuroperitoneal cavity (no separate pleural sacs)',
            reptilia: 'Pleural/pleuroperitoneal cavities; **crocodilians** have post-hepatic septum',
            aves: 'Fused to dorsal ribs; **9 (or 8) avascular air sacs** act as bellows',
            mammalia: 'Paired sealed **pleural cavities**; **transpulmonary pressure** coupling',
          },
        },
        {
          feature: 'Ventilation Mechanism',
          values: {
            agnatha: '**Velar pump** + muscular branchial basket (tidal when attached)',
            elasmobranch: 'Buccal-branchial pump (+ **spiracles** in rays) or **ram ventilation**',
            teleost: '**Dual buccal-opercular two-pump** (overlapping phases) or **ram**',
            amphibia: '**4-stroke positive-pressure buccal force pump** + elastic recoil',
            reptilia: '**Negative-pressure aspiration**: costal (lizards), visceral (turtles), **hepatic piston** (crocs)',
            aves: '**Two-cycle unidirectional airflow** via air sacs & aerodynamic valving',
            mammalia: '**Negative-pressure aspiration**: dome **diaphragm** + external intercostals',
          },
        },
        {
          feature: 'Gas-Exchange Geometry',
          values: {
            agnatha: 'Counter-current across pouch lamellae',
            elasmobranch: '**Counter-current** across secondary lamellae (>80% O₂ extraction)',
            teleost: '**Counter-current** across secondary lamellae (>80% O₂ extraction)',
            amphibia: 'Tidal **uniform-pool** exchange in faveoli + cutaneous capillary bed',
            reptilia: 'Tidal uniform-pool in most; **unidirectional** airflow in crocodilians/varanids',
            aves: '**Crosscurrent (~90°)** air-to-blood capillary crossing in parabronchi',
            mammalia: 'Tidal **uniform-pool** across thin Type I pneumocyte alveoli (+ **surfactant**)',
          },
        },
        {
          feature: 'Vocal / Sound & Special Notes',
          values: {
            agnatha: 'No vocal organ; **Ammocoetes** filter-feeding pharynx',
            elasmobranch: 'No swim bladder or vocal cords',
            teleost: 'Dorsal **gas bladder** (physostomous/physoclistous + Root effect)',
            amphibia: '**Larynx** + vocal sacs; *Plethodontidae* **100% lungless cutaneous**',
            reptilia: 'Larynx (mostly silent/hissing; *Rheodytes* **cloacal bursae**)',
            aves: '**Syrinx** at tracheobronchial junction; pneumatic bones',
            mammalia: '**Larynx** with epiglottis & vocal cords; **Type II DPPC surfactant**',
          },
        },
      ],
    },
    {
      id: 'u6-comp-bird-pathways',
      title: 'Atlas 2: Avian Respiratory Pathways — Two-Cycle Air Flow & 9-Sac / 8-Sac Plan',
      subtitle: 'Tracing Air Parcel 1 & Parcel 2 across four strokes (In 1 → Out 1 → In 2 → Out 2) plus sac anatomy',
      columns: [
        { key: 'insp1', label: 'Cycle 1: Inspiration 1 (In 1)' },
        { key: 'exp1', label: 'Cycle 1: Expiration 1 (Out 1)' },
        { key: 'insp2', label: 'Cycle 2: Inspiration 2 (In 2)' },
        { key: 'exp2', label: 'Cycle 2: Expiration 2 (Out 2)' },
      ],
      rows: [
        {
          feature: 'Bellows State & Pressure',
          values: {
            insp1: 'Sternum lowers; **both posterior & anterior sacs expand** (sub-atmospheric pressure draws air in)',
            exp1: 'Sternum rises; **both posterior & anterior sacs compress** (positive pressure drives air forward)',
            insp2: 'Sternum lowers again; **both sac groups expand** simultaneously',
            exp2: 'Sternum rises again; **both sac groups compress** simultaneously',
          },
        },
        {
          feature: 'Position of Air Parcel 1 (Fresh Breath 1)',
          values: {
            insp1: 'Enters trachea → primary bronchus → bypasses paleopulmo → fills **posterior air sacs** (caudal thoracic & abdominal)',
            exp1: 'Driven from posterior sacs → mediodorsal bronchi → flows **caudocranially through paleopulmo parabronchi** (**O₂/CO₂ exchange!**)',
            insp2: 'Drawn forward out of parabronchi into **anterior air sacs** (interclavicular, cervical, cranial thoracic)',
            exp2: 'Expelled from anterior sacs → medioventral bronchi → primary bronchus → **exhaled out via trachea**',
          },
        },
        {
          feature: 'Concurrent Events (Parcel 2 / Previous Breath)',
          values: {
            insp1: 'Prior breath inside parabronchi moves into **anterior air sacs**',
            exp1: 'Prior breath in anterior sacs is **expelled out the trachea**',
            insp2: 'Fresh **Parcel 2** enters trachea and fills **posterior air sacs**',
            exp2: '**Parcel 2** flows caudocranially through **parabronchi** for continuous O₂ uptake',
          },
        },
        {
          feature: 'Valving & 9-Sac vs. 8-Sac Note',
          values: {
            insp1: '**Aerodynamic valving** (momentum + bronchial geometry, no mechanical valves) directs inflow past medioventral openings',
            exp1: 'Aerodynamic valving prevents backflow down primary bronchus, shunting air into **mediodorsal bronchi**',
            insp2: '**Standard 9-sac plan** (*Columba*): 4 paired (cervical, cran. thoracic, caud. thoracic, abdominal) + 1 unpaired interclavicular',
            exp2: '**8-sac variant** (passerines/turkeys): fused cervical/interclavicular sacs; **neopulmo** adds minor bidirectional flow',
          },
        },
      ],
    },
    {
      id: 'u6-comp-accessory-organs',
      title: 'Atlas 3: Accessory Respiratory Organs in Air-Breathing Fishes & Aquatic Turtles',
      subtitle: 'Anatomical origin, structural specializations, ecological habit & gas-exchange partitioning',
      columns: [
        { key: 'anabas', label: 'Anabas (Climbing Perch)' },
        { key: 'clarias', label: 'Clarias (Magur)' },
        { key: 'heteropneustes', label: 'Heteropneustes (Singhi)' },
        { key: 'channa', label: 'Channa (Murrel)' },
        { key: 'other_fish', label: 'Loach / Gar / Mudskipper' },
        { key: 'rheodytes', label: 'Rheodytes (Turtle)' },
      ],
      rows: [
        {
          feature: 'Accessory Organ',
          values: {
            anabas: '**Labyrinthine organ** inside paired suprabranchial chambers',
            clarias: '**Arborescent (dendritic) organ** inside suprabranchial chambers',
            heteropneustes: '**Paired elongate tubular air sacs** in trunk',
            channa: '**Vascular suprabranchial chambers** + buccopharynx',
            other_fish: '*Misgurnus*: **posterior intestine**; *Lepisosteus*: **gas bladder**; *Periophthalmus*: **skin + buccopharynx**',
            rheodytes: '**Paired cloacal bursae** lined with vascular papillae',
          },
        },
        {
          feature: 'Anatomical Origin & Structure',
          values: {
            anabas: 'Concentric **rosette-like folded bony plates** from 1st epibranchial covered by vascular mucosa',
            clarias: 'Branched **coralliform/tree-like** vascular outgrowths from **2nd & 4th gill arches**',
            heteropneustes: 'Muscular, vascular **tubular pouches** extending posteriorly from gill chamber into **caudal trunk myotomes**',
            channa: 'Diverticula dorsal to gills **without labyrinth plates**; lined by folded vascular **alveolar-like mucosa**',
            other_fish: 'Hindgut mucosa thinned & capillary-rich (loach); trabeculated **physostomous** bladder (gar); capillary epidermis (mudskipper)',
            rheodytes: 'Muscular outpocketings of the **cloaca** bearing dense, branching **respiratory fimbriae/papillae**',
          },
        },
        {
          feature: 'Respiratory Mode & Dependence',
          values: {
            anabas: '**Obligate air breather** (drowns if prevented from surfacing); bimodal CO₂ loss at gills',
            clarias: '**Facultative air breather** (survives hypoxic mud via dendritic trees + reduced gill collapse)',
            heteropneustes: '**Facultative/bimodal** air breather in stagnant tropical swamps',
            channa: '**Obligate air breather** (rises regularly to gulp air; thrives in shallow marshes)',
            other_fish: '*Misgurnus* & *Lepisosteus*: **facultative**; *Periophthalmus*: **amphibious bimodal** breather',
            rheodytes: '**Bimodal aquatic** respiration: extracts **~70% O₂ underwater** via cloacal pumping + lungs at surface',
          },
        },
      ],
    },
  ],
  walkthroughs: [
    {
      id: 'wt-avian-respiration',
      title: 'Step-by-Step: Avian Two-Cycle Parcel Model & Crosscurrent Exchange',
      subtitle: 'Tracing Air Parcel 1 across four strokes (In 1 → Out 1 → In 2 → Out 2) with aerodynamic valving and 9-sac vs. 8-sac bellows',
      steps: [
        {
          shortLabel: 'In 1 (Back)',
          title: 'Cycle 1 Inspiration (In 1) — Air Parcel 1 Fills Posterior Air Sacs',
          badge: 'Stroke 1 · Inspiration 1',
          visualNote: 'Sternum lowers and ribs flare, expanding **both posterior (caudal thoracic + abdominal) and anterior sacs**. **Parcel 1** travels down the trachea and primary bronchus (mesobronchus), bypassing the medioventral openings by **aerodynamic valving** straight into the **posterior air sacs**.',
          points: [
            'Simultaneously, spent air from the previous breath exits the **paleopulmo parabronchi** into the expanding **anterior air sacs** (interclavicular, cervical, cranial thoracic).',
            'Note the **9-sac plan** (*Columba*) vs. **8-sac variant** (passerines/turkeys where cervical sacs fuse): air sacs are **avascular bellows** that perform **no gas exchange**.',
          ],
        },
        {
          shortLabel: 'Out 1 (Lung)',
          title: 'Cycle 1 Expiration (Out 1) — Caudocranial Flow & Crosscurrent Exchange',
          badge: 'Stroke 2 · Expiration 1',
          visualNote: 'Thorax compresses all sacs. **Aerodynamic valving** prevents Parcel 1 from returning down the primary bronchus, shunting it into mediodorsal secondary bronchi → **caudocranial unidirectional flow through the paleopulmo parabronchi**.',
          points: [
            'Inside **atria, infundibula, and air capillaries**, O₂ diffuses into **blood capillaries crossing at ~90°** (**serial crosscurrent exchange**), allowing arterialized blood PO₂ to exceed end-expired gas PO₂.',
            'Simultaneously, the older stale air in the **anterior air sacs** is expelled out through the trachea.',
          ],
        },
        {
          shortLabel: 'In 2 (Front)',
          title: 'Cycle 2 Inspiration (In 2) — Parcel 1 Moves to Anterior Air Sacs',
          badge: 'Stroke 3 · Inspiration 2',
          visualNote: 'As the bird inhales a second breath (**Parcel 2**), the now-deoxygenated **Parcel 1** is pulled forward out of the **parabronchi** into the expanding **anterior air sacs**.',
          points: [
            'At the exact same moment, fresh **Parcel 2** rushes past the lungs into the **posterior air sacs**, preparing the next wave of fresh air.',
          ],
        },
        {
          shortLabel: 'Out 2 (Outside)',
          title: 'Cycle 2 Expiration (Out 2) — Parcel 1 Expelled & Parcel Model Caveats',
          badge: 'Stroke 4 · Expiration 2',
          visualNote: 'On the second expiration, **Parcel 1** exits from the **anterior air sacs → medioventral bronchi → trachea → outside**, while **Parcel 2** flows caudocranially through the parabronchi.',
          points: [
            '**Continuous Extraction:** Fresh O₂-rich air sweeps through the **paleopulmo** during **both inspiration and expiration** (double respiration), powering sustained high-altitude flight.',
            '**Parcel Model Caveat:** In real birds, a minor fraction of inspired air also passes bidirectionally through the **neopulmo** network and mixes slightly at bronchial junctions rather than staying in completely sealed compartments.',
          ],
        },
      ],
    },
  ],
  diagrams: [
    {
      id: 'diag-fick-cutaneous',
      title: 'Fick’s Law & V–D–T–U Cascade in Cutaneous Capillary Exchange (*Rana* / *Plethodon*)',
      tabLabel: 'Fick & Cutaneous Skin',
      subtitle: 'Click pins 1–5 to inspect V–D–T–U stages, mucous film, thin Δx barrier, capillary perfusion & Fick variables',
      viewBox: '0 0 800 320',
      svgElements: [
        // Formula banner
        { tag: 'rect', x: '25', y: '18', width: '750', height: '42', rx: '10', fill: '#ECFDF5', stroke: '#059669', strokeWidth: '2' },
        { tag: 'text', x: '400', y: '44', textAnchor: 'middle', fill: '#065F46', fontSize: '13', fontWeight: 'bold', children: 'V–D–T–U: Ventilate → Diffuse (J = D · A · ΔP / Δx) → Transport → Use' },
        // External air/water zone
        { tag: 'rect', x: '35', y: '78', width: '430', height: '48', rx: '8', fill: '#E0F2FE', stroke: '#0284C7', strokeWidth: '1.5' },
        { tag: 'text', x: '250', y: '107', textAnchor: 'middle', fill: '#0369A1', fontSize: '12', fontWeight: 'bold', children: '1. VENTILATE: Ambient Water / Air (High PO₂, Low PCO₂)' },
        // Moist mucous film
        { tag: 'rect', x: '35', y: '126', width: '430', height: '16', fill: '#BAE6FD', stroke: '#0EA5E9', strokeWidth: '1.5' },
        { tag: 'text', x: '250', y: '138', textAnchor: 'middle', fill: '#0C4A6E', fontSize: '10', fontWeight: 'bold', children: 'Moist Mucous Film (Gases Dissolve Before Diffusion)' },
        // Thin scaleless epidermis
        { tag: 'rect', x: '35', y: '142', width: '430', height: '30', fill: '#FDE68A', stroke: '#D97706', strokeWidth: '2' },
        { tag: 'text', x: '250', y: '161', textAnchor: 'middle', fill: '#92400E', fontSize: '11', fontWeight: 'bold', children: '2. DIFFUSE: Thin Scaleless Epidermis (Minimal Δx, Large Area A)' },
        // Mucous gland flask
        { tag: 'ellipse', cx: '110', cy: '215', rx: '24', ry: '28', fill: '#7DD3FC', stroke: '#0284C7', strokeWidth: '2' },
        { tag: 'rect', x: '104', y: '142', width: '12', height: '48', fill: '#7DD3FC', stroke: '#0284C7', strokeWidth: '1.5' },
        // Dermis + Dense capillary bed (V = Vascular)
        { tag: 'rect', x: '35', y: '172', width: '430', height: '120', rx: '8', fill: '#FFF1F2', stroke: '#E11D48', strokeWidth: '2' },
        { tag: 'path', d: 'M 155 205 L 435 205', stroke: '#2563EB', strokeWidth: '10', strokeLinecap: 'round' },
        { tag: 'path', d: 'M 250 205 L 370 205', stroke: '#9333EA', strokeWidth: '10', strokeLinecap: 'round' },
        { tag: 'path', d: 'M 370 205 L 440 205', stroke: '#DC2626', strokeWidth: '10', strokeLinecap: 'round' },
        // O2 down arrow & CO2 up arrow
        { tag: 'line', x1: '295', y1: '118', x2: '295', y2: '188', stroke: '#DC2626', strokeWidth: '3' },
        { tag: 'polygon', points: '295,196 289,184 301,184', fill: '#DC2626' },
        { tag: 'text', x: '322', y: '188', fill: '#DC2626', fontSize: '11', fontWeight: 'bold', children: 'O₂ in' },
        { tag: 'line', x1: '395', y1: '196', x2: '395', y2: '124', stroke: '#2563EB', strokeWidth: '3' },
        { tag: 'polygon', points: '395,116 389,128 401,128', fill: '#2563EB' },
        { tag: 'text', x: '426', y: '188', fill: '#2563EB', fontSize: '11', fontWeight: 'bold', children: 'CO₂ out' },
        // Right summary panel
        { tag: 'rect', x: '485', y: '78', width: '290', height: '214', rx: '12', fill: '#F8FAFC', stroke: '#64748B', strokeWidth: '2' },
        { tag: 'text', x: '630', y: '104', textAnchor: 'middle', fill: '#1E293B', fontSize: '13', fontWeight: 'bold', children: 'Cutaneous Champions' },
        { tag: 'text', x: '502', y: '134', fill: '#0F766E', fontSize: '11', fontWeight: 'bold', children: '1. Plethodontidae (Lungless)' },
        { tag: 'text', x: '502', y: '152', fill: '#475569', fontSize: '11', children: '100% skin + buccopharyngeal' },
        { tag: 'text', x: '502', y: '184', fill: '#0F766E', fontSize: '11', fontWeight: 'bold', children: '2. Frog (Rana) Split' },
        { tag: 'text', x: '502', y: '202', fill: '#475569', fontSize: '11', children: '~30–35% O₂ / >75% CO₂ via skin' },
        { tag: 'text', x: '502', y: '220', fill: '#475569', fontSize: '11', children: '100% in hibernation/aestivation' },
        { tag: 'text', x: '502', y: '252', fill: '#0F766E', fontSize: '11', fontWeight: 'bold', children: '3. Anguilla, Periophthalmus, Trionyx' },
        { tag: 'text', x: '502', y: '270', fill: '#475569', fontSize: '11', children: 'Eels (60% O₂ on damp land); sea snakes' },
      ],
      hotspots: [
        {
          id: 'fc-fick',
          x: 400,
          y: 39,
          label: 'V-D-T-U & Fick Law',
          structure: 'V–D–T–U Cascade & Fick’s First Law (J = D · A · ΔP / Δx)',
          functionText: '**V**entilate (bulk flow) → **D**iffuse across a moist, thin (**Δx**), large-area (**A**) membrane → **T**ransport via blood perfusion → **U**se in mitochondrial cellular respiration.',
          examRelevance: 'Core quantitative & physiological framework (pp. 02–03).',
        },
        {
          id: 'fc-mucus',
          x: 110,
          y: 215,
          label: 'Mucous Gland (Moist Film)',
          structure: 'Dermal Mucous Gland & Moist Surface Film',
          functionText: 'Secretes a continuous **aqueous mucous coat** so O₂ and CO₂ can dissolve before diffusing across the membrane.',
          examRelevance: 'Dry keratinized amniote skin cannot perform cutaneous respiration.',
        },
        {
          id: 'fc-epidermis',
          x: 205,
          y: 156,
          label: 'Diffuse: Thin Epidermis (Δx)',
          structure: 'Thin Scaleless Epidermis (Minimal Δx for Diffusion)',
          functionText: 'Minimizes diffusion distance (**Δx**) between ambient air/water and dermal blood to maximize **J** in Fick’s Law.',
          examRelevance: 'Diffusion (**D** in V–D–T–U) depends on thinness, moisture, and large surface area (**A**).',
        },
        {
          id: 'fc-capillary',
          x: 340,
          y: 205,
          label: 'Transport: Dermal Capillaries',
          structure: 'Subepidermal Capillary Perfusion (Transport & Mitochondrial Use)',
          functionText: 'Rich vascular perfusion (**T**ransport) sweeps O₂ away to tissues for mitochondrial ATP (**U**se), maintaining a steep **ΔP** across the skin.',
          examRelevance: 'Eliminates **>75% of CO₂** in active frogs and **100% of gas exchange** during hibernation.',
        },
        {
          id: 'fc-plethodon',
          x: 630,
          y: 145,
          label: 'Plethodontidae & Frog Split',
          structure: '*Plethodontidae* & Amphibian Cutaneous Split',
          functionText: 'Lungless salamanders (*Plethodon*) rely **100%** on skin + buccopharynx; frogs split O₂ (~35% skin) and CO₂ (>75% skin).',
          examRelevance: 'Frequently tested in 2M/4M short notes and MCQs.',
        },
      ],
    },
    {
      id: 'diag-gill-types',
      title: 'Lamprey Pouch, Elasmobranch (Lamelliform) vs. Teleost (Filiform) Gill',
      tabLabel: 'Gill Types (3-Way)',
      subtitle: 'Click pins 1–5 to compare Lamprey pouch gills, Shark long septum & Teleost reduced septum',
      viewBox: '0 0 840 280',
      svgElements: [
        // 1. Lamprey Pouch Gill
        { tag: 'rect', x: '25', y: '35', width: '240', height: '205', rx: '14', fill: '#F3E8FF', stroke: '#7E22CE', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '145', cy: '130', rx: '68', ry: '44', fill: '#FAF5FF', stroke: '#9333EA', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 95 112 L 195 112 M 90 124 L 200 124 M 90 136 L 200 136 M 95 148 L 195 148', stroke: '#DB2777', strokeWidth: '3.5', strokeLinecap: 'round' },
        { tag: 'circle', cx: '215', cy: '130', r: '8', fill: '#6B21A8' },
        { tag: 'text', x: '145', y: '220', textAnchor: 'middle', fill: '#6B21A8', fontSize: '12', fontWeight: 'bold', children: 'LAMPREY (7 Pouch Gills)' },
        // 2. Elasmobranch Gill (Long Septum)
        { tag: 'rect', x: '295', y: '35', width: '250', height: '205', rx: '14', fill: '#FEF3C7', stroke: '#B45309', strokeWidth: '2.5' },
        { tag: 'circle', cx: '335', cy: '130', r: '18', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2.5' },
        { tag: 'rect', x: '353', y: '122', width: '165', height: '16', rx: '5', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'path', d: 'M 360 118 L 485 118 M 360 105 L 480 105 M 360 142 L 485 142 M 360 155 L 480 155', stroke: '#E11D48', strokeWidth: '4.5', strokeLinecap: 'round' },
        { tag: 'text', x: '420', y: '220', textAnchor: 'middle', fill: '#92400E', fontSize: '12', fontWeight: 'bold', children: 'ELASMOBRANCH (Lamelliform)' },
        // 3. Teleost Gill (Reduced Septum)
        { tag: 'rect', x: '575', y: '35', width: '240', height: '205', rx: '14', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2.5' },
        { tag: 'circle', cx: '615', cy: '130', r: '18', fill: '#CBD5E1', stroke: '#475569', strokeWidth: '2.5' },
        { tag: 'rect', x: '633', y: '122', width: '30', height: '16', rx: '4', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'path', d: 'M 663 118 L 780 96 M 663 123 L 780 114 M 663 137 L 780 146 M 663 142 L 780 164', stroke: '#0F766E', strokeWidth: '4.5', strokeLinecap: 'round' },
        { tag: 'path', d: 'M 792 75 Q 804 130 792 185', fill: 'none', stroke: '#0369A1', strokeWidth: '4', strokeLinecap: 'round' },
        { tag: 'text', x: '695', y: '220', textAnchor: 'middle', fill: '#115E59', fontSize: '12', fontWeight: 'bold', children: 'TELEOST (Filiform + Operculum)' },
      ],
      hotspots: [
        {
          id: 'gl-lamprey',
          x: 145,
          y: 130,
          label: 'Lamprey Pouch Gill',
          structure: 'Spherical Gill Pouch (*Petromyzon* — Marsipobranch)',
          functionText: '**7 pairs of muscular spherical pouches** lined by pleated gill lamellae; ventilated via a **velar pump** and branchial basket compression.',
          examRelevance: 'Diagnostic of **Agnatha / Cyclostomata** (pp. 06–07).',
        },
        {
          id: 'gl-arch',
          x: 335,
          y: 130,
          label: 'Gill Arch & Rakers',
          structure: 'Visceral Gill Arch + Gill Rakers',
          functionText: 'Skeletal support carrying **afferent & efferent branchial arteries** and food-straining **gill rakers**.',
          examRelevance: '5–7 pairs in sharks; 4 holobranch pairs in teleosts.',
        },
        {
          id: 'gl-septum-long',
          x: 455,
          y: 130,
          label: 'Long Septum (Shark)',
          structure: 'Long Interbranchial Septum (Lamelliform Gill)',
          functionText: 'Septum extends **beyond gill filaments** to form an external flap covering each **naked gill slit** (no operculum); spiracle aids benthic rays.',
          examRelevance: 'Diagnostic of **Chondrichthyes** (*Scoliodon*).',
        },
        {
          id: 'gl-septum-short',
          x: 648,
          y: 130,
          label: 'Reduced Septum (Teleost)',
          structure: 'Reduced Interbranchial Septum (Filiform Gill)',
          functionText: 'Septum is **very short**; free tips of primary filaments hang freely inside a common branchial chamber.',
          examRelevance: 'Diagnostic of **Osteichthyes** (*Labeo*).',
        },
        {
          id: 'gl-filaments',
          x: 745,
          y: 145,
          label: 'Free Filaments & Operculum',
          structure: 'Free Holobranch Filaments & Bony Operculum',
          functionText: 'Two **hemibranchs** form one **holobranch**; **secondary lamellae** with **pillar cells** perform **counter-current gas exchange** under the **operculum**.',
          examRelevance: 'Maximizes O₂ extraction (**>80%**).',
        },
      ],
    },
    {
      id: 'diag-countercurrent-gill',
      title: 'Counter-Current vs. Co-Current Exchange in Fish Gill Lamellae',
      tabLabel: 'Counter-Current Gill',
      subtitle: 'Click pins 1–4 to compare >80% counter-current extraction against 50% co-current equilibrium',
      viewBox: '0 0 800 320',
      svgElements: [
        // Top Panel: Counter-Current
        { tag: 'rect', x: '25', y: '20', width: '750', height: '132', rx: '12', fill: '#ECFDF5', stroke: '#059669', strokeWidth: '2.5' },
        { tag: 'text', x: '45', y: '44', fill: '#065F46', fontSize: '13', fontWeight: 'bold', children: 'A. COUNTER-CURRENT EXCHANGE (Real Fish Gill — Extracts >80% O₂)' },
        // Water channel top
        { tag: 'rect', x: '70', y: '56', width: '640', height: '28', rx: '6', fill: '#DBEAFE', stroke: '#2563EB', strokeWidth: '2' },
        { tag: 'text', x: '110', y: '75', fill: '#1E40AF', fontSize: '12', fontWeight: 'bold', children: 'Water: 100%' },
        { tag: 'text', x: '380', y: '75', fill: '#1E40AF', fontSize: '12', fontWeight: 'bold', children: '→  65%  →  40%  →' },
        { tag: 'text', x: '660', y: '75', fill: '#1E40AF', fontSize: '12', fontWeight: 'bold', children: '15% (Out)' },
        // Blood channel bottom (opposite direction)
        { tag: 'rect', x: '70', y: '104', width: '640', height: '28', rx: '6', fill: '#FFE4E6', stroke: '#E11D48', strokeWidth: '2' },
        { tag: 'text', x: '110', y: '123', fill: '#9F1239', fontSize: '12', fontWeight: 'bold', children: 'Blood: 85% (Out)' },
        { tag: 'text', x: '380', y: '123', fill: '#9F1239', fontSize: '12', fontWeight: 'bold', children: '←  55%  ←  30%  ←' },
        { tag: 'text', x: '660', y: '123', fill: '#9F1239', fontSize: '12', fontWeight: 'bold', children: '5% (In)' },
        // Diffusion arrows down across whole length
        { tag: 'line', x1: '210', y1: '86', x2: '210', y2: '100', stroke: '#059669', strokeWidth: '2.5' },
        { tag: 'line', x1: '400', y1: '86', x2: '400', y2: '100', stroke: '#059669', strokeWidth: '2.5' },
        { tag: 'line', x1: '580', y1: '86', x2: '580', y2: '100', stroke: '#059669', strokeWidth: '2.5' },
        // Bottom Panel: Co-Current
        { tag: 'rect', x: '25', y: '168', width: '750', height: '132', rx: '12', fill: '#FEF2F2', stroke: '#DC2626', strokeWidth: '2.5' },
        { tag: 'text', x: '45', y: '192', fill: '#991B1B', fontSize: '13', fontWeight: 'bold', children: 'B. HYPOTHETICAL CO-CURRENT FLOW (Equilibrates at ~50% Ceiling)' },
        { tag: 'rect', x: '70', y: '204', width: '640', height: '28', rx: '6', fill: '#DBEAFE', stroke: '#2563EB', strokeWidth: '2' },
        { tag: 'text', x: '110', y: '223', fill: '#1E40AF', fontSize: '12', fontWeight: 'bold', children: 'Water: 100%' },
        { tag: 'text', x: '380', y: '223', fill: '#1E40AF', fontSize: '12', fontWeight: 'bold', children: '→  65%  →  50%  →' },
        { tag: 'text', x: '660', y: '223', fill: '#1E40AF', fontSize: '12', fontWeight: 'bold', children: '50% (Wasted)' },
        { tag: 'rect', x: '70', y: '252', width: '640', height: '28', rx: '6', fill: '#FFE4E6', stroke: '#E11D48', strokeWidth: '2' },
        { tag: 'text', x: '110', y: '271', fill: '#9F1239', fontSize: '12', fontWeight: 'bold', children: 'Blood: 0%' },
        { tag: 'text', x: '380', y: '271', fill: '#9F1239', fontSize: '12', fontWeight: 'bold', children: '→  35%  →  50%  →' },
        { tag: 'text', x: '660', y: '271', fill: '#9F1239', fontSize: '12', fontWeight: 'bold', children: '50% (Stalled)' },
        { tag: 'line', x1: '210', y1: '234', x2: '210', y2: '248', stroke: '#D97706', strokeWidth: '2.5' },
        { tag: 'text', x: '560', y: '247', textAnchor: 'middle', fill: '#991B1B', fontSize: '11', fontWeight: 'bold', children: 'ΔPO₂ = 0 (No further net diffusion)' },
      ],
      hotspots: [
        {
          id: 'cc-gradient',
          x: 400,
          y: 94,
          label: 'Sustained ΔPO₂ Gradient',
          structure: 'Continuous Counter-Current ΔPO₂ Gradient',
          functionText: 'Water flows opposite to blood in **secondary lamellae**, keeping water PO₂ consistently higher than blood PO₂ from start to finish.',
          examRelevance: 'Core reason fishes extract **>80% of dissolved O₂** from hypoxic water.',
        },
        {
          id: 'cc-outflow',
          x: 135,
          y: 118,
          label: 'Oxygenated Efferent Blood',
          structure: 'Efferent Branchial Vessel (~85% Saturation)',
          functionText: 'Almost-fully oxygenated blood meets **100% fresh incoming water**, lifting blood O₂ far above the 50% equilibrium limit.',
          examRelevance: 'Feeds directly into the dorsal aorta.',
        },
        {
          id: 'cc-cocurrent',
          x: 560,
          y: 247,
          label: 'Co-Current Equilibrium',
          structure: 'Co-Current Equilibrium Plateau (50% Cap)',
          functionText: 'Parallel streams equalize halfway along the lamella (**ΔPO₂ → 0**), capping extraction at **50%**.',
          examRelevance: 'Classic 4M/8M comparison question.',
        },
        {
          id: 'cc-water-pump',
          x: 660,
          y: 70,
          label: 'Buccal-Opercular Outflow',
          structure: 'Depleted Water Outflow (~15% O₂ Remaining)',
          functionText: 'Driven continuously across gill curtains by the **overlapping buccal-opercular two-pump** (or **ram ventilation**).',
          examRelevance: 'Notice contrast with avian **crosscurrent** exchange.',
        },
      ],
    },
    {
      id: 'diag-swimbladder-lung-buds',
      title: 'Foregut Buds: Ventral Lung vs. Dorsal Gas Bladder (Physostomous & Physoclistous)',
      tabLabel: 'Foregut Buds & Bladders',
      subtitle: 'Click pins 1–5 to inspect embryonic ventral lung bud, dorsal bladder bud, pneumatic duct & rete mirabile',
      viewBox: '0 0 800 320',
      svgElements: [
        // Left Panel: Embryonic Foregut Buds
        { tag: 'rect', x: '25', y: '25', width: '355', height: '270', rx: '12', fill: '#F8FAFC', stroke: '#475569', strokeWidth: '2.5' },
        { tag: 'text', x: '202', y: '50', textAnchor: 'middle', fill: '#1E293B', fontSize: '13', fontWeight: 'bold', children: 'A. Embryonic Foregut Outpocketings' },
        // Foregut tube
        { tag: 'rect', x: '70', y: '142', width: '250', height: '30', rx: '12', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'text', x: '185', y: '162', textAnchor: 'middle', fill: '#92400E', fontSize: '11', fontWeight: 'bold', children: 'Foregut / Oesophagus' },
        // Dorsal Gas Bladder bud
        { tag: 'path', d: 'M 215 142 C 215 95, 290 78, 330 98 C 350 112, 340 132, 305 135 L 228 142 Z', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2.5' },
        { tag: 'text', x: '278', y: '108', textAnchor: 'middle', fill: '#0369A1', fontSize: '11', fontWeight: 'bold', children: 'Dorsal Gas Bladder' },
        // Ventral Lung bud
        { tag: 'path', d: 'M 195 172 C 195 220, 275 245, 320 225 C 340 212, 325 186, 290 182 L 210 172 Z', fill: '#FECDD3', stroke: '#E11D48', strokeWidth: '2.5' },
        { tag: 'text', x: '268', y: '214', textAnchor: 'middle', fill: '#9F1239', fontSize: '11', fontWeight: 'bold', children: 'Ventral Paired Lungs' },
        { tag: 'text', x: '202', y: '272', textAnchor: 'middle', fill: '#475569', fontSize: '11', children: 'Tetrapods, Dipnoi & Polypterus = Ventral | Teleosts = Dorsal' },
        // Right Panel: Physostomous vs Physoclistous
        { tag: 'rect', x: '405', y: '25', width: '370', height: '270', rx: '12', fill: '#F0FDF4', stroke: '#15803D', strokeWidth: '2.5' },
        { tag: 'text', x: '590', y: '50', textAnchor: 'middle', fill: '#14532D', fontSize: '13', fontWeight: 'bold', children: 'B. Physostomous vs. Physoclistous Bladder' },
        // Physostomous top
        { tag: 'ellipse', cx: '635', cy: '105', rx: '95', ry: '26', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2' },
        { tag: 'path', d: 'M 465 138 L 548 112', stroke: '#0284C7', strokeWidth: '6', strokeLinecap: 'round' },
        { tag: 'rect', x: '430', y: '132', width: '85', height: '18', rx: '5', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '1.5' },
        { tag: 'text', x: '635', y: '109', textAnchor: 'middle', fill: '#0369A1', fontSize: '11', fontWeight: 'bold', children: 'Physostomous (Pneumatic Duct)' },
        // Physoclistous bottom
        { tag: 'ellipse', cx: '615', cy: '220', rx: '115', ry: '32', fill: '#DDD6FE', stroke: '#6D28D9', strokeWidth: '2.5' },
        { tag: 'rect', x: '520', y: '207', width: '58', height: '26', rx: '6', fill: '#FCA5A5', stroke: '#DC2626', strokeWidth: '2' },
        { tag: 'text', x: '549', y: '224', textAnchor: 'middle', fill: '#991B1B', fontSize: '10', fontWeight: 'bold', children: 'Rete/Gland' },
        { tag: 'ellipse', cx: '688', cy: '220', rx: '24', ry: '15', fill: '#93C5FD', stroke: '#1D4ED8', strokeWidth: '2' },
        { tag: 'text', x: '688', y: '224', textAnchor: 'middle', fill: '#1E3A8A', fontSize: '10', fontWeight: 'bold', children: 'Oval' },
        { tag: 'text', x: '590', y: '275', textAnchor: 'middle', fill: '#4C1D95', fontSize: '11', fontWeight: 'bold', children: 'Physoclistous (No Duct — Root-Effect Secretion)' },
      ],
      hotspots: [
        {
          id: 'sb-dorsal',
          x: 278,
          y: 108,
          label: 'Dorsal Gas Bladder Bud',
          structure: 'Dorsal Foregut Bud (Teleost Swim Bladder)',
          functionText: 'Arises **dorsally** from the embryonic foregut; primarily hydrostatic, though trabeculated for air breathing in **gars** (*Lepisosteus*) and **Amia**.',
          examRelevance: 'Contrasts with ventral tetrapod lungs (pp. 14–15).',
        },
        {
          id: 'sb-ventral',
          x: 268,
          y: 214,
          label: 'Ventral Lung Bud',
          structure: 'Ventral Foregut Bud (Lungs)',
          functionText: 'Paired **ventral** foregut pouches forming true lungs in **tetrapods**, **bichirs** (*Polypterus*), and *Protopterus*/*Lepidosiren* (*Neoceratodus* migrates dorsally).',
          examRelevance: 'Key evolutionary homology question.',
        },
        {
          id: 'sb-duct',
          x: 506,
          y: 125,
          label: 'Pneumatic Duct',
          structure: 'Ductus Pneumaticus (Physostomous)',
          functionText: 'Open connection between swim bladder and oesophagus (carps, salmonids, gars); allows gulping/burping air.',
          examRelevance: 'Diagnostic of **physostomous** condition.',
        },
        {
          id: 'sb-rete',
          x: 549,
          y: 220,
          label: 'Gas Gland & Rete Mirabile',
          structure: 'Gas Gland & Rete Mirabile (Physoclistous)',
          functionText: 'Lactic acid secretion triggers the **Root effect**, releasing O₂ from Hb into the bladder via counter-current **rete mirabile** capillaries.',
          examRelevance: 'Inflates physoclistous bladders (perch) at depth.',
        },
        {
          id: 'sb-oval',
          x: 688,
          y: 220,
          label: 'Resorptive Oval',
          structure: 'Muscular Oval (Gas Resorption)',
          functionText: 'Sphincter-controlled capillary patch that absorbs excess O₂ back into venous blood during ascent.',
          examRelevance: 'Balances gas gland secretion in physoclists.',
        },
      ],
    },
    {
      id: 'diag-buccal-pump-faveolar',
      title: 'Amphibian 4-Stroke Buccal Pump & Reptilian Faveolar / Hepatic Piston',
      tabLabel: 'Buccal vs. Faveolar',
      subtitle: 'Click pins 1–4 to compare frog positive-pressure swallowing with reptilian faveolar & crocodilian hepatic-piston aspiration',
      viewBox: '0 0 820 320',
      svgElements: [
        // Left: Amphibian 4-stroke buccal pump
        { tag: 'rect', x: '25', y: '25', width: '375', height: '270', rx: '12', fill: '#ECFDF5', stroke: '#059669', strokeWidth: '2.5' },
        { tag: 'text', x: '212', y: '50', textAnchor: 'middle', fill: '#065F46', fontSize: '13', fontWeight: 'bold', children: 'A. Amphibia: 4-Stroke Positive Buccal Pump' },
        // Buccal cavity + lowered/raised floor
        { tag: 'path', d: 'M 75 110 L 210 110 L 210 168 Q 140 198 75 152 Z', fill: '#BAE6FD', stroke: '#0284C7', strokeWidth: '2.5' },
        { tag: 'text', x: '142', y: '145', textAnchor: 'middle', fill: '#0C4A6E', fontSize: '11', fontWeight: 'bold', children: 'Buccal Cavity' },
        // Nares & Glottis
        { tag: 'circle', cx: '85', cy: '108', r: '6', fill: '#0369A1' },
        { tag: 'rect', x: '210', y: '132', width: '24', height: '14', rx: '3', fill: '#F59E0B', stroke: '#B45309', strokeWidth: '1.5' },
        // Saccular lung with shallow septa
        { tag: 'ellipse', cx: '305', cy: '148', rx: '68', ry: '42', fill: '#FECDD3', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'line', x1: '275', y1: '112', x2: '275', y2: '128', stroke: '#BE123C', strokeWidth: '2' },
        { tag: 'line', x1: '310', y1: '107', x2: '310', y2: '125', stroke: '#BE123C', strokeWidth: '2' },
        { tag: 'line', x1: '310', y1: '172', x2: '310', y2: '188', stroke: '#BE123C', strokeWidth: '2' },
        { tag: 'text', x: '305', y: '152', textAnchor: 'middle', fill: '#9F1239', fontSize: '11', fontWeight: 'bold', children: 'Saccular Lung' },
        { tag: 'text', x: '212', y: '232', textAnchor: 'middle', fill: '#065F46', fontSize: '11', children: '1. Floor down (nares open) → 2. Glottis open (recoil)' },
        { tag: 'text', x: '212', y: '252', textAnchor: 'middle', fill: '#065F46', fontSize: '11', children: '3. Nares shut + floor up (push) → 4. Glottis shut' },
        // Right: Reptilian Faveolar + Crocodilian Hepatic Piston
        { tag: 'rect', x: '420', y: '25', width: '375', height: '270', rx: '12', fill: '#FFFBEB', stroke: '#D97706', strokeWidth: '2.5' },
        { tag: 'text', x: '607', y: '50', textAnchor: 'middle', fill: '#92400E', fontSize: '13', fontWeight: 'bold', children: 'B. Reptilia: Faveolar Lung & Hepatic Piston' },
        // Faveolar lung
        { tag: 'ellipse', cx: '535', cy: '135', rx: '82', ry: '48', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2.5' },
        { tag: 'circle', cx: '495', cy: '122', r: '10', fill: '#FFF1F2', stroke: '#BE123C', strokeWidth: '1.5' },
        { tag: 'circle', cx: '535', cy: '115', r: '10', fill: '#FFF1F2', stroke: '#BE123C', strokeWidth: '1.5' },
        { tag: 'circle', cx: '575', cy: '125', r: '10', fill: '#FFF1F2', stroke: '#BE123C', strokeWidth: '1.5' },
        { tag: 'circle', cx: '515', cy: '150', r: '10', fill: '#FFF1F2', stroke: '#BE123C', strokeWidth: '1.5' },
        { tag: 'circle', cx: '555', cy: '152', r: '10', fill: '#FFF1F2', stroke: '#BE123C', strokeWidth: '1.5' },
        // Liver + Diaphragmaticus (Hepatic piston)
        { tag: 'ellipse', cx: '658', cy: '135', rx: '36', ry: '44', fill: '#A16207', stroke: '#713F12', strokeWidth: '2' },
        { tag: 'text', x: '658', y: '139', textAnchor: 'middle', fill: '#FFFFFF', fontSize: '11', fontWeight: 'bold', children: 'Liver' },
        { tag: 'line', x1: '696', y1: '135', x2: '755', y2: '135', stroke: '#B91C1C', strokeWidth: '6', strokeLinecap: 'round' },
        { tag: 'polygon', points: '765,135 748,127 748,143', fill: '#B91C1C' },
        { tag: 'text', x: '607', y: '225', textAnchor: 'middle', fill: '#78350F', fontSize: '11', fontWeight: 'bold', children: 'Diaphragmaticus pulls liver caudally (Hepatic Piston)' },
        { tag: 'text', x: '607', y: '248', textAnchor: 'middle', fill: '#78350F', fontSize: '11', children: 'Snakes: right lung only | Turtles: girdle/visceral shift' },
      ],
      hotspots: [
        {
          id: 'bf-buccal',
          x: 142,
          y: 145,
          label: 'Buccal Force Pump',
          structure: 'Amphibian Positive-Pressure Buccal Pump',
          functionText: 'Lacking ribs and diaphragm, amphibians depress the buccal floor to draw air in via nares, then **elevate it with nares shut** to push air into lungs.',
          examRelevance: '4-stroke cycle contrasts with negative-pressure amniote aspiration (pp. 16–17).',
        },
        {
          id: 'bf-saccular',
          x: 305,
          y: 148,
          label: 'Saccular Lung (Faveoli)',
          structure: 'Simple Saccular Lung with Shallow Septa',
          functionText: 'Elastic wall recoil drives expiration when the glottis opens; large central lumen supplemented by cutaneous O₂/CO₂ exchange.',
          examRelevance: 'Typical of *Rana* and *Bufo*.',
        },
        {
          id: 'bf-faveolar',
          x: 535,
          y: 135,
          label: 'Reptilian Faveolar Lung',
          structure: 'Honeycomb Faveolar Lung (Negative Aspiration)',
          functionText: 'Deep internal partitions form **faveoli**, greatly increasing gas-exchange surface area; ventilated by **costal aspiration** (lizards/snakes) or visceral piston (turtles).',
          examRelevance: 'Crocodilians & varanids also exhibit **unidirectional airflow** without air sacs.',
        },
        {
          id: 'bf-hepatic',
          x: 685,
          y: 135,
          label: 'Crocodilian Hepatic Piston',
          structure: 'Liver & *Diaphragmaticus* Muscle (Hepatic Piston)',
          functionText: 'Contraction of the **diaphragmaticus** pulls the liver posteriorly, expanding the pleural space to draw air into the lungs.',
          examRelevance: 'Signature crocodilian mechanism alongside rib expansion (pp. 18–19).',
        },
      ],
    },
    {
      id: 'diag-avian-airsacs',
      title: 'Avian Lungs & 9/8 Air Sacs (Two-Cycle Unidirectional Airflow)',
      tabLabel: 'Avian Lungs & Air Sacs',
      subtitle: 'Click pins 1–5 to inspect the trachea, syrinx, anterior/posterior air sacs & crosscurrent parabronchial lung',
      viewBox: '0 0 800 500',
      imageUrl: './diagrams/avian-lungs.jpg',
      hotspots: [
        {
          id: 'av-trachea',
          x: 145,
          y: 355,
          label: 'Trachea & Syrinx',
          structure: 'Trachea, Syrinx & Primary Bronchi (Mesobronchi)',
          functionText: 'Long windpipe with **complete cartilaginous rings**; **syrinx** sits at the tracheobronchial bifurcation for vocalization.',
          examRelevance: 'Conducts air parcels into posterior air sacs (**In 1**) and out from anterior sacs (**Out 2**).',
        },
        {
          id: 'av-ant-sacs',
          x: 190,
          y: 225,
          label: 'Anterior Air Sacs',
          structure: 'Cranial / Anterior Air Sacs (Cervical, Interclavicular, Cranial Thoracic)',
          functionText: 'Thin-walled, avascular bellows receiving **stale air** from parabronchi during **Inspiration 2** and expelling it out the trachea during **Expiration 2**.',
          examRelevance: 'Air sacs perform **no gas exchange**; **8-sac variant** fuses cervical sacs.',
        },
        {
          id: 'av-lung',
          x: 455,
          y: 155,
          label: 'Parabronchial Lung',
          structure: 'Compact Inelastic Lung (Paleopulmo + Neopulmo Parabronchi)',
          functionText: 'Lacks blind alveoli; open-ended **parabronchi**, atria, infundibula, and **air capillaries** perform **~90° crosscurrent gas exchange** during **both inspiration and expiration**.',
          examRelevance: 'Classic **DCZO-502 Feb/Mar 2024 Q19** diagram target.',
        },
        {
          id: 'av-post-sacs',
          x: 615,
          y: 345,
          label: 'Posterior Air Sacs',
          structure: 'Caudal / Posterior Air Sacs (Caudal Thoracic & Abdominal)',
          functionText: 'Receive **fresh O₂-rich air** directly on **Inspiration 1** via aerodynamic valving and push it **caudocranially** through parabronchi on **Expiration 1**.',
          examRelevance: 'Also send pneumatic diverticula into bones (lowering specific gravity) & aid evaporative cooling.',
        },
      ],
    },
    {
      id: 'diag-bohr-haldane',
      title: 'Blood Gas Transport: Bohr Shift, Haldane Effect & RBC Chloride Shift',
      tabLabel: 'Bohr & Chloride Shift',
      subtitle: 'Click pins 1–5 to inspect the sigmoidal Hb curve, Bohr rightward shift, Root effect & RBC HCO₃⁻/Cl⁻ exchange',
      viewBox: '0 0 820 340',
      svgElements: [
        // Left Panel: Bohr Shift Graph
        { tag: 'rect', x: '25', y: '20', width: '365', height: '295', rx: '12', fill: '#F8FAFC', stroke: '#475569', strokeWidth: '2' },
        { tag: 'text', x: '207', y: '46', textAnchor: 'middle', fill: '#1E293B', fontSize: '13', fontWeight: 'bold', children: 'A. Sigmoidal Hb–O₂ Curve & Bohr Shift' },
        // Axes
        { tag: 'line', x1: '75', y1: '260', x2: '360', y2: '260', stroke: '#334155', strokeWidth: '2.5' },
        { tag: 'line', x1: '75', y1: '70', x2: '75', y2: '260', stroke: '#334155', strokeWidth: '2.5' },
        { tag: 'text', x: '217', y: '288', textAnchor: 'middle', fill: '#475569', fontSize: '11', fontWeight: 'bold', children: 'PO₂ (mmHg) — Tissue (~40) vs. Lung (~100)' },
        { tag: 'text', x: '45', y: '165', textAnchor: 'middle', fill: '#475569', fontSize: '11', fontWeight: 'bold', children: '% Sat' },
        // Myoglobin hyperbolic
        { tag: 'path', d: 'M 75 260 Q 88 92 345 84', fill: 'none', stroke: '#9333EA', strokeWidth: '2.5', strokeDasharray: '6 4' },
        { tag: 'text', x: '128', y: '86', fill: '#7E22CE', fontSize: '10', fontWeight: 'bold', children: 'Myoglobin' },
        // Normal Hb sigmoidal
        { tag: 'path', d: 'M 75 260 C 125 250, 145 110, 345 92', fill: 'none', stroke: '#0F766E', strokeWidth: '3.5' },
        // Bohr right-shifted curve
        { tag: 'path', d: 'M 75 260 C 155 256, 185 130, 345 104', fill: 'none', stroke: '#DC2626', strokeWidth: '3.5' },
        { tag: 'line', x1: '165', y1: '165', x2: '210', y2: '165', stroke: '#DC2626', strokeWidth: '2.5' },
        { tag: 'polygon', points: '218,165 206,159 206,171', fill: '#DC2626' },
        { tag: 'text', x: '205', y: '186', textAnchor: 'middle', fill: '#B91C1C', fontSize: '11', fontWeight: 'bold', children: 'Bohr Shift (↓pH, ↑CO₂, ↑T, ↑BPG)' },
        // Right Panel: RBC Chloride Shift & Haldane
        { tag: 'rect', x: '410', y: '20', width: '385', height: '295', rx: '12', fill: '#FFF1F2', stroke: '#BE123C', strokeWidth: '2' },
        { tag: 'text', x: '602', y: '46', textAnchor: 'middle', fill: '#9F1239', fontSize: '13', fontWeight: 'bold', children: 'B. RBC Carbonic Anhydrase & Chloride Shift' },
        // Tissue plasma + RBC
        { tag: 'ellipse', cx: '625', cy: '165', rx: '140', ry: '85', fill: '#FECDD3', stroke: '#E11D48', strokeWidth: '3' },
        { tag: 'text', x: '452', y: '132', fill: '#1E293B', fontSize: '11', fontWeight: 'bold', children: 'Tissue CO₂' },
        { tag: 'line', x1: '455', y1: '142', x2: '515', y2: '142', stroke: '#1E293B', strokeWidth: '2.5' },
        { tag: 'polygon', points: '523,142 511,136 511,148', fill: '#1E293B' },
        { tag: 'text', x: '625', y: '116', textAnchor: 'middle', fill: '#881337', fontSize: '11', fontWeight: 'bold', children: 'Carbonic Anhydrase (CA)' },
        { tag: 'text', x: '625', y: '136', textAnchor: 'middle', fill: '#881337', fontSize: '11', children: 'CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻' },
        // Band 3 antiporter
        { tag: 'rect', x: '590', y: '234', width: '70', height: '28', rx: '6', fill: '#FDE68A', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'text', x: '625', y: '252', textAnchor: 'middle', fill: '#92400E', fontSize: '10', fontWeight: 'bold', children: 'Band 3' },
        { tag: 'text', x: '545', y: '282', fill: '#0369A1', fontSize: '11', fontWeight: 'bold', children: 'HCO₃⁻ out (~70%)' },
        { tag: 'text', x: '698', y: '282', fill: '#0F766E', fontSize: '11', fontWeight: 'bold', children: 'Cl⁻ in (Shift)' },
        // Haldane box inside RBC
        { tag: 'rect', x: '540', y: '158', width: '170', height: '50', rx: '8', fill: '#FFFFFF', stroke: '#BE123C', strokeWidth: '1.5' },
        { tag: 'text', x: '625', y: '178', textAnchor: 'middle', fill: '#9F1239', fontSize: '11', fontWeight: 'bold', children: 'Haldane Effect: HbO₂ → Hb + O₂' },
        { tag: 'text', x: '625', y: '196', textAnchor: 'middle', fill: '#475569', fontSize: '10', children: 'Deoxy-Hb buffers H⁺ & binds carbamino-CO₂' },
      ],
      hotspots: [
        {
          id: 'bh-sigmoid',
          x: 168,
          y: 132,
          label: 'Sigmoidal Hb Curve',
          structure: 'Cooperative Sigmoidal Hb–O₂ Curve (vs. Myoglobin)',
          functionText: '4-subunit cooperativity yields high loading plateau in lungs/gills and steep unloading in active tissues; monomeric **myoglobin** is hyperbolic.',
          examRelevance: 'Essential comparative curve (pp. 32–33).',
        },
        {
          id: 'bh-bohr',
          x: 215,
          y: 165,
          label: 'Bohr Shift (& Root Effect)',
          structure: 'Bohr Effect (Right Shift) & Teleost Root Effect',
          functionText: 'Low pH, high PCO₂, heat, and 2,3-BPG shift Hb–O₂ right to **unload O₂**; the teleost **Root effect** also lowers total O₂ capacity to inflate the swim bladder.',
          examRelevance: 'High-yield 2M/4M mechanism.',
        },
        {
          id: 'bh-ca',
          x: 625,
          y: 125,
          label: 'Carbonic Anhydrase',
          structure: 'Erythrocyte Carbonic Anhydrase (CA)',
          functionText: 'Catalyzes rapid hydration of CO₂ into **H₂CO₃**, dissociating into **H⁺** and **HCO₃⁻** (~70% of blood CO₂ transport).',
          examRelevance: 'Remaining CO₂ travels as carbamino-Hb (~20–23%) and dissolved (~7–10%).',
        },
        {
          id: 'bh-chloride',
          x: 625,
          y: 248,
          label: 'Chloride Shift (Band 3)',
          structure: 'Hamburger Chloride Shift (Band 3 Cl⁻/HCO₃⁻ Antiporter)',
          functionText: 'As **HCO₃⁻** leaves the RBC into plasma, **Cl⁻** enters to preserve electrical neutrality (reverses in lungs/gills).',
          examRelevance: 'Classic short-note diagram item.',
        },
        {
          id: 'bh-haldane',
          x: 625,
          y: 183,
          label: 'Haldane Effect',
          structure: 'Haldane Effect (Deoxy-Hb Loads CO₂)',
          functionText: 'Deoxygenation increases Hb affinity for **H⁺** and **carbamino-CO₂** formation in tissues, while O₂ binding drives CO₂ off in lungs.',
          examRelevance: 'Reciprocal partner to the **Bohr effect**.',
        },
      ],
    },
    {
      id: 'diag-fish-accessory',
      title: 'Accessory Respiratory Organs in Indian Air-Breathing Fishes (A–C–H–Ch)',
      tabLabel: 'Fish Accessory (A-C-H-Ch)',
      subtitle: 'Click pins 1–4 to inspect Anabas (Labyrinthine), Clarias (Arborescent), Heteropneustes (Tubular) & Channa (Suprabranchial)',
      viewBox: '0 0 860 280',
      svgElements: [
        // 1. Anabas Labyrinthine
        { tag: 'rect', x: '22', y: '35', width: '190', height: '205', rx: '14', fill: '#FEF3C7', stroke: '#B45309', strokeWidth: '2.5' },
        { tag: 'circle', cx: '117', cy: '115', r: '42', fill: '#FDE68A', stroke: '#D97706', strokeWidth: '2.5' },
        { tag: 'circle', cx: '117', cy: '115', r: '26', fill: '#FCD34D', stroke: '#B45309', strokeWidth: '2' },
        { tag: 'circle', cx: '117', cy: '115', r: '10', fill: '#F59E0B' },
        { tag: 'text', x: '117', y: '185', textAnchor: 'middle', fill: '#92400E', fontSize: '12', fontWeight: 'bold', children: 'A: Anabas' },
        { tag: 'text', x: '117', y: '205', textAnchor: 'middle', fill: '#B45309', fontSize: '11', children: 'Labyrinthine Plates' },
        // 2. Clarias Arborescent
        { tag: 'rect', x: '230', y: '35', width: '190', height: '205', rx: '14', fill: '#CCFBF1', stroke: '#0F766E', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 325 155 L 325 102 M 325 125 L 290 90 M 325 125 L 360 90 M 325 102 L 305 68 M 325 102 L 345 68', stroke: '#BE123C', strokeWidth: '5', strokeLinecap: 'round' },
        { tag: 'text', x: '325', y: '185', textAnchor: 'middle', fill: '#115E59', fontSize: '12', fontWeight: 'bold', children: 'C: Clarias (Magur)' },
        { tag: 'text', x: '325', y: '205', textAnchor: 'middle', fill: '#0F766E', fontSize: '11', children: 'Arborescent Tree' },
        // 3. Heteropneustes Tubular Sacs
        { tag: 'rect', x: '438', y: '35', width: '190', height: '205', rx: '14', fill: '#E0F2FE', stroke: '#0369A1', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 465 95 L 598 104 C 608 106, 608 118, 598 120 L 465 112 Z', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2' },
        { tag: 'path', d: 'M 465 130 L 598 138 C 608 140, 608 152, 598 154 L 465 146 Z', fill: '#FDA4AF', stroke: '#BE123C', strokeWidth: '2' },
        { tag: 'text', x: '533', y: '185', textAnchor: 'middle', fill: '#075985', fontSize: '12', fontWeight: 'bold', children: 'H: Heteropneustes' },
        { tag: 'text', x: '533', y: '205', textAnchor: 'middle', fill: '#0369A1', fontSize: '11', children: 'Tubular Trunk Sacs' },
        // 4. Channa Suprabranchial Chamber
        { tag: 'rect', x: '646', y: '35', width: '190', height: '205', rx: '14', fill: '#FCE7F3', stroke: '#BE185D', strokeWidth: '2.5' },
        { tag: 'ellipse', cx: '741', cy: '115', rx: '52', ry: '36', fill: '#FBCFE8', stroke: '#9D174D', strokeWidth: '2.5' },
        { tag: 'path', d: 'M 702 105 Q 722 92 741 105 Q 760 118 780 105 M 702 125 Q 722 112 741 125 Q 760 138 780 125', fill: 'none', stroke: '#BE123C', strokeWidth: '2.5', strokeLinecap: 'round' },
        { tag: 'text', x: '741', y: '185', textAnchor: 'middle', fill: '#831843', fontSize: '12', fontWeight: 'bold', children: 'Ch: Channa (Murrel)' },
        { tag: 'text', x: '741', y: '205', textAnchor: 'middle', fill: '#BE185D', fontSize: '11', children: 'Vascular Suprabranchial' },
      ],
      hotspots: [
        {
          id: 'fa-anabas',
          x: 117,
          y: 115,
          label: 'Anabas (Labyrinthine)',
          structure: 'Labyrinthine Organ (*Anabas testudineus*)',
          functionText: 'Concentric **rosette-like bony plates** derived from the 1st epibranchial inside paired suprabranchial cavities, covered by vascular mucosa.',
          examRelevance: 'Obligate air breather — *Anabas* (Climbing Perch) survives hours out of water.',
        },
        {
          id: 'fa-clarias',
          x: 325,
          y: 105,
          label: 'Clarias (Arborescent)',
          structure: 'Arborescent / Dendritic Organ (*Clarias batrachus*)',
          functionText: 'Branched **coralliform / tree-like** vascular outgrowths arising from the **2nd & 4th gill arches**.',
          examRelevance: 'Allows Magur catfish to endure hypoxic muddy ponds.',
        },
        {
          id: 'fa-hetero',
          x: 533,
          y: 122,
          label: 'Heteropneustes (Tubular)',
          structure: 'Tubular Air Sacs (*Heteropneustes fossilis* / *Saccobranchus*)',
          functionText: 'Pair of long **muscular, vascularized tubular sacs** extending from gill chambers deep into **caudal trunk muscles**.',
          examRelevance: 'Classic adaptation in Singhi catfish.',
        },
        {
          id: 'fa-channa',
          x: 741,
          y: 115,
          label: 'Channa (Suprabranchial)',
          structure: 'Vascular Suprabranchial Chamber (*Channa* / *Ophiocephalus*)',
          functionText: 'Dorsal paired chambers **lacking labyrinth plates**, lined by folded, highly vascularized **alveolar-like respiratory mucosa** + buccopharynx.',
          examRelevance: 'Completes the **A–C–H–Ch** Indian air-breathing quartet (pp. 34–35).',
        },
      ],
    },
  ],
  mindMaps: [
    {
      id: 'mm-respiration',
      title: 'Unit VI Master Mind Map: Vertebrate Respiratory System & Accessory Organs',
      tabLabel: 'Unit VI Mind Map',
      root: {
        id: 'r-root',
        label: 'Vertebrate Respiratory System',
        note: '5 Pillars: V–D–T–U / Fick → Cutaneous/Branchial → Pulmonary → Blood Gas → A–C–H–Ch',
        children: [
          {
            id: 'r-fick',
            label: '1. V–D–T–U Cascade & Fick’s Law',
            note: 'J = D · A · ΔP / Δx; thin, moist, large-area, vascular membrane; air ~25–30× richer in O₂ than water',
            children: [
              { id: 'r-vdtu', label: 'V–D–T–U', note: '**V**entilate → **D**iffuse → **T**ransport (perfusion) → **U**se (mitochondria)' },
            ],
          },
          {
            id: 'r-cut-bran',
            label: '2. Cutaneous & Branchial Modes',
            children: [
              { id: 'r-cut', label: 'Cutaneous & Buccopharyngeal', note: '*Plethodontidae* (100% lungless); Frog O₂/CO₂ split & hibernation; *Anguilla*, *Trionyx*, sea snakes' },
              { id: 'r-bran-ext', label: 'External & Pouch Gills', note: 'Tadpoles, *Necturus*/*Proteus*/Axolotl; Lamprey (*Petromyzon*) **7 pouch gills + velar pump**' },
              { id: 'r-bran-int', label: 'Internal Gills & Counter-Current', note: 'Shark **lamelliform** (long septum, spiracle) vs. Teleost **filiform** (operculum, dual pump, ram); **>80% O₂**' },
            ],
          },
          {
            id: 'r-pulm-evol',
            label: '3. Foregut Buds & Pulmonary Evolution',
            children: [
              { id: 'r-buds', label: 'Foregut Buds & Bladders', note: '**Ventral lung** (*Dipnoi*, *Polypterus*) vs. **Dorsal gas bladder** (physostomous duct vs. physoclistous rete/oval)' },
              { id: 'r-amph-rep', label: 'Amphibia & Reptilia', note: 'Frog **4-stroke buccal force pump**; Reptile **faveolar** (snake right lung, turtle shell, croc **hepatic piston + unidirectional**)' },
              { id: 'r-aves', label: 'Aves (9/8 Sacs + Crosscurrent)', note: '**In 1 → Out 1 → In 2 → Out 2**; aerodynamic valving; **paleopulmo/neopulmo**; ~90° crosscurrent; **syrinx**' },
              { id: 'r-mamm', label: 'Mammalia (Alveoli + Diaphragm)', note: 'Conducting vs. respiratory zones; **Type I & Type II (DPPC surfactant, Laplace)**; **pleural negative pressure**' },
            ],
          },
          {
            id: 'r-gas-trans',
            label: '4. Blood Gas Transport',
            children: [
              { id: 'r-bohr', label: 'O₂ & Bohr / Root Effects', note: 'Sigmoidal Hb (vs. myoglobin); ↓pH, ↑PCO₂, ↑T, ↑2,3-BPG unload O₂; teleost **Root effect**' },
              { id: 'r-haldane', label: 'CO₂, Chloride Shift & Haldane', note: '~70% **HCO₃⁻** via RBC **CA + Band 3 Cl⁻ shift**; deoxy-Hb loads CO₂ (**Haldane**)' },
            ],
          },
          {
            id: 'r-acc-organs',
            label: '5. A–C–H–Ch & Accessory Organs',
            note: 'Obligate vs. facultative bimodal air breathers',
            children: [
              { id: 'r-ana', label: 'A: *Anabas*', note: '**Labyrinthine organ** (rosette plates)' },
              { id: 'r-cla', label: 'C: *Clarias*', note: '**Arborescent organ** (2nd & 4th gill arches)' },
              { id: 'r-het', label: 'H: *Heteropneustes*', note: '**Tubular trunk air sacs**' },
              { id: 'r-cha', label: 'Ch: *Channa*', note: '**Vascular suprabranchial chamber**' },
              { id: 'r-oth', label: 'Special Routes', note: '*Misgurnus* **hindgut**, *Lepisosteus* **bladder**, *Periophthalmus* **skin/buccal**, *Rheodytes* **cloacal bursae**' },
            ],
          },
        ],
      },
    },
  ],
  simulations: [
    {
      id: 'sim-gill-exchange',
      title: 'Gill Counter-Current vs. Co-Current O₂ Exchange Simulator',
      description: 'Compare blood O₂ saturation along a gill lamella under real Counter-Current flow (>80% extraction) vs. hypothetical Co-Current flow (50% equilibrium).',
      type: 'gill-exchange',
    },
  ],
  mnemonics: [
    {
      id: 'mn-u6-vdtu',
      title: 'V–D–T–U: Four Sequential Stages of Respiration & Fick’s Law',
      trick: '**V**entilate → **D**iffuse (J = D · A · ΔP / Δx) → **T**ransport → **U**se',
      explanation: 'Separate external ventilation, membrane diffusion, blood perfusion, and intracellular respiration cleanly in exams:',
      breakdown: [
        { key: 'V — Ventilate', value: 'Bulk convective flow of water or air across the exchange surface' },
        { key: 'D — Diffuse', value: 'Passive Fick’s Law flux across a **moist, thin (Δx), large-area (A)** barrier' },
        { key: 'T — Transport', value: 'Vascular perfusion & **haemoglobin** carry O₂/CO₂ between organ and tissues' },
        { key: 'U — Use', value: 'Mitochondrial oxidative phosphorylation (**cellular respiration**) consumes O₂ & makes ATP' },
      ],
    },
    {
      id: 'mn-u6-fish',
      title: 'A–C–H–Ch: Indian Air-Breathing Fish Accessory Organs',
      trick: '**A**na’s **L**ab, **C**lara’s **T**ree (**A**rborescent), **H**etero’s **T**ube, **C**hanna’s **S**uprabranchial',
      explanation: 'Match each classical Indian air-breathing fish genus to its exact gill-region organ (guaranteed 4M/8M/MCQ!):',
      breakdown: [
        { key: 'A — Anabas (Climbing Perch)', value: '**Labyrinthine organ** (concentric rosette bony plates)' },
        { key: 'C — Clarias (Magur)', value: '**Arborescent / Dendritic** tree-like organ (2nd & 4th arches)' },
        { key: 'H — Heteropneustes (Singhi)', value: '**Tubular air sacs** extending into caudal trunk muscles' },
        { key: 'Ch — Channa (Murrel)', value: '**Vascular suprabranchial chamber** + buccopharynx (no plates)' },
      ],
    },
    {
      id: 'mn-u6-bohr-haldane',
      title: 'Avian 4-Stroke Parcel Path & Bohr vs. Haldane Effects',
      trick: '**In 1 back → Out 1 lung → In 2 front → Out 2 outside** | **B**ohr **B**oots O₂; **H**aldane **H**olds CO₂',
      explanation: 'Lock in the two-cycle avian airflow sequence and blood-gas coupling rules:',
      breakdown: [
        { key: 'In 1 → Out 1', value: 'Fresh parcel enters **posterior** sacs → sweeps **caudocranially** through parabronchi' },
        { key: 'In 2 → Out 2', value: 'Spent parcel moves to **anterior** sacs → expelled out trachea' },
        { key: 'Bohr Effect', value: 'Tissue **↑CO₂ / ↓pH / ↑Temp / ↑BPG** shifts curve right → **boots O₂ off Hb**' },
        { key: 'Haldane Effect', value: 'Deoxygenated Hb **holds more H⁺ & carbamino-CO₂** → loads tissue CO₂' },
      ],
    },
  ],
  flashcards: [
    {
      id: 'u6-fc1',
      tag: 'Fish Accessory',
      question: 'Match the **A–C–H–Ch** Indian air-breathing fishes (*Anabas*, *Clarias*, *Heteropneustes*, *Channa*) to their accessory organs.',
      answer: '*Anabas*: **Labyrinthine organ**; *Clarias*: **Arborescent organ** (2nd & 4th arches); *Heteropneustes*: **Tubular trunk air sacs**; *Channa*: **Vascular suprabranchial chamber** + buccopharynx.',
    },
    {
      id: 'u6-fc2',
      tag: 'Aves',
      question: 'Compare the avian 9-sac vs. 8-sac plan, and trace **In 1 → Out 1 → In 2 → Out 2**.',
      answer: 'Standard **9 sacs** (4 paired: cervical, cran. thoracic, caud. thoracic, abdominal + 1 unpaired interclavicular) or **8 sacs** (cervical fusion in passerines/turkeys). **In 1** back (posterior sacs) → **Out 1** lung (caudocranial parabronchi) → **In 2** front (anterior sacs) → **Out 2** outside.',
    },
    {
      id: 'u6-fc3',
      tag: 'Aves',
      question: 'Where is the **syrinx** located, and how do **paleopulmo** and **neopulmo** differ?',
      answer: 'The **syrinx** sits at the **tracheobronchial bifurcation**. **Paleopulmo** has strictly **unidirectional caudocranial airflow** via aerodynamic valving; **neopulmo** is a smaller lateral network with **bidirectional** flow.',
    },
    {
      id: 'u6-fc4',
      tag: 'Pisces',
      question: 'Why does **counter-current** flow in fish gill lamellae outperform co-current flow?',
      answer: 'Blood flows **opposite** to water across secondary lamellae, keeping water **PO₂** above blood **PO₂** along the entire length and extracting **>80% of O₂** (vs. **50% equilibrium** in co-current flow).',
    },
    {
      id: 'u6-fc5',
      tag: 'Amphibia vs. Mammalia',
      question: 'Contrast amphibian **4-stroke buccal pumping** with mammalian **negative-pressure aspiration**.',
      answer: 'Frogs lack ribs/diaphragm and push air into saccular **faveoli** under **positive pressure** by elevating the buccal floor (with nares closed); mammals flatten a **muscular diaphragm** + external intercostals to lower alveolar pressure below atmospheric (**negative pressure**).',
    },
    {
      id: 'u6-fc6',
      tag: 'Swim Bladder',
      question: 'Distinguish **ventral lung vs. dorsal gas bladder** buds, and **physostomous vs. physoclistous** swim bladders.',
      answer: 'Tetrapod/dipnoan/bichir lungs bud **ventrally** from the foregut; teleost swim bladders bud **dorsally**. **Physostomous** retains a **pneumatic duct** to the oesophagus; **physoclistous** loses the duct and uses a **gas gland + rete mirabile** (Root effect) & **oval**.',
    },
    {
      id: 'u6-fc7',
      tag: 'Fick & Cutaneous',
      question: 'State **Fick’s First Law**, **V–D–T–U** (four stages), and the adult frog cutaneous gas split.',
      answer: '**J = D · A · ΔP / Δx** (across a thin, moist, vascular, large-area membrane); **V**entilate → **D**iffuse → **T**ransport → **U**se. Active frogs take **~30–35% O₂** and eliminate **>75% CO₂** via skin (100% in hibernation/aestivation); **Plethodontidae** salamanders are 100% lungless.',
    },
    {
      id: 'u6-fc8',
      tag: 'Agnatha & Pisces',
      question: 'How do lamprey (*Petromyzon*), shark (*Scoliodon*), and teleost (*Labeo*) gills differ?',
      answer: '*Petromyzon*: **7 pairs of spherical pouch gills** (velar pump); *Scoliodon*: **lamelliform gills** with **long septum**, 5–7 **naked slits**, spiracle; *Labeo*: **filiform gills** with **reduced septum**, 4 holobranchs under bony **operculum**.',
    },
    {
      id: 'u6-fc9',
      tag: 'Reptilia',
      question: 'How do snakes, turtles, and crocodilians modify reptilian lung ventilation?',
      answer: '**Snakes**: left lung reduced/absent, right lung elongated; **Turtles**: ribs fused to carapace, use girdle/visceral shifts; **Crocodilians**: costal aspiration + **hepatic piston** (*diaphragmaticus* pulling liver back) + **unidirectional airflow** without air sacs.',
    },
    {
      id: 'u6-fc10',
      tag: 'Mammalia',
      question: 'What do **Type II pneumocytes** secrete, and how does it relate to **Laplace’s Law**?',
      answer: 'Type II cells secrete **pulmonary surfactant (DPPC)**, reducing surface tension (**T**) especially in small alveoli (P = 2T/r) to equalize pressure, boost compliance, and prevent alveolar collapse.',
    },
    {
      id: 'u6-fc11',
      tag: 'Blood Gases',
      question: 'Contrast the **Bohr effect** (and teleost **Root effect**) with the **Haldane effect** and **chloride shift**.',
      answer: '**Bohr**: ↓pH, ↑PCO₂, ↑T, ↑2,3-BPG shift Hb–O₂ right to unload O₂ (**Root** also drops O₂ capacity in fish bladders). **Haldane**: deoxy-Hb binds H⁺ & carbamino-CO₂ better. **Chloride shift**: RBC **Band 3** swaps intracellular **HCO₃⁻** (~70% CO₂ transport via CA) for plasma **Cl⁻**.',
    },
    {
      id: 'u6-fc12',
      tag: 'Special Accessory',
      question: 'Name the accessory respiratory sites of **weatherloach** (*Misgurnus*), **gar** (*Lepisosteus*), **mudskippers**, and *Rheodytes leukops*?',
      answer: '*Misgurnus*: vascular **posterior intestine**; *Lepisosteus*: vascularized **dorsal gas bladder**; Mudskippers (*Periophthalmus*): **skin + buccopharyngeal/opercular cavities**; *Rheodytes leukops* (Fitzroy River turtle): **cloacal bursae** (~70% underwater O₂).',
    },
  ],
};

export default unit6;
