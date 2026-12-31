// The pages of a chapter that are drawn: the scene, the counter of the café, the point won.
import { useNav } from '../../inside/nav';
import { chapterOf, exercisesIn, useBook } from '../../inside/book';
import { resultOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept } from '../../store';
import { Portrait } from '../art/people';
import { PICTURES } from '../art/picList';
import { Own, Sign } from '../art/signs';
import { CHAPTERS } from '../chapters';
import type { CafeData, SceneData } from '../types';
import { cx, Fr, Head, Page } from '../ui';

const Pic = ({ id, keep = 'YMid' }: { id: string; /** What stays when the page is short. */ keep?: string }) => { const it = PICTURES[id]; if (!it) return null; const A = it.art; return <svg viewBox={it.box ?? '0 0 300 130'} preserveAspectRatio={`xMid${keep} slice`} aria-hidden="true"><A /></svg>; };

/** These pictures need all their height. */
const TALL = new Set(['statue', 'trottoir', 'col', 'peage', 'mer', 'phare', 'retour']);
export function Scene({ data }: Given) {
  const d = data as SceneData, [hidden, hide] = useDraft(`${d.art}/en`, '');
  return (
    <Page className="cg-scene is-top">
      <div className={cx('cg-scene-art', TALL.has(d.art) && 'is-tall')}><Pic id={d.art} keep="YMax" /></div>
      <header><h3 lang="fr">{typo(d.fr)}</h3><p>{typo(d.en)} <button type="button" className="bk-link" onClick={() => hide(hidden ? '' : '1')}>{hidden ? 'Show the English' : 'Hide the English'}</button></p></header>
      <ol className={cx(hidden && 'is-covered')}>{d.lines.map((x, i) => <li key={i}><Portrait who={x.who} mood={x.mood ?? 'talk'} /><p><Fr s={x} /></p></li>)}</ol>
    </Page>
  );
}

/** Two columns: what is said at the counter, and what is written. */
export function Cafe({ arg, data }: Given) {
  const d = data as CafeData;
  return (
    <Page className="cg-cafe is-top">
      <div className="cg-awning"><Pic id={`cafe-${arg}`} keep="YMin" /></div>
      <Head fr={d.fr} en={d.en} />
      <ul>{d.rows.map(r => <li key={r.say.fr}><p><Fr s={r.say} /></p><p className="cg-full"><span lang="fr"><Rich text={r.full} /></span><small>{typo(r.reg)}</small></p>{r.d && <p className="cg-rule-d"><Rich text={r.d} /></p>}</li>)}</ul>
      <p className="cg-tip"><Sign k="bis" pic="tasse" /><span><Rich text={d.note} /></span></p>
    </Page>
  );
}

/** Which chapters are finished. */
export function useWon(): Set<string> {
  const book = useBook(), answers = useKept(k => k.answers), won = new Set<string>();
  for (const c of CHAPTERS) {
    const list = exercisesIn(book).filter(e => e.chapter === c.id), shut = book.closed.find(x => x.id === c.id);
    if (list.length ? list.every(e => { const r = resultOf(e.ex, answers[e.ex.id] ?? {}); return r.done === r.total; }) : shut?.ex.length && shut.ex.every(e => Array.from({ length: e.total }, (_, i) => answers[e.id]?.[i]).every(x => x !== undefined))) won.add(c.id);
  }
  return won;
}
/** The twelve points of the licence. */
export const Points = ({ won, now }: { won: Set<string>; now?: string }) => <ol className="cg-points" role="img" aria-label={`${CHAPTERS.slice(0, 12).filter(c => won.has(c.id)).length} points out of 12`}>{CHAPTERS.slice(0, 12).map(c => <li key={c.id} className={cx(won.has(c.id) && 'is-won', c.id === now && 'is-now')}>{c.mark}</li>)}</ol>;

/** The end of a chapter: one more point on the licence. */
export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go, pageOf } = useNav(), answers = useKept(k => k.answers), won = useWon(), ok = won.has(chapter);
  const c = chapterOf(book, chapter)!, next = CHAPTERS[CHAPTERS.findIndex(x => x.id === chapter) + 1];
  const list = exercisesIn(book).filter(e => e.chapter === chapter).map(e => ({ ...e, r: resultOf(e.ex, answers[e.ex.id] ?? {}) }));
  const left = list.filter(e => e.r.done < e.r.total).length;
  return (
    <Page className={cx('cg-done is-top', ok && 'is-won')}>
      <div className="cg-done-art"><Pic id={`fin-${chapter}`} /><Own id={chapter} /></div>
      <header><h3 lang="fr">{ok ? typo('Un point de plus !') : typo(c.name)}</h3><p>{ok ? `Point ${c.mark} is on your licence.` : left === list.length ? 'Do the exercises of this chapter, and its point goes on your licence.' : left === 1 ? 'One more exercise, and the point is yours.' : `${left} exercises to go, and the point is yours.`}</p></header>
      <Points won={won} now={chapter} />
      <ul>{list.map(e => <li key={e.ex.id}><button type="button" onClick={() => go(e.sheet)}><span lang="fr">{typo(e.ex.title)}</span><small>{e.r.done === e.r.total ? `${e.r.right} / ${e.r.total}` : e.r.done ? `${e.r.done} of ${e.r.total}` : 'to do'}</small><em>{pageOf(e.sheet)}</em></button></li>)}</ul>
      {next && <button type="button" className="cg-btn" onClick={() => go(next.id)}>Next: <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}
