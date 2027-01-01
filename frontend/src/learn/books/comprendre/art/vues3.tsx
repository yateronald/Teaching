// The four pictures of the mock listening test. In each of them, somebody is doing one thing. 300 × 190.
import { limb, n1, waver } from './engrave';
import { AZUR, BRUME, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing } from './kit';
import { Arm, Bust, Head, Leg } from './people';

const K = NUIT, VERT = '#2f7a63', JAUNE = '#f0c23c';

/** Her birthday: she has taken a very big breath. */
export const gateau: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#2b5a78" /><path d="M0 0H300V190H0Z" fill={t('n2')} />
    <ellipse cx="156" cy="112" rx="122" ry="92" fill="#e9c981" opacity=".34" /><ellipse cx="156" cy="112" rx="78" ry="62" fill="#f4d48c" opacity=".34" />
    <Sh d="M112 14H192V84H112Z" f="#0d1a33" k={K} w={1.400} /><g fill={LUEUR}>{[[122, 26], [140, 40], [178, 24], [170, 56], [126, 62], [184, 70], [160, 30]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.300" />)}</g><Ln d="M152 14V84M112 48H192" k={PAPIER} w={3} /><path d="M108 10H196V88H108Z" fill="none" stroke={PAPIER} strokeWidth="4" /><path d="M105.500 7.500H198.500V90.500H105.500Z" fill="none" stroke={K} strokeWidth="1.100" />
    <Ln d="M-4 6Q74 40 150 12T304 10" k={K} w={1.400} />{[[12, 13.5], [36, 20.5], [62, 23.500], [88, 22], [212, 5.5], [236, 7.500], [262, 11], [286, 12]].map(([x, y], i) => <Sh key={x} d={`M${x - 8} ${y}L${x + 8} ${n1(y + (i < 4 ? 1 : 1))}L${x + 1} ${y + 17}Z`} f={[ROUGE, OR, PAPIER, VERT][i % 4]} h={t('n1')} k={K} w={0.9} />)}
    {/* her grandfather */}
    {Bust({ t, x: 246, y: 92, w: 38, h: 70, cloth: SAPHIR, ink: K, skin: PEAU[0], tone: 'n1', neck: 9, collar: <><path d="M-9 0L0 14L9 0L16 6L0 26L-16 6Z" fill={PAPIER} stroke={K} strokeWidth="1" /></> })}{Head({ t, x: 244, y: 60, s: 0.66, skin: PEAU[0], ink: K, hair: 'bald', dye: '#e6e2d8', turn: -0.8, tilt: 4, glasses: true, beard: 'moustache', eyes: 'down' })}
    {/* the table */}
    <path d="M-2 140H302V192H-2Z" fill={PAPIER} /><path d="M-2 140H302V192H-2Z" fill={t('a1')} /><Ln d="M-2 140H302" k={K} w={1.400} /><path d={`M-2 176${Array.from({ length: 16 }, () => 'q9.500 9 19 0').join('')}V192H-2Z`} fill={ROUGE} stroke={K} strokeWidth="1" /><Ln d="M40 150L34 176M112 156L108 176M214 156L218 176M270 150L276 176" k={AZUR} w={1} />
    {/* the cake: six candles, six flames that lean away from her */}
    <ellipse cx="156" cy="151" rx="50" ry="7" fill={BRUME} stroke={K} strokeWidth="1.300" /><Ln d="M150 156V164M162 156V164M138 166H174" k={K} w={2.400} />
    <Sh d="M116 120V146Q156 158 196 146V120Q156 132 116 120Z" f="#a7683f" h={t('k2')} k={K} w={1.200} /><ellipse cx="156" cy="120" rx="40" ry="7.500" fill="#fff4dd" stroke={K} strokeWidth="1.200" /><path d="M116 120q3 14 8 13t7 2q3 12 9 9t7 -3q3 9 9 8t8 -6q3 8 9 5t6 -6q4 6 8 -1t5 -4q4 -3 4 -17Q156 135 116 120Z" fill="#fff4dd" stroke={K} strokeWidth="1.100" />
    {[126, 138, 150, 162, 174, 186].map((x, i) => { const y = 119 + (i === 0 || i === 5 ? 0 : i === 1 || i === 4 ? 2.500 : 3.500); return <g key={x}><path d={`M${x} ${y}V${y - 19}`} stroke={K} strokeWidth="4.600" /><path d={`M${x} ${y - 0.5}V${y - 18.5}`} stroke={i % 2 ? AZUR : ROUGE} strokeWidth="3" /><Sh d={`M${x} ${y - 20}C${x + 1} ${y - 27} ${x + 6} ${y - 29} ${x + 13} ${y - 30}C${x + 11} ${y - 24} ${x + 7} ${y - 19} ${x} ${y - 20}Z`} f={LUEUR} k="#a8431c" w={1} /></g>; })}
    <g fill="none" stroke={PAPIER} strokeWidth="1.500" strokeLinecap="round">{[-6, 0, 6].map((d, i) => <path key={d} d={waver(92, 120 + (i === 1 ? 4 : 0), 95 + d, 4, () => 1.500)} />)}</g>
    {/* the present */}
    <Sh d="M222 142H268V168H222Z" f={VERT} h={t('n2')} k={K} w={1.200} /><Sh d="M219 136H271V145H219Z" f={VERT} k={K} w={1.200} /><path d="M241 136H249V168H241Z" fill={LUEUR} stroke={K} strokeWidth=".9" /><Sh d="M245 136C234 122 224 128 230 135ZM245 136C256 122 266 128 260 135Z" f={LUEUR} k={K} w={1.100} />
    {/* she */}
    {Bust({ t, x: 48, y: 122, w: 28, h: 60, cloth: ROUGE, ink: K, skin: PEAU[2], tone: 'n1', neck: 7, collar: <path d="M-8 0Q0 12 8 0L12 6Q0 20 -12 6Z" fill={PAPIER} stroke={K} strokeWidth="1" /> })}
    {Head({ t, x: 56, y: 88, s: 0.66, skin: PEAU[2], ink: K, hair: 'curls', dye: '#241a26', turn: 0.9, tilt: 7, eyes: 'shut', mouth: 'o', ring: OR })}<path d="M70 99q5 3 3 9" fill="none" stroke={K} strokeWidth="1.100" /><ellipse cx="51" cy="101" rx="5" ry="3.600" fill="#c8573c" opacity=".55" />
    <Sh d="M40 56C36 50 42 44 47 50C52 42 60 46 57 54Z" f={JAUNE} k={K} w={1} />
    {Arm({ t, pts: [[34, 134, 8], [48, 156, 7], [78, 152, 5]], cloth: ROUGE, ink: K, skin: PEAU[2], h: 'n1', fist: 5.4 })}
    {/* and the one who would like the cream */}
    <g transform="translate(108 186)"><Sh d="M-12 8C-14 -4 -10 -10 -11 -20L-4 -14H4L11 -20C10 -10 14 -4 12 8Z" f="#e08b3a" h={t('c1')} k={K} w={1.100} /><path d="M-6 -7q2.500 -3 5 0M1 -7q2.500 -3 5 0" fill="none" stroke={K} strokeWidth="1.400" /><path d="M-1.500 -3h3l-1.500 2z" fill={K} /><Ln d="M-4 0L-14 -2M-4 1.500L-14 3M4 0L14 -2M4 1.500L14 3" k={K} w={0.7} /></g>
  </g>
);

/** The kitchen garden: he, his hat, his tomatoes. */
const Plant = ({ x, y, h, n }: { x: number; y: number; h: number; n: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0V${-h - 8}`} stroke={K} strokeWidth="3.600" /><path d={`M0 0V${-h - 7}`} stroke="#c99b5a" strokeWidth="1.800" /><Ln d={`M1 0C8 ${-h * 0.3} -7 ${-h * 0.6} 2 ${-h}`} k="#1f5a48" w={2.200} />
    {Array.from({ length: n }, (_, i) => { const v = -h * (0.16 + (i * 0.86) / n), s = i % 2 ? 1 : -1; return <g key={i} transform={`translate(0 ${n1(v)}) scale(${s} 1)`}><path d="M0 0C6 -10 16 -12 24 -6C20 -3 21 0 16 1C17 4 9 5 8 2C5 3 2 2 0 0Z" fill={i % 3 ? VERT : '#4a9378'} stroke={K} strokeWidth=".9" strokeLinejoin="round" /><path d="M2 -1Q12 -6 20 -5" stroke={K} strokeWidth=".6" fill="none" /></g>; })}
    {Array.from({ length: n - 1 }, (_, i) => { const v = -h * (0.14 + (i * 0.8) / (n - 1)), x0 = (i % 2 ? -9 : 9) + (i % 3) * 1.5; return <g key={i}><circle cx={x0} cy={n1(v + 5)} r={5.2 - (i % 3) * 0.6} fill={i === n - 2 ? '#e2a23a' : ROUGE} stroke={K} strokeWidth="1" /><path d={`M${n1(x0 - 2.4)} ${n1(v + 3)}q1 -1.800 2.600 -1.900`} stroke={PAPIER} strokeWidth="1" fill="none" /><path d={`M${n1(x0 - 3)} ${n1(v + 0.6)}L${n1(x0)} ${n1(v + 2)}L${n1(x0 + 3)} ${n1(v + 0.4)}`} stroke="#1f5a48" strokeWidth="1.400" fill="none" /></g>; })}
  </g>
);
export const tomates: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#bcd5e2" /><path d="M0 0H300V100H0Z" fill={t('s1')} /><circle cx="262" cy="26" r="15" fill={LUEUR} stroke={K} strokeWidth="1.100" /><Ln d="M262 4V-4M283 14L292 7M285 32L296 36M241 14L232 7M239 32L228 36" k={OR} w={2} />
    <path d="M-4 96Q60 58 130 84T304 68V130H-4Z" fill="#7fa58d" stroke={K} strokeWidth="1.100" /><path d="M-4 96Q60 58 130 84T304 68V130H-4Z" fill={t('n2')} />
    <Sh d="M206 60H270V104H206Z" f={PAPIER} h={t('n1')} k={K} w={1.200} /><Sh d="M198 62L238 34L278 62Z" f={ROUGE} h={t('n2')} k={K} w={1.200} /><Sh d="M250 30H260V48H250Z" f="#a7683f" k={K} w={1} /><path d="M216 74h14v14h-14zM246 74h14v14h-14z" fill={SAPHIR} stroke={K} strokeWidth="1" /><Ln d="M223 74v14M216 81h14M253 74v14M246 81h14" k={PAPIER} w={1.200} />
    {Array.from({ length: 21 }, (_, i) => <Sh key={i} d={`M${i * 15 - 4} 118V92l5 -6l5 6V118Z`} f={PAPIER} h={i % 2 ? t('n1') : undefined} k={K} w={0.9} />)}<path d="M-4 98H304V102H-4ZM-4 110H304V113H-4Z" fill={PAPIER} stroke={K} strokeWidth=".8" />
    <path d="M-2 116H302V192H-2Z" fill="#a7683f" /><path d="M-2 116H302V192H-2Z" fill={t('k2')} />{[0, 1, 2].map(i => <path key={i} d={`M-2 ${132 + i * 20}Q74 ${126 + i * 20} 150 ${132 + i * 20}T302 ${131 + i * 20}`} stroke="#5c3420" strokeWidth="1.600" fill="none" />)}
    <Plant x={176} y={142} h={58} n={5} /><Plant x={222} y={142} h={64} n={6} /><Plant x={268} y={142} h={56} n={5} />
    {/* he */}
    <path d="M44 184Q88 192 134 184" stroke={K} strokeWidth="5" opacity=".22" />
    <Leg t={t} pts={[[88, 118, 11], [92, 150, 9], [90, 176, 8]]} cloth={SAPHIR} ink={K} h="n2" shoe={VERT} /><Leg t={t} pts={[[70, 118, 11.500], [66, 150, 9.500], [62, 178, 8]]} cloth="#2a5f9c" ink={K} h="n1" shoe={VERT} />
    <Sh d="M56 62C60 54 92 53 98 62C104 80 102 104 98 126H58C54 104 50 82 56 62Z" f={PAPIER} h={t('r1v')} k={K} w={1.200} /><Sh d="M62 84H95V128H59Z" f="#2a5f9c" h={t('n1')} k={K} w={1.100} /><Ln d="M65 85L62 58M92 85L93 58" k={K} w={5.600} /><Ln d="M65 85L62 58M92 85L93 58" k="#2a5f9c" w={3.600} /><circle cx="66" cy="87" r="2" fill={LUEUR} stroke={K} strokeWidth=".7" /><circle cx="91" cy="87" r="2" fill={LUEUR} stroke={K} strokeWidth=".7" /><path d="M70 98H88V112H70Z" fill="none" stroke={K} strokeWidth="1" />
    {Arm({ t, pts: [[60, 70, 8], [42, 92, 7], [55, 110, 5]], cloth: PAPIER, ink: K, skin: PEAU[1], h: 'r1v', fist: 5.400 })}
    {Head({ t, x: 82, y: 38, s: 0.5, skin: PEAU[1], ink: K, hair: 'short', dye: '#6b6256', turn: 0.9, tilt: 6, eyes: 'down', beard: 'full' })}<Sh d="M48 27C60 21 104 19 117 28C104 33 60 34 48 27Z" f="#e3bb63" h={t('c1')} k={K} w={1.200} /><Sh d="M65 25C64 11 71 7 82 7S99 11 98 24Q82 29 65 25Z" f="#e3bb63" h={t('c1')} k={K} w={1.200} /><path d="M65 21Q82 26 98 20V24Q82 29 65 25Z" fill={ROUGE} stroke={K} strokeWidth=".8" />
    {/* the watering can, and the rain that comes out of it */}
    <g transform="translate(130 96) rotate(16)"><Sh d="M-16 -12H12L15 15H-19Z" f={VERT} h={t('n2v')} k={K} w={1.300} /><ellipse cx="-2" cy="-12" rx="14" ry="3" fill="#1f5a48" stroke={K} strokeWidth="1" /><Ln d="M-13 -13C-10 -30 8 -30 9 -13" k={K} w={3.800} /><Ln d="M-13 -13C-10 -30 8 -30 9 -13" k={VERT} w={1.800} /><Sh d="M13 8L36 -10L39 -7L15 15Z" f={VERT} h={t('n2')} k={K} w={1.200} /><Sh d="M33 -16L45 -3L41 0L31 -11Z" f={BRUME} k={K} w={1.200} /></g>
    <g fill="none" stroke={SAPHIR} strokeWidth="1.500" strokeLinecap="round" strokeDasharray="6 4">{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${170 + i * 2.2} ${93 + i * 2.4}Q${184 + i * 4} ${98 + i} ${181 + i * 6} ${138 - i}`} />)}</g><ellipse cx="190" cy="143" rx="22" ry="3.600" fill="#5c3420" opacity=".65" />
    {Arm({ t, pts: [[92, 70, 8], [112, 88, 7], [124, 78, 5]], cloth: PAPIER, ink: K, skin: PEAU[1], h: 'r1v', fist: 5.600 })}
    {/* a snail, on its way to the lettuces */}
    <g transform="translate(24 172)"><Ln d="M-10 7Q0 9 14 7Q18 6 17 0M17 1L20 -4M15 1L15 -5" k={K} w={3} /><Ln d="M-10 7Q0 8.500 14 7Q17.500 6 17 1" k="#e8c79a" w={1.600} /><circle cx="2" cy="0" r="8" fill={OR} stroke={K} strokeWidth="1.300" /><path d="M2 0q3 -3 4 1t-5 4t-5 -6t9 -4" fill="none" stroke={K} strokeWidth="1.200" /></g>
    {[[52, 0.9], [118, 0.8], [274, 1]].map(([x, s]) => <g key={x} transform={`translate(${x} 186) scale(${s})`}><path d="M-15 4C-20 -6 -8 -14 -4 -8C-2 -16 8 -14 7 -7C14 -11 19 -2 14 4Z" fill="#8cc08d" stroke={K} strokeWidth="1.200" strokeLinejoin="round" /><path d="M0 3V-9M0 0L-9 -5M0 0L9 -4" stroke={K} strokeWidth=".9" fill="none" /></g>)}
  </g>
);

/** The wall was white. The cat was not yellow. */
const PAW = (x: number, y: number, r: number) => <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(1 .62)`} fill={JAUNE} stroke={K} strokeWidth=".8"><ellipse cy="3" rx="4.200" ry="3.600" /><circle cx="-4.500" cy="-3" r="1.800" /><circle cx="0" cy="-4.800" r="1.900" /><circle cx="4.500" cy="-3" r="1.800" /></g>;
export const echelle: Drawing = t => (
  <g>
    <path d="M0 0H300V148H0Z" fill="#e4e9ea" /><path d="M0 0H300V148H0Z" fill={t('a1')} />
    <Sh d="M118 -4H304V148H132C138 128 126 118 134 100C126 84 138 70 128 54C136 38 122 20 118 -4Z" f={JAUNE} h={t('o1')} k={K} w={1.200} /><path d="M118 0q8 24 6 40M134 100q-6 14 0 30" stroke={PAPIER} strokeWidth="2" fill="none" opacity=".7" />
    <Sh d="M20 22H92V104H20Z" f="#a8cbe0" h={t('s1')} k={K} w={1.200} /><path d="M20 84Q50 62 92 80V104H20Z" fill="#7fa58d" stroke={K} strokeWidth="1" /><circle cx="74" cy="42" r="8" fill={LUEUR} stroke={K} strokeWidth="1" /><path d="M16 18H96V108H16Z" fill="none" stroke={PAPIER} strokeWidth="6" /><path d="M12.500 14.500H99.500V111.500H12.500Z" fill="none" stroke={K} strokeWidth="1.200" /><Sh d="M12 16L-4 8V120L12 110Z" f={PAPIER} h={t('n1')} k={K} w={1.200} /><Sh d="M8 108H104V115H8Z" f={PAPIER} k={K} w={1.100} />
    <Sh d="M-2 148H302V192H-2Z" f="#a7683f" h={t('k2')} k={K} w={1.200} /><Ln d="M-2 160H302M-2 175H302M40 148L28 160M130 148L126 160M220 148L224 160M86 160L76 175M176 160L178 175M268 160L280 175M26 175L10 192M130 175L124 192M232 175L242 192" k={K} w={0.9} />
    <Sh d="M96 154L272 152L292 184L84 186Z" f={PAPIER} h={t('n1')} k={K} w={1.100} /><Ln d="M112 160L140 182M180 156L176 184M240 158L262 180" k={AZUR} w={1} />
    {/* the ladder */}
    <Ln d="M196 60L238 172M184 60L148 178" k={K} w={7} /><Ln d="M196 60L238 172" k="#b98a4e" w={4.200} /><Ln d="M184 60L148 178" k="#d9ab68" w={4.200} /><Ln d="M206 60L176 178" k={K} w={7} /><Ln d="M206 60L176 178" k="#d9ab68" w={4.200} /><Ln d="M178 88H200M170 114H193M162 140H187M154 164H180" k={K} w={6.400} /><Ln d="M178 88H200M170 114H193M162 140H187M154 164H180" k="#e8c48a" w={3.800} /><Sh d="M176 54H214V62H176Z" f="#e8c48a" k={K} w={1.200} />
    <g transform="translate(222 62)"><Sh d="M-9 0H11L9 18H-7Z" f={BRUME} h={t('n2v')} k={K} w={1.200} /><ellipse cx="1" cy="0" rx="10" ry="3" fill={JAUNE} stroke={K} strokeWidth="1.100" /><path d="M-9 0C-9 -14 11 -14 11 0" fill="none" stroke={K} strokeWidth="1.300" /><path d="M-6 2q1 7 3 7t2 -6" fill={JAUNE} stroke={K} strokeWidth=".8" /></g>
    {/* she, on the third step */}
    <Leg t={t} pts={[[191, 88, 9], [193, 110, 8], [186, 131, 6]]} cloth="#2a4a7d" ink={K} h="n2" shoe={ROUGE} to={-1} /><Leg t={t} pts={[[176, 88, 9.500], [167, 110, 8.500], [174, 132, 6.200]]} cloth="#355f9b" ink={K} h="n1" shoe={ROUGE} to={-1} />
    <Sh d="M160 42C166 34 190 34 196 42C202 58 200 76 197 94H166C160 78 156 58 160 42Z" f="#355f9b" h={t('n1')} k={K} w={1.200} /><path d="M196 42C202 58 200 76 197 94H188C192 76 192 54 186 37C190 38 194 39 196 42Z" fill={t('n2')} /><path d="M168 66H186V80H168Z" fill="none" stroke={K} strokeWidth="1" />
    {Head({ t, x: 176, y: 20, s: 0.46, skin: PEAU[0], ink: K, hair: 'bun', dye: '#8a3f22', turn: -0.9, tilt: -6 })}<Sh d="M160 10Q176 -2 194 8L192 16Q176 6 162 17Z" f={ROUGE} k={K} w={1} /><path d="M193 9l8 -4l-1 7l5 4l-10 -1z" fill={ROUGE} stroke={K} strokeWidth=".9" /><path d="M183 25l6 -3l1.500 3.400l-6 3z" fill={JAUNE} stroke={K} strokeWidth=".6" />
    {Arm({ t, pts: [[190, 52, 7], [206, 66, 6.500], [210, 54, 5]], cloth: '#355f9b', ink: K, skin: PEAU[0], h: 'n2', fist: 5 })}
    <Ln d="M146 48L128 33" k={K} w={3.600} /><Ln d="M146 48L128 33" k={LUEUR} w={1.800} /><g transform="translate(120 28) rotate(-52)"><Sh d="M-13 -6H13V6H-13Z" f={JAUNE} h={t('o2')} k={K} w={1.200} /><path d="M13 0H17V11H0" fill="none" stroke={K} strokeWidth="1.600" /></g>
    {Arm({ t, pts: [[164, 50, 7], [152, 62, 6.500], [146, 52, 5]], cloth: '#355f9b', ink: K, skin: PEAU[0], h: 'n1', fist: 5.400 })}
    {/* the cat has been in the paint */}
    {PAW(256, 172, -70)}{PAW(238, 180, -75)}{PAW(276, 166, -60)}{PAW(116, 178, -88)}{PAW(100, 170, -80)}{PAW(218, 173, -80)}{PAW(134, 171, -90)}
    <g transform="translate(58 172)"><Ln d="M-24 4C-40 2 -42 -16 -34 -22" k={K} w={6.400} /><Ln d="M-24 4C-40 2 -42 -16 -34 -22" k="#3b4252" w={3.800} /><Sh d="M-26 10C-30 -8 -14 -16 0 -14C8 -14 12 -10 14 -4L18 10Z" f="#3b4252" h={t('n2')} k={K} w={1.200} /><Sh d="M8 -4C4 -12 6 -20 8 -28L14 -22H22L28 -28C30 -20 32 -10 26 -4C20 0 12 0 8 -4Z" f="#3b4252" h={t('n2')} k={K} w={1.200} /><path d="M12 -13q3 -3.500 6 0q-3 2.400 -6 0zM21 -13q3 -3.500 6 0q-3 2.400 -6 0z" fill={LUEUR} stroke={K} strokeWidth=".6" /><path d="M18 -8h3.600l-1.800 2.200z" fill={ROUGE} /><path d="M-20 6H-8V13H-22ZM6 5H18V13H5Z" fill={JAUNE} stroke={K} strokeWidth="1.100" strokeLinejoin="round" /><Ln d="M27 -8L38 -11M27 -6L38 -5" k={K} w={0.8} /></g>
  </g>
);

/** Beside the lake, with a tent that has a will of its own; behind them, somebody has found the picnic. */
export const tente: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#f0d9a8" /><path d="M0 0H300V104H0Z" fill={t('o1')} /><circle cx="150" cy="58" r="17" fill="#fff3cf" stroke={K} strokeWidth="1.200" />
    <Sh d="M-4 96L34 34L62 66L96 18L146 82L176 58L210 88L250 30L304 88V108H-4Z" f="#6f96b4" h={t('n2u')} k={K} w={1.200} /><path d="M96 18L84 35L94 31L100 40L108 34ZM34 34L26 47L36 43L43 45ZM250 30L238 47L250 43L259 50L264 45Z" fill={PAPIER} stroke={K} strokeWidth="1" strokeLinejoin="round" />
    <path d="M-2 96H302V138H-2Z" fill="#4c7ea2" stroke={K} strokeWidth="1.200" /><path d="M-2 96H302V138H-2Z" fill={t('n2')} /><g fill="none" stroke="#fff3cf" strokeWidth="2">{[102, 108, 114, 121].map((y, i) => <path key={y} d={waver(150 - 18 + i * 3, 150 + 18 - i * 2, y, 5, () => 1.200)} />)}</g><Ln d="M20 106H54M210 104H250M30 118H60M226 116H280" k={BRUME} w={1.200} />
    {[[6, 78], [22, 62], [284, 84], [268, 60], [298, 70]].map(([x, h]) => <path key={x} d={`M${x} ${128 - h}l${n1(h * 0.13)} ${n1(h * 0.3)}h-${n1(h * 0.05)}l${n1(h * 0.13)} ${n1(h * 0.3)}h-${n1(h * 0.06)}l${n1(h * 0.13)} ${n1(h * 0.36)}h-${n1(h * 0.56)}l${n1(h * 0.13)} -${n1(h * 0.36)}h-${n1(h * 0.06)}l${n1(h * 0.13)} -${n1(h * 0.3)}h-${n1(h * 0.05)}z`} fill="#1c4a44" stroke={K} strokeWidth="1.100" strokeLinejoin="round" />)}
    <path d="M-2 136Q80 126 160 134T302 130V192H-2Z" fill="#8fae7c" stroke={K} strokeWidth="1.200" /><path d="M-2 136Q80 126 160 134T302 130V192H-2Z" fill={t('n1')} /><Ln d="M20 160l3 -7l2 7M60 182l3 -8l2 8M250 178l3 -8l2 8M284 154l2 -7l3 7M140 184l2 -7l3 7" k="#1c4a44" w={1.400} />
    {/* the tent, half way up */}
    <path d="M84 172Q150 180 222 168" stroke={K} strokeWidth="6" opacity=".22" />
    <Sh d="M92 168L132 84C146 96 164 104 186 104C200 116 210 140 218 164L150 172Z" f="#d9772f" h={t('n1')} k={K} w={1.300} /><Sh d="M132 84C138 118 146 146 150 172L92 168Z" f={ROUGE} h={t('n1u')} k={K} w={1.300} /><path d="M126 100C122 126 114 150 106 169L128 171C130 146 130 122 126 100Z" fill="#3a1d1a" stroke={K} strokeWidth="1.100" /><Ln d="M150 108Q172 122 204 142M156 132Q178 144 212 156" k={K} w={0.9} /><Ln d="M132 80V172" k={K} w={4} /><Ln d="M132 80V172" k={LUEUR} w={2} />
    <Ln d="M92 168L82 176M186 104L237 115M218 164L232 174" k={K} w={1.500} /><path d="M82 172v8M232 170v8" stroke={K} strokeWidth="2.400" />
    {/* he holds the pole */}
    <Leg t={t} pts={[[70, 124, 9], [78, 148, 7.500], [74, 170, 6]]} cloth="#20355a" ink={K} h="n2" /><Leg t={t} pts={[[56, 124, 9.500], [48, 148, 8], [42, 172, 6]]} cloth="#2a4a7d" ink={K} h="n1" />
    <Sh d="M46 76C52 69 78 69 82 77C86 94 84 112 82 132H48C42 114 40 92 46 76Z" f={VERT} h={t('n1')} k={K} w={1.200} />{Head({ t, x: 66, y: 54, s: 0.46, skin: PEAU[2], ink: K, hair: 'short', dye: '#1b1418', beard: 'full', turn: 0.9, tilt: -6, mouth: 'talk' })}
    {Arm({ t, pts: [[74, 84, 7], [100, 96, 6], [128, 88, 4.600]], cloth: VERT, ink: K, skin: PEAU[2], h: 'n2', fist: 5.200 })}{Arm({ t, pts: [[56, 86, 7.500], [78, 114, 6.500], [126, 116, 4.800]], cloth: VERT, ink: K, skin: PEAU[2], h: 'n1', fist: 5.400 })}
    {/* she pulls on the rope, with all her weight */}
    <g transform="translate(-15 0)">
    <Leg t={t} pts={[[272, 134, 9], [256, 152, 8], [240, 168, 6]]} cloth="#5b4a7a" ink={K} h="n2" to={-1} /><Leg t={t} pts={[[284, 136, 9.500], [270, 158, 8], [256, 178, 6]]} cloth="#6d5a92" ink={K} h="n1" to={-1} />
    <Sh d="M266 92C274 82 298 86 304 96C306 112 302 130 294 146H268C262 128 260 106 266 92Z" f={OR} h={t('n1')} k={K} w={1.200} />{Head({ t, x: 286, y: 66, s: 0.46, skin: PEAU[1], ink: K, hair: 'curls', dye: '#241a26', turn: -0.9, tilt: 14, ring: OR })}
    {Arm({ t, pts: [[292, 100, 7], [274, 118, 6.500], [246, 115, 4.800]], cloth: OR, ink: K, skin: PEAU[1], h: 'n2', fist: 5.200 })}{Arm({ t, pts: [[276, 100, 7.500], [258, 116, 6.500], [234, 113, 4.800]], cloth: OR, ink: K, skin: PEAU[1], h: 'n1', fist: 5.400 })}
    </g>
    {/* the raccoon, and what was for supper */}
    <g transform="translate(172 176)"><Sh d="M6 -10H40V10H6Z" f={SAPHIR} h={t('n1')} k={K} w={1.200} /><Sh d="M8 -12L38 -28L42 -20L10 -8Z" f={BRUME} k={K} w={1.200} /><Ln d="M-24 8C-34 6 -38 -4 -32 -10" k={K} w={8} /><Ln d="M-24 8C-34 6 -38 -4 -32 -10" k="#8b8f96" w={5.400} /><Ln d="M-28 7l2 -5M-34 1l6 -3M-36 -6l6 1" k={K} w={2} /><Sh d="M-24 12C-26 -4 -12 -12 -2 -10L6 12Z" f="#8b8f96" h={t('n2')} k={K} w={1.200} /><Sh d="M-8 -8C-12 -16 -10 -22 -8 -25L-3 -21H5L10 -25C12 -20 12 -14 8 -8C4 -4 -4 -4 -8 -8Z" f="#a9adb3" k={K} w={1.200} /><path d="M-9 -15Q-4 -18 0 -14Q5 -18 10 -15Q8 -9 3 -11Q0 -12 -3 -11Q-7 -9 -9 -15Z" fill={K} /><circle cx="-4" cy="-13.500" r="1.200" fill={PAPIER} /><circle cx="5" cy="-13.500" r="1.200" fill={PAPIER} /><circle cx="1" cy="-7.500" r="1.600" fill={K} /><path d={`${limb([[0, -2, 3], [8, -6, 2.4], [14, -10, 2]])}`} fill="#8b8f96" stroke={K} strokeWidth="1" /><path d="M13 -13h9l-1 5h-7z" fill={LUEUR} stroke={K} strokeWidth="1" /></g>
  </g>
);
