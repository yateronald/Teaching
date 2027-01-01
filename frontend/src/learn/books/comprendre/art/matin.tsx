// Chapter 14: the morning itself, in four pictures (150 × 84), and the ice at the foot of the programme.
import { Behind } from './back';
import { n1 } from './engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from './kit';
import { Arm, Bust, Head } from './people';
import { Walker } from './walkers';

const K = NUIT, VERT = '#2f7a63';
/** The same clock in the four pictures. */
const Clock = ({ t, x, y, h, m, r = 9 }: { t: Tone; x: number; y: number; h: number; m: number; r?: number }) => <g transform={`translate(${x} ${y}) scale(${n1(r / 9)})`}><circle r="10.500" fill={K} /><circle r="8.500" fill="#fffdf6" stroke={OR} strokeWidth="1.600" /><path d="M0 -8.500A8.500 8.500 0 0 1 0 8.500Z" fill={t('c1')} opacity=".5" /><Ln d="M0 -6.500v1.200M0 6.500v-1.200M-6.500 0h1.200M6.500 0h-1.200" k={K} w={1} /><g stroke={K} strokeLinecap="round"><path d="M0 0V-5.600" strokeWidth="1.300" transform={`rotate(${m * 6})`} /><path d="M0 0V-3.600" strokeWidth="1.900" transform={`rotate(${h * 30 + m / 2})`} /></g></g>;
const dejeuner: Drawing = t => (
  <g>
    <path d="M0 0H150V84H0Z" fill="#e9cf97" /><path d="M0 0H150V84H0Z" fill={t('o1')} />
    <Sh d="M84 2H144V52H84Z" f={PAPIER} k={K} w={1.200} /><path d="M88 6H140V48H88Z" fill="#f2b48a" /><path d="M88 6H140V24H88Z" fill={AZUR} /><path d="M88 6H140V48H88Z" fill={t('a1')} /><circle cx="112" cy="38" r="8" fill={LUEUR} /><path d="M88 48V38L96 31L104 38V34L113 41V48ZM118 48V34H130V40H140V48Z" fill={SAPHIR} stroke={K} strokeWidth=".8" /><path d="M114 6V48M88 27H140" stroke={PAPIER} strokeWidth="2.600" /><path d="M114 6V48M88 27H140" stroke={K} strokeWidth=".7" />
    <Clock t={t} x={18} y={16} h={7} m={0} />
    {Bust({ t, x: 56, y: 52, w: 25, h: 40, cloth: ROUGE, ink: K, skin: PEAU[1], tone: 'k2', neck: 7 })}{Head({ t, x: 57, y: 29, s: 0.5, skin: PEAU[1], ink: K, hair: 'curls', dye: '#241a26', turn: 0.4, mouth: 'smile', eyes: 'down' })}
    <Arm t={t} pts={[[78, 62, 5.5], [88, 74, 5], [78, 60, 4]]} cloth={ROUGE} ink={K} skin={PEAU[1]} h="k2" fist={4.300} /><Sh d="M66 47H80V54C80 60 66 60 66 54Z" f={PAPIER} h={t('a1')} k={K} w={1.100} /><path d="M66 49C61 48 61 56 67 55" fill="none" stroke={K} strokeWidth="1.500" /><path d="M70 43q-3 -3 0 -6t0 -6M76 43q-3 -3 0 -6" fill="none" stroke={PAPIER} strokeWidth="1.700" strokeLinecap="round" />
    <path d="M0 74H150V84H0Z" fill="#a87038" /><path d="M0 74H150V84H0Z" fill={t('k2')} /><path d="M0 74H150" stroke={K} strokeWidth="1.200" />
    <Sh d="M98 72H134L130 77H102Z" f={BRUME} k={K} w={1.100} /><Sh d="M100 72C98 64 104 63 110 64S118 66 116 72ZM114 71C113 63 120 62 126 63S133 66 131 72Z" f="#e0a95c" h={t('k2')} k={K} w={1.100} /><path d="M103 67q3 -2 9 0M118 66q4 -2 9 0" stroke="#fff3cf" strokeWidth="2.200" fill="none" strokeLinecap="round" /><Sh d="M12 75C10 62 14 60 22 60S34 62 32 75Z" f={ROUGE} h={t('c2')} k={K} w={1.100} /><path d="M13 56H31V61H13Z" fill={OR} stroke={K} strokeWidth="1" />
  </g>
);
const tramway: Drawing = t => (
  <g>
    <path d="M0 0H150V84H0Z" fill="#9fb9ca" /><path d="M0 0H150V84H0Z" fill={t('a1')} /><Sh d="M0 62V20L12 10L24 20V12H42V62ZM108 62V16L122 4L136 16V24H150V62Z" f="#6d8ba3" h={t('n1')} k={K} w={1} /><path d="M0 20L12 10L24 20M24 12H42M108 16L122 4L136 16M136 24H150" stroke={PAPIER} strokeWidth="2.600" fill="none" /><path d="M7 28h5v6h-5zM29 22h6v7h-6zM118 24h6v7h-6zM141 34h5v6h-5z" fill={LUEUR} stroke={K} strokeWidth=".7" />
    <path d="M0 62H150V84H0Z" fill="#e6eef1" /><path d="M0 62H150V84H0Z" fill={t('a1')} /><Ln d="M0 72H150M0 77H150" k="#40506e" w={1.200} /><Ln d="M0 6L150 2M70 18L78 4L86 18" k={K} w={1.100} />
    <Sh d="M30 20H132C137 20 139 26 139 34V68H26V34C26 26 27 20 30 20Z" f={ROUGE} h={t('k1')} k={K} w={1.500} /><Sh d="M28 52H139V68H26Z" f={PAPIER} h={t('g1')} k={K} w={1.100} /><path d="M32 27H56V47H32ZM60 27H74V66H60ZM78 27H100V47H78ZM104 27H118V66H104ZM122 27H134V47H122Z" fill={LUEUR} stroke={K} strokeWidth="1.100" /><path d="M67 27V66M111 27V66" stroke={K} strokeWidth="1" /><path d="M32 27H56V47H32ZM78 27H100V47H78ZM122 27H134V47H122Z" fill={t('c1')} opacity=".6" />
    <path d="M38 47C38 39 48 39 48 47ZM84 47C84 38 94 38 94 47Z" fill={SAPHIR} stroke={K} strokeWidth=".9" /><circle cx="43" cy="37" r="3.800" fill={PEAU[2]} stroke={K} strokeWidth=".9" /><circle cx="89" cy="36" r="3.800" fill={PEAU[0]} stroke={K} strokeWidth=".9" /><g fill={K}><circle cx="46" cy="70" r="4" /><circle cx="58" cy="70" r="4" /><circle cx="108" cy="70" r="4" /><circle cx="120" cy="70" r="4" /></g>
    <Ln d="M12 82V26" k={K} w={3} /><Clock t={t} x={12} y={24} h={8} m={0} r={10} />
    <Walker t={t} x={30} y={83} s={0.52} coat={ROUGE} hair="beanie" hat="#2a6a86" skin={PEAU[1]} to={1} with="pack" load={SAPHIR} />
    <g fill="#fff">{[[8, 50], [24, 8], [52, 14], [70, 10], [98, 12], [140, 12], [145, 56], [20, 60], [100, 78], [132, 80], [60, 80], [82, 76]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r="1.500" />)}</g>
  </g>
);
const guichet: Drawing = t => (
  <g>
    <path d="M0 0H150V84H0Z" fill="#cfe0dc" /><path d="M0 0H150V84H0Z" fill={t('e1')} /><Sh d="M106 8H142V34H106Z" f={PAPIER} k={K} w={1} /><Ln d="M111 14H130M111 19H136M111 24H133M111 29H126" k={SAPHIR} w={1.400} /><Clock t={t} x={74} y={14} h={8} m={30} />
    {Bust({ t, x: 104, y: 48, w: 25, h: 40, cloth: VERT, ink: K, skin: PEAU[0], tone: 'e1', neck: 7 })}{Head({ t, x: 102, y: 28, s: 0.45, skin: PEAU[0], ink: K, hair: 'bob', dye: '#a8452a', turn: -0.7, mouth: 'talk' })}
    {Bust({ t, x: 30, y: 52, w: 25, h: 40, cloth: ROUGE, ink: K, skin: PEAU[1], tone: 'k2', neck: 7 })}{Head({ t, x: 33, y: 31, s: 0.45, skin: PEAU[1], ink: K, hair: 'curls', dye: '#241a26', turn: 0.8, mouth: 'smile' })}
    <Arm t={t} pts={[[120, 58, 5.5], [110, 70, 5], [91, 57, 4]]} cloth={VERT} ink={K} skin={PEAU[0]} h="e1" fist={4.300} /><Arm t={t} pts={[[48, 60, 5.5], [52, 74, 5], [67, 57, 4]]} cloth={ROUGE} ink={K} skin={PEAU[1]} h="k2" fist={4.300} />
    <path d="M0 66H150V84H0Z" fill="#a87038" /><path d="M0 66H150V84H0Z" fill={t('k2v')} /><Sh d="M-4 62H154V68H-4Z" f="#c98f55" k={K} w={1.200} />
    <g transform="rotate(-9 79 52)"><Sh d="M67 44H92V60H67Z" f={BRUME} k={K} w={1.200} /><path d="M69.500 47h7v10h-7z" fill="#c68d62" stroke={K} strokeWidth=".8" /><path d="M70 50q3 -4 6 0v-2h-6z" fill="#241a26" /><Ln d="M79.500 49H89M79.500 53H87" k={K} w={1.100} /></g>
  </g>
);
const place: Drawing = t => (
  <g>
    <path d="M0 0H150V84H0Z" fill="#274a78" /><path d="M0 0H150V84H0Z" fill={t('n2')} /><Clock t={t} x={128} y={15} h={9} m={0} />
    <path d="M60 -4L18 84H132L90 -4Z" fill={LUEUR} opacity=".16" />
    {([[16, '#2a1d1a', 'short', VERT], [134, '#8a4a26', 'bob', '#7c5f8a']] as const).map(([x, dye, hair, c]) => <g key={x}>{Behind({ t, x, y: 42, s: 0.32, hair, dye, skin: PEAU[0], cloth: c, phones: '#14233a', tone: 'n1', tilt: 0 })}</g>)}
    {Bust({ t, x: 75, y: 50, w: 29, h: 42, cloth: ROUGE, ink: K, skin: PEAU[1], tone: 'k2', neck: 8 })}{Head({ t, x: 75, y: 26, s: 0.56, skin: PEAU[1], ink: K, hair: 'curls', dye: '#241a26', mouth: 'smile', eyes: 'shut' })}
    <path d="M56 28C52 -2 98 -2 94 28" fill="none" stroke={K} strokeWidth="5.200" /><path d="M56 28C52 -2 98 -2 94 28" fill="none" stroke={OR} strokeWidth="3.200" /><Sh d="M58 20C50 20 50 36 58 36ZM92 20C100 20 100 36 92 36Z" f={OR} h={t('k1')} k={K} w={1.200} />
    <path d="M0 68H150V84H0Z" fill="#a87038" /><path d="M0 68H150V84H0Z" fill={t('k2')} /><path d="M0 68H150" stroke={K} strokeWidth="1.300" />
    <Sh d="M60 71H92L96 84H56Z" f="#fffdf6" k={K} w={1.100} /><Ln d="M64 75H74M63 79H74M78 75H88M78 79H89" k={SAPHIR} w={1.100} /><path d="M100 80L114 72" stroke={K} strokeWidth="3.600" strokeLinecap="round" /><path d="M100 80L114 72" stroke={OR} strokeWidth="2" strokeLinecap="round" /><Sh d="M14 70H40V81H14Z" f={SAPHIR} k={K} w={1.100} /><text x="27" y="79.400" textAnchor="middle" fontSize="9.500" fontFamily="var(--bk-display)" fill={PAPIER}>12</text>
  </g>
);
export const MATIN: Record<string, Drawing> = { dejeuner, tramway, guichet, place };

/** At the foot of the programme: the ice, and somebody who goes on with each lantern. `share`: 0 to 1. 300 × 44. */
export const Ice = (share: number): Drawing => t => (
  <g>
    <path d="M0 14L26 8L60 13L96 6L140 12L186 7L230 13L270 8L300 12V46H0Z" fill="#1b3a63" stroke={K} strokeWidth="1" />{Array.from({ length: 21 }, (_, i) => { const x = 4 + i * 14.6 + ((i * 5) % 6), h = 7 + ((i * 7) % 6); return <path key={i} d={`M${n1(x)} ${17 - h}L${n1(x + 3.4)} 18H${n1(x - 3.4)}Z`} fill="#122a50" stroke={K} strokeWidth=".7" />; })}
    <path d="M0 17H300V46H0Z" fill="#86aecf" /><path d="M0 17H300V46H0Z" fill={t('b1')} /><Ln d="M8 22H40M70 21H110M150 23H200M230 21H286M20 40H60M180 41H240" k={PAPIER} w={1.100} o={0.8} />
    <path d="M10 34.500H284" stroke="#dfeaf0" strokeWidth="2.600" opacity=".55" /><g className="eq-slide" style={{ transform: `scaleX(${share})`, transformOrigin: '10px 0' }}><path d="M10 34.500H284" stroke={GREGE} strokeWidth="2.600" /><path d="M10 34.500H284" stroke={OR} strokeWidth="1.800" /></g>
    <g className="eq-slide" style={{ transform: `translateX(${n1(share * 270)}px)` }}><Walker t={t} x={16} y={34} s={0.31} coat={ROUGE} hair="beanie" hat="#2a6a86" skin={PEAU[1]} to={1} /><path d="M9 35.200h8M17 35.200h8" stroke={K} strokeWidth="1.300" strokeLinecap="round" /></g>
  </g>
);
