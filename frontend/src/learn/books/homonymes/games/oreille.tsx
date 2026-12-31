// Under Sami’s headphones: a sentence is said once, and it can be written in several ways. Only
// one is right. The English is there from the start: without it, nobody could choose.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { canSay, say, useSaying } from '../../inside/voice';
import { Portrait } from '../art/people';
import type { Said } from '../types';
import { bareOf, cx, Ear, Rounded, Say } from '../ui';
import type { Play } from './ask';

interface Data { rounds: { said: Said; pick: string[]; ok: number; why: string; no?: string }[] }
export function Oreille({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const hear = (i: number) => { const s = rounds[i]?.said; if (s) void say(bareOf(s.fr), s.v); };
  const g = useRounds(ex.id, ex.total, hear), at = Math.min(g.at, ex.total - 1), r = rounds[at], text = bareOf(r.said.fr), on = useSaying() === text;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="tone" className="hm-hear" bravo="Quelle oreille !" after={<ul className="hm-said">{rounds.map(x => <li key={x.said.fr}><b lang="fr"><Rich text={x.said.fr} /></b> <Say text={x.said.fr} voice={x.said.v} /></li>)}</ul>}>
      <div className="hm-hear-top"><Portrait who="sami" eyes={g.won ? 'open' : 'shut'} mouth={g.won ? 'grin' : 'flat'} />
        <div>{canSay(text, r.said.v) && <button type="button" className={cx('hm-btn', on && 'is-on')} onClick={() => hear(at)}><Ear />Listen</button>}<p>{typo(r.said.en)}</p></div></div>
      <ul className="hm-strips">{r.pick.map((t, i) => { const bad = g.bad.includes(String(i)); return <li key={t}><button type="button" data-c={i} lang="fr" className={cx(bad && 'is-bad', g.won && i === r.ok && 'is-ok')} disabled={bad} onClick={() => { if (i === r.ok) g.win(r.said); else g.miss(i); }}>{typo(t)}</button></li>; })}</ul>
      <p className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : g.bad.length ? <Rich text={r.no ?? 'It sounds right, and it is written wrong. Try the tests of this chapter.'} /> : ' '}</p>
    </Rounded>
  );
}
