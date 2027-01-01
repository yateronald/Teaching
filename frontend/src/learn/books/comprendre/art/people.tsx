// People. A head that turns, hair, glasses, a beard; shoulders; a whole person who stands or sits.
// Everything is measured in the units of the head (58 wide, 86 high), then printed at a scale.
import type { ReactElement, ReactNode } from 'react';
import { curls, limb, n1 } from './engrave';
import { seeded } from '../../art/geometry';
import { Ln, Sh, type Tone } from './kit';

export type Hair = 'short' | 'curls' | 'bob' | 'long' | 'bun' | 'bald' | 'beanie' | 'cap' | 'scarf' | 'afro' | 'plait' | 'quiff';
export interface Face {
  x: number; y: number; /** 1: a head 86 high. */ s: number; t: Tone;
  skin: string; ink: string; hair: Hair; dye: string; /** The colour of the hat or of the headscarf. */ hat?: string;
  /** Where it looks: -1 left, 1 right. */ turn?: number; tilt?: number;
  eyes?: 'open' | 'shut' | 'down'; mouth?: 'smile' | 'flat' | 'talk' | 'sad' | 'o';
  glasses?: true; beard?: 'full' | 'moustache'; /** Red cheeks, an earring. */ ring?: string; shade?: string;
}
const BLOB = 'M-31 -6C-31 14 -24 29 -13 37C-5 42 5 42 13 37C24 29 31 14 31 -6C31 -30 18 -43 0 -43C-18 -43 -31 -30 -31 -6Z';
const HEADS: Record<Hair, { back?: string; front: string }> = {
  short: { front: 'M-31 2C-38 -22 -30 -50 -4 -53C22 -56 38 -38 34 -14C33 -6 32 0 31 3C29 -6 28 -14 25 -21C10 -18 -10 -20 -22 -28C-27 -20 -29 -10 -31 2Z' },
  quiff: { front: 'M-31 2C-35 -8 -36 -24 -29 -34C-24 -52 2 -64 24 -54C34 -50 37 -36 33 -20C32 -10 32 -2 31 3C29 -6 28 -14 26 -22C16 -32 -2 -34 -24 -25C-28 -16 -29 -8 -31 2Z' },
  bald: { front: 'M-31 -4C-36 -8 -36 -20 -30 -27C-29 -18 -28 -12 -29 6ZM31 -4C36 -8 36 -20 30 -27C29 -18 28 -12 29 6Z' },
  curls: { back: 'M-34 24C-48 18 -50 -4 -42 -20C-44 -46 -22 -62 0 -60C22 -62 44 -46 42 -20C50 -4 48 18 34 24C20 30 -20 30 -34 24Z', front: 'M-30 4C-42 -10 -40 -44 -14 -52C6 -58 34 -52 36 -24C38 -12 34 -2 30 4C30 -8 28 -16 22 -22C8 -20 -10 -22 -18 -26C-26 -18 -28 -8 -30 4Z' },
  afro: { back: 'M-40 16C-58 6 -58 -26 -46 -42C-34 -66 -12 -72 2 -72C26 -72 44 -58 50 -38C58 -18 54 8 40 16C20 24 -20 24 -40 16Z', front: 'M-30 2C-44 -16 -36 -52 0 -54C36 -52 44 -16 30 2C30 -12 26 -24 14 -28C2 -31 -10 -31 -18 -26C-26 -20 -29 -10 -30 2Z' },
  bob: { back: 'M-36 30C-44 6 -44 -34 -24 -50C-8 -60 14 -60 28 -48C44 -34 44 6 36 30C28 36 20 34 14 28H-14C-20 34 -28 36 -36 30Z', front: 'M-30 14C-40 -8 -38 -42 -12 -52C8 -58 30 -50 36 -28C39 -14 34 4 30 14C31 -2 29 -14 24 -22C12 -14 -10 -14 -24 -20C-29 -12 -31 0 -30 14Z' },
  long: { back: 'M-36 66C-46 30 -46 -34 -24 -50C-8 -60 14 -60 28 -48C46 -34 46 30 38 66C28 74 18 70 12 60H-12C-18 70 -28 74 -36 66Z', front: 'M-30 20C-42 -8 -36 -46 -4 -52C-14 -40 -24 -30 -26 -14C-28 -4 -29 8 -30 20ZM-4 -52C26 -56 40 -34 36 -10C35 4 33 12 30 20C30 6 30 -8 26 -20C18 -28 4 -38 -4 -52Z' },
  plait: { back: 'M20 16C36 22 44 40 40 62C38 78 34 88 28 92C24 86 26 74 24 62C22 46 18 34 10 26Z', front: 'M-31 4C-38 -20 -30 -50 -4 -53C22 -56 38 -38 34 -12C33 -4 32 2 31 5C30 -6 29 -14 24 -22C12 -34 -10 -36 -22 -24C-28 -16 -30 -6 -31 4Z' },
  bun: { back: 'M-18 -52C-20 -72 18 -74 18 -54C18 -44 -16 -42 -18 -52Z', front: 'M-31 4C-38 -18 -32 -48 -2 -51C30 -50 38 -20 31 4C30 -8 28 -18 20 -26C6 -22 -10 -24 -20 -28C-27 -18 -30 -8 -31 4Z' },
  beanie: { back: 'M-33 22C-38 8 -36 -6 -32 -14H32C36 -6 38 8 33 22C28 24 26 16 26 8H-26C-26 16 -28 24 -33 22Z', front: 'M-34 -14C-38 -44 -20 -62 0 -62C20 -62 38 -44 34 -14Z' },
  cap: { back: 'M-32 10C-36 0 -35 -10 -32 -18H32C35 -10 36 0 32 10Z', front: 'M-35 -16C-38 -44 -18 -56 2 -56C24 -56 38 -42 36 -17C24 -22 -20 -22 -35 -16Z' },
  scarf: { back: 'M-34 44C-46 20 -46 -30 -28 -48C-12 -62 14 -62 28 -48C46 -30 46 20 36 44C46 56 40 66 0 66C-40 66 -44 56 -34 44Z', front: 'M-27 10C-28 -12 -24 -32 0 -34C24 -32 28 -12 27 10C24 28 12 38 0 39C-12 38 -24 28 -27 10ZM-36 20C-46 -10 -38 -56 0 -57C38 -56 46 -10 36 20C32 38 16 47 0 47C-16 47 -32 38 -36 20Z' },
};
export function Head({ x, y, s, t, skin, ink, hair, dye, hat, turn = 0, tilt = 0, eyes = 'open', mouth = 'smile', glasses, beard, ring, shade = 'k2' }: Face): ReactElement {
  const w = Math.min(3.4, 1.15 / s), H = HEADS[hair], f = turn * 9, far = 1 - Math.abs(turn) * 0.16, dark = '#1b1418', big = s > 0.5;
  const L = -12.5 * (turn < 0 ? far : 1) + f, R = 12.5 * (turn > 0 ? far : 1) + f, covered = hair === 'beanie' || hair === 'cap' || hair === 'scarf', cloth = hat ?? dye;
  const eye = (cx: number, k: number) => (
    <g key={k}>
      {eyes === 'open' ? <><path d={`M${n1(cx - 6.5)} -2Q${n1(cx)} -8.500 ${n1(cx + 6.5)} -2Q${n1(cx)} 2.500 ${n1(cx - 6.5)} -2Z`} fill="#fbf6ea" stroke={dark} strokeWidth={n1(w * 0.5)} /><circle cx={n1(cx + turn * 2.6)} cy="-2.600" r="3.100" fill={dark} /><Ln d={`M${n1(cx - 7.2)} -2Q${n1(cx)} -9.500 ${n1(cx + 7.2)} -2`} k={dark} w={Math.max(1.7, w)} /></>
        : <Ln d={eyes === 'shut' ? `M${n1(cx - 7)} -3Q${n1(cx)} 3.500 ${n1(cx + 7)} -3` : `M${n1(cx - 7)} -4Q${n1(cx)} 0 ${n1(cx + 7)} -3M${n1(cx - 4)} 0q4 2.600 8 0`} k={dark} w={Math.max(1.9, w)} />}
      <Ln d={`M${n1(cx - 8)} ${eyes === 'open' ? -13 : -12}Q${n1(cx - k)} ${eyes === 'open' ? -17.5 : -15} ${n1(cx + 8)} ${eyes === 'open' ? -13.5 : -12}`} k={dark} w={Math.max(2.2, w)} />
    </g>
  );
  const m = 24 + (mouth === 'talk' || mouth === 'o' ? 0 : 0), c = f * 1.05;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})${tilt ? ` rotate(${tilt})` : ''}`}>
      {H.back && <><Sh d={H.back} f={hair === 'scarf' ? cloth : dye} h={big ? t(shade) : undefined} k={ink} w={w} /></>}
      {hair !== 'scarf' && <><path d={turn > 0.3 ? 'M-30 -4C-38 -8 -40 8 -30 12Z' : turn < -0.3 ? 'M30 -4C38 -8 40 8 30 12Z' : 'M-30 -4C-38 -8 -39 9 -29 12ZM30 -4C38 -8 39 9 29 12Z'} fill={skin} stroke={ink} strokeWidth={n1(w)} />{ring && <circle cx={turn > 0 ? -34 : 34} cy="15" r="3" fill={ring} stroke={ink} strokeWidth={n1(w * 0.6)} />}</>}
      <Sh d={BLOB} f={skin} k={ink} w={w} />
      <path d={turn >= 0 ? 'M-31 -6C-31 14 -24 29 -13 37C-5 42 5 42 13 37C-6 36 -16 20 -20 -2C-22 -14 -22 -24 -20 -34C-28 -27 -31 -18 -31 -6Z' : 'M31 -6C31 14 24 29 13 37C5 42 -5 42 -13 37C6 36 16 20 20 -2C22 -14 22 -24 20 -34C28 -27 31 -18 31 -6Z'} fill={big ? t(shade) : ink} opacity={big ? 1 : 0.2} />
      {beard === 'full' && <Sh d={`M-31 -2C-24 6 -20 14 ${n1(c - 12)} 16Q${n1(c)} 11 ${n1(c + 12)} 16C20 14 26 4 31 -2C32 18 24 38 10 44C2 47 -4 47 -11 44C-25 37 -32 18 -31 -2Z`} f={dye} h={big ? t(shade) : undefined} k={ink} w={w * 0.8} />}
      {eye(L, 1)}{eye(R, -1)}
      <Ln d={turn < 0 ? `M${n1(f + 1)} -4C${n1(f - 1)} 4 ${n1(f - 6)} 10 ${n1(f - 6)} 13Q${n1(f - 3)} 16 ${n1(f + 2)} 14` : `M${n1(f - 1)} -4C${n1(f + 1)} 4 ${n1(f + 6)} 10 ${n1(f + 6)} 13Q${n1(f + 3)} 16 ${n1(f - 2)} 14`} k={ink} w={w * 0.95} />
      {beard === 'moustache' && <Sh d={`M${n1(c)} 17C${n1(c - 5)} 14 ${n1(c - 13)} 17 ${n1(c - 18)} 25C${n1(c - 11)} 26 ${n1(c - 5)} 25 ${n1(c)} 21C${n1(c + 5)} 25 ${n1(c + 11)} 26 ${n1(c + 18)} 25C${n1(c + 13)} 17 ${n1(c + 5)} 14 ${n1(c)} 17Z`} f={dye} k={ink} w={w * 0.7} />}
      {mouth === 'talk' ? <Sh d={`M${n1(c - 8)} ${m}Q${n1(c)} ${m - 4} ${n1(c + 8)} ${m - 1}Q${n1(c + 3)} ${m + 10} ${n1(c - 8)} ${m}Z`} f="#8c2f24" k={dark} w={w * 0.9} /> : mouth === 'o' ? <ellipse cx={n1(c)} cy={m + 2} rx="4" ry="5" fill="#8c2f24" stroke={dark} strokeWidth={n1(w * 0.9)} />
        : <Ln d={mouth === 'smile' ? `M${n1(c - 9)} ${m - 1}Q${n1(c + turn * 2)} ${m + 6} ${n1(c + 9)} ${m - 2}` : mouth === 'sad' ? `M${n1(c - 8)} ${m + 3}Q${n1(c)} ${m - 3} ${n1(c + 8)} ${m + 3}` : `M${n1(c - 8)} ${m + 1}H${n1(c + 7)}`} k={beard === 'full' ? '#f3d9c4' : '#7c2c20'} w={Math.max(1.9, w)} />}
      {hair === 'scarf' ? <path d={H.front} fillRule="evenodd" fill={cloth} stroke={ink} strokeWidth={n1(w)} /> : <Sh d={H.front} f={covered ? cloth : dye} h={big ? t(shade) : undefined} k={ink} w={w} />}
      {(hair === 'curls' || hair === 'afro') && <Ln d={curls((a, b) => (a / 44) ** 2 + ((b + 20) / 40) ** 2 < 1 && (a / 26) ** 2 + ((b - 4) / 30) ** 2 > 1 && b < 18, [-46, -62, 46, 22], big ? 40 : 14, big ? 5 : 7, seeded(7))} k="#8d6a72" w={w * 0.7} />}
      {hair === 'beanie' && <><Sh d="M-36 -11Q0 -20 36 -11L37 -25Q0 -34 -37 -25Z" f={cloth} h={big ? t(shade) : undefined} k={ink} w={w} /><circle cx="0" cy="-66" r="8" fill="#f7f4ec" stroke={ink} strokeWidth={n1(w)} /></>}
      {hair === 'cap' && <Sh d={turn < 0 ? 'M-36 -17C-52 -16 -60 -10 -58 -7C-40 -12 -14 -14 6 -17Z' : 'M36 -17C52 -16 60 -10 58 -7C40 -12 14 -14 -6 -17Z'} f={cloth} k={ink} w={w} />}
      {glasses && <><circle cx={n1(L)} cy="-2.500" r="9.500" fill="#fff" fillOpacity=".25" stroke={ink} strokeWidth={n1(Math.max(1.6, w))} /><circle cx={n1(R)} cy="-2.500" r="9.500" fill="#fff" fillOpacity=".25" stroke={ink} strokeWidth={n1(Math.max(1.6, w))} /><Ln d={`M${n1(L + 9.5)} -3Q${n1((L + R) / 2)} -6 ${n1(R - 9.5)} -3`} k={ink} w={Math.max(1.4, w)} /></>}
    </g>
  );
}
/** Cloth around a limb: no line where it joins the body. */
const Sleeve = ({ d, cloth, h, ink }: { d: string; cloth: string; h?: string; ink: string }) => <><Sh d={d + 'Z'} f={cloth} h={h} /><Ln d={d} k={ink} w={1} /></>;
type P3 = [number, number, number];
/** An arm in its sleeve, and a hand that is closed on something. The points go from the shoulder to the wrist, with the half width at each. */
export const Arm = ({ t, pts, cloth, ink, skin, h, fist = 5 }: { t: Tone; pts: P3[]; cloth: string; ink: string; skin: string; h?: string; fist?: number }): ReactElement => {
  const [x, y, w] = pts[pts.length - 1], [a, b] = pts[pts.length - 2], l = Math.hypot(x - a, y - b) || 1, u = [(x - a) / l, (y - b) / l], deg = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
  return (
    <g>
      {fist > 0 && <g transform={`translate(${n1(x + u[0] * fist * 0.7)} ${n1(y + u[1] * fist * 0.7)}) rotate(${n1(deg)}) scale(${n1(fist / 5)})`}><Sh d="M-4 -3.600C0 -5.600 5 -5 7 -2.600C8.500 0 8 3.400 6 4.800C2 6.400 -3 5 -4.500 3.400Z" f={skin} k={ink} w={0.9} /><Ln d="M3 -4.200Q5.500 -3 5 -1.400M4.600 -1.200Q7 0 5.600 1.600M4 1.600Q6 2.600 4.600 4.200" k={ink} w={0.6} /></g>}
      <Sleeve d={limb(pts, false)} cloth={cloth} h={h ? t(h) : undefined} ink={ink} />
      <Ln d={`M${n1(x - u[1] * w)} ${n1(y + u[0] * w)}L${n1(x + u[1] * w)} ${n1(y - u[0] * w)}`} k={ink} w={1.2} />
    </g>
  );
};
/** Shoulders and a chest, seen from the front: 0 0 is the base of the neck; `w` half the width of the shoulders, `h` how far down it goes. */
export const Bust = ({ t, x, y, w, h, cloth, ink, skin, tone, neck = 8, collar }: { t: Tone; x: number; y: number; w: number; h: number; cloth: string; ink: string; skin: string; tone?: string; neck?: number; collar?: ReactNode }): ReactElement => (
  <g transform={`translate(${n1(x)} ${n1(y)})`}>
    <Sh d={`M${-neck} ${-neck * 1.6}H${neck}V4Q0 ${neck * 1.1} ${-neck} 4Z`} f={skin} h={t('k3')} k={ink} w={0.8} />
    <Sh d={`M${-neck - 1} -1C${n1(-w * 0.5)} 3 ${n1(-w * 0.9)} 6 ${-w} ${n1(h * 0.24)}L${n1(-w * 1.08)} ${h}H${n1(w * 1.08)}L${w} ${n1(h * 0.24)}C${n1(w * 0.9)} 6 ${n1(w * 0.5)} 3 ${neck + 1} -1Q0 ${neck * 1.2} ${-neck - 1} -1Z`} f={cloth} h={tone ? t(tone) : undefined} k={ink} w={1.1} />
    {collar}
  </g>
);
/** A leg and its shoe. The points go from the hip to the ankle. */
export const Leg = ({ t, pts, cloth, ink, h, shoe = '#23211f', to = 1 }: { t: Tone; pts: P3[]; cloth: string; ink: string; h?: string; shoe?: string; to?: 1 | -1 }): ReactElement => {
  const [x, y, w] = pts[pts.length - 1];
  return <g><Sh d={`M${n1(x - w * to)} ${n1(y - 1)}L${n1(x - w * 1.1 * to)} ${n1(y + w * 1.7)}H${n1(x + w * 3 * to)}Q${n1(x + w * 3 * to)} ${n1(y + w * 0.5)} ${n1(x + w * to)} ${n1(y - 1)}Z`} f={shoe} k={ink} w={0.8} /><Sleeve d={limb(pts, false)} cloth={cloth} h={h ? t(h) : undefined} ink={ink} /></g>;
};
