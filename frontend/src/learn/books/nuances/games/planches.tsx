// Two halves of a text are two roofs: the right small word is a plank that holds.
import { useNav } from '../../inside/nav';
import { useRounds } from '../../inside/rounds';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Gap } from '../art/planche';
import { cx, Rounded } from '../ui';
import { asWord, Because, Picks } from './parts';
import type { Play } from './play';

export function Planches(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'planches'>, { reduced } = useNav();
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], bad = g.bad.at(-1);
  const after = <ul className="nu-solved is-one">{d.rounds.map((q, i) => <li key={q.fr} className={`nu-k${[2, 3, 4, 5, 6, 7][i]}`}><b lang="fr">{typo(q.fr.replace(/\*/g, ''))}</b><small>{typo(q.en)}</small></li>)}</ul>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-planches" after={after}>
      <div className="nu-stage is-door"><Gap key={g.at} state={g.won ? 'held' : bad ? 'broken' : 'none'} n={g.at} still={reduced} /></div>
      <p className="nu-gap is-roofs" lang="fr">{typo(r.a)} <i className={cx(g.won && 'is-in')}>{g.won ? typo(r.options[0][0]) : <span role="img" aria-label="a missing word">…</span>}</i> {typo(r.b)}</p>
      <Picks g={g} id={id} options={r.options} said={r} name="The planks" />
      <Because g={g} said={r} why={r.why} hint="Which plank goes from one roof to the other?" miss={<>{asWord(bad ? r.options[+bad][0].replace(',', '') : '')}: crack! It does not hold. What is the link between the two?</>} />
    </Rounded>
  );
}
