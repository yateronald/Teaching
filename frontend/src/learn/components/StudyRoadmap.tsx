// The guided study path, on the Learn page and on every level page: the path
// and what to do now on top, then every module in a list, with the chosen one
// opened beside it (under it on a phone).
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftOutlined, ArrowRightOutlined, CheckOutlined, CrownFilled, LockOutlined, RocketOutlined, SwapOutlined, TrophyOutlined,
} from '@ant-design/icons';
import { stepTier } from '../access';
import { openPremiumModal } from '../account/premiumModal';
import { isTierLocked, useAccount } from '../account/store';
import { useSyncStatus } from '../account/progressSync';
import { imageUrl } from '../categories';
import { ModuleCelebration } from '../habits/ModuleCelebration';
import { markCelebrated } from '../habits/store';
import { LEVEL_COPY, levelPath } from '../levels';
import { pathAssessmentPath } from '../paths';
import { DIALOGUES } from '../practice/dialogues/meta';
import { DICTATIONS, dictationPath } from '../practice/dictation/catalog';
import { drillsOf, drillsPath } from '../practice/drills/meta';
import { EAR } from '../practice/ear/meta';
import { LISTENING, listeningPath } from '../practice/listening/catalog';
import { TEXTS, readingPath, skillById } from '../practice/meta';
import { MISSIONS } from '../practice/missions';
import { useProgress } from '../progress';
import { LevelChip, useDemo } from '../shell';
import { STUDY_COPY, goalById } from '../studyPath/copy';
import type { StudyPlan } from '../studyPath/types';
import { usePathProgress } from '../studyPath/usePathProgress';
import { tx, type Lang, type Level } from '../types';
import { ModuleBody, ModuleTags, NextUp, PathStanding } from './PathParts';
import { ROADMAP_COPY, timeText } from './pathCopy';
import './roadmap.css';

/** « TCF · Speaking » is « Speaking » in the list of the TCF path. */
const shortName = (title: string) => title.replace(/^(TCF|TEF) · /, '');

interface Props {
  lang: Lang;
  plan: StudyPlan;
  mounted: boolean;
  /** This is the path the learner follows. */
  mine?: boolean;
  /** Opens the choice of the goal and the level. */
  onChange?: () => void;
  /** Moves to the next level here, instead of opening the page of that level. */
  onAdvanceLevel?: (next: Level) => void;
}

export function StudyRoadmap({ lang, plan, mounted, mine = false, onChange, onAdvanceLevel }: Props) {
  const t = ROADMAP_COPY[lang];
  const c = STUDY_COPY[lang].roadmap;
  const goal = goalById(plan.goal);
  const progress = usePathProgress(plan, lang, mounted);
  const { signedIn, waiting, evaluated, active, mastery: { status }, certsEnabled } = progress;
  const { modules } = evaluated;
  const examHref = pathAssessmentPath(plan.goal, plan.level, lang);
  const toExam = !!status?.certificate || (!!status?.allModulesPassed && certsEnabled);

  // The module on screen: the one to do now, until the learner picks another.
  const planKey = `${plan.goal}-${plan.level}`;
  const [picked, setPicked] = useState({ planKey, id: '' });
  const current = modules.find(m => picked.planKey === planKey && m.mod.id === picked.id) ?? active ?? modules[0];
  const at = modules.indexOf(current);

  // The list keeps the chosen module in sight, and never moves the page.
  const rail = useRef<HTMLOListElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const box = rail.current;
    const el = box?.querySelector<HTMLElement>('[aria-current]');
    if (!box || !el) return;
    const near = (start: number, size: number, from: number, room: number) => (start < from + 12 ? start - 12 : start + size > from + room - 12 ? start + size - room + 12 : from);
    box.scrollTo({ top: near(el.offsetTop, el.offsetHeight, box.scrollTop, box.clientHeight), left: near(el.offsetLeft, el.offsetWidth, box.scrollLeft, box.clientWidth) });
  }, [current.mod.id, planKey]);
  const show = (id: string, fromFoot = false) => {
    setPicked({ planKey, id });
    // « Next » is at the end of a module: the new one is read from its start.
    if (fromFoot) requestAnimationFrame(() => { if (panel.current && panel.current.getBoundingClientRect().top < 90) panel.current.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  };

  const toLevel = (next: Level, cls: string, children: React.ReactNode) => (onAdvanceLevel
    ? <button type="button" className={cls} onClick={() => onAdvanceLevel(next)}>{children}</button>
    : <Link to={levelPath(next, lang)} className={cls}>{children}</Link>);

  return (
    <div className="sp-path pth">
      <div className="sp-card">
        {/* ── The path, how far, and what to do now ── */}
        <header className="sp-top">
          <img className="sp-top-photo" src={imageUrl(goal.photo, 1200)} alt="" loading="lazy" decoding="async" width="1200" height="675" />
          <div className="sp-id">
            <p className="sp-k">{mine ? t.mine : t.guided}</p>
            <h2>{tx(goal.title, lang)}</h2>
            <p className="sp-level"><LevelChip level={plan.level} size="sm" /> {tx(LEVEL_COPY[plan.level].name, lang)}</p>
            <p className="sp-facts">{t.modules(plan.modules.length)} · {t.activities(plan.totalSteps)} · {t.hours(Math.max(1, Math.round(plan.totalMinutes / 60)))}</p>
            {onChange && (
              <button type="button" className="sp-change" onClick={onChange}>
                <SwapOutlined aria-hidden /> {plan.goal === 'exams' ? t.chooseExam : t.change}
              </button>
            )}
          </div>
          <div className="sp-now">
            {active || toExam || !plan.nextLevel
              ? <NextUp lang={lang} plan={plan} progress={progress} />
              : toLevel(plan.nextLevel, 'lp-btn lp-btn-light', <><RocketOutlined aria-hidden /> {c.switchNext(plan.nextLevel)} <ArrowRightOutlined aria-hidden /></>)}
            <PathStanding lang={lang} plan={plan} progress={progress} />
          </div>
        </header>

        <div className="sp-body">
          {/* ── Every module ── */}
          <nav className="sp-rail" aria-label={t.list}>
            <h3>{t.list}</h3>
            <ol ref={rail}>
              {modules.map(m => {
                const { mod, steps, doneInMod, modQuizPassed, unlocked, mMastery } = m;
                const shut = !unlocked && !waiting;
                const now = m === active && !waiting;
                return (
                  <li key={mod.id}>
                    <button
                      type="button"
                      className={`sp-item${modQuizPassed ? ' is-done' : shut ? ' is-shut' : now ? ' is-now' : ''}`}
                      aria-current={m === current ? 'true' : undefined}
                      onClick={() => show(mod.id)}
                    >
                      <span className="sp-n" aria-hidden>{modQuizPassed ? <CheckOutlined /> : mod.index}</span>
                      <span className="sp-item-copy">
                        <span className="lp-visually-hidden">{t.module(mod.index)}: </span>
                        <b>{shortName(mod.title)}</b>
                        <small>
                          {modQuizPassed ? t.passedWith(mMastery?.bestPercent ?? progress.modPassPct)
                            : doneInMod > 0 ? t.doneOf(doneInMod, steps.length)
                              : now ? t.upNext
                                // A signed-in learner reads how the module opens, not only that it is closed.
                                : shut && signedIn ? t.after(mod.index - 1)
                                  : t.activities(steps.length)}
                        </small>
                      </span>
                      {shut && <><LockOutlined className="sp-item-lock" aria-hidden /><span className="lp-visually-hidden">{t.locked}</span></>}
                    </button>
                  </li>
                );
              })}
            </ol>
            <Link to={examHref} className={`sp-final${toExam ? ' is-open' : ''}`}>
              <TrophyOutlined aria-hidden />
              <span>
                <b>{t.finalTitle}</b>
                <small>{status?.certificate ? t.finalEarned : !certsEnabled ? t.finalPaused : status?.allModulesPassed ? t.finalOpen : t.finalShut}</small>
              </span>
              <ArrowRightOutlined aria-hidden />
            </Link>
          </nav>

          {/* ── The chosen one ── */}
          <section ref={panel} className="sp-panel" aria-label={t.module(current.mod.index)}>
            <div key={current.mod.id} className="sp-panel-in">
              <header>
                <ModuleTags lang={lang} progress={progress} state={current} />
                <h3>{current.mod.title}</h3>
                <p>{current.mod.theme}</p>
                <p className="sp-panel-facts">
                  {t.activities(current.steps.length)} · {timeText(current.mod.minutes, lang)}
                  {signedIn && current.doneInMod > 0 && <> · <span className="pth-ok">{t.doneOf(current.doneInMod, current.steps.length)}</span></>}
                </p>
              </header>
              <ModuleBody lang={lang} plan={plan} progress={progress} state={current} />
            </div>
            <footer className="sp-turn">
              {at > 0 ? (
                <button type="button" onClick={() => show(modules[at - 1].mod.id, true)}>
                  <ArrowLeftOutlined aria-hidden /> <span><small>{t.previous}</small><b>{shortName(modules[at - 1].mod.title)}</b></span>
                </button>
              ) : <span />}
              {at < modules.length - 1 ? (
                <button type="button" className="is-next" onClick={() => show(modules[at + 1].mod.id, true)}>
                  <span><small>{t.following}</small><b>{shortName(modules[at + 1].mod.title)}</b></span> <ArrowRightOutlined aria-hidden />
                </button>
              ) : (
                <Link to={examHref} className="is-next"><span><small>{t.following}</small><b>{t.finalTitle}</b></span> <ArrowRightOutlined aria-hidden /></Link>
              )}
            </footer>
          </section>
        </div>
      </div>

      <PathExtras lang={lang} plan={plan} withRoom={!!onChange} toLevel={toLevel} />
      <Celebration lang={lang} plan={plan} progress={progress} mounted={mounted} />
    </div>
  );
}

/** Beside the path: the next level, the game of the day and free practice. */
function PathExtras({ lang, plan, withRoom, toLevel }: {
  lang: Lang; plan: StudyPlan;
  /** With the link to the page of this level. */
  withRoom: boolean;
  toLevel: (next: Level, cls: string, children: React.ReactNode) => React.ReactNode;
}) {
  const t = ROADMAP_COPY[lang];
  const c = STUDY_COPY[lang].roadmap;
  const account = useAccount();
  const { openDemo } = useDemo();
  const game = plan.dailyGame;
  const tier = stepTier(game);
  const locked = isTierLocked(account, tier);
  const photo = (image: string) => <img src={imageUrl(image, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />;
  const gameCopy = (
    <>
      <small>{c.dailyBoostEyebrow}</small>
      <b>{game.title}</b>
      <span>{game.subtitle}</span>
      <em>{locked ? (tier === 'premium' ? <><CrownFilled aria-hidden /> {t.premium}</> : <><LockOutlined aria-hidden /> {t.account}</>) : <>{c.dailyBoostCta} <ArrowRightOutlined aria-hidden /></>}</em>
    </>
  );
  return (
    <ul className="sp-extras">
      <li>
        {photo('placement')}
        <div>
          {plan.nextLevel ? (
            <>
              <b>{t.knowLevel(plan.level)}</b>
              <span>{t.knowText(plan.nextLevel)}</span>
              {toLevel(plan.nextLevel, 'lx-link', <>{c.switchNext(plan.nextLevel)} <ArrowRightOutlined aria-hidden /></>)}
            </>
          ) : (
            <>
              <b>{c.masteryTitle}</b>
              <span>{c.masteryDesc}</span>
              <button type="button" className="lx-link" onClick={openDemo}>{t.liveClass} <ArrowRightOutlined aria-hidden /></button>
            </>
          )}
        </div>
      </li>
      <li>
        {photo('games-hero')}
        {locked
          ? <button type="button" className="sp-extra-all" onClick={() => openPremiumModal({ title: game.title, subtitle: game.subtitle, tier, kind: 'game', level: game.level, to: game.to })}>{gameCopy}</button>
          : <Link to={game.to} className="sp-extra-all">{gameCopy}</Link>}
      </li>
      <li>
        {photo('cat-listening')}
        <div>
          <b>{c.freePracticeTitle}</b>
          <p className="sp-free">
            <Link to={readingPath(lang)}>{t.reading} <i>{TEXTS.length + MISSIONS.length}</i></Link>
            <Link to={listeningPath(lang)}>{t.listening} <i>{DIALOGUES.length + EAR.length + LISTENING.length}</i></Link>
            <Link to={dictationPath(lang)}>{t.dictation} <i>{DICTATIONS.length}</i></Link>
            {(['grammar', 'vocabulary'] as const).map(id => <Link key={id} to={drillsPath(id, lang)}>{tx(skillById(id).name, lang)} <i>{drillsOf(id).length}</i></Link>)}
          </p>
          {withRoom && <Link to={levelPath(plan.level, lang)} className="lx-link">{c.openClassroom(plan.level)} <ArrowRightOutlined aria-hidden /></Link>}
        </div>
      </li>
    </ul>
  );
}

// A module just completed (activities done, quiz passed): celebrated once.
// Every module already complete is marked at the same time, so older ones
// never pop up one after the other.
function Celebration({ lang, plan, progress: { signedIn, evaluated, mastery, certsEnabled }, mounted }: {
  lang: Lang; plan: StudyPlan; progress: ReturnType<typeof usePathProgress>; mounted: boolean;
}) {
  const { openDemo } = useDemo();
  const celebrated = useProgress().celebrated;
  const sync = useSyncStatus();
  const certificate = mastery.status?.certificate;
  const [shown, setShown] = useState<null | {
    index: number; title: string; theme: string; steps: number;
    next: { to: string; autostart?: boolean; title: string } | null; finalHref: string | null;
  }>(null);
  useEffect(() => {
    if (!signedIn || !mounted || sync.lastSyncedAt === null || shown) return;
    const keyOf = (id: string) => `${plan.goal}:${plan.level}:${id}`.replace(/[^a-zA-Z0-9.:_-]/g, '').slice(0, 120);
    const complete = evaluated.modules.filter(m => m.isComplete && m.modQuizPassed);
    const fresh = complete.filter(m => !(celebrated ?? []).includes(keyOf(m.mod.id)));
    if (!fresh.length) return;
    const last = fresh[fresh.length - 1];
    const nextMod = evaluated.modules[evaluated.modules.indexOf(last) + 1];
    const nextStep = nextMod ? (nextMod.steps.find(x => !x.comp.done)?.step ?? nextMod.steps[0]?.step) : undefined;
    const allDone = complete.length === evaluated.modules.length;
    fresh.forEach(m => markCelebrated(keyOf(m.mod.id)));
    setShown({
      index: last.mod.index,
      title: last.mod.title,
      theme: last.mod.theme,
      steps: last.steps.length,
      next: nextStep && nextMod ? { to: nextStep.to, autostart: nextStep.autostart, title: nextMod.mod.title } : null,
      finalHref: allDone && certsEnabled && !certificate ? pathAssessmentPath(plan.goal, plan.level, lang) : null,
    });
  }, [signedIn, mounted, sync.lastSyncedAt, shown, evaluated, celebrated, plan.goal, plan.level, certsEnabled, certificate, lang]);
  if (!shown) return null;
  return (
    <ModuleCelebration
      lang={lang}
      moduleIndex={shown.index}
      moduleTitle={shown.title}
      theme={shown.theme}
      steps={shown.steps}
      next={shown.next}
      finalHref={shown.finalHref}
      onClose={() => setShown(null)}
      onDemo={openDemo}
    />
  );
}
