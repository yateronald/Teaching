// The great picture of chapter 2: those who work at night, in the houses of Lyon, cut open. 600 × 300.
import { Cell } from './frames';
import { HOUR } from './hours';
import { C, mix, n1 } from './ink';
import { L, P, T } from './kit';
import { Outside } from './outside';
import { stage } from './stage';

const H = HOUR.cv, K = '#0d1a38';
const room = (back: string, dado: string, floor: string, line: string) => ({ ...H, back, dado: [dado, 84] as [string, number], floor, line });
/** A car seen from the side: 430 cm long, its wheels on 0. */
const Taxi = () => <><P d="M-6 0H430V5H-6Z" o={0.35} /><P d="M10 -30C10 -62 34 -70 88 -76L132 -118C138 -124 146 -126 154 -126H272C282 -126 290 -123 297 -116L340 -78C392 -74 414 -66 416 -44V-24H10Z" f="#e8edf6" /><P d="M10 -30C10 -40 14 -50 24 -56H414C416 -52 416 -48 416 -44V-24H10Z" f="#c3cfe4" /><P d="M112 -78L144 -112H200V-78ZM210 -78V-112H270L312 -78Z" f={C.lampL} /><P d="M178 -126L184 -146H234L240 -126Z" f={C.lamp} /><T x={209} y={-131} size={14}>TAXI</T><P d="M396 -62H416V-48H400Z" f={C.lampL} /><P d="M10 -58H24V-44H10Z" f={C.coral} /><P d="M414 -58L640 -20V0H414Z" f={C.lampL} o={0.4} />{[92, 338].map(x => <g key={x}><circle cx={x} cy="-24" r="34" fill="#c3cfe4" /><circle cx={x} cy="-26" r="27" fill="#0a1226" /><circle cx={x} cy="-26" r="14" fill="#9fb0cc" /></g>)}<P d="M204 -74V-30" /><P d="M222 -64H242V-60H222Z" f={K} /></>;
const Lampadaire = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><P d="M-6 -118L-56 0H56L6 -118Z" f={C.lampL} o={0.18} /><P d="M-1.600 0V-124H1.600V0ZM-5 0V-10H5V0Z" f={K} /><P d="M-9 -118L-6 -132H6L9 -118Z" f={C.lampL} /><P d="M-10 -117H10V-119H-10ZM-8 -132H8L0 -138Z" f={K} /></g>;

function Left() {
  const v = { vx: 300, vy: 170 };
  return (
    <>
      <P d="M18 86L30 70H276L290 86V300H18ZM60 70V48H76V70ZM222 70V42H240V70Z" f={K} />
      <Cell id="bu-n1" h={room('#e3f1ea', '#9bc9b4', '#dfe5e2', '#c3d0ca')} x0={24} x1={152} y0={92} y1={190} u={0.5} {...v} look={{ bulbs: [{ x: 118, y: 183, z: 50, r: 20, a: 56, f: C.deep, kind: 'drum' }] }} draw={st => <>
        {st.window(20, 90, 60, 66, 2, 2, '#1b2f5a', { x: 120, w: 90 })}{st.flat(186, 96, 40, 44, '#fff')}{st.on(188, 136, <L d="M2 24H10L15 8L21 34L26 20H36" s={C.coral} w={2.6} />)}{st.box(118, 40, 140, 36, 70, '#cfdcea')}{st.box(121, 40, 134, 12, 68, '#fff', 36)}{st.box(166, 38, 88, 14, 72, C.night, 46)}{st.box(236, 44, 8, 40, 60, C.deep, 36)}{st.box(222, 52, 14, 24, 46, '#fff', 48)}
        <circle cx={st.at(214, 68, 66)[0]} cy={st.at(214, 68, 66)[1]} r={9 * st.k(66)} fill={C.wood} /><P d={st.poly([170, 58, 50], [200, 78, 60], [214, 60, 60], [214, 50, 50])} f={C.night} />{st.who('awa', 'read', 92, 40, { mood: 'calm', has: 'clip' })}</>} />
      <Cell id="bu-n2" h={room('#dbe6f6', '#a9bede', '#c9b08c', '#a88a62')} x0={158} x1={284} y0={92} y1={190} u={0.5} {...v} look={{ bulbs: [{ x: 110, y: 183, z: 50, r: 20, a: 56, f: C.deep, kind: 'drum' }] }} draw={st => <>
        {st.window(150, 80, 108, 76, 3, 2, '#1b2f5a', { x: 40, w: 150 })}{st.desk(150, 60, 110, C.white)}{st.screen(170, 80, 40, '#4a6aa6', 74, 0)}{st.chair(130, 90, 1, C.dusk)}{st.box(20, 60, 46, 60, 34, C.deep)}{st.box(24, 58, 38, 14, 30, C.lamp, 60)}{st.who('bruno', 'stand', 98, 36, { wear: 'a', mood: 'calm', has: 'broom', at: 'n' })}</>} />
      {/* the baker, the waitress */}
      <Cell id="bu-n3" h={room('#ffe7b0', '#e0b184', '#e6d3b0', '#cbb286')} x0={24} x1={152} y0={198} y1={290} u={0.5} {...v} look={{ bulbs: [{ x: 186, y: 174, z: 50, r: 20, a: 56, f: C.coral, kind: 'drum' }] }} draw={st => <>
        {st.box(18, 90, 92, 150, 50, C.woodD)}{st.flat(28, 76, 72, 38, '#2a1a12', 89)}<P d={st.poly([34, 80, 88], [94, 80, 88], [94, 96, 88], [34, 96, 88])} f={C.lamp} /><P d={st.poly([40, 80, 87], [88, 80, 87], [80, 90, 87], [48, 90, 87])} f={C.coral} />{st.flat(28, 24, 72, 34, '#7a4a2a', 89)}
        {st.who('karim', 'carry', 150, 44, { wear: 'c', mood: 'smile', hold: <g transform="translate(26 -104)"><P d="M-22 0H40V4H-22Z" f={C.woodD} /><path d="M-18 0C-18 -10 -4 -10 -4 0ZM0 0C0 -10 14 -10 14 0ZM18 0C18 -10 32 -10 32 0Z" fill={C.wood} /></g> })}{st.table(206, 40, 80, 60, C.woodL, C.woodD)}{st.g(236, 74, 60, <P d="M-20 0C-20 -12 20 -12 20 0Z" f="#fff" />)}{st.shelf(206, 130, 70, 150, 3, C.wood, 6, 18, [C.wood, C.woodL, '#d9a05f'])}</>} />
      <Cell id="bu-n4" h={room('#f6d5c8', '#c0583f', '#b98458', '#8d5a34')} x0={158} x1={284} y0={198} y1={290} u={0.5} {...v} look={{ bulbs: [{ x: 132, y: 174, z: 50, r: 20, a: 56, f: C.dusk, kind: 'drum' }, { x: 226, y: 174, z: 50, r: 20, a: 56, f: C.dusk, kind: 'drum' }] }} draw={st => <>
        {st.on(146, 128, <><P d="M0 0H60V44H0Z" f={C.ink2} /><T x={30} y={26} size={17} f="#fff">Menu</T><L d="M12 34H48" s={C.lamp} w={2} /></>)}{st.round(196, 60, 38, 74, '#fff')}{st.g(182, 74, 60, <g transform="translate(0 -40) scale(1 -1)"><P d="M-16 0H16V-5H-16ZM-14 -5V-40H-11V-5ZM11 -5V-40H14V-5ZM-16 0V34H-12V0Z" f={C.woodD} /></g>)}{st.chair(246, 60, -1, C.woodD)}{st.who('solene', 'carry', 88, 44, { wear: 'c', mood: 'calm', has: 'tray' })}</>} />
      <P d="M18 290H290V300H18Z" f={K} />
    </>
  );
}
function Right() {
  const v = { vx: 300, vy: 170 }, st = stage({ h: H, u: 0.46, y: 286, x0: 300, x1: 600, high: 400, deep: 200, vx: 300, vy: 170 });
  return (
    <>
      <P d="M436 94L450 76H576L590 94V300H436ZM470 76V52H486V76Z" f={K} />
      {/* the window of Priya, small, under a roof further on */}
      <P d="M330 166L370 122L410 166V286H330Z" f="#122143" /><P d="M362 154H384V174H362Z" f={C.lamp} /><P d="M372 154H373.500V174H372ZM362 163H384V164.500H362Z" f="#122143" /><P d="M378 174V166A3.500 3.500 0 1 0 371.500 166L370 174Z" f="#122143" /><P d="M346 186H358V200H346ZM364 186H376V200H364ZM386 186H398V200H386ZM346 212H358V226H346ZM364 212H376V226H364ZM386 212H398V226H386Z" f="#22386a" />
      <Cell id="bu-n5" h={room('#e9e2f3', '#8f9fd0', '#c9a27a', '#9d7349')} x0={442} x1={584} y0={100} y1={192} u={0.5} {...v} look={{ bulbs: [{ x: 150, y: 183, z: 50, r: 20, a: 56, f: C.lamp, kind: 'drum' }] }} draw={s => <>
        {s.shelf(14, 110, 80, 146, 4, C.wood, 21)}{s.window(210, 84, 76, 72, 2, 2, '#1b2f5a', { x: 10, w: 90 })}{s.chair(132, 56, 1, C.coral)}{s.who('meera', 'type', 130, 56, { mood: 'calm', bare: true })}{s.table(154, 36, 128, 58, C.wood, C.woodD)}{s.laptop(176, 46, 74, '#fff')}{s.g(236, 74, 50, <><P d="M-16 0H16V-6H-16ZM-14 -6H18V-12H-14Z" f={C.coral} /><P d="M-14 -6H18V-12H-14Z" f={C.deep} /><P d="M-12 -12H15V-17H-12Z" f={C.lamp} /></>)}{s.thing('mug', 270, 78, 44)}</>} />
      <Cell id="bu-n6" h={room('#cfe0ee', '#5b78ad', '#8d9ab0', '#74819a')} x0={442} x1={584} y0={200} y1={290} u={0.5} {...v} look={{ bulbs: [{ x: 156, y: 174, z: 50, r: 20, a: 56, f: C.deep, kind: 'drum' }] }} draw={s => <>
        {[0, 1, 2, 3].map(i => <g key={i}>{s.flat(168 + (i % 2) * 62, 86 + Math.floor(i / 2) * 42, 58, 38, C.ink)}{s.flat(171 + (i % 2) * 62, 89 + Math.floor(i / 2) * 42, 52, 32, ['#5f86c4', '#3b5b96', '#3b5b96', '#7fa3d8'][i])}</g>)}{s.who('daniel', 'cup', 110, 46, { wear: 'vasseur', mood: 'calm', has: 'mug' })}{s.desk(160, 50, 130, C.ink2, 50, C.dusk)}{s.g(190, 74, 60, <><P d="M-10 0H10V-14H-10Z" /><P d="M-7 -3H7V-11H-7Z" f={C.lampL} /></>)}{s.thing('key', 240, 76, 60)}</>} />
      <P d="M300 288H600V300H300Z" f="#0a1226" /><P d="M300 286H440V289H300Z" f="#33507f" />
      <Lampadaire x={424} y={288} />
      <g transform={`translate(${n1(st.at(-10, 0, 0)[0] - 6)} 288) scale(.305)`}><g transform="translate(24 0)"><Taxi /><g transform="translate(222 -78) scale(.68)"><circle cx="24" cy="-30" r="16" fill="#f3d0a8" /><path d="M6 -22C2 -44 14 -52 28 -50C42 -48 44 -38 42 -34C32 -36 24 -34 18 -30L16 -10H6Z" fill="#1a1a1e" /><path d="M2 0C4 -14 14 -16 24 -16S46 -10 48 0Z" fill={C.coral} /></g></g></g>
    </>
  );
}
export function Nuit({ half }: { half?: 0 | 1 }) {
  return <><P d="M0 0H600V300H0Z" f={H.sky[0]} /><svg x="0" y="0" width="600" height="300" viewBox={half === 1 ? '150 0 150 150' : '0 0 300 150'} {...(half === undefined ? {} : { x: half * 300, width: 300, viewBox: `${half * 150} 0 150 150` })}><Outside h={H} trees={false} /></svg><P d="M0 244H600V300H0Z" f={mix(K, H.town, 0.25)} />{half !== 1 && <Left />}{half !== 0 && <Right />}</>;
}
