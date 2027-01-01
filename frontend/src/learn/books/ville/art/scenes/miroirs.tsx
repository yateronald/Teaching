// Chapter 3: twelve mirrors, twelve people getting ready. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import { Around, Clip, It } from '../it';
import { CAST, Person, WHO, type Look, type Mood, type Pose } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const f = (d: string, c: string) => <path d={d} className="f" fill={c} />;
const foam = (list: [number, number, number][]) => list.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} className="f" fill="#ffffff" />);
interface One { id: string; look: Look; pose: Pose; mood?: Mood; near?: ReactNode; far?: ReactNode; flip?: true; wall: string; frame: string; shape: 'arch' | 'oval' | 'box'; /** In front of the face. */ over?: ReactNode; dy?: number }
const dry = <g transform="rotate(-30)">{f('M-3 -1L3 -1L2 9L-2 9Z', C.coral)}{f('M-13 -8L4 -9Q8 -4 4 0L-13 -1Z', C.coral)}{f('M-16 -8L-13 -8L-13 -1L-16 -1Z', INK)}</g>;
const LIST: One[] = [
  { id: 'laver', look: { ...WHO.leo, top: '#ffffff', cut: 'shirt', more: undefined }, wall: '#bfe4f2', frame: C.coral, shape: 'arch', pose: { a: [[-13, -72], [-7, -86]], b: [[13, -72], [9, -84]], ha: 'flat', hb: 'flat' }, mood: 'laugh', dy: 4, near: G(foam([[4, 2, 3.4], [8, -1, 2.6]])), over: G(foam([[-3, 6, 3], [2, 9, 3.6], [6, 6, 2.6], [1, -8, 3], [5, -10, 2.4], [-4, -12, 1.8]])) },
  { id: 'dents', look: WHO.karim, wall: C.cream, frame: C.sea, shape: 'box', pose: { b: [[13, -67], [11, -53]], a: [[-17, -72], [-4, -81]], ha: 'fist' }, mood: 'smile', near: <g transform="rotate(58)">{f('M-1 8L1 8L1 -10L-1 -10Z', C.leaf)}{f('M-1 -10L-1 -5L-3.4 -5L-3.4 -10Z', '#ffffff')}</g>, over: G(foam([[2, 6, 1.6], [4, 7, 1.3]])) },
  { id: 'raser', look: { ...CAST.leon, beard: undefined, top: '#ffffff' }, wall: '#e6f3dc', frame: C.oak, shape: 'oval', pose: { b: [[13, -67], [11, -53]], a: [[-17, -73], [-5, -82]], ha: 'fist', head: [0.4, -9.4], tilt: -8 }, mood: 'calm', near: <g transform="rotate(34)">{f('M-1 6L1 6L1 -7L-1 -7Z', C.stone)}{f('M-4.4 -10L4.4 -10L4.4 -7L-4.4 -7Z', C.sea)}</g>, over: <path d="M-5 1C-5 7 -2 10 1.6 10C5 10 6 6 6 2Q4 4.4 3 3Q0 1.6 -1 4Q-3 4 -5 1Z" className="f" fill="#ffffff" /> },
  { id: 'coiffer', look: CAST.lin, wall: '#fbe3dd', frame: C.sun, shape: 'arch', pose: { a: [[-16, -76], [-9, -88]], b: [[13, -67], [11, -53]], ha: 'fist' }, mood: 'smile', near: <g transform="rotate(16)">{f('M-9 -4L7 -4L7 -1L-9 -1Z', C.coral)}{line('M-8 -1V3M-5.6 -1V3M-3.2 -1V3M-.8 -1V3M1.6 -1V3M4 -1V3', 1)}</g> },
  { id: 'maquiller', look: CAST.ana, wall: '#ece4f6', frame: '#ffffff', shape: 'box', pose: { b: [[14, -68], [18, -76]], a: [[-17, -72], [-4, -81]], ha: 'fist', hb: 'fist' }, mood: 'calm', near: <g transform="rotate(58)">{f('M-1.6 5L1.6 5L1.6 -3L-1.6 -3Z', C.sun)}{f('M-1.2 -3L1.2 -3L1.2 -5L-1.2 -7Z', '#d7352f')}</g>, far: G(f('M-5 -3L5 -3L5 1L-5 1Z', C.coral), f('M-5 -11L5 -11L5 -3L-5 -3Z', '#dff1f8')) },
  { id: 'secher', look: { ...WHO.zelie, cut: 'shirt', top: '#ffffff' }, wall: '#fff1c9', frame: C.leaf, shape: 'oval', pose: { a: [[-13, -67], [-10, -54]], b: [[20, -80], [21, -95]], hb: 'fist', head: [-0.6, -9.4], tilt: -10 }, mood: 'sleep', far: dry, over: line('M8 -8Q3 -10 -2 -8M9 -4Q5 -5 2 -3M9 -12Q3 -15 -3 -13', 1) },
  { id: 'habiller', look: { ...WHO.karim, hair: 'flat', hc: '#e0b25a', skin: CAST.emil.skin, beard: undefined, cut: 'shirt', top: '#ffffff' }, wall: '#d9eef7', frame: C.brick, shape: 'box', pose: { a: [[-14, -70], [-2, -72]], b: [[14, -70], [3, -74]], ha: 'fist', hb: 'fist', head: [0.6, -9.2], tilt: 4 }, mood: 'calm', near: f('M-4 -4L2 -4L4 20L-1 25L-6 20Z', C.coral) },
  { id: 'preparer', look: CAST.jade, wall: C.cream, frame: C.lilac, shape: 'arch', pose: { a: [[-15, -70], [-6, -60]], b: [[15, -70], [6, -60]], ha: 'fist', hb: 'fist', tilt: 8 }, mood: 'smile' },
  { id: 'chanter', look: { ...CAST.paul, top: '#7fb6dd' }, wall: '#fbe3dd', frame: C.sea, shape: 'oval', pose: { b: [[17, -80], [24, -90]], hb: 'flat', a: [[-15, -66], [2, -69]], ha: 'fist', head: [-0.4, -9.4], tilt: -12 }, mood: 'laugh', near: <g transform="rotate(14)">{f('M-1.4 8L1.4 8L1.8 -4L-1.8 -4Z', C.wood)}{f('M-3 -10Q0 -14 3 -10L2.6 -4H-2.6Z', C.wood)}</g>, over: <g><path d="M12 -6V-16L19 -18V-8M22 -14V-22" className="o" style={{ strokeWidth: 1.1 }} /><ellipse cx="10.4" cy="-6" rx="2" ry="1.5" className="k" /><ellipse cx="17.4" cy="-8" rx="2" ry="1.5" className="k" /><ellipse cx="20.6" cy="-14" rx="1.8" ry="1.3" className="k" /></g> },
  { id: 'parfumer', look: CAST.rosa, wall: '#e6f3dc', frame: C.sun, shape: 'arch', pose: { a: [[-13, -67], [-10, -54]], b: [[20, -72], [20, -83]], hb: 'fist', tilt: -4 }, mood: 'sleep', far: <g>{f('M-4 -4L4 -4L4 -13L-4 -13Z', C.rose)}{f('M-1.6 -13H1.6V-16H-1.6Z', C.sun)}<path d="M-5 -16l-4 -2M-5 -14.6h-5M-5 -13l-4 2M-11 -18l-3 -1M-12 -14.6h-3M-11 -11l-3 1.4" className="l" /></g> },
  { id: 'bailler', look: { ...CAST.tom, cut: 'pyjamas', top: '#7fb6dd', more: '#ffffff' }, wall: '#ece4f6', frame: C.wood, shape: 'box', pose: { a: [[-15, -88], [-9, -106]], b: [[15, -76], [7, -86]], ha: 'fist', hb: 'flat', head: [-0.4, -9.2], tilt: -8 }, mood: 'sleep' },
  { id: 'sourire', look: CAST.awa, wall: '#fff1c9', frame: C.coral, shape: 'oval', pose: { a: [[-13, -67], [-10, -54]], b: [[12, -67], [10, -54]] }, mood: 'laugh' },
];
const X0 = 8, W = 161, Y0 = 92, H = 121;
const shapeOf = (s: One['shape'], x: number, y: number, w: number, h: number) => (s === 'box' ? `M${x} ${y}h${w}v${h}h${-w}z` : s === 'arch' ? `M${x} ${y + h}V${y + 42}Q${x} ${y} ${x + 42} ${y}H${x + w - 42}Q${x + w} ${y} ${x + w} ${y + 42}V${y + h}Z` : `M${x} ${y + h / 2}a${w / 2} ${h / 2} 0 1 0 ${w} 0a${w / 2} ${h / 2} 0 1 0 ${-w} 0z`);
export function Miroirs() {
  const cell = (i: number) => ({ x: X0 + (i % 3) * W, y: Y0 + Math.floor(i / 3) * H }), glass = (i: number, k = 0) => { const { x, y } = cell(i), a = LIST[i].shape === 'oval' ? 4 : 13; return shapeOf(LIST[i].shape, x + a + k, y + 5 + k, W - 2 * a - 2 * k, H - 12 - 2 * k); };
  const list = LIST.map((_, i) => i);
  return (
    <>
      {list.map(i => { const o = LIST[i], { x, y } = cell(i), cx = x + W / 2 - 3, high = o.look.kid ? 168 : 214, foot = y + (o.look.kid ? 198 : 236) + (o.dy ?? 0); return (
        <It key={o.id} id={o.id} box={`${x + 4} ${y + 2} ${W - 8} ${H - 6}`}>
          <Clip d={glass(i)}>
            <path d={`M${x} ${y}h${W}v${H}h${-W}z`} className="t n" fill={o.wall} />
            <Person look={o.look} x={cx} y={foot} high={high} pose={o.pose} mood={o.mood} near={o.near} far={o.far} flip={o.flip} shadow={false} />
            {o.over && (() => { const s = high / 100, h = o.pose.head ?? [0.8, -9.4]; return <g transform={`translate(${cx + h[0] * s} ${foot + (-83 + h[1]) * s}) rotate(${o.pose.tilt ?? 0}) scale(${s * (o.look.kid ? 1.36 : 0.98)})`} style={{ '--k': 1 / s } as React.CSSProperties}>{o.over}</g>; })()}
          </Clip>
        </It>
      ); })}
      <Around from={2}><path d={`M0 0H500V700H0Z${list.map(i => glass(i)).join('')}`} fillRule="evenodd" className="t n" fill="#7fc4bb" /></Around>
      {list.map(i => <It key={i} id={LIST[i].id} box="0 0 1 1"><path d={`${glass(i, -5)}${glass(i, 1)}`} fillRule="evenodd" className="f" fill={LIST[i].frame} /></It>)}
      <Around from={6}>{f('M322 20H478V30H322Z', C.wood)}{[340, 376, 424, 460].map(x => <g key={x}>{f(`M${x - 5} 30H${x + 5}V38H${x - 5}Z`, C.stone)}<circle cx={x} cy="47" r="10" className="f" fill="#fff1c9" /></g>)}</Around>
      <Around from={4}><path d="M0 578H500V592H0Z" className="t" fill="#ffffff" /><path d="M0 592H500V700H0Z" className="f" fill={C.leaf} />{line('M90 592V700M250 592V700M410 592V700')}</Around>
      <Pigeon x={411} y={91} s={1.3} flip />
    </>
  );
}
