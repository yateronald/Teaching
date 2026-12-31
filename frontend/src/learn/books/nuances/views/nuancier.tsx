// The colour chart itself: to find a word, to keep some, and to write with them.
import { useMemo, useSyncExternalStore } from 'react';
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept, useNote } from '../../store';
import { COLOURS } from '../chapters';
import { allChips, chipsOf } from '../chips';
import { familyOf } from '../grey';
import type { Chip, Finish, WriteData } from '../types';
import { cx, FINISH, Head, KeepHole, Page } from '../ui';

const plain = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').replace(/œ/g, 'oe').toLowerCase().trim();
/** One page at a time, as on a phone: fewer cards on each leaf. */
const watch = (f: () => void) => { addEventListener('resize', f); return () => removeEventListener('resize', f); };
const useSingle = () => useSyncExternalStore(watch, () => !!document.querySelector('.bk-room .is-single'), () => false);
/** A word that is typed: first the family of a grey word, then all that begins with these letters. */
function search(word: string): Chip[] {
  const all = allChips(), family = familyOf(word), of = all.filter(x => family.includes(x[5])), begins = (t: string) => ` ${plain(t).replace(/[^a-z]+/g, ' ')}`.includes(` ${word}`);
  return [...of, ...all.filter(x => !of.includes(x) && (begins(x[1]) || begins(x[2])))];
}
const chapterOf = (n: number) => Math.floor(n / 100);
/** Its number, its finish: what one reads under a shade. */
const Under = ({ n, r }: { n: number; r: Finish }) => <>{n} <span lang="fr">{FINISH[r][0]}</span></>;

export function Find({ arg }: Given) {
  const { go } = useNav(), book = useBook(), single = useSingle();
  const [q, setQ] = useDraft(`${arg}/q`, ''), [c, setC] = useDraft(`${arg}/c`, '1'), [r, setR] = useDraft(`${arg}/r`, ''), [from, setFrom] = useDraft(`${arg}/from`, '0');
  const word = plain(q), at = Number(c), colours = book.chapters.slice(0, 12);
  const found = useMemo(() => {
    const list: Chip[] = word ? search(word) : chipsOf(at);
    return r ? list.filter(x => x[4] === r) : list;
  }, [word, at, r]);
  const PER = single ? 12 : 18, first = Math.min(Number(from), Math.max(0, Math.ceil(found.length / PER) - 1) * PER), shown = found.slice(first, first + PER), set = (f: (v: string) => void, v: string) => { f(v); setFrom('0'); };
  return (
    <Page c={word ? 13 : at} className="nu-find">
      <Head fr="Le nuancier" en={`${allChips().length} shades. Type a word in French or in English, or open a colour.`} />
      <label className="nu-search"><span>Find a word</span><input type="search" value={q} onChange={e => set(setQ, e.target.value.slice(0, 30))} placeholder="small, dire, moche…" autoComplete="off" autoCapitalize="none" spellCheck={false} /></label>
      <div className="nu-colours" role="group" aria-label="The colours">{colours.map((ch, i) => <button key={ch.id} type="button" className={cx(`nu-c${i + 1}`, !word && at === i + 1 && 'is-on')} aria-pressed={!word && at === i + 1} aria-label={`${ch.mark}. ${ch.name}: ${COLOURS[ch.id][1]}`} title={ch.name} onClick={() => { setQ(''); set(setC, String(i + 1)); }}>{ch.mark}</button>)}</div>
      <div className="nu-finishes" role="group" aria-label="The register">{([['', 'all'], ['f', FINISH.f[0]], ['c', FINISH.c[0]], ['s', FINISH.s[0]]] as [string, string][]).map(([f, name]) => <button key={f} type="button" aria-pressed={r === f} onClick={() => set(setR, f)} lang={f ? 'fr' : undefined}>{name}</button>)}<span role="status">{found.length} {found.length === 1 ? 'shade' : 'shades'}</span></div>
      {shown.length ? <ul className="nu-shelf">{shown.map(([n, w, e, k, f, sheet]) => <li key={n} className={`nu-c${chapterOf(n)}`}><div className={cx(`nu-k${k}`, 'nu-chip')}><button type="button" onClick={() => go(sheet)} aria-label={`${w}, ${e}: go to its page`}><b lang="fr">{typo(w)}</b><small>{e}</small><small className="nu-under"><Under n={n} r={f} /></small></button><KeepHole n={n} w={w} /></div></li>)}</ul>
        : <p className="nu-none">{word ? 'This word is not in the book. Try the grey word, or its English.' : chipsOf(at).length ? 'No shade of this register here.' : 'The shades of this chapter come with the chapter.'}</p>}
      <div className="nu-leaf"><button type="button" className="nu-link" disabled={first === 0} onClick={() => setFrom(String(first - PER))}>Back</button><span>{found.length ? `${first + 1} to ${first + shown.length} of ${found.length}` : ''}</span><button type="button" className="nu-link" disabled={first + PER >= found.length} onClick={() => setFrom(String(first + PER))}>More</button></div>
    </Page>
  );
}

/** The shades that the reader has kept, on one card. */
export function Mine({ arg }: Given) {
  const { go } = useNav(), single = useSingle(), notes = useKept(k => k.notes);
  const [quiz, setQuiz] = useDraft(`${arg}/quiz`, ''), [from, setFrom] = useDraft(`${arg}/from`, '0');
  const kept = allChips().filter(([n]) => notes[`keep:${n}`]), PER = single ? 16 : 27, first = Math.min(Number(from), Math.max(0, Math.ceil(kept.length / PER) - 1) * PER);
  return (
    <Page c={13} className="nu-mine">
      <Head fr="Ma carte" en={kept.length ? `${kept.length} ${kept.length === 1 ? 'shade is' : 'shades are'} yours. Hide the English, and say each one in a sentence.` : 'The shades that you want to use yourself. It is still white.'} />
      {kept.length ? <ul className="nu-shelf">{kept.slice(first, first + PER).map(([n, w, e, k, f, sheet]) => <li key={n} className={`nu-c${chapterOf(n)}`}><div className={cx(`nu-k${k}`, 'nu-chip')}><button type="button" onClick={() => go(sheet)} aria-label={`${w}: go to its page`}><b lang="fr">{typo(w)}</b><small>{quiz ? '. . .' : e}</small><small className="nu-under"><Under n={n} r={f} /></small></button><KeepHole n={n} w={w} /></div></li>)}</ul>
        : <div className="nu-white"><p><Rich text="Touch the small hole of a card, here or in the lessons: the shade comes to this page. Begin with **five words** that you will really say this week." /></p><ul aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <li key={i}><i /></li>)}</ul></div>}
      {kept.length > 0 && <div className="nu-leaf"><button type="button" className="nu-link" aria-pressed={!!quiz} onClick={() => setQuiz(quiz ? '' : '1')}>{quiz ? 'Show the English' : 'Hide the English'}</button>{kept.length > PER && <button type="button" className="nu-link" onClick={() => setFrom(String(first + PER >= kept.length ? 0 : first + PER))}>{first + PER >= kept.length ? 'Back to the first' : 'More'}</button>}</div>}
    </Page>
  );
}

/** The beginning of a word that is enough to know it, whatever its ending. */
const stems = (w: string) => plain(w).replace(/^(un|une|des|du|la|le|les|en|se|s|etre|avoir) /, '').split(' ').filter(x => x.length > 2).map(x => (x.length > 5 ? x.slice(0, Math.max(5, x.length - 2)) : x));
/** The shades of the book that a text uses. */
export function shadesIn(text: string): Chip[] {
  const words = plain(text).split(/[^a-z-]+/), seen = new Set<string>();
  return allChips().filter(([, w]) => { const s = stems(w), key = s.join(); if (!s.length || s.join('').length < 4 || seen.has(key)) return false; const hit = s.every(x => words.some(y => (x.length > 4 ? y.startsWith(x) : y === x))); if (hit) seen.add(key); return hit; });
}
export function Write({ arg, data }: Given) {
  const d = data as WriteData, [text, write] = useNote(`write:${arg}`), [open, setOpen] = useDraft(`${arg}/model`, '');
  const mine = useMemo(() => shadesIn(text), [text]);
  return (
    <Page c={13} className="nu-write">
      <Head fr={d.fr} en={d.en} />
      <div className="nu-flat"><div lang="fr">{d.flat.map(p => <p key={p}>{typo(p)}</p>)}</div><p className="nu-soft">{typo(d.flatEn)}</p></div>
      <textarea value={text} onChange={e => write(e.target.value)} lang="fr" spellCheck={false} autoCorrect="off" maxLength={1500} aria-label="Your postcard" placeholder={typo('Chère amie,')} />
      <div className="nu-used" role="status">{mine.length ? <><p>{mine.length} {mine.length === 1 ? 'shade' : 'shades'} of the book in your card:</p><ul>{mine.slice(0, 6).map(([n, w, , k]) => <li key={n} className={`nu-c${chapterOf(n)}`}><span className={`nu-k${k}`} lang="fr">{typo(w)}</span></li>)}{mine.length > 6 && <li>…</li>}</ul></> : <p>The shades of the book that you use will be painted here.</p>}</div>
      <button type="button" className="nu-link" aria-expanded={!!open} onClick={() => setOpen(open ? '' : '1')}>{open ? 'Hide the example' : 'See one way to write it'}</button>
      {open && <div className="nu-model" lang="fr">{d.model.map(p => <p key={p}>{typo(p)}</p>)}</div>}
    </Page>
  );
}
