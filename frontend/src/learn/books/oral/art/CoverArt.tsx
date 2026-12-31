// The cover: the second volume of the TCF books, gold and three inks on plum
// cloth. A microphone comes in from the edge, and three waves of voice reach it.
// Under them, two seals: they turn to gold when the reader has finished the task.
import { memo } from 'react';
import { curve, lineOf, MAPLE, rosette, stroke, ticks } from '../../art/geometry';

const W = 305.5;
const H = 431;
const CREAM = '#f6eeda', CORAL = '#f0705a', TEAL = '#4fb3a8';

/** Where the microphone is, and how it leans. */
const HEAD: [number, number] = [203, 292];
const R = 41;
/** The sound goes out in circles, all across the cloth. */
const RINGS = Array.from({ length: 27 }, (_, i) => 52 + i * 14);

type Line = [number, number][];
/** A wave that dies away as it comes to the microphone. */
const wave = (y: number, high: number, turns: number, from: number): Line => Array.from({ length: turns * 2 + 2 }, (_, i) => {
  const t = i / (turns * 2 + 1);
  return [-14 + t * 178, y + (298 - y) * t ** 1.6 + (i % 2 ? 1 : -1) * from * high * (1 - t * 0.82)];
});
const LINES: { d: Line; ink: string; thin: number; thick: number }[] = [
  { ink: TEAL, thin: 1.8, thick: 9.5, d: wave(318, 34, 2, 1) },
  { ink: CORAL, thin: 2, thick: 10, d: wave(300, 44, 3, -1) },
  { ink: CREAM, thin: 1.6, thick: 7.5, d: wave(292, 25, 4, 1) },
];
const SWASHES = LINES.map(l => ({ ...l, shape: stroke(l.d, l.thin, l.thick), path: lineOf(l.d) }));
const MESH = Array.from({ length: 15 }, (_, i) => (i - 7) * 6.2);
/** The wires of the grille follow its roundness. */
const WIRES = MESH.map(n => lineOf(curve([[n * 1.05 - 32, -R], [n * 1.32, 0], [n * 1.05 + 32, R]], 6))).join('') + MESH.map(n => lineOf(curve([[n * 1.05 + 32, -R], [n * 1.32, 0], [n * 1.05 - 32, R]], 6))).join('');

const SEALS = [213, 261.5];
const SEAL_Y = 379;

/** The title, pressed in gold: drawn twice, the first time as its own shadow. */
const Pressed = memo(function Pressed({ ink, soft }: { ink: string; soft: string }) {
  return (
    <g fill={ink}>
      <path d="M25 26H280.5" stroke={ink} strokeWidth=".9" /><path d="M25 29.4H280.5" stroke={ink} strokeWidth=".4" />
      <text x="25" y="45" className="bk-cover-caps" fontSize="7.4">Learn French with Natives</text>
      <text x="20" y="148" className="bk-cover-serif" fontSize="130" letterSpacing="-1">TCF</text>
      <text x="24" y="190" className="bk-cover-serif" fontSize="42" fill={soft}>Canada</text>
      <text x="25" y="215" className="bk-cover-serif" fontSize="19.5" fill={soft}>Expression orale</text>
    </g>
  );
});

const Seal = memo(function Seal({ x, n, won }: { x: number; n: number; won: boolean }) {
  return (
    <g transform={`translate(${x} ${SEAL_Y})`}>
      {won && <><circle r="21" cx="1" cy="1.6" fill="#1d0819" opacity=".6" /><path d={ticks(0, 0, 17, 21, 40)} stroke="url(#bk-foil-oral)" strokeWidth="1.9" /><circle r="18.6" fill="url(#bk-foil-oral)" /><path d={rosette(0, 0, 15.6, { waves: 12, lines: 5, depth: 0.2, points: 96 })} fill="none" stroke="#7a4d12" strokeWidth=".3" opacity=".7" /></>}
      {!won && <><circle r="18" fill="#2a0e25" opacity=".55" /><circle r="18" fill="none" stroke="#d9b06a" strokeWidth=".8" /><circle r="15.4" fill="none" stroke="#d9b06a" strokeWidth=".35" /></>}
      <text y="7" textAnchor="middle" className="bk-cover-serif" fontSize="20" fill={won ? '#5b2f05' : '#ecd29a'}>{n}</text>
    </g>
  );
});

const BODY = 'M-27 -34C-14 -28 14 -28 27 -34L18.500 -300H-18.500Z';

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="bk-foil-oral" className="bk-foil" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2={H} spreadMethod="reflect">
          <stop offset="0" stopColor="#c08a34" /><stop offset=".16" stopColor="#f6dc9c" /><stop offset=".3" stopColor="#d09a42" /><stop offset=".46" stopColor="#fff4cd" />
          <stop offset=".6" stopColor="#d6a24b" /><stop offset=".8" stopColor="#f3d690" /><stop offset="1" stopColor="#b07a2b" />
        </linearGradient>
        <linearGradient id="bk-metal-oral" gradientUnits="userSpaceOnUse" x1="-30" y1="0" x2="30" y2="0">
          <stop offset="0" stopColor="#8d5c1b" /><stop offset=".16" stopColor="#e7c06b" /><stop offset=".36" stopColor="#fff3c6" /><stop offset=".5" stopColor="#d9a748" /><stop offset=".72" stopColor="#f1d080" /><stop offset=".9" stopColor="#b57d2c" /><stop offset="1" stopColor="#7c4d14" />
        </linearGradient>
        <linearGradient id="bk-body-oral" gradientUnits="userSpaceOnUse" x1="-27" y1="0" x2="27" y2="0">
          <stop offset="0" stopColor="#120510" /><stop offset=".22" stopColor="#3b1a36" /><stop offset=".34" stopColor="#c39dbb" /><stop offset=".42" stopColor="#4a2243" /><stop offset=".75" stopColor="#210c1d" /><stop offset="1" stopColor="#0d030b" />
        </linearGradient>
        <radialGradient id="bk-ball-oral" gradientUnits="userSpaceOnUse" cx="-13" cy="-15" r="62">
          <stop offset="0" stopColor="#fff6d2" /><stop offset=".3" stopColor="#ecc873" /><stop offset=".65" stopColor="#bb8431" /><stop offset="1" stopColor="#6b4312" />
        </radialGradient>
        <clipPath id="bk-ball-clip"><circle r={R} /></clipPath>
        {SWASHES.map((s, i) => <mask key={i} id={`bk-swash-oral-${i}`} maskUnits="userSpaceOnUse" x="-20" y="210" width="230" height="180"><path d={s.path} pathLength="1" className={`bk-swash is-${i}`} fill="none" stroke="#fff" strokeWidth="19" /></mask>)}
      </defs>
      <g fill="none" stroke="#fff" strokeWidth=".5">{RINGS.map((r, i) => <circle key={r} cx={HEAD[0]} cy={HEAD[1]} r={r} opacity={i % 3 ? 0.075 : 0.15} />)}</g>
      {SWASHES.map((s, i) => (
        <g key={i} mask={`url(#bk-swash-oral-${i})`}>
          <path d={s.shape} transform="translate(.9 1.8)" fill="#1d0819" opacity=".5" />
          <path d={s.shape} fill={s.ink} />
        </g>
      ))}
      <g transform="translate(.7 1.1)" opacity=".7"><Pressed ink="#1d0819" soft="#1d0819" /></g>
      <Pressed ink="url(#bk-foil-oral)" soft={CREAM} />
      {/* The microphone comes in from the edge of the cover. */}
      <g transform={`translate(${HEAD[0] + 5} ${HEAD[1] + 8}) rotate(46)`} fill="#160513" opacity=".42"><circle r={R} /><path d={BODY} /></g>
      <g transform={`translate(${HEAD[0]} ${HEAD[1]}) rotate(46)`}>
        <path d={BODY} fill="url(#bk-body-oral)" />
        <path d="M-22.300 -176C-13 -172 13 -172 22.300 -176L21.900 -188C13 -184 -13 -184 -21.900 -188Z" fill="url(#bk-metal-oral)" stroke="#6b4312" strokeWidth=".3" />
        <g transform="translate(0 -112)"><path d="M-7.500 -17a7.500 7.500 0 0 1 15 0V17a7.500 7.500 0 0 1-15 0Z" fill="#160513" /><path d="M-5.500 -17a5.500 5.500 0 0 1 11 0V0H-5.500Z" fill="url(#bk-metal-oral)" stroke="#6b4312" strokeWidth=".3" /></g>
        <circle r={R} fill="url(#bk-ball-oral)" stroke="#6b4312" strokeWidth=".6" />
        <g clipPath="url(#bk-ball-clip)"><path d={WIRES} fill="none" stroke="#5b3507" strokeWidth=".85" opacity=".62" /><path d={WIRES} transform="translate(-.8 -.8)" fill="none" stroke="#fff3c6" strokeWidth=".4" opacity=".6" /></g>
        <path d={`M${-R - 1.6} -6.500C-20 1 20 1 ${R + 1.6} -6.500V5.500C20 13 -20 13 ${-R - 1.6} 5.500Z`} fill="url(#bk-metal-oral)" stroke="#6b4312" strokeWidth=".5" />
        <path d="M-31.500 -27C-16 -20 16 -20 31.500 -27L28.500 -42C15 -35 -15 -35 -28.500 -42Z" fill="url(#bk-metal-oral)" stroke="#6b4312" strokeWidth=".5" />
        <ellipse cx="-15" cy="-19" rx="12" ry="7" transform="rotate(-38 -15 -19)" fill="#fff" opacity=".28" />
      </g>
      {SEALS.map((x, i) => <Seal key={x} x={x} n={i + 2} won={!!won[i]} />)}
      <path d="M25 409.5H280.5" stroke="url(#bk-foil-oral)" strokeWidth=".9" /><path d="M25 412.9H280.5" stroke="url(#bk-foil-oral)" strokeWidth=".4" />
    </svg>
  );
});

/** The spine: the title along it, and a band of each ink. */
export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#e2b767" strokeWidth="1"><path d="M0 26H46M0 30H46M0 401H46M0 405H46" /></g>
      <path d="M0 60H46V66H0Z" fill={CREAM} /><path d="M0 70H46V76H0Z" fill={TEAL} /><path d="M0 80H46V86H0Z" fill={CORAL} />
      <text transform="translate(29.5 104) rotate(90)" className="bk-cover-serif" fontSize="23" fill="#f1d58e">TCF Canada</text>
      <text transform="translate(28 238) rotate(90)" className="bk-cover-serif" fontSize="14.5" fill={CREAM}>Expression orale</text>
      <path d={MAPLE} transform="translate(23 379) scale(20)" fill="#e2b767" />
    </svg>
  );
});
