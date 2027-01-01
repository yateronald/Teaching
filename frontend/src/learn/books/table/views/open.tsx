// The first two pages of a chapter, one table over the two, and its last page.
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Chapter, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { CLOTHS } from '../art/cloth';
import { DISHES } from '../art/dishes';
import { Painted } from '../art/letters';
import { OPENINGS } from '../art/large';
import { placeOf, RECIPES } from '../chapters';
import type { OpenData } from '../types';
import { cx, Page, Say } from '../ui';

const Half = ({ id, side }: { id: string; side: 0 | 1 }) => {
  const Art = OPENINGS[id], K = CLOTHS[placeOf(id)];
  return <svg className="rc-full" viewBox={`${side * 300} 0 300 420`} preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g transform="translate(-60 -240)"><K w={720} h={700} s={1.25} /></g>{Art && <Art />}</svg>;
};
/** Long names are painted on two lines. */
const cut = (name: string): string[] => { const at = name.length > 13 ? name.lastIndexOf(' ') : -1; return at > 0 ? [name.slice(0, at), name.slice(at + 1)] : [name]; };

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  return (
    <Page bare className={cx('rc-open', `is-${chapter.id}`)} art={<Half id={chapter.id} side={0} />}>
      <h2 lang="fr" aria-label={chapter.name}>{cut(chapter.name).map(t => <Painted key={t} text={t} className="rc-painted" a={14.5} b={5} />)}</h2>
      <div className="rc-card rc-open-line"><p lang="fr">{typo(line)}</p><small>{typo(en)}</small></div>
    </Page>
  );
}
/** The page of the notebook, on the other half of the table. */
export function OpenPage({ data, arg }: Given) {
  const { note, can } = data as OpenData;
  return (
    <Page bare className="rc-open is-right" art={<Half id={arg} side={1} />}>
      <div className="rc-notebook"><p lang="fr">{typo(note.fr)}<Say s={note} /></p><small>{typo(note.en)}</small>
        <div><b>In this chapter</b><ul>{can.map(t => <li key={t}><Rich text={t} /></li>)}</ul></div></div>
    </Page>
  );
}

/** A jar for each exercise of the pantry: it is full once the exercise is done. */
const Jars = ({ n, full }: { n: number; full: number }) => <>{Array.from({ length: n }, (_, i) => { const c = ['#d9391f', '#f0a21c', '#4f8f5b', '#7a3b66', '#1f4fb0', '#e2762a'][i % 6]; return <g key={i} transform={`translate(${((i - (n - 1) / 2) * 25).toFixed(1)} 2)`}><circle cx="3" cy="3" r="10.5" fill="#241a4d" opacity=".27" /><circle r="10.5" fill="#b9cfd3" /><circle cx="-.3" cy="-.3" r="9.7" fill="#eef8f8" />{i < full ? <><circle r="8" fill={c} /><path d="M-5 -2a5.4 5.4 0 0 1 4 -3.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".8" /></> : <circle cx=".8" cy=".8" r="7.6" fill="#d3e4e6" />}</g>; })}</>;
/** Which recipes are cooked: their exercises are done. */
export function useServed() {
  const book = useBook(), answers = useKept(k => k.answers);
  return RECIPES.map(c => book.chapters.some(x => x.id === c.id) && stateOf(book, [c.id], answers).lit);
}
export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go } = useNav(), answers = useKept(k => k.answers);
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const i = placeOf(chapter), next = book.chapters[book.chapters.findIndex(c => c.id === chapter) + 1], left = total - done, K = CLOTHS[i], pantry = i > 11;
  const rest = done ? `${left === 1 ? 'One exercise' : `${left} exercises`} left` : `${total} exercises`;
  return (
    <Page className={cx('rc-done', lit && 'is-served')}>
      <svg className="rc-done-art" viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><K w={300} h={120} s={0.8} /><g transform="translate(150 58) scale(1.9)">{pantry ? <Jars full={lit ? total : done} n={total} /> : lit ? DISHES[i] : <><circle cx="4" cy="4" r="24" fill="#241a4d" opacity=".27" /><circle r="24" fill="#dcdde8" /><circle cx="-.5" cy="-.5" r="23.2" fill="#fdfcf7" /><circle r="17.3" fill="#dcdde8" /><circle cx=".6" cy=".6" r="16" fill="#fdfcf7" /></>}</g></svg>
      <h3 lang="fr"><Painted text={lit ? (pantry ? 'bien rangé !' : 'c’est servi !') : 'à finir'} className="rc-painted" /></h3>
      <p>{pantry ? (lit ? 'Everything is back in its place, or almost. The notebook is yours now: cook.' : `${rest}, and everything will be in its place.`) : lit ? `The dish is on the table, and the hand of its guest is on the cover.` : `${rest}, and this plate is full. A new guest sits down on the cover of the book.`}</p>
      <ul>{list.map(({ ex, sheet, result }) => {
        const ok = result.done === result.total;
        return <li key={ex.id}><button type="button" onClick={() => go(sheet)} className={ok ? 'is-done' : ''}><i aria-hidden="true" /><span>{typo(ex.title)}</span><small>{ok ? `${result.right}/${result.total}` : result.done ? `${result.done}/${result.total}` : 'to do'}</small></button></li>;
      })}</ul>
      {next && <button type="button" className="rc-btn" onClick={() => go(next.id)}>Next: <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}
