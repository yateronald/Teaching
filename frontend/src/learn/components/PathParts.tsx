// The pieces of a learning path, shared by the path on the Learn page
// (StudyRoadmap) and the window of a course page (PathDialog).
// What is locked is not a link here, and the server checks again what it opens.
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRightOutlined, CheckOutlined, CrownFilled, EnvironmentFilled, LoadingOutlined, LockOutlined, SafetyCertificateOutlined, TrophyOutlined,
} from '@ant-design/icons';
import { stepTier } from '../access';
import { accountPath } from '../account/paths';
import { openPremiumModal } from '../account/premiumModal';
import { isTierLocked, useAccount } from '../account/store';
import { imageUrl } from '../categories';
import { minutesText } from '../minutes';
import { AUTOSTART, moduleAssessmentPath, pathAssessmentPath } from '../paths';
import { STEP_KIND_LABEL } from '../studyPath/copy';
import { stepImage } from '../studyPath/stepImage';
import { STEP_ICON, stepHasVideo } from '../studyPath/stepInfo';
import type { StepCompletion, StudyModule, StudyPlan, StudyStep } from '../studyPath/types';
import type { ModuleState, PathProgress } from '../studyPath/usePathProgress';
import { tx, type Lang } from '../types';
import { VideoMark } from '../video/VideoMark';
import { ROADMAP_COPY } from './pathCopy';
import './pathParts.css';

interface Shared { lang: Lang; plan: StudyPlan; progress: PathProgress }

const askUpgrade = (step: StudyStep) => openPremiumModal({
  title: step.title, subtitle: step.subtitle, tier: stepTier(step), level: step.level, to: step.to,
});

export function Thumb({ step, children }: { step: StudyStep; children?: React.ReactNode }) {
  const img = stepImage(step);
  return (
    <span className={`pth-thumb is-${step.kind}`} aria-hidden>
      {img ? <img src={imageUrl(img, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" /> : STEP_ICON[step.kind]}
      {children}
    </span>
  );
}

/** One mark per module, passed or not, and the words that go with it. */
export function PathStanding({ lang, plan, progress, hereId }: Shared & { hereId?: string }) {
  const t = ROADMAP_COPY[lang];
  const { pathname } = useLocation();
  const { signedIn, waiting, failed, mastery, evaluated } = progress;
  return (
    <div className="pth-standing">
      <div className={`pth-segs${waiting ? ' is-waiting' : ''}`} aria-hidden>
        {evaluated.modules.map(m => <i key={m.mod.id} className={m.modQuizPassed ? 'is-done' : m.mod.id === hereId ? 'is-here' : undefined} />)}
      </div>
      <p role="status">
        {waiting ? <><LoadingOutlined aria-hidden /> {t.checking}</>
          : failed ? <>{t.failed} <button type="button" onClick={mastery.refresh}>{t.retry}</button></>
            : signedIn ? <><b>{t.passed(mastery.status?.passedCount ?? 0, plan.modules.length)}</b> · {t.activitiesDone(evaluated.completedSteps, plan.totalSteps)}</>
              : <>{t.signInText} <Link to={accountPath('signIn', lang, pathname)}>{t.signIn}</Link></>}
      </p>
    </div>
  );
}

/** The one thing to do now. */
export function NextUp({ lang, plan, progress, courseStepId, onHere }: Shared & {
  /** The step of the page under a window: going there closes the window. */
  courseStepId?: string; onHere?: () => void;
}) {
  const t = ROADMAP_COPY[lang];
  const account = useAccount();
  const { signedIn, waiting, mastery: { status }, evaluated, active, nextStep, certsEnabled } = progress;
  const examHref = pathAssessmentPath(plan.goal, plan.level, lang);
  const card = (kicker: string, title: string, x: { note?: string; icon?: React.ReactNode; step?: StudyStep; to?: string; onClick?: () => void; locked?: 'free' | 'premium' }) => {
    const inside = (
      <>
        {x.step ? <Thumb step={x.step} /> : <span className="pth-thumb is-icon" aria-hidden>{x.icon}</span>}
        <span className="pth-next-copy"><small>{kicker}</small><b>{title}</b>{x.note && <small>{x.note}</small>}</span>
        <span className="pth-next-go" aria-hidden>{x.locked === 'premium' ? <CrownFilled /> : x.locked ? <LockOutlined /> : <ArrowRightOutlined />}</span>
      </>
    );
    const cls = `pth-next${waiting ? ' is-waiting' : ''}`;
    return x.to
      ? <Link to={x.to} state={x.step?.autostart ? AUTOSTART : undefined} data-first className={cls}>{inside}</Link>
      : <button type="button" data-first className={cls} onClick={x.onClick}>{inside}</button>;
  };
  if (status?.certificate) return card(t.certReady, t.certView, { icon: <SafetyCertificateOutlined />, to: examHref });
  if (status?.allModulesPassed && certsEnabled) return card(t.finalNext, t.finalExam, { icon: <TrophyOutlined />, to: examHref });
  if (!active) return null;
  const begun = signedIn && (evaluated.completedSteps > 0 || !!status?.passedCount || active.startedInMod);
  const kicker = `${begun ? t.next : t.start} · ${t.module(active.mod.index)}`;
  if (!nextStep) return card(kicker, t.quizOf(active.mod.index), { icon: <TrophyOutlined />, to: moduleAssessmentPath(plan.goal, plan.level, active.mod.id, lang) });
  if (nextStep.id === courseStepId) return card(kicker, nextStep.title, { note: t.hereNow, step: nextStep, onClick: onHere });
  const tier = stepTier(nextStep);
  if (isTierLocked(account, tier)) {
    return card(kicker, nextStep.title, { step: nextStep, note: tier === 'premium' ? t.premium : t.account, locked: tier === 'premium' ? 'premium' : 'free', onClick: () => askUpgrade(nextStep) });
  }
  return card(kicker, nextStep.title, { step: nextStep, to: nextStep.to });
}

/** « Module 3 », and where the learner stands in it. */
export function ModuleTags({ lang, progress, state, here }: { lang: Lang; progress: PathProgress; state: ModuleState; here?: boolean }) {
  const t = ROADMAP_COPY[lang];
  const account = useAccount();
  const { mod, steps, mMastery, modQuizPassed, unlocked } = state;
  const tiers = steps.map(x => stepTier(x.step));
  const paid = steps.length > 0 && tiers.every(x => isTierLocked(account, x));
  return (
    <span className="pth-tags">
      <span>{t.module(mod.index)}</span>
      {here && <em className="is-here"><EnvironmentFilled aria-hidden /> {t.here}</em>}
      {modQuizPassed && <em className="is-done">{t.passedWith(mMastery?.bestPercent ?? progress.modPassPct)}</em>}
      {state === progress.active && !modQuizPassed && !here && !progress.waiting && <em className="is-next">{state.startedInMod || state.doneInMod > 0 ? t.inProgress : t.upNext}</em>}
      {paid && <em className="is-paid">{tiers.includes('premium') ? <><CrownFilled aria-hidden /> {t.premium}</> : t.account}</em>}
      {!unlocked && !progress.waiting && <span className="lp-visually-hidden">{t.after(mod.index - 1)}</span>}
    </span>
  );
}

/** What there is to do in a module: its activities, then its quiz. */
export function ModuleBody({ lang, plan, progress, state, courseStepId }: Shared & { state: ModuleState; courseStepId?: string }) {
  const t = ROADMAP_COPY[lang];
  const account = useAccount();
  const { pathname } = useLocation();
  const { signedIn, waiting, modPassPct: passPct } = progress;
  const { mod, steps, doneInMod, mMastery, modQuizPassed, unlocked } = state;
  const before = progress.evaluated.modules[mod.index - 2];
  const quizHref = (m: StudyModule) => moduleAssessmentPath(plan.goal, plan.level, m.id, lang);
  // The quiz of the first module is open to every account, the others are Premium.
  const quizPaid = (m: StudyModule) => m.index > 1 && isTierLocked(account, 'premium');
  const askQuiz = (m: StudyModule) => openPremiumModal({ title: m.title, subtitle: m.theme, tier: 'premium', level: plan.level, to: quizHref(m) });
  return (
    <>
      {!unlocked && !waiting && before && (
        <div className="pth-shut">
          <LockOutlined aria-hidden />
          <p>{signedIn ? t.lockedText(before.mod.index, passPct) : t.lockedVisitor(before.mod.index)}</p>
          {!signedIn ? <Link to={accountPath('signIn', lang, pathname)}>{t.signIn}</Link>
            : !before.unlocked ? null
              : quizPaid(before.mod) ? <button type="button" onClick={() => askQuiz(before.mod)}><CrownFilled aria-hidden /> {t.premium}</button>
                : <Link to={quizHref(before.mod)}>{t.toQuiz(before.mod.index)}</Link>}
        </div>
      )}
      <ul className="pth-steps">
        {steps.map(x => (
          <PathStep
            key={x.step.id}
            lang={lang}
            step={x.step}
            comp={x.comp}
            here={x.step.id === courseStepId}
            next={!waiting && state === progress.active && x.step.id === progress.nextStep?.id}
            shut={signedIn && !unlocked}
          />
        ))}
        <li className="pth-step is-quiz">
          <span className="pth-thumb is-icon" aria-hidden><TrophyOutlined /></span>
          <span className="pth-step-copy">
            <b>{t.quiz}</b>
            <small>{!modQuizPassed && unlocked && mMastery?.bestPercent != null ? t.best(mMastery.bestPercent, passPct) : t.quizInfo(mMastery?.questionCount ?? 10, passPct)}</small>
          </span>
          {waiting ? null
            : !unlocked ? <span className="pth-end"><LockOutlined aria-hidden /> {t.locked}</span>
              : !signedIn ? <Link to={accountPath('signIn', lang, quizHref(mod))} className="lp-btn lp-btn-ghost lp-btn-sm">{t.signIn}</Link>
                : quizPaid(mod) ? <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => askQuiz(mod)}><CrownFilled aria-hidden /> {t.premium}</button>
                  : <Link to={quizHref(mod)} className={`lp-btn lp-btn-sm ${modQuizPassed || doneInMod < steps.length ? 'lp-btn-ghost' : 'lp-btn-primary'}`}>{modQuizPassed ? t.quizAgain : t.quizTake}</Link>}
        </li>
      </ul>
    </>
  );
}

function PathStep({ lang, step, comp, here, next, shut }: {
  lang: Lang; step: StudyStep; comp: StepCompletion;
  /** The course of the page under the window. */
  here: boolean;
  /** The one to do now. */
  next: boolean;
  /** In a module that is not unlocked yet. */
  shut: boolean;
}) {
  const t = ROADMAP_COPY[lang];
  const tier = stepTier(step);
  const paid = isTierLocked(useAccount(), tier);
  const end = here ? <span className="pth-end is-here"><EnvironmentFilled aria-hidden /> {t.here}</span>
    : paid ? <span className="pth-end is-paid">{tier === 'premium' ? <><CrownFilled aria-hidden /> {t.premium}</> : <><LockOutlined aria-hidden /> {t.account}</>}</span>
      : shut ? <span className="pth-end"><LockOutlined aria-hidden /><span className="lp-visually-hidden">{t.locked}</span></span>
        : <span className="pth-end is-go">{comp.done ? t.again : comp.started ? t.goOn : t.go} <ArrowRightOutlined aria-hidden /></span>;
  const inside = (
    <>
      <Thumb step={step}>{comp.done && <i className="pth-tick"><CheckOutlined /></i>}</Thumb>
      <span className="pth-step-copy">
        <small>{tx(STEP_KIND_LABEL[step.kind], lang)}{stepHasVideo(step) && <> · <VideoMark lang={lang} /></>}</small>
        <b>{step.title}</b>
        <small>{step.badge} · ~{minutesText(step.minutes, lang)}{comp.done ? <span className="pth-ok"> · {comp.detail ?? t.done}</span> : comp.detail ? ` · ${comp.detail}` : ''}</small>
      </span>
      {end}
    </>
  );
  const cls = `pth-step${here ? ' is-here' : (paid || shut) ? ' is-shut' : next ? ' is-next' : ''}`;
  if (here) return <li className={cls} aria-current="true">{inside}</li>;
  if (paid) return <li><button type="button" className={cls} onClick={() => askUpgrade(step)}>{inside}</button></li>;
  if (shut) return <li className={cls}>{inside}</li>;
  return <li><Link to={step.to} state={step.autostart ? AUTOSTART : undefined} className={cls}>{inside}</Link></li>;
}
