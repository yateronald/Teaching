// /learn/welcome/ and /fr/apprendre/bienvenue/: three questions (why, level,
// time per day) plus reminders, then the learner's plan: their study path,
// their daily goal and the first step, one click away.
import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeftOutlined, ArrowRightOutlined, CheckCircleFilled, PlayCircleFilled } from '@ant-design/icons';
import { ACCOUNT_COPY } from '../account/copy';
import { accountPath } from '../account/paths';
import { useAccount } from '../account/store';
import { AUTOSTART, habitPath, hubPath, placementPath, progressPath } from '../paths';
import { useProgress } from '../progress';
import { Crumbs, LearnShell, useMounted } from '../shell';
import { setStudyPath, useStudyPath } from '../studyPath/activityStore';
import { buildStudyPlan } from '../studyPath/builder';
import { goalById } from '../studyPath/copy';
import type { StudyGoalId } from '../studyPath/types';
import { LEVELS, tx, type Lang, type Level } from '../types';
import { UI } from '../ui';
import { browserTimeZone, saveReminderPrefs } from './api';
import { habitsCopy } from './copy';
import { ONBOARD_REASONS, type OnboardReason } from './model';
import { saveOnboarding } from './store';
import { minutesText } from '../minutes';
import './habits.css';

type LevelChoice = Level | 'test' | 'beginner';
const MINUTES = [5, 10, 15, 20, 30];

const EXAM_CHOICES = ['tcf', 'tef', 'delf'] as const;
type ExamChoice = (typeof EXAM_CHOICES)[number];

function goalFor(reason: OnboardReason, exam: ExamChoice): StudyGoalId {
  if (reason === 'exam') return exam === 'delf' ? 'diploma' : exam;
  if (reason === 'travel' || reason === 'culture') return 'fluency';
  return 'complete';
}

export default function WelcomePage({ lang }: { lang: Lang }) {
  const t = habitsCopy(lang).welcome;
  const account = useAccount();
  const mounted = useMounted();
  const p = useProgress();
  const { pathname } = useLocation();
  const ready = mounted && account.status !== 'unknown';
  const signedIn = ready && !!account.user;
  const prev = p.onboarding;

  const [step, setStep] = useState(0);
  const [reason, setReason] = useState<OnboardReason | null>(prev?.reason ?? null);
  const savedGoal = useStudyPath().goal;
  const [exam, setExam] = useState<ExamChoice | null>(null);
  const [level, setLevel] = useState<LevelChoice | null>(prev ? (prev.level === 'test' ? 'test' : prev.level) : null);
  const [minutes, setMinutes] = useState<number>(prev?.minutes ?? 10);
  const [reminders, setReminders] = useState(true);
  const [done, setDone] = useState(false);

  const chosenLevel: Level = level && level !== 'test' && level !== 'beginner' ? level : 'A1';
  const selectedExam = exam ?? (savedGoal === 'tef' ? 'tef' : savedGoal === 'diploma' ? 'delf' : 'tcf');
  const goal = goalFor(reason ?? 'life', selectedExam);
  const plan = useMemo(() => (done ? buildStudyPlan(goal, chosenLevel, lang) : null), [done, goal, chosenLevel, lang]);
  const firstStep = plan?.modules[0]?.steps[0];

  const finish = async () => {
    if (!reason || !level) return;
    saveOnboarding({ reason, level: level === 'beginner' ? 'A1' : level, minutes });
    setStudyPath(goal, chosenLevel, true);
    try { await saveReminderPrefs({ reminders, weekly: reminders, tz: browserTimeZone() }); } catch { /* choices can be changed later */ }
    setDone(true);
  };

  const steps = 4;
  const canNext = step === 0 ? !!reason : step === 1 ? !!level : true;

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: habitPath('welcome', 'en'), fr: habitPath('welcome', 'fr') }}
      seo={{ title: t.metaTitle, description: t.intro, path: habitPath('welcome', lang), noindex: true }}
    >
      <section className="hb-page">
        <div className="lp-wrap hb-welcome">
          <div className="hb-page-head">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [t.crumb]]} />
            <h1>{done ? t.planTitle : t.hello(account.user?.first_name ?? '')}</h1>
            {!done && <p>{t.intro}</p>}
          </div>

          {!ready ? <div className="lx-loading" role="status" /> : !signedIn ? (
            <div className="hb-card">
              <p className="hb-sub" style={{ marginTop: 0 }}>{t.signIn}</p>
              <div className="hb-share" style={{ marginTop: 12 }}>
                <Link to={accountPath('signIn', lang, pathname)} className="hb-btn hb-btn-primary">{ACCOUNT_COPY[lang].signIn}</Link>
                <Link to={accountPath('signUp', lang, pathname)} className="hb-btn hb-btn-ghost">{ACCOUNT_COPY[lang].signUp}</Link>
              </div>
            </div>
          ) : done && plan ? (
            <div className="hb-card">
              <dl className="hb-plan">
                <div><dt>{t.planPath}</dt><dd>{tx(goalById(goal).title, lang)} · {chosenLevel}</dd></div>
                <div><dt>{t.planGoal}</dt><dd>{habitsCopy(lang).today.minutesPerDay(minutes)}</dd></div>
                {firstStep && level !== 'test' && <div><dt>{t.planNext}</dt><dd>{firstStep.title}</dd></div>}
              </dl>
              <div className="hb-share">
                {level === 'test' ? (
                  <Link to={placementPath(lang)} className="hb-btn hb-btn-red">{t.takeTest} <ArrowRightOutlined aria-hidden /></Link>
                ) : firstStep ? (
                  <Link to={firstStep.to} state={firstStep.autostart ? AUTOSTART : undefined} className="hb-btn hb-btn-red"><PlayCircleFilled aria-hidden /> {t.startNow}</Link>
                ) : null}
                <Link to={progressPath(lang)} className="hb-btn hb-btn-ghost">{t.dashboard}</Link>
              </div>
            </div>
          ) : (
            <div className="hb-card">
              <div className="hb-steps" aria-label={t.step(step + 1, steps)}>
                {Array.from({ length: steps }, (_, i) => <i key={i} className={i <= step ? 'is-on' : ''} />)}
              </div>

              {step === 0 && (
                <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
                  <legend className="hb-q">{t.reasonQ}</legend>
                  <div className="hb-choices is-3">
                    {ONBOARD_REASONS.map(r => (
                      <button key={r} type="button" className={`hb-choice${reason === r ? ' is-on' : ''}`} aria-pressed={reason === r} onClick={() => setReason(r)}>
                        <strong>{t.reasons[r][0]}</strong>
                        <small>{t.reasons[r][1]}</small>
                      </button>
                    ))}
                  </div>
                  {reason === 'exam' && (
                    <>
                      <p className="hb-q" style={{ fontSize: 18, marginTop: 18 }}>{t.examQ}</p>
                      <div className="hb-choices">
                        {EXAM_CHOICES.map(x => (
                          <button key={x} type="button" className={`hb-choice${selectedExam === x ? ' is-on' : ''}`} aria-pressed={selectedExam === x} onClick={() => setExam(x)}>
                            <strong>{t.exams[x]}</strong>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </fieldset>
              )}

              {step === 1 && (
                <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
                  <legend className="hb-q">{t.levelQ}</legend>
                  <div className="hb-choices">
                    <button type="button" className={`hb-choice${level === 'test' ? ' is-on' : ''}`} aria-pressed={level === 'test'} onClick={() => setLevel('test')}>
                      <strong>{t.levelTest[0]}</strong><small>{t.levelTest[1]}</small>
                    </button>
                    <button type="button" className={`hb-choice${level === 'beginner' ? ' is-on' : ''}`} aria-pressed={level === 'beginner'} onClick={() => setLevel('beginner')}>
                      <strong>{t.beginner[0]}</strong><small>{t.beginner[1]}</small>
                    </button>
                  </div>
                  <p className="hb-sub" style={{ marginTop: 16, fontWeight: 700 }}>{t.levelPick}</p>
                  <div className="hb-levels" role="group" aria-label={t.levelPick}>
                    {LEVELS.map(lv => (
                      <button key={lv} type="button" className={`hb-level-btn${level === lv ? ' is-on' : ''}`} aria-pressed={level === lv} onClick={() => setLevel(lv)}>{lv}</button>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 2 && (
                <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
                  <legend className="hb-q">{t.minutesQ}</legend>
                  <div className="hb-choices is-3">
                    {MINUTES.map(m => (
                      <button key={m} type="button" className={`hb-choice${minutes === m ? ' is-on' : ''}`} aria-pressed={minutes === m} onClick={() => setMinutes(m)}>
                        <strong>{minutesText(m, lang)}</strong><small>{t.minutes[m]}</small>
                      </button>
                    ))}
                  </div>
                  <p className="hb-note">{t.minutesNote}</p>
                </fieldset>
              )}

              {step === 3 && (
                <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
                  <legend className="hb-q">{t.remindersQ}</legend>
                  <label className="hb-check">
                    <input type="checkbox" checked={reminders} onChange={e => setReminders(e.target.checked)} />
                    <span>{t.reminders}</span>
                  </label>
                  <p className="hb-note">{t.remindersNote}</p>
                </fieldset>
              )}

              <div className="hb-nav">
                {step > 0 ? (
                  <button type="button" className="hb-btn hb-btn-ghost" onClick={() => setStep(s => s - 1)}><ArrowLeftOutlined aria-hidden /> {t.back}</button>
                ) : <span />}
                {step < steps - 1 ? (
                  <button type="button" className="hb-btn hb-btn-primary" disabled={!canNext} onClick={() => setStep(s => s + 1)}>{t.next} <ArrowRightOutlined aria-hidden /></button>
                ) : (
                  <button type="button" className="hb-btn hb-btn-red" onClick={() => { void finish(); }}><CheckCircleFilled aria-hidden /> {t.finish}</button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </LearnShell>
  );
}
