// The last page: a pack for each chapter, and how many of its cards have been won.
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { Worm } from '../art/worm';
import { A, C, F, L, X } from '../art/ink';
import { Sign } from '../art/signs';
import { signFor } from '../chapters';
import { cx, Head, Page } from '../ui';

/** Monsieur Ver, in his glass. */
export const InGlass = () => <svg viewBox="-34 -78 68 86" className="hm-in-glass" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round"><F d="M-22 2Q0 10 32 2Q20 -2 0 -2Z" p="hh" /><F d="M-20 -58H20L15.6 0Q0 5 -15.6 0Z" f="w" /><F d="M-18 -30Q0 -26 18 -30L15.6 0Q0 5 -15.6 0Z" f="gl" /><C y={-58} r={20} ry={5} f="n" /><A x={1} y={-3} s={0.94}><Worm tail={false} /></A><F d="M4 -27.4L18 -30L15.6 0L3.4 2.6Z" p="h" /><L w={1} d="M-18 -30Q0 -26 18 -30" /><X d="M-20 -58L-15.6 0Q0 5 15.6 0L20 -58Q0 -51 -20 -58" f="n" /></svg>;
export function Decks() {
  const book = useBook(), { go } = useNav(), answers = useKept(k => k.answers);
  const all = book.chapters.map(c => ({ c, s: stateOf(book, [c.id], answers) })), won = all.filter(x => x.s.lit).length;
  return (
    <Page on="felt" className="hm-decks">
      <Head fr={won === all.length ? 'Le jeu est complet !' : 'Vos familles'} en={won === all.length ? 'Every card is yours. Close the book, and look at its cover.' : `${won} of ${all.length} chapters won. Touch one to finish it.`} />
      <ol>{all.map(({ c, s }) => <li key={c.id}><button type="button" className={cx(s.lit && 'is-won')} onClick={() => go(c.id)}><Sign k={signFor(c.id)} /><b lang="fr">{typo(c.name)}</b><small>{s.lit ? 'won' : `${s.done} of ${s.total}`}</small></button></li>)}</ol>
      <div className="hm-decks-end"><InGlass /><p><b lang="fr">Merci d’avoir joué !</b> You will never hear a French word in quite the same way again.</p></div>
    </Page>
  );
}
