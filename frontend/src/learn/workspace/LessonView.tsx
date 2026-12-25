// A lesson page in the learner space (signed in): the way back to the course,
// the cover, the start card, what the lesson contains, its summary and the
// lessons around it. Same parts as the course page (CourseView.tsx).
// Visitors keep their own page (pages/LessonPage.tsx).
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftOutlined, ArrowRightOutlined, CheckOutlined, ReadOutlined } from '@ant-design/icons';
import { coursePath } from '../catalog';
import { categoryById, hasOwnTitle, imageUrl } from '../categories';
import { KIND_ICON } from '../pages/CoursePage';
import { finalPath, lessonPath } from '../paths';
import { tx, type CourseMeta, type Lang, type Lesson, type StepKind } from '../types';
import { UI } from '../ui';
import './lesson.css';

/** Every kind of activity of the lesson, in the order they come, with how many there are. */
function activities(lesson: Lesson): [StepKind, number][] {
  const count = new Map<StepKind, number>();
  for (const s of lesson.steps) count.set(s.kind, (count.get(s.kind) ?? 0) + 1);
  return [...count];
}

export function LessonView({ lang, course, lesson, prev, next, place, start, summary, summaryNote, vocab, teacher }: {
  lang: Lang; course: CourseMeta; lesson: Lesson; prev?: Lesson; next?: Lesson;
  /** Where the lesson stands in its course: "Lesson 1 of 3", or its level. */
  place: string;
  /** The start button, or what stands in its place while the lesson is not open. */
  start: ReactNode;
  summary?: ReactNode; summaryNote: string; vocab?: ReactNode; teacher: ReactNode;
}) {
  const ui = UI[lang];
  const l = ui.lesson;
  const courseTitle = tx(course.title, lang);
  const toCourse = coursePath(course, lang);
  const back = <><ArrowLeftOutlined aria-hidden /> {l.backToCourse}</>;
  return (
    <div className="lp-wrap ws-section ws-lesson">
      <div className="ws-lesson-top">
        <Link to={toCourse} className="ws-btn is-ghost">{back}</Link>
        <span>{courseTitle}</span>
      </div>

      <section className={`ws-cover${hasOwnTitle(course.image) ? ' is-titled' : categoryById(course.category)?.poster ? ' is-poster' : ''}`} aria-labelledby="lx-lesson-title">
        <img src={imageUrl(course.image)} alt="" fetchPriority="high" />
        <div>
          <small>{!course.ladder && (lesson.level ?? course.level)} <ReadOutlined aria-hidden /> {place}</small>
          <h1 id="lx-lesson-title">{tx(lesson.title, lang)}</h1>
          <p>{tx(lesson.summary, lang)}</p>
        </div>
      </section>

      <div className="ws-lesson-grid">
        <div className="ws-lesson-side">
          <div className="ws-panel ws-lesson-start">{start}</div>
          <div className="ws-lesson-teacher">{teacher}</div>
        </div>

        <div className="ws-lesson-main">
          <section className="ws-panel" aria-labelledby="ws-lesson-goals">
            <h2 id="ws-lesson-goals">{l.objectives}</h2>
            <ul className="ws-lesson-goals">
              {lesson.objectives.map((o, i) => <li key={i}><CheckOutlined aria-hidden />{tx(o, lang)}</li>)}
            </ul>
            <h3>{ui.steps(lesson.steps.length)}</h3>
            <ul className="ws-lesson-kinds">
              {activities(lesson).map(([kind, n]) => (
                <li key={kind}>{KIND_ICON[kind]}<span>{ui.kinds[kind]}</span>{n > 1 && <b>×{n}</b>}</li>
              ))}
            </ul>
          </section>

          {summary && (
            <section className="ws-panel" aria-labelledby="lx-notes">
              <h2 id="lx-notes">{l.notes}</h2>
              <p className="ws-lesson-note">{summaryNote}</p>
              {summary}
            </section>
          )}
          {vocab && (
            <section className="ws-panel" aria-labelledby="ws-lesson-words">
              <h2 id="ws-lesson-words">{l.vocab}</h2>
              {vocab}
            </section>
          )}

          <nav className="ws-lesson-nav" aria-label={courseTitle}>
            {prev && (
              <Link to={lessonPath(course, prev, lang)}>
                <small><ArrowLeftOutlined aria-hidden /> {l.previous}</small><strong>{tx(prev.title, lang)}</strong>
              </Link>
            )}
            {next ? (
              <Link to={lessonPath(course, next, lang)} className="is-next">
                <small>{l.nextLesson} <ArrowRightOutlined aria-hidden /></small><strong>{tx(next.title, lang)}</strong>
              </Link>
            ) : !course.ladder && (
              <Link to={finalPath(course, lang)} className="is-next">
                <small>{ui.course.final} <ArrowRightOutlined aria-hidden /></small><strong>{ui.course.finalStart}</strong>
              </Link>
            )}
            <Link to={toCourse} className="ws-btn is-ghost">{back}</Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
