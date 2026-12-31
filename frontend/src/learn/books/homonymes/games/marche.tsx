// The market: four crates on a stall, each with its label. One label is written with the wrong
// member of the family. The reader touches it, and the right one is nailed in its place.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Pic } from '../art/card';
import type { Said } from '../types';
import { cx, Rounded, Say } from '../ui';
import type { Play } from './ask';

interface Data { rounds: { pick: { pic: string; t: string }[]; ok: number; /** What the label should say. */ fix: string; why: string; said: Said }[] }
const Awning = () => <svg viewBox="0 0 300 34" preserveAspectRatio="none" className="hm-awning" aria-hidden="true"><path d="M8 0H292L300 22H0Z" fill="#fff" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${8 + i * 47.4} 0H${8 + i * 47.4 + 23.7}L${i * 50 + 25} 22V26A12.5 8 0 0 1 ${i * 50} 26V22Z`} fill="#df3239" />)}{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 50 + 25} 22H${i * 50 + 50}V26A12.5 8 0 0 1 ${i * 50 + 25} 26Z`} fill="#fff" />)}<path d="M0 22H300" stroke="#15171c" strokeWidth=".8" /></svg>;
export function Marche({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total), at = Math.min(g.at, ex.total - 1), r = rounds[at], last = g.bad.length ? r.pick[Number(g.bad[g.bad.length - 1])] : undefined;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="hm-market" bravo="Le marché peut ouvrir !" after={<ul className="hm-goods">{rounds.slice(0, 4).map((x, i) => <li key={i}><span className="hm-crate"><Pic k={x.pick[x.ok].pic} /></span><b className="hm-label" lang="fr">{typo(x.fix)}</b></li>)}</ul>}>
      <div className="hm-stall"><Awning />
        <ul className="hm-goods" key={at}>{r.pick.map((x, i) => { const bad = g.bad.includes(String(i)), now = g.won && i === r.ok; return (
          <li key={i}><button type="button" data-c={i} lang="fr" disabled={bad} className={cx(bad && 'is-bad', now && 'is-ok')} onClick={() => { if (i === r.ok) g.win(r.said); else g.miss(i); }}><span className="hm-crate"><Pic k={x.pic} /></span><b className="hm-label" key={now ? 'new' : 'old'}>{typo(now ? r.fix : x.t)}</b></button></li>
        ); })}</ul>
      </div>
      <div className="hm-says is-two" role="status">{g.won ? <><p className="hm-line"><b lang="fr"><Rich text={r.said.fr} /><Say text={r.said.fr} voice={r.said.v} /></b><small>{typo(r.said.en)}</small></p><p><Rich text={r.why} /></p></> : last ? <p><Rich text={`*${last.t}*: this label is right. Look at the others.`} /></p> : <p>Which label must be changed?</p>}</div>
    </Rounded>
  );
}
