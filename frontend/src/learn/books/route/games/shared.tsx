// What the games share: a turn, the sentence on its board, and the lit panel that says why.
import { useRounds, type Rounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Exercise } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import type { Said } from '../types';
import { bare, cx } from '../ui';

export type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
type Key = string | number;
/** One turn: the sentence and its gap; the right button, or the right buttons one after the other; why. */
export interface Round extends Said { q: string; ok: Key | Key[]; why: string }

/** Every game is played with `take`: a button is touched, and it is the right one, or not. `hint`: what the panel says then. */
export function useTurns<T extends { rounds: Round[] }>(data: unknown, hint: string) {
  const ex = data as Play<T>, g = useRounds(ex.id, ex.total), [note, write] = useDraft(`${ex.id}/note`, ''), [step, setStep] = useDraft(`${ex.id}/step`, '');
  const r = ex.data.rounds[Math.min(g.at, ex.total - 1)] as T['rounds'][number], ok = [r.ok].flat().map(String), got = g.won ? ok.length : Number(step) || 0;
  const take = (key: Key) => {
    if (g.won) return;
    if (String(key) !== ok[got]) { write(`-${hint}`); g.miss(`${got}:${key}`); return; }
    if (got + 1 < ok.length) { setStep(String(got + 1)); write(''); return; }
    const said = bare(r.fr);
    write(`+*${said}${/[.!?…]$/.test(said) ? '' : '.'}* ${r.why}`);
    g.win({ fr: bare(r.fr), v: r.v }, () => setStep(''));
  };
  /** The class of a button. */
  const mark = (key: Key, at = 0) => cx(got > at && ok[at] === String(key) && 'is-ok', g.bad.includes(`${at}:${key}`) && 'is-bad');
  return { ex, g, r, got, take, mark, note };
}
export const wins = (g: Rounds) => g.at + (g.won ? 1 : 0);

/** The board over the road: the sentence, with its gap, then what was missing. */
export function Panel({ q, word, won, en }: { q: string; word: string; won: boolean; en: string }) {
  const [a, b = ''] = q.split('___'), first = a === '' || /[.!?…] $/.test(a);
  const gap = q.includes('___') && (won ? word !== '' && <b>{typo((first ? word[0].toUpperCase() : word[0].toLowerCase()) + word.slice(1))}</b> : <i aria-label="gap" />), tied = /\S+$/.exec(a)?.[0] ?? '';
  // An ending is held to its word, wherever the line turns.
  return <div className={cx('cg-board', won && 'is-won')}><p lang="fr">{typo(a.slice(0, a.length - tied.length))}<span className={tied ? 'bk-held' : undefined}>{typo(tied)}{gap}</span>{typo(b)}</p><small>{typo(en)}</small></div>;
}
/** The lit panel of the motorway. It keeps what has just been found, and why, while the next one is on the board. */
export function Lit({ note, idle }: { note: string; idle: string }) {
  return <p className={cx('cg-lit', note && `is-${note[0] === '+' ? 'right' : 'wrong'}`)} role="status">{note ? <><b>{note[0] === '+' ? 'Right.' : 'Not that way.'}</b> <Rich text={note.slice(1)} /></> : idle}</p>;
}
