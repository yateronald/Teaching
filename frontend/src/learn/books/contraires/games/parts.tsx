// What several games share: the answers, side by side.
import type { Rounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Said, Twin } from '../types';
import { cx, wordOf } from '../ui';

const isTwin = (x: Said | Twin): x is Twin => 'a' in x;
/** `list`: the answers in French; `win`: what is said when the right one is touched. */
export function Options({ g, list, ok, win, label = 'Your answer', long, then }: { g: Rounds; list: string[]; ok: number; win?: Said | Twin; label?: string; /** Whole sentences: one under the other. */ long?: boolean; then?: () => void }) {
  return (
    <div className={cx('jn-g-options', long && 'is-long')} role="group" aria-label={label}>
      {list.map((o, i) => <button key={o} type="button" lang="fr" className={cx(g.bad.includes(String(i)) && 'is-bad', g.won && i === ok && 'is-won')} onClick={() => (i === ok ? void g.win(win && (isTwin(win) ? wordOf(win) : win), then) : g.miss(i))}><Rich text={o} /></button>)}
    </div>
  );
}
/** The line under a game: what went wrong, what was right. */
export const Tell = ({ text }: { text: string }) => <p className="jn-g-tell" role="status"><Rich text={text} /></p>;
