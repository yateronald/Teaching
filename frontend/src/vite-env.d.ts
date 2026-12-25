/// <reference types="vite/client" />

/** The figures of the catalogue, counted when the site is built (scripts/vite-learn-counts.mjs). */
declare module 'virtual:learn-counts' {
  export const COURSE_COUNT: number;
  export const LESSON_COUNT: number;
  export const VIDEO_COUNT: number;
  export const DICTATION_COUNT: number;
  export const COURSES_BY_CATEGORY: Partial<Record<string, number>>;
}
