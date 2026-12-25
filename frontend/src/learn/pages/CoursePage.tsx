// A course (/learn/<path>/<course>/), laid out like an online-course platform:
// a banner with the call to action, key facts, in-page tabs, what you will
// learn, the syllabus, the certificate and related courses.
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRightOutlined, AudioOutlined, CheckCircleFilled, CheckOutlined, ClockCircleOutlined, CommentOutlined, CrownFilled, CustomerServiceOutlined,
  DragOutlined, EditOutlined, FileTextOutlined, LockOutlined, PictureOutlined, PlayCircleFilled, ReadOutlined, RiseOutlined, SafetyCertificateOutlined, TagsOutlined, ThunderboltOutlined, TrophyOutlined,
} from '@ant-design/icons';
import { CATEGORIES, categoryPath, imageUrl } from '../categories';
import { absoluteMediaUrl } from '../mediaUrl';
import { courseAbout, coursePath, coursesOf } from '../catalog';
import { AUTOSTART, finalPath, hasAutostart, hubPath, lessonPath } from '../paths';
import { ladderState, useFinishedLessons, useProgress, useVideoRecord } from '../progress';
import { courseJsonLd } from '../schema';
import { courseSeo } from '../seoText';
import { Crumbs, LearnShell, TeacherCta, useMounted } from '../shell';
import { CourseRow } from '../components/CourseRow';
import { PathDialog } from '../components/PathDialog';
import { ROADMAP_COPY } from '../components/pathCopy';
import './course.css';
import { LEVELS, tx, type CourseMeta, type Lang, type Lesson, type StepKind } from '../types';
import { audienceOfCategory } from '../../promo/model';
import { UI } from '../ui';
import { useLessons } from '../useLessons';
import { CourseCover, LessonPreview } from '../workspace/CourseView';
import { workspaceCopy } from '../workspace/copy';
import AdaptiveTest from './AdaptiveTest';
import { Overlay, useScrollLock } from './LessonPage';
import { courseTier, lessonTier } from '../access';
import { hasLockedLessons } from '../content/registry';
import { AccessGate, TierBadge } from '../account/AccessGate';
import { openPremiumModal } from '../account/premiumModal';
import { LockActionPill, PremiumInfoWidget } from '../account/PremiumWidget';
import { useCourseUnlock } from '../account/useCourseUnlock';
import { CourseChoice } from '../video/CourseChoice';
import { formatVideoTime, getCourseVideo } from '../video/courseVideos';
import { CourseVideoStudio, type StudioHandle } from '../video/CourseVideoStudio';
import { VIDEO } from '../video/videoCopy';
import { stop as stopPreview } from '../audio';
import { quizStops, resumeAt } from '../video/videoFlow';
import { effectiveLevel, freeForAllCopy, isTierLocked, useAccount } from '../account/store';
import { LoginTrackReminder } from '../account/LoginTrackReminder';

export const KIND_ICON: Record<StepKind, React.ReactNode> = {
  concept: <ReadOutlined />, mcq: <CheckOutlined />, fill: <EditOutlined />, order: <DragOutlined />, match: <TagsOutlined />, categorize: <TagsOutlined />,
  dictation: <CustomerServiceOutlined />, speak: <AudioOutlined />, dialogue: <CommentOutlined />, flashcards: <FileTextOutlined />, conjugate: <EditOutlined />,
  hotspot: <PictureOutlined />, write: <EditOutlined />,
};

/** A levelled course: the six levels, what is validated, open or locked, and the adaptive test. */
function Ladder({ lang, course, lessons, onTest }: { lang: Lang; course: CourseMeta; lessons: Lesson[]; onTest: () => void }) {
  const ui = UI[lang];
  const t = ui.ladder;
  const account = useAccount();
  const p = useProgress();
  const mounted = useMounted();
  const st = mounted ? ladderState(p, course.id) : { unlocked: 0, passed: new Set<number>(), current: 0, tested: undefined };
  return (
    <div>
      <h2 id="lx-syllabus" className="lx-h2">{t.title}</h2>
      <p className="lx-ladder-sub">{t.sub}</p>
      <div className="lx-adapt-card">
        <span className="lx-adapt-ico" aria-hidden><RiseOutlined /></span>
        <div>
          <h3>{t.testTitle}</h3>
          <p>{st.tested ? t.testDone(st.tested) : t.testDesc}</p>
        </div>
        <button type="button" className={`lp-btn ${st.tested ? 'lp-btn-ghost' : 'lp-btn-primary'}`} onClick={onTest}>{st.tested ? t.testRetake : t.testStart}<ArrowRightOutlined /></button>
      </div>
      <ol className="lx-ladder">
        {LEVELS.map((lvl, i) => {
          const lesson = lessons.find(l => l.level === lvl);
          if (!lesson) return null;
          const rec = mounted ? p.lessons[lesson.id] : undefined;
          const passed = st.passed.has(i);
          const progLocked = i > st.unlocked;
          const lvlTier = lessonTier(course.id, lesson);
          const tierLocked = isTierLocked(account, lvlTier);
          const locked = progLocked || tierLocked;
          const current = i === st.current && !passed && !tierLocked;
          const state = passed ? 'is-done' : current ? 'is-current' : locked ? 'is-locked' : 'is-open';
          const href = lessonPath(course, lesson, lang);
          return (
            <li key={lvl} className={state}>
              <Link
                to={href}
                state={locked ? undefined : AUTOSTART}
                onClick={e => {
                  if (!tierLocked) return;
                  e.preventDefault();
                  openPremiumModal({ title: `${lvl} · ${tx(lesson.title, lang)}`, tier: lvlTier, kind: 'lesson', level: lvl, to: href });
                }}
                className="lx-ladder-row"
              >
                <span className="lx-ladder-lvl"><b>{lvl}</b><small>{ui.hub.levelNames[lvl]}</small></span>
                <div>
                  <p className="lx-ladder-status">
                    {passed ? <><CheckCircleFilled /> {t.validated}</> : tierLocked ? (
                      <><LockOutlined /> {lvlTier === 'premium' ? (lang === 'fr' ? 'Compte Premium requis' : 'Premium required') : (lang === 'fr' ? 'Compte gratuit requis' : 'Free account required')}</>
                    ) : current ? <>{t.current}</> : progLocked ? <><LockOutlined /> {t.locked}</> : t.open}
                    {rec && <span className="lx-best">{ui.lesson.best(Math.round(rec.best * 100))}</span>}
                  </p>
                  <h3>{tx(lesson.title, lang)}</h3>
                  <p>{progLocked && !tierLocked ? t.lockedHint(LEVELS[i - 1]) : tx(lesson.summary, lang)}</p>
                  <div className="lx-lesson-meta">
                    <span><ClockCircleOutlined /> {ui.minutes(lesson.minutes)}</span>
                    <span>{ui.steps(lesson.steps.length)}</span>
                  </div>
                </div>
                {tierLocked
                  ? <LockActionPill lang={lang} tier={lvlTier} compact />
                  : <span className="lx-round-arrow" aria-hidden>{locked ? <LockOutlined /> : <PlayCircleFilled />}</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The learning path was opened since the page loaded: closing it goes back. After a reload, going back would load the page again. */
let pathPushed = false;

export default function CoursePage({ lang, course }: { lang: Lang; course: CourseMeta }) {
  const ui = UI[lang];
  const c = ui.course;
  const cat = CATEGORIES.find(x => x.id === course.category)!;
  const loaded = useLessons(course.id);
  const lessons = loaded ?? [];
  // Locked lessons this account may open come from the server.
  useCourseUnlock(course.id, loaded);
  const account = useAccount();
  // While the courses are free for everyone, everything opens.
  const access = { ...account.access, level: effectiveLevel(account) };
  const openToAll = freeForAllCopy(account);
  const tier = openToAll ? 'visitor' : courseTier(course.id);
  const p = useProgress();
  const mounted = useMounted();
  const title = tx(course.title, lang);
  const member = mounted && account.user;
  const doneIds = mounted ? lessons.filter(l => p.lessons[l.id]).map(l => l.id) : [];
  const next = lessons.find(l => !doneIds.includes(l.id)) ?? lessons[0];
  const final = mounted ? p.finals[course.id] : undefined;
  const others = coursesOf(course.category).filter(x => x.id !== course.id);
  const courseVideo = getCourseVideo(course.id);
  const v = VIDEO[lang];
  const studio = useRef<StudioHandle | null>(null);
  const videoRecord = useVideoRecord(course.id);
  const finished = useFinishedLessons();
  // Arriving from « Start » on a course that has a video: the learner chooses how to learn.
  const [asked, setAsked] = useState(false);
  const [testing, setTesting] = useState(false);
  useScrollLock(testing);
  // "Take the adaptive test" links from a locked level land on #test.
  const location = useLocation();
  const [videoSelected, selectVideo] = useState(location.hash === '#video-lesson');
  useEffect(() => {
    if (location.hash === '#video-lesson') selectVideo(true);
  }, [location.hash]);
  // The learning path opens over this page, as a step of the history: the Back
  // button of a phone closes it, and coming back from one of its steps shows it again.
  const pathOpen = mounted && !!(location.state as { path?: boolean } | null)?.path;
  const pathLevel = course.ladder ? new URLSearchParams(location.search).get('pathLevel') : null;
  const pathLesson = pathLevel ? lessons.find(l => l.level === pathLevel) : undefined;
  // The video of a levelled course teaches some levels only: the others open as lessons.
  const canChoose = !!courseVideo && (!pathLesson || courseVideo.parts.some(x => x.lessonId === pathLesson.id));
  useEffect(() => { if (course.ladder && location.hash === '#test' && lessons.length) setTesting(true); }, [course.ladder, location.hash, lessons.length]);
  useEffect(() => { setAsked(false); }, [course.id]);
  // “Start” on a course card: go straight to the lesson to do now, or open Premium modal if locked.
  // A course with a video stays on this page, where the learner chooses the video or the lessons.
  const navigate = useNavigate();
  useEffect(() => {
    if ((!hasAutostart(location.state) && !pathLevel) || pathOpen || !mounted || !lessons.length) return;
    // Which way to go depends on the account: nothing opens (a page, or the Premium window) before it is known.
    if (account.status === 'unknown') return;
    const target = pathLevel ? pathLesson : course.ladder ? ladderNext : next;
    if (target) {
      const targetTier = lessonTier(course.id, target);
      if (isTierLocked(account, targetTier)) {
        navigate(location.pathname, { replace: true, state: null });
        openPremiumModal({ title, tier: targetTier, kind: 'course', level: pathLevel ?? course.level, to: coursePath(course, lang) + location.search });
        return;
      }
      if (canChoose) {
        // « Resume » comes back to the video itself.
        setAsked(location.hash !== '#video-lesson');
        if (hasAutostart(location.state)) navigate(location.pathname + location.search + location.hash, { replace: true, state: null });
        return;
      }
      navigate(lessonPath(course, target, lang), {
        replace: true,
        state: pathLevel ? { ...AUTOSTART, assignedLevel: target.level } : AUTOSTART,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state, mounted, lessons.length, pathLevel, account.status]);
  // Back to the video: from « Resume », or from a lesson opened as text.
  useEffect(() => {
    if (courseVideo && lessons.length && location.hash === '#video-lesson') document.getElementById('video-lesson')?.scrollIntoView({ block: 'start' });
  }, [courseVideo, location.hash, lessons.length]);
  const openPath = () => {
    studio.current?.pause();
    pathPushed = true;
    navigate(location.pathname + location.search + location.hash, { state: { path: true } });
  };
  // Going back takes a moment: a second Escape must not leave the course.
  const closing = useRef(false);
  useEffect(() => { closing.current = false; }, [pathOpen]);
  const closePath = () => {
    if (closing.current) return;
    closing.current = true;
    if (pathPushed) navigate(-1);
    else navigate(location.pathname + location.search + location.hash, { replace: true, state: null });
  };
  const st = course.ladder && mounted ? ladderState(p, course.id) : null;
  const ladderNext = course.ladder ? lessons.find(l => l.level === LEVELS[st?.current ?? 0]) : undefined;

  const fr = lang === 'fr';
  const about = courseAbout(course);
  const levelLabel = course.levels.length > 2
    ? `${ui.hub.levelNames[course.levels[0]]} → ${ui.hub.levelNames[course.levels[course.levels.length - 1]]}`
    : course.levels.map(l => ui.hub.levelNames[l]).join(' / ');
  const kindsAll = [...new Set(lessons.flatMap(l => l.steps.map(s => s.kind)))].filter(k => k !== 'concept');
  const started = course.ladder ? !!(st?.tested || st?.passed.size) : doneIds.length > 0;
  const startLesson = course.ladder ? ladderNext : next;
  const startTier = startLesson ? lessonTier(course.id, startLesson) : courseTier(course.id);
  const startLocked = isTierLocked(account, startTier);
  const finalLocked = isTierLocked(account, 'premium');
  const openCourseModal = () => openPremiumModal({
    title,
    tier: startLocked ? startTier : courseTier(course.id),
    kind: 'course',
    level: course.level,
    to: coursePath(course, lang),
  });

  // In-page tabs: the section under the tabs is highlighted as you scroll.
  const tabs: [string, string][] = [
    ...(courseVideo ? [['video-lesson', v.tab] as [string, string]] : []),
    ['about', fr ? 'À propos' : 'About'],
    ['outcomes', fr ? 'Objectifs' : 'Outcomes'],
    ['syllabus', course.ladder ? (fr ? 'Niveaux' : 'Levels') : (fr ? 'Programme' : 'Syllabus')],
    ...(course.ladder ? [] : [['certificate', fr ? 'Certificat' : 'Certificate'] as [string, string]]),
    ...(others.length ? [['related', fr ? 'Cours similaires' : 'Related courses'] as [string, string]] : []),
  ];
  const [tab, setTab] = useState('about');
  const tabIds = tabs.map(t => t[0]).join(',');
  useEffect(() => {
    const ids = tabIds.split(',');
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let cur = ids[0];
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < 190) cur = id;
        }
        setTab(cur);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [tabIds]);
  const goTo = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const showVideo = () => {
    stopPreview();
    selectVideo(true);
  };
  const openCourseVideo = () => {
    if (member) showVideo();
    requestAnimationFrame(() => document.getElementById('video-lesson')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    studio.current?.start();
  };
  const resumeSec = courseVideo && mounted ? resumeAt(courseVideo, videoRecord?.sec) : 0;
  const watchLabel = resumeSec ? v.watchResume(formatVideoTime(resumeSec)) : mounted && videoRecord?.done ? v.watchAgain : v.watchStart;
  const readLesson = pathLesson ?? startLesson;
  const readDone = mounted && lessons.length > 0 && lessons.every(l => finished[l.id]);
  const readNumber = readLesson ? lessons.indexOf(readLesson) + 1 : 1;
  const readLabel = course.ladder && readLesson?.level ? v.readStartLevel(readLesson.level)
    : readDone ? v.readAgain : started ? v.readResume(readNumber) : v.readStart;
  const readState = pathLesson ? { ...AUTOSTART, assignedLevel: pathLesson.level } : AUTOSTART;
  /** The video or the lessons: shown once the course is open to this account. */
  const choosing = !!courseVideo && canChoose && !startLocked && !!readLesson;

  // A signed-in learner is told about access only when their plan does not open the course.
  const priceNote = member && !isTierLocked(account, tier) ? null : (
    <span className="cp-cta-note">{tier === 'visitor'
      ? <><CheckCircleFilled aria-hidden /> {fr ? 'Gratuit · Sans inscription' : 'Free · No sign-up'}</>
      : <TierBadge lang={lang} tier={tier} level={access.level} />}</span>
  );
  /** The main call to action, the same in the banner and the side card. */
  const cta = (variant: 'light' | 'primary', size = ' lp-btn-lg') => {
    if (startLocked) {
      return (
        <button type="button" onClick={openCourseModal} className={`lp-btn lp-btn-${variant}${size}`}>
          {startTier === 'premium' ? <CrownFilled style={{ color: '#b7791f' }} /> : <LockOutlined />}
          {startTier === 'premium'
            ? (fr ? 'Débloquer avec Premium' : 'Unlock with Premium')
            : (fr ? 'Créer un compte gratuit' : 'Free account to start')}
          <ArrowRightOutlined />
        </button>
      );
    }
    return course.ladder ? (
      <>
        {!st?.tested && !st?.passed.size && <button type="button" className={`lp-btn lp-btn-${variant}${size}`} onClick={() => setTesting(true)}>{ui.ladder.testStart}<ArrowRightOutlined /></button>}
        {ladderNext && (
          <Link to={lessonPath(course, ladderNext, lang)} state={AUTOSTART} className={`lp-btn${size} ${!st?.tested && !st?.passed.size ? 'lp-btn-ghost cp-btn-ghost' : `lp-btn-${variant}`}`}>
            {st?.tested || st?.passed.size ? ui.ladder.continueAt(ladderNext.level!) : ui.ladder.startAt('A1')}<ArrowRightOutlined />
          </Link>
        )}
      </>
    ) : next ? (
      <Link to={lessonPath(course, next, lang)} state={AUTOSTART} className={`lp-btn lp-btn-${variant}${size}`}>
        <PlayCircleFilled /> {doneIds.length === 0 ? c.startCourse : doneIds.length === lessons.length ? c.restart : c.continueCourse}
      </Link>
    ) : null;
  };

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: coursePath(course, 'en'), fr: coursePath(course, 'fr') }}
      seo={{ ...courseSeo(course, lang), path: coursePath(course, lang), jsonLd: courseJsonLd(course, lessons, lang), image: absoluteMediaUrl(imageUrl(course.image)) }}
    >
      {member ? <CourseCover key={member.id + course.id} course={course} lang={lang} userId={member.id} onPath={openPath} /> : <>
      {/* ── Banner ── */}
      <section className="cp-hero" aria-labelledby="lx-course-title">
        <div className="cp-hero-bg" aria-hidden><img src={imageUrl(course.image, 640)} alt="" width="640" height="360" /></div>
        <div className="lp-wrap cp-hero-grid">
          <div className="cp-hero-copy">
            <Crumbs lang={lang} items={[[ui.learnHome, hubPath(lang)], [tx(cat.name, lang), categoryPath(cat, lang)], [title]]} />
            <p className="cp-provider">
              <span className="cp-provider-brand"><span className="crs-logo" aria-hidden>LF</span>Learn French with Natives</span>
              <span className="cp-provider-dot" aria-hidden>·</span>
              <Link to={categoryPath(cat, lang)} className="cp-provider-cat">{tx(cat.name, lang)}</Link>
            </p>
            <h1 id="lx-course-title">{title}</h1>
            <p className="cp-sub">{tx(course.subtitle, lang)}</p>
            <p className="cp-teacher">
              <img src={imageUrl('teacher', 640)} alt="" width="640" height="360" loading="lazy" decoding="async" />
              <span>{fr ? 'Créé par l’équipe pédagogique de Learn French with Natives' : 'Created by the Learn French with Natives teaching team'}</span>
            </p>
            {choosing && readLesson ? (
              <CourseChoice
                lang={lang}
                asked={asked}
                watch={{ info: v.watchInfo(formatVideoTime(courseVideo.durationSec), quizStops(courseVideo).length), label: watchLabel, onClick: openCourseVideo }}
                read={{
                  info: course.ladder && readLesson.level ? v.readInfoLevel(readLesson.level) : v.readInfo(course.lessonCount, course.minutes),
                  label: readLabel,
                  to: lessonPath(course, readLesson, lang),
                  state: readState,
                }}
              >
                {course.ladder && !pathLesson && !st?.tested && <button type="button" onClick={() => setTesting(true)}>{ui.ladder.testStart}</button>}
                {priceNote}
              </CourseChoice>
            ) : (
              <div className="cp-ctas">
                {cta('light')}
                {priceNote}
              </div>
            )}
            {mounted && !course.ladder && doneIds.length > 0 && (
              <div className="cp-progress">
                <span>{c.yourProgress}</span>
                <i><b style={{ transform: `scaleX(${doneIds.length / lessons.length})` }} /></i>
                <strong>{doneIds.length}/{lessons.length}</strong>
              </div>
            )}
          </div>
          <div className={`cp-hero-media${cat.poster ? ' is-poster' : ''}`}>
            {startLesson && startLocked ? (
              <button type="button" onClick={openCourseModal} className="cp-preview ax-locked-card" style={{ border: 0, width: '100%', padding: 0, textAlign: 'left', cursor: 'pointer' }} aria-label={fr ? `Débloquer : ${title}` : `Unlock: ${title}`}>
                <img src={imageUrl(course.image)} alt="" width="1200" height="675" fetchPriority="high" />
                <span className="cp-play" aria-hidden>{startTier === 'premium' ? <CrownFilled style={{ color: '#b7791f' }} /> : <LockOutlined />}</span>
                <span className="cp-preview-label">
                  {startTier === 'premium' ? (fr ? 'Compte Premium requis' : 'Premium account required') : (fr ? 'Compte gratuit requis' : 'Free account required')}
                </span>
              </button>
            ) : courseVideo ? (
              <button type="button" onClick={openCourseVideo} className="cp-preview cp-preview-btn" aria-label={`${v.watchTitle}: ${watchLabel}`}>
                <img src={imageUrl(course.image)} alt="" width="1200" height="675" fetchPriority="high" />
                <span className="cp-play" aria-hidden><PlayCircleFilled /></span>
                <span className="cp-preview-label">{resumeSec ? watchLabel : `${watchLabel} · ${formatVideoTime(courseVideo.durationSec)}`}</span>
              </button>
            ) : startLesson ? (
              <Link to={lessonPath(course, startLesson, lang)} state={AUTOSTART} className="cp-preview" aria-label={fr ? `Commencer : ${title}` : `Start: ${title}`}>
                <img src={imageUrl(course.image)} alt="" width="1200" height="675" fetchPriority="high" />
                <span className="cp-play" aria-hidden><PlayCircleFilled /></span>
                <span className="cp-preview-label">{started ? (fr ? 'Reprendre où vous en étiez' : 'Resume where you left off') : (fr ? 'Commencer la première leçon' : 'Start the first lesson')}</span>
              </Link>
            ) : (
              <span className="cp-preview"><img src={imageUrl(course.image)} alt="" width="1200" height="675" fetchPriority="high" /></span>
            )}
          </div>
        </div>
      </section>

      {/* ── Key facts ── */}
      <div className="lp-wrap">
        <ul className="cp-strip">
          <li><span className="cp-strip-ico" aria-hidden><ReadOutlined /></span><div><strong>{course.ladder ? (fr ? '6 niveaux, A1 → C2' : '6 levels, A1 → C2') : ui.lessons(course.lessonCount)}</strong><small>{ui.minutes(course.minutes)} {fr ? 'au total' : 'in total'}</small></div></li>
          <li><span className="cp-strip-ico" aria-hidden><RiseOutlined /></span><div><strong>{course.level} · {levelLabel}</strong><small>{fr ? 'Niveau du CECRL' : 'CEFR level'}</small></div></li>
          <li><span className="cp-strip-ico" aria-hidden><ClockCircleOutlined /></span><div><strong>{fr ? 'À votre rythme' : 'Flexible schedule'}</strong><small>{fr ? 'Pause et reprise à tout moment' : 'Pause and resume at any time'}</small></div></li>
          <li><span className="cp-strip-ico" aria-hidden>{course.ladder ? <ThunderboltOutlined /> : <SafetyCertificateOutlined />}</span><div><strong>{course.ladder ? (fr ? 'Test adaptatif' : 'Adaptive test') : c.final}</strong><small>{course.ladder ? (fr ? 'Commencez à votre vrai niveau' : 'Start at your real level') : (fr ? 'Vérifiez vos acquis' : 'Check what you learned')}</small></div></li>
        </ul>
      </div>

      {/* ── In-page tabs ── */}
      <nav className="cp-tabs" aria-label={fr ? 'Sections du cours' : 'Course sections'}>
        <div className="lp-wrap">
          {tabs.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={tab === id ? 'is-on' : undefined} aria-current={tab === id ? 'true' : undefined} onClick={e => goTo(e, id)}>{label}</a>
          ))}
        </div>
      </nav>

      </>}
      {member && courseVideo && <div className="lp-wrap ws-modes">
        <button aria-pressed={!videoSelected} onClick={() => { studio.current?.pause(); selectVideo(false); }}>
          <ReadOutlined /> {workspaceCopy(lang).lessons}
        </button>
        <button aria-pressed={videoSelected} onClick={showVideo}>
          <PlayCircleFilled /> {v.watchTitle} · {formatVideoTime(courseVideo.durationSec)}
        </button>
      </div>}
      <section className="cp-body">
        {courseVideo && (
          <div className="lp-wrap" hidden={!!member && !videoSelected}>
            <CourseVideoStudio
              key={course.id}
              ref={studio}
              lang={lang}
              course={course}
              lessons={lessons}
              video={courseVideo}
              pathLessonId={pathLesson?.id}
              onPath={openPath}
              locked={startLocked ? { tier: startTier, onUnlock: openCourseModal } : undefined}
            />
          </div>
        )}
        <div className="lp-wrap cp-layout" hidden={!!member && !!courseVideo && videoSelected}>
          <div className="cp-main">
            <section id="about" className="cp-block" aria-labelledby="cp-about-title">
              <h2 id="cp-about-title">{fr ? 'À propos de ce cours' : 'About this course'}</h2>
              <p className="cp-desc">{tx(about.description, lang)}</p>
              <div className="cp-learn" id="outcomes">
                <h3>{c.outcomes}</h3>
                <ul>{about.outcomes.map((o, i) => <li key={i}><CheckOutlined aria-hidden />{tx(o, lang)}</li>)}</ul>
              </div>
              {kindsAll.length > 0 && (
                <div className="cp-skills">
                  <h3>{fr ? 'Activités au programme' : 'What you will practise'}</h3>
                  <ul>{kindsAll.map(k => <li key={k}>{KIND_ICON[k]}{ui.kinds[k]}</li>)}</ul>
                </div>
              )}
              {(startLocked || lessons.some(l => isTierLocked(account, lessonTier(course.id, l)))) && (
                <PremiumInfoWidget lang={lang} variant="card" tier={startLocked ? startTier : 'premium'} title={title} />
              )}
              <LoginTrackReminder lang={lang} context="course" variant="inline" />
            </section>

            <section id="syllabus" className="cp-block" aria-labelledby="lx-syllabus">
              {member && !course.ladder && <div className="ws-lesson-progress">
                <div className="ws-heading"><h2 id="lx-syllabus">{workspaceCopy(lang).lessons}</h2><b>{doneIds.length} / {course.lessonCount}</b></div>
                <progress value={doneIds.length} max={course.lessonCount} aria-label={c.yourProgress} />
              </div>}
              {course.ladder ? <Ladder lang={lang} course={course} lessons={lessons} onTest={() => setTesting(true)} /> : (
                <>
                  {!member && <h2 id="lx-syllabus">{fr ? `Programme · ${lessons.length} leçons` : `Syllabus · ${lessons.length} lessons`}</h2>}
                  <p className="cp-block-sub">{course.guidedLessons
                    ? fr
                      ? `Pour le parcours ${course.level}, commencez par ${course.guidedLessons.count === 1 ? 'la leçon 1' : `les leçons 1 à ${course.guidedLessons.count}`}. Les leçons suivantes restent accessibles pour approfondir.`
                      : `For the ${course.level} path, start with ${course.guidedLessons.count === 1 ? 'lesson 1' : `lessons 1–${course.guidedLessons.count}`}. Open the later lessons whenever you’re ready to go further.`
                    : course.category === 'verbs'
                      ? fr ? 'Repérez les groupes dans des phrases, puis vérifiez vos réponses dans les exercices.' : 'Spot verb groups in sentences, then check your understanding with exercises.'
                      : fr ? 'Chaque leçon alterne explications, audio natif et exercices corrigés. Suivez-les dans l’ordre ou choisissez librement.' : 'Each lesson mixes explanations, native audio and corrected exercises. Take them in order or pick freely.'}</p>
                  <ol className="cp-syllabus">
                    {lessons.map((l, i) => {
                      const rec = mounted ? p.lessons[l.id] : undefined;
                      const kinds = [...new Set(l.steps.map(s => s.kind))].filter(k => k !== 'concept');
                      const isNext = mounted && !rec && next?.id === l.id && (member || doneIds.length > 0);
                      const lTier = lessonTier(course.id, l);
                      const lLocked = isTierLocked(account, lTier);
                      const lHref = lessonPath(course, l, lang);
                      return (
                        <li key={l.id} className={`${rec ? 'is-done' : ''}${isNext && !lLocked ? ' is-next' : ''}${lLocked ? ' ax-locked-card' : ''}`}>
                          <Link
                            to={lHref}
                            state={lLocked ? undefined : AUTOSTART}
                            onClick={e => {
                              if (!lLocked) return;
                              e.preventDefault();
                              openPremiumModal({ title: tx(l.title, lang), tier: lTier, kind: 'lesson', level: course.level, to: lHref });
                            }}
                            className="cp-lesson"
                          >
                            <span className="cp-lesson-n" aria-hidden>{rec ? <CheckCircleFilled /> : lLocked ? <LockOutlined /> : i + 1}</span>
                            <div className="cp-lesson-body">
                              <p className="cp-lesson-k">
                                <b>{fr ? `Leçon ${i + 1}` : `Lesson ${i + 1}`}</b>
                                <span><ClockCircleOutlined aria-hidden /> {ui.minutes(l.minutes)}</span>
                                <span>{ui.steps(l.steps.length)}</span>
                                {lLocked && !member && <TierBadge lang={lang} tier={lTier} level={access.level} />}
                                {rec && <span className="lx-best">{ui.lesson.best(Math.round(rec.best * 100))}</span>}
                              </p>
                              <h3>{tx(l.title, lang)}</h3>
                              <p className="cp-lesson-sum">{tx(l.summary, lang)}</p>
                              <ul className="cp-lesson-kinds" aria-label={c.activityTypes}>
                                {kinds.slice(0, 6).map(k => <li key={k}>{KIND_ICON[k]}{ui.kinds[k]}</li>)}
                              </ul>
                            </div>
                            {lLocked
                              ? <LockActionPill lang={lang} tier={lTier} compact />
                              : <span className="cp-lesson-go">{rec ? (fr ? 'Revoir' : 'Review') : (fr ? 'Commencer' : 'Start')}<PlayCircleFilled aria-hidden /></span>}
                          </Link>
                        </li>
                      );
                    })}
                    <li className={`is-final${final?.passed ? ' is-done' : ''}${finalLocked ? ' ax-locked-card' : ''}`}>
                      <Link
                        to={finalPath(course, lang)}
                        onClick={e => {
                          if (!finalLocked) return;
                          e.preventDefault();
                          openPremiumModal({ title: c.final, tier: 'premium', kind: 'course', level: course.level, to: finalPath(course, lang) });
                        }}
                        className="cp-lesson"
                      >
                        <span className="cp-lesson-n" aria-hidden>{finalLocked ? <LockOutlined /> : <TrophyOutlined />}</span>
                        <div className="cp-lesson-body">
                          <p className="cp-lesson-k"><b>{fr ? 'Évaluation' : 'Assessment'}</b><span>{fr ? '10\u00a0questions' : '10 questions'}</span></p>
                          <h3>{c.final}</h3>
                          <p className="cp-lesson-sum">{c.finalDesc}</p>
                        </div>
                        {finalLocked
                          ? <LockActionPill lang={lang} tier="premium" compact />
                          : <span className="cp-lesson-go">{final?.passed ? `${Math.round(final.best * 100)}%` : c.finalStart}<ArrowRightOutlined aria-hidden /></span>}
                      </Link>
                    </li>
                  </ol>
                </>
              )}
            </section>

            {!course.ladder && (
              <section id="certificate" className="cp-block" aria-labelledby="cp-cert-title">
                <div className="cp-cert-copy">
                  <p className="lp-eyebrow">{c.certificate}</p>
                  <h2 id="cp-cert-title">{fr ? 'Certificat de fin de parcours' : 'Learning path certificate'}</h2>
                  <p>{fr ? 'Terminez un parcours guidé et réussissez son évaluation finale pour obtenir un certificat vérifiable.' : 'Complete a guided study path and pass its final assessment to earn a verifiable certificate.'}</p>
                  <button type="button" className="lp-btn lp-btn-ghost" aria-haspopup="dialog" onClick={openPath}>
                    {ROADMAP_COPY[lang].open} <ArrowRightOutlined />
                  </button>
                </div>
              </section>
            )}
          </div>

          <aside className="cp-aside">
            <div className="cp-aside-card">
              {member && readLesson && !startLocked && !isTierLocked(account, lessonTier(course.id, readLesson))
                ? <LessonPreview lesson={readLesson} lang={lang} complete={readDone} />
                : <p className="cp-aside-price">{tier === 'visitor' ? <><b>{ui.free}</b><span>{c.priceValue}</span></>
                : tier === 'free' ? <><b>{ui.free}</b><span>{fr ? 'Avec un compte gratuit' : 'With a free account'}</span></>
                : <><b>Premium</b><span>{fr ? 'Inclus dans Premium' : 'Included in Premium'}</span></>}</p>}
              <div className="cp-aside-cta">
                {choosing && readLesson ? (
                  <>
                    <button type="button" className={member ? 'lp-btn lp-btn-ghost' : 'lp-btn lp-btn-primary'} onClick={openCourseVideo}><PlayCircleFilled /> {watchLabel}</button>
                    <Link to={lessonPath(course, readLesson, lang)} state={readState} className={member ? 'lp-btn lp-btn-primary' : 'lp-btn lp-btn-ghost'}>{readLabel} <ArrowRightOutlined /></Link>
                    {member && course.ladder && !pathLesson && !st?.tested && <button type="button" className="lp-btn lp-btn-ghost" onClick={() => setTesting(true)}>{ui.ladder.testStart}</button>}
                  </>
                ) : cta('primary', '')}
              </div>
              <dl>
                <div><dt>{c.level}</dt><dd>{course.level} · {levelLabel}</dd></div>
                <div><dt>{c.duration}</dt><dd>{ui.lessons(course.lessonCount)} · {ui.minutes(course.minutes)}</dd></div>
                <div><dt>{c.format}</dt><dd>{c.formatValue}</dd></div>
              </dl>
              <p className="cp-aside-k">{c.includes}</p>
              <ul>{(course.ladder ? c.includeItemsLadder : c.includeItems).map(x => (openToAll ? x.replace(/ \(Premium\)$/, '') : x)).map(x => <li key={x}><CheckOutlined aria-hidden />{x}</li>)}</ul>
            </div>
            {!member && <TeacherCta lang={lang} offer={course.offer} audience={audienceOfCategory(course.category, course.id)} compact />}
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section id="related" className="cp-related" aria-label={c.otherCourses}>
          <div className="lp-wrap">
            <CourseRow
              lang={lang}
              headingLevel={2}
              title={c.otherCourses}
              sub={tx(cat.tagline, lang)}
              courses={others}
              action={<Link to={categoryPath(cat, lang)} className="ah-row-all">{fr ? 'Tout voir' : 'View all'} <ArrowRightOutlined /></Link>}
            />
          </div>
        </section>
      )}
      {testing && (
        <Overlay>
          {hasLockedLessons(lessons) ? (
            <div className="lx-end-wrap">
              <button type="button" className="lx-end-close" onClick={() => setTesting(false)} aria-label={ui.lesson.backToCourse}>×</button>
              <AccessGate lang={lang} tier={tier === 'visitor' ? 'free' : tier} />
            </div>
          ) : <AdaptiveTest lang={lang} course={course} lessons={lessons} onClose={() => setTesting(false)} />}
        </Overlay>
      )}
      {pathOpen && <PathDialog lang={lang} course={course} onClose={closePath} />}
    </LearnShell>
  );
}
