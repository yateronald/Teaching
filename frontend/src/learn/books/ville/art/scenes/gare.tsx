// Chapter 11: the station at ten past three, seen from the hotel across the tracks. 1000 x 700.
import { C, INK, view, type P2 } from '../axo';
import { f } from '../clothes';
import { rowsOf, far } from '../far';
import { man, type Who } from '../facade';
import { Around, Clip, It } from '../it';
import { CAST, POSES, WHO } from '../people';
import { box, face, G, line, mark, O, pushed, put, R, rod, RR, shade, tube } from '../solid';
import { folk, slab } from '../street';
import { pane, Pigeon, slope } from '../town';

const V = view(9, 32, 38, 50, 205), P = V.p, SEA = '#a9dcf0';
const TOWN = rowsOf({ w: 1000, from: 150, rows: 3, seed: 33, step: 30, skip: (x, y) => x < 470 || y > 150 + x * 0.075 });
const body = (x: number, y: number, z: number, pts: string, c: string) => put(V, 'f', [x, y, z], pts, c);
/** A carriage on the track whose front side is y. */
const coach = (x: number, y: number, L: number, c: string, band: string) => G(
  box(V, x, y - 2, -0.4, L, 2, 2.7, c), body(x, y, 2.3, R(0, 30, L * 100, 92), band),
  ...Array.from({ length: Math.floor((L - 1) / 1) }, (_, i) => <g key={i}>{body(x, y, 2.3, RR(26 + i * 100 + (i > 1 ? 40 : 0), 42, 76, 62, 8), SEA)}</g>), body(x, y, 2.3, R(222, 34, 50, 200), '#ffffff'), body(x, y, 2.3, RR(230, 44, 34, 66, 5), SEA), mark(V, 'f', [x, y, 2.3], `M0 150L${L * 100} 150`), pushed(V, 'x', [[y - 1.7, 2.3], [y - 0.3, 2.3], [y - 0.5, 2.5], [y - 1.5, 2.5]] as P2[], x + 0.4, x + L - 0.4, C.stone));
const rails = (y: number, a: number, b: number) => G(<path d={Array.from({ length: Math.floor((b - a) / 0.55) }, (_, i) => V.poly([[a + i * 0.55, y - 1.85, -0.7], [a + 0.24 + i * 0.55, y - 1.85, -0.7], [a + 0.24 + i * 0.55, y - 0.1, -0.7], [a + i * 0.55, y - 0.1, -0.7]])).join('')} className="t" fill={C.oak} />, ...[y - 1.6, y - 0.45].map(q => <path key={q} d={V.poly([[a, q, -0.6], [b, q, -0.6], [b, q + 0.13, -0.6], [a, q + 0.13, -0.6]])} className="f" fill={C.stone} />));
const bag = (x: number, y: number, z: number, w: number, h: number, c: string) => G(box(V, x, y, z, w, 0.34, h, c), mark(V, 'f', [x, y + 0.34, z + h], `M${w * 28} 6L${w * 28} ${h * 100 - 6}M${w * 72} 6L${w * 72} ${h * 100 - 6}`), put(V, 'f', [x, y + 0.34, z + h], RR(w * 36, -9, w * 28, 9, 3), INK));
export const Gare = ({ half }: { half?: 'l' | 'r' }) => {
  const L = half !== 'r', A = half !== 'l', near = (x: number) => (half === 'l' ? x < 540 : half === 'r' ? x > 460 : true);
  const who = (x: number, y: number, w: Who, high = 1.72) => folk(V, x, y, w, high);
  const [cx, cy] = P(17.3, 11.9, 0.86);
  return G(
    far({ w: 1000, town: TOWN, sea: 126, sun: [560, 124, 0.01], clouds: [[610, 112, 0.8], [724, 106, 0.8]], boats: [], near }),
    A && <It id="avion"><g transform="translate(880 66) rotate(-9) scale(.68)">{f('M-70 4Q-74 -8 -58 -9H44Q66 -8 74 4Q66 12 48 12H-52Q-66 12 -70 4Z', '#ffffff')}{f('M-68 -4L-84 -34H-66L-46 -9Z', C.coral)}{f('M-18 6L-44 34H-26L18 7Z', C.coral)}{f('M-10 -8L-26 -24H-14L10 -9Z', C.coral)}{f('M50 -7Q62 -5 67 0H50Z', SEA)}{line('M-44 0H40', 3)}{line('M-92 10H-130M-96 2H-120')}</g></It>,
    /* The street behind, and its tram */
    A && G(<Around from={2}>{slab(V, 11.4, -1.6, 20, 4.1, '#8d98ad')}</Around>, <It id="tramway">{shade(V, 14.2, -0.4, 0, 9.4, 1.8, 0.8)}{coach2(14.2, 1.4)}</It>),
    /* Platform A */
    <Around from={2}>{slab(V, -4, 2.5, 34, 4.7, '#f1e8d6')}{mark(V, 'g', [-4, 2.5, 0], Array.from({ length: 34 }, (_, i) => `M${i * 100} 0L${i * 100} 470`).join('') + 'M0 235L3400 235')}</Around>,
    A && <Around from={3}>{box(V, 11.6, 2.4, 0, 16, 0.12, 0.62, C.leaf)}{mark(V, 'f', [11.6, 2.52, 0.62], Array.from({ length: 40 }, (_, i) => `M${i * 40} 0L${i * 40} 62`).join(''))}</Around>,
    /* The building */
    L && <It id="gare">
      {box(V, -2.5, -0.4, 0, 14, 2.9, 2.9, '#fbdcc4')}{slope(V, [-2.6, 1, 4], [11.6, 1, 4], [0, 1.65, -1.15], 'f', '#7f95b8', 5, 34)}{face(V.poly([[11.5, 2.5, 2.9], [11.5, -0.4, 2.9], [11.5, 1, 3.95]]), 'r', '#fbdcc4')}
      {[-1.2, 0.3, 8.6, 10.1].map(x => <g key={x}>{pane(V, 'f', [x, 2.5, 2.3], 76, 130, {})}</g>)}
      {pushed(V, 'y', [[2.6, 0], [7.8, 0], [7.8, 3.2], [5.2, 4.6], [2.6, 3.2]], -0.4, 2.8, '#ffffff')}
      {put(V, 'f', [2.6, 2.8, 4.6], 'M-20 146L260 -14L540 146L540 126L260 -34L-20 126Z', C.coral)}
      {put(V, 'f', [5.2, 2.8, 3.55], O(0, 0, 52), INK)}{put(V, 'f', [5.2, 2.8, 3.55], O(0, 0, 44), '#ffffff')}{mark(V, 'f', [5.2, 2.8, 3.55], 'M0 0L26 10M0 0L34 -14', 2.4)}
      {put(V, 'f', [3.9, 2.8, 2.86], R(0, 0, 260, 36), C.sea)}<text transform={V.matrix('f', [5.2, 2.8, 2.58])} fontSize="32" textAnchor="middle" className="mv-paint" fill="#ffffff" letterSpacing="8">GARE</text>
      {put(V, 'f', [5.05, 2.8, 2.3], 'M0 230L0 70Q60 -6 120 70L120 230Z', C.deep)}{mark(V, 'f', [5.05, 2.8, 2.3], 'M60 34L60 230')}
    </It>,
    L && <It id="guichet">{put(V, 'f', [2.95, 2.8, 2.3], RR(0, 0, 170, 150, 6), C.wood)}<Clip d={V.on('f', [2.95, 2.8, 2.3], R(12, 12, 146, 104))}>{put(V, 'f', [2.95, 2.8, 2.3], R(12, 12, 146, 104), '#fff0c9')}{man({ look: { ...CAST.ana, top: C.sea }, x: P(3.8, 2.8)[0], y: P(3.8, 2.8, -0.15)[1], high: 74, mood: 'smile' })}</Clip>{box(V, 2.85, 2.8, 0.98, 1.9, 0.2, 0.1, '#ffffff')}</It>,
    L && <It id="distributeur">{shade(V, 8.15, 2.6, 0, 1, 0.6, 1)}{box(V, 8.15, 2.6, 0, 1, 0.6, 1.72, C.sun)}{put(V, 'f', [8.15, 3.2, 1.72], RR(12, 14, 76, 54, 4), SEA)}{put(V, 'f', [8.15, 3.2, 1.72], R(14, 82, 40, 9), INK)}{put(V, 'f', [8.15, 3.2, 1.72], R(64, 78, 22, 26), '#ffffff')}{put(V, 'f', [8.15, 3.2, 1.72], R(16, 116, 68, 24), INK)}{put(V, 'f', [8.15, 3.2, 1.72], R(30, 120, 34, 26), '#ffffff')}</It>,
    L && <Around from={5}>{who(1.2, 3.5, { look: CAST.sam, mood: 'smile' })}{who(2.2, 3.4, { look: CAST.lin, flip: true, mood: 'laugh', pose: { b: [[14, -70], [18, -82]], hb: 'flat' } })}{who(9.75, 3.7, { look: CAST.tom, flip: true, pose: { b: [[13, -76], [22, -76]], hb: 'point' } })}</Around>,
    A && <It id="consigne">{shade(V, 21.6, 2.7, 0, 3.6, 0.8, 1)}{box(V, 21.6, 2.7, 0, 3.6, 0.8, 2, C.sea)}{Array.from({ length: 15 }, (_, i) => <g key={i}>{put(V, 'f', [21.6 + (i % 5) * 0.72, 3.5, 2 - Math.floor(i / 5) * 0.66], RR(6, 6, 60, 54, 3), [C.sun, '#ffffff', C.coral, '#ffffff', C.sun, '#ffffff', C.coral][(i * 3) % 7])}{put(V, 'f', [21.6 + (i % 5) * 0.72, 3.5, 2 - Math.floor(i / 5) * 0.66], O(54, 34, 4), INK)}</g>)}</It>,
    A && <It id="controleuse">{who(18.6, 4.4, { look: { ...CAST.jade, hair: 'cap', hat: C.deep, top: C.deep, cut: 'coat', low: C.deep, more: C.sun }, mood: 'smile', pose: { a: [[-12, -70], [0, -66]], b: [[14, -72], [6, -62]], ha: 'fist', hb: 'fist' }, on: f('M-1 -72H9V-60H-1Z', '#ffffff') }, 1.84)}</It>,
    A && <Around from={5}>{who(20.2, 4.2, { look: CAST.hugo, flip: true, mood: 'smile', pose: { a: [[-12, -68], [2, -70]], ha: 'fist' }, on: f('M2 -76H14V-68H2Z', C.sun) })}{who(13.6, 4.2, { look: WHO.mamie, mood: 'smile' })}{who(14.7, 4.4, { look: { ...CAST.mina }, mood: 'laugh', pose: { b: [[14, -82], [17, -98]], hb: 'flat' } }, 1.2)}</Around>,
    A && <It id="hautparleur">{tube(V, 16.4, 5.6, 0, 0.07, 3.1, C.stone)}{put(V, 'f', [16.4, 5.66, 3.2], 'M-10 -14L-10 14L-34 14L-34 -14Z', INK)}{put(V, 'f', [16.4, 5.66, 3.2], 'M-34 -16L-78 -38L-78 38L-34 16Z', C.sun)}{put(V, 'f', [16.4, 5.66, 3.2], 'M10 -14L34 -16L78 -38L78 38L34 16L10 14Z', C.sun)}{mark(V, 'f', [16.4, 5.66, 3.2], 'M92 -26Q108 0 92 26M108 -40Q134 0 108 40M-92 -26Q-108 0 -92 26M-108 -40Q-134 0 -108 40', 1.4)}</It>,
    /* The tracks */
    <Around from={2}>{face(V.poly([[-4, 7.2, 0], [30, 7.2, 0], [30, 7.2, -0.7], [-4, 7.2, -0.7]]), 'f', C.stone)}{slab(V, -4, 7.2, 34, 4.8, '#c9b9a4', -0.7)}</Around>,
    <Around from={3}>{rails(9.5, -3, 29)}</Around>,
    L && <It id="voie">{rails(11.8, -3, half ? 12 : 13)}</It>, A && <Around from={3}>{rails(11.8, 12.4, 29)}</Around>,
    L && <It id="wagon">{coach(-3.2, 9.4, 7.4, C.coral, '#ffffff')}</It>,
    L && <It id="locomotive">{pushed(V, 'y', [[4.4, -0.4], [9.7, -0.4], [9.9, 0.5], [9.3, 1.2], [8.5, 2.3], [4.4, 2.3]], 7.4, 9.4, C.coral, { sides: { 3: SEA } })}{body(4.4, 9.4, 2.3, 'M0 30L432 30L468 78L504 122L0 122Z', '#ffffff')}{body(4.4, 9.4, 2.3, 'M330 14L400 14L468 104L330 104Z', SEA)}{body(4.4, 9.4, 2.3, RR(40, 42, 90, 62, 8), SEA)}{body(4.4, 9.4, 2.3, R(196, 34, 56, 200), C.coral)}{mark(V, 'f', [4.4, 9.4, 2.3], 'M0 150L528 150M206 60L206 90')}{body(4.4, 9.4, 2.3, O(510, 164, 11), C.sun)}</It>,
    /* The footbridge: its deck, then the steps that come down to us */
    L && <It id="passerelle">
      {rod(V, [10.9, 6.2, 0], [10.9, 6.2, 3.1], 0.13, C.sea)}{rod(V, [12.1, 6.2, 0], [12.1, 6.2, 3.1], 0.13, C.sea)}
      {box(V, 10.7, 4.6, 3.1, 1.6, 8.2, 0.2, C.sea)}{pushed(V, 'x', [[12.8, 3.3], [12.8, 0], [16, 0], ...Array.from({ length: 9 }, (_, i): P2[] => [[16 - i * 0.355, (i + 1) * 0.355], [16 - (i + 1) * 0.355, (i + 1) * 0.355]]).flat()] as P2[], 10.7, 12.3, '#ffffff', { o: false })}
      {[10.7, 12.3].map(x => <g key={x}><path d={`M${P(x, 4.6, 4.1).join(' ')}L${P(x, 12.8, 4.1).join(' ')}L${P(x, 16, 1).join(' ')}V${P(x, 16, 0)[1]}`} className="o" style={{ strokeWidth: 3.6 }} /><path d={Array.from({ length: 12 }, (_, i) => { const y = 4.6 + i * 0.74, a = P(x, y, 3.3), b = P(x, y, 4.1); return `M${a.join(' ')}L${b.join(' ')}`; }).join('') + Array.from({ length: 5 }, (_, i) => { const y = 13.4 + i * 0.64, z = 3.3 - (y - 12.8), a = P(x, y, z), b = P(x, y, z + 0.85); return `M${a.join(' ')}L${b.join(' ')}`; }).join('')} className="l" /></g>)}
    </It>,
    L && <Around from={6}>{man({ look: CAST.nour, x: P(11.5, 9)[0], y: P(11.5, 9, 3.3)[1], high: 60, mood: 'smile', pose: { l: [[-5, -27], [-11, -6]], m: [[5, -27], [9, -4]] } })}</Around>,
    /* The fast train, from the right */
    A && <It id="train">
      {pushed(V, 'y', [[14.6, -0.4], [28, -0.4], [28, 2.3], [17.8, 2.3], [16.7, 1.72], [15.4, 0.95], [14.65, 0.35]], 9.8, 11.8, '#ffffff', { sides: { 3: SEA } })}
      {body(14.6, 11.8, 2.3, 'M5 196L4 226L1340 226L1340 190L5 190Z', C.sea)}{body(14.6, 11.8, 2.3, 'M236 44L318 16L318 92L172 92Z', SEA)}
      {[0, 1, 2, 4, 5, 6, 7].map(i => <g key={i}>{body(14.6, 11.8, 2.3, RR(510 + i * 100, 44, 80, 56, 8), SEA)}</g>)}{body(14.6, 11.8, 2.3, R(818, 34, 74, 196), C.sun)}{body(14.6, 11.8, 2.3, RR(830, 46, 50, 62, 6), SEA)}{body(14.6, 11.8, 2.3, R(396, 34, 62, 196), C.sun)}{body(14.6, 11.8, 2.3, O(46, 170, 10), C.sun)}
      {mark(V, 'f', [14.6, 11.8, 2.3], 'M360 0L360 270M1230 0L1230 270')}
    </It>,
    A && <It id="conducteur"><Clip d={V.on('f', [14.6, 11.8, 2.3], 'M236 44L318 16L318 92L172 92Z')}>{man({ look: { ...CAST.emil, hair: 'cap', hat: INK }, x: cx, y: cy + 22, high: 66, flip: true, mood: 'smile' })}</Clip><path d={V.on('f', [14.6, 11.8, 2.3], 'M236 44L318 16L318 92L172 92Z')} className="o" /></It>,
    /* Platform B */
    <It id="quai">{box(V, -4, 12, -0.7, 34, 12, 0.7, '#f1e8d6')}{mark(V, 'g', [-4, 12, 0], Array.from({ length: 34 }, (_, i) => `M${i * 100} 60L${i * 100} 1200`).join('') + 'M0 210L3400 210M0 360L3400 360')}{put(V, 'g', [-4, 12, 0], R(0, 26, 3400, 22), C.sun)}</It>,
    L && <Around from={3}><path d={V.poly([[10.7, 12.8, 0], [12.3, 12.8, 0], [12.3, 16, 0], [10.7, 16, 0]])} className="t" fill={C.stone} />{pushed(V, 'x', [[12.8, 3.3], [12.8, 0], [16, 0], ...Array.from({ length: 9 }, (_, i): P2[] => [[16 - i * 0.355, (i + 1) * 0.355], [16 - (i + 1) * 0.355, (i + 1) * 0.355]]).flat()] as P2[], 10.7, 12.3, C.sea, {})}</Around>,
    L && <It id="voyageuse">{who(3, 14.1, { look: { ...WHO.zelie }, mood: 'smile', pose: POSES.drag }, 1.9)}</It>,
    L && <It id="valise">{(() => { const [a, b] = P(2.05, 14.3); return <g transform={`translate(${a} ${b}) rotate(-14)`}>{f('M-15 -44H15V-4H-15Z', C.coral)}{line('M-7 -44V-4M7 -44V-4')}<path d="M-6 -44V-66H8V-44" className="o" style={{ strokeWidth: 2.4 }} /><circle cx="-10" cy="-2" r="3.4" className="k" /><circle cx="10" cy="-2" r="3.4" className="k" /></g>; })()}</It>,
    L && <Around from={5}>{who(4.5, 14, { look: WHO.lucien, mood: 'calm', pose: { b: [[14, -72], [4, -80]], hb: 'fist' } }, 1.95)}</Around>,
    L && <It id="sacados">{(() => { const [a, b] = P(7.6, 14.2); return <g>{f(`M${a - 27} ${b - 62}Q${a - 28} ${b - 78} ${a - 12} ${b - 77}H${a + 2}V${b - 32}H${a - 26}Z`, C.leaf)}{f(`M${a - 30} ${b - 52}H${a - 12}V${b - 36}H${a - 30}Z`, C.sun)}{f(`M${a - 24} ${b - 86}H${a + 4}V${b - 77}H${a - 24}Z`, C.coral)}{man({ look: { ...CAST.leon, top: C.sun, low: C.sea }, x: a, y: b, high: 74, mood: 'smile', pose: { ...{ l: [[-5, -27], [-11, -6]], m: [[5, -27], [9, -4]] } }, on: line('M-7 -80Q-9 -70 -8 -58M7 -80Q9 -70 8 -58', 3) })}</g>; })()}</It>,
    A && <It id="bagages">{(() => { const x = 21.3, y = 13; return G(shade(V, x, y, 0, 2.7, 0.9, 0.6), box(V, x, y, 0.2, 2.7, 0.9, 0.12, C.stone), bag(x + 0.15, y + 0.2, 0.32, 1.1, 0.7, C.lilac), bag(x + 1.35, y + 0.2, 0.32, 1.15, 0.56, C.coral), bag(x + 0.5, y + 0.2, 1.02, 0.9, 0.5, C.sun), <path d={`M${P(x + 2.7, y + 0.8, 0.3).join(' ')}L${P(x + 3.1, y + 0.8, 1.15).join(' ')}`} className="o" style={{ strokeWidth: 3.4 }} />, ...[0.4, 2.3].map(k => <g key={k}>{put(V, 'f', [x + k, y + 0.9, 0.14], O(0, 0, 14), INK)}</g>)); })()}</It>,
    A && <Around from={5}>{who(24.9, 13.2, { look: { ...CAST.tom, top: C.leaf }, flip: true, pose: { b: [[13, -66], [19, -60]], hb: 'fist' } }, 1.9)}{who(16, 13.6, { look: WHO.ines, mood: 'laugh', pose: POSES.wave }, 1.9)}{who(17.2, 13.8, { look: { ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.sea, bare: undefined }, mood: 'oh', pose: POSES.point }, 1.4)}</Around>,
    <Around from={6}>{[...(L ? [-0.6, 6.2] : []), ...(A ? [15.4, 19.6] : [])].map(x => <g key={x}>{box(V, x, 17.2 - Math.max(0, x - 10) * 0.1, 0, 2.6, 0.8, 0.5, C.brick)}{[0.4, 1, 1.6, 2.2].map((k, i) => { const [a, b] = P(x + k, 17.6 - Math.max(0, x - 10) * 0.1, 0.5); return <g key={k}><circle cx={a} cy={b - 9} r="15" className="f" fill={i % 2 ? C.leaf : C.meadow} />{f(`M${a - 4} ${b - 16}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z`, i % 2 ? C.sun : C.coral)}</g>; })}</g>)}</Around>,
    L && <Around from={6}>{who(9.2, 15.4, { look: CAST.awa, flip: true, mood: 'laugh' }, 1.95)}{who(0.4, 15.8, { look: CAST.paul, mood: 'calm' }, 1.95)}</Around>,
    <Pigeon x={A && !L ? 592 : 268} y={A && !L ? 556 : 546} s={1.4} flip={!A} />,
  );
};
/** The tram: two cars and what holds them together. */
function coach2(x: number, y: number) {
  return G(box(V, x, y - 1.8, 0.2, 9.4, 1.8, 2.1, C.leaf), body(x, y, 2.3, R(0, 28, 940, 84), '#ffffff'), ...[0, 1, 3, 5, 6, 8].map(i => <g key={i}>{body(x, y, 2.3, RR(16 + i * 103, 36, 86, 66, 6), SEA)}</g>), ...[2, 7].map(i => <g key={i}>{body(x, y, 2.3, R(16 + i * 103, 30, 86, 172), '#ffffff')}{body(x, y, 2.3, R(24 + i * 103, 38, 32, 130), SEA)}{body(x, y, 2.3, R(62 + i * 103, 38, 32, 130), SEA)}</g>), body(x, y, 2.3, R(428, 0, 84, 210), C.stone), mark(V, 'f', [x, y, 2.3], 'M446 0L446 210M462 0L462 210M478 0L478 210M494 0L494 210'), <path d={`M${P(x + 2, y - 0.9, 2.3).join(' ')}L${P(x + 2.5, y - 0.9, 2.9).join(' ')}L${P(x + 1.7, y - 0.9, 3.3).join(' ')}M${P(x - 3, y - 0.9, 3.3).join(' ')}L${P(x + 14, y - 0.9, 3.3).join(' ')}`} className="o" />);
}
