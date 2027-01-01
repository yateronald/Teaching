// Chapter 8: seen from the inside of a mailbox. The door opens, and the letter comes in with the snow.
import { limb, n1, smooth } from '../engrave';
import { ENCRE, GREGE, Ln, LUEUR, OR, own, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Arm, Bust, Head } from '../people';

const K = ENCRE, VERT = '#2f7a63';
/** The mouth of the box, `k` times bigger than at its end. */
const mouth = (k: number) => { const x = (v: number) => n1(300 + (v - 300) * k), y = (v: number) => n1(196 + (v - 196) * k); return `M${x(112)} ${y(296)}V${y(176)}C${x(112)} ${y(78)} ${x(196)} ${y(40)} ${x(300)} ${y(40)}S${x(488)} ${y(78)} ${x(488)} ${y(176)}V${y(296)}Z`; };
const spruce = (t: Tone, x: number, y: number, s: number) => <g key={`${x}`} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0V-14" stroke={K} strokeWidth="4" />{[0, 1, 2].map(i => <Sh key={i} d={`M${-22 + i * 5} ${-10 - i * 16}L0 ${-44 - i * 15}L${22 - i * 5} ${-10 - i * 16}Q0 ${-4 - i * 16} ${-22 + i * 5} ${-10 - i * 16}Z`} f="#33463f" h={t('e2')} k={K} w={1.200 / s} />)}<path d="M-9 -44L0 -74L6 -56Q0 -50 -9 -44ZM-15 -26l8 -10l6 8z" fill={PAPIER} /></g>;
const Out = ({ t }: { t: Tone }) => (
  <g>
    <path d="M80 20H520V310H80Z" fill="#e6d3a4" /><path d="M80 20H520V310H80Z" fill={t('o1')} /><circle cx="402" cy="112" r="24" fill="#fff6dc" stroke={OR} strokeWidth="1.400" />
    <Sh d={`${smooth([[80, 178], [130, 150], [180, 168], [250, 132], [320, 160], [390, 140], [450, 164], [520, 138]], false)}V310H80Z`} f="#8fa3a0" h={t('e2')} k={K} w={1.100} />
    <Sh d={`${smooth([[80, 206], [160, 196], [260, 204], [360, 192], [450, 202], [520, 190]], false)}V310H80Z`} f={PAPIER} h={t('g1')} k={K} w={1.200} />
    {[[352, 200, 0.72], [376, 206, 0.95], [470, 206, 0.85], [452, 200, 0.6]].map(([x, y, s]) => spruce(t, x, y, s))}
    {/* the house, and its smoke */}
    <Sh d="M398 206V176L424 156L450 176V206Z" f="#b5543c" h={t('k2')} k={K} w={1.200} /><path d="M390 180L424 152L458 180L452 184L424 162L396 184Z" fill={PAPIER} stroke={K} strokeWidth="1.200" /><Sh d="M408 180h12v12h-12zM430 184h11v22h-11z" f={LUEUR} k={K} w={1} /><Sh d="M434 164v-14h7v20z" f="#7d4a2a" k={K} w={1} /><path d="M437 146c-8 -8 6 -12 -2 -22c-4 -6 4 -10 2 -16" fill="none" stroke={K} strokeWidth="1.300" />
    {/* the van */}
    <Sh d="M96 236V196Q96 188 104 188H156Q162 188 166 194L176 212Q184 214 184 222V236Z" f={ROUGE} h={t('k2')} k={K} w={1.500} /><Sh d="M144 194H157Q160 194 162 198L169 212H144Z" f="#cfe0dc" k={K} w={1.200} /><path d="M96 214H140" stroke={PAPIER} strokeWidth="3.400" /><path d="M108 200h20v9h-20zM108 200l10 6l10 -6" fill={PAPIER} stroke={K} strokeWidth="1" /><path d="M96 190Q120 182 158 187" stroke="#fff" strokeWidth="5" strokeLinecap="round" />{[116, 166].map(x => <g key={x}><circle cx={x} cy="237" r="9.500" fill="#23211f" stroke={K} /><circle cx={x} cy="237" r="4" fill={GREGE} /></g>)}
    <Sh d={`${smooth([[80, 246], [150, 250], [240, 240], [330, 252], [430, 246], [520, 256]], false)}V310H80Z`} f={PAPIER} h={t('g1')} k={K} w={1.100} />
    {/* she who brings it */}
    <g>
      <Bust t={t} x={236} y={222} w={112} h={120} cloth={SAPHIR} ink={K} skin={PEAU[1]} tone="e2" neck={17} />
      <path d="M236 250V300" stroke={K} strokeWidth="1.500" />{[262, 280].map(y => <circle key={y} cx="244" cy={y} r="3" fill={OR} stroke={K} strokeWidth="1" />)}
      <path d="M150 238C190 262 214 280 226 304" fill="none" stroke={K} strokeWidth="9" /><path d="M150 238C190 262 214 280 226 304" fill="none" stroke="#8a5a2e" strokeWidth="6" />
      <Head t={t} x={238} y={162} s={1.16} skin={PEAU[1]} ink={K} hair="beanie" dye="#3a1d14" hat={ROUGE} turn={0.55} mouth="smile" shade="k2" />
      <Sh d="M199 208C208 222 264 224 274 206L286 226C274 252 204 254 190 230Z" f={VERT} h={t('e2')} k={K} w={1.500} /><path d="M197 217q38 20 80 -2M193 226q42 22 90 -2" fill="none" stroke={K} strokeWidth="1.100" /><Sh d="M252 236L272 232L282 270L258 274Z" f={VERT} h={t('e2')} k={K} w={1.400} /><path d="M259 274l-1 9M265 273l0 9M271 272l1 9M277 271l2 8" stroke={VERT} strokeWidth="3" /><path d="M255 246l19 -4M257 256l20 -4" stroke={K} strokeWidth="1" />
    </g>
    <g className="eq-flurry" fill="#fffdf6">{[[132, 90, 3], [170, 60, 2.400], [196, 112, 2], [300, 70, 3], [330, 116, 2.400], [360, 84, 3.400], [440, 74, 2.400], [472, 128, 3], [410, 60, 2], [276, 100, 2.400], [150, 142, 2.600], [340, 176, 2.400], [476, 176, 2.400], [122, 172, 2.200], [388, 190, 2]].map(([x, y, r]) => <circle key={`${x}.${y}`} cx={x} cy={y} r={r} />)}</g>
  </g>
);
export const Boite = (side: 0 | 1): Drawing => t => (
  <g>
    {/* the tin tube: ring after ring */}
    <path d="M-10 -10H610V430H-10Z" fill="#2c221c" />
    {[1.86, 1.62, 1.42, 1.26, 1.13].map((k, i) => <g key={k}><path d={mouth(k)} fill={['#33271f', '#3d2e24', '#4a372a', '#5a4231', '#6d4f39'][i]} stroke={K} strokeWidth="1.600" /><path d={mouth(k)} fill={t(`e${Math.max(1, 4 - i)}`)} /></g>)}
    {/* its floor */}
    <path d="M112 296H488L720 440H-120Z" fill="#7d5a3f" stroke={K} strokeWidth="1.600" /><path d="M112 296H488L720 440H-120Z" fill={t('k2')} />{[-3, -2, -1, 0, 1, 2, 3].map(i => <path key={i} d={`M${300 + i * 54} 296L${300 + i * 118} 440`} stroke="#4a3322" strokeWidth="1.300" />)}<path d="M150 296H450L560 440H40Z" fill={LUEUR} opacity=".3" />
    <clipPath id={own(t, 'e2')}><path d={mouth(1)} /></clipPath>
    <g clipPath={`url(#${own(t, 'e2')})`}><Out t={t} /></g>
    <path d={mouth(1)} fill="none" stroke={K} strokeWidth="9" /><path d={mouth(1)} fill="none" stroke="#b9b0a0" strokeWidth="5.500" /><path d={mouth(1.012)} fill="none" stroke="#f1ece0" strokeWidth="1.500" />
    {/* rivets, and the small door that hangs */}
    {[[150, 82], [240, 32], [360, 32], [450, 82]].map(([x, y]) => <circle key={x} cx={300 + (x - 300) * 1.13} cy={196 + (y - 196) * 1.13} r="3.400" fill="#b9b0a0" stroke={K} strokeWidth="1.100" />)}
    <Sh d="M120 297H480L470 311H130Z" f="#8b8f98" h={t('e2')} k={K} w={1.400} />
    {/* what has already come */}
    <g><path d="M40 330L150 308L176 336L58 362Z" fill={K} opacity=".35" /><Sh d="M34 324L146 302L172 330L54 356Z" f={PAPIER} h={t('g1')} k={K} w={1.400} /><path d="M34 324L108 326L146 302" fill="none" stroke={K} strokeWidth="1.200" /></g>
    {/* the parcel: something is coming out of it */}
    {side === 1 && <><path d="M470 420L486 378H600V426H470Z" fill={K} opacity=".35" />
      <Sh d="M486 372L594 366L608 424H480Z" f="#c79a62" h={t('k1')} k={K} w={1.600} /><Sh d="M486 372L500 352L600 346L594 366Z" f="#dcb47c" h={t('k1')} k={K} w={1.500} /><path d="M540 349L536 369L540 424" fill="none" stroke={K} strokeWidth="1.400" /><path d="M547 348.500L546 368.500L551 424" fill="none" stroke={K} strokeWidth="1.400" />
      <Sh d={`${limb([[500, 366, 9], [478, 370, 11], [462, 388, 11], [452, 404, 11]], false)}Z`} f={OR} h={t('k1')} k={K} w={1.500} /><Ln d="M488 360l5 18M476 360l8 18M466 370l14 14M457 380l18 11M448 392l19 9" k="#8a5a14" w={1.300} /><Ln d="M444 398l-7 11M449 402l-6 12M455 406l-4 12M461 409l-2 11" k={OR} w={2.400} /></>}
    {/* the letter, and the arm that brings it */}
    <path d="M330 366L592 358L584 92L596 96L604 372L336 380Z" fill={K} opacity=".3" />
    <Arm t={t} pts={[[186, 262, 30], [256, 306, 24], [312, 330, 17]]} cloth={SAPHIR} ink={K} skin={PEAU[1]} h="e2" fist={0} />
    <Sh d="M326 336C340 322 362 326 368 338C372 350 356 358 340 354Z" f={ROUGE} h={t('k2')} k={K} w={1.500} />
    <Sh d="M322 92L584 84L588 356L330 364Z" f="#fffdf6" k={K} w={1.700} /><path d="M329 99L577 91.500L581 349L336 357Z" fill="none" stroke={OR} strokeWidth="1.200" />
    <g transform="rotate(-2 556 116)"><Sh d="M540 98H570V132H540Z" f="#cfe0dc" k={K} w={1.200} /><path d="M540 98H570V132H540Z" fill="none" stroke={PAPIER} strokeWidth="3" strokeDasharray="2.400 2.600" /><path d="M546 122C546 110 552 106 562 104L566 108L560 111C560 120 554 126 546 122Z" fill={ROUGE} stroke={K} strokeWidth="1" /></g><Ln d="M508 104q5 -4 10 0t10 0t10 0t10 0M508 111q5 -4 10 0t10 0t10 0t10 0M508 118q5 -4 10 0t10 0t10 0t10 0" k={K} w={1.100} />
    <Sh d="M300 316L322 310L332 344L306 352Z" f={PAPIER} h={t('g2')} k={K} w={1.500} />
    <Sh d="M318 312C326 308 334 312 338 318C346 316 360 318 363 325C365 333 354 336 344 334C344 343 336 349 327 346Z" f={ROUGE} h={t('k2')} k={K} w={1.600} />
    {side === 0 && <path d="M-2 340H302V421H-2Z" fill={K} />}
  </g>
);
