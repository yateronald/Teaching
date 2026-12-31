// Chapter 3: the platform, the coach, the seat, for three travellers.
import { useRounds, type Rounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Portrait, type Who } from '../art/people';
import { Thing } from '../art/things';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Round extends Said { who: Who; view: 'voie' | 'voiture' | 'place'; ok: string; word: string; from?: number; taken?: number[] }
interface Data { tracks: string[][]; coaches: string[][]; rounds: Round[] }
const PIC: Record<string, string> = { 'Espace silence': 'oreiller', Salon: 'siege', Restaurant: 'restaurant', Familles: 'attente', Vélos: 'velo' };

export function Quai({ data }: Given) {
  const ex = data as Play<Data>, { tracks, coaches, rounds } = ex.data;
  const g: Rounds = useRounds(ex.id, ex.total);
  const r = rounds[Math.min(g.at, ex.total - 1)];
  const touch = (id: string) => { if (g.won) return; if (id === r.ok) g.win({ fr: r.word }); else g.miss(id); };
  const look = (id: string) => cx(g.won && id === r.ok && 'is-ok', g.bad.includes(id) && 'is-bad');
  const step = ['voie', 'voiture', 'place'].indexOf(r.view);
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-quai" bravo="En voiture !" after={<div className="vy-rake is-over">{coaches.map(([n, c, what]) => <div className="vy-coach" key={n}><b>{n}</b><Thing id={PIC[what]} /><span>{c || ' '}</span></div>)}</div>}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      <ol className="vy-ticket" aria-hidden="true">{['Voie', 'Voiture', 'Place'].map((t, i) => {
        const done = i < step || (i === step && g.won), v = rounds[Math.min(g.at, ex.total - 1) - step + i];
        return <li key={t} className={cx(i === step && 'is-now')}><span>{t}</span><b>{done ? v.ok : ' '}</b></li>;
      })}</ol>
      {r.view === 'voie' && <div className="vy-tracks">{tracks.map(([n, to, time, by]) => (
        <button key={n} type="button" data-c={n} className={look(n)} onClick={() => touch(n)} aria-label={`Voie ${n}, ${to}, ${time}, ${by}`}><b>{n}</b><span lang="fr"><strong>{to}</strong><em>{typo(time)}</em><small>{by}</small></span></button>
      ))}</div>}
      {r.view === 'voiture' && <div className="vy-rake">{coaches.map(([n, c, what]) => (
        <button key={n} type="button" data-c={n} className={cx('vy-coach', look(n))} onClick={() => touch(n)} aria-label={`Voiture ${n}, ${c}, ${what}`}><b>{n}</b><Thing id={PIC[what]} /><span lang="fr">{c && <strong>{c === '1re' ? <>1<sup>re</sup> classe</> : <>2<sup>e</sup> classe</>}</strong>}<small>{what}</small></span></button>
      ))}</div>}
      {r.view === 'place' && <div className="vy-seats"><p lang="fr">fenêtre</p><div>{Array.from({ length: 20 }, (_, i) => {
        const from = r.from ?? 1, n = from + i, id = String(n), full = r.taken?.includes(n);
        return <button key={n} type="button" data-c={id} disabled={full} className={look(id)} style={{ gridColumn: Math.floor(i / 4) + 1, gridRow: [1, 2, 4, 5][i % 4] }} onClick={() => touch(id)} aria-label={full ? `Place ${n}, occupée` : `Place ${n}`}>{full ? <Portrait who={(['voyageur', 'touriste', 'guide', 'hotel', 'policier', 'awa'] as const)[n % 6]} /> : <b>{n}</b>}</button>;
      })}<i lang="fr">couloir</i></div><p lang="fr">fenêtre</p></div>}
    </Rounded>
  );
}
