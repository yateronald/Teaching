// No import here: the main bundle reads it too (the admin menu), and must not take the courses with it.
/**
 * « Books » is a sample that waits for the owner's validation (2026-12-29): it is
 * on the development site only. A normal build has no page of it, only its unused font file.
 * `VITE_BOOKS_SAMPLE=1` puts it in a build, to try it.
 */
export const BOOKS_SAMPLE: boolean = import.meta.env.DEV || import.meta.env.VITE_BOOKS_SAMPLE === '1';
