// Chapter 12: the park on the left, the farm on the right, one long hill, the light of the late afternoon. 1000 x 700.
import { Beast } from '../beasts';
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { fir, scatter, tufts } from '../greens';
import { Around, It } from '../it';
import { CAST, POSES, WHO } from '../people';
import { G, line } from '../solid';
import { crown, Pigeon } from '../town';

const W = '#ffffff';
export const Vert = ({ half }: { half?: 'l' | 'r' }) => {
  const L = half !== 'r', A = half !== 'l';
  return G(
    <Around from={2}><path d="M0 0H1000V320H0Z" className="t n" fill="#ffe7bd" /></Around>,
    A && <Around from={1}><circle cx="884" cy="124" r="34" className="f" fill={C.sun} /></Around>,
    <Around from={4}>{L && <path transform="translate(410 112) scale(.9)" d="M-44 12A13 13 0 0 1 -36 -11A18 18 0 0 1 -4 -21A16 16 0 0 1 25 -12A13 13 0 0 1 40 12Z" className="t" fill="#fff" />}{A && <path transform="translate(960 160) scale(.8)" d="M-44 12A13 13 0 0 1 -36 -11A18 18 0 0 1 -4 -21A16 16 0 0 1 25 -12A13 13 0 0 1 40 12Z" className="t" fill="#fff" />}</Around>,
    <Around from={3}><path d="M-9 232Q120 166 270 208T560 186T820 172T1009 206V420H-9Z" className="f" fill="#9cc7c0" /></Around>,
    <Around from={5}>{[...(L ? [226, 252, 280, 470, 496] : []), ...(A ? [524, 552, 580, 968] : [])].map((x, i) => <g key={x}>{fir(x, 240 + (i % 2) * 6, 58 + (i % 3) * 9, i % 2 ? '#3d8f63' : '#2f7a58')}</g>)}</Around>,
    /* Park: the lake */
    L && <Around from={3}><path d="M-9 262Q200 232 500 242V460H-9Z" className="f" fill={C.meadow} /></Around>,
    L && <It id="lac"><path d="M176 286Q220 262 320 264Q452 262 478 288Q490 318 400 326Q240 336 190 316Q160 302 176 286Z" className="f" fill="#4aa5d6" /><path d="M214 304q8 -5 16 0t16 0M330 282q8 -5 16 0t16 0M392 308q8 -5 16 0t16 0M250 282q8 -5 16 0t16 0" className="l" style={{ stroke: W, strokeWidth: 1.8 }} /></It>,
    L && <It id="cygne"><Beast id="cygne" x={300} y={314} k={0.62} flip /></It>, L && <It id="canard"><Beast id="canard" x={424} y={306} k={0.42} /><Beast id="canard" x={392} y={318} k={0.26} /><Beast id="canard" x={370} y={318} k={0.26} /></It>,
    L && <It id="parc"><path d="M-9 336Q120 318 260 344T500 338V700H-9Z" className="f n" fill="#b9df94" /><path d="M-9 556Q160 500 280 506T500 450V478Q380 520 290 530Q160 536 -9 610Z" className="t" fill="#f7e2b8" /></It>,
    /* Farm: the field, the hill */
    A && <It id="champ"><path d="M500 242Q710 198 1009 214V360H500Z" className="f n" fill={C.sun} /><path d="M500 242Q710 198 1009 214" className="o" /><path d={Array.from({ length: 12 }, (_, i) => `M${520 + i * 42} ${238 - Math.min(22, i * 3)}Q${514 + i * 46} 280 ${502 + i * 50} 356`).join('')} className="l" /></It>,
    A && <Around from={3}><path d="M500 327Q710 297 1009 338V700H500Z" className="f n" fill="#a9d98a" /><path d="M500 327Q710 297 1009 338" className="o" /></Around>,
    A && <It id="tracteur"><g transform="translate(660 292) scale(.94)">{f('M-46 -20L-44 -44H-12V-70H22V-20Z', C.coral)}{f('M-6 -64H16V-42H-6Z', '#a9dcf0')}{f('M-18 -78H28V-70H-18Z', INK, 'k')}<path d="M-34 -44V-64" className="o" style={{ strokeWidth: 4 }} />{line('M-34 -68q-6 -6 0 -12t0 -10', 1.8)}<circle cx="12" cy="-20" r="24" className="f" fill={INK} /><circle cx="12" cy="-20" r="11" className="f" fill={C.sun} /><circle cx="-34" cy="-12" r="14" className="f" fill={INK} /><circle cx="-34" cy="-12" r="6" className="f" fill={C.sun} /></g></It>,
    A && <It id="epouvantail"><g transform="translate(560 318)"><path d="M0 0V-84M-34 -60H34" className="o" style={{ strokeWidth: 5 }} />{f('M-30 -66H30L28 -50L14 -52L18 -22H-18L-14 -52L-28 -50Z', C.sea)}{f('M-6 -46H6V-34H-6Z', C.coral)}<circle cx="0" cy="-78" r="12" className="f" fill="#f7e2b8" />{f('M-20 -84H20L10 -90L8 -104H-8L-10 -90Z', C.oak)}{line('M-5 -80v2M5 -80v2M-5 -73q5 4 10 0')}{line('M30 -58l10 -4M30 -56l11 1M-30 -58l-10 -4M-30 -56l-11 1M-14 -22l-2 8M-4 -22v8M8 -22l2 8', 1.8)}<path d="M-34 -60l-8 -9l9 2l3 -7l3 8" className="k" /></g></It>,
    A && <It id="ferme">{f('M776 332V224L838 176L900 224V332Z', '#c8452e')}{f('M768 230L838 168L908 230L900 240L838 186L776 240Z', '#5b6787')}{f('M812 332V262H864V332Z', W)}<path d="M812 262L864 332M864 262L812 332M838 262V332" className="o" style={{ strokeWidth: 2.6 }} />{f('M826 214H850V238H826Z', INK, 'k')}{f('M900 332V252H1009V332Z', '#fff3d9')}{f('M892 258L914 214H1009V258Z', C.brick)}{line('M912 236H1009M926 214V236M954 214V236M982 214V236M940 236V258M968 236V258')}{f('M922 272H944V296H922Z', '#7cc4e4')}{f('M964 272H992V332H964Z', C.sea)}{line('M933 272V296M922 284H944')}</It>,
    A && <It id="foin">{[[728, 338, 21], [762, 344, 23]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y - r} r={r} className="f" fill="#e9b94a" /><path d={`M${x} ${y - r}m0 0a4 4 0 0 1 6 -3a9 9 0 0 1 -5 14a13 13 0 0 1 -14 -12`} className="l" /></g>)}{[[745, 304, 20]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y - r * 0.4} r={r} className="f" fill="#f2c95e" /><path d={`M${x} ${y - r * 0.4}m0 0a4 4 0 0 1 6 -3a9 9 0 0 1 -5 14a13 13 0 0 1 -14 -12`} className="l" /></g>)}</It>,
    A && <It id="cheval"><Beast id="cheval" x={704} y={402} k={0.82} /></It>, A && <It id="ane"><Beast id="ane" x={932} y={408} k={0.72} flip /></It>,
    A && <It id="mouton"><Beast id="mouton" x={800} y={404} k={0.72} /><Beast id="mouton" x={846} y={422} k={0.6} flip /></It>,
    /* Behind the fence and before it */
    A && <It id="vache"><Beast id="vache" x={570} y={444} k={1.02} /></It>, A && <It id="chevre"><Beast id="chevre" x={720} y={484} k={0.86} flip /></It>,
    A && <It id="barriere">{[648, 716, 784, 852, 920, 988].map(x => <g key={x}>{f(`M${x - 5} 506V446L${x} 440L${x + 5} 446V506Z`, W)}</g>)}{f('M640 456H1009V465H640Z', W)}{f('M640 480H1009V489H640Z', W)}</It>,
    A && <It id="cochon"><Beast id="cochon" x={866} y={568} k={0.96} flip /></It>, A && <It id="coq"><Beast id="coq" x={786} y={456} k={0.52} /></It>, A && <It id="poule"><Beast id="poule" x={758} y={566} k={0.74} flip /><g>{[698, 676].map(x => <g key={x}><circle cx={x} cy={556} r="7" className="f" fill={C.sun} /><circle cx={x - 6} cy={548} r="5" className="f" fill={C.sun} />{line(`M${x - 2} 563v5M${x + 2} 563v5M${x - 12} 548l-3 1`, 1.6)}</g>)}</g></It>,
    A && <It id="fermiere">{man({ look: { ...CAST.ana, hair: 'braids', hat: C.sun, cut: 'overall', top: C.sea, more: W, low: C.sea, shoes: C.leaf }, x: 584, y: 578, high: 140, mood: 'smile', pose: { b: [[14, -68], [20, -56]], hb: 'fist' } })}{f('M567 448Q584 428 600 448Q606 450 612 452Q585 459 558 452Q562 449 567 448Z', '#f2c95e')}{f('M602 510H630L626 538H606Z', C.stone)}{line('M602 510Q616 490 630 510', 2)}</It>,
    /* Park: what one plays with */
    L && <It id="arbre">{f('M48 470Q66 400 56 300L36 262L50 256L70 290L84 240L100 244L90 304Q90 400 116 470Z', C.oak)}{crown(78, 214, 104, C.leaf, 4)}{line('M68 360q8 -6 6 -18M92 400q-8 -4 -6 -16')}</It>,
    L && <It id="balancoire"><path d="M176 442L204 336L232 442M322 442L294 336L266 442" className="o" style={{ strokeWidth: 5 }} /><path d="M198 338H300" className="o" style={{ strokeWidth: 6 }} />{line('M232 340L246 414M268 340L282 414', 2)}{f('M240 412H290V419H240Z', C.coral)}{man({ look: { ...CAST.mina, top: C.sun, low: C.sun }, x: 264, y: 432, high: 86, mood: 'laugh', pose: { ...POSES.sit, a: [[-12, -58], [-12, -74]], b: [[14, -58], [17, -74]], ha: 'fist', hb: 'fist' } })}</It>,
    L && <It id="toboggan"><path d="M356 442V346M376 442V346M356 368H376M356 390H376M356 412H376" className="o" style={{ strokeWidth: 4 }} />{f('M350 340H390V350H350Z', C.sun)}{f('M384 340Q404 346 420 392T476 436H494V446H470Q430 440 410 396T382 352Z', C.lilac)}{line('M354 340V318H378V340', 3)}</It>,
    L && <Around from={5}>{man({ look: { ...CAST.noe }, x: 420, y: 414, high: 78, mood: 'laugh', pose: { ...POSES.sit, a: [[-12, -76], [-10, -92]], b: [[14, -76], [18, -92]], ha: 'flat', hb: 'flat' } })}{man({ look: { ...CAST.sam }, x: 140, y: 474, high: 118, flip: true, mood: 'smile', pose: { b: [[14, -78], [10, -92]], hb: 'fist' } })}</Around>,
    L && <It id="cerfvolant">{f('M342 132L366 98L392 136L362 186Z', C.coral)}{f('M342 132L366 98L363 132Z', C.sun)}{f('M362 186L363 132L392 136Z', C.sea)}{line('M366 98L362 186M342 132L392 136')}<path d="M362 186q-16 14 -4 28t-8 26" className="l" style={{ strokeWidth: 2 }} />{f('M352 206l-10 -6v12zM352 206l10 -6v12zM352 236l-10 -6v12zM352 236l10 -6v12z', C.sun)}{line('M364 134Q300 240 158 380')}</It>,
    L && <It id="piquenique">{f('M218 520L388 508L436 556L206 574Z', W)}{f('M262 517L304 514L300 567L252 570ZM346 511L388 508L436 556L374 561Z', '#f0644b')}{f('M330 540Q330 516 356 514Q382 516 382 540Z', C.oak)}{f('M324 522H388V531H324Z', C.wood)}{line('M338 520Q356 488 374 520', 3)}{f('M240 552H284L278 560H246Z', W)}{f('M246 552Q262 532 278 552Z', '#c98645')}{f('M296 556V534H308V556Z', '#ffe14d')}</It>,
    L && <Around from={6}>{man({ look: { ...WHO.mamie }, x: 196, y: 572, high: 158, mood: 'laugh', pose: { ...POSES.sit, l: [[17, -14], [34, -6]], m: [[20, -14], [40, -5]], h: [0, -14], n: [-1, -48], a: [[-9, -32], [4, -24]], b: [[10, -32], [20, -30]] } })}</Around>,
    L && <It id="ballon"><circle cx="452" cy="548" r="21" className="f" fill={W} />{f('M452 537L462 545L458 556H446L442 545Z', INK, 'k')}{line('M452 537V527M462 545L472 541M458 556L464 565M446 556L440 565M442 545L432 541')}</It>,
    L && <It id="fleur">{[[24, 556, C.coral], [48, 572, C.sun], [70, 548, C.lilac], [96, 570, C.coral], [122, 556, C.sun]].map(([x, y, c]) => <g key={x as number}>{line(`M${x} ${y}V${+y - 26}`, 2)}{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={+x + 7 * Math.cos(i * 1.047)} cy={+y - 34 + 7 * Math.sin(i * 1.047)} r="5.4" className="f" fill={c as string} />)}<circle cx={x} cy={+y - 34} r="4.4" className="f" fill={W} /></g>)}</It>,
    <Around from={4}>{tufts([...(L ? [...scatter(8, 300, 456, 180, 30, 8), ...scatter(16, 10, 590, 480, 90, 3)] : []), ...(A ? [...scatter(10, 520, 350, 460, 26, 9), ...scatter(18, 510, 590, 480, 90, 13), ...scatter(5, 880, 430, 100, 20, 6)] : [])])}</Around>,
    <Pigeon x={A && !L ? 640 : 84} y={A && !L ? 440 : 262} s={1.1} flip={L} />,
  );
};
