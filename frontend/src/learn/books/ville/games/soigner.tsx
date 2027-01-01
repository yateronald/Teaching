// « À qui le tour ? »: somebody says what is wrong; one gives what helps, and the colour comes back.
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { Thing } from '../art/things-of';
import type { Placed, Said } from '../types';
import { bareOf, cx, GameFrame, Hear, Plate, speak } from '../ui';
import type { Play } from '.';

/** `who`: the picture of the one who asks; `id`: what is needed; `no`: why the other things are of no use. */
export interface SoignerData { shelf: Placed[]; asks: (Said & { who: [string, string]; id: string; no: string })[]; wide?: true }
export function Soigner({ data }: Given) {
  const ex = data as Play, { shelf, asks, wide } = ex.data as SoignerData, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)], miss = shelf.find(w => w.id === g.bad[g.bad.length - 1]);
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-soigner" after={<ul className="mv-colis-said">{asks.map(x => <li key={x.fr} lang="fr">{typo(bareOf(x))} <Plate w={shelf.find(w => w.id === x.id)!} /></li>)}</ul>}>
      <Hear s={a} id={ex.id} open={g.won} />
      <div className="mv-one"><Thing key={a.fr} scene={a.who[0]} id={a.who[1]} on={g.won} pad={3} />{g.won && <Thing scene={shelf.find(w => w.id === a.id)!.at} id={a.id} pad={3} className="is-given" />}</div>
      <ul className={cx('mv-shelf', wide && 'is-big')}>{shelf.map(w => <li key={w.id}><button type="button" disabled={g.won || g.bad.includes(w.id)} onClick={() => { if (w.id === a.id) g.win(w); else g.miss(w.id); }} aria-label={w.en}><Thing scene={w.at} id={w.id} pad={2} on={!g.bad.includes(w.id)} /></button></li>)}</ul>
      <p className="mv-why" role="status">{g.won ? <><Plate w={shelf.find(w => w.id === a.id)!} /> {typo(a.en)}</> : miss ? <><Plate w={miss} />? {typo(a.no)}</> : `${g.at + 1} of ${g.total}`}</p>
    </GameFrame>
  );
}
