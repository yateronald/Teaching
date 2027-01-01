// The guest book: a page to look for a word, one that draws a word at random, the index both
// ways, what the guests have written, and the line of the reader.
import type { ReactNode } from 'react';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { setName, useDraft, useKept, useNote } from '../../store';
import { DominoPic, DOMINOS } from '../art/dominos';
import { Magpie, P, S } from '../art/kit';
import { Cut } from '../art/letters';
import { GUEST_HEADS, type Guest } from '../art/people';
import { Sign } from '../art/words';
import { TITLES } from '../games/clue';
import type { DrawData, FindData, GoldData, GuestRow, GuestsData, TurnedData } from '../types';
import { cx, Head, Page, Say } from '../ui';
import { Mine } from './open';

const MASKS = Object.keys(DOMINOS);
const Span = ({ letters: [a, b], n, children }: { letters: [string, string]; n: number; children?: ReactNode }) => <div className="mq-reg-top"><Cut text={a === b ? a : `${a}-${b}`} label={a === b ? a : `${a} to ${b}`} f="#c2245f" shade="#e3cf9e" lift={3} />{children}<DominoPic id={MASKS[n % MASKS.length]} /></div>;
/** One guest of the book: the word, what it says, and how to say the other thing. */
function Entry({ w }: { w: GuestRow }) {
  const { go } = useNav();
  return (
    <li>
      <Sign kind={w.k} />
      <div><h4 lang="fr">{typo(w.fr)}<Say s={{ fr: w.fr, en: '', v: w.v }} /></h4><p className="mq-reg-means">{w.banks ? <><small lang="fr">au Québec</small> {typo(w.means)}</> : typo(w.means)}</p></div>
      <div><i>{typo(w.en)}</i><b lang="fr">{typo(w.back)}</b></div>
      <button type="button" aria-label={`Chapter ${w.c}`} onClick={() => go(w.at)}>{w.c}</button>
    </li>
  );
}
export function Guests({ data, arg }: Given) {
  const { letters, n, list } = data as GuestsData;
  return (
    <Page of={arg} className="mq-reg">
      <Span letters={letters} n={n} />
      <p className="mq-reg-cols" aria-hidden="true"><span /><span>the word, and what it says</span><span>what you may have meant</span><span /></p>
      <ul>{list.map(w => <Entry key={w.fr} w={w} />)}</ul>
    </Page>
  );
}
/** From the English to the French: one curtain for the whole column. */
export function Turned({ data, arg }: Given) {
  const { letters, n, list } = data as TurnedData, [shut, set] = useDraft(`${arg}/shut`, '');
  return (
    <Page of={arg} className="mq-turned">
      <Span letters={letters} n={n + 3}><button type="button" className="mq-link" aria-pressed={!!shut} onClick={() => set(shut ? '' : '1')}>{shut ? 'Open the curtain' : 'Draw the curtain'}</button></Span>
      <div className={cx('mq-turned-list', shut && 'is-shut')}><ul>{list.map(([en, fr]) => <li key={en + fr}><span>{typo(en)}</span><b lang="fr" aria-hidden={shut ? true : undefined}>{typo(fr)}</b></li>)}</ul><i aria-hidden="true" /></div>
    </Page>
  );
}

const plain = (t: string) => t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe').replace(/’/g, '\'').trim();
/** 0: the word itself; 1: it begins like that; 2: one of its words does; 9: no. */
const near = (t: string, q: string) => { const x = plain(t), bare = x.replace(/^(les? |la |l'|une? |des |du |se |s'|to |the |an? )/, ''); return x === q || bare === q ? 0 : x.startsWith(q) || bare.startsWith(q) ? 1 : q.length > 2 && x.split(/[ ',;()]+/).some(w => w.startsWith(q)) ? 2 : 9; };
const SHOWN = 7;
export function Find({ data, arg }: Given) {
  const { letters, list } = data as FindData, { go } = useNav(), [text, write] = useDraft(`${arg}/q`, ''), q = plain(text);
  const found = q ? list.map(w => ({ w, n: Math.min(...[w.fr, w.means, w.en, w.back, w.too ?? ''].map(t => near(t, q))) })).filter(x => x.n < 9).sort((a, b) => a.n - b.n) : [];
  return (
    <Page of={arg} className="mq-reg mq-find">
      <Head fr="Qui cherchez-vous ?" en="A word that you have met, or one that you would like to say. In French or in English." />
      <label><span className="mq-hide">Your word</span><input type="search" value={text} onChange={e => write(e.target.value)} placeholder="library, veste, to attend…" autoCapitalize="off" autoCorrect="off" spellCheck={false} maxLength={30} /></label>
      {q ? <>
        <p className="mq-find-count" role="status">{found.length > SHOWN ? `${found.length} guests. The first ${SHOWN}:` : found.length > 1 ? `${found.length} guests` : found.length ? 'One guest' : 'Nobody of that name in this book. It may be a true friend.'}</p>
        <ul>{found.slice(0, SHOWN).map(({ w }) => <Entry key={w.fr} w={w} />)}</ul>
      </> : <>
        <nav aria-label="The letters">{'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((l, i) => <button key={l} type="button" disabled={!letters[l]} aria-label={`The words in ${l}`} className={`is-${i % 5}`} onClick={() => go(letters[l])}>{l}</button>)}</nav>
        <svg viewBox="0 0 300 96" className="mq-find-pic" aria-hidden="true"><S d="M10 78H290V86H10Z" f="#c79a45" sh={3} />{[[34, 30, '#c2245f'], [58, 24, '#5a3b7a'], [80, 34, '#17b89c'], [116, 22, '#e0b34d'], [138, 30, '#8a1650']].map(([x, w, f], i) => <g key={i}><S d={`M${x} ${[14, 22, 10, 26, 16][i]}h${w}V78h-${w}Z`} f={f as string} sh={1} /><P d={`M${x} ${[14, 22, 10, 26, 16][i] + 8}h${w}v4h-${w}Z`} f="i" o={0.7} /></g>)}<Magpie x={224} y={79} s={1.05} flip /></svg>
      </>}
    </Page>
  );
}
/** One word at random, and two curtains. */
export function Draw({ data, arg }: Given) {
  const { list } = data as DrawData, [at, setAt] = useDraft(`${arg}/at`, '0'), [open, set] = useDraft(`${arg}/open`, '');
  // All of them come before one comes back (their number and 89 have no common divisor).
  const i = Number(at), [fr, means, en, back, v] = list[(41 + i * 89) % list.length];
  return (
    <Page of={arg} className="mq-draw">
      <Head fr="Un invité au hasard" en="Say aloud what the word means. Then take the mask off." />
      <div className={cx('mq-draw-card', open && 'is-open')}>
        <DominoPic id={MASKS[i % MASKS.length]} />
        <h4 lang="fr">{typo(fr)}<Say s={{ fr, en: '', v }} /></h4>
        {open ? <div role="status"><p className="mq-reg-means">{typo(means)}</p><p><i>{typo(en)}</i><b lang="fr">{typo(back)}</b></p></div> : <button type="button" className="mq-btn" onClick={() => set('1')}>Take the mask off</button>}
      </div>
      <button type="button" className="mq-link" onClick={() => { setAt(String(i + 1)); set(''); }}>Another guest</button>
      <p className="mq-draw-count">{i ? `${Math.min(i + 1, list.length)} of ${list.length} guests met again.` : 'One a day, with the coffee: that is how they stay.'}</p>
    </Page>
  );
}
export function Gold({ data, arg }: Given) {
  const { rows } = data as GoldData;
  return (
    <Page of={arg} className="mq-gold">
      <Head fr="Le livre d’or" en="What the guests wrote before they went home." />
      <ul>{rows.map(([who, s]) => { const H = GUEST_HEADS[who as Guest]; return <li key={who}><svg viewBox="-58 -60 116 116" aria-hidden="true"><H /></svg><div><p lang="fr">{typo(s.fr)}</p><small>{typo(s.en)}</small></div><cite lang="fr">{typo(TITLES[who as Guest])}</cite></li>; })}</ul>
    </Page>
  );
}
const TIPS = ['Learn them two by two: *une librairie*, a bookshop; a library, *une bibliothèque*.', 'A word that looks too easy? Look at the sentence before you believe it.', 'And when in doubt, ask: *Dans quel sens ?*'];
export function SignHere({ arg }: Given) {
  const name = useKept(k => k.name), [worst, write] = useNote('masque:worst'), { go } = useNav();
  return (
    <Page of={arg} className="mq-sign-here">
      <Head fr="À vous de signer" en="The last line of the book is yours." />
      <div className="mq-sign-card">
        <Mine />
        <label><span lang="fr">Nom de l’invité</span><small>your name</small><input value={name} onChange={e => setName(e.target.value)} maxLength={40} autoComplete="off" spellCheck={false} /></label>
        <label><span lang="fr">Le mot qui m’a bien eu</span><small>the word that really fooled me</small><input lang="fr" value={worst} onChange={e => write(e.target.value.slice(0, 40))} maxLength={40} autoComplete="off" autoCapitalize="off" spellCheck={false} /></label>
      </div>
      <h4>Before you go home</h4>
      <ul>{TIPS.map(x => <li key={x}><Rich text={x} /></li>)}</ul>
      <button type="button" className="mq-btn" onClick={() => go('registre-hasard')}>Meet a guest again</button>
    </Page>
  );
}
