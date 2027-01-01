// The first page of a chapter: its name, painted on something of its picture. And its last page.
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import type { Chapter } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept } from '../../store';
import { LitCtx } from '../art/it';
import { useArt } from '../art';
import { BigBird, Letter } from '../art/front';
import { WINS } from '../chapters';
import { Pigeon } from '../art/town';
import { cx, Page } from '../ui';

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const [on, set] = useDraft(`${chapter.id}/open`, ''), Draw = useArt(chapter.id)?.open;
  return (
    <div className={cx('mv-sheet mv-open', on && 'is-on')}>
      <LitCtx.Provider value={on ? { has: () => true, n: 999 } : { has: () => false, n: 0 }}>
        <svg viewBox="0 0 500 700" preserveAspectRatio="xMidYMin slice" className="mv-ax" aria-hidden="true">{Draw && <Draw on={!!on} />}</svg>
      </LitCtx.Provider>
      <h2 lang="fr" className="mv-hide">{typo(chapter.name)}</h2>
      <button type="button" className="mv-open-wake" aria-pressed={!!on} onClick={() => set(on ? '' : '1')}><span className="mv-hide">{on ? 'Back to white' : 'Wake the colours'}</span></button>
      <div className="mv-open-line"><p lang="fr">{typo(line)}</p><small>{typo(en)}</small></div>
    </div>
  );
}
/** Which parts of the cover have their colour. */
export function useWon() {
  const book = useBook(), answers = useKept(k => k.answers);
  return WINS.map(c => stateOf(book, c, answers).lit);
}
export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go } = useNav(), answers = useKept(k => k.answers);
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const i = book.chapters.findIndex(c => c.id === chapter), next = book.chapters[i + 1], left = total - done, letter = WINS.findIndex(w => w.includes(chapter));
  return (
    <Page className={cx('mv-done', lit && 'is-lit')}>
      <header className="mv-head"><h3>{!lit ? 'Before you go' : letter < 0 ? 'The book is yours' : 'One more part of the town in colour'}</h3><p>{letter < 0 ? (lit ? 'The dictionary stays open: come back whenever a word runs away.' : `${left === 1 ? 'One exercise' : `${left} exercises`} left in the dictionary. Then look at the cover: how many of its letters have you painted?`) : lit ? 'Look at the cover: this chapter has painted its part of it.' : `${left === 1 ? 'One exercise' : `${left} exercises`} left, and this chapter paints its part of the cover.`}</p></header>
      <ul className={cx('mv-done-list', list.length > 7 && 'is-long')}>{list.map(({ ex, sheet, result }) => {
        const ok = result.done === result.total;
        return <li key={ex.id}><button type="button" onClick={() => go(sheet)} className={cx(ok && 'is-done')}><span lang="fr">{typo(ex.title)}</span><small>{ok ? `${result.right}/${result.total}` : result.done ? `${result.done}/${result.total}` : 'to do'}</small></button></li>;
      })}</ul>
      <div className="mv-done-letter">{letter < 0 ? <BigBird on={lit} /> : <Letter n={letter} lit={lit} />}<svg viewBox="-60 -30 200 34" className="mv-ax" aria-hidden="true"><path d="M-400 0H400" className="o" />{letter >= 0 && <Pigeon x={0} y={0} s={1.1} />}</svg></div>
      {next && <button type="button" className="mv-btn" onClick={() => go(next.id)}>Next: <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}
