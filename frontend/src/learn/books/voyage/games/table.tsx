// Chapter 6: three guests, nine dishes. Each says what is wanted, or what is not possible.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Portrait, type Who } from '../art/people';
import { Thing } from '../art/things';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { dishes: { pic: string; fr: string; of: string; price: number }[]; names: string[]; guests: Who[]; rounds: (Said & { who: Who; ok: number; word: string })[] }

export function Table({ data }: Given) {
  const ex = data as Play<Data>, { dishes, names, guests, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const r = rounds[Math.min(g.at, ex.total - 1)], done = rounds.slice(0, g.at + (g.won ? 1 : 0)), gone = new Set(done.map(x => x.ok));
  const cloth = (
    <div className="vy-cloth">{guests.map(who => (
      <div key={who} className={cx(who === r.who && !g.won && !g.over && 'is-next')}><Portrait who={who} mood={done.some(x => x.who === who) ? 'smile' : 'calm'} flip={who !== 'joseph'} />{[0, 1, 2].map(n => { const d = done.find(x => x.who === who && Math.floor(x.ok / 3) === n); return <span key={n}>{d && <Thing id={dishes[d.ok].pic} />}</span>; })}</div>
    ))}</div>
  );
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-dinner" bravo="Bon appétit !" after={<>{cloth}<p className="vy-total"><b lang="fr">L’addition : {dishes.reduce((a, d) => a + d.price, 0)} €</b><small>The bill, for three people and nine dishes.</small></p></>}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      <div className="vy-card">{names.map((name, n) => (
        <div key={name}><h4 lang="fr">{name}</h4>{dishes.slice(n * 3, n * 3 + 3).map((d, i) => { const id = n * 3 + i, served = gone.has(id); return (
          <button key={d.fr} type="button" data-c={id} disabled={served && !(g.won && id === r.ok)} className={cx(served && 'is-served', g.won && id === r.ok && 'is-ok', g.bad.includes(String(id)) && 'is-bad')} onClick={() => { if (g.won) return; if (id === r.ok) g.win({ fr: r.word }); else g.miss(id); }}>
            <Thing id={d.pic} /><b lang="fr">{typo(d.fr)}</b><small lang="fr">{typo(d.of)}</small>
          </button>
        ); })}</div>
      ))}</div>
      {cloth}
    </Rounded>
  );
}
