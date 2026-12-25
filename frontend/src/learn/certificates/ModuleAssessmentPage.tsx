import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftOutlined, ArrowRightOutlined, CheckCircleFilled, ClockCircleOutlined,
  LockOutlined, PlayCircleFilled, QuestionCircleOutlined, SafetyCertificateOutlined,
} from '@ant-design/icons';
import { siteApi, type ApiError } from '../account/api';
import { AccessGate } from '../account/AccessGate';
import { errorText } from '../account/copy';
import { LoginTrackReminder } from '../account/LoginTrackReminder';
import { useAccount } from '../account/store';
import { levelPath } from '../levels';
import { moduleAssessmentPath, pathAssessmentPath } from '../paths';
import { Crumbs, LearnShell, LevelChip } from '../shell';
import { setStudyPath } from '../studyPath/activityStore';
import { goalById } from '../studyPath/copy';
import type { StudyGoalId } from '../studyPath/types';
import { UI } from '../ui';
import { tx, type Lang, type Level } from '../types';
import { loadQuizTexts } from '../../locale/packs';
import { AssessmentExamConsole } from './AssessmentExamConsole';
import {
  CERTIFICATES_API,
  examText,
  type AssessmentAttempt,
  type AssessmentResult,
  type ExamReviewItem,
  type ModuleAssessmentStatus,
  type ModuleSubmitResponse,
} from './model';
import { notifyMasteryUpdated } from './usePathMastery';
import { minutesText } from '../minutes';
import './certificates.css';

interface Props {
  lang: Lang;
  goal: StudyGoalId;
  level: Level;
  moduleId: string;
}

export default function ModuleAssessmentPage({ lang, goal, level, moduleId }: Props) {
  const fr = lang === 'fr';
  const account = useAccount();
  const path = moduleAssessmentPath(goal, level, moduleId, lang);
  const goalTitle = tx(goalById(goal).title, lang);

  return (
    <LearnShell
      lang={lang}
      alternates={{
        en: moduleAssessmentPath(goal, level, moduleId, 'en'),
        fr: moduleAssessmentPath(goal, level, moduleId, 'fr'),
      }}
      seo={{
        title: `${fr ? 'Évaluation du module' : 'Module Assessment'} · ${goalTitle} ${level}`,
        description: fr
          ? 'Validez ce module avec au moins 80 % pour débloquer le module suivant.'
          : 'Pass this module assessment to unlock the next module in your study path.',
        path,
        noindex: true,
      }}
    >
      <div className="lp-wrap lfc-workspace is-wide">
        <Crumbs
          lang={lang}
          items={[
            [UI[lang].learnHome, levelPath(level, lang)],
            [`${goalTitle} · ${level}`, levelPath(level, lang)],
            [fr ? 'Évaluation du module' : 'Module assessment'],
          ]}
        />
        <div className="lfc-heading">
          <div className="lfc-heading-row">
            <LevelChip level={level} size="sm" />
            <span className="lfc-goal-tag">{goalTitle}</span>
          </div>
          <h1>{fr ? 'Évaluation de maîtrise du module' : 'Module Mastery Assessment'}</h1>
          <p>
            {fr
              ? 'Chaque module du parcours doit être validé dans l’ordre avant de débloquer le suivant.'
              : 'Every module in your study path must be passed sequentially before unlocking the next module.'}
          </p>
        </div>

        {account.user ? (
          <ModuleAssessmentRunner key={`${account.user.id}-${goal}-${level}-${moduleId}`} lang={lang} goal={goal} level={level} moduleId={moduleId} />
        ) : account.status === 'unknown' && account.mode === null ? (
          <section className="lfc-panel"><p role="status">{fr ? 'Chargement de votre session…' : 'Loading your session…'}</p></section>
        ) : (
          <section className="lfc-panel">
            <h2>{fr ? 'Connexion requise pour passer cette évaluation' : 'Sign in to take this module assessment'}</h2>
            <p>
              {fr
                ? 'Vos résultats de module et le déblocage du module suivant sont enregistrés uniquement sur votre compte connecté.'
                : 'Your module score, next-module unlock, and certificate eligibility are saved to your learner account.'}
            </p>
            <LoginTrackReminder lang={lang} context="certificate" variant="banner" nextPath={path} />
            <Link className="lp-btn lp-btn-ghost lp-btn-sm" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
              <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to study path'}
            </Link>
          </section>
        )}
      </div>
    </LearnShell>
  );
}

function ModuleAssessmentRunner({ lang, goal, level, moduleId }: Props) {
  const fr = lang === 'fr';
  const endpoint = `${CERTIFICATES_API}/module/${goal}/${level}/${encodeURIComponent(moduleId)}`;
  const [status, setStatus] = useState<ModuleAssessmentStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState<AssessmentAttempt | null>(null);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [review, setReview] = useState<ExamReviewItem[] | null>(null);
  const [submitMeta, setSubmitMeta] = useState<Pick<ModuleSubmitResponse, 'nextModuleUnlocked' | 'finalExamUnlocked' | 'passedModulesCount' | 'totalModules'> | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    siteApi<ModuleAssessmentStatus>(endpoint)
      .then(loadQuizTexts)
      .then(data => {
        if (!active) return;
        setStatus(data);
        setLoading(false);
        setError('');
        if (data.activeAttempt) setAttempt(data.activeAttempt);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
        setError(fr ? 'Impossible de charger cette évaluation de module.' : 'Could not load this module assessment.');
      });
    return () => { active = false; };
  }, [endpoint, refresh, fr]);

  const startAttempt = async () => {
    setError('');
    setBusy(true);
    try {
      const res = await siteApi<{ attempt: AssessmentAttempt }>(`${endpoint}/start`, { body: {} }).then(loadQuizTexts);
      setResult(null);
      setReview(null);
      setSubmitMeta(null);
      setAttempt(res.attempt);
    } catch (reason) {
      const err = reason as ApiError;
      if (err?.code === 'MODULE_LOCKED') {
        setError(errorText(lang, err, fr ? 'Validez d’abord le module précédent.' : 'Pass the previous module assessment first.'));
      } else if (err?.code === 'PREMIUM_REQUIRED') {
        setError(fr ? 'Un accès Premium est requis après le Module 1.' : 'Premium access is required for modules after Module 1.');
      } else if (err?.code === 'ATTEMPT_LIMIT') {
        setError(fr ? 'Limite horaire atteinte pour ce module (6 tentatives / heure).' : 'Hourly limit reached for this module (6 attempts per hour).');
      } else {
        setError(errorText(lang, err, fr ? 'Impossible de démarrer l’évaluation.' : 'Could not start the module assessment.'));
      }
    } finally {
      setBusy(false);
    }
  };

  const submitAnswers = async (answers: Record<string, number>) => {
    if (!attempt) return;
    setError('');
    setBusy(true);
    try {
      const res = await siteApi<ModuleSubmitResponse>(
        `${CERTIFICATES_API}/module-assessment/${attempt.id}/submit`,
        { body: { answers } },
      ).then(loadQuizTexts);
      setAttempt(null);
      setResult(res.result);
      setReview(res.review ?? []);
      setSubmitMeta({
        nextModuleUnlocked: res.nextModuleUnlocked,
        finalExamUnlocked: res.finalExamUnlocked,
        passedModulesCount: res.passedModulesCount,
        totalModules: res.totalModules,
      });
      notifyMasteryUpdated();
      setRefresh(n => n + 1);
    } catch (reason) {
      const err = reason as ApiError;
      if (err?.code === 'ATTEMPT_EXPIRED') {
        setAttempt(null);
        setError(fr ? 'Cette tentative a expiré. Veuillez recommencer.' : 'This attempt expired. Please start a new attempt.');
      } else {
        setError(errorText(lang, err, fr ? 'Erreur lors de la correction.' : 'Could not grade your submission.'));
      }
    } finally {
      setBusy(false);
    }
  };

  if (loading && !status) {
    return <section className="lfc-panel"><p role="status">{fr ? 'Préparation de l’évaluation…' : 'Preparing module assessment…'}</p></section>;
  }

  if (!status) {
    return (
      <section className="lfc-panel">
        {error && <p className="lfc-error" role="alert">{error}</p>}
        <button type="button" className="lp-btn lp-btn-ghost" onClick={() => setRefresh(n => n + 1)}>
          {fr ? 'Réessayer' : 'Try again'}
        </button>
      </section>
    );
  }

  const mod = status.module;
  const modTitle = examText(mod.title, lang);

  if (attempt) {
    return (
      <>
        {error && <p className="lfc-error" role="alert">{error}</p>}
        <AssessmentExamConsole
          lang={lang}
          mode="module"
          title={`${fr ? 'Module' : 'Module'} ${mod.index} · ${modTitle}`}
          subtitle={fr ? `Seuil de validation : ${attempt.passPercent}%` : `Required pass mark: ${attempt.passPercent}%`}
          attempt={attempt}
          result={null}
          review={null}
          busy={busy}
          onSubmit={submitAnswers}
        />
      </>
    );
  }

  if (result) {
    return (
      <>
        {error && <p className="lfc-error" role="alert">{error}</p>}
        <AssessmentExamConsole
          lang={lang}
          mode="module"
          title={`${fr ? 'Module' : 'Module'} ${mod.index} · ${modTitle}`}
          attempt={null}
          result={result}
          review={review}
          busy={busy}
          onSubmit={submitAnswers}
          onRetake={() => void startAttempt()}
          postResultActions={
            <>
              {submitMeta?.finalExamUnlocked ? (
                <Link className="lp-btn lp-btn-primary" to={pathAssessmentPath(goal, level, lang)}>
                  <SafetyCertificateOutlined />{' '}
                  {status.certificatesEnabled
                    ? (fr ? 'Passer l’examen final du parcours' : 'Proceed to Final Path Exam')
                    : (fr ? 'Voir l’examen final (actuellement en pause)' : 'View Final Exam status')}
                  <ArrowRightOutlined />
                </Link>
              ) : submitMeta?.nextModuleUnlocked ? (
                <Link
                  className="lp-btn lp-btn-primary"
                  to={moduleAssessmentPath(goal, level, submitMeta.nextModuleUnlocked.id, lang)}
                >
                  {fr
                    ? `Module ${submitMeta.nextModuleUnlocked.index} débloqué : continuer`
                    : `Module ${submitMeta.nextModuleUnlocked.index} unlocked: Continue`}
                  <ArrowRightOutlined />
                </Link>
              ) : null}
              <Link className="lp-btn lp-btn-ghost" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
                <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to roadmap'}
              </Link>
            </>
          }
        />
      </>
    );
  }

  // Overview / Gate state before starting attempt
  return (
    <section className="lfc-panel lfc-brief-card">
      {error && <p className="lfc-error" role="alert">{error}</p>}

      <div className="lfc-brief-head">
        <div>
          <span className="lfc-sec-pill is-applied">
            {fr ? `Module ${mod.index} sur ${status.totalModules}` : `Module ${mod.index} of ${status.totalModules}`}
          </span>
          <h2 style={{ marginTop: 10 }}>{modTitle}</h2>
          {mod.theme && <p className="lfc-subtle" style={{ marginBottom: 0 }}>{examText(mod.theme, lang)}</p>}
        </div>
        {mod.passed ? (
          <span className="lfc-status-chip is-pass">
            <CheckCircleFilled /> {fr ? `Validé (${mod.bestPercent ?? mod.passPercent}%)` : `Passed (${mod.bestPercent ?? mod.passPercent}%)`}
          </span>
        ) : mod.unlocked ? (
          <span className="lfc-status-chip is-open">
            <PlayCircleFilled /> {fr ? 'Prêt pour l’évaluation' : 'Ready to take'}
          </span>
        ) : (
          <span className="lfc-status-chip is-locked">
            <LockOutlined /> {fr ? 'Verrouillé' : 'Locked'}
          </span>
        )}
      </div>

      <dl className="lfc-facts lfc-facts-4">
        <div>
          <dt><QuestionCircleOutlined aria-hidden /> {fr ? 'Questions' : 'Questions'}</dt>
          <dd>{status.questionCount}</dd>
        </div>
        <div>
          <dt><ClockCircleOutlined aria-hidden /> {fr ? 'Durée limite' : 'Time limit'}</dt>
          <dd>{minutesText(status.timeLimitMinutes, lang)}</dd>
        </div>
        <div>
          <dt><SafetyCertificateOutlined aria-hidden /> {fr ? 'Seuil requis' : 'Pass mark'}</dt>
          <dd>{status.passPercent}%</dd>
        </div>
        <div>
          <dt>{fr ? 'Meilleur score' : 'Your best'}</dt>
          <dd>{mod.bestPercent != null ? `${mod.bestPercent}%` : (fr ? 'Pas encore tenté' : 'Not taken')}</dd>
        </div>
      </dl>

      {!mod.unlocked && status.requiredModule && (
        <div className="lfc-gate-box">
          <p>
            <strong>{fr ? 'Module verrouillé dans le parcours séquentiel.' : 'This module is locked in the sequential path.'}</strong>{' '}
            {fr
              ? `Vous devez d’abord valider le Module ${status.requiredModule.index} (${examText(status.requiredModule.title, lang)}) avec au moins ${status.passPercent}%.`
              : `Pass Module ${status.requiredModule.index} (${examText(status.requiredModule.title, lang)}) with at least ${status.passPercent}% first.`}
          </p>
          <div className="lfc-actions">
            <Link className="lp-btn lp-btn-primary" to={moduleAssessmentPath(goal, level, status.requiredModule.id, lang)}>
              {fr ? `Passer l’évaluation du Module ${status.requiredModule.index}` : `Go to Module ${status.requiredModule.index} Assessment`}
              <ArrowRightOutlined />
            </Link>
            <Link className="lp-btn lp-btn-ghost" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
              {fr ? 'Retour au parcours' : 'Back to roadmap'}
            </Link>
          </div>
        </div>
      )}

      {mod.unlocked && status.accessRequired === 'premium' && (
        <AccessGate lang={lang} tier="premium" />
      )}

      {mod.unlocked && !status.accessRequired && (
        <div className="lfc-actions">
          <button type="button" className="lp-btn lp-btn-primary lp-btn-lg" disabled={busy} onClick={() => void startAttempt()}>
            <PlayCircleFilled />{' '}
            {busy
              ? (fr ? 'Chargement…' : 'Starting…')
              : mod.passed
                ? (fr ? 'Améliorer mon score' : 'Retake to improve score')
                : status.latest
                  ? (fr ? 'Retenter l’évaluation du module' : 'Retake module assessment')
                  : (fr ? 'Commencer l’évaluation du module' : 'Start module assessment')}
          </button>
          <Link className="lp-btn lp-btn-ghost" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
            <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to study path'}
          </Link>
          {status.allModulesPassed && (
            <Link className="lp-btn lp-btn-ghost" to={pathAssessmentPath(goal, level, lang)}>
              <SafetyCertificateOutlined /> {fr ? 'Examen final du parcours' : 'Final Path Exam'} <ArrowRightOutlined />
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
