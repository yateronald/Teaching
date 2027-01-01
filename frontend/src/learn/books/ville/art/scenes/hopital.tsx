// Chapter 9: the hospital cut from top to bottom, on three floors, on a busy morning. 1000 x 700.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import { f } from '../clothes';
import { heart, man } from '../facade';
import { Around, It } from '../it';
import { CAST, POSES, WHO, type Look } from '../people';
import { G, line, RR } from '../solid';
import { crown, Pigeon } from '../town';

const F = [284, 428, 572], GREEN = '#8fd0b4';
const room = (x: number, w: number, floor: number, wall: string, more?: ReactNode) => G(<path d={`M${x} ${F[floor] - 144}h${w}v144h${-w}z`} className="t n" fill={wall} />, <path d={`M${x} ${F[floor] - 16}h${w}v16h${-w}z`} className="t" fill="#dfe6ee" />, more);
const nurse = (l: Look, c = '#7cc4e4'): Look => ({ ...l, top: c, low: c, cut: 'shirt', skirt: undefined, shoes: '#ffffff' });
const coat = (l: Look): Look => ({ ...l, top: '#ffffff', cut: 'coat', low: '#5b6787', skirt: undefined });
const mask = (x: number, y: number) => G(f(`M${x - 5} ${y - 4}Q${x} ${y - 6} ${x + 5} ${y - 4}V${y + 2}Q${x} ${y + 6} ${x - 5} ${y + 2}Z`, '#cfeaf5'), line(`M${x - 5} ${y - 1}H${x + 5}`));
const chair = (x: number, y: number, c: string) => G(f(`M${x} ${y - 52}h7v52h-7z`, C.stone), f(`M${x} ${y - 28}h36v7h-36z`, c), f(`M${x - 2} ${y - 56}h9v30h-9z`, c), f(`M${x + 28} ${y - 21}h6v21h-6z`, C.stone));
/** Somebody in a bed, the head on the left. */
const lying = (x: number, y: number, look: Look, high: number, sheet: string, w = 150) => G(<g transform={`translate(${x + 118} ${y - 44}) rotate(-88)`}>{man({ look, high, mood: 'calm' })}</g>, f(`M${x + 44} ${y - 50}Q${x + 60} ${y - 62} ${x + 92} ${y - 58}Q${x + 126} ${y - 60} ${x + w - 6} ${y - 48}V${y - 30}H${x + 40}Z`, sheet), line(`M${x + 62} ${y - 56}Q${x + 70} ${y - 44} ${x + 64} ${y - 32}M${x + 106} ${y - 58}Q${x + 112} ${y - 44} ${x + 106} ${y - 32}`));
const bed = (x: number, y: number, w = 150) => G(f(`M${x} ${y - 34}h${w}v12h-${w}z`, '#ffffff'), f(`M${x - 4} ${y - 22}h${w + 8}v6h-${w + 8}z`, C.stone), f(`M${x - 6} ${y - 62}h7v62h-7z`, C.stone), f(`M${x + w} ${y - 48}h7v48h-7z`, C.stone));
const roller = (x: number, y: number, r = 6) => G(<circle cx={x} cy={y - r} r={r} className="f" fill={C.stone} />, <circle cx={x} cy={y - r} r={r / 3} className="k" />);
export const Hopital = ({ half }: { half?: 'l' | 'r' }) => {
  const L = half !== 'r', A = half !== 'l';
  return G(
    <Around from={1}><path d="M0 92H1000V572H0Z" className="t n" fill="#cfe9f8" /><path d="M0 572H1000V700H0Z" className="t" fill="#aab3c4" /><path d="M0 572H1000V584H0Z" className="t" fill="#e4e8ee" />{line('M0 92H1000')}</Around>,
    <Around from={2}><g className="is-far">{[[868, 420], [930, 440], [980, 410]].map(([x, y]) => <g key={x}><path d={`M${x} ${y + 24}V572`} className="o" />{crown(x, y, 44, x === 930 ? C.meadow : '#7fbf6a', x)}</g>)}</g></Around>,
    L && G(
      <It id="hopital">{f('M348 96H494V134H348Z', '#ffffff')}<path d="M362 134v6M480 134v6" className="o" style={{ strokeWidth: 3 }} />{f('M356 108h7v-7h8v7h7v8h-7v7h-8v-7h-7z', C.coral)}<text x="386" y="123" fontSize="21" className="mv-paint" fill={C.sea}>HÔPITAL</text></It>,
      /* Second floor: the operation, the bedroom */
      <Around from={2}>{room(14, 236, 0, '#cdeee0', line(Array.from({ length: 6 }, (_, j) => `M14 ${156 + j * 20}H250`).join('') + Array.from({ length: 12 }, (_, i) => `M${14 + i * 20} 140V268`).join('')))}{room(250, 250, 0, '#ffe9b8')}</Around>,
      <It id="operation">{f('M124 140h8v20h-8z', C.stone)}{f('M96 160H160L174 180H82Z', '#ffffff')}<ellipse cx="128" cy="180" rx="46" ry="7" className="f" fill={C.sun} />{lying(56, 274, CAST.tom, 96, GREEN, 146)}{f('M52 244H202V252H52Z', C.stone)}{f('M118 252h16v20h-16z', C.stone, 'r')}{f('M98 272h56v6h-56z', C.stone)}</It>,
      <It id="chirurgienne">{man({ look: { ...nurse(CAST.lin, C.leaf), hair: 'cap', hat: C.leaf }, x: 216, y: 278, high: 106, flip: true, mood: 'calm', pose: { b: [[14, -72], [24, -70]], hb: 'fist', a: [[-12, -67], [-4, -60]], ha: 'fist' } })}{mask(213, 185)}{line('M190 206l-8 8')}{man({ look: { ...nurse(CAST.sam, C.leaf), hair: 'cap', hat: C.leaf, glasses: true }, x: 38, y: 278, high: 108, mood: 'calm', pose: { b: [[14, -72], [22, -66]], hb: 'fist' } })}{mask(41, 183)}</It>,
      <It id="malade">{lying(268, 280, { ...CAST.paul, top: '#cfe6f8' }, 98, '#8fc7e0', 156)}{bed(268, 280, 156)}{f('M272 230Q288 222 300 232L298 246H272Z', '#ffffff')}</It>,
      <Around from={3}><path d="M444 278V166M432 166H456M430 278H458" className="o" style={{ strokeWidth: 2.4 }} />{f('M448 168h16v26h-16z', '#cfeaf5')}<path d="M456 194Q452 226 400 232" className="l" />{f(RR(300, 160, 92, 44, 2), '#a9dcf0')}{line('M346 160V204')}</Around>,
      <It id="bouquet">{man({ look: WHO.mamie, x: 478, y: 279, high: 98, flip: true, mood: 'smile', pose: { b: [[14, -72], [21, -76]], hb: 'fist' } })}{f('M452 204L462 204L464 222H458Z', '#ffffff')}{[[448, 196, C.coral], [457, 190, C.sun], [466, 196, C.lilac], [455, 201, C.rose], [463, 202, C.coral]].map(([x, y, c]) => <circle key={`${x}${y}`} cx={x as number} cy={y as number} r="5.6" className="f" fill={c as string} />)}</It>,
      /* First floor: the waiting room, the doctor */
      <Around from={3}>{room(14, 236, 1, '#fbd9d0')}{room(250, 250, 1, '#dbe9fb')}</Around>,
      <It id="attente">{f(RR(30, 300, 84, 46, 2), C.meadow)}{f('M34 342V328Q52 312 70 326T110 322V342Z', C.leaf)}{[20, 66, 112, 158].map((x, i) => <g key={x}>{chair(x, 424, [C.sea, C.sun, C.sea, C.sun][i])}</g>)}{([[CAST.awa, 42, 'calm'], [CAST.hugo, 88, 'oh'], [CAST.rosa, 134, 'smile']] as [Look, number, 'calm'][]).map(([look, x, mood]) => man({ look, x, y: 424, high: 108, mood, pose: POSES.sit }, x))}{f('M150 372h22v16h-22z', '#ffffff')}{line('M161 372v16')}{f('M212 404h30v20h-30z', C.brick)}{f('M227 404C208 392 208 366 216 356C222 366 226 372 227 382C230 366 236 356 244 354C248 372 242 392 227 404Z', C.leaf)}</It>,
      <Around from={4}>{f('M398 384H492V391H398Z', C.wood)}{f('M404 391h6v33h-6zM480 391h6v33h-6z', C.wood)}{f('M448 362h28v22h-28z', '#c9d3df')}{f(RR(272, 306, 40, 58, 2), '#ffffff')}<path d="M292 312a5 5 0 1 0 .1 0M292 322v18M282 328h20M292 340l-7 16M292 340l7 16" className="o" style={{ strokeWidth: 1.8 }} /></Around>,
      <It id="docteur">{man({ look: { ...coat(CAST.sam), low: '#5b6787' }, x: 372, y: 424, high: 116, flip: true, mood: 'smile', pose: { b: [[14, -74], [24, -72]], hb: 'fist', a: [[-13, -67], [-11, -52]] } })}<path d="M365 330Q356 348 346 344M378 330Q380 350 366 350L346 344" className="o" style={{ strokeWidth: 2 }} /><circle cx="342" cy="343" r="4.4" className="f" fill={C.coral} /></It>,
      <Around from={4}>{f('M286 396H340V402H286Z', C.stone)}{f('M292 402h5v22h-5zM328 402h5v22h-5z', C.stone)}{man({ look: { ...WHO.leo, top: '#ffffff', cut: 'shirt', low: C.sea, bare: undefined }, x: 312, y: 418, high: 78, mood: 'oh', pose: { ...POSES.sit } })}</Around>,
      /* Ground floor: reception, the corridor */
      <Around from={4}>{room(14, 236, 2, '#ffe9b8')}{room(250, 250, 2, '#e2d8f5')}{f('M20 448H112V474H20Z', C.sea)}<text x="66" y="467" fontSize="17" textAnchor="middle" className="mv-paint" fill="#ffffff">ACCUEIL</text></Around>,
      <It id="secretaire">{man({ look: { ...WHO.ines, cut: 'shirt', top: C.lilac, hair: 'bob' }, x: 74, y: 572, high: 112, mood: 'smile', pose: { b: [[13, -80], [7, -93]], hb: 'fist', a: [[-13, -67], [-2, -60]] } })}{f('M82 460q6 -1 6 5l-1 9q-1 5 -6 4z', INK)}{f('M22 514H152V568H22Z', C.wood)}{f('M16 508H158V516H16Z', '#ffffff')}{f('M104 486h32v22h-32z', '#c9d3df')}</It>,
      <Around from={5}>{man({ look: CAST.lola, x: 188, y: 568, high: 86, flip: true, mood: 'calm' })}{man({ look: CAST.awa, x: 222, y: 568, high: 112, flip: true, mood: 'calm' })}</Around>,
      <It id="fauteuil">{f('M338 484h8v50h-8z', C.sea)}{f('M344 526H388V534H344Z', C.sea)}<circle cx="356" cy="546" r="22" className="b" style={{ strokeWidth: 3 }} /><circle cx="356" cy="546" r="22" className="o" style={{ strokeWidth: 2.6 }} /><path d="M356 524V568M334 546H378M340 530L372 562M372 530L340 562" className="l" /><circle cx="392" cy="561" r="7" className="o" /><path d="M388 534L396 556H410M338 488H326" className="o" style={{ strokeWidth: 2.4 }} /></It>,
      <It id="infirmiere">{man({ look: nurse({ ...CAST.ana, hair: 'bun' }), x: 306, y: 568, high: 112, mood: 'laugh', pose: { b: [[14, -72], [19, -70]], hb: 'fist', a: [[-12, -67], [2, -68]] } })}</It>,
      <Around from={4}>{man({ look: CAST.tom, x: 352, y: 564, high: 106, mood: 'smile', pose: { ...POSES.sit, m: [[26, -30], [44, -24]] } })}</Around>,
      <It id="platre">{f('M374 527Q378 518 388 521L414 530Q424 526 428 530Q432 540 426 548Q418 552 412 546L380 538Q372 534 374 527Z', '#ffffff')}{heart(396, 531, 0.7)}</It>,
      <It id="bequille">{man({ look: { ...CAST.leon, top: C.leaf }, x: 458, y: 568, high: 114, flip: true, mood: 'calm', pose: { b: [[15, -72], [19, -56]], hb: 'fist', m: [[9, -30], [16, -16]] } })}<path d="M436 502L430 566" className="o" style={{ strokeWidth: 4.6 }} /><path d="M429 500h12M431 520h10" className="o" style={{ strokeWidth: 3.4 }} /></It>,
    ),
    A && G(
      /* Second floor */
      <Around from={2}>{room(500, 170, 0, '#fbd9e4')}{room(670, 170, 0, '#dbe9fb')}</Around>,
      <It id="berceau">{f('M512 232H580L572 262H520Z', '#ffffff')}<path d="M524 262L518 278M568 262L574 278" className="o" style={{ strokeWidth: 3 }} />{f('M518 234Q546 218 574 234L572 244H520Z', C.sun)}<circle cx="530" cy="228" r="8" className="f" fill={CAST.leon.skin} /><path d="M526 228q2 2 4 0M532 228q2 2 4 0" className="l" />{line('M548 160V178M528 184Q548 170 568 184')}{f('M524 184h8v10h-8z', C.coral)}{f('M544 180h8v10h-8z', C.sea)}{f('M564 184h8v10h-8z', C.leaf)}</It>,
      <It id="enceinte">{man({ look: { ...CAST.ana, hair: 'long', hc: '#c8602f', cut: 'dress', top: C.sea, low: C.sea, skirt: true, shoes: '#ffc83d' }, x: 628, y: 279, high: 110, flip: true, mood: 'smile', pose: { a: [[-14, -66], [-2, -56]], b: [[13, -68], [16, -54]] } })}{f('M620 218C608 220 604 236 610 246C616 254 628 252 632 246Z', C.sea)}<path d="M618 216Q606 220 606 234Q607 248 620 250" className="o" /></It>,
      <It id="microscope">{man({ look: coat(CAST.lin), x: 728, y: 279, high: 110, mood: 'calm', pose: { n: [5, -82], b: [[14, -70], [24, -66]], hb: 'fist', head: [4, -8], tilt: 16 } })}{f('M746 236H834V244H746Z', '#ffffff')}<path d="M754 244V278M826 244V278" className="o" style={{ strokeWidth: 3 }} />{f('M764 230H796V236H764Z', INK)}{f('M786 230Q806 212 790 192L783 197Q794 212 780 224V230Z', C.sea)}{f('M766 186L776 180L792 206L782 212Z', C.sea)}{f('M762 180L772 174L776 180L766 186Z', INK)}{f('M768 218H788V222H768Z', C.stone)}{f('M808 236V216h8V236Z', '#cfeaf5')}{f('M819 236V222h7V236Z', C.rose)}</It>,
      /* First floor */
      <Around from={3}>{room(500, 170, 1, '#cdeee0')}{room(670, 170, 1, '#fff0c9')}</Around>,
      <It id="dentiste">{f('M516 406L556 398L590 350L602 356L570 412L520 418Z', C.sea)}{f('M540 414h12v10h-12z', C.stone)}<g transform="translate(546 402) rotate(38)">{man({ look: CAST.noe, x: 0, y: 0, high: 84, mood: 'oh', pose: { l: [[-3, -24], [-20, -14]], m: [[4, -24], [-14, -10]] } })}</g>{man({ look: { ...coat(CAST.nour), hat: '#cfeaf5' }, x: 640, y: 424, high: 112, flip: true, mood: 'calm', pose: { b: [[14, -76], [25, -78]], hb: 'fist' } })}{mask(637, 325)}<path d="M612 340L602 336" className="o" style={{ strokeWidth: 2.4 }} />{f('M560 292h44l8 14h-60z', '#ffffff')}<ellipse cx="582" cy="306" rx="30" ry="4.6" className="f" fill={C.sun} /></It>,
      <It id="opticienne">{f(RR(760, 302, 68, 86, 3), '#ffffff')}{['E', 'F P', 'T O Z'].map((t, i) => <text key={t} x="794" y={332 + i * 21} fontSize={[27, 18, 13][i]} textAnchor="middle" className="mv-paint" fill={INK}>{t}</text>)}{man({ look: { ...coat(CAST.rosa), glasses: true, scarf: undefined }, x: 712, y: 424, high: 112, mood: 'smile', pose: { b: [[14, -80], [25, -88]], hb: 'point', a: [[-13, -67], [-10, -52]] } })}</It>,
      /* Ground floor: the emergencies */
      <Around from={4}>{room(500, 190, 2, '#ffe3dc')}</Around>,
      <It id="urgences">{f('M516 440H664V464H516Z', C.coral)}<text x="590" y="458.4" fontSize="18" textAnchor="middle" className="mv-paint" fill="#ffffff">URGENCES</text>{f('M672 470H690V572H672Z', '#a9dcf0')}{line('M681 470V572')}</It>,
      <It id="brancard">{lying(520, 548, { ...CAST.emil, top: C.rose }, 98, C.sun, 146)}{f('M516 512H672V520H516Z', '#ffffff')}<path d="M530 520L650 562M650 520L530 562M508 514H516" className="o" style={{ strokeWidth: 2.8 }} />{roller(534, 572)}{roller(646, 572)}</It>,
      <It id="infirmier">{man({ look: nurse(CAST.tom), x: 502 + 5, y: 570, high: 112, mood: 'oh', pose: { ...POSES.go, b: [[13, -68], [17, -56]], hb: 'fist' } })}</It>,
      /* Outside */
      <Around from={0}><path d="M818 428h12v144h-12z" className="k" /></Around>,
      <It id="ambulance"><path className="s" d="M716 580H996L1000 572H716Z" />{f('M716 474Q716 466 724 466H912L952 506L988 514Q996 518 996 530V562H716Z', '#ffffff')}{f('M716 526H996V538H716Z', C.coral)}{f('M916 474L946 506H900V474Z', '#8fd3ec')}{f('M880 474H894V506H880Z', '#8fd3ec')}{f('M725 490h9v-9h10v9h9v10h-9v9h-10v-9h-9z', C.sea)}<text x="812" y="501.2" fontSize="16.4" textAnchor="middle" className="mv-paint" fill={C.coral}>AMBULANCE</text>{line('M874 466V562M900 516h10')}{f('M838 456H862L866 466H834Z', C.sea)}{line('M828 454l-9 -5M850 449v-9M872 454l9 -5', 2)}{[766, 944].map(x => <g key={x}><circle cx={x} cy="562" r="19" className="k" /><circle cx={x} cy="562" r="9" className="f" fill={C.stone} /></g>)}</It>,
      <It id="helicoptere">{line('M868 116H996M932 116V128', 2.6)}<path d="M866 116H998" className="o" style={{ strokeWidth: 3 }} />{f('M904 130Q904 126 912 126H946Q974 130 980 158Q980 170 966 172H918Q900 168 900 150Z', C.sun)}{f('M946 132Q966 136 971 156H946Z', '#8fd3ec')}{f('M901 146L862 138V130L856 122L850 124L854 146L902 160Z', C.sun)}{f('M916 140h8v-8h8v8h8v8h-8v8h-8v-8h-8z', C.coral)}<path d="M912 182H972M922 172L918 182M958 172L962 182" className="o" style={{ strokeWidth: 2.4 }} /></It>,
    ),
    /* What is cut: walls and floors, in ink */
    <Around from={0}><path d={`M8 134H846V142H8ZM8 280H846V287H8ZM8 424H846V431H8Z${L ? 'M8 134h8v440h-8zM247 142h6v138h-6zM247 287h6v138h-6zM247 431h6v40h-6z' : ''}${A ? 'M838 134h8v297h-8zM667 142h6v138h-6zM667 287h6v138h-6zM688 431h6v36h-6z' : ''}M497 142h6v138h-6zM497 287h6v138h-6z`} className="k" /></Around>,
    <Pigeon x={560} y={134} s={1.05} />,
  );
};
