// The people of the town, in clear line. A figure is 100 high, its feet on 0 0, and looks to the
// right. Its limbs follow a pose (points for the elbows, the hands, the knees and the ankles).
import type { ReactNode } from 'react';
import { n1, pt, tone, type P2 } from './axo';
import { G } from './solid';

export interface Pose {
  /** Base of the neck, middle of the hips, middle of the head from the neck. */
  n?: P2; h?: P2; head?: P2; tilt?: number;
  /** Elbow and wrist: the arm in front of the body, and the one behind it. */
  a?: [P2, P2]; b?: [P2, P2];
  /** Knee and ankle: the leg in front, and the one behind. */
  l?: [P2, P2]; m?: [P2, P2];
  /** How each hand is, and the way the feet are turned (degrees). */
  ha?: Hand; hb?: Hand; fl?: number; fm?: number;
  /** The arm « in front » goes behind the body all the same. */
  back?: true;
}
type Hand = 'soft' | 'fist' | 'point' | 'flat';
const STAND: Required<Pick<Pose, 'n' | 'h' | 'a' | 'b' | 'l' | 'm'>> = { n: [0, -83], h: [0, -49], a: [[-12, -67], [-10.5, -51]], b: [[11, -67], [11.5, -51]], l: [[-4.4, -26], [-5, -4]], m: [[4.4, -26], [5, -4]] };
export const POSES: Record<string, Pose> = {
  stand: {},
  hip: { a: [[-15, -68], [-6, -56]], ha: 'fist' },
  walk: { n: [1, -83], h: [0, -49], a: [[-10, -66], [-13, -52]], b: [[8, -67], [14, -55]], l: [[-3, -27], [-13, -7]], m: [[7, -28], [10, -4]], fl: 24 },
  drag: { n: [2, -82], h: [0, -49], a: [[-13, -68], [-21, -56]], b: [[9, -67], [13, -53]], l: [[-3, -27], [-12, -6]], m: [[7, -28], [10, -4]], fl: 22, ha: 'fist' },
  up: { a: [[-13, -96], [-8, -112]], b: [[10, -68], [13, -54]], ha: 'fist', head: [0.6, -9.4], tilt: -14 },
  reach: { n: [1, -83], a: [[-3, -72], [13, -82]], b: [[13, -80], [25, -92]], hb: 'fist', ha: 'fist', head: [1, -9.4], tilt: -10 },
  wave: { a: [[-12, -67], [-10.5, -51]], b: [[14, -82], [17, -98]], hb: 'flat' },
  point: { b: [[13, -78], [27, -84]], hb: 'point' },
  carry: { a: [[-11, -67], [2, -62]], b: [[10, -67], [12, -61]], ha: 'fist', hb: 'fist' },
  stretch: { n: [0, -83], a: [[-14, -92], [-8, -107]], b: [[14, -92], [10, -108]], ha: 'fist', hb: 'fist', head: [-0.6, -9.2], tilt: -16 },
  yawn: { a: [[-15, -74], [-3, -88]], b: [[14, -92], [9, -108]], ha: 'flat', hb: 'fist', head: [-0.4, -9.2], tilt: -10 },
  sit: { n: [-1, -62], h: [0, -28], a: [[-9, -46], [4, -38]], b: [[10, -46], [14, -36]], l: [[17, -28], [17, -4]], m: [[20, -29], [22, -4]] },
  climb: { n: [2, -83], h: [-2, -50], a: [[-7, -74], [5, -86]], b: [[13, -84], [16, -98]], ha: 'fist', hb: 'fist', l: [[-2, -27], [-5, -4]], m: [[10, -38], [6, -16]], head: [1.4, -9.2], tilt: -12 },
  bend: { n: [16, -72], h: [-3, -50], a: [[12, -56], [18, -42]], b: [[24, -58], [28, -44]], l: [[-4, -27], [-7, -4]], m: [[4, -27], [3, -4]], head: [5, -7.6], tilt: 26 },
};

/* ── The limbs ────────────────────────────────────────────────────────────── */

const mid = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** An arm or a leg: from its joint to its end, wide then thin, bent in the middle. */
function limb([a, b, c]: [P2, P2, P2], [w0, w1, w2]: [number, number, number], soft = 0.34): string {
  const q0 = mid(a, b, 1 - soft), q2 = mid(b, c, soft), line: [P2, number][] = [[a, w0], [q0, w0 + (w1 - w0) * (1 - soft)]];
  for (const t of [0.25, 0.5, 0.75]) line.push([mid(mid(q0, b, t), mid(b, q2, t), t), w1]);
  line.push([q2, w1 + (w2 - w1) * soft], [c, w2]);
  const L: P2[] = [], R: P2[] = [];
  line.forEach(([p, w], i) => {
    const [x, y] = line[Math.max(0, i - 1)][0], [x2, y2] = line[Math.min(line.length - 1, i + 1)][0], k = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / k, ny = (x2 - x) / k;
    L.push([p[0] + (nx * w) / 2, p[1] + (ny * w) / 2]); R.unshift([p[0] - (nx * w) / 2, p[1] - (ny * w) / 2]);
  });
  const cap = n1(w0 / 2);
  return `M${L.map(pt).join('L')}L${R.map(pt).join('L')}A${cap} ${cap} 0 0 0 ${pt(L[0])}Z`;
}
const deg = (a: P2, b: P2) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
/** Drawn hanging: the wrist on 0 0, the fingers down. */
const HANDS: Record<Hand, [string, string]> = {
  soft: ['M-1.7 -.6C-2.2 1.6 -2 4 -1.1 5.4C-.5 6.3 .7 6.2 1.2 5.2C1.9 3.9 2 2.4 1.9 1.6C2.6 2.2 2.8 3 3 3.6C3.6 3.5 3.6 2.4 3.1 1.2C2.7 .2 2.1 -.3 1.6 -.6Z', 'M-.5 3.6L-.4 5.3M.6 3.4L.7 5.1'],
  fist: ['M-1.8 -.6C-2.8 .8 -2.8 3 -1.9 4.1C-.7 5.2 1.5 5 2.4 3.9C3.1 2.9 3 .8 1.8 -.6Z', 'M-1.6 2.4Q.2 1.6 2.7 2M-1.4 3.6Q.4 2.9 2.4 3.2M-.4 .8Q1 .6 1.6 1.6'],
  point: ['M-1.8 -.6C-2.6 .8 -2.6 2.6 -1.8 3.6L-.9 7.8C-.6 8.8 .6 8.7 .6 7.7L.7 4.2C2 4.2 2.8 3.2 2.7 1.8C2.6 .6 2.2 -.2 1.8 -.6Z', 'M.7 4.2L.5 2.4M1.7 3.9L1.5 2.4'],
  flat: ['M-1.6 -.6C-2.4 .8 -2.6 2 -2.5 3L-2.7 6.6C-2.7 7.5 -1.7 7.5 -1.5 6.7L-1.2 7.6C-1 8.5 0 8.4 .1 7.5L.6 7.1C.9 7.8 1.8 7.5 1.7 6.6L1.7 3.6L3.5 2.2C4.2 1.5 3.6 .8 2.8 1.1L1.8 1.4C1.9 .6 1.8 -.1 1.6 -.6Z', 'M-1.5 6.6L-1.2 4.2M.1 7.2L.1 4.2'],
};
const HandAt = ({ at, from, k, skin }: { at: P2; from: P2; k: Hand; skin: string }) => (
  <g transform={`translate(${pt(at)}) rotate(${n1(deg(from, at) - 90)})`}><path d={HANDS[k][0]} className="f" fill={skin} /><path d={HANDS[k][1]} className="l" /></g>
);

/* ── The heads ────────────────────────────────────────────────────────────── */

export type Hair = 'short' | 'curly' | 'long' | 'bun' | 'bald' | 'bob' | 'tail' | 'scarf' | 'cap' | 'paper' | 'flat' | 'braids' | 'waves' | 'none';
export type Mood = 'calm' | 'smile' | 'laugh' | 'oh' | 'sleep' | 'sad' | 'cross';
/** A cloud of curls. */
const curls = (cx: number, cy: number, rx: number, ry: number, n: number, from = 0, to = 360) => {
  const P = Array.from({ length: n + 1 }, (_, i): P2 => { const a = ((from + ((to - from) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  return `M${pt(P[0])}${P.slice(1).map((q, i) => { const r = Math.hypot(q[0] - P[i][0], q[1] - P[i][1]) * 0.58; return `A${n1(r)} ${n1(r)} 0 0 1 ${pt(q)}`; }).join('')}Z`;
};
const CAP = 'M-6.3 .8C-7.5 -4 -6.2 -10 .2 -10.1C5.4 -10.1 7.2 -6.8 6.1 -3.4C4.8 -5.4 3.2 -6 .8 -5.8C-1.6 -5.6 -3 -4.4 -3.3 -2.4L-3.6 .2C-4.4 -1 -6 -.8 -6.3 .8Z';
/** What is behind the head, what is on it, and the line of its strands. */
const HAIR: Record<Hair, [string, string, string]> = {
  none: ['', '', ''],
  short: ['', CAP, 'M-4.8 -6.6Q-2.4 -8.8 .6 -8.6M-5.6 -3.6Q-5.4 -5 -4.6 -6'],
  flat: ['', 'M-6.4 .6C-7.4 -4 -6.6 -9.4 -4 -10.6L5.4 -11C7 -9 6.8 -6 6 -3.4L4.8 -5.4H-2.6L-3.4 .2C-4.4 -1 -6 -.8 -6.4 .6Z', 'M-3 -9.8L-3.4 -7.4M0 -10L-.2 -7.6M3 -10.2L3 -7.6'],
  curly: [curls(-1.4, -3, 10.4, 10.2, 13, 40, 400), curls(0.6, -6.6, 6.8, 3.9, 9, 150, 390), 'M-8.6 -3Q-7 -4.6 -6 -3M-7.6 2Q-6 .6 -5.2 2.2M-6.8 -7.4Q-5 -8.8 -4 -7.2M3 -11Q4.6 -12 5.6 -10.4M-2 -11.6Q-.6 -12.8 .6 -11.4'],
  waves: ['M-6.2 -4C-10 0 -9.4 5 -8.4 8C-10 10 -8 13 -5 12.4C-3 14 0 13 0 10L1 4L4 -6Z', 'M-6.6 2C-8 -4 -6 -10.4 .4 -10.4C5.8 -10.4 7.4 -6.6 6.3 -2.8C5.6 -5 4.6 -6.4 3 -7C1 -4.6 -2 -3.6 -3.8 -3.2L-3.8 1C-4.8 -.4 -6.2 .2 -6.6 2Z', 'M-6.8 -2Q-6.4 -6.8 -2 -8.6M-7.6 6Q-6 8 -6.6 10.6'],
  long: ['M-6.4 -3C-8 4 -8.6 12 -8 17Q-4 19 .6 17L2 6L4 -6Z', 'M-6.7 4C-8 -4 -6 -10.2 .4 -10.3C5.8 -10.3 7.4 -6.6 6.4 -1.8C5.8 -4.6 4.8 -6.4 2.6 -7.4C.6 -5.2 -1.6 -4.4 -3.4 -3.6L-3.8 3Q-5 1.6 -6.7 4Z', 'M-6.6 -1.6Q-6 -7 -1 -8.8M-6.6 6Q-7 11 -6.6 16M-3.8 8Q-4 13 -3.4 17'],
  bob: ['M-6.4 -3C-8.4 2 -8.2 6 -7.4 8.4Q-3 9.6 0 8L2 0Z', 'M-6.7 7.6C-9 -3 -6 -10.4 .4 -10.4C6 -10.4 7.6 -6 6.6 -1.6L5.6 -4.4Q.6 -3.6 -3 -5.2L-3.6 6Q-5 8.2 -6.7 7.6Z', 'M-6.4 0Q-6.6 -6 -2 -8.8M-5.6 6.4Q-6.4 2 -5.4 -2'],
  bun: [curls(-6.6, -7.4, 3.9, 3.8, 8), 'M-6.3 .4C-7.2 -4.4 -5.6 -9.9 .4 -10C5.4 -10 7 -6.8 6 -3.2C4.4 -6 2 -6.8 -.6 -6.2C-2.6 -5.6 -3.4 -3.6 -3.6 -.4C-4.4 -1.4 -5.8 -1.2 -6.3 .4Z', 'M-5.6 -4Q-3 -8.4 2.6 -8.4M-5 -6.6Q-3 -8.6 0 -9.2'],
  tail: ['M-5.6 -6.6C-10.4 -8 -12 -3 -10.6 2C-10 5 -11.4 7 -12 7.4Q-7.6 8 -6.8 3.4C-6.2 0 -6 -3 -5 -4Z', 'M-6.3 .4C-7.2 -4.4 -5.6 -9.9 .4 -10C5.4 -10 7 -6.8 6 -3.2C4.4 -6 2 -6.8 -.6 -6.2C-2.6 -5.6 -3.4 -3.6 -3.6 -.4C-4.4 -1.4 -5.8 -1.2 -6.3 .4Z', 'M-5.6 -4Q-3 -8.4 2.6 -8.4M-9.4 -4Q-10 0 -9.4 4'],
  braids: ['M-5 0C-8 2 -7.4 5 -8.6 7C-9.8 9 -8 11 -9 13L-6.4 13.4C-6 11 -5.4 9.4 -6 7.4C-6.6 5 -4 4 -3.6 1Z', CAP, 'M-7.8 5.6L-6 6.6M-8.8 8.6L-6.4 9.4M-1 -9.8Q-.4 -7.6 -1.2 -5.8M-4.8 -6.6Q-3 -8 -1.6 -8.4'],
  bald: ['', 'M-6.4 1.6C-7.6 -1.6 -6.8 -4.4 -5.4 -5.6C-5 -3.4 -4.4 -2.2 -3.4 -1.4L-3.6 1C-4.4 0 -5.8 0 -6.4 1.6Z', 'M-6.2 -2.6L-5 -2.2'],
  cap: ['M-6 0C-6.8 2 -6.6 3.6 -6 4.6L-3.4 4V-2Z', 'M-6.6 -2C-7.4 -7 -4.6 -11 .4 -11C5.2 -11 7 -7.6 6.8 -4.6C9.4 -4.8 11.4 -3.8 11.6 -2.6C8 -3.6 4 -3.6 -.4 -2.4C-2.6 -1.8 -4.8 -1.4 -6.6 -2Z', 'M-6.2 -3.6Q.6 -6 6.8 -4.6M.2 -11Q-1 -7.6 -.6 -4.6'],
  scarf: ['M-6.2 -2C-8.2 4 -7.6 9 -5.6 12.4Q0 14.6 6.2 11.6L4 4Z', 'M-6.6 3C-8.4 -4.6 -5.6 -10.8 .6 -10.8C6.8 -10.8 8.2 -5.4 7 .2C6.8 3 6.2 5.4 4.6 7.8C6 5 6.4 -.6 5.2 -4C3.4 -6.6 -1.4 -6.8 -3.4 -4C-4.8 -1 -4 4.6 -.6 8.2C-3.6 8 -6 6.4 -6.6 3Z', 'M-6 -3.4Q-3 -8.6 2 -8.8M-6.4 5Q-6 8 -4 10'],
  // The hat that house painters fold in a newspaper.
  paper: ['M-6 -1C-7 1 -6.6 2.6 -6 3.6L-3.4 3V-3Z', 'M-8.4 -3.2L-6.6 -9.6L-.6 -16L6.4 -10.4L9 -4.8Q.6 -7.6 -8.4 -3.2Z', 'M-6.6 -9.6Q0 -12 6.4 -10.4M-4.6 -7.4L-1 -8.4M1 -8.6L5.6 -8M-4.8 -6L-2.6 -6.6M0 -7L4 -6.8M-2.8 -11.6L-.8 -14M.8 -13.6L3 -11.8'],
};
export interface Look {
  skin: string; hair: Hair; hc: string; /** The hat, when the hair has one. */ hat?: string;
  /** What is worn: its colour, its cut, and how far the sleeves go. */
  top: string; cut?: 'shirt' | 'coat' | 'dress' | 'overall' | 'apron' | 'stripes' | 'pyjamas' | 'suit'; sleeve?: 0 | 1 | 2; more?: string;
  low: string; skirt?: true; shoes: string; bare?: true;
  beard?: string; stache?: string; glasses?: true; earring?: true; scarf?: string; /** A narrower waist and shoulders. */ she?: true; old?: true; kid?: true; big?: number;
}
const FACE = 'M-5.6 -1.6C-6 -6.4 -2.8 -8.8 .4 -8.8C4 -8.8 6 -6.4 6 -3.2C6 -2 5.7 -1.2 5.9 -.4C6.2 1 6 2.8 5.3 4.4C4.4 6.6 3 7.8 1.6 7.8C-1 7.8 -3.8 5.6 -4.8 2.4Z';
const MOUTH: Record<Mood, string> = { calm: 'M1.4 4.8Q2.8 5.2 4 4.6', smile: 'M.6 4.2Q2.6 6 4.4 4', laugh: '', oh: '', sleep: 'M1.8 5Q2.8 5.4 3.8 4.8', sad: 'M1.2 5.6Q2.7 4.4 4.2 5.4', cross: 'M1.4 5.2L4.2 4.9' };
export function Head({ look: k, mood = 'smile' }: { look: Look; mood?: Mood }) {
  const [back, front, strands] = HAIR[k.hair], hat = k.hair === 'cap' || k.hair === 'paper' || k.hair === 'scarf', shut = mood === 'sleep' || mood === 'laugh';
  const dark = '#1b2a5c', brow = k.old ? '#8f97a8' : k.hc === '#f4f1ea' ? '#8f97a8' : k.hc;
  return G(
    back && <path d={back} className="f" fill={k.hair === 'scarf' ? k.hat : k.hc} />,
    <path d={FACE} className="f" fill={k.skin} />,
    <path d="M-4.4 -.6C-5.8 -1.6 -6.8 -.4 -6.3 1.2C-5.9 2.6 -4.8 3 -4.2 2.2" className="f" fill={k.skin} />,
    <ellipse cx="-.9" cy="2.8" rx="1.6" ry="1.1" className="t n" fill={tone(k.skin, 't')} style={{ fill: 'var(--blush, #f2927d66)' }} />,
    shut ? <path d={mood === 'sleep' ? 'M-.9 -.8Q.2 .1 1.3 -.8M3.5 -.9Q4.4 -.1 5.2 -1' : 'M-.9 -.6Q.2 -1.8 1.3 -.6M3.5 -.8Q4.4 -1.9 5.2 -.9'} className="l" style={{ strokeWidth: 'calc(.95px * var(--k, 1))' }} />
      : G(<ellipse cx=".3" cy="-1" rx=".62" ry=".9" className="k n" />, <ellipse cx="4.4" cy="-1.1" rx=".58" ry=".88" className="k n" />),
    <path d={mood === 'oh' ? 'M-1.2 -3.8Q.2 -5 1.5 -4.1M3.3 -4.2Q4.5 -5 5.3 -4' : mood === 'cross' ? 'M-1 -3.6L1.5 -2.8M3.5 -2.8L5.4 -3.7' : mood === 'sad' ? 'M-1.2 -2.8L1.3 -3.7M3.4 -3.7L5.3 -3' : 'M-1.2 -3Q.2 -3.9 1.5 -3.2M3.3 -3.3Q4.5 -3.9 5.3 -3.1'} fill="none" className="l" style={{ stroke: brow, strokeWidth: 'calc(1.1px * var(--k, 1))' }} />,
    <path d="M2.9 -.6C3.4 .8 4.7 1.5 4.4 2.3C4.1 2.9 3.2 2.8 2.7 2.4" className="l" style={{ strokeWidth: 'calc(.85px * var(--k, 1))' }} />,
    mood === 'laugh' ? <path d="M.5 3.9Q2.7 4.7 4.7 3.6Q4.3 6.5 2.5 6.5Q.9 6.3 .5 3.9Z" fill="#fff" /> : mood === 'oh' ? <ellipse cx="2.8" cy="5" rx="1.1" ry="1.4" fill={dark} /> : <path d={MOUTH[mood]} className="l" style={{ strokeWidth: 'calc(.95px * var(--k, 1))' }} />,
    k.old && <path d="M-1.6 .8L-.6 1.1M-2 -5.6Q0 -6.2 2 -5.8M.2 3Q-.3 4 .2 4.8" className="l" />,
    k.beard && <path d="M-4.8 1.4C-4.4 3 -3.4 3.4 -1.6 3.2Q.4 2.6 2.4 3.4Q4 2.8 5.5 3.2C5.8 6.6 3.8 9.4 1.4 9.4C-2 9.2 -4.6 6 -4.8 1.4ZM1.2 5Q2.6 5.9 3.9 4.9Q2.8 4.5 1.2 5Z" className="f" fill={k.beard} fillRule="evenodd" />,
    k.stache && <path d="M2.9 2.9C1.6 2.4 -.8 3 -2.2 5.6C-.6 5.8 1.6 5.6 2.9 4.4C4 5.5 5.6 5.4 6.8 4.6C6 2.8 4.2 2.4 2.9 2.9Z" className="f" fill={k.stache} />,
    front && <path d={front} className="f" fill={hat ? k.hat : k.hc} />, strands && <path d={strands} className="l" />,
    k.glasses && <path d="M-1.9 -1A2.2 2.2 0 1 0 2.5 -1A2.2 2.2 0 1 0 -1.9 -1M2.9 -1.1A1.9 2 0 1 0 6.6 -1.1A1.9 2 0 1 0 2.9 -1.1M-1.9 -1L-4.6 -1.2" className="l" style={{ strokeWidth: 'calc(.9px * var(--k, 1))' }} />,
    k.earring && <circle cx="-5" cy="4" r=".9" className="f" fill="#ffc83d" />,
  );
}

/* ── The whole figure ─────────────────────────────────────────────────────── */

const SHOE = 'M-2.8 -3.4L2.5 -3.6Q3.2 -1.8 6.4 -1.2Q7.8 -.8 7.6 1L-2.9 1Q-3.6 -1 -2.8 -3.4Z', FOOT = 'M-2.2 -3.4L2.2 -3.6Q3 -1.6 6 -1Q7.4 -.6 7 1L-2.4 1Q-3 -1 -2.2 -3.4Z';
export interface PersonProps {
  look: Look; pose?: Pose | string; mood?: Mood; flip?: boolean;
  /** Where the feet are in the picture, and how high the figure is there. */
  x: number; y: number; high: number;
  /** What each hand holds, drawn from the wrist; `under`: behind the fingers. */
  near?: ReactNode; far?: ReactNode; /** On the body: a bag, a badge. */ on?: ReactNode;
  turn?: number; shadow?: boolean; className?: string;
}
export function Person({ look: k, pose = {}, mood, flip, x, y, high, near, far, on, turn = 0, shadow = true, className }: PersonProps) {
  const q = { ...STAND, ...(typeof pose === 'string' ? POSES[pose] : pose) }, s = high / 100, K = (1 + 0.22 * Math.max(0, s - 1)) / s;
  const { n, h } = q, len = Math.hypot(h[0] - n[0], h[1] - n[1]) || 1, ax: P2 = [(h[0] - n[0]) / len, (h[1] - n[1]) / len], px: P2 = [ax[1], -ax[0]];
  const big = k.big ?? 1, sw = (k.kid ? 7 : k.she ? 7.4 : 8.6) * big, hw = (k.kid ? 5.4 : k.she ? 6.7 : 6.3) * big, ww = (k.kid ? 5.6 : k.she ? 5 : 6) * big;
  /** A point of the body: along it (0: neck, 1: hips), and to the front. */
  const at = (t: number, u: number): P2 => [n[0] + ax[0] * len * t + px[0] * u, n[1] + ax[1] * len * t + px[1] * u];
  const sleeve = k.sleeve ?? 2, S = (arm: [P2, P2], side: 1 | -1): [P2, P2, P2] => [at(0.1, side * (sw - 2.6)), arm[0], arm[1]];
  const arm = (pts: [P2, P2, P2], hand: Hand, prop: ReactNode) => {
    const cut = sleeve === 1 ? limb([pts[0], mid(pts[0], pts[1], 0.45), mid(pts[0], pts[1], 0.86)], [6.8, 6.8, 6.6]) : limb(pts, [6.6 * Math.sqrt(big), 5.9, 4.9]);
    return G(sleeve < 2 && <path d={limb(pts, [5.4, 4.8, 3.6])} className="f" fill={k.skin} />, prop && <g transform={`translate(${pt(pts[2])})${flip ? '' : ''}`}>{prop}</g>, <HandAt at={pts[2]} from={pts[1]} k={hand} skin={k.skin} />, sleeve > 0 && <path d={cut} className="f" fill={k.cut === 'overall' || k.cut === 'apron' ? k.more ?? '#fff' : k.top} />);
  };
  const leg = (pts: [P2, P2], side: number, turnFoot = 0) => {
    const a = at(1, side * (hw - 3.8)), [, foot] = pts, skin = !!k.skirt;
    return G(
      <g transform={`translate(${pt(foot)}) rotate(${turnFoot})`}><g transform="translate(0 3)"><path d={k.bare ? FOOT : SHOE} className="f" fill={k.bare ? k.skin : k.shoes} />{!k.bare && <path d="M-2.9 -.2L7.4 -.2" className="l" />}</g></g>,
      <path d={limb([a, pts[0], pts[1]], skin ? [6.4, 5.2, 3.6] : [7.9 * Math.sqrt(big), 6.7, 5.2], 0.26)} className="f" fill={skin ? k.skin : k.low} />,
    );
  };
  const coat = k.cut === 'coat' || k.cut === 'dress', hem = coat ? 1.52 : 1.12;
  const kn = [(q.l[0][0] + q.m[0][0]) / 2, (q.l[0][1] + q.m[0][1]) / 2], hip = at(1, 0);
  const low = (t: number, u: number): P2 => { const [dx, dy] = [kn[0] - hip[0], kn[1] - hip[1]], L = Math.hypot(dx, dy) || 1; return [hip[0] + dx * t - (dy / L) * -u, hip[1] + dy * t + (dx / L) * -u]; };
  const skirt = (from: number, to: number, wide: number) => `M${pt(at(from, -ww))}C${pt(at(1, -hw - 1))} ${pt(low(to * 0.5, -hw - wide * 0.6))} ${pt(low(to, -hw - wide))}Q${pt(low(to + 0.05, 0))} ${pt(low(to, hw + wide))}C${pt(low(to * 0.5, hw + wide * 0.6))} ${pt(at(1, hw + 1))} ${pt(at(from, ww))}Z`;
  const body = `M${pt(at(-0.03, -2.8))}Q${pt(at(-0.01, -sw + 0.4))} ${pt(at(0.13, -sw))}C${pt(at(0.36, -sw + 0.6))} ${pt(at(0.52, -ww))} ${pt(at(0.68, -ww))}Q${pt(at(0.9, -hw))} ${pt(at(coat ? 1 : hem, -hw - 0.4))}L${pt(at(coat ? 1 : hem, hw + 0.4))}Q${pt(at(0.9, hw))} ${pt(at(0.68, ww))}C${pt(at(0.52, ww))} ${pt(at(0.36, sw - 0.6))} ${pt(at(0.13, sw))}Q${pt(at(-0.01, sw - 0.4))} ${pt(at(-0.03, 2.8))}Z`;
  const L = (...pts: [number, number][]) => pts.map(([t, u], i) => `${i ? 'L' : 'M'}${pt(at(t, u))}`).join('');
  const hc: P2 = q.head ?? [k.old ? 2 : 0.8, -9.4], H: P2 = [n[0] + hc[0], n[1] + hc[1]], hs = k.kid ? 1.36 : 0.98;
  const A = arm(S(q.a, -1), q.ha ?? 'soft', near), B = arm(S(q.b, 1), q.hb ?? 'soft', far);
  const neck = `M${pt(at(0.02, -2.6))}L${pt([H[0] - 2.8, H[1] + 4])}L${pt([H[0] + 1.8, H[1] + 6])}L${pt(at(0.02, 2.6))}Q${pt(at(0.1, 0))} ${pt(at(0.02, -2.6))}Z`;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${(flip ? -s : s).toFixed(3)} ${s.toFixed(3)})${turn ? ` rotate(${turn})` : ''}`} style={{ '--k': K.toFixed(3) } as React.CSSProperties} className={className}>
      {shadow && <ellipse cx={flip ? -7 : 7} cy="-.6" rx="15" ry="3.6" className="s" />}
      {B}{leg(q.m, 1, q.fm)}{leg(q.l, -1, q.fl)}
      {q.back && A}
      {k.skirt && !coat && <path d={skirt(0.8, 0.98, 3)} className="f" fill={k.low} />}
      <path d={neck} className="f" fill={k.skin} />
      {coat && <path d={skirt(0.66, k.cut === 'dress' ? 1.02 : 0.78, k.cut === 'dress' ? 3 : 1.6)} className="f" fill={k.top} />}
      <path d={body} className={`f${coat ? ' n' : ''}`} fill={k.cut === 'overall' || k.cut === 'apron' ? k.more ?? '#fff' : k.top} />
      {coat && <path d={body.replace(/L[^LQ]+Q/, m => `M${m.slice(1)}`).replace(/Z$/, '')} className="l" style={{ strokeWidth: 'calc(.85px * var(--k, 1))' }} />}
      {k.cut === 'stripes' && <path d={[0.2, 0.36, 0.52, 0.68, 0.84, 1].map(t => `M${pt(at(t, -ww - 1.2))}Q${pt(at(t + 0.05, 0))} ${pt(at(t, ww + 1.2))}`).join('')} className="b" style={{ stroke: k.more, strokeWidth: 2.2 }} />}
      {k.cut === 'coat' && <path d={`${L([0, 1.4], [0.3, 1.6], [1, 1.2])}L${pt(low(0.78, 1))}${L([0, -2.8], [0.24, 1.4], [0, 3])}${L([0.72, -5.4], [0.74, -2])}`} className="l" />}
      {k.cut === 'coat' && <path d={[0.4, 0.62, 0.84].map(t => { const [a, b] = at(t, 3); return `M${n1(a - 0.7)} ${n1(b)}a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0 -1.4 0`; }).join('')} className="k n" />}
      {(k.cut === undefined || k.cut === 'shirt') && <path d={L([0, -2.6], [0.12, 0.8], [0, 2.8])} className="l" />}
      {(k.cut === 'pyjamas' || k.cut === 'suit') && <path d={`${L([0, -2.8], [0.2, 0.8], [0, 3])}${L([0.2, 0.8], [1.1, 0.8])}${L([0.34, 3], [0.36, 5.6])}`} className="l" />}
      {k.cut === 'pyjamas' && <path d={[-5, -2.6, 3.4, 5.6].map(u => L([0.14, u], [1.08, u * 1.05])).join('')} className="b" style={{ stroke: k.more ?? '#fff' }} />}
      {(k.cut === 'overall' || k.cut === 'apron') && G(
        <path d={k.cut === 'apron' ? `${L([0.3, -4.6], [0.3, 4.6], [0.62, 6.6])}Q${pt(low(0.3, 9))} ${pt(low(0.86, 7.4))}L${pt(low(0.86, -7.4))}Q${pt(low(0.3, -9))} ${pt(at(0.62, -6.6))}Z` : `${L([0.34, -4.8], [0.34, 4.8], [0.6, 6.8], [1.12, 7.4], [1.12, -7.4], [0.6, -6.8])}Z`} className="f" fill={k.top} />,
        <path d={`${L([0.34, -4.4], [0.02, -4.2])}${L([0.34, 4.4], [0.02, 4.2])}`} className="b" style={{ strokeWidth: 2.2, stroke: tone(k.top, 'r') }} />,
        <path d={`${L([0.48, -2.6], [0.48, 2.8], [0.66, 2.8], [0.66, -2.6], [0.48, -2.6])}`} className="l" />)}
      {k.scarf && <path d={`M${pt(at(-0.04, -4.4))}Q${pt(at(0.12, 0))} ${pt(at(-0.05, 4.4))}L${pt(at(0.06, 5))}Q${pt(at(0.22, 0.6))} ${pt(at(0.06, -5))}ZM${pt(at(0.1, -2.6))}L${pt(at(0.42, -5.4))}L${pt(at(0.44, -1.8))}L${pt(at(0.13, 0.4))}Z`} className="f" fill={k.scarf} />}
      {on && <g transform={`translate(${pt(at(0.5, 0))})`}>{on}</g>}
      <g transform={`translate(${pt(H)}) rotate(${q.tilt ?? 0}) scale(${hs})`}><Head look={k} mood={mood} /></g>
      {!q.back && A}
    </g>
  );
}

/* ── Who they are ─────────────────────────────────────────────────────────── */

const SKIN = { a: '#fbdcc4', b: '#f2c19c', c: '#d99a6c', d: '#a96a44', e: '#7a4a30' };
export const WHO: Record<string, Look> = {
  zelie: { she: true, skin: SKIN.d, hair: 'curly', hc: '#2a2230', top: '#ffc83d', cut: 'coat', low: '#2f5fa8', shoes: '#ffffff', earring: true },
  zelieNight: { she: true, skin: SKIN.d, hair: 'curly', hc: '#2a2230', top: '#ffffff', cut: 'stripes', more: '#ffc83d', low: '#7fb6dd', shoes: '#ffffff', bare: true, earring: true },
  lucien: { skin: SKIN.a, hair: 'paper', hc: '#c9ced8', hat: '#ffffff', top: '#3f7fc0', cut: 'overall', more: '#ffffff', low: '#3f7fc0', shoes: '#b97a45', stache: '#aeb6c4', scarf: '#f0644b', old: true, big: 1.2 },
  ines: { she: true, skin: SKIN.c, hair: 'tail', hc: '#3a2a2c', top: '#f8bdb5', cut: 'pyjamas', more: '#f0644b', low: '#f8bdb5', shoes: '#46a86c' },
  karim: { skin: SKIN.c, hair: 'short', hc: '#2c2430', top: '#ffffff', cut: 'stripes', more: '#2f8fc4', low: '#2f5fa8', shoes: '#b97a45', beard: '#2c2430' },
  leo: { skin: SKIN.c, hair: 'curly', hc: '#3a2a2c', top: '#46a86c', cut: 'pyjamas', more: '#a9d98a', low: '#46a86c', shoes: '#f0644b', kid: true, bare: true },
  mamie: { she: true, skin: SKIN.b, hair: 'bun', hc: '#d9dde6', top: '#b9a1dc', cut: 'dress', low: '#b9a1dc', skirt: true, shoes: '#cf6a45', glasses: true, old: true },
};
/** The people of the streets, the market, the station. */
export const CAST: Record<string, Look> = {
  ana: { she: true, skin: SKIN.a, hair: 'bob', hc: '#8a4b2c', top: '#f0644b', low: '#2f5fa8', shoes: '#ffffff' },
  sam: { skin: SKIN.e, hair: 'short', hc: '#221c22', top: '#7fb6dd', low: '#f7e2b8', shoes: '#cf6a45', glasses: true },
  lin: { she: true, skin: SKIN.a, hair: 'long', hc: '#2a2230', top: '#a9d98a', cut: 'dress', low: '#a9d98a', skirt: true, shoes: '#2f5fa8' },
  paul: { skin: SKIN.a, hair: 'bald', hc: '#c9ced8', top: '#f7e2b8', low: '#5b6787', shoes: '#8a5a38', beard: '#d8dce4', old: true, big: 1.24 },
  awa: { she: true, skin: SKIN.e, hair: 'scarf', hc: '#221c22', hat: '#ffc83d', top: '#f0644b', cut: 'dress', low: '#f0644b', skirt: true, shoes: '#ffc83d', big: 1.1, earring: true },
  tom: { skin: SKIN.b, hair: 'curly', hc: '#c8602f', top: '#46a86c', low: '#2f5fa8', shoes: '#ffffff' },
  nour: { she: true, skin: SKIN.c, hair: 'scarf', hc: '#2a2230', hat: '#8fc7e0', top: '#2f5fa8', cut: 'coat', low: '#5b6787', shoes: '#ffffff' },
  hugo: { skin: SKIN.b, hair: 'cap', hc: '#5a3a28', hat: '#f0644b', top: '#ffffff', cut: 'stripes', more: '#46a86c', low: '#5b6787', shoes: '#f0644b' },
  rosa: { she: true, skin: SKIN.b, hair: 'waves', hc: '#e4e6ec', top: '#f8bdb5', cut: 'coat', low: '#b9a1dc', skirt: true, shoes: '#8a5a38', old: true, scarf: '#2f8fc4' },
  emil: { skin: SKIN.a, hair: 'flat', hc: '#e0b25a', top: '#2f5fa8', cut: 'suit', low: '#2f5fa8', shoes: '#1b2a5c' },
  jade: { she: true, skin: SKIN.d, hair: 'braids', hc: '#221c22', top: '#ffc83d', low: '#46a86c', shoes: '#ffffff' },
  leon: { skin: SKIN.d, hair: 'curly', hc: '#221c22', top: '#b9a1dc', low: '#5b6787', shoes: '#ffffff', beard: '#221c22' },
  mina: { she: true, skin: SKIN.c, hair: 'braids', hc: '#3a2a2c', top: '#f8bdb5', cut: 'dress', low: '#f8bdb5', skirt: true, shoes: '#f0644b', kid: true },
  lola: { she: true, skin: SKIN.a, hair: 'bob', hc: '#e9b94e', top: '#7fb6dd', cut: 'dress', low: '#7fb6dd', skirt: true, shoes: '#ffc83d', kid: true },
  noe: { skin: SKIN.a, hair: 'flat', hc: '#8a4b2c', top: '#ffc83d', cut: 'stripes', more: '#f0644b', low: '#2f5fa8', shoes: '#ffffff', kid: true },
};
