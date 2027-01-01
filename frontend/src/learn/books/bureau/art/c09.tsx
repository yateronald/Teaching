// 9. La machine à café: November, the fog at the windows, and the warmest corner of the firm.
import { great, niche, plate, scene, strip, type Art } from './frames';
import { Steam } from './hands';
import { HOUR } from './hours';
import { C, mix } from './ink';
import { L, P, T } from './kit';
import type { Stage } from './stage';

const H = HOUR.cafe, IN = 'priyaIn', CUPS = [C.coral, C.lamp, C.cel, C.deep, '#fff'];
const cups = (st: Stage, xs: [number, number][], y: number) => xs.map(([x, z], i) => <g key={x}>{st.g(x, y, z, <><path d="M-5 0H5L6.500 -12H-6.500Z" fill="#fff" /><path d="M-5.500 -4H5.500L6.200 -9H-6.200Z" fill={CUPS[i % 4]} /></>, 1.15)}</g>);
/** The machine: its left foot at `x`; 74 wide, 178 high. `soup`: what it gives. */
export const Machine = ({ st, x, z, k = 1, soup, body = C.coral }: { st: Stage; x: number; z: number; k?: number; soup?: boolean; body?: string }) => {
  const w = 74 * k, hh = 178 * k;
  return <>{st.box(x, z, w, hh, 56, body)}{st.g(x, 0, z, <>
    <P d="M4 -174H70V-120H4Z" f={mix(body, C.ink, 0.3)} /><P d="M7 -171H67V-123H7Z" f={C.lampL} /><path d="M20 -132C20 -142 24 -148 30 -148H42C48 -148 52 -142 52 -132Z" fill={C.woodD} /><path d="M52 -146C61 -148 62 -136 51 -136" fill="none" stroke={C.woodD} strokeWidth="3" /><path d="M30 -152c-4 -5 4 -7 0 -13M41 -152c-4 -5 4 -7 0 -13" fill="none" stroke={C.coral} strokeWidth="2.400" strokeLinecap="round" />
    <P d="M7 -114H40V-62H7Z" f={C.ink} /><P d="M18 -114H29V-106H18Z" f="#b9c3bd" /><P d="M7 -66H40V-62H7Z" f="#b9c3bd" />{soup && <P d="M22 -106H25V-76H22Z" f="#8fae5a" />}<P d="M16 -66H31L33 -80H14Z" f="#fff" /><P d="M14.500 -76H32.500L33 -80H14Z" f={soup ? '#8fae5a' : '#6b3f22'} />
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><circle cx={i % 2 ? 62 : 50} cy={-108 + Math.floor(i / 2) * 13} r="4.600" fill={i === 1 && soup ? '#8fae5a' : '#fff'} /></g>)}<P d="M46 -72H66V-66H46Z" f={C.ink} /><P d="M7 -52H67V-8H7Z" f={mix(body, '#ffffff', 0.18)} /><P d="M7 -52H67V-46H7Z" f={mix(body, C.ink, 0.18)} /><T x={37} y={-22} size={22} f="#fff">Café</T><P d="M0 -4H74V0H0Z" f={C.ink} />
  </>, k)}</>;
};
const fog = (st: Stage, x: number, y: number, w: number, h: number, n = 3) => st.window(x, y, w, h, n, 2, C.ink2, { x: 30, w: 200 });

export const P9 = plate(H, { bulbs: [{ x: 78, y: 262, z: 90, r: 34, f: C.dusk }, { x: 258, y: 262, z: 90, r: 34, f: C.dusk }] }, st => <>
  {fog(st, 176, 118, 150, 150)}{st.sun(176, 118, 150, 150, 3, 0.3, 0.7)}{st.balloon(300, 214, 262, 0.7, 30)}
  <Machine st={st} x={24} z={112} k={1.22} soup />{st.box(124, 200, 210, 84, 50, C.woodD)}{st.plant(296, 210, 6, 84, C.white, 1)}{cups(st, [[150, 214], [170, 220], [192, 212]], 84)}
  {st.who('solene', 'cup', 226, 116, { flip: true, mood: 'smirk', k: 1.08, has: 'cup' })}{st.who('karim', 'cup', 292, 96, { flip: true, mood: 'laugh', k: 1.08, has: 'mug' })}
  {st.who('priya', 'cup', 152, 44, { wear: IN, mood: 'oh', k: 1.14, has: 'cup' })}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
const Soupe = scene(H, { bulbs: [{ x: 120, y: 196, z: 90, r: 28, f: C.dusk }, { x: 400, y: 196, z: 90, r: 28, f: C.dusk }] }, st => <>
  {fog(st, 250, 84, 200, 116)}{st.sun(250, 84, 200, 116, 3, 0.3, 0.7)}<Machine st={st} x={76} z={96} k={1.02} soup />{st.box(168, 176, 330, 84, 36, C.woodD)}{st.plant(462, 184, 6, 84, C.white, 1)}{cups(st, [[206, 184], [226, 190], [246, 184], [420, 186]], 84)}
  {st.who('priya', 'cup', 212, 50, { wear: IN, flip: true, mood: 'oh', has: 'cup' })}{st.who('theo', 'point', 300, 66, { flip: true, mood: 'smile' })}{st.who('solene', 'cup', 392, 54, { flip: true, mood: 'calm', has: 'cup' })}{st.who('karim', 'cup', 462, 72, { flip: true, mood: 'laugh', has: 'mug' })}
</>);
/** Two people, one lunch, a mandarin. */
const Dej = scene({ ...H, back: '#f7e3cb' }, { bulbs: [{ x: 258, y: 188, z: 80, r: 34, f: C.coral }] }, st => <>
  {fog(st, 36, 80, 150, 122, 2)}{st.sun(36, 80, 150, 122, 2, 0.5, 0.8)}{st.box(360, 170, 160, 84, 44, C.woodD)}{st.shelf(384, 190, 112, 60, 1, C.woodD, 5, 24)}{st.plant(500, 180, 6, 84, C.white, 1)}
  {st.table(170, 58, 180, 66, C.woodL, C.woodD)}{st.g(222, 74, 84, <><path d="M-17 -5C-17 2 -9 4 0 4S17 2 17 -5Z" fill="#fff" /><ellipse cy="-5" rx="17" ry="4" fill={C.lamp} /></>)}{st.g(302, 74, 84, <><P d="M-20 -9H20V0H-20Z" f={C.cel} /><P d="M-20 -9H20V-6H-20Z" f="#fff" /><circle cx="28" cy="-6" r="6" fill={C.coral} /></>)}{st.thing('glass', 262, 78, 92)}
  {st.chair(142, 40, 1, C.coral)}{st.who('priya', 'chin', 140, 40, { wear: IN, mood: 'smile' })}{st.chair(380, 40, -1, C.cel)}{st.who('karim', 'ask', 382, 40, { flip: true, mood: 'talk' })}
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
const File9 = strip(H, { day: true }, st => <>
  {fog(st, 250, 78, 230, 96, 4)}<Machine st={st} x={40} z={70} k={0.92} />{(['theo', 'solene', 'echarpe', 'casque', 'bruno'] as const).map((w, i) => <g key={w}>{st.who(w, (['point', 'folded', 'cup', 'speak', 'think'] as const)[i], [170, 268, 400, 474, 620][i], 50, { flip: i !== 2, mood: (['talk', 'stern', 'oh', 'smile', 'calm'] as const)[i], has: i === 2 ? 'cup' : undefined })}</g>)}{st.plant(704, 100, 6, 0, C.coral, 1)}
</>);
/** Two doors: here one may, there one had better not. */
const Sujets = strip(H, { day: true }, st => <>
  {st.flat(376, 0, 4, 196, C.woodD)}{([20, 146, 272] as number[]).map((x, i) => <g key={x}>{st.on(x, 186, <><path d="M0 0H76V46H34L20 60V46H0Z" fill="#fff" />{[<path key="0" d="M22 36H56C64 36 64 25 55 25C54 14 38 13 35 21C26 17 18 26 22 36Z" fill="#aebbb8" />, <g key="1"><circle cx="38" cy="23" r="15" fill={C.lamp} /><path d="M38 13V23L45 28" stroke={C.ink} strokeWidth="3" fill="none" /></g>, <g key="2"><circle cx="38" cy="24" r="15" fill="#8fb04a" /><path d="M28 14L48 34M26 26L38 38M36 11L50 24" stroke="#6b8a35" strokeWidth="2" /></g>][i]}</>, 60)}</g>)}
  {([388, 526, 664] as number[]).map((x, i) => <g key={x}>{st.on(x, 186, <><path d="M0 0H76V46H56V60L42 46H0Z" fill={C.coralL} />{[<T key="0" x={38} y={37} size={36} f={C.ink}>€</T>, <T key="1" x={38} y={33} size={24} f={C.ink}>âge</T>, <g key="2"><P d="M22 18H54V39H22Z" f={C.ink} /><P d="M30 14H46V17H30Z" f="#fff" /><P d="M34 5H46V17H34Z" f="#fff" /></g>][i]}</>, 60)}</g>)}
  {st.who('priya', 'cup', 122, 46, { wear: IN, mood: 'smile', has: 'cup' })}{st.who('solene', 'cup', 250, 46, { flip: true, mood: 'talk', has: 'cup' })}{st.who('theo', 'stand', 496, 46, { mood: 'talk' })}{st.who('bruno', 'folded', 634, 46, { flip: true, mood: 'worry' })}
</>);
const Inviter = strip(H, { day: true }, st => <>
  {fog(st, 40, 80, 170, 94, 3)}{st.who('lin', 'speak', 128, 50, { mood: 'smile' })}{st.who('priya', 'cup', 240, 50, { wear: IN, flip: true, mood: 'smile', has: 'cup' })}{st.round(420, 60, 34, 104, C.woodL)}{cups(st, [[408, 56], [432, 60]], 104)}{st.who('echarpe', 'lean', 356, 60, { mood: 'talk' })}{st.who('casque', 'lean', 486, 60, { flip: true, mood: 'laugh' })}{st.who('odette', 'cup', 640, 150, { flip: true, mood: 'smirk', k: 1.05, has: 'mug' })}{st.box(560, 90, 150, 84, 50, C.woodD)}{st.plant(690, 100, 6, 84, C.white, 0.8)}
</>);
/** Six o'clock: everybody has a way of leaving. */
const Partir = strip({ ...H, back: '#d6c4b8', sky: ['#5b6a7a', '#7d8890', '#a5a9a6'], far: '#59646c', roof: '#525c64', town: '#6d777c' }, { day: true }, st => <>
  {st.window(210, 66, 280, 112, 5, 1, C.ink2, { x: 20, w: 220 })}{st.door(610, C.dusk, '#8d9aa0')}{[60, 92, 124].map((x, i) => <g key={x}>{st.on(x, 160, <><P d="M-1 0H1V8H-1Z" /><path d="M-13 84L-9 12Q0 4 9 12L13 84Z" fill={[C.night, C.coral, C.lamp][i]} /></>)}</g>)}
  {st.who('solene', 'wave', 206, 46, { mood: 'smile' })}{st.who('theo', 'run', 330, 46, { mood: 'laugh', has: 'bag' })}{st.who('karim', 'walk', 450, 46, { mood: 'calm' })}{st.who('priya', 'wave', 560, 46, { wear: 'priya', flip: true, mood: 'smile' })}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N9: Record<string, Art> = {
  'cafe-amorces': niche(H, { day: true }, st => <><Machine st={st} x={20} z={60} k={0.94} />{st.who('priya', 'cup', 150, 46, { wear: IN, mood: 'talk', has: 'cup' })}{st.who('bruno', 'cup', 240, 46, { flip: true, mood: 'smile', has: 'mug' })}</>),
  'cafe-argot': niche(H, { day: true }, st => <>{st.g(170, 0, 60, <><P d="M-70 -46H70V-16H-70Z" f={C.woodD} /><P d="M-70 -46H70V-40H-70Z" f={C.woodL} /><circle cx="-34" cy="-17" r="19" fill={C.ink} /><circle cx="-34" cy="-17" r="12" fill={C.woodL} /><circle cx="34" cy="-17" r="19" fill={C.ink} /><circle cx="34" cy="-17" r="12" fill={C.woodL} /><P d="M68 -40L112 -62L114 -57L70 -33Z" f={C.woodD} /></>)}{st.g(150, 46, 62, <>{[0, 1, 2, 3, 4].map(i => <P key={i} d={`M${-44 + (i % 2) * 7} ${-i * 11}h84v-10h-84Z`} f={[C.coral, '#fff', C.lamp, C.cel, C.coral][i]} />)}</>)}{st.who('lin', 'push', 62, 46, { mood: 'worry' })}</>),
  'cafe-sujets': niche(H, { day: true }, st => <>{st.who('theo', 'speak', 90, 46, { mood: 'talk' })}{st.on(120, 186, <><path d="M0 0H84V48H30L14 62V48H0Z" fill={C.coralL} /><T x={42} y={39} size={40}>€ ?</T></>, 60)}{st.who('solene', 'folded', 240, 46, { flip: true, mood: 'stern' })}</>),
  'cafe-inviter': niche(H, { day: true }, st => <>{st.round(156, 60, 36, 104, C.woodL)}{cups(st, [[146, 56], [170, 60]], 104)}{st.who('casque', 'lean', 90, 60, { mood: 'smile' })}{st.who('echarpe', 'lean', 224, 60, { flip: true, mood: 'oh' })}</>),
  'cafe-refuser': niche(H, { day: true }, st => <>{st.who('karim', 'sorry', 106, 46, { mood: 'smile' })}{st.on(170, 172, <><P d="M0 0H92V84H0Z" f="#fff" /><P d="M0 0H92V20H0Z" f={C.coral} /><P d="M10 30H28V46H10ZM37 30H55V46H37ZM64 30H82V46H64ZM10 56H28V72H10ZM64 56H82V72H64Z" f={C.cream} /><P d="M37 56H55V72H37Z" f={C.lamp} /><path d="M34 52L58 76M58 52L34 76" stroke={C.coralD} strokeWidth="5" /></>)}</>),
  'cafe-partir': niche({ ...H, back: '#d6c4b8' }, { day: true }, st => <>{st.door(196, C.dusk, '#8d9aa0')}{st.who('priya', 'wave', 120, 46, { flip: true, mood: 'smile' })}{st.who('odette', 'wave', 52, 60, { mood: 'smile' })}</>),
  'cafe-ecrire': niche(H, { day: true }, st => <>{st.box(20, 70, 270, 84, 40, C.woodD)}{st.g(96, 84, 74, <><P d="M0 0H70V-62H0Z" f="#fff" /><P d="M0 -62H70V-48H0Z" f={C.coral} /><L d="M10 -36H60M10 -26H52M10 -16H56" s={C.dusk} w={3} /></>)}{cups(st, [[206, 80]], 84)}{st.g(206, 100, 80, <Steam x={0} y={-4} s={1.4} />)}{st.plant(256, 80, 6, 84, C.white, 0.8)}</>),
};

/* ── The canteen, over two pages ──────────────────────────────────────────── */
const plat = (st: Stage, x: number, z: number, f: string) => st.g(x, 74, z, <><ellipse cy="-1" rx="17" ry="4.500" fill="#fff" /><ellipse cy="-2" rx="11" ry="2.800" fill={f} /></>);
const Cantine: Art = great(H, { bulbs: [{ x: 210, y: 268, z: 110, r: 36, f: C.coral }, { x: 420, y: 268, z: 110, r: 36, f: C.dusk }, { x: 640, y: 268, z: 110, r: 36, f: C.coral }] }, st => <>
  {fog(st, 236, 128, 420, 150, 7)}{st.sun(236, 128, 420, 150, 7, 0.3, 0.8)}
  {st.box(20, 190, 70, 176, 56, '#e8efe9')}<L d={st.line([22, 118, 190], [88, 118, 190]) + st.line([82, 130, 190], [82, 160, 190]) + st.line([82, 76, 190], [82, 106, 190])} s="#8b9a97" w={1.6} />{[[30, 156, C.lamp], [48, 146, C.coralL], [32, 106, C.cel1], [54, 98, C.lamp], [40, 78, C.coral]].map(([x, y, f]) => <g key={`${x}${y}`}>{st.on(x as number, y as number, <P d="M0 0H15V14H0Z" f={f as string} />, 189)}</g>)}
  {st.box(92, 196, 132, 88, 50, C.woodD)}{st.box(120, 200, 62, 36, 36, C.ink, 88)}{st.flat(125, 93, 40, 26, C.lampL, 199)}{st.g(200, 88, 206, <><path d="M-14 0V-20Q0 -28 14 -20V0Z" fill={C.coral} /><path d="M14 -16C24 -16 24 -4 14 -4" fill="none" stroke={C.coral} strokeWidth="3" /></>)}{st.who('theo', 'think', 164, 140, { flip: true, mood: 'worry', k: 1.08 })}
  {st.table(222, 118, 320, 60, C.woodL, C.woodD)}{plat(st, 270, 134, C.lamp)}{plat(st, 350, 140, C.coral)}{plat(st, 430, 134, C.cel)}{plat(st, 500, 140, C.lamp)}{st.thing('glass', 310, 80, 136)}{st.thing('glass', 466, 80, 136)}{st.g(392, 74, 150, <P d="M-12 0H12V-6H-12ZM-3 -6H3V-30H-3Z" f={C.deep} />)}
  {st.who('lin', 'ask', 352, 186, { mood: 'laugh', k: 1.05 })}{st.who('awa', 'sit', 424, 186, { mood: 'smile', k: 1.05 })}{st.who('luc', 'speak', 506, 196, { flip: true, mood: 'talk', k: 1.05, half: true })}
  {st.chair(214, 92, 1, C.coral)}{st.who('bruno', 'chin', 212, 92, { mood: 'shut', k: 1.06 })}{st.chair(556, 92, -1, C.cel)}{st.who('karim', 'sit', 558, 92, { flip: true, mood: 'smirk', k: 1.06 })}
  {st.who('solene', 'carry', 92, 70, { mood: 'stern', k: 1.12, has: 'tray' })}{st.who('priya', 'carry', 296, 40, { wear: IN, mood: 'smile', k: 1.14, has: 'tray' })}
  {st.round(660, 74, 40, 76, C.coral)}{st.g(650, 76, 70, <><circle cx="0" cy="-7" r="7" fill="#f28c38" /><path d="M10 0C10 -8 20 -8 22 -2Z" fill="#f28c38" /><path d="M24 0C24 -8 34 -8 36 -2Z" fill="#f28c38" /></>)}{st.chair(600, 50, 1, C.deep)}{st.who('casque', 'sit', 598, 50, { mood: 'smile', k: 1.08 })}{st.chair(726, 50, -1, C.wood)}{st.who('echarpe', 'ask', 728, 50, { flip: true, mood: 'laugh', k: 1.08 })}
  {st.who('odette', 'cup', 706, 176, { flip: true, mood: 'smirk', k: 1.08, has: 'mug' })}{st.plant(612, 250, 7, 126, C.coral, 1)}
</>);

/* ── A week of November in a diary: 300 × 300 ─────────────────────────────── */
export function Semaine() {
  const pen = '#25456b', red = C.coralD, day = (x: number, y: number, w: number, h: number, d: string, n: string, tint = '#fffdf6') => <g key={d}><P d={`M${x} ${y}h${w}v${h}h-${w}Z`} f={tint} /><P d={`M${x} ${y}h${w}v17h-${w}Z`} f={d === 'jeudi' ? C.coral : C.dusk} /><T x={x + 6} y={y + 12.500} size={11.500} at="start" f="#fff">{d}</T><T x={x + w - 6} y={y + 13} size={13} at="end" f="#fff">{n}</T><L d={[0, 1, 2, 3].filter(i => y + 32 + i * 15 < y + h - 4).map(i => `M${x + 6} ${y + 32 + i * 15}h${w - 12}`).join('')} s="#e3dccb" w={0.8} /></g>;
  const h = (x: number, y: number, s: string, f = pen, size = 15) => <T x={x} y={y} size={size} at="start" hand f={f} w={600}>{s}</T>;
  return (
    <>
      <P d="M0 0H300V300H0Z" f="#b9733f" /><L d="M0 40H300M0 92H300M0 150H300M0 208H300M0 262H300M70 0V40M210 40V92M110 92V150M250 150V208M60 208V262M180 262V300" s="#99592c" w={1.2} />
      <P d="M16 14H292V292H16Z" o={0.25} /><P d="M10 8H288V286H10Z" f={C.night} /><P d="M15 12H147V282H15ZM151 12H283V282H151Z" f="#fffdf6" /><P d="M141 12H147V282H141ZM151 12H156V282H151Z" f="#e6dfcf" />
      {day(19, 16, 120, 82, 'lundi', '8')}{day(19, 102, 120, 84, 'mardi', '9')}{day(19, 190, 120, 88, 'mercredi', '10')}{day(159, 16, 120, 82, 'jeudi', '11', '#ffe9dd')}{day(159, 102, 120, 84, 'vendredi', '12')}{day(159, 190, 120, 88, 'sam. et dim.', '13, 14', '#eef4ea')}
      {h(26, 47, 'point avec Karim 10 h')}{h(26, 63, 'relancer M. Vasseur !', red)}{h(26, 82, 'badge : toujours rien', pen, 14)}
      {h(26, 133, 'déj avec Lin 12 h 30')}{h(26, 149, 'sport 19 h')}<path d="M25 145Q45 141 80 146" stroke={red} strokeWidth="2.200" fill="none" />{h(26, 169, '(non. canapé.)', pen, 14)}
      {h(166, 55, 'FÉRIÉ', red, 21)}{h(166, 73, 'rien. rien.')}<g transform="translate(250 86)"><path d="M-22 4C-22 -10 -14 -14 0 -14S22 -10 22 4Z" fill={C.cel1} /><P d="M-26 4H26V8H-26Z" f={C.deep} /><circle cx="-10" cy="-15" r="5" fill="#c98a63" /><path d="M-15 -16C-14 -23 -5 -23 -5 -15Z" fill={C.ink} /></g>
      {h(26, 222, 'réunion 14 h')}{h(26, 238, '(finie à 17 h ??)', red)}{h(26, 258, 'café avec Solène !!')}
      {h(166, 133, 'je pose ma journée')}<path d="M170 170C186 146 236 146 252 170" fill="none" stroke={C.wood} strokeWidth="5" /><path d="M170 170V178M190 158V178M211 153V178M232 158V178M252 170V178" stroke={C.wood} strokeWidth="3" />
      {h(166, 222, 'pot de départ de Bruno ?', pen, 14)}<path d="M165 218Q200 214 268 219" stroke={red} strokeWidth="2.200" fill="none" />{h(166, 243, 'non : son anniversaire !', red, 14)}<g transform="translate(248 270)"><P d="M-15 0H15V-10H-15Z" f={C.coralL} /><P d="M-15 -10H15V-13H-15Z" f="#fff" /><P d="M-1 -13H1V-20H-1Z" f={C.deep} /><circle cy="-22" r="2.400" fill={C.lamp} /></g>
      <path d="M146 0H152V290L149 300L146 290Z" fill={C.coral} />
      <g transform="translate(262 286) rotate(-38)"><P d="M0 -3.500H70V3.500H0Z" f={C.lamp} /><P d="M0 -3.500L-11 0L0 3.500Z" f="#f3dcb5" /><P d="M-7 -1.300L-11 0L-7 1.300Z" f={C.ink} /></g>
    </>
  );
}
export const G9 = { cantine: Cantine, semaine: Semaine };
export const PICS9 = { soupe: Soupe, dej: Dej }, STRIPS9 = { file: File9, sujets: Sujets, inviter: Inviter, partir: Partir };
