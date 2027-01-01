// Chapter 2. The breakfast table of the house, seen from above, with those who reach for things. 1000 x 700.
import { C, INK, view, type P2 } from '../axo';
import { arm, baguette, bottle, bowl, cake, croissant, cup, eggCup, flatOn, FORK, glass, jar, KNIFE, lay, loaf, moka, napkin, packet, plate, slice, SPOON, steam, teapot, tool } from '../food';
import { Around, It } from '../it';
import { blot, box, G, line, mark, O, put, R, rod, RR, shade, turned, words } from '../solid';
import { Pigeon } from '../town';

const V = view(6, 57, 385, 30, 86);
/** The place on the table that is under a point of the picture. */
const g = (X: number, Y: number): P2 => { const a = (X - 30) / V.s, b = (Y - 86) / (V.s * V.se); return [a * V.ca + b * V.sa, b * V.ca - a * V.sa]; };
type T3 = [number, number, number];
const at = (X: number, Y: number, z = 0): T3 => [...g(X, Y), z];
const floor = () => {
  const d: string[] = []; for (let i = -6; i < 16; i++) for (let j = -5; j < 3; j++) if ((i + j) % 2) d.push(R(i * 30, j * 30, 30, 30));
  return G(<path d="M0 0H1000V260H0Z" className="t n" fill="#f6ead2" />, <path d={V.on('g', [0, 0, -0.74], d.join(''))} className="t n" fill="#ecd6ae" />);
};
/** The chairs on the other side: their backs. */
const chair = (x: number, c: string) => G(rod(V, [x, -0.2, -0.7], [x, -0.24, 0.06], 0.035, c), rod(V, [x + 0.42, -0.2, -0.7], [x + 0.42, -0.24, 0.06], 0.035, c), box(V, x - 0.02, -0.26, -0.1, 0.46, 0.035, 0.2, c), box(V, x - 0.02, -0.26, -0.38, 0.46, 0.035, 0.1, c));
function cloth() {
  let a = '', b = ''; for (let i = 0; i < 26; i++) a += R(i * 14 + 4, 0, 5, 220); for (let j = 0; j < 16; j++) b += R(-20, j * 14 + 4, 400, 5);
  let hem = ''; for (let i = 0; i < 24; i++) hem += `L${i * 14 - 13} 13Q${i * 14 - 6} 19 ${i * 14 + 1} 13`;
  return G(put(V, 'g', [-0.2, 0, 0], R(0, 0, 360, 220), '#ffffff'), <path d={V.on('g', [-0.2, 0, 0], a)} className="t n" fill="#f7a18c" fillOpacity=".5" />, <path d={V.on('g', [-0.2, 0, 0], b)} className="t n" fill="#f7a18c" fillOpacity=".5" />, mark(V, 'g', [-0.2, 0, 0], 'M0 0L360 0', 1.6), mark(V, 'g', [-0.2, 0, 0], `M-13 3${hem}`.replace(/13Q/g, '3Q').replace(/ 19 /g, ' 8 ').replace(/ 13(?=L|$)/g, ' 3')));
}
const steamOn = (X: number, Y: number, z: number, k = 1) => steam(V, ...g(X, Y), z, k);

export function Left() {
  return G(
    <It id="plateau">{put(V, lay(-3), at(148, 168, 0.02), RR(-30, -15, 60, 30, 5), C.sea)}{put(V, lay(-3), at(148, 168, 0.03), RR(-27.6, -12.8, 55.2, 25.6, 4), '#7fc0e2')}{mark(V, lay(-3), at(148, 168, 0.03), 'M-20 8Q-8 -8 4 6T24 -6M-24 -8L-18 -8M16 8L22 8')}{rod(V, at(46, 150, 0.04), at(38, 158, 0.06), 0.02, C.deep, at(38, 178, 0.06), at(46, 186, 0.04))}{rod(V, at(250, 146, 0.04), at(258, 154, 0.06), 0.02, C.deep, at(258, 174, 0.06), at(250, 182, 0.04))}</It>,
    <It id="theiere">{teapot(V, ...at(104, 172, 0.03), C.leaf)}</It>,
    <It id="the">{packet(V, ...at(172, 152, 0.03), 0.11, 0.08, 0.13, C.lilac, G(put(V, 'f', [g(172, 152)[0] + 0.015, g(172, 152)[1] + 0.08, 0.14], O(4, 4.6, 3.4), '#ffffff'), words(V, 'f', [g(172, 152)[0] + 0.055, g(172, 152)[1] + 0.08, 0.077], 'thé', 3.4, C.ink)))}</It>,
    <It id="lait">{bottle(V, ...at(292, 186), '#ffffff', 0.27, 0.042, '#cfe8f3', C.sea)}</It>,
    <It id="miel">{jar(V, ...at(346, 176), C.sun, '#ffffff', '#fff3d9')}{(() => { const [x, y] = g(346, 176); return mark(V, 'f', [x - 0.02, y + 0.042, 0.062], 'M0 0L2 -1.4L4 0L4 2.4L2 3.8L0 2.4Z'); })()}</It>,
    <It id="confiture">{jar(V, ...at(398, 192), '#d7352f', C.coral)}{(() => { const [x, y] = g(398, 192); return G(put(V, 'f', [x - 0.018, y + 0.042, 0.064], 'M1.8 0C4 0 4.6 1.6 3.6 3L1.8 5L0 3C-1 1.6 -.4 0 1.8 0Z', '#e8412f'), mark(V, 'f', [x - 0.018, y + 0.042, 0.064], 'M.6 0L1.8 1L3 0')); })()}</It>,
    <It id="beurre">{(() => { const [x, y] = g(438, 236); return G(shade(V, x - 0.02, y - 0.02, 0, 0.2, 0.13, 0.03), box(V, x - 0.02, y - 0.02, 0, 0.2, 0.13, 0.015, '#ffffff'), box(V, x + 0.01, y, 0.015, 0.13, 0.075, 0.05, '#ffe08a'), mark(V, 'g', [x + 0.01, y, 0.066], 'M3 0L3 7.5M6 0L6 7.5M9 0L9 7.5')); })()}</It>,

    <It id="assiette">{plate(V, ...at(112, 332), 0.165, '#ffffff')}{mark(V, 'g', at(112, 332, 0.022), `${O(0, 0, 14.4)}`, 1.6)}</It>,
    <It id="tartine">{slice(V, ...at(96, 326, 0.02), -18, '#ffe08a', 0.95)}{slice(V, ...at(134, 334, 0.03), 14, '#d7352f', 0.95)}</It>,
    <It id="fourchette">{tool(V, ...at(30, 336), -4, FORK)}</It>,
    <It id="couteau">{tool(V, ...at(196, 330), 6, KNIFE, C.stone, C.coral)}</It>,
    <It id="bol">{bowl(V, ...at(272, 330), 0.088, 0.085, C.sea, '#ffffff', '#c79262')}{steamOn(272, 296, 0)}</It>,
    <It id="cuillere">{tool(V, ...at(332, 322), 8, SPOON)}</It>,
    <It id="serviette">{napkin(V, ...at(410, 332), 10, C.sun, 1.25)}</It>,

    <It id="soucoupe">{plate(V, ...at(84, 474), 0.1, C.rose)}</It>,
    <It id="tasse">{cup(V, ...at(82, 470, 0.02), C.rose, '#c07a3a', 0.054, 0.075)}</It>,
    <It id="sucre">{(() => { const [x, y] = g(150, 520); return G(bowl(V, x, y, 0, 0.058, 0.045, C.sun, '#ffffff'), ...[[-3, -2], [1, -3], [-1, 1], [3, 0]].map(([a, b], i) => <g key={i}>{box(V, x + a / 100 - 0.008, y + b / 100 - 0.008, 0.03 + (i > 1 ? 0.012 : 0), 0.022, 0.018, 0.018, '#ffffff')}</g>)); })()}</It>,
    <It id="jus">{glass(V, ...at(186, 470), '#ff9f2e', 0.14, 0.044)}{(() => { const [x, y] = g(186, 470); return G(put(V, 'g', [x + 0.03, y + 0.01, 0.142], `${O(0, 0, 3.6)}`, '#ffb347'), mark(V, 'g', [x + 0.03, y + 0.01, 0.142], 'M-3 0L3 0M0 -3L0 3M-2 -2L2 2M-2 2L2 -2')); })()}</It>,
    <It id="oeuf">{eggCup(V, ...at(248, 476), C.leaf)}</It>,
    <It id="yaourt">{(() => { const [x, y] = g(318, 474); return G(blot(V, x, y, 0, 0.04, 0.08), turned(V, x, y, 0, [[0.036, 0], [0.046, 0.08]], '#ffffff', { open: '#fdeef0' }), turned(V, x, y, 0.024, [[0.0385, 0], [0.043, 0.034]], C.lilac), rod(V, [x, y, 0.07], [x + 0.05, y - 0.02, 0.17], 0.01, C.stone)); })()}</It>,
    <It id="cereales">{(() => { const [x, y] = g(392, 470); return G(shade(V, x, y, 0, 0.21, 0.075, 0.3), box(V, x, y, 0, 0.21, 0.075, 0.3, C.sun), put(V, 'f', [x, y + 0.075, 0.3], 'M0 16Q10 10 21 15L21 30L0 30Z', C.coral), words(V, 'f', [x + 0.105, y + 0.075, 0.22], 'céréales', 4.4, C.ink), ...[[4, 21], [9, 19], [14, 22], [8, 25], [17, 26], [4, 27]].map(([a, b], i) => <g key={i}>{put(V, 'f', [x + a / 100, y + 0.075, 0.3 - b / 100], `${O(0, 0, 1.6)}${O(0, 0, 0.6)}`, C.wood)}</g>)); })()}</It>,
  );
}
export function Right() {
  return G(
    <It id="carafe">{(() => { const [x, y] = g(560, 236); return G(blot(V, x, y, 0, 0.06, 0.24), turned(V, x, y, 0, [[0.066, 0], [0.07, 0.08], [0.03, 0.17], [0.034, 0.25]], '#dff1f8', { soft: true, open: '#ffffff' }), turned(V, x, y, 0.005, [[0.064, 0], [0.068, 0.075], [0.052, 0.11]], '#8fd0e6', { soft: true })); })()}</It>,
    <It id="verre">{glass(V, ...at(628, 244), '#8fd0e6', 0.125, 0.04)}</It>,
    <It id="cafetiere">{moka(V, ...at(714, 252), '#b9c4d2')}</It>,
    <It id="cafe">{plate(V, ...at(826, 300), 0.075, '#ffffff')}{cup(V, ...at(824, 298, 0.015), '#ffffff', '#4a2c1c', 0.044, 0.06)}{steamOn(824, 268, 0, 0.9)}</It>,
    <It id="bouteille">{bottle(V, ...at(902, 250), '#ff9f2e', 0.31, 0.044, '#ffffff', C.leaf)}{(() => { const [x, y] = g(902, 250); return put(V, 'f', [x - 0.004, y + 0.045, 0.1], O(0, 0, 2.6), '#ff9f2e'); })()}</It>,
    <It id="grillepain">{(() => { const [x, y] = g(906, 318); return G(shade(V, x, y, 0, 0.27, 0.17, 0.17), box(V, x, y, 0, 0.27, 0.17, 0.17, C.coral), put(V, 'g', [x + 0.03, y + 0.03, 0.172], `${R(0, 0, 21, 3.6)}${R(0, 7, 21, 3.6)}`, INK), put(V, 'f', [x + 0.05, y + 0.05, 0.25], 'M0 8L0 2Q0 -1 4 -1L12 -1Q16 -1 16 2L16 8Z', '#e0a45c'), put(V, 'f', [x + 0.05, y + 0.12, 0.24], 'M0 7L0 2Q0 -1 4 -1L12 -1Q16 -1 16 2L16 7Z', '#e0a45c'), put(V, 'f', [x + 0.21, y + 0.17, 0.12], R(0, 0, 3, 6), INK)); })()}</It>,

    <It id="corbeille">{(() => { const [x, y] = g(570, 372); return G(blot(V, x, y, 0, 0.17, 0.08), turned(V, x, y, 0, [[0.14, 0], [0.175, 0.075]], C.wood, { open: '#c98645' }), mark(V, 'g', [x, y, 0.076], O(0, 0, 16)), put(V, 'g', [x, y, 0.05], 'M-14 -4L-4 -14L10 -11L15 2L6 14L-10 12Z', '#ffffff')); })()}</It>,
    <It id="croissant">{croissant(V, ...at(548, 352, 0.05), -20, 0.95)}{croissant(V, ...at(598, 362, 0.05), 30, 0.95)}{croissant(V, ...at(566, 384, 0.07), 176, 0.95)}</It>,
    <It id="planche">{put(V, lay(-6), at(738, 402, 0.004), RR(-27, -16, 60, 32, 3), '#a9713c')}{put(V, lay(-6), at(738, 402, 0.024), `${RR(-27, -16, 60, 32, 3)}`, C.wood)}{put(V, lay(-6), at(738, 402, 0.026), O(29, 0, 1.8), '#8a5a30')}{mark(V, lay(-6), at(738, 402, 0.026), 'M-24 -9Q0 -12 24 -8M-24 -2L-16 -2M10 10Q20 8 28 9')}</It>,
    <It id="pain">{loaf(V, ...at(704, 398, 0.026), '#c98645')}{slice(V, ...at(776, 396, 0.026), 20, '', 0.9)}{slice(V, ...at(792, 406, 0.036), 32, '', 0.9)}</It>,
    <It id="brioche">{(() => { const [x, y] = g(910, 440); return G(plate(V, x, y, 0, 0.11, C.sea), turned(V, x, y, 0.02, [[0.05, 0], [0.078, 0.04], [0.07, 0.07], [0, 0.095]], '#e5a24f', { soft: true }), turned(V, x, y, 0.1, [[0.028, 0], [0.032, 0.02], [0, 0.042]], '#c98645', { soft: true }), mark(V, 'f', [x - 0.05, y + 0.06, 0.05], 'M0 0L-1 -4M3.4 1L3 -4M7 1L7.4 -4M10 0L11 -4')); })()}</It>,

    <It id="sel">{salt(538, 482, '#ffffff', 'S')}</It>,
    <It id="poivre">{salt(576, 492, '#5b6787', 'P')}</It>,
    <It id="baguette">{baguette(V, ...at(708, 482), -3, 62)}</It>,
    <It id="crepe">{plate(V, ...at(846, 522), 0.14, '#ffffff')}{[0, 1, 2, 3].map(i => <g key={i}>{turned(V, ...at(846 + (i % 2) * 3, 520, 0.018 + i * 0.011), [[0.106, 0], [0.108, 0.01]], '#f2c879')}</g>)}{mark(V, 'g', at(848, 520, 0.063), 'M-5 -3Q-3 -6 1 -5M2 3Q5 4 7 1M-7 4Q-4 6 -2 5')}</It>,
    <It id="chocolat">{(() => { const [X, Y] = [590, 546]; return G(flatOn(V, ...at(X, Y), 7, 'M-13 -6L13 -6L13 6L-13 6Z', '#7a4526', 'M-4.4 -6L-4.4 6M4.2 -6L4.2 6M-13 0L13 0'), put(V, lay(7), at(X, Y, 0.012), 'M-14 -7L-2 -7L-4 -4L-1.6 -1L-4 2L-2 7L-14 7Z', C.lilac)); })()}</It>,
    <It id="gateau">{plate(V, ...at(950, 520), 0.15, C.sun)}{cake(V, ...at(950, 516, 0.02), 0.118)}</It>,
  );
}
function salt(X: number, Y: number, c: string, l: string) { const [x, y] = g(X, Y); return G(blot(V, x, y, 0, 0.022, 0.1), turned(V, x, y, 0, [[0.026, 0], [0.019, 0.07]], c), turned(V, x, y, 0.07, [[0.021, 0], [0.019, 0.02], [0, 0.03]], C.stone, { soft: true }), words(V, 'f', [x, y + 0.026, 0.02], l, 3, c === '#ffffff' ? INK : '#ffffff'), line('')); }
/** Those who eat: one sees their hands only. */
const Hands = ({ half }: { half?: 'l' | 'r' }) => (
  <>
    {half !== 'r' && <Around from={9}>{arm(V, ...at(226, 404, 0.03), 86, '#f2c19c', '#b9a1dc', { long: 90 })}</Around>}
    <Around from={5}>{arm(V, ...at(506, 424, 0.05), 6, '#d99a6c', '#46a86c', { long: 80, stripes: '#a9d98a' })}</Around>
    {half !== 'l' && <><Around from={4}>{arm(V, ...at(676, 512, 0.04), -4, '#d99a6c', '#ffffff', { grip: true, long: 60, stripes: '#2f8fc4' })}</Around><Around from={8}>{arm(V, ...at(764, 226, 0.09), 212, '#a96a44', '#ffc83d', { grip: true, flip: true, long: 110 })}</Around></>}
  </>
);
export const Table = ({ half }: { half?: 'l' | 'r' }) => (
  <>
    <Around from={3}>{floor()}</Around>
    <Around from={6}>{half !== 'r' && chair(0.86, C.leaf)}{chair(1.36, C.coral)}{half !== 'l' && chair(2.14, C.sun)}</Around>
    <It id="nappe">{cloth()}</It>
    {half !== 'l' && <Pigeon x={966} y={214} s={1.3} flip />}
    {half !== 'r' && Left()}{half !== 'l' && Right()}
    <Hands half={half} />
  </>
);
