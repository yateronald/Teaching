// A lesson (/learn/<path>/<course>/<lesson>/). The page itself (introduction,
// objectives, summary, vocabulary) is pre-rendered for search engines and
// revision; the interactive player opens over it.
import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { ArrowLeftOutlined, ArrowRightOutlined, CheckCircleFilled, CheckOutlined, ClockCircleOutlined, LoadingOutlined, LockOutlined, PlayCircleFilled, RiseOutlined } from '@ant-design/icons';
import MissingPage from './MissingPage';
import { CATEGORIES, categoryPath, imageUrl } from '../categories';
import { absoluteMediaUrl } from '../mediaUrl';
import { coursePath } from '../catalog';
import { finalPath, hasAutostart, hubPath, lessonPath } from '../paths';
import { saveLessonResult } from '../lessonResult';
import { ladderState, PASS_MARK, REVIEW_MARK, useProgress, type BadgeId } from '../progress';
import { lessonJsonLd } from '../schema';
import { courseSeo, lessonSeo } from '../seoText';
import { Crumbs, KEEP_FRENCH, LearnShell, LevelChip, TeacherCta, useDemo, useMounted } from '../shell';
import { sourceOf } from '../../locale/core';
import { gloss, LEVELS, tx, txSource, type CourseMeta, type Lang, type Lesson } from '../types';
import { audienceOfCategory } from '../../promo/model';
import { UI } from '../ui';
import { useLessons } from '../useLessons';
import { AudioButton, Rich } from '../player/common';
import Player, { type PlayerOutcome } from '../player/Player';
import EndScreen from '../player/EndScreen';
import { KIND_ICON } from './CoursePage';
import { trackLearning } from '../../utils/siteAnalytics';
import { canOpen, lessonTier, type Tier } from '../access';
import { stop as stopAudio } from '../audio';
import { AccessGate } from '../account/AccessGate';
import { useCourseUnlock } from '../account/useCourseUnlock';
import { ACCOUNT_COPY } from '../account/copy';
import { effectiveLevel, isTierLocked, useAccount } from '../account/store';
import { lastLesson } from '../workspace/lastLesson';
import { LessonView } from '../workspace/LessonView';
import { LoginTrackReminder } from '../account/LoginTrackReminder';
import { LessonEndNote, SaveWordButton } from '../habits/LessonBits';

/** Locks the page behind the player. */
export function useScrollLock(on: boolean) {
  useEffect(() => {
    if (!on) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [on]);
}

export function Overlay({ children }: { children: React.ReactNode }) {
  return createPortal(<div className={`lp lx lx-overlay ${KEEP_FRENCH.className}`} translate={KEEP_FRENCH.translate}>{children}</div>, document.body);
}

function LessonBody({ lang, course, lesson, lessons, unlock }: { lang: Lang; course: CourseMeta; lesson: Lesson; lessons: Lesson[]; unlock: ReturnType<typeof useCourseUnlock> }) {
  const ui = UI[lang];
  const ac = ACCOUNT_COPY[lang];
  const account = useAccount();
  // While the courses are free for everyone, everything opens.
  const access = { ...account.access, level: effectiveLevel(account) };
  const tier = lessonTier(course.id, lesson);
  // Enforce BOTH outline lock and live account/mode lock (kicks open players right away).
  const gated: Tier | undefined = lesson.locked ?? (isTierLocked(account, tier) ? tier : undefined);
  const opening = !!lesson.locked && canOpen(access.level, lesson.locked) && unlock.loading;
  const l = ui.lesson;
  const { openDemo } = useDemo();
  const p = useProgress();
  const mounted = useMounted();
  const location = useLocation();
  const [phase, setPhase] = useState<'intro' | 'play' | 'end'>('intro');
  const [run, setRun] = useState(0);
  const [outcome, setOutcome] = useState<PlayerOutcome | null>(null);
  const [badges, setBadges] = useState<BadgeId[]>([]);
  const [habitNote, setHabitNote] = useState({ words: 0, mistakes: 0 });
  const [force, setForce] = useState(false);
  useScrollLock(phase !== 'intro');
  // A new lesson (next lesson link) starts on its introduction.
  useEffect(() => { setPhase('intro'); setOutcome(null); setForce(false); }, [lesson.id]);
  // If Premium mode or revocation lands mid-lesson, silence audio and exit player at once.
  useEffect(() => {
    if (gated && phase !== 'intro') {
      stopAudio();
      setPhase('intro');
    }
  }, [gated, phase]);

  const idx = lessons.findIndex(x => x.id === lesson.id);
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];
  const cat = CATEGORIES.find(c => c.id === course.category)!;
  const title = tx(lesson.title, lang);
  const rec = mounted ? p.lessons[lesson.id] : undefined;
  const kinds = [...new Set(lesson.steps.map(s => s.kind))].filter(k => k !== 'concept');
  const writes = lesson.steps.some(s => s.kind === 'write');
  const speaks = lesson.steps.some(s => s.kind === 'speak');
  // Levelled course: where this level stands for the learner.
  const ladder = !!course.ladder && !!lesson.level;
  const lvlIdx = lesson.level ? LEVELS.indexOf(lesson.level) : -1;
  const assigned = ladder && location.state?.assignedLevel === lesson.level;
  const locked = ladder && mounted && lvlIdx > ladderState(p, course.id).unlocked && !force && !assigned;
  const afterHref = next ? lessonPath(course, next, lang) : ladder ? coursePath(course, lang) : finalPath(course, lang);

  const finish = useCallback((o: PlayerOutcome) => {
    if (account.user) lastLesson(account.user.id).finish(lesson.id);
    const r = saveLessonResult({
      course, lesson, lang, outcome: o,
      last: { path: afterHref, title: next ? tx(next.title, lang) : ladder ? tx(course.title, lang) : UI[lang].course.final, course: tx(course.title, lang) },
    });
    setHabitNote(account.user ? { words: r.words, mistakes: o.mistakes.length } : { words: 0, mistakes: 0 });
    setBadges(r.badges);
    setOutcome(o);
    setPhase('end');
  }, [lesson, next, course, lang, afterHref, ladder, account.user]);

  const start = () => {
    if (account.user) lastLesson(account.user.id).start(course.id, lesson.id);
    trackLearning({ kind: 'lesson', action: 'start', course: course.id, item: lesson.id, title: txSource(course.title, lang), itemTitle: sourceOf(title) });
    setRun(n => n + 1);
    setPhase('play');
  };

  // Arriving from “Start the course”, a lesson in the list or “Next lesson”:
  // the player opens at once. The state is cleared so a reload shows the page.
  const navigate = useNavigate();
  const autostart = hasAutostart(location.state);
  useEffect(() => {
    if (!autostart || !mounted || locked || gated) return;
    if (assigned) setForce(true);
    navigate(location.pathname, { replace: true, state: null });
    start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autostart, mounted, locked, gated, lesson.id, assigned]);

  const t = ui.ladder;
  const end = (() => {
    if (!ladder || !outcome) return { href: afterHref, label: next ? ui.end.next : ui.end.final, verdict: undefined };
    const lvl = LEVELS[lvlIdx];
    const nextLvl = next?.level;
    if (outcome.score >= PASS_MARK) return { href: afterHref, label: nextLvl ? t.goNext(nextLvl) : ui.end.toCourse, verdict: { tone: 'up' as const, text: t.passed(lvl, nextLvl) } };
    if (outcome.score >= REVIEW_MARK || !prev) return { href: prev ? lessonPath(course, prev, lang) : undefined, label: prev?.level ? t.goReview(prev.level) : undefined, verdict: { tone: 'almost' as const, text: t.almost(nextLvl ?? lvl) } };
    return { href: lessonPath(course, prev, lang), label: t.goReview(prev.level ?? ''), verdict: { tone: 'review' as const, text: t.review(prev.level ?? '') } };
  })();

  /** What stands in place of the start button while the lesson is not open to the learner. */
  const closed = gated ? (
      opening ? <p className="ax-opening" role="status"><LoadingOutlined /> {ac.opening}</p>
      : unlock.error && lesson.locked && canOpen(access.level, lesson.locked) ? (
        <div className="ax-gate"><p className="ax-gate-text">{ac.openFailed}</p><div><button type="button" className="lp-btn lp-btn-primary" onClick={unlock.retry}>{ac.tryAgain}</button></div></div>
      ) : <AccessGate lang={lang} tier={gated} />
    ) : locked ? (
      <div className="lx-locked">
        <p className="lx-locked-t"><LockOutlined /> {t.lockedTitle}</p>
        <p>{t.lockedText(LEVELS[lvlIdx - 1])}</p>
        <div className="lp-hero-ctas">
          <Link to={`${coursePath(course, lang)}#test`} className="lp-btn lp-btn-primary"><RiseOutlined />{t.testStart}</Link>
          <button type="button" className="lp-btn lp-btn-ghost" onClick={() => setForce(true)}>{t.tryAnyway}</button>
        </div>
      </div>
  ) : null;
  // A locked lesson keeps the points that would give an exercise away: some have no summary, or no words.
  const points = lesson.notes.points.length > 0 ? (
    <ul className="lx-notes-points">
      {lesson.notes.points.map((pt, i) => <li key={i}><span className="lx-n">{i + 1}</span><Rich text={tx(pt, lang)} /></li>)}
    </ul>
  ) : null;
  const vocab = lesson.notes.vocab ?? [];
  const words = vocab.length > 0 ? (
    <table className="lx-vocab">
      <tbody>
        {vocab.map(([fr, g]) => (
          <tr key={fr}>
            <td className="lx-vocab-fr">
              {/* The recordings of a locked lesson come with it: no button before. */}
              {mounted && !gated && <AudioButton text={fr} lang={lang} size="sm" />}<span lang="fr">{fr}</span>
              {mounted && !gated && (
                <SaveWordButton
                  lang={lang}
                  w={fr}
                  e={typeof g === 'string' ? g : g.en}
                  f={typeof g === 'string' ? undefined : g.fr}
                  s={lesson.id}
                  p={lessonPath(course, lesson, lang)}
                />
              )}
            </td>
            <td>{gloss(g, lang, fr) || (typeof g === 'string' ? g : g.en)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : null;
  const teacher = <TeacherCta lang={lang} offer={course.offer} audience={audienceOfCategory(course.category, course.id)} variant={writes ? 'writing' : speaks ? 'speaking' : 'general'} compact />;
  const place = ladder ? t.level(lesson.level!) : l.lessonOf(idx + 1, lessons.length);
  const note = !gated ? l.notesSub : points && words ? ac.outlineNote : points ? ac.outlineSummary : ac.outlineWords;
  /** The rest of the course: its other lessons, in their order. */
  const others = lessons.map((x, i) => ({ x, n: i + 1 })).filter(({ x }) => x.id !== lesson.id);

  return (
    <>
      {mounted && account.user ? (
        <LessonView
          lang={lang}
          course={course}
          lesson={lesson}
          prev={prev}
          next={next}
          place={place}
          start={closed ?? (
            <>
              <button type="button" className="ws-btn is-primary" onClick={start}><PlayCircleFilled aria-hidden />{rec ? l.restart : l.start}</button>
              {rec && next && !ladder && <Link to={lessonPath(course, next, lang)} className="ws-btn is-ghost">{l.nextLesson}<ArrowRightOutlined aria-hidden /></Link>}
              <p className="ws-lesson-facts">
                <span><ClockCircleOutlined aria-hidden /> {ui.minutes(lesson.minutes)} · {ui.steps(lesson.steps.length)}</span>
                {rec && <span className="is-best"><CheckCircleFilled aria-hidden /> {l.best(Math.round(rec.best * 100))}</span>}
              </p>
            </>
          )}
          summary={points ?? undefined}
          summaryNote={note}
          vocab={words ?? undefined}
          teacher={teacher}
        />
      ) : <>
      <section className="lx-lesson-hero" aria-labelledby="lx-lesson-title">
        <div className="lp-wrap lx-lesson-grid">
          <div>
            <Crumbs lang={lang} items={[[ui.learnHome, hubPath(lang)], [tx(cat.name, lang), categoryPath(cat, lang)], [tx(course.title, lang), coursePath(course, lang)], [title]]} />
            <p className="lx-lesson-k"><LevelChip level={lesson.level ?? course.level} size="sm" /> {place} · {tx(course.title, lang)}</p>
            <h1 id="lx-lesson-title">{title}</h1>
            <p className="lx-hero-sub">{tx(lesson.summary, lang)}</p>
            {closed ?? (
            <div className="lx-lesson-start">
              <button type="button" className="lp-btn lp-btn-primary lp-btn-lg lx-start-btn" onClick={start}>
                <PlayCircleFilled />{rec ? l.restart : l.start}
              </button>
              <span><ClockCircleOutlined /> {ui.minutes(lesson.minutes)} · {ui.steps(lesson.steps.length)}</span>
              {rec && <span className="lx-best"><CheckCircleFilled /> {l.best(Math.round(rec.best * 100))}</span>}
            </div>
            )}
            {!gated && <LoginTrackReminder lang={lang} context="lesson" variant="inline" />}
            <noscript><p className="lx-note">{l.noJs}</p></noscript>
          </div>
          <div className="lx-objectives">
            <p className="lx-objectives-k">{l.objectives}</p>
            <ul>{lesson.objectives.map((o, i) => <li key={i}><CheckOutlined aria-hidden />{tx(o, lang)}</li>)}</ul>
            <div className="lx-kinds is-lg">{kinds.map(k => <span key={k}>{KIND_ICON[k]}{ui.kinds[k]}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="lp-section lx-notes-sec" aria-labelledby={points || words ? 'lx-notes' : 'lx-others'}>
        <div className="lp-wrap lx-cat-layout">
          <article className="lx-notes">
            {(points || words) && (
              <>
                <h2 id="lx-notes" className="lx-h2">{points ? l.notes : l.vocab}</h2>
                <p className="lx-notes-sub">{note}</p>
              </>
            )}
            {points}
            {points && words && <h3 className="lx-h3">{l.vocab}</h3>}
            {words}
            {others.length > 0 && (
              <>
                <h2 id="lx-others" className="lx-h2 ax-others-title">{ac.courseLessons(others.length)}</h2>
                <ol className="lx-syllabus">
                  {others.map(({ x, n }) => (
                    <li key={x.id}>
                      <Link to={lessonPath(course, x, lang)} className="lx-lesson-row">
                        <span className="lx-lesson-n" aria-hidden>{ladder && x.level ? x.level : n}</span>
                        <div>
                          <h3>{tx(x.title, lang)}</h3>
                          <p>{tx(x.summary, lang)}</p>
                          <div className="lx-lesson-meta"><span><ClockCircleOutlined aria-hidden /> {ui.minutes(x.minutes)}</span><span>{ui.steps(x.steps.length)}</span></div>
                        </div>
                        <span className="lx-round-arrow" aria-hidden><ArrowRightOutlined /></span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </>
            )}
            <nav className="lx-lesson-nav" aria-label={tx(course.title, lang)}>
              {prev ? <Link to={lessonPath(course, prev, lang)}><ArrowLeftOutlined /><span><small>{l.previous}</small>{tx(prev.title, lang)}</span></Link> : <Link to={coursePath(course, lang)}><ArrowLeftOutlined /><span><small>{l.backToCourse}</small>{tx(course.title, lang)}</span></Link>}
              {next ? <Link to={lessonPath(course, next, lang)} className="is-next"><span><small>{l.nextLesson}</small>{tx(next.title, lang)}</span><ArrowRightOutlined /></Link>
                : ladder ? <Link to={coursePath(course, lang)} className="is-next"><span><small>{l.backToCourse}</small>{tx(course.title, lang)}</span><ArrowRightOutlined /></Link>
                : <Link to={finalPath(course, lang)} className="is-next"><span><small>{UI[lang].course.final}</small>{UI[lang].course.finalStart}</span><ArrowRightOutlined /></Link>}
            </nav>
          </article>
          <aside className="lx-side">
            <figure className="lx-side-img"><img src={imageUrl(course.image, 640)} alt="" loading="lazy" width="640" height="360" /></figure>
            {teacher}
          </aside>
        </div>
      </section>
      </>}

      {phase === 'play' && (
        <Overlay>
          <Player
            lesson
            key={run}
            steps={lesson.steps}
            lang={lang}
            seed={`${lesson.id}-${run}`}
            title={title}
            onExit={() => setPhase('intro')}
            onFinish={finish}
            onDemo={() => { setPhase('intro'); openDemo(); }}
            menu={{
              title: tx(course.title, lang),
              items: lessons.map((x, i) => ({
                id: x.id,
                label: tx(x.title, lang),
                sub: ladder && x.level ? t.level(x.level) : l.lessonOf(i + 1, lessons.length),
                href: lessonPath(course, x, lang),
                current: x.id === lesson.id,
                done: mounted && !!p.lessons[x.id],
                locked: !!x.locked || (ladder && mounted && i > ladderState(p, course.id).unlocked),
              })),
            }}
          />
        </Overlay>
      )}
      {phase === 'end' && outcome && (
        <Overlay>
          <div className="lx-end-wrap">
            <button type="button" className="lx-end-close" onClick={() => setPhase('intro')} aria-label={l.backToCourse}>×</button>
            <LessonEndNote lang={lang} words={habitNote.words} mistakes={habitNote.mistakes} />
            <EndScreen
              lang={lang}
              outcome={outcome}
              badges={badges}
              nextHref={end.href}
              nextLabel={end.label}
              verdict={end.verdict}
              courseHref={coursePath(course, lang)}
              onRetry={start}
              offer={course.offer}
              ctaVariant={writes ? 'writing' : speaks ? 'speaking' : 'general'}
              audience={audienceOfCategory(course.category, course.id)}
            />
          </div>
        </Overlay>
      )}
    </>
  );
}

export default function LessonPage({ lang, course, lessonSlug }: { lang: Lang; course: CourseMeta; lessonSlug: string }) {
  const lessons = useLessons(course.id);
  // Locked lessons the account may open come from the server (they replace the outlines).
  const unlock = useCourseUnlock(course.id, lessons);
  const lesson = lessons?.find(l => l.slug[lang] === lessonSlug);
  if (lessons && !lesson) return <MissingPage lang={lang} />;
  const alternates = lesson ? { en: lessonPath(course, lesson, 'en'), fr: lessonPath(course, lesson, 'fr') } : { en: coursePath(course, 'en'), fr: coursePath(course, 'fr') };
  return (
    <LearnShell
      lang={lang}
      alternates={alternates}
      seo={lesson && lessons
        ? { ...lessonSeo(course, lesson, lessons, lang), path: lessonPath(course, lesson, lang), jsonLd: lessonJsonLd(course, lesson, lang), image: absoluteMediaUrl(imageUrl(course.image)) }
        : { ...courseSeo(course, lang), path: coursePath(course, lang) }}
    >
      {lesson && lessons ? <LessonBody lang={lang} course={course} lesson={lesson} lessons={lessons} unlock={unlock} /> : <div className="lx-loading" role="status" />}
    </LearnShell>
  );
}
