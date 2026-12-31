// The last game, against Odette: two cards are turned over. Do they sound the same?
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useAnswers } from '../../store';
import { Card } from '../art/card';
import { Portrait } from '../art/people';
import type { Tone } from '../types';
import { cx, Rounded } from '../ui';
import type { Play } from './ask';

interface One { w: string; art: string; pic: string; ipa: string; tone: Tone }
interface Data { pick: string[]; rounds: { cards: [One, One]; ok: 0 | 1; why: string }[] }
const Pile = ({ n, who }: { n: number; who: string }) => <span className="hm-pile"><i aria-hidden="true">{Array.from({ length: Math.min(n, 6) }, (_, i) => <svg key={i} viewBox="0 0 20 28" style={{ translate: `${i * 0.16}em ${i * -0.16}em` }}><rect x=".8" y=".8" width="18.4" height="26.4" rx="2" fill="#fff" stroke="#15171c" strokeWidth="1" /><path d="M4 4H16V24H4Z" fill="#df3239" stroke="#15171c" strokeWidth=".8" /></svg>)}</i><b>{n}</b><small>{who}</small></span>;
export function Bataille({ data }: Given) {
  const ex = data as Play<Data>, { rounds, pick } = ex.data;
  const g = useRounds(ex.id, ex.total), r = rounds[Math.min(g.at, ex.total - 1)], missed = g.bad.length > 0;
  const done = Math.min(g.total, g.at + (g.won ? 1 : 0)), answers = useAnswers(ex.id), you = rounds.filter((_, i) => i < done && answers[i] === 'right').length, her = Math.max(0, done - you), beat = you > her;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="felt" className="hm-war" bravo={beat ? 'Vous avez gagné !' : 'Odette a gagné !'} after={<div className="hm-war-end"><Portrait who="odette" eyes={beat ? 'shut' : 'side'} mouth={beat ? 'o' : 'smirk'} brow={beat ? 'one' : undefined} /><p lang="fr">{typo(beat ? '« C’est normal, je n’avais pas mes lunettes. »' : '« Une petite revanche ? »')}</p></div>}>
      <div className="hm-war-top"><Pile n={you} who="you" /><Portrait who="odette" eyes={g.won ? (missed ? 'shut' : 'wide') : 'side'} mouth={g.won ? (missed ? 'grin' : 'o') : 'smirk'} /><Pile n={her} who="Odette" /></div>
      <ul className="hm-war-cards" key={g.at}>{r.cards.map((c, i) => <li key={i}><Card word={c.w} pic={c.pic} tone={c.tone} /><span lang="fr">{typo(c.art)}{c.art && !/’$/.test(c.art) ? ' ' : ''}{typo(c.w)}</span><span className="hm-ipa">{g.won ? `[${c.ipa}]` : ' '}</span></li>)}</ul>
      <div className="hm-war-ask">{pick.map((t, i) => <button key={t} type="button" data-c={i} lang="fr" className={cx('hm-btn', g.won && i === r.ok && 'is-ok', g.bad.includes(String(i)) && 'is-bad')} disabled={g.bad.includes(String(i))} onClick={() => { if (i === r.ok) g.win(); else g.miss(i); }}>{typo(t)}</button>)}</div>
      <p className="hm-says" role="status">{g.won ? <Rich text={`${missed ? 'Odette takes them. ' : 'They are yours! '}${r.why}`} /> : missed ? 'Say them aloud, both of them…' : 'Say the two words aloud, without their articles.'}</p>
    </Rounded>
  );
}
