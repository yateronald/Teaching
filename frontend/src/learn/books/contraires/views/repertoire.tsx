// The big index: its pages (the words of the day on one, their opposites on the other), a page to
// look for a word, and one that draws a word at random.
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { seeded } from '../art/kit';
import type { FindData, IndexData, IndexRow } from '../types';
import { cx, Head, Page, SayTwin } from '../ui';

export function IndexPage({ data, arg }: Given) {
  const { letters, side, list, of } = data as IndexData, half = Math.ceil(list.length / 2);
  // The two pages are one: what is touched on one side is shown on the other.
  const key = arg.replace(/b$/, ''), [cover, setCover] = useDraft('repertoire/cover', ''), [seen, setSeen] = useDraft(`${key}/seen`, '');
  const known = seen.split(','), touch = (i: number) => { const k = String(i); setSeen((known.includes(k) ? known.filter(x => x !== k) : [...known, k]).filter(Boolean).join()); };
  const shown = (i: number) => !cover || known.includes(String(i));
  return (
    <Page n={side} className={cx('jn-index', side ? 'is-night' : 'is-day')}>
      <header><b>{letters[side]}</b><span className="is-narrow">{letters[0] === letters[1] ? letters[0] : `${letters[0]} – ${letters[1]}`}</span>{side === 0 && <small className="is-wide">{of === 1 ? 'Touch a word to mark it.' : ''}</small>}
        <button type="button" className="jn-link" aria-pressed={!!cover} onClick={() => { setCover(cover ? '' : '1'); setSeen(''); }}>{cover ? 'Show the night' : 'Hide the night'}</button></header>
      <ul>{list.map((p, i) => (
        <li key={i} className={cx(Math.floor(i / half) !== side && 'is-other', !shown(i) && 'is-hidden', known.includes(String(i)) && !cover && 'is-on')}>
          <button type="button" className="jn-day" aria-pressed={known.includes(String(i))} onClick={() => touch(i)}><b lang="fr">{typo(p.a.fr)}</b><small>{typo(p.a.en)}</small></button>
          <button type="button" className="jn-night" aria-pressed={known.includes(String(i))} aria-label={shown(i) ? undefined : `Show the opposite of ${p.a.fr}`} onClick={() => touch(i)}><b lang="fr">{typo(p.b.fr)}</b><small>{typo(p.b.en)}</small></button>
          {shown(i) && <SayTwin t={p} />}
        </li>
      ))}</ul>
    </Page>
  );
}

const plain = (t: string) => t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/’/g, '\'').trim();
/** 0: the word itself; 1: it begins like that; 2: one of its words does; 9: no. */
const near = (t: string, q: string) => { const x = plain(t), bare = x.replace(/^(les? |la |l'|une? |se |s'|to |the |an? )/, ''); return x === q || bare === q ? 0 : x.startsWith(q) || bare.startsWith(q) ? 1 : q.length > 2 && x.split(/[ ']/).some(w => w.startsWith(q)) ? 2 : 9; };
const SHOWN = 7;
function Row({ row, chapter }: { row: IndexRow; chapter?: () => void }) {
  const [a, b, x, y, c] = row;
  return <li className="jn-duet"><p className="jn-day"><span lang="fr">{typo(a)}</span><small>{typo(x)}</small></p><p className="jn-night"><span lang="fr">{typo(b)}</span><small>{typo(y)}</small></p>{!!c && <button type="button" aria-label={`Chapter ${c}`} onClick={chapter}>{c}</button>}</li>;
}
export function Find({ data, arg }: Given) {
  const { fr, en, letters, list } = data as FindData, { go } = useNav(), [text, write] = useDraft(`${arg}/q`, ''), q = plain(text);
  const chapters = ['grand', 'gens', 'lieu', 'temps', 'ouvrir', 'possible', 'faire', 'plusieurs', 'vrai', 'oui', 'cote', 'tard'];
  const found = q ? list.map(row => ({ row, n: Math.min(near(row[0], q), near(row[1], q), near(row[2], q), near(row[3], q)) })).filter(x => x.n < 9).sort((p, r) => p.n - r.n) : [];
  return (
    <Page n={0} className="jn-find">
      <Head fr={fr} en={en} />
      <label><span className="jn-hide">Your word</span><input type="search" value={text} onChange={e => write(e.target.value)} placeholder="léger, dawn, vendre…" autoCapitalize="off" autoCorrect="off" spellCheck={false} maxLength={30} /></label>
      {q ? <>
        <p className="jn-find-count" role="status">{found.length ? (found.length > SHOWN ? `${found.length} pairs. The first ${SHOWN}:` : found.length === 1 ? 'One pair' : `${found.length} pairs`) : 'Not in this index. Try the infinitive, or the masculine.'}</p>
        <ul className="jn-duets">{found.slice(0, SHOWN).map(({ row }) => <Row key={row.join()} row={row} chapter={() => go(chapters[row[4] - 1])} />)}</ul>
        {found.slice(0, SHOWN).some(x => x.row[4]) && <p className="jn-find-note">The number in the sun is the chapter: touch it to go there.</p>}
      </> : <nav aria-label="The letters" className="jn-find-letters">{'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l => <button key={l} type="button" disabled={!letters[l]} aria-label={`The words in ${l}`} onClick={() => go(letters[l])}>{l}</button>)}</nav>}
    </Page>
  );
}

export function Draw({ data, arg }: Given) {
  const { fr, en, list } = data as Omit<FindData, 'letters'>, [at, setAt] = useDraft(`${arg}/at`, '0'), [turned, turn] = useDraft(`${arg}/turned`, '');
  // Always another word, and all of them before one comes back.
  const i = Number(at), rnd = seeded(47), start = Math.floor(rnd() * list.length), [a, b, x, y] = list[(start + i * 97) % list.length];
  return (
    <Page n={1} className="jn-draw">
      <Head fr={fr} en={en} />
      <div className="jn-draw-card">
        <div className="jn-day"><b lang="fr">{typo(a)}</b><small>{typo(x)}</small></div>
        {turned ? <div className="jn-night" role="status"><b lang="fr">{typo(b)}</b><small>{typo(y)}</small></div>
          : <button type="button" className="jn-night" onClick={() => turn('1')}><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M23 8A13 13 0 1 0 33 25A10.4 10.4 0 0 1 23 8Z" fill="var(--sun)" /></svg><small>Turn over</small></button>}
      </div>
      <button type="button" className="jn-btn" onClick={() => { setAt(String(i + 1)); turn(''); }}>Another word</button>
      <p className="jn-draw-count"><Rich text={i ? `${i + 1} words, and ${list.length - i - 1} to go.` : 'Two minutes a day: that is how they stay.'} /></p>
    </Page>
  );
}
