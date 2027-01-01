// Chapter 6: the street at half past ten, seen from a roof. 1000 x 700.
import type { ReactNode } from 'react';
import { C, INK, view, type P2 } from '../axo';
import { f } from '../clothes';
import { rowsOf, far } from '../far';
import { heart } from '../facade';
import { Around, It } from '../it';
import { CAST, WHO } from '../people';
import { box, face, G, line, mark, O, pushed, put, R, rod, RR, shade, tube, turned } from '../solid';
import { bus, car, folk, kiosk, lights, moto, scooter, sign, slab, taxi, truck, zebra } from '../street';
import { pane, Pigeon, slope, streetLamp } from '../town';

const V = view(12, 32, 31, 40, 224), B = view(20, 26, 16, 730, 176);
const TOWN = rowsOf({ w: 1000, from: 150, rows: 3, seed: 21, step: 30, skip: (x, y) => x < 470 || (x > 690 && x < 800) || y > 128 + x * 0.115 });
interface Front { c: string; wall: string; h: number; roof?: string; awn?: string; shut?: string; show?: ReactNode; sign?: ReactNode; n?: number; door?: string }
/** A shop: its body, its front, its window, its awning. */
function shop(id: string, x: number, w: number, { c, wall, h, roof = C.brick, awn, shut = '', show, sign: board, n = 2, door = c }: Front) {
  const W = w * 100, top = 1.25, at = (z: number) => [x, 4, z] as [number, number, number], floors = Math.round((h - 2.9) / 1.75);
  return (
    <It id={id} key={id}>
      {box(V, x, 0, 0, w, 4, h, wall)}
      {slope(V, [x - 0.05, 2, h + top], [x + w + 0.05, 2, h + top], [0, 2.2, -top - 0.12], 'f', roof, w * 7, 30)}{face(V.poly([[x + w, 4, h], [x + w, 0, h], [x + w, 2, h + top]]), 'r', wall)}
      {x > 12 && box(V, x + w * 0.7, 0.7, h + 0.6, 0.5, 0.5, 1, C.brick)}
      {Array.from({ length: floors * n }, (_, i) => <g key={i}>{pane(V, 'f', [x + ((i % n) + 0.5) * (w / n) - 0.36, 4, h - 0.35 - Math.floor(i / n) * 1.75], 72, 112, { shut })}</g>)}
      {put(V, 'f', at(2.75), R(8, 0, W - 16, 275), c)}{put(V, 'f', at(2.75), R(18, 9, W - 36, 40), '#ffffff')}
      {put(V, 'f', at(2.1), R(20, 0, W - 142, 158), '#c9ecf8')}{show && <g transform={V.matrix('f', at(0.52))} className="mv-in">{show}</g>}
      {put(V, 'f', at(2.1), R(W - 108, 0, 84, 210), door)}{put(V, 'f', at(2.1), R(W - 98, 10, 64, 120), '#c9ecf8')}{mark(V, 'f', at(2.1), `M${W - 36} 140L${W - 36} 156M26 158L${W - 124} 158`)}
      {board && <g transform={V.matrix('f', at(2.75))} className="mv-in">{board}</g>}
      {awn && G(pushed(V, 'x', [[4, 2.26], [4.95, 1.86], [4.95, 1.68], [4, 2.1]] as P2[], x + 0.12, x + w - 0.12, awn), <path d={Array.from({ length: Math.floor((w - 0.3) / 0.6) }, (_, i) => V.poly([[x + 0.42 + i * 0.6, 4, 2.27], [x + 0.72 + i * 0.6, 4, 2.27], [x + 0.72 + i * 0.6, 4.95, 1.87], [x + 0.42 + i * 0.6, 4.95, 1.87]])).join('')} className="t n" fill="#ffffff" />)}
    </It>
  );
}
const bread = (x: number, y: number, r = 0) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>{f('M-32 0Q-30 -9 0 -9Q30 -9 32 0Q30 8 0 8Q-30 8 -32 0Z', C.wood)}{line('M-14 -7l-6 12M2 -8l-6 14M18 -7l-6 13', 3)}</g>;
export const Rue = ({ half }: { half?: 'l' | 'r' }) => {
  const L = half !== 'r', A = half !== 'l', p = V.p;
  return G(
    far({ w: 1000, town: TOWN, sea: 118, sun: [900, 78, 0.01], clouds: [[620, 104, 0.8], [900, 84, 1]], boats: [[560, 124, 0.8, C.coral]], near: x => (half === 'l' ? x < 540 : half === 'r' ? x > 460 : true) }),
    /* The church, further up */
    A && <It id="eglise">{box(B, 0, 0, 0, 4.4, 3, 2.6, '#ffffff')}{slope(B, [-0.1, 1.5, 4.6], [4.5, 1.5, 4.6], [0, 1.7, -2.1], 'f', C.brick, 3, 40)}{put(B, 'f', [0.6, 3, 1.9], `${O(40, 0, 26)}${O(150, 0, 26)}${O(260, 0, 26)}`, C.sun)}{box(B, -2, 0.4, 0, 2, 2.2, 4.3, '#ffffff')}{put(B, 'f', [-1, 2.6, 3.3], O(0, 0, 56), C.sun)}{mark(B, 'f', [-1, 2.6, 3.3], 'M0 0L0 -40M0 0L28 10', 1.3)}{put(B, 'f', [-1.45, 2.6, 1.8], 'M0 180L0 40Q45 -20 90 40L90 180Z', C.oak)}{face(B.poly([[-2.1, 2.7, 4.3], [0.1, 2.7, 4.3], [-1, 1.5, 6.7]]), 'f', '#7f95b8')}{face(B.poly([[0.1, 2.7, 4.3], [0.1, 0.3, 4.3], [-1, 1.5, 6.7]]), 'r', '#7f95b8')}<path d={`M${B.p(-1, 1.5, 6.7).join(' ')}v-14m-4 5h8`} className="o" /></It>,
    /* The ground */
    <Around from={2}>{slab(V, -4, 3, 42, 3.3, '#e9e2d3')}</Around>,
    <It id="rue">{slab(V, -4, 6.3, 42, 5.5, '#8d98ad')}{<path d={Array.from({ length: 20 }, (_, i) => V.poly([[-3 + i * 2, 8.98, 0], [-1.9 + i * 2, 8.98, 0], [-1.9 + i * 2, 9.12, 0], [-3 + i * 2, 9.12, 0]])).join('')} className="t n" fill="#ffffff" />}</It>,
    <It id="trottoir">{box(V, -4, 11.8, -0.16, 42, 1.9, 0.16, '#e9e2d3')}{mark(V, 'g', [-4, 11.8, 0], Array.from({ length: 28 }, (_, i) => `M${i * 150} 0L${i * 150} 190`).join(''))}</It>,
    <Around from={3}>{slab(V, -4, 13.7, 48, 34, C.sand)}</Around>,
    L && shop('boulangerie', -0.6, 4.2, { c: C.brick, wall: '#fff3d9', h: 5.2, roof: C.brick, awn: C.coral, shut: C.sea, show: <>{bread(70, -18, -8)}{bread(70, -46, 6)}{bread(160, -20, 4)}{bread(160, -50, -6)}{bread(110, -82, 0)}</>, sign: <path d="M150 42Q160 14 200 12Q240 14 250 42Q236 44 230 34Q216 28 200 29Q184 28 170 34Q164 44 150 42Z" className="f" fill={C.wood} /> }),
    L && shop('pharmacie', 3.6, 4.1, { c: '#ffffff', wall: '#cfe9d3', h: 5.2, roof: C.coral, awn: C.sea, door: C.leaf, show: G(f('M36 0V-80H86V0Z', C.coral), f('M104 0V-54H140V0Z', C.sun), f('M160 0V-100H208V0Z', C.sea)) }),
    L && shop('banque', 7.7, 4.1, { c: '#5b6787', wall: C.sand, h: 5.2, roof: '#7f95b8', door: C.sun, show: G(f('M150 -30H214V-116H150Z', C.sea), f('M160 -80H204V-106H160Z', '#ffffff'), line('M162 -50H202', 6)), sign: <text x="200" y="43" fontSize="42" textAnchor="middle" className="mv-paint" fill={C.leaf}>€</text> }),
    L && shop('coiffeur', 11.8, 4.1, { c: C.rose, wall: '#ffffff', h: 5.2, roof: C.brick, shut: C.coral, door: C.coral, show: G(f('M52 0V-60Q50 -110 84 -112Q118 -110 116 -60V0Z', C.lilac), f('M150 0V-60Q148 -110 182 -112Q216 -110 214 -60V0Z', C.lilac)), sign: <g transform="translate(200 29)"><path d="M-34 -12L24 10M-34 12L24 -10" className="o" style={{ strokeWidth: 7 }} /><circle cx="32" cy="12" r="9" className="o" style={{ strokeWidth: 5 }} /><circle cx="32" cy="-12" r="9" className="o" style={{ strokeWidth: 5 }} /></g> }),
    A && shop('poste', 16.2, 4.1, { c: C.sun, wall: '#fbe6c0', h: 5.2, roof: '#7f95b8', shut: C.sea, door: C.sea, show: G(f('M30 0V-70H200V0Z', C.wood), f('M60 -70V-116H140V-70Z', '#ffffff'), line('M60 -116L100 -88L140 -116', 4)), sign: <><path d="M160 14H240V46H160Z" className="f" fill="#ffffff" />{line('M160 14L200 34L240 14', 4)}</> }),
    A && shop('librairie', 20.3, 4.1, { c: C.leaf, wall: '#ffffff', h: 5.2, roof: C.coral, awn: C.leaf, show: <>{[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${26 + i * 36} 0V${-60 - (i * 13) % 30}h26V0Z`} className="f" fill={[C.coral, C.sea, C.sun, C.lilac, C.leaf, C.rose][i]} />)}</>, sign: <><path d="M200 48Q178 34 160 42V14Q180 8 200 20Q220 8 240 14V42Q222 34 200 48Z" className="f" fill="#ffffff" />{line('M200 20V48', 3)}</> }),
    A && shop('cinema', 24.4, 4.1, { c: '#7a4f9e', wall: '#fff3d9', h: 5.2, roof: C.brick, awn: undefined, n: 2, show: G(f('M20 -10H110V-140H20Z', C.sea), f('M65 -110L96 -40H34Z', C.sun), f('M130 -10H220V-140H130Z', C.coral), heart(175, -76, 5, '#ffffff')), sign: <>{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={40 + i * 33} cy="29" r="9" className="f" fill={C.sun} />)}</> }),
    A && <g>{shop('hotel', 28.5, 4.8, { c: C.deep, wall: '#f3c9bd', h: 6.4, roof: '#7f95b8', shut: C.leaf, n: 3, show: G(f('M40 -20H220V-60H40Z', C.oak), f('M80 -60v-26q14 -20 28 0v26z', C.sun)), sign: <>{[0, 1, 2, 3].map(i => <path key={i} transform={`translate(${130 + i * 42} 29)`} d="M0 -15L4.6 -5L15 -4L7 3L10 14L0 8L-10 14L-7 3L-15 -4L-4.6 -5Z" className="f" fill={C.sun} />)}<text x="318" y="42" fontSize="36" className="mv-paint" fill={INK}>H</text></> })}</g>,
    L && <Around from={3}><g transform={V.matrix('f', [3.6, 4.9, 3.5])}><path d="M-30 -30V-62H2V-94H34V-62H66V-30H34V2H2V-30Z" className="f" fill={C.leaf} /></g></Around>,
    /* The far pavement */
    L && <Around from={5}>{folk(V, 1.4, 5.5, { look: CAST.rosa, flip: true, mood: 'smile', pose: { b: [[13, -68], [10, -54]] } })}{folk(V, 10.6, 5.4, { look: CAST.emil, pose: { l: [[-5, -27], [-11, -6]], m: [[5, -27], [9, -4]] } })}</Around>,
    A && <It id="facteur">{folk(V, 19.4, 5.6, { look: { ...CAST.hugo, hat: C.sea, top: C.sea, cut: 'shirt', low: INK }, mood: 'smile', pose: { a: [[-13, -67], [-14, -52]], b: [[15, -70], [22, -72]], hb: 'fist' }, near: f('M-13 -6H8V14H-13Z', C.sun), far: f('M-8 -7H8V4H-8Z', '#ffffff') }, 1.8)}</It>,
    A && <Around from={6}>{folk(V, 26.6, 5.4, { look: CAST.lin, flip: true, mood: 'laugh' })}{folk(V, 27.6, 5.4, { look: CAST.tom, mood: 'smile' })}</Around>,
    /* The road, its far side first */
    L && <It id="passage">{zebra(V, 10.9, 6.4, 2, 5.3, 6)}</It>,
    L && <It id="voiture">{car(V, 13.1, 6.8, { flip: true })}</It>,
    L && <It id="trottinette">{scooter(V, 14.2, 10.9, C.leaf)}{folk(V, 14.55, 10.86, { look: { ...CAST.jade }, pose: { a: [[10, -68], [18, -60]], b: [[14, -68], [20, -60]], ha: 'fist', hb: 'fist' } }, 1.72)}</It>,
    A && <It id="camion">{truck(V, 23.6, 6.7, { flip: true, c: C.coral })}{put(V, 'f', [25.3, 8.8, 2.95], 'M120 180Q110 90 190 84Q240 40 300 84Q370 90 350 180Z', C.leaf, ' n')}</It>,
    L && <It id="pieton">{folk(V, 11.9, 8.8, { look: { ...CAST.sam, top: C.lilac }, flip: true, pose: { l: [[-6, -27], [-13, -8]], m: [[6, -27], [11, -3]], a: [[-13, -67], [-17, -56]], b: [[13, -68], [17, -58]] }, mood: 'calm' }, 1.8)}</It>,
    A && <It id="policier">{folk(V, 22, 8.6, { look: { ...CAST.leon, hair: 'cap', hat: INK, beard: undefined, top: '#7fb6dd', cut: 'shirt', low: INK, shoes: INK }, mood: 'calm', pose: { a: [[-20, -76], [-34, -77]], b: [[14, -84], [15, -100]], ha: 'flat', hb: 'flat' } }, 1.85)}</It>,
    L && <It id="bus">{bus(V, 2.2, 9.3, { on: put(V, 'f', [2.2, 11.5, 2.6], R(20, 4, 150, 26), INK) })}<text transform={V.matrix('f', [3.15, 11.5, 2.36])} fontSize="26" textAnchor="middle" fill={C.sun} className="mv-paint">12</text></It>,
    A && <It id="taxi">{taxi(V, 17, 9.4)}</It>,
    A && <It id="moto">{moto(V, 27.4, 10.6, C.coral, { look: { ...CAST.ana, hair: 'cap', hat: C.sun }, mood: 'smile' })}</It>,
    /* The near pavement, the square */
    L && <It id="arret">{box(V, -0.5, 12, 0, 2.6, 0.12, 0.1, C.stone)}{put(V, 'f', [-0.5, 12.05, 2.2], R(0, 0, 260, 200), '#cfeaf5')}{mark(V, 'f', [-0.5, 12.05, 2.2], 'M130 0L130 200')}{box(V, -0.3, 12.1, 0.42, 1.6, 0.4, 0.07, C.wood)}{rod(V, [2.1, 13, 0], [2.1, 13, 2.2], 0.06, C.deep)}{rod(V, [-0.5, 13, 0], [-0.5, 13, 2.2], 0.06, C.deep)}{box(V, -0.7, 11.9, 2.2, 3, 1.3, 0.12, C.deep)}{sign(V, 2.7, 12.6, C.sea, RR(-20, -16, 40, 28, 5) + O(-10, 14, 5) + O(10, 14, 5))}</It>,
    L && <Around from={4}>{folk(V, 0.4, 13.1, { look: CAST.awa, mood: 'calm' })}{folk(V, 1.3, 13.2, { look: CAST.noe, mood: 'smile' }, 1.2)}</Around>,
    L && <It id="feu">{lights(V, 10.5, 12.5)}</It>,
    L && <It id="place">{put(V, 'g', [6.2, 17.6, 0.01], O(0, 0, 420), '#f3cfa0')}{put(V, 'g', [6.2, 17.6, 0.01], O(0, 0, 350), '#ffe9c2')}{mark(V, 'g', [6.2, 17.6, 0.01], Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283; return `M${(Math.cos(a) * 200).toFixed(1)} ${(Math.sin(a) * 200).toFixed(1)}L${(Math.cos(a) * 420).toFixed(1)} ${(Math.sin(a) * 420).toFixed(1)}`; }).join(''))}</It>,
    L && <It id="fontaine">{shade(V, 5, 16.6, 0, 2.6, 2, 0.6)}{turned(V, 6.2, 17.6, 0, [[1.7, 0], [1.75, 0.55]], '#ffffff', { open: '#8fd3ee' })}{turned(V, 6.2, 17.6, 0.3, [[0.3, 0], [0.18, 0.8], [0.8, 1.1], [0.86, 1.2]], '#ffffff', { open: '#8fd3ee' })}{tube(V, 6.2, 17.6, 1.4, 0.09, 0.5, '#ffffff')}<path d={[[-1, 0], [-0.6, 0.3], [0.6, 0.3], [1, 0]].map(([dx, dy]) => { const [a, b] = p(6.2, 17.6, 1.95), [c, d] = p(6.2 + dx * 1.2, 17.6 + dy * 2, 0.55); return `M${a} ${b}Q${(a + c) / 2} ${b - 26} ${c} ${d}`; }).join('')} className="o" style={{ stroke: '#4fb0dc', strokeWidth: 2.4 }} /></It>,
    L && <It id="lampadaire">{streetLamp(V, 12.4, 15.4, 0, 3.5)}</It>,
    L && <Around from={6}>{folk(V, 3.2, 18.4, { look: CAST.lola, mood: 'laugh', pose: { a: [[-14, -82], [-18, -96]], b: [[14, -82], [18, -96]], ha: 'flat', hb: 'flat' } }, 1.2)}{folk(V, 15, 16.6, { look: WHO.zelie, mood: 'smile', pose: { b: [[13, -72], [20, -80]], hb: 'point' } }, 1.75)}</Around>,
    L && <Pigeon x={p(9, 18.6)[0]} y={p(9, 18.6)[1]} s={1} />,
    A && <Around from={4}>{<path d={V.poly([[26, 13.9, 0], [38, 13.9, 0], [38, 20, 0], [26, 20, 0]])} className="t" fill="#aab3c4" />}{mark(V, 'g', [26, 13.9, 0], 'M0 0L0 600M260 0L260 600M520 0L520 600', 2)}</Around>,
    A && <It id="parking">{car(V, 28.9, 14.2, { c: C.leaf })}{sign(V, 26.8, 14, C.sea, 'M-14 20L-14 -20L4 -20Q18 -19 18 -7Q18 6 4 6L-4 6L-4 20ZM-4 -11L-4 -3L3 -3Q8 -3 8 -7Q8 -11 3 -11Z', '#ffffff', 2.4, true)}</It>,
    A && <It id="kiosque">{kiosk(V, 22, 14, G(<g transform={V.matrix('f', [22, 15.7, 1.9])}>{[[24, 12, C.coral], [62, 12, C.sea], [100, 12, C.sun], [138, 12, '#ffffff']].map(([x, y, c]) => <path key={x as number} d={`M${x} ${y}h30v40h-30z`} className="f" fill={c as string} />)}</g>, <g transform={V.matrix('f', [22, 15.7, 0.78])}>{f('M12 0h50v60h-50z', '#ffffff')}{f('M72 0h50v60h-50z', '#ffffff')}{line('M20 12h34M20 22h34M20 32h20M80 12h34M80 22h34M80 32h20', 2)}</g>))}</It>,
    A && <It id="touriste">{folk(V, 20, 15.8, { look: { ...CAST.paul, hair: 'cap', hat: C.sand, top: C.coral, cut: 'stripes', more: '#ffffff', big: 1.24 }, mood: 'oh', pose: { a: [[-14, -68], [2, -64]], b: [[14, -68], [8, -62]], ha: 'fist', hb: 'fist' }, near: f('M-14 -14L14 -18V6L-14 10Z', '#ffffff') }, 1.75)}</It>,
    A && <It id="panneau">{rod(V, [33 - 1.4, 12.7, 0], [33 - 1.4, 12.7, 2.7], 0.07, C.stone)}{put(V, 'f', [31.6, 12.8, 2.7], 'M-90 0L20 0L20 34L-90 34L-108 17Z', C.sea)}{put(V, 'f', [31.6, 12.8, 2.2], 'M-20 0L70 0L88 17L70 34L-20 34Z', C.leaf)}{mark(V, 'f', [31.6, 12.8, 2.7], 'M-74 17L4 17M-6 67L58 67', 2)}</It>,
  );
};
