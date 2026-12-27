// The list of the exam series, their names and their addresses. One page per skill
// (/learn/practice/reading/exams/); the series is chosen by ?series=<id>.
import { locale } from '../../../locale/core';
import type { Lang } from '../../types';
import { drillsOf } from '../drills/meta';
import { SKILLS, skillPath } from '../meta';
import type { SkillId } from '../types';
import CATALOG from './catalog.json';
import type { SeriesMeta, SeriesText } from './types';

export const SERIES = CATALOG as SeriesMeta[];
export const SERIES_SLUG: Record<Lang, string> = { en: 'exams', fr: 'examens' };

export const seriesOf = (skill: SkillId) => SERIES.filter(s => s.skill === skill);
/** Grammar and vocabulary have timed activities of their own, among the practices. */
export const timedOf = (skill: SkillId) => (skill === 'grammar' || skill === 'vocabulary' ? drillsOf(skill).filter(d => d.format === 'exam') : []);
export const seriesCount = (skill: SkillId) => seriesOf(skill).length + timedOf(skill).length;
export const seriesById = (id: string | null) => SERIES.find(s => s.id === id);
export const seriesListPath = (skill: SkillId, lang: Lang) => `${skillPath(SKILLS.find(s => s.id === skill)!, lang)}${SERIES_SLUG[lang]}/`;
export const seriesPath = (s: SeriesMeta, lang: Lang) => `${seriesListPath(s.skill, lang)}?series=${s.id}`;
export const coverKey = (s: SeriesMeta) => `exam-${s.id}`;

/** A text of a series in the reader's language. */
export const say = (t: SeriesText, lang: Lang) => (lang === 'fr' ? t.fr : (t as unknown as Record<string, string | undefined>)[locale()] ?? t.en);

const EXAM_NAME: Record<string, string> = { 'tcf-canada': 'TCF Canada', tcf: 'TCF', 'tcf-irn': 'TCF IRN', 'tef-canada': 'TEF Canada', 'tef-full': 'TEF Lexique et structure', tef: 'TEF', delf: 'DELF', dalf: 'DALF' };
/** « TCF Canada », « DELF B1 »; empty for a series that follows no exam (one level, brevet). */
export const examName = (s: SeriesMeta) => (EXAM_NAME[s.exam] ? [EXAM_NAME[s.exam], s.exam === 'delf' || s.exam === 'dalf' ? s.level : ''].filter(Boolean).join(' ') : '');
/** The levels a series goes through. */
export const levelsOf = (s: SeriesMeta) => s.level && s.exam !== 'brevet' ? s.level : s.exam === 'brevet' ? 'B1–B2' : s.exam.startsWith('tef') ? 'A2–C1' : s.exam === 'tcf-irn' ? 'A1–B2' : 'A1–C2';
