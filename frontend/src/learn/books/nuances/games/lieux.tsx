// Every place has its words: the noun that is right here.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { PLACES } from '../art/s11';
import { Rounded } from '../ui';
import { asWord, Because, Picks } from './parts';
import type { Play } from './play';

export function Lieux(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'lieux'>;
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], bad = g.bad.at(-1), Set = PLACES[r.place], [before, end] = r.text.split('___');
  const after = <ul className="nu-solved is-one">{d.rounds.map((q, i) => <li key={q.fr} className={`nu-k${[2, 3, 4, 5, 6, 7][i]}`}><b lang="fr">{typo(q.fr.replace(/\*/g, ''))}</b><small>{typo(q.en)}</small></li>)}</ul>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-lieux" after={after}>
      <div className="nu-stage is-door"><svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><Set /></svg></div>
      <p className="nu-ask"><Rich text={r.ask} /></p>
      <p className="nu-gap" lang="fr">{typo(before)}<i>{g.won ? asWord(r.options[0][0]) : 'chose'}</i>{typo(end)}</p>
      <Picks g={g} id={id} options={r.options} said={r} name="The nouns" />
      <Because g={g} said={r} why={r.why} hint="Which noun does one hear here?" miss={<>{asWord(bad ? r.options[+bad][0] : '')}? People would turn round. Listen to the place.</>} />
    </Rounded>
  );
}
