// Argent ou rose ? The two faces of a medallion, a sentence, and the face that it speaks of.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Medal } from '../art/rooms/galerie';
import type { SideRound } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
const Pic = ({ of }: { of: string }) => <svg viewBox="-3 -9 106 138" aria-hidden="true"><Medal of={of} /></svg>;
export function Sides({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: SideRound[] };
  const g = useRounds(ex.id, rounds.length), at = Math.min(g.at, rounds.length - 1), r = rounds[at], last = rounds[g.at - 1];
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Vous voyez les deux moitiés !" className="mq-sides" after={<div className="mq-sides-all">{rounds.map(x => <Pic key={x.id} of={`${x.id}.${x.k}`} />)}</div>}>
      <div className="mq-sides-wall" role="group" aria-label="The two pictures">
        {(at % 3 === 1 ? ['b', 'a'] : ['a', 'b']).map(k => <button key={`${at}${k}`} type="button" className={cx(g.bad.includes(k) && 'is-bad', g.won && k === r.k && 'is-won')} aria-label={k === 'a' ? 'In silver: the friend' : 'In pink: the mask'} onClick={() => (k === r.k ? void g.win({ fr: r.fr }) : g.miss(k))}><Pic of={`${r.id}.${k}`} /></button>)}
      </div>
      <p lang="fr" className="mq-sides-q">{typo(r.fr)}</p>
      <Tell bad={!g.won && g.bad.length > 0} text={g.won ? r.why : g.bad.length ? 'That is the other half of the word. Look at its neighbours in the sentence.' : last ? last.why : 'Silver for the friend, pink for the mask.'} />
    </GameFrame>
  );
}
