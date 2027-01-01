// What is behind every picture: the sky, the sea with its boats, the roofs of the town.
import { C, seeded, view } from './axo';
import { Around } from './it';
import { G } from './solid';
import { tiny } from './town';

const S = 19, Z = view(24, 24, S, 500, 330);
const WALLS = ['#ffffff', C.cream, C.sand, C.rose, '#ffffff', '#cfe8f3', C.cream], ROOFS = [C.brick, C.coral, C.brick, '#e58a5f', C.brick];
interface Home { x: number; y: number; w: number; d: number; h: number; top: number; wall: string; roof: string; ridge: 'x' | 'y'; sx: number; from: number }
export interface Rows { homes: Home[]; trees: [number, number, number, string][] }
/** Rows of houses, the furthest first. `from`: where the first row stands; `skip`: where one would not see them. */
export function rowsOf({ w: W, from, rows, seed, step = 33, skip = () => false }: { w: number; from: number; rows: number; seed: number; step?: number; skip?: (x: number, y: number) => boolean }): Rows {
  const rnd = seeded(seed), homes: Home[] = [], trees: Rows['trees'] = [];
  for (let r = 0; r < rows; r++) for (let sx = W + 50 - rnd() * 30; sx > -70;) {
    const w = 2 + rnd() * 1.7, d = 2.2 + rnd() * 0.8, h = 1.5 + rnd() * 2.2 + r * 0.12, sy = from + r * step + rnd() * 9, a = (sx - 500) / S, b = (sy - 330) / (S * Z.se), gap = rnd() < 0.2, off = skip(sx, sy);
    const look = { top: 0.9 + rnd() * 0.8, wall: WALLS[Math.floor(rnd() * 7)], roof: ROOFS[Math.floor(rnd() * 5)], ridge: (rnd() > 0.5 ? 'x' : 'y') as 'x' | 'y', from: 3 + Math.floor(rnd() * 15) };
    if (!off && !gap) homes.push({ x: a * Z.ca + b * Z.sa, y: b * Z.ca - a * Z.sa, w, d, h, sx, ...look });
    if (gap && !off) trees.push([sx, sy + 8, 11 + rnd() * 6, rnd() > 0.5 ? C.leaf : '#7fbf6a']);
    sx -= (w + (gap ? 0.4 : 0.5)) * S * 0.97;
  }
  return { homes, trees };
}
const Boat = ([x, y, k, c]: [number, number, number, string]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-13 0L15 0L10 7L-9 7Z" className="f" fill={c} /><path d="M1 -2L1 -28L15 -4Z" className="f" fill="#fff" /><path d="M-1 -2L-1 -24L-12 -4Z" className="r" fill={C.stone} /></g>;
interface FarLook { w: number; /** How high the picture is. */ h?: number; town: Rows; /** The line of the sea. */ sea?: number; sun: [number, number, number]; clouds: [number, number, number][]; boats: [number, number, number, string][]; near?: (x: number) => boolean }
export function far({ w, h = 700, town, sea = 104, sun, clouds, boats, near = () => true }: FarLook) {
  const hill = `M-9 ${sea + 42}Q${w * 0.12} ${sea + 28} ${w * 0.25} ${sea + 38}T${w * 0.52} ${sea + 32}T${w * 0.78} ${sea + 38}T${w + 9} ${sea + 26}`;
  return G(
    <Around from={2}><rect x="0" y="0" width={w} height={h} className="t n" fill={C.sky} /></Around>,
    <g className="is-far">
      <Around from={1}>{near(sun[0]) && <circle cx={sun[0]} cy={sun[1]} r={sun[2]} className="f" fill={C.sun} />}</Around>
      <Around from={4}>{clouds.map(([x, y, k], i) => near(x) && <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M-44 12A13 13 0 0 1 -36 -11A18 18 0 0 1 -4 -21A16 16 0 0 1 25 -12A13 13 0 0 1 40 12Z" className="t" fill="#fff" />)}</Around>
      <Around from={5}><path d={`M-9 ${sea}L${w + 9} ${sea}L${w + 9} ${sea + 200}L-9 ${sea + 200}Z`} className="f" fill="#62b3da" /><path d={Array.from({ length: Math.round(w / 30) }, (_, i) => `M${(i * 137) % (w - 10)} ${sea + 7 + ((i * 29) % 30)}q6 -4 12 0t12 0`).join('')} className="l" style={{ stroke: '#fff', strokeWidth: 0.9 }} />{boats.filter(b => near(b[0])).map(Boat)}</Around>
      <Around from={6}><path d={`${hill}L${w + 9} ${h}L-9 ${h}Z`} className="t" fill={C.meadow} /></Around>
      {town.trees.map(([x, y, r, c], i) => near(x) && <Around key={i} from={9}><path d={`M${x} ${y}L${x} ${y - r}`} className="o" /><circle cx={x} cy={y - r * 1.5} r={r} className="f" fill={c} /></Around>)}
      {town.homes.map((o, i) => near(o.sx + 30) && <Around key={i} from={o.from}>{tiny(Z, o.x, o.y, 0, o.w, o.d, o.h, o.top, o.wall, o.roof, o.ridge)}</Around>)}
    </g>,
  );
}
