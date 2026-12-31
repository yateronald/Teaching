// A postcard that has lost its colours: every good word paints a part of it.
import { useRounds } from '../../inside/rounds';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Postcard } from '../art/carte';
import { cx, Rounded } from '../ui';
import { asWord, Because, Picks } from './parts';
import type { Play } from './play';

export function Repeindre(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'repeindre'>;
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], bad = g.bad.at(-1), [before, grey, end] = r.grey.split(/[[\]]/);
  const after = <><Postcard on={6} /><div className="nu-post-text"><p lang="fr">{d.rounds.map(q => typo(q.fr.replace(/\*/g, ''))).join(' ')}</p><p className="nu-soft">{d.rounds.map(q => typo(q.en)).join(' ')}</p></div></>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-repeindre" after={after}>
      <Postcard on={g.at + (g.won ? 1 : 0)} />
      <p className="nu-gap" lang="fr">{typo(before)}<i className={cx(g.won && 'is-in')}>{g.won ? asWord(r.options[0][0]) : typo(grey)}</i>{typo(end)}</p>
      <Picks g={g} id={id} options={r.options} said={r} name="The colours" />
      <Because g={g} said={r} why={r.why} hint="Which colour takes the place of the grey words?" miss={<>{asWord(bad ? r.options[+bad][0] : '')} does not go here. Look at the word beside it.</>} />
    </Rounded>
  );
}
