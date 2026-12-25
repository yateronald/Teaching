// Addresses of the learner's own pages (dashboard, words, points…). Apart from
// paths.ts, which gives them too, because the account menu is on every public
// page and paths.ts brings the catalogues of the courses and of the practice.
import { LEARN_BASE } from './categories';
import type { Lang } from './types';

export const PROGRESS_SLUG: Record<Lang, string> = { en: 'my-progress', fr: 'ma-progression' };
/** The learner's own spaces (signed in): word review, mistakes, welcome flow, AI conversation, email choices. */
export const HABIT_SLUG = {
  words: { en: 'my-words', fr: 'mes-mots' },
  mistakes: { en: 'my-mistakes', fr: 'mes-erreurs' },
  welcome: { en: 'welcome', fr: 'bienvenue' },
  conversation: { en: 'ai-conversation', fr: 'conversation-ia' },
  emails: { en: 'email-preferences', fr: 'preferences-email' },
  points: { en: 'my-points', fr: 'mes-points' },
  // The Exam section: practice (the four TCF skills) and the learner's exam dashboard.
  examPractice: { en: 'exam-practice', fr: 'entrainement-examen' },
  examDashboard: { en: 'exam-dashboard', fr: 'tableau-de-bord-examen' },
  // Help: the learner's tickets (a conversation with the team), and their feedback on the platform.
  // The same addresses are written in the support emails (backend/services/learnSupportMail.js).
  support: { en: 'support', fr: 'assistance' },
  feedback: { en: 'feedback', fr: 'avis' },
  // Online meetings with the team, and the learner's requests for one. Also written in the
  // meeting emails (backend/services/learnMeetingsMail.js).
  meetings: { en: 'meetings', fr: 'reunions' },
} as const satisfies Record<string, Record<Lang, string>>;
export type HabitPage = keyof typeof HABIT_SLUG;

export const progressPath = (lang: Lang) => `${LEARN_BASE[lang]}${PROGRESS_SLUG[lang]}/`;
export const habitPath = (page: HabitPage, lang: Lang) => `${LEARN_BASE[lang]}${HABIT_SLUG[page][lang]}/`;
