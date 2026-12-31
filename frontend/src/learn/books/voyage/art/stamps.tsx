// The stamps of the passport: one ink, a little worn.
import { PLACES } from '../chapters';
import { NAMES, MOTIF } from './labels';

const SHAPES: Record<string, [string, string]> = {
  round: ['M0 -46A46 46 0 1 0 .1 -46Z', 'M0 -41A41 41 0 1 0 .1 -41Z'],
  box: ['M-54 -36H54V36H-54Z', 'M-50 -32H50V32H-50Z'],
  six: ['M-54 0L-34 -38H34L54 0L34 38H-34Z', 'M-49 0L-31.4 -34H31.4L49 0L31.4 34H-31.4Z'],
  oval: ['M0 -37A56 37 0 1 0 .1 -37Z', 'M0 -33A52 33 0 1 0 .1 -33Z'],
  roof: ['M-46 38V-18L0 -46L46 -18V38Z', 'M-42 34V-15.6L0 -41L42 -15.6V34Z'],
};
const LOOK: Record<string, [keyof typeof SHAPES, number, string]> = {
  bruxelles: ['round', -8, 'DÉPART'], abidjan: ['box', 5, 'ENTRÉE'], geneve: ['six', -5, 'EN GARE'], paris: ['oval', 7, 'VILLE'], nice: ['round', 6, 'HÔTEL'], lyon: ['roof', -4, 'À TABLE'],
  marrakech: ['roof', 5, 'MARCHÉ'], 'fort-de-france': ['box', -6, 'ESCALE'], luxembourg: ['six', 4, 'RETROUVÉ'], quebec: ['round', -5, 'SOIGNÉ'], dakar: ['oval', -6, 'BIENVENUE'], papeete: ['box', 6, 'RETOUR'],
};
export function Stamp({ id, on, small }: { id: string; on: boolean; small?: true }) {
  const [shape, turn, word] = LOOK[id], [out, inn] = SHAPES[shape], name = NAMES[id], low = shape === 'roof' ? 4 : 0;
  if (small) return <svg viewBox="-60 -50 120 100" className={`vy-stamp is-small${on ? ' is-on' : ''}`} aria-hidden="true"><path d={out} className="vy-stamp-line" strokeWidth="6" />{on && <g transform={`translate(0 ${low}) scale(2.3)`}>{MOTIF[id]('currentColor', 'var(--sheet)')}</g>}</svg>;
  return (
    <svg viewBox="-68 -58 136 116" className={`vy-stamp${on ? ' is-on' : ''}`} role="img" aria-label={on ? `Stamp of ${PLACES[id].place}` : 'The place of the stamp'}>
      <g transform={`rotate(${turn})`}>
        <path d={out} className="vy-stamp-line" strokeWidth="2.2" /><path d={inn} className="vy-stamp-line" strokeWidth=".9" />
        {on && <>
          <text y={-19 + low} textAnchor="middle" fontSize="7.4" className="vy-caps">{word}</text>
          <g transform={`translate(0 ${-1 + low}) scale(.84)`}>{MOTIF[id]('currentColor', 'var(--sheet)')}</g>
          <text y={19 + low} textAnchor="middle" fontSize={name.length > 10 ? 7.4 : 8.6} className="vy-caps">{name}</text>
          <text y={28 + low} textAnchor="middle" fontSize="6.2" className="vy-caps">{PLACES[id].date}</text>
          <path d="M-40 -8L-22 -9M24 9L44 7M-30 12L-16 11M18 -14L34 -15" stroke="var(--sheet)" strokeWidth="1.1" opacity=".7" />
        </>}
      </g>
    </svg>
  );
}
