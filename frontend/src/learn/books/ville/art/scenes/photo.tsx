// Chapter 3: the family photo of the carnival; everybody has their opposite. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import { Around, It } from '../it';
import { CAST, Person, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const f = (d: string, c: string, k = 'f') => <path d={d} className={k} fill={c} />;
const bar = (w: number, r: number, c = INK): ReactNode => <g><path d={`M${-w} -1.2H${w}V1.2H${-w}Z`} className="f" fill={C.stone} /><circle cx={-w} cy="0" r={r} className="f" fill={c} /><circle cx={w} cy="0" r={r} className="f" fill={c} /></g>;
const planks = (y: number, h: number, c: string) => <>{f(`M0 ${y}H500V${y + 16}H0Z`, C.oak, 't')}{f(`M0 ${y + 16}H500V${y + h}H0Z`, c)}{line(Array.from({ length: 9 }, (_, i) => `M${i * 60 + 10} ${y + 16}V${y + h}`).join(''))}</>;
export const Photo = () => G(
  <Around from={1}><path d="M0 0H500V700H0Z" className="t n" fill="#fff3cf" />{Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, b = a + Math.PI / 12; return <path key={i} d={`M250 340L${(250 + 620 * Math.cos(a)).toFixed(0)} ${(340 + 620 * Math.sin(a)).toFixed(0)}L${(250 + 620 * Math.cos(b)).toFixed(0)} ${(340 + 620 * Math.sin(b)).toFixed(0)}Z`} className="t n" fill="#ffd873" />; })}</Around>,
  <Around from={5}><path d="M0 0H500V86H0Z" className="t n" fill="#ffffff" />{f('M0 86H500V104Q470 124 438 104Q406 124 374 104Q342 124 310 104Q278 124 246 104Q214 124 182 104Q150 124 118 104Q86 124 54 104Q22 124 0 106Z', C.coral)}</Around>,
  <Around from={3}>{planks(356, 74, C.sea)}</Around>,
  /* Behind */
  <It id="fort"><Person look={{ ...CAST.leon, cut: 'stripes', top: '#ffffff', sleeve: 0, low: C.deep, big: 1.24, hair: 'bald', hc: '#2a2230', stache: '#2a2230', beard: undefined, more: C.coral }} x={74} y={364} high={176} pose={{ a: [[-18, -88], [-16, -108]], b: [[18, -88], [16, -108]], ha: 'fist', hb: 'fist' }} mood="smile" /><g transform="translate(74 172) scale(1.7)">{bar(29, 11)}</g></It>,
  <It id="faible"><Person look={{ ...CAST.tom, cut: 'stripes', top: '#ffffff', sleeve: 0, low: C.deep, big: 0.86 }} x={196} y={364} high={166} pose={{ n: [4, -80], h: [-2, -50], a: [[-2, -64], [10, -52]], b: [[15, -64], [20, -52]], ha: 'fist', hb: 'fist', l: [[2, -28], [-6, -5]], m: [[10, -28], [7, -5]], tilt: 12 }} mood="sad" /><g transform="translate(222 286) scale(1.5) rotate(-5)">{bar(11, 4, C.coral)}</g>{line('M176 210l-8 -4M174 222h-9M232 208l8 -5M234 220h8', 1.4)}</It>,
  <It id="grand">{f('M318 252L328 252L324 366L316 366ZM344 252L354 252L356 366L348 366Z', C.wood)}<Person look={CAST.awa} x={336} y={268} high={160} shadow={false} pose={{ a: [[-15, -78], [-24, -88]], b: [[15, -78], [24, -88]], ha: 'flat', hb: 'flat' }} mood="laugh" /></It>,
  <It id="petit"><Person look={{ ...WHO.leo, top: C.coral, low: C.coral, more: C.sun }} x={436} y={364} high={92} pose={{ a: [[-14, -72], [-6, -62]], b: [[14, -78], [18, -92]], ha: 'fist', hb: 'flat' }} mood="laugh" /></It>,
  <Around from={3}>{planks(566, 150, C.coral)}</Around>,
  /* In front */
  <It id="long"><path d="M44 416C18 440 26 520 20 574C40 584 62 582 74 574L82 430Z" className="f" fill={CAST.lin.hc} />{line('M42 436Q32 510 34 574M54 440Q46 510 48 576M66 446Q62 520 62 576')}<Person look={CAST.lin} x={64} y={578} high={174} pose={{ a: [[-12, -67], [-9, -52]], b: [[13, -68], [20, -58]], hb: 'flat' }} mood="smile" /></It>,
  <It id="court"><Person look={{ ...CAST.nour, hair: 'short', hc: '#e0b25a' }} x={138} y={578} high={170} pose={{ a: [[-15, -76], [-7, -92]], b: [[13, -68], [16, -54]], ha: 'flat' }} mood="smile" /></It>,
  <It id="gros"><Person look={{ ...CAST.hugo, cut: 'shirt', top: C.sun, low: C.leaf }} x={228} y={578} high={172} pose={{ n: [0, -84], h: [0, -46] }} mood="laugh" /><g transform="translate(228 474)"><ellipse cx="6" cy="0" rx="46" ry="43" className="f" fill={C.sun} /><path d="M38 -31A46 43 0 0 1 0 43Q40 26 38 -31Z" className="r n" fill="#d99c1e" />{[-22, 0, 22].map(y => <circle key={y} cx="16" cy={y} r="4.6" className="f" fill={C.coral} />)}{line('M-26 -22Q-34 0 -26 22', 1.2)}</g></It>,
  <It id="mince"><Person look={{ ...CAST.emil, big: 0.62, cut: 'suit', top: C.lilac, low: C.lilac }} x={308} y={578} high={184} pose={{ a: [[-7, -66], [-7, -50]], b: [[7, -66], [7, -50]], l: [[-2.4, -26], [-2.6, -4]], m: [[2.4, -26], [2.6, -4]] }} mood="calm" /></It>,
  <It id="mouille"><g transform="translate(-20 0)"><Person look={{ ...CAST.jade, top: '#6fb4d8', low: '#3f79ad' }} x={398} y={578} high={168} pose={{ a: [[-16, -68], [-22, -56]], b: [[15, -68], [20, -56]], ha: 'flat', hb: 'flat' }} mood="oh" />{line('M364 494v9M372 512v9M360 520v7M432 494v9M426 514v9M386 470v8M410 474v8M392 500v8M404 518v8M388 540v8M408 546v8', 1.6)}<path d="M364 578Q398 566 436 578Q444 590 398 590Q356 590 364 578Z" className="t" fill="#5fb7e0" /></g></It>,
  <It id="sec"><g transform="translate(-18 0)"><Person look={{ ...CAST.lola }} x={466} y={578} high={164} pose={{ a: [[-14, -68], [-4, -62]], b: [[13, -68], [6, -62]], ha: 'fist', hb: 'fist' }} mood="smile" flip />{f('M450 440Q466 456 484 440L492 500L478 502L474 466Q466 470 458 466L456 500L442 502Z', '#ffffff')}{line('M444 492L456 490M480 492L491 490')}</g></It>,
  <Around from={5}>{f('M488 26H500V566H484Q494 300 488 26Z', C.coral)}{null}</Around>,
  <Pigeon x={470} y={300} s={1.5} flip />,
);
