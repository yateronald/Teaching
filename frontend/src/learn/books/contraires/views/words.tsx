// The words of a chapter: twelve on the page of the day, their opposites on the page of the night.
// On a phone, each page has six pairs, one word on each half.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import type { WordPair, WordsData } from '../types';
import { cx, Page, SayTwin } from '../ui';

const Word = ({ p, side }: { p: WordPair; side: 0 | 1 }) => {
  const s = side ? p.b : p.a, f = side ? p.fb : p.fa;
  return <><b lang="fr">{typo(s.fr)}</b><small>{f && <i lang="fr">{typo(f)}</i>}<span>{typo(s.en)}</span></small></>;
};
export function Words({ data, arg }: Given) {
  const { fr, side, list } = data as WordsData, half = list.length / 2;
  const [on, setOn] = useDraft(`${arg}/on`, '');
  const [cover, setCover] = useDraft(`${arg}/cover`, '');
  const [seen, setSeen] = useDraft(`${arg}/seen`, '');
  const known = seen.split(',');
  const touch = (i: number) => { const k = String(i); setOn(on === k && !cover ? '' : k); if (cover && !known.includes(k)) setSeen([...known, k].join()); };
  const hidden = (i: number) => !!cover && !known.includes(String(i));
  const hide = <button type="button" className="jn-link" aria-pressed={!!cover} onClick={() => { setCover(cover ? '' : '1'); setSeen(''); setOn(''); }}>{cover ? 'Show all the words' : 'Hide the night'}</button>;
  const note = on !== '' ? list[Number(on)] : undefined;
  return (
    <Page n={side} className={cx('jn-words', side ? 'is-night' : 'is-day')}>
      <h3 lang="fr"><span className="is-wide">{typo(fr[side])}</span><span className="is-narrow">{typo(fr.join(' '))}</span></h3>
      <ul>{list.map((p, i) => (
        <li key={i} className={cx(on === String(i) && 'is-on', Math.floor(i / half) !== side && 'is-other', hidden(i) && 'is-hidden')}>
          <button type="button" className="jn-day" aria-pressed={on === String(i)} onClick={() => touch(i)}><Word p={p} side={0} /></button>
          <button type="button" className="jn-night" aria-label={hidden(i) ? `Show the opposite of ${p.a.fr}` : undefined} aria-pressed={on === String(i)} onClick={() => touch(i)}><Word p={p} side={1} /></button>
          <SayTwin t={p} />
        </li>
      ))}</ul>
      <footer>{note && !hidden(Number(on)) ? <p role="status"><Rich text={note.n} /></p> : <p role="status">{side ? 'Touch a pair to know more about it.' : cover ? 'Say the opposite, then touch the word.' : 'Every word of the day has its opposite in the night.'}</p>}{hide}</footer>
    </Page>
  );
}
