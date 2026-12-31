// Speaking against the clock: a subject, a time, and every ten seconds one knot of the line comes
// undone. The reader then says how many times they stopped: that makes the curve (chart.tsx).
import { useEffect } from 'react';
import { chime } from '../../../audio';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer, useAnswers, useDraft } from '../../store';
import type { ClockData, Said } from '../types';
import { useTries } from './chart';
import { Recorder } from './Recorder';
import { any, chapterIn, classes, clock, Head, Page, Say, Track, useElapsed, voiced } from './ui';


const minutes = (s: number) => (s < 100 ? `${s} seconds` : `${s / 60} minutes`);

/** Another one than the one that is there. */
export const another = (now: string, n: number) => { const k = any(n - 1); return String(k >= Number(now) ? k + 1 : k); };

/** How many times one has stopped: ten numbers on a line. */
export function Stops({ onPick }: { onPick: (n: number) => void }) {
  return (
    <div className="fl-stops">
      <p><b>How many times did you stop for more than two seconds?</b> Listen to your recording, or guess.</p>
      <div role="group" aria-label="Number of stops">{Array.from({ length: 10 }, (_, n) => <button key={n} type="button" onClick={() => onPick(n)}>{n === 9 ? '9+' : n}</button>)}</div>
    </div>
  );
}

export function Clock(given: Given) {
  const ex = given.data as Extract<Exercise, { kind: 'play' }>;
  const d = ex.data as ClockData, id = ex.id;
  const { go } = useNav();
  const answers = useAnswers(id);
  const first = d.times.findIndex((_, i) => answers[i] === undefined);
  const [picked, pick] = useDraft(`${id}/round`, '');
  const [at, setAt] = useDraft(`${id}/subject`, '0');
  const [start, setStart] = useDraft(`${id}/start`, '');
  const [stage, setStage] = useDraft(`${id}/stage`, '');
  const [stuck, setStuck] = useDraft(`${id}/stuck`, '');
  const [, add] = useTries();
  const round = picked ? Number(picked) : first < 0 ? 0 : first;
  const time = d.times[round], subject = d.ask[Number(at)];
  const secs = Math.min(time, useElapsed(start));
  const over = !!start && secs >= time;
  const running = !!start && !over;
  const all = first < 0;
  useEffect(() => { if (over) { chime('done'); setStart(''); setStage(`ask ${time}`); } });
  const begin = () => { setStuck(''); setStage(''); setStart(String(Date.now())); };
  const stop = () => { setStage(secs >= 10 ? `ask ${Math.round(secs)}` : ''); setStart(''); };
  const tell = (n: number) => {
    add(Number(stage.slice(4)), n);
    answer(id, { [round]: 'right' });
    setStage(`told ${n}`);
    pick(String((round + 1) % d.times.length));
    if (!d.same) setAt(another(at, d.ask.length));
  };
  const help: Said | null = stuck ? d.help[Number(stuck)] : null;
  const asking = stage.startsWith('ask'), told = stage.startsWith('told') ? Number(stage.slice(5)) : -1;
  return (
    <Page className="fl-clock-page" of={chapterIn(id)}>
      <Head kicker="Out loud" title={ex.title} how={ex.how} />
      <div className="fl-subject">
        <p lang="fr">{typo(subject.fr)}</p>
        <p>{typo(subject.en)}</p>
        {!running && !asking && d.ask.length > 1 && <button type="button" className="bk-link" onClick={() => setAt(another(at, d.ask.length))}>Another subject</button>}
      </div>
      <div className={classes('fl-timer', running && 'is-running')}>
        <b role="timer">{clock(Math.ceil(time - (running ? secs : 0)))}</b>
        <Track n={running ? Math.floor(secs / (time / 12)) : 0} total={12} label={running ? `${Math.floor(secs)} seconds out of ${time}` : minutes(time)} />
        <div className="fl-rounds" role="group" aria-label="How long">{d.times.map((t, i) => <button key={i} type="button" disabled={running || asking} aria-pressed={i === round} className={answers[i] ? 'is-done' : ''} onClick={() => pick(String(i))}>{minutes(t)}</button>)}</div>
      </div>
      <div className="fl-stage">
        {asking ? <Stops onPick={tell} />
          : running ? <>
            <div className="fl-buttons"><button type="button" className="fl-btn" onClick={stop}>I have finished</button><button type="button" className="fl-btn is-plain" onClick={() => setStuck(String((Number(stuck || -1) + 1) % d.help.length))}>I am stuck</button></div>
            {help ? <div className="fl-help"><p lang="fr">{typo(help.fr)} <Say text={voiced(help)} voice={help.v} /></p><p>{typo(help.en)} Say it, and go on.</p></div> : <p className="fl-soft">Do not correct yourself, do not translate. Go on.</p>}
          </> : <>
            <div className="fl-buttons"><button type="button" className="fl-btn" onClick={begin}>{told < 0 ? 'Start' : all ? 'Once more' : 'Start the next one'}</button>{all && <button type="button" className="fl-btn is-plain" onClick={() => go('courbe')}>See my curve</button>}</div>
            {told >= 0 ? <p className="fl-soft"><Rich text={told === 0 ? '**No long stop.** Take more time, or a harder subject.' : told < 4 ? '**Few stops.** Say it again: the second time is always easier.' : '**It is written on your curve.** The number matters less than the next one.'} /></p> : <p className="fl-soft">Ten seconds to think, no more. Then speak until the clock stops.</p>}
          </>}
      </div>
      <Recorder />
    </Page>
  );
}
