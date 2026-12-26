// The words of a series in the reader's language: its name, its size, the clock, the share of right answers.
import type { Lang } from '../../types';
import { SERIES_COPY } from './copy';
import { examName } from './meta';
import type { Score, SeriesMeta } from './types';

/** « TCF Canada », « Level C1 », « Exam dictation ». */
export const groupName = (s: SeriesMeta, lang: Lang) => examName(s) || (s.exam === 'brevet' ? SERIES_COPY[lang].brevet : SERIES_COPY[lang].level(s.level ?? ''));
export const seriesTitle = (s: SeriesMeta, lang: Lang) => `${groupName(s, lang)} · ${SERIES_COPY[lang].series(s.n)}`;
export const sizeText = (s: SeriesMeta, lang: Lang) => (s.words ? SERIES_COPY[lang].words(s.words) : SERIES_COPY[lang].questions(s.questions ?? 0));

/** « 9:05 ». */
export const clockText = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

/** The result as a share: the points of the exam, or the right answers when the exam has a scale of its own. */
export const shareOf = (r: { got: number; of: number; score?: Score }) => (r.score && r.score.kind !== 'tcf' ? r.score.points / r.score.max : r.of ? r.got / r.of : 0);
