// The last table of the book, over two pages: the twelve cloths sewn together, the twelve dishes, the hands of
// everybody, four glasses that meet, and one plate that is still empty.
import type { ReactNode } from 'react';
import { ringOf } from './bits';
import { Alloco, Aya } from './c-alloco';
import { Dish as Colombo, Eugenie } from './c-colombo';
import { Couscous, Samia } from './c-couscous';
import { Blaise, Fork as LongFork, Pot } from './c-fondue';
import { Fernand, Waffle } from './c-gaufres';
import { Bertrand, Gratin, Josette } from './c-gratin';
import { Mireille, Rata } from './c-ratatouille';
import { Lucien, Soup } from './c-soupe';
import { Part, Server, Solange, Tatin } from './tart';
import { Pie, Rejean } from './c-tourtiere';
import { Dish as Yassa, Ousmane } from './c-yassa';
import { CLOTHS } from './cloth';
import { Annick, Gabin, Lou, Served } from './crepes';
import { LimeHalf, Sprig } from './garden';
import { Hand, type HandProps } from './hand';
import { At, Bowl, CastRound, Flat, Knife, NIGHT, Plate } from './kit';
import { blob, dots } from './pen';
import { Basket, Napkin, Toast, Wine } from './pots';
import { Crumbs, Fork, Glass, SaltBowl, Spoon } from './things';

/** Odile: a blue dress with white dots, and a ring. */
export const Odile = (p: HandProps) => <Hand skin="rosy" sleeve={['#1f4fb0', '#173a86']} knit={<path d="M-10 32h0M4 36h0M-3 48h0M11 50h0M-13 60h0M4 64h0M-6 78h0M10 80h0" stroke="#fffdf4" strokeWidth="5" strokeLinecap="round" />} on={<path d="M-2 -46Q3 -43 8 -46" stroke="#f7c92f" strokeWidth="4" fill="none" strokeLinecap="round" />} {...p} />;

/* ── The cloths, sewn together ─────────────────────────────────────────────── */

type Rec = [number, number, number, number];
const box = ([x, y, w, h]: Rec) => `M${x} ${y}h${w}v${h}h${-w}Z`;
/** Four of the tables of the book had no cloth: these came by post. */
const Bistro = ({ w, h }: { w: number; h: number }) => <><path d={`M0 0H${w}V${h}H0Z`} fill="#f7f4ea" /><path d={Array.from({ length: Math.ceil(h / 5) }, (_, i) => `M0 ${i * 5 + 2}H${w}`).join('')} stroke="#e6e1d0" strokeWidth="1" /><path d={`M${w * 0.16} 0V${h}M${w * 0.84} 0V${h}M0 ${h * 0.84}H${w}`} stroke="#c9301c" strokeWidth="6" opacity=".9" /><path d={`M${w * 0.16 + 7} 0V${h}M${w * 0.84 - 7} 0V${h}M0 ${h * 0.84 - 7}H${w}`} stroke="#c9301c" strokeWidth="1.8" /></>;
const Beach = ({ w, h }: { w: number; h: number }) => <><path d={`M0 0H${w}V${h}H0Z`} fill="#f4f8fb" /><path d={Array.from({ length: Math.ceil(w / 24) }, (_, i) => `M${i * 24} 0h12V${h}h-12Z`).join('')} fill="#4f9ac4" /><path d={Array.from({ length: Math.ceil(w / 24) }, (_, i) => `M${i * 24 + 18} 0V${h}`).join('')} stroke="#f7c92f" strokeWidth="1.6" /></>;
const Stars = ({ w, h }: { w: number; h: number }) => { const p = Array.from({ length: Math.ceil(w / 22 + 1) * Math.ceil(h / 18 + 1) }, (_, i) => { const c = Math.ceil(w / 22 + 1), r = Math.floor(i / c); return [(i % c) * 22 + (r % 2) * 11, r * 18 + 6] as [number, number]; }).filter(([x, y]) => x < w && y < h); return <><path d={`M0 0H${w}V${h}H0Z`} fill="#33305a" /><path d={p.map(([x, y]) => `M${x - 3.6} ${y}h7.2M${x} ${y - 3.6}v7.2M${x - 2.4} ${y - 2.4}l4.8 4.8M${x + 2.4} ${y - 2.4}l-4.8 4.8`).join('')} stroke="#dfe4f2" strokeWidth="1.1" strokeLinecap="round" /></>; };
const Fair = ({ w, h }: { w: number; h: number }) => { const p = Array.from({ length: Math.ceil(w / 20 + 1) * Math.ceil(h / 17 + 1) }, (_, i) => { const c = Math.ceil(w / 20 + 1), r = Math.floor(i / c); return [(i % c) * 20 + (r % 2) * 10, r * 17 + 7] as [number, number]; }).filter(([x, y]) => x < w && y < h), on = (q: number) => p.filter((_, i) => i % 3 === q).map(([x, y]) => `M${x} ${y}h0`).join(''); return <><path d={`M0 0H${w}V${h}H0Z`} fill="#f7c84a" /><g strokeLinecap="round" strokeWidth="8.5"><path d={on(0)} stroke="#fffdf4" /><path d={on(1)} stroke="#d9391f" /><path d={on(2)} stroke="#2f7d62" /></g></>; };
type Own = (p: { w: number; h: number; s?: number }) => ReactNode;
const QUILT: [Rec, number | Own, number?][] = [
  [[0, 0, 158, 136], 0, 0.8], [[158, 0, 142, 152], Bistro], [[300, 0, 142, 116], 2, 0.74], [[442, 0, 158, 144], 3, 0.8], [[0, 136, 146, 150], 4, 0.72], [[146, 152, 154, 134], Stars],
  [[300, 116, 176, 172], 11, 0.8], [[476, 144, 124, 130], Beach], [[0, 286, 162, 134], 10, 0.8], [[162, 286, 138, 134], Fair], [[300, 288, 150, 132], 9, 0.8], [[450, 274, 150, 146], 6, 0.8],
];
const Quilt = ({ on }: { on: (x: number, w: number) => boolean }) => <>
  {QUILT.filter(([[x, , w]]) => on(x, w)).map(([r, K, s = 1], i) => { const One = (typeof K === 'number' ? CLOTHS[K] : K) as Own; return <svg key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} style={{ overflow: 'hidden' }}><One w={r[2]} h={r[3]} s={s} /></svg>; })}
  <path d={QUILT.map(([r]) => box(r)).join('')} fill="none" stroke={NIGHT} strokeWidth="3.4" opacity=".28" /><path d={QUILT.map(([r]) => box(r)).join('')} fill="none" stroke="#fffdf4" strokeWidth="1.9" strokeDasharray="5.5 4" />
</>;

/* ── Small things ──────────────────────────────────────────────────────────── */

const Candle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <At x={x} y={y} s={s}><circle r="22" fill="#ffe9a0" opacity=".35" /><CastRound r={10} h={8} /><circle r="10" fill="#b98a3c" /><circle cx="-.4" cy="-.5" r="9.3" fill="#e6c46a" /><circle r="6.4" fill="#f4ecd4" /><circle r="6" cx="-.3" cy="-.4" fill="#fffdf4" /><path d="M0 4Q-4.5 1 0 -7Q4.5 1 0 4Z" fill="#ee8a22" /><path d="M0 3Q-2.2 1 0 -3.500Q2.2 1 0 3Z" fill="#fff3b0" /></At>;
/** The name of a guest, on a folded card. */
const Name = ({ x, y, text, turn = 0, s = 1 }: { x: number; y: number; text: string; turn?: number; s?: number }) => <At x={x} y={y} s={s}><Flat turn={turn} h={5} d="M-24 -11H24V11H-24Z" fill="#fffef8" side="#d9d6cb" lift={1.2}><path d="M-24 -11H24V-7H-24Z" fill="#efeadb" /><text x="0" y="6.5" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="19" fill="#d9391f">{text}</text></Flat></At>;
const Drink = ({ x, y, c, r = 14.5 }: { x: number; y: number; c: string; r?: number }) => <Wine x={x} y={y} r={r} c={c} />;

/** Paper dots, for a birthday: everywhere, but not in the food. */
const FOOD = [[62, 64, 54], [206, 48, 42], [60, 210, 62], [250, 146, 48], [92, 346, 44], [256, 380, 44], [163, 256, 38], [352, 56, 48], [548, 100, 54], [562, 222, 50], [418, 198, 86], [350, 352, 52], [450, 362, 46], [562, 346, 46], [508, 298, 36]];
const paper = (seed: number, L: boolean, R: boolean) => dots(seed, 44, q => [q(4, 596), q(4, 416)]).replace(/M(-?[\d.]+) (-?[\d.]+)h0/g, (all, a, b) => (+a < 300 ? L : R) && FOOD.every(([x, y, r]) => Math.hypot(+a - x, +b - y) > r) ? all : '');
/** `side`: 0 the left page, 1 the right one; without it, the whole table. */
export function Feast({ side }: { side?: number }) {
  const L = side !== 1, R = side !== 0;
  return (
    <>
      <Quilt on={(x, w) => (L && x < 300) || (R && x + w > 300)} />
      {L && <g>
        <g transform="translate(62 64)"><Served r={51} /></g><Soup r={36} x={206} y={48} turn={90} /><Couscous r={58} x={60} y={210} />
        <g transform="translate(250 146)"><Bowl r={45} h={9} fill="#c8562b" side="#8f3417" deep="#6e240e" level={1} /><Rata r={36} /></g>
        <Basket x={92} y={346} r={42}>{[[-13, -10, 20], [10, -14, -30], [-2, 10, 80], [17, 8, 10]].map(([a, b, t], i) => <Toast key={i} x={a} y={b} turn={t} r={13} toast={i === 1} seed={i} />)}</Basket>
        <Candle x={262} y={236} /><Crumbs x={186} y={122} r={20} n={8} /><SaltBowl x={142} y={18} r={10} /><Napkin x={20} y={318} turn={-24} s={0.6} />
        <Plate x={256} y={380} r={41} rim={<><circle r="37.5" fill="none" stroke="#d9391f" strokeWidth="2.4" /><path d={ringOf(18, 32.5).map(([a, b]) => `M${a} ${b}h0`).join('')} stroke="#d9391f" strokeWidth="2.8" strokeLinecap="round" /></>} /><Name x={256} y={381} text="toi" turn={-5} /><Glass x={278} y={318} r={12} inside="#eef6f8" />
      </g>}
      {R && <g>
        <g transform="translate(352 56)"><Alloco r={45} /></g><g transform="translate(548 100)"><Yassa r={50} /></g><g transform="translate(562 222) rotate(90) scale(.74)"><Gratin /></g>
        <Tatin x={418} y={198} r={62} turn={-60} gone={[0.004, 0.12]} /><g transform="translate(404 186)"><circle r="13" fill="#ffe9a0" opacity=".32" /><circle r="3.6" fill="#1f4fb0" /><circle r="2.8" fill="#c9d9f2" /><path d="M0 2.500Q-3.6 .5 0 -6.500Q3.6 .5 0 2.500Z" fill="#ee8a22" /><path d="M0 1.800Q-1.7 .5 0 -3Q1.7 .5 0 1.800Z" fill="#fff3b0" /></g>
        <Plate x={350} y={352} r={49} well={0.9} fill="#e9edf4" side="#a9b5c8" /><Pie x={350} y={352} r={42} cut={1} /><Pot x={450} y={362} r={36} turn={62} /><g transform="translate(562 346)"><Colombo r={42} /></g>
        <g transform="translate(508 298)"><Flat d={blob(4, 33, { wob: 0.12, n: 8 })} h={3} fill="#fdfaf0" side="#d5cdb8" lift={0.6} /><Waffle r={18} x={-9} y={4} turn={-16} s={0.9} /><Waffle r={18} x={12} y={-6} turn={24} s={0.9} seed={7} /></g>
        <Glass x={318} y={126} r={11} /><Drink x={486} y={72} c="#7d1030" r={12} /><Candle x={330} y={290} s={0.9} /><Glass x={526} y={160} r={10} /><Crumbs x={400} y={302} r={18} n={7} /><Drink x={400} y={398} c="#f3d36a" r={12} /><Spoon x={516} y={408} turn={-70} s={0.6} />
      </g>}
      {L && <>
        <Annick x={2} y={128} turn={36} s={0.52} pose="pinch" /><g transform="translate(200 40) rotate(-158)"><Spoon x={0} y={0} turn={0} s={0.72} /></g><Lucien x={188} y={-20} turn={172} s={0.52} pose="grip" /><Samia x={-8} y={270} turn={36} s={0.52} pose="pinch" />
        <Sprig x={250} y={132} turn={20} s={0.5} /><Mireille x={270} y={78} turn={196} s={0.5} pose="pinch" arm={190} />
        <Gabin x={98} y={300} turn={38} s={0.54} pose="hold" arm={260} /><Odile x={156} y={318} turn={2} s={0.54} pose="hold" arm={260} /><Eugenie x={152} y={176} turn={168} s={0.54} pose="hold" arm={420} left /><Lou x={194} y={298} turn={-9} s={0.48} pose="hold" arm={300} left on={null} />
        <Drink x={142} y={256} c="#7d1030" /><Drink x={164} y={272} c="#f3d36a" /><Drink x={164} y={236} c="#e8702a" /><Drink x={183} y={256} c="#fdfaf0" r={12.5} />
        <path d="M200 238L214 229M193 229L203 216M203 250L220 247" stroke="#fffdf4" strokeWidth="3" strokeLinecap="round" />
      </>}
      {R && <>
        <Aya x={322} y={-14} turn={154} s={0.52} pose="pinch" /><g transform="translate(560 82)"><LimeHalf r={9} /></g><Ousmane x={612} y={66} turn={-98} s={0.54} pose="pinch" />
        <Server x={432} y={132} turn={188} s={0.6} /><Part x={436} y={128} turn={176} s={0.78} /><Solange x={448} y={46} turn={191} s={0.54} pose="grip" arm={200} />
        <Spoon x={574} y={214} turn={48} s={0.8} wood /><Bertrand x={616} y={240} turn={-72} s={0.54} pose="grip" />
        <Knife x={346} y={378} turn={18} s={0.62} /><Rejean x={326} y={444} turn={18} s={0.54} pose="grip" />
        <LongFork a={[424, 420]} b={[446, 360]} bread w={0.7} /><Blaise x={420} y={446} turn={20} s={0.52} pose="grip" /><LongFork a={[506, 398]} b={[456, 372]} bread w={0.7} c={['#8f6bb5', '#654689', '#cdb6e6']} />
        <Josette x={512} y={352} turn={-4} s={0.5} pose="pinch" arm={200} /><Fork x={583} y={362} turn={-58} s={0.6} /><Fernand x={622} y={386} turn={-56} s={0.52} pose="grip" />
      </>}
      {[['#f7c92f', 9], ['#ec8fa6', 4], ['#fffdf4', 13]].map(([c, seed]) => <path key={c} d={paper(seed as number, L, R)} stroke={c as string} strokeWidth="4" strokeLinecap="round" />)}
    </>
  );
}
