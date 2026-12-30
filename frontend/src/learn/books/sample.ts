// No import here: the main bundle reads it too (the admin menu), and must not take the courses with it.
/**
 * « Books » is open to everyone since 2026-12-30 (it was on the development site only before).
 * `VITE_BOOKS_SAMPLE=0` in a build takes it out: no page of it, no link to it, only its unused files.
 */
export const BOOKS_SAMPLE: boolean = import.meta.env.VITE_BOOKS_SAMPLE !== '0';
