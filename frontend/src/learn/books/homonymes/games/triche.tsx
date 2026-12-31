// Odette puts a card down in the gap of a sentence. Is it the right one? She plays fair about
// three times out of eight. If she cheats, the reader puts the right card in its place.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Portrait } from '../art/people';
import { BigWord, Card } from '../art/card';
import type { Said, Tone } from '../types';
import { cx, Rounded, Say } from '../ui';
import type { Play } from './ask';

interface Data { tone: Tone; rounds: { before: string; after: string; card: string; /** The first one says that she is right. */ pick: string[]; ok: number; why: string; said: Said }[] }
export function Triche({ data }: Given) {
  const ex = data as Play<Data>, { rounds, tone } = ex.data;
  const g = useRounds(ex.id, ex.total), at = Math.min(g.at, ex.total - 1), r = rounds[at], cheat = r.ok > 0;
  const last = g.bad.length ? Number(g.bad[g.bad.length - 1]) : -1, up = g.won ? (cheat ? r.pick[r.ok] : r.card) : r.card;
  const word = (w: string, t: Tone) => <Card word={w} tone={t}><BigWord word={w} tone={t} /></Card>;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="hm-cheat" bravo="On ne vous la fait pas !" after={<div className="hm-ask-end"><Portrait who="odette" eyes="wink" mouth="grin" /></div>}>
      <div className="hm-cheat-top"><Portrait who="odette" eyes={g.won ? (cheat ? 'up' : 'shut') : 'side'} mouth={g.won ? (cheat ? 'o' : 'grin') : 'smirk'} />
        <p lang="fr">{typo(r.before)} <span className={cx('hm-laid', g.won && 'is-new')} key={`${at}${up}`}>{word(up, g.won ? 'g' : tone)}</span>{typo(r.after)}{g.won && <Say text={r.said.fr} voice={r.said.v} />}</p></div>
      <p className="hm-cheat-en">{typo(r.said.en)}</p>
      <div className="hm-judge">
        <button type="button" data-c={0} lang="fr" className={cx('hm-btn', g.bad.includes('0') && 'is-bad', g.won && !cheat && 'is-ok')} disabled={g.bad.includes('0')} onClick={() => { if (cheat) g.miss(0); else g.win(r.said); }}>C’est juste !</button>
        <p><b lang="fr">Vous trichez, Odette !</b> The right card is:</p>
        <ul>{r.pick.slice(1).map((w, i) => { const k = i + 1, bad = g.bad.includes(String(k)); return <li key={w}><button type="button" data-c={k} lang="fr" aria-label={w} disabled={bad} className={cx(bad && 'is-bad', g.won && k === r.ok && 'is-ok')} onClick={() => { if (k === r.ok) g.win(r.said); else g.miss(k); }}>{word(w, tone)}</button></li>; })}</ul>
      </div>
      <p className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : last === 0 ? 'Look again: this card does not go there.' : last > 0 ? (cheat ? <Rich text={`*${r.pick[last]}* does not go there either.`} /> : 'For once, she is not cheating.') : ' '}</p>
    </Rounded>
  );
}
