// Calls to /api/learn/feedback (backend/routes/learnFeedback.js).
import { siteApi } from '../account/api';
import type { Lang } from '../types';

/** An opinion on the platform (stars), a feature they would like, a course they would like. */
export type FeedbackKind = 'feedback' | 'feature' | 'course';
export const KINDS: FeedbackKind[] = ['feedback', 'feature', 'course'];

export interface MyFeedback {
  id: number;
  kind: FeedbackKind;
  rating: number | null;
  comment: string;
  /** What became of it, as the learner is told. */
  status: 'received' | 'planned' | 'done';
  at: string;
}

export interface FeedbackLimits { commentMin: number; commentMax: number }
/** Used until the server has answered (the server checks the same lengths again). */
export const DEFAULT_LIMITS: FeedbackLimits = { commentMin: 5, commentMax: 2000 };

export const getMyFeedback = () => siteApi<{ ready: boolean; mine: MyFeedback[]; limits: FeedbackLimits }>('/learn/feedback');

export const sendFeedback = (input: {
  kind: FeedbackKind; rating: number | null; comment: string; source: 'page' | 'prompt'; lang: Lang; page: string;
}) => siteApi<{ ok: boolean; mine: MyFeedback[] }>('/learn/feedback', { method: 'POST', body: input });

/** Is it time to show the window that asks for feedback? The server decides (never the page). */
export const getPromptDue = () => siteApi<{ due: boolean }>('/learn/feedback/prompt');
/** The window was shown, put off ("later") or refused for good ("never"). */
export const sendPromptAction = (action: 'seen' | 'later' | 'never') =>
  siteApi<{ ok: boolean }>('/learn/feedback/prompt', { method: 'POST', body: { action } });
