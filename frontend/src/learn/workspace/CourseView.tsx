import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookFilled, BookOutlined, ClockCircleOutlined, CompassOutlined, ReadOutlined,
  RightOutlined, SoundOutlined, PauseCircleFilled,
} from '@ant-design/icons';
import { hasRecording, speak, stop, usePlaying } from '../audio';
import { categoryById, hasOwnTitle, imageUrl } from '../categories';
import { hubPath } from '../paths';
import { tx, type CourseMeta, type Lang, type Lesson } from '../types';
import { UI } from '../ui';
import { useBookmarks } from './bookmarks';
import { workspaceCopy } from './copy';

export function CourseCover({ course, lang, userId, onPath }: {
  course: CourseMeta; lang: Lang; userId: number; onPath: () => void;
}) {
  const c = workspaceCopy(lang);
  const ui = UI[lang];
  const { ids, toggle } = useBookmarks(userId);
  const saved = ids.includes(course.id);
  const [error, setError] = useState(false);
  return <div className="lp-wrap ws-course">
    <div className="ws-heading">
      <div className="ws-actions">
        <Link to={hubPath(lang) + '#courses'}>{c.courses}</Link><RightOutlined />
        <button onClick={onPath}><CompassOutlined /> {c.path}</button>
      </div>
      <button className="ws-bookmark" aria-pressed={saved} title={c.local}
        onClick={() => setError(!toggle(course.id))}>
        {saved ? <BookFilled /> : <BookOutlined />} {saved ? c.savedOne : c.save}
      </button>
    </div>
    {error && <p role="alert">{lang === 'fr' ? 'Stockage local indisponible.' : 'Device storage unavailable.'}</p>}
    <section className={`ws-cover${hasOwnTitle(course.image) ? ' is-titled' : categoryById(course.category)?.poster ? ' is-poster' : ''}`} aria-labelledby="lx-course-title">
      <img src={imageUrl(course.image)} alt="" fetchPriority="high" />
      <div>
        <small>{course.level} <ReadOutlined /> {ui.lessons(course.lessonCount)} <ClockCircleOutlined /> {ui.minutes(course.minutes)}</small>
        <h1 id="lx-course-title">{tx(course.title, lang)}</h1>
        <p>{tx(course.subtitle, lang)}</p>
      </div>
    </section>
  </div>;
}

function findSample(lesson: Lesson) {
  if (lesson.locked) return;
  for (const step of lesson.steps) {
    if (step.kind === 'concept') {
      const example = step.examples?.find(x => hasRecording(x.fr));
      if (example) return { text: example.fr, voice: undefined };
    }
    if (step.kind === 'mcq' && step.audio && hasRecording(step.audio, step.voice)) {
      return { text: step.audio, voice: step.voice };
    }
  }
}

export function LessonPreview({ lang, lesson, complete }: { lang: Lang; lesson: Lesson; complete: boolean }) {
  const c = workspaceCopy(lang);
  const sample = findSample(lesson);
  const playing = usePlaying(sample?.text ?? '', sample?.voice);
  useEffect(() => () => stop(), [lesson.id]);
  return <div className="ws-preview">
    <small>{complete ? c.review : c.lesson} · {UI[lang].minutes(lesson.minutes)}</small>
    <h2>{tx(lesson.title, lang)}</h2>
    <p>{tx(lesson.summary, lang)}</p>
    {sample && <button className="ws-sample" onClick={() => playing ? stop() : void speak(sample.text, { voice: sample.voice })}>
      {playing ? <PauseCircleFilled /> : <SoundOutlined />} {playing ? c.stop : c.preview}
    </button>}
  </div>;
}
