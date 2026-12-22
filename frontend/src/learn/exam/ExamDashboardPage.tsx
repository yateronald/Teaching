// Exam dashboard: where the learner stands in the four skills of the TCF, on
// the official scale (score, CEFR, NCLC), against their own goal. It reads the
// same results as the Exam Simulator's dashboard, so a free test taken here and
// a simulation taken there land in the same place.
// Two views: the overview, and every result. A result opens its correction in
// the Exam Simulator's own correction page, for the four skills.
import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AimOutlined, ArrowRightOutlined, CalendarOutlined, CheckCircleFilled, ClockCircleOutlined, CloseOutlined, CrownFilled,
  EditOutlined, ExportOutlined, FileDoneOutlined, FlagFilled, FundOutlined, LoadingOutlined, PlayCircleFilled,
  ReloadOutlined, RightOutlined, RiseOutlined, ThunderboltFilled, TrophyOutlined,
} from '@ant-design/icons';
import {
  EXAM_LABEL, NCLC_MIN_SCORE, NCLC_OPTIONS, SKILLS, SKILL_ORDER, daysUntil, durationText, minutesText, nclcBandPercent,
  nclcMinPercent, nclcScalePercent, scoreText, scoreUnit, skillMilestone, toneFor, type ExamTarget,
} from '../../components/Candidate/candidateModel';
import { accountPath } from '../account/paths';
import { useAccount } from '../account/store';
import { habitPath } from '../paths';
import { LearnShell, useMounted } from '../shell';
import type { Lang } from '../types';
import { workspaceCopy } from '../workspace/copy';
import { EmptyState, PageHead, PageTabs } from '../workspace/Page';
import { PageSkeleton } from '../workspace/Skeleton';
import {
  isTestSkill, loadOverview, loadResults, saveGoal,
  type Attempt, type ExamOverview, type ExamPlan, type Goal, type Results, type SkillKey, type SkillSummary,
} from './api';
import { examCopy, type ExamCopy } from './copy';
import { ExamUpgradeModal } from './ExamUpgrade';
import { GuestInvite, LevelChips, SKILL_ICON, agoOf, errorLine, fmtDate, skillStyle, useSimulator } from './parts';
import { useExamRoom } from './room';
import './exam.css';

const PAGE = 20;
const LEVELS = [4, 5, 6, 7, 8, 9, 10];

export default function ExamDashboardPage({ lang }: { lang: Lang }) {
  const account = useAccount();
  return <DashboardAccount key={account.user?.id ?? 'guest'} lang={lang} />;
}

function DashboardAccount({ lang }: { lang: Lang }) {
  const c = examCopy(lang);
  const w = workspaceCopy(lang);
  const account = useAccount();
  const mounted = useMounted();
  const [params] = useSearchParams();
  const tab = params.get('tab') === 'results' ? 'results' : 'overview';
  const userId = mounted ? account.user?.id ?? null : null;
  const [data, setData] = useState<ExamOverview | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error' | 'signin'>('loading');
  const [error, setError] = useState('');
  const [goalOpen, setGoalOpen] = useState(false);
  const [upgrade, setUpgrade] = useState<{ focus: SkillKey | null } | null>(null);
  const simulator = useSimulator(lang);
  const navigate = useNavigate();

  const load = useCallback(async (quiet = false) => {
    if (!quiet) setState('loading');
    try {
      setData(await loadOverview());
      setState('ready');
    } catch (e) {
      if (!quiet) { setError(errorLine(examCopy(lang), e)); setState('error'); }
    }
  }, [lang]);

  useEffect(() => {
    if (!mounted || account.status === 'unknown') return;
    if (!userId) { setState('signin'); return; }
    void load();
  }, [mounted, account.status, userId, load]);

  const hasPlan = !!data?.plan.exam;
  const opens = (k: SkillKey) => !!data && skillOpen(data.plan, k);
  const practice = habitPath('examPractice', lang);
  const here = habitPath('examDashboard', lang);

  // A result opens its correction here, in the Exam Simulator's own correction page. Without a plan, the
  // corrections of the free series stay open; the server refuses the others, and the plans are shown.
  const room = useExamRoom(lang, {
    changed: () => { void load(true); },
    needsPlan: job => setUpgrade({ focus: job.kind === 'review' ? job.skill : null }),
  });
  const openAttempt = (a: Attempt) => {
    if (hasPlan || (opens(a.skill) && !isTestSkill(a.skill))) void room.open({ kind: 'review', skill: a.skill, id: a.id, attempt: a }, 'portal');
    else if (isTestSkill(a.skill)) void room.open({ kind: 'review', skill: a.skill, id: a.id, attempt: a }, 'site');
    else setUpgrade({ focus: a.skill });
  };
  // Practising a skill: its series or subjects, on the practice page. Writing and speaking need a plan.
  const practise = (k: SkillKey) => {
    if (opens(k)) navigate(`${practice}?skill=${k}`);
    else setUpgrade({ focus: k });
  };

  const days = daysUntil(data?.goal?.exam_date);
  const sub = data?.goal?.exam_date && days != null && days >= 0
    ? `${EXAM_LABEL[data.goal.target_exam]} · ${days === 0 ? c.dashToday : c.dashDays(days)}` : c.dashSub;
  const seo = { title: `${w.examDashboard} · TCF Canada`, description: c.dashSub, path: here, noindex: true };

  return (
    <LearnShell lang={lang} alternates={{ en: habitPath('examDashboard', 'en'), fr: habitPath('examDashboard', 'fr') }} seo={seo}>
      {state === 'signin' ? <GuestInvite lang={lang} c={c} /> : (
        <section className="ex-page exd">
          <div className="lp-wrap ws-section">
            <PageHead title={w.examDashboard} sub={sub}>
              {state === 'ready' && (
                <button type="button" className="ws-btn is-ghost" onClick={() => setGoalOpen(true)}>
                  {data?.goal?.target_nclc || data?.goal?.exam_date ? <><EditOutlined aria-hidden /> {c.editGoal}</> : <><AimOutlined aria-hidden /> {c.setGoal}</>}
                </button>
              )}
              <Link className="ws-btn is-primary" to={practice}><PlayCircleFilled aria-hidden /> {c.practise}</Link>
            </PageHead>
            <PageTabs label={w.examDashboard} active={tab} tabs={[
              { id: 'overview', label: c.tabOverview, to: here, icon: <FundOutlined aria-hidden /> },
              { id: 'results', label: c.tabResults, to: `${here}?tab=results`, icon: <FileDoneOutlined aria-hidden />, count: data?.activity.total || undefined },
            ]} />

            {state === 'loading' && <PageSkeleton lang={lang} kind="report" title={false} />}
            {state === 'error' && (
              <EmptyState icon={<FundOutlined />} title={c.loadError} text={error}>
                <button type="button" className="ws-btn is-primary" onClick={() => { void load(); }}><ReloadOutlined aria-hidden /> {c.retry}</button>
              </EmptyState>
            )}
            {(simulator.error || room.error) && <p className="ex-alert" role="alert">{simulator.error || room.error}</p>}

            {state === 'ready' && data && (tab === 'overview'
              ? <Overview c={c} lang={lang} data={data} busy={simulator.busy} practice={practice}
                onPractise={practise} onOpen={openAttempt} onPlans={() => setUpgrade({ focus: null })}
                onSimulator={() => { void simulator.open('/app/exam-home'); }} onGoal={() => setGoalOpen(true)} />
              : <ResultsView c={c} data={data} practice={practice} onOpen={openAttempt} />)}
            {room.opening && <p className="exd-opening" role="status"><LoadingOutlined aria-hidden /> {c.roomOpening}</p>}
          </div>
        </section>
      )}

      {goalOpen && data && (
        <GoalEditor c={c} goal={data.goal} onClose={() => setGoalOpen(false)}
          onSaved={goal => { setData({ ...data, goal }); setGoalOpen(false); void load(true); }} />
      )}
      {room.element}
      {upgrade && <ExamUpgradeModal lang={lang} focus={upgrade.focus} onClose={() => setUpgrade(null)} />}
    </LearnShell>
  );
}

/* ── Overview ── */

type Step = { kind: 'measure' | 'boost' | 'keep' | 'locked'; skill?: SkillKey; title: string; text: string };

/** A skill this learner may practise: with a plan all of them; without one, reading and listening, and what the free trial opens. */
const skillOpen = (plan: ExamPlan, k: SkillKey): boolean => plan.exam || isTestSkill(k)
  || (plan.trial?.state === 'running' && (k === 'ee' ? plan.trial.ee : plan.trial.eo) > 0);

function nextStep(c: ExamCopy, data: ExamOverview): Step {
  const by = new Map(data.skills.map(s => [s.skill, s]));
  const missing = SKILL_ORDER.filter(k => !by.get(k)?.estimate);
  const open = (k: SkillKey) => skillOpen(data.plan, k);
  const first = missing.find(open);
  if (first) return { kind: 'measure', skill: first, title: c.stepMeasure(c.skill[first]), text: c.stepMeasureText };
  const target = data.goal?.target_nclc ?? null;
  // The lowest skill is the one that counts: it sets the overall level.
  const lowest = data.skills.filter(s => s.estimate)
    .sort((a, b) => (a.estimate!.nclc ?? 0) - (b.estimate!.nclc ?? 0) || a.estimate!.percent - b.estimate!.percent)[0];
  if (lowest) {
    const m = skillMilestone(lowest.skill, lowest.estimate!.score, lowest.estimate!.nclc, target);
    if (!m.reached) {
      const gap = `${m.missing} ${SKILLS[lowest.skill].max === 699 ? c.points : '/ 20'}`;
      return { kind: 'boost', skill: lowest.skill, title: c.stepBoost(c.skill[lowest.skill], m.goalNclc), text: c.stepBoostText(gap) };
    }
  }
  if (missing.length) return { kind: 'locked', skill: missing[0], title: c.stepLocked(c.skill[missing[0]]), text: c.stepLockedText };
  return { kind: 'keep', title: c.stepKeep, text: c.stepKeepText };
}

function Overview({ c, lang, data, busy, practice, onPractise, onOpen, onPlans, onSimulator, onGoal }: {
  c: ExamCopy; lang: Lang; data: ExamOverview; busy: boolean; practice: string;
  onPractise: (k: SkillKey) => void; onOpen: (a: Attempt) => void; onPlans: () => void; onSimulator: () => void; onGoal: () => void;
}) {
  const [view, setView] = useState<'skills' | 'time'>('skills');
  const [filter, setFilter] = useState<SkillKey | null>(null);
  const target = data.goal?.target_nclc ?? null;
  const by = useMemo(() => new Map(data.skills.map(s => [s.skill, s])), [data.skills]);
  const step = nextStep(c, data);
  const days = daysUntil(data.goal?.exam_date);
  const level = data.level;
  const hasPlan = data.plan.exam;
  const recent = data.recent.filter(a => !filter || a.skill === filter).slice(0, 8);
  const here = habitPath('examDashboard', lang);

  return <>
    <div className="exd-top">
      {/* Where the learner stands, on the NCLC scale */}
      <section className="exd-ready" aria-labelledby="exd-ready-t">
        <div className="exd-ready-main">
          <p className="exd-kicker" id="exd-ready-t">{c.overall}</p>
          <p className="exd-ready-n">
            {level.nclc != null ? <><small>NCLC</small><strong>{level.nclc}</strong></>
              : level.below_4 ? <strong className="is-text">{c.belowNclc4}</strong> : <strong className="is-none">—</strong>}
          </p>
          <p className="exd-ready-note">
            {level.skills_measured ? <><b>{c.measured(level.skills_measured)}</b> {c.overallNote}</> : c.overallEmpty}
          </p>
        </div>
        <div className="exd-ready-scale">
          <ol className="exd-scale" aria-label={`NCLC 4–10${level.nclc != null ? `: ${level.nclc}` : ''}`}>
            {LEVELS.map(n => (
              <li key={n} className={`${level.nclc != null && n <= level.nclc ? 'is-on' : ''}${n === level.nclc ? ' is-now' : ''}${n === target ? ' is-target' : ''}`}>
                {n === target && <span className="exd-scale-flag"><FlagFilled aria-hidden /> {c.target}</span>}
                <i aria-hidden />
                <b>{n}</b>
              </li>
            ))}
          </ol>
          <ul className="exd-scale-legend" aria-hidden>
            <li><b>4</b> {c.scale4}</li>
            <li><b>7</b> {c.scale7}</li>
            <li><b>9–10</b> {c.scale10}</li>
          </ul>
          <ul className="exd-ready-skills">
            {SKILL_ORDER.map(k => {
              const e = by.get(k)?.estimate;
              return (
                <li key={k} style={skillStyle(k)}>
                  <i aria-hidden>{SKILL_ICON[k]}</i>
                  <span>{c.skill[k]}</span>
                  <b className={e ? `is-${toneFor(e.nclc, target)}` : 'is-none'}>{e ? (e.nclc != null ? `NCLC ${e.nclc}` : '< 4') : '—'}</b>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* What to do next */}
      <section className={`exd-step is-${step.kind}`} style={step.skill ? skillStyle(step.skill) : undefined} aria-labelledby="exd-step-t">
        <p className="exd-kicker" id="exd-step-t"><RiseOutlined aria-hidden /> {c.nextStep}</p>
        <h2>{step.title}</h2>
        <p>{step.text}</p>
        {step.kind === 'locked' && step.skill
          ? <button type="button" className="ex-gold" onClick={() => onPractise(step.skill!)}><CrownFilled aria-hidden /> {c.seePlans}</button>
          : <Link className="ex-go" to={step.skill ? `${practice}?skill=${step.skill}` : practice}>
            <PlayCircleFilled aria-hidden /> {c.practise} <ArrowRightOutlined aria-hidden />
          </Link>}
        {!data.goal?.target_nclc && <button type="button" className="exd-step-goal" onClick={onGoal}><AimOutlined aria-hidden /> {c.setGoal}</button>}
      </section>
    </div>

    <div className="ws-kpis exd-kpis">
      <Kpi icon={<CalendarOutlined />} label={c.kpiExam} tone={days != null && days >= 0 && days <= 14 ? 'warn' : undefined}
        value={days == null ? c.kpiNotSet : days < 0 ? c.kpiPassed : days === 0 ? c.kpiToday : c.kpiDays(days)}
        sub={data.goal?.exam_date ? fmtDate(data.goal.exam_date, c) : undefined} />
      <Kpi icon={<TrophyOutlined />} label={c.kpiSkills} value={`${level.skills_measured} / 4`} tone={level.skills_measured === 4 ? 'ok' : undefined} />
      <Kpi icon={<FileDoneOutlined />} label={c.kpiTests} value={String(data.activity.total)} sub={c.kpiRecent(data.activity.last_30_days)} />
      <Kpi icon={<ClockCircleOutlined />} label={c.kpiTime} value={data.activity.minutes ? minutesText(data.activity.minutes) : '—'}
        sub={data.activity.last_at ? c.kpiLast(agoOf(data.activity.last_at, c)) : undefined} />
    </div>

    <div className="ws-sub"><h2>{c.fourSkills}</h2></div>
    <div className="exd-skills">
      {SKILL_ORDER.map(k => (
        <SkillPanel key={k} c={c} k={k} s={by.get(k)} target={target} hasPlan={hasPlan} practice={practice} onPractise={() => onPractise(k)} />
      ))}
    </div>

    <div className="exd-cols">
      <div className="exd-col">
        <section className="exd-card" aria-labelledby="exd-perf-t">
          <header className="exd-card-head">
            <h2 id="exd-perf-t">{c.performance}</h2>
            <div className="ws-seg" role="group" aria-label={c.performance}>
              <button type="button" aria-pressed={view === 'skills'} onClick={() => setView('skills')}>{c.bySkill}</button>
              <button type="button" aria-pressed={view === 'time'} onClick={() => setView('time')}>{c.overTime}</button>
            </div>
          </header>
          {view === 'skills' ? <BySkill c={c} by={by} target={target} /> : <OverTime c={c} by={by} target={target} />}
        </section>

        <section className="exd-card" aria-labelledby="exd-latest-t">
          <header className="exd-card-head">
            <h2 id="exd-latest-t">{c.latest}</h2>
            {data.activity.total > 0 && <Link className="exd-link" to={`${here}?tab=results`}>{c.allResults} <ArrowRightOutlined aria-hidden /></Link>}
          </header>
          {data.recent.length ? <>
            <SkillFilter c={c} value={filter} onChange={setFilter} />
            {recent.length
              ? <ul className="exd-rows">{recent.map(a => <ResultRow key={`${a.skill}-${a.id}`} c={c} a={a} target={target} onOpen={() => onOpen(a)} />)}</ul>
              : <p className="exd-none">{c.emptySkill}</p>}
          </> : (
            <EmptyState icon={<FileDoneOutlined />} title={c.emptyTitle} text={c.emptyText}>
              <Link className="ws-btn is-primary" to={practice}><PlayCircleFilled aria-hidden /> {data.plan.exam ? c.practise : c.startForFree}</Link>
            </EmptyState>
          )}
        </section>
      </div>

      <div className="exd-col is-side">
        <PlanCard c={c} lang={lang} data={data} busy={busy} onPlans={onPlans} onSimulator={onSimulator} />
        <ScoreGrid c={c} target={target} now={level.nclc} />
      </div>
    </div>
  </>;
}

function Kpi({ icon, label, value, sub, tone }: { icon: ReactNode; label: string; value: string; sub?: string; tone?: 'ok' | 'warn' }) {
  return (
    <div className={`ws-kpi${tone ? ` is-${tone}` : ''}`}>
      <i aria-hidden>{icon}</i>
      <div>
        <span>{label}</span>
        <b>{value}</b>
        {sub && <small>{sub}</small>}
      </div>
    </div>
  );
}

/* ── One skill: level, trend, distance to the next level ── */

function Spark({ points }: { points: number[] }) {
  if (points.length < 2) return <svg className="exd-spark is-flat" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden><line x1="0" y1="24" x2="100" y2="24" /></svg>;
  const lo = Math.min(...points);
  const hi = Math.max(...points);
  const span = Math.max(8, hi - lo);
  const xy = points.map((p, i) => `${((i / (points.length - 1)) * 100).toFixed(1)},${(28 - ((p - lo) / span) * 24).toFixed(1)}`);
  return (
    <svg className="exd-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden>
      <polygon points={`0,32 ${xy.join(' ')} 100,32`} />
      <polyline points={xy.join(' ')} />
    </svg>
  );
}

function SkillPanel({ c, k, s, target, hasPlan, practice, onPractise }: {
  c: ExamCopy; k: SkillKey; s: SkillSummary | undefined; target: number | null; hasPlan: boolean; practice: string; onPractise: () => void;
}) {
  const e = s?.estimate ?? null;
  const max = SKILLS[k].max;
  const m = skillMilestone(k, e?.score, e?.nclc, target);
  const unit = max === 699 ? c.points : '/ 20';
  const locked = !hasPlan && (k === 'ee' || k === 'eo');
  return (
    <article className="exd-skill" style={skillStyle(k)}>
      <header>
        <span className="ex-card-ico" aria-hidden>{SKILL_ICON[k]}</span>
        <div className="ex-card-name">
          <h3>{c.skill[k]}</h3>
          <span><b>{k.toUpperCase()}</b> {c.skillOther[k]}</span>
        </div>
      </header>

      {e ? <>
        <div className="exd-skill-now">
          <p><span>{c.estimated}</span><strong>{scoreText(e.score, max)} <small>{scoreUnit(max)}</small></strong></p>
          <LevelChips cefr={e.cefr} nclc={e.nclc} target={target} c={c} />
        </div>
        <Spark points={(s?.trend ?? []).map(t => t.percent)} />
        <div className="exd-mile">
          <span className="exd-mile-bar" role="img" aria-label={`${m.progressPct}%`}><i style={{ width: `${m.progressPct}%` }} /></span>
          <small>{m.reached ? <><CheckCircleFilled aria-hidden /> {c.reached(m.goalNclc)}</> : c.toNclc(`${m.missing} ${unit}`, m.goalNclc)}</small>
        </div>
        <dl className="exd-skill-facts">
          <div><dt>{c.best}</dt><dd>{s?.best ? scoreText(s.best.score, max) : '—'}</dd></div>
          <div><dt>{c.results}</dt><dd>{s?.attempts ?? 0}</dd></div>
          <div><dt>{c.last}</dt><dd>{agoOf(s?.last_at, c)}</dd></div>
        </dl>
      </> : (
        <div className="exd-skill-empty">
          <strong>{c.notAssessed}</strong>
          <span>{c.format[k]}</span>
        </div>
      )}

      {locked
        ? <button type="button" className="ex-gold is-wide" onClick={onPractise}><CrownFilled aria-hidden /> {c.premium}</button>
        : <Link className="exd-skill-go" to={`${practice}?skill=${k}`}>{c.practise} <ArrowRightOutlined aria-hidden /></Link>}
    </article>
  );
}

/* ── Performance: the four skills on one NCLC axis, and each skill over time ── */

function BySkill({ c, by, target }: { c: ExamCopy; by: Map<SkillKey, SkillSummary>; target: number | null }) {
  const marks = [4, 7, 10];
  return (
    <div className="exd-bars">
      <div className="exd-bars-axis" aria-hidden>
        <span />
        <div>
          {marks.map(n => <b key={n} style={{ left: `${nclcBandPercent(n)}%` }}>NCLC {n}</b>)}
        </div>
        <span />
      </div>
      {SKILL_ORDER.map(k => {
        const e = by.get(k)?.estimate ?? null;
        const max = SKILLS[k].max;
        const label = e ? `${scoreText(e.score, max)} ${scoreUnit(max)}${e.nclc != null ? ` · NCLC ${e.nclc}` : ''}` : c.notAssessed;
        return (
          <div key={k} className="exd-bar" style={skillStyle(k)} title={`${c.skill[k]}: ${label}`}>
            <span className="exd-bar-name"><b>{k.toUpperCase()}</b> {c.skill[k]}</span>
            <div className="exd-bar-track" role="img" aria-label={`${c.skill[k]}: ${label}`}>
              {marks.map(n => <i key={n} className="exd-bar-tick" style={{ left: `${nclcBandPercent(n)}%` }} />)}
              {target != null && <i className="exd-bar-target" style={{ left: `${nclcBandPercent(target)}%` }} />}
              {e && <i className="exd-bar-fill" style={{ width: `${nclcScalePercent(k, e.score)}%` }} />}
            </div>
            <span className="exd-bar-value">{e ? <>{scoreText(e.score, max)} <small>{scoreUnit(max)}</small></> : '—'}</span>
          </div>
        );
      })}
      {target != null && <p className="exd-legend"><i className="exd-legend-target" aria-hidden /> {c.target}: NCLC {target}</p>}
    </div>
  );
}

function OverTime({ c, by, target }: { c: ExamCopy; by: Map<SkillKey, SkillSummary>; target: number | null }) {
  const all = SKILL_ORDER.flatMap(k => by.get(k)?.trend ?? []);
  const times = all.map(p => new Date(p.at).getTime()).filter(Number.isFinite);
  if (!SKILL_ORDER.some(k => (by.get(k)?.trend.length ?? 0) >= 2)) return <p className="exd-none">{c.chartEmpty}</p>;
  const from = Math.min(...times);
  const to = Math.max(...times);
  const xOf = (at: string) => (to > from ? ((new Date(at).getTime() - from) / (to - from)) * 100 : 50);
  return (
    <div className="exd-trends">
      {SKILL_ORDER.map(k => {
        const trend = by.get(k)?.trend ?? [];
        const max = SKILLS[k].max;
        // The target line only where there is something to compare it with.
        const goal = target != null && trend.length ? nclcMinPercent(k, target) : null;
        const pts = trend.map(p => ({ x: xOf(p.at), y: 100 - Math.max(0, Math.min(100, p.percent)), p }));
        const last = trend[trend.length - 1];
        return (
          <figure key={k} className="exd-trend" style={skillStyle(k)}>
            <figcaption>
              <span><b>{k.toUpperCase()}</b> {c.skill[k]}</span>
              <strong>{last ? <>{scoreText(last.score, max)} <small>{scoreUnit(max)}</small></> : '—'}</strong>
            </figcaption>
            <div className="exd-plot">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                {[0, 50, 100].map(y => <line key={y} className="exd-plot-grid" x1="0" x2="100" y1={y} y2={y} />)}
                {goal != null && <line className="exd-plot-goal" x1="0" x2="100" y1={100 - goal} y2={100 - goal} />}
                {pts.length >= 2 && <polyline points={pts.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')} />}
              </svg>
              {goal != null && <span className="exd-plot-goal-l" style={{ top: `${100 - goal}%` }}>NCLC {target}</span>}
              {pts.map((p, i) => (
                <i key={i} tabIndex={0} style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  aria-label={`${fmtDate(p.p.at, c)}: ${scoreText(p.p.score, max)} ${scoreUnit(max)}`}
                  data-tip={`${fmtDate(p.p.at, c, false)} · ${scoreText(p.p.score, max)} ${scoreUnit(max)}`} />
              ))}
              {!pts.length && <em>{c.notAssessed}</em>}
            </div>
          </figure>
        );
      })}
      <p className="exd-legend">
        <span>{fmtDate(new Date(from).toISOString(), c)} → {fmtDate(new Date(to).toISOString(), c)}</span>
        <span>{c.chartAxis} (0–100 %)</span>
        {target != null && <span><i className="exd-legend-goal" aria-hidden /> {c.target}: NCLC {target}</span>}
      </p>
    </div>
  );
}

/* ── Results ── */

function SkillFilter({ c, value, onChange, counts }: {
  c: ExamCopy; value: SkillKey | null; onChange: (k: SkillKey | null) => void; counts?: Record<SkillKey, number>;
}) {
  return (
    <div className="ws-seg exd-filter" role="group" aria-label={c.results}>
      <button type="button" aria-pressed={value === null} onClick={() => onChange(null)}>{c.all}</button>
      {SKILL_ORDER.map(k => (
        <button key={k} type="button" aria-pressed={value === k} title={c.skill[k]} onClick={() => onChange(k)}>
          {k.toUpperCase()}{counts ? <small> {counts[k] ?? 0}</small> : null}
        </button>
      ))}
    </div>
  );
}

function ResultRow({ c, a, target, onOpen }: { c: ExamCopy; a: Attempt; target: number | null; onOpen: () => void }) {
  return (
    <li>
      <button type="button" className="exd-row" style={skillStyle(a.skill)} onClick={onOpen}>
        <span className="exd-row-ico" aria-hidden>{SKILL_ICON[a.skill]}</span>
        <span className="exd-row-main">
          <strong>{a.title || c.skill[a.skill]}</strong>
          <small>{c.skill[a.skill]} · {fmtDate(a.at, c)}{a.duration_seconds ? ` · ${durationText(a.duration_seconds)}` : ''}</small>
        </span>
        <span className="exd-row-score">{scoreText(a.score, a.max)} <small>{scoreUnit(a.max)}</small></span>
        <LevelChips cefr={a.cefr} nclc={a.nclc} target={target} c={c} measured={a.score != null} />
        <RightOutlined className="exd-row-go" aria-hidden />
      </button>
    </li>
  );
}

function ResultsView({ c, data, practice, onOpen }: { c: ExamCopy; data: ExamOverview; practice: string; onOpen: (a: Attempt) => void }) {
  const [skill, setSkill] = useState<SkillKey | null>(null);
  const [page, setPage] = useState<Results | null>(null);
  const [items, setItems] = useState<Attempt[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const target = data.goal?.target_nclc ?? null;

  const fetchPage = useCallback(async (k: SkillKey | null, offset: number) => {
    setBusy(true);
    setError('');
    try {
      const res = await loadResults(k, offset, PAGE);
      setPage(res);
      setItems(prev => (offset ? [...prev, ...res.items] : res.items));
    } catch (e) {
      setError(errorLine(c, e));
    } finally {
      setBusy(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { void fetchPage(skill, 0); }, [skill, fetchPage]);

  const pick = (k: SkillKey | null) => { if (k !== skill) { setItems([]); setSkill(k); } };
  const total = page?.total ?? 0;
  const more = Math.min(PAGE, total - items.length);
  return (
    <section className="exd-card exd-results">
      {/* The four skills at a glance: best result and estimated level. A card filters the list. */}
      <div className="exd-sums" role="group" aria-label={c.bySkill}>
        {SKILL_ORDER.map(k => {
          const s = data.skills.find(x => x.skill === k);
          const on = skill === k;
          return (
            <button key={k} type="button" className={`exd-sum${on ? ' is-on' : ''}`} style={skillStyle(k)} aria-pressed={on} onClick={() => pick(on ? null : k)}>
              <span className="ex-card-ico" aria-hidden>{SKILL_ICON[k]}</span>
              <span className="exd-sum-main">
                <span className="exd-sum-name">{c.skill[k]}</span>
                {s?.best
                  ? <span className="exd-sum-best"><b>{scoreText(s.best.score, SKILLS[k].max)}</b> <small>{scoreUnit(SKILLS[k].max)}</small>{s.best.cefr && <span className="ex-cefr">{s.best.cefr}</span>}</span>
                  : <span className="exd-sum-none">{c.noResult}</span>}
                <span className="exd-sum-meta">
                  {s?.estimate ? `${c.estimated} ${s.estimate.cefr ?? ''}${s.estimate.nclc ? ` · NCLC ${s.estimate.nclc}` : ''}` : c.resultCount(s?.attempts ?? 0)}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <header className="exd-card-head">
        <h2>{c.allResults}</h2>
        {page && <span className="exd-count">{c.resultCount(total)}</span>}
      </header>
      <SkillFilter c={c} value={skill} onChange={pick} counts={page?.counts} />

      {error && (
        <div className="exd-none" role="alert">
          {error} <button type="button" className="ws-btn is-quiet" onClick={() => { void fetchPage(skill, items.length); }}><ReloadOutlined aria-hidden /> {c.retry}</button>
        </div>
      )}
      {!error && busy && !items.length && <p className="exd-none" role="status"><LoadingOutlined /> {c.opening}</p>}
      {!error && !busy && !items.length && (
        <EmptyState icon={<FileDoneOutlined />} title={skill ? c.emptySkill : c.emptyTitle} text={c.emptyText}>
          <Link className="ws-btn is-primary" to={skill ? `${practice}?skill=${skill}` : practice}>
            <PlayCircleFilled aria-hidden /> {data.plan.exam ? c.practise : c.startForFree}
          </Link>
        </EmptyState>
      )}

      {items.length > 0 && (
        <div className="exd-table-wrap">
          <table className="exd-table">
            <thead>
              <tr><th scope="col">{c.colTest}</th><th scope="col">{c.colDate}</th><th scope="col">{c.colTime}</th><th scope="col" className="is-num">{c.colScore}</th><th scope="col">{c.colLevel}</th><th aria-hidden /></tr>
            </thead>
            <tbody>
              {items.map(a => (
                <tr key={`${a.skill}-${a.id}`} style={skillStyle(a.skill)} onClick={() => onOpen(a)}>
                  <th scope="row">
                    <button type="button" className="exd-table-open" onClick={e => { e.stopPropagation(); onOpen(a); }}>
                      <span className="exd-row-ico" aria-hidden>{SKILL_ICON[a.skill]}</span>
                      <span className="exd-row-main">
                        <strong>{a.title || c.skill[a.skill]}</strong>
                        <small>{c.skill[a.skill]}{a.detail ? ` · ${c.correct(a.detail)}` : ''}</small>
                      </span>
                    </button>
                  </th>
                  <td data-label={c.colDate}>{fmtDate(a.at, c)}</td>
                  <td data-label={c.colTime}>{durationText(a.duration_seconds)}</td>
                  <td data-label={c.colScore} className="is-num"><b>{scoreText(a.score, a.max)}</b> <small>{scoreUnit(a.max)}</small></td>
                  <td data-label={c.colLevel}><LevelChips cefr={a.cefr} nclc={a.nclc} target={target} c={c} measured={a.score != null} /></td>
                  <td className="exd-table-go" aria-hidden><RightOutlined /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {items.length > 0 && more > 0 && (
        <div className="exd-more">
          <button type="button" className="ws-btn is-ghost" disabled={busy} onClick={() => { void fetchPage(skill, items.length); }}>
            {busy && <LoadingOutlined aria-hidden />} {c.showMore(more)}
          </button>
        </div>
      )}
    </section>
  );
}

/* ── The learner's plan and AI corrections ── */

function PlanCard({ c, lang, data, busy, onPlans, onSimulator }: {
  c: ExamCopy; lang: Lang; data: ExamOverview; busy: boolean; onPlans: () => void; onSimulator: () => void;
}) {
  const { plan, credits } = data;
  const refill = data.credit_schedule?.next_renewal_at ?? null;
  const trial = plan.trial?.state === 'running' ? plan.trial : null;
  if (!plan.exam && trial) {
    // The free trial of a new account: its end, the corrections it gives, and the plans.
    const parts = (['ee', 'eo'] as const).filter(k => trial[k] > 0);
    return (
      <section className="exd-card exd-plan">
        <header className="exd-card-head"><h2>{c.myPlan}</h2><span className="ws-pill">{c.trialPlan}</span></header>
        <p>{c.planUntil(fmtDate(trial.until, c))}</p>
        {credits && parts.length > 0 && <>
          <p className="exd-kicker"><ThunderboltFilled aria-hidden /> {c.credits}</p>
          <div className="exd-credits">
            {parts.map(k => (
              <div key={k} style={skillStyle(k)}><i aria-hidden>{SKILL_ICON[k]}</i><span>{c.skill[k]}</span><b>{credits[k]}</b></div>
            ))}
          </div>
        </>}
        <button type="button" className="ex-gold is-wide" onClick={onPlans}><CrownFilled aria-hidden /> {c.seePlans}</button>
      </section>
    );
  }
  if (!plan.exam) {
    return (
      <section className="exd-card exd-plan is-free">
        <header className="exd-card-head"><h2>{c.myPlan}</h2><span className="ws-pill is-plain">{c.planFree}</span></header>
        <p>{plan.expired ? c.expiredBannerText : c.planFreeText}</p>
        <button type="button" className="ex-gold is-wide" onClick={onPlans}><CrownFilled aria-hidden /> {plan.expired ? c.renew : c.seePlans}</button>
      </section>
    );
  }
  // Standard and Exam Simulator bought separately are Premium for as long as both run.
  const name = plan.tier === 'staff' ? c.planTeam : plan.exam_tier === 'premium' || plan.tier === 'premium' ? c.planPremium : c.planExam;
  return (
    <section className="exd-card exd-plan">
      <header className="exd-card-head"><h2>{c.myPlan}</h2><span className="ws-pill is-ok">{name}</span></header>
      {plan.combined && <p className="exd-plan-made">{c.planCombined}</p>}
      {plan.until && <p>{plan.combined ? c.planExamUntil(fmtDate(plan.until, c)) : c.planUntil(fmtDate(plan.until, c))}</p>}
      {credits && <>
        <p className="exd-kicker"><ThunderboltFilled aria-hidden /> {c.credits}</p>
        <div className="exd-credits">
          {(['ee', 'eo'] as const).map(k => (
            <div key={k} style={skillStyle(k)}><i aria-hidden>{SKILL_ICON[k]}</i><span>{c.skill[k]}</span><b>{credits[k]}</b></div>
          ))}
        </div>
        <small className="exd-plan-note">{refill ? c.creditsRefill(fmtDate(refill, c)) : c.creditsNote}</small>
      </>}
      <div className="exd-plan-actions">
        <button type="button" className="ws-btn is-primary" disabled={busy} onClick={onSimulator}>
          {busy ? <LoadingOutlined aria-hidden /> : <ExportOutlined aria-hidden />} {c.openSimulator}
        </button>
        {plan.tier !== 'staff' && <Link className="ws-btn is-quiet" to={accountPath('subscription', lang)}>{c.managePlan}</Link>}
      </div>
    </section>
  );
}

/* ── The official scale ── */

function ScoreGrid({ c, target, now }: { c: ExamCopy; target: number | null; now: number | null }) {
  return (
    <section className="exd-card exd-grid" aria-labelledby="exd-grid-t">
      <header className="exd-card-head"><h2 id="exd-grid-t">{c.grid}</h2></header>
      <table>
        <thead>
          <tr><th scope="col">NCLC</th><th scope="col">CE <small>/699</small></th><th scope="col">CO <small>/699</small></th><th scope="col">EE · EO <small>/20</small></th></tr>
        </thead>
        <tbody>
          {[...LEVELS].reverse().map(n => (
            <tr key={n} className={`${n === target ? 'is-target' : ''}${n === now ? ' is-now' : ''}`}>
              <th scope="row">{n}{n === target && <FlagFilled aria-label={c.gridTarget} />}</th>
              <td>{NCLC_MIN_SCORE.ce[n]}+</td>
              <td>{NCLC_MIN_SCORE.co[n]}+</td>
              <td>{NCLC_MIN_SCORE.ee[n]}+</td>
            </tr>
          ))}
        </tbody>
      </table>
      {target != null && c.nclcNotes[target] && <p className="exd-grid-note"><FlagFilled aria-hidden /> <b>NCLC {target}</b> {c.nclcNotes[target]}</p>}
    </section>
  );
}

/* ── The goal: which exam, which level, when ── */

function GoalEditor({ c, goal, onClose, onSaved }: { c: ExamCopy; goal: Goal | null; onClose: () => void; onSaved: (goal: Goal) => void }) {
  const [exam, setExam] = useState<ExamTarget>(goal?.target_exam ?? 'tcf_canada');
  const [nclc, setNclc] = useState<number | null>(goal?.target_nclc ?? null);
  const [date, setDate] = useState(goal?.exam_date?.slice(0, 10) ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !busy) onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [busy, onClose]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onSaved(await saveGoal({ target_exam: exam, target_nclc: nclc, exam_date: date || null }));
    } catch (err) {
      setError(errorLine(c, err));
      setBusy(false);
    }
  };
  // Drawn on the page frame, above the menu and the top bar.
  const host = typeof document === 'undefined' ? null : document.querySelector('.ws-frame') ?? document.body;
  if (!host) return null;
  return createPortal(
    <div className="exd-modal" role="dialog" aria-modal="true" aria-labelledby="exd-goal-t" onClick={e => { if (e.target === e.currentTarget && !busy) onClose(); }}>
      <form className="exd-modal-card" onSubmit={e => { void submit(e); }}>
        <header>
          <h2 id="exd-goal-t"><AimOutlined aria-hidden /> {c.goalTitle}</h2>
          <button type="button" className="exd-modal-x" onClick={onClose} aria-label={c.close} disabled={busy}><CloseOutlined /></button>
        </header>

        <label className="exd-field">
          <span>{c.goalExam}</span>
          <select value={exam} onChange={e => setExam(e.target.value as ExamTarget)}>
            {(Object.keys(EXAM_LABEL) as ExamTarget[]).map(k => <option key={k} value={k}>{EXAM_LABEL[k]}</option>)}
          </select>
        </label>

        <fieldset className="exd-field">
          <legend>{c.goalLevel}</legend>
          <div className="exd-levels" role="radiogroup" aria-label={c.goalLevel}>
            {NCLC_OPTIONS.map(n => (
              <button key={n} type="button" role="radio" aria-checked={nclc === n} className={nclc === n ? 'is-on' : undefined} onClick={() => setNclc(nclc === n ? null : n)}>{n}</button>
            ))}
          </div>
          <small>{nclc != null ? <><b>NCLC {nclc}</b> {c.nclcNotes[nclc]}</> : c.goalNone}</small>
        </fieldset>

        <label className="exd-field">
          <span>{c.goalDate}</span>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          <small>{c.goalDateHint}</small>
        </label>

        {error && <p className="ex-alert" role="alert">{error}</p>}
        <footer>
          <button type="button" className="ws-btn is-ghost" onClick={onClose} disabled={busy}>{c.cancel}</button>
          <button type="submit" className="ws-btn is-primary" disabled={busy}>{busy && <LoadingOutlined aria-hidden />} {c.save}</button>
        </footer>
      </form>
    </div>,
    host,
  );
}
