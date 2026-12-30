// The cover: gold and three inks on green cloth. A fountain pen writes three
// lines, one for each task. Under them, three seals: they turn to gold when the
// reader has finished the task.
import { memo } from 'react';
import { lineOf, MAPLE, rosette, stroke, ticks } from '../../art/geometry';

const W = 305.5;
const H = 431;
const CREAM = '#f6eeda', CORAL = '#ea6a55', MUSTARD = '#efa722';

/** The ruling of a French school notebook: one strong line, three fine ones, all across the cloth. */
const FINE = Array.from({ length: 108 }, (_, i) => i).filter(i => i % 4).map(i => `M0 ${i * 4}H${W}`).join('');
const STRONG = Array.from({ length: 27 }, (_, i) => `M0 ${i * 16}H${W}`).join('');
const DOWN = Array.from({ length: 20 }, (_, i) => `M${i * 16 + 1} 0V${H}`).join('');

/** Where the pen writes. */
const TIP: [number, number] = [178, 316];
type Line = [number, number][];
const LINES: { d: Line; ink: string; thin: number; thick: number }[] = [
  { ink: CORAL, thin: 2.2, thick: 10.5, d: [[-14, 352], [22, 330], [56, 336], [74, 358], [62, 378], [44, 366], [62, 340], [104, 334], [142, 342], TIP] },
  { ink: MUSTARD, thin: 2.2, thick: 11, d: [[-14, 300], [26, 318], [58, 308], [78, 280], [66, 262], [50, 278], [70, 308], [110, 320], [146, 322], TIP] },
  { ink: CREAM, thin: 1.8, thick: 8.6, d: [[-14, 262], [18, 246], [40, 262], [34, 288], [22, 280], [36, 256], [76, 242], [112, 262], [146, 294], TIP] },
];
const SWASHES = LINES.map(l => ({ ...l, shape: stroke(l.d, l.thin, l.thick), path: lineOf(l.d) }));

// The nib, tip at 0 0, pointing down; its body goes up to -128.
const NIB = 'M0 0C-1.5 -11 -8 -26 -16 -44C-24.5 -63 -27 -80 -24 -97C-23 -104 -20 -112 -17 -118H17C20 -112 23 -104 24 -97C27 -80 24.5 -63 16 -44C8 -26 1.5 -11 0 0Z';
const NIB_IN = 'M0 -17C-3 -27 -8.5 -37 -13 -48C-19.5 -64 -21.5 -79 -19.2 -95C-18.4 -101 -16.5 -107 -14 -112H14C16.5 -107 18.4 -101 19.2 -95C21.5 -79 19.5 -64 13 -48C8.5 -37 3 -27 0 -17Z';

const SEALS = [164.5, 213, 261.5];
const SEAL_Y = 379;

/** The title, pressed in gold: drawn twice, the first time as its own shadow. */
const Pressed = memo(function Pressed({ ink, soft }: { ink: string; soft: string }) {
  return (
    <g fill={ink}>
      <path d="M25 26H280.5" stroke={ink} strokeWidth=".9" /><path d="M25 29.4H280.5" stroke={ink} strokeWidth=".4" />
      <text x="25" y="45" className="bk-cover-caps" fontSize="7.4">Learn French with Natives</text>
      <text x="20" y="148" className="bk-cover-serif" fontSize="130" letterSpacing="-1">TCF</text>
      <text x="24" y="190" className="bk-cover-serif" fontSize="42" fill={soft}>Canada</text>
      <text x="25" y="215" className="bk-cover-serif" fontSize="19.5" fill={soft}>Expression écrite</text>
    </g>
  );
});

const Seal = memo(function Seal({ x, n, won }: { x: number; n: number; won: boolean }) {
  return (
    <g transform={`translate(${x} ${SEAL_Y})`}>
      {won && <><circle r="21" cx="1" cy="1.6" fill="#04281f" opacity=".6" /><path d={ticks(0, 0, 17, 21, 40)} stroke="url(#bk-foil-tcf)" strokeWidth="1.9" /><circle r="18.6" fill="url(#bk-foil-tcf)" /><path d={rosette(0, 0, 15.6, { waves: 12, lines: 5, depth: 0.2, points: 96 })} fill="none" stroke="#7a4d12" strokeWidth=".3" opacity=".7" /></>}
      {!won && <><circle r="18" fill="#06382b" opacity=".55" /><circle r="18" fill="none" stroke="#d9b06a" strokeWidth=".8" /><circle r="15.4" fill="none" stroke="#d9b06a" strokeWidth=".35" /></>}
      <text y="7" textAnchor="middle" className="bk-cover-serif" fontSize="20" fill={won ? '#5b2f05' : '#ecd29a'}>{n}</text>
    </g>
  );
});

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="bk-foil-tcf" className="bk-foil" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2={H} spreadMethod="reflect">
          <stop offset="0" stopColor="#c08a34" /><stop offset=".16" stopColor="#f6dc9c" /><stop offset=".3" stopColor="#d09a42" /><stop offset=".46" stopColor="#fff4cd" />
          <stop offset=".6" stopColor="#d6a24b" /><stop offset=".8" stopColor="#f3d690" /><stop offset="1" stopColor="#b07a2b" />
        </linearGradient>
        <linearGradient id="bk-nib-tcf" gradientUnits="userSpaceOnUse" x1="-25" y1="0" x2="25" y2="0">
          <stop offset="0" stopColor="#8d5c1b" /><stop offset=".16" stopColor="#e7c06b" /><stop offset=".36" stopColor="#fff3c6" /><stop offset=".5" stopColor="#d9a748" /><stop offset=".72" stopColor="#f1d080" /><stop offset=".9" stopColor="#b57d2c" /><stop offset="1" stopColor="#7c4d14" />
        </linearGradient>
        <linearGradient id="bk-pen-tcf" gradientUnits="userSpaceOnUse" x1="-27" y1="0" x2="27" y2="0">
          <stop offset="0" stopColor="#03130f" /><stop offset=".22" stopColor="#17453a" /><stop offset=".34" stopColor="#8fb9ab" /><stop offset=".42" stopColor="#1d5344" /><stop offset=".75" stopColor="#0a2a22" /><stop offset="1" stopColor="#020c0a" />
        </linearGradient>
        <clipPath id="bk-nib-clip"><path d={NIB_IN} /></clipPath>
        {SWASHES.map((s, i) => <mask key={i} id={`bk-swash-${i}`} maskUnits="userSpaceOnUse" x="-20" y="220" width="230" height="180"><path d={s.path} pathLength="1" className={`bk-swash is-${i}`} fill="none" stroke="#fff" strokeWidth="17" /></mask>)}
      </defs>
      <g fill="none"><path d={FINE} stroke="#fff" strokeWidth=".3" opacity=".075" /><path d={DOWN} stroke="#fff" strokeWidth=".45" opacity=".07" /><path d={STRONG} stroke="#fff" strokeWidth=".55" opacity=".13" /></g>
      {SWASHES.map((s, i) => (
        <g key={i} mask={`url(#bk-swash-${i})`}>
          <path d={s.shape} transform="translate(.9 1.8)" fill="#04281f" opacity=".55" />
          <path d={s.shape} fill={s.ink} />
        </g>
      ))}
      <g transform="translate(.7 1.1)" opacity=".7"><Pressed ink="#03231b" soft="#03231b" /></g>
      <Pressed ink="url(#bk-foil-tcf)" soft={CREAM} />
      {/* The pen comes in from the edge of the cover. */}
      <g transform={`translate(${TIP[0] + 5} ${TIP[1] + 9}) rotate(43)`} fill="#02150f" opacity=".42"><path d={NIB} /><path d="M-26 -114H26L29 -330H-29Z" /></g>
      <g transform={`translate(${TIP[0]} ${TIP[1]}) rotate(43)`}>
        <path d={NIB} fill="url(#bk-nib-tcf)" stroke="#6b4312" strokeWidth=".5" />
        <g clipPath="url(#bk-nib-clip)"><path d={rosette(0, -78, 46, { waves: 14, lines: 9, depth: 0.42, points: 140 })} fill="none" stroke="#7a4d12" strokeWidth=".38" opacity=".55" /></g>
        <path d={NIB_IN} fill="none" stroke="#7a4d12" strokeWidth=".55" />
        <path d="M0 0V-54" stroke="#4b2c08" strokeWidth=".8" />
        <circle cy="-66" r="13.5" fill="url(#bk-nib-tcf)" stroke="#7a4d12" strokeWidth=".5" />
        <path d={MAPLE} transform="translate(0 -65.5) scale(20)" fill="#0b4a39" />
        <path d="M-22 -112C-14 -108 14 -108 22 -112L24.5 -122H-24.5Z" fill="url(#bk-foil-tcf)" stroke="#6b4312" strokeWidth=".4" />
        <path d="M-24.5 -121C-15 -117 15 -117 24.5 -121L29 -330H-29Z" fill="url(#bk-pen-tcf)" />
        <path d="M-25.6 -170C-15 -166 15 -166 25.6 -170L25.9 -181C15 -177 -15 -177 -25.9 -181Z" fill="url(#bk-nib-tcf)" stroke="#6b4312" strokeWidth=".3" />
      </g>
      {SEALS.map((x, i) => <Seal key={x} x={x} n={i + 1} won={!!won[i]} />)}
      <path d="M25 409.5H280.5" stroke="url(#bk-foil-tcf)" strokeWidth=".9" /><path d="M25 412.9H280.5" stroke="url(#bk-foil-tcf)" strokeWidth=".4" />
    </svg>
  );
});

/** The spine: the title along it, and a band of each ink. */
export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#e2b767" strokeWidth="1"><path d="M0 26H46M0 30H46M0 401H46M0 405H46" /></g>
      <path d="M0 60H46V66H0Z" fill={CREAM} /><path d="M0 70H46V76H0Z" fill={MUSTARD} /><path d="M0 80H46V86H0Z" fill={CORAL} />
      <text transform="translate(29.5 104) rotate(90)" className="bk-cover-serif" fontSize="23" fill="#f1d58e">TCF Canada</text>
      <text transform="translate(28 238) rotate(90)" className="bk-cover-serif" fontSize="14.5" fill={CREAM}>Expression écrite</text>
      <path d={MAPLE} transform="translate(23 379) scale(20)" fill="#e2b767" />
    </svg>
  );
});
