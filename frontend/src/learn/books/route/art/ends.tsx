// The first picture of the book, and the last one: the road before the sun is up, and the four of
// them on the wall of the harbour, in the morning after.
import { CarBack } from './car';
import { C, dark } from './ink';
import { Cloud, Pine, Sun } from './kit';
import { dashes, strip, type Lay } from './road';

export function Dawn() {
  const l: Lay = { x: 150, y: 150, w: 210, h: 270 };
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#f7b267" /><path d="M0 0H300V52H0Z" fill="#6f7fae" /><path d="M0 52H300V90H0Z" fill="#c795a8" /><path d="M0 90H300V120H0Z" fill="#ee9f7c" /><Sun x={150} y={150} r={[86, 56, 30]} inks={['#fbc67c', '#ffdb95', '#fff3cf']} />
      <path d="M0 150Q46 118 98 140T204 134T300 142V170H0Z" fill="#5b5f86" /><path d="M0 158Q80 142 150 152T300 150V420H0Z" fill="#43507a" />
      <path d={strip(l, -1.05, 1.05, 0.95, 40)} fill="#36426a" /><path d={strip(l, -1, 1, 0.95, 40)} fill={C.tar0} /><path d={strip(l, -0.94, -0.91, 0.95, 40) + strip(l, 0.91, 0.94, 0.95, 40)} fill="#fff" /><path d={dashes(l, 0, { from: 1.05, to: 14, gap: 0.5, len: 0.28, half: 0.018 })} fill="#fff" />
    </>
  );
}
/** Two people from behind, on a wall: only what can be seen of them. */
const Behind = ({ x, hair, coat, wide = 1, bun, cap }: { x: number; hair: string; coat: string; wide?: number; bun?: boolean; cap?: string }) => (
  <g transform={`translate(${x} 292)`}><path d={`M${-17 * wide} 34V4Q${-17 * wide} -12 0 -12T${17 * wide} 4V34Z`} fill={coat} /><path d={`M${6 * wide} -11.500Q${17 * wide} -8 ${17 * wide} 4V34H${8 * wide}Z`} fill={dark(coat, 0.2)} /><path d="M-4 -20H4V-10H-4Z" fill="#b9805a" /><circle cy="-28" r="11" fill={hair} />{bun && <path d="M-11 -28V-2Q0 3 11 -2V-28Z" fill={hair} />}{cap && <path d="M-12 -28Q-12 -41 0 -41T12 -28Z" fill={cap} />}</g>
);
export function Quay() {
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#cdeaf4" /><path d="M0 130H300V196H0Z" fill="#fbe7bd" /><Sun x={196} y={196} r={[84, 56, 30]} inks={['#ffeec4', '#ffe09a', '#fff8e2']} /><Cloud x={70} y={150} s={0.6} /><Cloud x={246} y={118} s={0.44} flip />
      <path d="M0 196H300V330H0Z" fill={C.sea} /><path d="M168 204H226V208H168ZM154 218H240V222H154ZM180 233H214V237H180ZM140 250H252V255H140ZM172 268H222V273H172Z" fill="#ffe09a" /><path d="M20 214H60V216H20ZM60 238H112V240H60ZM10 262H50V264H10Z" fill="#4a9ab5" />
      <path d="M0 196Q8 184 34 186T74 196Z" fill={C.pine} /><g transform="translate(46 186) scale(.7) translate(-46 -186)"><path d="M37 186L40 126H52L55 186Z" fill="#fff" /><path d="M46 126H52L55 186H48Z" fill="#d5dbe0" /><path d="M39 144H53L53.800 158H38.300ZM37.700 170H54.300L55 184H37Z" fill={C.red} /><path d="M37 122H55V127H37ZM40 112H52V122H40Z" fill={C.ink} /><path d="M41.500 113.500H50.500V121H41.500Z" fill={C.yellow} /><path d="M38 112L46 103L54 112Z" fill={C.red} /></g>
      <path d="M238 210L240 176L262 210Z" fill="#fff" /><path d="M232 211H266L259 219H238Z" fill={C.red} />
      <Behind x={44} hair="#8f9198" coat={C.brick} cap="#5a4a3a" /><Behind x={86} hair="#1b1717" coat={C.violet} bun /><Behind x={132} hair="#e0a043" coat={C.pine} wide={1.06} /><Behind x={176} hair="#c6c5c2" coat="#1c355e" />
      <path d="M0 322H300V346H0Z" fill="#e6ddc8" /><path d="M0 322H300V327H0Z" fill="#fbf5e6" /><path d="M0 346H300V420H0Z" fill="#a89f8c" /><path d="M40 330V345M94 330V345M150 330V345M214 330V345M268 330V345" stroke="#c9bfa8" strokeWidth="1.500" />
      <Pine x={284} y={352} s={1.24} flip /><CarBack x={120} y={408} s={0.6} />
    </>
  );
}
