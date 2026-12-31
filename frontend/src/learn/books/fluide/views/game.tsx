// What the games share: the round that is on the page, what has been tried, and the end.
import type { ReactNode } from 'react';
import { chime } from '../../../audio';
import { mixed } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Exercise } from '../../inside/types';
import { answer, useAnswers, useDraft } from '../../store';
import { chapterIn, classes, Head, Page, Track } from './ui';

export type Play = Extract<Exercise, { kind: 'play' }>;

/** Rounds that the reader turns: the explanation stays as long as they read it. */
export function useGame({ id, total }: Play) {
  const answers = useAnswers(id);
  const list = Array.from({ length: total }, (_, i) => answers[i]);
  const first = list.findIndex(x => x === undefined);
  const [here, setHere] = useDraft(`${id}/at`, '');
  const [tried, setTried] = useDraft(`${id}/tried`, '');
  const [won, setWon] = useDraft(`${id}/won`, '');
  const [step, setStep] = useDraft(`${id}/step`, '0');
  const at = here ? Number(here) : first < 0 ? total : first;
  const bad = tried ? tried.split(',') : [];
  const turn = (to: number) => { setTried(''); setWon(''); setStep('0'); setHere(String(to)); };
  return {
    at, total, bad, over: at >= total, won: !!won, right: list.filter(x => x === 'right').length,
    /** How far one is in this round. */
    step: Number(step), setStep: (n: number) => setStep(String(n)),
    miss: (what: string | number) => { if (won || bad.includes(String(what))) return; chime('wrong'); setTried([...bad, what].join()); },
    win: (helped = bad.length > 0) => {
      if (won) return;
      setHere(String(at)); setWon('1');
      if (answers[at] === undefined) answer(id, { [at]: helped ? 'help' : 'right' });
      chime(at + 1 === total ? 'done' : 'right');
    },
    next: () => turn(at + 1),
    again: () => turn(0),
  };
}
export type Game = ReturnType<typeof useGame>;

/** The page of a game. `said`: what the book answers; `end`: what stays when it is over. */
export function Frame({ ex, g, className, kicker = 'Game', said, end, next = 'Next', children }: { ex: Play; g: Game; className: string; kicker?: string; said?: string; end?: ReactNode; next?: string; children: ReactNode }) {
  return (
    <Page className={classes('fl-game', className, g.won && 'is-won')} of={chapterIn(ex.id)}>
      <Head kicker={kicker} title={ex.title} how={ex.how} />
      <Track n={g.over ? g.total : g.at + (g.won ? 1 : 0)} total={g.total} />
      {g.over ? (
        <div className="fl-over">
          <p className="fl-over-n"><b>{g.right}</b> <span>out of {g.total} at the first try</span></p>
          {end}
          <div className="fl-buttons"><button type="button" className="fl-btn is-plain" onClick={g.again}>Play again</button></div>
        </div>
      ) : <>
        {children}
        <div className="fl-answer" role="status">{said && <p className={g.won ? 'is-right' : 'is-wrong'}><Rich text={said} /></p>}
          {g.won && <button type="button" className="fl-btn" onClick={g.next}>{g.at + 1 === g.total ? 'Finish' : next}</button>}</div>
      </>}
    </Page>
  );
}

/** Answers to choose from, one under the other, never in the order of the file. */
export function Choices({ options, ok, g, name }: { options: string[]; ok: number; g: Game; name: string }) {
  return (
    <div className="fl-choices" role="group" aria-label={name}>{mixed(options.length, `${name}${options[0]}`).map(i => (
      <button key={i} type="button" lang="fr" disabled={g.won || g.bad.includes(String(i))} className={g.won && i === ok ? 'is-ok' : g.bad.includes(String(i)) ? 'is-no' : ''} onClick={() => (i === ok ? g.win() : g.miss(i))}><Rich text={options[i]} /></button>
    ))}</div>
  );
}
