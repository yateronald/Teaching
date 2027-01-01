// Chapter 2: Montréal, at five in the evening. Every window is a picture, and somebody in it is
// doing one thing. Two houses, their outside stairs, a corner shop: 600 × 420 over two pages.
import type { ReactNode } from 'react';
import { seeded } from '../../../art/geometry';
import { limb, n1, waver } from '../engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Arm, Bust, Head } from '../people';

const K = NUIT, rnd = seeded(8);
const SKY = Array.from({ length: 24 }, (_, i) => waver(0, 600, 4 + i * 4.2, 9, x => 5.5 * Math.exp(-(((x - 390) / 190) ** 2) - ((i * 4.2 - 34) / 46) ** 2), i % 2 > 0));
/** Snow on something: a soft line above it. */
const snow = (x: number, y: number, w: number, h = 5) => `M${x} ${y}Q${x + w * 0.1} ${y - h} ${x + w * 0.3} ${y - h * 0.8}T${x + w * 0.7} ${y - h}T${x + w} ${y}Z`;
export const FLAKES = Array.from({ length: 70 }, () => [n1(rnd() * 600), n1(rnd() * 330), n1(0.7 + rnd() * 1.3)]);

/** A window: what is inside is cut by its frame. */
const Win = ({ t, x, y, w = 52, h = 62, wall = LUEUR, cross = true, children }: { t: Tone; x: number; y: number; w?: number; h?: number; wall?: string; cross?: boolean; children?: ReactNode }) => (
  <g key={`${x}.${y}`}>
    <path d={`M${x - 5} ${y - 9}H${x + w + 5}V${y - 3}H${x - 5}Z`} fill={BRUME} stroke={K} strokeWidth=".9" /><path d={snow(x - 5, y - 9, w + 10, 4)} fill={PAPIER} stroke={K} strokeWidth=".7" />
    <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`}><path d={`M0 0H${w}V${h}H0Z`} fill={wall} /><path d={`M0 0H${w}V${h}H0Z`} fill={t('o1')} />{children}</svg>
    <path d={`M${x} ${y}H${x + w}V${y + h}H${x}Z`} fill="none" stroke={K} strokeWidth="4.400" /><path d={`M${x} ${y}H${x + w}V${y + h}H${x}Z`} fill="none" stroke={PAPIER} strokeWidth="2.400" />
    {cross && <><path d={`M${x} ${y + h * 0.18}H${x + w}`} stroke={K} strokeWidth="2.600" /><path d={`M${x} ${y + h * 0.18}H${x + w}`} stroke={PAPIER} strokeWidth="1.200" /></>}
    <path d={`M${x - 6} ${y + h + 2}H${x + w + 6}V${y + h + 7}H${x - 6}Z`} fill={BRUME} stroke={K} strokeWidth=".9" /><path d={snow(x - 6, y + h + 2, w + 12, 3.500)} fill={PAPIER} stroke={K} strokeWidth=".7" />
  </g>
);
const Lamp = ({ x, l }: { x: number; l: number }) => <g><path d={`M${x} 0V${l}`} stroke={K} strokeWidth=".9" /><path d={`M${x - 7} ${l + 6}L${x - 3} ${l}H${x + 3}L${x + 7} ${l + 6}Z`} fill={ROUGE} stroke={K} strokeWidth=".8" /></g>;
const p = (t: Tone, a: object) => Head({ t, ink: K, y: 0, x: 0, s: 0.3, skin: PEAU[0], hair: 'short', dye: '#241a26', ...a } as Parameters<typeof Head>[0]);

const Left = (t: Tone) => (
  <g>
    {/* the brick house */}
    <Sh d="M14 62H292V352H14Z" f="#31598a" h={t('n2')} k={K} w={1.300} /><path d="M14 62H34V352H14Z" fill={t('n3')} />
    <Ln d={Array.from({ length: 26 }, (_, i) => `M${n1(40 + ((i * 67) % 240))} ${n1(78 + ((i * 41) % 250))}h9`).join('')} k={AZUR} w={0.8} />
    <Sh d="M8 48H298V62H8Z" f={GREGE} h={t('n2')} k={K} w={1.200} /><Ln d={Array.from({ length: 19 }, (_, i) => `M${18 + i * 15} 62v5h6v-5`).join('')} k={K} w={0.9} /><path d={snow(8, 48, 290, 9)} fill={PAPIER} stroke={K} strokeWidth="1" />
    <Sh d="M120 48V34H190V48Q155 40 120 48Z" f={GREGE} h={t('n2')} k={K} w={1.100} /><path d={snow(118, 34, 74, 6)} fill={PAPIER} stroke={K} strokeWidth=".9" />
    {/* a chimney, and its smoke */}
    <Sh d="M238 46V22H258V46Z" f="#31598a" h={t('n3')} k={K} w={1} /><path d={snow(236, 22, 24, 5)} fill={PAPIER} stroke={K} strokeWidth=".9" /><Ln d="M248 17C240 12 257 7 248 1C241 -4 252 -9 247 -14" k={PAPIER} w={3.600} />

    {/* third floor: she waters her plants */}
    <Win t={t} x={52} y={88}>
      <Lamp x={40} l={8} />
      {Bust({ t, x: 17, y: 36, w: 12, h: 34, cloth: ROUGE, ink: K, skin: PEAU[1], neck: 3.4 })}{p(t, { x: 18, y: 21, s: 0.27, hair: 'bun', skin: PEAU[1], turn: 0.7, eyes: 'down' })}
      <Sh d="M36 62V52H50V62Z" f={OR} h={t('n2')} k={K} w={0.9} /><Ln d="M43 52Q41 42 36 38M43 52Q46 42 50 40M43 52V38" k="#2f7a63" w={2.200} />
      {Arm({ t, pts: [[25, 42, 3.4], [29, 50, 3], [33, 41, 2.4]], cloth: ROUGE, ink: K, skin: PEAU[1], fist: 2.8 })}<Sh d="M31 31H39V38H31ZM39 34L45 31L46 33L39 37Z" f={AZUR} k={K} w={0.8} /><Ln d="M45.500 33l.6 3M44 34l.4 3" k={SAPHIR} w={0.8} />
    </Win>
    {/* he plays the violin */}
    <Win t={t} x={128} y={88}>
      <Sh d="M4 62V20H14V62Z" f={ROUGE} h={t('n2v')} k={K} w={0.8} /><path d="M5 24h8M5 32h8M5 40h8M5 48h8" stroke={K} strokeWidth=".8" />
      {Bust({ t, x: 29, y: 39, w: 12, h: 30, cloth: SAPHIR, ink: K, skin: PEAU[2], neck: 3.4 })}{p(t, { x: 29, y: 24, s: 0.27, hair: 'afro', skin: PEAU[2], turn: -0.5, tilt: -12, eyes: 'shut' })}
      <g transform="translate(20 40) rotate(-24)"><Sh d="M0 -4C-4 -6 -10 -5 -10 0S-4 6 0 4C3 6 8 5 8 0S3 -6 0 -4Z" f={OR} k={K} w={0.9} /><path d="M-10 0H-22" stroke={K} strokeWidth="2" /></g><path d="M6 32L34 46" stroke={PAPIER} strokeWidth="1.800" /><path d="M6 32L34 46" stroke={K} strokeWidth=".7" />
      {Arm({ t, pts: [[39, 45, 3.2], [43, 54, 3], [36, 48, 2.4]], cloth: SAPHIR, ink: K, skin: PEAU[2], fist: 2.7 })}
    </Win>
    {/* nobody but the cat */}
    <Win t={t} x={218} y={88} wall="#e9dcb8">
      <Sh d="M6 0V62H0V0ZM46 0V62H52V0Z" f={OR} h={t('n2v')} k={K} w={0.8} /><Sh d="M36 62V48H28L32 36H40L44 48H36Z" f={PAPIER} k={K} w={0.8} />
      <Sh d="M12 62C10 52 13 45 18 43C15 39 15 33 17 29L20 33H24L27 29C29 33 29 39 26 43C32 46 33 54 31 62Z" f="#1b1520" k={K} w={0.8} /><path d="M19.500 36.500h1.800M23.500 36.500h1.800" stroke={LUEUR} strokeWidth="1.600" /><Ln d="M31 60Q40 60 38 52" k="#1b1520" w={3} />
    </Win>

    {/* second floor: the man who cooks */}
    <Win t={t} x={52} y={186} w={62} h={66}>
      <Lamp x={14} l={6} /><Sh d="M40 14H62V34H40Z" f={AZUR} h={t('n1')} k={K} w={0.8} />
      {Bust({ t, x: 26, y: 38, w: 13, h: 34, cloth: PAPIER, ink: K, skin: PEAU[0], neck: 3.6, tone: 'n1' })}{p(t, { x: 27, y: 22, s: 0.29, hair: 'short', dye: '#8f4a22', beard: 'full', turn: 0.6, mouth: 'o' })}
      <Sh d="M34 66V54H60V66Z" f={ROUGE} h={t('n2')} k={K} w={0.9} /><path d="M33 54H61" stroke={K} strokeWidth="2.200" /><Ln d="M42 50Q39 45 43 41M50 50Q47 44 51 39" k={PAPIER} w={2} />
      {Arm({ t, pts: [[37, 46, 3.4], [44, 52, 3], [42, 40, 2.5]], cloth: PAPIER, ink: K, skin: PEAU[0], fist: 2.8 })}<path d="M42 38L35 30" stroke="#7a4d12" strokeWidth="1.800" />
    </Win>
    {/* the balcony, its door, and the snow shovel */}
    <g>
      <Sh d="M196 178H232V252H196Z" f={ROUGE} h={t('n1')} k={K} w={1.200} /><Sh d="M202 185H226V214H202Z" f={LUEUR} k={K} w={0.9} /><path d="M214 185V214M202 199H226" stroke={K} strokeWidth="1" /><circle cx="228" cy="222" r="1.800" fill={LUEUR} stroke={K} strokeWidth=".6" /><path d="M202 222H226V244H202Z" fill="none" stroke={K} strokeWidth=".9" />
      <circle cx="214" cy="196" r="7.500" fill="none" stroke="#2f7a63" strokeWidth="4" /><path d="M211 203l3 -3l3 3l-1 4h-4z" fill={ROUGE} stroke={K} strokeWidth=".6" />
      <Sh d="M128 252H288V260H128Z" f={BRUME} h={t('n3')} k={K} w={1.100} /><path d={snow(128, 252, 160, 5)} fill={PAPIER} stroke={K} strokeWidth=".8" />
      <Ln d={`M130 226H286M130 230H286${Array.from({ length: 22 }, (_, i) => `M${132 + i * 7.3} 230V252`).join('')}`} k={K} w={1.500} /><path d={snow(129, 226, 158, 3.500)} fill={PAPIER} stroke={K} strokeWidth=".6" />
    </g>
    {/* under the balcony: the street door, and a child at the window */}
    <path d="M120 260H290V352H120Z" fill={K} opacity=".3" />
    <Win t={t} x={228} y={274} w={44} h={52} wall="#f0cf86">
      {Bust({ t, x: 22, y: 38, w: 10, h: 20, cloth: '#2f7a63', ink: K, skin: PEAU[1], neck: 3 })}{p(t, { x: 22, y: 25, s: 0.25, hair: 'curls', dye: '#3a2320', skin: PEAU[1], mouth: 'o' })}{Arm({ t, pts: [[31, 44, 2.6], [35, 40, 2.4], [34, 30, 2]], cloth: '#2f7a63', ink: K, skin: PEAU[1], fist: 2.4 })}
    </Win>
    <Sh d="M132 268H164V352H132Z" f="#1d3f6c" h={t('n2v')} k={K} w={1.200} /><Sh d="M138 276H158V300H138Z" f={LUEUR} k={K} w={0.9} /><circle cx="159" cy="314" r="1.700" fill={LUEUR} />
    {/* the outside stairs: they turn, as in Montréal */}
    <g>
      {Array.from({ length: 13 }, (_, i) => { const u = i / 12, y = 256 + u * 92, x = 126 - 66 * Math.sin(u * 1.75) * (1 - u * 0.16), w = 32 + u * 8; return <g key={i}><Sh d={`M${n1(x - w / 2)} ${n1(y)}H${n1(x + w / 2)}V${n1(y + 3.4)}H${n1(x - w / 2)}Z`} f="#20355a" k={K} w={0.9} /><path d={snow(+n1(x - w / 2), +n1(y), w, 2.200)} fill={PAPIER} /></g>; })}
      <Ln d="M110 257C86 268 44 292 34 318Q30 334 40 350M142 257C130 270 96 292 84 318Q79 334 88 350" k={K} w={3.400} />
      <Ln d="M110 230C84 242 40 264 28 292Q22 312 30 326M142 230C128 242 90 266 78 292Q72 310 78 326" k={K} w={2.200} />
      <Ln d={Array.from({ length: 12 }, (_, i) => { const u = i / 11, x = 109 - 80 * Math.sin(u * 1.57) ** 0.92, y = 231 + 90 * u ** 1.25; return `M${n1(x)} ${n1(y)}V${n1(y + 27)}`; }).join('')} k={K} w={1.100} /><Ln d={Array.from({ length: 12 }, (_, i) => { const u = i / 11, x = 141 - 63 * Math.sin(u * 1.57) ** 0.92, y = 231 + 90 * u ** 1.25; return `M${n1(x)} ${n1(y)}V${n1(y + 27)}`; }).join('')} k={K} w={1.100} />
    </g>
  </g>
);

/** The dog that has found a scarf. Its feet are on 0. */
export const Dog = (t: Tone) => (
  <g>
    <Ln d="M-15 -14C-23 -17 -26 -24 -23 -28" k={K} w={5} /><Ln d="M-15 -14C-23 -17 -26 -24 -23 -28" k="#e8dccb" w={3.200} />
    <Sh d={limb([[-13, -12, 3.4], [-19, -5, 2.4], [-24, 0, 1.900]])} f="#b9a893" k={K} w={0.9} /><Sh d={limb([[9, -10, 3], [14, -4, 2.2], [20, -2, 1.900]])} f="#b9a893" k={K} w={0.9} />
    <Sh d="M-18 -13C-18 -22 -8 -23 2 -22C8 -25 14 -29 16 -34L20 -39L23 -35C28 -35 33 -32 37 -30C39 -28 38 -25 34 -25C30 -24 27 -23 24 -20C20 -12 12 -8 4 -8C-6 -7 -17 -5 -18 -13Z" f="#e8dccb" h={t('k1')} k={K} w={1.100} />
    <Sh d={limb([[-12, -10, 3.8], [-9, -4, 2.6], [-14, 0, 2]])} f="#e8dccb" k={K} w={0.9} /><Sh d={limb([[8, -10, 3.4], [6, -4, 2.4], [10, 0, 2]])} f="#e8dccb" k={K} w={0.9} />
    <path d="M17 -35C12 -36 10 -30 12 -26C15 -26 18 -29 19 -33Z" fill="#7a5a3c" stroke={K} strokeWidth=".9" /><circle cx="26.500" cy="-31" r="1.300" fill={K} /><circle cx="37" cy="-29.500" r="1.700" fill={K} />
    <Sh d="M32 -26C38 -22 40 -14 36 -8C30 0 14 2 2 4C-10 6 -22 4 -34 6L-35 1C-22 -2 -8 0 4 -3C16 -5 28 -7 31 -12C33 -17 32 -21 30 -24Z" f={OR} h={t('c1')} k={K} w={1.100} /><Ln d="M-34 6l-5 1M-35 3.500l-5 -.5M-35 1l-4 -2" k={OR} w={1.600} />
  </g>
);

const Right = (t: Tone) => (
  <g>
    <Sh d="M308 60H592V404H308Z" f="#3f6d8f" h={t('n1')} k={K} w={1.300} />
    <Sh d="M302 46H598V60H302Z" f={GREGE} h={t('n2')} k={K} w={1.200} /><path d={snow(302, 46, 296, 8)} fill={PAPIER} stroke={K} strokeWidth="1" />
    <Ln d="M560 40V6M546 14H574M550 22H570M552 8H568" k={K} w={1.600} />
    {/* they are dancing */}
    <Win t={t} x={330} y={82} w={70} h={62}>
      <Lamp x={60} l={6} />
      {Bust({ t, x: 22, y: 37, w: 10, h: 30, cloth: SAPHIR, ink: K, skin: PEAU[0], neck: 3.2 })}{p(t, { x: 23, y: 22, s: 0.25, hair: 'quiff', dye: '#b9862f', turn: 0.9 })}
      {Bust({ t, x: 45, y: 38, w: 9.500, h: 30, cloth: ROUGE, ink: K, skin: PEAU[2], neck: 3.2 })}{p(t, { x: 44, y: 23, s: 0.25, hair: 'long', dye: '#1b1520', turn: -0.9, skin: PEAU[2] })}
      {Arm({ t, pts: [[53, 44, 2.7], [60, 38, 2.4], [62, 26, 2]], cloth: ROUGE, ink: K, skin: PEAU[2], fist: 2.5 })}{Arm({ t, pts: [[14, 44, 2.8], [24, 52, 2.6], [36, 50, 2.2]], cloth: SAPHIR, ink: K, skin: PEAU[0], fist: 2.5 })}
    </Win>
    {/* she paints the wall */}
    <Win t={t} x={424} y={82} w={60} h={62} wall={PAPIER}>
      <path d="M30 0H60V44Q50 40 44 46T30 42Z" fill={AZUR} stroke={K} strokeWidth=".7" /><path d="M4 62L12 12M20 62L14 12M7 48H18M8.500 36H17M10.500 24H15.500" stroke="#7a4d12" strokeWidth="1.700" />
      {Bust({ t, x: 25, y: 38, w: 10, h: 30, cloth: OR, ink: K, skin: PEAU[0], neck: 3.2 })}{p(t, { x: 25, y: 23, s: 0.26, hair: 'plait', dye: '#8f4a22', turn: 0.8 })}{Arm({ t, pts: [[33, 44, 2.8], [41, 42, 2.5], [43, 32, 2.1]], cloth: OR, ink: K, skin: PEAU[0], fist: 2.5 })}<path d="M43 31V21" stroke={K} strokeWidth="1.500" /><Sh d="M36 14H51V21H36Z" f={SAPHIR} k={K} w={0.8} />
    </Win>
    {/* he reads in his armchair */}
    <Win t={t} x={510} y={82} w={60} h={62}>
      <path d="M50 62V22" stroke={K} strokeWidth="1.200" /><path d="M43 24L47 13H54L58 24Z" fill={PAPIER} stroke={K} strokeWidth=".9" />
      <Sh d="M4 62V28Q4 18 14 18H32Q42 18 42 28V62Z" f="#8a3a2c" h={t('n2')} k={K} w={0.9} />{Bust({ t, x: 23, y: 40, w: 11, h: 26, cloth: BRUME, ink: K, skin: PEAU[0], neck: 3.2, tone: 'n1' })}{p(t, { x: 23, y: 26, s: 0.26, hair: 'bald', dye: '#e8e4da', beard: 'moustache', glasses: true, eyes: 'down' })}
      <Sh d="M10 48L23 51L36 48V60L23 63L10 60Z" f={PAPIER} k={K} w={0.9} /><path d="M23 51V63M13 52l7 1.500M13 55l7 1.500M26 53.500l7 -1.500M26 56.500l7 -1.500" stroke={K} strokeWidth=".6" />
    </Win>
    {/* the corner shop: its awning, its sign */}
    <Sh d="M316 164H584V184H316Z" f={ROUGE} k={K} w={1.200} /><path d="M316 164H584V184H316Z" fill={t('n1')} />
    <Sh d={`M312 184H588L594 207H306Z`} f={PAPIER} k={K} w={1.200} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${n1(312 + i * 27.6)} 184H${n1(312 + (i + 0.5) * 27.6)}L${n1(306 + (i + 0.5) * 28.8)} 207H${n1(306 + i * 28.8)}Z`} fill={ROUGE} stroke={K} strokeWidth=".8" />)}<path d={snow(312, 184, 276, 5)} fill={PAPIER} stroke={K} strokeWidth=".7" />
    <Sh d="M320 207H580V404H320Z" f={LUEUR} h={t('o1')} k={K} w={1.300} />
  </g>
);

/** The street goes down after the lamp: the shop is a little lower. */
const GROUND = 'M-2 327Q60 317 120 325T260 321Q286 319 300 327C324 333 312 394 344 397H602V422H-2Z';
export const Facade = (side: 0 | 1): Drawing => t => (
  <g>
    <path d="M0 0H600V420H0Z" fill="#6f97b8" /><path d="M0 0H600V60H0Z" fill="#8db3cd" /><g fill="none" stroke={K}>{SKY.map((d, i) => <path key={i} d={d} strokeWidth={n1(2.2 - i * 0.05)} />)}</g>
    <circle cx="430" cy="24" r="15" fill={PAPIER} stroke={K} strokeWidth="1.200" /><path d="M430 9A15 15 0 0 1 430 39A19 19 0 0 0 430 9Z" fill={t('n2')} />
    {side ? Right(t) : Left(t)}
    {/* the pavement and the snow */}
    <path d={GROUND} fill={PAPIER} /><path d={GROUND} fill={t('n1')} /><Ln d={GROUND} k={K} w={1.200} /><path d="M0 345Q150 335 300 345C322 349 316 408 350 410H600V421H0Z" fill={K} />
    {/* the street lamp on the fold */}
    <path d="M300 346V132" stroke={K} strokeWidth="6" /><path d="M300 346V132" stroke="#3b5f86" strokeWidth="2.600" /><Sh d="M292 132L288 104H312L308 132Z" f={LUEUR} k={K} w={1.400} /><Sh d="M284 104L300 90L316 104Z" f="#20355a" k={K} w={1.200} /><path d="M291 132L264 334H336L309 132Z" fill={LUEUR} opacity=".2" /><path d={snow(284, 98, 32, 4)} fill={PAPIER} />
    {/* somebody hurries home */}
    <g transform="translate(206 341)">{Dog(t)}</g>
  </g>
);
export const Flakes: Drawing = () => <g fill={PAPIER}>{FLAKES.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>;
