// The same people, seen from far: the same joints, six or eight flat shapes. For the great section.
import { POSES, SEATED, WEAR, type PoseName } from './figures';
import { LOOK, type Who } from './heads';
import { C, mix, n1 } from './ink';
import type { P2 } from './space';

const unit = ([x, y]: P2, [u, v]: P2): P2 => { const l = Math.hypot(u - x, v - y) || 1; return [(u - x) / l, (v - y) / l]; };
const rod = (p: P2, q: P2, a: number, b: number) => { const [dx, dy] = unit(p, q), s = ([x, y]: P2, w: number) => `${n1(x - dy * w)} ${n1(y + dx * w)}`; return `M${s(p, a)}L${s(q, b)}A${b} ${b} 0 0 0 ${s(q, -b)}L${s(p, -a)}A${a} ${a} 0 0 0 ${s(p, a)}Z`; };
/** The length of what they wear on the trunk: down to there, below the hips. */
const LONG: Partial<Record<string, number>> = { priya: 38, odette: 44, helene: 14, solene: 12, karim: 6, theo: 8, vasseur: 12, forge: 40 };
const HAIR: Record<Who, string> = {
  luc: 'M-10 0C-13 -9 -8 -16 1 -16S12 -11 11 -7C4 -9 -5 -8 -6 0ZM-5 5C-3 14 5 15 9 10L9 5C5 8 0 8 -5 5Z', agnes: 'M-11 2C-15 -8 -10 -17 0 -17S12 -12 10 -6C4 -9 -4 -8 -7 2Z',
  priya: 'M-3 -15C-12 -15 -14 -6 -12 2C-13 7 -14 14 -11 20L-6 18C-5 12 -7 6 -6 0C-3 -5 4 -8 10 -7C11 -13 4 -17 -3 -15Z', odette: 'M-11 2C-15 -8 -10 -17 0 -17S12 -12 10 -6C4 -9 -4 -8 -7 2Z', helene: 'M-10 9C-15 -4 -11 -16 0 -16S12 -11 11 -5C5 -10 -4 -8 -5 9Z',
  solene: 'M-9 3C-14 -7 -9 -16 0 -16S12 -11 11 -5C5 -10 -4 -7 -5 3ZM-7 -14A6 6 0 1 1 3 -18Z', karim: 'M-10 0C-13 -9 -8 -16 1 -16S12 -11 11 -7C4 -9 -5 -8 -6 0ZM-5 5C-3 14 5 15 9 10L9 5C5 8 0 8 -5 5Z', theo: 'M-11 2C-16 -5 -13 -17 -3 -17C4 -21 15 -15 12 -6C6 -10 -4 -9 -6 2Z',
  vasseur: 'M-10 4C-13 -2 -12 -7 -9 -8L-6 3Z', echarpe: 'M-9 -1C-12 -9 -7 -15 1 -15S11 -11 10 -7C4 -10 -4 -8 -6 -1Z', daniel: 'M-9 -1C-12 -9 -7 -15 1 -15S11 -11 10 -7C4 -10 -4 -8 -6 -1Z', bruno: 'M-10 4C-13 -2 -12 -7 -9 -8L-6 3Z', awa: 'M-9 -1C-12 -9 -7 -15 1 -15S11 -11 10 -7C4 -10 -4 -8 -6 -1ZM-15 -15A7 7 0 1 1 -2 -15Z',
  meera: 'M-11 18C-15 -4 -11 -16 0 -16S12 -11 11 -5C5 -10 -4 -8 -5 9Z', lin: 'M-10 9C-13 -4 -10 -16 0 -16S12 -11 11 -6C5 -8 -4 -7 -6 8Z', casque: 'M-12 -3C-13 -14 -5 -18 1 -18S14 -12 13 -4Z',
};
export interface MiniProps { who: Who; wear?: string; pose: PoseName; x: number; y: number; s?: number; flip?: boolean; half?: boolean }
export function Mini({ who, wear = who, pose, x, y, s = 1, flip, half }: MiniProps) {
  const p = POSES[pose], c = WEAR[wear], skin = LOOK[who].skin, w = c.w ?? 1, seated = SEATED.has(pose), long = seated ? 5 : LONG[wear] ?? 4, [hx, hy] = p.hip, [nx, ny] = p.neck, near: P2 = [nx - 15 * w, ny + 9], far: P2 = [nx + 15 * w, ny + 9], leg = c.bare ? skin : c.leg, d = mix(c.arm, C.ink, 0.22), wide = 17 * w + long * 0.12;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(flip ? -s * 1000 : s * 1000) / 1000} ${s})`}>
      <path d={rod(far, p.fa[0], 6.500, 5.500) + rod(p.fa[0], p.fa[1], 5.500, 4.500)} fill={d} /><circle cx={p.fa[1][0]} cy={p.fa[1][1]} r="5" fill={skin} />
      {!half && <><path d={rod([hx + 6, hy], p.fl[0], 8.500, 7) + rod(p.fl[0], p.fl[1], 7, 5.500)} fill={mix(leg, C.ink, 0.25)} /><path d={rod([hx - 6, hy], p.nl[0], 8.500, 7) + rod(p.nl[0], p.nl[1], 7, 5.500)} fill={leg} /><path d={`M${p.fl[1][0] - 6} 0H${p.fl[1][0] + 15}Q${p.fl[1][0] + 13} -6 ${p.fl[1][0] + 4} -8H${p.fl[1][0] - 6}ZM${p.nl[1][0] - 6} 0H${p.nl[1][0] + 15}Q${p.nl[1][0] + 13} -6 ${p.nl[1][0] + 4} -8H${p.nl[1][0] - 6}Z`} fill={c.shoe} /></>}
      <path d={`M${nx - 9} ${ny}C${nx - 17 * w} ${ny + 2} ${nx - 21 * w} ${ny + 6} ${nx - 21 * w} ${ny + 14}L${hx - 16 * w} ${hy - 16}L${n1(hx - wide)} ${hy + long}H${n1(hx + wide)}L${hx + 15 * w} ${hy - 16}L${nx + 20 * w} ${ny + 14}C${nx + 19 * w} ${ny + 6} ${nx + 16 * w} ${ny + 2} ${nx + 9} ${ny}Z`} fill={c.arm} />
      {who === 'echarpe' && <path d={`M${nx - 11} ${ny - 4}H${nx + 12}V${ny + 7}H${nx + 11}V${ny + 30}H${nx + 3}V${ny + 7}H${nx - 11}Z`} fill={C.white} />}
      <path d={`M${nx - 4} ${ny - 10}H${nx + 6}V${ny + 3}H${nx - 5}Z`} fill={mix(skin, C.ink, 0.25)} />
      <g transform={`translate(${nx + 1} ${ny - 14.500}) scale(.86)`}><path d="M-8 -4C-8 -13 -3 -15 2 -15S11 -11 11 -5L12 2L10 9C8 14 1 14 -3 11C-7 8 -8 2 -8 -4Z" fill={skin} /><path d={HAIR[who]} fill={LOOK[who].hair} />{who === 'casque' && <path d="M-12 -3C-13 -14 -5 -18 1 -18S14 -12 13 -4Z" fill={C.deep} />}</g>
      <path d={rod(near, p.na[0], 6.500, 5.500) + rod(p.na[0], p.na[1], 5.500, 4.500)} fill={mix(c.arm, C.ink, 0.1)} /><circle cx={p.na[1][0]} cy={p.na[1][1]} r="5" fill={skin} />
    </g>
  );
}
