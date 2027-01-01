// 1. The wall that Lucien is painting, above the sleeping town.
import { C, view, type P3 } from '../axo';
import { far, rowsOf } from '../far';
import { Around } from '../it';
import { Person, WHO } from '../people';
import { box, face, G, line, mark, O, put, R, words } from '../solid';
import * as T from '../things';
import { house, pane, Pigeon, slope, tree } from '../town';

const V = view(20, 17, 58, 106, 474), W = 5.7, D = 3.1, H = 5.5, TOP = 2.4;
const who = (x: number, y: number, z: number) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
const TOWN = rowsOf({ w: 500, from: 160, rows: 9, seed: 23, skip: (x, y) => x > 62 && x < 400 && y > 230 });
const brush = <g transform="rotate(36)"><path d="M-1 6L1 6L1.6 -12L-1.6 -12Z" className="f" fill={C.wood} /><path d="M-3 -12L3 -12L3 -17L-3 -17Z" className="f" fill={C.stone} /><path d="M-3 -17L3 -17L2 -24L-2.4 -23Z" className="f" fill={C.coral} /></g>;
const pot = <g><path d="M-6 6Q0 -4 6 6" className="l" style={{ strokeWidth: 1.2 }} /><path d="M-7 6L7 6L6 19L-6 19Z" className="f" fill={C.stone} /><path d="M-7 6L7 6L6.6 9L3 9L2 13L-1 9L-6.6 9Z" className="f" fill={C.coral} /></g>;
const suitcase = <g transform="translate(-2 0)"><path d="M-3 6L-3 2Q-3 0 -1 0L3 0Q5 0 5 2L5 6" className="l" style={{ strokeWidth: 1.6 }} /><path d="M-15 6L17 6Q19 6 19 8L19 48L-17 48L-17 8Q-17 6 -15 6Z" className="f" fill={C.coral} /><path d="M-9 6L-9 48M11 6L11 48" className="l" /><circle cx="-10" cy="51" r="2.6" className="k n" /><circle cx="12" cy="51" r="2.6" className="k n" /></g>;
const scene = G(
  far({ w: 500, town: TOWN, sea: 108, sun: [404, 108, 72], clouds: [[70, 62, 0.95], [226, 28, 0.7]], boats: [[58, 120, 0.9, C.coral], [170, 122, 0.8, C.leaf], [478, 118, 0.8, C.sun]] }),
  <Around>{face(V.poly([[-6, -1.5, 0], [14, -1.5, 0], [14, 14, 0], [-6, 14, 0]]), 't', '#e6e9f0')}
    {line(V.on('g', [-6, 3.1, 0], Array.from({ length: 9 }, (_, i) => `M0 ${i * 46 + 40}L2000 ${i * 46 + 40}`).join('') + Array.from({ length: 150 }, (_, i) => { const r = i % 9, u = Math.floor(i / 9) * 118 + (r % 2 ? 59 : 0); return `M${u} ${r * 46 + 40}L${u} ${r * 46 + 86}`; }).join('')))}</Around>,
  <Around>{house(V, W + 1.7, -1.2, 0, 4.6, 3.6, 3.6, { wall: C.sun, roof: C.sea, shut: C.leaf, win: [2, 1], top: 1.6, seed: 4, size: 30 })}</Around>,
  <Around>{tree(V, W + 1.0, 3.4, 0, 1.9, 0.72, C.leaf, 6)}</Around>,
  /* The house with the big wall */
  <Around>
    {box(V, W * 0.68, 1.2, H + 0.6, 0.62, 0.62, 1.9, C.coral)}{box(V, W * 0.68 - 0.07, 1.13, H + 2.5, 0.76, 0.76, 0.12, '#ffffff')}
    {face(V.poly([[W, 0, 0], [W, D, 0], [W, D, H], [W, 0, H]]), 'r', C.cream)}{[0, 1].flatMap(i => [0, 1].map(j => <g key={`${i}${j}`}>{pane(V, 'r', [W, D - 0.65 - i * 1.9, H - 0.7 - j * 2.5], 80, 125, { sill: true })}</g>))}
    {face(V.poly([[0, D, 0], [W, D, 0], [W, D, H], [W / 2, D, H + TOP], [0, D, H]]), 'f', C.cream)}
    {slope(V, [W / 2, D + 0.2, H + TOP + 0.12], [W / 2, -0.2, H + TOP + 0.12], [W / 2 + 0.3, 0, -TOP - 0.26], 'r', C.brick, 5, 34, true)}
    {face(V.poly([[-0.3, D + 0.2, H - 0.28], [W / 2, D + 0.2, H + TOP - 0.04], [W + 0.3, D + 0.2, H - 0.28], [W + 0.3, D + 0.2, H - 0.12], [W / 2, D + 0.2, H + TOP + 0.12], [-0.3, D + 0.2, H - 0.12]]), 'f', '#ffffff')}
    <path d={V.poly([[0, D, 0], [W, D, 0], [W, D, H - 0.2], [W / 2, D, H + TOP - 0.2], [0, D, H - 0.2]])} className="o" />
    {put(V, 'f', [0, D, 0.5], R(0, 0, W * 100, 50), C.sand)}{mark(V, 'f', [0, D, 0.5], Array.from({ length: 8 }, (_, i) => `M${i * 72 + 40} 0L${i * 72 + 40} 50`).join(''))}
    {put(V, 'f', [W / 2, D, H + 1.35], O(0, 0, 30), '#7cc4e4')}{mark(V, 'f', [W / 2, D, H + 1.35], 'M-30 0L30 0M0 -30L0 30', 1.2)}
  </Around>,
);
const ladder: P3 = [W - 1.35, D + 0.9, 0];
export const Matin = ({ on }: { on: boolean }) => (
  <>
    {scene}
    <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
      <g className="is-done">{words(V, 'f', [0.46, D, H - 0.86], 'Le', 150, C.coral, { anchor: 'start', spacing: -5 })}</g>
      {words(V, 'f', [2.4, D, H - 0.86], 'matin', 120, C.coral, { anchor: 'start', spacing: -4 })}
      {words(V, 'f', [0.46, D, H - 2.2], 'se lève', 156, C.coral, { anchor: 'start', spacing: -5 })}
    </g>
    <Around>
      {T.ladder(V, ...ladder, 3.9, 0.3, 0.5, C.wood)}
      <Person look={WHO.lucien} {...who(ladder[0] + 0.32, D + 1, 1.62)} high={104} shadow={false} flip pose={{ n: [0, -83], h: [1, -50], head: [-0.6, -9.4], tilt: -8, a: [[-10, -72], [-3, -60]], b: [[14, -84], [22, -96]], ha: 'fist', hb: 'fist', l: [[-2, -28], [-4, -4]], m: [[9, -36], [6, -15]] }} far={brush} near={pot} />
      <Person look={WHO.zelie} {...who(1.62, D + 1.7, 0)} high={104} pose={{ n: [1, -83], h: [0, -49], a: [[-13, -68], [-19, -55]], b: [[13, -76], [9, -90]], ha: 'fist', hb: 'flat', head: [0.2, -9.2], tilt: -16 }} mood="oh" near={suitcase} />
    </Around>
    <Pigeon {...who(ladder[0] + 0.86, D + 0.9, 3.92)} s={0.95} flip />
  </>
);
