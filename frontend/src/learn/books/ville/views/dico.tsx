// The dictionary itself: by letter and by word, or place by place; what it says of a word; the
// town whose every window is a word; the endings that tell the plate.
import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept } from '../../store';
import { Thing } from '../art/things-of';
import { Tours } from '../art/tours';
import { DAY } from '../chapters';
import { bareWord, entriesOf, inOrder, letterOf, plain, type Entry } from '../dico';
import { listOf, noteOf } from '../found';
import type { Placed } from '../types';
import { cx, Page, phraseOf, Plate, Say, speak, Spoken } from '../ui';
import { Crop, Pict } from './pict';

const AZ = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
/** All the words that have their colour: « chapter/name ». */
function useSeen() {
  const notes = useKept(k => DAY.map(c => k.notes[noteOf(c.id)] ?? '').join('|'));
  return useMemo(() => new Set(notes.split('|').flatMap((n, i) => listOf(n).map(id => `${DAY[i].id}/${id}`))), [notes]);
}
const keyOf = (e: Entry) => `${e.chapter}/${e.w.id}`;
const split = (fr: string) => { const bare = bareWord(fr); return [fr.slice(0, fr.length - bare.length), bare]; };

/** What is known of a word: its picture, its plate, a phrase, its page. */
function Card({ e, seen, children }: { e?: Entry; seen: Set<string>; children: string }) {
  const { go, pageOf } = useNav(), ph = e && phraseOf(e.w);
  return (
    <div className="mv-dico-card" role="status">
      {e ? <>
        <div className="mv-dico-pic">{e.fig ? <Pict pic={e.at} chapter={e.chapter} /> : <Thing key={`${e.at}/${e.w.id}`} scene={e.at} id={e.w.id} on={seen.has(keyOf(e))} pad={4} />}</div>
        <div><p className="mv-gloss-word"><Plate w={e.w} /><Say s={e.w} /><span className="mv-gloss-en">{typo(e.w.en)}</span></p>
          {ph && <p className="mv-gloss-ph"><span lang="fr">{Array.isArray(e.w.ph) ? <Rich text={ph.fr} /> : <Spoken s={ph} />}</span> <small>{typo(ph.en)}</small></p>}
          <button type="button" className="mv-link" onClick={() => go(e.sheet)}>{seen.has(keyOf(e)) ? 'See it in town' : 'Still white: go and give it its colour'}, page {pageOf(e.sheet)}</button></div>
      </> : <p className="mv-gloss-how">{children}</p>}
    </div>
  );
}
/** A list cut into pieces that fill the place there is. */
function Words({ list, name, seen, on, pick, empty, label }: { list: Entry[]; name: string; seen: Set<string>; on?: string; pick: (e: Entry) => void; empty: string; label?: string }) {
  const box = useRef<HTMLUListElement>(null), [per, setPer] = useState(24), [at, turn] = useDraft(name, '0');
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const look = () => { const s = getComputedStyle(el), row = parseFloat(s.gridAutoRows), cols = s.gridTemplateColumns.split(' ').length; if (row && el.clientHeight) setPer(Math.max(cols, Math.floor((el.clientHeight + 1) / row) * cols)); };
    look();
    const watch = new ResizeObserver(look);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const pages = Math.max(1, Math.ceil(list.length / per)), p = Math.min(Number(at) || 0, pages - 1), part = list.slice(p * per, (p + 1) * per);
  return <>
    <p className="mv-dico-turn"><span>{label && <b lang="fr">{typo(label)}</b>} {list.length > per ? `${p * per + 1} to ${p * per + part.length} of ${list.length}` : list.length === 1 ? 'one word' : `${list.length} words`}</span>
      {pages > 1 && <><button type="button" disabled={!p} onClick={() => turn(String(p - 1))} aria-label="The words before">‹</button><button type="button" disabled={p > pages - 2} onClick={() => turn(String(p + 1))} aria-label="The next words">›</button></>}</p>
    <ul className="mv-dico-list" ref={box}>{part.map(e => { const [the, bare] = split(e.w.fr); return <li key={e.w.fr}><button type="button" aria-pressed={on === e.w.fr} className={cx(`is-${e.w.k}`, seen.has(keyOf(e)) && 'is-seen', bare.length > 17 && 'is-long')} onClick={() => pick(e)}><i aria-hidden="true" /><span lang="fr">{the}<b>{typo(bare)}</b></span></button></li>; })}{!list.length && <li className="mv-dico-none">{empty}</li>}</ul>
  </>;
}
/** From A to Z, or the word one is looking for. */
export function Lettres() {
  const book = useBook(), all = useMemo(() => inOrder(entriesOf(book)), [book]), seen = useSeen();
  const [q, setQ] = useDraft('dico/q', ''), [l, setL] = useDraft('dico/l', 'A'), [on, setOn] = useDraft('dico/w', ''), has = useMemo(() => new Set(all.map(letterOf)), [all]);
  const ask = plain(q.trim()).replace(/^(le |la |les |l’|un |une )/, '');
  const list = useMemo(() => {
    if (!ask) return all.filter(e => letterOf(e) === l);
    const rank = (e: Entry) => { const fr = plain(bareWord(e.w.fr)), en = plain(e.w.en).replace(/^to /, ''); return fr === ask || en === ask ? 0 : fr.startsWith(ask) ? 1 : en.startsWith(ask) ? 2 : ask.length > 2 && fr.includes(ask) ? 3 : ask.length > 2 && en.includes(ask) ? 4 : 9; };
    return all.map(e => [rank(e), e] as const).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }, [all, ask, l]);
  const pick = (e: Entry) => { setOn(e.w.fr); speak(e.w); };
  return (
    <Page className="mv-dico">
      <header className="mv-head"><h3 lang="fr">De A à Z</h3><label className="mv-dico-ask"><span className="mv-hide">Look for a word, in French or in English</span><input type="search" value={q} placeholder="French or English" onChange={e => setQ(e.target.value.slice(0, 30))} onKeyDown={(e: KeyboardEvent) => { e.stopPropagation(); if (e.key === 'Enter' && list[0]) pick(list[0]); }} autoComplete="off" spellCheck={false} /></label></header>
      <div className="mv-dico-az" lang="fr">{AZ.map(x => <button key={x} type="button" disabled={!has.has(x)} aria-pressed={!ask && x === l} onClick={() => { setQ(''); setL(x); }}>{x}</button>)}</div>
      <Words key={ask || l} name={`dico/p/${ask || l}`} list={list} seen={seen} on={on} pick={pick} empty={`Nothing for “${q.trim()}” in this town. Try a shorter piece of the word.`} label={ask ? undefined : l} />
      <Card e={all.find(e => e.w.fr === on)} seen={seen}>Touch a word, or look for one above. A white square: it still waits for its colour in town.</Card>
    </Page>
  );
}
/** Place by place, as in the town; all of them, or only those that are still white. */
export function Lieux() {
  const book = useBook(), all = useMemo(() => entriesOf(book), [book]), seen = useSeen();
  const [c, setC] = useDraft('dico/c', 'matin'), [n, setN] = useDraft('dico/n', '0'), [white, setWhite] = useDraft('dico/white', ''), [on, setOn] = useDraft('dico/w2', '');
  const own = all.filter(e => e.chapter === c), places = [...new Set(own.map(e => e.page))], at = Math.min(Number(n) || 0, Math.max(0, places.length - 1)), name = DAY.find(d => d.id === c)!.name;
  const list = own.filter(e => (white ? !seen.has(keyOf(e)) : e.page === places[at]));
  const to = (d: number) => setN(String(at + d));
  return (
    <Page className="mv-dico is-lieux">
      <header className="mv-head"><h3 lang="fr">{typo('D’un lieu à l’autre')}</h3><p>{typo('The same words, where you met them.')}</p></header>
      <div className="mv-dico-az is-14">{DAY.slice(0, 14).map((d, i) => <button key={d.id} type="button" disabled={!all.some(e => e.chapter === d.id)} aria-pressed={d.id === c} aria-label={d.name} onClick={() => { setC(d.id); setN('0'); }}>{i + 1}</button>)}</div>
      <p className="mv-dico-place"><b lang="fr">{typo(name)}</b><button type="button" className="mv-link" aria-pressed={!!white} onClick={() => setWhite(white ? '' : '1')}>{white ? 'All the words' : 'Only the white ones'}</button></p>
      {!white && places.length > 1 && <p className="mv-dico-turn is-place"><button type="button" disabled={!at} onClick={() => to(-1)} aria-label="The place before">‹</button><span lang="fr">{typo(places[at])}</span><button type="button" disabled={at > places.length - 2} onClick={() => to(1)} aria-label="The next place">›</button></p>}
      <Words key={`${c}${at}${white}`} name={`dico/r/${c}${at}${white}`} list={list} seen={seen} on={on} pick={e => { setOn(e.w.fr); speak(e.w); }} empty="Not one white word here: bravo!" />
      <Card e={all.find(e => e.w.fr === on)} seen={seen}>Cover the page with your hand, say the words of a place, then look.</Card>
    </Page>
  );
}

/** Half of the town: a tower for each chapter, a window for each word. */
export function Fenetres({ data }: Given) {
  const half = (data as { half: 'l' | 'r' }).half, book = useBook(), { go } = useNav(), all = useMemo(() => entriesOf(book), [book]), seen = useSeen();
  const [on, set] = useDraft(`dico/tour-${half}`, ''), from = half === 'l' ? 0 : 7;
  const towers = DAY.slice(from, from + 7).map((d, i) => { const ws = all.filter(e => e.chapter === d.id); return { id: d.id, no: from + i + 1, name: d.name, lit: ws.map(e => seen.has(keyOf(e))) }; });
  const t = towers.find(x => x.id === on), n = t ? t.lit.filter(Boolean).length : 0, left = t ? all.filter(e => e.chapter === t.id && !seen.has(keyOf(e))).slice(0, 3).map(e => e.w.fr).join(', ') : '', total = all.filter(e => seen.has(keyOf(e))).length;
  return (
    <div className="mv-sheet mv-tours">
      <div className="mv-scene-view" data-still tabIndex={-1}><Tours half={half} towers={towers} on={on} pick={set} /></div>
      {half === 'l' && <header className="mv-scene-title"><h3 lang="fr">Mille fenêtres</h3><p>One for each word <b>{total.toLocaleString('en')} / {all.length.toLocaleString('en')}</b></p></header>}
      <div className="mv-gloss" role="status">{t ? <>
        <p className="mv-tours-name"><b>{t.no}. <span>{typo(t.name)}</span></b><button type="button" className="mv-link" onClick={() => go(t.id)}>Go to this chapter</button></p>
        <p className="mv-gloss-ph">{!t.lit.length ? 'This chapter is not open yet.' : n === t.lit.length ? 'Every window has its colour. Bravo!' : <>{n} of {t.lit.length} windows have their colour.<br />{n ? 'Still white' : 'To begin with'}: <span lang="fr">{typo(left)}</span>{t.lit.length - n > 3 ? '…' : ''}</>}</p>
      </> : <p className="mv-gloss-how">{half === 'l' ? 'The town as the pigeon sees it. A word that you have found puts its colour in a window. Touch a tower.' : 'How high are your towers? When all its windows are lit, a tower takes its colour too.'}</p>}</div>
    </div>
  );
}

export interface EndRow { end: string; k: 'm' | 'f'; yes: number; of: number; but?: string; ex: Placed; more: string }
/** What the end of a noun says of its plate; the figures are those of this book. */
export function Fins({ data }: Given) {
  const { rows, note } = data as { rows: EndRow[]; note: string };
  return (
    <Page className="mv-fins">
      <header className="mv-head"><h3 lang="fr">{typo('Le ou la ? Écoutez la fin')}</h3><p>The end of a noun often tells you its plate. We have counted, in this book.</p></header>
      <div className="mv-fins-two">{(['m', 'f'] as const).map(k => <section key={k}><p className="mv-fins-the"><Plate w={{ k, fr: k === 'm' ? 'le' : 'la' }} /></p><ul>{rows.filter(r => r.k === k).map(r => <li key={r.end}><p><b lang="fr">-{r.end}</b> <small>{r.yes === r.of ? `all ${r.of}` : `${r.yes} of ${r.of}`}</small></p>
        <button type="button" onClick={() => speak(r.ex)} aria-label={`Listen: ${r.ex.fr}`}><Thing scene={r.ex.at} id={r.ex.id} pad={3} /><span lang="fr">{typo(r.ex.fr)}</span></button><p className="mv-fins-more"><span lang="fr">{typo(r.more)}</span>{r.but && <i> but <span lang="fr">{typo(r.but)}</span></i>}</p></li>)}</ul></section>)}</div>
      <p className="mv-fins-note"><Rich text={note} /></p>
    </Page>
  );
}
/** Five ways, and a picture. */
export function Conseils({ data }: Given) {
  const { title, tips } = data as { title: [string, string]; tips: [string, string, string][] };
  return (
    <Page className="mv-tips">
      <Crop scene="chezvous" box="0 0 500 230" className="mv-tips-pic" />
      <header className="mv-head"><h3 lang="fr">{typo(title[0])}</h3><p>{title[1]}</p></header>
      <ol>{tips.map(([fr, en, more]) => <li key={fr}><p><b lang="fr">{typo(fr)}</b> <small>{en}</small></p><p><Rich text={more} /></p></li>)}</ol>
    </Page>
  );
}
