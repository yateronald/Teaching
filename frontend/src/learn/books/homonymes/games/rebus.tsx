// The rebus: cards that everybody knows by now, side by side. Say them quickly, and another word comes out.
import { Fragment } from 'react';
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Card } from '../art/card';
import { cx, Rounded } from '../ui';
import type { Play } from './ask';

interface Data { rounds: { cards: { pic: string; w: string; ipa: string; tone: string }[]; pick: string[]; ok: number; ipa: string; en: string; why: string }[] }
export function Rebus({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), r = rounds[Math.min(g.at, ex.total - 1)], told = g.won ? r.cards.length : g.bad.length;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="felt" className="hm-rebus" bravo="Et voilà, vainqueur !" after={<ul className="hm-rebus-all">{rounds.map(x => <li key={x.ipa}><b lang="fr">{typo(x.pick[x.ok])}</b> <span lang="fr">{x.cards.map(c => c.w).join(' + ')}</span></li>)}</ul>}>
      <ol className="hm-rebus-row">{r.cards.map((c, i) => (
        <Fragment key={`${g.at}${i}`}>{i > 0 && <li className="hm-plus" aria-hidden="true">+</li>}
          <li><Card pic={c.pic} tone={c.tone} word={i < told ? c.w : ''} label={i < told ? c.w : `Picture ${i + 1}`} /><span className="hm-ipa">{i < told ? `[${c.ipa}]` : ' '}</span></li></Fragment>
      ))}</ol>
      <div className="hm-rebus-is" data-won={g.won || undefined}>{g.won ? <><b lang="fr">{typo(r.pick[r.ok])}</b><span className="hm-ipa">[{r.ipa}]</span><small>{typo(r.en)}</small></> : <b>= ?</b>}</div>
      <ul className="hm-picks">{r.pick.map((w, i) => { const no = g.bad.includes(String(i)); return <li key={w}><button type="button" data-c={i} lang="fr" disabled={no} className={cx(no && 'is-bad', g.won && i === r.ok && 'is-ok')} onClick={() => { if (i === r.ok) g.win(); else g.miss(i); }}>{typo(w)}</button></li>; })}</ul>
      <p className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : g.bad.length ? 'No. Here is one of the words, to help you.' : 'Say the name of each card, without its article, and read quickly.'}</p>
    </Rounded>
  );
}
