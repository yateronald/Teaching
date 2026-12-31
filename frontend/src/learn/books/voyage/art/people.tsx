// The people of the book, drawn as on an old travel poster: flat colours, the light on one
// side. A person is a set of choices (skin, hair, clothes) and a pose, given in degrees:
// 0 hangs down, 90 points where the person looks.
import { memo, type ReactNode } from 'react';
import { dark, lit, mix, n, P } from './ink';

export type Hair = 'bun' | 'crop' | 'side' | 'bob' | 'long' | 'curls' | 'bald' | 'waves' | 'pony' | 'braids' | 'veil' | 'wrap' | 'back';
export type Hat = 'panama' | 'cap' | 'tuque' | 'kepi' | 'chechia' | 'straw' | 'crown';
export interface Look {
  skin: string; hair: Hair; ink: string; hat?: Hat; hatInk?: string; beard?: 'full' | 'short' | 'moustache'; glasses?: true; rings?: string; old?: true; lips?: string;
  top: string; under?: string; legs: string; shoes?: string; wear?: 'shirt' | 'jacket' | 'coat' | 'dress' | 'robe' | 'vest' | 'apron'; wide?: number; scarf?: string; trim?: string;
}
const SK = { deep: '#6d4029', brown: '#96603f', tan: '#c78c60', olive: '#dba981', fair: '#f0c6a4', pale: '#f6d6bd' };
/** The shadow on a skin stays warm. */
const shadeOf = (c: string) => (c > '#b' ? mix(c, '#8a3d33', 0.36) : mix(c, '#2a1218', 0.34));
export const WHO = {
  maya: { skin: SK.brown, hair: 'bun', ink: '#22181f', rings: P.sun, lips: '#8b2c33', top: P.orange, under: P.white, legs: P.navy, shoes: P.white, wear: 'jacket' },
  joseph: { skin: SK.tan, hair: 'back', ink: '#f1ede2', beard: 'moustache', old: true, hat: 'panama', hatInk: P.cream, glasses: true, top: P.sea, under: P.cream, legs: P.sand, shoes: P.woodD, wear: 'jacket' },
  agent: { skin: SK.olive, hair: 'side', ink: '#3a2620', lips: '#a53b45', top: P.night, under: P.white, legs: P.night, wear: 'jacket', scarf: P.red },
  douane: { skin: SK.deep, hair: 'crop', ink: '#191214', hat: 'kepi', hatInk: P.night, top: '#7fa3bd', legs: P.night, shoes: P.ink, wear: 'shirt', beard: 'moustache' },
  controleur: { skin: SK.fair, hair: 'crop', ink: '#6a4a33', beard: 'short', hat: 'kepi', hatInk: P.plum, top: P.plum, under: P.white, legs: P.ink, wear: 'jacket' },
  cycliste: { skin: SK.deep, hair: 'crop', ink: '#191214', top: P.sun, legs: P.slate, shoes: P.white, wear: 'shirt' },
  dame: { skin: SK.pale, hair: 'bob', ink: '#b9b3aa', old: true, glasses: true, lips: '#b04250', top: P.plum, under: P.pink, legs: P.slate, wear: 'coat' },
  hotel: { skin: SK.fair, hair: 'pony', ink: '#a8502c', lips: '#b04250', top: P.white, under: P.white, legs: P.navy, wear: 'vest' },
  serveur: { skin: SK.olive, hair: 'back', ink: '#2b1f1e', beard: 'short', top: P.white, under: P.white, legs: P.ink, wear: 'apron', trim: P.ink },
  marchand: { skin: SK.tan, hair: 'crop', ink: '#2a1d1b', beard: 'full', hat: 'chechia', hatInk: P.red, top: P.leaf, legs: P.cream, wear: 'robe', trim: P.cream },
  guide: { skin: SK.brown, hair: 'braids', ink: '#1f1619', lips: '#8b2c33', top: P.green, legs: P.sand, shoes: P.woodD, wear: 'shirt', hat: 'straw', hatInk: P.sand },
  policier: { skin: SK.pale, hair: 'side', ink: '#c99a4e', top: P.navy, under: P.ice, legs: P.night, wear: 'shirt' },
  medecin: { skin: SK.olive, hair: 'waves', ink: '#3b2a28', glasses: true, lips: '#a53b45', top: P.white, under: P.lagoon, legs: P.slate, wear: 'coat' },
  pharmacien: { skin: SK.deep, hair: 'bald', ink: '#d9d5cc', beard: 'short', glasses: true, old: true, top: P.white, under: P.sea, legs: P.slate, wear: 'coat' },
  awa: { skin: SK.deep, hair: 'wrap', ink: '#191214', hat: 'crown', hatInk: P.rose, rings: P.sun, lips: '#7c2530', top: P.rose, legs: P.rose, wear: 'robe', trim: P.sun },
  mame: { skin: SK.deep, hair: 'wrap', ink: '#d9d5cc', hat: 'crown', hatInk: P.violet, old: true, glasses: true, rings: P.sun, lips: '#7c2530', top: P.violet, legs: P.violet, wear: 'robe', trim: P.sun },
  moussa: { skin: SK.deep, hair: 'crop', ink: '#191214', beard: 'short', top: P.lagoon, legs: P.lagoon, wear: 'robe', trim: P.white },
  hina: { skin: SK.tan, hair: 'long', ink: '#231a1d', hat: 'crown', hatInk: P.white, lips: '#a53b45', top: P.red, legs: P.red, wear: 'dress', trim: P.white },
  enfant: { skin: SK.deep, hair: 'crop', ink: '#191214', top: P.sun, legs: P.sea, shoes: P.white, wear: 'shirt' },
  voyageur: { skin: SK.fair, hair: 'crop', ink: '#2f2625', top: P.slate, under: P.white, legs: P.ink, wear: 'coat' },
  touriste: { skin: SK.pale, hair: 'bob', ink: '#8a3b22', lips: '#b04250', top: P.lagoon, legs: P.white, shoes: P.red, wear: 'shirt' },
} satisfies Record<string, Look>;
export type Who = keyof typeof WHO;
export type Mood = 'calm' | 'smile' | 'talk' | 'oh' | 'sad' | 'ill';

/** 36 high, 0 0 at its middle. It looks to the right; `flip` on the person turns it round. */
export const Head = memo(function Head({ l, mood = 'calm' }: { l: Look; mood?: Mood }) {
  const sk = l.skin, sh = shadeOf(sk), c = l.ink, ch = dark(c, c > '#a' ? 0.16 : 0.35), hat = l.hatInk ?? P.cream, veiled = l.hair === 'veil';
  const cap = 'M10.6 -10.5Q9.5 -19.5 -1 -19.8Q-13.8 -19 -13.6 -5Q-13.6 1 -10.6 4.5L-7.6 1L-8 -4.5Q-3 -6.5 -1 -11Q5 -9.4 10.6 -10.5Z';
  return (
    <g>
      {l.hair === 'long' && <path d="M-1 -20Q-16 -19 -15.5 -2Q-16 16 -13 31L-1 30Q-5 14 -4 2Z" fill={ch} />}
      {l.hair === 'braids' && <path d="M-13 -4Q-18 8 -15 28L-10.5 28Q-11.5 10 -8 2ZM-9 2Q-10 12 -8 26L-4 26Q-5 12 -4 4Z" fill={ch} />}
      {l.hair === 'bob' && <path d="M-1 -20Q-16.5 -19 -15.6 0Q-15.6 8 -13.6 13.5Q-7 15.5 -2 12.6L-3 -4Z" fill={ch} />}
      {l.hair === 'pony' && <path d="M-11 -11Q-22 -12 -21.5 3Q-20.5 13 -15.5 17Q-16.5 4 -10 -3Z" fill={ch} />}
      {l.hair === 'bun' && <><circle cx="-8" cy="-22" r="9" fill={ch} /><path d="M-15 -25Q-11 -31 -4 -29Q-2 -24 -6 -18Q-13 -18 -15 -25Z" fill={c} /></>}
      {l.hair === 'curls' && <g fill={ch}>{[[-12, -12, 7], [-14, -3, 6.4], [-12, 6, 5.4], [-4, -18, 7.4], [5, -18, 6]].map(([x, y, r]) => <circle key={x + y} cx={x} cy={y} r={r} />)}</g>}
      <path d="M-8.4 6Q-7.4 16 -9 26H5.4Q3.2 20 3.8 13Z" fill={sh} />
      <path d="M-10 -12Q-2 -18.6 6 -17.2Q11.4 -15.6 11.6 -8L11.8 1.4Q11.6 6.6 10.2 10.4Q8.2 16.2 4 16.6Q-1.6 16 -5.4 12.4Q-9.6 8.6 -10.2 2Z" fill={sk} />
      <path d="M-10 -12L-5 -14Q-3.4 -4 -4 2Q-3.4 9.6 3 16.6Q-1.6 16 -5.4 12.4Q-9.6 8.6 -10.2 2Z" fill={sh} />
      {(mood === 'smile' || mood === 'ill') && <ellipse cx="3" cy="4.6" rx="3" ry="2" fill={mood === 'ill' ? P.red : lit(sk, 0.2)} opacity=".45" />}
      {l.beard === 'full' && <path d="M-9.6 1Q-5 6 -1 5.4Q3 4.6 5 6Q8.4 5 11.7 4.6Q11.6 9 10 13Q7.4 20.6 2.6 20.6Q-4 19 -7.2 13Q-9.6 8 -9.6 1Z" fill={c} />}
      {l.beard === 'short' && <path d="M-10 1Q-7 8 -2.4 8.4Q2 6 5.6 6.2Q9 5.8 11.6 5.4Q11.2 9 10 11.6Q8 17.4 4 17.6Q-1.8 17 -5.6 13.2Q-9.4 9 -10 1Z" fill={c} opacity=".92" />}
      <path d="M6.2 -5.4Q8.4 0 9.8 2.8Q9.6 4.6 5.8 4.4" fill={sh} opacity=".75" />
      {l.old && <path d="M-1 2Q1 4.6 .4 7.4M-2.4 -5L-5 -6" stroke={sh} strokeWidth="1" fill="none" strokeLinecap="round" />}
      <g stroke={c > '#a' ? dark(c, 0.4) : c} strokeWidth="1.6" fill="none" strokeLinecap="round"><path d={mood === 'sad' || mood === 'ill' ? 'M-2.4 -7.6Q0 -9.8 3 -9.6M7 -9.8Q9 -9.6 10.8 -8' : mood === 'oh' ? 'M-2.4 -9.6Q.4 -12 3.4 -10.6M7 -11Q9 -11.8 10.8 -10' : 'M-2.4 -8Q.4 -10 3.4 -8.8M7 -9Q9 -9.8 10.8 -8.2'} /></g>
      {mood === 'smile' || mood === 'ill' ? <path d="M-1.4 -3.4Q.8 -5.4 3 -3.6M7 -3.8Q8.8 -5.4 10.4 -3.8" stroke={P.ink} strokeWidth="1.5" fill="none" strokeLinecap="round" /> : <g fill={P.ink}><ellipse cx="1" cy="-3.8" rx="1.35" ry="1.75" /><ellipse cx="8.6" cy="-4" rx="1.2" ry="1.7" /></g>}
      {l.glasses && <g fill="none" stroke={P.ink} strokeWidth="1.1"><circle cx=".9" cy="-3.6" r="4.1" /><ellipse cx="9" cy="-3.8" rx="3.2" ry="4" /><path d="M5 -4H5.8M-3.2 -4.2L-9 -5" /></g>}
      {mood === 'talk' || mood === 'oh' ? <ellipse cx="5.6" cy="9.4" rx={mood === 'oh' ? 1.9 : 2.8} ry="2.2" fill="#5a1a1e" /> : <path d={mood === 'smile' ? 'M1.6 8.2Q5.6 12 9.2 8' : mood === 'sad' || mood === 'ill' ? 'M2.6 10.4Q5.6 8.2 8.6 10' : 'M2.4 9.2Q5.6 10.4 8.6 9'} stroke={l.beard === 'full' || l.beard === 'short' ? '#e9b9a0' : l.lips ?? dark(sk, 0.45)} strokeWidth={l.lips ? 1.9 : 1.5} fill="none" strokeLinecap="round" />}
      {l.beard === 'moustache' && <path d="M5.6 5.2Q2 4.4 -2 8.6Q2 9.6 5.8 7.6Q9 9 11.8 7.6Q9.4 4.4 5.6 5.2Z" fill={c} />}
      {!['bald', 'veil', 'back', 'long', 'bob', 'curls', 'waves', 'side', 'wrap'].includes(l.hair) && <path d={cap} fill={c} />}
      {l.hair === 'bald' && <path d="M-13 -8Q-13.6 1 -10.6 4.5L-7.6 1L-8 -6Z" fill={c} />}
      {l.hair === 'back' && <path d="M8.6 -14Q4 -20.4 -3 -19.6Q-14 -18 -13.8 -4Q-13.6 3 -10.8 6L-7.6 1L-8 -5Q-6 -13 8.6 -14Z" fill={c} />}
      {l.hair === 'side' && <path d="M12 -8Q13 -20 0 -20.4Q-14 -20 -13.8 -4Q-13.8 2 -10.8 5L-7.6 1L-8 -5Q-6 -9 -5 -12.4Q4 -8 12 -8Z" fill={c} />}
      {(l.hair === 'long' || l.hair === 'bob') && <path d={l.hair === 'bob' ? 'M12 -7Q13 -20 0 -20.6Q-15 -20 -14.6 -3Q-15 7 -12.4 13Q-7 13 -5.4 10Q-9 2 -7 -8Q3 -7 6 -13Q9 -9 12 -7Z' : 'M11.6 -9Q11 -20 -1 -20.4Q-15 -20 -14.6 -3Q-14.6 14 -11 29L-6 28Q-10 8 -7.4 -4Q-3 -13 5 -15Q9 -13 11.6 -9Z'} fill={c} />}
      {(l.hair === 'curls' || l.hair === 'waves') && <g fill={c}>{[[9, -14, 4.2], [3, -17, 5.6], [-4, -17, 6.2], [-10, -12, 6], [-12.4, -4, 5], [-11, 3, 4.4]].map(([x, y, r]) => <circle key={x + y} cx={x} cy={y} r={r} />)}</g>}
      {!veiled && l.hair !== 'wrap' && l.hair !== 'long' && l.hair !== 'bob' && <path d="M-9.6 -4Q-13 -4.4 -12.4 0Q-11.6 4.4 -8.2 3.4Z" fill={sk} />}
      {l.rings && <circle cx="-9.8" cy="6" r="2.1" fill={l.rings} />}
      {l.hair === 'wrap' && <><path d="M11.8 -9Q15 -24 -1 -28Q-20 -28 -16.4 -8Q-15 -1 -10.6 2.6L-7.6 -4Q0 -9 11.8 -9Z" fill={hat} /><path d="M-13 -5Q-6 -16 11 -15M-14 -13Q-6 -23 8 -22" stroke={P.sun} strokeWidth="1.8" fill="none" /><path d="M-13 -20Q-22 -28 -16 -32Q-9 -31 -8 -24Z" fill={dark(hat, 0.2)} /></>}
      {l.hat === 'panama' && <><path d="M-11 -11Q-12 -26 0 -26.4Q11 -26.4 10.6 -13Z" fill={hat} /><path d="M-11 -11Q-12 -26 -3 -26Q-7 -20 -5 -12Z" fill={dark(hat, 0.14)} /><path d="M-11.2 -11.4Q0 -17.6 10.8 -13.2L10.8 -17Q0 -21 -11.4 -15.6Z" fill={P.ink} /><path d="M-21 -7.4Q-6 -18 10 -14.4Q18 -13 20 -9.4Q8 -12.4 -3 -9.8Q-13 -6.6 -21 -7.4Z" fill={lit(hat, 0.3)} /></>}
      {l.hat === 'straw' && <><path d="M-11 -11Q-13 -25 0 -25.4Q12 -25 10.6 -13Z" fill={hat} /><path d="M-24 -6Q-6 -19 11 -15Q21 -13 23 -8Q8 -12.4 -3 -9.4Q-14 -6 -24 -6Z" fill={lit(hat, 0.25)} /><path d="M-11 -11.6Q0 -17.4 10.6 -13.6L10.8 -16.4Q0 -20.4 -11.4 -14.6Z" fill={P.red} /></>}
      {l.hat === 'cap' && <><path d="M-12.6 -7Q-14 -22 0 -22.4Q12 -22 11 -12Q0 -12.6 -12.6 -7Z" fill={hat} /><path d="M2 -13.6Q14 -14.4 21 -9.6Q12 -10.6 4 -9.8Z" fill={dark(hat, 0.3)} /></>}
      {l.hat === 'kepi' && <><path d="M-12.6 -8L-13.6 -20Q-2 -28.6 12.6 -21.6L11.4 -11.6Q0 -14 -12.6 -8Z" fill={hat} /><path d="M-12.8 -9.4L-13 -13Q0 -19 11.8 -15.4L11.5 -11.8Q0 -14.6 -12.8 -9.4Z" fill={P.sun} /><path d="M1 -13.2Q12 -13.6 16.6 -7.8Q9 -9.6 2 -8.8Z" fill={P.ink} /></>}
      {l.hat === 'chechia' && <><path d="M-12.4 -9L-11 -25Q0 -29 10.4 -25.4L11.4 -12.4Q0 -15 -12.4 -9Z" fill={hat} /><path d="M-12.4 -9L-11 -25Q-7 -26.6 -4 -27Q-6 -18 -5 -11.4Z" fill={dark(hat)} /></>}
      {l.hat === 'tuque' && <><circle cx="-3" cy="-29" r="4.6" fill={P.white} /><path d="M-13 -8Q-14 -26 -1 -26.6Q12 -26 11.6 -12Z" fill={hat} /><path d="M-14 -5Q-2 -14.6 13 -12.6L12.6 -17.6Q-2 -20 -14.6 -10Z" fill={P.white} /></>}
      {l.hat === 'crown' && l.hair !== 'wrap' && <g>{[[-12, -8], [-8, -14], [-2, -18], [4.6, -18.4], [10, -15]].map(([x, y], i) => <g key={x}><circle cx={x} cy={y} r="4" fill={i % 2 ? P.sun : hat} /><circle cx={x} cy={y} r="1.4" fill={i % 2 ? P.red : P.sun} /></g>)}</g>}
    </g>
  );
});

type P3 = [number, number, number];
/** A tapered shape through joints: x, y, half-width. */
export const taper = (pts: P3[]) => pts.map(([x, y, r], i) => {
  const ball = `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
  if (!i) return ball;
  const [a, b, q] = pts[i - 1], L = Math.hypot(x - a, y - b) || 1, ux = -(y - b) / L, uy = (x - a) / L;
  return `${ball}M${n(a + ux * q)} ${n(b + uy * q)}L${n(x + ux * r)} ${n(y + uy * r)}L${n(x - ux * r)} ${n(y - uy * r)}L${n(a - ux * q)} ${n(b - uy * q)}Z`;
}).join('');
const A = Math.PI / 180;
const step = ([x, y]: [number, number], len: number, deg: number): [number, number] => [x + len * Math.sin(deg * A), y + len * Math.cos(deg * A)];

export type Arm = [number, number];
/** Where the hand of an arm is. `near`: the arm in front. */
export const handAt = (arm: Arm, near = true, wide = 1): [number, number] => step(step([(near ? -9 : 11) * wide, -134], 27, arm[0]), 25, arm[1]);
export interface Pose {
  /** The arm in front, and the one behind: shoulder, elbow. */
  arm?: Arm; far?: Arm;
  legs?: 'stand' | 'walk' | 'sit' | 'run' | 'none'; mood?: Mood; tilt?: number; lean?: number; flip?: boolean;
  /** What the near hand holds, what the other one holds: 0 0 is the hand. */
  hold?: ReactNode; other?: ReactNode; front?: ReactNode; bag?: string; hat?: Hat | null; look?: Partial<Look>;
}
/** A whole person: 180 high, the feet at 0 0; sitting, the seat is at -46. */
export const Person = memo(function Person({ who, arm = [-4, 6], far = [10, 16], legs = 'stand', mood, tilt = 0, lean = 0, flip, hold, other, front, bag, hat, look }: Pose & { who: Who }) {
  const l: Look = { ...(WHO[who] as Look), ...(hat === null ? { hat: undefined } : hat ? { hat } : {}), ...look };
  const w = l.wide ?? 1, sit = legs === 'sit', top = l.top, topD = dark(top), leg = l.legs, legD = dark(leg), shoe = l.shoes ?? P.ink, long = l.wear === 'robe' || l.wear === 'dress' || l.wear === 'coat';
  const lift = sit ? 42 : 0;
  const hip: [number, number] = [0, -88];
  const LEG: Record<string, [Arm, Arm]> = { stand: [[-3, -2], [5, 2]], walk: [[-19, -30], [20, 8]], sit: [[84, 2], [78, -6]], run: [[-26, -74], [46, -8]], none: [[0, 0], [0, 0]] };
  const legOf = (a: Arm, x: number, c: string, s: string) => {
    const h: [number, number] = [hip[0] + x, hip[1]], k = step(h, 44, a[0]), f = step(k, 41, a[1]);
    return <><path d={taper([[h[0], h[1], 8.6], [k[0], k[1], 6.6], [f[0], f[1], 4.6]])} fill={c} /><path d={`M${n(f[0] - 5)} ${n(f[1] - 3)}Q${n(f[0] + 2)} ${n(f[1] - 5)} ${n(f[0] + 6)} ${n(f[1])}Q${n(f[0] + 14)} ${n(f[1] + 1)} ${n(f[0] + 14)} ${n(f[1] + 5)}H${n(f[0] - 5.4)}Z`} fill={s} transform={a[1] < -20 ? `rotate(${-a[1] * 0.7} ${n(f[0])} ${n(f[1])})` : undefined} /></>;
  };
  const armOf = (a: Arm, near: boolean, c: string) => {
    const s: [number, number] = [(near ? -9 : 11) * w, -134], e = step(s, 27, a[0]), h = step(e, 25, a[1]), wr = step(e, 19.5, a[1]), loose = l.wear === 'robe' ? 2.6 : 0, bare = l.wear === 'dress';
    return (
      <g>
        <path d={taper([[wr[0], wr[1], 2.9], [h[0], h[1], 4.1]])} fill={near ? l.skin : shadeOf(l.skin)} />
        {bare && <path d={taper([[s[0], s[1], 5], [e[0], e[1], 3.8], [wr[0], wr[1], 3]])} fill={near ? l.skin : shadeOf(l.skin)} />}
        <path d={bare ? taper([[s[0], s[1], 7], [s[0] + (e[0] - s[0]) * 0.4, s[1] + (e[1] - s[1]) * 0.4, 6.4]]) : taper([[s[0], s[1], 7], [e[0], e[1], 5.4 + loose], [wr[0], wr[1], 4.4 + loose * 1.6]])} fill={c} />
      </g>
    );
  };
  const [hx, hy] = handAt(arm, true, w), [ox, oy] = handAt(far, false, w);
  const L = 15 * w;
  const body = l.wear === 'robe' ? (sit ? `M${-L - 2} -136Q0 -146 ${L + 3} -136L${L + 4} -94Q46 -98 54 -84L56 -46Q38 -40 34 -52L-14 -76Q-22 -84 -20 -100Z` : `M${-L - 2} -136Q0 -146 ${L + 3} -136L27 -10Q0 -3 -27 -10Z`)
    : l.wear === 'dress' ? (sit ? `M${-L} -136Q0 -144 ${L + 1} -136L12 -108Q40 -106 50 -92L52 -78Q20 -74 -14 -76Q-16 -98 -11 -108Z` : `M${-L} -136Q0 -144 ${L + 1} -136L12 -108L23 -46Q0 -40 -23 -46L-11 -108Z`)
      : l.wear === 'coat' ? `M${-L - 1} -136Q0 -145 ${L + 2} -136L20 -52Q0 -47 -20 -52Z` : `M${-L - 1} -136Q0 -145 ${L + 2} -136L${l.wear === 'jacket' ? 17 : 14.5} -84Q0 -79 ${l.wear === 'jacket' ? -16 : -14.5} -84Z`;
  const [nearLeg, farLeg] = [LEG[legs][0], LEG[legs][1]];
  return (
    <g transform={`${flip ? 'scale(-1 1)' : ''}${lift ? ` translate(0 ${lift})` : ''}` || undefined}>
      {legs !== 'none' && !(l.wear === 'robe' && sit) && legOf(farLeg, 5, l.wear === 'dress' ? shadeOf(l.skin) : legD, dark(shoe, 0.2))}
      {l.wear === 'robe' && sit && <path d="M44 -52H54V-2H64V3H44Z" fill={shadeOf(l.skin)} />}
      <g transform={lean ? `rotate(${lean} 0 -88)` : undefined}>
        {other && <g transform={`translate(${n(ox)} ${n(oy)})`}>{other}</g>}
        {armOf(far, false, topD)}
      </g>
      {legs !== 'none' && !(l.wear === 'robe' && sit) && legOf(nearLeg, -4, l.wear === 'dress' ? l.skin : leg, shoe)}
      <g transform={lean ? `rotate(${lean} 0 -88)` : undefined}>
        {bag && <path d="M-14 -132Q-32 -132 -33 -114V-94Q-32 -86 -22 -87L-12 -90Z" fill={bag} />}
        <path d={body} fill={top} />
        {!(sit && long) && <path d={l.wear === 'robe' ? `M${-L - 2} -136Q-10 -141 -6 -141Q-10 -70 -12 -6Q-20 -7 -27 -10Z` : l.wear === 'coat' ? `M${-L - 1} -136L-7 -140Q-10 -90 -9 -49Q-16 -50 -20 -52Z` : l.wear === 'dress' ? `M${-L} -136L-7 -140L-5 -108L-9 -43Q-18 -44 -23 -46L-11 -108Z` : `M${-L - 1} -136L-7 -140Q-9 -110 -7 -81Q-12 -82 ${l.wear === 'jacket' ? -16 : -14.5} -84Z`} fill={topD} />}
        {(l.wear === 'jacket' || l.wear === 'coat') && <><path d={`M0 -139L7 -112L10.6 -139Q5 -142 0 -139Z`} fill={l.under ?? P.white} /><path d={`M7 -112V${l.wear === 'coat' ? -49 : -81}`} stroke={topD} strokeWidth="1.4" /><path d="M0 -140L-3 -128L7 -112L2 -139ZM10.4 -139L14 -128L7 -112Z" fill={lit(top, 0.18)} /></>}
        {l.wear === 'vest' && <path d={`M${-L - 1} -133L-1 -139L6 -112L11 -139L${L + 1} -133L14.5 -84Q0 -79 -14.5 -84Z`} fill={leg} />}
        {l.wear === 'shirt' && <path d="M-1 -140L5 -131L11 -140L8 -142H1Z" fill={l.under ?? lit(top, 0.35)} />}
        {l.wear === 'apron' && <><path d="M-6 -120L14 -118L17 -48Q4 -45 -12 -48Z" fill={l.trim} /><path d="M-6 -120L-3 -141M14 -118L10 -141" stroke={l.trim} strokeWidth="2.2" /></>}
        {(l.wear === 'robe' || l.wear === 'dress') && <path d="M-3 -141Q5 -128 13 -140" stroke={l.trim ?? P.white} strokeWidth="2.6" fill="none" />}
        {l.wear === 'robe' && l.trim && <path d={sit ? 'M5 -131V-104' : 'M5 -131V-100M-27 -12Q0 -5 27 -12'} stroke={l.trim} strokeWidth="2.4" fill="none" />}
        {bag && <path d="M-12 -138Q-16 -120 -13 -98" stroke={dark(bag, 0.3)} strokeWidth="3.4" fill="none" />}
        {front}
        <g transform={`translate(3 -157.5) rotate(${tilt}) scale(.82)`}><Head l={l} mood={mood} /></g>
        {l.scarf && <path d="M-9 -142Q3 -134 14 -142L14 -136Q10 -131 8 -132L12 -116L5 -114L3 -131Q-5 -131 -10 -136Z" fill={l.scarf} />}
        {hold && <g transform={`translate(${n(hx)} ${n(hy)})`}>{hold}</g>}
        {armOf(arm, true, lit(top, 0.06))}
      </g>
    </g>
  );
});

/** Head and shoulders, for a line of a dialogue. */
export const Portrait = memo(function Portrait({ who, mood = 'calm', flip }: { who: Who; mood?: Mood; flip?: boolean }) {
  const l = WHO[who] as Look;
  return (
    <svg viewBox="-25 -34 50 58" className="vy-portrait" aria-hidden="true"><g transform={`${flip ? 'scale(-1 1) ' : ''}translate(0 1)`}>
      <path d="M-24 30Q-24 18 -9 16L4 18Q22 18 22 30Z" fill={l.top} /><path d="M-24 30Q-24 18 -9 16L-6 30Z" fill={dark(l.top)} />
      <Head l={l} mood={mood} />{l.scarf && <path d="M-11 15Q0 23 7 16L8 23Q0 28 -12 22Z" fill={l.scarf} />}
    </g></svg>
  );
});
