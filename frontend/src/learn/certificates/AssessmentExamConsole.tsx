import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowLeftOutlined, ArrowRightOutlined, CheckCircleFilled, ClockCircleOutlined,
  CloseCircleFilled, FlagFilled, FlagOutlined, RedoOutlined, SafetyCertificateOutlined,
} from '@ant-design/icons';
import type { Lang } from '../types';
import { mediaUrl } from '../mediaUrl';
import { loadSealed } from '../sealedAudio';
import {
  examText,
  type AssessmentAttempt,
  type AssessmentResult,
  type ExamReviewItem,
  type ExamRecording,
  type ExamSectionId,
} from './model';

const SECTION_LABELS: Record<Lang, Record<ExamSectionId, string>> = {
  en: {
    grammar: 'Grammar & Structure',
    vocabulary: 'Vocabulary & Precision',
    listening: 'Listening Comprehension',
    reading: 'Reading Comprehension',
    writing: 'Writing Strategies',
    speaking: 'Speaking Strategies',
    applied: 'Applied French',
  },
  fr: {
    grammar: 'Grammaire et structure',
    vocabulary: 'Vocabulaire et précision',
    listening: 'Compréhension orale',
    reading: 'Compréhension écrite',
    writing: 'Stratégies à l’écrit',
    speaking: 'Stratégies à l’oral',
    applied: 'Français appliqué',
  },
};

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function QuestionRecording({ audio, lang }: { audio: ExamRecording; lang: Lang }) {
  const url = mediaUrl(`/learn/audio/${audio.key}.${audio.sealed ? 'dat' : 'mp3'}`);
  const [source, setSource] = useState(audio.sealed ? '' : url);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const fr = lang === 'fr';

  useEffect(() => {
    let active = true;
    if (audio.sealed) {
      loadSealed(url).then(
        value => { if (active) setSource(value); },
        () => { if (active) setFailed(true); },
      );
    }
    return () => { active = false; };
  }, [audio.sealed, url, retry]);

  return (
    <div className="lfc-recording">
      <strong>{fr ? 'Document sonore' : 'Audio recording'}</strong>
      {failed ? (
        <p role="status">
          {fr ? 'Le son est indisponible.' : 'Audio is unavailable.'}{' '}
          <button className="lx-link" type="button" onClick={() => { setFailed(false); setRetry(n => n + 1); }}>
            {fr ? 'Réessayer' : 'Retry'}
          </button>
        </p>
      ) : source ? (
        <audio key={retry} aria-label={fr ? 'Écouter le document' : 'Play the recording'} controls
          controlsList="nodownload" preload="metadata" src={source} onError={() => setFailed(true)} />
      ) : <p role="status">{fr ? 'Chargement du son…' : 'Loading audio…'}</p>}
    </div>
  );
}

function formatCountdown(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

export interface AssessmentExamConsoleProps {
  lang: Lang;
  mode: 'module' | 'final';
  title: string;
  subtitle?: string;
  attempt: AssessmentAttempt | null;
  result: AssessmentResult | null;
  review: ExamReviewItem[] | null;
  busy: boolean;
  onSubmit: (answers: Record<string, number>) => Promise<void> | void;
  onRetake?: () => void;
  postResultActions?: ReactNode;
  certificateSlot?: ReactNode;
}

export function AssessmentExamConsole({
  lang,
  mode,
  title,
  subtitle,
  attempt,
  result,
  review,
  busy,
  onSubmit,
  onRetake,
  postResultActions,
  certificateSlot,
}: AssessmentExamConsoleProps) {
  const fr = lang === 'fr';
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [index, setIndex] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Reset per attempt ID
  const attemptId = attempt?.id ?? null;
  useEffect(() => {
    setAnswers({});
    setFlagged({});
    setIndex(0);
    setConfirmOpen(false);
    setNowMs(Date.now());
  }, [attemptId]);

  // Countdown tick while attempt is open
  useEffect(() => {
    if (!attempt) return undefined;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [attempt]);

  const remainingSec = attempt
    ? Math.max(0, Math.floor((new Date(attempt.expiresAt).getTime() - nowMs) / 1000))
    : 0;
  const expired = !!attempt && remainingSec <= 0;
  const lowTime = !!attempt && remainingSec > 0 && remainingSec <= 180;

  const questions = attempt?.questions ?? [];
  const totalQ = questions.length;
  const currentQ = questions[index];
  const answeredCount = useMemo(
    () => questions.filter(q => answers[q.id] !== undefined).length,
    [questions, answers],
  );
  const flaggedCount = useMemo(
    () => questions.filter(q => flagged[q.id]).length,
    [questions, flagged],
  );

  // Active exam view
  if (attempt && currentQ) {
    const allAnswered = answeredCount === totalQ && totalQ > 0;
    const sectionId: ExamSectionId = currentQ.section ?? 'applied';
    const firstUnansweredIdx = questions.findIndex(q => answers[q.id] === undefined);

    return (
      <section className="lfc-exam-shell" aria-label={title}>
        <header className="lfc-exam-topbar">
          <div className="lfc-exam-titlewrap">
            <span className="lfc-exam-kind">
              {mode === 'final'
                ? (fr ? 'Examen final de parcours' : 'Final Path Examination')
                : (fr ? 'Évaluation de module' : 'Module Assessment')}
            </span>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <div className="lfc-exam-metrics">
            <div className="lfc-exam-stat">
              <small>{fr ? 'Réponses' : 'Answered'}</small>
              <strong>{answeredCount} / {totalQ}</strong>
            </div>
            <div className={`lfc-exam-timer${lowTime ? ' is-low' : ''}${expired ? ' is-expired' : ''}`}>
              <ClockCircleOutlined aria-hidden />
              <div>
                <small>{fr ? 'Temps restant' : 'Time left'}</small>
                <strong>{formatCountdown(remainingSec)}</strong>
              </div>
            </div>
          </div>
        </header>

        <div className="lfc-exam-grid">
          {/* Question Navigator Sidebar / Palette */}
          <aside className="lfc-nav-card" aria-label={fr ? 'Navigation des questions' : 'Question navigator'}>
            <div className="lfc-nav-head">
              <strong>{fr ? 'Questions' : 'Question map'}</strong>
              <span>{answeredCount}/{totalQ}</span>
            </div>
            <div className="lfc-nav-dots">
              {questions.map((q, qi) => {
                const isCur = qi === index;
                const isAns = answers[q.id] !== undefined;
                const isFlag = !!flagged[q.id];
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`lfc-qdot${isCur ? ' is-cur' : ''}${isAns ? ' is-ans' : ''}${isFlag ? ' is-flag' : ''}`}
                    onClick={() => { setConfirmOpen(false); setIndex(qi); }}
                    aria-label={`${fr ? 'Question' : 'Question'} ${qi + 1}`}
                    aria-current={isCur ? 'step' : undefined}
                  >
                    {qi + 1}
                    {isFlag && <i className="lfc-qdot-flag" aria-hidden />}
                  </button>
                );
              })}
            </div>
            <ul className="lfc-nav-legend">
              <li><i className="is-ans" /> {fr ? 'Répondue' : 'Answered'}</li>
              <li><i className="is-flag" /> {fr ? 'Marquée' : 'Flagged'}</li>
              <li><i className="is-idle" /> {fr ? 'À faire' : 'Unanswered'}</li>
            </ul>
            {allAnswered && !expired && (
              <button
                type="button"
                className="lp-btn lp-btn-primary lp-btn-sm lfc-nav-submit"
                disabled={busy}
                onClick={() => setConfirmOpen(true)}
              >
                {busy
                  ? (fr ? 'Correction…' : 'Grading…')
                  : (fr ? 'Remettre l’examen' : 'Submit exam')}
              </button>
            )}
          </aside>

          {/* Main Question Stage */}
          <div className="lfc-stage-card">
            <div className="lfc-stage-meta">
              <span className={`lfc-sec-pill is-${sectionId}`}>{SECTION_LABELS[lang][sectionId]}</span>
              <span className="lfc-stage-num">
                {fr ? `Question ${index + 1} sur ${totalQ}` : `Question ${index + 1} of ${totalQ}`}
              </span>
              <button
                type="button"
                className={`lfc-flag-btn${flagged[currentQ.id] ? ' is-on' : ''}`}
                onClick={() => setFlagged(prev => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))}
              >
                {flagged[currentQ.id] ? <FlagFilled aria-hidden /> : <FlagOutlined aria-hidden />}
                <span>{flagged[currentQ.id] ? (fr ? 'Marquée' : 'Flagged') : (fr ? 'Marquer' : 'Flag for review')}</span>
              </button>
            </div>

            {currentQ.audio && <QuestionRecording key={currentQ.id} audio={currentQ.audio} lang={lang} />}
            {currentQ.passage && (
              <div className="lfc-passage" lang="fr">
                <p className="lfc-passage-label">
                  {currentQ.passageTitle
                    ? examText(currentQ.passageTitle, lang)
                    : (fr ? 'Document de lecture' : 'Reading passage')}
                </p>
                <blockquote>{currentQ.passage}</blockquote>
              </div>
            )}

            <fieldset className="lfc-fieldset">
              <legend>{examText(currentQ.prompt, lang)}</legend>
              <div className="lfc-options-list">
                {currentQ.options.map((opt, oi) => {
                  const selected = answers[currentQ.id] === oi;
                  return (
                    <label key={oi} className={`lfc-opt-card${selected ? ' is-selected' : ''}`}>
                      <input
                        type="radio"
                        name={currentQ.id}
                        checked={selected}
                        disabled={busy || expired}
                        onChange={() => {
                          setConfirmOpen(false);
                          setAnswers(prev => ({ ...prev, [currentQ.id]: oi }));
                        }}
                      />
                      <span className="lfc-opt-letter">{LETTERS[oi] ?? String(oi + 1)}</span>
                      <span className="lfc-opt-text">{examText(opt, lang)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {confirmOpen && (
              <div className="lfc-confirm-box" role="region" aria-label={fr ? 'Confirmation de remise' : 'Confirm submission'}>
                <p>
                  <strong>{fr ? 'Prêt à remettre votre copie ?' : 'Ready to submit your answers?'}</strong>{' '}
                  {flaggedCount > 0
                    ? (fr
                        ? `Vous avez encore ${flaggedCount} question(s) marquée(s) pour révision.`
                        : `You still have ${flaggedCount} flagged question(s) marked for review.`)
                    : (fr
                        ? `Les ${totalQ} questions ont une réponse. La correction est immédiate.`
                        : `All ${totalQ} questions are answered. Grading is immediate.`)}
                </p>
                <div className="lfc-actions">
                  <button
                    type="button"
                    className="lp-btn lp-btn-primary"
                    disabled={!allAnswered || busy || expired}
                    onClick={() => void onSubmit(answers)}
                  >
                    {busy
                      ? (fr ? 'Correction en cours…' : 'Grading…')
                      : (fr ? 'Confirmer et voir le résultat' : 'Confirm & grade now')}
                  </button>
                  <button
                    type="button"
                    className="lp-btn lp-btn-ghost"
                    disabled={busy}
                    onClick={() => setConfirmOpen(false)}
                  >
                    {fr ? 'Continuer la révision' : 'Keep reviewing'}
                  </button>
                </div>
              </div>
            )}

            <footer className="lfc-stage-foot">
              <button
                type="button"
                className="lp-btn lp-btn-ghost"
                disabled={index === 0 || busy}
                onClick={() => { setConfirmOpen(false); setIndex(i => Math.max(0, i - 1)); }}
              >
                <ArrowLeftOutlined /> {fr ? 'Précédente' : 'Previous'}
              </button>

              <div className="lfc-stage-foot-right">
                {!allAnswered && firstUnansweredIdx >= 0 && firstUnansweredIdx !== index && (
                  <button
                    type="button"
                    className="lp-btn lp-btn-ghost"
                    onClick={() => setIndex(firstUnansweredIdx)}
                  >
                    {fr ? `Aller à Q${firstUnansweredIdx + 1}` : `Jump to Q${firstUnansweredIdx + 1}`}
                  </button>
                )}

                {index + 1 < totalQ ? (
                  <button
                    type="button"
                    className="lp-btn lp-btn-primary"
                    onClick={() => { setConfirmOpen(false); setIndex(i => Math.min(totalQ - 1, i + 1)); }}
                  >
                    {fr ? 'Suivante' : 'Next'} <ArrowRightOutlined />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="lp-btn lp-btn-primary"
                    disabled={!allAnswered || busy || expired}
                    onClick={() => setConfirmOpen(true)}
                  >
                    {busy
                      ? (fr ? 'Correction…' : 'Grading…')
                      : allAnswered
                        ? (fr ? 'Vérifier et remettre' : 'Review & submit')
                        : (fr ? `Il manque ${totalQ - answeredCount} réponse(s)` : `${totalQ - answeredCount} unanswered`)}
                  </button>
                )}
              </div>
            </footer>

            {expired && (
              <p className="lfc-error" style={{ marginTop: 14 }} role="alert">
                {fr
                  ? 'Le temps imparti pour cette tentative est écoulé. Rechargez pour démarrer une nouvelle tentative.'
                  : 'Time expired for this attempt. Refresh or start a new attempt.'}
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Post-submission Summary + Section Breakdown + Detailed Review
  if (result) {
    const scorePct = result.scorePercent ?? (result.total > 0 ? Math.round((result.correct * 100) / result.total) : 0);
    const items = review ?? [];
    const wrongCount = items.filter(x => !x.isCorrect).length;
    const shownItems = reviewFilter === 'wrong' ? items.filter(x => !x.isCorrect) : items;

    return (
      <section className="lfc-result-suite" aria-label={fr ? 'Résultat de l’évaluation' : 'Assessment results'}>
        <div className={`lfc-score-banner${result.passed ? ' is-pass' : ' is-fail'}`} role="status">
          <div className="lfc-score-ring-box">
            <strong>{scorePct}%</strong>
            <span>{result.correct} / {result.total}</span>
          </div>
          <div className="lfc-score-copy">
            <span className="lfc-score-pill">
              {result.passed ? <CheckCircleFilled /> : <CloseCircleFilled />}
              {result.passed
                ? (fr ? 'Seuil atteint · Validé' : 'Threshold met · Passed')
                : (fr ? 'Score insuffisant pour valider' : 'Passing score not reached yet')}
            </span>
            <h2>
              {result.passed
                ? (mode === 'final'
                    ? (fr ? 'Félicitations ! Examen final réussi' : 'Congratulations! Final Path Exam passed')
                    : (fr ? 'Module validé avec succès' : 'Module Assessment passed'))
                : (fr
                    ? `Encore un effort : ${result.passPercent}% requis pour valider`
                    : `${result.passPercent}% is required to validate this step`)}
            </h2>
            <p>
              {fr
                ? `Votre score est de ${scorePct}% (${result.correct} bonnes réponses sur ${result.total}). Seuil exigé : ${result.passPercent}%.`
                : `You scored ${scorePct}% (${result.correct} correct out of ${result.total}). Required pass mark: ${result.passPercent}%.`}
            </p>
            <div className="lfc-actions">
              {postResultActions}
              {onRetake && !result.passed && (
                <button type="button" className="lp-btn lp-btn-primary" disabled={busy} onClick={onRetake}>
                  <RedoOutlined /> {fr ? 'Retenter l’évaluation' : 'Try again'}
                </button>
              )}
            </div>
          </div>
        </div>

        {certificateSlot}

        {result.sectionBreakdown && result.sectionBreakdown.length > 0 && (
          <div className="lfc-panel lfc-breakdown-panel">
            <h3>
              <SafetyCertificateOutlined aria-hidden />{' '}
              {fr ? 'Analyse par compétence' : 'Competency breakdown by section'}
            </h3>
            <div className="lfc-breakdown-grid">
              {result.sectionBreakdown.map(sec => (
                <div key={sec.id} className="lfc-sec-bar-card">
                  <div className="lfc-sec-bar-top">
                    <span>{examText(sec.label, lang) || SECTION_LABELS[lang][sec.id]}</span>
                    <strong>{sec.correct}/{sec.total} ({sec.percent}%)</strong>
                  </div>
                  <div className="lfc-sec-bar-track" aria-hidden>
                    <i
                      className={sec.percent >= result.passPercent ? 'is-good' : 'is-warn'}
                      style={{ width: `${Math.max(4, sec.percent)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {items.length > 0 && (
          <div className="lfc-panel lfc-review-panel">
            <div className="lfc-review-head">
              <div>
                <h3>{fr ? 'Corrigé détaillé' : 'Detailed answer review'}</h3>
                <p className="lfc-subtle" style={{ margin: 0 }}>
                  {result.passed
                    ? (fr
                        ? 'Chaque question inclut votre réponse, la bonne réponse et l’explication.'
                        : 'Each item shows your response, the verified answer, and its explanation.')
                    : (fr
                        ? 'Pour préserver l’intégrité de l’examen avant réussite, les explications guident votre révision.'
                        : 'Explanations highlight key rules so you can review before your next attempt.')}
                </p>
              </div>
              {wrongCount > 0 && (
                <div className="lfc-review-tabs">
                  <button
                    type="button"
                    className={reviewFilter === 'all' ? 'is-on' : ''}
                    onClick={() => setReviewFilter('all')}
                  >
                    {fr ? `Tout (${items.length})` : `All (${items.length})`}
                  </button>
                  <button
                    type="button"
                    className={reviewFilter === 'wrong' ? 'is-on' : ''}
                    onClick={() => setReviewFilter('wrong')}
                  >
                    {fr ? `À revoir (${wrongCount})` : `To review (${wrongCount})`}
                  </button>
                </div>
              )}
            </div>

            <ol className="lfc-review-list">
              {shownItems.map((item, idx) => (
                <li key={item.id} className={`lfc-rev-item ${item.isCorrect ? 'is-ok' : 'is-bad'}`}>
                  <div className="lfc-rev-top">
                    <span className={`lfc-sec-pill is-${item.section}`}>{SECTION_LABELS[lang][item.section]}</span>
                    <span className="lfc-rev-verdict">
                      {item.isCorrect ? <CheckCircleFilled /> : <CloseCircleFilled />}
                      {item.isCorrect ? (fr ? 'Juste' : 'Correct') : (fr ? 'Incorrect' : 'Incorrect')}
                    </span>
                  </div>
                  <p className="lfc-rev-prompt">{idx + 1}. {examText(item.prompt, lang)}</p>
                  <div className="lfc-rev-answers">
                    <p>
                      <small>{fr ? 'Votre réponse :' : 'Your answer:'}</small>{' '}
                      <strong>{examText(item.chosenOption, lang)}</strong>
                    </p>
                    {!item.isCorrect && item.correctOption && (
                      <p className="is-key">
                        <small>{fr ? 'Bonne réponse :' : 'Correct answer:'}</small>{' '}
                        <strong>{examText(item.correctOption, lang)}</strong>
                      </p>
                    )}
                  </div>
                  {item.explain && (
                    <p className="lfc-rev-explain">{examText(item.explain, lang)}</p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>
    );
  }

  return null;
}
