// The top of the learner dashboard: today's goal ring, the streak (with its
// freezes), and the three daily actions: review words, fix mistakes, talk.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightOutlined, BookOutlined, CheckCircleFilled, CloudDownloadOutlined, CommentOutlined,
  FireFilled, MailOutlined, RocketOutlined, ToolOutlined,
} from '@ant-design/icons';
import { AI_PARTNER_ENABLED, habitPath } from '../paths';
import type { Lang } from '../types';
import { habitsCopy } from './copy';
import { DAILY_GOALS } from './model';
import { setDailyGoal, useHabits } from './store';
import { promptInstall, useCanInstall } from './pwa';
import { getChatQuota } from './api';
import { minutesText } from '../minutes';
import './habits.css';

/** Snowflake, drawn here (no matching icon in the set). */
const Snow = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5 4.9 17.5M9 3.5l3 3 3-3M9 20.5l3-3 3 3" />
  </svg>
);

function GoalRing({ minutes, goal, lang }: { minutes: number; goal: number; lang: Lang }) {
  const r = 48;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, minutes / Math.max(1, goal));
  const done = minutes >= goal;
  return (
    <div className={`hb-ring${done ? ' is-done' : ''}`} role="img" aria-label={habitsCopy(lang).today.goalOf(minutes, goal)}>
      <svg width="112" height="112" viewBox="0 0 112 112">
        <circle className="hb-ring-track" cx="56" cy="56" r={r} strokeWidth="10" fill="none" />
        <circle className="hb-ring-fill" cx="56" cy="56" r={r} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
      </svg>
      <span className="hb-ring-label" aria-hidden>
        {done ? <CheckCircleFilled style={{ fontSize: 26, color: '#0f7a52', margin: '0 auto 2px' }} /> : <strong>{minutes}</strong>}
        <small>{done ? minutesText(minutes, lang) : `/ ${minutesText(goal, lang)}`}</small>
      </span>
    </div>
  );
}

/** `streak`: the dashboard's own count (it also sees module quizzes and exams), so both numbers agree. */
export function TodayPanel({ lang, streak }: { lang: Lang; streak?: number }) {
  const t = habitsCopy(lang).today;
  const raw = useHabits();
  const h = { ...raw, streak: Math.max(raw.streak, streak ?? 0) };
  const [editGoal, setEditGoal] = useState(false);
  const canInstall = useCanInstall();
  // The AI partner tile: never while the partner is disabled on the site,
  // otherwise only while an administrator has it switched on.
  const [chatOn, setChatOn] = useState(false);
  useEffect(() => {
    if (!AI_PARTNER_ENABLED) return;
    let alive = true;
    getChatQuota().then(q => { if (alive) setChatOn(q.allowed || q.reason !== 'off'); }).catch(() => {});
    return () => { alive = false; };
  }, []);

  return (
    <section className="hb-card hb-today" aria-labelledby="hb-today-h">
      <div className="hb-today-main">
        <GoalRing minutes={h.todayMinutes} goal={h.goal} lang={lang} />
        <div className="hb-today-goal">
          <span className="hb-kicker">{t.kicker}</span>
          <h2 id="hb-today-h" className="hb-h2">{t.title}</h2>
          <p className={`hb-goal-msg${h.goalDone ? ' is-done' : ''}`}>
            {h.goalDone ? t.goalDone : t.goalLeft(Math.max(1, h.goal - h.todayMinutes))}
          </p>
          <div className="hb-streak-row">
            <span className="hb-streak"><FireFilled aria-hidden /> {h.streak > 0 ? t.streak(h.streak) : t.noStreak}</span>
            {h.freezes > 0 && (
              <span className="hb-freeze" title={t.freezeHelp}><Snow /> {t.freezes(h.freezes)}</span>
            )}
            {h.streak > 0 && (h.activeToday ? <span className="hb-safe">{t.safeToday}</span> : <span className="hb-risk">{t.atRisk}</span>)}
          </div>
          <div className="hb-streak-row" style={{ marginTop: 8 }}>
            <span>{t.goalLabel}: <strong>{t.minutesPerDay(h.goal)}</strong> · {t.week(h.weekMinutes)}</span>
            <button type="button" className="hb-link" aria-expanded={editGoal} onClick={() => setEditGoal(v => !v)}>{t.changeGoal}</button>
          </div>
          {editGoal && (
            <div className="hb-goal-pills" role="group" aria-label={t.goalLabel}>
              {DAILY_GOALS.filter(g => g <= 30).map(g => (
                <button
                  key={g}
                  type="button"
                  className={`hb-goal-pill${h.goal === g ? ' is-on' : ''}`}
                  aria-pressed={h.goal === g}
                  onClick={() => { setDailyGoal(g); setEditGoal(false); }}
                >
                  {minutesText(g, lang)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="hb-actions">
        <Link to={habitPath('words', lang)} className="hb-action is-words">
          <span className="hb-action-ico"><BookOutlined /></span>
          <span className="hb-action-txt"><strong>{t.review}</strong><small>{t.reviewDue(h.dueWords)}</small></span>
          {h.dueWords > 0 ? <span className="hb-action-count">{h.dueWords > 99 ? '99+' : h.dueWords}</span> : <ArrowRightOutlined aria-hidden />}
        </Link>
        <Link to={habitPath('mistakes', lang)} className="hb-action is-mistakes">
          <span className="hb-action-ico"><ToolOutlined /></span>
          <span className="hb-action-txt"><strong>{t.mistakes}</strong><small>{t.mistakesOpen(h.openMistakes)}</small></span>
          {h.openMistakes > 0 ? <span className="hb-action-count">{h.openMistakes > 99 ? '99+' : h.openMistakes}</span> : <ArrowRightOutlined aria-hidden />}
        </Link>
        {AI_PARTNER_ENABLED && chatOn && (
          <Link to={habitPath('conversation', lang)} className="hb-action is-talk">
            <span className="hb-action-ico"><CommentOutlined /></span>
            <span className="hb-action-txt"><strong>{t.talk}</strong><small>{t.talkSub}</small></span>
            <ArrowRightOutlined aria-hidden />
          </Link>
        )}
        <Link to={habitPath('emails', lang)} className="hb-link" style={{ fontSize: 12.5, justifySelf: 'end' }}>
          <MailOutlined aria-hidden /> {t.emails}
        </Link>
      </div>

      {!h.onboarded && (
        <div className="hb-setup">
          <div>
            <strong><RocketOutlined aria-hidden /> {t.setupTitle}</strong>
            <p>{t.setupText}</p>
          </div>
          <Link to={habitPath('welcome', lang)} className="hb-btn hb-btn-sm">{t.setupCta} <ArrowRightOutlined aria-hidden /></Link>
        </div>
      )}

      {canInstall && (
        <div className="hb-install">
          <button type="button" className="hb-btn hb-btn-ghost hb-btn-sm" onClick={() => { void promptInstall(); }}>
            <CloudDownloadOutlined aria-hidden /> {t.install}
          </button>
          <span className="hb-sub" style={{ display: 'inline', marginLeft: 8 }}>{t.installSub}</span>
        </div>
      )}
    </section>
  );
}
