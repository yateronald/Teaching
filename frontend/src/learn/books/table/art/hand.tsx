// The hands: a right hand seen from above, the back of it towards us, the fingers up the page.
// The wrist is at 0,0; the middle finger ends about 100 above it. A pose moves the fingers.
import type { ReactNode } from 'react';
import { line, loop, poly, tube as tubeOf, type Pt } from './pen';

/** Lit, plain, in the shade, nail. */
export type Skin = [string, string, string, string];
export const SKIN = {
  rosy: ['#fbd3b6', '#f1b48f', '#cc7f5c', '#fbe3d6'],
  olive: ['#ebbd8e', '#d99d6b', '#ad6d42', '#f6d9bd'],
  brown: ['#bf8459', '#a56b44', '#774528', '#e0b596'],
  dark: ['#8c5a3d', '#734630', '#4c2a1b', '#cfa288'],
} satisfies Record<string, Skin>;
export type SkinName = keyof typeof SKIN;

/** Of a finger: where it points (degrees, 0 = straight up, + = to the right), how long it looks (1: flat on the table), how much it bends at each joint. */
type Finger = [number, number, number];
interface Pose { thumb: [Pt, Pt, Pt]; f: [Finger, Finger, Finger, Finger]; /** The fingers are closed on something: no nails to be seen. */ shut?: true }
export const POSE = {
  /** Flat on the table. */
  flat: { thumb: [[-25, -26], [-35, -38], [-41, -50]], f: [[-13, 1, 2], [-2, 1, 1], [8, 1, 0], [20, 1, -2]] },
  /** Going to take something: a finger and the thumb. */
  pinch: { thumb: [[-22, -32], [-24, -50], [-17, -68]], f: [[-10, 0.82, 9], [2, 0.86, 7], [14, 0.78, 3], [27, 0.74, 0]] },
  /** Around a handle that goes up the page, under the palm. */
  grip: { shut: true, thumb: [[-22, -26], [-25, -44], [-18, -62]], f: [[-4, 0.5, 6], [2, 0.46, 3], [8, 0.45, -2], [15, 0.48, -8]] },
  /** The edge of a bowl or of a plate: the fingers under it, the thumb over it (`Thumb`). */
  hold: { shut: true, thumb: [[-19, -32], [-13, -52], [-5, -70]], f: [[-10, 0.9, -4], [-2, 0.9, -2], [6, 0.86, 0], [16, 0.8, 2]] },
  /** Pointing. */
  point: { thumb: [[-21, -26], [-24, -42], [-13, -54]], f: [[-5, 1, 1], [6, 0.52, 4], [12, 0.48, 0], [20, 0.46, -6]] },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSE;

const BASE: Pt[] = [[-13.5, -48], [-2.5, -52], [8.2, -49.5], [16.8, -42]], LONG = [41, 46, 42, 32], WIDE: [number, number, number, number][] = [[12.4, 11.4, 10.4, 8.8], [12.8, 11.8, 10.8, 9], [12.2, 11.2, 10.2, 8.6], [10.4, 9.6, 8.8, 7.4]];
const BACK: Pt[] = [[-12, 6], [-16, -10], [-21, -26], [-21, -42], [-15, -55], [-2, -59], [10, -56], [20, -49], [23, -36], [20, -18], [13, -4], [12, 6]];
const rad = (d: number) => (d * Math.PI) / 180;
const fingerOf = (i: number, [a, k, bend]: Finger) => {
  const pts: Pt[] = [BASE[i]], len = LONG[i] * k;
  let t = a;
  [0.46, 0.3, 0.24].forEach(q => { const p = pts[pts.length - 1]; pts.push([p[0] + Math.sin(rad(t)) * len * q, p[1] - Math.cos(rad(t)) * len * q]); t += bend; });
  return { pts, end: t - bend };
};
const move = (l: Pt[], x: number, y: number): Pt[] => l.map(p => [p[0] + x, p[1] + y]);

export interface HandProps {
  pose?: PoseName; skin?: SkinName; x?: number; y?: number; /** Degrees. */ turn?: number; s?: number; /** A left hand. */ left?: boolean;
  /** The sleeve: its colour, the one of its folds, and where it begins (15: at the wrist). */ sleeve?: [string, string]; from?: number; /** How long the arm is. */ arm?: number;
  nails?: string; /** How high over the table. */ high?: number; shadow?: string;
  /** Drawn on the sleeve, in its own units. */ knit?: ReactNode;
  /** `under`: without the thumb, for a hand that holds the edge of a plate; `thumb`: the thumb alone, to put over it. */ part?: 'under' | 'thumb';
  /** A plaster, a ring… over the hand. */ on?: ReactNode; /** What the hand holds, under the fingers. */ held?: ReactNode;
  className?: string;
}
export function Hand({ pose = 'flat', skin = 'rosy', x = 0, y = 0, turn = 0, s = 1, left, sleeve, from = 24, arm = 130, nails, high = 7, shadow = '#2a1a4a', knit, on, held, className, part }: HandProps) {
  const [lit, plain, shade, nail] = SKIN[skin], p: Pose = POSE[pose];
  // A small hand has fewer points.
  const fine = s > 0.95 ? 5 : s > 0.55 ? 3 : 2, tube = (l: Pt[], w: number[]) => tubeOf(l, w, { steps: fine });
  const fingers = p.f.map((f, i) => fingerOf(i, f)), thumb: Pt[] = [[-7, -4], ...p.thumb], tw = [12, 15.5, 12.6, 10];
  // The light always comes from the top left of the page, whatever way the hand is turned.
  const m = left ? -1 : 1, a = rad(turn), un = (dx: number, dy: number): Pt => { const u = dx * Math.cos(a) + dy * Math.sin(a), v = -dx * Math.sin(a) + dy * Math.cos(a); return [u * m, v]; };
  const [lx, ly] = un(-1.15, -1.15), [sx, sy] = un(high, high);
  const limb = tube([[0, 4], [0, 60], [2, arm]], [23, 27, 34]), cuff: Pt[] = [[-17, from], [-19, from + 34], [-23, arm + 6], [25, arm + 6], [20, from + 34], [17, from], [0, from - 3]];
  const thumbArt = <g><path d={tube(thumb, tw)} fill={shade} /><path d={tube(move(thumb, lx * 0.9, ly * 0.9), tw.map(w => w - 2.4))} fill={plain} />{nailAt(thumb[3], thumb[2], 9.4, nails ?? nail, lit)}</g>;
  if (part === 'thumb') return <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s * m} ${s})`} className={className}><path d={tube(thumb, tw)} transform={`translate(${un(3, 3).map(v => v.toFixed(1)).join(' ')})`} fill={shadow} opacity=".26" />{thumbArt}</g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s * m} ${s})`} className={className}>
      <g transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} fill={shadow} opacity=".26">
        <path d={loop(BACK)} /><path d={limb} />{!part && <path d={tube(thumb, tw)} />}{fingers.map((f, i) => <path key={i} d={tube(f.pts, WIDE[i])} />)}
        {sleeve && <path d={poly(cuff)} />}
      </g>
      {held}
      {!part && thumbArt}
      <path d={`${limb}${loop(BACK)}`} fill={shade} />
      <path d={`${tube(move([[0, -6], [0, 60], [2, arm]], lx * 1.4, ly * 1.4), [20.5, 24, 30])}${loop(move(BACK, lx * 1.3, ly * 1.3).map(([u, v]) => [u * 0.965, v]))}`} fill={plain} />
      {fingers.map((f, i) => {
        const w = WIDE[i], up = move(f.pts, lx * 0.8, ly * 0.8), k = p.f[i][1], q = f.pts[1], u = rad((p.f[i][0] + p.f[i][2] / 2)), c = Math.cos(u), n = Math.sin(u), h = w[1] * 0.3;
        return (
          <g key={i}>
            <path d={tube([[f.pts[0][0] - n * -4, f.pts[0][1] + c * 2], ...f.pts.slice(1)], w)} fill={shade} />
            <path d={tube([[f.pts[0][0] + (f.pts[0][0] - q[0]) * 0.55, f.pts[0][1] + (f.pts[0][1] - q[1]) * 0.55], ...up.slice(1)], [w[0] - 1.2, w[1] - 2.2, w[2] - 2.1, w[3] - 1.9])} fill={plain} />
            <path d={line([[f.pts[0][0] - 2.6, f.pts[0][1] + 1], [f.pts[0][0] - 2 + n * 6, f.pts[0][1] - 6 * c]])} stroke={lit} strokeWidth="3.4" strokeLinecap="round" fill="none" opacity=".8" />
            {k > 0.6 && <path d={[-1.3, 1.5].map(z => `M${(q[0] - c * h + n * z).toFixed(1)} ${(q[1] - n * h - c * z).toFixed(1)}Q${(q[0] + n * (z + (z < 0 ? -1.4 : 1.4))).toFixed(1)} ${(q[1] - c * (z + (z < 0 ? -1.4 : 1.4))).toFixed(1)} ${(q[0] + c * h + n * z).toFixed(1)} ${(q[1] + n * h - c * z).toFixed(1)}`).join('')} stroke={shade} strokeWidth=".9" strokeLinecap="round" fill="none" opacity=".75" />}
            {!(p.shut || k < 0.6) && nailAt(f.pts[3], f.pts[2], w[3], nails ?? nail, lit)}
          </g>
        );
      })}
      {on}
      {sleeve && <><path d={loop(cuff, 9)} fill={sleeve[1]} /><path d={loop(move(cuff, lx * 1.6, ly * 1.2).map(([u, v]) => [u * 0.93, v]), 9)} fill={sleeve[0]} />{knit}</>}
    </g>
  );
}
/** A nail, at the end of a finger that comes from `b` to `a`. */
function nailAt(a: Pt, b: Pt, w: number, colour: string, lit: string) {
  const t = (Math.atan2(a[1] - b[1], a[0] - b[0]) * 180) / Math.PI + 90, r = w * 0.31, h = w * 0.42;
  return <g transform={`translate(${a[0].toFixed(1)} ${a[1].toFixed(1)}) rotate(${t.toFixed(0)})`}><path d={`M${-r} ${h * 0.55}Q${-r * 1.1} ${-h * 0.9} 0 ${-h * 1.05}Q${r * 1.1} ${-h * 0.9} ${r} ${h * 0.55}Q0 ${h * 1.25} ${-r} ${h * 0.55}Z`} fill={colour} /><path d={`M${-r * 0.55} ${h * 0.3}V${-h * 0.5}`} stroke={lit} strokeWidth=".9" strokeLinecap="round" opacity=".9" /></g>;
}
