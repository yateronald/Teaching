// The tinting machine: a customer says what the word is for; one sets the strength and the finish.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { FINISH, Fr, cx, Rounded, voiceOf } from '../ui';
import { Face } from '../views/scene';
import type { Finish } from '../types';
import { shuffled, type Play } from './play';

const K = [2, 3, 5, 7];
/** What was wrong with the mixture. */
const hint = (at: string, ok: string) => (at[0] < ok[0] ? 'Too pale for what this customer wants to say.' : at[0] > ok[0] ? 'Too strong for what this customer wants to say.' : 'The strength is right. But think of who is listening: change the finish.');
export function Machine(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'machine'>;
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  const [k, setK] = useDraft(`${id}/k`, '0'), [f, setF] = useDraft(`${id}/f`, 'c');
  const at = `${Number(k) + 1}${f}`, now = d.table[at], ok = g.won || at === r.ok, tried = g.bad.includes(at);
  const mix = () => { if (at === r.ok) void g.win(voiceOf(r), () => { setK('0'); setF('c'); }); else g.miss(at); };
  const won = (
    <ul className="nu-solved">{shuffled(d.rounds, id).slice(0, 6).map(([q]) => <li key={q.fr} className={`nu-k${K[Number(q.ok[0]) - 1]}`}><b lang="fr">{typo(d.table[q.ok].w)}</b><small>{typo(d.table[q.ok].e)}</small></li>)}</ul>
  );
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-machine" after={won}>
      <div className="nu-order"><Face who={r.who} mood={g.won ? 'smile' : 'talk'} />{g.won ? <Fr s={r} /> : <p><Rich text={r.ask} /></p>}</div>
      <div className={cx('nu-mix', `nu-k${K[Number(k)]}`, { f: 'is-mat', c: 'is-satin', s: 'is-gloss' }[f as Finish])}><b lang="fr">{typo(now.w)}</b><small>{typo(now.e)}</small></div>
      <div className="nu-knobs">
        <div role="group" aria-label="Strength"><p>Strength</p>{d.strengths.map(([t], i) => <button key={t} type="button" className={`nu-k${K[i]}`} aria-pressed={k === String(i)} disabled={g.won} onClick={() => setK(String(i))}>{t}</button>)}</div>
        <div role="group" aria-label="Finish"><p>Finish</p>{(['f', 'c', 's'] as Finish[]).map(x => <button key={x} type="button" className={{ f: 'is-mat', c: 'is-satin', s: 'is-gloss' }[x]} aria-pressed={f === x} disabled={g.won} onClick={() => setF(x)}><span lang="fr">{FINISH[x][0]}</span></button>)}</div>
      </div>
      <p className="nu-because" role="status">{g.won ? <Rich text={r.why} /> : tried ? hint(at, r.ok) : 'Set the two dials, read the word, then pour.'}</p>
      <button type="button" className="nu-btn" disabled={g.won || (tried && !ok)} onClick={mix}>Pour</button>
    </Rounded>
  );
}
