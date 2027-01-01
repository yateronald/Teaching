// Chapter 3: the giant of the carnival is being painted in the workshop. 1000 x 700.
import type { ReactNode } from 'react';
import { C, view } from '../axo';
import { lump, palm, thick } from '../flesh';
import { pot } from '../food';
import { Around, Clip, It } from '../it';
import { CAST, Person, WHO } from '../people';
import { box, G, line, rod, turned } from '../solid';
import * as T from '../things';
import { Pigeon } from '../town';

const SKIN = '#f6c9a4', HAIR = '#a8512f', V = view(6, 26, 100, 0, 396);
const F = (d: string, c: string, k = 'f') => <path d={d} className={k} fill={c} />;
const wide = (d: string, w = 1.9) => <path d={d} className="o" style={{ strokeWidth: w }} />;
/** A patch of skin one can touch: it has no line of its own. */
const patch = (d: string, c: string) => <path d={d} className="f n" fill={c} />;
const brush = (c: string, turn: number, k = 1) => <g transform={`rotate(${turn}) scale(${k})`}><path d="M-1 6L1 6L1.6 -14L-1.6 -14Z" className="f" fill={C.wood} /><path d="M-2.6 -14H2.6V-18H-2.6Z" className="f" fill={C.stone} /><path d="M-2.6 -18H2.6L1.6 -26L-1.6 -26Z" className="f" fill={c} /></g>;
const back = () => {
  const bay = (x: number) => { const p = V.p(x, 0, 0); return G(<path d={`M${p[0]} 104H${p[0] + 150}V312H${p[0]}Z`} className="t" fill="#d9f0f8" />, <path d={`M${p[0]} 312V248l22 -20l24 18l30 -26l34 28l40 -20V312Z`} className="t n" fill="#bcdcec" />, line(`M${p[0] + 50} 104V312M${p[0] + 100} 104V312M${p[0]} 174H${p[0] + 150}M${p[0]} 243H${p[0] + 150}`, 1.6)); };
  return G(<path d="M0 0H1000V470H0Z" className="t n" fill="#f7e2b8" />, line(Array.from({ length: 7 }, (_, i) => `M0 ${i * 44 + 96}H1000`).join('')), bay(0.3), bay(4.66),
    <path d={V.poly([[-2, 0, 0], [12, 0, 0], [12, 8, 0], [-2, 8, 0]])} className="t" fill="#eccd9c" />, line(V.on('g', [-2, 0, 0], Array.from({ length: 24 }, (_, i) => `M0 ${i * 34}L1400 ${i * 34}`).join('') + Array.from({ length: 115 }, (_, i) => { const r = i % 23, u = Math.floor(i / 23) * 260 + (r * 97) % 260; return `M${u} ${r * 34}L${u} ${r * 34 + 34}`; }).join(''))));
};
const BELLY = 'M300 470C330 414 460 400 520 452C560 520 500 590 420 590C340 590 280 530 300 470Z';
const TRUNK = 'M196 372C206 344 232 340 246 330L306 326C330 336 372 336 396 352C446 384 520 420 528 492C530 540 512 566 474 570L330 572C262 566 214 470 196 372Z';
const LEFT = (
  <>
    {/* The arm on which he leans */}
    <It id="bras">{thick([[222, 372], [150, 408], [96, 452], [92, 506], [112, 546]], [74, 60, 50, 46, 38], SKIN)}</It>
    <It id="coude">{patch('M74 446C74 430 96 424 108 434C118 446 112 470 96 474C80 472 74 460 74 446Z', '#f1b98f')}{line('M82 448Q92 456 104 448M84 458Q92 464 102 458', 1)}</It>
    <It id="bras">{[[0, 0, -8], [1, 13, 2], [2, 26, 10]].map(([i, x, a]) => <g key={i} transform={`rotate(${a} ${112 + x} 548)`}>{thick([[106 + x, 540], [104 + x, 566], [106 + x, 582]], [15, 14, 12], SKIN)}</g>)}{thick([[126, 536], [146, 552], [158, 566]], [17, 14, 12], SKIN)}{lump(116, 543, 21, 17, SKIN)}</It>
  </>
);
const HEAD = (
  <>
    <It id="cou">{F('M234 306L302 304C300 326 306 336 322 346C290 372 246 372 216 350C232 340 236 328 234 306Z', SKIN)}{F('M234 306L302 304L301 322C280 338 252 340 234 326Z', SKIN, 'r n')}</It>
    <It id="oreille">{lump(178, 218, 17, 25, SKIN, -6)}{lump(348, 216, 17, 25, SKIN, 6)}{line('M170 210C176 200 186 206 182 216C178 222 184 226 180 232M356 208C350 198 340 204 344 214C348 220 342 224 346 230', 1.2)}</It>
    <It id="visage">{F('M182 172C180 118 346 116 344 172L345 230C344 288 304 326 263 326C222 326 182 288 181 230Z', SKIN)}{F('M344 180L345 230C344 288 304 326 263 326C312 308 330 262 326 176Z', SKIN, 'r n')}{wide('M182 172L181 230C182 288 222 326 263 326C304 326 344 288 345 230L344 172')}</It>
    <It id="front">{patch('M206 176C206 150 320 150 322 176C300 168 228 168 206 176Z', '#fbdcc0')}{line('M232 164Q262 159 292 163', 1)}</It>
    <It id="joue"><circle cx="207" cy="252" r="19" className="t n" fill="#f08a72" /><circle cx="320" cy="250" r="19" className="t n" fill="#f08a72" /></It>
    <It id="menton">{patch('M236 312C240 300 286 300 290 311C284 322 246 324 236 312Z', '#fbdcc0')}{line('M256 312Q263 306 270 312', 1.2)}</It>
    <It id="oeil">{[226, 301].map(x => <g key={x}><path d={`M${x - 21} 210Q${x} 190 ${x + 21} 210Q${x} 226 ${x - 21} 210Z`} className="t" fill="#ffffff" /><circle cx={x + 4} cy="209" r="8.4" className="f" fill={C.sea} /><circle cx={x + 4} cy="209" r="3.8" className="k" />{line(`M${x - 21} 210l-5 -4M${x - 12} 202l-4 -6M${x} 199l-1 -7M${x + 12} 202l3 -6M${x + 21} 210l5 -4`, 1.3)}</g>)}</It>
    <It id="sourcil">{F('M200 190Q222 170 248 185Q224 180 202 196Z', HAIR)}{F('M326 188Q304 168 279 184Q302 180 324 195Z', HAIR)}</It>
    <It id="bouche">{F('M226 278Q263 290 302 276Q296 308 264 309Q234 308 226 278Z', '#9c2b34')}</It>
    <It id="dent">{F('M232 280Q263 290 297 278L293 289Q264 298 237 290Z', '#ffffff')}{line('M246 284V292M258 286V295M270 286V295M282 283V292', 1)}</It>
    <It id="levre">{F('M234 294Q264 304 295 292Q290 316 264 316Q240 316 234 294Z', '#e8604c')}</It>
    <It id="moustache">{F('M264 264C250 252 226 262 216 274C204 286 190 276 194 264C184 276 190 296 212 292C232 290 250 284 264 274C278 284 298 288 318 290C340 292 344 272 334 262C338 274 326 284 314 272C302 260 278 252 264 264Z', HAIR)}{line('M256 268Q236 270 222 282M272 268Q292 270 308 280', 1)}</It>
    <It id="nez">{F('M252 206C250 226 236 236 240 250C246 262 284 262 288 249C290 236 276 226 274 206', SKIN)}{F('M274 208C276 226 290 236 288 249C284 259 268 261 258 259C278 252 276 230 268 208Z', SKIN, 'r n')}{line('M249 252Q253 247 257 252M271 252Q275 247 279 251', 1.4)}</It>
    <It id="cheveux">{F('M172 214C150 120 206 84 262 96C318 80 380 116 354 212C350 190 344 176 336 166C308 164 280 148 264 128C244 150 216 164 190 168C180 180 176 196 172 214Z', HAIR)}{F('M354 212C380 116 318 80 262 96C320 98 350 130 344 176Z', HAIR, 'r n')}{line('M264 128Q262 112 266 98M250 136Q222 140 196 156M240 120Q208 122 184 146M230 104Q198 112 178 138M280 140Q304 152 330 156M288 120Q322 128 342 150M298 104Q332 116 350 140', 1.2)}{wide('M172 214C150 120 206 84 262 96C318 80 380 116 354 212')}</It>
  </>
);
const BODY = (
  <>
    
    <It id="poitrine">{F(TRUNK, '#ffffff')}<Clip d={TRUNK}>{[0, 1, 2].map(i => <path key={i} d={`M160 ${388 + i * 42}Q330 ${418 + i * 40} 560 ${330 + i * 44}L560 ${350 + i * 44}Q330 ${438 + i * 40} 160 ${408 + i * 42}Z`} className="f n" fill={C.sea} />)}</Clip></It>
    <It id="ventre"><Clip d={TRUNK}><Clip d={BELLY}><path d={BELLY} className="t n" fill="#ffffff" />{[0, 1, 2, 3].map(i => <path key={i} d={`M286 ${474 + i * 34}Q410 ${508 + i * 30} 552 ${450 + i * 34}L552 ${466 + i * 34}Q410 ${526 + i * 30} 286 ${491 + i * 34}Z`} className="f n" fill={C.sea} />)}</Clip><path d="M516 440C552 500 520 576 440 590L560 590V440Z" className="s" /></Clip>{line('M300 470C330 414 460 400 520 452', 1.4)}<path d="M404 486q7 5 14 -1" className="o" style={{ strokeWidth: 2.4 }} /></It>
    {wide(TRUNK, 2.2)}
    <It id="epaule">{thick([[226, 364], [204, 376], [188, 396]], [50, 60, 62], SKIN, { foot: true })}{F('M228 340C234 336 244 334 250 332L262 376L240 392Z', C.sea)}</It>
  </>
);
const h = palm(SKIN);
const RIGHT = (
  <>
    <It id="cuisse">{thick([[474, 520], [580, 430], [668, 350]], [118, 98, 78], SKIN)}</It>
    <It id="mollet">{thick([[672, 352], [712, 420], [742, 500], [752, 540]], [72, 68, 50, 42], SKIN)}{line('M716 384Q742 430 748 480', 1)}</It>
    <It id="genou">{lump(676, 346, 39, 37, SKIN, 30)}{line('M654 336Q672 322 694 336M662 354Q676 364 690 356', 1.4)}</It>
    <It id="jambe">{thick([[470, 536], [640, 534], [760, 528], [880, 526]], [104, 84, 66, 48], SKIN)}{line('M610 520Q650 512 676 522M620 548Q650 556 680 546', 1.2)}{line('M730 512l6 -8M752 514l6 -8M774 512l6 -8M796 514l6 -8M742 540l6 7M766 540l6 7M790 538l6 7', 1)}</It>
    <It id="cheville">{lump(872, 524, 24, 26, SKIN)}{line('M864 516Q872 508 880 516', 1.2)}</It>
    <It id="pied">{F('M888 558C872 520 876 452 890 416C906 392 958 392 966 418C976 460 958 520 948 560C938 584 900 584 888 558Z', '#fbdcc0')}{F('M966 418C976 460 958 520 948 560C938 584 900 584 890 562C930 556 946 480 946 404C956 406 962 410 966 418Z', '#fbdcc0', 'r n')}{line('M900 446Q926 436 952 448M906 470Q926 520 914 540', 1.2)}{wide('M888 558C872 520 876 452 890 416C906 392 958 392 966 418C976 460 958 520 948 560C938 584 900 584 888 558Z')}</It>
    <It id="talon">{patch('M892 556C890 536 946 534 947 554C938 580 902 580 892 556Z', '#f1b98f')}{line('M902 562Q918 570 936 560', 1.2)}</It>
    <It id="orteil">{[[892, 394, 13, 19, -16], [913, 382, 11, 17, -6], [931, 380, 10, 15, 2], [947, 384, 9, 13, 8], [961, 394, 8, 11, 18]].map(([x, y, a, b, t], i) => <g key={i}>{lump(x, y, a, b, SKIN, t)}</g>)}</It>
    {/* The arm in the air */}
    <It id="bras">{thick([[388, 372], [470, 372], [552, 338]], [72, 60, 48], SKIN)}{thick([[550, 336], [584, 280], [604, 226]], [48, 44, 32], SKIN, { foot: true })}</It>
    <It id="epaule">{thick([[366, 356], [390, 364], [414, 374]], [44, 62, 64], SKIN, { foot: true })}{F('M322 330C332 332 344 334 352 336L366 380L340 386Z', C.sea)}</It>
    <g transform="translate(606 226) rotate(8) scale(1.36)">
      <It id="pouce">{h.thumb}</It><It id="doigt">{h.fingers}</It><It id="main">{h.hand}</It>
    </g>
    <It id="poignet">{patch('M592 238C598 230 612 229 619 234L615 250C606 255 597 254 590 249Z', '#f1b98f')}{line('M588 240Q604 246 622 238', 1.3)}</It>
  </>
);
/** The other one: she is seen from behind. */
const DUMMY = (
  <g transform="translate(842 52)">
    <Around from={4}>{F('M-128 262H64V300H-128Z', C.wood)}{F('M-134 254H70V264H-134Z', C.wood, 't')}{line('M-98 264V300M-70 264V300M-42 264V300M-14 264V300M12 264V300M38 264V300')}</Around>
    <It id="dos">{F('M-10 62C-34 66 -44 78 -42 96C-40 120 -30 134 -27 150L51 150C54 134 64 120 66 96C68 78 58 66 34 62Z', '#ffffff')}{F('M-10 62L-16 80C-8 104 32 104 40 80L34 62Z', SKIN, 't')}{F('M66 96C64 120 54 134 51 150L30 150C40 128 46 100 46 66C60 70 67 80 66 96Z', '#ffffff', 'r n')}{line('M12 70V146M-14 98Q-6 112 -2 100M38 98Q30 112 26 100', 1.1)}</It>
    <It id="hanche">{F('M-26 158C-46 182 -50 210 -44 232L68 232C74 210 70 182 50 158Z', C.coral)}{F('M50 158C70 182 74 210 68 232L44 232C50 206 46 180 30 158Z', C.coral, 'r n')}</It>
    <It id="fesses">{F('M-34 206C-34 186 12 186 12 208C12 186 58 186 58 206C58 238 14 244 12 228C10 244 -34 238 -34 206Z', C.coral, 't')}{line('M12 200V232', 1.4)}</It>
    <It id="taille">{F('M-29 146H53V160H-29Z', C.sun)}{F('M4 143H20V163H4Z', C.sun)}</It>
    <Around from={5}>{thick([[-34, 78], [-62, 104], [-34, 152]], [22, 19, 15], SKIN)}{thick([[58, 78], [88, 106], [58, 154]], [22, 19, 15], SKIN)}{F('M-20 236L-16 256H6V236ZM18 236V256H40L46 236Z', SKIN)}</Around>
    <It id="nuque">{F('M0 28H24L28 64Q12 72 -4 64Z', SKIN)}{line('M8 34V62M16 34V62')}</It>
    <Around from={3}>{F('M-14 14C-18 -12 -4 -24 12 -24C28 -24 42 -12 38 14C34 34 22 40 12 40C2 40 -10 34 -14 14Z', '#3a2a2c')}{F('M-4 -22C-10 -44 34 -44 28 -22C24 -14 0 -14 -4 -22Z', '#3a2a2c')}{line('M-8 10Q12 24 32 10M-10 -2Q12 12 34 -2M0 -30Q12 -36 24 -30', 1.1)}{F('M-8 -22H32V-15H-8Z', C.coral)}</Around>
  </g>
);
const KING = (
  <g transform="translate(64 152)">
    <Around from={6}>{F('M-60 78H66V88H-60Z', C.wood)}{F('M-46 88L-34 88L-46 112ZM52 88L40 88L52 112Z', C.wood)}</Around>
    <It id="tete">{lump(0, 34, 37, 43, SKIN)}{F('M-34 0L-40 -36L-19 -16L0 -46L20 -16L41 -36L34 0Q0 -12 -34 0Z', C.sun)}{F('M-37 40C-30 92 30 92 37 40C24 60 14 52 0 52C-14 52 -24 60 -37 40Z', '#ffffff')}<circle cx="-13" cy="28" r="3.4" className="k" /><circle cx="13" cy="28" r="3.4" className="k" />{F('M-5 28Q0 46 8 40L5 28Z', SKIN)}{line('M-20 18Q-12 12 -6 18M8 18Q14 12 22 18', 2.2)}<circle cx="0" cy="-46" r="4" className="f" fill={C.coral} /></It>
  </g>
);
const step = (x: number, y: number, z: number, c = C.wood) => { const v = view(12, 20, 62, x, y); return G(box(v, 0, 0, z - 0.09, 0.95, 0.6, 0.09, c), rod(v, [0.04, 0.56, 0], [0.04, 0.56, z], 0.05, c), rod(v, [0.9, 0.56, 0], [0.9, 0.56, z], 0.05, c), rod(v, [0.9, 0.04, 0], [0.9, 0.04, z], 0.05, c), rod(v, [0.04, 0.56, z * 0.35], [0.9, 0.56, z * 0.7], 0.035, c)); };
export const Geant = ({ half }: { half?: 'l' | 'r' }) => {
  const Bird: ReactNode = <Pigeon x={690} y={312} s={1.5} flip />;
  return (
    <>
      <Around from={2}>{back()}</Around>
      {half !== 'r' && KING}{half !== 'l' && DUMMY}
      <ellipse cx="520" cy="574" rx="470" ry="20" className="s" />
      {/* The ladders are behind him */}
      <Around from={7}>{T.ladder(view(10, 14, 62, 402, 588), 0, 0, 0, 5.1, 0.2, 0.6, C.oak)}</Around>
      {half !== 'l' && <Around from={5}><Person look={CAST.rosa} x={748} y={312} high={108} pose={{ a: [[-12, -70], [2, -70]], b: [[13, -72], [28, -74]], ha: 'fist', hb: 'fist' }} mood="smile" far={<path d="M-20 -2L6 -1L6 2L-20 1Z" className="f" fill={C.sun} />} /></Around>}
      {LEFT}{RIGHT}{BODY}{HEAD}
      <It id="ongle">{[[612, 86], [588, 92], [632, 94], [652, 118]].slice(0, 0).map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" />)}{[[892, 384, 6, 7, -16], [913, 373, 5, 6, -6], [931, 372, 4.6, 5.4, 2], [947, 377, 4, 5, 8], [961, 388, 3.6, 4.4, 18]].map(([x, y, a, b, t], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} transform={`rotate(${t} ${x} ${y})`} className="f" fill={C.coral} />)}</It>
      {/* The people who work on him */}
      {half !== 'r' && <Around from={6}><Person look={WHO.lucien} x={420} y={286} high={116} flip shadow={false} pose={{ n: [2, -83], h: [0, -50], a: [[-12, -70], [-15, -54]], b: [[16, -78], [31, -72]], ha: 'fist', hb: 'fist', l: [[-2, -28], [-4, -4]], m: [[9, -36], [6, -15]], head: [1.4, -9.2], tilt: 6 }} far={brush(HAIR, 78)} near={pot0} /></Around>}
      {half !== 'l' && <Around from={9}>{step(806, 566, 1.5)}<Person look={WHO.ines} x={838} y={474} high={118} shadow={false} pose={{ n: [3, -82], h: [0, -50], a: [[-12, -68], [-6, -56]], b: [[16, -78], [29, -84]], ha: 'fist', hb: 'fist', head: [1.8, -9], tilt: 2 }} mood="smile" far={brush(C.coral, 52, 0.7)} near={<path d="M-5 -2H5V9H-5ZM-2 -8H2V-2H-2Z" className="f" fill={C.coral} />} /></Around>}
      {half !== 'l' && <Around from={4}><Person look={WHO.leo} x={632} y={414} high={84} shadow={false} pose={{ n: [-1, -62], h: [0, -28], a: [[-11, -46], [-14, -32]], b: [[14, -72], [20, -88]], hb: 'flat', l: [[17, -30], [20, -6]], m: [[20, -31], [26, -8]] }} mood="laugh" /></Around>}
      <Around from={8}><Person look={WHO.karim} x={560} y={572} high={124} pose={{ n: [3, -82], h: [0, -50], a: [[-8, -66], [10, -62]], b: [[16, -70], [26, -78]], ha: 'fist', hb: 'fist', l: [[-6, -28], [-11, -5]], m: [[8, -28], [10, -4]] }} mood="smile" far={<g transform="rotate(38)"><path d="M-1 46L1 46L1 -16L-1 -16Z" className="f" fill={C.wood} /><path d="M-9 -16H9V-20H-9Z" className="f" fill={C.coral} /><path d="M-9 -20H9L7 -28H-7Z" className="f" fill="#ffffff" /></g>} /></Around>
      <Around from={3}>{(() => { const v = view(12, 26, 100, 640, 612); return G(pot(v, 0.2, 0, 0, 0.15, 0.26, '#c8d3de', '#f2b98f'), pot(v, 0.62, 0.2, 0, 0.15, 0.26, '#c8d3de', C.sea)); })()}{(() => { const v = view(12, 26, 100, 226, 620); return G(turned(v, 0, 0, 0, [[0.15, 0], [0.16, 0.27]], C.coral, { open: C.coral }), turned(v, 0.42, 0.1, 0, [[0.15, 0], [0.16, 0.27]], C.sun, { open: C.sun })); })()}</Around>
      {half !== 'l' && Bird}
    </>
  );
};
const pot0 = <g><path d="M-5 5Q0 -4 5 5" className="l" style={{ strokeWidth: 1.2 }} /><path d="M-6 5L6 5L5 16L-5 16Z" className="f" fill={C.stone} /><path d="M-6 5L6 5L5.6 8L-5.6 8Z" className="f" fill={HAIR} /></g>;
