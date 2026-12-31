// The end of a chapter: its cards on the green cloth. Each exercise that is finished turns some of them over.
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { BigWord, Card } from '../art/card';
import { dataOf } from '../data';
import { Head, Page, Turn } from '../ui';

export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go } = useNav(), answers = useKept(k => k.answers);
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const cards = dataOf(chapter)?.cards ?? [], up = Math.floor((cards.length * done) / Math.max(1, total)), n = cards.length;
  const next = book.chapters[book.chapters.findIndex(c => c.id === chapter) + 1];
  return (
    <Page on="felt" className="hm-done">
      <Head fr={lit ? 'Toutes les cartes !' : 'Vos cartes'} en={lit ? `${n} cards out of ${n}. Look at the cover: one more has turned over.` : `${up} of ${n} cards won. Each exercise you finish turns some of them over.`} />
      <ul className={`hm-won is-${n > 28 ? 8 : n > 18 ? 7 : n > 12 ? 6 : n === 9 || n === 10 ? 5 : n > 6 ? 4 : 3}`}>{cards.map((c, i) => <li key={i}><Turn up={i < up} front={<Card word={c.w} pic={c.pic} sign={c.sign} tone={c.tone} label={i < up ? `${c.w}: ${c.en}` : undefined}>{c.pic ? undefined : <BigWord word={c.w} tone={c.tone} />}</Card>} /></li>)}</ul>
      {!lit && <div className="hm-todo"><p>{total - done === 1 ? 'One exercise left' : `${total - done} exercises left`}{total - done > 3 && ', for example'}:</p>
        <ul>{list.filter(e => e.result.done < e.result.total).slice(0, 3).map(({ ex, sheet }) => <li key={ex.id}><button type="button" className="hm-link" lang="fr" onClick={() => go(sheet)}>{typo(ex.title)}</button></li>)}</ul></div>}
      {next && <button type="button" className={`hm-btn${lit ? '' : ' is-plain'}`} onClick={() => go(next.id)}>{next.mark}. <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}
