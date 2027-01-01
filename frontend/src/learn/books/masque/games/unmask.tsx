// Bas les masques ! The word is in its sentence, its mask on. The true meaning takes the mask off.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Theatre } from '../art/words';
import type { UnmaskRound } from '../types';
import { cx, GameFrame } from '../ui';

type Play = Extract<Exercise, { kind: 'play' }>;
/** Under a game: what was wrong, or why the last answer was right. */
export const Tell = ({ bad, text }: { bad?: boolean; text: string }) => <p className={cx('mq-tell', bad && 'is-bad')} role="status"><Rich text={text} /></p>;
export function Unmask({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: UnmaskRound[] };
  const g = useRounds(ex.id, rounds.length), r = rounds[Math.min(g.at, rounds.length - 1)], last = rounds[g.at - 1];
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Tous démasqués !" className="mq-unmask" after={<div className="mq-unmask-all">{rounds.map(x => <Theatre key={x.id} id={x.id} open />)}</div>}>
      <div className="mq-unmask-stage"><Theatre id={r.id} open={g.won} /><p className="mq-unmask-like">“{typo(r.like)}”</p></div>
      <p lang="fr" className="mq-unmask-q">{typo(r.q)}</p>
      <div className="mq-options" role="group" aria-label="Its true meaning">
        {r.options.map((o, i) => <button key={o} type="button" className={cx(g.bad.includes(String(i)) && 'is-bad', g.won && i === r.ok && 'is-won')} onClick={() => (i === r.ok ? void g.win(r.say) : g.miss(i))}>{typo(o)}</button>)}
      </div>
      <Tell bad={!g.won && g.bad.length > 0} text={g.won ? r.why : g.bad.length ? `That is the mask that speaks. Look at the whole sentence.` : last ? `**${last.q.replace(/ !$/, '')}** ${last.why}` : 'Three meanings: two of them believe the mask.'} />
    </GameFrame>
  );
}
