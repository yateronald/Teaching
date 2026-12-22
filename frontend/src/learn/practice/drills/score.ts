// What a practice is worth: the right answers of the exam round, the total, what to take again.
import { errorParts } from './sentences';
import type { Lang } from '../../types';
import { minutesText } from '../../minutes';
import { DRILL_COPY } from './copy';
import type { StepScore } from './Training';
import type { Drill, ExamQuestion } from './types';

/** The place of the right answer in a question: the first choice, or the part with the mistake. */
export const rightOf = (q: ExamQuestion) => (q.task === 'error' ? q.answer! : 0);
/** What a choice says, for the results. */
export const choiceText = (q: ExamQuestion, k: number) => (q.task === 'error' ? errorParts(q.fr).find(p => p.k === k)!.part : q.options![k]);

/** « 4 min 30 », « 5 min », « 40 seconds ». */
export function timeText(seconds: number, lang: Lang) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (!m) return DRILL_COPY[lang].sec(s);
  return s ? DRILL_COPY[lang].minSec(m, String(s).padStart(2, '0')) : minutesText(m, lang);
}

export interface RunResult {
  steps: StepScore[];
  /** The questions asked, and the choice made for each (none: undefined). */
  asked: number[];
  picks: Record<number, number>;
  seconds: number;
}

export function totals(drill: Drill, r: RunResult) {
  const good = r.asked.filter(k => r.picks[k] === rightOf(drill.exam.questions[k])).length;
  const got = r.steps.reduce((n, s) => n + s.got, 0) + good;
  const of = r.steps.reduce((n, s) => n + s.of, 0) + r.asked.length;
  return { got, of, good };
}

/** What was not fully right: the exercises and the questions to take again. */
export function missed(drill: Drill, r: RunResult) {
  return {
    steps: r.steps.filter(s => s.got < s.of).map(s => s.index),
    questions: r.asked.filter(k => r.picks[k] !== rightOf(drill.exam.questions[k])),
  };
}
