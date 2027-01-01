// « Où est la clé ? »: something is asked for, one looks for it in the big picture and touches it.
import { useMemo } from 'react';
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { LitCtx } from '../art/it';
import type { AskData, Word } from '../types';
import { Bravo, Brush, cx, Hear, Page, Plate, Say, speak } from '../ui';
import { aimed, Drawn, press, SceneTitle } from '../views/scene';
import type { Play } from '.';

const ask = (w: Word) => `Où ${/^les /.test(w.fr) ? 'sont' : 'est'} ${w.fr} ?`;
/** One asks for a word (its name), or says a sentence that leads to the thing. `ear`: one only hears it. `lit`: everything has its colour. `not`: what one answers when nothing must be touched. */
export function Cherche({ data }: Given) {
  const ex = data as Play, d = ex.data as AskData, by = useMemo(() => new Map(d.words.map(w => [w.id, w])), [d]);
  const asks = useMemo(() => d.asks.map(a => { if (typeof a !== 'string') return { ...a, q: a.fr }; const w = by.get(a)!; return { at: a, fr: w.fr, en: w.en, v: w.v, q: d.ear ? w.fr : ask(w) }; }), [d, by]);
  const g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)], got = asks.slice(0, g.over ? g.total : g.at + (g.won ? 1 : 0)).map(x => x.at);
  const miss = by.get(g.bad[g.bad.length - 1]), nothing = g.bad[g.bad.length - 1] === '-', help = g.bad.length > 2, said = !d.asks.some(x => typeof x === 'string');
  const touch = (id: string) => { if (g.over || g.won) return; if (id === a.at) g.win(said ? undefined : { fr: a.fr, v: a.v }); else g.miss(id); };
  return (
    <Page at={g.page} round={g.over || g.won ? undefined : String(g.at)} className={cx('mv-cherche', d.half && `is-half-${d.half}`, d.left && 'is-title-l', d.night && 'is-night')}>
      <div className="mv-scene-view" data-still tabIndex={-1}>
        <LitCtx.Provider value={{ has: id => g.over || !!d.lit || got.includes(id), n: g.over || d.lit ? 999 : got.length, name: id => by.get(id)?.en, last: help ? a.at : undefined }}>
          <svg viewBox={`${d.half === 'r' ? 500 : 0} 0 500 700`} preserveAspectRatio="xMidYMin slice" className={cx('mv-ax', help && 'is-help')} role="group" aria-label={ex.title} onClick={e => { const id = aimed(e, x => by.has(x), a.at); if (id) touch(id); }} onKeyDown={e => press(e, touch)}><Drawn scene={d.scene} half={d.half} /></svg>
        </LitCtx.Provider>
      </div>
      <SceneTitle title={[ex.title, ex.how]} />
      <div className="mv-gloss is-game" role="status">
        {g.over ? <Bravo g={g} /> : <>
          {d.ear ? <Hear s={a} id={ex.id} open={g.won} /> : <p className={cx('mv-ask', a.q.length > 30 && 'is-long')}><span lang="fr">{typo(a.q)}</span><Say s={a} /></p>}
          <p className="mv-ask-hint">{g.won ? (said ? a.en : <><Plate w={by.get(a.at)!} /> {a.en}</>) : help ? (a.at === '-' ? 'Nothing to touch this time.' : 'Look, it is moving a little.') : nothing ? 'Yes, there is something to touch.' : miss ? <>That is <Plate w={miss} />. {d.ear ? 'Listen' : said ? 'Read' : 'Look'} again.</> : `${g.at + 1} of ${g.total}`}</p>
          {d.not && <button type="button" className="mv-btn mv-not" onClick={() => touch('-')}>{d.not}</button>}
        </>}
        <Brush n={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} />
      </div>
    </Page>
  );
}
