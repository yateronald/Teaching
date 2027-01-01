// 4. Le premier jour: a Monday in April, the cherry trees of the yard.
import type { ReactNode } from 'react';
import { Cell, niche, plate, scene, strip, type Art } from './frames';
import { HOUR, type Hour } from './hours';
import { C, mix, n1, seeded } from './ink';
import { L, P, T } from './kit';
import { Outside, Tree } from './outside';
import type { Stage } from './stage';

const H = HOUR.arrivee, IN = 'priyaIn', PINK = '#f4a6a0', BRICK = '#cf8a68';
/** Petals, on the ground and in the air. */
export const Petals = ({ x0, x1, y0, y1, n, seed = 7, f = PINK }: { x0: number; x1: number; y0: number; y1: number; n: number; seed?: number; f?: string }) => { const r = seeded(seed); return <P d={Array.from({ length: n }, () => `M${n1(x0 + r() * (x1 - x0))} ${n1(y0 + r() * (y1 - y0))}q1.800 -1.400 3.400 0q-1.600 1.500 -3.400 0Z`).join('')} f={f} />; };
/** The front of the firm: bricks, tall windows, its name. `x`, `w`: in centimetres; `z`: how far. */
export const Front = ({ st, x, w, z, high = 330, lit, rows = 2, cols = 3, sign = true, y0 = 160, dy = 92, hh = 68 }: { y0?: number; dy?: number; hh?: number; st: Stage; x: number; w: number; z: number; high?: number; lit?: string; rows?: number; cols?: number; sign?: boolean }) => {
  const step = w / cols, pane = (i: number, y: number, k: number, a = 12) => st.poly([x + i * step + a, y, z - 1], [x + (i + 1) * step - a, y, z - 1], [x + (i + 1) * step - a, y + k, z - 1], [x + i * step + a, y + k, z - 1]);
  const ys = Array.from({ length: rows }, (_, r) => y0 + r * dy);
  return <>{st.box(x, z, w, high, 120, BRICK)}{st.flat(x - 6, high, w + 12, 9, C.ink2, z - 2)}<P d={ys.map(y => Array.from({ length: cols }, (_, i) => pane(i, y - 3, hh + 6, 9)).join('')).join('')} f={C.ink2} /><P d={ys.map(y => Array.from({ length: cols }, (_, i) => pane(i, y, hh)).join('')).join('')} f={lit ?? '#cfe8ea'} /><P d={ys.map(y => Array.from({ length: cols }, (_, i) => st.poly([x + (i + 0.5) * step - 1.500, y, z - 2], [x + (i + 0.5) * step + 1.500, y, z - 2], [x + (i + 0.5) * step + 1.500, y + hh, z - 2], [x + (i + 0.5) * step - 1.500, y + hh, z - 2])).join('')).join('')} f={C.ink2} />
    {sign && <>{st.text(x + w * 0.38, high + 12, z - 3, 19, 'Lampes Verrier', C.ink)}<L d={[0.1, 0.38, 0.66].map(q => st.line([x + w * q, high + 6, z], [x + w * q, high + 16, z])).join('')} w={1.4} /></>}</>;
};
/** The yard: the town, the ground, and nothing over it. */
const yard = (h: Hour, y: number, w = 300, ground = '#efd5b8') => () => <><P d={`M-14 -10H${w + 14}V${y}H-14Z`} f={h.sky[0]} /><svg x="-14" y={y - 122} width={w + 28} height="126" viewBox="10 20 280 130" preserveAspectRatio="xMidYMax slice"><Outside h={h} trees={false} /></svg><P d={`M-14 ${y - 6}H${w + 14}V${y + 1}H-14Z`} f="#7fb39a" /><P d={`M-14 ${y}H${w + 14}V430H-14Z`} f={ground} /></>;

export const P4 = plate(H, { day: true, bare: yard(H, 250) }, st => <>
  <P d="M96 250H150L250 348H-20Z" f="#f7e6cf" /><Petals x0={-10} x1={300} y0={256} y1={344} n={90} />
  <Front st={st} x={178} w={210} z={150} high={262} cols={2} y0={132} dy={66} hh={50} />{st.flat(238, 0, 84, 118, C.ink2, 148)}{st.flat(244, 0, 72, 112, '#fff1c4', 147)}{st.flat(278, 0, 4, 112, C.ink2, 146)}
  <Tree x={42} y={292} s={3.5} h={H} />{st.who('odette', 'wave', 280, 110, { flip: true, mood: 'smile' })}{st.balloon(196, 150, 146, 0.9, 50)}
  {st.who('priya', 'walk', 150, 26, { mood: 'smile', has: 'bag', at: 'n' })}<Petals x0={0} x1={290} y0={100} y1={250} n={26} seed={3} />
  {st.g(40, 0, 30, <><circle cx="-22" cy="-20" r="19" fill="none" stroke={C.ink} strokeWidth="3" /><circle cx="42" cy="-20" r="19" fill="none" stroke={C.ink} strokeWidth="3" /><L d="M-22 -20L-6 -50L28 -46L10 -18L-6 -50M10 -18L-22 -20M28 -46L42 -20M28 -46L25 -60L35 -62M-12 -54H2" s={C.deep} w={3.6} /></>)}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
/** A printer that has eaten its paper. */
const Printer = ({ sick = true }: { sick?: boolean }) => <><P d="M-26 0H26V-26H-26Z" f="#e8ece9" /><P d="M-26 0H-14V-26H-26Z" f="#c9d2cd" /><P d="M-20 -26H20V-32H-20Z" f={C.ink2} /><P d="M-16 -12H18V-8H-16Z" f={C.ink} /><P d="M12 -22H21V-18H12Z" f={sick ? C.coral : C.cel} />{sick && <><path d="M-12 -10L-16 8L-8 4L-4 14L4 6L12 10L14 -10Z" fill="#fff" /><path d="M-6 -34q-8 -10 0 -18t0 -18M8 -34q8 -8 2 -16" stroke="#b9c3bd" strokeWidth="4" fill="none" strokeLinecap="round" className="bu-steam" /></>}</>;
const Badge = ({ t = 'VISITEUR' }: { t?: string }) => <><path d="M-14 -46Q0 -30 14 -46" stroke={C.deep} strokeWidth="2.600" fill="none" /><P d="M-22 -34H22V0H-22Z" f="#fff" /><P d="M-22 -34H22V-22H-22Z" f={C.coral} /><T x={0} y={-8} size={8.500}>{t}</T></>;
const Badges = scene(H, { day: true }, st => <>
  {st.door(24, C.deep, '#fff3cf', 84)}{st.window(150, 84, 150, 116, 3, 2, C.ink2, { x: 80, w: 150 })}<P d={st.poly([24, 0, 219], [108, 0, 219], [150, 0, 40], [30, 0, 40])} f="#fff1bd" o={0.7} />
  {st.box(350, 150, 130, 78, 50, C.woodD)}{st.g(414, 78, 160, <Printer />)}{st.frame(330, 140, 60, 44, C.lampL, <P d="M8 36L24 16L36 28L48 10L54 36Z" f={C.coral} />)}
  {st.who('priya', 'give', 176, 50, { mood: 'oh' })}{st.who('odette', 'give', 318, 116, { flip: true, mood: 'calm' })}
  {st.box(246, 60, 130, 82, 50, C.deep, 0, { side: C.dusk })}{st.box(240, 54, 142, 10, 60, C.woodL, 82)}{st.g(256, 114, 56, <g transform="scale(.82)"><Badge /></g>)}{st.lamp(356, 76, 92, C.coral, true, 0.9)}
  {st.who('theo', 'lean', 436, 44, { flip: true, mood: 'smile' })}{st.plant(500, 60, 3, 0, C.coral, 1.3)}
</>);
/** Her place: a desk, a lamp, a plant. No chair. */
const Place = scene(H, { day: true }, st => <>
  {st.window(40, 86, 250, 112, 5, 2, C.ink2, { x: 20, w: 200 })}{st.sun(40, 86, 250, 112, 5, 0.6, 1)}{st.shelf(344, 176, 100, 150, 4, C.woodL, 14)}
  {st.desk(56, 56, 150, C.white, 66, C.cel)}{st.screen(96, 84, 54, C.cel1)}{st.lamp(182, 80, 74, C.coral)}{st.plant(72, 80, 4, 74, C.wood, 0.7)}{st.who('priya', 'shrug', 238, 48, { wear: IN, mood: 'worry' })}
  <P d={st.poly([106, 0.500, 20], [150, 0.500, 20], [160, 0.500, 52], [112, 0.500, 52])} f={C.ink} o={0.12} />
  {st.chair(432, 76, -1, C.coral)}{st.who('solene', 'note', 434, 76, { flip: true, mood: 'stern', has: 'pen' })}{st.desk(290, 40, 130, C.white, 66, C.coralL)}{st.sheets(344, 50, 74, 3)}{st.g(312, 74, 60, <><P d="M-13 0H13V-34H-13Z" f={C.ink2} /><P d="M-10 -31H10V-23H-10Z" f={C.cel1} /><P d={[0, 1, 2].map(r => [0, 1, 2].map(c => `M${-10 + c * 7} ${-19 + r * 6}h5v4h-5Z`).join('')).join('')} f="#fff" /></>)}
</>);
/** Noon, on the bench of the yard. */
const Midi = scene(H, { day: true, open: true, bare: yard(H, 112) }, st => <>
  <Front st={st} x={380} w={150} z={150} high={230} rows={1} cols={2} sign={false} /><Petals x0={-10} x1={300} y0={116} y1={162} n={60} />
  <Tree x={112} y={132} s={2.05} h={H} />{st.box(76, 70, 300, 7, 40, C.wood, 42)}{st.box(76, 108, 300, 24, 5, C.woodL, 58)}{st.box(92, 74, 8, 42, 30, C.ink2)}{st.box(350, 74, 8, 42, 30, C.ink2)}
  {st.who('karim', 'sit', 128, 66, { mood: 'smile', has: 'cup', at: 'f' })}{st.who('priya', 'sit', 226, 66, { wear: IN, mood: 'oh', hold: <g transform="translate(40 -76)"><P d="M-12 -8H14V4H-12Z" f={C.coral} /><P d="M-12 -10H14V-6H-12Z" f="#fff" /></g> })}{st.who('theo', 'speak', 420, 60, { flip: true, mood: 'talk' })}
  <Petals x0={10} x1={290} y0={20} y1={110} n={20} seed={5} f="#fbd0c8" />
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
const Tour = strip(H, { day: true }, st => <>
  {st.window(300, 70, 180, 96, 4, 2, C.ink2, { x: 60, w: 190 })}{st.sun(300, 70, 180, 96, 4, 0.5, 1)}
  {st.who('priya', 'give', 200, 50, { wear: IN, mood: 'smile' })}{st.who('karim', 'give', 304, 50, { flip: true, mood: 'smile' })}{st.who('solene', 'folded', 384, 70, { flip: true, mood: 'calm' })}{st.who('bruno', 'wave', 456, 60, { flip: true, mood: 'smile' })}{st.who('lin', 'stand', 534, 70, { flip: true, mood: 'smile', has: 'laptop', at: 'n' })}{st.who('theo', 'wait', 610, 50, { flip: true, mood: 'smirk' })}{st.who('odette', 'stand', 108, 60, { mood: 'smile' })}{st.plant(700, 60, 4, 0, C.coral, 1.3)}
</>);
const Charge = strip({ ...H, back: '#fbe6d6' }, { day: true }, st => <>
  {[0, 1, 2].map(i => <g key={i}>{st.carton(34 + i * 50, 100, 46, 36, 40)}{i < 2 && st.carton(50 + i * 50, 100, 46, 36, 40, 36, C.woodL)}</g>)}{st.who('bruno', 'carry', 210, 50, { flip: true, has: 'box', mood: 'calm' })}
  {st.desk(280, 50, 120, C.white, 60, C.coralL)}{st.g(306, 74, 60, <><P d="M-12 0H12V-30H-12Z" f={C.ink2} /><P d="M-9 -27H9V-20H-9Z" f={C.cel1} /></>)}{st.sheets(336, 60, 74, 2)}{st.who('solene', 'point', 430, 50, { flip: true, mood: 'stern' })}
  {st.who('helene', 'speak', 520, 50, { mood: 'talk' })}{st.box(590, 60, 60, 60, 50, C.woodD)}{st.lamp(620, 76, 60, C.coral)}{st.who('lin', 'read', 700, 50, { flip: true, has: 'phone', mood: 'smile' })}
</>);
/** Close, or one step further: the distance between two people is a pronoun. */
const Distance = strip({ ...H, back: '#fdf1e8' }, { day: true }, st => <>
  {st.who('theo', 'wave', 96, 50, { mood: 'smile' })}{st.who('priya', 'wave', 172, 50, { wear: IN, flip: true, mood: 'smile' })}{st.on(192, 188, <T x={22} y={14} size={22} f={C.coralD}>tu</T>)}
  <L d={st.line([256, 4, 60], [256, 180, 169])} s={C.cel} w={1} dash="2 4" />
  {st.who('helene', 'stand', 336, 50, { mood: 'calm' })}{st.who('vasseur', 'give', 476, 50, { flip: true, mood: 'stern' })}{st.on(384, 188, <T x={26} y={14} size={22} f={C.dusk}>vous</T>)}
  <L d={st.line([530, 4, 60], [530, 180, 169])} s={C.cel} w={1} dash="2 4" />
  {st.who('odette', 'speak', 586, 50, { mood: 'smile' })}{st.who('karim', 'folded', 664, 56, { flip: true, mood: 'smile' })}{st.who('bruno', 'stand', 718, 70, { flip: true })}{st.on(616, 188, <T x={26} y={14} size={22} f={C.dusk}>vous</T>)}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N4: Record<string, Art> = {
  'arrivee-presenter': niche(H, { day: true }, st => <>{st.window(30, 84, 100, 84, 2, 2, C.ink2, { x: 90, w: 110 })}{st.who('priya', 'give', 108, 46, { wear: IN, mood: 'smile' })}{st.who('karim', 'give', 214, 46, { flip: true, mood: 'smile' })}</>),
  'arrivee-charge': niche({ ...H, back: '#fbe6d6' }, { day: true }, st => <>{st.carton(190, 90, 60, 46, 40)}{st.carton(246, 90, 50, 40, 40)}{st.carton(200, 92, 48, 36, 36, 46, C.woodL)}{st.who('bruno', 'read', 116, 46, { has: 'clip', mood: 'calm' })}</>),
  'arrivee-registre': niche(H, { day: true }, st => <>{st.who('theo', 'speak', 76, 46, { mood: 'talk' })}{st.who('helene', 'folded', 232, 46, { flip: true, mood: 'stern' })}<L d={st.line([156, 4, 40], [156, 176, 129])} s={C.coral} w={1.4} dash="2 4" /></>),
  'arrivee-questions': niche(H, { day: true }, st => <>{st.box(170, 60, 100, 70, 46, C.woodD)}{st.g(220, 70, 74, <Printer />)}{st.who('priya', 'think', 104, 46, { wear: IN, mood: 'worry' })}</>),
  'arrivee-objets': niche({ ...H, back: '#fbe0d6' }, { day: true }, st => <>{st.chair(70, 56, 1, C.coral)}{st.who('priya', 'note', 68, 56, { wear: IN, mood: 'smile', has: 'pen' })}{st.desk(98, 34, 170, C.white, 66, C.cel)}{st.screen(158, 70, 50, C.cel1)}{st.lamp(238, 60, 74, C.coral)}{st.plant(220, 80, 4, 74, C.wood, 0.6)}</>),
  'arrivee-livret': niche(H, { day: true }, st => <>{st.who('priya', 'read', 120, 46, { wear: IN, mood: 'calm', has: 'book', at: 'b' })}{st.shelf(190, 90, 100, 140, 4, C.woodL, 26)}</>),
  'arrivee-vous': niche({ ...H, back: '#e4f1ea' }, { day: true }, st => <>{st.who('priya', 'speak', 88, 46, { wear: IN, mood: 'talk' })}{st.who('helene', 'cup', 220, 46, { flip: true, mood: 'smirk', has: 'cup' })}{st.plant(276, 90, 4, 0, C.coral, 1.3)}</>),
};

/* ── Who does what: the firm cut open, two floors ─────────────────────────── */
const at = (back: string, dado: string, floor = H.floor): Hour => ({ ...H, back, dado: [dado, 92], floor, line: mix(floor, C.ink, 0.18), side: mix(back, dado, 0.4) });
function Half({ k, children }: { k: 0 | 1; children: ReactNode }) {
  const x = k * 300;
  return <>{<P d={k ? 'M300 26H566V292H300Z' : 'M34 26H300V292H34Z'} f={C.ink} />}<P d={k ? 'M300 14H572V28H300Z' : 'M28 14H300V28H28Z'} f={C.ink2} />{children}<P d={`M${x} 288H${x + 300}V300H${x}Z`} f="#efd5b8" /></>;
}
export function Maison({ half }: { half?: 0 | 1 }) {
  const v = { vx: 300, vy: 152, u: 0.52 };
  return (
    <>
      <P d="M0 0H600V300H0Z" f={H.sky[0]} /><svg x={half === 1 ? 300 : 0} y="0" width={half === undefined ? 600 : 300} height="292" viewBox={half === undefined ? '0 4 300 146' : `${half * 150} 4 150 146`} preserveAspectRatio="xMidYMax slice"><Outside h={H} trees={false} near={false} /></svg><P d="M0 288H600V300H0Z" f="#efd5b8" />
      {half !== 1 && <><Tree x={14} y={292} s={2.4} h={H} /><Half k={0}>
        <Cell id="bu-m1" h={at('#fdf1e8', '#9bc9b4')} x0={40} x1={166} y0={32} y1={154} {...v} look={{ day: true }} draw={s => <>{s.window(100, 90, 110, 112, 2, 2, C.ink2, { x: 120, w: 120 })}{s.shelf(8, 120, 60, 170, 4, C.woodL, 5)}{s.chair(100, 60, 1, C.coral)}{s.who('solene', 'type', 98, 60, { mood: 'calm' })}{s.desk(118, 40, 110, C.white, 60, C.coralL)}{s.screen(150, 70, 44, C.cel1, 74, 5)}{s.sheets(196, 50, 74, 2)}</>} />
        <Cell id="bu-m2" h={at('#e8f2ea', '#5b9b86')} x0={172} x1={297} y0={32} y1={154} {...v} look={{ day: true }} draw={s => <>{s.frame(20, 120, 56, 70, C.lampL, <P d="M10 60L28 20L46 60Z" f={C.coral} />)}{s.frame(90, 134, 44, 56, C.cel, <circle cx="22" cy="28" r="12" fill="#fff" />)}{s.who('helene', 'folded', 66, 50, { mood: 'calm' })}{s.table(110, 44, 118, 60, C.woodD, '#74472f')}{s.lamp(150, 70, 74, C.lamp)}{s.g(196, 74, 60, <><P d="M-14 0H14V-20H-14Z" f="#fff" /><P d="M-10 -16H10V-13H-10ZM-10 -10H6V-7H-10Z" f={C.deep} /></>)}</>} />
        <Cell id="bu-m3" h={{ ...at('#f3c25f', '#b9683a', '#c4895a') }} x0={40} x1={166} y0={162} y1={288} {...v} look={{ day: true }} draw={s => <>{s.box(14, 90, 86, 130, 50, '#8a4630')}{s.flat(28, 44, 58, 44, C.lamp, 89)}{s.flat(40, 44, 34, 28, C.coral, 88)}{s.shelf(180, 120, 56, 170, 4, C.woodD, 8, 30, [C.lampL, C.coral, C.cel, '#fff'])}{s.who('karim', 'blow', 150, 46, { wear: 'forge', mood: 'calm', flip: true, hold: <g transform="translate(20 -146) rotate(34)"><P d="M0 -1.500H50V1.500H0Z" f={C.ink} /><circle cx="60" r="14" fill={C.lamp} /></g> })}</>} />
        <Cell id="bu-m4" h={at('#fbe0d6', '#cd935d')} x0={172} x1={297} y0={162} y1={288} {...v} look={{ day: true }} draw={s => <>{[0, 1, 2].map(i => <g key={i}>{s.carton(100 + i * 46, 110, 42, 36, 40)}{s.carton(104 + i * 46, 112, 38, 32, 36, 36, C.woodL)}{i > 0 && s.carton(108 + i * 46, 114, 32, 28, 32, 68)}</g>)}{s.who('bruno', 'carry', 60, 50, { mood: 'smile', has: 'box' })}</>} />
      </Half></>}
      {half !== 0 && <><Tree x={590} y={292} s={2.2} h={H} /><Half k={1}>
        <Cell id="bu-m5" h={at('#e2eff4', '#8fb9d6')} x0={303} x1={428} y0={32} y1={154} {...v} look={{ day: true }} draw={s => <>{s.window(16, 90, 90, 112, 2, 2, C.ink2, { x: 20, w: 110 })}{s.chair(80, 60, 1, C.deep)}{s.who('priya', 'type', 78, 60, { wear: IN, mood: 'smile' })}{s.desk(100, 40, 116, C.white, 60, C.cel)}{s.screen(134, 70, 44, C.lampL, 74, 4)}{s.plant(196, 60, 4, 74, C.coral, 0.6)}{s.on(150, 200, <><P d="M0 0H60V44H0Z" f="#fff" /><path d="M6 20C14 6 24 14 30 10S46 4 54 14C50 30 40 26 34 36C24 40 14 34 6 20Z" fill={C.cel} /><circle cx="40" cy="18" r="3" fill={C.coral} /></>)}</>} />
        <Cell id="bu-m6" h={at('#fdeede', '#e88f7c')} x0={434} x1={560} y0={32} y1={154} {...v} look={{ day: true }} draw={s => <>{s.flat(110, 40, 110, 140, '#fff')}<P d={s.poly([110, 40, 148], [220, 40, 148], [232, 0, 60], [98, 0, 60])} f="#fff" />{s.box(146, 80, 40, 40, 36, C.cream)}{s.lamp(166, 96, 40, C.coral, true, 1.3)}{s.who('lin', 'point', 74, 46, { mood: 'smile', has: 'phone', at: 'f' })}</>} />
        <Cell id="bu-m7" h={at('#e4f1ea', '#9bc9b4')} x0={303} x1={428} y0={162} y1={288} {...v} look={{ day: true }} draw={s => <>{s.flat(20, 100, 104, 90, C.woodD)}<P d={Array.from({ length: 12 }, (_, i) => s.poly([24 + (i % 4) * 25, 104 + Math.floor(i / 4) * 29, 148], [46 + (i % 4) * 25, 104 + Math.floor(i / 4) * 29, 148], [46 + (i % 4) * 25, 128 + Math.floor(i / 4) * 29, 148], [24 + (i % 4) * 25, 128 + Math.floor(i / 4) * 29, 148])).join('')} f={C.lampL} />{s.who('odette', 'phone', 74, 90, { mood: 'smile' })}{s.box(20, 50, 130, 82, 50, C.deep)}{s.box(14, 44, 142, 9, 60, C.woodL, 82)}{s.plant(196, 80, 6, 0, C.coral, 1.3)}</>} />
        <Cell id="bu-m8" h={at('#fff3da', '#f0b659')} x0={434} x1={560} y0={162} y1={288} {...v} look={{ day: true }} draw={s => <>{s.door(140, C.deep, '#fffbe6', 72)}{s.box(20, 100, 20, 100, 20, C.woodD)}{s.who('theo', 'carry', 90, 46, { mood: 'oh', hold: <g transform="translate(26 -102)">{[0, 1, 2].map(i => <g key={i}><P d={`M${-20 + i * 3} ${-20 * i}H${22 - i * 2}V${-20 * i - 19}H${-20 + i * 3}Z`} f={[C.wood, C.coral, C.cel][i]} /></g>)}<g transform="translate(2 -60)"><P d="M-3 0H3V-10H-3Z" f={C.ink} /><path d="M-10 -10C-10 -20 10 -20 10 -10Z" fill={C.lamp} /></g></g> })}</>} />
      </Half></>}
    </>
  );
}
/** Her desk, seen from the ceiling: 300 × 300. */
export function Dessus() {
  const wood = '#dcb081', line = '#c08f5c';
  return (
    <>
      <P d="M0 0H300V300H0Z" f={H.floor} /><L d="M0 40H300M0 270H300M60 0V40M210 0V40M130 270V300M250 270V300" s={H.line} w={1.2} />
      <P d="M18 38H296V278H18Z" f={C.ink} o={0.22} /><P d="M10 28H290V268H10Z" f={wood} /><L d="M10 76H290M10 124H290M10 172H290M10 220H290" s={line} w={0.8} o={0.6} /><P d="M150 28H290V210Z" f="#f0cda2" o={0.7} />
      {/* the screen and the keys */}
      <P d="M98 44H206V54H98Z" f={C.ink} /><P d="M142 54H162V70H142Z" f={C.ink2} /><P d="M106 98H200V134H106Z" f="#fff" /><P d={Array.from({ length: 27 }, (_, i) => `M${110 + (i % 9) * 9.8} ${102 + Math.floor(i / 9) * 10}h7.600v7.600h-7.600Z`).join('')} f={C.cel1} /><rect x="212" y="104" width="16" height="25" rx="8" fill="#fff" /><P d="M219 106H221V114H219Z" f={C.cel} />
      {/* a stapler, a hole punch, a charger, a socket strip */}
      <g transform="translate(52 96) rotate(-24)"><P d="M-6 6H50V20H-6Z" o={0.2} /><path d="M-8 0H40Q48 0 48 7V13H-8Z" fill={C.coral} /><P d="M-8 9H48V13H-8Z" f={C.coralD} /><P d="M36 2H45V11H36Z" f="#fff" o={0.5} /></g>
      <g transform="translate(236 64)"><P d="M3 4H49V28H3Z" o={0.2} /><P d="M0 0H46V24H0Z" f="#fff" />{[8, 23, 38].map(x => <g key={x}><circle cx={x} cy="12" r="6" fill={C.cel1} /><circle cx={x - 2.200} cy="12" r="1.200" fill={C.ink} /><circle cx={x + 2.200} cy="12" r="1.200" fill={C.ink} /></g>)}<path d="M0 12C-16 12 -12 40 -28 40" stroke="#fff" strokeWidth="3.500" fill="none" /></g>
      <g transform="translate(248 150)"><path d="M0 0C-14 -26 26 -30 22 -8S-10 14 6 30" stroke={C.ink} strokeWidth="2.600" fill="none" /><P d="M-7 -4H7V12H-7Z" f={C.ink2} /><P d="M-3 12H3V17H-3Z" f="#d3ddd2" /><rect x="0" y="28" width="22" height="42" rx="4" fill={C.ink} /><P d="M3 32H19V65H3Z" f={C.lamp} /></g>
      {/* a binder, a notebook, sticky notes, the badge, her tea */}
      <g transform="translate(26 150) rotate(6)"><P d="M4 5H66V88H4Z" o={0.2} /><P d="M0 0H62V84H0Z" f={C.deep} /><P d="M0 0H12V84H0Z" f={C.dusk} /><P d="M22 14H52V32H22Z" f="#fff" /><P d="M26 19H48V22H26ZM26 25H42V28H26Z" f={C.cel} /></g>
      <g transform="translate(108 154)"><P d="M3 4H63V84H3Z" o={0.2} /><P d="M0 0H60V80H0Z" f="#fff" /><P d="M0 0H60V8H0Z" f={C.coral} /><L d="M8 20H52M8 30H46M8 40H50M8 50H30" s={C.night} w={1.4} /><g transform="translate(30 60) rotate(-30)"><P d="M0 0H44V5H0Z" f={C.ink} /><P d="M44 0L51 2.500L44 5Z" f={C.wood} /></g></g>
      <g transform="translate(182 160) rotate(-5)"><P d="M0 0H32V32H0Z" f={C.lamp} /><P d="M0 0H32V6H0Z" f="#e5ae2a" /><L d="M6 13H26M6 20H20" s={C.ink} w={1.4} /></g><g transform="translate(192 200) rotate(7)"><P d="M0 0H30V30H0Z" f={C.coralL} /><P d="M0 0H30V6H0Z" f={C.coral} /></g>
      <g transform="translate(66 54) rotate(4)"><path d="M-14 -26Q0 -6 14 -26" stroke={C.deep} strokeWidth="3" fill="none" /><P d="M-24 -10H24V26H-24Z" f="#fff" /><P d="M-24 -10H24V3H-24Z" f={C.coral} /><T x={0} y={18} size={9}>VISITEUR</T></g>
      <g transform="translate(264 236)"><circle cx="3" cy="4" r="21" fill={C.ink} opacity=".2" /><circle r="20" fill="#fff" /><circle r="13" fill={C.coral} /><circle r="10" fill="#a4622f" /><path d="M-7 -4A8 8 0 0 1 1 -8" stroke="#fff" strokeWidth="1.600" fill="none" /></g>
      <Petals x0={150} x1={290} y0={30} y1={260} n={9} seed={12} />
    </>
  );
}
export const G4 = { maison: Maison, dessus: Dessus };
export const PICS4 = { badge: Badges, place: Place, midi: Midi }, STRIPS4 = { tour4: Tour, charge: Charge, distance: Distance };
