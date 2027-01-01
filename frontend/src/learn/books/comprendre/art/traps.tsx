// The eight traps, as eight seals: one object, two inks, one touch of red.
import { memo } from 'react';
import type { Trap } from '../types';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, Picture, ROUGE, Sh, type Drawing } from './kit';

export const TRAPS: Record<Trap, { fr: string; en: string; what: string }> = {
  echo: { fr: 'L’écho', en: 'the echo', what: 'A word of the document, in another sense.' },
  intrus: { fr: 'L’intrus', en: 'the intruder', what: 'Perhaps true, but nobody said it.' },
  filet: { fr: 'Le filet', en: 'the net', what: 'It says more than the document does.' },
  miette: { fr: 'La miette', en: 'the crumb', what: 'A detail that is true, and is not the answer.' },
  miroir: { fr: 'Le miroir', en: 'the mirror', what: 'The very opposite, in familiar words.' },
  voisin: { fr: 'Le voisin', en: 'the neighbour', what: 'Right words, wrong person.' },
  calendrier: { fr: 'Le calendrier', en: 'the calendar', what: 'Right fact, wrong moment.' },
  lune: { fr: 'La demi-lune', en: 'the half-moon', what: 'Half of it is true.' },
};
const DISC = 'M30 2A28 28 0 1 1 29.900 2Z';
const DRAW: Record<Trap, Drawing> = {
  // Two cliffs; the call goes over, and comes back smaller.
  echo: t => <><path d={DISC} fill={BRUME} /><Sh d="M3 38L9 22L15 27L20 44L18 55A28 28 0 0 1 3 38Z" f={AZUR} h={t('n3u')} k={NUIT} w={1.3} /><Sh d="M57 38L51 18L44 25L40 44L43 54.500A28 28 0 0 0 57 38Z" f={AZUR} h={t('n2u')} k={NUIT} w={1.3} /><Ln d="M22 17Q27 23 22 30M27 14Q34 23 27 34M32 11Q41 23 32 38" k={NUIT} w={2.2} /><Ln d="M37 31Q34 34 37 38M41 29Q36 34 41 40" k={ROUGE} w={2} /></>,
  // A nest: three eggs, and one that is not from here.
  intrus: t => <><path d={DISC} fill={BRUME} /><Sh d="M14 32C14 22 20 16 24 20C28 24 28 32 26 38H16Z" f={PAPIER} h={t('n1d')} k={NUIT} w={1.3} /><Sh d="M46 32C46 22 40 17 36 20C32 24 32 32 34 38H44Z" f={PAPIER} h={t('n1d')} k={NUIT} w={1.3} /><Sh d="M21 34C21 20 26 12 30.500 12C35 12 40 20 40 34C38 42 23 42 21 34Z" f={ROUGE} k={NUIT} w={1.4} /><path d="M23.500 23L27 20L30.500 23L34 20L37.500 23M21.500 30.500L26 27.500L30.500 30.500L35 27.500L39.500 30.500" fill="none" stroke={PAPIER} strokeWidth="1.800" strokeLinejoin="round" /><Sh d="M7 34Q30 44 53 34Q52 50 30 52Q8 50 7 34Z" f={OR} h={t('n2z')} k={NUIT} w={1.3} /><Ln d="M8 37Q26 50 46 48M12 45Q32 50 52 38M5 33L14 40M55 33L45 40M20 40Q30 47 42 41M3 38L10 37M57 39L50 38" k={NUIT} w={0.9} /></>,
  // The net has caught everything, the boot too.
  filet: t => <><path d={DISC} fill={BRUME} /><path d="M3 24A28 28 0 0 0 57 24Q50 20 43 24T30 24T17 24T3 24Z" fill={AZUR} /><path d="M3 24A28 28 0 0 0 57 24Q50 20 43 24T30 24T17 24T3 24Z" fill={t('n1')} /><Sh d="M22 34Q30 28 38 34L43 30V41L38 37Q30 43 22 34Z" f={PAPIER} k={NUIT} w={1.2} /><circle cx="27" cy="34" r="1.100" fill={NUIT} /><Sh d="M27 43H34V48L39 50V53H27Z" f={ROUGE} k={NUIT} w={1.200} /><Ln d="M12 14C12 40 20 56 30 57C40 56 48 40 48 14M20 14C20 38 25 54 30 57M30 14V57M40 14C40 38 35 54 30 57M12 22Q30 30 48 22M13 31Q30 40 47 31M16 40Q30 49 44 40M21 49Q30 54 39 49" k={NUIT} w={1.1} /><Ln d="M12 14Q30 20 48 14" k={OR} w={3.4} /><Ln d="M12 14L30 3L48 14" k={NUIT} w={1.2} /></>,
  // The loaf, and what one is given.
  miette: t => <><path d={DISC} fill={GREGE} /><path d="M4 42H56A28 28 0 0 1 4 42Z" fill={PAPIER} /><path d="M4 42H56A28 28 0 0 1 4 42Z" fill={t('n1')} /><Sh d="M7 40C4 26 13 19 24 19S42 26 40 40C40 44 7 44 7 40Z" f={OR} h={t('n2d')} k={NUIT} w={1.400} /><Ln d="M14 24Q18 30 16 36M23 21Q27 28 25 35M32 23Q35.500 28 33.500 35" k={LUEUR} w={3} /><Ln d="M12.500 25Q16 30 14.300 36M21.500 21.500Q25 28 23.300 35M30.500 23Q34 28 32.300 35" k={NUIT} w={0.9} /><path d="M42 47l3.600 -2.200l3 2.400l-1.800 3.600l-4 .2Z" fill={ROUGE} stroke={NUIT} strokeWidth=".9" strokeLinejoin="round" /><Ln d="M44 53.500h7" k={NUIT} w={0.8} /></>,
  // The hand mirror: the arrow goes the other way.
  miroir: t => <><path d={DISC} fill={GREGE} /><path d={DISC} fill={t('n1u')} /><Sh d="M27 40H33L34.500 57H25.500Z" f={OR} h={t('n2')} k={NUIT} w={1.300} /><ellipse cx="30" cy="25" rx="18" ry="19" fill={OR} stroke={NUIT} strokeWidth="1.400" /><ellipse cx="30" cy="25" rx="14" ry="15" fill={BRUME} stroke={NUIT} strokeWidth="1.100" /><path d="M19 34A14 15 0 0 0 43 31L34 11A14 15 0 0 0 19 34Z" fill={PAPIER} /><Ln d="M38 21H25M29 17L24.500 21L29 25" k={NUIT} w={2.300} /><Ln d="M22 31H35M31 27L35.500 31L31 35" k={ROUGE} w={2.300} /></>,
  // Two doors, side by side.
  voisin: t => <><path d={DISC} fill={GREGE} /><path d="M6.500 45H53.500A28 28 0 0 1 6.500 45Z" fill={NUIT} /><Sh d="M12 45V19Q12 13 18 13H22Q28 13 28 19V45Z" f={AZUR} h={t('n2')} k={NUIT} w={1.400} /><Sh d="M32 45V19Q32 13 38 13H42Q48 13 48 19V45Z" f={ROUGE} k={NUIT} w={1.400} /><path d="M35.500 42V30H44.500V42Z" fill="none" stroke={NUIT} strokeWidth="1" /><path d="M15.500 42V30H24.500V42Z" fill="none" stroke={NUIT} strokeWidth="1" /><circle cx="20" cy="22" r="4.600" fill={PAPIER} stroke={NUIT} /><circle cx="40" cy="22" r="4.600" fill={PAPIER} stroke={NUIT} /><path d="M18.500 20.500L20.500 19V25M38 20.200Q40 18 41.800 20.200Q42 22 38 25H42" fill="none" stroke={NUIT} strokeWidth="1.300" /><circle cx="25.500" cy="33" r="1.300" fill={OR} /><circle cx="45.500" cy="33" r="1.300" fill={OR} /></>,
  // A page is torn off: it was yesterday.
  calendrier: t => <><path d={DISC} fill={BRUME} /><path d={DISC} fill={t('n1u')} /><Sh d="M14 14H46V50H14Z" f={PAPIER} k={NUIT} w={1.400} /><Sh d="M14 11H46V21H14Z" f={ROUGE} k={NUIT} w={1.400} /><Ln d="M21 8V15M39 8V15" k={NUIT} w={2.600} /><path d="M20 31.500L24.500 28V42M30 28H39.500L33.500 42" fill="none" stroke={NUIT} strokeWidth="2.600" /><Sh d="M46 33L46 50H22Q34 50 46 33Z" f={AZUR} h={t('n3u')} k={NUIT} w={1.200} /></>,
  // One half is lit.
  lune: t => <><path d={DISC} fill={NUIT} /><circle cx="30" cy="30" r="17" fill="#23406b" stroke={AZUR} strokeWidth=".8" /><path d="M30 13A17 17 0 0 0 30 47Z" fill={LUEUR} /><path d="M30 13A17 17 0 0 1 30 47Z" fill={t('a1')} /><g fill={OR}><circle cx="22" cy="24" r="2.600" /><circle cx="25" cy="35" r="3.400" /><circle cx="19" cy="33" r="1.500" /></g><g fill={LUEUR}><circle cx="49" cy="17" r="1" /><circle cx="10" cy="16" r="1.200" /><circle cx="47" cy="46" r="1.200" /></g><Ln d="M30 9V51" k={ROUGE} w={1.500} /></>,
};
export const Emblem = memo(function Emblem({ trap }: { trap: Trap }) {
  return <Picture box="0 0 60 60" at="xMidYMid meet" className="eq-emblem" draw={t => <>{DRAW[trap](t)}<circle cx="30" cy="30" r="28" fill="none" stroke={NUIT} strokeWidth="2" /></>} />;
});
