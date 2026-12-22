import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightOutlined, BookOutlined, CheckOutlined, ClockCircleOutlined, CloseOutlined, CompassOutlined, DownOutlined, MinusOutlined, PlusOutlined,
  CustomerServiceOutlined, EditOutlined, LockOutlined, PlayCircleFilled, ReadOutlined,
  ReloadOutlined, RightOutlined, SafetyCertificateOutlined, TrophyOutlined,
  ApartmentOutlined, FontSizeOutlined,
} from '@ant-design/icons';
import { courseTier, lessonTier, stepTier } from '../access';
import { openPremiumModal } from '../account/premiumModal';
import { isTierLocked, useAccount, type SiteUser } from '../account/store';
import { courseById, coursePath } from '../catalog';
import { categoryById, categoryPath, imageUrl } from '../categories';
import { ROADMAP_COPY } from '../components/pathCopy';
import { NextUp } from '../components/PathParts';
import { DAILY_GOALS, dayKey, isDailyGoal, MAX_DAILY_GOAL, MIN_DAILY_GOAL, minutesOn, todayKey } from '../habits/model';
import { setDailyGoal, useHabits } from '../habits/store';
import { AUTOSTART, habitPath, hubPath, lessonPath, placementPath, progressPath } from '../paths';
import { useProgress } from '../progress';
import { drillsPath } from '../practice/drills/meta';
import { readingPath, skillById } from '../practice/meta';
import { listeningPath } from '../practice/listening/catalog';
import { dictationPath } from '../practice/dictation/catalog';
import { lastLesson } from './lastLesson';
import { goalById, STEP_KIND_LABEL } from '../studyPath/copy';
import { STEP_ICON } from '../studyPath/stepInfo';
import type { StudyPlan, StudyStep } from '../studyPath/types';
import { usePathProgress } from '../studyPath/usePathProgress';
import { tx, type CourseMeta, type Lang } from '../types';
import { UI } from '../ui';
import { useLessons } from '../useLessons';
import { workspaceCopy } from './copy';
import { useBookmarks } from './bookmarks';
import { EmptyState } from './Page';
import { Bone, FeatureBones } from './Skeleton';
import { heroArt, lastTheme, rememberTheme, themeForStep, themeFromInterest, type HeroTheme } from './heroTheme';
import { recommendCourses, type Reason } from './recommend';

function DailyGoal({ lang }: { lang: Lang }) {
  const c = workspaceCopy(lang);
  const h = useHabits();
  const p = useProgress();
  const [editing, edit] = useState(false);
  // The editor works on a draft: nothing changes until Save. "Custom" takes any whole
  // number of minutes from 5 to 240 (typed, or with − and +).
  const presets = DAILY_GOALS as readonly number[];
  const [draft, setDraft] = useState<number>(h.goal);
  const [custom, setCustom] = useState(false);
  const [typed, setTyped] = useState('');
  const [justSaved, setJustSaved] = useState(false);
  useEffect(() => { if (!justSaved) return; const t = window.setTimeout(() => setJustSaved(false), 2200); return () => window.clearTimeout(t); }, [justSaved]);
  const value = custom ? Number(typed) : draft;
  const valid = isDailyGoal(value);
  const open = () => {
    const own = !presets.includes(h.goal);
    setDraft(h.goal); setCustom(own); setTyped(String(h.goal)); setJustSaved(false); edit(true);
  };
  const close = () => edit(false);
  // A tap outside the floating editor closes it, without saving.
  const pop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!editing) return;
    const away = (e: PointerEvent) => { if (pop.current && !pop.current.contains(e.target as Node)) edit(false); };
    document.addEventListener('pointerdown', away, true);
    return () => document.removeEventListener('pointerdown', away, true);
  }, [editing]);
  const save = () => { if (!valid) return; if (value !== h.goal) setDailyGoal(value); edit(false); setJustSaved(true); };
  const step = (d: number) => {
    const n = Number(typed) || draft;
    setTyped(String(Math.min(MAX_DAILY_GOAL, Math.max(MIN_DAILY_GOAL, Math.round((n + d) / 5) * 5))));
  };
  const weekdays = new Intl.DateTimeFormat(document.documentElement.lang || lang, { weekday: 'short' });
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i - 6);
    const key = dayKey(date);
    return { key, label: weekdays.format(date), minutes: minutesOn(p.time, key), active: p.days.includes(key) };
  });
  // The editor floats over the card (the row beside the big card never changes height).
  return <section className={'ws-panel ws-goal' + (editing ? ' is-editing' : '')}>
    <div className="ws-heading">
      <h2>{c.daily}</h2>
      <button className="ws-goal-edit" aria-label={c.edit} title={c.edit} aria-expanded={editing} aria-haspopup="dialog" onClick={open}><EditOutlined /></button>
    </div>
    <div className="ws-goal-content">
      <div className="ws-ring" role="progressbar" aria-label={c.daily} aria-valuenow={h.goalPct}
        style={{ background: 'conic-gradient(' + (h.goalDone ? '#13835f' : '#215bdf') + ' ' + h.goalPct + '%, #e9eef7 0)' }}>
        <strong>{h.goalPct}%</strong>
      </div>
      <div><b>{h.todayMinutes} / {h.goal} {c.min}</b>
        <small>{justSaved ? <span className="ws-goal-ok"><CheckOutlined /> {c.goalSaved}</span>
          : h.goalDone ? c.reached : c.week + ' · ' + h.weekMinutes + ' ' + c.min}</small></div>
    </div>
    <Link to={progressPath(lang) + '#ld-cal-h'} className="ws-week" aria-label={c.week}>
      {week.map(d => <span key={d.key} title={d.key + ' · ' + d.minutes + ' ' + c.min}>
        <i className={d.active ? 'is-done' : ''}>{d.active ? <CheckOutlined /> : null}</i>{d.label}
      </span>)}
    </Link>
    {editing && <div className="ws-goal-pop" role="dialog" aria-labelledby="ws-goal-pop-h" ref={pop}
      onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } }}>
      <div className="ws-heading">
        <h2 id="ws-goal-pop-h">{c.daily}</h2>
        <button className="ws-goal-x" aria-label={c.cancel} title={c.cancel} onClick={close}><CloseOutlined /></button>
      </div>
      <form className="ws-goal-editor" onSubmit={e => { e.preventDefault(); save(); }}>
        <p id="ws-goal-ask">{c.goalAsk}</p>
        <div className="ws-goal-choices" role="radiogroup" aria-labelledby="ws-goal-ask">
          {presets.map(n => <button type="button" role="radio" key={n} aria-checked={!custom && draft === n}
            className={n === h.goal ? 'is-current' : undefined} onClick={() => { setDraft(n); setCustom(false); }}>
            <b>{n}</b><small>{c.min}</small>
          </button>)}
          <button type="button" role="radio" aria-checked={custom} className={'ws-goal-own' + (!presets.includes(h.goal) ? ' is-current' : '')}
            onClick={() => { setCustom(true); if (!typed || !isDailyGoal(Number(typed))) setTyped(String(draft)); }}>
            <EditOutlined /><small>{c.goalCustom}</small>
          </button>
        </div>
        {custom && <div className="ws-goal-own-row">
          <label htmlFor="ws-goal-min">{c.goalMinutes}</label>
          <div className={'ws-stepper' + (valid ? '' : ' is-bad')}>
            <button type="button" aria-label={`−5 ${c.min}`} onClick={() => step(-5)} disabled={Number(typed) <= MIN_DAILY_GOAL}><MinusOutlined /></button>
            <input id="ws-goal-min" type="number" inputMode="numeric" min={MIN_DAILY_GOAL} max={MAX_DAILY_GOAL} step={1} autoFocus
              value={typed} aria-invalid={!valid} aria-describedby="ws-goal-range"
              onChange={e => setTyped(e.target.value.replace(/[^0-9]/g, '').slice(0, 3))} />
            <span aria-hidden>{c.min}</span>
            <button type="button" aria-label={`+5 ${c.min}`} onClick={() => step(5)} disabled={Number(typed) >= MAX_DAILY_GOAL}><PlusOutlined /></button>
          </div>
          <small id="ws-goal-range" className={valid ? '' : 'is-bad'}>{c.goalRange(MIN_DAILY_GOAL, MAX_DAILY_GOAL)}</small>
        </div>}
        <div className="ws-goal-summary" aria-live="polite">
          {valid ? <><strong>{c.goalPace(value)}</strong><span>{c.goalWeek(value)}</span></>
            : <span>{c.goalRange(MIN_DAILY_GOAL, MAX_DAILY_GOAL)}</span>}
        </div>
        <div className="ws-goal-actions">
          <button type="button" className="ws-btn-ghost" onClick={close}>{c.cancel}</button>
          <button type="submit" className="ws-btn-solid" disabled={!valid} autoFocus={!custom}><CheckOutlined /> {c.saveGoal}</button>
        </div>
      </form>
    </div>}
  </section>;
}

// Use the same access decision and autostart state as the full roadmap.
function StepLink({ step, className, children, overview = false }: {
  step: StudyStep; className: string; children: ReactNode; overview?: boolean;
}) {
  const account = useAccount();
  const tier = stepTier(step);
  if (isTierLocked(account, tier)) return <button className={className} onClick={() =>
    openPremiumModal({ title: step.title, subtitle: step.subtitle, tier, level: step.level, to: step.to })}>
    {children}<LockOutlined />
  </button>;
  return <Link className={className} to={step.to} state={!overview && step.autostart ? AUTOSTART : undefined}>{children}</Link>;
}

function Unfinished({ course, lessonId, lang }: { course: CourseMeta; lessonId: string; lang: Lang }) {
  const lesson = useLessons(course.id)?.find(l => l.id === lessonId);
  const account = useAccount();
  const c = workspaceCopy(lang);
  if (!lesson || isTierLocked(account, lessonTier(course.id, lesson))) return null;
  return <Link className="ws-task is-resume" to={lessonPath(course, lesson, lang)} state={AUTOSTART}>
    <i><PlayCircleFilled /></i><strong>{c.interrupted} · {tx(lesson.title, lang)}</strong>
    <small>{UI[lang].minutes(lesson.minutes)}</small><RightOutlined />
  </Link>;
}

function LessonInfo({ step, lang }: { step: StudyStep; lang: Lang }) {
  const lessons = useLessons(step.source.type === 'course' ? step.source.id : '');
  const p = useProgress();
  const lesson = lessons?.find(l => !p.lessons[l.id]);
  return lesson ? <p><ClockCircleOutlined /> {UI[lang].minutes(lesson.minutes)} · {tx(lesson.title, lang)}</p> : null;
}

export function Dashboard({ lang, user, plan, picked, change }: {
  lang: Lang; user: SiteUser; plan: StudyPlan; picked: boolean; change: () => void;
}) {
  const c = workspaceCopy(lang);
  const t = ROADMAP_COPY[lang];
  const progress = usePathProgress(plan, lang, true);
  const { active, nextStep, evaluated, mastery, waiting, failed, snap } = progress;
  const h = useHabits();
  const account = useAccount();
  const saved = useBookmarks(user.id);
  const title = tx(goalById(plan.goal).title, lang);
  const passed = evaluated.modules.filter(m => m.modQuizPassed).length;
  const path = hubPath(lang) + '#paths';
  const step = active?.unlocked && !mastery.status?.allModulesPassed ? nextStep : undefined;
  const pending = lastLesson(user.id).read();
  const interrupted = pending && (snap.progress.lessons[pending.lessonId]?.at ?? 0) < pending.at
    ? courseById(pending.courseId) : undefined;
  const sameCourse = step?.source.type === 'course' && step.source.id === interrupted?.id;
  const begun = !!(sameCourse || active?.startedInMod || passed || evaluated.completedSteps);
  const allPassed = mastery.status?.allModulesPassed;
  const finalAvailable = allPassed && progress.certsEnabled;
  const game = plan.dailyGame;
  const gameId = game.source.type === 'game' ? game.source.id : null;
  const played = snap.progress.recent?.some(r =>
    dayKey(new Date(r.at)) === todayKey() &&
    (r.kind === 'game' && r.id === gameId || r.kind === 'story' && gameId === 'story'
      || r.kind === 'daily' && gameId === 'daily-word'));
  // What follows the step of the big card, in the order of the module.
  const upcoming = active?.unlocked ? active.steps.filter(x => !x.comp.done && x.step !== step).slice(0, 3) : [];
  const savedCourses = saved.ids.map(courseById).filter(x => !!x);
  // The big card's picture follows what is studied now (heroTheme.ts).
  const theme: HeroTheme = !picked ? themeFromInterest(snap.progress)
    : waiting || failed ? lastTheme() ?? 'welcome'
    : step && active ? themeForStep(step) : 'exam';
  const settled = !picked || (!waiting && !failed);
  useEffect(() => { if (settled) rememberTheme(theme); }, [theme, settled]);
  const art = heroArt(theme);
  // "Recommended for you": courses chosen from the learner's activity (recommend.ts).
  const stepCourse = step && (step.source.type === 'course' || step.source.type === 'ladder') ? step.source.id : '';
  const recommended = useMemo(() => recommendCourses(snap.progress, {
    level: plan.level, goal: plan.goal, exclude: [stepCourse, interrupted?.id ?? ''],
    locked: course => isTierLocked(account, courseTier(course.id)),
  }), [snap.progress, plan.level, plan.goal, stepCourse, interrupted?.id, account]);
  const why = (r: Reason) => {
    const cat = 'category' in r ? categoryById(r.category) : undefined;
    return r.kind === 'continue' ? c.whyContinue(r.done, r.total)
      : r.kind === 'goal' ? c.whyGoal(title)
      : r.kind === 'level' ? c.whyLevel(r.level)
      : r.kind === 'interest' && cat ? c.whyInterest(tx(cat.name, lang))
      : r.kind === 'strengthen' && cat ? c.whyStrengthen(tx(cat.name, lang))
      : c.whyNew;
  };
  const who = user.first_name?.trim().split(/\s/)[0];
  return <div className="ws-dash">
    <div className="ws-welcome">
      <h1>Bonjour{who ? ', ' + who : ''} !</h1>
      <button onClick={change} aria-label={c.change + ' · ' + title + ' · ' + plan.level}>
        <span className="ws-flag" aria-hidden /> {title} · {plan.level} <DownOutlined />
      </button>
    </div>
    <div className="ws-grid">
      <section className={art ? 'ws-feature has-art' : 'ws-feature'} data-theme={theme}>
        {art && <i className="ws-hero-art" key={theme} aria-hidden
          style={{ '--art': `url(${art.large})`, '--art-sm': `url(${art.small})` } as CSSProperties} />}
        {!picked ? <>
          <small>{c.start} · A1 – C2</small>
          <h2>{c.pick}</h2>
          <div className="ws-actions"><button className="ws-white" onClick={change}>{t.start} <ArrowRightOutlined /></button>
            <Link to={placementPath(lang)}>{c.placement} <RightOutlined /></Link></div>
        </> : waiting ? <div role="status" aria-label={t.checking} className="ws-feature-wait"><FeatureBones /></div>
          : failed ? <><h2>{c.loadError}</h2><button className="ws-white" onClick={mastery.refresh}>{c.retry} <ReloadOutlined /></button></>
          : step && active ? <>
            <small>{STEP_ICON[step.kind]} {tx(STEP_KIND_LABEL[step.kind], lang)} · {t.module(active.mod.index)}</small>
            <h2 className={step.title.length > 26 ? 'is-long' : undefined}>{step.title}</h2>
            {step.source.type === 'course' ? <LessonInfo lang={lang} step={step} />
              : <p><ClockCircleOutlined /> {UI[lang].minutes(step.minutes)} · {step.level}</p>}
            <StepLink step={step} className="ws-white">
              {isTierLocked(account, stepTier(step)) ? c.unlock : <><PlayCircleFilled /> {begun ? c.resume : c.start}</>}
            </StepLink>
          </> : <>
            <small>{title} · {plan.level}</small>
            <h2>{mastery.status?.certificate ? t.certReady : finalAvailable ? t.finalNext : c.next}</h2>
            {(active?.unlocked && !allPassed) || mastery.status?.certificate || finalAvailable
              ? <NextUp lang={lang} plan={plan} progress={progress} />
              : <button className="ws-white" onClick={change}>{c.change} <ArrowRightOutlined /></button>}
          </>}
      </section>
      <DailyGoal lang={lang} />
      {/* Where the learner is on the path, and what comes after the step of the big card.
          The step itself is said once, in the big card: it is not repeated here. */}
      <section className="ws-panel ws-route">
        <div className="ws-heading"><h2>{c.path}</h2><Link to={path}>{c.view} <ArrowRightOutlined /></Link></div>
        {picked && !waiting && !failed ? <>
          <div className="ws-route-top">
            <div>
              <h3>{title} · {plan.level}</h3>
              <p>{mastery.status?.certificate ? t.certReady : finalAvailable ? t.finalNext : allPassed ? UI[lang].completed
                : active && t.module(active.mod.index) + ' · ' + active.mod.title}</p>
            </div>
            <div className="ws-route-meter">
              <span>{c.passed} <b>{passed} / {plan.modules.length}</b></span>
              <progress aria-label={c.passed} value={passed} max={plan.modules.length || 1} />
            </div>
          </div>
          {active && upcoming.length > 0 && <>
            <p className="ws-route-k">{c.moduleNext}<span>{t.doneOf(active.doneInMod, active.steps.length)}</span></p>
            {upcoming.map(({ step: s }) => <StepLink className="ws-task" key={s.id} step={s}>
              <i>{STEP_ICON[s.kind]}</i><strong>{s.title}</strong>
              <small>{tx(STEP_KIND_LABEL[s.kind], lang)} · {UI[lang].minutes(s.minutes)}</small><RightOutlined />
            </StepLink>)}
          </>}
        </> : picked && !failed ? <div role="status" aria-label={t.checking} className="sk-stack ws-path-wait">
          <div className="sk-row sk-full"><Bone w="38%" h={13} /><Bone w={42} h={15} className="sk-end" /></div>
          <Bone w="100%" h={8} r={8} /><Bone w="72%" h={13} />
        </div> : <EmptyState icon={<CompassOutlined />} title={!picked ? c.pick : c.loadError}>
          {!picked ? <button className="ws-btn is-primary" onClick={change}>{t.start} <ArrowRightOutlined /></button>
            : <button className="ws-btn is-ghost" onClick={mastery.refresh}><ReloadOutlined /> {c.retry}</button>}
        </EmptyState>}
      </section>
      {/* The short things of the day, always the same three lines: a line with nothing to do shows a tick. */}
      <section className="ws-panel ws-today">
        <div className="ws-heading"><h2>{c.then}</h2></div>
        {interrupted && pending && !sameCourse && <Unfinished course={interrupted} lessonId={pending.lessonId} lang={lang} />}
        <Link to={habitPath('words', lang)} className="ws-task is-words">
          <i><ReadOutlined /></i><strong>{c.words}</strong>
          <small>{h.dueWords ? c.toReview + ' · ' + h.dueWords : <CheckOutlined aria-label={UI[lang].completed} />}</small><RightOutlined />
        </Link>
        <Link to={habitPath('mistakes', lang)} className="ws-task is-mistakes">
          <i><ReloadOutlined /></i><strong>{c.mistakes}</strong>
          <small>{h.openMistakes ? c.toReview + ' · ' + h.openMistakes : <CheckOutlined aria-label={UI[lang].completed} />}</small><RightOutlined />
        </Link>
        <StepLink step={game} className="ws-task is-game"><i><TrophyOutlined /></i><strong>{game.title}</strong>
          <small>{played ? <CheckOutlined aria-label={UI[lang].completed} /> : UI[lang].minutes(game.minutes)}</small><RightOutlined />
        </StepLink>
        {progress.certsEnabled && <Link className="ws-today-foot" to={progressPath(lang) + '#certificates'}><SafetyCertificateOutlined /> {c.certificates} <ArrowRightOutlined /></Link>}
      </section>
    </div>
    <nav className="ws-shortcuts" aria-label={c.shortcuts}>
      <Link to={readingPath(lang)}><ReadOutlined /> {c.reading}</Link>
      <Link to={listeningPath(lang)}><CustomerServiceOutlined /> {c.listening}</Link>
      <Link to={dictationPath(lang)}><EditOutlined /> {c.dictation}</Link>
      <Link to={drillsPath('grammar', lang)}><ApartmentOutlined /> {tx(skillById('grammar').name, lang)}</Link>
      <Link to={drillsPath('vocabulary', lang)}><FontSizeOutlined /> {tx(skillById('vocabulary').name, lang)}</Link>
      <Link to={categoryPath(categoryById('verbs')!, lang)}><BookOutlined /> {c.verbs}</Link>
    </nav>
    {recommended.length > 0 && <section className="ws-shelf ws-recs">
      <div className="ws-heading"><h2>{c.explore}</h2><Link to={hubPath(lang) + '#courses'}>{c.all} <ArrowRightOutlined /></Link></div>
      <div>{recommended.map(({ course, reason }) => <Link className="ws-tile" key={course.id} to={coursePath(course, lang)}>
        <img alt="" loading="lazy" src={imageUrl(course.image, 640)} />
        <em className={'ws-why is-' + reason.kind}>{why(reason)}</em>
        <small>{course.level} · {UI[lang].minutes(course.minutes)}</small><strong>{tx(course.title, lang)}</strong>
      </Link>)}</div>
    </section>}
    {savedCourses.length > 0 && <section className="ws-shelf">
      <div className="ws-heading"><h2>{c.saved}</h2><Link to={hubPath(lang) + '#saved'}>{c.saved} ({savedCourses.length}) <ArrowRightOutlined /></Link></div>
      <div>{savedCourses.slice(0, 3).map(course => <Link className="ws-tile" key={course.id} to={coursePath(course, lang)}>
        <img alt="" loading="lazy" src={imageUrl(course.image, 640)} />
        <small>{course.level} · {UI[lang].minutes(course.minutes)}</small><strong>{tx(course.title, lang)}</strong>
      </Link>)}</div>
    </section>}
  </div>;
}

