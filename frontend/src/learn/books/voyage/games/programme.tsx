// Chapter 8: a day on the island, from the sunrise to the night, and what goes at each hour.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import type { Who } from '../art/people';
import { Thing } from '../art/things';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { hours: number[]; rounds: (Said & { who: Who; pic: string; name: string; ok: number; word: string })[] }
/** The sky at each hour, and how high the sun stands in it. */
const SKY = ['#f9c98a', '#a8dbe0', '#7ecbd4', '#68c0cc', '#8fcfd2', '#f0935c', '#1c3a5c'], SUN = [12, 34, 58, 72, 52, 16, 0];

export function Programme({ data }: Given) {
  const ex = data as Play<Data>, { hours, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const r = rounds[Math.min(g.at, ex.total - 1)], done = rounds.slice(0, g.at + (g.won ? 1 : 0));
  const day = (
    <div className="vy-day">{hours.map((h, i) => {
      const it = done.find(x => x.ok === h), night = i === hours.length - 1;
      return (
        <button key={h} type="button" data-h={h} disabled={(!!it && !(g.won && it === r)) || g.over} style={{ background: SKY[i] }} className={cx(night && 'is-night', it && 'is-full', g.won && r.ok === h && 'is-ok', g.bad.includes(String(h)) && 'is-bad')} onClick={() => { if (g.won) return; if (h === r.ok) g.win({ fr: r.word }); else g.miss(h); }}>
          <b>{h} h</b>
          <svg viewBox="0 0 300 40" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">{night ? <><circle cx="272" cy="16" r="8" fill="#fdf3d0" /><circle cx="268" cy="14" r="8" fill={SKY[i]} />{[[150, 8], [186, 20], [214, 7], [236, 24], [120, 22]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.300" fill="#fff" />)}</> : <circle cx={120 + i * 28} cy={44 - SUN[i] * 0.44} r="10" fill="#f7bb3f" />}<path d="M0 34Q70 26 140 33T300 30V40H0Z" fill={night ? '#12263a' : '#2f7a56'} opacity={night ? 1 : 0.85} /></svg>
          {it && <span lang="fr"><Thing id={it.pic} /><i>{typo(it.name)}</i></span>}
        </button>
      );
    })}</div>
  );
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-plan" bravo="Quelle journée !" after={day}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      {day}
    </Rounded>
  );
}
