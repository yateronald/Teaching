// « C'est quel jour ? »: somebody says when; one touches the day on the sheet of the month.
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { Thing } from '../art/things-of';
import type { Said } from '../types';
import { bareOf, cx, GameFrame, Hear, speak } from '../ui';
import type { Play } from '.';

/** `first`: the column of the 1st (0: Monday). `pic`: what is stuck on the day once it is found. `why`: how one knows. */
export interface AgendaData { month: string; days: number; first: number; today: number; asks: (Said & { who: string; day: number; pic: [string, string]; why: string })[] }
const SHORT = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'], LONG = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export function Agenda({ data }: Given) {
  const ex = data as Play, { month, days, first, today, asks } = ex.data as AgendaData, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)];
  const done = asks.slice(0, g.won || g.over ? g.at + 1 : g.at), of = (n: number) => `${LONG[(first + n - 1) % 7]} ${n === 1 ? 'premier' : n}`, miss = g.bad[g.bad.length - 1];
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-agenda" after={<ul className="mv-colis-said">{asks.map(x => <li key={x.fr} lang="fr">{typo(bareOf(x))}<small>{typo(x.en)}</small></li>)}</ul>}>
      <Hear s={a} id={ex.id} open={g.won} />
      <div className="mv-month"><p lang="fr">{month}</p><ol aria-hidden="true">{SHORT.map(d => <li key={d} lang="fr">{d}</li>)}</ol>
        <ul>{Array.from({ length: first }, (_, i) => <li key={`e${i}`} aria-hidden="true" />)}{Array.from({ length: days }, (_, i) => { const n = i + 1, hit = done.find(x => x.day === n); return (
          <li key={n}><button type="button" data-day={n} disabled={g.won || g.bad.includes(String(n))} className={cx(n === today && 'is-today', hit && 'is-hit', g.bad.includes(String(n)) && 'is-off')} aria-label={`${of(n)}${n === today ? ' (today)' : ''}`} onClick={() => { if (n === a.day) g.win(); else g.miss(String(n)); }}>{hit && <Thing scene={hit.pic[0]} id={hit.pic[1]} pad={2} />}<span>{n}</span></button></li>
        ); })}</ul></div>
      <p className="mv-why" role="status">{g.won ? <><b lang="fr">{a.who}</b>: {typo(a.en)}</> : miss ? <><span lang="fr">{typo(of(+miss))}</span>? {typo(a.why)}</> : <>{a.who} speaks. Today is <span lang="fr">{of(today)}</span>, in the ring.</>}</p>
    </GameFrame>
  );
}
