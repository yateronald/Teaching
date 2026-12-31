// Chapter 2: the departure board. People ask; the answer is somewhere on it.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import type { Who } from '../art/people';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { clock: string; board: string[][]; rounds: (Said & { who: Who; ok: [number, number]; word: string; /** What turns on the board when the round begins. */ set?: [number, number, string][]; /** What the right cell becomes. */ flip?: string })[] }
const COLS = ['Heure', 'Destination', 'Porte', 'Remarque'], WIDE = [5, 10, 3, 13];

export function Tableau({ data }: Given) {
  const ex = data as Play<Data>, { clock, board, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const now = Math.min(g.at, ex.total - 1), r = rounds[now];
  const cell = (i: number, j: number) => {
    let v = board[i][j];
    rounds.forEach((x, k) => {
      if (k <= now) x.set?.forEach(([a, b, t]) => { if (a === i && b === j) v = t; });
      if (x.flip && x.ok[0] === i && x.ok[1] === j && (k < now || (k === now && (g.won || g.over)))) v = x.flip;
    });
    return v;
  };
  const table = (play: boolean) => (
    <div className="vy-flaps" role="group" aria-label="Departures">
      <p className="vy-flaps-top"><b>Départs</b><span>{clock}</span></p>
      <div className="vy-flaps-row is-head">{COLS.map(c => <span key={c}>{c}</span>)}</div>
      {board.map((_, i) => <div className="vy-flaps-row" key={i}>{COLS.map((c, j) => {
        const v = cell(i, j), id = `${i}.${j}`, ok = play && g.won && r.ok[0] === i && r.ok[1] === j;
        return <button key={c} type="button" data-c={id} disabled={!play} className={cx(ok && 'is-ok', play && g.bad.includes(id) && 'is-bad', j === 3 && v !== 'À L’HEURE' && 'is-news')} aria-label={`${c}: ${v}`} onClick={() => { if (g.won) return; if (r.ok[0] === i && r.ok[1] === j) g.win({ fr: r.word }); else g.miss(id); }}><span key={v}>{v.padEnd(WIDE[j], ' ')}</span></button>;
      })}</div>)}
    </div>
  );
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-board" bravo="Bon vol !" after={table(false)}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      {table(true)}
    </Rounded>
  );
}
