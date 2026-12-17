// The video course on a course page: the player, the plan of the course beside
// it, and the quizzes between its parts. A quiz fills the same progress as the
// interactive lesson, and the course is completed the same way in both.
import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRightOutlined, CaretRightFilled, CheckCircleFilled, CheckOutlined, CommentOutlined, CrownFilled, EditOutlined, FileTextOutlined, FlagOutlined, FormOutlined,
  LoadingOutlined, LockFilled, PlayCircleFilled, ReadOutlined, RedoOutlined, TrophyFilled, TrophyOutlined, UndoOutlined,
} from '@ant-design/icons';
import { trackLearning } from '../../utils/siteAnalytics';
import { audienceOfCategory } from '../../promo/model';
import { sourceOf } from '../../locale/core';
import type { Tier } from '../access';
import { LoginTrackReminder } from '../account/LoginTrackReminder';
import { openPremiumModal } from '../account/premiumModal';
import { useProgressLoaded } from '../account/progressSync';
import { isTierLocked, useAccount } from '../account/store';
import { stop as stopAudio } from '../audio';
import { coursePath } from '../catalog';
import { markWatching, useStudyClock } from '../habits/useStudyClock';
import { LessonEndNote } from '../habits/LessonBits';
import { saveLessonResult, type LessonResult } from '../lessonResult';
import { Overlay, useScrollLock } from '../pages/LessonPage';
import { finalPath, lessonPath } from '../paths';
import EndScreen, { celebrate, ScoreRing } from '../player/EndScreen';
import Player, { type PlayerOutcome } from '../player/Player';
import { playableSteps } from '../player/steps';
import { PASS_MARK, getVideoRecord, recordVideo, updateProgress, useFinishedLessons, useProgress, useVideoRecord } from '../progress';
import { useMounted } from '../shell';
import { tx, txSource, type CourseMeta, type Lang, type Lesson, type Step } from '../types';
import { UI } from '../ui';
import { CourseVideoPlayer, type VideoHandle } from './CourseVideoPlayer';
import { formatVideoTime, partAt, type CourseVideo, type PartKind, type VideoPart } from './courseVideos';
import { VideoDialog } from './VideoDialog';
import { VIDEO } from './videoCopy';
import { STOP_MARGIN, lessonsOutsideVideo, openStops, partOfLesson, quizStops, resumeAt, type QuizStop } from './videoFlow';
import './courseVideo.css';

/** What the course page can ask: play the video, from where the learner stopped. */
export interface StudioHandle { start: () => void; pause: () => void }

interface Props {
  ref?: React.Ref<StudioHandle>;
  lang: Lang;
  course: CourseMeta;
  lessons: Lesson[];
  video: CourseVideo;
  /** The account needed first. */
  locked?: { tier: Tier; onUnlock: () => void };
  /** A levelled course opened from a study path: the lesson of that level. */
  pathLessonId?: string;
  /** Shows the learning path of this course. */
  onPath: () => void;
}

/** The exercises of a lesson; `places`: where each one stands in the whole lesson (the mistakes notebook uses it). */
interface Quiz { steps: Step[]; places: number[] }
/** Without the explanations, which the video already gave, unless the `whole` lesson is wanted. */
function quizOf(lesson: Lesson, whole: boolean): Quiz {
  const all = playableSteps(lesson.steps).map((step, place) => ({ step, place }));
  const practice = all.filter(x => x.step.kind !== 'concept');
  const kept = whole || !practice.length ? all : practice;
  return { steps: kept.map(x => x.step), places: kept.map(x => x.place) };
}

type OpenDialog = { kind: 'gate'; stop: QuizStop } | { kind: 'left' | 'done' };
/** The quiz on screen; `stop`: the end of a lesson it was opened from. */
interface Running { lesson: string; whole: boolean; run: number; stop?: QuizStop }

const PART_ICON: Record<PartKind, React.ReactNode> = {
  intro: <FlagOutlined />, lesson: <ReadOutlined />, dialogue: <CommentOutlined />, practice: <FormOutlined />, summary: <FileTextOutlined />,
};

export function CourseVideoStudio({ ref, lang, course, lessons, video, locked, pathLessonId, onPath }: Props) {
  const t = VIDEO[lang];
  const account = useAccount();
  const mounted = useMounted();
  const finished = useFinishedLessons();
  const progress = useProgress();
  const record = useVideoRecord(course.id);
  const loaded = useProgressLoaded();
  const levelled = !!course.ladder;
  const courseTitle = tx(course.title, lang);

  const player = useRef<VideoHandle | null>(null);
  const main = useRef<HTMLDivElement | null>(null);
  /** Where the video is, and the position last kept. */
  const at = useRef(0);
  const kept = useRef(0);
  const wasFull = useRef(false);

  const [wide, setWide] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [partId, setPartId] = useState<string | null>(null);
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  const [quiz, setQuiz] = useState<Running | null>(null);
  const [result, setResult] = useState<(LessonResult & { outcome: PlayerOutcome }) | null>(null);
  useScrollLock(!!quiz);
  useStudyClock(playing);

  // ── The lessons of the video, and what is left to do ──
  const byId = useMemo(() => new Map(lessons.map(l => [l.id, l])), [lessons]);
  const sizes = useMemo(() => new Map(lessons.map(l => [l.id, l.locked ? 0 : quizOf(l, false).steps.length])), [lessons]);
  const stops = useMemo(
    () => quizStops(video).filter(s => { const l = byId.get(s.lessonId); return !l || !!l.locked || (sizes.get(s.lessonId) ?? 0) > 0; }),
    [video, byId, sizes],
  );
  const open = useMemo(() => openStops(stops, id => !!finished[id]), [stops, finished]);
  // A levelled course is not finished in one go: only the levels of its video count here.
  const outside = useMemo(() => (levelled ? [] : lessonsOutsideVideo(video, lessons)), [levelled, video, lessons]);
  const todo = useMemo(() => [...open.map(s => s.lessonId), ...outside.filter(l => !finished[l.id]).map(l => l.id)], [open, outside, finished]);
  const total = stops.length + outside.length;
  const complete = mounted && !todo.length && !!record?.done;

  const what = useCallback((id: string | undefined): string => {
    const lesson = id ? byId.get(id) : undefined;
    return levelled && lesson?.level ? t.level(lesson.level) : t.lesson(Number(id?.slice(id.lastIndexOf('-') + 1)) || 1);
  }, [byId, levelled, t]);
  const titleOf = (id: string | undefined) => { const l = id ? byId.get(id) : undefined; return l ? tx(l.title, lang) : ''; };
  const partTitle = useCallback((part: VideoPart): string => {
    if (part.kind !== 'lesson') return t.parts[part.kind][0];
    const l = part.lessonId ? byId.get(part.lessonId) : undefined;
    return l ? `${what(part.lessonId)} · ${tx(l.title, lang)}` : what(part.lessonId);
  }, [byId, lang, t, what]);

  // ── Watched in order ──
  const reached = mounted ? record?.max ?? 0 : 0;
  const free = mounted && !!record?.done;
  /** The quiz of a lesson opens once the learner reached its end in the video. */
  const quizOpen = (stop: QuizStop) => free || !!finished[stop.lessonId] || reached >= stop.sec - 1;

  // ── Where the video starts ──
  const startSec = useMemo(() => {
    const saved = mounted ? resumeAt(video, record?.sec) : 0;
    const level = pathLessonId ? video.parts.find(p => p.lessonId === pathLessonId) : undefined;
    return level && partAt(video, saved).lessonId !== pathLessonId ? level.startSec : saved;
  }, [mounted, video, record?.sec, pathLessonId]);
  const here = video.parts.find(p => p.id === partId) ?? partAt(video, startSec);

  const keep = useCallback((sec: number, how?: { done?: boolean; sync?: boolean }) => {
    at.current = sec;
    // Started before the saved place arrived: nothing is written over it.
    if (!loaded && !how?.done) return;
    kept.current = sec;
    recordVideo(course.id, sec, how);
  }, [course.id, loaded]);
  // It arrives while the video already plays from the start: on to where the learner stopped.
  useEffect(() => {
    const now = player.current?.position();
    if (!loaded || now === undefined) return;
    const saved = resumeAt(video, getVideoRecord(course.id)?.sec);
    if (saved > now + 5) player.current?.open(saved); else if (now > 5) keep(now);
  }, [loaded, course.id, video, keep]);

  // Leaving the page, or this tab, in the middle of the video.
  useEffect(() => {
    const leave = () => { if (at.current > 0 && Math.abs(at.current - kept.current) > 0.5) keep(at.current, { sync: true }); };
    // Before the listener that sends the progress to the account.
    window.addEventListener('pagehide', leave, true);
    return () => { window.removeEventListener('pagehide', leave, true); leave(); };
  }, [keep]);

  const onTime = useCallback((sec: number) => {
    at.current = sec;
    markWatching();
    const part = partAt(video, sec);
    if (Math.abs(sec - kept.current) >= 5 || partAt(video, kept.current) !== part) keep(sec);
    setPartId(id => (id === part.id ? id : part.id));
  }, [video, keep]);

  const onPlaying = useCallback((on: boolean, sec: number) => {
    setPlaying(on);
    if (!on && sec > 0) keep(sec, { sync: true });
  }, [keep]);

  const end = useCallback(() => {
    keep(video.durationSec, { done: true, sync: true });
    setDialog({ kind: todo.length ? 'left' : 'done' });
    // The course is completed: « Resume » now leads to its final assessment.
    if (!todo.length && !levelled) updateProgress(p => (p.finals[course.id]?.passed ? p : { ...p, last: { path: finalPath(course, lang), title: UI[lang].course.final, course: courseTitle, at: Date.now() } }));
  }, [keep, video.durationSec, todo.length, levelled, course, lang, courseTitle]);
  useEffect(() => { if (dialog?.kind === 'done') celebrate(); }, [dialog?.kind]);

  /** Closes what is open, then plays: the player only starts when nothing holds it. */
  const play = useCallback((sec?: number) => {
    flushSync(() => { setDialog(null); setQuiz(null); setResult(null); });
    if (wasFull.current) { wasFull.current = false; player.current?.setFullscreen(true); }
    player.current?.play(sec);
  }, []);
  useImperativeHandle(ref, () => ({ start: () => play(), pause: () => player.current?.pause() }), [play]);

  // ── Quizzes ──
  const onUnlock = locked?.onUnlock;
  const running = quiz ? byId.get(quiz.lesson) : undefined;
  const exercises = useMemo(() => (running && !running.locked ? quizOf(running, !!quiz?.whole) : null), [running, quiz?.whole]);

  const startQuiz = useCallback((lessonId: string, { whole = false, stop }: { whole?: boolean; stop?: QuizStop } = {}) => {
    if (onUnlock) { onUnlock(); return; }
    const lesson = byId.get(lessonId);
    // A quiz needs the whole window, keyboard included: full screen comes back with the video.
    if (player.current?.isFullscreen()) { wasFull.current = true; player.current.setFullscreen(false); }
    player.current?.pause();
    setDialog(null);
    setResult(null);
    setQuiz(q => ({ lesson: lessonId, whole, stop, run: (q?.run ?? 0) + 1 }));
    trackLearning({
      kind: 'lesson', action: 'start', course: course.id, item: lessonId,
      title: txSource(course.title, lang), ...(lesson ? { itemTitle: sourceOf(tx(lesson.title, lang)) } : {}),
    });
  }, [onUnlock, byId, course, lang]);

  const finishQuiz = useCallback((o: PlayerOutcome) => {
    if (!running || !exercises) return;
    const outcome = { ...o, mistakes: o.mistakes.map(m => ({ ...m, index: exercises.places[m.index] ?? m.index })) };
    const lastOne = !levelled && !!record?.done && todo.every(id => id === running.id);
    const saved = saveLessonResult({
      course, lesson: running, lang, outcome,
      last: lastOne
        ? { path: finalPath(course, lang), title: UI[lang].course.final, course: courseTitle }
        : { path: `${coursePath(course, lang)}#video-lesson`, title: courseTitle, course: courseTitle },
    });
    setResult({ outcome, ...saved });
  }, [running, exercises, levelled, todo, record?.done, course, lang, courseTitle]);

  const closeQuiz = () => {
    stopAudio();
    const stop = result ? undefined : quiz?.stop;
    setQuiz(null);
    setResult(null);
    // Left before the end: the video still waits for it.
    setDialog(stop ? { kind: 'gate', stop } : null);
  };
  // The account lost its access in the middle of a quiz.
  useEffect(() => {
    if (!locked || !quiz) return;
    stopAudio();
    setQuiz(null);
    setResult(null);
  }, [locked, quiz]);

  /** After a quiz: back to the video where it stopped, or to what is left to do. */
  const afterQuiz = () => {
    const pos = player.current?.position();
    const atEnd = (sec: number) => sec >= video.durationSec - 1.5;
    const over = quiz?.stop ? atEnd(quiz.stop.sec) : pos !== undefined ? atEnd(pos) : !!record?.done;
    if (!over) return { label: pos === undefined && !startSec ? t.startVideo : t.continueVideo, go: () => play() };
    const id = todo.find(x => x !== quiz?.lesson);
    if (id) {
      return {
        label: t.nextQuiz(what(id)),
        go: () => {
          if (quiz?.stop) keep(video.durationSec, { done: true, sync: true });
          startQuiz(id, { whole: !stops.some(s => s.lessonId === id) });
        },
      };
    }
    return { label: t.finishCourse, go: () => { flushSync(() => { setQuiz(null); setResult(null); }); end(); } };
  };

  const finalHref = finalPath(course, lang);
  const finalLocked = isTierLocked(account, 'premium');
  const finalDone = mounted ? progress.finals[course.id] : undefined;
  const openFinal = (e: React.MouseEvent) => {
    player.current?.setFullscreen(false);
    if (!finalLocked) return;
    e.preventDefault();
    setDialog(null);
    openPremiumModal({ title: UI[lang].course.final, tier: 'premium', kind: 'course', level: course.level, to: finalHref });
  };

  const pct = (id: string) => Math.round((finished[id]?.best ?? 0) * 100);
  const scored = [...stops.map(s => s.lessonId), ...outside.map(l => l.id)].filter(id => finished[id]);
  const average = scored.length ? scored.reduce((sum, id) => sum + (finished[id]?.best ?? 0), 0) / scored.length : 0;
  const quizLine = (id: string) => { const n = sizes.get(id) ?? 0; return n ? `${t.questions(n)} · ${t.aboutMinutes(Math.max(1, Math.round(n / 2)))}` : ''; };

  /** From the plan: the player goes there, or says that it opens later. */
  const openAt = (sec: number) => {
    main.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    player.current?.open(sec);
  };
  const quizRow = (id: string, whole = false) => {
    const done = !!finished[id];
    const stop = whole ? undefined : stops.find(s => s.lessonId === id);
    const shut = !!stop && !quizOpen(stop);
    return (
      <button type="button" className={`cvs-quiz${done ? ' is-done' : shut ? ' is-shut' : ' is-next'}`} onClick={() => (shut ? openAt(stop.sec) : startQuiz(id, { whole }))}>
        <span className="cvs-ico" aria-hidden>{done ? <CheckOutlined /> : shut ? <LockFilled /> : <EditOutlined />}</span>
        <span className="cvs-row-copy">
          <b>{whole ? `${what(id)} · ${titleOf(id)}` : t.quizOf(what(id))}</b>
          <small>{quizLine(id)}</small>
          {shut && <span className="lp-visually-hidden">{t.lockedPart}</span>}
        </span>
        <span className="cvs-row-end">{done ? t.quizDone(pct(id)) : shut ? null : t.quizTodo}</span>
      </button>
    );
  };

  const gate = dialog?.kind === 'gate' ? dialog : null;
  const hereLesson = here.lessonId ? byId.get(here.lessonId) : undefined;
  const hereStop = stops.find(s => s.lessonId === here.lessonId);
  const herePart = partOfLesson(video, here);
  const after = result ? afterQuiz() : null;
  const resultStop = quiz && result && result.outcome.score < PASS_MARK ? stops.find(s => s.lessonId === quiz.lesson) : undefined;

  return (
    <section id="video-lesson" className={`cvs${wide ? ' is-wide' : ''}`} aria-labelledby="cvs-title">
      <header className="cvs-head">
        <div>
          <p className="lp-eyebrow">{t.eyebrow}</p>
          <h2 id="cvs-title">{t.heading}</h2>
          <p className="cvs-intro">{levelled ? t.introLevels : t.intro(stops.length)}</p>
        </div>
        <div className={`cvs-count${complete ? ' is-done' : ''}`}>
          <span>{complete ? <><CheckCircleFilled aria-hidden /> {t.courseDone}</> : t.quizzesDone(total - todo.length, total)}</span>
          <i aria-hidden><b style={{ transform: `scaleX(${total ? (total - todo.length) / total : 0})` }} /></i>
        </div>
      </header>

      <div className="cvs-grid">
        <div className="cvs-main" ref={main}>
          <CourseVideoPlayer
            ref={player}
            lang={lang}
            title={courseTitle}
            video={video}
            partTitle={partTitle}
            open={open}
            levelled={levelled}
            startSec={startSec}
            waiting={!loaded}
            reached={reached}
            free={free}
            held={!!dialog || !!quiz}
            lockedTier={locked?.tier}
            onUnlock={tier => (onUnlock ? onUnlock() : openPremiumModal({ title: courseTitle, tier, kind: 'course', level: course.level, to: coursePath(course, lang) }))}
            onStop={stop => { keep(stop.sec - STOP_MARGIN, { sync: true }); setDialog({ kind: 'gate', stop }); }}
            onTime={onTime}
            onPlaying={onPlaying}
            onEnded={end}
            wide={wide}
            onWide={() => setWide(w => !w)}
            onFullscreen={setHost}
          />
          <div className="cvs-now">
            <div>
              <p className="cvs-now-k">{here.lessonId ? `${what(here.lessonId)}${herePart ? ` · ${t.partOf(herePart.n, herePart.of)}` : ''}` : t.nowPlaying}</p>
              <h3>{hereLesson ? tx(hereLesson.title, lang) : partTitle(here)}</h3>
              <p>{hereLesson ? tx(hereLesson.summary, lang) : here.kind !== 'lesson' ? t.parts[here.kind][1] : ''}</p>
            </div>
            {hereLesson && !locked && (
              <div className="cvs-now-act">
                {hereStop && quizOpen(hereStop) && (
                  <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => startQuiz(hereLesson.id)}>
                    <EditOutlined /> {finished[hereLesson.id] ? t.retakeQuiz : t.takeQuiz}
                  </button>
                )}
                <Link to={lessonPath(course, hereLesson, lang)} state={levelled ? { assignedLevel: hereLesson.level } : undefined} className="lx-link">{t.openLesson}</Link>
              </div>
            )}
          </div>
        </div>

        <nav className="cvs-plan" aria-label={t.plan}>
          <p className="cvs-plan-k">{t.plan} <span>{formatVideoTime(video.durationSec)}</span></p>
          <ol>
            {video.parts.map(part => {
              const now = partId !== null && part.id === here.id;
              // The levels of a levelled course are open: each learner goes to theirs.
              const shut = !free && !now && part.startSec > reached + 0.5 && !(levelled && part.lessonId);
              const seen = (record?.max ?? 0) >= part.endSec - 3;
              const of = partOfLesson(video, part);
              const quizHere = stops.find(s => s.lessonId === part.lessonId && s.sec === part.endSec);
              return (
                <li key={part.id}>
                  <button
                    type="button"
                    className={`cvs-part${now ? ' is-now' : ''}${shut ? ' is-shut' : seen ? ' is-seen' : ''}`}
                    aria-current={now ? 'true' : undefined}
                    onClick={() => openAt(part.startSec)}
                  >
                    <span className="cvs-ico" aria-hidden>{shut ? <LockFilled /> : now && playing ? <span className="cvs-eq"><i /><i /><i /></span> : seen ? <CheckOutlined /> : now ? <CaretRightFilled /> : PART_ICON[part.kind]}</span>
                    <span className="cvs-row-copy">
                      {part.lessonId && <small>{what(part.lessonId)}{of ? ` · ${t.partOf(of.n, of.of)}` : ''}</small>}
                      <b>{titleOf(part.lessonId) || partTitle(part)}</b>
                      {shut && <span className="lp-visually-hidden">{t.lockedPart}</span>}
                    </span>
                    <span className="cvs-row-end">{formatVideoTime(part.startSec)}</span>
                  </button>
                  {quizHere && quizRow(quizHere.lessonId)}
                </li>
              );
            })}
          </ol>
          {outside.length > 0 && (
            <>
              <p className="cvs-plan-k">{t.moreLessons}</p>
              <p className="cvs-plan-sub">{t.moreLessonsText}</p>
              <ol>{outside.map(l => <li key={l.id}>{quizRow(l.id, true)}</li>)}</ol>
            </>
          )}
          {!levelled && (
            <Link to={finalHref} onClick={openFinal} className={`cvs-final${finalDone?.passed ? ' is-done' : ''}`}>
              <span className="cvs-ico" aria-hidden>{finalLocked ? <CrownFilled /> : <TrophyOutlined />}</span>
              <span className="cvs-row-copy"><b>{UI[lang].course.final}</b><small>{t.finalText}</small></span>
              <span className="cvs-row-end">{finalDone?.passed ? `${Math.round(finalDone.best * 100)}%` : <ArrowRightOutlined aria-hidden />}</span>
            </Link>
          )}
        </nav>
      </div>

      {/* ── The end of a lesson: its quiz opens the rest ── */}
      {gate && (
        <VideoDialog host={host} title={t.gateTitle} closeLabel={t.close} onClose={() => setDialog(null)}>
          <p className="cvd-k is-ok"><CheckCircleFilled aria-hidden /> {t.gateKicker(what(gate.stop.lessonId))}</p>
          <h2>{t.gateTitle}</h2>
          <p className="cvd-text">{t.gateText}</p>
          <div className="cvd-quiz">
            <span className="cvs-ico" aria-hidden><EditOutlined /></span>
            <span className="cvs-row-copy">
              <small>{t.quizStep(stops.findIndex(s => s.lessonId === gate.stop.lessonId) + 1, stops.length)}</small>
              <b>{titleOf(gate.stop.lessonId)}</b>
              <small>{quizLine(gate.stop.lessonId)}</small>
            </span>
            <span className="cvd-dots" aria-hidden>{stops.map(s => <i key={s.lessonId} className={finished[s.lessonId] ? 'is-done' : s.lessonId === gate.stop.lessonId ? 'is-now' : ''} />)}</span>
          </div>
          <div className="cvd-act">
            <button type="button" data-first className="lp-btn lp-btn-primary lp-btn-lg" onClick={() => startQuiz(gate.stop.lessonId, { stop: gate.stop })}>{t.startQuiz} <ArrowRightOutlined /></button>
            <button type="button" className="lp-btn lp-btn-ghost lp-btn-lg" onClick={() => play(gate.stop.fromSec)}><UndoOutlined /> {t.watchPartAgain}</button>
          </div>
        </VideoDialog>
      )}

      {/* ── The end of the video ── */}
      {dialog?.kind === 'left' && (
        <VideoDialog host={host} title={t.leftTitle} closeLabel={t.close} onClose={() => setDialog(null)}>
          <p className="cvd-k is-ok"><CheckCircleFilled aria-hidden /> {t.videoDoneTitle}</p>
          <h2>{t.leftTitle}</h2>
          <p className="cvd-text">{levelled ? t.leftTextLevels : t.leftText(todo.length)}</p>
          <ul className="cvd-list">{todo.map(id => <li key={id}>{quizRow(id, !stops.some(s => s.lessonId === id))}</li>)}</ul>
          <div className="cvd-act">
            <button type="button" data-first className="lp-btn lp-btn-primary lp-btn-lg" onClick={() => startQuiz(todo[0], { whole: !stops.some(s => s.lessonId === todo[0]) })}>{t.startQuiz} <ArrowRightOutlined /></button>
            <button type="button" className="lp-btn lp-btn-ghost lp-btn-lg" onClick={() => play(0)}><RedoOutlined /> {t.watchAll}</button>
          </div>
        </VideoDialog>
      )}
      {dialog?.kind === 'done' && (
        <VideoDialog host={host} title={levelled ? t.videoDoneTitle : t.doneTitle} closeLabel={t.close} onClose={() => setDialog(null)}>
          <div className="cvd-done">
            <TrophyFilled className="cvd-trophy" aria-hidden />
            <h2>{levelled ? t.videoDoneTitle : t.doneTitle}</h2>
            <p className="cvd-text">{levelled ? t.videoDoneText : account.user ? t.doneText : t.doneTextVisitor}</p>
            <ScoreRing score={average} size={116} />
            <p className="cvd-avg">{t.average}</p>
            <ul className="cvd-scores">{scored.map(id => <li key={id}><span>{what(id)} · {titleOf(id)}</span><b className={(finished[id]?.best ?? 0) < PASS_MARK ? 'is-low' : undefined}>{pct(id)}%</b></li>)}</ul>
          </div>
          <div className="cvd-act">
            {levelled
              ? <a href="#syllabus" data-first className="lp-btn lp-btn-primary lp-btn-lg" onClick={() => { player.current?.setFullscreen(false); setDialog(null); }}>{t.toLevels} <ArrowRightOutlined /></a>
              : !finalDone?.passed && <Link to={finalHref} data-first onClick={openFinal} className="lp-btn lp-btn-primary lp-btn-lg">{finalLocked ? <CrownFilled /> : <TrophyOutlined />} {t.toFinal}</Link>}
            <button type="button" className="lp-btn lp-btn-ghost lp-btn-lg" onClick={() => { player.current?.setFullscreen(false); setDialog(null); onPath(); }}>{t.toPath}</button>
            <button type="button" className="lx-link" onClick={() => play(0)}>{t.watchAll}</button>
          </div>
          {!account.user && <LoginTrackReminder lang={lang} context="course" variant="compact" />}
        </VideoDialog>
      )}

      {/* ── The quiz, then its result ── */}
      {quiz && !result && (
        <Overlay>
          {exercises ? (
            <Player
              lesson
              key={quiz.run}
              steps={exercises.steps}
              lang={lang}
              seed={`${quiz.lesson}-v${quiz.run}`}
              title={`${quiz.whole ? what(quiz.lesson) : t.quizOf(what(quiz.lesson))} · ${titleOf(quiz.lesson)}`}
              onExit={closeQuiz}
              onFinish={finishQuiz}
            />
          ) : (
            <div className="lx-end-wrap cvs-opening" role="status">
              <button type="button" className="lx-end-close" onClick={closeQuiz} aria-label={t.close}>×</button>
              <p><LoadingOutlined /> {t.loading}</p>
            </div>
          )}
        </Overlay>
      )}
      {quiz && result && after && (
        <Overlay>
          <div className="lx-end-wrap">
            <button type="button" className="lx-end-close" onClick={closeQuiz} aria-label={t.backToCourse}>×</button>
            <LessonEndNote lang={lang} words={account.user ? result.words : 0} mistakes={account.user ? result.outcome.mistakes.length : 0} />
            <EndScreen
              lang={lang}
              outcome={result.outcome}
              badges={result.badges}
              courseHref={coursePath(course, lang)}
              onRetry={() => startQuiz(quiz.lesson, quiz)}
              verdict={result.outcome.score < PASS_MARK ? { tone: 'review', text: t.low } : undefined}
              offer={course.offer}
              audience={audienceOfCategory(course.category, course.id)}
              actions={(
                <>
                  <button type="button" className="lp-btn lp-btn-primary lp-btn-lg" onClick={after.go} autoFocus><PlayCircleFilled /> {after.label}</button>
                  {resultStop && <button type="button" className="lp-btn lp-btn-ghost" onClick={() => play(resultStop.fromSec)}><UndoOutlined /> {t.watchPartAgain}</button>}
                  <button type="button" className="lp-btn lp-btn-ghost" onClick={() => startQuiz(quiz.lesson, quiz)}><RedoOutlined /> {t.retakeQuiz}</button>
                  <button type="button" className="lx-link" onClick={closeQuiz}>{t.backToCourse}</button>
                </>
              )}
            />
          </div>
        </Overlay>
      )}
    </section>
  );
}
