// 5. Cordialement: the open-plan floor in May, a blue sky in every window.
import { Figure } from './figures';
import { great, niche, plate, scene, strip, type Art } from './frames';
import { HOUR, type Hour } from './hours';
import { C, mix, n1 } from './ink';
import { L, P } from './kit';
import { Outside } from './outside';
import type { Stage } from './stage';

const H = HOUR.courriels, IN = 'priyaIn', WARM: Hour = { ...H, back: '#fdf1e4', side: '#f0d9c3' };
/** A sheet of paper that flies. */
export const Plane = ({ x, y, s = 1, r = 0, trail }: { x: number; y: number; s?: number; r?: number; trail?: string }) => <>{trail && <L d={trail} s="#fff" w={1.2} dash="2 4" />}<g className="bu-tug" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><P d="M-16 4L18 -8L-6 10Z" f="#fff" /><P d="M-6 10L18 -8L-2 16Z" f="#c3d9e6" /><P d="M-16 4L18 -8L-4 6Z" f="#eef6fa" /></g></>;
/** A mail on a screen: its three lines. */
const Mail = ({ lines = 3, f = '#fff' }: { lines?: number; f?: string }) => <><P d="M0 0H92V62H0Z" f={f} /><P d="M0 0H92V9H0Z" f={C.coral} /><P d="M7 15H46V18H7Z" f={C.dusk} />{Array.from({ length: lines }, (_, i) => <P key={i} d={`M7 ${26 + i * 8}H${[80, 66, 40][i % 3]}V${29 + i * 8}H7Z`} f={C.cel} />)}<path className="bu-caret" d={`M${lines ? [44, 84, 70][lines % 3] : 7} ${24 + (lines - 1) * 8}h1.600v7h-1.600Z`} fill={C.ink} /></>;
const Big = ({ st, x, y, z, w = 100 }: { st: Stage; x: number; y: number; z: number; w?: number }) => <>{st.box(x + w / 2 - 5, z + 3, 10, 14, 4, C.ink2, y)}{st.box(x + w / 2 - 20, z, 40, 2, 16, C.ink2, y)}{st.box(x - 4, z, w + 8, w * 0.7 + 8, 5, C.ink, y + 12)}{st.g(x, y + 16 + w * 0.68, z, <g transform={`scale(${w / 92})`}><Mail lines={2} /></g>)}</>;

export const P5 = plate(H, { day: true }, st => <>
  {st.window(24, 118, 292, 170, 4, 2, C.ink2, { x: 20, y: 2, w: 200 })}{st.sun(24, 118, 292, 170, 4, 0.7, 1.1)}{st.balloon(246, 236, 262, 0.8, 34)}
  {st.shelf(296, 200, 60, 180, 5, C.woodL, 11)}{st.plant(20, 190, 6, 0, C.coral, 1.7)}
  {st.chair(66, 78, 1, C.coral)}{st.who('priya', 'chin', 64, 78, { wear: IN, mood: 'worry', k: 1.14 })}
  {st.desk(96, 40, 226, C.white, 74, C.cel)}<Big st={st} x={168} y={74} z={66} w={112} />{st.thing('mug', 144, 80, 60, 1.1)}{st.sheets(116, 52, 74, 2)}{st.lamp(300, 70, 74, C.lamp, true, 1.1)}
  {([[30, 30, 0], [62, 18, 30], [196, 16, 10], [250, 24, 60], [104, 6, 20]] as const).map(([x, z, r]) => <g key={x}>{st.g(x, 2, z, <g transform={`rotate(${r})`}><path d="M-11 0L-7 -12L3 -14L12 -7L10 3L-2 7Z" fill="#fff" /><path d="M-7 -12L-2 -4L3 -14M-2 -4L10 3M-2 -4L-11 0" stroke="#a9c3d2" strokeWidth="1.300" fill="none" /></g>, 1.1)}</g>)}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
const Trois = scene(H, { day: true }, st => <>
  {st.window(20, 88, 330, 116, 6, 2, C.ink2, { x: 10, w: 230 })}{st.sun(20, 88, 330, 116, 6, 0.6, 1.1)}{st.clock(398, 170, 9, 30, 17)}{st.shelf(442, 170, 80, 150, 4, C.woodL, 5)}
  {st.chair(86, 76, 1, C.coral)}{st.who('priya', 'type', 84, 76, { wear: IN, mood: 'worry' })}{st.desk(110, 44, 170, C.white, 70, C.cel)}{st.screen(170, 78, 62, '#fff', 74, 3)}{st.lamp(262, 70, 74, C.lamp)}
  {st.who('lin', 'cup', 330, 60, { flip: true, mood: 'smirk', has: 'mug' })}{st.who('solene', 'folded', 420, 66, { flip: true, mood: 'stern' })}{st.plant(500, 60, 5, 0, C.coral, 1.3)}
</>);
const Ding = ({ st, x, y }: { st: Stage; x: number; y: number }) => st.on(x, y, <g className="bu-tug"><path d="M0 0H26V18H12L6 25V18H0Z" fill={C.lamp} /><P d="M4 5L13 11L22 5V14H4Z" f="#fff" /></g>, 60);
/** « Répondre à tous »: sixty telephones ring at once. */
const Tous = scene(WARM, { day: true }, st => <>
  {st.window(120, 92, 260, 110, 5, 2, C.ink2, { x: 40, w: 200 })}{st.sun(120, 92, 260, 110, 5, 0.6, 1)}{st.door(424, C.deep, '#cfe3ee', 80)}{st.who('helene', 'folded', 470, 170, { flip: true, mood: 'stern' })}
  {st.chair(70, 90, 1, C.lamp)}{st.who('theo', 'chin', 68, 90, { mood: 'oh' })}{st.desk(94, 56, 126, C.white, 62, C.lampL)}{st.screen(140, 86, 54, C.coralL)}
  {st.who('priya', 'lean', 238, 50, { wear: IN, flip: true, mood: 'oh' })}{st.who('solene', 'read', 320, 66, { flip: true, mood: 'stern', has: 'phone' })}{st.who('bruno', 'read', 384, 40, { flip: true, mood: 'oh', has: 'phone' })}
  <Ding st={st} x={302} y={196} /><Ding st={st} x={368} y={196} /><Ding st={st} x={152} y={148} /><Ding st={st} x={438} y={206} />
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
/** From one window to another, over the roofs. */
const Vol = strip(H, { day: true, bare: () => <><P d="M0 0H300V86H0Z" f={H.sky[1]} /><svg x="4" y="-6" width="292" height="90" viewBox="0 20 300 92" preserveAspectRatio="xMidYMax slice"><Outside h={H} trees={false} /></svg></> }, st => <>
  {st.box(-20, 20, 170, 190, 100, '#cf8a68')}{st.flat(14, 28, 110, 130, C.ink2, 19)}{st.flat(20, 34, 98, 118, H.back, 18.5)}{st.flat(20, 34, 98, 36, H.dado![0], 18)}{st.who('priya', 'give', 62, 14, { y: 34, wear: IN, mood: 'smile', k: 0.72 })}
  {st.box(618, 20, 170, 190, 100, C.night)}{st.flat(640, 28, 110, 130, C.ink, 19)}{st.flat(646, 34, 98, 118, '#fdf1e4', 18.5)}{st.flat(646, 34, 98, 36, C.wood, 18)}{st.who('vasseur', 'give', 700, 14, { y: 34, flip: true, mood: 'calm', k: 0.72 })}
  <Plane x={156} y={24} s={1.1} r={4} trail="M62 40C92 14 116 16 138 26M176 24C200 26 220 34 238 44" />
</>);
/** The attachment: larger than the message. */
const Joint = strip(H, { day: true }, st => <>
  {st.who('theo', 'carry', 150, 60, { mood: 'worry' })}{st.who('bruno', 'carry', 440, 60, { flip: true, mood: 'calm' })}
  {st.on(196, 142, <><P d="M0 0H190V96H0Z" f="#fff" /><P d="M0 96L74 42L95 56L116 42L190 96Z" f="#eaf3f8" /><P d="M0 0L95 64L190 0Z" f="#a9c9dc" /><P d="M0 0L95 56L190 0Z" f="#f7fbfd" /><P d="M12 78H52V83H12ZM12 87H40V92H12Z" f="#a9c9dc" /><g transform="translate(150 -34)"><path d="M0 14V74a13 13 0 0 0 26 0V8a18 18 0 0 0 -36 0V80" fill="none" stroke={C.coral} strokeWidth="6" strokeLinecap="round" /></g></>, 40)}
  {st.who('priya', 'point', 556, 60, { wear: IN, flip: true, mood: 'oh' })}{st.door(630, C.deep, '#fdf1e4', 70)}{st.plant(46, 80, 5, 0, C.coral, 1.3)}
</>);
/** They smile; look at their shadows. */
const Ombres = strip(WARM, { day: true }, st => {
  const pair = (x: number, who: 'solene' | 'karim' | 'helene', pose: 'stand' | 'give' | 'folded', dark: 'up' | 'speak' | 'point') => <g key={who}><g className="bu-ombre">{st.who(who, dark, x + 70, 150, { k: 1.32 })}</g>{st.who(who, pose, x, 50, { mood: 'smile' })}</g>;
  return <>{pair(110, 'solene', 'give', 'point')}{pair(340, 'karim', 'stand', 'up')}{pair(570, 'helene', 'folded', 'speak')}</>;
});
/** The diary is full, and she says no with a flower. */
const Refus = strip(H, { day: true }, st => <>
  {st.on(250, 178, <><P d="M0 0H230V122H0Z" f="#fff" /><P d="M0 0H230V16H0Z" f={C.coral} /><L d={[46, 92, 138, 184].map(x => `M${x} 16V122`).join('') + 'M0 51H230M0 86H230'} s="#c3d9e6" w={1.6} cap="butt" />{Array.from({ length: 15 }, (_, i) => <P key={i} d={`M${4 + (i % 5) * 46} ${21 + Math.floor(i / 5) * 35}h38v25h-38Z`} f={[C.cel, C.lamp, C.coralL, C.cel1, C.lampL][(i * 7) % 5]} />)}</>)}
  {st.who('lin', 'shrug', 186, 56, { mood: 'smirk' })}{st.who('karim', 'give', 560, 56, { flip: true, mood: 'worry', has: 'lit' })}{st.desk(20, 60, 90, C.white, 60, C.cel)}{st.laptop(46, 70)}{st.plant(680, 70, 5, 0, C.coral, 1.4)}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N5: Record<string, Art> = {
  'courriels-debut': niche(H, { day: true }, st => <>{st.window(150, 80, 130, 90, 3, 2, C.ink2, { x: 60, w: 130 })}{st.who('priya', 'up', 100, 46, { wear: IN, mood: 'smile' })}<Plane x={72} y={20} s={0.7} r={-8} trail="M46 16C54 12 58 16 62 20" /></>),
  'courriels-mail': niche(WARM, { day: true }, st => <>{st.chair(76, 60, 1, C.lamp)}{st.who('theo', 'type', 74, 60, { mood: 'smirk' })}{st.desk(98, 34, 170, C.white, 66, C.lampL)}{st.screen(160, 70, 70, C.coralL)}</>),
  'courriels-thermo': niche({ ...H, back: '#fbd9c4' }, { day: true }, st => <><P d="M58 3H117V75H58Z" f="#cfe3f2" o={0.9} />{st.who('theo', 'wave', 78, 46, { mood: 'smile' })}{st.who('vasseur', 'folded', 236, 46, { flip: true, mood: 'stern' })}<g transform="translate(58 14)"><rect x="-4" y="0" width="8" height="46" rx="4" fill="#fff" stroke={C.ink} strokeWidth="1.400" /><circle cy="50" r="7" fill={C.coral} stroke={C.ink} strokeWidth="1.400" /><P d="M-1.500 18H1.500V48H-1.500Z" f={C.coral} /></g></>),
  'courriels-joindre': niche(H, { day: true }, st => <>{st.who('bruno', 'carry', 116, 46, { mood: 'calm' })}{st.on(152, 136, <><P d="M0 0H74V44H0Z" f="#fff" /><P d="M0 0H74L37 26Z" f="#c3d9e6" /><path d="M58 -8V24a6 6 0 0 0 12 0V-10a8 8 0 0 0 -16 0" fill="none" stroke={C.coral} strokeWidth="3.500" strokeLinecap="round" /></>, 30)}{st.plant(280, 80, 5, 0, C.coral, 1.2)}</>),
  'courriels-codes': niche(WARM, { day: true }, st => <><g className="bu-ombre">{st.who('solene', 'point', 206, 120, { k: 1.25 })}</g>{st.who('solene', 'give', 110, 46, { mood: 'smile' })}</>),
  'courriels-tous': niche(WARM, { day: true }, st => <>{st.desk(120, 40, 160, C.white, 66, C.lampL)}{st.screen(170, 70, 64, C.coralL)}{st.who('theo', 'kneel', 70, 46, { mood: 'oh' })}</>),
  'courriels-ecrire': niche(H, { day: true }, st => <>{st.window(36, 84, 90, 86, 2, 2, C.ink2, { x: 100, w: 90 })}{st.chair(84, 56, 1, C.coral)}{st.who('priya', 'type', 82, 56, { wear: IN, mood: 'calm' })}{st.desk(106, 34, 170, C.white, 66, C.cel)}{st.screen(166, 70, 70, '#fff', 74, 3)}</>),
};

/* ── The open-plan floor, over two pages ──────────────────────────────────── */
const Plateau: Art = great(H, { day: true }, st => {
  const place = (x: number, z: number, who: Parameters<Stage['who']>[0], mood: 'calm' | 'smile' | 'worry' | 'smirk' | 'stern', f: string, panel: string, lamp: string, pose: 'type' | 'chin' | 'note' | 'listen' = 'type', flip = false, wear?: typeof IN) => { const d = flip ? -1 : 1, left = flip ? x - 172 : x + 24; return <>{st.chair(x, z + 34, d, f)}{st.who(who, pose, x - 2 * d, z + 34, { flip, mood, wear })}{st.desk(left, z, 148, C.white, 70, panel)}{st.screen(flip ? left + 30 : left + 62, z + 36, 56, C.cel1, 74, 4)}{st.lamp(flip ? left + 122 : left + 26, z + 30, 74, lamp)}</>; };
  return <>
    {st.window(20, 126, 762, 176, 12, 2, C.ink2, { x: 0, y: 8, w: 300 })}{st.sun(20, 126, 762, 176, 12, 0.5, 1.2)}{st.balloon(566, 250, 262, 0.9, 40)}
    {st.plant(30, 214, 7, 0, C.coral, 1.8)}{st.plant(774, 210, 7, 0, C.lamp, 1.7)}{st.box(330, 190, 150, 84, 30, C.woodL)}{st.shelf(330, 188, 150, 84, 2, C.woodL, 21)}{st.plant(352, 200, 5, 88, C.white, 0.9)}{st.lamp(440, 200, 88, C.coral)}
    {place(76, 140, 'odette', 'smile', C.cel, C.deep, C.lamp)}{place(738, 140, 'helene', 'calm', C.deep, C.ink2, C.coral, 'type', true)}
    {place(300, 128, 'karim', 'worry', C.woodD, C.wood, C.lamp, 'chin')}{place(566, 132, 'lin', 'smirk', C.coral, C.coralL, C.cel, 'type', true)}
    {place(44, 20, 'theo', 'smirk', C.lamp, C.lampL, C.coral)}{place(262, 14, 'priya', 'calm', C.coral, C.cel, C.lamp, 'type', false, IN)}{place(566, 16, 'solene', 'stern', C.deep, C.coralL, C.deep, 'type', true)}{place(776, 22, 'bruno', 'calm', C.wood, C.woodL, C.lamp, 'note', true)}
    <Plane x={196} y={44} s={1} r={6} trail="M84 82C120 46 150 40 176 46" /><Plane x={452} y={58} s={0.8} r={-10} trail="M380 88C400 66 416 60 434 60" />
  </>;
});
/** The higher, the more polite; the higher, the colder. 300 × 300. */
export function Thermo() {
  const sky = ['#3f6ea6', '#6d9fcb', '#a9d2ea', '#e4efe9', '#fbe3b4', '#f8c08a'], X = (i: number) => 66 + i * 40, Y = (i: number) => 292 - i * 32;
  const on = [['theo', 'wave', 'smile'], ['lin', 'cup', 'smile'], ['priya', 'speak', 'talk'], ['odette', 'stand', 'calm'], ['helene', 'folded', 'calm'], ['vasseur', 'folded', 'stern']] as const;
  return (
    <>
      {sky.map((f, i) => <P key={f} d={`M0 ${i * 50}H300V300H0Z`} f={f} />)}
      <P d={Array.from({ length: 46 }, (_, i) => { const x = (i * 97 + (i % 7) * 31) % 300, y = (i * i * 13 + i * 7) % 132; return `M${n1(x)} ${n1(y)}a1.600 1.600 0 1 0 .1 0Z`; }).join('')} f="#fff" o={0.9} />
      {/* the stairs, warm at the bottom, under snow at the top */}
      {on.map((_, i) => <g key={i}><P d={`M${X(i)} ${Y(i) - 4}H${i === 5 ? 310 : X(i) + 41}V310H${X(i)}Z`} f={mix('#d98a55', '#7e9fc4', i / 5)} /><P d={`M${X(i) - 2} ${Y(i) - 4}H${i === 5 ? 310 : X(i) + 41}V${Y(i) + 1}H${X(i) - 2}Z`} f={mix('#f3c08a', '#f4f9fd', i / 5)} /></g>)}
      <P d={`M${X(4) - 3} ${Y(4) - 4}q8 -7 18 -4t24 -1V${Y(4) + 3}q-4 8 -7 0t-8 1t-8 -1t-8 2t-11 -1ZM${X(5) - 3} ${Y(5) - 4}q9 -9 20 -5t30 -2V${Y(5) + 3}q-5 11 -8 0t-9 2t-9 -1t-9 3t-13 -2Z`} f="#fff" />
      <P d="M0 292H300V300H0Z" f="#b96a3c" />
      {on.map(([who, pose, mood], i) => <Figure key={who} who={who} pose={pose} mood={mood} x={X(i) + (i === 5 ? 24 : 21)} y={Y(i) - 3} s={0.4} wear={who === 'priya' ? IN : undefined} flip={i > 3} />)}
      {/* the thermometer */}
      <rect x="16" y="22" width="26" height="236" rx="13" fill="#fff" stroke={C.ink} strokeWidth="4" /><circle cx="29" cy="262" r="24" fill={C.coral} stroke={C.ink} strokeWidth="4" /><P d="M25 62H33V256H25Z" f={C.coral} /><circle cx="22" cy="254" r="6" fill="#fff" opacity=".45" />
      <L d={Array.from({ length: 13 }, (_, i) => `M${i % 2 ? 37 : 34} ${44 + i * 15}H42`).join('')} w={2} cap="butt" />
    </>
  );
}
export const G5 = { plateau: Plateau, thermo: Thermo };
export const PICS5 = { trois: Trois, tous: Tous }, STRIPS5 = { vol: Vol, joint: Joint, ombres: Ombres, refus5: Refus };
