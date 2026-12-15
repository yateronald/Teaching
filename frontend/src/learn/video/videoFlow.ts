// How a course video and its quizzes follow each other. The video stops at the
// end of each lesson until the quiz of that lesson is done, wherever it is done
// (in the video or in the interactive course: both fill the same progress).
import type { CourseVideo, VideoPart } from './courseVideos';

/** The end of a lesson in the video, where its quiz opens. */
export interface QuizStop {
  lessonId: string;
  /** The second the video stops at. */
  sec: number;
  /** Where the lesson starts, to watch it again. */
  fromSec: number;
}

/** The video waits this long before the next part begins, so the picture stays on the lesson. */
export const STOP_MARGIN = 0.15;

/** One stop per lesson, after the last part that teaches it, in the order of the video. */
export function quizStops(video: CourseVideo): QuizStop[] {
  const stops = new Map<string, QuizStop>();
  for (const part of video.parts) {
    if (!part.lessonId) continue;
    const seen = stops.get(part.lessonId);
    stops.set(part.lessonId, { lessonId: part.lessonId, sec: part.endSec, fromSec: seen?.fromSec ?? part.startSec });
  }
  return [...stops.values()].sort((a, b) => a.sec - b.sec);
}

export const openStops = (stops: QuizStop[], done: (lessonId: string) => boolean) => stops.filter(s => !done(s.lessonId));

/**
 * The stop that holds the video at `sec`. In a levelled course each learner
 * follows their own level, so only the stop in front of them counts.
 */
export const stopAhead = (open: QuizStop[], sec: number, levelled: boolean): QuizStop | undefined =>
  (levelled ? open.find(s => s.sec > sec + 0.01) : open[0]);

/** The quiz to finish before `target` can be watched; none when the way is free. */
export const stopBefore = (open: QuizStop[], target: number, levelled: boolean): QuizStop | undefined =>
  (levelled ? undefined : open.find(s => s.sec <= target + 0.01));

/** Lessons of the course that the video does not teach: they are finished as interactive lessons. */
export const lessonsOutsideVideo = <L extends { id: string }>(video: CourseVideo, lessons: L[]): L[] => {
  const taught = new Set(video.parts.map(p => p.lessonId));
  return lessons.filter(l => !taught.has(l.id));
};

/** « part 2 of 3 » when a lesson is taught in several parts of the video. */
export function partOfLesson(video: CourseVideo, part: VideoPart): { n: number; of: number } | null {
  if (!part.lessonId) return null;
  const same = video.parts.filter(p => p.lessonId === part.lessonId);
  return same.length > 1 ? { n: same.indexOf(part) + 1, of: same.length } : null;
}

/** A saved position is worth resuming, except in the first seconds or at the very end. */
export const resumeAt = (video: CourseVideo, sec: number | undefined): number =>
  (sec && sec > 5 && sec < video.durationSec - 8 ? sec : 0);
