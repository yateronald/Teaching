// Everything there is to read in chapter 13, spread out on a table. 300 × 322.
import { Ln, AZUR, BRUME, ENCRE, GREGE, LUEUR, OR, PAPIER, ROUGE, SAPHIR, Sh, type Drawing } from './kit';
import type { ReactElement } from 'react';

const K = ENCRE, VERT = '#2f7a63';
const Paper = ({ at, d, f = '#fffdf6', children }: { at: string; d: string; f?: string; children?: ReactElement | ReactElement[] }) => <g transform={at}><path d={d} fill={K} opacity=".38" transform="translate(4 5)" /><Sh d={d} f={f} k={K} w={1.400} />{children}</g>;
const rows = (x: number, y: number, w: number, n: number, gap = 5) => Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}H${x + w - ((i * 7) % 5) * 2 - (i === n - 1 ? w * 0.4 : 0)}`).join('');
export const pile: Drawing = t => (
  <g>
    <path d="M0 0H300V322H0Z" fill="#8a5a33" /><path d="M0 0H300V322H0Z" fill={t('k2')} /><Ln d="M0 64H300M0 140H300M0 212H300M0 282H300M80 0V64M210 64V140M60 140V212M240 140V212M130 212V282M180 282V322" k="#3a2214" w={1.500} o={0.7} />
    <path d="M150 -10L330 -10L330 190L60 340L-20 340Z" fill={LUEUR} opacity=".16" />
    {/* the whale, which sings a little too high */}
    <Paper at="translate(196 20) rotate(7)" d="M0 0H92V74H0Z" f={BRUME}><path d="M4 4H88V54H4Z" fill={SAPHIR} /><path d="M4 4H88V54H4Z" fill={t('a1')} /><Sh d="M14 32C18 18 40 12 56 20C66 24 70 28 76 24C76 18 80 14 86 14C84 20 84 24 80 28C74 40 60 46 40 44C26 44 14 42 14 32Z" f="#23304a" h={t('a1')} k={PAPIER} w={1.100} /><path d="M15 35C24 40 40 40 50 36C44 44 22 44 15 35Z" fill={PAPIER} /><Ln d="M18 38L48 38M24 41H42" k={K} w={0.8} /><circle cx="26" cy="28" r="1.800" fill={PAPIER} /><Ln d="M28 14q-4 -6 -9 -4M28 14q3 -7 9 -5" k={PAPIER} w={1.600} /><Ln d="M8 62H70M8 67H50" k={K} w={1.700} /></Paper>
    {/* a newspaper: a man, an ass, a thousand kilometres */}
    <Paper at="translate(16 16) rotate(-5)" d="M0 0H132V150H0Z" f="#f5efdf"><text x="66" y="17" textAnchor="middle" fontSize="11.800" fill={K} fontFamily="var(--bk-display)">Le Courrier des plaines</text><Ln d="M6 23H126M6 25.500H126" k={K} w={1} /><path d="M6 31H126V96H6Z" fill="#f3dfae" /><path d="M6 76H126V96H6Z" fill="#b9a06a" /><path d="M6 31H126V96H6Z" fill={t('o1')} stroke={K} strokeWidth="1" /><circle cx="104" cy="45" r="7.500" fill={PAPIER} stroke={K} strokeWidth="1" />
      <Sh d="M55 90L57 72C50 70 49 58 54 55C64 51 84 52 92 55C96 48 97 42 101 40L99 31L105 36L110 31L109 40C114 43 117 50 120 55C121 60 115 62 111 59C107 58 105 60 103 64C100 70 97 72 96 74L97 90H91L89 76C82 78 72 78 66 76L62 90Z" f="#8d8676" h={t('e1')} k={K} w={1.200} /><path d="M120 55C121 60 115 62 111 59C111 55 116 52 120 55Z" fill={PAPIER} stroke={K} strokeWidth=".9" /><circle cx="107.500" cy="47" r="1.300" fill={K} /><path d="M52 58Q44 64 46 74" fill="none" stroke={K} strokeWidth="1.600" /><path d="M66 50H84L86 64H64Z" fill={ROUGE} stroke={K} strokeWidth="1" /><Ln d="M110 58Q50 84 34 62" k={K} w={1} />
      <Sh d="M26 90L28 70L24 56Q28 48 34 51L37 60L35 72L40 90H35L31 76L31 90Z" f={SAPHIR} k={K} w={1} /><circle cx="31" cy="45" r="4.500" fill="#f0c8a6" stroke={K} strokeWidth="1" /><path d="M23 43H39L35 38H27Z" fill={OR} stroke={K} strokeWidth="1" /><Ln d={rows(6, 103, 56, 9) + rows(70, 103, 56, 9)} k={K} w={1.700} o={0.75} /></Paper>
    {/* the sign of the bench */}
    <Paper at="translate(160 118) rotate(4)" d="M0 0H122V52H0Z" f={VERT}><path d="M4 4H118V48H4Z" fill="none" stroke={PAPIER} strokeWidth="1.400" /><text x="61" y="24" textAnchor="middle" fontSize="14.200" fill={PAPIER} fontFamily="var(--bk-display)">Peinture fraîche</text><Ln d="M24 34H98M36 40H86" k={PAPIER} w={1.800} /></Paper>
    {/* an open book, and its three dots */}
    <g transform="translate(150 206) rotate(-3)"><path d="M-8 4Q30 -6 64 6Q100 -6 138 4V100Q100 90 64 102Q30 90 -8 100Z" fill={K} opacity=".38" transform="translate(5 6)" /><Sh d="M-8 4Q30 -6 64 6Q100 -6 138 4V100Q100 90 64 102Q30 90 -8 100Z" f={ROUGE} k={K} w={1.500} /><Sh d="M-2 2Q32 -8 64 6V96Q32 84 -2 94Z" f="#fffdf6" k={K} w={1.200} /><Sh d="M132 2Q98 -8 64 6V96Q98 84 132 94Z" f="#fffdf6" k={K} w={1.200} /><path d="M52 2Q60 3 64 6V96Q58 92 52 91ZM76 2Q68 3 64 6V96Q70 92 76 91Z" fill={t('g2v')} /><Ln d={rows(8, 14, 42, 13, 5.800) + rows(80, 14, 42, 9, 5.800)} k={K} w={1.700} o={0.75} /><path d="M90 74h.1M98 74h.1M106 74h.1" stroke={ROUGE} strokeWidth="5" strokeLinecap="round" /></g>
    {/* a letter, with something musical about it */}
    <Paper at="translate(20 180) rotate(6)" d="M0 0H112V78H0Z" f="#e9dcc0"><path d="M0 0L56 44L112 0" fill="#dccba6" stroke={K} strokeWidth="1.300" strokeLinejoin="round" /><path d="M0 78L42 33M112 78L70 33" stroke={K} strokeWidth="1" /><circle cx="56" cy="42" r="10" fill={ROUGE} stroke={K} strokeWidth="1.200" /><path d="M54 47V37L60 35.500V45" fill="none" stroke={PAPIER} strokeWidth="1.600" /><ellipse cx="52.500" cy="47" rx="2.200" ry="1.700" fill={PAPIER} /><ellipse cx="58.500" cy="45" rx="2.200" ry="1.700" fill={PAPIER} /></Paper>
    {/* the note on the fridge */}
    <Paper at="translate(84 250) rotate(-9)" d="M0 0H62V58H0Z" f="#f7dd6b"><text x="31" y="17" textAnchor="middle" fontSize="12" fill={K} fontFamily="var(--bk-display)">Pour Malik</text><Ln d={rows(8, 27, 46, 5, 5.400)} k={SAPHIR} w={1.700} /></Paper>
    {/* the keys that no longer open anything */}
    <g fill="none" stroke={K} strokeWidth="5.400" strokeLinecap="round"><circle cx="30" cy="290" r="9" /><path d="M37 296L58 312M50 306l-4 6M56 310l-4 5" /></g><g fill="none" stroke={GREGE} strokeWidth="2.800" strokeLinecap="round"><circle cx="30" cy="290" r="9" /><path d="M37 296L58 312M50 306l-4 6M56 310l-4 5" /></g>
    <g fill="none" stroke={K} strokeWidth="5.400" strokeLinecap="round"><path d="M22 282L8 268M15 275l5 -5" /><circle cx="5" cy="263" r="7" /></g><g fill="none" stroke={OR} strokeWidth="2.800" strokeLinecap="round"><path d="M22 282L8 268M15 275l5 -5" /><circle cx="5" cy="263" r="7" /></g>
    {/* the pencil that will choose */}
    <g transform="translate(150 176) rotate(38)"><path d="M-70 2H20L32 6L20 10H-70Z" fill={K} opacity=".35" /><path d="M-72 -4H18L31 0L18 4H-72Z" fill={SAPHIR} stroke={K} strokeWidth="1.400" strokeLinejoin="round" /><path d="M18 -4L31 0L18 4Z" fill={PAPIER} stroke={K} strokeWidth="1" /><path d="M27 -1.400L31 0L27 1.400Z" fill={K} /><path d="M-72 0H18" stroke={AZUR} strokeWidth="1.400" /></g>
  </g>
);
