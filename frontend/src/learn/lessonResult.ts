// What happens when a learner finishes the exercises of a lesson, the same
// wherever they did them: in the lesson itself or during the course video.
import { trackLearning } from '../utils/siteAnalytics';
import { collectLessonWords, recordLessonMistakes } from './habits/store';
import { lessonPath } from './paths';
import type { PlayerOutcome } from './player/Player';
import { PASS_MARK, recordLesson, type BadgeId, type Progress } from './progress';
import { tx, type CourseMeta, type Lang, type Lesson } from './types';

export interface LessonResult { badges: BadgeId[]; words: number }

/** Saves the score, XP, words to review and mistakes of a lesson. `last`: where « Resume » leads afterwards. */
export function saveLessonResult({ course, lesson, lang, outcome, last }: {
  course: CourseMeta;
  lesson: Lesson;
  lang: Lang;
  outcome: PlayerOutcome;
  last: Omit<NonNullable<Progress['last']>, 'at'>;
}): LessonResult {
  const here = lessonPath(course, lesson, lang);
  trackLearning({ kind: 'lesson', action: 'finish', course: course.id, item: lesson.id, score: outcome.score, passed: outcome.score >= PASS_MARK });
  const { fresh } = recordLesson(lesson.id, outcome.score, outcome.xp, { ...last, at: Date.now() }, {
    title: tx(lesson.title, lang),
    bonusXp: outcome.bonusXp,
    course: tx(course.title, lang),
    path: here,
  });
  // The lesson's words join "My words"; missed questions go to "My mistakes" (signed-in learners).
  const words = collectLessonWords(lesson, here);
  recordLessonMistakes(course, lesson, here, outcome.mistakes, lang);
  return { badges: fresh, words };
}
