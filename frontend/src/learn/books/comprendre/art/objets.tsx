// What lies on a desk on the morning of the exam, and what there is in a bag.
import { waver } from './engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing } from './kit';
import { Head } from './people';

const K = NUIT;
/** The desk of chapter 12, from above. 300 × 190. */
export const pupitre: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#8a5a33" /><path d="M0 0H300V190H0Z" fill={t('k2')} /><path d="M0 178H300V190H0Z" fill="#5c3420" /><path d="M0 178H300" stroke={K} strokeWidth="1.400" />
    <path d="M96 -6H196L260 196H150Z" fill={LUEUR} opacity=".2" />
    {/* the invitation, folded twice */}
    <g transform="translate(50 62) rotate(-5)"><path d="M-36 -52H38V54H-36Z" fill={K} opacity=".35" /><Sh d="M-39 -56H35V50H-39Z" f={PAPIER} k={K} w={1.300} /><path d="M-39 -20H35V15H-39Z" fill={t('b1')} /><Ln d="M-39 -20H35M-39 15H35" k={GREGE} w={1.200} /><path d="M-31 -48H-13V-39H-31Z" fill={SAPHIR} /><Ln d="M-8 -46H24M-8 -41H14M-31 -30H20M-31 -12H26M-31 -6H18M-31 24H26M-31 30H22" k={K} w={1.700} o={0.75} /><path d="M-31 1H8V10H-31Z" fill={LUEUR} stroke={K} strokeWidth=".8" /><Ln d="M-27 5.500H3" k={K} w={2} /><Ln d="M4 42q5 -10 8 -3t7 -4t6 -1" k={SAPHIR} w={1.500} /></g>
    {/* the identity card, with a face on it */}
    <g transform="translate(45 148) rotate(7)"><path d="M-30 -18H33V23H-30Z" fill={K} opacity=".35" /><Sh d="M-32 -18Q-32 -21 -29 -21H28Q31 -21 31 -18V17Q31 20 28 20H-29Q-32 20 -32 17Z" f={BRUME} h={t('a1')} k={K} w={1.300} /><Sh d="M-28 -11H-7V15H-28Z" f="#e9d9a8" k={K} w={1} />{Head({ t, x: -17.5, y: 1.5, s: 0.22, skin: PEAU[1], ink: K, hair: 'curls', dye: '#241a26', mouth: 'flat' })}<path d="M-28 -17H27V-13H-28Z" fill={ROUGE} /><Ln d="M-2 -7H24M-2 -1H16M-2 5H22M-2 12H10" k={K} w={1.700} o={0.8} /></g>
    {/* the sheet of answers, a pencil, a rubber */}
    <g transform="translate(139 82) rotate(2)"><path d="M-37 -62H42V68H-37Z" fill={K} opacity=".35" /><Sh d="M-41 -66H38V64H-41Z" f="#fffdf6" k={K} w={1.400} /><path d="M-34 -59H31V-50H-34Z" fill={SAPHIR} /><Ln d="M-30 -54.500H-4" k={PAPIER} w={1.800} />
      {Array.from({ length: 10 }, (_, r) => [0, 1].map(c => <g key={`${r}${c}`} transform={`translate(${-31 + c * 35} ${-41 + r * 10.2})`}><path d="M-2 0h3.500" stroke={K} strokeWidth="1.300" />{[0, 1, 2, 3].map(k => <circle key={k} cx={8 + k * 6.2} cy="0" r="2.400" fill={c * 10 + r < 13 && (r * 3 + c * 2 + 1) % 4 === k ? K : 'none'} stroke={K} strokeWidth=".8" />)}</g>))}
    </g>
    <g transform="translate(170 122) rotate(-62)"><path d="M-44 0H30L40 4L30 8H-44Z" fill={K} opacity=".35" /><path d="M-46 -3.600H26L37 0L26 3.600H-46Z" fill={OR} stroke={K} strokeWidth="1.300" strokeLinejoin="round" /><path d="M26 -3.600L37 0L26 3.600Z" fill={PAPIER} stroke={K} strokeWidth="1" /><path d="M33 -1.400L37 0L33 1.400Z" fill={K} /><path d="M-46 -3.600h-6q-3 3.600 0 7.200h6z" fill={ROUGE} stroke={K} strokeWidth="1.100" /><path d="M-45 0H25" stroke="#8a5a1c" strokeWidth="1" /></g>
    {/* the headphones, and their wire */}
    <Ln d="M214 92C206 120 196 128 200 146S176 168 188 196" k={K} w={3.400} /><Ln d="M214 92C206 120 196 128 200 146S176 168 188 196" k={GREGE} w={1.600} />
    <g transform="translate(246 62)"><path d="M-30 32C-44 -12 -28 -44 4 -44C36 -44 52 -12 38 32" fill="none" stroke={K} strokeWidth="14" opacity=".3" /><path d="M-34 30C-46 -16 -30 -47 0 -47C30 -47 46 -16 34 30" fill="none" stroke={K} strokeWidth="13" /><path d="M-34 30C-46 -16 -30 -47 0 -47C30 -47 46 -16 34 30" fill="none" stroke={SAPHIR} strokeWidth="10" /><path d="M-22 -39C-8 -50 8 -50 22 -39" fill="none" stroke={AZUR} strokeWidth="2" strokeLinecap="round" />
      {[-1, 1].map(k => <g key={k} transform={`translate(${k * 31} 26) rotate(${k * -9})`}><Sh d="M-13 -19C-13 -25 13 -25 13 -19V19C13 25 -13 25 -13 19Z" f="#23304a" h={t('a2')} k={K} w={1.600} /><Sh d={k > 0 ? 'M-13 -18C-21 -16 -21 16 -13 18Z' : 'M13 -18C21 -16 21 16 13 18Z'} f={GREGE} k={K} w={1.400} /><circle r="7" fill={OR} stroke={K} strokeWidth="1.200" /><circle r="3" fill={LUEUR} /></g>)}
      <g fill="none" strokeLinecap="round">{[-5, 0, 5].map(y => <path key={y} d={waver(-15, 15, 28 + y, 5, x => 2.4 * (1 - Math.abs(x) / 17))} stroke={y ? AZUR : LUEUR} strokeWidth="1.600" />)}</g></g>
    {/* a watch, which will stay in the bag */}
    <g transform="translate(228 146) rotate(-14)"><path d="M-7 -33H7L9 -14H-9ZM-7 33H7L9 14H-9Z" fill="#23304a" stroke={K} strokeWidth="1.300" /><Ln d="M-3 -28h6M-3 -23h6M0 20v.1M0 25v.1M0 30v.1" k={AZUR} w={1.400} /><Sh d="M-14 -11Q-14 -15 -10 -15H10Q14 -15 14 -11V11Q14 15 10 15H-10Q-14 15 -14 11Z" f="#14294c" k={K} w={1.500} /><path d="M-10 -11H10V11H-10Z" fill="#0d1a30" /><path d="M-6 -8.500h4.500v7h-4.500zM1.500 -8.500h4.500v7h-4.500zM1.500 -5h4.500M-6 1.500h4.500v7h-4.500zM1.500 1.500h4.500v7h-4.500z" stroke={LUEUR} strokeWidth="1.300" fill="none" /></g>
    {/* a bottle, lying down */}
    <g transform="translate(262 158) rotate(-64)"><Sh d="M-26 -9H8C14 -9 16 -5 20 -5V5C16 5 14 9 8 9H-26Q-30 9 -30 5V-5Q-30 -9 -26 -9Z" f="#bcd8e4" h={t('a1')} k={K} w={1.300} /><path d="M-26 1Q-10 -3 8 1T18 1V4C15 4 14 8 8 8H-26Q-29 8 -29 5V1Z" fill={AZUR} /><Sh d="M20 -6H28V6H20Z" f={ROUGE} k={K} w={1.200} /><path d="M-20 -9V9M-4 -9V9" stroke={K} strokeWidth="1" /><path d="M-22 -5H-8" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></g>
  </g>
);
