// The last boat: every right verb takes Basile a little farther.
import { useNav } from '../../inside/nav';
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Way } from '../art/chemin';
import { Rounded } from '../ui';
import { asWord, Because, Picks } from './parts';
import type { Play } from './play';

export function Trajet(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'trajet'>, { reduced } = useNav();
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  const after = <><Way step={6} still={reduced} /><ol className="nu-solved is-one nu-log">{d.rounds.map((q, i) => <li key={q.fr} className={`nu-k${2 + (i % 6)}`}><b lang="fr">{typo(q.fr)}</b></li>)}</ol></>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-trajet" after={after}>
      <Way step={Math.min(6, g.at + (g.won ? 1 : 0))} still={reduced} />
      <p className="nu-ask"><Rich text={r.ask} /></p>
      <Picks g={g} id={id} options={r.options} said={r} name="What Basile does" />
      <Because g={g} said={r} why={r.why} hint={g.at === total - 1 ? 'What does the boat do?' : 'What does he do now?'} miss={<>Not {asWord(r.options[+(g.bad.at(-1) ?? 1)][0])}: he would never get there. Read the situation again.</>} />
    </Rounded>
  );
}
