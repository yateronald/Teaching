import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Button, Drawer, Image, Modal, Segmented, Skeleton, message } from 'antd';
import {
  AppstoreOutlined, CheckCircleFilled, ClockCircleOutlined, CloseCircleFilled, ExpandOutlined,
  FileSearchOutlined, FlagFilled, FlagOutlined, LeftOutlined, LoadingOutlined, MinusCircleFilled,
  ReloadOutlined, RightOutlined, SendOutlined, SoundOutlined, TrophyOutlined, WarningOutlined,
  ZoomInOutlined, ZoomOutOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { useTr } from '../../utils/useTr';
import useResponsive from '../../hooks/useResponsive';
import useExamGuard from '../../hooks/useExamGuard';
import { NCLC_MIN_SCORE } from '../Candidate/candidateModel';
import ExamFrame, { useExamRoot } from '../ExamSim/ExamFrame';
import CoAudioPlayer from '../ExamSim/CoAudioPlayer';
import { useCoMedia } from '../ExamSim/coMediaEngine';
import { ExamFilesContext } from '../ExamSim/examFiles';
import { clock } from '../ExamSim/examModel';
import './COQuizTaking.css';

/* ══════════════════════════════════════════
   TCF — Compréhension orale, the listening exam room.
   Built on ExamFrame (`skill="co"`): full-viewport workstation with
   2-stage priority audio preloading, custom branded CoAudioPlayer,
   docked bottom rail, flagged review map, and expandable audio results.
══════════════════════════════════════════ */

interface Question {
  id: number;
  question_order: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  cefr_level: string;
  points: number | string;
  has_audio: boolean;
  has_image: boolean;
}
interface BestAttempt {
  score_percentage: number;
  cefr_level: string;
  earned_points: number | string;
  total_points: number | string;
  nclc?: number | null;
}
interface SeriesInfo {
  id: number;
  name: string;
  description?: string | null;
  duration_minutes: number;
  total_questions: number;
  total_points: number | string;
  questions: Question[];
  best_attempt: BestAttempt | null;
  attempt_count: number;
  max_attempts: number;
  intro_audio_kdrive_file_id?: number | null;
}
interface GradedAnswer {
  question_id: number;
  selected_answer: string | null;
  correct_answer: string;
  is_correct: boolean;
  points: number;
  cefr_level: string;
}
interface LevelStat {
  level: string;
  questions: number;
  correct: number;
  points: number;
  max_points: number;
}
interface NextStep {
  cefr: { level: string; points: number; missing: number } | null;
  nclc: { nclc: number; points: number; missing: number } | null;
}
interface SubmitResult {
  attempt_id: number;
  correct_count: number;
  total_questions: number;
  earned_points: number;
  total_points: number;
  score_percentage: number;
  cefr_level: string;
  nclc?: number | null;
  next?: NextStep;
  levels?: LevelStat[];
  time_spent_seconds: number;
  answers: GradedAnswer[];
  is_auto_submitted: boolean;
  /** Handed in after the time: the server graded the answers saved in time. */
  late?: boolean;
}
interface Props {
  seriesId: number;
  onBack: () => void;
}
type Phase = 'loading' | 'brief' | 'exam' | 'review' | 'submitting' | 'results' | 'error';
type OptionKey = 'A' | 'B' | 'C' | 'D';
type MapFilter = 'all' | 'todo' | 'flagged';

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];
const CO_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LEVEL_NAME: Record<string, { en: string; fr: string }> = {
  A1: { en: 'Breakthrough', fr: 'Découverte' },
  A2: { en: 'Waystage', fr: 'Survie' },
  B1: { en: 'Threshold', fr: 'Seuil' },
  B2: { en: 'Vantage', fr: 'Avancé' },
  C1: { en: 'Operational', fr: 'Autonome' },
  C2: { en: 'Mastery', fr: 'Maîtrise' },
};
const CEFR_MIN_CO: { level: string; min: number }[] = [
  { level: 'C2', min: 600 },
  { level: 'C1', min: 500 },
  { level: 'B2', min: 400 },
  { level: 'B1', min: 300 },
  { level: 'A2', min: 200 },
  { level: 'A1', min: 0 },
];

const optionText = (q: Question, k: OptionKey) => ({ A: q.option_a, B: q.option_b, C: q.option_c, D: q.option_d }[k]);
const toneOfLevel = (level?: string | null) =>
  !level ? 'is-none' : ['A1', 'A2'].includes(level) ? 'is-low' : level === 'B1' ? 'is-mid' : level === 'B2' ? 'is-good' : 'is-top';
const minutesOf = (s: number) => Math.max(1, Math.round(s / 60));

function nclcForCo(points: number): number | null {
  const cutoffs = NCLC_MIN_SCORE.co;
  let reached: number | null = null;
  for (let band = 4; band <= 10; band++) {
    if (points >= (cutoffs[band] ?? Infinity)) reached = band;
  }
  return reached;
}

function nextStepsForCo(points: number): NextStep {
  const curCefrIdx = CEFR_MIN_CO.findIndex(c => points >= c.min);
  const nextCefrEntry = curCefrIdx > 0 ? CEFR_MIN_CO[curCefrIdx - 1] : null;
  const curNclc = nclcForCo(points);
  const targetNclc = curNclc == null ? 4 : curNclc < 10 ? curNclc + 1 : null;
  const targetNclcPts = targetNclc != null ? NCLC_MIN_SCORE.co[targetNclc] : null;
  return {
    cefr: nextCefrEntry ? { level: nextCefrEntry.level, points: nextCefrEntry.min, missing: Math.max(0, Math.round(nextCefrEntry.min - points)) } : null,
    nclc: targetNclc != null && targetNclcPts != null ? { nclc: targetNclc, points: targetNclcPts, missing: Math.max(0, Math.round(targetNclcPts - points)) } : null,
  };
}

function levelsForCo(graded: GradedAnswer[], byId: Map<number, Question>): LevelStat[] {
  return CO_LEVELS.map(level => {
    const items = graded.filter(a => (a.cefr_level || byId.get(a.question_id)?.cefr_level) === level);
    const right = items.filter(a => a.is_correct);
    return {
      level,
      questions: items.length,
      correct: right.length,
      points: right.reduce((sum, a) => sum + Number(a.points || 0), 0),
      max_points: items.reduce((sum, a) => sum + Number(a.points || 0), 0),
    };
  }).filter(l => l.questions > 0);
}

function isPlaceholderOptions(q: Question): boolean {
  const vals = [q.option_a, q.option_b, q.option_c, q.option_d];
  return vals.every((opt, i) => {
    const clean = (opt || '').trim().toUpperCase();
    const k = OPTION_KEYS[i];
    return !clean || clean === k || clean === `PROPOSITION ${k}` || clean === `OPTION ${k}`;
  });
}

function parseSeriesLead(raw: string | null | undefined, tr: (en: string, fr: string) => string) {
  const fallback = tr(
    'Listen closely to each recording and select the best answer from four options. Recordings gradually progress from short everyday situations (A1) to complex interviews and broadcasts (C2).',
    'Écoutez attentivement chaque enregistrement et choisissez la bonne réponse parmi quatre propositions. Le niveau progresse de A1 à C2.',
  );
  const text = (raw || '').trim();
  if (!text) return { badge: null as string | null, body: fallback };
  const cleaned = text.replace(/bien lire chaque document avant de répondre/gi, 'bien écouter chaque enregistrement avant de répondre');
  const tipMatch = cleaned.match(/^Conseil stratégique\s*:?\s*(.*)$/is);
  if (tipMatch) {
    return {
      badge: tr('Strategy tip', 'Conseil stratégique'),
      body: tipMatch[1]?.trim() || fallback,
    };
  }
  return { badge: null as string | null, body: cleaned };
}

/* ── Visual picture card with zoom & fullscreen preview ── */
const VisualCard: React.FC<{
  q: Question;
  totalQuestions: number;
  url?: string;
  failed?: boolean;
  onRetry: () => void;
  compact?: boolean;
}> = ({ q, totalQuestions, url, failed, onRetry, compact }) => {
  const { tr } = useTr();
  const examRoot = useExamRoot();
  const [zoom, setZoom] = useState(1);
  const [full, setFull] = useState(false);

  useEffect(() => { setZoom(1); }, [q.id]);
  if (!q.has_image) return null;

  return (
    <section className={`co-visual${compact ? ' is-compact' : ''}`} aria-label={tr(`Image for question ${q.question_order}`, `Image de la question ${q.question_order}`)}>
      <header className="co-visual-bar">
        <span className="co-visual-title">
          <FileSearchOutlined />
          <span>{tr('Visual', 'Illustration')} {q.question_order}</span>
          <em> / {totalQuestions}</em>
        </span>
        {url && (
          <span className="co-visual-tools">
            <Button size="small" type="text" icon={<ZoomOutOutlined />} disabled={zoom <= 1} onClick={() => setZoom(z => Math.max(1, z - 0.25))} aria-label={tr('Zoom out', 'Réduire')} />
            <button type="button" className="co-visual-zoom" onClick={() => setZoom(1)} aria-label={tr('Reset zoom', 'Réinitialiser le zoom')}>
              {Math.round(zoom * 100)}%
            </button>
            <Button size="small" type="text" icon={<ZoomInOutlined />} disabled={zoom >= 2.25} onClick={() => setZoom(z => Math.min(2.25, z + 0.25))} aria-label={tr('Zoom in', 'Agrandir')} />
            <Button size="small" type="text" icon={<ExpandOutlined />} onClick={() => setFull(true)} aria-label={tr('Full screen', 'Plein écran')} />
          </span>
        )}
      </header>
      <div className="co-visual-view">
        {url ? (
          <img
            src={url}
            alt={tr(`Illustration for question ${q.question_order}`, `Illustration de la question ${q.question_order}`)}
            draggable={false}
            style={zoom > 1 ? { width: `${zoom * 100}%`, maxWidth: 'none', flexShrink: 0 } : undefined}
            onClick={() => setFull(true)}
            onContextMenu={e => e.preventDefault()}
          />
        ) : failed ? (
          <div className="co-visual-state is-error" role="alert">
            <WarningOutlined />
            <span>{tr('The image could not be loaded.', 'L’image n’a pas pu être chargée.')}</span>
            <Button size="small" icon={<ReloadOutlined />} onClick={onRetry}>{tr('Try again', 'Réessayer')}</Button>
          </div>
        ) : (
          <div className="co-visual-state">
            <LoadingOutlined />
            <span>{tr('Loading image…', 'Chargement de l’image…')}</span>
          </div>
        )}
      </div>
      {url && (
        <Image
          src={url}
          style={{ display: 'none' }}
          preview={{
            visible: full,
            onVisibleChange: setFull,
            src: url,
            getContainer: () => examRoot || document.body,
          }}
        />
      )}
    </section>
  );
};

/* ── Question Map (Drawer & Review screen) ── */
const QuestionNavigator: React.FC<{
  questions: Question[];
  answers: Record<number, OptionKey>;
  flags: Set<number>;
  cur: number;
  onGo: (i: number) => void;
  filter: MapFilter;
}> = ({ questions, answers, flags, cur, onGo, filter }) => {
  const { tr, lang } = useTr();
  const indexed = questions.map((q, idx) => ({ q, idx }));
  const filtered = filter === 'todo'
    ? indexed.filter(x => !answers[x.q.id])
    : filter === 'flagged'
      ? indexed.filter(x => flags.has(x.q.id))
      : indexed;

  if (!filtered.length) {
    return (
      <p className="co-map-empty">
        {filter === 'todo'
          ? tr('All questions have been answered.', 'Toutes les questions ont une réponse.')
          : tr('No flagged questions yet.', 'Aucune question marquée à relire.')}
      </p>
    );
  }

  return (
    <div className="co-nav">
      {CO_LEVELS.map(level => {
        const items = filtered.filter(x => x.q.cefr_level === level);
        if (!items.length) return null;
        const doneInBand = items.filter(x => answers[x.q.id]).length;
        return (
          <section key={level} className="co-nav-group">
            <header className="co-nav-band">
              <span className={`co-nav-level ${toneOfLevel(level)}`}>
                <b>{level}</b>
                <em>{LEVEL_NAME[level][lang]}</em>
              </span>
              <span className="co-nav-ratio">{doneInBand}/{items.length}</span>
            </header>
            <div className="co-nav-cells">
              {items.map(({ q, idx }) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onGo(idx)}
                  aria-current={idx === cur ? 'step' : undefined}
                  aria-label={tr(`Question ${q.question_order}`, `Question ${q.question_order}`)}
                  className={`co-cell${answers[q.id] ? ' is-answered' : ''}${flags.has(q.id) ? ' is-flagged' : ''}${idx === cur ? ' is-current' : ''}`}
                >
                  {q.question_order}
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

/* ══════════════════════════════════════════
   MAIN EXAM COMPONENT
══════════════════════════════════════════ */
const COQuizTaking: React.FC<Props> = ({ seriesId, onBack }) => {
  const { apiCall, token } = useAuth();
  const { tr } = useTr();
  const r = useResponsive();
  const isNarrow = r.width < 1024;
  const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
  const hostedFiles = useContext(ExamFilesContext);

  const [msg, msgHolder] = message.useMessage();
  useExamGuard(true, t => msg.warning({ content: t, key: 'exam-guard' }));

  const [phase, setPhase] = useState<Phase>('loading');
  const [loadError, setLoadError] = useState('');
  const [series, setSeries] = useState<SeriesInfo | null>(null);
  const [attemptId, setAttemptId] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, OptionKey>>({});
  const [flags, setFlags] = useState<Set<number>>(() => new Set());
  const [cur, setCur] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [starting, setStarting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [navOpen, setNavOpen] = useState(false);
  const [navFilter, setNavFilter] = useState<MapFilter>('all');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [expandedCorrIdx, setExpandedCorrIdx] = useState<number>(-1);

  const timerRef = useRef<number | null>(null);
  const autoRef = useRef(false);
  const submitRef = useRef<(auto: boolean) => void>(() => {});
  /** When the time ends, on this device's clock but set from the server's count of the seconds left. */
  const deadlineRef = useRef(0);
  const saveRef = useRef<() => void>(() => {});
  const railBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const questions = useMemo(() => series?.questions ?? [], [series]);
  const focusIndex = phase === 'exam' ? cur : phase === 'results' ? expandedCorrIdx : -1;
  const media = useCoMedia({
    seriesId,
    introFileId: series?.intro_audio_kdrive_file_id,
    questions,
    active: !!series && phase !== 'loading' && phase !== 'error',
    focusIndex,
    token,
    apiBase: API,
    fetcher: hostedFiles,
  });

  const loadSeries = useCallback(async () => {
    setPhase('loading');
    setLoadError('');
    try {
      const res = await apiCall(`/tcf/student/co/series/${seriesId}`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || tr('This listening series could not be loaded.', 'Cette série n’a pas pu être ouverte.'));
      }
      const data: SeriesInfo = await res.json();
      setSeries(data);
      setPhase('brief');
    } catch (e) {
      setLoadError((e as Error).message || tr('This listening series could not be loaded.', 'Cette série n’a pas pu être ouverte.'));
      setPhase('error');
    }
  }, [apiCall, seriesId, tr]);

  useEffect(() => {
    void loadSeries();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [loadSeries]);

  const startQuiz = async () => {
    if (!series) return;
    setStarting(true);
    try {
      const res = await apiCall(`/tcf/student/co/series/${seriesId}/start`, { method: 'POST' });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || tr('The exam could not be started.', 'L’épreuve n’a pas pu démarrer.'));
      }
      const d = await res.json();
      const seconds = typeof d.remaining_seconds === 'number' ? d.remaining_seconds : series.duration_minutes * 60;
      deadlineRef.current = Date.now() + seconds * 1000;
      setAttemptId(d.attempt_id);
      setTimeLeft(seconds);
      setAnswers({});
      setFlags(new Set());
      setCur(0);
      setSubmitError('');
      autoRef.current = false;
      setPhase('exam');
    } catch (e) {
      msg.error((e as Error).message || tr('The exam could not be started. Please try again.', 'Impossible de démarrer l’épreuve.'));
    } finally {
      setStarting(false);
    }
  };

  const handleSubmit = useCallback(async (auto = false) => {
    if (!series || !attemptId || phase === 'submitting') return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    setPhase('submitting');
    setSubmitError('');
    const payload = JSON.stringify({
      attempt_id: attemptId,
      answers: series.questions.map(q => ({ question_id: q.id, selected_answer: answers[q.id] || null })),
      is_auto_submitted: auto,
    });
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await apiCall(`/tcf/student/co/series/${seriesId}/submit`, { method: 'POST', body: payload });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body?.error || tr('Submission failed.', 'La copie n’a pas pu être remise.'));
        }
        setResult(await res.json());
        setExpandedCorrIdx(-1);
        setPhase('results');
        return;
      } catch (e) {
        if (attempt === 2) {
          setSubmitError((e as Error).message || tr('Submission failed — check your connection and try again.', 'La copie n’a pas pu être remise. Vérifiez votre connexion et réessayez.'));
          setPhase('review');
          return;
        }
        await new Promise(resolve => setTimeout(resolve, 1400 * (attempt + 1)));
      }
    }
  }, [series, attemptId, phase, answers, apiCall, seriesId, tr]);

  submitRef.current = handleSubmit;

  // The server keeps the time (as in the reading room). The answers given so far are saved
  // there as the learner goes: a copy handed in after the time counts as it was last saved.
  // Each save also brings back the seconds left on the server's clock.
  saveRef.current = () => {
    if (!attemptId) return;
    const draft = questions.filter(item => answers[item.id]).map(item => ({ question_id: item.id, selected_answer: answers[item.id] }));
    apiCall(`/tcf/student/co/attempts/${attemptId}/progress`, { method: 'PUT', body: JSON.stringify({ answers: draft }) })
      .then(async res => {
        const body = await res.json().catch(() => null);
        if (res.status === 409 && body?.code === 'TIME_UP') {
          deadlineRef.current = Date.now(); // time is up on the server: the clock below hands the copy in
        } else if (res.ok && typeof body?.remaining_seconds === 'number') {
          deadlineRef.current = Date.now() + body.remaining_seconds * 1000;
        }
      })
      .catch(() => { /* offline: the next answer saves again, and the whole copy is sent at the end */ });
  };
  useEffect(() => {
    if (phase !== 'exam' || !attemptId) return;
    const id = window.setTimeout(() => saveRef.current(), 800);
    return () => window.clearTimeout(id);
  }, [answers, phase, attemptId]);

  // The countdown is read from the deadline, not counted tick by tick: a tab left in the
  // background (where timers slow down) shows the true time again as soon as it is back.
  useEffect(() => {
    if (phase !== 'exam' && phase !== 'review') return;
    timerRef.current = window.setInterval(() => {
      const left = Math.max(0, Math.round((deadlineRef.current - Date.now()) / 1000));
      setTimeLeft(left);
      if (left > 0) return;
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (!autoRef.current) {
        autoRef.current = true;
        msg.warning(tr('Time is up — submitting your answers automatically.', 'Temps écoulé : votre copie est remise automatiquement.'));
        submitRef.current(true);
      }
    }, 1000);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, [phase, msg, tr]);

  const answered = useMemo(() => questions.filter(q => answers[q.id]).length, [answers, questions]);
  const goTo = useCallback((i: number) => {
    if (i >= 0 && i < questions.length) {
      setCur(i);
      setNavOpen(false);
    }
  }, [questions.length]);

  const toggleFlag = useCallback((qId: number) => {
    setFlags(prev => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  }, []);

  // Auto-scroll bottom navigation rail button into center view.
  useEffect(() => {
    if (phase !== 'exam' || isNarrow) return;
    const el = railBtnRefs.current[cur];
    if (!el) return;
    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
  }, [cur, phase, isNarrow]);

  // Keyboard shortcuts during exam: ← → to move, A–D / 1–4 to answer, R to flag, Esc to close map.
  useEffect(() => {
    if (phase !== 'exam' || !questions.length || confirmOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && navOpen) { e.preventDefault(); setNavOpen(false); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('input:not(.co-seek), textarea, .ant-modal, .ant-drawer, .ant-image-preview-root')) return;
      const q = questions[cur];
      if (!q) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); return; }
      const k = e.key.toUpperCase();
      if (k === 'R') { e.preventDefault(); toggleFlag(q.id); return; }
      const picked = (OPTION_KEYS as string[]).includes(k)
        ? (k as OptionKey)
        : /^[1-4]$/.test(e.key)
          ? OPTION_KEYS[Number(e.key) - 1]
          : null;
      if (picked) {
        setAnswers(prev => ({ ...prev, [q.id]: picked }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, questions, cur, navOpen, confirmOpen, goTo, toggleFlag]);

  const inExam = phase === 'exam' || phase === 'review';
  const totalSeconds = (series?.duration_minutes || 35) * 60;
  const q = questions[cur];

  const handleExit = () => {
    if (inExam) {
      setConfirmOpen(true);
      return;
    }
    if (phase === 'submitting') return;
    onBack();
  };

  return (
    <ExamFrame
      skill="co"
      title={series?.name || tr('Listening comprehension', 'Compréhension orale')}
      subtitle={`TCF Canada${series ? ` · ${tr(`${series.total_questions} questions`, `${series.total_questions} questions`)}` : ` · ${tr('Listening comprehension', 'Compréhension orale')}`}`}
      onExit={handleExit}
      exitLabel={inExam ? tr('Leave the exam', 'Quitter l’épreuve') : tr('Close', 'Fermer')}
      timer={inExam ? { seconds: timeLeft, total: totalSeconds, label: tr('Time left', 'Temps restant') } : null}
      stageMode={phase === 'exam' ? 'locked' : 'scroll'}
      right={inExam ? (
        <>
          <span className="co-answered-pill">{answered}/{questions.length}</span>
          {phase === 'exam' && (
            <Button type="primary" icon={<SendOutlined />} onClick={() => setPhase('review')} className="xs-submit">
              {tr('Finish', 'Terminer')}
            </Button>
          )}
        </>
      ) : null}
    >
      {msgHolder}

      {phase === 'loading' && (
        <div className="xs-pad"><Skeleton active paragraph={{ rows: 8 }} /></div>
      )}

      {phase === 'error' && (
        <div className="xs-pad co-center">
          <WarningOutlined className="co-big-icon is-bad" />
          <h2>{tr('Series unavailable', 'La série n’a pas pu être ouverte')}</h2>
          <p className="xs-lead">{loadError}</p>
          <div className="xs-actions">
            <Button onClick={onBack}>{tr('Close', 'Fermer')}</Button>
            <Button type="primary" icon={<ReloadOutlined />} onClick={() => void loadSeries()}>{tr('Try again', 'Réessayer')}</Button>
          </div>
        </div>
      )}

      {/* ═══════════ BRIEFING ═══════════ */}
      {phase === 'brief' && series && (() => {
        const lead = parseSeriesLead(series.description, tr);
        const totalPts = Math.round(Number(series.total_points)) || 699;
        const bestNclc = series.best_attempt
          ? (series.best_attempt.nclc ?? nclcForCo(Number(series.best_attempt.earned_points)))
          : null;
        return (
          <div className="xs-brief">
            <div className="xs-brief-main">
              <span className="xs-eyebrow">
                {tr('Listening comprehension · TCF Canada format', 'Épreuve de compréhension orale · format TCF Canada')}
              </span>
              <h1>
                {tr(`${series.total_questions} recordings, ${series.duration_minutes} minutes.`, `${series.total_questions} enregistrements, ${series.duration_minutes} minutes.`)}
              </h1>
              <p className="xs-lead co-lead">
                {lead.badge && <span className="co-tip-tag">{lead.badge}</span>}
                <span>{lead.body}</span>
              </p>

              <div className="co-facts">
                <div><b>{series.total_questions}</b><span>{tr('questions', 'questions')}</span></div>
                <div><b>{tr(`${series.duration_minutes} min`, `${series.duration_minutes} min`)}</b><span>{tr('total time', 'au total')}</span></div>
                <div><b>{totalPts}</b><span>{tr('points', 'points')}</span></div>
                <div><b>A1 → C2</b><span>{tr('levels', 'niveaux')}</span></div>
              </div>

              {series.intro_audio_kdrive_file_id ? (
                <div className="co-intro-player">
                  <CoAudioPlayer
                    src={media.urls.intro}
                    failed={media.failed.intro}
                    onRetry={() => void media.loadNow('intro')}
                    label={tr('Exam introduction recording', 'Enregistrement d’introduction')}
                    hotkeyEnabled={!confirmOpen && !isNarrow}
                  />
                </div>
              ) : null}

              <ol className="co-ladder" aria-label={tr('Difficulty progression', 'Progression de l’épreuve')}>
                {CO_LEVELS.map(level => {
                  const items = series.questions.filter(x => x.cefr_level === level);
                  if (!items.length) return null;
                  return (
                    <li key={level} className={toneOfLevel(level)}>
                      <b>{level}</b>
                      <span>Q{items[0].question_order}–Q{items[items.length - 1].question_order}</span>
                      <em>{Number(items[0].points)} {tr('pts each', 'pts / question')}</em>
                    </li>
                  );
                })}
              </ol>
            </div>

            <aside className="xs-brief-side">
              <div className="xs-card is-accent">
                <h3 className="xs-side-title"><SoundOutlined /> {tr('Ready to start?', 'Prêt à commencer ?')}</h3>
                <p className="xs-side-text">
                  {tr(
                    'The countdown starts when you launch the exam. Remaining audio files continue loading smoothly in the background.',
                    'Le chronomètre démarre dès l’ouverture. Les enregistrements restants continuent de charger en arrière-plan.',
                  )}
                </p>

                {media.total > 0 && (
                  <div className={`co-preload-box${media.readyToStart ? ' is-ready' : ''}`} aria-live="polite">
                    <div className="co-preload-head">
                      <span className="co-preload-status">
                        {media.readyToStart
                          ? <><CheckCircleFilled /> {tr('Opening tracks ready', 'Premières pistes prêtes')}</>
                          : <><LoadingOutlined /> {tr(`Preparing opening tracks · ${media.initialDone}/${media.initialTotal}`, `Préparation des premières pistes · ${media.initialDone}/${media.initialTotal}`)}</>}
                      </span>
                      <span className="co-preload-count">
                        {media.done >= media.total
                          ? tr('100% cached', '100% en cache')
                          : `${media.done}/${media.total} ${tr('cached', 'en cache')}`}
                      </span>
                    </div>
                    <i className="co-preload-bar">
                      <b style={{ width: `${media.total ? Math.round((media.done / media.total) * 100) : 100}%` }} />
                    </i>
                  </div>
                )}

                <Button type="primary" block size="large" loading={starting} onClick={startQuiz}>
                  {tr('Start the exam', 'Commencer l’épreuve')}
                </Button>
                <div className="co-attempt-note">
                  {tr(`Attempt #${Number(series.attempt_count) + 1}`, `Tentative n°${Number(series.attempt_count) + 1}`)}
                </div>
              </div>

              <div className="xs-card">
                <h3 className="xs-side-title"><FileSearchOutlined /> {tr('Before you start', 'Consignes & raccourcis')}</h3>
                <ul className="xs-rules">
                  <li><CheckCircleFilled /><span>{tr('Questions progress from A1 to C2; later questions carry more points.', 'Les questions progressent de A1 à C2 ; les dernières rapportent plus de points.')}</span></li>
                  <li><CheckCircleFilled /><span>{tr('Shortcuts: Space to play/pause audio, A–D to answer, ← → to navigate, R to flag.', 'Raccourcis : Espace pour lire/mettre en pause, A–D pour répondre, ← → pour naviguer, R pour marquer.')}</span></li>
                  <li><CheckCircleFilled /><span>{tr('Your copy is submitted automatically when the timer reaches 0:00.', 'À la fin du chronomètre, votre copie est remise automatiquement.')}</span></li>
                </ul>
              </div>

              {series.best_attempt && (
                <div className="xs-card co-best">
                  <TrophyOutlined />
                  <div className="co-best-info">
                    <span>{tr(`Best score · ${series.attempt_count} attempt${series.attempt_count > 1 ? 's' : ''}`, `Meilleur résultat · ${series.attempt_count} tentative${series.attempt_count > 1 ? 's' : ''}`)}</span>
                    <b>{Math.round(Number(series.best_attempt.earned_points))} / {Math.round(Number(series.best_attempt.total_points)) || 699}</b>
                  </div>
                  <div className="co-best-tags">
                    <span className={`xs-badge ${toneOfLevel(series.best_attempt.cefr_level)}`}>{series.best_attempt.cefr_level}</span>
                    {bestNclc != null && <span className="xs-badge is-nclc">NCLC {bestNclc}</span>}
                  </div>
                </div>
              )}
            </aside>
          </div>
        );
      })()}

      {/* ═══════════ ACTIVE EXAM WORKSPACE ═══════════ */}
      {phase === 'exam' && q && (() => {
        const audioUrl = media.urls[`a${q.id}`];
        const imageUrl = media.urls[`i${q.id}`];
        const compactTiles = isPlaceholderOptions(q);
        const promptText = q.question_text?.trim()
          || (q.has_image
            ? tr('Listen to the four propositions and choose the one that best describes the picture.', 'Écoutez les quatre propositions et choisissez celle qui correspond à l’image.')
            : tr('Listen carefully to the recording and choose the best answer.', 'Écoutez attentivement l’enregistrement et choisissez la bonne réponse.'));

        return (
          <div className="co-shell">
            <div className={`co-workspace${q.has_image ? ' has-image' : ' is-audio-only'}`}>
              <div className="co-workspace-inner">
                {q.has_image && (
                  <div className="co-media-col">
                    <VisualCard
                      q={q}
                      totalQuestions={questions.length}
                      url={imageUrl}
                      failed={media.failed[`i${q.id}`]}
                      onRetry={() => void media.loadNow(`i${q.id}`)}
                      compact={isNarrow}
                    />
                    {!isNarrow && q.has_audio && (
                      <CoAudioPlayer
                        src={audioUrl}
                        failed={media.failed[`a${q.id}`]}
                        onRetry={() => void media.loadNow(`a${q.id}`)}
                        label={tr(`Recording ${q.question_order}`, `Enregistrement ${q.question_order}`)}
                        hotkeyEnabled={!confirmOpen && !navOpen && !isNarrow}
                      />
                    )}
                  </div>
                )}

                <section className="co-q-pane" aria-labelledby={`co-q-${q.id}`}>
                  <header className="co-q-head">
                    <span className="co-q-no" id={`co-q-${q.id}`}>{tr(`Question ${q.question_order}`, `Question ${q.question_order}`)} <em>/ {questions.length}</em></span>
                    <span className={`xs-badge ${toneOfLevel(q.cefr_level)}`}>{q.cefr_level}</span>
                    <span className="co-q-pts">{Number(q.points)} {tr('pts', 'pts')}</span>
                    <button
                      type="button"
                      className={`co-flag${flags.has(q.id) ? ' is-on' : ''}`}
                      onClick={() => toggleFlag(q.id)}
                      aria-pressed={flags.has(q.id)}
                    >
                      {flags.has(q.id) ? <FlagFilled /> : <FlagOutlined />}
                      <span>{flags.has(q.id) ? tr('Flagged', 'À relire') : tr('Flag', 'Marquer')}</span>
                    </button>
                  </header>

                  <div className="co-q-body">
                    {q.has_audio && (!q.has_image || isNarrow) && (
                      <CoAudioPlayer
                        src={audioUrl}
                        failed={media.failed[`a${q.id}`]}
                        onRetry={() => void media.loadNow(`a${q.id}`)}
                        label={tr(`Recording ${q.question_order}`, `Enregistrement ${q.question_order}`)}
                        hotkeyEnabled={!confirmOpen && !navOpen && !isNarrow}
                      />
                    )}

                    <p className="co-q-text">{promptText}</p>

                    <div
                      className={`co-options${compactTiles ? ' is-compact-tiles' : ''}`}
                      role="radiogroup"
                      aria-label={tr('Answer options', 'Propositions de réponse')}
                    >
                      {OPTION_KEYS.map(k => {
                        const sel = answers[q.id] === k;
                        const label = compactTiles ? tr(`Proposition ${k}`, `Proposition ${k}`) : optionText(q, k);
                        return (
                          <button
                            key={k}
                            type="button"
                            role="radio"
                            aria-checked={sel}
                            className={`co-option${sel ? ' is-on' : ''}`}
                            onClick={() => setAnswers(prev => ({ ...prev, [q.id]: k }))}
                          >
                            <span className="co-option-key">{k}</span>
                            <span className="co-option-text">{label}</span>
                            {sel && <CheckCircleFilled className="co-option-check" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>

                    {answers[q.id] && (
                      <button
                        type="button"
                        className="co-clear"
                        onClick={() => setAnswers(prev => {
                          const next = { ...prev };
                          delete next[q.id];
                          return next;
                        })}
                      >
                        {tr('Clear answer', 'Effacer ma réponse')}
                      </button>
                    )}
                  </div>

                  {!isNarrow && (
                    <footer className="co-q-foot">
                      <Button icon={<LeftOutlined />} onClick={() => goTo(cur - 1)} disabled={cur === 0}>
                        {tr('Previous', 'Précédente')}
                      </Button>
                      <span className="co-kbd-hint" aria-hidden="true">
                        {tr('Shortcuts:', 'Raccourcis :')} <b>{tr('Space', 'Espace')}</b> · <b>A–D</b> · <b><LeftOutlined /> <RightOutlined /></b> · <b>R</b>
                      </span>
                      {cur === questions.length - 1
                        ? <Button type="primary" onClick={() => setPhase('review')}>{tr('Review & submit', 'Vérifier ma copie')} <RightOutlined /></Button>
                        : <Button type="primary" onClick={() => goTo(cur + 1)}>{tr('Next', 'Suivante')} <RightOutlined /></Button>}
                    </footer>
                  )}
                </section>
              </div>
            </div>

            <footer className="co-rail" aria-label={tr('Question navigation', 'Navigation de l’épreuve')}>
              {isNarrow ? (
                <div className="co-rail-mobile">
                  <Button icon={<LeftOutlined />} onClick={() => goTo(cur - 1)} disabled={cur === 0}>
                    {tr('Prev.', 'Préc.')}
                  </Button>
                  <button
                    type="button"
                    className="co-rail-mobile-btn"
                    onClick={() => { setNavFilter('all'); setNavOpen(true); }}
                  >
                    <b><AppstoreOutlined /> {q.question_order} / {questions.length}</b>
                    <span>{answered} {tr('answered', 'rép.')}{flags.size > 0 ? ` · ${flags.size} ${tr('flagged', 'à relire')}` : ''}</span>
                  </button>
                  {cur === questions.length - 1
                    ? <Button type="primary" onClick={() => setPhase('review')}>{tr('Finish', 'Vérifier')} <RightOutlined /></Button>
                    : <Button type="primary" onClick={() => goTo(cur + 1)}>{tr('Next', 'Suiv.')} <RightOutlined /></Button>}
                </div>
              ) : (
                <div className="co-rail-inner">
                  <div className="co-rail-left">
                    <button
                      type="button"
                      className="co-rail-map-btn"
                      onClick={() => { setNavFilter('all'); setNavOpen(true); }}
                    >
                      <AppstoreOutlined />
                      <span>{tr('Grid', 'Grille')}</span>
                      <b>{answered}/{questions.length}</b>
                    </button>
                    <span className="co-rail-prog" aria-hidden="true">
                      <b style={{ width: `${(answered / Math.max(1, questions.length)) * 100}%` }} />
                    </span>
                    {flags.size > 0 && (
                      <button
                        type="button"
                        className="co-rail-flag-btn"
                        onClick={() => { setNavFilter('flagged'); setNavOpen(true); }}
                        title={tr('View flagged questions', 'Voir les questions marquées')}
                      >
                        <FlagFilled /><span>{flags.size}</span>
                      </button>
                    )}
                  </div>
                  <div className="co-rail-strip" role="navigation" aria-label={tr('Quick jump to questions', 'Accès rapide aux questions')}>
                    {CO_LEVELS.map(level => {
                      const items = questions.map((item, idx) => ({ item, idx })).filter(x => x.item.cefr_level === level);
                      if (!items.length) return null;
                      return (
                        <React.Fragment key={level}>
                          <span className="co-rail-lvl">{level}</span>
                          {items.map(({ item, idx }) => (
                            <button
                              key={item.id}
                              ref={el => { railBtnRefs.current[idx] = el; }}
                              type="button"
                              onClick={() => goTo(idx)}
                              aria-current={idx === cur ? 'step' : undefined}
                              aria-label={tr(`Question ${item.question_order}`, `Question ${item.question_order}`)}
                              className={`co-rail-num${answers[item.id] ? ' is-answered' : ''}${flags.has(item.id) ? ' is-flagged' : ''}${idx === cur ? ' is-current' : ''}`}
                            >
                              {item.question_order}
                            </button>
                          ))}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              )}
            </footer>

            <QuestionMapDrawer
              open={navOpen}
              narrow={isNarrow}
              onClose={() => setNavOpen(false)}
              questions={questions}
              answers={answers}
              flags={flags}
              cur={cur}
              filter={navFilter}
              setFilter={setNavFilter}
              answeredCount={answered}
              onGo={goTo}
            />
          </div>
        );
      })()}

      {/* ═══════════ PRE-SUBMISSION REVIEW ═══════════ */}
      {(phase === 'review' || phase === 'submitting') && series && (
        <div className="xs-pad co-review">
          <span className="xs-eyebrow">{tr('Before submitting your exam', 'Avant de remettre votre copie')}</span>
          <h1>
            {answered === questions.length
              ? tr('Every question has an answer.', 'Toutes les questions ont une réponse.')
              : tr(`${questions.length - answered} unanswered question${questions.length - answered > 1 ? 's' : ''}.`, `${questions.length - answered} question${questions.length - answered > 1 ? 's' : ''} sans réponse.`)}
          </h1>
          <p className="xs-lead">
            {tr(
              'Unanswered questions score 0 points just like wrong answers. Click any question number to review it before final submission.',
              'Une question sans réponse rapporte 0 point, comme une réponse fausse : mieux vaut toujours choisir. Cliquez sur un numéro pour y revenir.',
            )}
          </p>

          <div className="co-review-stats">
            <div className="is-ok"><b>{answered}</b><span>{tr('answered', 'répondues')}</span></div>
            <div className={questions.length - answered ? 'is-warn' : ''}><b>{questions.length - answered}</b><span>{tr('unanswered', 'sans réponse')}</span></div>
            <div className={flags.size ? 'is-flag' : ''}><b>{flags.size}</b><span>{tr('flagged', 'à relire')}</span></div>
            <div><b>{clock(timeLeft)}</b><span>{tr('remaining', 'restantes')}</span></div>
          </div>

          <div className="xs-card">
            <QuestionNavigator
              questions={questions}
              answers={answers}
              flags={flags}
              cur={-1}
              filter="all"
              onGo={idx => { goTo(idx); setPhase('exam'); }}
            />
          </div>

          {submitError && (
            <p className="xs-note is-warn" role="alert"><WarningOutlined /> {submitError}</p>
          )}

          <div className="xs-actions">
            <Button size="large" onClick={() => setPhase('exam')} disabled={phase === 'submitting'}>
              {tr('Back to exam', 'Revenir à l’épreuve')}
            </Button>
            <Button size="large" type="primary" icon={<SendOutlined />} loading={phase === 'submitting'} onClick={() => void handleSubmit(false)}>
              {tr('Submit exam', 'Remettre ma copie')}
            </Button>
          </div>
        </div>
      )}

      {/* ═══════════ RESULTS & AUDIO CORRECTION ═══════════ */}
      {phase === 'results' && result && series && (
        <CoResults
          result={result}
          series={series}
          media={media}
          expandedQIdx={expandedCorrIdx}
          setExpandedQIdx={setExpandedCorrIdx}
          onClose={onBack}
          onRetry={() => {
            setResult(null);
            setAnswers({});
            setFlags(new Set());
            void loadSeries();
          }}
        />
      )}

      {/* Confirm Exit Modal (scoped to ExamFrame theme) */}
      <ConfirmLeaveModal
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          if (timerRef.current) window.clearInterval(timerRef.current);
          onBack();
        }}
      />
    </ExamFrame>
  );
};

/* ── Drawer wrapper scoped to ExamFrame root ── */
const QuestionMapDrawer: React.FC<{
  open: boolean;
  narrow: boolean;
  onClose: () => void;
  questions: Question[];
  answers: Record<number, OptionKey>;
  flags: Set<number>;
  cur: number;
  filter: MapFilter;
  setFilter: (f: MapFilter) => void;
  answeredCount: number;
  onGo: (i: number) => void;
}> = ({ open, narrow, onClose, questions, answers, flags, cur, filter, setFilter, answeredCount, onGo }) => {
  const { tr } = useTr();
  const examRoot = useExamRoot();

  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement={narrow ? 'bottom' : 'right'}
      height={narrow ? '78dvh' : undefined}
      width={narrow ? undefined : 390}
      getContainer={examRoot ? () => examRoot : undefined}
      className="co-drawer"
      title={tr(`Questions · ${answeredCount}/${questions.length} answered`, `Questions · ${answeredCount}/${questions.length} répondues`)}
    >
      <div className="co-map">
        <div className="co-map-top">
          <Segmented
            block
            aria-label={tr('Question navigation', 'Navigation des questions')}
            size="small"
            value={filter}
            onChange={v => setFilter(v as MapFilter)}
            options={[
              { value: 'all', label: `${tr('All', 'Toutes')} (${questions.length})` },
              { value: 'todo', label: `${tr('Unanswered', 'Sans réponse')} (${questions.length - answeredCount})` },
              { value: 'flagged', label: `${tr('Flagged', 'À relire')} (${flags.size})` },
            ]}
          />
          <div className="co-map-legend" aria-hidden="true">
            <span><i className="is-current" /> {tr('Current', 'Actuelle')}</span>
            <span><i className="is-answered" /> {tr('Answered', 'Répondue')}</span>
            <span><i className="is-flagged" /> {tr('Flagged', 'À relire')}</span>
            <span><i /> {tr('Todo', 'À faire')}</span>
          </div>
        </div>
        <QuestionNavigator
          questions={questions}
          answers={answers}
          flags={flags}
          cur={cur}
          filter={filter}
          onGo={onGo}
        />
      </div>
    </Drawer>
  );
};

/* ── Leave Confirmation Modal scoped to ExamFrame root ── */
const ConfirmLeaveModal: React.FC<{ open: boolean; onCancel: () => void; onConfirm: () => void }> = ({ open, onCancel, onConfirm }) => {
  const { tr } = useTr();
  const examRoot = useExamRoot();
  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null}
      centered
      width={420}
      zIndex={1100}
      getContainer={examRoot ? () => examRoot : undefined}
    >
      <div className="co-confirm">
        <h3>{tr('Leave the exam?', 'Quitter l’épreuve ?')}</h3>
        <p>{tr('Your current answers will not be saved and this attempt will not be scored.', 'Vos réponses en cours ne seront pas enregistrées et cette tentative ne sera pas comptabilisée.')}</p>
        <div className="co-confirm-actions">
          <Button onClick={onCancel}>{tr('Stay in exam', 'Rester')}</Button>
          <Button danger type="primary" onClick={onConfirm}>{tr('Leave exam', 'Quitter')}</Button>
        </div>
      </div>
    </Modal>
  );
};

/* ── Results & Expandable Audio Correction ── */
const CoResults: React.FC<{
  result: SubmitResult;
  series: SeriesInfo;
  media: ReturnType<typeof useCoMedia>;
  expandedQIdx: number;
  setExpandedQIdx: (idx: number) => void;
  onClose: () => void;
  onRetry: () => void;
}> = ({ result, series, media, expandedQIdx, setExpandedQIdx, onClose, onRetry }) => {
  const { tr, lang } = useTr();
  const [filter, setFilter] = useState<'wrong' | 'blank' | 'all'>('wrong');
  const [openId, setOpenId] = useState<number | null>(null);

  const byId = useMemo(() => new Map(series.questions.map(q => [q.id, q])), [series]);
  const indexById = useMemo(() => new Map(series.questions.map((q, i) => [q.id, i])), [series]);

  const earned = Math.round(Number(result.earned_points));
  const max = Math.round(Number(result.total_points)) || 699;
  const nclc = result.nclc !== undefined ? result.nclc : nclcForCo(earned);
  const next = result.next ?? nextStepsForCo(earned);
  const levels = result.levels && result.levels.length ? result.levels : levelsForCo(result.answers, byId);

  const wrong = result.answers.filter(a => !a.is_correct && a.selected_answer).length;
  const blank = result.answers.filter(a => !a.selected_answer).length;
  const shown = result.answers.filter(a =>
    filter === 'all' ? true : filter === 'wrong' ? !a.is_correct && a.selected_answer : !a.selected_answer,
  );

  // Sync default filter cleanly when candidate achieved zero errors.
  useEffect(() => {
    if (wrong === 0 && blank > 0) setFilter('blank');
    else if (wrong === 0 && blank === 0) setFilter('all');
  }, [wrong, blank]);

  return (
    <div className="xs-report">
      <section className="xs-hero" aria-label={tr('Exam result', 'Résultat')}>
        <div className="xs-hero-score">
          <span className="xs-eyebrow">{tr('Score · Listening comprehension', 'Score · Compréhension orale')}</span>
          <div className="xs-bigscore"><strong>{earned}</strong><span>/ {max}</span></div>
          <div className="xs-badges">
            <span className={`xs-badge ${toneOfLevel(result.cefr_level)}`}>
              {tr('CEFR', 'CECR')} {result.cefr_level}
              <em>{result.cefr_level in LEVEL_NAME ? LEVEL_NAME[result.cefr_level][lang] : ''}</em>
            </span>
            <span className="xs-badge is-nclc">{nclc != null ? `NCLC ${nclc}` : tr('Below NCLC 4', 'Sous NCLC 4')}</span>
          </div>
        </div>

        <div className="xs-hero-text">
          <h2>
            {tr(
              `${result.correct_count} correct answer${result.correct_count > 1 ? 's' : ''} out of ${result.total_questions}`,
              `${result.correct_count} bonne${result.correct_count > 1 ? 's' : ''} réponse${result.correct_count > 1 ? 's' : ''} sur ${result.total_questions}`,
            )}
          </h2>
          <p>
            {tr(
              `Time spent: ${minutesOf(result.time_spent_seconds)} min of ${series.duration_minutes} min. ${wrong ? `${wrong} error${wrong > 1 ? 's' : ''}` : 'No errors'}${blank ? ` and ${blank} unanswered.` : '.'}`,
              `Temps utilisé : ${minutesOf(result.time_spent_seconds)} min sur ${series.duration_minutes}. ${wrong ? `${wrong} erreur${wrong > 1 ? 's' : ''}` : 'Aucune erreur'}${blank ? ` et ${blank} question${blank > 1 ? 's' : ''} sans réponse.` : '.'}`,
            )}
          </p>
          {result.late && (
            <p className="xs-note is-warn">
              <WarningOutlined /> {tr('Handed in after the time was up: the answers saved in time are the ones that were graded.', 'Copie remise après la fin du temps : ce sont les réponses enregistrées à temps qui ont été corrigées.')}
            </p>
          )}
          {!result.late && result.is_auto_submitted && (
            <p className="xs-note is-warn">
              <ClockCircleOutlined /> {tr('Time expired: your exam was submitted automatically.', 'Temps écoulé : copie remise automatiquement.')}
            </p>
          )}
          <ul className="co-next">
            {next.cefr && (
              <li>
                <TrophyOutlined />
                <span>
                  {tr(
                    `+${next.cefr.missing} points needed for ${next.cefr.level} (${next.cefr.points} pts).`,
                    `Encore ${next.cefr.missing} points pour atteindre ${next.cefr.level} (${next.cefr.points} points).`,
                  )}
                </span>
              </li>
            )}
            {next.nclc && (
              <li>
                <TrophyOutlined />
                <span>
                  {tr(
                    `+${next.nclc.missing} points needed for NCLC ${next.nclc.nclc} (${next.nclc.points} pts).`,
                    `Encore ${next.nclc.missing} points pour NCLC ${next.nclc.nclc} (${next.nclc.points} points).`,
                  )}
                </span>
              </li>
            )}
            {!next.cefr && !next.nclc && (
              <li>
                <TrophyOutlined />
                <span>{tr('Top exam tier reached.', 'Niveau maximal de l’épreuve atteint.')}</span>
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="xs-card">
        <header className="xs-card-head">
          <TrophyOutlined />
          <h3>{tr('Breakdown by CEFR level', 'Résultat par niveau')}</h3>
          <span className="xs-card-note">{tr('Points earned out of possible points', 'Points obtenus sur les points possibles')}</span>
        </header>
        <div className="co-levels">
          {levels.map(l => (
            <div key={l.level} className={`co-level ${toneOfLevel(l.level)}`}>
              <b className="co-level-tag">{l.level}</b>
              <span className="co-level-name">
                {l.level in LEVEL_NAME ? LEVEL_NAME[l.level][lang] : l.level}
                <em>{l.correct}/{l.questions} {tr('correct', 'bonnes réponses')}</em>
              </span>
              <i className="co-level-bar">
                <b style={{ width: `${l.max_points ? (l.points / l.max_points) * 100 : 0}%` }} />
              </i>
              <span className="co-level-pts">{l.points}<em> / {l.max_points}</em></span>
            </div>
          ))}
        </div>
      </section>

      <section className="xs-card">
        <header className="xs-card-head co-corr-head">
          <FileSearchOutlined />
          <h3>{tr('Question-by-question review', 'Correction détaillée')}</h3>
          <Segmented
            size="small"
            aria-label={tr('Question-by-question review', 'Correction détaillée')}
            value={filter}
            onChange={v => setFilter(v as typeof filter)}
            options={[
              { value: 'wrong', label: `${tr('Errors', 'Erreurs')} ${wrong}` },
              { value: 'blank', label: `${tr('Unanswered', 'Sans réponse')} ${blank}` },
              { value: 'all', label: `${tr('All', 'Toutes')} ${result.answers.length}` },
            ]}
          />
        </header>

        {shown.length === 0 ? (
          <p className="co-empty">
            {filter === 'wrong'
              ? tr('No errors! Great listening work.', 'Aucune erreur : bravo !')
              : filter === 'blank'
                ? tr('Every question was answered.', 'Vous avez répondu à toutes les questions.')
                : tr('No questions to display.', 'Aucune question.')}
          </p>
        ) : (
          <ol className="co-corr">
            {shown.map(a => {
              const qq = byId.get(a.question_id);
              if (!qq) return null;
              const status = !a.selected_answer ? 'blank' : a.is_correct ? 'ok' : 'ko';
              const isOpen = openId === qq.id;
              const qIdx = indexById.get(qq.id) ?? -1;
              const compactTiles = isPlaceholderOptions(qq);

              return (
                <li key={qq.id} className={`co-corr-item is-${status}${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="co-corr-row"
                    aria-expanded={isOpen}
                    onClick={() => {
                      const nextOpen = !isOpen;
                      setOpenId(nextOpen ? qq.id : null);
                      setExpandedQIdx(nextOpen ? qIdx : -1);
                      if (nextOpen) {
                        if (qq.has_audio) void media.loadNow(`a${qq.id}`);
                        if (qq.has_image) void media.loadNow(`i${qq.id}`);
                      }
                    }}
                  >
                    <span className="co-corr-icon">
                      {status === 'ok' ? <CheckCircleFilled /> : status === 'ko' ? <CloseCircleFilled /> : <MinusCircleFilled />}
                    </span>
                    <span className="co-corr-main">
                      <strong>{tr(`Question ${qq.question_order}`, `Question ${qq.question_order}`)}</strong>
                      <em>
                        {status === 'blank'
                          ? tr('Unanswered', 'Sans réponse')
                          : `${tr('Your answer', 'Votre réponse')} : ${a.selected_answer}`}
                        {status !== 'ok' && ` · ${tr('Correct', 'Bonne réponse')} : ${a.correct_answer}`}
                      </em>
                    </span>
                    <span className={`co-status-pill is-${status}`}>
                      {status === 'ok' ? tr('Correct', 'Correcte') : status === 'ko' ? tr('Incorrect', 'Incorrecte') : tr('Blank', 'Sans réponse')}
                    </span>
                    <span className={`xs-badge ${toneOfLevel(qq.cefr_level)}`}>{qq.cefr_level}</span>
                    <span className="co-corr-pts">
                      {a.is_correct ? `+${a.points}` : '0'} {a.is_correct && Number(a.points) > 1 ? tr('pts', 'pts') : tr('pt', 'pt')}
                    </span>
                    <RightOutlined className="co-corr-chev" />
                  </button>

                  {isOpen && (
                    <div className="co-corr-body" data-focused-idx={expandedQIdx}>
                      {qq.has_image && (
                        <VisualCard
                          q={qq}
                          totalQuestions={series.total_questions}
                          url={media.urls[`i${qq.id}`]}
                          failed={media.failed[`i${qq.id}`]}
                          onRetry={() => void media.loadNow(`i${qq.id}`)}
                          compact
                        />
                      )}
                      {qq.has_audio && (
                        <CoAudioPlayer
                          compact
                          src={media.urls[`a${qq.id}`]}
                          failed={media.failed[`a${qq.id}`]}
                          onRetry={() => void media.loadNow(`a${qq.id}`)}
                          label={tr(`Replay Question ${qq.question_order}`, `Réécouter la question ${qq.question_order}`)}
                        />
                      )}
                      {qq.question_text?.trim() && <p className="co-q-text">{qq.question_text}</p>}
                      <ul className="co-corr-options">
                        {OPTION_KEYS.map(k => (
                          <li
                            key={k}
                            className={`${k === a.correct_answer ? 'is-correct' : ''}${k === a.selected_answer && !a.is_correct ? ' is-picked' : ''}`}
                          >
                            <span className="co-option-key">{k}</span>
                            <span>{compactTiles ? tr(`Proposition ${k}`, `Proposition ${k}`) : optionText(qq, k)}</span>
                            {k === a.correct_answer && <em>{tr('Correct answer', 'Bonne réponse')}</em>}
                            {k === a.selected_answer && !a.is_correct && <em>{tr('Your answer', 'Votre réponse')}</em>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <div className="xs-actions is-end">
        <Button size="large" onClick={onClose}>{tr('Back to series', 'Fermer')}</Button>
        <Button size="large" type="primary" icon={<ReloadOutlined />} onClick={onRetry}>{tr('Practise again', 'Refaire la série')}</Button>
      </div>
    </div>
  );
};

export default COQuizTaking;
