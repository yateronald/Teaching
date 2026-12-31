// Before the first chapter, after the last one, the opening pictures and the end of a chapter.
import type { ComponentType } from 'react';
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Chapter } from '../../inside/types';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';
import { P01 } from '../art/p01';
import { P02 } from '../art/p02';
import { P03 } from '../art/p03';
import { P04 } from '../art/p04';
import { P05 } from '../art/p05';
import { P06 } from '../art/p06';
import { P07 } from '../art/p07';
import { P08 } from '../art/p08';
import { P09 } from '../art/p09';
import { P10 } from '../art/p10';
import { P11 } from '../art/p11';
import { P12 } from '../art/p12';
import { P13 } from '../art/p13';
import { Goodbye } from '../art/s13';
import { P as Someone } from '../art/people';
import { Painted } from '../art/things';
import { COLOURS, placeOf } from '../chapters';
import { chipsOf } from '../chips';
import { cx, FINISH, Head, Page } from '../ui';

const PLATES: Record<string, ComponentType> = { bon: P01, mauvais: P02, beau: P03, content: P04, grand: P05, dire: P06, faire: P07, aller: P08, voir: P09, aimer: P10, chose: P11, mots: P12, nuancier: P13 };
export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const c = placeOf(chapter.id), Art = PLATES[chapter.id];
  return (
    <Page c={c} className="nu-plate">
      <svg viewBox="0 0 300 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{Art && <Art />}</svg>
      <svg viewBox="0 0 300 26" preserveAspectRatio="none" className="nu-plate-edge" aria-hidden="true"><Painted y={22} deep={20} seed={c} /></svg>
      <div className="nu-plate-text">
        <p className="nu-plate-no"><b>{chapter.mark}</b><span lang="fr">{COLOURS[chapter.id][0]}</span></p>
        <h2 lang="fr" className={cx(chapter.name.length > 15 && 'is-long')}>{typo(chapter.name)}</h2><p lang="fr" className="nu-plate-line">{typo(line)}</p><p className="nu-soft">{typo(en)}</p>
      </div>
    </Page>
  );
}

/** The end of a chapter: all its shades on one card. */
export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go } = useNav(), c = placeOf(chapter);
  const answers = useKept(k => k.answers), notes = useKept(k => k.notes);
  const { list, done, total, lit } = stateOf(book, [chapter], answers), left = total - done;
  const next = book.chapters[c], chips = chipsOf(c);
  if (chapter === 'nuancier') return <LastPage left={left} todo={list.filter(e => e.result.done < e.result.total).slice(0, 1).map(({ ex, sheet }) => ({ title: ex.title, sheet }))} />;
  return (
    <Page c={c} className={cx('nu-done', lit && 'is-lit')}>
      <Head fr={lit ? 'Votre carte est peinte !' : 'La carte de ce chapitre'} en={lit ? `${total} exercises out of ${total}: *${COLOURS[chapter][0].toLowerCase()}* is on the cover now. Say a sentence with each word.` : 'Every word you have met. Say a sentence with each; touch one to go back to its page.'} />
      <ul className="nu-card">{chips.map(([n, w, e, k, , sheet]) => <li key={n}><button type="button" className={cx(`nu-k${k}`, notes[`keep:${n}`] && 'is-kept')} title={e} onClick={() => go(sheet)}><span lang="fr">{typo(w)}</span><small>{n}</small></button></li>)}</ul>
      {!lit && <p className="nu-todo">{left === 1 ? 'One exercise left: ' : `${left} exercises left. Next: `}{list.filter(e => e.result.done < e.result.total).slice(0, 1).map(({ ex, sheet }) => <button key={ex.id} type="button" className="nu-link" lang="fr" onClick={() => go(sheet)}>{typo(ex.title)}</button>)}</p>}
      {next && <div className="nu-buttons"><button type="button" className={cx('nu-btn', !lit && 'is-plain')} onClick={() => go(next.id)}>{next.mark}. <span lang="fr">{typo(next.name)}</span></button></div>}
    </Page>
  );
}

/** The end of the last chapter: what the reader takes away. */
function LastPage({ left, todo }: { left: number; todo: { title: string; sheet: string }[] }) {
  const book = useBook(), { go } = useNav(), answers = useKept(k => k.answers), notes = useKept(k => k.notes);
  const painted = book.chapters.filter(c => stateOf(book, [c.id], answers).lit).length, kept = Object.entries(notes).filter(([k, v]) => k.startsWith('keep:') && v).length;
  return (
    <Page c={13} className="nu-done nu-last-page">
      <Head fr={left ? 'Il reste un peu de peinture' : 'Le mur est à vous !'} en={left ? 'A few answers more, and the last pot is yours.' : 'The chapter is painted. Now go and speak: one exact word a day is enough.'} />
      <svg viewBox="0 0 300 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><Goodbye /></svg>
      <dl><div><dt>{painted}<small> of {book.chapters.length}</small></dt><dd>{painted === 1 ? 'colour' : 'colours'} on the wall</dd></div><div><dt>{kept}</dt><dd>{kept === 1 ? 'shade' : 'shades'} on your card</dd></div></dl>
      {todo.map(t => <p key={t.sheet} className="nu-todo">{left === 1 ? 'One exercise left: ' : `${left} exercises left. Next: `}<button type="button" className="nu-link" lang="fr" onClick={() => go(t.sheet)}>{typo(t.title)}</button></p>)}
      <div className="nu-buttons"><button type="button" className="nu-btn" onClick={() => go('fin')}>See the wall</button><button type="button" className="nu-link" onClick={() => go('nuancier-ma-carte')}>My card</button></div>
    </Page>
  );
}

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page className="nu-bookplate">
      <div className="nu-wall" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} className={`nu-c${i + 1}`} />)}</div>
      <label><span lang="fr">Ce nuancier est à</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} /><small>It keeps your answers, your page, and the shades you choose for yourself.</small></label>
    </Page>
  );
}

export function TitlePage() {
  const { go } = useNav();
  return (
    <Page className="nu-title">
      <p className="nu-soft">Learn French with Natives</p>
      <h2 lang="fr"><span>Toutes</span> <span>les</span> <span>nuances</span></h2>
      <p className="nu-title-sub" lang="fr">Les Synonymes</p>
      <p>Two words are never quite the same. One is paler, one is stronger; one is for a friend, one is for a letter. Here are three hundred and fifty of them, sorted by colour, so that you always know which to choose.</p>
      <button type="button" className="nu-btn" onClick={() => go('bon')}>Open the shop</button>
      <div className="nu-title-strokes" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} className={`nu-c${i + 1}`} />)}</div>
    </Page>
  );
}

/** The contents, as a colour chart: one band for each chapter. */
export function Contents() {
  const { go, pageOf } = useNav(), book = useBook(), answers = useKept(k => k.answers);
  return (
    <Page className="nu-contents">
      <Head fr="Les couleurs" en="Finish the exercises of a chapter, and its colour is painted on the cover." />
      <nav aria-label="Contents"><ol>{book.chapters.map((c, i) => {
        const { done, total, lit } = stateOf(book, [c.id], answers);
        return <li key={c.id} className={`nu-c${i + 1}`}><button type="button" className={lit ? 'is-lit' : ''} onClick={() => go(c.id)}><i>{c.mark}</i><b lang="fr">{typo(c.name)}<Shut to={c.id} /></b><span>{COLOURS[c.id][1]}</span><small>{done && !lit ? `${done}/${total}` : lit ? 'painted' : ''}</small><em>{pageOf(c.id)}</em></button></li>;
      })}</ol></nav>
    </Page>
  );
}

const CODE: [string, string][] = [['f', 'Matt, like chalk. You say it to friends and family, not in a letter.'], ['c', 'A soft light runs over it. It is right everywhere: at work, in a shop, in an email.'], ['s', 'Glossy, like lacquer. You read it in books, and write it when you want to be elegant.']];
export function Guide() {
  return (
    <Page c={1} className="nu-guide">
      <Head fr="Comment lire ce nuancier" en="How to read this colour chart" />
      <p><Rich text="Basile works in Madame Garance’s paint shop. For him everything is *bon* or *bien*: that is why he is painted in grey, until he finds other words. You are going to help him." /></p>
      <h4>The deeper the colour, the stronger the word</h4>
      <ol className="nu-guide-scale" lang="fr">{([['pas mauvais', 'not bad', 2], ['savoureux', 'full of flavour', 4], ['délicieux', 'delicious', 5], ['à tomber', 'to die for', 7]] as [string, string, number][]).map(([w, e, k]) => <li key={w} className={`nu-k${k}`}><b>{w}</b><small lang="en">{e}</small></li>)}</ol>
      <p><Rich text="This is true in the scales. When two words are only set face to face, the depth just tells them apart." /></p>
      <h4>The finish says who uses it</h4>
      <ul className="nu-guide-finish">{CODE.map(([f, d]) => <li key={f}><i className={cx('nu-k6', { f: 'is-mat', c: 'is-satin', s: 'is-gloss' }[f])} aria-hidden="true" /><div><b><span lang="fr">{FINISH[f as 'f'][0]}</span> <small>{FINISH[f as 'f'][2]}</small></b><p>{d}</p></div></li>)}</ul>
      <ul className="nu-guide-more"><li><span className="nu-hole is-sample"><i aria-hidden="true" /></span><p><Rich text="Touch the small hole in a card to keep a shade for yourself. Your own card is waiting in chapter 13." /></p></li><li><b>104</b><p>Every shade has its number. Take away the last two figures, and you have the chapter: 104 is in chapter 1, 1012 in chapter 10.</p></li></ul>
    </Page>
  );
}

export function Fin() {
  const book = useBook(), { go } = useNav(), answers = useKept(k => k.answers), name = useKept(k => k.name);
  const won = book.chapters.map(c => stateOf(book, [c.id], answers).lit), n = won.filter(Boolean).length;
  return (
    <Page c={12} className="nu-fin">
      <Head fr={n === book.chapters.length ? `Bravo${name ? `, ${name}` : ''} !` : 'Le mur de Basile'} en={n === book.chapters.length ? 'All the colours are on the wall, and the words are yours.' : `${n} of ${book.chapters.length} colours on the wall. Touch one to go back to its chapter.`} />
      <ul>{book.chapters.map((c, i) => <li key={c.id} className={`nu-c${i + 1}`}><button type="button" className={won[i] ? 'is-won' : ''} onClick={() => go(c.id)}><b>{c.mark}</b><span lang="fr">{typo(c.name)}</span></button></li>)}</ul>
    </Page>
  );
}
export function Colophon() {
  const { close, go } = useNav(), book = useBook(), answers = useKept(k => k.answers), all = book.chapters.every(c => stateOf(book, [c.id], answers).lit);
  return (
    <Page c={1} className="nu-colophon">
      <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">{all ? <g className="nu-c4"><Someone who="basile" bright x={150} y={196} s={0.9} mood="joy" pose={{ near: [-150, -162], far: [140, 156] }} more={{ top: 6, under: 3, legs: 6, ink: 9 }} /></g> : <Someone who="basile" x={150} y={196} s={0.9} mood="smile" />}</svg>
      <h2 lang="fr">{typo('Et pour vous, quelle couleur ?')}</h2><p>And what colour would you like?</p>
      <p className="nu-soft">Written and painted for Learn French with Natives. The shop, its people and its customers are invented.</p>
      <div className="nu-buttons"><button type="button" className="nu-btn" onClick={() => go('contents')}>Back to the colours</button><button type="button" className="nu-link" onClick={close}>Close the book</button></div>
    </Page>
  );
}
