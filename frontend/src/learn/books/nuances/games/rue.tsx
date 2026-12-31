// The street to paint: each thing in it waits for its word.
import { useNav } from '../../inside/nav';
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Street } from '../art/rue';
import { cx, Rounded } from '../ui';
import { asWord, Because, Picks } from './parts';
import type { Play } from './play';

export function Rue(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'rue'>, { reduced } = useNav();
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  const after = <><Street on={d.rounds.map(q => q.id)} /><ul className="nu-solved is-two">{d.rounds.map((q, i) => <li key={q.id} className={`nu-k${1 + (i % 6)}`}><b lang="fr">{typo(q.options[0][0])}</b><small>{q.options[0][1]}</small></li>)}</ul></>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className={cx('nu-rue', reduced && 'is-still')} after={after}>
      <Street on={d.rounds.slice(0, g.at + (g.won ? 1 : 0)).map(q => q.id)} now={g.won ? undefined : r.id} />
      <p className="nu-ask"><Rich text={r.ask} /></p>
      <Picks g={g} id={id} options={r.options} said={r} />
      <Because g={g} said={r} why={r.why} hint="One thing has a line around it. Which word is its colour?" miss={<>Not {asWord(r.options[+(g.bad.at(-1) ?? 1)][0])}. Read the description once more.</>} />
    </Rounded>
  );
}
