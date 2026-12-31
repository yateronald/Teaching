// The first pages, and the last ones.
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';
import { Card } from '../art/card';
import { Portrait, type Who } from '../art/people';
import { Sign } from '../art/signs';
import { Worm } from '../art/worm';
import { ABOUT, signFor } from '../chapters';
import { allCards } from '../data';
import { Head, Page } from '../ui';

const Host = ({ className = '' }: { className?: string }) => <svg viewBox="-22 -72 56 76" className={`hm-worm ${className}`} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round"><Worm /></svg>;

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page on="felt" className="hm-bookplate">
      <div className="hm-giant"><span className="hm-ace" aria-hidden="true"><Sign k="worm" /></span><Host />
        <label><span lang="fr">Ce jeu est à</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} /><small>The book keeps your answers, your page and the cards you win.</small></label>
        <span className="hm-ace is-foot" aria-hidden="true"><Sign k="worm" /></span></div>
    </Page>
  );
}
export function TitlePage() {
  const { go } = useNav();
  return (
    <Page className="hm-title">
      <p className="hm-soft">Learn French with Natives</p>
      <h2 lang="fr"><span>Un ver</span> <span>dans un verre</span></h2>
      <p className="hm-title-sub" lang="fr">Les Homonymes</p>
      <div className="hm-title-fan" aria-hidden="true">{[['ver', 'worm'], ['vert', 'paint'], ['verre', 'glass'], ['vers', 'toward']].map(([w, p]) => <Card key={w} word={w} pic={p} sign="worm" tone="g" />)}</div>
      <p>One sound, five words. French is full of them: they cause most spelling mistakes, and nearly all the puns. Here each group is a family of playing cards.</p>
      <button type="button" className="hm-btn" onClick={() => go('ver')}>Deal the first family</button>
    </Page>
  );
}
export function Contents() {
  const { go, pageOf } = useNav(), book = useBook(), answers = useKept(k => k.answers);
  return (
    <Page className="hm-contents">
      <nav aria-label="Contents">
        <Head fr="Les chapitres" en="Finish a chapter, and its card turns over." />
        <ol>{book.chapters.map(c => { const { lit, done } = stateOf(book, [c.id], answers); return (
          <li key={c.id} className={`is-${c.ink}`}><button type="button" onClick={() => go(c.id)}>
            <span className={`hm-mini${lit ? ' is-up' : done ? ' is-half' : ''}`} aria-hidden="true"><b>{c.mark}</b><Sign k={signFor(c.id)} /></span>
            <span><b lang="fr">{typo(c.name)}</b><small>{ABOUT[c.id]}</small></span><Shut to={c.id} /><em>{pageOf(c.id)}</em>
          </button></li>
        ); })}</ol>
      </nav>
    </Page>
  );
}
const PLAYERS: [Who, string, string][] = [['odette', 'Odette', '78. She cheats, and denies it.'], ['bruno', 'Bruno', 'her son, the mayor. He hears half of it.'], ['nadia', 'Nadia', 'his wife, a doctor. She corrects.'], ['sami', 'Sami', 'their son, 17, under his headphones.']];
export const Guide = () => (
  <Page className="hm-guide">
    <Head fr="La règle du jeu" en="Homonyms sound the same. Your ear will never tell them apart: the sentence does." />
    <ol>
      <li><b>Meet the family.</b> Every word has its card: what it means, and a sentence where it cannot be anything else.</li>
      <li><b>Learn <span lang="fr">le truc</span>.</b> One small test, or a trick to remember, for each family. French children learn many of them at school.</li>
      <li><b>Play.</b> Exercises and games turn the cards over at the end of the chapter, then on the cover.</li>
    </ol>
    <p>A small speaker means that a French voice says the line. Listen to whole sentences: a homonym alone is only a sound.</p>
    <h4 lang="fr">Les joueurs</h4>
    <ul>{PLAYERS.map(([w, n, d]) => <li key={w}><Portrait who={w} /><p><b>{n}</b> {d}</p></li>)}</ul>
    <p className="hm-soft">The Vernets play cards when it rains on Sunday. They live in Port-Avel, a small port in Brittany that you will not find on any map. It rains a lot.</p>
  </Page>
);
export function Fin() {
  const book = useBook(), { go } = useNav(), answers = useKept(k => k.answers), name = useKept(k => k.name);
  const lit = book.chapters.filter(c => stateOf(book, [c.id], answers).lit).length, n = allCards().length;
  return (
    <Page on="felt" className="hm-fin">
      <Host /><h2 lang="fr">{typo('Fin de la partie')}</h2>
      <p>{lit === book.chapters.length ? `Every card has turned over${name ? `, ${name}` : ''}. Hats off, says Monsieur Ver.` : `${lit} of ${book.chapters.length} chapters finished${name ? `, ${name}` : ''}. ${n ? `There are ${n} cards in the game, and no hurry.` : 'There is no hurry.'} It will rain again next Sunday.`}</p>
      <button type="button" className="hm-btn" onClick={() => go('contents')}>Back to the chapters</button>
    </Page>
  );
}
export const Colophon = () => {
  const { close } = useNav();
  return (
    <Page className="hm-colophon">
      <p className="hm-last" lang="fr"><Rich text="Le ver vert va vers le verre vert." /></p>
      <p className="hm-soft">Say it three times, quickly. Then write it down without a mistake.</p>
      <button type="button" className="hm-btn is-plain" onClick={close}>Close the book</button>
      <p className="hm-small">The families follow the French of France; regional differences are given where they matter. © 2026 Learn French with Natives</p>
    </Page>
  );
};
