// The labels lie: four portraits, and the thief has changed one of the four captions.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Portrait } from '../art/rooms/salon';
import type { PortraitRound } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
export function Portraits({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: PortraitRound[] };
  const g = useRounds(ex.id, rounds.length), r = rounds[Math.min(g.at, rounds.length - 1)], last = rounds[g.at - 1];
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Tout est à sa place !" className="mq-liars" after={<div className="mq-liars-all">{rounds.map((x, i) => <figure key={i}><svg viewBox="-4 -12 118 168" aria-hidden="true"><Portrait of={x.pics[x.ok]} k={i} /></svg><figcaption lang="fr">{typo(x.fr)}</figcaption></figure>)}</div>}>
      <div className="mq-liars-wall" role="group" aria-label="Four portraits">
        {r.pics.map((o, i) => { const won = g.won && i === r.ok; return (
          <button key={`${g.at}${o}`} type="button" className={cx(g.bad.includes(String(i)) && 'is-bad', won && 'is-won')} onClick={() => (i === r.ok ? void g.win({ fr: r.fr }) : g.miss(i))} aria-label={`${r.see[i]}. The caption: ${r.says[i]}`}>
            <svg viewBox="-4 -12 118 168" aria-hidden="true"><Portrait of={o} k={i + (i > 1 ? 1 : 0)} /></svg><b lang="fr">{won ? typo(r.fr) : typo(r.says[i])}</b>
          </button>
        ); })}
      </div>
      <Tell bad={!g.won && g.bad.length > 0} text={g.won ? r.why : g.bad.length ? 'No, that caption tells the truth. Look at the faces again.' : last ? last.why : 'Three captions tell the truth, and one is lying.'} />
    </GameFrame>
  );
}
