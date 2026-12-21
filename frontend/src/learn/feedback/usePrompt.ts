// When the window that asks for feedback opens.
//
// Two conditions, and both must hold:
//   1. the server says it is time for this account (it has really studied, it
//      was not asked recently, it did not say "do not ask again": the rules are
//      in backend/services/learnFeedback.js, and the page cannot bend them);
//   2. this visit is a good moment: the learner has spent a few minutes with
//      the platform in front of them, and is on a calm page (the home of their
//      space, a course page, their progress): never during a lesson, a quiz,
//      an exam or a form, and never over another window.
// The server is asked once per visit at most, and not again for a day after a "no".
import { useCallback, useEffect, useState } from 'react';
import { getPromptDue, sendPromptAction } from './api';

/** Seconds of this visit spent with the platform in front, before the question may come. */
export const ACTIVE_SECONDS = 6 * 60;
const TICK_SECONDS = 15;
/** sessionStorage: the seconds counted in this visit, and where this visit stands (asking, due, no, shown). */
export const ACTIVE_KEY = 'lfwn-fb-active';
const VISIT_KEY = 'lfwn-fb-visit';
/** localStorage: the server is not asked again before this moment. */
const NEXT_KEY = (userId: number) => `lfwn-fb-next:${userId}`;
const RECHECK_MS = 20 * 60 * 60 * 1000;

const get = (store: 'session' | 'local', key: string) => {
  try { return (store === 'session' ? sessionStorage : localStorage).getItem(key); } catch { return null; }
};
const set = (store: 'session' | 'local', key: string, value: string) => {
  try { (store === 'session' ? sessionStorage : localStorage).setItem(key, value); } catch { /* private window */ }
};

export type PromptClose = 'later' | 'never' | 'done';

export function useFeedbackPrompt({ userId, role, calm, blocked }: {
  userId?: number | null; role?: string | null; calm: boolean; blocked: boolean;
}) {
  const [active, setActive] = useState(0);
  const [due, setDue] = useState(false);
  const [open, setOpen] = useState(false);
  // Learners and students: the team's own accounts are not asked.
  const eligible = !!userId && (role === 'learner' || role === 'student');

  // The time of this visit, counted only while the page is in front. Each page of the space
  // draws its own frame, so the count is kept for the whole visit (not in this component).
  useEffect(() => {
    if (!eligible) return;
    setActive(Number(get('session', ACTIVE_KEY)) || 0);
    if (get('session', VISIT_KEY) === 'due') setDue(true);
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const next = (Number(get('session', ACTIVE_KEY)) || 0) + TICK_SECONDS;
      set('session', ACTIVE_KEY, String(next));
      setActive(next);
    }, TICK_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [eligible]);

  const moment = eligible && calm && !blocked;

  // A good moment after enough time: is it time for this account? Asked once per visit.
  useEffect(() => {
    if (!moment || !userId || active < ACTIVE_SECONDS) return;
    if (get('session', VISIT_KEY)) return;
    if (Number(get('local', NEXT_KEY(userId))) > Date.now()) return;
    set('session', VISIT_KEY, 'asking');
    let here = true;
    getPromptDue().then(answer => {
      // Kept for the visit: the answer may arrive after the learner moved to another page.
      set('session', VISIT_KEY, answer.due ? 'due' : 'no');
      if (!answer.due) set('local', NEXT_KEY(userId), String(Date.now() + RECHECK_MS));
      else if (here) setDue(true);
    }).catch(() => { set('session', VISIT_KEY, 'no'); });
    return () => { here = false; };
  }, [moment, userId, active]);

  // It is time, and the moment is good: the window opens after a short pause (the page has settled).
  useEffect(() => {
    if (!due || open || !moment || !userId) return;
    const timer = window.setTimeout(() => {
      setDue(false);
      setOpen(true);
      set('session', VISIT_KEY, 'shown');
      set('local', NEXT_KEY(userId), String(Date.now() + RECHECK_MS));
      // The server moves the next date away as soon as the window is seen.
      void sendPromptAction('seen').catch(() => { /* asked again another day */ });
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [due, open, moment, userId]);

  const close = useCallback((how: PromptClose) => {
    setOpen(false);
    if (how !== 'done') void sendPromptAction(how).catch(() => { /* the "seen" already moved the date */ });
  }, []);

  return { open, close };
}
