// The Vernets at their table, on a rainy Sunday: the picture above each of their scenes. 300 by 100.
import type { ReactNode } from 'react';
import { ink } from './ink';
import { A, C, F, L, X } from './ink';
import { Vernet, type Face, type Who } from './people';

/** A hand of cards, seen from behind. */
export const Fan = ({ n = 4, f = 'g' }: { n?: number; f?: string }) => <>{Array.from({ length: n }, (_, i) => <A key={i} r={(i - (n - 1) / 2) * 15}><X d="M-6 -24H6Q8 -24 8 -22V0H-8V-22Q-8 -24 -6 -24Z" f="w" /><X d="M-5.4 -21.4H5.4V-2H-5.4Z" f={f} p="hw" w={0} /></A>)}</>;
const Hands = ({ skin, f }: { skin: string; f: string }) => <><X d="M-19 49Q-14 41 -7 45L-5 50H-19Z" f={skin} /><X d="M20 49Q15 41 8 45L6 50H20Z" f={skin} /><X d="M-32 50Q-28 40 -20 41L-15 50ZM33 50Q29 40 21 41L16 50Z" f={f} /></>;
const LOOK: Record<Who, [string, string]> = { odette: ['s1', 'b'], bruno: ['s2', 'k'], nadia: ['s3', 'y'], sami: ['s3', 'g'] };
type Seat = Partial<Face> & { tilt?: number; fan?: boolean | number; up?: ReactNode };
export function Sunday({ who = {}, on, seats = ['odette', 'bruno', 'nadia', 'sami'], wall = 'gl', back }: { who?: Partial<Record<Who, Seat>>; on?: ReactNode; seats?: Who[]; wall?: string; back?: ReactNode }) {
  const step = 300 / seats.length;
  return (
    <svg viewBox="0 0 300 100" preserveAspectRatio="xMidYMax meet" className="hm-sunday" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <F d="M-300 -200H600V100H-300Z" f={wall} /><F d="M-300 -200H600V100H-300Z" p="dw" />
      {back}
      {seats.map((k, i) => { const { tilt, fan = true, up, ...look } = who[k] ?? {}; return (
        <A key={k} x={step * (i + 0.5)} y={42} s={0.92}><Vernet who={k} tilt={tilt} {...look} />{fan && <A y={52} s={1.1}><Fan n={fan === true ? 4 : fan} f="r" /></A>}{fan && <Hands skin={LOOK[k][0]} f={LOOK[k][1]} />}{up}</A>
      ); })}
      <X d="M-300 82H600V300H-300Z" f="g" /><F d="M-300 82H600V87H-300Z" f="gd" /><F d="M-300 87H600V300H-300Z" p="h" />
      {on}
    </svg>
  );
}
/** A card lying on the table. */
export const Lying = ({ x, y = 94, r = 0, f = ink('w'), children }: { x: number; y?: number; r?: number; f?: string; children?: ReactNode }) => <A x={x} y={y} r={r}><X d="M-10 -5H8L11 5H-13Z" f={f} />{children}</A>;
export const Rainy = () => <A x={118} y={2}><X d="M-4 -4H68V52H-4Z" f="w" /><F d="M0 0H64V48H0Z" f="bl" /><L l="w" w={1.4} d="M10 4L6 14M24 10L20 20M40 3L36 13M55 9L51 19M14 26L10 36M34 24L30 34M50 28L46 38" /><L d="M0 0H64V48H0ZM32 0V48" /><C r={0} /></A>;
