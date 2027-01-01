// The service: a guest orders in English, the cloches have their names in French. A wrong one is
// lifted too: one sees what it was, and it is put down again.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { GUEST_HEADS, type Guest } from '../art/people';
import { Cloche, Dish, Mirrors } from '../art/rooms/buffet';
import type { ClocheRound } from '../types';
import { cx, GameFrame } from '../ui';
import { TITLES } from './clue';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
export function Cloches({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: ClocheRound[] };
  const g = useRounds(ex.id, rounds.length), r = rounds[Math.min(g.at, rounds.length - 1)], last = rounds[g.at - 1], H = GUEST_HEADS[r.who as Guest];
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Bon appétit !" className="mq-serve" after={<div className="mq-serve-all">{rounds.map((x, i) => <svg key={i} viewBox="0 50 110 114" aria-hidden="true"><Dish of={x.options[x.ok]} /></svg>)}</div>}>
      <div className="mq-asks"><svg viewBox="-62 -60 124 112" aria-hidden="true"><H /></svg><div><p>{typo(r.want)}</p><cite lang="fr">{typo(TITLES[r.who as Guest])}</cite></div></div>
      <div className="mq-serve-table" role="group" aria-label="The cloches">
        <svg className="mq-serve-wall" viewBox="0 0 600 236" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><Mirrors /></svg>
        {r.options.map((o, i) => { const open = g.bad.includes(String(i)) || (g.won && i === r.ok); return (
          <button key={`${g.at}${o}`} type="button" className={cx(open && 'is-off', g.bad.includes(String(i)) && 'is-bad', g.won && i === r.ok && 'is-won')} onClick={() => (i === r.ok ? void g.win(r.fr) : g.miss(i))}>
            <svg viewBox="0 0 110 164" aria-hidden="true"><Dish of={o} /><g className="mq-dome"><Cloche /></g></svg><b lang="fr">{typo(r.names[i])}</b>
          </button>
        ); })}
      </div>
      <Tell bad={!g.won && g.bad.length > 0} text={g.won ? `*${r.fr.fr}* ${r.why}` : g.bad.length ? 'Lifted, and put down again: that is not what was ordered.' : last ? last.why : 'The order is in English. The labels on the cloches are in French.'} />
    </GameFrame>
  );
}
