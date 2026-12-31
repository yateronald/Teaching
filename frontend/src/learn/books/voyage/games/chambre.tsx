// Chapter 5: a room where nothing works. One touches what is broken, or says it on the phone; it is then repaired.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import type { Who } from '../art/people';
import { Chambre as Room, type Broken } from '../art/scenes5';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { rounds: (Said & { who: Who; at: Broken; word: string; pick?: string[]; ok?: number })[] }
/** Where each thing is, in hundredths of the picture: left, top, width, height. */
const BOX: Record<Broken, [number, number, number, number]> = { robinet: [83, 41, 15, 17], lampe: [26, 45, 9, 18], tele: [5, 48, 20, 16], serviette: [74, 65, 11, 19], clim: [40, 7, 24, 21], drap: [36, 65, 34, 27], oreiller: [38, 50, 29, 14], volet: [0, 13, 37, 34] };

export function Chambre({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const r = rounds[Math.min(g.at, ex.total - 1)], done = g.at + (g.won ? 1 : 0);
  const broken = rounds.slice(done).map(x => x.at), box = (b: Broken) => { const [left, top, width, height] = BOX[b]; return { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }; };
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-room" bravo="Bonne nuit !" after={<div className="vy-room-art"><Room people={false} /></div>}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      <div className="vy-room-art">
        <Room broken={broken} people={false} />
        {r.pick ? <i className={cx('vy-ring', g.won && 'is-ok')} style={box(r.at)} /> : (Object.keys(BOX) as Broken[]).map(b => (
          <button key={b} type="button" data-c={b} style={box(b)} className={cx(g.won && b === r.at && 'is-ok', g.bad.includes(b) && 'is-bad')} aria-label={b} onClick={() => { if (g.won) return; if (b === r.at) g.win({ fr: r.word }); else g.miss(b); }} />
        ))}
      </div>
      <div className="vy-phone">{r.pick ? r.pick.map((t, i) => (
        <button key={t} type="button" data-i={i} lang="fr" className={cx(g.won && i === r.ok && 'is-ok', g.bad.includes(String(i)) && 'is-bad')} onClick={() => { if (g.won) return; if (i === r.ok) g.win({ fr: r.word }); else g.miss(i); }}>{typo(t)}</button>
      )) : <p>Touch it in the room.</p>}</div>
    </Rounded>
  );
}
