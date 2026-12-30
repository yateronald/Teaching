// A game in rounds: which one is on the page, what has been tried in it, and what is kept.
import { useRef, type RefObject } from 'react';
import { chime } from '../../audio';
import { answer, useAnswers, useDraft } from '../store';
import { say, wait, type Voice } from './voice';

/** The page is in front of the reader, not on its way out. */
export const isHere = (ref: RefObject<HTMLElement | null>) => !!ref.current?.isConnected && !ref.current.closest('[inert]') && !document.hidden;
export const voiceOf = (w: { fr: string; say?: string }) => w.say ?? w.fr;

export interface Rounds {
  /** The round that is on the page; `total` when the game is over. */
  at: number; total: number; over: boolean;
  /** It has just been won: the page shows it for a moment. */
  won: boolean;
  /** What has been tried in it, and was not right. */
  bad: string[];
  miss: (what: string | number) => void;
  /** Says the word, and goes on. `then`: what has to be ready for the next round. */
  win: (word?: { fr: string; say?: string; v?: Voice }, then?: () => void) => void;
  playAgain: () => void;
  /** How many were found at once. */
  right: number;
  page: RefObject<HTMLDivElement | null>;
}
export function useRounds(id: string, total: number, ask?: (round: number) => void): Rounds {
  const page = useRef<HTMLDivElement>(null);
  const answers = useAnswers(id);
  // Once the game has been won, it can be played again: what was found the first time stays.
  const [again, setAgain] = useDraft(`${id}/again`, '');
  const [held, hold] = useDraft(`${id}/held`, '');
  const [tried, setTried] = useDraft(`${id}/tried`, '');
  const list = Array.from({ length: total }, (_, i) => answers[i]);
  const first = list.findIndex(x => x === undefined);
  const at = held ? Number(held) : again ? Number(again) : first < 0 ? total : first;
  const won = held !== '';
  const bad = tried ? tried.split(',') : [];
  return {
    at, total, over: at >= total, won, bad, right: list.filter(x => x === 'right').length, page,
    miss: what => { if (won || bad.includes(String(what))) return; chime('wrong'); setTried([...bad, what].join()); },
    win: async (word, then) => {
      if (won) return;
      if (answers[at] === undefined) answer(id, { [at]: bad.length ? 'help' : 'right' });
      if (again) setAgain(String(at + 1));
      hold(String(at));
      chime(at + 1 === total ? 'done' : 'right');
      await wait(at + 1 === total ? 520 : 300);
      // (A voice that is cut short never says that it has ended.)
      await Promise.race([Promise.all([word && isHere(page) ? say(voiceOf(word), word.v) : null, wait(900)]), wait(4200)]);
      then?.();
      setTried('');
      hold('');
      if (at + 1 < total && isHere(page)) ask?.(at + 1);
    },
    playAgain: () => { setTried(''); setAgain('0'); ask?.(0); },
  };
}
