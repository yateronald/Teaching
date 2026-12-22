// /learn/practice/grammar/<id>/ and /learn/practice/vocabulary/<id>/: one practice.
// Its page (what it is, the point in short), then full screen: the training, the exam
// round, and back on the page for the results.
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftOutlined, ArrowRightOutlined, CheckOutlined, ClockCircleOutlined, CloseOutlined } from '@ant-design/icons';
import { ACCESS_GENERATED, itemTier } from '../../access';
import { chime } from '../../audio';
import { imageUrl } from '../../categories';
import { useStudyClock } from '../../habits/useStudyClock';
import { absoluteMediaUrl } from '../../mediaUrl';
import { minutesText } from '../../minutes';
import { hubPath } from '../../paths';
import { celebrate } from '../../player/EndScreen';
import { Overlay, useScrollLock } from '../../pages/LessonPage';
import { recordPracticeActivity } from '../../progress';
import { Crumbs, LearnShell, LevelChip, useMounted } from '../../shell';
import { tx, type Lang } from '../../types';
import { UI } from '../../ui';
import { trackLearning } from '../../../utils/siteAnalytics';
import { P } from '../copy';
import { practicePath } from '../meta';
import { useUnlockedPractice } from '../unlocked';
import { DRILL_COPY } from './copy';
import { DrillCard } from './DrillCard';
import { ExamRound } from './ExamRound';
import { Memo } from './Memo';
import { drillPath, drillsOf, drillsPath, levelText } from './meta';
import { useDrill } from './registry';
import { Results } from './Results';
import { missed, timeText, totals, type RunResult } from './score';
import { pctOf, readDrills, saveDrill } from './store';
import { Training, type StepScore } from './Training';
import type { Drill, DrillMeta } from './types';
import '../practice.css';
import './drills.css';

const SITE = 'https://www.learnfrenchwithnatives.com';

/** What is being done: every exercise, or only what was missed. */
interface Run { n: number; steps: number[]; questions: number[]; again: boolean; started: number }
type Phase = 'page' | 'train' | 'bridge' | 'exam' | 'done';

const every = (list: unknown[]) => list.map((_, i) => i);

/** Between the training and the exam round. */
function Bridge({ drill, meta, lang, onStart, onExit }: { drill: Drill; meta: DrillMeta; lang: Lang; onStart: (timed: boolean) => void; onExit: () => void }) {
  const c = DRILL_COPY[lang];
  return (
    <div className="lx-player dr-player" role="dialog" aria-modal="true" aria-label={c.examIntro}>
      <header className="lx-ptop-bar">
        <div className="lx-ptop">
          <button type="button" className="lx-icon-btn" onClick={onExit} aria-label={c.exit} title={c.exit}><CloseOutlined /></button>
          <div className="lx-ptop-track"><div className="lx-ptop-meta"><span className="lx-ptop-title">{meta.title}</span></div></div>
        </div>
      </header>
      <main className="lx-pstage">
        <div className="lx-step">
          <div className="lx-stage-card dr-bridge">
            <h2 className="lx-prompt">{c.examIntro}</h2>
            <p>{c.examRoundText(drill.exam.questions.length, timeText(drill.exam.seconds, lang), c.exam[drill.exam.model])}</p>
            <p>{c.examNoHelp}</p>
            <div className="dr-bridge-do">
              <button type="button" className="lp-btn lp-btn-primary" onClick={() => onStart(true)} autoFocus><ClockCircleOutlined aria-hidden /> {c.startTimed}</button>
              <button type="button" className="lp-btn lp-btn-ghost" onClick={() => onStart(false)}>{c.startCalm}</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StudyTime() { useStudyClock(); return null; }

export default function DrillPage({ lang, meta }: { lang: Lang; meta: DrillMeta }) {
  const c = DRILL_COPY[lang];
  const sk = c.skill[meta.skill];
  const local = useDrill(meta.id);
  const needsUnlock = Boolean(local?.locked) || (ACCESS_GENERATED && itemTier(`drill:${meta.id}`) !== 'visitor');
  const { data, status } = useUnlockedPractice<Drill>('drill', meta.id, local, needsUnlock);
  const drill = data && !data.locked ? data : null;
  const mounted = useMounted();
  const [phase, setPhase] = useState<Phase>('page');
  const [run, setRun] = useState<Run | null>(null);
  const [timed, setTimed] = useState(true);
  const [result, setResult] = useState<RunResult | null>(null);
  const scores = useRef<StepScore[]>([]);
  const best = mounted ? readDrills()[meta.id] : undefined;
  const playing = phase === 'train' || phase === 'bridge' || phase === 'exam';
  useScrollLock(playing);
  const series = meta.format === 'exam';
  const href = drillPath(meta, lang);

  const all = drillsOf(meta.skill);
  // The ones that follow, then the closest ones before: at the end of the list, not back to A1.
  const others = useMemo(() => {
    const i = all.findIndex(d => d.id === meta.id);
    return [...all.slice(i + 1), ...all.slice(0, i).reverse()];
  }, [all, meta.id]);

  const begin = (steps: number[], questions: number[], again: boolean, inTime: boolean) => {
    scores.current = [];
    setTimed(inTime);
    setRun({ n: (run?.n ?? 0) + 1, steps, questions, again, started: Date.now() });
    setPhase(steps.length ? 'train' : 'exam');
    if (!again) trackLearning({ kind: 'lesson', action: 'start', course: `practice-${meta.skill}`, item: meta.id, title: sk.crumb, itemTitle: meta.title });
  };
  const start = (inTime = true) => { if (drill) begin(every(drill.steps), every(drill.exam.questions), false, inTime); };

  const finish = (asked: number[], picks: Record<number, number>) => {
    if (!drill || !run) return;
    const r: RunResult = { steps: scores.current, asked, picks, seconds: Math.round((Date.now() - run.started) / 1000) };
    const { got, of } = totals(drill, r);
    setResult(r);
    setPhase('done');
    chime('done');
    if (of && got / of >= 0.85) void celebrate();
    window.requestAnimationFrame(() => document.getElementById('dr-end-title')?.scrollIntoView({ block: 'center' }));
    // Only a complete practice counts: taking the mistakes again is for learning.
    if (run.again) return;
    const xp = saveDrill(meta.id, got, of) ? 20 : 5;
    recordPracticeActivity(
      { id: meta.id, kind: 'drill', title: meta.title, subtitle: levelText(meta), path: href, score: got, maxScore: of, pct: pctOf({ got, of }), xp },
      xp,
      { path: href, title: meta.title, course: sk.crumb, at: Date.now() },
    );
    trackLearning({ kind: 'lesson', action: 'finish', course: `practice-${meta.skill}`, item: meta.id, score: of ? got / of : 0, passed: of > 0 && got / of >= 0.7, title: sk.crumb, itemTitle: meta.title });
  };
  const trained = (s: StepScore[]) => {
    scores.current = s;
    if (!run?.questions.length) finish([], {});
    else if (run.again) { setTimed(false); setPhase('exam'); } else setPhase('bridge');
  };
  const quit = () => setPhase(result ? 'done' : 'page');

  const kinds = drill ? [...new Set(drill.steps.map(s => s.kind))] : [];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: meta.title,
    description: tx(meta.summary, lang),
    url: `${SITE}${href}`,
    image: absoluteMediaUrl(imageUrl(meta.image)),
    inLanguage: 'fr',
    learningResourceType: 'Practice exercise',
    educationalLevel: levelText(meta),
    timeRequired: `PT${meta.minutes}M`,
  };
  const seed = `${meta.id}-${run?.n ?? 0}`;

  return (
    <LearnShell lang={lang} alternates={{ en: drillPath(meta, 'en'), fr: drillPath(meta, 'fr') }}
      seo={{ title: `${meta.title} · ${sk.crumb} ${levelText(meta)} | Learn French with Natives`, description: tx(meta.summary, lang), path: href, image: absoluteMediaUrl(imageUrl(meta.image)), jsonLd }}>
      <div className="dr-page">
        <div className="lp-wrap">
          <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [P[lang].crumb, practicePath(lang)], [sk.crumb, drillsPath(meta.skill, lang)], [meta.title]]} />
          <Link to={drillsPath(meta.skill, lang)} className="dr-back"><ArrowLeftOutlined aria-hidden /> {sk.back}</Link>

          {phase === 'done' && drill && result ? (
            <Results key={run?.n} drill={drill} meta={meta} lang={lang} result={result} again={!!run?.again} next={others.find(d => !readDrills()[d.id]) ?? others[0]}
              onRedo={() => { const m = missed(drill, result); begin(m.steps, m.questions, true, false); }} onRestart={() => { setResult(null); setPhase('page'); window.scrollTo({ top: 0 }); }} />
          ) : (
            <>
              <header className="dr-head">
                <figure>
                  <img src={imageUrl(meta.image, 1200)} srcSet={`${imageUrl(meta.image, 640)} 640w, ${imageUrl(meta.image, 1200)} 1200w`} sizes="(min-width: 900px) 520px, calc(100vw - 36px)" alt="" width="1200" height="675" />
                </figure>
                <div>
                  <p className="dr-kicker"><LevelChip level={meta.span ? levelText(meta) : meta.level} size="sm" /> {c.formatName[meta.format]}</p>
                  <h1 lang="fr">{meta.title}</h1>
                  <p className="dr-point">{tx(meta.point, lang)}</p>
                  <p>{tx(meta.summary, lang)}</p>
                  <p className="dr-facts">{[minutesText(meta.minutes, lang), meta.exercises ? c.exercises(meta.exercises) : '', c.questions(meta.questions), best ? c.best(pctOf(best)) : ''].filter(Boolean).join(' · ')}</p>
                  {drill ? (
                    <div className="dr-start">
                      <button type="button" className="lp-btn lp-btn-primary" onClick={() => start(true)}>{series ? <ClockCircleOutlined aria-hidden /> : null} {series ? c.startTimed : best ? c.again : c.startPractice} {!series && <ArrowRightOutlined aria-hidden />}</button>
                      {series && <button type="button" className="lp-btn lp-btn-ghost" onClick={() => start(false)}>{c.startCalm}</button>}
                    </div>
                  ) : <p className="dr-wait" role="status">{status === 'error' ? c.failed : c.loading}</p>}
                </div>
              </header>
              {drill && (
                <div className="dr-body">
                  <section className="dr-panel" aria-label={c.memo}><Memo memo={drill.memo} lang={lang} /></section>
                  <aside className="dr-panel dr-inside">
                    {series ? (
                      <>
                        <h2>{c.seriesTitle}</h2>
                        <ul>{c.seriesRules.map(r => <li key={r}><CheckOutlined aria-hidden /> {r}</li>)}</ul>
                      </>
                    ) : (
                      <>
                        <h2>{c.inside}</h2>
                        <h3>{c.training}</h3>
                        <ul>{kinds.map(k => <li key={k}><CheckOutlined aria-hidden /> {c.exercise[k]}</li>)}</ul>
                        <h3>{c.examRound}</h3>
                        <p>{c.examRoundText(meta.questions, timeText(drill.exam.seconds, lang), c.exam[meta.exam])}</p>
                      </>
                    )}
                  </aside>
                </div>
              )}
            </>
          )}

          <section className="dr-more" aria-labelledby="dr-more-title">
            <h2 id="dr-more-title">{c.more}</h2>
            <ul className="dr-cards">
              {others.slice(0, 3).map(d => <li key={d.id}><DrillCard d={d} lang={lang} /></li>)}
            </ul>
          </section>
        </div>
      </div>

      {playing && drill && run && (
        <Overlay>
          <StudyTime />
          {phase === 'train' && <Training key={`t${run.n}`} drill={drill} only={run.steps} title={meta.title} lang={lang} seed={seed} onExit={quit} onFinish={trained} />}
          {phase === 'bridge' && <Bridge drill={drill} meta={meta} lang={lang} onExit={quit} onStart={t => { setTimed(t); setPhase('exam'); }} />}
          {phase === 'exam' && <ExamRound key={`e${run.n}`} exam={drill.exam} only={run.questions} title={meta.title} lang={lang} seed={seed} timed={timed} onExit={quit} onFinish={picks => finish(run.questions, picks)} />}
        </Overlay>
      )}
    </LearnShell>
  );
}
