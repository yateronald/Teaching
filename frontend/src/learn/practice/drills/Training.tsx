// The training: one exercise at a time, corrected and explained at once, with the
// point in short one tap away.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRightOutlined, BookOutlined, CheckCircleFilled, CloseCircleFilled, CloseOutlined, SoundOutlined, TranslationOutlined } from '@ant-design/icons';
import { locale } from '../../../locale/core';
import { chime, setMuted, stop as stopAudio } from '../../audio';
import { Rich } from '../../player/common';
import { setShowTranslations, useShowTranslations } from '../../player/translations';
import { tx, type Lang } from '../../types';
import { UI } from '../../ui';
import { Activity } from './activities';
import { SELF_CORRECTED, pointsOf, roundsOf, type ActivityHandle, type Miss, type Outcome } from './activity';
import { DRILL_COPY } from './copy';
import { Memo } from './Memo';
import type { Drill, DrillStep } from './types';

export interface StepScore { index: number; got: number; of: number; misses: Miss[] }

interface Props {
  drill: Drill;
  /** The exercises asked, by their place in the practice (all of them, or the missed ones). */
  only: number[];
  title: string;
  lang: Lang;
  seed: string;
  /** What comes after: the exam round, or the results. */
  onExit: () => void;
  onFinish: (scores: StepScore[]) => void;
}

export function Training({ drill, only, title, lang, seed, onExit, onFinish }: Props) {
  const c = DRILL_COPY[lang];
  const ui = UI[lang].player;
  const showTr = useShowTranslations();
  const [pos, setPos] = useState(0);
  const [round, setRound] = useState(0);
  const [ready, setReady] = useState(false);
  const [result, setResult] = useState<Outcome | null>(null);
  const [memo, setMemo] = useState(false);
  const [sound, setSound] = useState(true);
  const scores = useRef(new Map<number, StepScore>());
  const handle = useRef<ActivityHandle | null>(null);
  const stage = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const index = only[pos];
  const step: DrillStep = drill.steps[index];
  const self = SELF_CORRECTED.has(step.kind);

  useEffect(() => { setMuted(!sound); }, [sound]);
  useEffect(() => () => { setMuted(false); stopAudio(); }, []);
  useEffect(() => { stage.current?.scrollTo({ top: 0 }); }, [pos]);

  const onReady = useCallback((r: boolean) => setReady(r), []);
  const keep = useCallback((o: Outcome) => {
    const had = scores.current.get(index);
    scores.current.set(index, { index, got: (had?.got ?? 0) + o.got, of: pointsOf(step), misses: [...(had?.misses ?? []), ...o.misses] });
    setResult(o);
    window.setTimeout(() => button.current?.focus({ preventScroll: true }), 40);
  }, [index, step]);

  const check = () => {
    const o = handle.current?.check();
    if (!o) return;
    chime(o.got === o.of ? 'right' : 'wrong');
    keep(o);
  };
  const advance = () => {
    stopAudio();
    setResult(null);
    setReady(false);
    // An exercise in several rounds goes to its next sentence first.
    if (handle.current?.next?.()) { setRound(r => r + 1); return; }
    setRound(0);
    if (pos + 1 < only.length) setPos(pos + 1);
    else onFinish(only.map(i => scores.current.get(i) ?? { index: i, got: 0, of: pointsOf(drill.steps[i]), misses: [] }));
  };
  const act = useRef({ check, advance });
  useEffect(() => { act.current = { check, advance }; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.shiftKey || memo) return;
      if (e.target instanceof HTMLTextAreaElement) return;
      if (e.target instanceof HTMLButtonElement && !/lx-option|dr-odd/.test(`${e.target.className} ${e.target.parentElement?.className}`)) return;
      e.preventDefault();
      if (result) act.current.advance();
      else if (ready && !self) act.current.check();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [result, ready, self, memo]);

  const exit = () => { if ((pos === 0 && !result) || window.confirm(c.exitConfirm)) onExit(); };
  const all = result ? result.got === result.of : false;
  const none = result ? result.got === 0 : false;
  const verdict = useMemo(() => {
    if (!result) return '';
    if (result.got === result.of) return c.right[(pos * 5 + index) % c.right.length];
    return result.of > 1 ? c.someWrong(result.got, result.of) : c.allWrong;
  }, [result, c, pos, index]);
  const over = !!result && round + 1 >= roundsOf(step);
  // A partly right exercise is not a failure: it keeps a neutral footer.
  const tone = !result ? '' : all ? ' is-right' : none ? ' is-wrong' : ' is-part';

  return (
    <div className="lx-player dr-player" role="dialog" aria-modal="true" aria-label={title}>
      <header className="lx-ptop-bar">
        <div className="lx-ptop">
          <button type="button" className="lx-icon-btn" onClick={exit} aria-label={c.exit} title={c.exit}><CloseOutlined /></button>
          <div className="lx-ptop-track">
            <div className="lx-ptop-meta"><span className="lx-ptop-title">{title}</span><span className="lx-ptop-count">{pos + 1} / {only.length}</span></div>
            <div className="lx-pbar" role="progressbar" aria-label={ui.progress} aria-valuemin={0} aria-valuemax={only.length} aria-valuenow={pos + (result ? 1 : 0)}>
              <motion.i animate={{ scaleX: Math.max(0.03, (pos + (result ? 1 : 0)) / only.length) }} transition={{ type: 'spring', stiffness: 160, damping: 26 }} />
            </div>
          </div>
          <div className="lx-ptop-end">
            <button type="button" className={`dr-memo-btn${memo ? ' is-on' : ''}`} onClick={() => setMemo(m => !m)} aria-expanded={memo} aria-label={c.memo}><BookOutlined aria-hidden /><span>{c.memo}</span></button>
            {lang === 'en' && (
              <button type="button" className={`lx-icon-btn lx-tr-btn${showTr ? ' is-on' : ''}`} onClick={() => setShowTranslations(!showTr)} aria-pressed={showTr} aria-label={showTr ? ui.hideTranslations : ui.showTranslations} title={showTr ? ui.hideTranslations : ui.showTranslations}>
                <TranslationOutlined /><small>{locale().toUpperCase()}</small>
              </button>
            )}
            <button type="button" className={`lx-icon-btn${sound ? '' : ' is-off'}`} onClick={() => setSound(s => !s)} aria-pressed={sound} aria-label={sound ? ui.soundOn : ui.soundOff} title={sound ? ui.soundOn : ui.soundOff}><SoundOutlined /></button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {memo && (
          <>
            <motion.div key="scrim" className="lx-pmenu-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMemo(false)} />
            <motion.aside key="memo" className="lx-pmenu dr-memo-panel" aria-label={c.memo} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }} transition={{ duration: 0.22 }}>
              <Memo memo={drill.memo} lang={lang} />
              <button type="button" className="lp-btn lp-btn-primary" onClick={() => setMemo(false)}>{c.memoClose}</button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main ref={stage} className="lx-pstage">
        <AnimatePresence mode="wait">
          <motion.div key={index} className={`lx-step is-${step.kind}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.24, ease: [0.2, 0.7, 0.2, 1] }}>
            <div className="lx-stage-card">
              <Activity ref={handle} step={step} lang={lang} seed={`${seed}-${index}`} locked={!!result} onReady={onReady} onDone={keep} />
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className={`lx-pfoot${tone}`}>
        <div className="lx-pfoot-in">
          {result ? (
            <div className="lx-feedback" role="status">
              <span className="lx-fb-icon">{none ? <CloseCircleFilled /> : <CheckCircleFilled />}</span>
              <div>
                <strong>{verdict}</strong>
                {!all && result.answer && <p><span>{c.rightAnswer}</span> <span lang="fr"><Rich text={result.answer} /></span></p>}
                {result.warning && <p className="lx-fb-warn">{result.warning}</p>}
                {result.explain && <p className="lx-fb-explain"><Rich text={result.explain} /></p>}
                {over && step.learn && <p className="dr-learn"><b>{c.learn}</b> <Rich text={tx(step.learn, lang)} /></p>}
              </div>
            </div>
          ) : <div className="lx-pfoot-meta"><span className="lx-pfoot-kind">{c.exercise[step.kind]}</span></div>}
          <button ref={button} type="button" className={`lx-pbtn${tone}`} disabled={!result && (!ready || self)} onClick={() => (result ? advance() : check())}>
            <span>{result || self ? c.next : c.check}</span>{(result || self) && <ArrowRightOutlined aria-hidden />}
          </button>
        </div>
      </footer>
    </div>
  );
}
