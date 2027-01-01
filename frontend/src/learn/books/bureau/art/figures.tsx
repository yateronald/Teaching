// The people of « Premier jour », from head to foot. Everything is in centimetres: 0 0 is the floor
// between the feet, and y goes down (a person of 170 has the top of the head at -170). A pose gives the
// joints; the limbs are drawn between them.
import type { ReactNode } from 'react';
import { Head, LOOK, shade, type Mood, type Who } from './heads';
import { C, mix, n1 } from './ink';
import type { P2 } from './space';

/** Hips, neck, then elbow and hand, knee and ankle: `f` the far side, `n` the near side (she looks to the right). `t`: how the head leans. */
export interface Pose { hip: P2; neck: P2; t?: number; fa: [P2, P2]; na: [P2, P2]; fl: [P2, P2]; nl: [P2, P2]; /** Which way each foot points, in degrees: 0 to the right. */ foot?: [number, number] }
export const POSES = {
  stand: { hip: [0, -90], neck: [1, -143], fa: [[21, -115], [19, -90]], na: [[-19, -114], [-14, -89]], fl: [[8, -48], [9, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] },
  /** One hand on the hip, the weight on one leg. */
  wait: { hip: [-2, -90], neck: [0, -143], fa: [[24, -118], [15, -97]], na: [[-18, -114], [-13, -89]], fl: [[11, -49], [14, -8]], nl: [[-5, -48], [-5, -7]], foot: [0, 2] },
  walk: { hip: [0, -89], neck: [4, -142], fa: [[-2, -114], [-24, -101]], na: [[4, -111], [25, -106]], fl: [[-4, -48], [-28, -16]], nl: [[15, -50], [22, -8]], foot: [50, -5] },
  /** Both arms forward: a box, a tray, a lamp. */
  carry: { hip: [0, -90], neck: [2, -143], fa: [[20, -112], [35, -102]], na: [[-10, -111], [16, -101]], fl: [[9, -48], [12, -8]], nl: [[-7, -48], [-8, -7]], foot: [0, 2] },
  /** One hand up, in front: she shows, she reads a notice. */
  point: { hip: [0, -90], neck: [2, -143], t: -4, fa: [[27, -128], [45, -146]], na: [[-19, -114], [-14, -89]], fl: [[8, -48], [9, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] },
  /** The phone at the ear. */
  phone: { hip: [0, -90], neck: [1, -143], t: 3, fa: [[22, -114], [12, -101]], na: [[-21, -119], [-9, -146]], fl: [[8, -48], [10, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] },
  sit: { hip: [0, -48], neck: [4, -101], fa: [[22, -74], [42, -72]], na: [[-10, -70], [18, -69]], fl: [[42, -49], [44, -8]], nl: [[38, -47], [34, -7]], foot: [0, 2] },
  /** Behind a desk: leaning on it. */
  lean: { hip: [-3, -89], neck: [9, -139], fa: [[31, -113], [38, -92]], na: [[-6, -110], [8, -91]], fl: [[7, -48], [8, -8]], nl: [[-9, -48], [-10, -7]], foot: [0, 2] },
  /** At a desk, the hands on the keys. */
  type: { hip: [0, -48], neck: [7, -100], t: 3, fa: [[27, -78], [47, -78]], na: [[-3, -72], [36, -78]], fl: [[42, -49], [44, -8]], nl: [[38, -47], [34, -7]], foot: [0, 2] },
  /** At a table, leaning back, the arms folded. */
  listen: { hip: [4, -48], neck: [-5, -101], fa: [[14, -76], [2, -72]], na: [[-15, -76], [16, -80]], fl: [[44, -49], [46, -8]], nl: [[40, -47], [36, -7]], foot: [0, 2] },
  /** At a table, one hand up: a word, please. */
  ask: { hip: [0, -48], neck: [5, -101], t: -5, fa: [[28, -108], [34, -138]], na: [[-6, -72], [28, -77]], fl: [[42, -49], [44, -8]], nl: [[38, -47], [34, -7]], foot: [0, 2] },
  note: { hip: [0, -48], neck: [10, -98], t: 10, fa: [[30, -76], [44, -77]], na: [[2, -71], [38, -78]], fl: [[42, -49], [44, -8]], nl: [[38, -47], [34, -7]], foot: [0, 2] },
  chin: { hip: [0, -48], neck: [9, -100], t: 6, fa: [[28, -77], [20, -78]], na: [[10, -75], [17, -95]], fl: [[42, -49], [44, -8]], nl: [[38, -47], [34, -7]], foot: [0, 2] },
  folded: { hip: [0, -90], neck: [0, -143], fa: [[20, -116], [0, -113]], na: [[-19, -115], [13, -119]], fl: [[9, -48], [11, -8]], nl: [[-7, -48], [-8, -7]], foot: [0, 2] },
  cup: { hip: [0, -90], neck: [1, -143], fa: [[20, -115], [15, -91]], na: [[-15, -113], [13, -121]], fl: [[9, -49], [12, -8]], nl: [[-6, -48], [-6, -7]], foot: [0, 2] },
  read: { hip: [0, -90], neck: [2, -142], t: 9, fa: [[21, -114], [30, -120]], na: [[-12, -112], [15, -118]], fl: [[8, -48], [9, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] },
  think: { hip: [0, -90], neck: [2, -142], t: 5, fa: [[17, -114], [-2, -113]], na: [[-7, -109], [13, -134]], fl: [[9, -48], [12, -8]], nl: [[-7, -48], [-8, -7]], foot: [0, 2] },
  shrug: { hip: [0, -90], neck: [1, -142], t: 5, fa: [[23, -116], [42, -127]], na: [[-22, -114], [-39, -127]], fl: [[9, -48], [11, -8]], nl: [[-7, -48], [-8, -7]], foot: [0, 2] },
  wave: { hip: [0, -90], neck: [1, -143], t: -3, fa: [[31, -138], [36, -167]], na: [[-19, -114], [-14, -89]], fl: [[8, -48], [9, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] },
  toast: { hip: [0, -90], neck: [1, -143], t: -4, fa: [[28, -124], [40, -150]], na: [[-19, -114], [-14, -89]], fl: [[8, -48], [9, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] },
  give: { hip: [0, -90], neck: [4, -142], fa: [[27, -116], [51, -118]], na: [[-10, -112], [15, -112]], fl: [[9, -48], [12, -8]], nl: [[-7, -48], [-8, -7]], foot: [0, 2] },
  speak: { hip: [0, -90], neck: [1, -143], t: -4, fa: [[24, -118], [42, -132]], na: [[-13, -112], [14, -116]], fl: [[8, -48], [9, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] },
  run: { hip: [0, -90], neck: [14, -139], t: 4, fa: [[2, -112], [-18, -104]], na: [[22, -108], [42, -120]], fl: [[-6, -50], [-36, -40]], nl: [[24, -58], [22, -14]], foot: [80, -8] },
  push: { hip: [-6, -88], neck: [8, -138], fa: [[31, -114], [46, -102]], na: [[4, -108], [32, -100]], fl: [[8, -50], [16, -9]], nl: [[-14, -48], [-28, -12]], foot: [0, 28] },
  kneel: { hip: [-6, -44], neck: [12, -92], t: 10, fa: [[34, -68], [46, -46]], na: [[8, -60], [30, -38]], fl: [[26, -46], [24, -8]], nl: [[8, -10], [-26, -7]], foot: [0, 50] },
  blow: { hip: [0, -90], neck: [2, -143], t: 6, fa: [[27, -126], [40, -138]], na: [[-4, -118], [22, -141]], fl: [[14, -49], [22, -8]], nl: [[-9, -48], [-14, -7]], foot: [0, 2] },
  /** Both arms along the body, looking at the floor. */
  sorry: { hip: [0, -90], neck: [4, -140], t: 14, fa: [[16, -113], [14, -88]], na: [[-14, -112], [-8, -87]], fl: [[7, -48], [8, -8]], nl: [[-6, -48], [-6, -7]], foot: [0, 2] },
  up: { hip: [0, -92], neck: [2, -145], t: -14, fa: [[24, -160], [30, -188]], na: [[-10, -160], [8, -186]], fl: [[8, -49], [9, -10]], nl: [[-7, -49], [-7, -9]], foot: [0, 2] },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;
/** The poses of people on a chair. */
export const SEATED = new Set<string>(['sit', 'type', 'listen', 'ask', 'note', 'chin']);

/** The side of a cloth that has no light: the same colour, deeper, never a grey. */
const DEEP: Record<string, string> = { [C.coral]: C.coralD, [C.white]: '#d3ddd2', [C.cream]: '#cdbd9d', [C.cel]: '#74ab94', [C.cel1]: '#9fc8b6', [C.wood]: C.woodD, [C.woodD]: '#774c2e', [C.deep]: '#417c69', [C.dusk]: '#23503f', [C.night]: '#37706b', [C.ink2]: '#16372f', [C.ink]: '#0b1f1b' };
const dark = (f: string) => DEEP[f] ?? mix(f, C.ink, 0.26);

/* ── The pieces ───────────────────────────────────────────────────────────── */

const unit = ([x, y]: P2, [u, v]: P2): P2 => { const l = Math.hypot(u - x, v - y) || 1; return [(u - x) / l, (v - y) / l]; };
/** One piece of a limb, `a` wide at one end and `b` at the other, round at both. */
function rod(p: P2, q: P2, a: number, b: number, flat?: boolean) {
  const [dx, dy] = unit(p, q), s = ([x, y]: P2, w: number) => `${n1(x - dy * w)} ${n1(y + dx * w)}`;
  return `M${s(p, a)}L${s(q, b)}${flat ? 'L' : `A${b} ${b} 0 0 0 `}${s(q, -b)}L${s(p, -a)}A${a} ${a} 0 0 0 ${s(p, a)}Z`;
}
const shift = (p: P2, by: P2): P2 => [p[0] + by[0], p[1] + by[1]];
/** An arm or a leg in cloth: its two pieces, and the side that has no light (the left one). */
function Limb({ j, w, f, dark, flat = true }: { j: [P2, P2, P2]; w: [number, number, number]; f: string; dark: string; flat?: boolean }) {
  const o: P2 = [-w[1] * 0.5, w[1] * 0.16], [a, b, c] = j.map(p => shift(p, o)) as [P2, P2, P2], h = w.map(x => x * 0.5) as [number, number, number];
  return <><path d={rod(j[0], j[1], w[0], w[1]) + rod(j[1], j[2], w[1], w[2], flat)} fill={f} /><path d={rod(a, b, h[0], h[1]) + rod(b, c, h[1], h[2], flat)} fill={dark} /></>;
}
const turn = (p: P2, q: P2) => (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
/** A hand at the end of the forearm `from` → `at`: the palm, the fingers together, the thumb. */
export function Hand({ from, at, skin, flip, s = 1 }: { from: P2; at: P2; skin: string; flip?: boolean; s?: number }) {
  return <g transform={`translate(${n1(at[0])} ${n1(at[1])}) rotate(${n1(turn(from, at))}) scale(${s} ${flip ? -s : s})`}><path d="M-3 -3.300H3C7 -4.300 13 -4 15.500 -1.800C16.300 .300 13 3.200 9.500 3.600L3 3.500H-3Z" fill={skin} /><path d="M2 -2.500C4 -6.500 7.500 -8.300 9.500 -7.200C10 -5.500 8 -3.800 7 -2Z" fill={skin} /><path d="M9 -1H14.500M8.500 1.200H12.500" stroke={C.ink} strokeWidth=".5" opacity=".35" /></g>;
}
function Shoe({ at, a = 0, f }: { at: P2; a?: number; f: string }) {
  return <g transform={`translate(${n1(at[0])} ${n1(at[1])}) rotate(${a})`}><path d="M-5.500 -3H5.500L7 1.500C12 2.500 17 3.500 18.500 7.500H-6.500C-7.500 4 -6.500 0 -5.500 -3Z" fill={f} /><path d="M-6.600 6H18.300L18.500 8H-6.500Z" fill={C.cream} /></g>;
}

/* ── What each of them wears ──────────────────────────────────────────────── */

/** `arm`, `leg`: the cloth of the limbs; `body`: the clothes on the trunk, drawn with the hips at 0 0 and the neck at 0 -53. */
interface Wear { arm: string; leg: string; shoe: string; body: ReactNode; over?: ReactNode; bare?: boolean; skirt?: ReactNode; w?: number }
const side = (d: string, o = 0.24) => <path d={d} fill={C.ink} opacity={o} />;
const TRUNK = 'M-9 -53C-16 -51 -20 -48 -21 -42L-16 -18L-17 4H16L15 -18L20 -42C19 -48 15 -51 9 -53Z', TRUNK_D = 'M-9 -53C-16 -51 -20 -48 -21 -42L-16 -18L-17 4H-6L-8 -20Z';
const trunk = (f: string, more?: ReactNode) => <><path d={TRUNK} fill={f} />{more}{side(TRUNK_D)}</>;
export const WEAR: Record<string, Wear> = {
  priya: { arm: C.coral, leg: C.ink, shoe: C.woodD, body: <><path d="M-10 -54C-17 -52 -21 -48 -22 -41L-17 -16L-24 38H22L16 -16L21 -41C20 -48 16 -52 10 -54Z" fill={C.coral} /><path d="M-5 -53L1 -20L8 -53Z" fill={C.white} /><path d="M-10 -55L0 -21L-6 -20L-17 -46ZM10 -55L2 -21L9 -20L18 -46Z" fill={C.coralL} /><path d="M-10 -54C-17 -52 -21 -48 -22 -41L-17 -16L-24 38H-8L-6 -20Z" fill={C.coralD} /><path d="M1 -20L4 38" stroke={C.coralD} strokeWidth="1.200" /><path d="M-18 -17L16 -17L16.500 -12L-18.500 -12Z" fill={C.coralD} /></> },
  /** In the office: the coat is on its hook. */
  priyaIn: { arm: C.white, leg: C.deep, shoe: C.woodD, body: trunk(C.white, <path d="M-12 -52C-6 -46 6 -46 12 -52L13 -44C5 -38 -6 -38 -14 -44Z" fill={C.coral} />) },
  odette: { arm: C.deep, leg: '#74472f', shoe: C.ink, w: 1.12, bare: true, body: <><path d="M-9 -53C-17 -51 -23 -47 -24 -40L-20 -16L-23 44H21L19 -16L23 -40C21 -47 16 -51 9 -53Z" fill={C.deep} /><g fill={C.lampL}><path d="M-10 -36l3 -3l3 3l-3 3zM4 -28l3 -3l3 3l-3 3zM-12 -10l3 -3l3 3l-3 3zM6 -2l3 -3l3 3l-3 3zM-8 16l3 -3l3 3l-3 3zM9 24l3 -3l3 3l-3 3zM10 -44l3 -3l3 3l-3 3z" /></g>{side('M-9 -53C-17 -51 -23 -47 -24 -40L-20 -16L-23 44H-9L-9 -16Z')}<path d="M-9 -54Q0 -42 9 -54L11 -51Q0 -38 -11 -51Z" fill={C.white} /></> },
  helene: { arm: C.cel, leg: C.ink, shoe: C.ink, body: <><path d="M-10 -53C-16 -51 -20 -48 -20.500 -42L-15 -18L-18 14H17L14 -18L19.500 -42C19 -48 15 -51 10 -53Z" fill={C.cel} /><path d="M-6 -56H7L6 -50L1 -14L-5 -50Z" fill={C.ink} /><path d="M-8 -54L-1 -14L-6 -13L-15 -46ZM9 -54L3 -14L8 -13L16 -46Z" fill={C.cel1} />{side('M-10 -53C-16 -51 -20 -48 -20.500 -42L-15 -18L-18 14H-5L-6 -18Z')}</> },
  solene: { arm: C.cream, leg: C.dusk, shoe: C.white, body: <><path d={TRUNK} fill={C.white} /><path d="M-19 -40H19M-18 -34H17M-17 -28H16M-16 -22H15M-16 -16H15M-16 -10H15M-17 -4H16" stroke={C.ink2} strokeWidth="2" /><path d="M-9 -53C-16 -51 -20 -48 -21 -42L-17 -18L-19 12H-7L-6 -40ZM9 -53C15 -51 19 -48 20 -42L16 -18L18 12H7L6 -40Z" fill={C.cream} />{side('M-9 -53C-16 -51 -20 -48 -21 -42L-17 -18L-19 12H-10L-11 -30Z', 0.18)}</> },
  karim: { arm: C.dusk, leg: C.woodD, shoe: C.ink, w: 1.1, body: <><path d="M-10 -53C-19 -51 -23 -47 -24 -40L-19 -14L-19 6H18L18 -14L23 -40C22 -47 17 -51 10 -53Z" fill={C.dusk} /><path d="M-8 -54L1 -43L9 -54L14 -50L6 -40L1 -44L-5 -39L-13 -50Z" fill={C.deep} /><path d="M1 -42V6" stroke={C.ink2} strokeWidth="1.200" /><path d="M6 -34H15V-25H6Z" fill={C.ink2} />{side('M-10 -53C-19 -51 -23 -47 -24 -40L-19 -14L-19 6H-7L-9 -18Z')}</> },
  theo: { arm: C.cel1, leg: C.night, shoe: C.white, body: <><path d="M-9 -53C-17 -51 -21 -47 -22 -40L-18 -14L-18 8H17L16 -14L21 -40C20 -47 16 -51 9 -53Z" fill={C.cel1} /><path d="M-10 -54C-4 -45 5 -45 10 -54L13 -47C6 -37 -5 -37 -13 -47Z" fill={C.cel} /><path d="M-10 -10H10L13 4H-12Z" fill={C.cel} /><path d="M-3 -42V-29M4 -42V-30" stroke={C.white} strokeWidth="1.400" />{side('M-9 -53C-17 -51 -21 -47 -22 -40L-18 -14L-18 8H-8L-9 -18Z', 0.18)}</> },
  vasseur: { arm: C.ink2, leg: C.ink2, shoe: C.woodD, w: 1.15, body: <><path d="M-10 -53C-19 -51 -23 -47 -24 -40L-20 -14L-21 12H21L20 -14L23 -40C22 -47 17 -51 10 -53Z" fill={C.ink2} /><path d="M-7 -54L1 -18L9 -54Z" fill={C.white} /><path d="M-1 -48H4L5 -24L1 -19L-2 -24Z" fill={C.deep} /><path d="M-10 -54L0 -17L-7 -16L-16 -45ZM10 -54L3 -17L9 -16L17 -45Z" fill={C.dusk} />{side('M-10 -53C-19 -51 -23 -47 -24 -40L-20 -14L-21 12H-8L-8 -18Z')}</> },
  echarpe: { arm: C.ink2, leg: C.wood, shoe: C.ink, body: <>{trunk(C.ink2)}<path d="M-11 -56C-4 -49 5 -49 11 -56L13 -48C5 -41 -5 -41 -13 -48Z" fill={C.white} /><path d="M5 -46H12L13 -20H6Z" fill={C.white} /><path d="M6 -38H12.500M6 -31H12.800M6 -24H13M-6 -53L-8 -45M3 -52L3 -44" stroke={C.deep} strokeWidth="3" /></> },
  casque: { arm: C.cream, leg: C.ink, shoe: C.white, body: trunk(C.cream) },
  daniel: { arm: C.lamp, leg: C.ink2, shoe: C.white, body: <><path d={TRUNK} fill={C.lampL} /><path d="M-9 -54L1 -42L9 -54L14 -49L6 -38L1 -43L-5 -37L-14 -48Z" fill={C.white} /><path d="M1 -42V4" stroke={C.woodD} strokeWidth="1" />{side(TRUNK_D, 0.14)}</> },
  meera: { arm: C.night, leg: C.ink, shoe: C.woodD, body: <>{trunk(C.night)}<path d="M-12 -56C-4 -49 5 -49 12 -56L13 -46C5 -40 -5 -40 -13 -46Z" fill={C.lamp} /></> },
  lin: { arm: C.coralL, leg: C.cream, shoe: C.woodD, body: trunk(C.coralL) },
  bruno: { arm: C.wood, leg: C.ink2, shoe: C.ink, w: 1.18, body: <>{trunk(C.white)}<path d="M-9 -53C-16 -51 -20 -48 -21 -42L-17 -18L-18 6H-7L-6 -40ZM9 -53C15 -51 19 -48 20 -42L16 -18L17 6H7L6 -40Z" fill={C.wood} />{side(TRUNK_D)}</> },
  awa: { arm: C.white, leg: C.deep, shoe: C.woodD, body: <>{trunk(C.white)}<path d="M-9 -53L-6 -52L-3 4H-10L-12 -20ZM9 -53L6 -52L5 4H11L11 -20Z" fill={C.deep} /></> },
  luc: { arm: C.lamp, leg: C.night, shoe: C.ink, w: 1.1, body: trunk(C.lamp) },
  agnes: { arm: C.coral, leg: C.dusk, shoe: C.ink, body: trunk(C.coral) },
  /** The workshop: a leather apron. */
  forge: { arm: C.dusk, leg: C.woodD, shoe: C.ink, w: 1.1, body: <><path d="M-10 -53C-19 -51 -23 -47 -24 -40L-19 -14L-19 6H18L18 -14L23 -40C22 -47 17 -51 10 -53Z" fill={C.dusk} /><path d="M-9 -40H11L15 -14L18 40H-17L-15 -14Z" fill={C.wood} /><path d="M-9 -40H-2L-5 -14L-6 40H-17L-15 -14Z" fill={C.woodD} /><path d="M-9 -40L-7 -53M11 -40L8 -53" stroke={C.woodD} strokeWidth="2.200" /><path d="M3 -10H13V0H4Z" fill={C.woodD} /></> },
  a: { arm: C.deep, leg: C.ink, shoe: C.white, body: trunk(C.deep) },
  b: { arm: C.wood, leg: C.ink2, shoe: C.ink, body: trunk(C.wood) },
  c: { arm: C.white, leg: C.woodD, shoe: C.ink, body: trunk(C.white) },
};

export interface FigureProps { who: Who; wear?: string; pose: PoseName | Pose; mood?: Mood; look?: number; x?: number; y?: number; s?: number; flip?: boolean; /** What is in the hands: drawn in front of the trunk, behind the near arm. */ hold?: ReactNode; /** No legs: somebody behind a table. */ half?: boolean; front?: ReactNode; bare?: boolean }
export function Figure({ who, wear = who, pose, mood, look, x = 0, y = 0, s = 1, flip, hold, half, front, bare }: FigureProps) {
  const seated = typeof pose === 'string' && SEATED.has(pose);
  const p: Pose = typeof pose === 'string' ? POSES[pose] : pose, c = WEAR[wear], w = c.w ?? 1, skin = LOOK[who].skin, sh = shade(skin);
  const lean = Math.atan2(p.neck[0] - p.hip[0], p.hip[1] - p.neck[1]), deg = n1((lean * 180) / Math.PI);
  const from = (u: number, v: number): P2 => [p.neck[0] + Math.cos(lean) * u - Math.sin(lean) * v, p.neck[1] + Math.sin(lean) * u + Math.cos(lean) * v];
  const fs = from(15.500 * w, 8.500), ns = from(-15.500 * w, 8.500), fh = shift(p.hip, [6.500, 0]), nh = shift(p.hip, [-6, 0]);
  const arm: [number, number, number] = [6.600 * w, 5.400 * w, 4.200], leg: [number, number, number] = [9.600 * w, 7.200, 5.400];
  const thigh = c.bare ? [8, 6, 4.200] as [number, number, number] : leg, cloth = c.bare ? skin : c.leg;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${flip ? -s : s} ${s})`}>
      <Hand from={p.fa[0]} at={p.fa[1]} skin={sh} s={0.88} flip /><Limb j={[fs, p.fa[0], p.fa[1]]} w={arm} f={dark(c.arm)} dark={mix(dark(c.arm), C.ink, 0.2)} />
      {!half && <><Shoe at={p.fl[1]} a={p.foot?.[0]} f={mix(c.shoe, C.ink, 0.3)} /><path d={rod(fh, p.fl[0], thigh[0], thigh[1]) + rod(p.fl[0], p.fl[1], thigh[1], thigh[2], true)} fill={c.bare ? sh : dark(cloth)} />
        <Shoe at={p.nl[1]} a={p.foot?.[1]} f={c.shoe} /><Limb j={[nh, p.nl[0], p.nl[1]]} w={thigh} f={cloth} dark={c.bare ? sh : dark(cloth)} /></>}
      <g transform={`translate(${p.hip[0]} ${p.hip[1]}) rotate(${deg}) scale(${w} ${n1((Math.hypot(p.neck[0] - p.hip[0], p.neck[1] - p.hip[1]) / 53) * 100) / 100})`}>{seated && <clipPath id="bu-seat"><path d="M-60 -90H60V7H-60Z" /></clipPath>}<g clipPath={seated ? 'url(#bu-seat)' : undefined}>{c.body}</g></g>
      {hold}
      <g transform={`translate(${n1(p.neck[0] + 1)} ${n1(p.neck[1] - 14.500)}) rotate(${deg + (p.t ?? 0)}) scale(.54)`}><Head who={who} mood={mood} look={look} bare={bare} /></g>
      {front}
      {pose === 'phone' && <path transform={`translate(${p.na[1][0] + 7} ${p.na[1][1] - 9}) rotate(14)`} d="M-3.500 -9H3.500V9H-3.500Z" fill={C.ink} />}
      <Hand from={p.na[0]} at={p.na[1]} skin={skin} s={0.9} /><Limb j={[ns, p.na[0], p.na[1]]} w={arm} f={c.arm} dark={dark(c.arm)} />
    </g>
  );
}
