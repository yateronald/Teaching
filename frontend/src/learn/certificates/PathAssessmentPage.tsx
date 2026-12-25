import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftOutlined, ArrowRightOutlined, CheckCircleFilled, ClockCircleOutlined,
  DownloadOutlined, LockOutlined, PauseCircleOutlined, PlayCircleFilled,
  QuestionCircleOutlined, SafetyCertificateOutlined, TrophyOutlined,
} from '@ant-design/icons';
import { apiUrl, siteApi, type ApiError } from '../account/api';
import { AccessGate } from '../account/AccessGate';
import { errorText } from '../account/copy';
import { LoginTrackReminder } from '../account/LoginTrackReminder';
import { useAccount } from '../account/store';
import { BRAND_LOGO } from '../../components/Landing/landingContent';
import { levelPath } from '../levels';
import { moduleAssessmentPath, pathAssessmentPath } from '../paths';
import { Crumbs, LearnShell, LevelChip } from '../shell';
import { setStudyPath } from '../studyPath/activityStore';
import { goalById } from '../studyPath/copy';
import { isCanadaExamGoal, type StudyGoalId } from '../studyPath/types';
import { UI } from '../ui';
import { tx, type Lang, type Level } from '../types';
import { dateTag } from '../../locale/core';
import { loadQuizTexts } from '../../locale/packs';
import { AssessmentExamConsole } from './AssessmentExamConsole';
import {
  CERTIFICATES_API,
  certificateDate,
  certificateVerificationPath,
  examText,
  type AssessmentAttempt,
  type AssessmentResult,
  type AssessmentStatus,
  type EarnedCertificate,
  type ExamReviewItem,
  type FinalSubmitResponse,
} from './model';
import { notifyMasteryUpdated, usePathMastery } from './usePathMastery';
import { minutesText } from '../minutes';
import './certificates.css';

interface Props {
  lang: Lang;
  goal: StudyGoalId;
  level: Level;
}

export default function PathAssessmentPage({ lang, goal, level }: Props) {
  const fr = lang === 'fr';
  const account = useAccount();
  const path = pathAssessmentPath(goal, level, lang);
  const title = tx(goalById(goal).title, lang);

  return (
    <LearnShell
      lang={lang}
      alternates={{
        en: pathAssessmentPath(goal, level, 'en'),
        fr: pathAssessmentPath(goal, level, 'fr'),
      }}
      seo={{
        title: `${fr ? 'Examen final du parcours' : 'Path Final Examination'} · ${title} ${level}`,
        description: fr
          ? 'Validez chaque module du parcours puis passez l’examen final pour obtenir votre certificat.'
          : 'Complete all module assessments and pass the comprehensive final exam to earn your certificate of completion.',
        path,
        noindex: true,
      }}
    >
      <div className="lp-wrap lfc-workspace is-wide">
        <Crumbs
          lang={lang}
          items={[
            [UI[lang].learnHome, levelPath(level, lang)],
            [`${title} · ${level}`, levelPath(level, lang)],
            [fr ? 'Examen final et certificat' : 'Final exam & certificate'],
          ]}
        />
        <header className="lfc-heading">
          <div className="lfc-heading-row">
            <LevelChip level={level} size="sm" />
            <span className="lfc-goal-tag">{title}</span>
          </div>
          <h1>{fr ? 'Examen final du parcours et certificat' : 'Path Final Examination & Certificate'}</h1>
          <p>
            {fr
              ? 'Évaluation certifiante en quatre volets (grammaire, vocabulaire, compréhension écrite et français appliqué) réservée aux apprenants ayant validé chaque module.'
              : 'Four-part certification exam (grammar, vocabulary, reading comprehension, and applied French) unlocked once every module in the path has been passed.'}
          </p>
        </header>

        {account.user ? (
          <Assessment key={`${account.user.id}-${goal}-${level}`} lang={lang} goal={goal} level={level} />
        ) : account.status === 'unknown' && account.mode === null ? (
          <section className="lfc-panel"><p role="status">{fr ? 'Chargement de votre compte…' : 'Loading your account…'}</p></section>
        ) : (
          <section className="lfc-panel">
            <h2>{fr ? 'Connectez-vous pour passer l’examen final et obtenir le certificat' : 'Sign in to take the final exam and earn your certificate'}</h2>
            <p>
              {fr
                ? 'Votre certificat nominatif, le suivi de vos modules et la vérification publique par QR code sont liés à votre compte connecté.'
                : 'Your named certificate, module requirements and public QR verification record are tied to your signed-in learner account.'}
            </p>
            <LoginTrackReminder lang={lang} context="certificate" variant="banner" nextPath={path} />
            <Link className="lp-btn lp-btn-ghost lp-btn-sm" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
              <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to the study path'}
            </Link>
          </section>
        )}
      </div>
    </LearnShell>
  );
}

function Assessment({ lang, goal, level }: Props) {
  const fr = lang === 'fr';
  const account = useAccount();
  const mastery = usePathMastery(goal, level);
  const endpoint = `${CERTIFICATES_API}/assessment/${goal}/${level}`;
  const [status, setStatus] = useState<AssessmentStatus | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState<AssessmentAttempt | null>(null);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [review, setReview] = useState<ExamReviewItem[] | null>(null);

  const certificate = status?.certificate ?? null;

  useEffect(() => {
    let active = true;
    siteApi<AssessmentStatus>(endpoint).then(loadQuizTexts).then(data => {
      if (!active) return;
      setStatus(data);
      setError('');
      if (data.activeAttempt && !data.certificate) setAttempt(data.activeAttempt);
    }, () => {
      if (active) setError(fr ? 'Impossible de charger l’examen final.' : 'We could not load your final exam status. Please try again.');
    });
    return () => { active = false; };
  }, [endpoint, refresh, account.certificatesEnabled, account.modulePassPercent, account.finalPassPercent, account.mode, account.access.level, fr]);

  const perform = async (operation: () => Promise<void>) => {
    setError('');
    setBusy(true);
    try {
      await operation();
    } catch (reason) {
      const err = reason as ApiError;
      const code = err?.code;
      if (code === 'CERTIFICATES_DISABLED') {
        setError(fr
          ? 'La délivrance des certificats et les examens finaux sont temporairement suspendus par l’administrateur.'
          : 'Final exams and new certificates are currently paused by the administrator.');
        setRefresh(n => n + 1);
      } else if (code === 'MODULES_INCOMPLETE') {
        setError(errorText(lang, err, fr
          ? 'Validez tous les modules du parcours avant de commencer l’examen final.'
          : 'Pass every module assessment in this study path before starting the final exam.'));
        setRefresh(n => n + 1);
      } else if (code === 'ATTEMPT_EXPIRED') {
        setAttempt(null);
        setError(fr ? 'Cette tentative a expiré. Commencez un nouvel examen.' : 'This attempt expired. Start a new exam.');
      } else if (code === 'ATTEMPT_LIMIT') {
        setError(fr ? 'Vous avez atteint la limite horaire de tentatives (4 par heure).' : 'You have reached the hourly attempt limit for this path (4 per hour).');
      } else if (code === 'PREMIUM_REQUIRED') {
        setError(fr ? 'Un accès Premium est requis pour passer l’examen final.' : 'Premium access is required to take a path final exam.');
      } else if (code === 'NAME_REQUIRED') {
        setError(errorText(lang, err, fr ? 'Ajoutez votre prénom et votre nom sur votre compte.' : 'Add your first and last name to your account first.'));
      } else {
        setError(errorText(lang, err, fr ? 'Une erreur est survenue. Veuillez réessayer.' : 'Something went wrong. Please try again.'));
      }
    } finally {
      setBusy(false);
    }
  };

  const start = () => perform(async () => {
    const next = await siteApi<{ attempt: AssessmentAttempt } | { certificate: EarnedCertificate }>(`${endpoint}/start`, { body: {} }).then(loadQuizTexts);
    if ('certificate' in next) {
      setStatus(prev => prev ? { ...prev, certificate: next.certificate } : prev);
    } else {
      setResult(null);
      setReview(null);
      setAttempt(next.attempt);
    }
  });

  const submit = (answers: Record<string, number>) => perform(async () => {
    if (!attempt) return;
    const next = await siteApi<FinalSubmitResponse>(
      `${CERTIFICATES_API}/assessment/${attempt.id}/submit`,
      { body: { answers } },
    ).then(loadQuizTexts);
    setAttempt(null);
    setResult(next.result);
    setReview(next.review ?? []);
    if (next.certificate) {
      setStatus(prev => prev ? { ...prev, certificate: next.certificate } : prev);
    }
    notifyMasteryUpdated();
    setRefresh(n => n + 1);
  });

  const retryArchive = () => certificate && perform(async () => {
    const next = await siteApi<{ certificate: EarnedCertificate }>(`${CERTIFICATES_API}/${certificate.id}/archive`, { body: {} });
    setStatus(prev => prev ? { ...prev, certificate: next.certificate } : prev);
  });

  const goalTitle = tx(goalById(goal).title, lang);

  if (!status) {
    return (
      <>
        {error && <p className="lfc-error" role="alert">{error}</p>}
        <section className="lfc-panel">
          {error
            ? <button className="lp-btn lp-btn-ghost" onClick={() => setRefresh(v => v + 1)}>{fr ? 'Réessayer' : 'Try again'}</button>
            : <p role="status">{fr ? 'Chargement de votre bilan de parcours…' : 'Loading your final assessment status…'}</p>}
        </section>
      </>
    );
  }

  // Active timed exam console
  if (attempt && !certificate) {
    return (
      <>
        {error && <p className="lfc-error" role="alert">{error}</p>}
        <AssessmentExamConsole
          lang={lang}
          mode="final"
          title={`${goalTitle} · ${level}`}
          subtitle={fr
            ? `${status.questionCount} questions · Seuil de réussite : ${attempt.passPercent}%`
            : `${status.questionCount} questions · Required score: ${attempt.passPercent}%`}
          attempt={attempt}
          result={null}
          review={null}
          busy={busy}
          onSubmit={submit}
        />
      </>
    );
  }

  // Post-submission review (works cleanly both if newly passed with certificate OR failed)
  if (result) {
    return (
      <>
        {error && <p className="lfc-error" role="alert">{error}</p>}
        <AssessmentExamConsole
          lang={lang}
          mode="final"
          title={`${goalTitle} · ${level}`}
          attempt={null}
          result={result}
          review={review}
          busy={busy}
          onSubmit={submit}
          onRetake={status.certificatesEnabled && status.allModulesPassed && status.canStart && !certificate ? () => void start() : undefined}
          certificateSlot={certificate ? <CertificateCard certificate={certificate} lang={lang} busy={busy} retry={retryArchive} /> : null}
          postResultActions={
            <Link className="lp-btn lp-btn-ghost" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
              <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to roadmap'}
            </Link>
          }
        />
      </>
    );
  }

  // Certificate already earned earlier
  if (certificate) {
    return (
      <>
        {error && <p className="lfc-error" role="alert">{error}</p>}
        <CertificateCard certificate={certificate} lang={lang} busy={busy} retry={retryArchive} />
        <div className="lfc-actions" style={{ marginTop: 18 }}>
          <Link className="lp-btn lp-btn-ghost" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
            <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to study path'}
          </Link>
        </div>
      </>
    );
  }

  const modulesList = mastery.status?.modules ?? [];
  const nextUnlockedIncomplete = modulesList.find(m => m.unlocked && !m.passed)
    ?? (status.missingModules[0] ? { id: status.missingModules[0].id, index: status.missingModules[0].index } : null);

  return (
    <div className="lfc-stack">
      {error && <p className="lfc-error" role="alert">{error}</p>}

      {!status.certificatesEnabled && (
        <section className="lfc-paused-banner" role="status">
          <PauseCircleOutlined aria-hidden />
          <div>
            <strong>
              {fr
                ? 'Examens finaux et certificats temporairement suspendus'
                : 'Final path exams and new certificates are currently paused'}
            </strong>
            <p>
              {fr
                ? 'L’équipe pédagogique effectue une mise à jour sur ce programme. Vous pouvez continuer à valider vos modules et consulter vos acquis; l’examen final reprendra dès réactivation.'
                : 'An administrator has temporarily paused final exams and certificate issuance (for example during maintenance). You can still complete and pass every module assessment meanwhile.'}
            </p>
          </div>
        </section>
      )}

      {status.latest && (
        <div className={`lfc-result${status.latest.passed ? ' is-verified' : ''}`} role="status">
          <TrophyOutlined />
          <span>
            {status.latest.passed
              ? (fr ? 'Dernière tentative : réussie' : 'Latest attempt: Passed')
              : (fr ? 'Dernière tentative : seuil non atteint' : 'Latest attempt: Score below threshold')}
          </span>
          <strong>
            {status.latest.correct}/{status.latest.total} ({status.latest.scorePercent ?? Math.round((status.latest.correct * 100) / status.latest.total)}%)
          </strong>
        </div>
      )}

      {/* Module Mastery Prerequisite Checklist */}
      <section className="lfc-panel">
        <div className="lfc-brief-head">
          <div>
            <h2>
              {fr
                ? `Prérequis : validation de tous les modules (${status.passedModulesCount}/${status.totalModules})`
                : `Prerequisite: Module Assessments (${status.passedModulesCount}/${status.totalModules} passed)`}
            </h2>
            <p style={{ marginBottom: 0 }}>
              {fr
                ? `Chaque module du parcours doit obtenir au moins ${status.modulePassPercent} % pour débloquer le suivant et accéder à l’examen final.`
                : `Pass each module assessment sequentially with at least ${status.modulePassPercent}% to unlock the next module and qualify for the Final Path Exam.`}
            </p>
          </div>
          <span className={`lfc-status-chip ${status.allModulesPassed ? 'is-pass' : 'is-open'}`}>
            {status.allModulesPassed ? <CheckCircleFilled /> : <LockOutlined />}
            {status.passedModulesCount}/{status.totalModules}
          </span>
        </div>

        <progress
          className="lfc-mod-progress"
          value={status.passedModulesCount}
          max={Math.max(1, status.totalModules)}
          aria-label={fr ? 'Modules validés' : 'Modules passed'}
        />

        {modulesList.length > 0 && (
          <ul className="lfc-checklist">
            {modulesList.map(m => {
              const title = examText(m.title, lang);
              const href = moduleAssessmentPath(goal, level, m.id, lang);
              return (
                <li key={m.id} className={`lfc-check-row ${m.passed ? 'is-pass' : m.unlocked ? 'is-open' : 'is-locked'}`}>
                  <span className="lfc-check-num">
                    {m.passed ? <CheckCircleFilled /> : m.unlocked ? m.index : <LockOutlined />}
                  </span>
                  <div className="lfc-check-copy">
                    <strong>{fr ? 'Module' : 'Module'} {m.index} · {title}</strong>
                    <small>
                      {m.passed
                        ? (fr ? `Validé (${m.bestPercent ?? m.passPercent}%)` : `Passed (${m.bestPercent ?? m.passPercent}%)`)
                        : m.unlocked
                          ? (m.bestPercent != null
                              ? (fr ? `Meilleur : ${m.bestPercent}% (${status.modulePassPercent}% requis)` : `Best: ${m.bestPercent}% (${status.modulePassPercent}% required)`)
                              : (fr ? `Prêt · ${status.modulePassPercent}% requis` : `Ready · ${status.modulePassPercent}% required`))
                          : (fr ? `Verrouillé · Validez le Module ${m.index - 1}` : `Locked · Pass Module ${m.index - 1} first`)}
                    </small>
                  </div>
                  {m.unlocked ? (
                    <Link to={href} className={`lp-btn lp-btn-sm ${m.passed ? 'lp-btn-ghost' : 'lp-btn-primary'}`}>
                      {m.passed ? (fr ? 'Revoir' : 'Review') : (fr ? 'Passer' : 'Take quiz')} <ArrowRightOutlined />
                    </Link>
                  ) : (
                    <span className="lfc-locked-lbl"><LockOutlined /> {fr ? 'Verrouillé' : 'Locked'}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Final Examination Blueprint & Action Card */}
      <section className="lfc-panel">
        <h2>{fr ? 'Format de l’examen final' : 'Final Examination Blueprint'}</h2>
        {isCanadaExamGoal(goal) && <p>{fr
          ? 'Cette évaluation du parcours combine des enregistrements, des textes et des questions sur les stratégies à l’écrit et à l’oral.'
          : 'This path assessment combines recorded listening, reading passages, and questions about writing and speaking strategies.'}</p>}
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
            <dt><SafetyCertificateOutlined aria-hidden /> {fr ? 'Seuil certificat' : 'Final pass mark'}</dt>
            <dd>{status.passPercent}%</dd>
          </div>
          <div>
            <dt>{fr ? 'Modules validés' : 'Modules passed'}</dt>
            <dd>{status.passedModulesCount}/{status.totalModules} ({status.modulePassPercent}%+)</dd>
          </div>
        </dl>

        {status.sections && status.sections.length > 0 && (
          <div className="lfc-blueprint">
            {status.sections.map(sec => (
              <div key={sec.id} className="lfc-bp-cell">
                <span className={`lfc-sec-pill is-${sec.id}`}>{tx(sec.label, lang)}</span>
                <strong>{sec.target} {fr ? 'questions' : 'questions'}</strong>
              </div>
            ))}
          </div>
        )}

        {!status.canStart ? (
          <AccessGate lang={lang} tier="premium" />
        ) : !status.certificatesEnabled ? (
          <div className="lfc-actions">
            <button type="button" className="lp-btn lp-btn-primary" disabled>
              <PauseCircleOutlined /> {fr ? 'Examen final en pause (administrateur)' : 'Final exam paused by administrator'}
            </button>
            <Link className="lp-btn lp-btn-ghost" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
              <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to roadmap'}
            </Link>
          </div>
        ) : !status.allModulesPassed ? (
          <div className="lfc-gate-box">
            <p>
              {fr
                ? `Il reste ${status.totalModules - status.passedModulesCount} module(s) à valider avec au moins ${status.modulePassPercent} % avant d’ouvrir l’examen final.`
                : `Complete the remaining ${status.totalModules - status.passedModulesCount} module assessment(s) at ${status.modulePassPercent}%+ to unlock the Final Path Exam.`}
            </p>
            <div className="lfc-actions">
              {nextUnlockedIncomplete && (
                <Link
                  className="lp-btn lp-btn-primary"
                  to={moduleAssessmentPath(goal, level, nextUnlockedIncomplete.id, lang)}
                >
                  {fr
                    ? `Passer l’évaluation du Module ${nextUnlockedIncomplete.index}`
                    : `Start Module ${nextUnlockedIncomplete.index} Assessment`}
                  <ArrowRightOutlined />
                </Link>
              )}
              <Link className="lp-btn lp-btn-ghost" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
                <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to roadmap'}
              </Link>
            </div>
          </div>
        ) : (
          <div className="lfc-actions">
            <button type="button" className="lp-btn lp-btn-primary lp-btn-lg" disabled={busy} onClick={() => void start()}>
              <PlayCircleFilled />{' '}
              {busy
                ? (fr ? 'Préparation de l’examen…' : 'Preparing exam…')
                : status.activeAttempt
                  ? (fr ? 'Reprendre l’examen final' : 'Resume Final Path Exam')
                  : (fr ? 'Commencer l’examen final' : 'Start Final Path Exam')}
            </button>
            <Link className="lp-btn lp-btn-ghost" to={levelPath(level, lang)} onClick={() => setStudyPath(goal, level)}>
              <ArrowLeftOutlined /> {fr ? 'Retour au parcours' : 'Back to study path'}
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

function CertificateCard({ certificate, lang, busy, retry }: {
  certificate: EarnedCertificate;
  lang: Lang;
  busy: boolean;
  retry: () => void;
}) {
  const fr = lang === 'fr';
  const scorePct = certificate.scorePercent ?? (certificate.total > 0 ? Math.round((certificate.correct * 100) / certificate.total) : 0);
  const locale = dateTag(fr ? 'fr' : 'en');

  return (
    <section className="lfc-panel lfc-earned">
      <img src={BRAND_LOGO} alt="" width="64" height="64" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <h2><SafetyCertificateOutlined /> {fr ? 'Certificat de réussite du parcours' : 'Certificate of Learning Path Completion'}</h2>
        <p style={{ marginBottom: 6 }}>
          <strong>{certificate.recipient}</strong> · {certificate.pathTitle} · {certificate.level}
        </p>
        <p className="lfc-subtle" style={{ marginBottom: 14 }}>
          {certificate.id} · {certificateDate(certificate.issuedAt, locale)}
        </p>
        <dl className="lfc-facts lfc-facts-4">
          <div>
            <dt>{fr ? 'Score examen final' : 'Final exam score'}</dt>
            <dd>{scorePct}% ({certificate.correct}/{certificate.total})</dd>
          </div>
          <div>
            <dt>{fr ? 'Seuil requis' : 'Required threshold'}</dt>
            <dd>{certificate.passPercent}%</dd>
          </div>
          {certificate.modulesTotal != null && (
            <div>
              <dt>{fr ? 'Modules validés' : 'Modules mastered'}</dt>
              <dd>{certificate.modulesPassed ?? certificate.modulesTotal}/{certificate.modulesTotal} ({certificate.modulePassPercent ?? 80}%+)</dd>
            </div>
          )}
          <div>
            <dt>{fr ? 'Statut PDF' : 'Archive status'}</dt>
            <dd>{certificate.ready ? (fr ? 'Prêt' : 'Verified PDF ready') : (fr ? 'Préparation…' : 'Preparing…')}</dd>
          </div>
        </dl>
        <p role="status">
          {certificate.ready
            ? (fr ? 'Votre certificat PDF est prêt au téléchargement et vérifiable en ligne.' : 'Your PDF certificate is ready to download and can be verified online.')
            : (fr ? 'Votre certificat a été enregistré. Le PDF est en cours de génération.' : 'Your certificate has been recorded. The PDF archive is being generated.')}
        </p>
        <div className="lfc-actions">
          {certificate.ready ? (
            <>
              <a className="lp-btn lp-btn-primary" href={apiUrl(`${CERTIFICATES_API}/${certificate.id}/pdf`)}>
                <DownloadOutlined /> {fr ? 'Télécharger le PDF' : 'Download PDF'}
              </a>
              <Link className="lp-btn lp-btn-ghost" to={certificateVerificationPath(certificate.id)}>
                {fr ? 'Voir la fiche de vérification' : 'View verification record'}
              </Link>
            </>
          ) : (
            <button type="button" className="lp-btn lp-btn-ghost" disabled={busy} onClick={retry}>
              {fr ? 'Actualiser le statut PDF' : 'Check PDF status'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
