// Chapter 5: the stairs of the building, cut open. Everybody has their character. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man, type Who } from '../facade';
import { Around, It } from '../it';
import { CAST } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

/** A flight of stairs: from its foot to its top, in so many steps. */
const flight = (x0: number, y0: number, x1: number, y1: number, n: number) => { const w = (x1 - x0) / n, h = (y1 - y0) / n; let d = `M${x0} ${y0}`; for (let i = 0; i < n; i++) d += `V${(y0 + h * (i + 1)).toFixed(1)}H${(x0 + w * (i + 1)).toFixed(1)}`; return `${d}V${y1 + 30}L${x0} ${y0 + 30}Z`; };
const A = [40, 574, 330, 446] as const, B = [330, 446, 66, 318] as const, D = [66, 318, 330, 190] as const, N = 9;
const on = ([x0, y0, x1, y1]: readonly [number, number, number, number], i: number) => ({ x: x0 + ((x1 - x0) / N) * (i + 0.5), y: y0 + ((y1 - y0) / N) * (i + 1) });
const rail = ([x0, y0, x1, y1]: readonly [number, number, number, number]) => G(line(Array.from({ length: N + 1 }, (_, i) => `M${x0 + ((x1 - x0) / N) * i} ${y0 + ((y1 - y0) / N) * i - 4}v-52`).join('')), <path d={`M${x0 - 4} ${y0 - 58}L${x1 + 4} ${y1 - 58}`} className="o" style={{ strokeWidth: 6.4 }} />, <path d={`M${x0 - 4} ${y0 - 58}L${x1 + 4} ${y1 - 58}`} className="rd" style={{ strokeWidth: 4, stroke: C.wood }} fill="none" />);
const who = (id: string, p: { x: number; y: number }, w: Who, more: ReactNode = null) => <It key={id} id={id}>{man({ high: 112, ...w, x: p.x, y: p.y })}{more}</It>;
const door = (x: number, y: number, c: string) => G(f(`M${x - 5} ${y - 124}H${x + 59}V${y}H${x - 5}Z`, '#ffffff'), f(`M${x} ${y - 118}H${x + 54}V${y}H${x}Z`, c), line(`M${x + 8} ${y - 108}H${x + 46}V${y - 64}H${x + 8}ZM${x + 8} ${y - 54}H${x + 46}V${y - 10}H${x + 8}Z`), <circle cx={x + 48} cy={y - 58} r="2.6" className="f" fill={C.sun} />);
export const Escalier = () => {
  const s = on(B, 5), u = on(A, 6);
  return G(
    <Around from={2}><path d="M0 92H500V580H0Z" className="t" fill="#cfe6d6" /><path d="M0 92H392V190H0ZM0 318H392V446H0Z" className="t n" fill="#dff0e3" /></Around>,
    <Around from={4}>{door(338, 190, C.coral)}{door(8, 318, C.sea)}{door(338, 446, C.sun)}</Around>,
    <It id="rampe">{rail(D)}{rail(B)}{rail(A)}</It>,
    <It id="marche"><path d={flight(...D, N)} className="f" fill={C.oak} /><path d={flight(...B, N)} className="f" fill={C.oak} /><path d={flight(...A, N)} className="f" fill={C.oak} /></It>,
    <Around from={3}>{f('M326 190H396V202H326ZM0 318H70V330H0ZM326 446H396V458H326Z', INK)}{f('M0 574H400V590H0Z', INK)}{f('M0 590H500V700H0Z', C.sand)}</Around>,
    /* The lift */
    <Around from={5}><path d="M398 92H490V590H398Z" className="f" fill="#e6ebf2" />{line('M414 92V590M474 92V590')}<path d="M444 92V318" className="o" style={{ strokeWidth: 2.6 }} /></Around>,
    <It id="ascenseur">{f('M404 318H484V450H404Z', C.stone)}{f('M411 330H477V446H411Z', '#fff1c9', 't')}{man({ look: CAST.emil, x: 432, y: 446, high: 104, pose: { a: [[-13, -67], [-10, -52]], b: [[13, -72], [24, -76]], hb: 'point' }, mood: 'calm' })}{line('M444 330V446')}{f('M463 372H474V398H463Z', '#ffffff')}{[378, 385, 392].map(y => <circle key={y} cx="468.5" cy={y} r="2" className="f" fill={C.coral} />)}</It>,
    <It id="etage"><circle cx="318" cy="132" r="17" className="f" fill={C.sea} /><text x="318" y="140" fontSize="23" textAnchor="middle" fill="#ffffff" className="mv-paint">3</text><circle cx="35" cy="172" r="15" className="f" fill={C.sea} /><text x="35" y="179" fontSize="20" textAnchor="middle" fill="#ffffff" className="mv-paint">2</text><circle cx="318" cy="352" r="15" className="f" fill={C.sea} /><text x="318" y="359" fontSize="20" textAnchor="middle" fill="#ffffff" className="mv-paint">1</text></It>,
    <It id="paillasson">{f('M336 446H394L398 456H332Z', C.brick, 't')}{line('M340 449h6M350 449h6M360 449h6M370 449h6M380 449h6M338 453h6M350 453h6M362 453h6M374 453h6M384 453h6')}</It>,
    /* Top to bottom */
    who('curieux', { x: 366, y: 190 }, { look: { ...CAST.noe, top: C.leaf }, high: 86, pose: { n: [12, -74], h: [-3, -50], head: [6, -7.4], tilt: 10, a: [[8, -58], [16, -48]], b: [[20, -60], [26, -50]], l: [[-4, -27], [-7, -4]], m: [[5, -27], [4, -4]] }, mood: 'oh' }),
    who('jeune', on(D, 6), { look: { ...CAST.lin }, pose: { a: [[-12, -67], [-10, -52]], b: [[13, -70], [20, -64]], hb: 'flat' }, mood: 'smile', flip: true }),
    who('vieux', on(D, 3.6), { look: { ...CAST.paul, hair: 'cap', hat: C.brick, top: C.sand }, high: 104, pose: { n: [6, -80], h: [-2, -49], b: [[14, -66], [19, -54]], hb: 'fist', a: [[-8, -66], [-8, -51]], head: [2.4, -8.6], tilt: 8 }, mood: 'smile', far: f('M-1.2 -4H1.2V54H-1.2Z', C.wood) }),
    who('gentil', on(D, 0.7), { look: { ...CAST.jade, top: C.lilac }, pose: { a: [[-13, -67], [-15, -50]], b: [[13, -67], [16, -50]], ha: 'fist', hb: 'fist' }, mood: 'smile', near: f('M-9 4H9L7 28H-7Z', C.leaf), far: f('M-9 4H9L7 28H-7Z', C.coral) }),
    /* Asleep in the middle */
    <It id="paresseux"><g transform={`translate(${s.x + 4} ${s.y - 6}) rotate(26)`}>{man({ look: { ...CAST.tom, top: C.sun }, x: 48, y: 4, high: 104, pose: { n: [-46, -14], h: [-14, -9], head: [-8.6, -3], tilt: -74, a: [[-34, -20], [-46, -26]], b: [[-26, -16], [-16, -20]], l: [[8, -14], [26, -6]], m: [[10, -8], [30, -3]], ha: 'flat' }, mood: 'sleep' })}</g><text x={s.x + 22} y={s.y - 78} fontSize="14" className="mv-paint" fill={INK}>z z z</text></It>,
    who('bavard', on(B, 1.4), { look: CAST.rosa, pose: { a: [[-14, -76], [-20, -88]], b: [[14, -76], [20, -88]], ha: 'flat', hb: 'flat' }, mood: 'laugh', flip: true }, line(`M${on(B, 1.4).x - 32} ${on(B, 1.4).y - 108}h-14M${on(B, 1.4).x - 32} ${on(B, 1.4).y - 101}h-20M${on(B, 1.4).x - 32} ${on(B, 1.4).y - 94}h-11`, 1.7)),
    who('seul', { x: 35, y: 318 }, { look: { ...CAST.nour, top: C.lilac }, pose: { tilt: 10, a: [[-12, -67], [-3, -56]], b: [[12, -67], [5, -56]] }, mood: 'sad' }),
    who('mechant', { x: 366, y: 446 }, { look: { ...CAST.leon, cut: 'suit', top: INK, low: INK, shoes: INK }, flip: true, pose: { a: [[-15, -70], [-5, -66]], b: [[15, -70], [5, -64]], ha: 'fist', hb: 'fist' }, mood: 'cross' }),
    who('poli', { x: u.x - 66, y: on(A, 4).y }, { look: { ...CAST.sam, cut: 'suit', top: C.leaf, low: C.leaf }, pose: { n: [6, -80], h: [-2, -49], a: [[-8, -66], [2, -56]], ha: 'flat', b: [[17, -80], [13, -92]], hb: 'fist', head: [2, -8.6], tilt: 10 }, mood: 'smile', far: <g transform="rotate(-20)">{f('M-10 0H10V-3H-10ZM-6 -3H6L5 -13H-5Z', INK)}</g> }),
    who('presse', on(A, 0.5), { look: { ...CAST.ana, top: C.coral, cut: 'suit', low: C.coral }, high: 108, pose: { n: [8, -80], h: [0, -49], a: [[-6, -64], [-16, -58]], b: [[20, -68], [26, -78]], ha: 'fist', hb: 'fist', l: [[-8, -30], [-24, -26]], m: [[14, -32], [16, -8]], head: [2.4, -8.8] }, mood: 'oh', near: f('M-9 2H9V16H-9Z', C.wood) }, line('M8 512h-14M10 524h-20M12 536h-14', 1.6)),
    <Pigeon x={446} y={92} s={1.3} />,
  );
};
