// 6. Ne quittez pas: June, 36 degrees, the yellow blinds, two fans, and a telephone.
import { Cell, niche, panel, plate, scene, strip, type Art } from './frames';
import { HOUR, type Hour } from './hours';
import { C, mix, n1 } from './ink';
import { At, L, P, Plant, T } from './kit';
import { Outside, Tree } from './outside';
import { Bust, type Mood, type Who } from './people';
import type { ReactNode } from 'react';
import type { Stage } from './stage';

const H = HOUR.telephone, IN = 'priyaIn', BLIND = '#ffd166';
/** The telephone of the office: it rings. */
export const Tel = ({ ring, f = C.coral, s = 1 }: { ring?: boolean; f?: string; s?: number }) => <g transform={`scale(${s})`}><P d="M-15 0H15L10 -13H-10Z" f={f} /><P d="M-15 0H-4L-4 -13H-10Z" o={0.18} /><circle cy="-6" r="4.500" fill="#fff" /><g className={ring ? 'bu-ring' : undefined}><path d="M-19 -13C-20 -23 -12 -25 0 -25S20 -23 19 -13L10 -13C10 -17 7 -18 0 -18S-10 -17 -10 -13Z" fill={mix(f, C.ink, 0.12)} /></g>{ring && <L d="M-24 -26L-30 -31M-26 -18L-33 -19M24 -26L30 -31M26 -18L33 -19" s={C.ink} w={2} />}</g>;
/** A cord that curls: from one point to another. */
export const cord = (x0: number, x1: number, y: number, r = 2.6, step = 4) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1 - step; x += step) d += `q${n1(step / 4)} ${n1(-r * 1.9)} ${n1(step / 2)} 0t${n1(step / 2)} 0`; return d; };

export const P6 = plate(H, { day: true }, st => <>
  {st.window(16, 112, 300, 184, 4, 2, C.ink2, { x: 40, y: 8, w: 200, blind: 0.52, blindF: BLIND })}{st.sun(16, 112, 300, 92, 4, 0.6, 1.2)}{st.balloon(150, 150, 262, 0.8, 24)}
  {st.fan(60, 120, 84, C.ink2)}{st.box(40, 106, 44, 84, 40, C.woodL)}{st.plant(322, 170, 6, 0, C.coral, 1.7)}
  {st.chair(212, 74, -1, C.coral)}{st.who('priya', 'sit', 214, 74, { wear: IN, flip: true, mood: 'worry', k: 1.14 })}
  {st.desk(36, 34, 152, C.white, 76, C.cel)}{st.g(92, 74, 62, <Tel ring s={1.55} />)}{st.thing('water', 146, 80, 56, 1.2)}{st.lamp(168, 90, 74, C.deep, false, 1)}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
const Seule = scene(H, { day: true }, st => <>
  {st.window(70, 86, 270, 122, 5, 2, C.ink2, { x: 20, w: 220, blind: 0.5, blindF: BLIND })}{st.sun(70, 86, 270, 60, 5, 0.6, 1.1)}{st.door(424, C.deep, '#fff6d6', 80)}
  {st.fan(306, 130, 78, C.ink2)}{st.box(286, 116, 40, 78, 34, C.woodL)}
  {st.chair(66, 70, 1, C.coral)}{st.who('priya', 'sit', 64, 70, { wear: IN, mood: 'stern' })}{st.desk(92, 40, 140, C.white, 66, C.cel)}{st.g(150, 74, 60, <Tel ring s={1.2} />)}{st.lamp(212, 74, 74, C.deep, false)}
  {st.who('theo', 'walk', 336, 62, { mood: 'smirk', has: 'water', at: 'f' })}{st.who('lin', 'walk', 402, 84, { mood: 'smile', has: 'phone' })}{st.who('bruno', 'run', 470, 150, { mood: 'oh', k: 0.98 })}
</>);
const FACES: [Who, Mood, string][] = [['helene', 'oh', '#c6dcd2'], ['vasseur', 'stern', '#c9d3d1'], ['theo', 'smile', '#ffe7a8'], ['meera', 'smile', '#cfe3f0'], ['karim', 'talk', '#e7b384'], ['solene', 'stern', '#f7d3c7']];
/** The big screen of the meeting room; Hélène has stopped moving. */
const Fige = scene(H, { day: true }, st => <>
  {st.window(14, 96, 60, 104, 1, 2, C.ink2, { x: 80, w: 60, blind: 0.6, blindF: BLIND })}{st.flat(110, 84, 306, 130, C.ink)}
  {FACES.map(([who, mood, bg], i) => { const [a, b] = st.at(114 + (i % 3) * 100, 210 - Math.floor(i / 3) * 62, 219), k = st.k(219); return <svg key={who} x={n1(a)} y={n1(b)} width={n1(97 * k)} height={n1(59 * k)} viewBox="-52 -40 104 63"><P d="M-60 -50H60V60H-60Z" f={bg} /><g transform="translate(0 4)"><Bust who={who} mood={mood} /></g>{i === 0 && <><P d="M-60 -50H60V60H-60Z" f="#ffffff" o={0.34} /><P d="M-60 -18H60V-11H-60ZM-60 8H60V11H-60Z" f="#fff" o={0.7} /></>}</svg>; })}
  {st.who('priya', 'lean', 80, 60, { wear: IN, mood: 'oh' })}{st.table(118, 40, 260, 70, C.woodD, '#74472f')}{st.laptop(150, 56)}{st.g(240, 74, 70, <Tel f={C.ink2} s={0.9} />)}{st.fan(330, 70, 74, C.ink2)}{st.plant(500, 70, 6, 0, C.coral, 1.4)}
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
/** A cord from one end of the town to the other. */
const Fil = strip(H, { day: true }, st => <>
  {st.window(270, 70, 220, 104, 4, 1, C.ink2, { x: 40, w: 180, blind: 0.4, blindF: BLIND })}
  {st.who('priya', 'phone', 112, 50, { wear: IN, mood: 'talk' })}{st.who('agnes', 'phone', 648, 50, { flip: true, mood: 'oh' })}
  <path d={cord(50, 248, 44, 2.6, 7)} fill="none" stroke={C.coral} strokeWidth="1.800" strokeLinecap="round" />
  {st.desk(24, 90, 70, C.white, 50, C.cel)}{st.g(60, 74, 100, <Tel s={0.9} />)}{st.box(676, 90, 60, 60, 44, C.woodD)}{st.lamp(704, 100, 60, C.coral, false)}
</>);
/** The letters fly out of the receiver, each with its first name. */
const Lettres = strip(H, { day: true }, st => <>
  {st.who('priya', 'phone', 96, 50, { wear: IN, mood: 'talk' })}{[['N', 'Nicolas', C.coral], ['A', 'Anatole', C.deep], ['I', 'Irma', C.lamp], ['R', 'Raoul', C.night]].map(([a, name, f], i) => <g key={a}>{st.on(170 + i * 118, 150 + (i % 2) * 18, <g><P d="M0 0H86V96H0Z" f="#fff" /><P d="M0 0H86V7H0Z" f={f} /><T x={43} y={62} size={58} f={f === C.lamp ? '#d99a12' : f}>{a}</T><T x={43} y={86} size={15}>{name}</T></g>, 60)}</g>)}{st.who('vasseur', 'folded', 690, 50, { flip: true, mood: 'stern' })}
</>);
/** The message goes from hand to hand. */
const Relais = strip(H, { day: true }, st => <>
  {st.window(120, 80, 130, 96, 2, 2, C.ink2, { x: 60, w: 130, blind: 0.5, blindF: BLIND })}{st.who('odette', 'phone', 76, 56, { mood: 'calm' })}{st.who('priya', 'run', 260, 46, { wear: IN, mood: 'oh', has: 'sheet', at: 'f' })}{st.who('theo', 'give', 420, 56, { mood: 'smile', has: 'sheet', at: 'f' })}{st.who('karim', 'read', 560, 56, { flip: true, mood: 'calm', has: 'sheet' })}{st.fan(664, 90, 60, C.ink2)}{st.box(640, 76, 50, 60, 40, C.woodD)}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N6: Record<string, Art> = {
  'telephone-decrocher': niche(H, { day: true }, st => <>{st.box(150, 50, 110, 70, 50, C.woodL)}{st.g(204, 70, 72, <Tel ring s={1.7} />)}{st.who('priya', 'give', 92, 46, { wear: IN, mood: 'oh' })}</>),
  'telephone-appel': niche({ ...H, back: '#ffe9bd' }, { day: true }, st => <>{st.who('vasseur', 'phone', 118, 46, { mood: 'stern' })}{st.box(188, 60, 80, 76, 44, C.woodD)}{st.lamp(228, 74, 76, C.lampL, true, 1.2)}</>),
  'telephone-epeler': niche(H, { day: true }, st => <>{st.who('priya', 'phone', 92, 46, { wear: IN, mood: 'talk' })}{st.on(150, 158, <><P d="M0 0H92V76H0Z" f="#fff" /><P d="M0 0H92V7H0Z" f={C.coral} /><T x={46} y={60} size={58} f={C.coralD}>@</T></>, 60)}</>),
  'telephone-notes': niche({ ...H, back: '#fbc968' }, { day: true }, st => <>{st.on(130, 170, <g transform="rotate(4)"><P d="M0 0H112V104H0Z" f="#fff" /><P d="M0 0H112V12H0Z" f={C.coral} /><L d="M12 30H92M12 48H70M12 66H86M12 84H50" s={C.night} w={4} /></g>, 60)}{st.who('odette', 'read', 78, 46, { mood: 'smirk' })}</>),
  'telephone-message': niche(H, { day: true }, st => <>{st.fan(60, 70, 60, C.ink2)}{st.box(40, 56, 44, 60, 40, C.woodD)}{st.who('priya', 'run', 160, 46, { wear: IN, mood: 'talk', has: 'sheet', at: 'f' })}<P d="M22 14H36V20H22ZM14 26H24V32H14Z" f="#fff" /></>),
  'telephone-visio': niche(H, { day: true }, st => <>{st.flat(90, 84, 160, 92, C.ink)}{st.flat(96, 90, 148, 80, '#c6dcd2', 129)}{(() => { const [a, b] = st.at(170, 112, 128); return <g transform={`translate(${a} ${b}) scale(.21)`}><Bust who="helene" mood="oh" /></g>; })()}{st.flat(96, 128, 148, 9, '#ffffffb0', 127)}{st.who('priya', 'shrug', 60, 46, { wear: IN, mood: 'worry' })}</>),
  'telephone-ecrire': niche(H, { day: true }, st => <>{st.window(150, 84, 110, 92, 2, 2, C.ink2, { x: 90, w: 110, blind: 0.5, blindF: BLIND })}{st.who('priya', 'phone', 104, 46, { wear: IN, mood: 'talk' })}{st.plant(276, 80, 5, 0, C.coral, 1.2)}</>),
};

/* ── A call, in six frames ────────────────────────────────────────────────── */
const face = (who: Who, mood: Mood, x: number, bg: string, more?: (st: Stage) => ReactNode, flip?: boolean, look?: number) => panel(H, { day: true, wall: bg, bare: () => <P d="M0 0H150V84H0Z" f={bg} /> }, st => <>{more?.(st)}<g transform={`translate(${x} 48) scale(${flip ? -0.72 : 0.72} .72)`}><Bust who={who} mood={mood} look={look} /></g></>);
const HOTEL: Hour = { ...H, back: '#c9ddd3', side: '#a9c7b9', dado: ['#5b9b86', 80], floor: '#b9683a', line: '#94502b' };
export const F6: Record<string, Art> = {
  tel1: panel(HOTEL, { day: true }, st => <>{st.flat(216, 60, 100, 100, C.woodD)}{st.who('vasseur', 'phone', 104, 46, { mood: 'stern' })}{st.box(170, 50, 150, 78, 40, C.ink2)}{st.box(164, 44, 162, 8, 50, C.woodL, 78)}{st.lamp(290, 60, 86, C.lampL)}</>),
  tel2: face('priya', 'oh', 46, '#ffd98a', () => <><T x={104} y={50} size={42} f={C.coral}>14 ?</T><path d={cord(2, 24, 74, 2.6, 7)} fill="none" stroke={C.coral} strokeWidth="2.200" /></>),
  tel3: face('vasseur', 'talk', 104, '#a9c7b9', () => <T x={46} y={58} size={56} f={C.ink2}>40</T>, true),
  tel4: panel(H, { day: true }, st => <>{st.window(200, 84, 120, 90, 2, 2, C.ink2, { x: 90, w: 110, blind: 0.5, blindF: BLIND })}{st.chair(96, 60, 1, C.coral)}{st.who('priya', 'note', 94, 60, { wear: IN, mood: 'talk', has: 'pen' })}{st.desk(118, 36, 150, C.white, 66, C.cel)}{st.g(224, 74, 60, <Tel />)}{st.sheets(150, 50, 74, 2)}</>),
  tel5: panel(H, { day: true, bare: () => <><P d="M0 0H75V84H0Z" f="#f3c25f" /><P d="M75 0H150V84H75Z" f="#a9c3dc" /></> }, () => <>{[['Lyon', 37, C.coralD], ['Lille', 112, C.night]].map(([n, x, f]) => <g key={n} transform={`translate(${x} 74)`}><P d="M-26 0V-46H26V0Z" f="#fff" /><P d="M-29 -46H29V-51H-29Z" f={f as string} /><P d={Array.from({ length: 6 }, (_, i) => `M${-20 + (i % 3) * 15} ${-40 + Math.floor(i / 3) * 13}h9v8h-9Z`).join('')} f={C.lamp} /><P d="M-6 0V-13H6V0Z" f={C.ink} /><T x={0} y={-54} size={13}>{n as string}</T></g>)}<P d="M0 74H150V84H0Z" f={C.ink2} /></>),
  tel6: face('priya', 'smile', 104, '#ffe09a', st => <>{st.on(28, 164, <><P d="M0 0H120V86H0Z" f="#fff" /><P d="M0 0H120V9H0Z" f={C.coral} /><T x={60} y={44} size={24}>8 déc.</T><T x={60} y={70} size={20} f={C.dusk}>40 lampes</T></>, 40)}</>, true),
};

/* ── Eight callers: a wall of small worlds, over two pages ────────────────── */
const w = (k: string, more: Partial<Hour>): Hour => ({ ...HOUR[k], ...more });
export function Appels({ half }: { half?: 0 | 1 }) {
  const y = (r: number): [number, number] => (r ? [153, 297] : [3, 147]), v = { vx: 300, vy: 130, u: 0.62 };
  const cell = (i: number, r: number, h: Hour, draw: (s: Stage) => ReactNode, more = {}) => <Cell id={`bu-ap${i}${r}`} h={h} x0={3 + i * 150 - (i > 1 ? 1.500 : 0)} x1={147 + i * 150 + (i < 2 ? 0 : 0)} y0={y(r)[0]} y1={y(r)[1]} {...v} vx={75 + i * 150} look={{ day: true, ...more }} draw={draw} />;
  return (
    <>
      <P d="M0 0H600V300H0Z" />
      {half !== 1 && <>
        {cell(0, 0, w('courriels', { back: '#dbe9f2', dado: ['#7fb1d3', 74] }), s => <>{s.window(20, 88, 104, 112, 2, 2, C.ink2, { x: 10, w: 90 })}{s.frame(150, 130, 56, 54, C.lampL, <><P d="M8 46L20 22L30 34L40 16L48 46Z" f={C.deep} /></>)}{s.box(176, 60, 50, 74, 46, C.woodL)}{s.plant(200, 80, 4, 74, C.coral, 0.9)}{s.who('meera', 'phone', 128, 44, { mood: 'smile', k: 1.06 })}</>)}
        {cell(1, 0, w('cafe', { back: '#e8ddcb', dado: ['#8a5a3a', 86] }), s => <>{s.window(18, 92, 96, 104, 2, 2, C.woodD, { x: 120, w: 90 })}{s.shelf(150, 100, 70, 150, 4, C.woodD, 9)}{s.who('echarpe', 'phone', 112, 44, { mood: 'talk', k: 1.06 })}</>)}
        {cell(0, 1, w('entretien', { back: '#cfe3ec', dado: ['#8fb2a5', 60] }), s => <>{s.flat(10, 84, 214, 116, C.ink2)}{(() => { const [a, b] = s.at(15, 195, 149), [c, d] = s.at(219, 89, 149); return <svg x={a} y={b} width={c - a} height={d - b} viewBox="0 0 100 52" preserveAspectRatio="none"><P d="M0 0H100V52H0Z" f="#a9d2ea" /><P d="M0 34L16 12L26 24L44 4L62 26L74 14L100 36V40H0Z" f="#e9f2f6" /><P d="M0 38H100V52H0Z" f="#3f7fa6" /><P d="M60 40L66 24V40ZM67 40V28L73 40ZM57 42H77L74 46H60Z" f="#fff" /></svg>; })()}{s.who('casque', 'phone', 88, 44, { mood: 'calm', k: 1.06 })}{s.table(140, 60, 90, 50, C.woodL)}{s.thing('cup', 170, 80, 74)}</>)}
        {cell(1, 1, HOTEL, s => <>{s.flat(126, 74, 92, 116, C.woodD)}<P d={Array.from({ length: 12 }, (_, i) => s.poly([131 + (i % 4) * 22, 80 + Math.floor(i / 4) * 37, 148], [149 + (i % 4) * 22, 80 + Math.floor(i / 4) * 37, 148], [149 + (i % 4) * 22, 110 + Math.floor(i / 4) * 37, 148], [131 + (i % 4) * 22, 110 + Math.floor(i / 4) * 37, 148])).join('')} f={C.lampL} />{s.who('vasseur', 'phone', 84, 44, { mood: 'stern', k: 1.06 })}{s.box(130, 40, 100, 80, 44, C.ink2)}{s.box(124, 34, 112, 8, 54, C.woodL, 80)}{s.lamp(196, 50, 88, C.coral)}</>)}
      </>}
      {half !== 0 && <>
        {cell(2, 0, w('telephone', { back: '#f7c36b', dado: ['#c9663d', 70], floor: '#b9683a' }), s => <>{s.flat(16, 60, 120, 140, C.ink2)}{(() => { const [a, b] = s.at(21, 195, 149), [c, d] = s.at(131, 60, 149); return <svg x={a} y={b} width={c - a} height={d - b} viewBox="0 0 60 72" preserveAspectRatio="none"><P d="M0 0H60V72H0Z" f="#7cc4d8" /><P d="M0 44H60V72H0Z" f="#e9b45a" /><L d="M22 60C24 44 22 34 26 24" s="#7a4a2a" w={3} /><path d="M26 24C14 18 8 24 6 32C14 24 20 24 26 24C20 12 28 8 36 8C28 14 27 18 26 24C36 14 46 18 48 26C40 22 32 22 26 24C36 26 42 32 42 40C36 30 32 26 26 24Z" fill="#3f8a5f" /><P d="M44 56V34H60V56Z" f="#fff" /><P d="M42 34H62V30H42Z" f={C.coral} /></svg>; })()}{s.who('awa', 'phone', 150, 44, { mood: 'laugh', k: 1.06 })}{s.plant(206, 90, 6, 0, C.white, 1.1)}</>)}
        {cell(3, 0, w('annonce', { back: '#f3dfc4', dado: ['#c98d58', 84] }), s => <>{s.flat(40, 110, 60, 76, C.woodD)}{s.flat(45, 115, 50, 66, '#fbe0d6', 148)}{s.window(140, 100, 70, 96, 1, 2, C.woodD, { x: 200, w: 60 })}{s.box(166, 60, 60, 66, 46, C.woodD)}{s.lamp(196, 76, 66, C.lamp, false, 1.5)}{s.who('agnes', 'phone', 104, 44, { mood: 'worry', k: 1.02 })}</>, { day: false, bulbs: [{ x: 110, y: 188, z: 44, r: 18, a: 60, f: C.coral }] })}
        {cell(2, 1, w('arrivee', { blossom: undefined, leaf: '#4f9a6f' }), () => <><g><P d="M303 153H447V297H303Z" f="#a9d2ea" /><svg x="300" y="170" width="150" height="90" viewBox="150 40 140 84" preserveAspectRatio="xMidYMax slice"><Outside h={HOUR.courriels} trees={false} /></svg><P d="M300 262H450V300H300Z" f="#5d6b6a" /><P d="M300 278H330V281H300ZM350 278H390V281H350ZM410 278H450V281H410Z" f="#fff" o={0.7} /><Tree x={436} y={266} s={1.3} h={HOUR.courriels} /><P d="M306 204H388V270H306Z" f="#fff" /><P d="M306 204H388V212H306Z" f={C.coral} /><T x={347} y={245} size={15} f={C.coralD}>Express</T><P d="M390 218H420L432 242V270H390Z" f={C.coral} /><P d="M396 224H418L426 242H396Z" f="#cfe8f2" /><g transform="translate(409 243) scale(.21)"><Bust who="luc" mood="worry" /></g><P d="M390 243H432V270H390Z" f={C.coral} /><P d="M426 250H432V256H426Z" f={C.lamp} /><circle cx="328" cy="271" r="10" fill={C.ink} /><circle cx="328" cy="271" r="4" fill="#d3ddd2" /><circle cx="410" cy="271" r="10" fill={C.ink} /><circle cx="410" cy="271" r="4" fill="#d3ddd2" /></g></>)}
        {cell(3, 1, w('cv', {}), s => <>{s.window(20, 88, 200, 112, 4, 2, C.ink, { x: 60, w: 200 })}{s.desk(20, 40, 190, C.white, 66, C.dusk)}{s.g(74, 74, 70, <Tel s={1.5} />)}{s.on(110, 150, <g><path d="M0 0H84V36H26L14 48V36H0Z" fill={C.lamp} /><L d="M10 18H16M22 10V26M30 6V30M38 12V24M46 4V32M54 10V26M62 14V22M70 17V19" s={C.ink} w={3} /></g>, 60)}{s.lamp(186, 76, 74, C.coral, false)}{s.plant(30, 60, 5, 74, C.coral, 0.8)}</>, { day: false, bulbs: [{ x: 84, y: 168, z: 70, r: 18, a: 58, f: C.coral }] })}
      </>}
      {/* the cord that ties them */}
      <path d={cord(half === 1 ? 300 : 0, half === 0 ? 300 : 600, 150, 2.4, 8)} fill="none" stroke={C.coral} strokeWidth="2" />
    </>
  );
}
/** The screen of a meeting, on one page: 300 × 300. */
export function Visio() {
  const F: [Who, Mood, string][] = [['helene', 'oh', '#c6dcd2'], ['theo', 'talk', '#ffe7a8'], ['karim', 'smirk', '#e7a06a'], ['solene', 'stern', '#f7d3c7'], ['meera', 'laugh', '#cfe3f0'], ['priya', 'talk', '#ffd98a']];
  return (
    <>
      <P d="M0 0H300V300H0Z" f="#1d463d" />
      {F.map(([who, mood, bg], i) => { const x = 6 + (i % 2) * 147, y = 6 + Math.floor(i / 2) * 88; return (
        <svg key={who} x={x} y={y} width="141" height="83" viewBox="-70 -41 140 83"><P d="M-70 -41H70V42H-70Z" f={bg} />
          {i === 2 && <><P d="M-70 -41H-20V42H-70Z" f="#8a4630" /><path d="M-60 42V6Q-45 -14 -30 6V42Z" fill={C.lamp} /><path d="M-54 42V16Q-45 2 -36 16V42Z" fill={C.coral} /></>}{i === 4 && <><P d="M20 -30H62V14H20Z" f="#fff" /><P d="M23 -27H59V11H23Z" f="#7fb8dc" /><P d="M23 -2L36 -14L46 -4L59 -12V11H23Z" f={C.cel} /></>}{i === 3 && <g transform="translate(34 -30)"><P d="M0 0H30V52H0Z" f={C.coral} /><P d="M4 6H26V18H4ZM4 24H26V36H4Z" f="#fff" /></g>}{i === 0 && <><P d="M-64 -34H-32V18H-64Z" f="#fff" /><P d="M30 -36H66V-34H30Z" f={C.woodD} /><At x={48} y={-36} s={0.6}><Plant age={5} /></At></>}{i === 5 && <><P d="M24 -41H70V6H24Z" f={C.ink2} /><P d="M28 -41H66V-14H28Z" f={BLIND} /><P d="M28 -14H66V2H28Z" f="#fff6d6" /></>}
          {i !== 1 && <g transform={`translate(${i % 2 ? -4 : 4} 6)`}><Bust who={who} mood={mood} /></g>}{i === 1 && <><P d="M-70 -41H70V42H-70Z" f={C.ink} /><circle r="24" cy="-6" fill={C.cel} /><T x={0} y={3} size={26} f="#fff">T</T></>}
          {i === 0 && <><P d="M-70 -41H70V42H-70Z" f="#ffffff" o={0.3} /><P d="M-70 -16H70V-7H-70ZM-70 14H70V18H-70ZM-70 -34H70V-32H-70Z" f="#fff" o={0.75} /></>}
          <P d="M-70 30H-14V42H-70Z" f={C.ink} /><T x={-42} y={39} size={8.500} f="#fff">{{ helene: 'Hélène', theo: 'Théo', karim: 'Karim', solene: 'Solène', meera: 'Meera', priya: 'Priya' }[who as 'theo']}</T>{i === 3 && <g transform="translate(58 33)"><circle r="8" fill={C.coral} /><L d="M-3.500 -3.500L3.500 3.500M0 -4V1" s="#fff" w={1.800} /></g>}
        </svg>); })}
      <P d="M0 270H300V300H0Z" f={C.ink} />{[92, 121, 150, 179].map((x, i) => <g key={x}><circle cx={x} cy="285" r="10.500" fill={C.dusk} />{[<L key="a" d={`M${x} 279V286M${x - 4} 284Q${x} 291 ${x + 4} 284`} s="#fff" w={2} />, <P key="b" d={`M${x - 6} 281H${x + 2}V290H${x - 6}ZM${x + 3} 284L${x + 7} 281V290L${x + 3} 287Z`} f="#fff" />, <P key="c" d={`M${x - 6} 280H${x + 6}V288H${x - 6}ZM${x - 3} 290H${x + 3}V291.500H${x - 3}Z`} f="#fff" />, <L key="d" d={`M${x} 290V280M${x - 4} 284L${x} 280L${x + 4} 284`} s="#fff" w={2} />][i]}</g>)}<P d="M197 276H219V294H197Z" f={C.coral} /><L d="M203 281L213 289M213 281L203 289" s="#fff" w={2} />
    </>
  );
}
export const G6 = { appels: Appels, visio: Visio };
export const PICS6 = { seule: Seule, fige: Fige }, STRIPS6 = { fil: Fil, lettres: Lettres, relais: Relais };
