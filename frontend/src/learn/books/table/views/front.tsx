// Before the first chapter, and after the last one.
import type { ReactNode } from 'react';
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';
import { CLOTHS } from '../art/cloth';
import { DISHES } from '../art/dishes';
import { Bust } from '../art/faces';
import { Butter, Egg } from '../art/food';
import { Painted } from '../art/letters';
import { BookplateArt, ColophonArt, TitleArt } from '../art/scenes';
import { Spoon, Timer } from '../art/things';
import { ABOUT, RECIPES } from '../chapters';
import { cx, Page } from '../ui';
import { useServed } from './open';

/** A picture that covers its page. `at`: what stays when the page is not of the same shape. */
export const Full = ({ children, at = 'xMidYMid', x = 0 }: { children: ReactNode; at?: string; x?: number }) => <svg className="rc-full" viewBox={`${x} 0 300 420`} preserveAspectRatio={`${at} slice`} aria-hidden="true">{children}</svg>;

/** The notebook of the canteen: its label has room for one more name. */
export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page bare className="rc-bookplate" art={<Full><BookplateArt /></Full>}>
      <div className="rc-label">
        <p lang="fr">Ce cahier est à</p><small>This notebook belongs to</small>
        <s lang="fr">Odile</s><s lang="fr">Gabin</s>
        <label><span className="rc-hide">Your name</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} /></label>
        <small>Write your name: the notebook is yours now, and it keeps your answers.</small>
      </div>
    </Page>
  );
}

export function TitlePage() {
  const { go } = useNav();
  return (
    <Page bare className="rc-title" art={<Full at="xMidYMax"><TitleArt /></Full>}>
      <p className="rc-title-top">Learn French with Natives</p>
      <h2 lang="fr"><Painted text="À table !" className="rc-painted" a={14.5} b={5} /></h2>
      <p lang="fr" className="rc-title-sub">Le français en douze recettes</p>
      <button type="button" className="rc-btn" onClick={() => go('crepes')}>Start with the crêpes</button>
    </Page>
  );
}

/** The table, laid for twelve: each cloth with its dish. */
export function Contents() {
  const { go, pageOf } = useNav(), book = useBook(), served = useServed(), n = served.filter(Boolean).length;
  return (
    <Page className="rc-contents">
      <header><h2 lang="fr"><Painted text="au menu" className="rc-painted" /></h2><p>{n === 12 ? 'Twelve recipes cooked: everybody is at the table.' : n ? `${n} of the 12 recipes cooked: ${n > 1 ? 'their guests are' : 'the guest is'} at the table, on the cover.` : 'Twelve recipes, twelve places where French is spoken, one year.'}</p></header>
      <nav aria-label="Contents"><ol>{book.chapters.map((c, i) => {
        const K = CLOTHS[i], about = ABOUT[c.id];
        return (
          <li key={c.id} className={cx(`is-${c.ink}`, served[i] && 'is-served')}><button type="button" onClick={() => go(c.id)} aria-label={`${i + 1}. ${c.name}: ${about.what}. Page ${pageOf(c.id) ?? ''}${served[i] ? '. Cooked' : ''}`}>
            <svg viewBox="0 0 132 50" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{i < 12 ? <><K w={132} h={50} s={0.55} /><g transform="translate(66 24) scale(.86)">{DISHES[i]}</g></> : <Shelf />}</svg>
            <span><b lang="fr">{typo(c.name)}<Shut to={c.id} /></b><small><i lang="fr">{typo(about.where)}</i></small></span><em>{pageOf(c.id)}</em>
          </button></li>
        );
      })}</ol></nav>
    </Page>
  );
}
/** The pantry: jars on a shelf, from above. */
const Shelf = () => <><path d="M0 0H132V50H0Z" fill="#8f5926" /><path d="M0 4H132V46H0Z" fill="#c98850" /><path d="M8 14H90M40 24H126M4 36H70" stroke="#b87a3b" strokeWidth="1.400" />{['#d9391f', '#f7c92f', '#4f7d2c', '#fdfcf7', '#e8891c'].map((c, i) => <g key={c} transform={`translate(${16 + i * 25} 24)`}><circle cx="4" cy="4" r="10.500" fill="#241a4d" opacity=".27" /><circle r="10.500" fill="#e8f0f4" /><circle r="8.600" fill={c} /><path d="M-5 -2Q-4 -5.500 0 -6" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" fill="none" opacity=".8" /></g>)}</>;

const Mini = ({ children }: { children: ReactNode }) => <svg viewBox="-50 -50 100 100" aria-hidden="true">{children}</svg>;
const TIPS: [string, string, ReactNode][] = [
  ['Cook it', 'First the words, then the real recipe: you cook it on the page, with orders in French.', <Egg key="a" r={30} turn={24} high={9} />],
  ['Listen to the cook', 'Touch a loudspeaker: every guest has a voice.', <Spoon key="b" x={-14} y={-20} turn={-34} s={1.25} />],
  ['Change the number of guests', 'For two, four or eight: the words change with the figures.', <Butter key="c" s={2.4} melt={false} />],
  ['Take your time', 'No clock runs here: an hour lasts as long as you like.', <Timer key="d" text="1 h" s={1.05} />],
  ['Sit down at the table', 'You are the guest: what do you say when they offer you more?', <g key="e" transform="scale(1.75)">{DISHES[0]}</g>],
];
export function Guide() {
  return (
    <Page className="rc-guide">
      <header className="rc-head"><h3>How this book cooks</h3></header>
      <div className="rc-guide-story">
        <figure><svg viewBox="-50 -56 100 104" aria-hidden="true"><Bust who="odile" bg /></svg><figcaption lang="fr">Odile</figcaption></figure>
        <figure><svg viewBox="-50 -56 100 104" aria-hidden="true"><Bust who="gabin" bg /></svg><figcaption lang="fr">Gabin</figcaption></figure>
        <p>For forty years, <b>Odile</b> kept a canteen on the quays of Le Havre. Guests who had no money paid with a recipe for her notebook, and left a cloth for the big table.</p>
        <p>She is 82 now. The notebook and the twelve cloths go to her great-nephew <b>Gabin</b>, 24, who can cook pasta.</p>
      </div>
      <ul>{TIPS.map(([t, d, pic]) => <li key={t}><Mini>{pic}</Mini><div><b>{t}</b><p><Rich text={d} /></p></div></li>)}</ul>
      <div className="rc-guide-lou"><svg viewBox="-54 -58 108 106" aria-hidden="true"><Bust who="lou" bg mood="laugh" lean={4} /></svg><p><b>Lou</b> is seven and lives next door. When a recipe opens, a small hand with a yellow sleeve is always stealing something. Find it.</p></div>
    </Page>
  );
}

/** The end: the twelve cloths side by side, and the dishes that have been cooked. */
export function Fin() {
  const served = useServed(), n = served.filter(Boolean).length, name = useKept(k => k.name), { go } = useNav();
  return (
    <Page className="rc-fin">
      <header><h2 lang="fr"><Painted text={n === 12 ? 'merci !' : 'la table'} className="rc-painted" /></h2><p>{n === 12 ? `Twelve cloths, twelve dishes${name ? `, and one cook: ${name}` : ''}.` : `${n ? `${n} of the 12 dishes ${n > 1 ? 'are' : 'is'} on the table.` : 'The table is laid. Nothing is cooked yet.'} Touch a cloth to go to its recipe.`}</p></header>
      <ol>{RECIPES.map((c, i) => { const K = CLOTHS[i]; return <li key={c.id}><button type="button" onClick={() => go(c.id)} aria-label={`${c.name}${served[i] ? ', cooked' : ''}`}><svg viewBox="0 0 100 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><K w={100} h={92} s={0.7} /><g transform="translate(47 44) scale(1.2)">{served[i] ? DISHES[i] : <><circle cx="3" cy="3" r="22" fill="#241a4d" opacity=".25" /><circle r="22" fill="#fdfcf7" /><circle r="15.500" fill="#e9eaf2" /></>}</g></svg></button></li>; })}</ol>
    </Page>
  );
}
export function Colophon() {
  const { close, go } = useNav();
  return (
    <Page bare className="rc-end" art={<Full at="xMidYMax"><ColophonArt /></Full>}>
      <h2 lang="fr"><Painted text="il en reste ?" className="rc-painted" /></h2>
      <p>Is there any left?</p>
      <p className="rc-end-small">Written and drawn for Learn French with Natives. Odile, Gabin, Lou and their guests are invented. The recipes are real: cook them.</p>
      <div className="rc-buttons"><button type="button" className="rc-btn" onClick={() => go('contents')}>Back to the menu</button><button type="button" className="rc-link" onClick={close}>Close the book</button></div>
    </Page>
  );
}
