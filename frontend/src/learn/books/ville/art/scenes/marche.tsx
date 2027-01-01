// Chapter 7: the two great stalls of the market, fruit on the left, vegetables on the right. 1000 x 700.
import { C } from '../axo';
import { f } from '../clothes';
import { crate } from '../fruit';
import { man } from '../facade';
import { Around, It } from '../it';
import { CAST, POSES, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

type Row = [string, Parameters<typeof crate>[5]?][];
const FRUITS: Row[] = [
  [['ananas', { n: [3, 3], k: 1.15, dy: 12, tag: '3 €' }], ['melon', { n: [2, 3], k: 1.25 }], ['pasteque', { n: [1, 2], k: 1.5, dy: 4 }], ['raisin', { n: [3, 3], k: 1.2, dy: 4 }], ['mangue', { n: [3, 3] }], ['noix', { n: [4, 4, 4], k: 1.05 }]],
  [['pomme', { n: [3, 3, 3], tag: '2 €' }], ['poire', { n: [3, 3, 3], k: 1.15, dy: 3 }], ['clementine', { n: [3, 3, 3] }], ['citron', { n: [3, 3, 3], k: 1.05 }], ['peche', { n: [3, 3, 3], k: 1.12 }], ['kiwi', { n: [3, 3, 3], k: 1.08 }]],
  [['fraise', { n: [4, 4, 4], k: 1.05, tag: '4 €' }], ['framboise', { n: [4, 4, 4], k: 1.05 }], ['cerise', { n: [3, 4, 3], k: 1.05, dy: 2 }], ['abricot', { n: [4, 4, 4], k: 1.1 }], ['banane', { n: [2, 2], k: 1.35, dy: 2, tag: '1 €' }]],
];
const GREENS: Row[] = [
  [['salade', { n: [2, 3], k: 1.3 }], ['chou', { n: [2, 3], k: 1.3 }], ['citrouille', { n: [1, 2], k: 1.55 }], ['poireau', { n: [5, 5], k: 1.15, dy: 10 }], ['mais', { n: [4, 4], k: 1.1, dy: 6 }], ['champignon', { n: [3, 3, 3], k: 1.05 }]],
  [['tomate', { n: [3, 3, 3], k: 1.15, tag: '3 €' }], ['concombre', { n: [2, 2, 2], k: 1.15 }], ['poivron', { n: [3, 3, 2], k: 1.2 }], ['aubergine', { n: [3, 3], k: 1.2, dy: 4 }], ['courgette', { n: [2, 2, 2], k: 1.12 }], ['haricot', { n: [3, 3, 3], k: 1.05 }]],
  [['carotte', { n: [5, 5], k: 1.1, dy: 8, tag: '2 €' }], ['patate', { n: [3, 3, 3], k: 1.15 }], ['oignon', { n: [3, 3, 3], k: 1.12, dy: 2 }], ['ail', { n: [4, 4, 3], k: 1 }], ['petitpois', { n: [2, 2, 3], k: 1.12 }], ['radis', { n: [5, 5], k: 1, dy: 8 }]],
];
const stall = (rows: Row[], x0: number) => rows.map((row, r) => { const w = 488 / row.length; return row.map(([id, look], i) => <It key={id} id={id} box={`${x0 + 6 + i * w} ${236 + r * 112 - 8} ${w - 5} 112`}>{crate(id, x0 + 6 + i * w, 236 + r * 112, w - 5, 78, look)}</It>); });
const awning = (x0: number, c: string) => { const w = 500 / 12; return G(<path d={`M${x0} 90H${x0 + 500}V126H${x0}Z`} className="t" fill="#ffffff" />, Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${x0 + i * w} ${i % 2 ? 90 : 90}h${w}v36q${-w / 2} 22 ${-w} 0z`} className={i % 2 ? 't' : 'f'} fill={i % 2 ? '#ffffff' : c} />)); };
const CROWD: [typeof WHO.ines, number, number, boolean][] = [[CAST.lola, 44, 78, false], [CAST.leon, 118, 98, true], [CAST.ana, 176, 92, false], [CAST.emil, 356, 100, true], [WHO.karim, 402, 98, false], [CAST.sam, 556, 96, false], [WHO.mamie, 604, 86, true], [CAST.paul, 796, 96, true], [WHO.ines, 934, 92, false]];
export const Marche = ({ half }: { half?: 'l' | 'r' }) => {
  const L = half !== 'r', A = half !== 'l';
  return G(
    <Around from={2}><path d="M0 90H1000V240H0Z" className="t n" fill="#fff0c9" /><path d="M0 578H1000V700H0Z" className="t" fill="#d9c7a8" /></Around>,
    <Around from={4}>{[[40, C.rose], [330, '#cfe6f8'], [560, '#cfe9d3'], [860, C.rose]].map(([x, c]) => <g key={x as number}>{f(`M${x} 128H${(x as number) + 112}V240H${x}Z`, c as string)}{[18, 66].map(d => f(`M${(x as number) + d} 146h28v44h-28z`, '#7cc4e4')).map((q, i) => <g key={i}>{q}</g>)}</g>)}</Around>,
    <Around from={3}>{CROWD.map(([look, x, high, flip], i) => <g key={i}>{man({ look, x, y: 246, high, flip: flip ? true : undefined, mood: 'calm', pose: i % 2 ? POSES.go : POSES.stand })}</g>)}</Around>,
    L && <It id="marchande">{man({ look: { ...CAST.awa, cut: 'shirt', top: C.coral }, x: 250, y: 364, high: 232, mood: 'laugh', pose: { a: [[-17, -78], [-30, -88]], b: [[17, -78], [30, -88]], ha: 'flat', hb: 'flat' } })}{f('M228 214H274V240H228Z', '#ffffff')}</It>,
    A && <It id="marchand">{man({ look: { ...CAST.paul, top: C.leaf, cut: 'overall', more: '#ffffff', hair: 'cap', hat: C.sand, low: C.leaf }, x: 690, y: 362, high: 230, mood: 'laugh', pose: { a: [[-15, -70], [-6, -62]], b: [[17, -74], [27, -86]], hb: 'fist', ha: 'fist' }, far: <g transform="translate(0 -10) scale(1.2)">{f('M-6 -10C-3 -13 3 -13 6 -10C6 0 3 12 0 18C-3 12 -6 0 -6 -10Z', '#ff8a2e')}</g> })}</It>,
    A && <Around from={5}><g transform="translate(850 0)">{f('M-30 214H30V240H-30Z', C.sea)}<circle cx="0" cy="194" r="21" className="f" fill="#ffffff" />{line('M0 194L9 183M0 178v4M0 206v4M-16 194h4M12 194h4', 1.4)}{f('M-26 168Q0 180 26 168L20 160H-20Z', C.stone)}</g></Around>,
    <Around from={1}><path d="M0 230H1000V578H0Z" className="f" fill="#31538a" /><path d="M0 230H1000V240H0Z" className="f" fill={C.oak} /></Around>,
    L && stall(FRUITS, 0), A && stall(GREENS, 500),
    <Around from={3}>{L && awning(0, C.coral)}{A && awning(500, C.leaf)}{L && <path d="M8 126V236M492 126V236" className="o" style={{ strokeWidth: 3 }} />}{A && <path d="M508 126V236M992 126V236" className="o" style={{ strokeWidth: 3 }} />}</Around>,
    /* Those who buy, at the bottom */
    L && <It id="cliente">{man({ look: { ...WHO.mamie }, x: 96, y: 742, high: 214, mood: 'smile', pose: { b: [[14, -74], [23, -84]], hb: 'point', a: [[-13, -66], [-12, -52]] } })}</It>,
    A && <It id="client">{man({ look: { ...CAST.sam }, x: 905, y: 742, high: 214, flip: true, mood: 'smile', pose: { b: [[14, -74], [22, -82]], hb: 'flat', a: [[-13, -66], [-12, -52]] } })}</It>,
    A && <Pigeon x={596} y={90} s={1.3} />,
  );
};
