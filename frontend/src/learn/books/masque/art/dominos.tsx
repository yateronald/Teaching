// The six masks that a reader can choose at the door. 100 by 60 around 0 0.
import type { ReactNode } from 'react';
import { At, C, dots, O, P, S, star, Sym } from './kit';

const HALF = 'M0 -10Q14 -22 34 -20Q48 -18 50 -8Q50 14 34 20Q18 24 8 10Q4 5 0 5Z', EYE = 'M12 -2Q20 -12 34 -8Q38 -6 40 -3Q34 8 24 7Q15 6 12 -2Z';
const Base = ({ f, g }: { f: string; g?: string }) => <><Sym><S d={HALF} f={f} e={0} /></Sym>{g && <P d={HALF} f={g} />}</>;
const Eyes = () => <Sym><P d={EYE} f="n" /></Sym>;
export const DOMINOS: Record<string, { fr: string; en: string; draw: () => ReactNode }> = {
  chat: { fr: 'le chat', en: 'the cat', draw: () => <><Sym><S d="M16 -17L26 -42L42 -15Z" f="v" /><P d="M23 -19L27 -33L36 -17Z" f="h" /></Sym><Base f="v" g="q" /><Eyes /><Sym><path d="M10 14L38 24M10 18L30 32" stroke={C.v} strokeWidth="1.600" /></Sym><P d="M-5 7H5L0 13Z" f="h" /></> },
  soleil: { fr: 'le soleil', en: 'the sun', draw: () => <>{Array.from({ length: 11 }, (_, i) => <path key={i} d="M-6 -20L0 -46L6 -20Z" fill={i % 2 ? C.x : C.l} transform={`rotate(${-80 + i * 16})`} />)}<Base f="l" g="x" /><Eyes /><P d={star(0, -8, 5, 8, 0.5)} f="w" /></> },
  lune: { fr: 'la lune', en: 'the moon', draw: () => <><path d="M-18 -26a20 20 0 1 0 36 0a17 17 0 1 1 -36 0Z" fill={C.i} transform="translate(0 -8)" /><Base f="y" g="#463c8e" /><Eyes /><P d={`${star(-41, 6, 5)}${star(-26, -16, 4)}${star(41, 6, 5)}${star(26, -16, 4)}`} f="l" /></> },
  oiseau: { fr: 'l’oiseau', en: 'the bird', draw: () => <><Sym><S d="M30 -16Q48 -34 72 -34Q62 -26 64 -22Q54 -20 56 -14Q48 -12 46 -4Z" f="z" /></Sym><Base f="z" g="y" /><Eyes /><S d="M-8 -4H8L0 30Z" f="l" /><P d="M0 -4H8L0 30Z" f="x" /></> },
  coeur: { fr: 'le cœur', en: 'the heart', draw: () => <><Sym><S d="M0 -12Q12 -36 34 -30Q56 -24 48 0Q40 22 0 36Z" f="h" e={0} /></Sym><P d="M0 -12Q12 -36 34 -30Q56 -24 48 0Q40 22 0 36Z" f="r" /><Eyes /><P d="M-40 -14Q-34 -26 -20 -24Q-32 -20 -36 -10Z" f="b" /></> },
  arlequin: { fr: 'l’arlequin', en: 'the harlequin', draw: () => <><Base f="i" /><P d="M0 -10Q14 -22 24 -21L12 -2L0 5ZM34 -20Q48 -18 50 -8L46 6L36 -6ZM30 8L40 -2L42 16Q36 20 30 21Z" f="r" /><P d="M0 -10Q-14 -22 -24 -21L-12 -2L0 5ZM-34 -20Q-48 -18 -50 -8L-46 6L-36 -6ZM-30 8L-40 -2L-42 16Q-36 20 -30 21Z" f="n" /><Eyes /><P d={dots(-46, -30, 92, 2, 23, 3)} f="l" /></> },
};
export type Domino = keyof typeof DOMINOS;
export const DominoPic = ({ id, className }: { id: string; className?: string }) => { const d = DOMINOS[id] ?? DOMINOS.chat; return <svg viewBox="-76 -56 152 96" className={className} aria-hidden="true"><d.draw /></svg>; };
export const OnStick = ({ id, x = 0, y = 0, s = 1, r = 0 }: { id: string; x?: number; y?: number; s?: number; r?: number }) => { const d = DOMINOS[id] ?? DOMINOS.chat; return <At x={x} y={y} s={s} r={r}><S d="M44 0H49V110H44Z" f="x" /><O x={46.5} y={112} r={5} f="l" sh={2} /><d.draw /></At>; };
