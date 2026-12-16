// The learning path of a course, in a window over its page: where the learner
// stands on one side, every module on the other, opened at this course.
import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleFilled, CheckOutlined, CloseOutlined, DownOutlined, EnvironmentFilled, LockOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { imageUrl } from '../categories';
import { LEVEL_COPY } from '../levels';
import { pathAssessmentPath } from '../paths';
import { LevelChip } from '../shell';
import { setStudyPath, useStudyPath } from '../studyPath/activityStore';
import { goalById } from '../studyPath/copy';
import { followsPath, pathsOfCourse, type CoursePath } from '../studyPath/pathsOfCourse';
import { usePathProgress } from '../studyPath/usePathProgress';
import { tx, type CourseMeta, type Lang } from '../types';
import { Dialog } from './Dialog';
import { ModuleBody, ModuleTags, NextUp, PathStanding, Thumb } from './PathParts';
import { ROADMAP_COPY, timeText } from './pathCopy';
import './pathDialog.css';

export function PathDialog({ lang, course, onClose }: { lang: Lang; course: CourseMeta; onClose: () => void }) {
  const t = ROADMAP_COPY[lang];
  const saved = useStudyPath();
  // Once: following another path must not move the tabs under the pointer.
  const [paths] = useState(() => pathsOfCourse(course, saved, lang));
  const [key, setKey] = useState(paths[0].key);
  const path = paths.find(p => p.key === key) ?? paths[0];
  const nameOf = (p: CoursePath) => `${tx(goalById(p.plan.goal).shortTitle, lang)} · ${p.plan.level}`;

  return (
    <Dialog label={t.dialog(nameOf(path))} className="pth pth-box" onClose={onClose}>
      <header className="pth-top">
        {paths.length > 1 ? (
          <div className="pth-tabs" role="group" aria-label={t.tabs}>
            {paths.map(p => (
              <button key={p.key} type="button" aria-pressed={p.key === path.key} onClick={e => { setKey(p.key); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }}>
                <b>{nameOf(p)}</b>
                {(followsPath(saved, p.plan) || p.moduleId) && <small>{followsPath(saved, p.plan) ? t.tabMine : t.tabHere}</small>}
              </button>
            ))}
          </div>
        ) : <strong>{t.list}</strong>}
        <button type="button" className="dlg-close" onClick={onClose} aria-label={t.close}><CloseOutlined /></button>
      </header>
      <PathView key={path.key} lang={lang} path={path} onClose={onClose} />
    </Dialog>
  );
}

function PathView({ lang, path, onClose }: { lang: Lang; path: CoursePath; onClose: () => void }) {
  const t = ROADMAP_COPY[lang];
  const { plan } = path;
  const mine = followsPath(useStudyPath(), plan);
  const progress = usePathProgress(plan, lang, true);
  const { signedIn, waiting, evaluated, active, modPassPct, finalPassPct, certsEnabled } = progress;
  const goal = goalById(plan.goal);
  const hereModule = plan.modules.find(m => m.id === path.moduleId);

  // Opened at the module of this course, otherwise at the one to do now.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const firstOpen = path.moduleId ?? active?.mod.id;
  const isOpen = (id: string) => toggled[id] ?? id === firstOpen;

  const list = useRef<HTMLDivElement | null>(null);
  const showModule = (smooth: boolean) => {
    const el = list.current?.querySelector<HTMLElement>('.pth-mod.is-here');
    if (!el || !list.current) return;
    // On a phone the whole window scrolls, and it opens on the path itself.
    if (list.current.scrollHeight > list.current.clientHeight + 1) list.current.scrollTo({ top: el.offsetTop - 12, behavior: smooth ? 'smooth' : 'auto' });
    else if (smooth) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  useLayoutEffect(() => showModule(false), []);

  return (
    <>
      {/* ── The path, and where the learner stands ── */}
      <aside className="pth-side">
        <div className="pth-photo" aria-hidden><img src={imageUrl(goal.photo, 640)} alt="" width="640" height="360" decoding="async" /></div>
        <div>
          <p className="pth-k">{mine ? t.mine : path.moduleId ? t.belongs : t.closest}</p>
          <h2>{tx(goal.title, lang)}</h2>
          <p className="pth-level"><LevelChip level={plan.level} size="sm" /> {tx(LEVEL_COPY[plan.level].name, lang)}</p>
          <p className="pth-facts">{t.modules(plan.modules.length)} · {t.activities(plan.totalSteps)} · {t.hours(Math.max(1, Math.round(plan.totalMinutes / 60)))}</p>
        </div>
        <PathStanding lang={lang} plan={plan} progress={progress} hereId={path.moduleId} />
        {hereModule && (
          <button type="button" className="pth-where" onClick={() => showModule(true)}>
            <EnvironmentFilled aria-hidden /> <span>{t.here} · {t.module(hereModule.index)}</span>
          </button>
        )}
        <NextUp lang={lang} plan={plan} progress={progress} courseStepId={path.stepId} onHere={onClose} />
        <div className="pth-foot">
          {signedIn && (mine
            ? <p className="pth-mine"><CheckCircleFilled aria-hidden /> {t.followed}</p>
            : <button type="button" className="pth-follow" onClick={() => setStudyPath(plan.goal, plan.level, true)}>{t.follow}</button>)}
          <div className="pth-cert">
            <SafetyCertificateOutlined aria-hidden />
            <p>
              <b>{t.certTitle}</b>
              {certsEnabled ? t.certText(modPassPct, finalPassPct) : t.certPaused}{' '}
              {signedIn && certsEnabled && <Link to={pathAssessmentPath(plan.goal, plan.level, lang)}>{t.certMore}</Link>}
            </p>
          </div>
        </div>
      </aside>

      {/* ── Every module ── */}
      <div ref={list} className="pth-list">
        <h3>{t.list}</h3>
        <ol>
          {evaluated.modules.map(m => {
            const { mod, steps, doneInMod, modQuizPassed, unlocked } = m;
            const here = mod.id === path.moduleId;
            const shut = !unlocked && !waiting;
            const open = isOpen(mod.id);
            const cls = modQuizPassed ? ' is-done' : shut ? ' is-shut' : m === active ? ' is-next' : '';
            return (
              <li key={mod.id} className={`pth-mod${cls}${here ? ' is-here' : ''}${open ? ' is-open' : ''}`}>
                <button type="button" className="pth-head" aria-expanded={open} onClick={() => setToggled(x => ({ ...x, [mod.id]: !open }))}>
                  <span className="pth-node" aria-hidden>{modQuizPassed ? <CheckOutlined /> : shut ? <LockOutlined /> : mod.index}</span>
                  <span className="pth-head-copy">
                    <ModuleTags lang={lang} progress={progress} state={m} here={here} />
                    <b>{mod.title}</b>
                    <small>{t.activities(steps.length)} · {timeText(mod.minutes, lang)}{doneInMod > 0 && <> · <span className="pth-ok">{t.doneOf(doneInMod, steps.length)}</span></>}</small>
                  </span>
                  <span className="pth-pics" aria-hidden>{steps.slice(0, 3).map(x => <Thumb key={x.step.id} step={x.step} />)}</span>
                  <DownOutlined className="pth-chev" aria-hidden />
                </button>
                {open && (
                  <div className="pth-body">
                    <p className="pth-theme">{mod.theme}</p>
                    <ModuleBody lang={lang} plan={plan} progress={progress} state={m} courseStepId={path.stepId} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
