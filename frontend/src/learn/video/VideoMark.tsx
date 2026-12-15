// « Video » beside the length of a course that can also be watched.
import { PlayCircleFilled } from '@ant-design/icons';
import type { Lang } from '../types';
import { hasCourseVideo } from './courseVideos';

/** With a `courseId`: shown only if that course has a video. */
export function VideoMark({ lang, courseId }: { lang: Lang; courseId?: string }) {
  if (courseId && !hasCourseVideo(courseId)) return null;
  return <span className="crs-video"><PlayCircleFilled aria-hidden /> {lang === 'fr' ? 'Vidéo' : 'Video'}</span>;
}
