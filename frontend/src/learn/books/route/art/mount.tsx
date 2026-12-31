// The mountains: peaks, the post with its arms, sheep.
import { C, dark, n } from './ink';

/** A peak, its foot at x y; the light comes from the left. `snow`: how far down it goes. */
export const Peak = ({ x, y, w, h, c = '#8a9fb4', snow = 0.36, lean = 0 }: { x: number; y: number; w: number; h: number; c?: string; snow?: number; lean?: number }) => {
  const tx = x + lean * w, ty = y - h, L = (k: number): [number, number] => [tx + (x - w / 2 - tx) * k, ty + h * k], R = (k: number): [number, number] => [tx + (x + w / 2 - tx) * k, ty + h * k], M = (k: number, d = 0): [number, number] => [tx + (x + w * 0.08 - tx) * k + d * w, ty + h * k], q = (l: [number, number][]) => `M${l.map(([a, b]) => `${n(a)} ${n(b)}`).join('L')}Z`;
  return (
    <g><path d={q([[tx, ty], [x - w / 2, y], [x + w * 0.08, y]])} fill={c} /><path d={q([[tx, ty], M(0.3, 0.02), M(0.55, -0.02), [x + w * 0.08, y], [x + w / 2, y]])} fill={dark(c, 0.3)} />
      {snow > 0 && <><path d={q([[tx, ty], L(snow), [L(snow)[0] + w * 0.06, L(snow * 0.78)[1]], [L(snow)[0] + w * 0.11, L(snow * 1.08)[1]], M(snow * 0.7, -0.01), M(snow, 0.012)])} fill="#fff" /><path d={q([[tx, ty], M(0.3, 0.02), M(snow, 0.012), [R(snow)[0] - w * 0.13, R(snow * 0.74)[1]], [R(snow)[0] - w * 0.06, R(snow * 1.12)[1]], R(snow * 0.86)])} fill="#c9dbe8" /></>}
    </g>
  );
};
/** An arm of the post: which way it points, its word, its colour. */
export interface Arm { t: string; to: 1 | -1; c?: string; w?: number }
export const Poteau = ({ x, y, s = 1, arms, h = 200 }: { x: number; y: number; s?: number; arms: Arm[]; h?: number }) => (
  <g transform={`translate(${n(x)} ${n(y)}) scale(${s})`}><path d={`M-5 0V${-h}L0 ${-h - 7}L5 ${-h}V0Z`} fill="#e9ecee" /><path d={`M1 0V${-h - 5.6}L5 ${-h}V0Z`} fill="#b3bac1" />
    {arms.map(({ t, to, c = C.blue, w = 58 }, i) => { const at = -h + 16 + i * 23; return <g key={`${t}${i}`} transform={`translate(0 ${at}) rotate(${[-3, 2, 4, -2, 3, -4][i % 6]})`}><path d={`M${-10 * to} -9.500H${(w - 9) * to}L${w * to} 0L${(w - 9) * to} 9.500H${-10 * to}Z`} fill="#fff" /><path d={`M${-8.5 * to} -8H${(w - 10) * to}L${(w - 2.2) * to} 0L${(w - 10) * to} 8H${-8.5 * to}Z`} fill={c} /><text x={(w / 2 - 6) * to} y="4.400" textAnchor="middle" fontSize="12.500" className="cg-sign-t" fill={c === C.yellow ? C.ink : '#fff'}>{t}</text></g>; })}
  </g>
);
export const Sheep = ({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M-9 -7H-6V0H-9ZM5 -7H8V0H5Z" fill={C.ink} /><path d="M-13 -9A5 5 0 0 1 -12 -17A6 6 0 0 1 -2 -20A6 6 0 0 1 9 -18A5 5 0 0 1 12 -9A5 5 0 0 1 4 -5H-6A5 5 0 0 1 -13 -9Z" fill="#fff" /><path d="M8 -19Q9 -23 14 -22L20 -16Q20 -12 15 -12Q10 -12 8 -15Z" fill={C.ink} /></g>;
/** One that stands up to see who is coming. */
export const Marmot = ({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M-9 0Q-13 -14 -7 -24Q-8 -35 1 -36Q9 -36 9 -27Q12 -14 9 0Z" fill="#a8743c" /><path d="M2 -24Q9 -14 6 0H-2Q-4 -14 2 -24Z" fill="#d9ab6c" /><circle cx="-5" cy="-34" r="2.600" fill="#7d5226" /><circle cx="3" cy="-29" r="1.500" fill={C.ink} /><path d="M8 -29Q12 -28 11 -25Q8 -23 5 -25Z" fill="#7d5226" /><path d="M4 -17L9 -20M4 -13L9 -15" stroke="#7d5226" strokeWidth="2.200" strokeLinecap="round" /></g>;
/** A bicycle, going to the right. 0 0: the ground under its middle; 90 long. */
export const Bike = ({ x, y, s = 1, c = C.red }: { x: number; y: number; s?: number; c?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none"><g stroke={C.ink} strokeWidth="3.600"><circle cx="-27" cy="-18" r="17" /><circle cx="27" cy="-18" r="17" /></g><path d="M-27 -18L-14 -42H16L-2 -18ZM-2 -18L-17 -48M27 -18L14 -52H22" stroke={c} strokeWidth="4.200" strokeLinejoin="round" strokeLinecap="round" /><path d="M-25 -49H-10" stroke={C.ink} strokeWidth="5" strokeLinecap="round" /><circle cx="-2" cy="-18" r="5" fill={C.ink} /><path d="M-2 -18L4 -8H9" stroke={C.ink} strokeWidth="3" strokeLinecap="round" /></g>;
