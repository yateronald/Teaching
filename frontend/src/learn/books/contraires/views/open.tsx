// The first two pages of a chapter, one by day and one by night, and its last one.
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Chapter, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { House } from '../art/house';
import { Cat, Pic } from '../art/kit';
import { SCENES } from '../art/scenes';
import { HALVES, ROOMS } from '../chapters';
import type { NightData } from '../types';
import { cx, Page } from '../ui';

const Scene = ({ id, n }: { id: string; n: 0 | 1 }) => {
  const Draw = SCENES[id];
  return <div className="jn-scene">{Draw && <Pic n={n} flip={!!n} at={id === 'tard' ? (n ? 'xMinYMax slice' : 'xMaxYMax slice') : 'xMidYMax slice'}><Draw /></Pic>}</div>;
};
/** A name in its two halves, meeting in the middle of the page. */
export const Cut = ({ id, as: As = 'h2' }: { id: string; as?: 'h2' | 'h3' | 'span' }) => <As className="jn-cut" lang="fr"><span className="jn-day">{typo(HALVES[id][0])}</span> <span className="jn-night">{typo(HALVES[id][1])}</span></As>;
/** Long names are printed smaller. */
const size = (id: string) => (Math.max(...HALVES[id].slice(0, 2).join(' ').split(' ').map(x => x.length)) > 9 ? 'is-long' : undefined);

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  return (
    <Page n={0} className={cx('jn-open', size(chapter.id))}>
      <Cut id={chapter.id} />
      <div className="jn-open-line"><p lang="fr">{typo(line)}</p><small>{typo(en)}</small></div>
      <Scene id={chapter.id} n={0} />
    </Page>
  );
}
export function NightPage({ data, arg }: Given) {
  const { can } = data as NightData;
  return (
    <Page n={1} className={cx('jn-open', size(arg))}>
      <Cut id={arg} />
      <ul className="jn-open-can" aria-label="In this chapter">{can.map(t => <li key={t}><Rich text={t} /></li>)}</ul>
      <Scene id={arg} n={1} />
    </Page>
  );
}

/** Which windows of the house have a light. */
export function useLit() {
  const book = useBook(), answers = useKept(k => k.answers);
  return ROOMS.map(c => stateOf(book, [c.id], answers).lit);
}
export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go } = useNav();
  const answers = useKept(k => k.answers), rooms = useLit(), house = HALVES[chapter] !== HALVES.repertoire;
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const i = book.chapters.findIndex(c => c.id === chapter), next = book.chapters[i + 1], left = total - done, all = rooms.every(Boolean);
  return (
    <Page n={1} className={cx('jn-done', lit && 'is-lit')}>
      <div className="jn-done-top">
        <svg viewBox="4 4 192 262" className="jn-done-house" role="img" aria-label={`${rooms.filter(Boolean).length} windows of 12 are lit`}><House lit={rooms} here={i} /><Cat x={70} y={262} s={0.5} /></svg>
        <div><h3>{!house ? 'From A to Z' : lit ? 'The light is on.' : 'One window to light'}</h3>
          <p>{!house ? `The index has no window, but it has ${total} exercises. Come back to it when a word is missing.` : lit ? (all ? 'All the windows of the house are lit, on this page and on the cover.' : 'The window of this chapter is lit, here and on the cover of the book.') : done ? `${left === 1 ? 'One exercise' : `${left} exercises`} left, and the window of this chapter is lit, here and on the cover.` : `Finish the ${total} exercises, and the window of this chapter is lit, here and on the cover.`}</p>
        </div>
      </div>
      <ul className="jn-done-list">{list.map(({ ex, sheet, result }) => {
        const ok = result.done === result.total;
        return <li key={ex.id}><button type="button" onClick={() => go(sheet)}><i className={ok ? 'is-lit' : ''} aria-hidden="true" /><span>{typo(ex.title)}</span><small>{ok ? `${result.right}/${result.total}` : result.done ? `${result.done}/${result.total}` : 'to do'}</small></button></li>;
      })}</ul>
      {next && <button type="button" className="jn-btn" onClick={() => go(next.id)}>Next: <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}
