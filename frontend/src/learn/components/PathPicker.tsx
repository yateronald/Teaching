// Choosing a learning path: the goal, then the level. On the Learn page for a
// first visit, and in a window for a learner who already follows a path.
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, CheckOutlined, CloseOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { imageUrl } from '../categories';
import { LEVEL_COPY } from '../levels';
import { placementPath } from '../paths';
import { setStudyPath } from '../studyPath/activityStore';
import { buildStudyPlan, levelActivityStats } from '../studyPath/builder';
import { GOALS, goalById } from '../studyPath/copy';
import { levelBand } from '../studyPath/searchIndex';
import type { SavedStudyPath, StudyGoalId } from '../studyPath/types';
import { LEVELS, tx, type Lang, type Level } from '../types';
import { Dialog } from './Dialog';
import { ROADMAP_COPY } from './pathCopy';
import './pathPicker.css';

export function PathChoice({ lang, goal, level, onGoal, onLevel }: {
  lang: Lang; goal: StudyGoalId; level: Level;
  onGoal: (goal: StudyGoalId) => void; onLevel: (level: Level) => void;
}) {
  const t = ROADMAP_COPY[lang];
  const stats = useMemo(() => LEVELS.map(levelActivityStats), []);
  return (
    <div className="pk">
      <h3 id="pk-goal">{t.pickGoal}</h3>
      <div className="pk-goals" role="group" aria-labelledby="pk-goal">
        {GOALS.map(g => (
          <button key={g.id} type="button" aria-pressed={g.id === goal} className="pk-goal" onClick={() => onGoal(g.id)}>
            <span className="pk-pic" aria-hidden>
              <img src={imageUrl(g.image, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />
              {g.id === goal && <i><CheckOutlined /></i>}
            </span>
            <span className="pk-goal-copy"><b>{tx(g.title, lang)}</b><small>{tx(g.subtitle, lang)}</small></span>
          </button>
        ))}
      </div>

      <div className="pk-row">
        <h3 id="pk-level">{t.pickLevel}</h3>
        <Link to={placementPath(lang)} className="pk-test"><ThunderboltOutlined aria-hidden /> {t.levelTest} <ArrowRightOutlined aria-hidden /></Link>
      </div>
      <div className="pk-levels" role="group" aria-labelledby="pk-level">
        {stats.map(st => (
          <button key={st.level} type="button" aria-pressed={st.level === level} className={`pk-level ${levelBand(st.level)}`} onClick={() => onLevel(st.level)}>
            <b>{st.level}</b>
            <span>{tx(LEVEL_COPY[st.level].name, lang)}</span>
            <small>{t.activities(st.total)}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

export function PathPickerDialog({ lang, saved, onClose }: { lang: Lang; saved: SavedStudyPath; onClose: () => void }) {
  const t = ROADMAP_COPY[lang];
  const [goal, setGoal] = useState(saved.goal);
  const [level, setLevel] = useState(saved.level);
  const plan = useMemo(() => buildStudyPlan(goal, level, lang), [goal, level, lang]);
  const same = saved.picked && goal === saved.goal && level === saved.level;
  return (
    <Dialog label={t.pickTitle} className="pth pk-box" onClose={onClose}>
      <header className="pk-top">
        <div><h2>{t.pickTitle}</h2><p>{t.pickKept}</p></div>
        <button type="button" className="dlg-close" onClick={onClose} aria-label={t.close}><CloseOutlined /></button>
      </header>
      <div className="pk-scroll"><PathChoice lang={lang} goal={goal} level={level} onGoal={setGoal} onLevel={setLevel} /></div>
      <footer className="pk-foot">
        <p role="status">
          <b>{tx(goalById(goal).title, lang)} · {level}</b>
          <small>{same ? t.pickCurrent : `${t.modules(plan.modules.length)} · ${t.activities(plan.totalSteps)} · ${t.hours(Math.max(1, Math.round(plan.totalMinutes / 60)))}`}</small>
        </p>
        <button type="button" className="lp-btn lp-btn-primary" disabled={same} onClick={() => { setStudyPath(goal, level, true); onClose(); }}>{t.follow}</button>
      </footer>
    </Dialog>
  );
}
