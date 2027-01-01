// Pictures to look at before the voice starts. In each of them, somebody is doing one thing. 300 × 190.
import { curls, limb, n1, waver } from './engrave';
import { seeded } from '../../art/geometry';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing } from './kit';
import { Arm, Bust, Head, Leg } from './people';

const K = NUIT, VERT = '#2f7a63', spoke = (r: number, n: number) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI; return `M${n1(-r * Math.cos(a))} ${n1(-r * Math.sin(a))}L${n1(r * Math.cos(a))} ${n1(r * Math.sin(a))}`; }).join('');
const Wheel = ({ x, y, r }: { x: number; y: number; r: number }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="none" stroke={K} strokeWidth="5" /><circle r={r - 3.4} fill="none" stroke={BRUME} strokeWidth="1.300" /><path d={spoke(r - 4, 9)} stroke={K} strokeWidth=".7" /><circle r="3" fill={OR} stroke={K} /></g>;

/** In front of the garage: the bicycle is upside down, he has a spanner. */
export const velo: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#b7d0df" /><g fill="none" stroke={SAPHIR} strokeWidth="1.100">{Array.from({ length: 9 }, (_, i) => <path key={i} d={waver(0, 300, 4 + i * 5, 8, x => 3.4 * Math.exp(-(((x - 250) / 70) ** 2)))} />)}</g>
    <Sh d="M0 22L74 4L148 22V136H0Z" f={ROUGE} h={t('n1')} k={K} w={1.200} /><Sh d="M-4 24L74 4L152 24V17L74 -4L-4 17Z" f={K} />
    <Sh d="M14 44H132V136H14Z" f={PAPIER} h={t('n2')} k={K} w={1.200} /><Ln d="M14 62H132M14 80H132M14 98H132M14 116H132" k={K} w={1.200} /><path d="M20 48H126V58H20Z" fill={AZUR} stroke={K} strokeWidth=".9" /><Ln d="M46 48V58M73 48V58M100 48V58" k={K} w={0.9} />
    <Ln d="M168 136C172 104 170 74 176 34M174 78Q190 60 202 52M173 92Q160 74 154 70" k="#5c3a24" w={5} /><Sh d="M150 60C134 52 142 28 158 28C160 10 190 4 200 20C222 14 232 40 216 52C214 66 192 66 186 58C178 70 156 72 150 60Z" f={OR} h={t('c2')} k={K} w={1.100} /><Ln d={curls((x, y) => ((x - 182) / 34) ** 2 + ((y - 38) / 24) ** 2 < 1, [146, 12, 220, 64], 22, 5, seeded(4))} k={LUEUR} w={0.9} />
    <path d="M0 134H300V190H0Z" fill={GREGE} /><path d="M0 134H300V190H0Z" fill={t('n1')} /><Ln d="M0 134H300" k={K} w={1.200} /><g fill={OR} stroke={K} strokeWidth=".6">{[[24, 176], [66, 184], [204, 182], [282, 172], [250, 186], [132, 180]].map(([x, y]) => <path key={x} d={`M${x} ${y}q5 -5 9 0q-4 5 -9 0z`} />)}</g>
    {/* the bicycle, on its saddle */}
    <path d="M52 164Q110 172 190 164V168H52Z" fill={K} opacity=".25" />
    <Wheel x={74} y={104} r={29} /><Wheel x={158} y={104} r={29} />
    <Ln d="M74 104L100 146L142 148L158 104M100 146L112 116L142 148M112 116L74 104M112 116H150" k={K} w={6} /><Ln d="M74 104L100 146L142 148L158 104M100 146L112 116L142 148M112 116L74 104M112 116H150" k={SAPHIR} w={3.400} />
    <Sh d="M84 158H112Q114 164 108 164H88Q82 164 84 158Z" f={K} /><Ln d="M99 146L98 158M142 148L146 160M136 164Q146 156 158 163" k={K} w={3} /><circle cx="112" cy="116" r="7" fill={OR} stroke={K} strokeWidth="1.300" /><path d="M112 116L104 126M101 128h7" stroke={K} strokeWidth="2.400" />
    {/* the man, on one knee */}
    <Leg t={t} pts={[[238, 142, 11], [206, 146, 9], [204, 172, 6]]} cloth="#20355a" ink={K} h="n2" to={-1} />
    <Sh d="M222 90C236 74 262 76 270 94C278 114 276 140 268 156H226C222 136 216 112 222 90Z" f={OR} h={t('n2')} k={K} w={1.200} /><path d="M252 78C268 84 276 104 274 130C273 142 270 150 268 156H252C260 132 262 100 252 78Z" fill={t('n2')} />
    <Leg t={t} pts={[[256, 150, 12], [240, 172, 9], [268, 178, 6]]} cloth="#2a4a7d" ink={K} h="n1" />
    <Sh d="M228 82L236 72L250 78L244 92Z" f={PEAU[0]} k={K} w={0.9} />{Head({ t, x: 224, y: 60, s: 0.52, skin: PEAU[0], ink: K, hair: 'cap', dye: '#6b3d1f', hat: SAPHIR, turn: -0.9, tilt: -8, eyes: 'down', beard: 'full', mouth: 'flat' })}
    {Arm({ t, pts: [[238, 98, 8], [214, 124, 7], [182, 112, 5]], cloth: OR, ink: K, skin: PEAU[0], h: 'n1', fist: 6.4 })}
    <g transform="translate(172 108) rotate(20)"><path d="M10 -2.400H-10L-15 -7C-19 -6 -21 -2 -20 0L-15 0V3L-20 4C-19 8 -14 9 -10 5H10Z" fill={BRUME} stroke={K} strokeWidth="1.100" /></g>
    <Sh d="M20 166H60V182H20Z" f={ROUGE} h={t('n2')} k={K} w={1.100} /><Ln d="M28 166V160H52V166M20 172H60" k={K} w={1.800} />
  </g>
);

/** At the market: she looks at an apple. */
const APPLE = (x: number, y: number, i: number) => <g key={`${x}.${y}`}><circle cx={x} cy={y} r="6" fill={i % 3 ? ROUGE : '#d9b23c'} stroke={K} strokeWidth=".9" /><path d={`M${x} ${y - 5}l1.500 -3`} stroke={K} strokeWidth="1.100" /><path d={`M${x - 3.4} ${y - 1.5}q1 -2.200 3 -2.500`} stroke={PAPIER} strokeWidth="1" fill="none" /></g>;
export const marche: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#cddbe3" /><path d="M0 0H300V190H0Z" fill={t('a1')} />
    <Sh d="M196 34H300V130H196Z" f="#5d86a8" h={t('n1')} k={K} w={1} />{[210, 244, 278].map(x => <path key={x} d={`M${x} 48h16v24h-16zM${x} 84h16v24h-16z`} fill={LUEUR} stroke={K} strokeWidth=".9" />)}<Sh d="M190 34L248 12L306 34Z" f="#31598a" h={t('n2')} k={K} w={1} />
    <Ln d="M14 34V176M186 34V120" k={K} w={6} /><Ln d="M14 34V176M186 34V120" k="#b98a4e" w={3.400} />
    <Sh d="M4 8H196L206 40H-6Z" f={PAPIER} k={K} w={1.200} />{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${4 + i * 38.4} 8h19.200l${(i - 2) * 1.6 + 1} 32h-21.200z`} fill={VERT} stroke={K} strokeWidth=".8" />)}<path d={`M-6 40${Array.from({ length: 11 }, () => 'q9.600 12 19.270 0').join('')}Z`} fill={PAPIER} stroke={K} strokeWidth="1" />
    {/* the seller, his scales */}
    {Bust({ t, x: 66, y: 86, w: 25, h: 60, cloth: SAPHIR, ink: K, skin: PEAU[2], tone: 'n1', neck: 7, collar: <><path d="M-13 14H13V60H-13Z" fill={PAPIER} stroke={K} strokeWidth="1" /><Ln d="M-13 14L-8 0M13 14L8 0" k={K} w={1.200} /></> })}{Head({ t, x: 66, y: 64, s: 0.42, skin: PEAU[2], ink: K, hair: 'beanie', dye: '#241a26', hat: OR, turn: 0.8, mouth: 'talk' })}
    {Arm({ t, pts: [[88, 98, 6.5], [102, 112, 6], [118, 100, 4.6]], cloth: SAPHIR, ink: K, skin: PEAU[2], fist: 5.4 })}
    <g><path d="M132 46V66" stroke={K} strokeWidth="1.600" /><circle cx="132" cy="74" r="11" fill={PAPIER} stroke={K} strokeWidth="1.500" /><path d="M132 74L139 69" stroke={ROUGE} strokeWidth="1.600" /><path d="M124 85L118 98H146L140 85" fill="none" stroke={K} strokeWidth="1.200" /><path d="M114 98H150Q148 108 132 108T114 98Z" fill={BRUME} stroke={K} strokeWidth="1.200" />{APPLE(126, 95, 1)}{APPLE(138, 95, 1)}</g>
    {/* the stall */}
    <Sh d="M0 126H196V190H0Z" f="#8a5a2e" h={t('n2')} k={K} w={1.200} />{[0, 1, 2].map(i => <Sh key={i} d={`M${6 + i * 62} 128H${64 + i * 62}L${68 + i * 62} 160H${2 + i * 62}Z`} f="#c99b5a" h={t('n1')} k={K} w={1.100} />)}
    {[0, 1, 2, 3, 4].map(i => APPLE(76 + i * 11, 132, i + 1))}{[0, 1, 2, 3].map(i => APPLE(82 + i * 11, 124, i))}{[0, 1, 2, 3].map(i => <Sh key={i} d={`M${10 + i * 13} 134q-3 -14 6 -15q9 1 6 15z`} f={VERT} h={t('n2v')} k={K} w={0.9} />)}{[0, 1, 2, 3].map(i => <Sh key={i} d={`M${134 + i * 13} 136l3 -20q4 -4 7 0l3 20z`} f="#d9772f" h={t('n1')} k={K} w={0.9} />)}
    <Sh d="M84 142H112V158H84Z" f={PAPIER} k={K} w={0.9} /><path d="M89 147H107M89 152H102" stroke={K} strokeWidth="1.300" />
    {/* the customer */}
    {Bust({ t, x: 240, y: 98, w: 32, h: 96, cloth: ROUGE, ink: K, skin: PEAU[1], tone: 'n1', neck: 8.5 })}<path d="M272 122L275 194H252C258 170 258 130 246 102C262 106 270 112 272 122Z" fill={t('n2')} />
    {Head({ t, x: 238, y: 68, s: 0.62, skin: PEAU[1], ink: K, hair: 'bob', dye: '#241a26', turn: -0.9, tilt: -5, eyes: 'down', ring: OR })}
    {Arm({ t, pts: [[262, 122, 9], [262, 164, 8], [236, 168, 6]], cloth: ROUGE, ink: K, skin: PEAU[1], h: 'n2', fist: 6 })}<Sh d="M198 168H250L244 196H204Z" f="#c99b5a" h={t('n2u')} k={K} w={1.200} /><Ln d="M202 168Q224 128 246 168" k={K} w={3.600} /><Ln d="M202 168Q224 128 246 168" k="#c99b5a" w={1.700} />
    {Arm({ t, pts: [[212, 122, 9], [196, 142, 8], [192, 112, 5.6]], cloth: ROUGE, ink: K, skin: PEAU[1], h: 'n1', fist: 6.4 })}<g transform="translate(191 92) scale(1.350)">{APPLE(0, 0, 1)}</g><Ln d="M184 99Q188 103 193 101" k={K} w={1} />
  </g>
);

/** The bus leaves; he runs. */
export const bus: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#9dbdd3" /><path d="M0 0H300V190H0Z" fill={t('s1')} />
    <Sh d="M-4 20H40V130H-4ZM40 44H92V130H40ZM150 8H202V130H150ZM202 34H252V130H202ZM252 16H304V130H252Z" f="#4c7599" h={t('n2')} k={K} w={1} /><g fill={LUEUR} stroke={K} strokeWidth=".7">{[[6, 32], [22, 32], [6, 56], [50, 56], [70, 56], [160, 20], [180, 20], [262, 30], [280, 30], [262, 54], [212, 46], [232, 46]].map(([x, y]) => <path key={`${x}.${y}`} d={`M${x} ${y}h9v13h-9z`} />)}</g>
    <path d="M0 128H300V190H0Z" fill="#c9d4db" /><path d="M0 128H300V190H0Z" fill={t('n1')} /><Ln d="M0 128H300M0 176H300" k={K} w={1.200} /><path d="M10 184h40M80 184h40M150 184h40M220 184h40" stroke={PAPIER} strokeWidth="3" />
    {/* the bus, towards the right */}
    <Sh d="M132 42Q132 34 142 34H306V152H132Z" f={SAPHIR} h={t('n1')} k={K} w={1.500} /><path d="M132 100H306V122H132Z" fill={PAPIER} stroke={K} strokeWidth="1" />
    <Sh d="M144 48H176V92H144Z" f={LUEUR} k={K} w={1.200} /><Sh d="M184 48H222V92H184ZM228 48H266V92H228ZM272 48H306V92H272Z" f="#e9f1f4" h={t('a2')} k={K} w={1.200} />
    <svg x="184" y="48" width="38" height="44" viewBox="0 0 38 44">{Head({ t, x: 20, y: 26, s: 0.3, skin: PEAU[0], ink: K, hair: 'long', dye: '#b9862f', turn: -1 })}<path d="M4 50Q20 32 36 50Z" fill={VERT} stroke={K} /></svg><svg x="228" y="48" width="38" height="44" viewBox="0 0 38 44">{Head({ t, x: 18, y: 26, s: 0.3, skin: PEAU[2], ink: K, hair: 'cap', dye: '#241a26', hat: ROUGE, turn: 0.8, eyes: 'down' })}<path d="M2 50Q18 32 34 50Z" fill={BRUME} stroke={K} /></svg>
    <path d="M147 51H173V62H147Z" fill={K} /><path d="M152 53.500h4v6h-4zM160 53.500h4v6h-4z" fill={LUEUR} /><path d="M160 62V92" stroke={K} strokeWidth="1" /><path d="M134 106h6v9h-6z" fill={ROUGE} stroke={K} strokeWidth=".9" />
    {[172, 268].map(x => <g key={x}><circle cx={x} cy="152" r="17" fill={K} /><circle cx={x} cy="152" r="8.500" fill={GREGE} stroke={PAPIER} strokeWidth="1.200" /></g>)}
    <g fill={PAPIER} stroke={K} strokeWidth="1"><path d="M130 150Q118 146 116 154Q104 152 106 162Q114 168 122 162Q132 164 130 150Z" /></g>
    {/* the stop, far behind him */}
    <path d="M14 146V60" stroke={K} strokeWidth="3.400" /><Sh d="M2 60H27V86H2Z" f={PAPIER} k={K} w={1.200} /><path d="M7 66H22V75H7Z" fill={SAPHIR} /><path d="M9 80H20" stroke={K} strokeWidth="1.500" />
    {/* the man who runs */}
    <path d="M44 176Q74 184 112 176V180H44Z" fill={K} opacity=".3" />
    <Leg t={t} pts={[[68, 122, 8], [54, 142, 6.4], [32, 148, 4.6]]} cloth="#20355a" ink={K} to={-1} />
    {Arm({ t, pts: [[64, 82, 6.5], [46, 96, 6], [38, 82, 4.6]], cloth: '#7c3a2c', ink: K, skin: PEAU[0], fist: 5.2 })}
    <Sh d="M60 74C72 68 84 70 88 78C90 94 86 110 88 126L70 130C58 134 44 134 34 128C48 118 54 96 60 74Z" f={ROUGE} h={t('n2')} k={K} w={1.200} />
    <Leg t={t} pts={[[78, 122, 8.4], [100, 132, 7], [100, 160, 4.8]]} cloth="#2a4a7d" ink={K} h="n1" />
    {Arm({ t, pts: [[78, 82, 7], [96, 98, 6], [114, 86, 4.8]], cloth: ROUGE, ink: K, skin: PEAU[0], h: 'n1', fist: 5.6 })}
    <Sh d="M72 60H84V74Q78 78 71 74Z" f={PEAU[0]} k={K} w={0.8} />{Head({ t, x: 80, y: 46, s: 0.5, skin: PEAU[0], ink: K, hair: 'quiff', dye: '#8f4a22', turn: 1, tilt: 8, mouth: 'o', glasses: true })}
    <Ln d="M22 70H36M16 96H32M24 114H36" k={K} w={1.700} />
    <g transform="translate(37 84) rotate(16)"><Sh d="M-14 2H10V20H-14Z" f="#8a5a2e" h={t('n2')} k={K} w={1.100} /><Ln d="M-7 2V-3H3V2" k={K} w={1.700} /></g>
  </g>
);

/** At work: she shows him a graph. */
export const bureau: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#d6e1e8" /><path d="M0 0H300V190H0Z" fill={t('a1')} />
    <Sh d="M0 8H92V104H0Z" f="#8db3cd" k={K} w={1.200} /><path d="M0 60L18 44V60L34 34V60L50 50V104H0ZM56 104V40H74V104ZM74 104V62H92V104Z" fill="#4c7599" stroke={K} strokeWidth=".9" /><path d="M0 60L18 44V60L34 34V60L50 50V104H0ZM56 104V40H74V104ZM74 104V62H92V104Z" fill={t('n2')} /><Ln d="M46 8V104M0 104H92" k={PAPIER} w={3} /><Ln d="M47.500 8V104" k={K} w={0.9} />
    <Sh d="M250 14H292V60H250Z" f={PAPIER} k={K} w={1.100} /><path d="M256 22H286M256 28H280M256 34H286M256 40H274" stroke={K} strokeWidth="1.100" /><circle cx="271" cy="14" r="2.400" fill={ROUGE} stroke={K} strokeWidth=".7" />
    {/* the screen */}
    <Sh d="M126 132H166L170 150H122Z" f={GREGE} h={t('n2')} k={K} w={1.100} /><Sh d="M88 46H204V134H88Z" f={K} /><path d="M94 52H198V127H94Z" fill={PAPIER} /><path d="M104 116V62M104 116H190" stroke={K} strokeWidth="1.400" fill="none" />{[[110, 22], [124, 30], [138, 26], [152, 42], [166, 50]].map(([x, h], i) => <Sh key={x} d={`M${x} 116V${116 - h}H${x + 9}V116Z`} f={i === 4 ? ROUGE : AZUR} h={t('n1')} k={K} w={0.8} />)}<Ln d="M112 88L128 78L142 82L156 68L176 58" k={OR} w={2.200} />
    {/* the two of them */}
    {Bust({ t, x: 48, y: 104, w: 33, h: 90, cloth: OR, ink: K, skin: PEAU[2], tone: 'n1', neck: 9 })}{Head({ t, x: 50, y: 72, s: 0.66, skin: PEAU[2], ink: K, hair: 'bun', dye: '#1b1520', turn: 0.8, mouth: 'talk', ring: LUEUR })}
    {Bust({ t, x: 248, y: 112, w: 34, h: 84, cloth: SAPHIR, ink: K, skin: PEAU[0], tone: 'n2', neck: 9, collar: <path d="M-10 -2L0 14L10 -2L4 20L0 14L-4 20Z" fill={PAPIER} stroke={K} strokeWidth=".9" /> })}{Head({ t, x: 246, y: 80, s: 0.66, skin: PEAU[0], ink: K, hair: 'short', dye: '#8d8d92', turn: -0.9, glasses: true, mouth: 'smile' })}
    <Sh d="M0 150H300V160H0Z" f="#b98a4e" h={t('n1')} k={K} w={1.200} /><Sh d="M0 160H300V190H0Z" f="#6f4a26" h={t('n3')} k={K} w={1} />
    {Arm({ t, pts: [[72, 130, 9], [100, 140, 8], [128, 108, 5.6]], cloth: OR, ink: K, skin: PEAU[2], h: 'n1', fist: 6 })}<Sh d={limb([[132, 101, 2.6], [139, 95, 2.4], [146, 89, 1.900]])} f={PEAU[2]} k={K} w={0.9} />
    {Arm({ t, pts: [[222, 138, 9], [206, 156, 8], [190, 146, 5.6]], cloth: SAPHIR, ink: K, skin: PEAU[0], h: 'n1', fist: 6 })}<path d="M170 152L206 148L208 152L172 157Z" fill={PAPIER} stroke={K} strokeWidth=".9" /><path d="M186 146l-6 6" stroke={ROUGE} strokeWidth="2.200" />
    <Sh d="M94 140H108V152H94Z" f={ROUGE} k={K} w={1} /><path d="M108 143q6 0 5 4q-1 3 -5 3" fill="none" stroke={K} strokeWidth="1.500" /><Ln d="M98 136q-2 -4 1 -7M104 136q-2 -4 1 -7" k={PAPIER} w={1.700} />
  </g>
);
