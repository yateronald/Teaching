// The people of the book: all drawn by the same hand. Arms and legs go where they are told
// (`lh`, `rh`: where the hands are; `lf`, `rf`: where the feet are), so that every drawing can
// have its own posture. `0 0` is the seat of the trousers; the feet are at 66, the top of the head at -114.
import type { ReactNode } from 'react';
import { At, Dot, F, L, O, S, T, ink } from './ink';

export type Mood = 'calm' | 'smile' | 'laugh' | 'sad' | 'angry' | 'oh' | 'sly' | 'sleep' | 'sick' | 'sulk' | 'shout' | 'worry' | 'proud';
export type Hair = 'short' | 'bob' | 'bun' | 'afro' | 'long' | 'bald' | 'tail' | 'curls' | 'side' | 'wrap' | 'scarf' | 'spiky' | 'cap' | 'none';
export interface Look { /** The skin: s1 to s4, or an ink. */ s: string; h: Hair; hc: string; top: string; bot: string; shoe: string; wear?: 'dress' | 'coat' | 'suit' | 'shirt' | 'apron'; pat?: 'stripes' | 'dots'; beard?: 'full' | 'mous'; glasses?: true; old?: true; big?: true; wrap?: string }
/** The same few people come back all through the book. */
export const CAST = {
  lea: { s: 's1', h: 'bob', hc: 'k', top: 'a', bot: 'k', shoe: 'k', wear: 'dress' },
  hugo: { s: 's1', h: 'spiky', hc: 'b', top: 'p', bot: 'k', shoe: 'a', pat: 'stripes' },
  omar: { s: 's3', h: 'short', hc: 'k', top: 'a', bot: 'k', shoe: 'p', beard: 'full' },
  awa: { s: 's4', h: 'wrap', hc: 'k', wrap: 'b', top: 'a', bot: 'a', shoe: 'k', wear: 'dress', pat: 'dots' },
  mamie: { s: 's1', h: 'bun', hc: 'p', top: 'b', bot: 'b', shoe: 'k', wear: 'dress', glasses: true, old: true },
  papi: { s: 's2', h: 'bald', hc: 'p', top: 'b', bot: 'k', shoe: 'k', beard: 'mous', old: true, big: true },
  zoe: { s: 's4', h: 'afro', hc: 'k', top: 'b', bot: 'a', shoe: 'p' },
  marc: { s: 's1', h: 'side', hc: 'k', top: 'k', bot: 'k', shoe: 'k', wear: 'suit' },
  ines: { s: 's2', h: 'long', hc: 'k', top: 'b', bot: 'a', shoe: 'k' },
  tom: { s: 's2', h: 'curls', hc: 'k', top: 'b', bot: 'a', shoe: 'k' },
  lin: { s: 's1', h: 'tail', hc: 'k', top: 'p', bot: 'a', shoe: 'k', pat: 'dots' },
  nora: { s: 's3', h: 'scarf', hc: 'k', wrap: 'a', top: 'b', bot: 'k', shoe: 'k', wear: 'coat' },
  chef: { s: 's3', h: 'none', hc: 'k', top: 'p', bot: 'k', shoe: 'k', wear: 'apron', beard: 'mous', big: true },
} satisfies Record<string, Look>;
export type Who = keyof typeof CAST;

type P2 = [number, number];
/** The elbow, or the knee, between two points. `bend`: 1 to the left when the limb hangs, -1 to the right. */
function joint(a: P2, b: P2, l1: number, l2: number, bend: number): P2 {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
  if (d >= l1 + l2) return [a[0] + (dx * l1) / (l1 + l2), a[1] + (dy * l1) / (l1 + l2)];
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)) * bend;
  return [a[0] + ux * k - uy * h, a[1] + uy * k + ux * h];
}
const n = (x: number) => +x.toFixed(1);
const mid = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const bent = (a: P2, k: P2, b: P2) => { const p = mid(a, k, 0.62), q = mid(k, b, 0.38); return `M${n(a[0])} ${n(a[1])}L${n(p[0])} ${n(p[1])}Q${n(k[0])} ${n(k[1])} ${n(q[0])} ${n(q[1])}L${n(b[0])} ${n(b[1])}`; };

/** A hand at the end of an arm: it points down, the thumb on the left. */
export type Grip = 'fist' | 'open' | 'point' | 'flat';
const HANDS: Record<Grip, string> = {
  fist: 'M-6.5 -3Q-9.5 7 -3 10.5Q5 12.5 7.5 5Q8 0 6 -3Z',
  flat: 'M-6 -3Q-11 1 -9.5 6L-6 5.5Q-6 13 -2 16Q4 17 6.5 11Q7.5 4 6 -3Z',
  open: 'M-5.5 -3Q-13 1 -13 6Q-11.5 9.5 -8.5 6L-6 4.5L-6.5 14Q-5 18 -2.6 14.5L-1.4 9L-.4 17Q2 20.5 3.6 16.5L3.4 8.5L6.2 14Q9 16.6 9.4 12.5L6 -3Z',
  point: 'M-6 -3Q-9.5 4 -5.5 9L-3.4 8.5L-3 19Q-.6 22.5 1.6 19L1.8 9.5Q8 9 7.4 3L6 -3Z',
};
const Hand = ({ at, turn, grip, f, flip }: { at: P2; turn: number; grip: Grip; f: string; flip?: boolean }) => (
  <At x={n(at[0])} y={n(at[1])} r={n(turn)} flip={flip}><S d={HANDS[grip]} f={f} w={2.6} o={0} />{grip === 'fist' && <L d="M-3.5 4.5Q0 7 3 4.5" w={2} />}</At>
);

/* ── The head ─────────────────────────────────────────────────────────────── */

const SKULL = 'M-21.5 -6C-22 -23 -11 -29 0 -29C12 -29 22 -22 21.5 -5C21 13 13 25 0 25C-13 25 -21 12 -21.5 -6Z';
function HairBack({ h, c, wrap }: { h: Hair; c: string; wrap: string }) {
  switch (h) {
    case 'bob': return <S d="M-25 13Q-31 -34 0 -35Q31 -34 25 13Q18 19 11 13L-11 13Q-18 19 -25 13Z" f={c} o={0} />;
    case 'long': return <S d="M-22 -14Q-31 20 -28 45Q-18 52 -10 45L10 45Q18 52 28 45Q31 20 22 -14Z" f={c} o={0} />;
    case 'afro': return <S d="M-23 12Q-38 8 -34 -8Q-42 -22 -28 -30Q-26 -45 -10 -42Q0 -52 12 -43Q28 -44 29 -29Q42 -22 34 -8Q38 8 23 12Z" f={c} o={0} />;
    case 'bun': return <O y={-37} r={10} f={c} />;
    case 'tail': return <S d="M12 -26Q38 -36 40 -12Q41 6 31 16Q30 -4 14 -14Z" f={c} o={0} />;
    case 'wrap': return <S d="M-6 -30Q-10 -52 10 -48Q24 -58 26 -44Q24 -32 8 -28Z" f={wrap} />;
    case 'scarf': return <S d="M-25 -8Q-27 -36 0 -36Q27 -36 25 -8Q28 20 24 36Q0 48 -24 36Q-28 20 -25 -8Z" f={wrap} />;
    default: return null;
  }
}
function HairFront({ h, c, wrap, t }: { h: Hair; c: string; wrap: string; t: number }) {
  switch (h) {
    case 'short': return <S d="M-22.5 -2Q-28 -33 2 -35Q28 -33 22.5 -2L19 -4Q20 -14 13 -18Q-4 -14 -17 -18Q-20 -12 -19 -4Z" f={c} o={0} w={2.4} />;
    case 'side': return <S d="M-22 -3Q-28 -31 -4 -35Q28 -37 22.5 -3L19 -5Q19 -14 14 -17Q-2 -16 -12 -26Q-13 -16 -19 -12Z" f={c} o={0} w={2.4} />;
    case 'spiky': return <S d="M-22 -4L-27 -14L-21 -17L-24 -29L-12 -27L-9 -39L1 -30L10 -39L13 -28L25 -28L20 -17L27 -12L21.5 -3L17 -14L9 -17L4 -13L-4 -18L-10 -13L-17 -16Z" f={c} />;
    case 'curls': return <S d="M-21 -2Q-30 -4 -27 -13Q-32 -23 -22 -27Q-20 -38 -9 -34Q-1 -42 8 -35Q20 -38 22 -27Q32 -23 27 -13Q30 -4 21 -2Q21 -10 15 -12Q12 -19 5 -15Q-1 -20 -6 -15Q-13 -18 -15 -11Q-21 -10 -21 -2Z" f={c} o={0} w={2.4} />;
    case 'bob': return <S d="M-22 2Q-27 -33 0 -33.5Q27 -33 22 2Q20 -6 19 -11L-19 -11Q-20 -6 -22 2Z" f={c} o={0} w={2.4} />;
    case 'long': return <S d="M-22 0Q-27 -33 0 -34Q27 -33 22 0Q19 -17 2 -25Q-18 -16 -22 0Z" f={c} o={0} w={2.4} />;
    case 'afro': return <S d="M-21.5 -4Q-24 -30 0 -31Q24 -30 21.5 -4Q18 -18 0 -18Q-18 -18 -21.5 -4Z" f={c} o={0} w={2.4} />;
    case 'bun': return <S d="M-22 -3Q-26 -31 0 -32Q26 -31 22 -3Q17 -20 0 -21Q-17 -20 -22 -3Z" f={c} />;
    case 'tail': return <S d="M-22 -2Q-27 -32 0 -33Q27 -32 22 -4Q18 -19 5 -21Q-14 -18 -22 -2Z" f={c} o={0} w={2.4} />;
    case 'bald': return <><S d="M-21 -4Q-29 -2 -27 8Q-24 13 -20 9Z" f={c} /><S d="M21 -4Q29 -2 27 8Q24 13 20 9Z" f={c} /></>;
    case 'wrap': return <><S d="M-22.5 -7Q-26 -37 0 -37Q26 -37 22.5 -7Q0 -21 -22.5 -7Z" f={wrap} /><L d="M-20 -17Q0 -33 21 -19M-12 -31Q6 -36 17 -28" w={2} /></>;
    case 'scarf': return <S d="M-22 -4Q-22 -29 0 -29Q22 -29 22 -4Q22 16 10 25Q24 24 27 14Q32 -36 0 -38Q-32 -36 -27 14Q-24 24 -10 25Q-22 16 -22 -4Z" f={wrap} />;
    case 'cap': return <><S d="M-23 -9Q-25 -36 0 -36Q25 -36 23 -10Q0 -17 -23 -9Z" f={wrap} /><S d={t < 0 ? 'M10 -14Q-14 -18 -36 -7Q-34 -13 -24 -18Q-6 -23 10 -14Z' : 'M-10 -14Q14 -18 36 -7Q34 -13 24 -18Q6 -23 -10 -14Z'} f={wrap} /></>;
    default: return null;
  }
}

/** A head, its middle at 0 0. `t`: looks to one side, -1 to 1. `up`: the eyes look up (or down). */
export function Head({ look, mood = 'calm', t = 0.6, up = 0, hat, on, front }: { look: Look; mood?: Mood; t?: number; up?: number; hat?: ReactNode; on?: ReactNode; /** Without what is behind it. */ front?: boolean }) {
  const { s, h, hc, beard, old, glasses } = look, m = t * 6.8, wrap = look.wrap ?? 'a', white = hc === 'p';
  const shut = mood === 'sleep' || mood === 'laugh' || mood === 'proud';
  const lid = mood === 'sly' || mood === 'sulk';
  const brow = h === 'bald' || white ? 'k' : 'k';
  const eye = (x: number) => (shut
    ? <L key={x} d={mood === 'laugh' ? `M${n(x - 4)} -3q4 -5.5 8 0` : `M${n(x - 4)} -5q4 4.5 8 0`} w={2.6} />
    : mood === 'oh' ? <g key={x}><O x={x} y={-5} r={5} w={2.2} /><Dot x={n(x + t * 1.6)} y={-5 + up} r={2.1} /></g>
      : mood === 'sick' ? <L key={x} d={`M${n(x - 3.4)} -8l6.8 5.6m0 -5.6l-6.8 5.6`} w={2.4} />
        : <g key={x}><Dot x={x} y={-5 + up} r={2.9} />{lid && <L d={`M${n(x - 5)} -8.5h10`} w={2.6} />}</g>);
  const brows = { calm: ['q4 -3 8 -1', 'q4 -2 8 1'], smile: ['q4 -4 8 -1', 'q4 -3 8 1'], laugh: ['q4 -4 8 -1', 'q4 -3 8 1'], sad: ['q5 -2 8 -6', 'q3 4 8 6'], worry: ['q5 -1 8 -5', 'q3 4 8 5'], angry: ['l9 5', 'l9 -5'], shout: ['l9 5', 'l9 -5'], oh: ['q4 -5 8 -2', 'q4 -3 8 2'], sly: ['q4 -1 8 1', 'q4 -7 9 -4'], sulk: ['l9 3', 'l9 -3'], sick: ['q5 -1 8 -4', 'q3 3 8 4'], sleep: ['q4 -2 8 0', 'q4 -2 8 0'], proud: ['q4 -4 8 -2', 'q4 -2 8 2'] }[mood];
  const high = mood === 'oh' ? -15 : mood === 'angry' || mood === 'shout' || mood === 'sulk' ? -15 : mood === 'sad' || mood === 'worry' || mood === 'sick' ? -11 : -13;
  const mx = m * 0.9, e = t < 0 ? -1 : 1, nx = m * 1.2;
  const nose = `M${n(nx)} -3Q${n(nx + e * 10)} -1 ${n(nx + e * 9.5)} 4.5Q${n(nx + e * 8)} 9 ${n(nx - e * 1)} 7.6`;
  return (
    <g>
      {!front && <HairBack h={h} c={hc} wrap={wrap} />}
      {h !== 'scarf' && h !== 'bob' && <><O x={-21 - m * 0.25} y={0} r={4.4} ry={5.6} f={s} w={2.4} o={0} /><O x={21 - m * 0.25} y={0} r={4.4} ry={5.6} f={s} w={2.4} o={0} /></>}
      <S d={SKULL} f={s} />
      <ellipse cx={n(-13 + (t < 0 ? m * 0.55 : m))} cy="6" rx="5" ry="3.8" fill={ink('c')} opacity=".75" /><ellipse cx={n(13 + (t > 0 ? m * 0.55 : m))} cy="6" rx="4.4" ry="3.8" fill={ink('c')} opacity=".75" />
      {beard === 'full' && <S d="M-21.5 -4Q-18 6 -9 6Q0 3 9 6Q18 6 21.5 -4Q24 24 0 32Q-24 24 -21.5 -4Z" f={hc} o={0} w={2.4} />}
      {[-8.5 + m, 8.5 + m].map(x => eye(n(x)))}
      <L d={`M${n(-13 + m)} ${high}${brows[0]}M${n(5 + m)} ${high + (mood === 'angry' || mood === 'shout' ? 5 : mood === 'sulk' ? 3 : mood === 'sad' || mood === 'worry' ? -5 : mood === 'sick' ? -4 : -1)}${brows[1]}`} w={2.6} l={brow} />
      {glasses && <><O x={n(-9 + m)} y={-5} r={7.6} f="none" w={2.2} /><O x={n(9 + m)} y={-5} r={7.6} f="none" w={2.2} /><L d={`M${n(-1.5 + m)} -6h3M${n(-16.6 + m)} -6L-21 -7M${n(16.6 + m)} -6L21 -7`} w={2.2} /></>}
      {old && <L d={`M${n(-13 + m)} 11q2 3 1 5M${n(14 + m)} 11q-2 3 -1 5`} w={1.6} />}
      {mood === 'shout' ? <S d={`M${n(mx - 8)} 11Q${n(mx)} 6 ${n(mx + 9)} 11Q${n(mx + 9)} 22 ${n(mx)} 22Q${n(mx - 9)} 22 ${n(mx - 8)} 11Z`} f="k" o={0} w={2.4} />
        : mood === 'laugh' ? <><S d={`M${n(mx - 9)} 10.5H${n(mx + 9)}Q${n(mx + 8)} 22 ${n(mx)} 22Q${n(mx - 8)} 22 ${n(mx - 9)} 10.5Z`} f="k" o={0} w={2.4} /><F d={`M${n(mx - 5)} 19Q${n(mx)} 14.5 ${n(mx + 5)} 19Q${n(mx)} 22 ${n(mx - 5)} 19Z`} f="c" /></>
          : mood === 'oh' ? <S d={`M${n(mx - 4)} 15a4 5 0 1 0 8 0a4 5 0 1 0 -8 0Z`} f="k" o={0} w={2} />
            : <L l={beard === 'full' ? s : 'k'} w={2.6} d={`M${n(mx)} 15${{ calm: 'm-5 0q5 2.5 10 -.5', smile: 'm-8 -2q8 8 16 -1', proud: 'm-6 -1q7 5 12 -2', sad: 'm-6 3q6 -6 12 0', worry: 'm-6 2q3 -4 6 0t6 0', angry: 'm-7 2q7 -5 14 0', sly: 'm-7 1q8 4 14 -4', sulk: 'm-5 2q4 -4 9 0', sick: 'm-8 1q4 -5 8 0t8 0', sleep: 'm-3 0q3 2 6 0' }[mood as 'calm']}`} />}
      <path d={nose} fill={ink(s)} /><L d={nose} w={2.6} />
      {beard === 'mous' && <S d={`M${n(mx + 1)} 9Q${n(mx - 8)} 6 ${n(mx - 14)} 14Q${n(mx - 6)} 16 ${n(mx + 1)} 12Q${n(mx + 8)} 16 ${n(mx + 16)} 13Q${n(mx + 9)} 6 ${n(mx + 1)} 9Z`} f={hc} o={0} w={2.2} />}
      <HairFront h={h} c={hc} wrap={wrap} t={t} />
      {hat}{on}
    </g>
  );
}

/* ── The whole person ─────────────────────────────────────────────────────── */

export type Limb = [x: number, y: number, bend?: number];
export interface Pose {
  who: Who | Look; x?: number; y?: number; s?: number; r?: number; flip?: boolean; thin?: number;
  /** Where the hands and the feet are. A foot: where its sole is. */
  lh?: Limb; rh?: Limb; lf?: Limb; rf?: Limb;
  lg?: Grip; rg?: Grip;
  /** The way each shoe points, in degrees; 180: to the left. */
  toe?: [number, number];
  lean?: number; tilt?: number; t?: number; up?: number; mood?: Mood;
  /** These arms go behind the body: « l », « r », « lr ». */
  back?: string;
  /** No legs (behind a table, in a bed). */
  bust?: true; bare?: true | 'top';
  wears?: Partial<Look>; hat?: ReactNode; face?: ReactNode;
  /** Another head: an animal’s. */
  head?: ReactNode;
  /** In the right hand, in the left one, drawn before the arm; on the chest. */
  hold?: ReactNode; holdL?: ReactNode; chest?: ReactNode;
  /** Another shape for the body. */
  body?: string;
}
const spin = ([x, y]: P2, deg: number): P2 => { const a = (deg * Math.PI) / 180; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };

export function Person({ who, x = 0, y = 0, s = 1, r = 0, flip, thin, lh = [-25, 3, 1], rh = [25, 3, -1], lf = [-9, 66, 1], rf = [9, 66, -1], lg = 'fist', rg = 'fist', toe, lean = 0, tilt = 0, t = 0.6, up, mood, back = '', bust, bare, wears, hat, face, head, hold, holdL, chest, body }: Pose) {
  const k: Look = { ...(typeof who === 'string' ? CAST[who] : who), ...wears };
  const dress = k.wear === 'dress', coat = k.wear === 'coat', w = k.big ? 1.22 : 1;
  const arm = (side: -1 | 1, to: Limb, grip: Grip, held?: ReactNode) => {
    const a = spin([side * 15 * w, -48], lean), hand: P2 = [to[0], to[1]], e = joint(a, hand, 26, 27, to[2] ?? (side < 0 ? 1 : -1));
    const turn = (Math.atan2(hand[1] - e[1], hand[0] - e[0]) * 180) / Math.PI - 90, wrist = mid(e, hand, 0.86);
    return <g>{held}<Hand at={wrist} turn={turn} grip={grip} f={k.s} flip={side > 0} />{bare ? <T d={bent(a, e, wrist)} w={12} f={k.s} /> : <T d={bent(a, e, wrist)} w={14} f={k.top} />}</g>;
  };
  const leg = (side: -1 | 1, to: Limb, dir: number) => {
    const a: P2 = [side * 7.5 * w, -2], foot: P2 = [to[0], to[1]], tip = spin([0, -9], dir > 90 || dir < -90 ? dir - 180 : dir), ankle: P2 = [foot[0] + tip[0], foot[1] + tip[1]], j = joint(a, ankle, 30, 29, to[2] ?? (side < 0 ? 1 : -1));
    const left = dir > 90 || dir < -90;
    return <g><T d={bent(a, j, ankle)} w={dress || bare === true ? 11 : 17} f={dress || bare === true ? k.s : k.bot} /><At x={n(foot[0])} y={n(foot[1])} r={left ? dir - 180 : dir} flip={left}><S d="M-8 -11H6Q7 -6 15 -4.5Q20 -3 19 1H-9Q-10 -6 -8 -11Z" f={k.shoe} o={0} w={2.8} /></At></g>;
  };
  const behind = k.h === 'long' && !head, place = `translate(0 -86)${tilt ? ` rotate(${tilt} 0 22)` : ''}`;
  const [d1, d2] = toe ?? (t < -0.2 ? [180, 180] : t > 0.2 ? [0, 0] : [180, 0]);
  const W = 19 * w, B = k.big ? 27 : 17, torso = dress ? `M-18 -50Q-18 -57 -8 -58H8Q18 -57 18 -50L14 -20L27 26Q0 33 -27 26L-14 -20Z` : coat ? `M${-W} -49Q${-W} -57 -8 -58H8Q${W} -57 ${W} -49L23 32Q0 37 -23 32Z` : `M${-W} -49Q${-W} -57 -8 -58H8Q${W} -57 ${W} -49Q${B} -18 ${B - 1} 5Q0 9 ${1 - B} 5Q${-B} -18 ${-W} -49Z`;
  const wide = (yy: number) => (dress ? (yy < -20 ? 18 - (yy + 50) * 0.13 : 14 + (yy + 20) * 0.28) : k.big ? 24 : 17.5);
  return (
    <At x={x} y={y} s={s} r={r} flip={flip} thin={thin}>
      {back.includes('l') && arm(-1, lh, lg, holdL)}{back.includes('r') && arm(1, rh, rg, hold)}
      {!bust && <>{leg(-1, lf, d1)}{leg(1, rf, d2)}</>}
      <g transform={lean ? `rotate(${lean})` : undefined}>
        {behind && <g transform={place}><HairBack h={k.h} c={k.hc} wrap={k.wrap ?? 'a'} /></g>}
        <T d="M0 -70V-52" w={15} f={k.s} />
        <S d={body ?? torso} f={k.top} />
        {k.pat === 'stripes' && <L d={[-44, -34, -24, -14, -4].map(v => `M${n(-wide(v) + 1)} ${v}Q0 ${v + 4} ${n(wide(v) - 1)} ${v}`).join('')} w={3.4} l="a" />}
        {k.pat === 'dots' && [[-8, -42], [6, -36], [-4, -26], [9, -20], [-9, -10], [3, -6], ...(dress ? [[-14, 8], [0, 12], [14, 6], [-6, 20], [10, 20]] : [])].map(([a, b]) => <Dot key={`${a}.${b}`} x={a} y={b} r={2.4} f={k.top === 'p' ? 'a' : 'p'} />)}
        {k.wear === 'suit' && <><F d="M-7 -58L0 -34L7 -58Z" f="p" /><S d="M-2.6 -55H2.6L3.4 -36L0 -31L-3.4 -36Z" f="a" o={0} w={1.6} /><L d="M-8 -58L0 -33L8 -58M0 -33V5" w={2} l="p" /></>}
        {coat && <L d="M0 -57V33M6 -30v.1M6 -14v.1M6 2v.1" w={2.6} />}
        {k.wear === 'apron' && <><S d="M-13 -44H13L17 2Q0 7 -17 2Z" f="p" /><L d="M-13 -44L-8 -57M13 -44L8 -57M-8 -12H8" w={2.2} /></>}
        {!k.wear && k.pat !== 'stripes' && <L d="M-8 -58Q0 -51 8 -58" w={2.4} />}
        {chest}
        <g transform={place}>{head ?? <Head look={k} front={behind} mood={mood} t={t} up={up} hat={hat} on={face} />}</g>
      </g>
      {!back.includes('l') && arm(-1, lh, lg, holdL)}{!back.includes('r') && arm(1, rh, rg, hold)}
    </At>
  );
}
