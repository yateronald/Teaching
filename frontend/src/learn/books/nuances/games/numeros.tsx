// Painting by numbers: every pot is a verb; the right one paints its number.
import { useRounds } from '../../inside/rounds';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Fox } from '../art/renard';
import { cx, Rounded, voiceOf } from '../ui';
import { asWord, Because } from './parts';
import { shuffled, type Play } from './play';

const K = [2, 3, 4, 5, 6, 7];
export function Numeros(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'numeros'>;
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], pots = shuffled(d.rounds, id);
  // The number of a pot is its place on the shelf; the rounds follow the order of the pages.
  const no = (k: number) => pots.findIndex(([, i]) => i === k) + 1, done = d.rounds.map((_, k) => k).filter(k => k < g.at || (k === g.at && g.won)), bad = g.bad.at(-1);
  const [before, end] = r.ask.split('___');
  const after = <><Fox on={[1, 2, 3, 4, 5, 6]} /><p className="nu-found"><b lang="fr">{typo(d.name)}</b><small>{d.nameEn}</small></p></>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-numeros" after={after}>
      <Fox on={done.map(no)} />
      <p className="nu-gap" lang="fr">{typo(before)}<i>{g.won ? asWord(r.fr.replace(/\*/g, '').slice(before.length, r.fr.replace(/\*/g, '').length - end.length)) : typo(r.grey)}</i>{typo(end)}</p>
      <div className="nu-six" role="group" aria-label="The pots">{pots.map(([q, k], i) => <button key={q.verb} type="button" className={cx(`nu-k${K[i]}`, done.includes(k) && 'is-empty', g.bad.includes(String(k)) && 'is-late')} disabled={g.won || done.includes(k) || g.bad.includes(String(k))} onClick={() => (k === g.at ? void g.win(voiceOf(r)) : g.miss(k))}><em>{i + 1}</em><b lang="fr">{typo(q.verb)}</b><small>{q.verbEn}</small></button>)}</div>
      <Because g={g} said={r} why={r.why} hint="Which pot takes the place of the grey verb?" miss={<>{asWord(bad ? d.rounds[+bad].verb : '')} does not go with this sentence. Look at the noun.</>} />
    </Rounded>
  );
}
