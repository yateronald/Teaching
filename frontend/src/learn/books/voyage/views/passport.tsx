// The end of a chapter: a page of the passport, and its stamp once the exercises are done.
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { Stamp } from '../art/stamps';
import { CHAPTERS, PLACES } from '../chapters';
import { cx, Page } from '../ui';

const STOPS = CHAPTERS.slice(0, 12);
/** Which places have their stamp. */
export function useStamps() {
  const book = useBook(), answers = useKept(k => k.answers);
  return new Set(STOPS.filter(c => stateOf(book, [c.id], answers).lit).map(c => c.id));
}

export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go } = useNav();
  const answers = useKept(k => k.answers), won = useStamps();
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const i = book.chapters.findIndex(c => c.id === chapter), next = book.chapters[i + 1], left = total - done;
  return (
    <Page className={cx('vy-visa', lit && 'is-lit')}>
      <header><p className="vy-visa-top"><span lang="fr">Visas</span><span>{i + 1} / 12</span></p></header>
      <div className="vy-visa-stamp"><Stamp id={chapter} on={lit} /></div>
      <h3>{lit ? <><b lang="fr">{typo('C’est tamponné !')}</b> {PLACES[chapter].place} is in your passport, and its label is on the suitcase of the cover.</> : done ? `${left === 1 ? 'One exercise' : `${left} exercises`} left before the stamp.` : `Finish the ${total} exercises, and this page is stamped.`}</h3>
      <ul className="vy-visa-list">{list.map(({ ex, sheet, result }) => {
        const ok = result.done === result.total;
        return <li key={ex.id}><button type="button" onClick={() => go(sheet)}><i className={ok ? 'is-done' : ''} aria-hidden="true" /><span lang="fr">{typo(ex.title)}</span><small>{ok ? `${result.right}/${result.total}` : result.done ? `${result.done}/${result.total}` : 'to do'}</small></button></li>;
      })}</ul>
      <p className="vy-visa-all" role="img" aria-label={`${won.size} stamps of 12`}>{STOPS.map(c => <Stamp key={c.id} id={c.id} on={won.has(c.id)} small />)}</p>
      <button type="button" className="vy-btn" onClick={() => go(next.id)}>{chapter === 'papeete' ? <>The phrase book</> : <>Next stop: <span lang="fr">{PLACES[next.id].place}</span></>}</button>
    </Page>
  );
}
