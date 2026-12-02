// "What you can do in French": the level's goal in one sentence, then one
// "I can" line per module of the learner's study path (the module's own
// objective), ticked once the module is done.
import { useMemo } from 'react';
import { CheckCircleFilled, ClockCircleOutlined } from '@ant-design/icons';
import { buildStudyPlan } from '../studyPath/builder';
import type { Lang, Level } from '../types';
import type { StudyGoalId } from '../studyPath/types';
import { habitsCopy, LEVEL_CAN_DO } from './copy';

interface ModuleState { id: string; passed: boolean; stepsDone: number; stepsTotal: number }

export function CanDoCard({ lang, goal, level, modules }: { lang: Lang; goal: StudyGoalId; level: Level; modules: ModuleState[] }) {
  const t = habitsCopy(lang).canDo;
  const plan = useMemo(() => buildStudyPlan(goal, level, lang), [goal, level, lang]);
  const doneIds = new Set(modules.filter(m => m.passed || (m.stepsTotal > 0 && m.stepsDone >= m.stepsTotal)).map(m => m.id));
  const rows = plan.modules.map(m => ({ id: m.id, index: m.index, theme: m.theme, done: doneIds.has(m.id) }));
  const done = rows.filter(r => r.done);
  const next = rows.filter(r => !r.done).slice(0, Math.max(1, 3 - Math.min(done.length, 2)));
  const pct = rows.length ? Math.round((done.length * 100) / rows.length) : 0;

  return (
    <section className="hb-card" aria-labelledby="hb-cando-h" style={{ marginBottom: 18 }}>
      <span className="hb-kicker">{t.kicker}</span>
      <h2 id="hb-cando-h" className="hb-h2">{t.title(level)}</h2>
      <p className="hb-sub">{t.modulesDone(done.length, rows.length)}</p>
      <div className="hb-meter" aria-hidden><i style={{ width: `${pct}%` }} /></div>
      <p className="hb-cando-level"><strong>{t.levelGoal(level)}</strong>{LEVEL_CAN_DO[level][lang]}</p>
      <ul className="hb-cando-list">
        {done.length === 0 && <li className="is-next"><ClockCircleOutlined aria-hidden /><span>{t.empty}</span></li>}
        {done.map(r => (
          <li key={r.id} className="is-done">
            <CheckCircleFilled aria-hidden />
            <span><small>{t.done} · M{r.index}</small>{r.theme}</span>
          </li>
        ))}
        {next.map(r => (
          <li key={r.id} className="is-next">
            <ClockCircleOutlined aria-hidden />
            <span><small>{t.next} · M{r.index}</small>{r.theme}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
