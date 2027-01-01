// The cover: the third volume of the TCF books, gold and three inks on sapphire cloth. The
// cable of a pair of headphones leaves as three waves of voice; they go round the spine, and
// come back as the lines of an open book. Two seals of 39 questions, one for the ear and one
// for the eye: they turn to gold when the reader has finished that side.
import { memo } from 'react';
import { curve, MAPLE, rosette, stroke, ticks } from '../../art/geometry';
import './cover.css';

const W = 305.5, H = 431;
const CREAM = '#f6eeda', SKY = '#84c3ee', AMBER = '#f0aa2c', DARK = '#061a2e';
const n = (x: number) => x.toFixed(1);
type P = [number, number];

/* ── The cloth: quiet lines on the left, and they swing around the headphones ── */
const EAR: P = [232, 262];
const CLOTH = Array.from({ length: 62 }, (_, i) => {
  const y = 6 + i * 7; let d = `M0 ${y}`;
  for (let x = 0, s = i % 2 ? 1 : -1; x < W; x += 9.2, s = -s) { const a = 5.4 * Math.exp(-(((x - EAR[0]) / 120) ** 2 + ((y - EAR[1]) / 105) ** 2)); d += a < 0.25 ? 'h9.2' : `q4.6 ${n(s * a)} 9.2 0`; }
  return d;
}).join('');

/* ── The three strands ────────────────────────────────────────────────────── */
/** Where each one goes over the edge of the spine, and where it comes back. */
const EDGE = [{ ink: CREAM, y: 306, back: 385, thick: 8 }, { ink: AMBER, y: 316, back: 374.500, thick: 9 }, { ink: SKY, y: 326, back: 364, thick: 8 }];
const PLUG: P = [168, 331];
const wave = (i: number): P[] => Array.from({ length: 10 }, (_, k) => {
  const t = k / 9, grow = Math.sin(Math.PI * t ** 1.5) ** 0.9;
  return [-12 + t * (PLUG[0] + 12), EDGE[i].y + (PLUG[1] - EDGE[i].y) * t ** 1.4 - 16 * grow + (k % 2 ? 1 : -1) * [31, -25, 18][i] * grow] as P;
});
const WAVES = EDGE.map((s, i) => { const pts = wave(i); return { ...s, shape: stroke(pts, 2.2, s.thick, { end: 0.35, start: 1 }), path: `M${curve(pts, 10).map(p => p.map(n).join(' ')).join('L')}` }; });
/** The open book: its lines bend like its pages. */
const FOLD = 95, LEFT = 15, RIGHT = 175;
const sheet = (y: number) => `C${LEFT + 26} ${n(y - 6)} ${FOLD - 22} ${n(y - 11)} ${FOLD} ${n(y + 1)}C${FOLD + 22} ${n(y - 11)} ${RIGHT - 26} ${n(y - 6)} ${RIGHT} ${n(y)}`;
const WORDS = ['12 4 22 4 8 4 17 4 11 9 19 4 9 4 26 4 13 40', '20 4 9 4 15 4 25 10 8 4 21 4 14 4 18 40', '9 4 17 4 28 4 14 9 23 4 11 4 8 90'];

/* ── The headphones, in true perspective ──────────────────────────────────── */
/** Seen from the right and a little from above: x across the head, y up, z towards the reader. */
const TURN = 0.7, LIFT = 0.16;
const at = (x: number, y: number, z: number): P => { const X = x * Math.cos(TURN) + z * Math.sin(TURN), Z = z * Math.cos(TURN) - x * Math.sin(TURN); return [X, -y * Math.cos(LIFT) + Z * Math.sin(LIFT)]; };
const line = (pts: P[], close = true) => `M${pts.map(p => p.map(n).join(' ')).join('L')}${close ? 'Z' : ''}`;
const ring = (x: number, r: number, k = 1, m = 36): P[] => Array.from({ length: m }, (_, i) => { const a = (i / m) * 2 * Math.PI; return at(x, r * Math.sin(a), r * k * Math.cos(a)); });
/** The hull of two rings: the side of a cup. */
function side(a: P[], b: P[]): string {
  const all = [...a, ...b].sort((p, q) => p[0] - q[0] || p[1] - q[1]), turn = (o: P, p: P, q: P) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
  const half = (l: P[]) => { const h: P[] = []; for (const p of l) { while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
  return line([...half(all), ...half([...all].reverse())]);
}
/** The band over the head: an arch, `r` from its centre, at the depth `z`. */
const arch = (r: number, z: number): P[] => Array.from({ length: 41 }, (_, i) => { const a = Math.PI * (i / 40); return at(r * 0.98 * Math.cos(a), 34 + (r + 7) * Math.sin(a) ** 0.92, z); });
const BAND = { back: line([...arch(68, -11), ...arch(60, -11).reverse()]), under: line([...arch(60, 11), ...arch(60, -11).reverse()]), over: line([...arch(68, 11), ...arch(68, -11).reverse()]), front: line([...arch(68, 11), ...arch(60, 11).reverse()]) };
const STITCH = line(arch(60.500, 5), false);
const NEAR = { face: line(ring(74, 43)), rim: line(ring(74, 36)), dome: line(ring(79, 34)), wall: side(ring(74, 43), ring(56, 44)), pad: side(ring(56, 41), ring(43, 43)) };
const FAR = { wall: side(ring(-74, 43), ring(-56, 44)), pad: side(ring(-56, 41), ring(-43, 43)), hole: line(ring(-42.500, 26)), face: line(ring(-43, 43)) };
const MESH = Array.from({ length: 9 }, (_, i) => line([at(-42, 26 * Math.sin((i - 4) / 4.6), -26 * Math.cos((i - 4) / 4.6)), at(-42, 26 * Math.sin((i - 4) / 4.6), 26 * Math.cos((i - 4) / 4.6))], false)).join('');
const GROOVES = [40, 31, 28.500].map(r => line(ring(r > 35 ? 74 : 79, r))).join('');
const [FX, FY] = at(79, 0, 0);
/** What lies on the dome lies in its plane. */
const PLANE = `matrix(${n(Math.sin(TURN) * 100)} 0 0 100 ${n(FX)} ${n(FY)}) scale(.01)`;
const CORD = 'M50 34C51 48 58 56 74 55.500';

/** The title, pressed in gold: drawn twice, the first time as its own shadow. */
const Pressed = memo(function Pressed({ ink, soft }: { ink: string; soft: string }) {
  return (
    <g fill={ink}>
      <path d="M25 26H280.5" stroke={ink} strokeWidth=".9" /><path d="M25 29.4H280.5" stroke={ink} strokeWidth=".4" />
      <text x="25" y="45" className="bk-cover-caps" fontSize="7.4">Learn French with Natives</text>
      <text x="20" y="148" className="bk-cover-serif" fontSize="130" letterSpacing="-1">TCF</text>
      <text x="24" y="190" className="bk-cover-serif" fontSize="42" fill={soft}>Canada</text>
      <text x="25" y="215" className="bk-cover-serif" fontSize="19.5" fill={soft}>Compréhension</text>
      <text x="25" y="236" className="bk-cover-serif" fontSize="19.5" fill={soft}>orale et écrite</text>
    </g>
  );
});

const SEALS: { x: number; d: string }[] = [
  { x: 206.500, d: 'M-3.400 5.600C-6 1 -7 -1.500 -6.400 -4.600C-5.600 -8.400 -2.400 -10 .8 -9.400C4.600 -8.600 6.200 -5.200 5.200 -2C4.400 .6 2.200 1.200 1.800 3.400C1.400 6 .2 7.400 -1.600 7.200M-3.400 -3.600C-2.800 -6.600 1.600 -7 2.200 -3.800C2.600 -1.600 -1 -1.200 -.6 1.400' },
  { x: 258, d: 'M-9.500 -1.500C-5.500 -7.500 5.500 -7.500 9.500 -1.500C5.500 4.500 -5.500 4.500 -9.500 -1.500ZM3 -1.500a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z' },
];
const Seal = memo(function Seal({ x, d, won }: { x: number; d: string; won: boolean }) {
  const ink = won ? '#5b2f05' : '#ecd29a';
  return (
    <g transform={`translate(${x} 378)`}>
      {won && <><circle r="24" cx="1" cy="1.6" fill={DARK} opacity=".6" /><path d={ticks(0, 0, 19.5, 24, 44)} stroke="url(#bk-foil-eq)" strokeWidth="1.9" /><circle r="21.4" fill="url(#bk-foil-eq)" /><path d={rosette(0, 0, 19, { waves: 14, lines: 5, depth: 0.16, points: 112 })} fill="none" stroke="#7a4d12" strokeWidth=".3" opacity=".6" /></>}
      {!won && <><circle r="21" fill={DARK} opacity=".5" /><circle r="21" fill="none" stroke="#d9b06a" strokeWidth=".8" /><circle r="18.4" fill="none" stroke="#d9b06a" strokeWidth=".35" /></>}
      <path d={d} transform="translate(0 -6) scale(.86)" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <text y="13.500" textAnchor="middle" className="bk-cover-serif" fontSize="15.500" fill={ink}>39</text>
    </g>
  );
});

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="bk-foil-eq" className="bk-foil" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2={H} spreadMethod="reflect">
          <stop offset="0" stopColor="#c08a34" /><stop offset=".16" stopColor="#f6dc9c" /><stop offset=".3" stopColor="#d09a42" /><stop offset=".46" stopColor="#fff4cd" />
          <stop offset=".6" stopColor="#d6a24b" /><stop offset=".8" stopColor="#f3d690" /><stop offset="1" stopColor="#b07a2b" />
        </linearGradient>
        <linearGradient id="bk-band-eq" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="62" y2="-40">
          <stop offset="0" stopColor="#7c4d14" /><stop offset=".16" stopColor="#e7c06b" /><stop offset=".34" stopColor="#fff3c6" /><stop offset=".5" stopColor="#d9a748" /><stop offset=".74" stopColor="#f4d68a" /><stop offset=".9" stopColor="#b57d2c" /><stop offset="1" stopColor="#8d5c1b" />
        </linearGradient>
        <linearGradient id="bk-cup-eq" gradientUnits="userSpaceOnUse" x1="20" y1="-44" x2="78" y2="44">
          <stop offset="0" stopColor="#fff6d2" /><stop offset=".22" stopColor="#ecc873" /><stop offset=".48" stopColor="#c08a34" /><stop offset=".7" stopColor="#f1d080" /><stop offset="1" stopColor="#7c4d14" />
        </linearGradient>
        <linearGradient id="bk-hide-eq" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="60" y2="0"><stop offset="0" stopColor="#04101d" /><stop offset=".3" stopColor="#1c456e" /><stop offset=".45" stopColor="#6d9cc4" /><stop offset=".6" stopColor="#163a5f" /><stop offset="1" stopColor="#040f1b" /></linearGradient>
        {WAVES.map((s, i) => <mask key={i} id={`bk-swash-eq-${i}`} maskUnits="userSpaceOnUse" x="-20" y="230" width="220" height="140"><path d={s.path} pathLength="1" className={`bk-swash is-${i}`} fill="none" stroke="#fff" strokeWidth="19" /></mask>)}
      </defs>
      <path d={CLOTH} fill="none" stroke="#fff" strokeWidth=".55" opacity=".13" />
      <g transform="translate(.7 1.1)" opacity=".7"><Pressed ink={DARK} soft={DARK} /></g>
      <Pressed ink="url(#bk-foil-eq)" soft={CREAM} />
      {/* The open book, and its lines. */}
      <path d={`M${LEFT + 1} 355${sheet(354)}L${RIGHT + 3} 404H${LEFT - 1}Z`} fill={DARK} opacity=".45" />
      <g fill="none" stroke="url(#bk-foil-eq)" strokeLinejoin="round">
        {[3.900, 2.600, 1.300].map(k => <path key={k} d={`M${LEFT - k * 0.4} ${398 + k}${sheet(398 + k)}`} strokeWidth=".55" />)}
        <path d={`M${LEFT} 350${sheet(350)}V398C${RIGHT - 26} 392 ${FOLD + 22} 387 ${FOLD} 399C${FOLD - 22} 387 ${LEFT + 26} 392 ${LEFT} 398Z`} fill="#0c2f50" strokeWidth="1.200" /><path d={`M${FOLD} 351V399`} strokeWidth=".8" />
      </g>
      {EDGE.map((s, i) => <g key={i} fill="none" stroke={s.ink}><path d={`M-2 ${s.back}H${LEFT + 1}`} strokeWidth="3" /><path d={`M${LEFT + 1} ${s.back}${sheet(s.back)}`} strokeWidth="3" strokeDasharray={WORDS[i]} /></g>)}
      <g transform="translate(243 278) rotate(-5) scale(-1 1)" fill={DARK} opacity=".42"><path d={BAND.front} /><path d={BAND.over} /><path d={NEAR.wall} /><path d={NEAR.pad} /><path d={FAR.wall} /><path d={FAR.pad} /></g>
      {WAVES.map((s, i) => (
        <g key={i} mask={`url(#bk-swash-eq-${i})`}>
          <path d={s.shape} transform="translate(.9 1.8)" fill={DARK} opacity=".5" />
          <path d={s.shape} fill={s.ink} stroke={s.ink} strokeWidth=".9" strokeLinejoin="round" />
        </g>
      ))}
      {/* Seen from its left side: the drawing is made from the right, and turned over. */}
      <g transform="translate(239 269) rotate(-5) scale(-1 1)">
        <path d={CORD} fill="none" stroke={DARK} strokeWidth="7.400" strokeLinecap="round" /><path d={CORD} fill="none" stroke="#e7c06b" strokeWidth="5.400" strokeLinecap="round" /><path d={CORD} transform="translate(-.8 -1)" fill="none" stroke="#fff3c6" strokeWidth="1.300" strokeLinecap="round" />
        <g stroke="#5b3507" strokeWidth=".5" strokeLinejoin="round">
          <path d={BAND.under} fill="url(#bk-hide-eq)" /><path d={STITCH} fill="none" stroke="#e9c98a" strokeWidth=".7" strokeDasharray="2.400 2" />
          <path d={BAND.over} fill="url(#bk-band-eq)" /><path d={BAND.front} fill="url(#bk-foil-eq)" />
          <path d={FAR.wall} fill="url(#bk-foil-eq)" /><path d={FAR.pad} fill="url(#bk-hide-eq)" stroke="#04101d" /><path d={FAR.face} fill="#12324f" stroke="#04101d" /><path d={FAR.hole} fill="#081c30" stroke="#d9a748" strokeWidth="1.100" /><path d={MESH} stroke="#d9a748" strokeWidth=".5" opacity=".7" />
          <path d={NEAR.pad} fill="url(#bk-hide-eq)" stroke="#04101d" /><path d={NEAR.wall} fill="url(#bk-band-eq)" />
          <path d={NEAR.face} fill="url(#bk-cup-eq)" /><path d={NEAR.rim} fill="#0e3152" /><path d={NEAR.dome} fill="url(#bk-cup-eq)" />
          <g transform={PLANE}><path d={rosette(0, 0, 32, { waves: 16, lines: 9, depth: 0.34, points: 160 })} fill="none" stroke="#7a4d12" strokeWidth=".42" opacity=".65" /><circle r="18" fill="#0e3152" stroke="#7a4d12" /><path d={MAPLE} transform="translate(0 .5) scale(26)" fill="#f1d080" stroke="none" /></g>
          <path d={GROOVES} fill="none" stroke="#7a4d12" strokeWidth=".4" />
        </g>
      </g>
      {SEALS.map((s, i) => <Seal key={s.x} {...s} won={!!won[i]} />)}
      <path d="M25 409.5H280.5" stroke="url(#bk-foil-eq)" strokeWidth=".9" /><path d="M25 412.9H280.5" stroke="url(#bk-foil-eq)" strokeWidth=".4" />
    </svg>
  );
});

/** The spine: the title along it, and the three strands that turn from voice to print. */
export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#e2b767" strokeWidth="1"><path d="M0 26H46M0 30H46M0 401H46M0 405H46" /></g>
      <path d={MAPLE} transform="translate(23 52) scale(20)" fill="#e2b767" />
      <text transform="translate(29.500 74) rotate(90)" className="bk-cover-serif" fontSize="23" fill="#f1d58e">TCF Canada</text>
      <text transform="translate(27.500 198) rotate(90)" className="bk-cover-serif" fontSize="12.600" fill={CREAM}>Compréhension</text>
      <text transform="translate(13.500 198) rotate(90)" className="bk-cover-serif" fontSize="12.600" fill={CREAM}>orale et écrite</text>
      {EDGE.map((s, i) => { const r = (s.back - s.y) / 2; return <path key={i} d={`M48 ${s.y}H${46 - 2}A${Math.min(r, 38)} ${r} 0 0 0 44 ${s.back}H48`} fill="none" stroke={s.ink} strokeWidth="3.200" />; })}
    </svg>
  );
});
