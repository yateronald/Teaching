// Centerpiece Guided Study Roadmap (Step 2 & Step 3 of Architecture #2).
// Reusable across BOTH the Free Courses Hub (/learn/) and every CEFR Level Classroom (/learn/level/<lv>/).
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightOutlined, BookOutlined, CheckCircleFilled, CheckOutlined,
  ClockCircleOutlined, CrownFilled, CustomerServiceOutlined, DownOutlined, EditOutlined,
  LockOutlined, PauseCircleOutlined, PlayCircleFilled, ReadOutlined, RocketOutlined,
  SafetyCertificateOutlined, ThunderboltOutlined, TrophyOutlined, UpOutlined,
} from '@ant-design/icons';
import { stepTier } from '../access';
import { LoginTrackReminder } from '../account/LoginTrackReminder';
import { accountPath } from '../account/paths';
import { openPremiumModal } from '../account/premiumModal';
import { LockActionPill, PremiumInfoWidget } from '../account/PremiumWidget';
import { isTierLocked, useAccount } from '../account/store';
import { usePathMastery } from '../certificates/usePathMastery';
import { imageUrl } from '../categories';
import { LEVEL_COPY, levelPath } from '../levels';
import { AUTOSTART, moduleAssessmentPath, pathAssessmentPath } from '../paths';
import { readingPath } from '../practice/meta';
import { listeningPath } from '../practice/listening/catalog';
import { dictationPath } from '../practice/dictation/catalog';
import { TEXTS } from '../practice/meta';
import { MISSIONS } from '../practice/missions';
import { DIALOGUES } from '../practice/dialogues/meta';
import { EAR } from '../practice/ear/meta';
import { LISTENING } from '../practice/listening/catalog';
import { DICTATIONS } from '../practice/dictation/catalog';
import { LevelChip, useDemo } from '../shell';
import { LEVELS, tx, type Lang, type Level } from '../types';
import { getCourseVideo, hasCourseVideo } from '../video/courseVideos';
import { VideoMark } from '../video/VideoMark';
import { getStepCompletion, useActivitySnapshot } from '../studyPath/activityStore';
import { STEP_KIND_LABEL, STUDY_COPY, goalById } from '../studyPath/copy';
import type { StudyPlan, StudyStep, StudyStepKind } from '../studyPath/types';
import { stepImage } from '../studyPath/stepImage';
import { useProgress } from '../progress';
import { useSyncStatus } from '../account/progressSync';
import { markCelebrated } from '../habits/store';
import { ModuleCelebration } from '../habits/ModuleCelebration';
import { minutesText } from '../minutes';
import './roadmap.css';

const KIND_ICON: Record<StudyStepKind, ReactNode> = {
  course: <BookOutlined />,
  listen: <CustomerServiceOutlined />,
  read: <ReadOutlined />,
  write: <EditOutlined />,
  game: <PlayCircleFilled />,
  checkpoint: <ThunderboltOutlined />,
};

/** A course that can also be watched; in a levelled course, only the levels its video teaches. */
const hasVideo = ({ source }: StudyStep) => (source.type === 'ladder'
  ? !!getCourseVideo(source.id)?.parts.some(p => p.lessonId === `${source.id}-${LEVELS.indexOf(source.level) + 1}`)
  : source.type === 'course' && hasCourseVideo(source.id));

interface StudyRoadmapProps {
  lang: Lang;
  plan: StudyPlan;
  mounted: boolean;
  /** Optional callback when learner clicks "Start Level [Next] Path" (Hub updates state; LevelPage navigates). */
  onAdvanceLevel?: (next: Level) => void;
  /** Show compact "Pick up where you left off" link inside the header when available. */
  showResumeLink?: boolean;
  /** Show "Open [Level] Classroom" secondary link (useful on Hub, hidden on LevelPage itself). */
  showClassroomLink?: boolean;
}

export function StudyRoadmap({
  lang,
  plan,
  mounted,
  onAdvanceLevel,
  showResumeLink = false,
  showClassroomLink = true,
}: StudyRoadmapProps) {
  const c = STUDY_COPY[lang].roadmap;
  const fr = lang === 'fr';
  const account = useAccount();
  const signedIn = mounted && account.status === 'ready' && !!account.user;
  const snap = useActivitySnapshot();
  const { openDemo } = useDemo();
  const goal = goalById(plan.goal);
  const mastery = usePathMastery(plan.goal, plan.level);
  const modPassPct = mastery.status?.modulePassPercent ?? account.modulePassPercent;
  const finalPassPct = mastery.status?.finalPassPercent ?? account.finalPassPercent;
  const certsEnabled = mastery.status?.certificatesEnabled ?? account.certificatesEnabled;

  const masteryById = useMemo(() => {
    const map = new Map<string, NonNullable<typeof mastery.status>['modules'][number]>();
    for (const m of mastery.status?.modules ?? []) map.set(m.id, m);
    return map;
  }, [mastery.status]);

  // Evaluate live completion + module assessment mastery (SSR renders 0 completed cleanly)
  const evaluated = useMemo(() => {
    let completedSteps = 0;
    let firstIncompleteMod = -1;
    let nextStep: StudyStep | null = null;
    let nextStepModIndex = 1;

    const modules = plan.modules.map((mod, mIdx) => {
      const mMastery = signedIn ? masteryById.get(mod.id) : undefined;
      const steps = mod.steps.map(step => {
        const comp = signedIn ? getStepCompletion(step, snap, lang) : { done: false, started: false };
        if (comp.done) {
          completedSteps++;
        } else if (!nextStep) {
          nextStep = step;
          nextStepModIndex = mod.index;
        }
        return { step, comp };
      });
      const doneInMod = steps.filter(x => x.comp.done).length;
      const startedInMod = steps.some(x => x.comp.started);
      const isComplete = steps.length > 0 && doneInMod === steps.length;
      const modQuizPassed = Boolean(mMastery?.passed);
      if ((!isComplete || !modQuizPassed) && firstIncompleteMod === -1) firstIncompleteMod = mIdx;
      return { mod, steps, doneInMod, startedInMod, isComplete, mMastery, modQuizPassed };
    });

    const activeModIdx = firstIncompleteMod === -1 ? 0 : firstIncompleteMod;
    const pct = plan.totalSteps > 0 ? Math.round((completedSteps / plan.totalSteps) * 100) : 0;
    const allComplete = plan.totalSteps > 0 && completedSteps === plan.totalSteps;

    return {
      modules,
      completedSteps,
      pct,
      allComplete,
      activeModIdx,
      nextStep: (nextStep ?? plan.modules[0]?.steps[0] ?? null) as StudyStep | null,
      nextStepModIndex,
    };
  }, [plan, snap, lang, signedIn, masteryById]);

  // The next milestone is the next real step of this path: finish the current
  // module (its activities, then its quiz). The next level only becomes the
  // milestone once this path is nearly done (80%) or certified.
  const milestone = useMemo(() => {
    if (mastery.status?.certificate || evaluated.pct >= 80) return null;
    const active = evaluated.modules[evaluated.activeModIdx];
    if (!active) return null;
    const n = active.mod.index;
    const modTitle = active.mod.title;
    const passPct = modPassPct ?? 80;
    const left = active.steps.length - active.doneInMod;
    if (left > 0) {
      const next = active.steps.find(x => !x.comp.done)?.step;
      return {
        title: fr ? `Terminer le module ${n}` : `Finish Module ${n}`,
        text: fr
          ? `${modTitle} : encore ${left} activité${left > 1 ? 's' : ''}, puis le quiz du module (${passPct} % pour le valider).`
          : `${modTitle}: ${left} ${left > 1 ? 'activities' : 'activity'} left, then the module quiz (${passPct}% to pass).`,
        to: next?.to,
        autostart: Boolean(next?.autostart),
        cta: fr ? 'Continuer' : 'Continue',
      };
    }
    if (!active.modQuizPassed) {
      return {
        title: fr ? `Valider le module ${n}` : `Pass the Module ${n} quiz`,
        text: fr
          ? `Toutes les activités sont faites. Obtenez ${passPct} % au quiz pour valider « ${modTitle} ».`
          : `Every activity is done. Score ${passPct}% on the quiz to complete “${modTitle}”.`,
        to: moduleAssessmentPath(plan.goal, plan.level, active.mod.id, lang),
        autostart: false,
        cta: fr ? 'Passer le quiz' : 'Take the quiz',
      };
    }
    return null;
  }, [mastery.status?.certificate, evaluated, modPassPct, fr, plan.goal, plan.level, lang]);

  // A module just completed (activities done, quiz passed): celebrate it once.
  // Every module already complete is marked at the same time, so older ones
  // never pop up one after the other.
  const progressNow = useProgress();
  const sync = useSyncStatus();
  const [celebrate, setCelebrate] = useState<null | {
    index: number; title: string; theme: string; steps: number;
    next: { to: string; autostart?: boolean; title: string } | null; finalHref: string | null;
  }>(null);
  useEffect(() => {
    if (!signedIn || !mounted || sync.lastSyncedAt === null || celebrate) return;
    const keyOf = (id: string) => `${plan.goal}:${plan.level}:${id}`.replace(/[^a-zA-Z0-9.:_-]/g, '').slice(0, 120);
    const complete = evaluated.modules.filter(m => m.isComplete && m.modQuizPassed);
    const fresh = complete.filter(m => !(progressNow.celebrated ?? []).includes(keyOf(m.mod.id)));
    if (!fresh.length) return;
    const last = fresh[fresh.length - 1];
    const idx = evaluated.modules.indexOf(last);
    const nextMod = evaluated.modules[idx + 1];
    const nextStep = nextMod ? (nextMod.steps.find(x => !x.comp.done)?.step ?? nextMod.steps[0]?.step) : undefined;
    const allDone = complete.length === evaluated.modules.length;
    fresh.forEach(m => markCelebrated(keyOf(m.mod.id)));
    setCelebrate({
      index: last.mod.index,
      title: last.mod.title,
      theme: last.mod.theme,
      steps: last.steps.length,
      next: nextStep && nextMod ? { to: nextStep.to, autostart: nextStep.autostart, title: nextMod.mod.title } : null,
      finalHref: allDone && certsEnabled && !mastery.status?.certificate ? pathAssessmentPath(plan.goal, plan.level, lang) : null,
    });
  }, [signedIn, mounted, sync.lastSyncedAt, celebrate, evaluated, progressNow.celebrated, plan.goal, plan.level, certsEnabled, mastery.status?.certificate, lang]);

  // Track which modules are expanded; auto-open the active module when plan/goal/level changes
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(() => {
    const firstId = plan.modules[0]?.id;
    return firstId ? { [firstId]: true } : {};
  });

  const planKey = `${plan.goal}-${plan.level}`;
  useEffect(() => {
    const activeMod = evaluated.modules[evaluated.activeModIdx]?.mod;
    if (activeMod) {
      setOpenMap({ [activeMod.id]: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [planKey, mounted]);

  const toggleMod = (id: string) => setOpenMap(prev => ({ ...prev, [id]: !prev[id] }));

  const totalHours = Math.max(1, Math.round((plan.totalMinutes / 60) * 10) / 10);
  const recentLast = mounted && showResumeLink ? snap.progress.last : undefined;

  const readingTotal = TEXTS.length + MISSIONS.length;
  const listeningTotal = DIALOGUES.length + EAR.length + LISTENING.length;
  const nextStepTier = evaluated.nextStep ? stepTier(evaluated.nextStep) : 'visitor';
  const nextStepLocked = !!(evaluated.nextStep && isTierLocked(account, nextStepTier));
  const dailyGameTier = stepTier(plan.dailyGame);
  const dailyGameLocked = isTierLocked(account, dailyGameTier);
  const lockNote = (tier: 'visitor' | 'free' | 'premium') => (tier === 'premium'
    ? (lang === 'fr' ? 'Compte Premium requis pour accéder à ce cours' : 'Premium account required to unlock this step')
    : (lang === 'fr' ? 'Créez un compte gratuit pour ouvrir ce module' : 'Free account required to open this module'));

  return (
    <div className="sp-workspace">
      {/* ── Left / Main Column: Progress Header + Numbered Modules ── */}
      <div className="sp-main">
        {/* Executive Roadmap Progress & Single Primary CTA Card */}
        <header className="sp-plan-head has-photo">
          <img className="sp-plan-photo" src={imageUrl(goal.image, 1200)} alt="" loading="lazy" decoding="async" width="1200" height="675" />
          <div className="sp-plan-flag" aria-hidden><i /><i /><i /></div>

          <div className="sp-plan-top">
            <div className="sp-plan-identity">
              <div className="sp-plan-badges">
                <LevelChip level={plan.level} size="sm" />
                <span className="sp-plan-goal">{tx(goal.title, lang)}</span>
                <span className="sp-plan-dot" aria-hidden>·</span>
                <span className="sp-plan-level-name">{tx(LEVEL_COPY[plan.level].name, lang)}</span>
              </div>
              <h2>
                {evaluated.allComplete
                  ? c.allDoneTitle(plan.level)
                  : `${c.progressLabel(plan.level)} · ${tx(goal.shortTitle, lang)}`}
              </h2>
              <p className="sp-plan-sub">{tx(LEVEL_COPY[plan.level].focus, lang)}</p>
            </div>

            <div className="sp-plan-cta-box">
              {evaluated.nextStep && !evaluated.allComplete ? (
                nextStepLocked ? (
                  <button
                    type="button"
                    className="lp-btn lp-btn-light sp-primary-cta"
                    onClick={() => openPremiumModal({
                      title: evaluated.nextStep!.title,
                      subtitle: evaluated.nextStep!.subtitle,
                      tier: nextStepTier,
                      level: evaluated.nextStep!.level,
                      to: evaluated.nextStep!.to,
                    })}
                  >
                    {nextStepTier === 'premium' ? <CrownFilled style={{ color: '#b7791f' }} /> : <LockOutlined />}
                    <span>
                      {nextStepTier === 'premium'
                        ? (lang === 'fr' ? 'Débloquer avec Premium' : 'Unlock with Premium')
                        : (lang === 'fr' ? 'Créer un compte gratuit' : 'Free account to start')}
                    </span>
                    <ArrowRightOutlined />
                  </button>
                ) : (
                  <Link
                    to={evaluated.nextStep.to}
                    state={evaluated.nextStep.autostart ? AUTOSTART : undefined}
                    className="lp-btn lp-btn-light sp-primary-cta"
                  >
                    <PlayCircleFilled />
                    <span>
                      {evaluated.completedSteps === 0
                        ? c.startFirst(evaluated.nextStepModIndex)
                        : c.continueMod(evaluated.nextStepModIndex)}
                    </span>
                    <ArrowRightOutlined />
                  </Link>
                )
              ) : plan.nextLevel ? (
                onAdvanceLevel ? (
                  <button type="button" className="lp-btn lp-btn-light sp-primary-cta" onClick={() => onAdvanceLevel(plan.nextLevel!)}>
                    <RocketOutlined /> {c.switchNext(plan.nextLevel)} <ArrowRightOutlined />
                  </button>
                ) : (
                  <Link to={levelPath(plan.nextLevel, lang)} className="lp-btn lp-btn-light sp-primary-cta">
                    <RocketOutlined /> {c.switchNext(plan.nextLevel)} <ArrowRightOutlined />
                  </Link>
                )
              ) : null}

              {evaluated.nextStep && !evaluated.allComplete && (
                <small className="sp-next-hint">
                  {tx(STEP_KIND_LABEL[evaluated.nextStep.kind], lang)} · {evaluated.nextStep.title}
                </small>
              )}
            </div>
          </div>

          <div className="sp-progress-row">
            <span className="sp-ring" aria-hidden>
              <svg viewBox="0 0 48 48">
                <circle className="sp-ring-bg" cx="24" cy="24" r="20" />
                <circle className="sp-ring-fg" cx="24" cy="24" r="20" pathLength={100} strokeDasharray="100" strokeDashoffset={100 - evaluated.pct} />
              </svg>
              <b>{evaluated.pct}%</b>
            </span>
            <div className="sp-progress-main">
              <div className="sp-progress-meta">
                <strong>{c.stepsDone(evaluated.completedSteps, plan.totalSteps)}</strong>
                <span>
                  {c.modulesCount(plan.modules.length)} · ~{totalHours} h
                </span>
              </div>
              <div className="sp-progress-bar" role="progressbar" aria-valuenow={evaluated.pct} aria-valuemin={0} aria-valuemax={100}>
                <i style={{ transform: `scaleX(${Math.max(0.02, evaluated.pct / 100)})` }} />
              </div>
            </div>
          </div>

          {recentLast && (
            <div className="sp-recent-bar">
              <span><ClockCircleOutlined aria-hidden /> {c.resumeRecent}:</span>
              <Link to={recentLast.path} state={AUTOSTART}>
                <strong>{recentLast.title}</strong> ({recentLast.course}) <ArrowRightOutlined />
              </Link>
            </div>
          )}
        </header>

        {/* Remind signed-out learners that tracking, module unlocking & certificates require login */}
        <LoginTrackReminder lang={lang} context="roadmap" variant="banner" />

        {/* Numbered Mixed-Skill Module Stepper (Modules 1 → N) */}
        <ol className="sp-modules">
          {evaluated.modules.map(({ mod, steps, doneInMod, startedInMod, isComplete, mMastery, modQuizPassed }, mIdx) => {
            const isActive = mIdx === evaluated.activeModIdx && !(evaluated.allComplete && modQuizPassed);
            const isOpen = !!openMap[mod.id];
            const prevMod = mIdx > 0 ? plan.modules[mIdx - 1] : null;
            const prevModEntry = prevMod ? masteryById.get(prevMod.id) : undefined;
            const modUnlocked = mIdx === 0
              ? true
              : signedIn
                ? (mMastery ? mMastery.unlocked : Boolean(prevModEntry?.passed))
                : false;
            const modSeqLocked = mIdx > 0 && !modUnlocked;
            const stateClass = modQuizPassed ? 'is-done' : isActive ? 'is-active' : 'is-upcoming';
            const stepTiers = steps.map(({ step }) => stepTier(step));
            const modAllLocked = steps.length > 0 && stepTiers.every(t => isTierLocked(account, t));
            const modNeedsPremium = stepTiers.some(t => t === 'premium');
            const assessHref = moduleAssessmentPath(plan.goal, plan.level, mod.id, lang);
            const prevAssessHref = prevMod ? moduleAssessmentPath(plan.goal, plan.level, prevMod.id, lang) : '';

            return (
              <li key={mod.id} className={`sp-module ${stateClass}${isOpen ? ' is-open' : ''}${modAllLocked ? ' is-locked' : ''}${modSeqLocked ? ' is-seq-locked' : ''}`}>
                <button
                  type="button"
                  className="sp-mod-head"
                  aria-expanded={isOpen}
                  onClick={() => toggleMod(mod.id)}
                >
                  <span className="sp-mod-node" aria-hidden>
                    {modQuizPassed ? <CheckOutlined /> : (modSeqLocked || modAllLocked) ? <LockOutlined /> : String(mod.index).padStart(2, '0')}
                  </span>

                  <span className="sp-mod-info">
                    <span className="sp-mod-kicker">
                      <b>{c.moduleLabel(mod.index)}</b>
                      {modQuizPassed && (
                        <span className="sp-mod-pill is-done">
                          <CheckCircleFilled /> {fr ? `Validé · ${mMastery?.bestPercent ?? modPassPct}%` : `Quiz passed · ${mMastery?.bestPercent ?? modPassPct}%`}
                        </span>
                      )}
                      {!modQuizPassed && mMastery && mMastery.unlocked && mMastery.bestPercent != null && (
                        <span className="sp-mod-pill is-retry">
                          {fr ? `Meilleur : ${mMastery.bestPercent}% (${modPassPct}% requis)` : `Best ${mMastery.bestPercent}% (${modPassPct}% needed)`}
                        </span>
                      )}
                      {modSeqLocked && prevMod && (
                        <span className="sp-mod-pill is-seq-locked">
                          <LockOutlined aria-hidden />{' '}
                          {signedIn
                            ? (fr ? `Validez le Module ${prevMod.index} (${modPassPct}%)` : `Pass Module ${prevMod.index} (${modPassPct}%) first`)
                            : (fr ? `Connexion + Module ${prevMod.index}` : `Sign in · Pass Module ${prevMod.index}`)}
                        </span>
                      )}
                      {isActive && !modAllLocked && !modSeqLocked && isComplete && (
                        <span className="sp-mod-pill is-active">
                          {fr ? `Évaluation requise (${modPassPct}%)` : `Quiz required (${modPassPct}%)`}
                        </span>
                      )}
                      {isActive && !modAllLocked && !modSeqLocked && !isComplete && (
                        <span className="sp-mod-pill is-active">
                          {startedInMod ? c.statusProgress : c.statusActive}
                        </span>
                      )}
                      {modAllLocked && (
                        <span className={`ax-badge ${modNeedsPremium ? 'is-premium' : 'is-account'}`}>
                          {modNeedsPremium ? <CrownFilled aria-hidden /> : <LockOutlined aria-hidden />}
                          {modNeedsPremium ? 'Premium' : (fr ? 'Compte gratuit' : 'Free account')}
                        </span>
                      )}
                      <span className="sp-mod-count">{doneInMod}/{steps.length}</span>
                      <span className="sp-mod-time"><ClockCircleOutlined aria-hidden /> ~{minutesText(mod.minutes, lang)}</span>
                    </span>
                    <strong>{mod.title}</strong>
                    <small>{mod.theme}</small>
                    <span className="sp-mod-bar" aria-hidden><i style={{ transform: `scaleX(${steps.length ? doneInMod / steps.length : 0})` }} /></span>
                  </span>

                  <span className={`sp-mod-thumbs${modAllLocked || modSeqLocked ? ' is-locked' : ''}`} aria-hidden>
                    {steps.slice(0, 4).map(({ step }) => {
                      const img = stepImage(step);
                      return img
                        ? <img key={step.id} src={imageUrl(img, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />
                        : <span key={step.id} className={`is-${step.kind}`}>{KIND_ICON[step.kind]}</span>;
                    })}
                  </span>

                  <span className="sp-mod-chevron" aria-hidden>
                    {isOpen ? <UpOutlined /> : <DownOutlined />}
                  </span>
                </button>

                {isOpen && (
                  <>
                    {modSeqLocked && prevMod && (
                      <div className="sp-seq-banner">
                        <p>
                          <strong>
                            {signedIn
                              ? (fr ? `Module ${mod.index} verrouillé.` : `Module ${mod.index} is locked.`)
                              : (fr ? `Module ${mod.index} : progression séquentielle.` : `Module ${mod.index} requires sequential mastery.`)}
                          </strong>{' '}
                          {signedIn
                            ? (fr
                                ? `Réussissez l’évaluation du Module ${prevMod.index} avec au moins ${modPassPct} % pour passer au module suivant.`
                                : `Score at least ${modPassPct}% on the Module ${prevMod.index} assessment before moving on to Module ${mod.index}.`)
                            : (fr
                                ? `Connectez-vous puis validez les modules précédents (${modPassPct}% requis) pour débloquer ce module.`
                                : `Sign in and pass previous module assessments (${modPassPct}%+ required) to unlock this module.`)}
                        </p>
                        {signedIn ? (
                          <Link to={prevAssessHref} className="lp-btn lp-btn-primary lp-btn-sm">
                            {fr ? `Évaluer le Module ${prevMod.index}` : `Take Module ${prevMod.index} Quiz`} <ArrowRightOutlined />
                          </Link>
                        ) : (
                          <Link to={accountPath('signIn', lang, assessHref)} className="lp-btn lp-btn-primary lp-btn-sm">
                            {fr ? 'Se connecter' : 'Sign in'} <ArrowRightOutlined />
                          </Link>
                        )}
                      </div>
                    )}

                    <ul className="sp-steps">
                      {steps.map(({ step, comp }) => {
                        const isNextStep = evaluated.nextStep?.id === step.id && !evaluated.allComplete;
                        const tier = stepTier(step);
                        const lockedByTier = isTierLocked(account, tier);
                        const lockedBySeq = signedIn && modSeqLocked;
                        const locked = lockedByTier || lockedBySeq;
                        const img = stepImage(step);
                        const stepDest = lockedBySeq && prevAssessHref ? prevAssessHref : step.to;
                        const openModal = (e: React.MouseEvent) => {
                          if (!lockedByTier || lockedBySeq) return;
                          e.preventDefault();
                          openPremiumModal({
                            title: step.title,
                            subtitle: step.subtitle,
                            tier,
                            level: step.level,
                            to: step.to,
                          });
                        };
                        return (
                          <li key={step.id} className={`sp-step${comp.done ? ' is-done' : ''}${isNextStep && !locked ? ' is-next' : ''}${locked ? ' is-locked' : ''}`}>
                            <Link to={stepDest} state={step.autostart && !locked ? AUTOSTART : undefined} onClick={openModal} className="sp-step-link">
                              <span className={`sp-step-check${comp.done ? ' is-done' : comp.started ? ' is-part' : locked ? ' is-locked' : ''}`} aria-hidden>
                                {comp.done ? <CheckOutlined /> : locked ? <LockOutlined /> : null}
                              </span>

                              <span className={`sp-step-thumb is-${step.kind}${locked ? ' ax-locked-media' : ''}`} aria-hidden>
                                {img
                                  ? <img src={imageUrl(img, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />
                                  : <span className="sp-step-thumb-ico">{KIND_ICON[step.kind]}</span>}
                                {locked && (
                                  <span className={`sp-step-lock-badge${lockedByTier && tier === 'premium' ? ' is-premium' : ''}`}>
                                    {lockedByTier && tier === 'premium' ? <CrownFilled /> : <LockOutlined />}
                                  </span>
                                )}
                              </span>

                              <span className="sp-step-copy">
                                <span className={`sp-skill-tag is-${step.kind}`}>
                                  {KIND_ICON[step.kind]}
                                  <span>{tx(STEP_KIND_LABEL[step.kind], lang)}</span>
                                </span>
                                <strong>{step.title}</strong>
                                {lockedBySeq && prevMod
                                  ? <small className="sp-step-lock-note">{fr ? `Validez le Module ${prevMod.index} (${modPassPct}%) d’abord` : `Pass Module ${prevMod.index} (${modPassPct}%) first`}</small>
                                  : lockedByTier
                                    ? <small className="sp-step-lock-note">{lockNote(tier)}</small>
                                    : <small>{step.badge} · ~{minutesText(step.minutes, lang)}{hasVideo(step) && <> · <VideoMark lang={lang} /></>}</small>}
                              </span>

                              <span className="sp-step-end">
                                {comp.detail && !locked && <span className={`sp-step-score${comp.done ? ' is-done' : ''}`}>{comp.detail}</span>}
                                {lockedByTier ? (
                                  <LockActionPill lang={lang} tier={tier} compact />
                                ) : lockedBySeq && prevMod ? (
                                  <span className="sp-step-action">
                                    <LockOutlined aria-hidden /> {fr ? `Module ${prevMod.index}` : `Module ${prevMod.index}`}
                                  </span>
                                ) : (
                                  <span className={`sp-step-action${isNextStep ? ' is-next' : ''}`}>
                                    {comp.done ? c.reviewStep : comp.started ? c.continueStep : c.startStep}
                                    <ArrowRightOutlined aria-hidden />
                                  </span>
                                )}
                              </span>
                            </Link>
                          </li>
                        );
                      })}

                      {/* Mandatory Sequential Module Assessment Step */}
                      <li className={`sp-mod-assess ${modQuizPassed ? 'is-pass' : modSeqLocked ? 'is-locked' : 'is-ready'}`}>
                        <div className="sp-mod-assess-copy">
                          <span className="sp-mod-assess-ico" aria-hidden>
                            {modQuizPassed ? <CheckCircleFilled /> : modSeqLocked ? <LockOutlined /> : <SafetyCertificateOutlined />}
                          </span>
                          <div>
                            <strong>
                              {fr ? `Évaluation du Module ${mod.index}` : `Module ${mod.index} Mastery Quiz`}
                              {modQuizPassed && mMastery?.bestPercent != null ? ` (${mMastery.bestPercent}%)` : ''}
                            </strong>
                            <small>
                              {modQuizPassed
                                ? (fr
                                    ? `Validé avec ${mMastery?.bestPercent ?? modPassPct}% (seuil : ${modPassPct}%). Module suivant débloqué.`
                                    : `Passed with ${mMastery?.bestPercent ?? modPassPct}% (${modPassPct}% required). Next step unlocked.`)
                                : fr
                                  ? `10 questions · 15 min · Score minimal ${modPassPct}% requis pour débloquer la suite.`
                                  : `10 questions · 15 min · Score ${modPassPct}%+ required to unlock the next module.`}
                            </small>
                          </div>
                        </div>
                        {!signedIn ? (
                          <Link to={accountPath('signIn', lang, assessHref)} className="lp-btn lp-btn-primary lp-btn-sm">
                            {fr ? 'Se connecter pour évaluer' : 'Sign in to take quiz'} <ArrowRightOutlined />
                          </Link>
                        ) : modSeqLocked && prevMod ? (
                          <Link to={prevAssessHref} className="lp-btn lp-btn-ghost lp-btn-sm">
                            <LockOutlined /> {fr ? `Module ${prevMod.index} requis` : `Pass Module ${prevMod.index}`}
                          </Link>
                        ) : (
                          <Link to={assessHref} className={`lp-btn lp-btn-sm ${modQuizPassed ? 'lp-btn-ghost' : 'lp-btn-primary'}`}>
                            {modQuizPassed
                              ? (fr ? 'Revoir / Améliorer' : 'Review / Retake')
                              : (fr ? `Passer l’évaluation (${modPassPct}%+)` : `Take Module Quiz (${modPassPct}%+)`)}
                            <ArrowRightOutlined />
                          </Link>
                        )}
                      </li>
                    </ul>
                  </>
                )}
              </li>
            );
          })}
        </ol>

        {/* Premium advantages banner (placed after modules so Module 1 starts immediately below the header) */}
        <PremiumInfoWidget lang={lang} variant="banner" />
      </div>

      {/* ── Right Companion Column: Final Exam & Certificate, Next Level & Quick Practice ── */}
      <aside className="sp-side">
        {/* Final Path Examination & Certificate Status */}
        <section className="sp-side-card is-checkpoint">
          <div className="sp-side-media">
            <img className="sp-side-photo" src={imageUrl('placement', 640)} alt="" decoding="async" width="640" height="360" />
          </div>
          {!certsEnabled ? (
            <span className="sp-side-cert-status is-paused">
              <PauseCircleOutlined aria-hidden /> {fr ? 'Certificats en pause' : 'Certificates paused'}
            </span>
          ) : mastery.status?.certificate ? (
            <span className="sp-side-cert-status is-pass">
              <SafetyCertificateOutlined aria-hidden /> {fr ? 'Certificat obtenu' : 'Certificate earned'}
            </span>
          ) : mastery.status?.allModulesPassed ? (
            <span className="sp-side-cert-status is-pass">
              <CheckCircleFilled aria-hidden /> {fr ? 'Examen final débloqué' : 'Final exam unlocked'}
            </span>
          ) : (
            <span className="sp-side-cert-status">
              {fr
                ? `${mastery.status?.passedCount ?? 0}/${mastery.status?.totalModules ?? plan.modules.length} modules (${modPassPct}%+)`
                : `${mastery.status?.passedCount ?? 0}/${mastery.status?.totalModules ?? plan.modules.length} modules (${modPassPct}%+)`}
            </span>
          )}
          <h3>{fr ? 'Examen final et certificat' : 'Final Path Exam & Certificate'}</h3>
          <div className="sp-side-cert-bar" aria-hidden>
            <i
              style={{
                width: `${(() => {
                  const tot = mastery.status?.totalModules ?? plan.modules.length;
                  const passedN = mastery.status?.passedCount ?? 0;
                  return tot > 0 ? Math.max(4, Math.round((passedN / tot) * 100)) : 4;
                })()}%`,
              }}
            />
          </div>
          <p>
            {!certsEnabled
              ? (fr
                  ? 'La délivrance des certificats est temporairement suspendue par l’administrateur. Continuez vos modules en attendant.'
                  : 'Certificate issuance is temporarily paused by the administrator. You can still finish every module meanwhile.')
              : signedIn
                ? (mastery.status?.certificate
                    ? (fr ? 'Votre certificat PDF est prêt au téléchargement.' : 'Your verifiable PDF certificate is ready.')
                    : mastery.status?.allModulesPassed
                      ? (fr ? `Tous vos modules sont validés ! Passez l’examen final (${finalPassPct}% requis) pour recevoir votre certificat.` : `All modules passed! Take the final exam (${finalPassPct}% required) to earn your certificate.`)
                      : (fr ? `Validez chaque module à ${modPassPct}%+ pour débloquer l’examen final de 20 questions (${finalPassPct}% requis).` : `Pass every module at ${modPassPct}%+ to unlock the 20-question final exam (${finalPassPct}% required).`))
                : (fr
                    ? `Connectez-vous, validez tous les modules à ${modPassPct}%+ et réussissez l’examen final (${finalPassPct}%) pour obtenir votre certificat.`
                    : `Sign in, pass every module at ${modPassPct}%+, and pass the final exam (${finalPassPct}%) to earn your certificate.`)}
          </p>
          <Link to={pathAssessmentPath(plan.goal, plan.level, lang)} className="lp-btn lp-btn-primary lp-btn-sm sp-side-btn">
            <span>
              {mastery.status?.certificate
                ? (fr ? 'Télécharger le certificat' : 'View & Download Certificate')
                : mastery.status?.allModulesPassed && certsEnabled
                  ? (fr ? 'Passer l’examen final' : 'Start Final Path Exam')
                  : (fr ? 'Voir la progression certificat' : 'View certificate checklist')}
            </span>
            <ArrowRightOutlined />
          </Link>
        </section>

        {/* Milestone: the next real step of this path; the next level only once this one is nearly done */}
        <section className="sp-side-card is-milestone">
          {milestone ? (
            <>
              <p className="sp-side-eyebrow"><TrophyOutlined aria-hidden /> {c.nextLevelEyebrow}</p>
              <h3>{milestone.title}</h3>
              <p>{milestone.text}</p>
              <div className="sp-side-actions">
                {milestone.to && (
                  <Link to={milestone.to} state={milestone.autostart ? AUTOSTART : undefined} className="lp-btn lp-btn-ghost lp-btn-sm sp-side-btn">
                    <PlayCircleFilled /> {milestone.cta} <ArrowRightOutlined />
                  </Link>
                )}
                {plan.nextLevel && (
                  onAdvanceLevel ? (
                    <button type="button" className="lx-link sp-side-sublink" onClick={() => onAdvanceLevel(plan.nextLevel!)}>
                      {fr ? `Vous connaissez déjà ce niveau ? Passer au ${plan.nextLevel}` : `Already know this level? Switch to ${plan.nextLevel}`} →
                    </button>
                  ) : (
                    <Link to={levelPath(plan.nextLevel, lang)} className="lx-link sp-side-sublink">
                      {fr ? `Vous connaissez déjà ce niveau ? Passer au ${plan.nextLevel}` : `Already know this level? Switch to ${plan.nextLevel}`} →
                    </Link>
                  )
                )}
              </div>
            </>
          ) : plan.nextLevel ? (
            <>
              <p className="sp-side-eyebrow"><TrophyOutlined aria-hidden /> {c.nextLevelEyebrow}</p>
              <h3>{c.nextLevelTitle(plan.nextLevel)}</h3>
              <p>{c.nextLevelDesc(plan.nextLevel)}</p>
              <div className="sp-side-actions">
                {onAdvanceLevel ? (
                  <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm sp-side-btn" onClick={() => onAdvanceLevel(plan.nextLevel!)}>
                    <RocketOutlined /> {c.switchNext(plan.nextLevel)} <ArrowRightOutlined />
                  </button>
                ) : (
                  <Link to={levelPath(plan.nextLevel, lang)} className="lp-btn lp-btn-ghost lp-btn-sm sp-side-btn">
                    <RocketOutlined /> {c.switchNext(plan.nextLevel)} <ArrowRightOutlined />
                  </Link>
                )}
                {showClassroomLink && (
                  <Link to={levelPath(plan.level, lang)} className="lx-link sp-side-sublink">
                    {c.openClassroom(plan.level)} →
                  </Link>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="sp-side-eyebrow"><TrophyOutlined aria-hidden /> C2 · {tx(LEVEL_COPY.C2.name, lang)}</p>
              <h3>{c.masteryTitle}</h3>
              <p>{c.masteryDesc}</p>
              <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm sp-side-btn" onClick={openDemo}>
                {lang === 'fr' ? 'Essayer un cours avec un prof natif' : 'Try a live class with a native teacher'} <ArrowRightOutlined />
              </button>
            </>
          )}
        </section>

        {/* 3-Minute Daily Game Boost */}
        <section className={`sp-side-card is-game${dailyGameLocked ? ' ax-locked-card' : ''}`}>
          <div className="sp-side-media">
            <img className="sp-side-photo" src={imageUrl('games-hero', 640)} alt="" decoding="async" width="640" height="360" />
            {dailyGameLocked && (
              <span className={`sp-step-lock-badge${dailyGameTier === 'premium' ? ' is-premium' : ''}`} aria-hidden>
                {dailyGameTier === 'premium' ? <CrownFilled /> : <LockOutlined />}
              </span>
            )}
          </div>
          <p className="sp-side-eyebrow"><PlayCircleFilled aria-hidden /> {c.dailyBoostEyebrow}</p>
          <h3>{plan.dailyGame.title}</h3>
          <p>{dailyGameLocked ? lockNote(dailyGameTier) : plan.dailyGame.subtitle}</p>
          {dailyGameLocked ? (
            <button
              type="button"
              className={`lp-btn ${dailyGameTier === 'premium' ? 'lp-btn-primary' : 'lp-btn-ghost'} lp-btn-sm sp-side-btn`}
              onClick={() => openPremiumModal({
                title: plan.dailyGame.title,
                subtitle: plan.dailyGame.subtitle,
                tier: dailyGameTier,
                kind: 'game',
                level: plan.dailyGame.level,
                to: plan.dailyGame.to,
              })}
            >
              {dailyGameTier === 'premium' ? <CrownFilled style={{ color: '#f6d586' }} aria-hidden /> : <LockOutlined aria-hidden />}
              <span>
                {dailyGameTier === 'premium'
                  ? (lang === 'fr' ? 'Débloquer avec Premium' : 'Unlock with Premium')
                  : (lang === 'fr' ? 'Compte gratuit requis' : 'Free account to play')}
              </span>
              <ArrowRightOutlined aria-hidden />
            </button>
          ) : (
            <Link to={plan.dailyGame.to} className="lx-link sp-side-sublink">
              {c.dailyBoostCta} ({plan.dailyGame.badge}) →
            </Link>
          )}
        </section>

        {/* Direct Unguided Practice Links */}
        <section className="sp-side-card is-free">
          <h4>{c.freePracticeTitle}</h4>
          <p>{c.freePracticeDesc}</p>
          <div className="sp-quick-links">
            <Link to={readingPath(lang)}>
              <ReadOutlined /> <span>{lang === 'fr' ? 'Lecture' : 'Reading'}</span> <b>{readingTotal}</b>
            </Link>
            <Link to={listeningPath(lang)}>
              <CustomerServiceOutlined /> <span>{lang === 'fr' ? 'Écoute' : 'Listening'}</span> <b>{listeningTotal}</b>
            </Link>
            <Link to={dictationPath(lang)}>
              <EditOutlined /> <span>{lang === 'fr' ? 'Dictées' : 'Dictation'}</span> <b>{DICTATIONS.length}</b>
            </Link>
          </div>
        </section>
      </aside>
      {celebrate && (
        <ModuleCelebration
          lang={lang}
          moduleIndex={celebrate.index}
          moduleTitle={celebrate.title}
          theme={celebrate.theme}
          steps={celebrate.steps}
          next={celebrate.next}
          finalHref={celebrate.finalHref}
          onClose={() => setCelebrate(null)}
          onDemo={openDemo}
        />
      )}
    </div>
  );
}
