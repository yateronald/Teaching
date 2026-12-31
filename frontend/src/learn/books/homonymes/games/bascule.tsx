// The seesaw: a card is lying on its side. The right article makes it fall on the right end.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { FlipCard } from '../art/flip';
import { cx, Rounded } from '../ui';
import type { Play } from './ask';

interface Data { rounds: { q: string; en: string; w: string; pics: [string, string]; pick: [string, string]; ok: 0 | 1; why: string; not: string }[] }
export function Bascule({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), at = Math.min(g.at, ex.total - 1), r = rounds[at], bad = g.bad.length > 0, [a, b = ''] = r.q.split('___');
  const card = (x: typeof r, cls: string) => <FlipCard key={x.w} ends={[{ w: x.w, art: 'le', pic: x.pics[0] }, { w: x.w, art: 'la', pic: x.pics[1] }]} sign="tilt" tone={(['b', 'r', 'g', 'v'] as const)[rounds.indexOf(x) % 4]} className={cls} />;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="felt" className="hm-see" bravo="L’équilibre est parfait !" after={<div className="hm-saw is-end">{rounds.slice(0, 3).map(x => card(x, ''))}</div>}>
      <div className="hm-ask-one"><p lang="fr">{typo(a)}{g.won ? <b>{r.pick[r.ok]}</b> : <i className="hm-hole" />}{typo(b)}</p><small>{typo(r.en)}</small></div>
      <div className="hm-saw">
        {[0, 1].map(i => <button key={`${at}${i}`} type="button" lang="fr" data-c={i} disabled={g.bad.includes(String(i))} className={cx(g.bad.includes(String(i)) && 'is-bad', g.won && i === r.ok && 'is-ok')} onClick={() => { if (i === r.ok) g.win(); else g.miss(i); }}>{typo(r.pick[i])}</button>)}
        <span className="hm-plank" key={at}>{card(r, g.won ? (r.ok ? 'is-la' : 'is-le') : bad ? 'is-lying is-no' : 'is-lying')}</span>
      </div>
      <p className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : bad ? <Rich text={r.not} /> : 'On which end does the card fall?'}</p>
    </Rounded>
  );
}
