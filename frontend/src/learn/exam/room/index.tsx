// Opens the exam room from a page of the learner's space. The room itself (the
// Exam Simulator's own pages) is loaded only when a test or a correction is opened.
import { Suspense, lazy, useCallback, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { LoadingOutlined } from '@ant-design/icons';
import { ensureExamRoomSession, type ExamRoomSession } from '../../account/billingApi';
import { useAccount } from '../../account/store';
import type { Lang } from '../../types';
import { examCopy } from '../copy';
import type { RoomJob, RoomVia } from './types';

export type { RoomJob, RoomVia } from './types';

const ExamRoom = lazy(() => import('./ExamRoom'));

export const jobKey = (job: RoomJob) => (job.kind === 'review' ? `review-${job.skill}-${job.id}` : job.kind === 'credits' ? `credits-${job.skill}` : `${job.kind}-${job.id}`);

function RoomLoading({ lang }: { lang: Lang }) {
  const c = examCopy(lang);
  if (typeof document === 'undefined') return null;
  return createPortal(
    <div className="exr-loading" role="status" aria-live="polite">
      <span className="exr-loading-box"><LoadingOutlined aria-hidden /> {c.roomOpening}</span>
    </div>,
    document.body,
  );
}

export interface ExamRoomHost {
  /** Opens a test or a correction. With 'portal', the Exam Simulator sign-in is made ready first. */
  open: (job: RoomJob, via: RoomVia) => Promise<void>;
  /** The key of the job being made ready (see jobKey), to show a spinner on its button. */
  opening: string | null;
  error: string;
  /** To render once in the page. */
  element: ReactNode;
}

export function useExamRoom(lang: Lang, on: {
  /** The room was closed, or a credit was used: results and lists may have changed. */
  changed?: (job: RoomJob) => void;
  /** A plan is needed (free attempts used, a correction that is not free): time to show the plans. */
  needsPlan?: (job: RoomJob) => void;
} = {}): ExamRoomHost {
  const account = useAccount();
  const userId = account.user?.id ?? null;
  const [room, setRoom] = useState<{ job: RoomJob; via: RoomVia } | null>(null);
  const [opening, setOpening] = useState<string | null>(null);
  const [error, setError] = useState('');
  const busy = useRef(false);

  const open = useCallback(async (job: RoomJob, via: RoomVia) => {
    // One at a time: a second click while the sign-in is made ready must not ask for a second one.
    if (busy.current) return;
    setError('');
    if (via === 'site') { setRoom({ job, via }); return; }
    if (!userId) return;
    busy.current = true;
    setOpening(jobKey(job));
    const res = await ensureExamRoomSession(lang, userId).catch((): ExamRoomSession => ({ ok: false, error: examCopy(lang).failed }));
    busy.current = false;
    setOpening(null);
    if (res.ok) setRoom({ job, via });
    // A team account: its exam pages are in the portal, behind the portal's own sign-in.
    else if (res.portalOnly) window.location.assign(res.redirect);
    else if (!res.cancelled) setError(res.error || '');
  }, [lang, userId]);

  // The room is given the same functions for as long as it is open: a page that
  // draws itself again (new figures, a timer) must never restart a running test.
  const live = useRef({ on, room, lang });
  live.current = { on, room, lang };
  const onClose = useCallback(() => {
    const job = live.current.room?.job;
    setRoom(null);
    if (job) live.current.on.changed?.(job);
  }, []);
  const onNeedsPlan = useCallback(() => {
    const job = live.current.room?.job;
    setRoom(null);
    if (job) (live.current.on.needsPlan ?? live.current.on.changed)?.(job);
  }, []);
  const onOutOfCredits = useCallback((skill: 'ee' | 'eo') => setRoom({ job: { kind: 'credits', skill }, via: 'portal' }), []);
  const onCreditUsed = useCallback(() => {
    const job = live.current.room?.job;
    if (job) live.current.on.changed?.(job);
  }, []);
  const onSessionLost = useCallback(() => {
    setRoom(null);
    setError(examCopy(live.current.lang).roomSessionLost);
  }, []);

  const element = room ? (
    <Suspense fallback={<RoomLoading lang={lang} />}>
      <ExamRoom key={jobKey(room.job)} lang={lang} job={room.job} via={room.via}
        onClose={onClose} onNeedsPlan={onNeedsPlan} onOutOfCredits={onOutOfCredits} onCreditUsed={onCreditUsed} onSessionLost={onSessionLost} />
    </Suspense>
  ) : null;

  return { open, opening, error, element };
}
