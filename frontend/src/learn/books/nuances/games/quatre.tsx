// Four faces: one of them has exactly the shade that is written.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { Bust, WHO, type Mood } from '../art/people';
import { cx, Fr, Rounded, voiceOf } from '../ui';
import { shuffled, type Play } from './play';

/** What one sees, for whoever cannot see it. */
const SEEN: Partial<Record<Mood, string>> = { smile: 'a small smile', bliss: 'eyes closed, a great smile', meh: 'no expression', worry: 'raised eyebrows, wide eyes', calm: 'a calm face', tired: 'heavy eyes that close', cross: 'a slight frown', fury: 'a deep frown, clenched teeth', sad: 'the mouth turned down', cry: 'tears', oh: 'the mouth open in surprise' };
const K = [2, 4, 5, 7];
export function Quatre(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'quatre'>;
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], wrong = g.bad.at(-1);
  const after = <ul className="nu-solved nu-faces">{d.rounds.map((q, i) => <li key={q.fr} className={`nu-k${K[i % 4]}`}><Bust who={q.who} mood={q.faces[0]} /><Fr s={q} /></li>)}</ul>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-quatre" after={after}>
      <div className="nu-saying"><Fr s={r} /></div>
      <div className="nu-four" role="group" aria-label={`Four faces of ${WHO[r.who] && r.who}`}>
        {shuffled(r.faces, `${id}${g.at}`).map(([m, k], i) => (
          <button key={m} type="button" aria-label={`Face ${i + 1}: ${SEEN[m]}`} className={cx(`nu-k${K[(i + g.at) % 4]}`, g.won && k === 0 && 'is-right', g.won && k !== 0 && 'is-out', g.bad.includes(String(k)) && 'is-out')} disabled={g.won || g.bad.includes(String(k))} onClick={() => (k === 0 ? void g.win(voiceOf(r)) : g.miss(k))}><Bust who={r.who} mood={m} /></button>
        ))}
      </div>
      <div className="nu-because" role="status">{g.won ? <p><Rich text={r.why} /></p> : wrong ? `Not this one: ${SEEN[r.faces[+wrong]]}. Look at the word again: how strong is it?` : 'Four faces, one feeling, and four depths of colour.'}</div>
    </Rounded>
  );
}
