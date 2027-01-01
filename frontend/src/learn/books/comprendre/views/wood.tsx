// The wood of the eight traps: where they are, two of them at a time, and those that have caught you.
import { useMemo } from 'react';
import { exercisesIn, useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept } from '../../store';
import { SCENES } from '../art';
import { Picture } from '../art/kit';
import { Emblem, TRAPS } from '../art/traps';
import type { DuoData, PaperData, Trap } from '../types';
import { cx, Head, Page, Say } from '../ui';

/** Where each trap is in the wood, in hundredths. */
const SPOTS: [Trap, number, number, number, number][] = [['echo', 13, 12, 13, 19], ['lune', 68, 3, 15, 20], ['intrus', 8.500, 30, 13, 15], ['voisin', 41.500, 32, 20, 14.500], ['calendrier', 1, 48, 12, 14], ['filet', 37, 46.800, 27, 18.500], ['miroir', 65, 62, 35, 19], ['miette', 52, 82, 40, 15]];
export function Wood({ data, arg }: Given) {
  const d = data as { title: string; lead: string; hint: string; more: Record<Trap, string> }, [at, set] = useDraft(`${arg}/wood`, ''), now = at as Trap | '', s = SCENES.bois;
  return (
    <Page side="eye" className="eq-look eq-wood">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-look-art eq-wide" style={{ aspectRatio: '600 / 420' }}>
        <Picture box={s.box} draw={s.draw} wavy={s.wavy} />
        {SPOTS.map(([k, x, y, w, h]) => <button key={k} type="button" aria-pressed={k === at} aria-label={TRAPS[k].en} onClick={() => set(k)} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} />)}
      </div>
      <section aria-live="polite" className={cx(!now && 'is-empty')}>{now ? <div className="eq-found"><Emblem trap={now} /><div><h4><span lang="fr">{typo(TRAPS[now].fr)}</span><small>{TRAPS[now].en}</small></h4><p>{typo(TRAPS[now].what)}</p><p className="eq-found-more"><Rich text={d.more[now]} /></p></div></div> : <p>{typo(d.hint)}</p>}</section>
      <ul className="eq-seals" aria-label="The eight traps">{SPOTS.map(([k]) => <li key={k}><button type="button" aria-pressed={k === at} onClick={() => set(k)} aria-label={TRAPS[k].en}><Emblem trap={k} /></button></li>)}</ul>
    </Page>
  );
}
export function Duo({ data }: Given) {
  const d = data as DuoData;
  return (
    <Page side="eye" className="eq-duo">
      <Head fr={d.title} en={d.lead} />
      {d.two.map(x => <section key={x.trap}>
        <header><Emblem trap={x.trap} /><h4><span lang="fr">{typo(TRAPS[x.trap].fr)}</span><small>{typo(TRAPS[x.trap].what)}</small></h4></header>
        <blockquote lang="fr"><Rich text={x.s.fr} /><Say s={x.s} /></blockquote><p className="eq-en">{typo(x.s.en)}</p>
        <p className="eq-bad" lang="fr">{typo(x.q)} <s>{typo(x.bad)}</s></p>
        <p><Rich text={x.why} /></p><p className="eq-sign-of"><b>How it shows</b> <Rich text={x.sign} /></p>
      </section>)}
      {d.foot && <p className="eq-advice"><Rich text={d.foot} /></p>}
    </Page>
  );
}
/** How often each trap has caught the reader, in all the questions of the book. */
export function useCaught(only?: (chapter: string) => boolean): { list: [Trap, number][]; seen: number } {
  const book = useBook(), answers = useKept(k => k.answers);
  return useMemo(() => {
    const n = Object.fromEntries(Object.keys(TRAPS).map(k => [k, 0])) as Record<Trap, number>; let seen = 0;
    for (const e of exercisesIn(book)) {
      if (e.ex.kind !== 'play' || (only && !only(e.chapter))) continue;
      const items = (e.ex.data as PaperData | undefined)?.items, a = answers[e.ex.id];
      if (!items || !a || !Array.isArray(items) || !('opts' in (items[0] ?? {}))) continue;
      items.forEach((q, i) => { if (a[i] === undefined) return; seen++; const trap = q.opts[Number(a[`p${i}`])]?.trap; if (trap) n[trap]++; });
    }
    return { list: (Object.entries(n) as [Trap, number][]).sort((a, b) => b[1] - a[1]), seen };
  }, [book, answers, only]);
}
export function Mine({ data }: Given) {
  const d = data as { title: string; lead: string; cure: Record<Trap, string>; to: Record<Trap, string> }, { list, seen } = useCaught(), { go, pageOf } = useNav(), top = Math.max(1, list[0][1]), total = list.reduce((s, x) => s + x[1], 0);
  return (
    <Page side="eye" className="eq-mine">
      <Head fr={d.title} en={total ? `${seen} questions answered so far, ${total} wrong answer${total > 1 ? 's' : ''}. This is what caught you, everywhere in the book.` : seen ? `${seen} questions answered so far, and no trap has caught you.` : d.lead} />
      <ol>{list.map(([k, n], i) => <li key={k} className={cx(!!total && i === 0 && 'is-first', !n && 'is-none')}>
        <Emblem trap={k} /><div><h4><span lang="fr">{typo(TRAPS[k].fr)}</span><b>{n}</b></h4><i style={{ width: `${(n / top) * 100}%` }} /><p><Rich text={d.cure[k]} /></p></div>
        <button type="button" onClick={() => go(d.to[k])} aria-label={`${TRAPS[k].en}, page ${pageOf(d.to[k])}`}>{pageOf(d.to[k])}</button>
      </li>)}</ol>
    </Page>
  );
}
