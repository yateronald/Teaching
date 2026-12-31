// The phrase book: somebody speaks, once, at ordinary speed. What did they say?
// Whoever has no sound can have the sentence written.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { canSay, say, useSaying } from '../../inside/voice';
import { useDraft } from '../../store';
import { Portrait, type Who } from '../art/people';
import type { Said } from '../types';
import { cx, Ear, Rounded, Say } from '../ui';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { rounds: (Said & { who: Who; where: string; ask: string; ok: number; pick: [string, string][] })[] }

export function Oreille({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), on = useSaying();
  const [read, setRead] = useDraft(`${ex.id}/read`, '');
  const r = rounds[Math.min(g.at, ex.total - 1)], last = g.bad[g.bad.length - 1], heard = canSay(r.fr, r.v), shown = g.won || !heard || read === String(g.at);
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-hear" bravo="Quelle oreille !" after={<dl className="vy-said">{rounds.map(x => <div key={x.fr}><dt lang="fr">{typo(x.fr)}</dt><dd>{typo(x.en)}</dd><Say text={x.fr} voice={x.v} /></div>)}</dl>}>
      <div className={cx('vy-speaker', on === r.fr && 'is-on')}>
        <Portrait who={r.who} mood={g.won ? 'smile' : 'talk'} />
        <p><i>{r.where}</i>{shown ? <><b lang="fr">{typo(`« ${r.fr} »`)}</b><small>{g.won ? typo(r.en) : ' '}</small></> : <button type="button" className="vy-link" onClick={() => setRead(String(g.at))}>Write it for me</button>}</p>
        {heard && <button type="button" className="vy-btn vy-listen" onClick={() => { void say(r.fr, r.v); }}><Ear />Listen</button>}
      </div>
      <p className="vy-task">{r.ask}</p>
      <div className="vy-replies">
        {r.pick.map(([t], i) => <button key={t} type="button" data-c={i} className={cx(g.won && i === r.ok && 'is-ok', g.bad.includes(String(i)) && 'is-bad')} onClick={() => { if (g.won) return; if (i === r.ok) g.win(); else g.miss(i); }}>{typo(t)}</button>)}
        <small>{!g.won && last !== undefined ? <Rich text={r.pick[Number(last)][1]} /> : ' '}</small>
      </div>
    </Rounded>
  );
}
