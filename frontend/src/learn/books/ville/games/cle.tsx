// « La clé perdue »: the pigeon has the key, and flies from room to room. The neighbours say where.
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { KEY } from '../art/marks';
import { LitCtx } from '../art/it';
import { Pigeon } from '../art/town';
import type { Said, Word } from '../types';
import { Bravo, Brush, Page, Plate, Say, speak } from '../ui';
import { aimed, Drawn, press, SceneTitle } from '../views/scene';
import type { Play } from '.';

interface Data { words: Word[]; asks: (Said & { at: string; spot: 'top' | 'low' })[] }
export function Cle({ data }: Given) {
  const ex = data as Play, { words, asks } = ex.data as Data, names = useMemo(() => new Map(words.map(w => [w.id, w])), [words]);
  const g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)], svg = useRef<SVGSVGElement>(null), [at, put] = useState<{ x: number; y: number }>();
  const show = g.won || g.over, miss = names.get(g.bad[g.bad.length - 1]), help = g.bad.length > 2;
  // Where the bird is: on the thing, or at its foot.
  useLayoutEffect(() => { const b = show ? svg.current?.querySelector<SVGGElement>(`[data-it="${a.at}"]`)?.getBBox() : undefined; put(b && { x: b.x + b.width / 2, y: a.spot === 'top' ? b.y + 3 : b.y + b.height - 4 }); }, [show, a]);
  const touch = (id: string) => { if (show) return; if (id === a.at) g.win(); else g.miss(id); };
  return (
    <Page at={g.page} round={show ? undefined : String(g.at)} className="mv-cle">
      <div className="mv-cle-ask" role="status">
        <SceneTitle title={[ex.title, g.over ? 'The key is back.' : ex.how]} />
        {!g.over && <p className="mv-cle-say"><span lang="fr">{typo(a.fr)}</span><Say s={a} /></p>}
      </div>
      <div className="mv-cle-view" data-still tabIndex={-1}>
        <LitCtx.Provider value={{ has: () => true, n: 999, name: id => (show ? undefined : names.get(id)?.en), last: help ? a.at : undefined }}>
          <svg ref={svg} viewBox="0 0 1000 700" preserveAspectRatio="xMidYMax slice" className={help ? 'mv-ax is-help' : 'mv-ax'} role="group" aria-label={ex.title} onClick={e => { const id = aimed(e, x => names.has(x), a.at); if (id) touch(id); }} onKeyDown={e => press(e, touch)}>
            <Drawn scene="maison" />
            {at && <g className="mv-cle-bird"><Pigeon x={at.x} y={at.y} s={2.1} /><g transform={`translate(${at.x + 25} ${at.y - 24}) scale(1.15)`}>{KEY}</g></g>}
          </svg>
        </LitCtx.Provider>
      </div>
      <div className="mv-gloss is-game">
        {g.over ? <Bravo g={g} bravo="La voilà !" /> : <p className="mv-ask-hint">{g.won ? a.en : help ? 'Look, it is moving a little.' : miss ? <>That is <Plate w={miss} />. Read again.</> : <>{g.at + 1} of {g.total}<span className="mv-single">: slide the house sideways to see it all.</span></>}</p>}
        <Brush n={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} />
      </div>
    </Page>
  );
}
