import React, { useState, useEffect } from 'react';
import { Sliders, Play, Pause, RotateCw, Activity } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

/**
 * 1. Unit 1 Simulation: 4 Fundamental Chordate Characters Fate Simulator
 */
function ChordateFateSim() {
  const organisms = [
    {
      id: 'amphioxus',
      name: '*Branchiostoma* (Cephalochordata)',
      notochord: 'Persists head-to-tail (rostrum to tail) throughout life.',
      nerveCord: 'Persists as hollow dorsal nerve cord (no true brain).',
      gillSlits: '150–200 pairs; persist for filter feeding inside atrium.',
      tail: 'Persists as muscular post-anal swimming tail.',
    },
    {
      id: 'herdmania-larva',
      name: '*Herdmania* Larva (Urochordata)',
      notochord: 'Present **only in larval tail** (*Uro-chordata*).',
      nerveCord: 'Hollow dorsal nerve cord with sensory vesicle (ocellus + statocyst).',
      gillSlits: 'Few pharyngeal stigmata present.',
      tail: 'Active muscular swimming tail.',
    },
    {
      id: 'herdmania-adult',
      name: '*Herdmania* Adult (After Retrogressive Metamorphosis)',
      notochord: '**Completely degenerates** (absent).',
      nerveCord: 'Regresses into a **solid cerebral ganglion**.',
      gillSlits: 'Enlarges into huge **branchial sac** with numerous stigmata.',
      tail: '**Resorbed** completely; sessile foot develops.',
    },
    {
      id: 'fish',
      name: 'Pisces (*Scoliodon* / *Labeo*)',
      notochord: 'Replaced by **amphicoelous vertebrae** (remnants in intervertebral spaces).',
      nerveCord: 'Differentiates into **brain** (10 cranial nerves) + **spinal cord**.',
      gillSlits: '4–7 pairs; **respiratory internal gills**.',
      tail: 'Muscular tail with **heterocercal/homocercal caudal fin**.',
    },
    {
      id: 'human',
      name: 'Mammalia (*Homo sapiens*)',
      notochord: 'Replaced by **vertebral column**; persists only as **nucleus pulposus** of intervertebral discs.',
      nerveCord: 'Highly encephalized **brain** (12 cranial nerves) + **spinal cord**.',
      gillSlits: 'Embryonic pharyngeal pouches form **Eustachian tube, middle ear, tonsils, parathyroid**.',
      tail: 'Embryonic tail regresses into **coccyx (tailbone)**.',
    },
  ];

  const [selected, setSelected] = useState('amphioxus');
  const org = organisms.find((o) => o.id === selected) || organisms[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {organisms.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setSelected(o.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
              o.id === selected
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            <FormattedText text={o.name.split(' (')[0]} />
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { label: '1. Notochord', val: org.notochord, color: 'border-amber-300 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/20' },
          { label: '2. Dorsal Tubular Nerve Cord', val: org.nerveCord, color: 'border-violet-300 bg-violet-50/50 dark:border-violet-800 dark:bg-violet-950/20' },
          { label: '3. Pharyngeal Gill Slits', val: org.gillSlits, color: 'border-teal-300 bg-teal-50/50 dark:border-teal-800 dark:bg-teal-950/20' },
          { label: '4. Post-Anal Tail', val: org.tail, color: 'border-sky-300 bg-sky-50/50 dark:border-sky-800 dark:bg-sky-950/20' },
        ].map((item, i) => (
          <div key={i} className={`rounded-xl border p-3.5 ${item.color}`}>
            <div className="text-xs font-bold text-slate-900 dark:text-white mb-1">{item.label}</div>
            <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <FormattedText text={item.val} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 2. Unit 2 Simulation: Herdmania Periodic Heartbeat Reversal Simulator
 */
function HerdmaniaHeartSim() {
  const [phase, setPhase] = useState('advisceral');
  const [autoCycle, setAutoCycle] = useState(true);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    if (!autoCycle) return;
    const t = setInterval(() => {
      setPulse((p) => {
        if (p >= 5) {
          setPhase((prev) => (prev === 'advisceral' ? 'abvisceral' : 'advisceral'));
          return 0;
        }
        return p + 1;
      });
    }, 900);
    return () => clearInterval(t);
  }, [autoCycle]);

  const isAd = phase === 'advisceral';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setAutoCycle(false);
              setPhase('advisceral');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              isAd ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            Advisceral Phase (Ventral → Dorsal)
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoCycle(false);
              setPhase('abvisceral');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              !isAd ? 'bg-sky-600 text-white border-sky-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            Abvisceral Phase (Dorsal → Ventral)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setAutoCycle((a) => !a)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 cursor-pointer"
        >
          {autoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {autoCycle ? 'Pause Auto-Reversal' : 'Auto-Reverse'}
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4">
        <svg viewBox="0 0 640 170" className="w-full h-auto max-h-[180px]">
          {/* Branchial Sac */}
          <rect x="40" y="30" width="160" height="110" rx="14" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
          <text x="120" y="80" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="bold">BRANCHIAL SAC</text>
          <text x="120" y="98" textAnchor="middle" fill="#115E59" fontSize="11">(Oxygenation)</text>

          {/* Tubular Heart */}
          <rect x="255" y="62" width="130" height="46" rx="22" fill={isAd ? '#FECDD3' : '#BAE6FD'} stroke={isAd ? '#E11D48' : '#0284C7'} strokeWidth="3" />
          <text x="320" y="83" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">TUBULAR HEART</text>
          <text x="320" y="99" textAnchor="middle" fill="#334155" fontSize="10">{isAd ? '→ → → Pumping → → →' : '← ← ← Reversed ← ← ←'}</text>

          {/* Viscera & Test */}
          <rect x="440" y="30" width="160" height="110" rx="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <text x="520" y="80" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="bold">VISCERA &amp; TEST</text>
          <text x="520" y="98" textAnchor="middle" fill="#B45309" fontSize="11">(Gut, Gonads, Tunic)</text>

          {/* Vessels */}
          <line x1="200" y1="85" x2="255" y2="85" stroke={isAd ? '#E11D48' : '#0284C7'} strokeWidth="5" />
          <line x1="385" y1="85" x2="440" y2="85" stroke={isAd ? '#E11D48' : '#0284C7'} strokeWidth="5" />
        </svg>

        <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
          {isAd ? (
            <FormattedText text="**Advisceral Phase:** Heart beats from **ventral to dorsal**, driving blood from the **branchial sac** to the **viscera & test** (or vice versa in the alternating cycle) every 2–3 minutes." />
          ) : (
            <FormattedText text="**Abvisceral Phase (Reversed):** After a brief pause, the **valveless tubular heart** reverses its peristaltic wave, pumping blood in the **opposite direction**!" />
          )}
        </p>
      </div>
    </div>
  );
}

/**
 * 3. Unit 3 Simulation: Axolotl Metamorphosis (Thyroxine & Temperature Simulator)
 */
function AxolotlSim() {
  const [thyroxine, setThyroxine] = useState(15); // 0 to 100
  const [temp, setTemp] = useState(12); // 5 to 30 C

  const metamorphosed = thyroxine >= 55 && temp >= 16;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span>Thyroxine (T4) / Iodine Level</span>
            <span className="text-teal-700 dark:text-teal-400">{thyroxine}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={thyroxine}
            onChange={(e) => setThyroxine(Number(e.target.value))}
            className="w-full accent-teal-700 cursor-pointer"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span>Water Temperature</span>
            <span className="text-teal-700 dark:text-teal-400">{temp}°C</span>
          </div>
          <input
            type="range"
            min="5"
            max="30"
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="w-full accent-teal-700 cursor-pointer"
          />
        </label>
      </div>

      <div
        className={`rounded-xl border p-4 transition-colors ${
          metamorphosed
            ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
            : 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            {metamorphosed
              ? 'Outcome: Metamorphosed Adult Terrestrial Salamander (*Ambystoma*)'
              : 'Outcome: Neotenic & Paedogenetic Axolotl Larva'}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
              metamorphosed ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
            }`}
          >
            {metamorphosed ? 'Metamorphosis Triggered' : 'Neoteny Maintained'}
          </span>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          {metamorphosed ? (
            <FormattedText text="Sufficient **Thyroxine (T4)** + warm water triggers **resorption of external gills & tail fin**, shedding of larval skin, and development of **lungs & eyelids** for terrestrial life." />
          ) : (
            <FormattedText text="Low **iodine/thyroxine** (or cold water <16°C) blocks metamorphosis. The Axolotl retains **3 pairs of feathery external gills** and **caudal fin**, yet attains **sexual maturity (Paedogenesis)**!" />
          )}
        </p>
      </div>
    </div>
  );
}

/**
 * 4. Unit 4 Simulation: Jaw Suspensorium & Ear Ossicle Evolution
 */
function JawEarSim() {
  const stages = [
    {
      name: '1. Hyostylic (*Scoliodon*)',
      upper: 'Palatoquadrate (free from cranium)',
      lower: 'Meckel’s Cartilage',
      hyomandibula: 'Supports BOTH jaws (suspensorium)',
      ear: 'No middle ear ossicles yet',
    },
    {
      name: '2. Autostylic (*Rana* / *Calotes*)',
      upper: 'Quadrate fused directly to cranium',
      lower: 'Articular (articulates with Quadrate)',
      hyomandibula: 'Freed from jaw support → **Columella auris**',
      ear: '**1 Ear Ossicle** (Columella auris = Stapes)',
    },
    {
      name: '3. Craniostylic (Mammalia)',
      upper: 'Quadrate detaches → **Incus**',
      lower: 'Dentary-Squamosal joint; Articular → **Malleus**',
      hyomandibula: '**Stapes** (from Columella)',
      ear: '**3 Ear Ossicles** (Malleus, Incus, Stapes)',
    },
  ];
  const [idx, setIdx] = useState(0);
  const st = stages[idx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {stages.map((s, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              i === idx
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            <FormattedText text={s.name} />
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 p-3">
          <div className="font-bold text-slate-900 dark:text-white">Dorsal Arch I (Palatoquadrate)</div>
          <div className="text-slate-700 dark:text-slate-300 mt-1"><FormattedText text={st.upper} /></div>
        </div>
        <div className="rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/50 dark:bg-sky-950/20 p-3">
          <div className="font-bold text-slate-900 dark:text-white">Ventral Arch I (Meckel’s)</div>
          <div className="text-slate-700 dark:text-slate-300 mt-1"><FormattedText text={st.lower} /></div>
        </div>
        <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/20 p-3">
          <div className="font-bold text-slate-900 dark:text-white">Dorsal Arch II (Hyomandibula)</div>
          <div className="text-slate-700 dark:text-slate-300 mt-1"><FormattedText text={st.hyomandibula} /></div>
        </div>
        <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/20 p-3">
          <div className="font-bold text-slate-900 dark:text-white">Middle Ear Outcome</div>
          <div className="text-slate-700 dark:text-slate-300 mt-1"><FormattedText text={st.ear} /></div>
        </div>
      </div>
    </div>
  );
}

/**
 * 5. Unit 6 Simulation: Counter-Current vs Co-Current Gill O2 Exchange
 */
function GillExchangeSim() {
  const [mode, setMode] = useState('counter');
  const waterVals = mode === 'counter' ? [100, 75, 50, 25, 10] : [100, 75, 55, 50, 50];
  const bloodVals = mode === 'counter' ? [85, 65, 40, 15, 5] : [0, 25, 45, 50, 50];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('counter')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
            mode === 'counter' ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
          }`}
        >
          Counter-Current Flow (Real Fish Gill)
        </button>
        <button
          type="button"
          onClick={() => setMode('concurrent')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
            mode === 'concurrent' ? 'bg-amber-600 text-white border-amber-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
          }`}
        >
          Co-Current Flow (Hypothetical)
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-3">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-300 flex justify-between">
          <span>Water O₂ % ({mode === 'counter' ? 'Flows →' : 'Flows →'})</span>
          <span className="text-teal-700 dark:text-teal-400">
            Final Blood Saturation: {mode === 'counter' ? '85%+ (High Gradient Maintained!)' : '50% Max (Equilibrium Reached)'}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2 text-center text-xs font-mono">
          {waterVals.map((w, i) => (
            <div key={i} className="space-y-1.5">
              <div className="rounded-lg bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200 py-1.5 font-bold">
                W: {w}%
              </div>
              <div className="text-teal-600 dark:text-teal-400 font-bold">↓ O₂</div>
              <div className="rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 py-1.5 font-bold">
                B: {bloodVals[i]}%
              </div>
            </div>
          ))}
        </div>
        <div className="text-[11px] text-slate-500 dark:text-slate-400">
          Blood ({mode === 'counter' ? '← Flows Opposite' : 'Flows Same Direction →'})
        </div>
      </div>
    </div>
  );
}

/**
 * 6. Unit 7 Simulation: Vertebrate Heart Chamber & Blood-Mixing Simulator
 */
function HeartMixingSim() {
  const hearts = [
    { id: '2ch', label: '2-Chambered (Pisces)', chambers: '1 Auricle + 1 Ventricle', circulation: 'Single Circulation (Venous Heart)', bloodState: 'Heart carries **100% Deoxygenated** blood (Blue) → pumped to gills → body.' },
    { id: '3ch', label: '3-Chambered (Amphibia)', chambers: '2 Auricles + 1 Ventricle', circulation: 'Incomplete Double Circulation', bloodState: 'O₂-rich (Red) & O₂-poor (Blue) blood **partially mix** in the single ventricle (Purple), minimized by spiral valve.' },
    { id: '3.5ch', label: 'Incomp. 4-Ch (Reptilia)', chambers: '2 Auricles + Septate Ventricle', circulation: 'Incomplete Double (Complete in Crocodiles)', bloodState: 'Incomplete interventricular septum **reduces mixing**; 3 aortic trunks arise from ventricle.' },
    { id: '4ch', label: '4-Chambered (Aves/Mammals)', chambers: '2 Auricles + 2 Ventricles', circulation: 'Complete Double Circulation', bloodState: '**Zero mixing!** Right heart = 100% Blue (to lungs); Left heart = 100% Red (to body). Supports **endothermy**.' },
  ];
  const [id, setId] = useState('4ch');
  const h = hearts.find((x) => x.id === id) || hearts[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {hearts.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setId(item.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              item.id === id ? 'bg-rose-700 text-white border-rose-700' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/20 p-4 space-y-2">
        <div className="flex flex-wrap justify-between gap-2 text-xs font-bold">
          <span className="text-rose-800 dark:text-rose-300">{h.chambers}</span>
          <span className="text-teal-700 dark:text-teal-400">{h.circulation}</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          <FormattedText text={h.bloodState} />
        </p>
      </div>
    </div>
  );
}

const SIM_REGISTRY = {
  'chordate-fate': ChordateFateSim,
  'herdmania-heart': HerdmaniaHeartSim,
  'axolotl-metamorphosis': AxolotlSim,
  'jaw-ear': JawEarSim,
  'gill-exchange': GillExchangeSim,
  'heart-mixing': HeartMixingSim,
};

export function InteractiveSimulation({ simulations = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!simulations.length) return null;
  const sim = simulations[activeIdx] || simulations[0];
  const SimComponent = SIM_REGISTRY[sim.type];

  if (!SimComponent) return null;

  return (
    <div className="no-print rounded-2xl border border-teal-200/80 dark:border-teal-800/60 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-teal-50/50 dark:bg-teal-950/30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              Interactive Biology Simulation
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              <FormattedText text={sim.title} />
            </h3>
          </div>
        </div>

        {simulations.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {simulations.map((s, idx) => (
              <button
                key={s.id || idx}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  idx === activeIdx ? 'bg-teal-700 text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <FormattedText text={s.tabLabel || s.title} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-5">
        {sim.description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            <FormattedText text={sim.description} />
          </p>
        )}
        <SimComponent />
      </div>
    </div>
  );
}

export default InteractiveSimulation;
