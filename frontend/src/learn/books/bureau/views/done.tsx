// Which rooms are lit, and the last page of a chapter: its room, in the dark until its exercises are done.
import { chapterOf, exercisesIn, useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { resultOf } from '../../inside/results';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { CellarArt, RoofArt, RoomArt } from '../art/rooms';
import { CHAPTERS } from '../chapters';
import { cx, Page } from '../ui';

export function useWon(): Set<string> {
  const book = useBook(), answers = useKept(k => k.answers), won = new Set<string>();
  for (const c of CHAPTERS) {
    const list = exercisesIn(book).filter(e => e.chapter === c.id), shut = book.closed.find(x => x.id === c.id);
    if (list.length ? list.every(e => { const r = resultOf(e.ex, answers[e.ex.id] ?? {}); return r.done === r.total; }) : shut?.ex.length && shut.ex.every(e => Array.from({ length: e.total }, (_, i) => answers[e.id]?.[i]).every(x => x !== undefined))) won.add(c.id);
  }
  return won;
}
export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go, pageOf } = useNav(), answers = useKept(k => k.answers), ok = useWon().has(chapter);
  const c = chapterOf(book, chapter)!, i = CHAPTERS.findIndex(x => x.id === chapter), next = CHAPTERS[i + 1];
  const list = exercisesIn(book).filter(e => e.chapter === chapter).map(e => ({ ...e, r: resultOf(e.ex, answers[e.ex.id] ?? {}) }));
  const left = list.filter(e => e.r.done < e.r.total).length;
  return (
    <Page className={cx('bu-done', ok && 'is-won')} of={chapter}>
      <div className="bu-done-art"><svg viewBox={i === 12 ? '133 0 240 60' : '0 0 240 76'} preserveAspectRatio="xMidYMax slice" aria-hidden="true">{i === 12 ? <CellarArt on={ok} /> : i === 11 ? <RoofArt on={ok} sky /> : <RoomArt i={i} on={ok} />}</svg></div>
      <header><h3 lang="fr">{typo(ok ? 'La lumière est revenue.' : 'Il fait noir, ici.')}</h3><p>{ok ? `Room ${c.mark} is lit, and it is lit on the cover too.` : left === list.length ? 'This room is still in the dark. Do the exercises of the chapter, and its lamps come on.' : left === 1 ? 'One more exercise, and the lamps come on.' : `${left} more exercises, and the lamps come on.`}</p></header>
      <ul>{list.map(e => <li key={e.ex.id} className={cx(e.r.done === e.r.total && 'is-lit')}><button type="button" onClick={() => go(e.sheet)}><i aria-hidden="true" /><span lang="fr">{typo(e.ex.title)}</span><small>{e.r.done === e.r.total ? `${e.r.right} / ${e.r.total}` : e.r.done ? `${e.r.done} of ${e.r.total}` : 'to do'}</small><em>{pageOf(e.sheet)}</em></button></li>)}</ul>
      {next && <button type="button" className="bu-btn" onClick={() => go(next.id)}>{next.mark}. <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}
