// The counter of the cloakroom: somebody asks for a thing, in French. Which one is it?
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { GUEST_HEADS, type Guest } from '../art/people';
import { ROOM_ART } from '../art/rooms';
import type { TicketRound } from '../types';
import { cx, GameFrame, Spoken } from '../ui';
import { TITLES } from './clue';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
/** One face of a thing: « robe.b » is what the French word says, « robe.a » what the English eye sees. */
export function Face({ of: name, room = 'rail' }: { of: string; room?: string }) {
  const art = ROOM_ART[room], [id, side] = name.split('.');
  return <svg viewBox={art.view} aria-hidden="true">{art.things[id][side as 'a' | 'b']()}</svg>;
}
export function Tickets({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: TicketRound[] };
  const g = useRounds(ex.id, rounds.length), r = rounds[Math.min(g.at, rounds.length - 1)], last = rounds[g.at - 1], H = GUEST_HEADS[r.who as Guest];
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Tout est rendu !" className="mq-tickets" after={<div className="mq-tickets-all">{rounds.map((x, i) => <Face key={i} of={x.options[x.ok]} />)}</div>}>
      <div className="mq-asks"><svg viewBox="-62 -60 124 112" aria-hidden="true"><H /></svg><div><p lang="fr"><Spoken s={r.q} /></p><cite lang="fr">{typo(TITLES[r.who as Guest])}</cite></div></div>
      <div className="mq-tickets-rail" role="group" aria-label="What is on the rail">
        {r.options.map((o, i) => <button key={o} type="button" aria-label={r.names[i]} className={cx(g.bad.includes(String(i)) && 'is-bad', g.won && i === r.ok && 'is-won')} onClick={() => (i === r.ok ? void g.win(r.q) : g.miss(i))}><Face of={o} /><b aria-hidden="true">{i + 1}</b></button>)}
      </div>
      <Tell bad={!g.won && g.bad.length > 0} text={g.won ? r.why : g.bad.length ? `That one is ${r.names[Number(g.bad[g.bad.length - 1])]}. Listen to the French word again.` : last ? last.why : 'Four things on the rail, and one of them is right.'} />
    </GameFrame>
  );
}
