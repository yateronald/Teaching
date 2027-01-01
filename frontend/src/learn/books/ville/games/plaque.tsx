// « La bonne plaque »: a thing, and the two plates that are left: le, or la.
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { Thing } from '../art/things-of';
import type { Placed, Word } from '../types';
import { cx, GameFrame, Plate } from '../ui';
import type { Play } from '.';

export function Plaque({ data }: Given) {
  const ex = data as Play, { words } = ex.data as { words: Placed[] }, g = useRounds(ex.id, ex.total);
  const w = words[g.at], bare = (x: Word) => x.fr.replace(/^(le |la |les |l’)/, ''), missed = g.bad.length > 0;
  const Wall = <ul className="mv-plaque-wall">{words.slice(0, g.over ? g.total : g.at).map(x => <li key={x.id}><Thing scene={x.at} id={x.id} pad={2} /><Plate w={x} /></li>)}</ul>;
  const pick = (k: 'm' | 'f') => { if (g.won) return; if (w.k === k) g.win({ fr: w.fr, v: w.v }); else g.miss(k); };
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-plaque-game" after={Wall}>
      {w && <>
        <div className={cx('mv-plaque-now', g.won && 'is-won')} key={g.at}>
          <Thing scene={w.at} id={w.id} on={g.won} pad={3} />
          {g.won ? <Plate w={w} /> : <p lang="fr" className="mv-plaque-bare">{typo(bare(w))}</p>}
          <small>{typo(w.en)}</small>
        </div>
        <div className="mv-plaque-two">
          {(['m', 'f'] as const).map(k => <button key={k} type="button" disabled={g.bad.includes(k)} onClick={() => pick(k)} aria-label={k === 'm' ? 'le, un' : 'la, une'}><Plate w={{ k, fr: k === 'm' ? 'le' : 'la' }} /><small lang="fr">{k === 'm' ? 'un' : 'une'} {typo(bare(w))}</small></button>)}
        </div>
        <p className="mv-plaque-say" role="status">{g.won ? (w.tip?.includes('plate is') ? 'With *l’*, only the plate tells you.'.replace(/\*/g, '') : 'Hung!') : missed ? 'Not this one: the hooks do not fit.' : ' '}</p>
        {Wall}
      </>}
    </GameFrame>
  );
}
