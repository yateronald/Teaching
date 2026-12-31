// The twelve places, as a small drawing in two inks. In colour it is a hotel label stuck on
// the suitcase; in one ink, the stamp of the passport.
import type { ReactNode } from 'react';
import { P } from './ink';

/** 0 0 in the middle, about 26 wide and 18 high. `a`: the ink; `c`: the light in it. */
export const MOTIF: Record<string, (a: string, c: string) => ReactNode> = {
  bruxelles: (a, c) => <><path d="M-13 9V0H-11V-3H-9V-6H-6V-3H-4V0H-2V-9L0 -17L2 -9V0H4V-4H6V-7H9V-4H11V0H13V9Z" fill={a} /><path d="M-10 2h2v3h-2ZM-6 2h2v3h-2ZM-1 -7h2v4h-2ZM-1 1h2v4h-2ZM5 0h2v3h-2ZM9 0h2v3h-2Z" fill={c} /></>,
  abidjan: (a, c) => <><path d="M-14 -2L-10 -3L-3 -4L-9 -11H-6L4 -5H10Q14 -4 15 -2Q12 0 8 0H2L-5 7H-8L-4 0H-9L-12 3H-14L-12 -1Z" fill={a} /><path d="M-12 9H12V11H-12Z" fill={a} /><path d="M9 -3.6H11.6V-2.4H9Z" fill={c} /></>,
  geneve: (a, c) => <><path d="M-15 8L-6 -9L-1 -1L5 -13L15 8Z" fill={a} /><path d="M-6 -9L-9 -3.4L-6 -5L-4 -3L-3 -4.4ZM5 -13L1 -5L4 -7L7 -4L9 -6Z" fill={c} /></>,
  paris: (a, c) => <><path d="M-15 -8H15V-1H-15ZM-15 1H15V4H-15Z" fill={a} /><path d="M-13 4H-9V10H-13ZM-2 4H2V10H-2ZM9 4H13V10H9Z" fill={a} /><path d="M-13 -6H-9V-3H-13ZM-7 -6H-3V-3H-7ZM-1 -6H3V-3H-1ZM5 -6H9V-3H5ZM11 -6H13.6V-3H11Z" fill={c} /></>,
  nice: (a, c) => <><path d="M-15 -4Q0 -16 15 -4Z" fill={a} /><path d="M-9 -4Q-4 -11 0 -10V-4ZM0 -10Q5 -11 9 -4H4Q3 -8 0 -10Z" fill={c} /><path d="M-.8 -4H.8V9H-.8Z" fill={a} /><path d="M-15 9Q-10 6 -5 9T5 9T15 9V11.4Q10 8.6 5 11.4T-5 11.4T-15 11.4Z" fill={a} /></>,
  lyon: (a, c) => <><path d="M-9 -12V-5Q-9 -3 -7 -3V10H-5V-3Q-3 -3 -3 -5V-12H-4.2V-6H-5.4V-12H-6.6V-6H-7.8V-12Z" fill={a} /><path d="M1 -12H11Q11.4 -3 7 -2V8H10V10H2V8H5V-2Q.6 -3 1 -12Z" fill={a} /><path d="M2.2 -8H9.8Q9.6 -3.6 6 -3.4Q2.4 -3.6 2.2 -8Z" fill={c} /></>,
  marrakech: (a, c) => <><path d="M-.6 -14H.6V-11H-.6ZM-4 -9Q0 -13 4 -9L6 -3L4 6H-4L-6 -3ZM-3 7H3V9H-3Z" fill={a} /><path d="M-3 -7.4H-.8V4.6H-2.8L-4.4 -3ZM3 -7.4H.8V4.6H2.8L4.4 -3Z" fill={c} /></>,
  'fort-de-france': (a, c) => <><path d="M-15 5L-6 -8Q-2 -6 1 -8L10 5Z" fill={a} /><path d="M1 -13L13 -9L10 5H4Z" fill={c} stroke={a} strokeWidth="1.3" /><path d="M-15 6H15Q12 11 6 11H-6Q-12 11 -15 6Z" fill={a} /></>,
  luxembourg: (a, c) => <><path d="M-15 -4H15V0H13V10H9V3Q6 -1.6 3 3V10H-3V3Q-6 -1.6 -9 3V10H-13V0H-15Z" fill={a} /><path d="M-9 -4V-10L-6 -15L-3 -10V-4Z" fill={a} /><path d="M-7 -9H-5V-6H-7Z" fill={c} /></>,
  quebec: (a) => <g stroke={a} strokeWidth="2" strokeLinecap="round" fill="none">{[0, 60, 120].map(t => <path key={t} transform={`rotate(${t})`} d="M0 -12V12M-3.6 -9.6L0 -6L3.6 -9.6M-3.6 9.6L0 6L3.6 9.6" />)}</g>,
  dakar: (a, c) => <><path d="M-17 -5Q-9 4 0 4T17 -7Q14 8 5 9H-6Q-14 8 -17 -5Z" fill={a} /><path d="M-10 3.6L-7 .6M-3 7L0 4M4 7.4L7 3" stroke={c} strokeWidth="1.8" /><circle cx="1" cy="-7" r="4.6" fill={a} /></>,
  papeete: (a, c) => <><g fill={a}>{[0, 72, 144, 216, 288].map(t => <path key={t} transform={`rotate(${t})`} d="M0 0Q-7 -5 -4.4 -11.4Q0 -15 4.4 -11.4Q7 -5 0 0Z" />)}</g><circle r="2.8" fill={c} /></>,
};
export const NAMES: Record<string, string> = { bruxelles: 'BRUXELLES', abidjan: 'ABIDJAN', geneve: 'GENÈVE', paris: 'PARIS', nice: 'NICE', lyon: 'LYON', marrakech: 'MARRAKECH', 'fort-de-france': 'FORT-DE-FRANCE', luxembourg: 'LUXEMBOURG', quebec: 'QUÉBEC', dakar: 'DAKAR', papeete: 'PAPEETE' };
/** Shape, ground, ink, light, how high the drawing sits. */
const LOOK: Record<string, [string, string, string, string]> = {
  bruxelles: ['M0 -21A21 21 0 1 0 .1 -21Z', P.sun, P.plum, P.cream], abidjan: ['M-22 -17H22V17H-22Z', P.orange, P.ink, P.white], geneve: ['M-20 -18H20V8L0 22L-20 8Z', P.sea, P.navy, P.white],
  paris: ['M-24 0Q-24 -17 0 -17T24 0T0 17T-24 0Z', P.pink, P.forest, P.cream], nice: ['M0 -20A20 20 0 1 0 .1 -20Z', P.ice, P.sea, P.white], lyon: ['M0 -25L25 0L0 25L-25 0Z', P.red, P.cream, P.red],
  marrakech: ['M-15 21V-6Q-14 -20 0 -24Q14 -20 15 -6V21Z', P.sand, P.brick, P.sun], 'fort-de-france': ['M-22 -18H22V18H-22Z', P.lagoon, P.forest, P.sun], luxembourg: ['M-18 -20H18V4Q16 18 0 23Q-16 18 -18 4Z', P.violet, P.sun, P.violet],
  quebec: ['M0 -22L19 -11V11L0 22L-19 11V-11Z', P.navy, P.white, P.navy], dakar: ['M-25 -15H25L19 0L25 15H-25L-19 0Z', P.sun, P.brick, P.white], papeete: ['M0 -20A20 20 0 1 0 .1 -20Z', P.rose, P.white, P.sun],
};
const LOW: Record<string, number> = { lyon: 0, quebec: 0, luxembourg: -3, papeete: -3.4, marrakech: -3 };
/** A paper label of the place. */
export const Label = ({ id, x = 0, y = 0, s = 1, turn = 0 }: { id: string; x?: number; y?: number; s?: number; turn?: number }) => {
  const [d, ground, a, c] = LOOK[id], name = NAMES[id], size = id === 'luxembourg' ? 3.5 : id === 'papeete' ? 4.3 : name.length > 10 ? 3.5 : name.length > 8 ? 4.2 : 5.4, bare = id === 'quebec' || id === 'lyon';
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <path d={d} fill={P.white} stroke={P.white} strokeWidth="4.4" strokeLinejoin="round" /><path d={d} fill={ground} />
      <g transform={`translate(0 ${LOW[id] ?? -2}) scale(${bare ? 0.86 : 0.92})`}>{MOTIF[id](a, c)}</g>
      {!bare && <text y={id === 'luxembourg' ? 12.4 : id === 'papeete' ? 15.8 : id === 'marrakech' ? 16.4 : id === 'geneve' ? 12.6 : 14.6} textAnchor="middle" className="vy-caps" fontSize={size} fill={id === 'geneve' || id === 'papeete' ? P.white : a}>{name}</text>}
    </g>
  );
};
