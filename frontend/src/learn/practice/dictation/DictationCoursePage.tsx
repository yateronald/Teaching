// /learn/practice/dictation/<slug>/ and /fr/apprendre/pratique/dictee/<slug>/:
// Authentic French Dictation Studio supporting 4 pedagogical methods:
//  1. Classic story ('story'):         Full sheet or Guided blanks
//  2. Homophone duel ('homophones'):   Live inline sound-alike choice pills or Full sheet
//  3. Verbs & agreements ('conjugation'): Inline blanks with infinitive/lemma cues or Full sheet
//  4. Exam challenge ('exam'):         3-listen counter, live timer & no-hint exam mode toggle
// Always ONE coherent French text, ONE continuous studio audio (Claire · woman & Thomas · man),
// anti-clipboard protection, French accent bar, and instant /20 word-by-word correction.
import {
  useEffect, useMemo, useRef, useState,
  type ClipboardEvent, type DragEvent, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent,
} from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftOutlined, ArrowRightOutlined, BulbOutlined, CheckOutlined,
  ClockCircleOutlined, CustomerServiceOutlined, DeleteOutlined, EditOutlined,
  FormOutlined, ReloadOutlined, SafetyCertificateOutlined, SoundOutlined,
  SwapOutlined, UserOutlined,
} from '@ant-design/icons';
import { chime, prefetchRecording, speak, stop } from '../../audio';
import { itemTier } from '../../access';
import { imageUrl } from '../../categories';
import { absoluteMediaUrl } from '../../mediaUrl';
import { LearnShell, LevelChip } from '../../shell';
import { AboutDictation } from '../../account/ItemIntro';
import { useAccount } from '../../account/store';
import { LoginTrackReminder } from '../../account/LoginTrackReminder';
import { recordPracticeActivity } from '../../progress';
import { loc } from '../../../locale/core';
import { tx, type Lang } from '../../types';
import { trackLearning } from '../../../utils/siteAnalytics';
import { itemSeo } from '../itemSeo';
import { ScoreRing } from '../parts';
import { ListeningPlayer } from '../listening/ListeningPlayer';
import { DICTATIONS, dictationCoursePath, dictationPath } from './catalog';
import { useUnlockedPractice } from '../unlocked';
import { DICT_COPY } from './copy';
import {
  buildHint, countWords, evaluateGuided, evaluateSentence, formatGrade,
  gradeOutOf20, parseGrammarParts, parseGuidedSentence, parseHomophoneParts,
  saveDictationBest, type GuidedPart, type SentenceEvaluation,
} from './diff';
import {
  courseMethod, type DictationCourse, type DictationMode, type DictationVoice,
} from './types';
import { minutesText } from '../../minutes';
import '../practice.css';
import './dictation.css';

const ACCENTS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ô', 'ù', 'û', 'œ', '’', 'É', 'À'];
const RATES = [0.65, 0.75, 0.85, 1, 1.15];
const MAX_EXAM_LISTENS = 3;

function defaultModeFor(course: DictationCourse): DictationMode {
  const m = courseMethod(course);
  if (m === 'homophones' && course.homophones?.length) return 'duel';
  if (m === 'conjugation' && course.grammarCues?.length) return 'grammar';
  return 'full';
}

function fmtClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function DiffFlow({ evalResult }: { evalResult: SentenceEvaluation }) {
  return (
    <div className="dx-diff-tokens" lang="fr">
      {evalResult.tokens.map((tok, i) => {
        if (tok.status === 'ok') return <span key={i} className="dx-tok is-ok">{tok.expected}</span>;
        if (tok.status === 'accent') {
          return (
            <span key={i} className="dx-tok is-accent">
              <s>{tok.typed}</s> → <b>{tok.expected}</b>
            </span>
          );
        }
        if (tok.status === 'wrong') {
          return (
            <span key={i} className="dx-tok is-wrong">
              <s>{tok.typed}</s> → <b>{tok.expected}</b>
            </span>
          );
        }
        if (tok.status === 'missing') return <span key={i} className="dx-tok is-missing">+ {tok.expected}</span>;
        return <span key={i} className="dx-tok is-extra">{tok.typed}</span>;
      })}
    </div>
  );
}

function DictationCourseBody({ lang, course }: { lang: Lang; course: DictationCourse }) {
  const c = DICT_COPY[lang];
  const method = courseMethod(course);
  const nextCourse = useMemo(() => {
    const idx = DICTATIONS.findIndex(d => d.id === course.id);
    return idx >= 0 && idx + 1 < DICTATIONS.length ? DICTATIONS[idx + 1] : undefined;
  }, [course.id]);

  const targetWordCount = useMemo(() => countWords(course.text), [course.text]);
  const { user } = useAccount();

  const guidedParts = useMemo(
    () => parseGuidedSentence(course.text, course.blanks),
    [course.text, course.blanks],
  );
  const duelParts = useMemo(
    () => (course.homophones?.length ? parseHomophoneParts(course.text, course.homophones) : []),
    [course.text, course.homophones],
  );
  const grammarParts = useMemo(
    () => (course.grammarCues?.length ? parseGrammarParts(course.text, course.grammarCues) : []),
    [course.text, course.grammarCues],
  );

  // Available studio modes tailored to the course's pedagogical method.
  const availableModes = useMemo<DictationMode[]>(() => {
    if (method === 'homophones' && duelParts.length) return ['duel', 'full'];
    if (method === 'conjugation' && grammarParts.length) return ['grammar', 'full'];
    return ['full', 'guided'];
  }, [method, duelParts.length, grammarParts.length]);

  // Studio controls
  const [voice, setVoice] = useState<DictationVoice>('f');
  const [mode, setMode] = useState<DictationMode>(() => defaultModeFor(course));
  const [rate, setRate] = useState(method === 'exam' ? 1 : 0.85);
  const [showHint, setShowHint] = useState(false);
  const [pasteBlocked, setPasteBlocked] = useState(false);

  // Exam challenge mode state (3-listen limit + live timer + hint lock)
  const [examMode, setExamMode] = useState(method === 'exam');
  const [examListens, setExamListens] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const activeParts = useMemo<GuidedPart[]>(() => {
    if (mode === 'duel') return duelParts;
    if (mode === 'grammar') return grammarParts;
    return guidedParts;
  }, [mode, duelParts, grammarParts, guidedParts]);

  const totalSlots = useMemo(
    () => activeParts.filter(p => p.kind === 'blank').length,
    [activeParts],
  );

  // Writing state
  const [draft, setDraft] = useState('');
  const [slotValues, setSlotValues] = useState<string[]>(() => new Array<string>(totalSlots).fill(''));
  const [focusedSlot, setFocusedSlot] = useState(0);

  // Correction state
  const [checked, setChecked] = useState<{
    overall: SentenceEvaluation;
    grade: number;
    pct: number;
  } | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const blankRefs = useRef<(HTMLInputElement | null)[]>([]);
  const startedRef = useRef(false);
  const pasteTimerRef = useRef<number | null>(null);
  const examModeRef = useRef(examMode);
  const examListensRef = useRef(examListens);
  examModeRef.current = examMode;
  examListensRef.current = examListens;

  // Prefetch both voices so switching Claire <-> Thomas is instantaneous.
  useEffect(() => {
    prefetchRecording(course.text, 'f');
    prefetchRecording(course.text, 'm');
  }, [course.text]);

  useEffect(() => () => {
    stop();
    if (pasteTimerRef.current !== null) window.clearTimeout(pasteTimerRef.current);
  }, []);

  // Reset studio state cleanly when switching to a different dictation course.
  useEffect(() => {
    const nextMode = defaultModeFor(course);
    const isExam = courseMethod(course) === 'exam';
    setMode(nextMode);
    setRate(isExam ? 1 : 0.85);
    setExamMode(isExam);
    setExamListens(0);
    setElapsedSec(0);
    setTimerRunning(false);
    setDraft('');
    setChecked(null);
    setShowHint(false);
    startedRef.current = false;
  }, [course]);

  // Reset slot input values when course or active slot mode changes.
  useEffect(() => {
    setSlotValues(new Array<string>(totalSlots).fill(''));
    setFocusedSlot(0);
  }, [course.id, mode, totalSlots]);

  // Live exam elapsed timer (ticks once started until corrected).
  useEffect(() => {
    if (!examMode || !timerRunning || checked) return undefined;
    const id = window.setInterval(() => setElapsedSec(s => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [examMode, timerRunning, checked]);

  // Enforce authentic 3-listen exam protocol on the shared <audio> element.
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return undefined;
    const onPlay = () => {
      if (examModeRef.current) {
        setTimerRunning(true);
        if (examListensRef.current >= MAX_EXAM_LISTENS) {
          a.pause();
          a.currentTime = 0;
        }
      }
    };
    const onEnded = () => {
      if (examModeRef.current) {
        setExamListens(n => Math.min(MAX_EXAM_LISTENS, n + 1));
      }
    };
    a.addEventListener('play', onPlay);
    a.addEventListener('ended', onEnded);
    return () => {
      a.removeEventListener('play', onPlay);
      a.removeEventListener('ended', onEnded);
    };
  }, [course.id, voice]);

  // Hands-on-keyboard shortcuts: Alt+P toggles Play/Pause, Alt+ArrowLeft rewinds 5 s.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      const a = audioRef.current;
      if (!a) return;
      const k = e.key.toLowerCase();
      if (k === 'p') {
        e.preventDefault();
        if (examModeRef.current && examListensRef.current >= MAX_EXAM_LISTENS) return;
        if (a.paused) a.play().catch(() => {});
        else a.pause();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        a.currentTime = Math.max(0, a.currentTime - 5);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const markStarted = () => {
    if (examMode && !timerRunning) setTimerRunning(true);
    if (startedRef.current) return;
    startedRef.current = true;
    trackLearning({ kind: 'lesson', action: 'start', course: 'practice-dictation', item: course.id, title: 'Dictation', itemTitle: course.title });
  };

  const notifyNoPaste = () => {
    setPasteBlocked(true);
    if (pasteTimerRef.current !== null) window.clearTimeout(pasteTimerRef.current);
    pasteTimerRef.current = window.setTimeout(() => setPasteBlocked(false), 3200);
  };

  const blockClipboard = (e: ClipboardEvent | DragEvent | MouseEvent) => {
    e.preventDefault();
    notifyNoPaste();
  };

  const blockClipboardKey = (e: ReactKeyboardEvent) => {
    const k = e.key.toLowerCase();
    if (((e.ctrlKey || e.metaKey) && (k === 'v' || k === 'c' || k === 'x')) || (e.shiftKey && e.key === 'Insert')) {
      e.preventDefault();
      notifyNoPaste();
    }
  };

  const blockPasteBeforeInput = (e: FormEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const inputType = (e.nativeEvent as InputEvent).inputType;
    if (inputType === 'insertFromPaste' || inputType === 'insertFromDrop' || inputType === 'insertFromPasteAsQuotation') {
      e.preventDefault();
      notifyNoPaste();
    }
  };

  const antiClipboardProps = {
    onPaste: blockClipboard,
    onCopy: blockClipboard,
    onCut: blockClipboard,
    onDrop: blockClipboard,
    onContextMenu: blockClipboard,
    onKeyDown: blockClipboardKey,
    onBeforeInput: blockPasteBeforeInput,
  };

  const changeVoice = (next: DictationVoice) => {
    if (next === voice) return;
    audioRef.current?.pause();
    stop();
    setVoice(next);
  };

  const changeMode = (next: DictationMode) => {
    if (next === mode) return;
    setMode(next);
    setChecked(null);
    if (next !== 'full') setExamMode(false);
  };

  const toggleExamMode = (nextExam: boolean) => {
    setExamMode(nextExam);
    if (nextExam) {
      setMode('full');
      setShowHint(false);
      setExamListens(0);
      setElapsedSec(0);
      setTimerRunning(false);
    }
  };

  const insertAccent = (ch: string) => {
    if (checked || mode === 'duel') return;
    if (mode === 'full') {
      const el = textareaRef.current;
      if (!el) { setDraft(d => d + ch); return; }
      const start = el.selectionStart ?? draft.length;
      const end = el.selectionEnd ?? draft.length;
      const next = draft.slice(0, start) + ch + draft.slice(end);
      setDraft(next);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start + ch.length, start + ch.length);
      });
    } else {
      const idx = Math.min(focusedSlot, Math.max(0, totalSlots - 1));
      const el = blankRefs.current[idx];
      const cur = slotValues[idx] ?? '';
      const start = el?.selectionStart ?? cur.length;
      const end = el?.selectionEnd ?? cur.length;
      const updated = cur.slice(0, start) + ch + cur.slice(end);
      setSlotValues(arr => arr.map((v, k) => (k === idx ? updated : v)));
      requestAnimationFrame(() => {
        el?.focus();
        el?.setSelectionRange(start + ch.length, start + ch.length);
      });
    }
  };

  const typedWordCount = useMemo(() => countWords(draft), [draft]);
  const filledSlotsCount = useMemo(
    () => slotValues.filter(v => v.trim().length > 0).length,
    [slotValues],
  );
  const canCheck = mode === 'full' ? typedWordCount > 0 : filledSlotsCount > 0;
  const examLocked = examMode && examListens >= MAX_EXAM_LISTENS;

  const handleCorrect = () => {
    if (!canCheck) return;
    audioRef.current?.pause();
    stop();
    markStarted();
    setTimerRunning(false);

    const overall = mode === 'full'
      ? evaluateSentence(draft, course.text)
      : evaluateGuided(slotValues, activeParts);

    const grade = gradeOutOf20(overall.points, overall.totalWords);
    const pct = overall.totalWords > 0 ? Math.round((overall.points / overall.totalWords) * 100) : 0;
    saveDictationBest(course.id, grade, pct, mode);
    const xp = grade >= 16 ? 25 : grade >= 10 ? 20 : 10;
    recordPracticeActivity(
      {
        id: course.id,
        kind: 'dictation',
        title: course.title,
        subtitle: `${course.level} · ${grade}/20`,
        path: dictationCoursePath(course, lang),
        score: grade,
        maxScore: 20,
        pct,
        xp,
      },
      xp,
      {
        path: dictationCoursePath(course, lang),
        title: course.title,
        course: lang === 'fr' ? 'Dictées' : 'Dictation',
        at: Date.now(),
      },
    );
    trackLearning({ kind: 'lesson', action: 'finish', course: 'practice-dictation', item: course.id, score: pct / 100, passed: pct >= 70, title: 'Dictation', itemTitle: course.title });
    chime(grade >= 16 ? 'done' : grade >= 10 ? 'right' : 'wrong');
    setChecked({ overall, grade, pct });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetAll = (opts?: { nextVoice?: DictationVoice; nextMode?: DictationMode }) => {
    audioRef.current?.pause();
    stop();
    if (opts?.nextVoice) setVoice(opts.nextVoice);
    if (opts?.nextMode) setMode(opts.nextMode);
    setDraft('');
    setSlotValues(new Array<string>(totalSlots).fill(''));
    setChecked(null);
    setShowHint(false);
    setExamListens(0);
    setElapsedSec(0);
    setTimerRunning(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    requestAnimationFrame(() => textareaRef.current?.focus({ preventScroll: true }));
  };

  const sheetHeading =
    mode === 'duel' ? c.duelSheetLabel
      : mode === 'grammar' ? c.grammarSheetLabel
        : c.sheetLabel;

  const modeIcon = (m: DictationMode) => {
    if (m === 'duel') return <SwapOutlined aria-hidden />;
    if (m === 'grammar') return <FormOutlined aria-hidden />;
    if (m === 'guided') return <BulbOutlined aria-hidden />;
    return <EditOutlined aria-hidden />;
  };

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: dictationCoursePath(course, 'en'), fr: dictationCoursePath(course, 'fr') }}
      seo={{
        ...itemSeo(`dictation:${course.id}`, lang)!,
        path: dictationCoursePath(course, lang),
        image: absoluteMediaUrl(imageUrl(course.image)),
      }}
    >
      {/* ── Compact Sticky Studio Bar ── */}
      <div className="dx-studio-bar">
        <div className="lp-wrap dx-studio-bar-in">
          <div className="dx-studio-left">
            <Link to={dictationPath(lang)} className="dx-back">
              <ArrowLeftOutlined aria-hidden /> {c.back}
            </Link>
            <LevelChip level={course.level} size="sm" />
            <h1 className="dx-studio-h1">{course.title}</h1>
          </div>

          <div className="dx-studio-controls">
            <div className="dx-voice-switch" role="group" aria-label={c.chooseVoice}>
              {(['f', 'm'] as DictationVoice[]).map(v => (
                <button
                  key={v}
                  type="button"
                  className={voice === v ? 'is-on' : ''}
                  aria-pressed={voice === v}
                  onMouseDown={e => e.preventDefault()}
                  onClick={() => changeVoice(v)}
                >
                  <UserOutlined aria-hidden /> {c.voiceName[v]}
                </button>
              ))}
            </div>

            <div className="dx-mode-pills" role="group" aria-label={c.chooseMode}>
              {availableModes.map(m => (
                <button
                  key={m}
                  type="button"
                  className={mode === m ? 'is-on' : ''}
                  aria-pressed={mode === m}
                  onClick={() => changeMode(m)}
                >
                  {modeIcon(m)}
                  {c.modeLabel[m]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Focused Single-Column Dictation Desk ── */}
      <div className="dx-desk-stage">
        <div className="lp-wrap dx-desk-wrap">
          <div className="dx-desk-meta">
            <span className="dx-desk-theme">
              <span className={`dx-method-chip is-${method}`}>{c.methodLabel[method]}</span>
              {tx(course.theme, lang)} · {c.words(targetWordCount)} · {minutesText(course.minutes, lang)}
            </span>
            <ul className="dx-focus-inline">
              {course.focus.map(f => <li key={tx(f, lang)}>{tx(f, lang)}</li>)}
            </ul>
          </div>

          {/* ── Single Unified Audio Console (One coherent audio, 2 voices, 5 speeds) ── */}
          <section className={`dx-console${examLocked ? ' is-exam-locked' : ''}`} aria-label={c.audioTrackLabel}>
            <div className="dx-console-flag" aria-hidden><i /><i /><i /></div>
            <div className="dx-console-head">
              <span className="dx-console-k">
                <CustomerServiceOutlined aria-hidden /> {c.audioTrackLabel} · {c.voiceName[voice]}
              </span>

              <div className="dx-console-right">
                {method === 'exam' && (
                  <div className="dx-exam-bar">
                    {examMode && (
                      <>
                        <span className={`dx-exam-stat${examLocked ? ' is-done' : ''}`}>
                          <SafetyCertificateOutlined aria-hidden /> {c.examListens(examListens, MAX_EXAM_LISTENS)}
                        </span>
                        <span className="dx-exam-stat">
                          <ClockCircleOutlined aria-hidden /> {fmtClock(elapsedSec)}
                        </span>
                      </>
                    )}
                    <button
                      type="button"
                      className={`dx-exam-toggle${examMode ? ' is-on' : ''}`}
                      aria-pressed={examMode}
                      onMouseDown={e => e.preventDefault()}
                      onClick={() => toggleExamMode(!examMode)}
                    >
                      {examMode ? c.examModeOn : c.examModeFree}
                    </button>
                  </div>
                )}

                <div className="dx-speed-pills" role="group" aria-label={c.speedLabel}>
                  {RATES.map(r => (
                    <button
                      key={r}
                      type="button"
                      className={rate === r ? 'is-on' : ''}
                      aria-pressed={rate === r}
                      onMouseDown={e => e.preventDefault()}
                      onClick={() => setRate(r)}
                    >
                      {String(r).replace('.', lang === 'fr' ? ',' : '.')}×
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <ListeningPlayer
              text={course.text}
              voice={voice}
              rate={rate}
              lang={lang}
              audio={audioRef}
              onHeard={markStarted}
            />

            {examLocked && !checked && (
              <p className="dx-exam-lock-msg" role="status">
                {c.examLimitReached}
              </p>
            )}
          </section>

          {/* ════════ LIVE WRITING PAPER (Immediately Below the Audio) ════════ */}
          {!checked ? (
            <section className="dx-paper" aria-label={sheetHeading}>
              <div className="dx-paper-head">
                <span className="dx-paper-title">
                  {modeIcon(mode)} {sheetHeading}
                </span>
                <div className="dx-paper-tools">
                  <span className="dx-word-count">
                    {mode === 'full'
                      ? c.wordProgress(typedWordCount, targetWordCount)
                      : mode === 'duel'
                        ? c.duelProgress(filledSlotsCount, totalSlots)
                        : c.blanksProgress(filledSlotsCount, totalSlots)}
                  </span>
                  {mode === 'full' && !examMode && (
                    <button
                      type="button"
                      className={`dx-hint-btn${showHint ? ' is-on' : ''}`}
                      aria-pressed={showHint}
                      onMouseDown={e => e.preventDefault()}
                      onClick={() => setShowHint(h => !h)}
                    >
                      <BulbOutlined aria-hidden /> {showHint ? c.hintHide : c.hintShow}
                    </button>
                  )}
                  {mode === 'full' && examMode && (
                    <span className="dx-exam-hint-lock">{c.examHintLocked}</span>
                  )}
                </div>
              </div>

              {showHint && mode === 'full' && !examMode && (
                <div className="dx-hint-box">
                  <small>{c.hintTitle}</small>
                  <code lang="fr">{buildHint(course.text)}</code>
                </div>
              )}

              {mode === 'full' ? (
                <textarea
                  ref={textareaRef}
                  className="dx-sheet-textarea"
                  lang="fr"
                  rows={7}
                  value={draft}
                  onChange={e => { markStarted(); setDraft(e.target.value); }}
                  placeholder={c.sheetPlaceholder}
                  aria-label={c.sheetLabel}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  {...antiClipboardProps}
                />
              ) : mode === 'duel' ? (
                <div className="dx-guided-paragraph dx-duel-paragraph" lang="fr">
                  {activeParts.map((part, pi) =>
                    part.kind === 'text' ? (
                      <span key={pi}>{part.value}</span>
                    ) : (
                      <span key={pi} className="dx-duel-group" role="group" aria-label={`${c.duelSheetLabel} (${part.index + 1})`}>
                        {(part.options ?? [part.answer]).map(opt => {
                          const picked = slotValues[part.index] === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              className={`dx-duel-opt${picked ? ' is-picked' : ''}`}
                              aria-pressed={picked}
                              onClick={() => {
                                markStarted();
                                setSlotValues(arr => arr.map((v, k) => (k === part.index ? opt : v)));
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </span>
                    ),
                  )}
                </div>
              ) : (
                <div className="dx-guided-paragraph" lang="fr">
                  {activeParts.map((part, pi) =>
                    part.kind === 'text' ? (
                      <span key={pi}>{part.value}</span>
                    ) : (
                      <span key={pi} className="dx-slot-wrap">
                        <input
                          ref={el => { blankRefs.current[part.index] = el; }}
                          type="text"
                          className="dx-blank-input"
                          style={{ width: `${Math.max(7, part.answer.length + 3)}ch` }}
                          value={slotValues[part.index] ?? ''}
                          onFocus={() => setFocusedSlot(part.index)}
                          onChange={e => {
                            markStarted();
                            const val = e.target.value;
                            setSlotValues(arr => arr.map((v, k) => (k === part.index ? val : v)));
                          }}
                          aria-label={part.cue ? `${part.cue} (${part.index + 1})` : `${c.sheetLabel} (${part.index + 1})`}
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize="off"
                          spellCheck={false}
                          {...antiClipboardProps}
                        />
                        {part.cue && <span className="dx-cue-tag">{part.cue}</span>}
                      </span>
                    ),
                  )}
                </div>
              )}

              {pasteBlocked && (
                <p className="dx-paste-notice" role="status" aria-live="polite">
                  {c.noPasteNotice}
                </p>
              )}

              {/* Built-in French Accent Bar (shown for typing modes) + Submit Row */}
              <div className="dx-paper-foot">
                {mode !== 'duel' && (
                  <div className="dx-accents" role="group" aria-label={c.accentsLabel}>
                    {ACCENTS.map(ch => (
                      <button
                        key={ch}
                        type="button"
                        onMouseDown={e => e.preventDefault()}
                        onClick={() => insertAccent(ch)}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                )}

                <div className="dx-paper-actions">
                  <span className="dx-shortcut-note">{c.shortcutHint}</span>
                  <div className="dx-paper-btns">
                    {canCheck && (
                      <button
                        type="button"
                        className="lp-btn lp-btn-ghost lp-btn-sm"
                        onClick={() => { setDraft(''); setSlotValues(new Array<string>(totalSlots).fill('')); }}
                      >
                        <DeleteOutlined /> {c.clearBtn}
                      </button>
                    )}
                    <button
                      type="button"
                      className="lp-btn lp-btn-primary"
                      disabled={!canCheck}
                      onClick={handleCorrect}
                    >
                      <CheckOutlined /> {c.checkAllBtn}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          ) : (
            /* ════════ INSTANT /20 CORRECTION SHEET ════════ */
            <div className="dx-report-stack">
              <section className="dx-score-card" aria-label={c.summaryEyebrow}>
                <ScoreRing value={checked.grade / 20} label={`${formatGrade(checked.grade, lang)}/20`} />
                <div className="dx-score-copy">
                  <p className="lp-eyebrow">
                    {c.summaryEyebrow} · {checked.pct}% · {c.modeLabel[mode]}
                    {examMode ? ` · ${fmtClock(elapsedSec)}` : ''}
                  </p>
                  <h2>{c.verdict(checked.grade)}</h2>

                  <dl className="dx-kpis">
                    <div className="is-ok"><dt>{checked.overall.exactCount}</dt><dd>{c.stats.ok}</dd></div>
                    <div className="is-accent"><dt>{checked.overall.accentCount}</dt><dd>{c.stats.accent}</dd></div>
                    <div className="is-wrong"><dt>{checked.overall.wrongCount}</dt><dd>{c.stats.wrong}</dd></div>
                    <div className="is-missing"><dt>{checked.overall.missingCount}</dt><dd>{c.stats.missing}</dd></div>
                  </dl>

                  <div className="dx-summary-actions">
                    {nextCourse && (
                      <Link to={dictationCoursePath(nextCourse, lang)} className="lp-btn lp-btn-primary lp-btn-sm">
                        {c.nextDictation} <ArrowRightOutlined />
                      </Link>
                    )}
                    <button type="button" className={`lp-btn ${nextCourse ? 'lp-btn-ghost' : 'lp-btn-primary'} lp-btn-sm`} onClick={() => setChecked(null)}>
                      <EditOutlined /> {c.editAgainBtn}
                    </button>
                    <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => resetAll()}>
                      <ReloadOutlined /> {c.retrySame}
                    </button>
                    <button
                      type="button"
                      className="lp-btn lp-btn-ghost lp-btn-sm"
                      onClick={() => resetAll({ nextVoice: voice === 'f' ? 'm' : 'f' })}
                    >
                      <UserOutlined /> {c.retryOtherVoice(voice)}
                    </button>
                    {mode !== 'full' && (
                      <button
                        type="button"
                        className="lp-btn lp-btn-ghost lp-btn-sm"
                        onClick={() => resetAll({ nextMode: 'full' })}
                      >
                        {c.retryFullMode}
                      </button>
                    )}
                  </div>
                  <LoginTrackReminder lang={lang} context="practice" variant="compact" />
                </div>
              </section>

              {/* Full Word-by-Word Annotated Sheet */}
              <section className="dx-paper dx-paper-graded" aria-labelledby="dx-diff-title">
                <div className="dx-paper-head">
                  <h2 id="dx-diff-title" className="dx-paper-title">{c.yourCorrectionTitle}</h2>
                  <ul className="dx-legend">
                    <li><i className="is-ok" />{c.legend.ok}</li>
                    <li><i className="is-accent" />{c.legend.accent}</li>
                    <li><i className="is-wrong" />{c.legend.wrong}</li>
                    <li><i className="is-missing" />{c.legend.missing}</li>
                  </ul>
                </div>
                <div className="dx-graded-flow">
                  <DiffFlow evalResult={checked.overall} />
                </div>
              </section>

              {/* Official Text + Spelling Traps + Rules Split */}
              <div className="dx-summary-grid">
                <section className="dx-transcript-card" aria-labelledby="dx-ref-title">
                  <h2 id="dx-ref-title">{c.referenceTitle}</h2>
                  <p className="dx-transcript-sub">{c.referenceSub}</p>
                  <div className="dx-ref-passage">
                    <p className="dx-ref-fr" lang="fr">{course.text}</p>
                    <p className="dx-ref-en">{loc(course.translation)}</p>
                  </div>

                  {course.traps.length > 0 && (
                    <div className="dx-ref-traps">
                      <h3>{c.trapsTitle}</h3>
                      <ul className="dx-tr-traps">
                        {course.traps.map(tr => (
                          <li key={tr.word}><b lang="fr">{tr.word}</b> {tx(tr.note, lang)}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>

                <aside className="dx-rules-card" aria-labelledby="dx-rules-title">
                  <h2 id="dx-rules-title">{c.rulesTitle}</h2>
                  <ul className="dx-rules-list">
                    {course.rules.map(r => (
                      <li key={tx(r.title, lang)}>
                        <strong>{tx(r.title, lang)}</strong>
                        <p>{tx(r.body, lang)}</p>
                        <div className="dx-rule-exs">
                          {r.examples.map(ex => (
                            <button
                              key={ex.fr}
                              type="button"
                              className="dx-rule-ex"
                              title={tx(ex.note, lang)}
                              onClick={() => { audioRef.current?.pause(); speak(ex.fr, { voice }); }}
                            >
                              <SoundOutlined aria-hidden /> <span lang="fr">{ex.fr}</span>
                            </button>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </div>
          )}
        </div>
      </div>
      {!user && itemTier(`dictation:${course.id}`) === 'visitor' && <AboutDictation id={course.id} title={course.title} rules={course.rules.map(r => r.title)} lang={lang} />}
    </LearnShell>
  );
}

export default function DictationCoursePage({ lang, course: stub }: { lang: Lang; course: DictationCourse }) {
  const needsUnlock = Boolean(stub.locked) || !stub.text;
  const { data: unlocked } = useUnlockedPractice('dictation', stub.id, stub, needsUnlock);
  const course = unlocked && !unlocked.locked && unlocked.text ? unlocked : null;
  if (course) return <DictationCourseBody key={course.id} lang={lang} course={course} />;
  return (
    <LearnShell
      lang={lang}
      alternates={{ en: dictationCoursePath(stub, 'en'), fr: dictationCoursePath(stub, 'fr') }}
      seo={{
        ...itemSeo(`dictation:${stub.id}`, lang)!,
        path: dictationCoursePath(stub, lang),
      }}
    >
      <div className="dx-page"><div className="lp-wrap"><div className="lx-loading" role="status" /></div></div>
    </LearnShell>
  );
}
