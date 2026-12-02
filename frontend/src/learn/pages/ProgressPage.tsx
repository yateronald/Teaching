// /learn/my-progress/ and /fr/apprendre/ma-progression/: the learner dashboard.
// Today (daily goal, streak, words to review, mistakes to fix), the study path,
// certificates of completion, skills, courses, practice, consistency and history.
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRightOutlined, BookOutlined, CheckCircleFilled, CheckOutlined,
  CloudSyncOutlined, CompassOutlined, CrownFilled, CustomerServiceOutlined,
  DatabaseOutlined, DownloadOutlined, EditOutlined, FireFilled, LockOutlined,
  PlayCircleFilled, ReadOutlined, SafetyCertificateOutlined, SearchOutlined,
  StarFilled, SyncOutlined, ThunderboltOutlined, TrophyOutlined, WarningFilled,
} from '@ant-design/icons';
import { apiUrl, siteApi } from '../account/api';
import { resolveUserBadge } from '../account/identity';
import { LoginTrackReminder } from '../account/LoginTrackReminder';
import { accountPath } from '../account/paths';
import { useSyncStatus } from '../account/progressSync';
import { currentPlan, useAccount } from '../account/store';
import { certificateDate, certificateVerificationPath } from '../certificates/model';
import {
  AUTOSTART,
  hubPath,
  libraryPath,
  moduleAssessmentPath,
  placementPath,
  progressPath,
} from '../paths';
import { dictationPath } from '../practice/dictation/catalog';
import { listeningPath } from '../practice/listening/catalog';
import { readingPath } from '../practice/meta';
import {
  BADGES,
  mergeProgressLocal,
  resetProgress,
  setWeeklyGoal,
  useProgress,
  type Progress,
} from '../progress';
import { Crumbs, LearnShell, LevelChip, TeacherCta, useMounted } from '../shell';
import { mergePracticeLocal, useActivitySnapshot, useStudyPath } from '../studyPath/activityStore';
import { tx, type Lang } from '../types';
import { UI } from '../ui';
import {
  buildDashboardViewModel,
  formatShortDate,
  formatTimeStamp,
  type DashboardApiResponse,
  type SkillPerformanceRow,
  type TimelineGroup,
} from './progressModel';
import './progressDashboard.css';
import { TodayPanel } from '../habits/TodayPanel';
import { CanDoCard } from '../habits/CanDoCard';
import { InviteCard } from '../habits/InviteCard';
import { ShareCertificate } from '../habits/ShareCertificate';

const SKILL_ICON: Record<SkillPerformanceRow['id'], React.ReactNode> = {
  courses: <BookOutlined aria-hidden />,
  reading: <ReadOutlined aria-hidden />,
  listening: <CustomerServiceOutlined aria-hidden />,
  dictation: <EditOutlined aria-hidden />,
  games: <TrophyOutlined aria-hidden />,
};

export default function ProgressPage({ lang }: { lang: Lang }) {
  const fr = lang === 'fr';
  const ui = UI[lang];
  const pr = ui.progress;
  const p = useProgress();
  const mounted = useMounted();
  const savedPath = useStudyPath();
  const snap = useActivitySnapshot();
  const account = useAccount();
  const sync = useSyncStatus();
  const { pathname, search } = useLocation();

  const userId = account.user?.id ?? null;
  const ready = mounted && account.status !== 'unknown';
  const signedIn = ready && !!userId;
  const identity = resolveUserBadge(account, lang);
  const plan = currentPlan(account);

  const [serverState, setServerState] = useState<{ userId: number; data: DashboardApiResponse } | null>(null);
  const [dashRev, setDashRev] = useState(0);
  const [syncDrawerOpen, setSyncDrawerOpen] = useState(false);

  const [courseFilter, setCourseFilter] = useState<'all' | 'active' | 'done'>('all');
  const [courseLevelFilter, setCourseLevelFilter] = useState<string>('ALL');
  const [courseQuery, setCourseQuery] = useState('');
  const [showAllCourses, setShowAllCourses] = useState(false);

  const [practiceTab, setPracticeTab] = useState<'listening' | 'dictation' | 'reading' | 'games'>('listening');
  const [practiceTabPicked, setPracticeTabPicked] = useState(false);
  const [showAllPractice, setShowAllPractice] = useState(false);

  const [timelineGroup, setTimelineGroup] = useState<'all' | TimelineGroup>('all');
  const [showAllTimeline, setShowAllTimeline] = useState(false);
  const [expandedPaths, setExpandedPaths] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!userId) {
      setServerState(null);
      return;
    }
    let active = true;
    siteApi<DashboardApiResponse>('/learn/progress/dashboard')
      .then(data => {
        if (active) setServerState({ userId, data });
      })
      .catch(() => {
        // Keep local user-scoped snapshot intact if API temporarily unavailable.
      });
    return () => { active = false; };
  }, [userId, dashRev, sync.lastSyncedAt]);

  useEffect(() => {
    if (!userId || typeof window === 'undefined') return;
    const bump = () => setDashRev(n => n + 1);
    window.addEventListener('focus', bump);
    window.addEventListener('lfwn-mastery-update', bump);
    return () => {
      window.removeEventListener('focus', bump);
      window.removeEventListener('lfwn-mastery-update', bump);
    };
  }, [userId]);

  const activeServerData = serverState && serverState.userId === userId ? serverState.data : null;

  const effectiveProgress = useMemo<Progress>(
    () => (activeServerData?.progress ? mergeProgressLocal(p, activeServerData.progress) : p),
    [p, activeServerData],
  );

  const effectivePractice = useMemo(
    () => (activeServerData?.practice ? mergePracticeLocal(snap.practice, activeServerData.practice) : snap.practice),
    [snap.practice, activeServerData],
  );

  const vm = useMemo(
    () => buildDashboardViewModel({
      lang,
      progress: effectiveProgress,
      practice: effectivePractice,
      savedPath,
      serverData: activeServerData,
      modulePassPercentFallback: account.modulePassPercent,
      finalPassPercentFallback: account.finalPassPercent,
      certificatesEnabledFallback: account.certificatesEnabled,
    }),
    [
      lang,
      effectiveProgress,
      effectivePractice,
      savedPath,
      activeServerData,
      account.modulePassPercent,
      account.finalPassPercent,
      account.certificatesEnabled,
    ],
  );

  // Pick a non-empty practice tab automatically once data arrives unless user already clicked a tab.
  useEffect(() => {
    if (practiceTabPicked) return;
    if (vm.listening.length > 0) setPracticeTab('listening');
    else if (vm.dictations.length > 0) setPracticeTab('dictation');
    else if (vm.reading.length > 0) setPracticeTab('reading');
    else if (vm.games.some(g => g.played)) setPracticeTab('games');
  }, [practiceTabPicked, vm.listening.length, vm.dictations.length, vm.reading.length, vm.games]);

  const courseLevelsPresent = useMemo(() => {
    const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const found = new Set<string>();
    for (const c of vm.courses) {
      for (const lvl of order) {
        if (c.level.includes(lvl)) found.add(lvl);
      }
    }
    return order.filter(lvl => found.has(lvl));
  }, [vm.courses]);

  const filteredCourses = useMemo(() => {
    const q = courseQuery.trim().toLowerCase();
    return vm.courses.filter(c => {
      if (courseFilter === 'done' && !c.completed) return false;
      if (courseFilter === 'active' && c.completed) return false;
      if (courseLevelFilter !== 'ALL' && !c.level.includes(courseLevelFilter)) return false;
      if (q && !c.title.toLowerCase().includes(q) && !c.categoryName.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [vm.courses, courseFilter, courseLevelFilter, courseQuery]);

  const visibleCourses = showAllCourses ? filteredCourses : filteredCourses.slice(0, 8);

  const filteredTimeline = useMemo(() => {
    if (timelineGroup === 'all') return vm.timeline;
    return vm.timeline.filter(item => item.group === timelineGroup);
  }, [vm.timeline, timelineGroup]);
  const visibleTimeline = showAllTimeline ? filteredTimeline : filteredTimeline.slice(0, 8);

  const planLabel = account.mode === 'free'
    ? (fr ? 'Accès complet' : 'Full access')
    : plan === 'premium'
      ? 'Premium'
      : plan === 'standard'
        ? 'Standard'
        : (fr ? 'Compte gratuit' : 'Free account');

  const lastSavedClock = formatTimeStamp(vm.dbOverview.lastSavedAt ?? sync.lastSyncedAt, lang);

  const syncPill = (() => {
    if (sync.status === 'syncing' || sync.status === 'hydrating') {
      return {
        cls: 'is-syncing',
        icon: <SyncOutlined spin aria-hidden />,
        label: fr ? 'Enregistrement…' : 'Saving…',
      };
    }
    if (sync.status === 'offline' || sync.status === 'error' || sync.pendingChanges) {
      return {
        cls: 'is-warn',
        icon: <WarningFilled aria-hidden />,
        label: fr ? 'Pas encore enregistré · Réessayer' : 'Not saved yet · Retry',
      };
    }
    return {
      cls: 'is-saved',
      icon: <CloudSyncOutlined aria-hidden />,
      label: lastSavedClock
        ? (fr ? `Progression enregistrée · ${lastSavedClock}` : `Progress saved · ${lastSavedClock}`)
        : (fr ? 'Enregistré sur votre compte' : 'Saved to your account'),
    };
  })();

  const returnTo = `${pathname}${search}`;
  const greetingName = identity?.name || account.user?.first_name || '';

  const handleExportJson = () => {
    if (typeof window === 'undefined') return;
    const exportPayload = {
      exportedAt: new Date().toISOString(),
      account: account.user ? { id: account.user.id, email: account.user.email, name: greetingName } : null,
      studyPath: savedPath,
      progress: effectiveProgress,
      practice: effectivePractice,
      moduleMastery: activeServerData?.moduleMastery ?? [],
      certificates: activeServerData?.certificates ?? [],
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lfwn-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const weeklyGoalPct = Math.min(100, Math.round((vm.activeDaysThisWeek * 100) / Math.max(1, vm.weeklyGoal)));

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: progressPath('en'), fr: progressPath('fr') }}
      seo={{ title: pr.metaTitle, description: pr.sub, path: progressPath(lang), noindex: true }}
    >
      {/* ── Branded French-Navy Executive Masthead ── */}
      <section className="ld-hero" aria-labelledby="ld-title">
        <div className="lp-wrap">
          <div className="ld-hero-top">
            <Crumbs lang={lang} items={[[ui.learnHome, hubPath(lang)], [pr.title]]} />
            {signedIn && (
              <button
                type="button"
                className={`ld-sync-pill ${syncPill.cls}`}
                aria-expanded={syncDrawerOpen}
                onClick={() => setSyncDrawerOpen(v => !v)}
              >
                {syncPill.icon}
                <span>{syncPill.label}</span>
              </button>
            )}
          </div>

          {signedIn && syncDrawerOpen && (
            <div className="ld-db-drawer" role="region" aria-label={fr ? 'Progression enregistrée' : 'Saved progress'}>
              <div className="ld-db-drawer-head">
                <div>
                  <strong>
                    <DatabaseOutlined aria-hidden />{' '}
                    {vm.dbOverview.verified
                      ? (fr ? 'Votre progression est enregistrée sur votre compte' : 'Your progress is saved to your account')
                      : (fr ? 'Des changements attendent d’être enregistrés' : 'Some changes are waiting to be saved')}
                  </strong>
                  <span>
                    {lastSavedClock
                      ? (fr ? `Dernière sauvegarde confirmée à ${lastSavedClock}` : `Last confirmed save at ${lastSavedClock}`)
                      : (fr ? 'Chaque nouvelle activité est enregistrée automatiquement.' : 'Every completed activity saves automatically to your account.')}
                  </span>
                </div>
                <div className="ld-db-actions">
                  <button
                    type="button"
                    className="ld-db-btn"
                    onClick={() => { sync.retrySyncNow(); setDashRev(n => n + 1); }}
                  >
                    <SyncOutlined aria-hidden /> {fr ? 'Enregistrer maintenant' : 'Save now'}
                  </button>
                  <button type="button" className="ld-db-btn is-light" onClick={handleExportJson}>
                    <DownloadOutlined aria-hidden /> {fr ? 'Télécharger mes données' : 'Download my data'}
                  </button>
                </div>
              </div>
              <dl className="ld-db-stats">
                <div><dt>{fr ? 'Leçons et examens' : 'Lessons & finals'}</dt><dd>{vm.dbOverview.lessonsSaved}</dd></div>
                <div><dt>{fr ? 'Ateliers de pratique' : 'Practice labs'}</dt><dd>{vm.dbOverview.practiceSaved}</dd></div>
                <div><dt>{fr ? 'Quiz de modules' : 'Module quizzes'}</dt><dd>{vm.dbOverview.quizzesSaved}</dd></div>
                <div><dt>{fr ? 'Certificats' : 'Certificates'}</dt><dd>{vm.dbOverview.certificatesSaved}</dd></div>
                <div><dt>{fr ? 'Activités enregistrées' : 'Activities recorded'}</dt><dd>{vm.dbOverview.totalEvents}</dd></div>
              </dl>
            </div>
          )}

          <div className="ld-hero-grid">
            <div>
              {signedIn && (
                <div className="ld-identity-row">
                  <LevelChip level={vm.kpis.cefrLevel} size="sm" />
                  <span className={`ld-plan-chip${plan === 'premium' ? ' is-premium' : ''}`}>
                    {plan === 'premium' && <CrownFilled aria-hidden />}
                    {planLabel}
                  </span>
                </div>
              )}
              <h1 id="ld-title">
                {signedIn
                  ? (greetingName
                      ? (fr ? `Tableau de bord de ${greetingName}` : `${greetingName}'s Learning Dashboard`)
                      : (fr ? 'Votre tableau de bord' : 'Your Learning Dashboard'))
                  : (fr ? 'Tableau de bord de progression' : 'Learner Progress Dashboard')}
              </h1>
              <p className="ld-hero-sub">
                {signedIn
                  ? (fr
                      ? 'Vos cours, parcours, quiz de modules, ateliers et certificats sont enregistrés sur votre compte, sur tous vos appareils.'
                      : 'Your courses, study paths, module quizzes, practice and certificates are saved to your account, on all your devices.')
                  : (fr
                      ? 'Connectez-vous pour enregistrer vos cours, dictées, exercices d’écoute, modules et certificats sans jamais les perdre.'
                      : 'Sign in to save every course, dictation, listening lab, module quiz and certificate without losing your progress.')}
              </p>

              {signedIn && (
                <nav className="ld-cefr-ladder" aria-label={fr ? 'Progression CECRL' : 'CEFR progression ladder'}>
                  {vm.cefrLadder.map(step => (
                    <Link
                      key={step.level}
                      to={step.href}
                      className={`ld-ladder-step is-${step.status}`}
                      title={`${step.level} · ${step.name}`}
                    >
                      {step.hasCert && <SafetyCertificateOutlined aria-hidden />}
                      <span>{step.level}</span>
                    </Link>
                  ))}
                </nav>
              )}
            </div>

            {signedIn ? (
              <div className="ld-resume-box">
                <div>
                  <p className="ld-resume-k">{fr ? 'Reprendre votre étude' : 'Continue learning'}</p>
                  <p className="ld-resume-title">{vm.resumeTarget.label}</p>
                  <p className="ld-resume-sub">{vm.resumeTarget.subtitle}</p>
                </div>
                <Link
                  to={vm.resumeTarget.to}
                  state={vm.resumeTarget.autostart ? AUTOSTART : undefined}
                  className="ld-cta-crimson"
                >
                  <PlayCircleFilled aria-hidden />
                  <span>{fr ? 'Reprendre maintenant' : 'Continue now'}</span>
                  <ArrowRightOutlined aria-hidden />
                </Link>
              </div>
            ) : (
              <div className="ld-resume-box">
                <div>
                  <p className="ld-resume-k">{fr ? 'Compte apprenant gratuit' : 'Free learner account'}</p>
                  <p className="ld-resume-title">
                    {fr ? 'Ne perdez plus votre progression' : 'Save everything automatically'}
                  </p>
                  <p className="ld-resume-sub">
                    {fr
                      ? 'Créez un compte gratuit ou connectez-vous pour retrouver votre travail sur tous vos appareils.'
                      : 'Sign in or create a free account to keep your history across browsers and updates.'}
                  </p>
                </div>
                <div className="ld-hero-guest-btns">
                  <Link to={accountPath('signIn', lang, returnTo)} className="ld-cta-crimson">
                    {fr ? 'Se connecter' : 'Sign in'} <ArrowRightOutlined aria-hidden />
                  </Link>
                  <Link to={accountPath('signUp', lang, returnTo)} className="ld-cta-glass">
                    {fr ? 'Créer un compte' : 'Create account'}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {signedIn && (
            <dl className="ld-kpis">
              <div className="ld-kpi">
                <dt><ThunderboltOutlined className="is-c-navy" aria-hidden /> {pr.level}</dt>
                <dd>{vm.kpis.cefrLevel}</dd>
                <p className="ld-kpi-foot">
                  {vm.kpis.cefrSource === 'placement' && vm.kpis.placementScorePct !== null
                    ? <Link to={placementPath(lang)}>{fr ? 'Refaire le test de niveau' : 'Retake the level test'} →</Link>
                    : <Link to={placementPath(lang)}>{pr.takeTest} →</Link>}
                </p>
              </div>

              <div className="ld-kpi">
                <dt><StarFilled className="is-c-gold" aria-hidden /> {pr.xp}</dt>
                <dd>{vm.kpis.xp.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')}</dd>
                <p className="ld-kpi-foot">
                  {fr ? `${vm.badgesEarned}/${vm.badgesTotal} badges` : `${vm.badgesEarned}/${vm.badgesTotal} badges`}
                </p>
              </div>

              <div className="ld-kpi">
                <dt><FireFilled className="is-c-red" aria-hidden /> {pr.streak}</dt>
                <dd>{vm.kpis.currentStreak} {fr ? 'j' : 'd'}</dd>
                <p className="ld-kpi-foot">
                  {fr ? `Record : ${vm.kpis.bestStreak} j` : `Best: ${vm.kpis.bestStreak}d`}
                </p>
              </div>

              <div className="ld-kpi">
                <dt><CheckCircleFilled className="is-c-green" aria-hidden /> {fr ? 'Activités' : 'Activities'}</dt>
                <dd>{vm.kpis.totalActivities}</dd>
                <p className="ld-kpi-foot">
                  {fr
                    ? `${vm.kpis.coursesStarted} cours · ${vm.kpis.modulesPassed} modules`
                    : `${vm.kpis.coursesStarted} courses · ${vm.kpis.modulesPassed} modules`}
                </p>
              </div>

              <div className="ld-kpi">
                <dt><SafetyCertificateOutlined className="is-c-gold" aria-hidden /> {pr.certificates}</dt>
                <dd>{vm.kpis.certificatesCount}</dd>
                <p className="ld-kpi-foot">
                  {vm.kpis.certificatesCount > 0
                    ? (fr ? 'Certificats vérifiables' : 'Verifiable certificates')
                    : (fr ? 'Examen de parcours' : 'Path final exam')}
                </p>
              </div>
            </dl>
          )}
        </div>
      </section>

      {/* ── Guest View (Signed Out) ── */}
      {ready && !userId && (
        <section className="ld-body">
          <div className="lp-wrap ld-workspace">
            <div className="ld-main">
              <LoginTrackReminder lang={lang} context="progress" variant="banner" />

              <div className="ld-card">
                <div className="ld-card-head">
                  <div>
                    <h2>{fr ? 'Tout ce que votre compte sauvegarde pour vous' : 'Everything saved automatically once you sign in'}</h2>
                    <p className="ld-card-sub">
                      {fr
                        ? 'Sans connexion, votre travail disparaît quand vous quittez. Avec un compte gratuit, rien n’est jamais perdu.'
                        : 'Without signing in, your work resets when you leave. With a free account, every activity is stored permanently.'}
                    </p>
                  </div>
                  <Link to={hubPath(lang)} className="lp-btn lp-btn-ghost lp-btn-sm">
                    <CompassOutlined /> {fr ? 'Parcourir le catalogue' : 'Browse academy'}
                  </Link>
                </div>

                <div className="ld-guest-features">
                  <article className="ld-guest-feat">
                    <span className="ld-guest-ico"><BookOutlined /></span>
                    <div>
                      <h3>{fr ? 'Cours gratuits et Premium' : 'Free and Premium courses'}</h3>
                      <p>{fr ? 'Chaque leçon terminée, meilleur score et reprise exacte sont enregistrés sur votre profil.' : 'Every completed lesson, best score, and exact resume step stays saved to your profile.'}</p>
                    </div>
                  </article>
                  <article className="ld-guest-feat">
                    <span className="ld-guest-ico"><CompassOutlined /></span>
                    <div>
                      <h3>{fr ? 'Parcours guidés et quiz de modules' : 'Guided paths & module quizzes'}</h3>
                      <p>{fr ? `Validez chaque module à ${account.modulePassPercent}%+ dans l’ordre et débloquez l’examen final.` : `Pass each module quiz at ${account.modulePassPercent}%+ sequentially to unlock the final path exam.`}</p>
                    </div>
                  </article>
                  <article className="ld-guest-feat">
                    <span className="ld-guest-ico"><CustomerServiceOutlined /></span>
                    <div>
                      <h3>{fr ? 'Ateliers d’écoute, lecture et dictées' : 'Listening, reading & dictations'}</h3>
                      <p>{fr ? 'Vos notes sur 20, dialogues, entraînements de l’oreille et jeux alimentent vos statistiques.' : 'Your /20 dictation grades, dialogues, ear labs, reading texts, and games update your stats.'}</p>
                    </div>
                  </article>
                  <article className="ld-guest-feat">
                    <span className="ld-guest-ico"><SafetyCertificateOutlined /></span>
                    <div>
                      <h3>{fr ? 'Certificats de réussite' : 'Certificates of completion'}</h3>
                      <p>{fr ? 'Téléchargez votre certificat vérifiable par code QR dès que vous réussissez un parcours.' : 'Download verifiable PDF certificates with QR code lookup whenever you pass a path exam.'}</p>
                    </div>
                  </article>
                </div>
              </div>
            </div>

            <aside className="ld-rail">
              <TeacherCta lang={lang} compact />
            </aside>
          </div>
        </section>
      )}

      {/* ── Authenticated Executive Dashboard ── */}
      {signedIn && (
        <section className="ld-body">
          <div className="lp-wrap ld-workspace">
            <div className="ld-main">
              {/* Today: daily goal, streak, words to review, mistakes to fix, AI partner */}
              <TodayPanel lang={lang} streak={vm.kpis.currentStreak} />

              {/* 0. Certificates of completion (shown once earned) */}
              {vm.vaultCertificates.length > 0 && (
                <section className="ld-card ld-vault" aria-labelledby="ld-vault-h">
                  <div className="ld-card-head">
                    <div>
                      <span className="ld-kicker-red">
                        {fr ? 'Certificats vérifiables' : 'Verifiable certificates'}
                      </span>
                      <h2 id="ld-vault-h">{fr ? 'Vos certificats de réussite' : 'Your certificates of completion'}</h2>
                    </div>
                    <span className="ld-vault-count">
                      <SafetyCertificateOutlined aria-hidden /> {vm.vaultCertificates.length}
                    </span>
                  </div>

                  <div className="ld-vault-list">
                    {vm.vaultCertificates.map(v => {
                      const pct = Math.round((v.cert.correct * 100) / Math.max(1, v.cert.total));
                      return (
                        <article key={v.cert.id} className="ld-vault-card">
                          <div className="ld-vault-top">
                            <div className="ld-vault-seal" aria-hidden>
                              <SafetyCertificateOutlined />
                            </div>
                            <div className="ld-vault-meta">
                              <div className="ld-vault-title-row">
                                <LevelChip level={v.cert.level} size="sm" />
                                <h3>{v.pathTitle}</h3>
                                <span className="ld-vault-score">{pct}%</span>
                              </div>
                              <p>
                                {v.cert.recipient} · ID {v.cert.id} · {certificateDate(v.cert.issuedAt, lang === 'fr' ? 'fr-FR' : 'en-US')}
                              </p>
                            </div>
                          </div>

                          {v.sectionBreakdown.length > 0 && (
                            <ul className="ld-vault-breakdown" aria-label={fr ? 'Détail par section' : 'Section scores'}>
                              {v.sectionBreakdown.map(sec => (
                                <li key={sec.id}>
                                  <div className="ld-vault-sec-head">
                                    <span>{tx(sec.label, lang)}</span>
                                    <strong>{sec.correct}/{sec.total} ({sec.percent}%)</strong>
                                  </div>
                                  <div className="ld-bar is-ok">
                                    <i style={{ transform: `scaleX(${Math.max(0.04, sec.percent / 100)})` }} />
                                  </div>
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="ld-cert-actions">
                            {v.cert.ready && (
                              <a
                                href={apiUrl(v.pdfEndpoint)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ld-cta-crimson is-sm"
                              >
                                <DownloadOutlined /> {fr ? 'Télécharger PDF' : 'Download PDF'}
                              </a>
                            )}
                            <Link to={v.verifyHref} className="lp-btn lp-btn-ghost lp-btn-sm">
                              {fr ? 'Vérifier le certificat' : 'Verify certificate'}
                            </Link>
                            <Link to={v.finalHref} className="lp-btn lp-btn-ghost lp-btn-sm">
                              {fr ? 'Détail de l’examen' : 'View exam'}
                            </Link>
                          </div>
                          <ShareCertificate lang={lang} id={v.cert.id} pathTitle={v.pathTitle} level={v.cert.level} issuedAt={v.cert.issuedAt} />
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* What the learner can now do in French, module by module */}
              {(() => {
                const card = vm.pathCards.find(c => c.isActive) ?? vm.pathCards[0];
                return card ? <CanDoCard lang={lang} goal={card.goal} level={card.level} modules={card.modules} /> : null;
              })()}

              {/* 1. Performance by Skill Matrix + 3 Smart Coaching Insights */}
              <section className="ld-card" aria-labelledby="ld-skills-h">
                <div className="ld-card-head">
                  <div>
                    <span className="ld-kicker-red">
                      {fr ? 'Maîtrise globale' : 'Academic Mastery'}
                    </span>
                    <h2 id="ld-skills-h">{fr ? 'Performance par compétence' : 'Performance by area'}</h2>
                    <p className="ld-card-sub">
                      {fr ? 'Synthèse de vos résultats dans tous les domaines de l’académie.' : 'Your score averages and completed volume across all 5 learning areas.'}
                    </p>
                  </div>
                  <Link to={libraryPath(lang)} className="lx-link">
                    {fr ? 'Toute la bibliothèque' : 'Full library'} <ArrowRightOutlined aria-hidden />
                  </Link>
                </div>

                <div className="ld-skills">
                  {vm.skills.map(sk => {
                    const isBest = vm.strongestSkill?.id === sk.id && (sk.scorePct ?? 0) >= 75;
                    const isFocus = !isBest && vm.suggestedFocus?.id === sk.id;
                    return (
                      <Link key={sk.id} to={sk.href} className="ld-skill-row">
                        <span className="ld-skill-name">
                          <span className="ld-skill-ico">{SKILL_ICON[sk.id]}</span>
                          <strong>{sk.label}</strong>
                        </span>
                        <span className="ld-skill-track" aria-hidden>
                          <span
                            className={`ld-skill-fill${isBest ? ' is-strong' : isFocus ? ' is-focus' : ''}`}
                            style={{ transform: `scaleX(${sk.count > 0 ? Math.max(0.04, sk.barPct / 100) : 0})` }}
                          />
                        </span>
                        <span className="ld-skill-metric">
                          <b>{sk.metricLabel}</b>
                          <small>{sk.countLabel}</small>
                        </span>
                      </Link>
                    );
                  })}
                </div>

                {(vm.strongestSkill || vm.suggestedFocus || vm.nextMilestone) && (
                  <div className="ld-insights-3">
                    {vm.strongestSkill && (
                      <div className="ld-insight is-ok">
                        <div>
                          <span>{fr ? 'Point fort actuel' : 'Strongest area'}</span>
                          <strong>{vm.strongestSkill.label} · {vm.strongestSkill.metricLabel}</strong>
                        </div>
                        <Link to={vm.strongestSkill.href}>{fr ? 'Ouvrir' : 'Open'}</Link>
                      </div>
                    )}
                    {vm.suggestedFocus && (
                      <div className="ld-insight is-red">
                        <div>
                          <span>{fr ? 'Prochaine priorité' : 'Suggested focus'}</span>
                          <strong>
                            {vm.suggestedFocus.count === 0
                              ? (fr ? `Découvrir : ${vm.suggestedFocus.label}` : `Try ${vm.suggestedFocus.label}`)
                              : `${vm.suggestedFocus.label} · ${vm.suggestedFocus.metricLabel}`}
                          </strong>
                        </div>
                        <Link to={vm.suggestedFocus.href}>{fr ? 'Pratiquer' : 'Practise'}</Link>
                      </div>
                    )}
                    {vm.nextMilestone && (
                      <div className="ld-insight is-gold">
                        <div>
                          <span>{vm.nextMilestone.kicker}</span>
                          <strong>{vm.nextMilestone.title}</strong>
                        </div>
                        <Link to={vm.nextMilestone.href}>{vm.nextMilestone.actionLabel}</Link>
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* 2. Guided Paths, Module Mastery & Certificates */}
              <section className="ld-card" aria-labelledby="ld-paths-h">
                <div className="ld-card-head">
                  <div>
                    <span className="ld-kicker-red">
                      {fr ? 'Parcours structurés' : 'Guided Roadmap'}
                    </span>
                    <h2 id="ld-paths-h">{fr ? 'Parcours, modules et examens' : 'Study paths, modules & exams'}</h2>
                    <p className="ld-card-sub">
                      {fr
                        ? `Validez chaque quiz de module (${account.modulePassPercent}%+) pour débloquer l’examen final (${account.finalPassPercent}%+).`
                        : `Pass every module quiz (${account.modulePassPercent}%+) in order to unlock the final exam (${account.finalPassPercent}%+).`}
                    </p>
                  </div>
                  <Link to={hubPath(lang)} className="lp-btn lp-btn-ghost lp-btn-sm">
                    <CompassOutlined /> {fr ? 'Mon parcours' : 'Open My Path'}
                  </Link>
                </div>

                <div className="ld-paths">
                  {vm.pathCards.map(card => {
                    const nextMod = card.modules.find(m => m.unlocked && !m.passed) ?? null;
                    const pathKey = `${card.goal}:${card.level}`;
                    const isExpanded = Boolean(expandedPaths[pathKey]);
                    const lastActiveIdx = card.modules.reduce((idx, m, i) => (m.passed || m.unlocked ? i : idx), 0);
                    const collapsedCount = Math.min(card.modules.length, Math.max(10, lastActiveIdx + 3));
                    const hasMoreMods = card.modules.length > collapsedCount;
                    const shownModules = isExpanded ? card.modules : card.modules.slice(0, collapsedCount);
                    return (
                      <article key={pathKey} className={`ld-path-card${card.isActive ? ' is-active' : ''}`}>
                        <div className="ld-path-head">
                          <div className="ld-path-title">
                            <LevelChip level={card.level} size="sm" />
                            <h3>{card.goalTitle}</h3>
                            {card.isActive && (
                              <span className="ld-tag-active">{fr ? 'Parcours actif' : 'Active path'}</span>
                            )}
                          </div>
                          <Link to={card.pathHref} className="lx-link">
                            {fr ? 'Ouvrir le parcours' : 'Open path'} <ArrowRightOutlined aria-hidden />
                          </Link>
                        </div>

                        <div className="ld-path-meters">
                          <div>
                            <div className="ld-meter-label">
                              <span>{fr ? 'Activités du parcours' : 'Path steps completed'}</span>
                              <strong>{card.stepsDone}/{card.totalSteps} ({card.stepsPct}%)</strong>
                            </div>
                            <div className="ld-bar" role="progressbar" aria-valuenow={card.stepsPct} aria-valuemin={0} aria-valuemax={100}>
                              <i style={{ transform: `scaleX(${Math.max(card.stepsDone > 0 ? 0.03 : 0, card.stepsPct / 100)})` }} />
                            </div>
                          </div>
                          <div>
                            <div className="ld-meter-label">
                              <span>{fr ? 'Quiz de modules réussis' : 'Module quizzes passed'}</span>
                              <strong>{card.modulesPassed}/{card.totalModules}</strong>
                            </div>
                            <div className="ld-bar is-ok" role="progressbar" aria-valuenow={card.modulesPassed} aria-valuemin={0} aria-valuemax={Math.max(1, card.totalModules)}>
                              <i style={{ transform: `scaleX(${card.totalModules > 0 && card.modulesPassed > 0 ? card.modulesPassed / card.totalModules : 0})` }} />
                            </div>
                          </div>
                        </div>

                        {card.modules.length > 0 && (
                          <>
                            <ul className="ld-mod-strip" aria-label={fr ? 'Modules du parcours' : 'Path modules'}>
                              {shownModules.map(m => {
                                const href = moduleAssessmentPath(card.goal, card.level, m.id, lang);
                                return (
                                  <li key={m.id}>
                                    <Link
                                      to={href}
                                      className={`ld-mod-chip${m.passed ? ' is-passed' : !m.unlocked ? ' is-locked' : ''}`}
                                      title={m.title}
                                    >
                                      <span className="ld-mod-chip-top">
                                        <span>M{m.index}</span>
                                        {m.passed ? (
                                          <span><CheckOutlined aria-hidden /> {m.bestPercent ?? card.modulePassPercent}%</span>
                                        ) : !m.unlocked ? (
                                          <LockOutlined aria-hidden />
                                        ) : m.bestPercent !== null ? (
                                          <span>{m.bestPercent}%</span>
                                        ) : (
                                          <span>{m.stepsDone}/{m.stepsTotal}</span>
                                        )}
                                      </span>
                                      <small>{m.title}</small>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                            {hasMoreMods && (
                              <button
                                type="button"
                                className="ld-mod-toggle"
                                aria-expanded={isExpanded}
                                onClick={() => setExpandedPaths(prev => ({ ...prev, [pathKey]: !isExpanded }))}
                              >
                                {isExpanded
                                  ? (fr ? 'Afficher moins de modules' : 'Show fewer modules')
                                  : (fr ? `Voir tous les ${card.modules.length} modules` : `Show all ${card.modules.length} modules`)}
                              </button>
                            )}
                          </>
                        )}

                        {card.certificate ? (
                          <div className="ld-cert-banner is-earned">
                            <div className="ld-cert-info">
                              <SafetyCertificateOutlined aria-hidden />
                              <div>
                                <strong>
                                  {fr ? 'Certificat obtenu' : 'Certificate earned'} · {Math.round((card.certificate.correct * 100) / Math.max(1, card.certificate.total))}%
                                </strong>
                                <span>
                                  ID {card.certificate.id} · {certificateDate(card.certificate.issuedAt, lang === 'fr' ? 'fr-FR' : 'en-US')}
                                </span>
                              </div>
                            </div>
                            <div className="ld-cert-actions">
                              {card.certificate.ready && (
                                <a
                                  href={apiUrl(`/learn/certificates/${card.certificate.id}/pdf`)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ld-cta-crimson is-sm"
                                >
                                  <DownloadOutlined /> PDF
                                </a>
                              )}
                              <Link to={certificateVerificationPath(card.certificate.id)} className="lp-btn lp-btn-ghost lp-btn-sm">
                                {fr ? 'Vérifier' : 'Verify'}
                              </Link>
                              <Link to={card.finalHref} className="lp-btn lp-btn-ghost lp-btn-sm">
                                {fr ? 'Voir l’examen' : 'View exam'}
                              </Link>
                            </div>
                          </div>
                        ) : !card.certificatesEnabled ? (
                          <div className="ld-cert-banner">
                            <div className="ld-cert-info">
                              <SafetyCertificateOutlined aria-hidden />
                              <div>
                                <strong>{fr ? 'Certificats temporairement suspendus' : 'Certificates temporarily paused'}</strong>
                                <span>{fr ? 'Votre progression et vos modules validés restent sauvegardés.' : 'Your progress and passed module quizzes remain safely saved.'}</span>
                              </div>
                            </div>
                          </div>
                        ) : card.allModulesPassed ? (
                          <div className="ld-cert-banner is-ready">
                            <div className="ld-cert-info">
                              <SafetyCertificateOutlined aria-hidden />
                              <div>
                                <strong>{fr ? 'Tous les modules validés : examen final débloqué' : 'All modules passed: Final Exam unlocked'}</strong>
                                <span>
                                  {card.latestFinal
                                    ? (fr ? `Dernier essai : ${card.latestFinal.scorePercent}% (${card.finalPassPercent}% requis)` : `Latest attempt: ${card.latestFinal.scorePercent}% (${card.finalPassPercent}% required)`)
                                    : (fr ? `Obtenez ${card.finalPassPercent}%+ pour générer votre certificat PDF.` : `Score ${card.finalPassPercent}%+ to earn your PDF certificate of completion.`)}
                                </span>
                              </div>
                            </div>
                            <div className="ld-cert-actions">
                              <Link to={card.finalHref} className="ld-cta-crimson is-sm">
                                {fr ? 'Passer l’examen final' : 'Take final exam'} <ArrowRightOutlined />
                              </Link>
                            </div>
                          </div>
                        ) : (
                          <div className="ld-cert-banner">
                            <div className="ld-cert-info">
                              <LockOutlined aria-hidden />
                              <div>
                                <strong>
                                  {fr
                                    ? `Encore ${Math.max(1, card.totalModules - card.modulesPassed)} quiz de module à valider`
                                    : `${Math.max(1, card.totalModules - card.modulesPassed)} more module quiz${card.totalModules - card.modulesPassed === 1 ? '' : 'zes'} to unlock the final exam`}
                                </strong>
                                <span>
                                  {fr
                                    ? `Chaque module exige ${card.modulePassPercent}% minimum.`
                                    : `Each module quiz requires ${card.modulePassPercent}%+ to unlock the next module.`}
                                </span>
                              </div>
                            </div>
                            {nextMod && (
                              <div className="ld-cert-actions">
                                <Link
                                  to={moduleAssessmentPath(card.goal, card.level, nextMod.id, lang)}
                                  className="lp-btn lp-btn-ghost lp-btn-sm"
                                >
                                  {fr ? `Quiz Module ${nextMod.index}` : `Module ${nextMod.index} Quiz`} <ArrowRightOutlined />
                                </Link>
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* 3. Structured Courses Performance (Free & Premium) + Search & Level Filters */}
              <section className="ld-card" aria-labelledby="ld-courses-h">
                <div className="ld-card-head">
                  <div>
                    <span className="ld-kicker-red">
                      {fr ? 'Programme structuré' : 'Course Curriculum'}
                    </span>
                    <h2 id="ld-courses-h">{fr ? 'Vos cours suivis' : 'Course progress'}</h2>
                    <p className="ld-card-sub">
                      {fr
                        ? `${vm.courses.length} cours commencés · ${vm.kpis.coursesCompleted} terminés`
                        : `${vm.courses.length} courses started · ${vm.kpis.coursesCompleted} completed`}
                    </p>
                  </div>
                  <div className="ld-tabs" role="tablist" aria-label={fr ? 'Filtrer les cours' : 'Filter courses'}>
                    {([
                      ['all', fr ? `Tous (${vm.courses.length})` : `All (${vm.courses.length})`],
                      ['active', fr ? 'En cours' : 'In progress'],
                      ['done', fr ? 'Terminés' : 'Completed'],
                    ] as const).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={courseFilter === key}
                        className={`ld-tab${courseFilter === key ? ' is-on' : ''}`}
                        onClick={() => setCourseFilter(key)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {vm.courses.length > 0 && (
                  <div className="ld-course-toolbar">
                    <label className="ld-search-box">
                      <SearchOutlined aria-hidden />
                      <input
                        type="search"
                        value={courseQuery}
                        onChange={e => setCourseQuery(e.target.value)}
                        placeholder={fr ? 'Rechercher un cours...' : 'Filter courses by title...'}
                        aria-label={fr ? 'Rechercher un cours' : 'Filter courses'}
                      />
                    </label>
                    {courseLevelsPresent.length > 1 && (
                      <div className="ld-lvl-pills" role="group" aria-label={fr ? 'Filtrer par niveau' : 'Filter by level'}>
                        <button
                          type="button"
                          className={`ld-lvl-pill${courseLevelFilter === 'ALL' ? ' is-on' : ''}`}
                          onClick={() => setCourseLevelFilter('ALL')}
                        >
                          {fr ? 'Tous' : 'All'}
                        </button>
                        {courseLevelsPresent.map(lvl => (
                          <button
                            key={lvl}
                            type="button"
                            className={`ld-lvl-pill${courseLevelFilter === lvl ? ' is-on' : ''}`}
                            onClick={() => setCourseLevelFilter(lvl)}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {filteredCourses.length === 0 ? (
                  <div className="ld-empty-box">
                    <p>
                      {vm.courses.length === 0
                        ? (fr ? 'Vous n’avez pas encore commencé de cours structuré.' : 'You have not started a structured course yet.')
                        : (fr ? 'Aucun cours ne correspond à votre recherche.' : 'No courses match this filter.')}
                    </p>
                    <Link to={libraryPath(lang)} className="lp-btn lp-btn-primary lp-btn-sm">
                      {fr ? 'Explorer les cours' : 'Browse courses'} <ArrowRightOutlined />
                    </Link>
                  </div>
                ) : (
                  <>
                    <ul className="ld-course-list">
                      {visibleCourses.map(c => (
                        <li key={c.id} className="ld-course-row">
                          <Link to={c.href}>
                            <LevelChip level={c.level} size="sm" />
                            <span className="ld-course-main">
                              <strong>{c.title}</strong>
                              <span className="ld-course-meta">
                                <span>{c.categoryName}</span>
                                <span>· {c.tier === 'premium' ? 'Premium' : (fr ? 'Gratuit' : 'Free')}</span>
                                {c.avgLessonPct !== null && (
                                  <span>· {fr ? `Moy. ${c.avgLessonPct}%` : `Avg ${c.avgLessonPct}%`}</span>
                                )}
                                {c.lastAt > 0 && <span>· {formatShortDate(c.lastAt, lang)}</span>}
                              </span>
                            </span>
                            <span className="ld-course-bar">
                              <small>
                                <span>{c.doneCount}/{c.lessonCount} {fr ? 'leçons' : 'lessons'}</span>
                                <span>{c.pct}%</span>
                              </small>
                              <span className={`ld-bar${c.completed ? ' is-ok' : ''}`}>
                                <i style={{ transform: `scaleX(${Math.max(c.doneCount > 0 ? 0.04 : 0, c.pct / 100)})` }} />
                              </span>
                            </span>
                            <span className={`ld-score-pill${c.completed ? ' is-ok' : ''}`}>
                              {c.finalPassed
                                ? `${fr ? 'Réussi' : 'Passed'} ${c.finalBestPct ?? 100}%`
                                : c.completed
                                  ? (fr ? 'Terminé' : 'Completed')
                                  : `${c.doneCount}/${c.lessonCount}`}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {filteredCourses.length > 8 && (
                      <button
                        type="button"
                        className="ld-mod-toggle"
                        onClick={() => setShowAllCourses(v => !v)}
                      >
                        {showAllCourses
                          ? (fr ? 'Afficher moins de cours' : 'Show fewer courses')
                          : (fr ? `Voir tous les ${filteredCourses.length} cours` : `Show all ${filteredCourses.length} courses`)}
                      </button>
                    )}
                  </>
                )}
              </section>

              {/* 4. Practice Studios & Daily Games Breakdown */}
              <section className="ld-card" aria-labelledby="ld-prac-h">
                <div className="ld-card-head">
                  <div>
                    <span className="ld-kicker-red">
                      {fr ? 'Ateliers et entraînement' : 'Practice Studios'}
                    </span>
                    <h2 id="ld-prac-h">{fr ? 'Ateliers de pratique et jeux' : 'Practice labs & mini-games'}</h2>
                    <p className="ld-card-sub">
                      {fr ? 'Historique détaillé de vos exercices d’écoute, dictées, lectures et jeux.' : 'Detailed records across listening dialogues, ear labs, dictations, reading, and games.'}
                    </p>
                  </div>
                  <div className="ld-tabs" role="tablist" aria-label={fr ? 'Onglets de pratique' : 'Practice breakdown tabs'}>
                    {([
                      ['listening', `${fr ? 'Écoute' : 'Listening'} (${vm.listening.length})`],
                      ['dictation', `${fr ? 'Dictées' : 'Dictation'} (${vm.dictations.length})`],
                      ['reading', `${fr ? 'Lecture' : 'Reading'} (${vm.reading.length})`],
                      ['games', `${fr ? 'Jeux' : 'Games'} (${vm.games.filter(g => g.played).length}/5)`],
                    ] as const).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={practiceTab === key}
                        className={`ld-tab${practiceTab === key ? ' is-on' : ''}`}
                        onClick={() => {
                          setPracticeTabPicked(true);
                          setPracticeTab(key);
                          setShowAllPractice(false);
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {practiceTab === 'listening' && (
                  vm.listening.length === 0 ? (
                    <div className="ld-empty-box">
                      <p>{fr ? 'Aucun exercice d’écoute terminé pour le moment.' : 'No listening exercises completed yet.'}</p>
                      <Link to={listeningPath(lang)} className="lp-btn lp-btn-ghost lp-btn-sm">
                        {fr ? 'Ouvrir l’atelier d’écoute' : 'Open listening studio'} <ArrowRightOutlined />
                      </Link>
                    </div>
                  ) : (
                    <>
                      <ul className="ld-prac-list">
                        {(showAllPractice ? vm.listening : vm.listening.slice(0, 10)).map(row => (
                          <li key={row.id} className="ld-prac-row">
                            <Link to={row.href}>
                              <LevelChip level={row.level} size="sm" />
                              <span className="ld-prac-title">
                                <strong>{row.title}</strong>
                                <small>{row.kindLabel}{row.at > 0 ? ` · ${formatShortDate(row.at, lang)}` : ''}</small>
                              </span>
                              <span className={`ld-score-pill${row.pct >= 80 ? ' is-ok' : ''}`}>{row.scoreLabel} ({row.pct}%)</span>
                              <ArrowRightOutlined aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {vm.listening.length > 10 && (
                        <button type="button" className="ld-mod-toggle" onClick={() => setShowAllPractice(v => !v)}>
                          {showAllPractice ? (fr ? 'Réduire' : 'Show fewer') : (fr ? `Voir les ${vm.listening.length} exercices` : `Show all ${vm.listening.length} items`)}
                        </button>
                      )}
                    </>
                  )
                )}

                {practiceTab === 'dictation' && (
                  vm.dictations.length === 0 ? (
                    <div className="ld-empty-box">
                      <p>{fr ? 'Aucune dictée corrigée pour le moment.' : 'No graded dictations recorded yet.'}</p>
                      <Link to={dictationPath(lang)} className="lp-btn lp-btn-ghost lp-btn-sm">
                        {fr ? 'Faire une dictée' : 'Start a dictation'} <ArrowRightOutlined />
                      </Link>
                    </div>
                  ) : (
                    <>
                      <ul className="ld-prac-list">
                        {(showAllPractice ? vm.dictations : vm.dictations.slice(0, 10)).map(row => (
                          <li key={row.id} className="ld-prac-row">
                            <Link to={row.href}>
                              <LevelChip level={row.level} size="sm" />
                              <span className="ld-prac-title">
                                <strong>{row.title}</strong>
                                <small>{row.attempts} {fr ? 'essai(s)' : 'attempt(s)'} · {formatShortDate(row.at, lang)}</small>
                              </span>
                              <span className={`ld-score-pill${row.grade >= 16 ? ' is-ok' : ''}`}>{row.grade}/20 ({row.pct}%)</span>
                              <ArrowRightOutlined aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {vm.dictations.length > 10 && (
                        <button type="button" className="ld-mod-toggle" onClick={() => setShowAllPractice(v => !v)}>
                          {showAllPractice ? (fr ? 'Réduire' : 'Show fewer') : (fr ? `Voir les ${vm.dictations.length} dictées` : `Show all ${vm.dictations.length} dictations`)}
                        </button>
                      )}
                    </>
                  )
                )}

                {practiceTab === 'reading' && (
                  vm.reading.length === 0 ? (
                    <div className="ld-empty-box">
                      <p>{fr ? 'Aucun texte ni mission de lecture enregistré pour le moment.' : 'No reading texts or missions recorded yet.'}</p>
                      <Link to={readingPath(lang)} className="lp-btn lp-btn-ghost lp-btn-sm">
                        {fr ? 'Ouvrir l’atelier lecture' : 'Open reading studio'} <ArrowRightOutlined />
                      </Link>
                    </div>
                  ) : (
                    <>
                      <ul className="ld-prac-list">
                        {(showAllPractice ? vm.reading : vm.reading.slice(0, 10)).map(row => (
                          <li key={row.id} className="ld-prac-row">
                            <Link to={row.href}>
                              <LevelChip level={row.level} size="sm" />
                              <span className="ld-prac-title">
                                <strong>{row.title}</strong>
                                <small>{row.kindLabel}{row.at > 0 ? ` · ${formatShortDate(row.at, lang)}` : ''}</small>
                              </span>
                              <span className={`ld-score-pill${row.pct >= 80 ? ' is-ok' : ''}`}>{row.scoreLabel}</span>
                              <ArrowRightOutlined aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {vm.reading.length > 10 && (
                        <button type="button" className="ld-mod-toggle" onClick={() => setShowAllPractice(v => !v)}>
                          {showAllPractice ? (fr ? 'Réduire' : 'Show fewer') : (fr ? `Voir les ${vm.reading.length} lectures` : `Show all ${vm.reading.length} items`)}
                        </button>
                      )}
                    </>
                  )
                )}

                {practiceTab === 'games' && (
                  <ul className="ld-prac-list">
                    {vm.games.map(g => (
                      <li key={g.id} className="ld-prac-row">
                        <Link to={g.href}>
                          <span className="ld-tag-active">{g.level}</span>
                          <span className="ld-prac-title">
                            <strong>{g.title}</strong>
                            <small>{g.statusLabel}</small>
                          </span>
                          <span className={`ld-score-pill${g.played ? ' is-ok' : ''}`}>{g.bestLabel}</span>
                          <ArrowRightOutlined aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>

            {/* ── Right Rail: Weekly Goal + 12-Week Heatmap, Filtered Timeline, Badges, Tutor CTA ── */}
            <aside className="ld-rail">
              <section className="ld-card" aria-labelledby="ld-cal-h">
                <div className="ld-card-head" style={{ marginBottom: 12 }}>
                  <div>
                    <h2 id="ld-cal-h">{fr ? 'Régularité d’étude' : 'Study consistency'}</h2>
                    <p className="ld-card-sub">
                      {fr ? '12 dernières semaines' : 'Last 12 weeks'}
                    </p>
                  </div>
                </div>

                {/* Weekly Study Goal Selector & Meter */}
                <div className="ld-goal-box">
                  <div className="ld-goal-head">
                    <span>
                      {fr ? 'Objectif hebdo :' : 'Weekly goal:'}{' '}
                      <strong>{vm.activeDaysThisWeek}/{vm.weeklyGoal} {fr ? 'j' : 'days'}</strong>
                    </span>
                    <div className="ld-goal-pills" role="group" aria-label={fr ? 'Objectif de jours par semaine' : 'Days per week goal'}>
                      {[3, 5, 7].map(n => (
                        <button
                          key={n}
                          type="button"
                          className={`ld-goal-pill${vm.weeklyGoal === n ? ' is-on' : ''}`}
                          onClick={() => setWeeklyGoal(n)}
                        >
                          {n}{fr ? 'j' : 'd'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="ld-bar is-ok" role="progressbar" aria-valuenow={weeklyGoalPct} aria-valuemin={0} aria-valuemax={100}>
                    <i style={{ transform: `scaleX(${Math.max(vm.activeDaysThisWeek > 0 ? 0.05 : 0, weeklyGoalPct / 100)})` }} />
                  </div>
                </div>

                {/* 12-Week Multi-Intensity Heatmap */}
                <div className="ld-cal-12w" aria-label={fr ? 'Régularité d’étude' : 'Study consistency'}>
                  {vm.calendarDays.map(c => (
                    <i
                      key={c.dateKey}
                      data-level={c.intensity}
                      className={`ld-cal-cell${c.active ? ' is-on' : ''}${c.isToday ? ' is-today' : ''}${c.isFuture ? ' is-future' : ''}`}
                      title={c.isFuture
                        ? c.dateKey
                        : fr
                          ? `${c.dateKey} · ${c.count} activité${c.count > 1 ? 's' : ''}`
                          : `${c.dateKey} · ${c.count} ${c.count === 1 ? 'activity' : 'activities'}`}
                    />
                  ))}
                </div>

                <div className="ld-cal-legend" aria-hidden>
                  <span>{fr ? 'Moins' : 'Less'}</span>
                  <div className="ld-cal-swatches">
                    <i data-level="0" />
                    <i data-level="1" />
                    <i data-level="2" />
                    <i data-level="3" />
                    <i data-level="4" />
                  </div>
                  <span>{fr ? 'Plus' : 'More'}</span>
                </div>

                <div className="ld-cal-stats">
                  <span>{fr ? 'Jours actifs (12 sem.) :' : 'Active (12 wks):'} <strong>{vm.kpis.activeDays84}/84</strong></span>
                  <span>{fr ? 'Record :' : 'Best streak:'} <strong>{vm.kpis.bestStreak}{fr ? ' j' : 'd'}</strong></span>
                </div>
              </section>

              <section className="ld-card" aria-labelledby="ld-tl-h">
                <div className="ld-card-head" style={{ marginBottom: 10 }}>
                  <div>
                    <h2 id="ld-tl-h">{fr ? 'Activité récente' : 'Recent activity'}</h2>
                    <p className="ld-card-sub">
                      {fr ? 'Vos dernières leçons, pratiques et évaluations.' : 'Your latest lessons, practice and exams.'}
                    </p>
                  </div>
                </div>

                <div className="ld-tl-filters" role="tablist" aria-label={fr ? 'Filtrer l’activité' : 'Filter activity'}>
                  {([
                    ['all', fr ? 'Tout' : 'All'],
                    ['courses', fr ? 'Cours' : 'Courses'],
                    ['practice', fr ? 'Ateliers' : 'Practice'],
                    ['exams', fr ? 'Examens' : 'Exams'],
                  ] as const).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={timelineGroup === key}
                      className={`ld-tl-filter${timelineGroup === key ? ' is-on' : ''}`}
                      onClick={() => { setTimelineGroup(key); setShowAllTimeline(false); }}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {visibleTimeline.length === 0 ? (
                  <p className="lx-note" style={{ margin: 0 }}>
                    {fr ? 'Aucune activité dans ce filtre pour le moment.' : 'No recorded activities match this filter yet.'}
                  </p>
                ) : (
                  <>
                    <ol className="ld-timeline">
                      {visibleTimeline.map(item => (
                        <li key={item.key} className="ld-tl-item">
                          <Link to={item.to}>
                            <div style={{ minWidth: 0 }}>
                              <span className="ld-tl-kind">{item.kindLabel}</span>
                              <strong className="ld-tl-title">{item.title}</strong>
                              <span className="ld-tl-date">
                                {item.subtitle ? `${item.subtitle} · ` : ''}{formatShortDate(item.at, lang)}
                              </span>
                            </div>
                            <div className="ld-tl-right">
                              {item.badgeText && (
                                <span className={`ld-score-pill${item.badgeTone === 'ok' ? ' is-ok' : ''}`}>{item.badgeText}</span>
                              )}
                              {item.xp ? <span className="ld-tl-xp">+{item.xp} XP</span> : null}
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ol>
                    {filteredTimeline.length > 8 && (
                      <button
                        type="button"
                        className="ld-mod-toggle"
                        onClick={() => setShowAllTimeline(v => !v)}
                      >
                        {showAllTimeline
                          ? (fr ? 'Afficher moins' : 'Show fewer')
                          : (fr ? `Voir tout (${filteredTimeline.length})` : `Show all (${filteredTimeline.length})`)}
                      </button>
                    )}
                  </>
                )}
              </section>

              <section className="ld-card" aria-labelledby="ld-badges-h">
                <div className="ld-card-head" style={{ marginBottom: 12 }}>
                  <div>
                    <h2 id="ld-badges-h">{pr.badges}</h2>
                    <p className="ld-card-sub">{vm.badgesEarned}/{vm.badgesTotal}</p>
                  </div>
                </div>
                <ul className="ld-badges">
                  {BADGES.map(b => {
                    const has = effectiveProgress.badges.includes(b);
                    return (
                      <li key={b} className={`ld-badge${has ? ' is-on' : ''}`}>
                        <span className="ld-badge-star" aria-hidden>★</span>
                        <div>
                          <strong>{ui.badges[b][0]}</strong>
                          <small>{ui.badges[b][1]}</small>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <InviteCard lang={lang} />

              <TeacherCta lang={lang} compact />

              {vm.hasAnyActivity && (
                <div className="ld-reset-row">
                  <button
                    type="button"
                    className="ld-reset-btn"
                    onClick={() => {
                      if (window.confirm(
                        fr
                          ? 'Effacer vos résultats de cours, votre historique de pratique et votre série ? Les certificats déjà obtenus restent sur votre compte.'
                          : 'Reset your course scores, practice history and streak? Certificates you already earned stay on your account.',
                      )) {
                        resetProgress();
                      }
                    }}
                  >
                    {pr.reset}
                  </button>
                </div>
              )}
            </aside>
          </div>
        </section>
      )}
    </LearnShell>
  );
}
