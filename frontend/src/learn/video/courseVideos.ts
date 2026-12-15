import type { Lang } from '../types';
import { COURSE_VIDEOS_DATA } from './courseVideosData';

export interface BilingualText {
  en: string;
  fr: string;
}

export type ChapterKind = 'intro' | 'lesson' | 'dialogue' | 'practice' | 'summary';

export interface CourseVideoChapter {
  id: string;
  startSec: number;
  endSec: number;
  kind: ChapterKind;
  lessonId?: string;
  lessonNum?: number;
  title: BilingualText;
  subtitle: BilingualText;
}

export interface CourseVideoMeta {
  courseId: string;
  streamId?: string;
  durationSec: number;
  durationLabel: string;
  posterPath: string;
  captionsPath?: string;
  chapters: CourseVideoChapter[];
}

export interface CourseVideoProgress {
  lastSec?: number;
  maxSec?: number;
  watchedChapters?: string[];
  pauseForQuiz?: boolean;
  completed?: boolean;
  updatedAt?: number;
}

export const COURSE_VIDEOS: Record<string, CourseVideoMeta> = COURSE_VIDEOS_DATA;

export function getCourseVideo(courseId: string): CourseVideoMeta | undefined {
  return COURSE_VIDEOS[courseId];
}

export function pickText(text: BilingualText, lang: Lang): string {
  return lang === 'fr' ? text.fr : text.en;
}

export function formatVideoTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function chapterAtTime(video: CourseVideoMeta, sec: number): CourseVideoChapter {
  for (let i = video.chapters.length - 1; i >= 0; i--) {
    if (sec >= video.chapters[i].startSec - 0.15) return video.chapters[i];
  }
  return video.chapters[0];
}

const PROGRESS_STORAGE_KEY = 'lfwn_course_video_v1';

export function readVideoProgress(courseId: string): CourseVideoProgress {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, CourseVideoProgress>;
    return parsed?.[courseId] || {};
  } catch {
    return {};
  }
}

export function saveVideoProgress(courseId: string, patch: CourseVideoProgress): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    const all: Record<string, CourseVideoProgress> = raw ? JSON.parse(raw) : {};
    const prev = all[courseId] || {};
    all[courseId] = {
      ...prev,
      ...patch,
      updatedAt: Date.now(),
    };
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // ignore storage quota errors
  }
}
