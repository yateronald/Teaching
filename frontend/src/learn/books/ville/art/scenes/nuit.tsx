// Chapter 14: the square after dark, and the carnival that goes round it. A white line on navy, until the lights come on. 1000 x 700.
import { C, INK, view } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { bulbs, burst, home, moon, NAVY, panes, star, twinkle, WALLS } from '../night';
import { CAST, POSES, WHO, type Look } from '../people';
import { box, G, line, pushed, put, R, rod } from '../solid';
import { Pigeon } from '../town';

const V = view(45, 30, 50, 500, 238), W = '#ffffff', FLAME = '#ffd76a';
const P = [CAST.sam, CAST.rosa, CAST.hugo, CAST.awa, CAST.emil, CAST.lin, CAST.paul, WHO.karim, CAST.mina, WHO.ines, CAST.nour, CAST.tom, CAST.jade, CAST.noe];
const MORE: Look[] = [{ ...CAST.sam, glasses: undefined, hair: 'cap', hat: C.leaf, top: C.coral }, { ...CAST.ana, hair: 'waves', hc: '#e0b25a', top: '#8d6fc4' }, { ...CAST.tom, skin: '#7a4a30', hair: 'flat', hc: '#221c22', top: C.sun }, { ...CAST.rosa, hair: 'scarf', hat: '#f8bdb5', top: C.deep }, { ...CAST.noe, hair: 'curly', hc: '#c8602f', more: C.leaf }, { ...CAST.hugo, hat: C.sea, more: C.coral }, { ...CAST.lin, hc: '#8a4b2c', top: C.coral, low: C.coral }];
const crowd: [Look, number, number, number][] = [...[24, 74, 122, 172, 220, 268].map((x, i): [Look, number, number, number] => [P[i], x, 524, 100 + (i % 3) * 5]), ...[0, 50, 98, 148, 198, 246, 296].map((x, i): [Look, number, number, number] => [P[(i + 6) % 14], x, 588, P[(i + 6) % 14].kid ? 92 : 118 + (i % 2) * 7]), ...[28, 82, 134, 186, 236, 290, 340].map((x, i): [Look, number, number, number] => [MORE[i], x, 668, MORE[i].kid ? 112 : 140 + (i % 2) * 8])];
const poses = [POSES.wave, {}, POSES.up, POSES.wave, POSES.point, {}, POSES.wave];
const mask = (x: number, y: number, k: number, c: string, sad?: boolean) => <g transform={`translate(${x} ${y}) scale(${k})`}>{f('M-15 -16Q0 -22 15 -16Q17 10 0 20Q-17 10 -15 -16Z', c)}<path d={`M-8 -5q3 -4 6 0M2 -5q3 -4 6 0M-7 ${sad ? 11 : 6}Q0 ${sad ? 4 : 13} 7 ${sad ? 11 : 6}`} className="o" style={{ strokeWidth: 2.4 }} /></g>;
const confetti = (x: number, y: number, w: number, h: number, n: number) => { const hue = [C.coral, C.sun, '#7cc4e4', '#8fd38a', '#f8bdb5', W]; let s = 77; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; return Array.from({ length: n }, (_, i) => { const a = x + r() * w, b = y + r() * h; return <path key={i} transform={`translate(${a.toFixed(1)} ${b.toFixed(1)}) rotate(${Math.round(r() * 180)})`} d="M-4 -2.4H4V2.4H-4Z" className="f n" fill={hue[i % 6]} />; }); };
export const Nuit = ({ half }: { half?: 'l' | 'r' }) => {
  const L = half !== 'r', A = half !== 'l';
  const wall = (i: number) => WALLS[i % 5];
  return <g className="is-night">{G(
    <Around from={0}><path d="M0 0H1000V700H0Z" className="k" style={{ fill: NAVY, stroke: 'none' }} /></Around>,
    L && <It id="nuit" box="0 90 300 190"><path d="M0 0H500V330H0Z" className="t n" fill="#1f2f6b" />{twinkle(42, 6, 100, 440, 180, 3)}</It>,
    A && <Around from={2}><path d="M500 0H1000V480H500Z" className="t n" fill="#1f2f6b" />{twinkle(38, 560, 20, 430, 250, 8)}</Around>,
    <Around from={3}><path d={V.poly([[0, 0, 0], [22, 0, 0], [22, 22, 0], [0, 22, 0]])} className="t n" fill="#34457f" /><path d={V.on('g', [0, 0, 0], Array.from({ length: 15 }, (_, i) => `M${i * 150} 0L${i * 150} 2200M0 ${i * 150}L2200 ${i * 150}`).join(''))} className="l" style={{ strokeOpacity: 0.35 }} /></Around>,
    L && <It id="lune">{moon(56, 156, 33)}</It>, L && <It id="etoile">{star(154, 118, 25)}{star(216, 104, 10)}{star(108, 106, 8)}{star(236, 142, 7)}</It>,
    /* The two rows of houses */
    L && <It id="theatre">{box(V, -1.7, 1, 0, 1.7, 5.4, 3.7, '#8f6aa8')}{pushed(V, 'x', [[0.8, 3.7], [6.6, 3.7], [3.7, 4.9]], -1.8, 0.9, '#c39ad0')}{[1.25, 2.55, 3.85, 5.15].map(y => <g key={y}>{box(V, 0.3, y, 0.18, 0.34, 0.44, 3.5, '#e7d3ee')}</g>)}{box(V, 0, 0.8, 0, 1.3, 5.8, 0.18, '#e7d3ee')}{put(V, 'r', [0.01, 4.4, 2.6], R(0, 0, 130, 224), FLAME)}{put(V, 'r', [0.01, 2.3, 2.9], R(0, 0, 76, 120), C.coral)}{put(V, 'r', [0.01, 5.7, 2.9], R(0, 0, 76, 120), C.sea)}<g>{mask(...(V.p(0.92, 4.2, 4.28) as [number, number]), 0.72, FLAME)}{mask(...(V.p(0.92, 3.3, 4.26) as [number, number]), 0.66, W, true)}</g></It>,
    L && <Around from={2}>{home(V, 'l', 6.9, 3.4, 3.5, wall(0))}{home(V, 'l', 10.3, 3.9, 4.1, wall(3), '#5a3f6e')}</Around>,
    L && <It id="lumiere">{panes(V, 'l', 6.9, 3.4, 3.5, 3, FLAME, 1)}{panes(V, 'l', 10.3, 3.9, 4.1, 3, FLAME, 0)}</It>,
    A && <Around from={1}>{home(V, 'r', 0.9, 3.5, 2.7, wall(1), undefined, 0.7)}{panes(V, 'r', 0.9, 3.5, 2.7, 3, FLAME, 1)}{home(V, 'r', 4.4, 3.9, 3.5, wall(2), '#5a3f6e')}{panes(V, 'r', 4.4, 3.9, 3.5, 3, FLAME, 2)}{home(V, 'r', 8.3, 3.3, 4.3, wall(4))}{panes(V, 'r', 8.3, 3.3, 4.3, 3, FLAME, 0)}{home(V, 'r', 11.6, 4, 3.8, wall(3), '#5a3f6e')}{panes(V, 'r', 11.6, 4, 3.8, 3, FLAME, 1)}</Around>,
    L && <It id="chauvesouris"><path transform="translate(330 104) scale(1.15)" d="M0 -6L4 -12L6 -5Q20 -18 40 -12Q34 -6 34 4Q26 -2 20 6Q14 0 8 6L0 16L-8 6Q-14 0 -20 6Q-26 -2 -34 4Q-34 -6 -40 -12Q-20 -18 -6 -5L-4 -12Z" className="f" fill="#8b7fb8" /><path d="M325 103h.1M335 103h.1" className="o" style={{ strokeWidth: 3.6 }} /></It>,
    L && <It id="guirlande">{rod(V, [2.4, 15.2, 0], [2.4, 15.2, 4.2], 0.1, '#8ea0cf')}{bulbs([[352, 222], [206, 290], [46, 368]])}</It>,
    A && <It id="feu">{burst(886, 126, 80, C.coral, 16)}{burst(764, 146, 46, '#8fd38a')}{burst(600, 150, 38, '#7cc4e4', 12)}</It>,
    /* The carnival */
    A && <It id="confetti">{confetti(506, 310, 490, 270, 84)}</It>,
    L && <Around from={4}>{confetti(330, 330, 166, 230, 24)}</Around>,
    A && <It id="geant">{man({ look: { skin: '#f6c9a4', hair: 'flat', hc: '#a8512f', top: W, cut: 'stripes', more: C.sea, low: '#f6c9a4', shoes: '#f6c9a4', bare: true, stache: '#a8512f', big: 1.3 }, x: 712, y: 500, high: 296, mood: 'laugh', pose: { a: [[-17, -72], [-25, -84]], b: [[17, -80], [26, -94]], ha: 'flat', hb: 'flat', l: [[-4, -26], [-6, -4]], m: [[5, -26], [9, -4]] } })}<circle cx="705" cy="233" r="6" className="f n" fill="#f08a72" /></It>,
    A && <It id="tambour">{man({ look: { ...CAST.leon, cut: 'suit', top: C.coral, low: W, shoes: INK, hair: 'cap', hat: C.sea }, x: 560, y: 482, high: 126, mood: 'smile', pose: { ...POSES.walk, a: [[-10, -66], [6, -66]], b: [[13, -72], [18, -76]], ha: 'fist', hb: 'fist' } })}{f('M562 402H606V432H562Z', C.sun)}<ellipse cx="584" cy="402" rx="22" ry="7" className="t" fill={W} />{line('M562 404L573 432L584 408L595 432L606 404', 2)}<path d="M566 400L592 390M582 386L600 400" className="o" style={{ strokeWidth: 3.4 }} /></It>,
    A && <It id="trompette">{man({ look: { ...CAST.ana, cut: 'suit', top: C.coral, low: W, shoes: INK, hair: 'cap', hat: C.sea }, x: 626, y: 542, high: 126, mood: 'calm', pose: { ...POSES.walk, a: [[-6, -74], [10, -84]], b: [[16, -76], [18, -86]], ha: 'fist', hb: 'fist' } })}{f('M640 432L672 428L690 416V448L672 437L640 437Z', C.sun)}{f('M650 436Q650 448 660 448H668Q674 446 672 437Z', C.sun)}</It>,
    /* The king and the queen on their float */
    A && <Around from={5}>{f('M782 440H972L956 490H798Z', '#8d6fc4')}{f('M782 440Q797 456 813 440Q829 456 845 440Q861 456 877 440Q893 456 909 440Q925 456 941 440Q957 456 972 440V432H782Z', C.sun)}{[818, 936].map(x => <g key={x}><circle cx={x} cy="490" r="19" className="f" fill={INK} /><circle cx={x} cy="490" r="9" className="f" fill={C.sun} /></g>)}</Around>,
    A && <It id="roi">{man({ look: { ...CAST.paul, hair: 'short', hc: '#d8dce4', cut: 'coat', top: '#b3322b', low: C.deep, beard: '#d8dce4' }, x: 838, y: 436, high: 138, mood: 'laugh', pose: POSES.wave })}{f('M824 302L821 282L831 291L838 277L845 291L855 282L852 302Z', C.sun)}</It>,
    A && <It id="reine">{man({ look: { ...CAST.awa, hair: 'bun', hc: '#221c22', top: '#2e9c86', low: '#2e9c86' }, x: 912, y: 436, high: 134, mood: 'smile', pose: { a: [[-15, -68], [-6, -56]], ha: 'fist', b: [[14, -82], [17, -98]], hb: 'flat' } })}{f('M901 306L897 290L905 297L912 285L919 297L927 290L923 306Z', C.sun)}</It>,
    /* The children in front */
    A && <It id="sorciere"><path d="M500 594L596 566" className="o" style={{ strokeWidth: 6 }} /><path d="M500 594L596 566" className="o rd" style={{ strokeWidth: 3.4, stroke: C.wood }} />{f('M506 586L486 586L470 606L482 612L510 598Z', '#e9b94a')}{man({ look: { ...CAST.jade, kid: true, cut: 'dress', top: '#6a4fa0', low: '#6a4fa0', skirt: true, shoes: INK }, x: 548, y: 612, high: 100, mood: 'laugh', pose: { b: [[13, -66], [20, -52]], a: [[-10, -64], [4, -52]], ha: 'fist', hb: 'fist' } })}{f('M520 528Q550 540 582 524L566 520L560 478L530 518Z', '#6a4fa0')}{f('M530 518L566 514L566 521Q550 528 530 525Z', '#8fd38a')}</It>,
    A && <It id="pirate">{man({ look: { ...CAST.noe, hair: 'scarf', hat: C.coral, cut: 'stripes', top: W, more: C.sea, low: '#5b6787', shoes: INK }, x: 752, y: 606, high: 104, mood: 'smile', pose: { b: [[14, -82], [18, -98]], hb: 'fist', a: [[-15, -68], [-6, -56]], ha: 'fist' } })}<path d="M772 506L800 470Q806 456 796 452" className="o" style={{ strokeWidth: 7 }} /><path d="M772 506L800 470Q806 456 796 452" className="o rd" style={{ strokeWidth: 4, stroke: '#c9d3e2' }} />{f('M752 517H762V526H752Z', INK)}<path d="M738 516L766 522" className="o" style={{ strokeWidth: 2.4 }} /></It>,
    A && <It id="fantome">{f('M852 606Q846 500 888 496Q930 500 926 606L914 596L904 608L890 596L876 608L864 596Z', W)}<ellipse cx="880" cy="530" rx="5" ry="7.5" className="k" /><ellipse cx="900" cy="530" rx="5" ry="7.5" className="k" /><path d="M884 548Q890 556 897 548" className="o" style={{ strokeWidth: 2.6 }} />{line('M862 566Q868 584 864 594M916 564Q910 582 914 594', 2)}</It>,
    /* Those who look on */
    L && <It id="foule">{crowd.map(([look, x, y, high], i) => man({ look, x, y, high, mood: i % 2 ? 'smile' : 'laugh', pose: poses[(i * 3) % 7] }, i))}</It>,
    L && <Around from={5}>{man({ look: WHO.lucien, x: 420, y: 560, high: 124, mood: 'smile', pose: POSES.point })}{man({ look: WHO.zelie, x: 470, y: 590, high: 124, mood: 'laugh', pose: { a: [[-15, -84], [-18, -100]], b: [[15, -84], [18, -100]], ha: 'flat', hb: 'flat' } })}</Around>,
    <Pigeon x={A && !L ? 655 : 232} y={A && !L ? 168 : 262} s={1.15} />,
  )}</g>;
};
