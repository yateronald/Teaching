import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightOutlined, BookOutlined, CheckCircleFilled, CheckOutlined, ClockCircleOutlined,
  FireFilled, SafetyCertificateOutlined, SettingOutlined, StarFilled, TrophyOutlined,
} from '@ant-design/icons';
import { DAILY_GOALS, dayKey, minutesOn } from '../habits/model';
import { setDailyGoal, summarize } from '../habits/store';
import { progressPath } from '../paths';
import type { DashboardViewModel } from '../pages/progressModel';
import { setWeeklyGoal, type Progress } from '../progress';
import type { Lang } from '../types';
import { workspaceCopy } from './copy';
import { PageHead, PageTabs } from './Page';
import './progress.css';

const periods = [7, 14, 30];
const defaultMetrics = ['streak', 'activities', 'badges', 'certs'];
function preferences(key: string) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    const metrics = Array.isArray(data.metrics) ? data.metrics.filter((id: unknown) => typeof id === 'string') as string[] : [];
    return { period: periods.find(n => n === data.period) ?? 7, metrics: metrics.length ? metrics : defaultMetrics };
  } catch { return { period: 7, metrics: defaultMetrics }; }
}

/** The title and the tabs of Progress. The certificates are one of its tabs. */
export function ProgressHead({ lang, tab, children }: { lang: Lang; tab: string; children?: ReactNode }) {
  const c = workspaceCopy(lang);
  const home = progressPath(lang);
  const tabs = [['overview', c.summary], ['paths', c.paths], ['courses', c.courses], ['practice', c.practice],
    ['activity', c.history], ['certificates', c.certificates]];
  return <>
    <PageHead title={c.insights} sub={c.progressSub}>{children}</PageHead>
    <PageTabs label={c.insights} active={tab}
      tabs={tabs.map(([id, label]) => ({ id, label, to: home + (id === 'overview' ? '' : '#' + id) }))} />
  </>;
}

export function ProgressOverview({ userId, lang, vm, progress, tab, children }: {
  userId: number; lang: Lang; vm: DashboardViewModel; progress: Progress; tab: string; children: ReactNode;
}) {
  const c = workspaceCopy(lang);
  const key = 'lfwn:progress-view:' + userId;
  const [prefs, setPrefs] = useState(() => preferences(key));
  const [customize, toggle] = useState(false);
  const [temporary, setTemporary] = useState(false);
  const update = (next: typeof prefs) => {
    setPrefs(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { setTemporary(true); }
  };
  const { kpis } = vm;
  const home = progressPath(lang);
  const { goal, todayMinutes } = summarize(progress);
  const todayPct = Math.min(100, Math.round(todayMinutes * 100 / Math.max(1, goal)));
  const weekMet = vm.activeDaysThisWeek >= vm.weeklyGoal;
  const metrics = [
    { id: 'streak', label: c.streak, value: kpis.currentStreak, icon: <FireFilled />, href: '#ld-cal-h' },
    { id: 'activities', label: c.activities, value: kpis.totalActivities, icon: <CheckCircleFilled />, href: '#activity' },
    { id: 'badges', label: c.badges, value: vm.badgesEarned, icon: <TrophyOutlined />, href: '#ld-badges-h' },
    { id: 'certs', label: c.certificates, value: kpis.certificatesCount, icon: <SafetyCertificateOutlined />, href: '#certificates' },
    { id: 'courses', label: c.finished, value: kpis.coursesCompleted, icon: <BookOutlined />, href: '#courses' },
    { id: 'xp', label: 'XP', value: kpis.xp, icon: <StarFilled />, href: '#activity' },
  ];
  const locale = document.documentElement.lang || lang;
  const format = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short' });
  const days = Array.from({ length: prefs.period }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1 - prefs.period);
    return { date, minutes: minutesOn(progress.time, dayKey(date)) };
  });
  const max = Math.max(goal, ...days.map(d => d.minutes));
  return <div className="ws-insights">
    <ProgressHead lang={lang} tab={tab}>
      {children}
      <button className="ws-btn is-ghost" aria-expanded={customize} onClick={() => toggle(!customize)}><SettingOutlined /> {c.customize}</button>
    </ProgressHead>
    {customize && <div className="ws-panel ws-prefs">
      <h2>{c.goals}</h2>
      <div className="ws-actions">
        <label>{c.daily}
          <select value={goal} onChange={e => setDailyGoal(Number(e.target.value))}>
            {[...new Set([...DAILY_GOALS, goal])].sort((x, y) => x - y).map(n => <option key={n} value={n}>{n} {c.min}</option>)}
          </select>
        </label>
        <label>{c.perWeek}
          <select value={vm.weeklyGoal} onChange={e => setWeeklyGoal(Number(e.target.value))}>
            {[1,2,3,4,5,6,7].map(n => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <fieldset><legend>{c.summary}</legend>
        {metrics.map(m => {
          const checked = prefs.metrics.includes(m.id);
          return <label key={m.id}><input type="checkbox" checked={checked} disabled={checked && prefs.metrics.length === 1}
            onChange={() => update({ ...prefs, metrics: checked ? prefs.metrics.filter(x => x !== m.id) : [...prefs.metrics, m.id] })} />{m.label}</label>;
        })}
      </fieldset>
      <small>{c.summary} · {temporary ? c.temporary : c.local}</small>
    </div>}
    {tab === 'overview' && <>
      <div className="ws-stats">
        {metrics.filter(m => prefs.metrics.includes(m.id)).map(m => <Link key={m.id} to={home + m.href} className={'ws-stat ws-' + m.id}>
          <i>{m.icon}</i><div><span>{m.label}</span><b>{m.value.toLocaleString(locale)}</b></div><ArrowRightOutlined />
        </Link>)}
      </div>
      <div className="ws-grid">
        <section className="ws-panel ws-chart">
          <div className="ws-heading"><h2><ClockCircleOutlined /> {c.study}</h2>
            <select aria-label={c.study} value={prefs.period} onChange={e => update({ ...prefs, period: Number(e.target.value) })}>
              {periods.map(n => <option value={n} key={n}>{c.lastDays(n)}</option>)}
            </select>
          </div>
          <b>{days.reduce((sum,d) => sum + d.minutes, 0)} {c.min}</b>
          <div className="ws-bars">
            <i className="ws-goal-line" style={{ bottom: goal * 100 / max + '%' }} aria-hidden />
            {days.map(({date, minutes}, i) => {
              const label = format.format(date) + ' · ' + minutes + ' ' + c.min;
              return <div key={dayKey(date)} title={label} aria-label={label} role="img" tabIndex={0}>
                {days.length === 7 && <b>{minutes}</b>}
                <span className={minutes >= goal ? 'met' : ''} style={{height: minutes * 100 / max + '%'}} />
                <em>{label}</em>
                <small>{days.length === 7 ? date.toLocaleDateString(locale, { weekday: 'short' })
                  : i % (days.length === 14 ? 2 : 5) === 0 ? date.getDate() : ''}</small>
              </div>;
            })}
          </div>
          {/* What the two colours and the dotted line mean. */}
          <p className="ws-legend">
            <span><i className="is-met" aria-hidden />{c.goalMet}</span>
            <span><i className="is-below" aria-hidden />{c.goalBelow}</span>
            <span><i className="is-line" aria-hidden />{c.goalLine(goal)}</span>
          </p>
        </section>
        {/* The one place of this page for the goals: today, this week, and the button to change them. */}
        <section className="ws-panel ws-targets">
          <div className="ws-heading"><h2>{c.goals}</h2>
            <button aria-expanded={customize} onClick={() => { toggle(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{c.changeGoals}</button>
          </div>
          <div className="ws-goal-content">
            <div className="ws-ring" role="progressbar" aria-label={c.daily} aria-valuenow={todayPct}
              style={{ background: 'conic-gradient(' + (todayPct >= 100 ? '#13835f' : '#215bdf') + ' ' + todayPct + '%, #e9eef7 0)' }}>
              <strong>{todayPct}%</strong>
            </div>
            <div><b>{todayMinutes} / {goal} {c.min}</b><small>{todayPct >= 100 ? c.reached : c.daily}</small></div>
          </div>
          <div className="ws-target-week">
            <p><span>{c.onTrack}</span><b>{weekMet && <CheckOutlined aria-hidden />} {vm.activeDaysThisWeek} / {vm.weeklyGoal} {c.days.toLowerCase()}</b></p>
            <progress className={weekMet ? 'is-met' : undefined} aria-label={c.onTrack} max={vm.weeklyGoal} value={Math.min(vm.weeklyGoal, vm.activeDaysThisWeek)} />
          </div>
          <Link className="ws-target-more" to={home + '#ld-cal-h'}>{c.history} <ArrowRightOutlined /></Link>
        </section>
      </div>
    </>}
  </div>;
}
