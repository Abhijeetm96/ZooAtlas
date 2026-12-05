import React, { useState, useEffect } from 'react';
import { Play, Pause, Activity } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

/**
 * 1. Unit 1 Virtual Lab: Chordate Blueprint Morphing Simulator
 */
function ChordateFateSim() {
  const organisms = [
    {
      id: 'amphioxus',
      name: '*Branchiostoma* (Cephalochordata)',
      notoLen: 520,
      notoOpacity: 1,
      nerveOpacity: 1,
      gillCount: 6,
      tailScale: 1,
      notochord: 'Persists head-to-tail (rostrum to tail) throughout life.',
      nerveCord: 'Persists as hollow dorsal nerve cord (no true brain).',
      gillSlits: '150–200 pairs; persist for filter feeding inside atrium.',
      tail: 'Persists as muscular post-anal swimming tail.',
    },
    {
      id: 'herdmania-larva',
      name: '*Herdmania* Larva (Urochordata)',
      notoLen: 240,
      notoOpacity: 1,
      nerveOpacity: 1,
      gillCount: 3,
      tailScale: 1,
      notochord: 'Present **only in larval tail** (*Uro-chordata*).',
      nerveCord: 'Hollow dorsal nerve cord with sensory vesicle (ocellus + statocyst).',
      gillSlits: 'Few pharyngeal stigmata present.',
      tail: 'Active muscular swimming tail.',
    },
    {
      id: 'herdmania-adult',
      name: '*Herdmania* Adult (Retrogressive)',
      notoLen: 0,
      notoOpacity: 0.1,
      nerveOpacity: 0.25,
      gillCount: 8,
      tailScale: 0.1,
      notochord: '**Completely degenerates** (absent).',
      nerveCord: 'Regresses into a **solid cerebral ganglion**.',
      gillSlits: 'Enlarges into huge **branchial sac** with numerous stigmata.',
      tail: '**Resorbed** completely; sessile foot develops.',
    },
    {
      id: 'fish',
      name: 'Pisces (*Scoliodon*)',
      notoLen: 460,
      notoOpacity: 0.45,
      nerveOpacity: 1,
      gillCount: 5,
      tailScale: 1.1,
      notochord: 'Replaced by **amphicoelous vertebrae** (remnants in intervertebral spaces).',
      nerveCord: 'Differentiates into **brain** (10 cranial nerves) + **spinal cord**.',
      gillSlits: '4–7 pairs; **respiratory internal gills**.',
      tail: 'Muscular tail with **heterocercal/homocercal caudal fin**.',
    },
    {
      id: 'human',
      name: 'Mammalia (*Homo sapiens*)',
      notoLen: 410,
      notoOpacity: 0.25,
      nerveOpacity: 1,
      gillCount: 0,
      tailScale: 0.15,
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

      {/* Live Morphing SVG */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3">
        <svg viewBox="0 0 640 160" className="w-full h-auto max-h-[160px]">
          <rect x="40" y="30" width="440" height="100" rx="45" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
          {/* Post-anal tail */}
          <polygon
            points={`475,55 ${475 + 130 * org.tailScale},80 475,105`}
            fill="#CCFBF1"
            stroke="#0F766E"
            strokeWidth="2"
            className="transition-all duration-500"
          />
          {/* Dorsal Nerve Cord */}
          <line
            x1="80"
            y1="55"
            x2={org.id === 'herdmania-adult' ? 140 : 470 + 90 * org.tailScale}
            y2="55"
            stroke="#7C3AED"
            strokeWidth="6"
            strokeLinecap="round"
            opacity={org.nerveOpacity}
            className="transition-all duration-500"
          />
          {/* Notochord */}
          <line
            x1={org.id === 'herdmania-larva' ? 320 : 75}
            y1="75"
            x2={org.id === 'herdmania-larva' ? 580 : 75 + org.notoLen}
            y2="75"
            stroke="#F59E0B"
            strokeWidth="9"
            strokeLinecap="round"
            opacity={org.notoOpacity}
            className="transition-all duration-500"
          />
          {/* Gill Slits */}
          {Array.from({ length: org.gillCount }).map((_, idx) => (
            <line
              key={idx}
              x1={140 + idx * 24}
              y1="92"
              x2={134 + idx * 24}
              y2="115"
              stroke="#0F766E"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
          <text x="55" y="148" fill="#64748B" fontSize="10" fontWeight="bold">
            Purple = Nerve Cord · Amber = Notochord · Teal = Gill Slits &amp; Tail
          </text>
        </svg>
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
 * 2. Unit 2 Virtual Lab: Herdmania Periodic Heartbeat Reversal (Animated Particles)
 */
function HerdmaniaHeartSim() {
  const [phase, setPhase] = useState('advisceral');
  const [autoCycle, setAutoCycle] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!autoCycle) return;
    const t = setInterval(() => {
      setTick((prev) => {
        const next = (prev + 1) % 12;
        if (next === 0) {
          setPhase((p) => (p === 'advisceral' ? 'abvisceral' : 'advisceral'));
        }
        return next;
      });
    }, 350);
    return () => clearInterval(t);
  }, [autoCycle]);

  const isAd = phase === 'advisceral';
  const progress = (tick % 6) / 5;
  const particleX = isAd ? 205 + progress * 230 : 435 - progress * 230;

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
            Advisceral (→ Viscera)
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
            Abvisceral (← Branchial Sac)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setAutoCycle((a) => !a)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 cursor-pointer"
        >
          {autoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {autoCycle ? 'Pause Lab' : 'Resume Lab'}
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4">
        <svg viewBox="0 0 640 170" className="w-full h-auto max-h-[180px]">
          <rect x="40" y="30" width="160" height="110" rx="14" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
          <text x="120" y="80" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="bold">BRANCHIAL SAC</text>
          <text x="120" y="98" textAnchor="middle" fill="#115E59" fontSize="11">(Oxygenation)</text>

          <rect x="440" y="30" width="160" height="110" rx="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <text x="520" y="80" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="bold">VISCERA &amp; TEST</text>
          <text x="520" y="98" textAnchor="middle" fill="#B45309" fontSize="11">(Gut, Gonads, Tunic)</text>

          <line x1="200" y1="85" x2="440" y2="85" stroke={isAd ? '#FB7185' : '#38BDF8'} strokeWidth="8" />
          <rect
            x="255"
            y="60"
            width="130"
            height="50"
            rx="24"
            fill={isAd ? '#FECDD3' : '#BAE6FD'}
            stroke={isAd ? '#E11D48' : '#0284C7'}
            strokeWidth="3"
          />
          <text x="320" y="82" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">TUBULAR HEART</text>
          <text x="320" y="98" textAnchor="middle" fill="#334155" fontSize="10">{isAd ? '→ → → Pumping → → →' : '← ← ← Reversed ← ← ←'}</text>

          {/* Animated blood corpuscle */}
          <circle cx={particleX} cy="85" r="7" fill={isAd ? '#BE123C' : '#0369A1'} className="transition-all duration-300" />
        </svg>

        <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
          {isAd ? (
            <FormattedText text="**Advisceral Phase:** Peristaltic wave drives O₂-rich blood from **branchial sac → viscera & test**." />
          ) : (
            <FormattedText text="**Abvisceral Phase (Reversed):** After a brief pause, the **valveless tubular heart** reverses direction, pumping venous blood back to the **branchial sac**." />
          )}
        </p>
      </div>
    </div>
  );
}

/**
 * 3. Unit 3 Virtual Lab: Live Morphing Axolotl Metamorphosis Simulator
 */
function AxolotlSim() {
  const [thyroxine, setThyroxine] = useState(15);
  const [temp, setTemp] = useState(12);

  const metaFactor = thyroxine >= 55 && temp >= 16 ? Math.min(1, (thyroxine - 45) / 55) : 0;
  const gillScale = 1 - metaFactor * 0.95;
  const finOpacity = 1 - metaFactor * 0.9;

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

      {/* Live Morphing Axolotl SVG */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3">
        <svg viewBox="0 0 640 175" className="w-full h-auto max-h-[175px]">
          {/* Tail Fin (fades on metamorphosis) */}
          <path
            d="M 280 85 Q 440 35 585 88 Q 440 140 280 95 Z"
            fill="#99F6E4"
            opacity={finOpacity}
            stroke="#0F766E"
            strokeWidth="1.5"
            className="transition-all duration-300"
          />
          {/* Body */}
          <path
            d="M 85 88 C 85 55, 195 55, 310 68 L 560 88 L 310 108 C 195 120, 85 120, 85 88 Z"
            fill={metaFactor > 0.3 ? '#475569' : '#FDE68A'}
            stroke="#334155"
            strokeWidth="2.5"
            className="transition-colors duration-500"
          />
          {/* 3 Pairs of Feathery External Gills (shrink to 0 on metamorphosis) */}
          <g transform={`translate(155, 65) scale(${gillScale})`} className="transition-transform duration-300">
            <path d="M 0 0 Q -25 -35 -45 -40 M 8 -2 Q -8 -40 -22 -48 M 16 0 Q 12 -36 4 -44" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" fill="none" />
          </g>
          {/* Eye + Eyelid */}
          <circle cx="115" cy="78" r="6" fill="#0F172A" />
          {metaFactor > 0.3 && (
            <path d="M 108 75 Q 115 68 122 75" stroke="#F59E0B" strokeWidth="2.5" fill="none" />
          )}
          {/* Limbs */}
          <line x1="190" y1="110" x2="178" y2="145" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <line x1="330" y1="106" x2="325" y2="145" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
          <span className="text-xs font-bold text-slate-900 dark:text-white">
            {metaFactor > 0.3
              ? 'Adult Terrestrial Salamander (*Ambystoma*) — Gills & Tail Fin Resorbed'
              : 'Neotenic Axolotl Larva — External Gills & Caudal Fin Retained'}
          </span>
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${metaFactor > 0.3 ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'}`}>
            {metaFactor > 0.3 ? 'Metamorphosed' : 'Paedogenetic Larva'}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. Unit 4 Virtual Lab: Jaw-to-Ear Ossicle Morphing SVG
 */
function JawEarSim() {
  const stages = [
    {
      name: '1. Hyostylic (*Scoliodon*)',
      hyoY: 85,
      quadX: 190,
      artX: 190,
      upper: 'Palatoquadrate (free from cranium)',
      lower: 'Meckel’s Cartilage',
      hyomandibula: 'Supports BOTH jaws (suspensorium)',
      ear: 'No middle ear ossicles yet',
    },
    {
      name: '2. Autostylic (*Rana* / *Calotes*)',
      hyoY: 50,
      quadX: 205,
      artX: 205,
      upper: 'Quadrate fused directly to cranium',
      lower: 'Articular (articulates with Quadrate)',
      hyomandibula: 'Freed → **Columella auris (Stapes)**',
      ear: '**1 Ear Ossicle** (Columella auris)',
    },
    {
      name: '3. Craniostylic (Mammalia)',
      hyoY: 45,
      quadX: 350,
      artX: 315,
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
              i === idx ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            <FormattedText text={s.name} />
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3">
        <svg viewBox="0 0 600 155" className="w-full h-auto max-h-[155px]">
          <rect x="60" y="20" width="210" height="45" rx="8" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          <text x="165" y="47" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="bold">CRANIUM</text>
          {/* Middle Ear Box */}
          <rect x="295" y="25" width="175" height="95" rx="14" fill="#FDF2F8" stroke="#BE185D" strokeWidth="2" strokeDasharray="5 3" />
          <text x="382" y="42" textAnchor="middle" fill="#9D174D" fontSize="10" fontWeight="bold">MIDDLE EAR CAVITY</text>
          {/* Quadrate -> Incus */}
          <circle cx={st.quadX} cy="82" r="14" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" className="transition-all duration-500" />
          <text x={st.quadX} y="86" textAnchor="middle" fill="#92400E" fontSize="9" fontWeight="bold">{idx === 2 ? 'Incus' : 'Quad'}</text>
          {/* Articular -> Malleus */}
          <circle cx={st.artX} cy="116" r="14" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" className="transition-all duration-500" />
          <text x={st.artX} y="120" textAnchor="middle" fill="#075985" fontSize="9" fontWeight="bold">{idx === 2 ? 'Malleus' : 'Artic'}</text>
          {/* Hyomandibula -> Stapes */}
          <rect x={idx === 0 ? 235 : 378} y={st.hyoY + 25} width="42" height="22" rx="8" fill="#A7F3D0" stroke="#059669" strokeWidth="2.5" className="transition-all duration-500" />
          <text x={idx === 0 ? 256 : 399} y={st.hyoY + 40} textAnchor="middle" fill="#065F46" fontSize="9" fontWeight="bold">{idx === 0 ? 'Hyom' : idx === 1 ? 'Colum' : 'Stapes'}</text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 p-3">
          <div className="font-bold text-slate-900 dark:text-white">Dorsal Arch I</div>
          <div className="text-slate-700 dark:text-slate-300 mt-1"><FormattedText text={st.upper} /></div>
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
 * 5. Unit 5 Virtual Lab: Ruminant Cud-Chewing Animated Simulator
 */
function RuminantGutSim() {
  const stages = [
    { name: '1. Ingestion → Rumen', x: 165, y: 75, note: 'Coarse grass enters **Rumen**; symbiotic microbes ferment cellulose into volatile fatty acids.' },
    { name: '2. Reticulum → Mouth (Cud)', x: 265, y: 120, note: 'Honeycomb **Reticulum** regurgitates **cud** back to mouth for thorough re-chewing.' },
    { name: '3. Omasum (Water Absorption)', x: 385, y: 80, note: 'Muscular laminae in **Omasum** absorb water & bicarbonates (absent in camels).' },
    { name: '4. Abomasum (True Stomach)', x: 500, y: 115, note: 'Glandular **Abomasum** secretes **HCl, pepsin & rennin** for enzymatic digestion.' },
  ];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setStep((s) => (s + 1) % 4), 2200);
    return () => clearInterval(t);
  }, [playing]);

  const cur = stages[step];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {stages.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(i);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                i === step ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {s.name.split(' → ')[0]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3">
        <svg viewBox="0 0 600 165" className="w-full h-auto max-h-[165px]">
          <ellipse cx="165" cy="75" rx="75" ry="48" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
          <text x="165" y="79" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="bold">RUMEN</text>
          <ellipse cx="265" cy="120" rx="45" ry="30" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
          <text x="265" y="124" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="bold">RETICULUM</text>
          <ellipse cx="385" cy="80" rx="48" ry="34" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <text x="385" y="84" textAnchor="middle" fill="#075985" fontSize="11" fontWeight="bold">OMASUM</text>
          <ellipse cx="500" cy="115" rx="58" ry="34" fill="#FECDD3" stroke="#BE123C" strokeWidth="2.5" />
          <text x="500" y="119" textAnchor="middle" fill="#9F1239" fontSize="11" fontWeight="bold">ABOMASUM</text>

          {/* Animated Food Bolus */}
          <circle cx={cur.x} cy={cur.y - 26} r="10" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" className="transition-all duration-500" />
        </svg>
        <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
          <FormattedText text={cur.note} />
        </p>
      </div>
    </div>
  );
}

/**
 * 6. Unit 6 Virtual Lab: Counter-Current vs Co-Current Gill O2 Exchange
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
          <span>Water O₂ % (Flows →)</span>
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
 * 7. Unit 7 Virtual Lab: Beating Vertebrate Heart & Blood-Mixing Simulator
 */
function HeartMixingSim() {
  const hearts = [
    { id: '2ch', label: '2-Ch (Pisces)', color: '#3B82F6', chambers: '1 Auricle + 1 Ventricle', circulation: 'Single Circulation (Venous Heart)', bloodState: 'Heart carries **100% Deoxygenated** blood (Blue) → pumped to gills → body.' },
    { id: '3ch', label: '3-Ch (Amphibia)', color: '#A855F7', chambers: '2 Auricles + 1 Ventricle', circulation: 'Incomplete Double Circulation', bloodState: 'O₂-rich (Red) & O₂-poor (Blue) blood **partially mix** in the single ventricle (Purple), minimized by spiral valve.' },
    { id: '3.5ch', label: '3.5-Ch (Reptilia)', color: '#9333EA', chambers: '2 Auricles + Septate Ventricle', circulation: 'Incomplete Double (Complete in Crocodiles)', bloodState: 'Incomplete interventricular septum **reduces mixing**; 3 aortic trunks arise from ventricle.' },
    { id: '4ch', label: '4-Ch (Aves/Mammals)', color: '#E11D48', chambers: '2 Auricles + 2 Ventricles', circulation: 'Complete Double Circulation', bloodState: '**Zero mixing!** Right heart = 100% Blue (to lungs); Left heart = 100% Red (to body). Supports **endothermy**.' },
  ];
  const [id, setId] = useState('4ch');
  const [beat, setBeat] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setBeat((b) => !b), 650);
    return () => clearInterval(t);
  }, []);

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

      <div className="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/20 p-4 flex flex-col sm:flex-row items-center gap-4">
        <svg viewBox="0 0 120 120" className="w-24 h-24 shrink-0">
          <g transform={`translate(60,60) scale(${beat ? 1.08 : 0.96}) translate(-60,-60)`} className="transition-transform duration-300">
            <path d="M 60 100 C 20 75, 15 40, 38 25 C 50 18, 60 32, 60 36 C 60 32, 70 18, 82 25 C 105 40, 100 75, 60 100 Z" fill={h.color} opacity="0.88" stroke="#0F172A" strokeWidth="2.5" />
            {id === '4ch' && <line x1="60" y1="36" x2="60" y2="98" stroke="#FFFFFF" strokeWidth="3" />}
            {id === '3.5ch' && <line x1="60" y1="68" x2="60" y2="98" stroke="#FFFFFF" strokeWidth="3" />}
          </g>
        </svg>

        <div className="space-y-1.5 flex-1">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-bold">
            <span className="text-rose-800 dark:text-rose-300">{h.chambers}</span>
            <span className="text-teal-700 dark:text-teal-400">{h.circulation}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            <FormattedText text={h.bloodState} />
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * 8. Unit 8 Virtual Lab: Vertebrate Brain Stimulus & Encephalization Lab
 */
function BrainEncephSim() {
  const stimuli = [
    { id: 'smell', label: 'Smell (Olfaction)', region: 'Olfactory Lobes', winner: 'Pisces (*Scoliodon*)', desc: 'Huge **olfactory lobes** dominate fish forebrain for aquatic chemoreception.' },
    { id: 'vision', label: 'Aerial Vision', region: 'Optic Lobes', winner: 'Aves (*Columba*)', desc: 'Exceptionally large, laterally displaced **optic lobes** process sharp flight vision.' },
    { id: 'flight', label: '3D Balance & Flight', region: 'Cerebellum', winner: 'Aves & Pisces', desc: 'Folded **cerebellum** with **flocculi** coordinates rapid 3D equilibrium (rudimentary in Frog).' },
    { id: 'reason', label: 'Memory & Reasoning', region: 'Cerebrum (Neopallium)', winner: 'Mammalia (*Homo*)', desc: 'Convoluted **gyri & sulci** + **Corpus Callosum** enable intelligence & learning.' },
  ];
  const [stId, setStId] = useState('reason');
  const st = stimuli.find((s) => s.id === stId) || stimuli[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {stimuli.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStId(s.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              s.id === stId ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20 p-4 space-y-1.5">
        <div className="flex flex-wrap justify-between gap-2 text-xs font-bold">
          <span className="text-teal-800 dark:text-teal-300">Primary Region: {st.region}</span>
          <span className="text-amber-700 dark:text-amber-400">
            Most Specialized In: <FormattedText text={st.winner} />
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
          <FormattedText text={st.desc} />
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
  'ruminant-gut': RuminantGutSim,
  'gill-exchange': GillExchangeSim,
  'heart-mixing': HeartMixingSim,
  'brain-encephalization': BrainEncephSim,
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
              Interactive Virtual Biology Lab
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
