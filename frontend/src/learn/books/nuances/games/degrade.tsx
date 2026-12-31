// Pots of paint in disorder: one after the other, they make a gradient on the wall.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { Tin } from '../art/things';
import { cx, Rounded, voiceOf } from '../ui';
import { asWord, Because } from './parts';
import { shuffled, type Play } from './play';

const DEPTH: Record<number, number[]> = { 4: [1, 3, 5, 7], 5: [1, 2, 4, 5, 7] };
export function Degrade(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'degrade'>;
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], K = DEPTH[r.words.length];
  const [draft, setN] = useDraft(`${id}/n`, '0'), [late, setLate] = useDraft(`${id}/late`, ''), n = g.won ? r.words.length : Number(draft);
  const put = (k: number) => {
    if (k !== n) { setLate(String(k)); g.miss(`${n}-${k}`); return; }
    setLate(''); setN(String(n + 1));
    if (n + 1 === r.words.length) void g.win(voiceOf(r), () => setN('0'));
  };
  const after = <div className="nu-ramps">{d.rounds.map((q, i) => <p key={i} lang="fr">{q.words.map(([w], j) => <span key={w} className={`nu-k${DEPTH[q.words.length][j]}`}>{typo(w)}</span>)}</p>)}</div>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-degrade" after={after}>
      <p className="nu-ask"><Rich text={r.ask} /></p>
      <ol className="nu-ramp" aria-label="The gradient">{r.words.map(([w, e], i) => <li key={w} className={i < n ? `nu-k${K[i]}` : ''}>{i < n ? <><b lang="fr">{typo(w)}</b><small>{e}</small></> : <span aria-hidden="true">{i + 1}</span>}</li>)}</ol>
      <div className="nu-pots" role="group" aria-label="The pots">
        {shuffled(r.words, `${id}${g.at}`).map(([[w], k]) => <button key={w} type="button" className={cx(k < n && 'is-gone', late === String(k) && 'is-late')} disabled={k < n} onClick={() => put(k)}><svg viewBox="-22 -46 44 48" aria-hidden="true"><Tin t={k < n ? K[k] + 1 : 2} /></svg><span lang="fr">{typo(w)}</span></button>)}
      </div>
      {(g.won || g.bad.length > 0) ? <Because g={g} said={r} why={r.why} hint="" miss={late ? <>Not yet: {asWord(r.words[+late][0])} comes later.</> : 'Good. And the next one?'} /> : <div className="nu-because" role="status">{n ? 'Good. And the next one?' : 'Which pot comes first?'}</div>}
    </Rounded>
  );
}
