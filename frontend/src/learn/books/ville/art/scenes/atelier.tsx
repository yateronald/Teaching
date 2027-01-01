// The dictionary: Lucien on the ladder, Zélie among the pots. 500 x 300.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around } from '../it';
import { WHO } from '../people';
import { G } from '../solid';

const pot = (x: number, c: string) => <g key={x}>{f(`M${x} 236h30v28h-30z`, '#c9d3e2')}<ellipse cx={x + 15} cy="236" rx="15" ry="4.6" className="t" fill={c} />{f(`M${x + 4} 238q3 12 8 1q3 16 8 0z`, c)}</g>;
const brush = (x: number, r: number, c: string) => <g key={x} transform={`translate(${x} 232) rotate(${r})`}>{f('M-2.4 -18L-1.6 -58H1.6L2.4 -18Z', C.wood)}{f('M-4 -18H4V-8H-4Z', '#c9d3e2')}{f('M-4 -8H4Q5 4 0 8Q-5 4 -4 -8Z', c)}</g>;
export const Atelier = () => G(
  <Around from={0}><path d="M0 0H500V300H0Z" className="t n" fill="#dcecc8" /><path d="M0 268H500V300H0Z" className="t" fill="#c98e5f" /></Around>,
  <Around from={0}>{f('M26 26h112v40h-112z', '#1f5f95')}<text x="82" y="54" textAnchor="middle" fontSize="24" className="mv-drawer" fill="#ffffff">le pain</text><ellipse cx="88" cy="106" rx="62" ry="25" className="f" fill="#ffffff" /><text x="88" y="114" textAnchor="middle" fontSize="24" className="mv-drawer" fill={INK}>la clé</text>{f('M394 40h88v36h-88z', '#1f5f95')}<text x="438" y="66" textAnchor="middle" fontSize="22" className="mv-drawer" fill="#ffffff">le lit</text>
    {f('M228 20h148v56h-148z', '#1f5f95')}<text x="290" y="58" textAnchor="middle" fontSize="30" className="mv-drawer" fill="#ffffff">le pig</text></Around>,
  <Around from={0}><path d="M352 268L380 92M414 268L390 92" className="o" style={{ strokeWidth: 8 }} /><path d="M352 268L380 92M414 268L390 92" className="o rd" style={{ strokeWidth: 5, stroke: C.wood }} /><path d="M357 240H409M361 212H405M365 184H401M369 156H398" className="o" style={{ strokeWidth: 5 }} /></Around>,
  <Around>{man({ look: WHO.lucien, x: 388, y: 214, high: 168, flip: true, mood: 'oh', pose: { b: [[15, -62], [26, -54]], hb: 'flat', a: [[-13, -66], [-8, -54]], ha: 'fist', l: [[-4, -24], [-5, 0]], m: [[6, -24], [7, 0]] } })}</Around>,
  <Around from={0}>{f('M10 262H270V272H10Z', C.oak)}{f('M22 272h10v28h-10zM246 272h10v28h-10z', C.oak)}{pot(26, C.coral)}{pot(66, C.sun)}{pot(200, C.leaf)}{pot(234, '#1f5f95')}{brush(118, -76, C.coral)}</Around>,
  <Around>{man({ look: WHO.zelie, x: 150, y: 330, high: 218, mood: 'smile', pose: { b: [[16, -76], [28, -88]], hb: 'fist', a: [[-15, -68], [-8, -54]], ha: 'fist' } })}<g transform="translate(212 122) rotate(18)">{f('M-3 26L-2 -22H2L3 26Z', C.wood)}{f('M-5 -32H5V-20H-5Z', '#c9d3e2')}{f('M-5 -32H5Q6 -46 0 -52Q-6 -46 -5 -32Z', '#ffffff')}</g></Around>,
);
