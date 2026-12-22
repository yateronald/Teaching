// The exam round: questions in the TCF or TEF way. In exam time there is no help and
// no correction before the end; without the clock, each answer is explained at once.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeftOutlined, ArrowRightOutlined, CheckCircleFilled, ClockCircleOutlined, CloseCircleFilled, CloseOutlined } from '@ant-design/icons';
import { chime } from '../../audio';
import { Rich, seededShuffle } from '../../player/common';
import { tx, type Lang } from '../../types';
import { DRILL_COPY } from './copy';
import { choiceText, rightOf } from './score';
import { afterWord, errorParts } from './sentences';
import type { DrillExam, ExamQuestion } from './types';
import { useDigits } from './useDigits';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function Question({ q, lang, seed, pick, locked, onPick }: { q: ExamQuestion; lang: Lang; seed: string; pick: number | null; locked: boolean; onPick: (k: number) => void }) {
  const c = DRILL_COPY[lang];
  const right = rightOf(q);
  const order = useMemo(() => (q.task === 'error' ? [0, 1, 2, 3] : seededShuffle(q.options!.map((_, i) => i), seed)), [q, seed]);
  useDigits(order.length, i => onPick(order[i]), !locked);
  const state = (k: number) => (locked ? (k === right ? 'is-right' : k === pick ? 'is-wrong' : 'is-dim') : pick === k ? 'is-picked' : '');
  return (
    <div className="dr-q">
      <h2 className="lx-prompt">{tx(c.examTask[q.task], lang)}</h2>
      {q.task === 'error' ? (
        <p className="dr-q-fr is-error" lang="fr" role="radiogroup">
          {errorParts(q.fr).map((p, i) => (p.k < 0 ? <span key={i}>{p.part}</span> : (
            <button key={i} type="button" role="radio" aria-checked={pick === p.k} disabled={locked} className={state(p.k)} onClick={() => onPick(p.k)}>
              {p.part}<small aria-hidden>{'ABCD'[p.k]}</small>
            </button>
          )))}
        </p>
      ) : (
        <>
          <p className="dr-q-fr" lang="fr">
            {q.task === 'gap'
              ? q.fr.split('___').map((part, i) => <span key={i}>{i > 0 && <b className={`lx-gap${pick !== null ? ' is-filled' : ''}`}>{pick !== null ? q.options![pick] : ' '}</b>}{i > 0 && pick !== null ? afterWord(q.options![pick], part) : part}</span>)
              : <Rich text={q.fr} />}
          </p>
          <div className="lx-options" role="radiogroup" lang="fr">
            {order.map((k, i) => (
              <button key={k} type="button" role="radio" aria-checked={pick === k} disabled={locked} className={`lx-option ${state(k)}`} onClick={() => onPick(k)}>
                <kbd aria-hidden>{'ABCD'[i]}</kbd><span>{q.options![k]}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

interface Props {
  exam: DrillExam;
  /** The questions asked, by their place in the round (all of them, or the missed ones). */
  only: number[];
  title: string;
  lang: Lang;
  seed: string;
  timed: boolean;
  onExit: () => void;
  onFinish: (picks: Record<number, number>) => void;
}

export function ExamRound({ exam, only, title, lang, seed, timed, onExit, onFinish }: Props) {
  const c = DRILL_COPY[lang];
  const [pos, setPos] = useState(0);
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [locked, setLocked] = useState(false);
  const [up, setUp] = useState(false);
  const seconds = Math.round((exam.seconds * only.length) / exam.questions.length);
  const [left, setLeft] = useState(seconds);
  const stage = useRef<HTMLElement>(null);
  const at = only[pos];
  const q = exam.questions[at];
  const pick = picks[at] ?? null;
  const last = pos + 1 >= only.length;
  const empty = only.flatMap((k, i) => (picks[k] === undefined ? [i] : []));

  // The clock follows the real time, even when the page sleeps in the background.
  useEffect(() => {
    if (!timed) return;
    const deadline = Date.now() + seconds * 1000;
    const t = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) { window.clearInterval(t); setUp(true); }
    }, 500);
    return () => window.clearInterval(t);
  }, [timed, seconds]);
  useEffect(() => { stage.current?.scrollTo({ top: 0 }); }, [pos]);

  const choose = (k: number) => { if (!locked && !up) setPicks(p => ({ ...p, [at]: k })); };
  const go = useCallback((i: number) => { setLocked(false); setPos(i); }, []);
  const main = () => {
    if (up) { onFinish(picks); return; }
    if (!timed && !locked) {
      if (pick === null) return;
      chime(pick === rightOf(q) ? 'right' : 'wrong');
      setLocked(true);
      return;
    }
    if (last) onFinish(picks); else go(pos + 1);
  };
  const act = useRef(main);
  useEffect(() => { act.current = main; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.shiftKey) return;
      if (e.target instanceof HTMLButtonElement && !e.target.classList.contains('lx-option')) return;
      e.preventDefault();
      act.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const exit = () => { if (window.confirm(c.exitConfirm)) onExit(); };
  const good = pick === rightOf(q);
  const label = up ? c.examSee : !timed && !locked ? c.check : last ? c.finish : timed && pick === null ? c.skip : c.next;

  return (
    <div className="lx-player dr-player is-exam" role="dialog" aria-modal="true" aria-label={title}>
      <header className="lx-ptop-bar">
        <div className="lx-ptop">
          <button type="button" className="lx-icon-btn" onClick={exit} aria-label={c.exit} title={c.exit}><CloseOutlined /></button>
          <div className="lx-ptop-track">
            <div className="lx-ptop-meta"><span className="lx-ptop-title">{title}</span><span className="lx-ptop-count">{pos + 1} / {only.length}</span></div>
            <div className="lx-pbar"><i style={{ transform: `scaleX(${(pos + 1) / only.length})` }} /></div>
          </div>
          {timed && (
            <div className="lx-ptop-end">
              <p className={`dr-clock${left <= 30 ? ' is-low' : ''}`} aria-label={`${c.examTime} : ${clock(left)}`}><ClockCircleOutlined aria-hidden /> <b>{clock(left)}</b></p>
            </div>
          )}
        </div>
      </header>
      <main ref={stage} className="lx-pstage">
        <div className="lx-step" key={at}>
          <div className="lx-stage-card">
            {up ? (
              <div className="dr-up" role="alert"><h2 className="lx-prompt">{c.examUp}</h2><p>{c.examUpText}</p></div>
            ) : <Question q={q} lang={lang} seed={`${seed}-q${at}`} pick={pick} locked={locked} onPick={choose} />}
          </div>
          {timed && !up && last && empty.length > 0 && !(empty.length === 1 && empty[0] === pos) && (
            <p className="dr-empty">{c.examEmpty} {empty.filter(i => i !== pos).map(i => <button key={i} type="button" onClick={() => go(i)}>{i + 1}</button>)}</p>
          )}
        </div>
      </main>
      <footer className={`lx-pfoot${locked ? (good ? ' is-right' : ' is-wrong') : ''}`}>
        <div className="lx-pfoot-in">
          {locked ? (
            <div className="lx-feedback" role="status">
              <span className="lx-fb-icon">{good ? <CheckCircleFilled /> : <CloseCircleFilled />}</span>
              <div>
                <strong>{good ? c.right[pos % c.right.length] : c.allWrong}</strong>
                {!good && <p><span>{c.rightAnswer}</span> <span lang="fr">{q.task === 'error' ? `${choiceText(q, rightOf(q))} → ${q.fix}` : choiceText(q, rightOf(q))}</span></p>}
                <p className="lx-fb-explain"><Rich text={tx(q.why, lang)} /></p>
              </div>
            </div>
          ) : timed && pos > 0 && !up ? (
            <button type="button" className="lp-btn lp-btn-ghost dr-prev" onClick={() => go(pos - 1)}><ArrowLeftOutlined aria-hidden /> {c.previous}</button>
          ) : <span />}
          <button type="button" className={`lx-pbtn${locked ? (good ? ' is-right' : ' is-wrong') : ''}`} disabled={!timed && !locked && pick === null} onClick={main}>
            <span>{label}</span>{(locked || timed) && <ArrowRightOutlined aria-hidden />}
          </button>
        </div>
      </footer>
    </div>
  );
}
