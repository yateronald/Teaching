// « Cache-cache »: a sentence says where Léo is. One touches the place, and there he is.
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { Cache, PLACES } from '../art/scenes/cache';
import type { Said } from '../types';
import { cx, GameFrame, Say, speak } from '../ui';
import type { Play } from '.';

interface Data { asks: (Said & { at: string })[] }
export function Place({ data }: Given) {
  const ex = data as Play, { asks } = ex.data as Data, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[g.at], miss = asks.find(x => x.at === g.bad[g.bad.length - 1]);
  const touch = (at: string) => { if (g.won) return; if (at === a.at) g.win(); else g.miss(at); };
  const Room = (
    <div className="mv-place-room">
      <svg viewBox="0 88 500 512" className="mv-ax" aria-hidden="true"><Cache who={g.over ? 'entre' : g.won ? a.at : undefined} /></svg>
      {!g.over && !g.won && asks.map(x => <button key={x.at} type="button" disabled={g.bad.includes(x.at)} className={cx('mv-place-spot', g.bad.length > 2 && x.at === a.at && 'is-help')} style={{ left: `${PLACES[x.at].x / 5}%`, top: `${(PLACES[x.at].y - 88) / 5.12}%` }} onClick={() => touch(x.at)} aria-label={x.en.replace('Léo is ', '')}><span /></button>)}
    </div>
  );
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-place" after={Room}>
      {a && <>
        <p className="mv-place-ask"><span lang="fr">{typo(a.fr)}</span><Say s={a} /></p>
        {Room}
        <p className="mv-place-say" role="status">{g.won ? a.en : miss ? <>Nobody here. For this place one says: <b lang="fr">{typo(miss.fr.replace('Léo est ', ''))}</b></> : 'Eight dots, eight places.'}</p>
      </>}
    </GameFrame>
  );
}
