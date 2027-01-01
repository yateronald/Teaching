// What the games share: a turn, the sentence and its gap, the note that says why.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Exercise } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import type { Said } from '../types';
import { bare, cx } from '../ui';

export type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
type Key = string | number;
/** One turn: the sentence and its gap; the right button; why. */
export interface Round extends Said { q: string; ok: Key; why: string }

/** Every game is played with `take`: a button is touched, and it is the right one, or not. `hint`: what the note says then. */
export function useTurns<T extends { rounds: Round[] }>(data: unknown, hint: string) {
  const ex = data as Play<T>, g = useRounds(ex.id, ex.total), [note, write] = useDraft(`${ex.id}/note`, '');
  const r = ex.data.rounds[Math.min(g.at, ex.total - 1)] as T['rounds'][number];
  const take = (key: Key) => {
    if (g.won) return;
    if (String(key) !== String(r.ok)) { write(`-${hint}`); g.miss(key); return; }
    const said = bare(r.fr);
    write(`+*${said}* ${r.why}`);
    g.win({ fr: said, v: r.v });
  };
  /** The class of a button. */
  const mark = (key: Key) => cx(g.won && String(r.ok) === String(key) && 'is-ok', g.bad.includes(String(key)) && 'is-bad');
  return { ex, g, r, take, mark, note };
}
/** The sentence, with its gap, then what was missing. */
export function Gap({ q, word, won }: { q: string; word: string; won: boolean }) {
  const [a, b = ''] = q.split('___'), tied = /\S+$/.exec(a)?.[0] ?? '';
  return <p className={cx('bu-gap', won && 'is-won')} lang="fr">{typo(a.slice(0, a.length - tied.length))}<span className="bk-held">{typo(tied)}{won ? <b>{typo(word)}</b> : <i aria-label="gap" />}{typo(/^ ?[,.;:!?]+/.exec(b)?.[0] ?? '')}</span>{typo(b.replace(/^ ?[,.;:!?]+/, ''))}</p>;
}
export function Note({ note, idle }: { note: string; idle: string }) {
  return <p className={cx('bu-postit', note && `is-${note[0] === '+' ? 'right' : 'wrong'}`)} role="status">{note ? <><b>{note[0] === '+' ? 'Right.' : 'Not this one.'}</b> <Rich text={note.slice(1)} /></> : <span>{idle}</span>}</p>;
}
/** Three answers, one under the other. */
export function Answers({ list, mark, take, off, bad }: { list: string[]; mark: (i: number) => string; take: (i: number) => void; off: boolean; bad: string[] }) {
  return <div className="bu-answers">{list.map((o, i) => <button key={o} type="button" lang="fr" data-c={i} className={mark(i)} disabled={off || bad.includes(String(i))} onClick={() => take(i)}><i aria-hidden="true" /><span>{o}</span></button>)}</div>;
}
