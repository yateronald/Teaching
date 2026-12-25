// The figures of the home page, counted in the catalogue itself: they follow
// every course added, and can never say more than what is online. Counted when
// the site is built (scripts/vite-learn-counts.mjs): the page does not download
// the catalogue for them.
import { COURSES_BY_CATEGORY } from 'virtual:learn-counts';
import type { CategoryId } from '../../../learn/types';
import type { Lang } from '../landingContent';

export { COURSE_COUNT, LESSON_COUNT, VIDEO_COUNT } from 'virtual:learn-counts';
/**
 * Reading, listening, dictation, grammar and vocabulary practice together,
 * rounded down. Written here because their lists are heavy and belong to the
 * learning pages (HubPage.tsx counts them exactly): 507 on 2026-12-23.
 */
export const PRACTICE_COUNT = 500;

export const coursesOf = (...ids: CategoryId[]) => ids.reduce((n, id) => n + (COURSES_BY_CATEGORY[id] ?? 0), 0);

/** 2901 → « 2,901 » or « 2 901 ». */
export const formatNumber = (n: number, lang: Lang) => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US').replace(/\u202f/g, '\u00a0');
