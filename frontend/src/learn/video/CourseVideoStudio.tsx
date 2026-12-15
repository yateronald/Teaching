import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRightOutlined,
  CheckCircleFilled,
  PlayCircleFilled,
  RedoOutlined,
  SafetyOutlined,
  ThunderboltOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { lessonTier, type Tier } from '../access';
import { openPremiumModal } from '../account/premiumModal';
import { isTierLocked, useAccount } from '../account/store';
import { trackLearning } from '../../utils/siteAnalytics';
import { recordLessonMistakes } from '../habits/store';
import { finalPath, lessonPath } from '../paths';
import { ScoreRing, celebrate } from '../player/EndScreen';
import Player, { playableSteps, type PlayerOutcome } from '../player/Player';
import { PASS_MARK, recordFinal, recordLesson, useProgress } from '../progress';
import { finalSteps } from '../pages/FinalPage';
import { Overlay, useScrollLock } from '../pages/LessonPage';
import { useMounted } from '../shell';
import { tx, type CourseMeta, type Lang, type Lesson, type Step } from '../types';
import { coursePath } from '../catalog';
import { UI } from '../ui';
import {
  CourseVideoPlayer,
  type CheckpointPrompt,
  type SeekRequest,
} from './CourseVideoPlayer';
import {
  chapterAtTime,
  formatVideoTime,
  pickText,
  readVideoProgress,
  saveVideoProgress,
  type CourseVideoChapter,
  type CourseVideoMeta,
} from './courseVideos';
import './courseVideo.css';

interface ActiveQuizState {
  mode: 'lesson' | 'course';
  chapter?: CourseVideoChapter;
  lesson?: Lesson;
  title: string;
  steps: Step[];
}

interface Props {
  lang: Lang;
  course: CourseMeta;
  lessons: Lesson[];
  video: CourseVideoMeta;
  startRequestSeq: number;
  locked?: { tier: Tier; onUnlock: () => void };
}

export function CourseVideoStudio({
  lang,
  course,
  lessons,
  video,
  startRequestSeq,
  locked,
}: Props) {
  const fr = lang === 'fr';
  const ui = UI[lang];
  const mounted = useMounted();
  const account = useAccount();
  const progress = useProgress();
  const courseTitle = tx(course.title, lang);

  const [cinemaMode, setCinemaMode] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeChapterId, setActiveChapterId] = useState(video.chapters[0]?.id || 'intro');
  const [watchedChapters, setWatchedChapters] = useState<string[]>([]);
  const [pauseForQuiz, setPauseForQuiz] = useState(false);
  const [seekRequest, setSeekRequest] = useState<SeekRequest | null>(null);
  const [checkpoint, setCheckpoint] = useState<CheckpointPrompt | null>(null);
  const [toastBanner, setToastBanner] = useState<{ label: string; cta: string; onClick: () => void } | null>(null);
  const [videoEnded, setVideoEnded] = useState(false);

  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizState | null>(null);
  const [quizRun, setQuizRun] = useState(0);
  const [quizResult, setQuizResult] = useState<PlayerOutcome | null>(null);
  useScrollLock(Boolean(activeQuiz));

  const prevTimeRef = useRef(0);
  const lastSavedSecRef = useRef(0);
  const triggeredCheckpointsRef = useRef<Set<string>>(new Set());
  const toastTimerRef = useRef<number | null>(null);

  // Restore persisted video progress on mount (SSR-safe)
  useEffect(() => {
    const saved = readVideoProgress(course.id);
    if (Array.isArray(saved.watchedChapters)) setWatchedChapters(saved.watchedChapters);
    if (typeof saved.pauseForQuiz === 'boolean') setPauseForQuiz(saved.pauseForQuiz);
    if (saved.completed) setVideoEnded(false);
  }, [course.id]);

  // Trigger playback when hero Play button or Watch Video CTA is clicked
  useEffect(() => {
    if (startRequestSeq <= 0) return;
    setVideoEnded(false);
    setCheckpoint(null);
    const saved = readVideoProgress(course.id);
    const resumeSec =
      saved.lastSec && saved.lastSec > 6 && saved.lastSec < video.durationSec - 12
        ? saved.lastSec
        : 0;
    setSeekRequest((prev) => ({
      sec: resumeSec,
      seq: (prev?.seq ?? 0) + 1,
      autoplay: true,
    }));
  }, [startRequestSeq, course.id, video.durationSec]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const watermarkText = useMemo(() => {
    if (!mounted) return courseTitle;
    if (account.user) {
      const name = `${account.user.first_name || ''} ${account.user.last_name || ''}`.trim();
      return name ? `${name} (${account.user.email})` : account.user.email;
    }
    return `learnfrenchwithnatives.com · ${course.id}`;
  }, [mounted, account.user, courseTitle, course.id]);

  const lessonById = useMemo(() => {
    const map = new Map<string, Lesson>();
    for (const l of lessons) map.set(l.id, l);
    return map;
  }, [lessons]);

  const quizStepsByLesson = useMemo(() => {
    const map = new Map<string, Step[]>();
    for (const l of lessons) {
      const practice = playableSteps(l.steps.filter((s) => s.kind !== 'concept'));
      map.set(l.id, practice.length ? practice : playableSteps(l.steps));
    }
    return map;
  }, [lessons]);

  const courseQuizSteps = useMemo(() => {
    const ready = finalSteps(course.id, lessons);
    return playableSteps(ready);
  }, [course.id, lessons]);

  const jumpToChapter = useCallback((ch: CourseVideoChapter) => {
    setVideoEnded(false);
    setCheckpoint(null);
    setToastBanner(null);
    setActiveChapterId(ch.id);
    setSeekRequest((prev) => ({
      sec: ch.startSec,
      seq: (prev?.seq ?? 0) + 1,
      autoplay: true,
    }));
  }, []);

  const openLessonQuiz = useCallback((ch: CourseVideoChapter) => {
    const lesson = ch.lessonId ? lessonById.get(ch.lessonId) : undefined;
    if (!lesson) return;
    const lTier = lessonTier(course.id, lesson);
    if (isTierLocked(account, lTier)) {
      openPremiumModal({
        title: tx(lesson.title, lang),
        tier: lTier,
        kind: 'lesson',
        level: course.level,
        to: lessonPath(course, lesson, lang),
      });
      return;
    }
    const steps = quizStepsByLesson.get(lesson.id) || [];
    if (!steps.length) return;
    setCheckpoint(null);
    setToastBanner(null);
    setQuizResult(null);
    setQuizRun((r) => r + 1);
    setActiveQuiz({
      mode: 'lesson',
      chapter: ch,
      lesson,
      title: `${fr ? `Quiz · Leçon ${ch.lessonNum ?? ''}` : `Lesson ${ch.lessonNum ?? ''} Quiz`} — ${tx(lesson.title, lang)}`,
      steps,
    });
    trackLearning({
      kind: 'lesson',
      action: 'start',
      course: course.id,
      item: lesson.id,
      title: courseTitle,
    });
  }, [account, course, courseTitle, fr, lang, lessonById, quizStepsByLesson]);

  const openCourseQuiz = useCallback(() => {
    const quizTier = lessonTier(course.id, lessons[lessons.length - 1] || {});
    if (isTierLocked(account, quizTier) && course.id !== 'first-steps') {
      openPremiumModal({
        title: ui.course.final,
        tier: 'premium',
        kind: 'course',
        level: course.level,
        to: finalPath(course, lang),
      });
      return;
    }
    if (!courseQuizSteps.length) return;
    setCheckpoint(null);
    setVideoEnded(false);
    setQuizResult(null);
    setQuizRun((r) => r + 1);
    setActiveQuiz({
      mode: 'course',
      title: `${courseTitle} — ${ui.course.final}`,
      steps: courseQuizSteps,
    });
    trackLearning({ kind: 'final', action: 'start', course: course.id, title: courseTitle });
  }, [account, course, courseQuizSteps, courseTitle, lang, lessons, ui.course.final]);

  const handleTogglePauseForQuiz = () => {
    const next = !pauseForQuiz;
    setPauseForQuiz(next);
    saveVideoProgress(course.id, { pauseForQuiz: next });
  };

  const handleTimeUpdate = useCallback((sec: number, dur: number) => {
    setCurrentTime(sec);
    const prev = prevTimeRef.current;
    prevTimeRef.current = sec;

    const ch = chapterAtTime(video, sec);
    setActiveChapterId(ch.id);

    // Mark current chapter watched once past 35% of the chapter (or >= 8s into it)
    const span = Math.max(1, ch.endSec - ch.startSec);
    if (sec >= ch.startSec + Math.min(8, span * 0.35)) {
      setWatchedChapters((existing) => {
        if (existing.includes(ch.id)) return existing;
        const nextList = [...existing, ch.id];
        saveVideoProgress(course.id, { watchedChapters: nextList });
        return nextList;
      });
    }

    // Periodically persist playback position
    if (Math.abs(sec - lastSavedSecRef.current) >= 5 || sec >= dur - 2) {
      lastSavedSecRef.current = sec;
      saveVideoProgress(course.id, {
        lastSec: sec,
        maxSec: Math.max(sec, readVideoProgress(course.id).maxSec ?? 0),
      });
    }

    // Detect crossing the end of a lesson chapter cleanly (forward natural playback)
    if (sec > prev && sec - prev < 1.5) {
      for (const item of video.chapters) {
        if (item.kind !== 'lesson' || !item.lessonId) continue;
        if (triggeredCheckpointsRef.current.has(item.id)) continue;
        if (prev < item.endSec - 0.35 && sec >= item.endSec - 0.35) {
          triggeredCheckpointsRef.current.add(item.id);
          const lesson = lessonById.get(item.lessonId);
          const quizCount = lesson ? (quizStepsByLesson.get(lesson.id)?.length || 0) : 0;
          if (!quizCount) continue;

          if (pauseForQuiz) {
            setCheckpoint({
              chapter: item,
              quizCount,
              onStartQuiz: () => openLessonQuiz(item),
              onContinue: () => {
                setCheckpoint(null);
                setSeekRequest((s) => ({
                  sec: Math.min(dur, item.endSec + 0.15),
                  seq: (s?.seq ?? 0) + 1,
                  autoplay: true,
                }));
              },
            });
          } else {
            if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
            setToastBanner({
              label: fr ? `Leçon ${item.lessonNum} terminée` : `Finished Lesson ${item.lessonNum}`,
              cta: fr ? `Quiz rapide (${quizCount}) →` : `Practice Quiz (${quizCount}) →`,
              onClick: () => openLessonQuiz(item),
            });
            toastTimerRef.current = window.setTimeout(() => setToastBanner(null), 7000);
          }
          break;
        }
      }
    }
  }, [course.id, fr, lessonById, openLessonQuiz, pauseForQuiz, quizStepsByLesson, video]);

  const handleVideoEnded = useCallback(() => {
    setVideoEnded(true);
    saveVideoProgress(course.id, {
      completed: true,
      lastSec: video.durationSec,
      watchedChapters: video.chapters.map((c) => c.id),
    });
    setWatchedChapters(video.chapters.map((c) => c.id));
  }, [course.id, video.chapters, video.durationSec]);

  const handleQuizFinish = useCallback((outcome: PlayerOutcome) => {
    if (!activeQuiz) return;
    if (activeQuiz.mode === 'lesson' && activeQuiz.lesson) {
      const lesson = activeQuiz.lesson;
      const idx = lessons.findIndex((l) => l.id === lesson.id);
      const nextLesson = lessons[idx + 1];
      const here = lessonPath(course, lesson, lang);
      const afterHref = nextLesson ? lessonPath(course, nextLesson, lang) : finalPath(course, lang);
      recordLesson(
        lesson.id,
        outcome.score,
        outcome.xp,
        {
          path: afterHref,
          title: nextLesson ? tx(nextLesson.title, lang) : ui.course.final,
          course: courseTitle,
          at: Date.now(),
        },
        {
          title: tx(lesson.title, lang),
          course: courseTitle,
          path: here,
        }
      );
      recordLessonMistakes(course, lesson, here, outcome.mistakes, lang);
      trackLearning({
        kind: 'lesson',
        action: 'finish',
        course: course.id,
        item: lesson.id,
        score: outcome.score,
        passed: outcome.score >= PASS_MARK,
      });
    } else if (activeQuiz.mode === 'course') {
      const passed = outcome.score >= 0.7;
      const allLessonsDone = lessons.every((l) => progress.lessons[l.id]);
      recordFinal(
        course.id,
        outcome.score,
        passed,
        Math.round(outcome.score * 100),
        passed && allLessonsDone,
        { title: courseTitle, path: coursePath(course, lang) }
      );
      trackLearning({
        kind: 'final',
        action: 'finish',
        course: course.id,
        score: outcome.score,
        passed,
      });
      if (passed) celebrate();
    }
    setQuizResult(outcome);
  }, [activeQuiz, course, courseTitle, lang, lessons, progress.lessons, ui.course.final]);

  const lessonQuizStatus = useMemo(() => {
    const map: Record<string, { best?: number; quizCount: number }> = {};
    for (const l of lessons) {
      const quizCount = quizStepsByLesson.get(l.id)?.length || 0;
      const rec = mounted ? progress.lessons[l.id] : undefined;
      map[l.id] = { best: rec?.best, quizCount };
    }
    return map;
  }, [lessons, quizStepsByLesson, mounted, progress.lessons]);

  const finalRecord = mounted ? progress.finals[course.id] : undefined;
  const firstLessonChapter = video.chapters.find((c) => c.kind === 'lesson');
  const activeChapter = useMemo(
    () => video.chapters.find((c) => c.id === activeChapterId) || video.chapters[0],
    [video.chapters, activeChapterId]
  );
  const activeLesson = activeChapter?.lessonId ? lessonById.get(activeChapter.lessonId) : undefined;
  const activeLessonRec = mounted && activeLesson ? progress.lessons[activeLesson.id] : undefined;
  const activeQuizCount = activeLesson ? (quizStepsByLesson.get(activeLesson.id)?.length || 0) : 0;

  const endedBridge = videoEnded ? (
    <div className="cvp-card-box">
      <span className="cvp-card-eyebrow">
        <TrophyOutlined aria-hidden /> {fr ? 'Vidéo du cours terminée !' : 'Course Video Complete!'}
      </span>
      <h3>{fr ? 'Prêt(e) à valider tout le cours ?' : 'Ready to take the 10-question Course Quiz?'}</h3>
      <p>
        {fr
          ? `Testez vos acquis sur les ${lessons.length} leçons dès maintenant, ou révisez leçon par leçon.`
          : `Put all ${lessons.length} lessons into practice right away, or jump into an individual lesson quiz.`}
      </p>
      <div className="cvp-card-actions">
        <button type="button" className="lp-btn lp-btn-primary" onClick={openCourseQuiz}>
          <TrophyOutlined /> {fr ? `Passer le quiz du cours (${courseQuizSteps.length})` : `Take Course Quiz (${courseQuizSteps.length} Qs)`}
        </button>
        {firstLessonChapter && (
          <button
            type="button"
            className="lp-btn lp-btn-ghost"
            onClick={() => openLessonQuiz(firstLessonChapter)}
          >
            {fr ? 'Pratiquer leçon par leçon' : 'Practise Lesson by Lesson'}
          </button>
        )}
        <button
          type="button"
          className="cvs-replay-link"
          onClick={() => {
            triggeredCheckpointsRef.current.clear();
            setVideoEnded(false);
            setSeekRequest((s) => ({ sec: 0, seq: (s?.seq ?? 0) + 1, autoplay: true }));
          }}
        >
          <RedoOutlined /> {fr ? 'Revoir la vidéo' : 'Replay video'}
        </button>
      </div>
    </div>
  ) : null;

  return (
    <section id="video-lesson" className="cvs-sec" aria-labelledby="cvs-heading">
      <div className="cvs-head">
        <div>
          <p className="cvs-eyebrow">
            {fr ? 'Cours vidéo intégré · Flux protégé' : 'Course Video & Quiz Studio · Protected Stream'}
          </p>
          <h2 id="cvs-heading">
            {fr ? 'Regardez le cours complet, puis testez vos acquis' : 'Watch the full course, then follow the interactive quizzes'}
          </h2>
        </div>
        <div className="cvs-head-stats">
          <span className="cvs-stat-pill is-protected">
            <SafetyOutlined aria-hidden /> {fr ? 'Flux chiffré protégé' : 'Protected Stream'}
          </span>
          <span className="cvs-stat-pill">
            {watchedChapters.length}/{video.chapters.length} {fr ? 'chapitres vus' : 'chapters watched'}
          </span>
          {finalRecord && (
            <span className={`cvs-stat-pill${finalRecord.passed ? ' is-pass' : ''}`}>
              <CheckCircleFilled aria-hidden /> {fr ? 'Quiz final' : 'Course Quiz'}: {Math.round(finalRecord.best * 100)}%
            </span>
          )}
        </div>
      </div>

      <div className={`cvs-grid${cinemaMode ? ' is-cinema' : ''}`}>
        <div className="cvs-player-col">
          <CourseVideoPlayer
            courseId={course.id}
            courseTitle={courseTitle}
            video={video}
            lang={lang}
            watermarkText={watermarkText}
            activeChapterId={activeChapterId}
            lessonQuizStatus={lessonQuizStatus}
            seekRequest={seekRequest}
            locked={locked}
            onAccessDenied={(needed) => {
              if (locked) locked.onUnlock();
              else {
                openPremiumModal({
                  title: courseTitle,
                  tier: needed,
                  kind: 'course',
                  level: course.level,
                  to: coursePath(course, lang),
                });
              }
            }}
            forcePause={Boolean(activeQuiz) || Boolean(checkpoint)}
            checkpoint={checkpoint}
            toastBanner={toastBanner}
            endedOverlay={endedBridge}
            cinemaMode={cinemaMode}
            onToggleCinema={() => setCinemaMode((v) => !v)}
            onTimeUpdate={handleTimeUpdate}
            onPlayingChange={setPlaying}
            onEnded={handleVideoEnded}
            onChapterChange={(ch) => setActiveChapterId(ch.id)}
          />

          <div className="cvs-now-bar">
            <div className="cvs-now-copy">
              <span className="cvs-now-k">
                {fr ? 'En lecture' : 'Now playing'} · {formatVideoTime(activeChapter.startSec)}
              </span>
              <strong>{pickText(activeChapter.title, lang)}</strong>
              <p>{pickText(activeChapter.subtitle, lang)}</p>
              <span className="cvs-now-keys">
                {fr
                  ? 'Raccourcis : Espace lecture · ←/→ ±10s · C sous-titres · F plein écran'
                  : 'Shortcuts: Space play · ←/→ ±10s · C captions · F fullscreen'}
              </span>
            </div>
            {activeChapter.kind === 'lesson' && activeLesson && activeQuizCount > 0 ? (
              <button
                type="button"
                className={`lp-btn ${activeLessonRec ? 'lp-btn-ghost' : 'lp-btn-primary'} cvs-now-cta`}
                onClick={() => openLessonQuiz(activeChapter)}
              >
                <ThunderboltOutlined />
                {activeLessonRec
                  ? (fr ? `Refaire le quiz leçon ${activeChapter.lessonNum} (${Math.round(activeLessonRec.best * 100)}%)` : `Retry Lesson ${activeChapter.lessonNum} Quiz (${Math.round(activeLessonRec.best * 100)}%)`)
                  : (fr ? `Quiz leçon ${activeChapter.lessonNum} (${activeQuizCount})` : `Lesson ${activeChapter.lessonNum} Quiz (${activeQuizCount} Qs)`)}
                <ArrowRightOutlined />
              </button>
            ) : (
              <button
                type="button"
                className="lp-btn lp-btn-ghost cvs-now-cta"
                disabled={!courseQuizSteps.length}
                onClick={openCourseQuiz}
              >
                <TrophyOutlined />
                {fr ? `Quiz du cours (${courseQuizSteps.length})` : `Course Quiz (${courseQuizSteps.length} Qs)`}
                <ArrowRightOutlined />
              </button>
            )}
          </div>
        </div>

        <aside className="cvs-rail" aria-label={fr ? 'Chapitres et quiz' : 'Chapters and quizzes'}>
          <div className="cvs-rail-head">
            <div>
              <h3>{fr ? 'Chapitres du cours' : 'Course Chapters'}</h3>
              <span className="cvs-rail-sub">
                {formatVideoTime(currentTime)} / {video.durationLabel}
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={pauseForQuiz}
              className={`cvs-switch${pauseForQuiz ? ' is-on' : ''}`}
              onClick={handleTogglePauseForQuiz}
            >
              <span className="cvs-switch-knob" aria-hidden />
              <span>{fr ? 'Pause quiz par leçon' : 'Pause for lesson quiz'}</span>
            </button>
          </div>

          <ol className="cvs-chapters">
            {video.chapters.map((ch, idx) => {
              const isActive = activeChapterId === ch.id;
              const isWatched = watchedChapters.includes(ch.id);
              const lesson = ch.lessonId ? lessonById.get(ch.lessonId) : undefined;
              const rec = mounted && lesson ? progress.lessons[lesson.id] : undefined;
              const quizCount = lesson ? (quizStepsByLesson.get(lesson.id)?.length || 0) : 0;

              return (
                <li
                  key={ch.id}
                  className={`cvs-ch${isActive ? ' is-active' : ''}${isWatched ? ' is-watched' : ''}`}
                >
                  <button
                    type="button"
                    className="cvs-ch-btn"
                    onClick={() => jumpToChapter(ch)}
                  >
                    <span className="cvs-ch-num" aria-hidden>
                      {isActive && playing ? (
                        <span className="cvs-eq"><i /><i /><i /></span>
                      ) : isWatched ? (
                        <CheckCircleFilled />
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span className="cvs-ch-copy">
                      <span className="cvs-ch-row">
                        <strong>{pickText(ch.title, lang)}</strong>
                        <time>{formatVideoTime(ch.startSec)}</time>
                      </span>
                      <small>{pickText(ch.subtitle, lang)}</small>
                    </span>
                  </button>

                  {ch.kind === 'lesson' && lesson && quizCount > 0 && (
                    <button
                      type="button"
                      className={`cvs-quiz-chip${rec ? ' is-done' : ''}`}
                      onClick={() => openLessonQuiz(ch)}
                      title={fr ? `Faire les exercices de la leçon ${ch.lessonNum}` : `Practise Lesson ${ch.lessonNum} exercises`}
                    >
                      {rec ? (
                        <>
                          <CheckCircleFilled aria-hidden /> {Math.round(rec.best * 100)}%
                        </>
                      ) : (
                        <>
                          <ThunderboltOutlined aria-hidden /> {fr ? 'Quiz' : 'Quiz'} · {quizCount}
                        </>
                      )}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="cvs-quiz-box">
            <div className="cvs-quiz-copy">
              <strong>{fr ? 'Quiz complet du cours' : 'Ready for the full Course Quiz?'}</strong>
              <span>
                {fr
                  ? `${courseQuizSteps.length} questions couvrant les ${lessons.length} leçons`
                  : `${courseQuizSteps.length} graded questions across all ${lessons.length} lessons`}
              </span>
            </div>
            <button
              type="button"
              className="lp-btn lp-btn-primary cvs-quiz-cta"
              disabled={!courseQuizSteps.length}
              onClick={openCourseQuiz}
            >
              <TrophyOutlined />
              {finalRecord
                ? (fr ? `Repasser le quiz (${Math.round(finalRecord.best * 100)}%)` : `Retake Course Quiz (${Math.round(finalRecord.best * 100)}%)`)
                : (fr ? `Passer le quiz (${courseQuizSteps.length})` : `Take Course Quiz (${courseQuizSteps.length} Qs)`)}
              <ArrowRightOutlined />
            </button>
            <p className="cvs-quiz-foot">
              {fr
                ? 'Ou parcourez les leçons écrites complètes juste en dessous.'
                : 'Or follow every interactive lesson step-by-step in the syllabus below.'}
            </p>
          </div>
        </aside>
      </div>

      {/* Interactive Quiz Overlay launched directly from Video Studio */}
      {activeQuiz && (
        <Overlay>
          {!quizResult ? (
            <Player
              key={`cvs-${activeQuiz.mode}-${quizRun}`}
              exam={activeQuiz.mode === 'course'}
              steps={activeQuiz.steps}
              lang={lang}
              seed={`cvs-${course.id}-${activeQuiz.lesson?.id || 'course'}-${quizRun}`}
              title={activeQuiz.title}
              onExit={() => setActiveQuiz(null)}
              onFinish={handleQuizFinish}
            />
          ) : (
            <div className="lx-end-wrap">
              <button
                type="button"
                className="lx-end-close"
                onClick={() => setActiveQuiz(null)}
                aria-label={fr ? 'Fermer' : 'Close'}
              >
                ×
              </button>
              <div className="cvs-quiz-done">
                <ScoreRing score={quizResult.score} size={138} />
                <p className="cvs-quiz-done-k">
                  {activeQuiz.mode === 'course'
                    ? (fr ? 'Quiz du cours terminé' : 'Course Quiz Complete')
                    : (fr ? `Leçon ${activeQuiz.chapter?.lessonNum ?? ''} pratiquée` : `Lesson ${activeQuiz.chapter?.lessonNum ?? ''} Practice Complete`)}
                </p>
                <h3>
                  {quizResult.score >= 0.7
                    ? (fr ? 'Excellent travail ! Vous maîtrisez ces notions.' : 'Great job! You are ready for the next part.')
                    : (fr ? 'Bon essai — réessayez ou revoyez ce passage dans la vidéo.' : 'Good effort — rewatch the clip or retry to sharpen your score.')}
                </h3>
                {activeQuiz.mode === 'lesson' && (
                  <p className="cvs-quiz-done-xp">+{quizResult.xp} XP · {quizResult.mistakes.length} {fr ? 'erreur(s) à revoir' : 'item(s) to review'}</p>
                )}
                <div className="cvs-quiz-done-actions">
                  {activeQuiz.mode === 'lesson' && activeQuiz.chapter ? (
                    <button
                      type="button"
                      className="lp-btn lp-btn-primary lp-btn-lg"
                      onClick={() => {
                        const resumeAt = Math.min(video.durationSec - 1, activeQuiz.chapter!.endSec + 0.15);
                        setActiveQuiz(null);
                        setQuizResult(null);
                        setSeekRequest((s) => ({
                          sec: resumeAt,
                          seq: (s?.seq ?? 0) + 1,
                          autoplay: true,
                        }));
                      }}
                    >
                      <PlayCircleFilled /> {fr ? 'Continuer la vidéo' : 'Continue Watching Video'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="lp-btn lp-btn-primary lp-btn-lg"
                      onClick={() => setActiveQuiz(null)}
                    >
                      {fr ? 'Retour au cours' : 'Back to Course'}
                    </button>
                  )}
                  <button
                    type="button"
                    className="lp-btn lp-btn-ghost lp-btn-lg"
                    onClick={() => {
                      setQuizResult(null);
                      setQuizRun((r) => r + 1);
                    }}
                  >
                    <RedoOutlined /> {fr ? 'Recommencer le quiz' : 'Retry Quiz'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </Overlay>
      )}
    </section>
  );
}
