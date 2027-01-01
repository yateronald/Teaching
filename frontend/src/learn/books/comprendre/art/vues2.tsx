// More pictures to look at before the voice starts. 300 × 190.
import { limb, waver } from './engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing } from './kit';
import { Arm, Bust, Head, Leg } from './people';

const K = NUIT, VERT = '#2f7a63';

/** At the doctor's: she listens to his heart. */
export const medecin: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#dce7ea" /><path d="M0 0H300V190H0Z" fill={t('a1')} /><path d="M0 118H300V190H0Z" fill="#a9c4cf" /><path d="M0 118H300V190H0Z" fill={t('n1')} /><Ln d="M0 118H300" k={K} w={1.200} />
    {/* the chart with the letters, the shelf */}
    <Sh d="M20 14H62V92H20Z" f={PAPIER} k={K} w={1.200} /><g fill={K} fontFamily="Bk Display, Georgia, serif" textAnchor="middle"><text x="41" y="38" fontSize="21">E</text><text x="41" y="56" fontSize="14">F P</text><text x="41" y="70" fontSize="10">T O Z</text><text x="41" y="82" fontSize="7">L P E D</text></g>
    <Sh d="M224 44H296V50H224Z" f={OR} k={K} w={1} /><Sh d="M230 44V24H242V44Z" f={ROUGE} h={t('n1')} k={K} w={0.9} /><Sh d="M244 44V18H254V44Z" f={SAPHIR} h={t('n1')} k={K} w={0.9} /><Sh d="M262 44V30Q262 26 270 26T278 30V44Z" f={BRUME} h={t('n2v')} k={K} w={0.9} /><Sh d="M282 44V34H292V44Z" f={PAPIER} k={K} w={0.9} /><path d="M287 36v6M284 39h6" stroke={ROUGE} strokeWidth="2" />
    {/* the table */}
    <Sh d="M118 138H282V150H118Z" f={PAPIER} h={t('n1')} k={K} w={1.200} /><Sh d="M124 150H276V190H124Z" f="#5d86a8" h={t('n2')} k={K} w={1.200} />
    {/* the child, and his bear */}
    {Leg({ t, pts: [[190, 134, 8], [172, 146, 7], [170, 176, 5]], cloth: '#2a4a7d', ink: K, h: 'n1', to: -1 })}{Leg({ t, pts: [[206, 136, 8], [194, 150, 7], [194, 178, 5]], cloth: '#2a4a7d', ink: K, h: 'n1', to: -1 })}
    {Bust({ t, x: 202, y: 84, w: 20, h: 56, cloth: PEAU[1], ink: K, skin: PEAU[1], neck: 6, collar: <><circle cx="-8" cy="20" r="1.400" fill="#8e5b3c" /><circle cx="9" cy="20" r="1.400" fill="#8e5b3c" /><Ln d="M0 34v5" k="#8e5b3c" w={1.200} /><path d="M12 6C18 8 20 12 20 16V54H12C16 36 16 20 12 6Z" fill={t('k2')} /></> })}{Head({ t, x: 202, y: 58, s: 0.52, skin: PEAU[1], ink: K, hair: 'curls', dye: '#241a26', turn: -0.7, mouth: 'flat' })}
    {Arm({ t, pts: [[220, 104, 5.6], [230, 122, 5], [240, 128, 4]], cloth: PEAU[1], ink: K, skin: PEAU[1], fist: 4.6 })}
    <g transform="translate(248 116)"><circle cx="-8" cy="-21" r="4.500" fill="#a9713d" stroke={K} /><circle cx="8" cy="-21" r="4.500" fill="#a9713d" stroke={K} /><Sh d="M-13 20C-18 6 -12 -4 0 -4S18 6 13 20Z" f="#a9713d" h={t('k1')} k={K} w={1} /><circle cy="-13" r="11" fill="#b98050" stroke={K} /><ellipse cy="-9.500" rx="5" ry="3.800" fill={LUEUR} /><circle cx="-4" cy="-15.500" r="1.400" fill={K} /><circle cx="4" cy="-15.500" r="1.400" fill={K} /><path d="M0 -11v2.500" stroke={K} /><path d="M-13 16q-6 4 -4 8h9zM13 16q6 4 4 8h-9z" fill="#b98050" stroke={K} /></g>
    {/* the doctor */}
    {Bust({ t, x: 84, y: 92, w: 36, h: 104, cloth: PAPIER, ink: K, skin: PEAU[0], tone: 'n1', neck: 9, collar: <><path d="M-10 0L0 32L10 0Z" fill={SAPHIR} stroke={K} strokeWidth="1" /><Ln d="M-10 0L-16 26L0 36L16 26L10 0M0 36V104" k={K} w={1.100} /><path d="M14 44h14v16h-14z" fill={PAPIER} stroke={K} strokeWidth=".9" /><path d="M18 40v8" stroke={ROUGE} strokeWidth="2" /></> })}
    {Head({ t, x: 88, y: 58, s: 0.68, skin: PEAU[0], ink: K, hair: 'bob', dye: '#8d8d92', turn: 0.9, eyes: 'down', glasses: true, mouth: 'smile' })}
    {Arm({ t, pts: [[112, 122, 9.5], [134, 136, 8.5], [170, 108, 6]], cloth: PAPIER, ink: K, skin: PEAU[0], h: 'n1', fist: 5.8 })}<Ln d="M70 66C60 96 84 130 112 124C136 118 148 92 183 98" k={K} w={4} /><Ln d="M70 66C60 96 84 130 112 124C136 118 148 92 183 98" k={ROUGE} w={2.200} /><circle cx="187" cy="99" r="5.500" fill={BRUME} stroke={K} strokeWidth="1.400" /><circle cx="187" cy="99" r="2" fill={K} />
  </g>
);

/** On the ice: she has fallen, he gives her his hands. */
export const patin: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#8db3cd" /><g fill="none" stroke={K} strokeWidth="1.400">{Array.from({ length: 9 }, (_, i) => <path key={i} d={waver(0, 300, 4 + i * 6, 9, x => 4 * Math.exp(-(((x - 60) / 90) ** 2)))} />)}</g>
    <path d="M0 70Q60 44 120 62T230 50T304 62V104H0Z" fill="#4c7599" stroke={K} strokeWidth="1" /><path d="M0 70Q60 44 120 62T230 50T304 62V104H0Z" fill={t('n2')} />
    {[[14, 96, 48], [40, 98, 34], [262, 96, 52], [286, 99, 38], [236, 97, 30]].map(([x, y, h]) => <g key={x}><path d={`M${x} ${y - h}L${x + h * 0.26} ${y - h * 0.4}H${x + h * 0.12}L${x + h * 0.32} ${y}H${x - h * 0.32}L${x - h * 0.12} ${y - h * 0.4}H${x - h * 0.26}Z`} fill={K} /><path d={`M${x} ${y - h}L${x + h * 0.12} ${y - h * 0.68}L${x} ${y - h * 0.74}L${x - h * 0.12} ${y - h * 0.68}Z`} fill={PAPIER} /></g>)}
    <Sh d="M122 98V72H176V98Z" f={ROUGE} h={t('n2')} k={K} w={1} /><Sh d="M116 73L149 54L182 73Z" f={PAPIER} k={K} w={1.100} /><path d="M130 80h12v18h-12zM154 80h14v10h-14z" fill={LUEUR} stroke={K} strokeWidth=".9" /><path d="M100 62Q150 78 212 56" stroke={K} fill="none" strokeWidth="1" />{[110, 128, 146, 164, 182, 200].map((x, i) => <circle key={x} cx={x} cy={65 + 5 * Math.sin((i + 0.6) * 0.62) - (i > 3 ? 1 : 0)} r="2.600" fill={LUEUR} stroke={K} strokeWidth=".7" />)}
    <path d="M0 98H300V190H0Z" fill="#e6eff3" /><path d="M0 98H300V190H0Z" fill={t('a1')} /><Ln d="M0 98H300" k={K} w={1.200} /><path d="M-4 96Q80 88 160 96T304 94V104Q200 100 100 106T-4 104Z" fill={PAPIER} stroke={K} strokeWidth=".9" />
    <Ln d="M20 150Q90 120 170 142T290 128M40 176Q120 150 200 178M10 124Q60 112 110 122" k={AZUR} w={1.500} />
    {/* two others, far away */}
    {[[222, 122, 0.8, ROUGE], [246, 120, 0.7, OR]].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-5 0L-2 -14H4L10 -2" fill="none" stroke={K} strokeWidth="4" /><path d="M-6 -12L-3 -28H6L7 -12Z" fill={c as string} stroke={K} /><circle cx="2" cy="-33" r="5" fill={PEAU[i]} stroke={K} /><path d="M-3 -34Q2 -42 7 -34Z" fill={K} /></g>)}
    {/* the girl */}
    <path d="M150 172Q200 182 262 170V176H150Z" fill={K} opacity=".18" />
    {Leg({ t, pts: [[226, 156, 9], [204, 150, 7.5], [182, 162, 5.4]], cloth: '#20355a', ink: K, shoe: PAPIER, to: -1 })}
    {Bust({ t, x: 228, y: 112, w: 20, h: 50, cloth: OR, ink: K, skin: PEAU[1], tone: 'n1', neck: 6 })}{Leg({ t, pts: [[232, 162, 9.5], [208, 166, 8], [188, 174, 5.6]], cloth: '#2a4a7d', ink: K, h: 'n1', shoe: PAPIER, to: -1 })}<Ln d="M160 180H182M156 170H176" k={K} w={2} />
    {Head({ t, x: 226, y: 90, s: 0.48, skin: PEAU[1], ink: K, hair: 'beanie', dye: '#3a2320', hat: ROUGE, turn: -0.9, tilt: 6, mouth: 'smile' })}
    {/* the father */}
    {Leg({ t, pts: [[84, 128, 11], [72, 148, 9], [60, 170, 6]], cloth: '#20355a', ink: K, shoe: K })}{Leg({ t, pts: [[100, 128, 11], [112, 148, 9], [104, 170, 6]], cloth: '#2a4a7d', ink: K, h: 'n1', shoe: K })}<Ln d="M50 184H82M96 184H128" k={K} w={2} />
    <Sh d="M82 74C98 62 122 66 128 82C126 104 118 122 114 138L68 134C66 112 70 90 82 74Z" f={SAPHIR} h={t('n2')} k={K} w={1.300} /><Sh d="M108 62L122 58L128 74L114 82Z" f={PEAU[1]} k={K} w={0.8} />{Head({ t, x: 126, y: 50, s: 0.56, skin: PEAU[1], ink: K, hair: 'short', dye: '#241a26', turn: 1, tilt: 12, beard: 'full', eyes: 'open' })}
    <Sh d="M100 74Q116 84 130 74L134 84Q116 96 98 86Z" f={ROUGE} h={t('n1')} k={K} w={1} />
    {Arm({ t, pts: [[216, 126, 7], [198, 132, 6], [184, 122, 4.6]], cloth: OR, ink: K, skin: ROUGE, h: 'n1', fist: 5.4 })}{Arm({ t, pts: [[116, 90, 9], [142, 116, 7.5], [168, 116, 5.4]], cloth: SAPHIR, ink: K, skin: K, h: 'n1', fist: 6 })}
  </g>
);

/** In the yard: she washes the dog. */
export const chien: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#b7d0df" /><path d="M0 0H300V190H0Z" fill={t('a1')} />
    <Sh d="M-2 40H302V112H-2Z" f="#8fb3a0" h={t('n1')} k={K} w={1} />{Array.from({ length: 13 }, (_, i) => <Sh key={i} d={`M${i * 25 - 6} 116V34L${i * 25 + 4} 24L${i * 25 + 14} 34V116Z`} f={PAPIER} h={t('n1v')} k={K} w={1} />)}
    <path d="M0 112H300V190H0Z" fill="#7fa58d" /><path d="M0 112H300V190H0Z" fill={t('n2')} /><Ln d="M0 112H300" k={K} w={1.200} />
    <Ln d="M286 60C270 70 292 96 276 112C262 126 250 116 240 124" k={K} w={6.400} /><Ln d="M286 60C270 70 292 96 276 112C262 126 250 116 240 124" k={VERT} w={3.800} /><Sh d="M278 50H298V64H278Z" f={GREGE} h={t('n2')} k={K} w={1.100} />
    {/* the dog */}
    <Sh d="M150 146C142 116 156 96 178 96C196 96 206 88 212 74L222 60L232 66C246 66 256 74 262 80C266 84 262 90 254 91C246 92 240 96 236 104C232 120 236 134 238 148Z" f="#d9a55c" h={t('c2')} k={K} w={1.300} /><path d="M213 70C200 68 196 82 200 94C208 94 214 86 218 76Z" fill="#7a4a24" stroke={K} strokeWidth="1.100" /><circle cx="238" cy="76" r="2.400" fill={K} /><path d="M231 69q5 -3 9 0" stroke={K} strokeWidth="1.400" fill="none" /><circle cx="261" cy="82" r="3.200" fill={K} /><Ln d="M252 91Q244 92 240 88" k={K} w={1.200} /><Ln d="M152 128C138 118 140 104 132 98" k={K} w={9} /><Ln d="M152 128C138 118 140 104 132 98" k="#d9a55c" w={6.600} />
    {/* the foam */}
    <g fill={PAPIER} stroke={K} strokeWidth=".9">{[[166, 100, 9], [180, 94, 10], [194, 95, 8], [172, 110, 7], [188, 106, 8], [203, 104, 6], [220, 58, 7], [229, 55, 5], [158, 114, 6]].map(([x, y, r]) => <circle key={`${x}`} cx={x} cy={y} r={r} />)}{[[150, 74, 4], [138, 60, 3], [244, 46, 3.4], [262, 58, 2.400], [128, 82, 2.4]].map(([x, y, r]) => <circle key={`${x}b`} cx={x} cy={y} r={r} fill="#fff" fillOpacity=".75" />)}</g>
    {/* the tub */}
    <Sh d="M126 138H260L250 182H136Z" f={BRUME} h={t('n2v')} k={K} w={1.400} /><Sh d="M120 132H266V142H120Z" f={BRUME} h={t('n1')} k={K} w={1.300} /><g fill={PAPIER} stroke={K} strokeWidth=".9">{[132, 146, 162, 180, 198, 214, 232, 250].map((x, i) => <circle key={x} cx={x} cy={131 - (i % 2) * 3} r={6 + (i % 3)} />)}</g><path d="M122 137H264V142H122Z" fill={BRUME} stroke={K} strokeWidth="1" />
    {/* the girl */}
    {Leg({ t, pts: [[58, 146, 11], [92, 154, 9], [88, 178, 6]], cloth: '#20355a', ink: K, h: 'n2', shoe: ROUGE })}{Leg({ t, pts: [[52, 152, 12], [66, 176, 9], [36, 180, 6]], cloth: '#2a4a7d', ink: K, h: 'n1', shoe: ROUGE, to: -1 })}
    <Sh d="M44 86C58 74 80 76 86 92C88 116 82 140 78 158H38C32 132 34 104 44 86Z" f={ROUGE} h={t('n1')} k={K} w={1.300} /><path d="M44 86C34 104 32 132 38 158H50C44 132 46 106 56 80Z" fill={t('n2')} />
    <Sh d="M60 72H76V88Q68 94 58 88Z" f={PEAU[2]} k={K} w={0.9} />{Head({ t, x: 72, y: 54, s: 0.6, skin: PEAU[2], ink: K, hair: 'afro', dye: '#241a26', turn: 0.9, tilt: 5, mouth: 'smile' })}
    {Arm({ t, pts: [[74, 96, 8.5], [104, 116, 7.5], [140, 104, 5.4]], cloth: ROUGE, ink: K, skin: PEAU[2], h: 'n1', fist: 6 })}<g transform="translate(151 101) rotate(-14)"><Sh d="M-8 -4H12V4H-8Z" f={OR} k={K} w={1} /><path d="M-6 4v5M-2 4v5M2 4v5M6 4v5M10 4v5" stroke={K} strokeWidth="1.500" /></g>
    <Sh d="M8 150H34V184H8Z" f={AZUR} h={t('n2v')} k={K} w={1.200} /><Ln d="M8 154Q21 128 34 154" k={K} w={1.600} /><path d="M8 156H34" stroke={K} />
  </g>
);

/** In front of the fountain: she takes their photo. */
export const photo: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#a9c8da" /><g fill="none" stroke={SAPHIR} strokeWidth="1.100">{Array.from({ length: 12 }, (_, i) => <path key={i} d={waver(0, 300, 3 + i * 5, 9, x => 3.6 * Math.exp(-(((x - 230) / 80) ** 2)))} />)}</g>
    {/* the old town: a roof with turrets */}
    <Sh d="M118 122V62H280V122Z" f="#b98a6a" h={t('n1')} k={K} w={1.100} /><Sh d="M112 64L128 34H270L286 64Z" f={VERT} h={t('n2')} k={K} w={1.100} />{[126, 262].map(x => <g key={x}><Sh d={`M${x - 11} 122V52H${x + 11}V122Z`} f="#c89a78" h={t('n1')} k={K} w={1.100} /><Sh d={`M${x - 14} 54L${x} 12L${x + 14} 54Z`} f={VERT} h={t('n2')} k={K} w={1.100} /><path d={`M${x} 12V4`} stroke={K} /></g>)}<Sh d="M186 122V46H212V122Z" f="#c89a78" h={t('n1')} k={K} w={1.100} /><Sh d="M182 48L199 6L216 48Z" f={VERT} h={t('n2')} k={K} w={1.100} />
    <g fill={LUEUR} stroke={K} strokeWidth=".7">{[142, 156, 170, 222, 236].map(x => <path key={x} d={`M${x} 72h7v12h-7zM${x} 94h7v12h-7z`} />)}<path d="M195 58h8v14h-8zM195 82h8v14h-8z" /></g>
    <path d="M0 120H300V190H0Z" fill={GREGE} /><path d="M0 120H300V190H0Z" fill={t('n1')} /><Ln d="M0 120H300M0 140H300M0 164H300M40 120L10 140M100 120L84 140M160 120V140M220 120L236 140M60 140L30 164M130 140L122 164M200 140L212 164M270 140L296 164" k={K} w={0.7} />
    {/* the couple */}
    <path d="M164 186Q214 194 280 184V190H164Z" fill={K} opacity=".2" />
    {Bust({ t, x: 246, y: 100, w: 27, h: 94, cloth: SAPHIR, ink: K, skin: PEAU[2], tone: 'n2', neck: 8, collar: <path d="M-10 0Q0 12 10 0L8 14L0 20L-8 14Z" fill={ROUGE} stroke={K} /> })}{Head({ t, x: 244, y: 70, s: 0.58, skin: PEAU[2], ink: K, hair: 'short', dye: '#1b1418', turn: -0.6, mouth: 'smile', beard: 'moustache' })}
    {Bust({ t, x: 194, y: 108, w: 25, h: 88, cloth: OR, ink: K, skin: PEAU[1], tone: 'n1', neck: 7 })}{Head({ t, x: 198, y: 79, s: 0.56, skin: PEAU[1], ink: K, hair: 'scarf', dye: '#241a26', hat: ROUGE, turn: -0.6, tilt: 5, mouth: 'smile' })}
    {Arm({ t, pts: [[232, 118, 8], [214, 136, 7], [184, 124, 5]], cloth: SAPHIR, ink: K, skin: PEAU[2], h: 'n1', fist: 5 })}{Arm({ t, pts: [[176, 128, 7], [170, 152, 6.5], [188, 160, 5]], cloth: OR, ink: K, skin: PEAU[1], h: 'n1', fist: 5 })}
    {/* the one who takes the picture, from behind */}
    <Sh d="M12 190C10 152 16 124 36 114L56 108H76C96 114 104 130 106 154L108 190Z" f={VERT} h={t('n2')} k={K} w={1.400} /><Sh d="M54 92H78V112Q66 122 54 112Z" f={PEAU[0]} h={t('k2')} k={K} w={0.9} />
    <Sh d="M38 74C36 44 50 32 66 32S96 44 94 74C94 92 84 102 66 102S38 92 38 74Z" f="#b9862f" h={t('c2')} k={K} w={1.300} /><Ln d="M46 52Q50 40 60 38M44 72Q44 60 48 54M88 70Q88 54 80 44" k={LUEUR} w={1.200} /><Sh d="M56 98C52 118 58 138 66 146C74 138 80 118 76 98Z" f="#b9862f" h={t('c2')} k={K} w={1.200} /><path d="M58 104H75" stroke={ROUGE} strokeWidth="4" />
    <Sh d={limb([[100, 146, 10], [122, 128, 8.5], [116, 96, 6]], false)} f={VERT} h={t('n1')} k={K} w={1.200} />
    <g transform="translate(116 78)"><Sh d="M-15 -11H15Q17 -11 17 -9V11Q17 13 15 13H-15Q-17 13 -17 11V-9Q-17 -11 -15 -11Z" f={K} /><path d="M-13 -7H13V9H-13Z" fill={BRUME} /><path d="M-7 9V-1Q-7 -5 -4 -5T-1 -1V9ZM1 9V-2Q1 -7 5 -7T9 -2V9Z" fill={OR} stroke={K} strokeWidth=".7" /><path d="M1 9V0H9V9Z" fill={SAPHIR} /></g>
    <Sh d={limb([[112, 100, 3], [106, 93, 2.6], [104, 86, 2.2]])} f={PEAU[0]} k={K} w={0.9} /><Sh d={limb([[118, 101, 3], [122, 96, 2.8], [125, 90, 2.3]])} f={PEAU[0]} k={K} w={0.9} /><Sh d="M108 99Q116 94 124 99L122 106H110Z" f={PEAU[0]} k={K} w={0.9} />
  </g>
);
