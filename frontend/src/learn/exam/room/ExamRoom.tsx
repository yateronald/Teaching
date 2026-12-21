// The exam room of the learner's space: the Exam Simulator's OWN exam and
// correction pages (reading, listening, writing, speaking), shown here as they
// are. Nothing is redrawn: a learner on the website takes the same test, and
// reads the same correction, as an Exam Simulator learner.
//
// Loaded on demand (it brings the portal's interface kit with it). Two ways in:
//   - 'site'   the free series of reading and listening. The pages talk to
//              /api/learn/exam/room with the website session (a cookie the page
//              cannot read); the server opens the free series only.
//   - 'portal' everything a plan opens. The pages talk to the Exam Simulator's
//              own addresses with its own sign-in (device limit, credits and
//              access checks included), exactly as in the Exam Simulator.
import '../../../i18n';
import '@ant-design/v5-patch-for-react-19';
import { memo, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { App as AntApp, ConfigProvider } from 'antd';
import i18n from '../../../i18n';
import AttemptReview from '../../../components/Candidate/AttemptReview';
import CEExam from '../../../components/ExamSim/CEExam';
import { ExamFilesContext, type ExamFileFetch } from '../../../components/ExamSim/examFiles';
import COQuizTaking from '../../../components/Student/COQuizTaking';
import EESimulation from '../../../components/Student/EESimulation';
import EOSimulation from '../../../components/Student/EOSimulation';
import OutOfCreditsModal from '../../../components/Student/OutOfCreditsModal';
import { AuthContext, AuthProvider, useAuth, type AuthContextType } from '../../../contexts/AuthContext';
import { BRAND_CONFIG } from '../../../utils/branding';
import { apiUrl } from '../../account/api';
import { locale } from '../../../locale/core';
import type { Lang } from '../../types';
import { examCopy } from '../copy';
import { errorLine } from '../parts';
import type { RoomJob, RoomVia } from './types';

export interface ExamRoomProps {
  lang: Lang;
  job: RoomJob;
  via: RoomVia;
  onClose: () => void;
  /** The server says a plan is needed (free attempts used, or a result on a series that is not free). */
  onNeedsPlan?: () => void;
  /** Writing and speaking: no AI correction left. */
  onOutOfCredits?: (skill: 'ee' | 'eo') => void;
  onCreditUsed?: () => void;
  /** The Exam Simulator sign-in on this device is not valid any more. */
  onSessionLost?: () => void;
}

/* Same look as in the Exam Simulator (AppShell). */
const THEME = { token: { colorPrimary: BRAND_CONFIG.colors.primary, borderRadius: 6, zIndexPopupBase: 2000 } };
const popupHome = () => document.body;

const ROOM = '/learn/exam/room';
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
/** The room serves the exam pages' own addresses for reading and listening, nothing else. */
const roomPath = (endpoint: string) => {
  const path = endpoint.startsWith('/api/') ? endpoint.slice(4) : endpoint;
  return /^\/tcf\/student\/(ce|co)\/[\w/-]+$/.test(path) ? `${ROOM}${path}` : null;
};

const CLOSED = { success: false, error: 'Not available in this space.' };

/** The website session, in the shape the exam pages expect from the Exam Simulator's sign-in. */
const NEEDS_PLAN = ['FREE_TESTS_USED', 'PLAN_REQUIRED', 'NOT_FREE_TEST'];
/** Refusals the Exam section has its own words for (errorLine). */
const SAID = ['TOO_MANY', 'FREE_TESTS_USED', 'NO_TEST', 'PLAN_REQUIRED', 'NO_ATTEMPT', 'ALREADY_SUBMITTED'];

/** The server refuses in English. In another language, the page gets the learner's words, or none: it then shows its own. */
async function inReaderWords(res: Response, lang: Lang): Promise<Response> {
  if (res.ok || (lang === 'en' && locale() === 'en')) return res;
  const body = await res.clone().json().catch(() => null) as { code?: string; error?: string } | null;
  if (!body || typeof body !== 'object') return res;
  const rest: { code?: string; error?: string } = { ...body };
  delete rest.error;
  return json(res.status, SAID.includes(String(body.code)) ? { ...rest, error: errorLine(examCopy(lang), body) } : rest);
}

function SiteSession({ lang, onNeedsPlan, children }: { lang: Lang; onNeedsPlan?: () => void; children: ReactNode }) {
  const needsPlan = useRef(onNeedsPlan);
  needsPlan.current = onNeedsPlan;
  const reader = useRef(lang);
  reader.current = lang;
  // Built once: an exam page reloads its test when the way it calls the server changes.
  const value = useMemo<{ auth: AuthContextType; files: ExamFileFetch }>(() => {
    const apiCall: AuthContextType['apiCall'] = async (endpoint, options = {}) => {
      const path = roomPath(String(endpoint || ''));
      if (!path) return json(404, { error: 'Not found.', code: 'NOT_FOUND' });
      const method = (options.method || 'GET').toUpperCase();
      const write = method !== 'GET' && method !== 'HEAD';
      const res = await fetch(apiUrl(path), {
        method,
        credentials: 'include',
        cache: 'no-store',
        headers: { Accept: 'application/json', ...(write ? { 'Content-Type': 'application/json' } : {}) },
        // The website only takes writes sent as JSON: a write without content still says so.
        body: write ? (typeof options.body === 'string' ? options.body : '{}') : undefined,
        signal: options.signal ?? undefined,
      });
      if (res.status === 403) {
        const body = await res.clone().json().catch(() => null) as { code?: string } | null;
        if (body?.code && NEEDS_PLAN.includes(body.code)) needsPlan.current?.();
      }
      return inReaderWords(res, reader.current);
    };
    const files: ExamFileFetch = (path, init) => {
      const to = roomPath(path);
      return to ? fetch(apiUrl(to), { credentials: 'include', signal: init?.signal }) : Promise.resolve(json(404, { error: 'Not found.' }));
    };
    const auth: AuthContextType = {
      user: null,
      token: null,
      loading: false,
      apiCall,
      login: async () => CLOSED,
      logout: async () => {},
      updateProfile: async () => CLOSED,
      changePassword: async () => CLOSED,
      verifyToken: async () => true,
      refreshUser: async () => true,
      isAuthenticated: true,
      isAdmin: false,
      isTeacher: false,
      isStudent: false,
      isCandidate: false,
      isOrgAdmin: false,
      canViewMonitoring: false,
      isForcePasswordChange: false,
      requestEmailChange: async () => CLOSED,
      verifyEmailChange: async () => CLOSED,
      resendEmailChange: async () => CLOSED,
      requestPasswordReset: async () => CLOSED,
      verifyPasswordReset: async () => CLOSED,
      completePasswordReset: async () => CLOSED,
    };
    return { auth, files };
  }, []);
  return (
    <AuthContext.Provider value={value.auth}>
      <ExamFilesContext.Provider value={value.files}>{children}</ExamFilesContext.Provider>
    </AuthContext.Provider>
  );
}

/** The exam page appears once the Exam Simulator has confirmed the sign-in (as it does when its own pages open). */
function PortalReady({ onLost, children }: { onLost?: () => void; children: ReactNode }) {
  const { loading, user } = useAuth();
  const lost = !loading && !user;
  useEffect(() => { if (lost) onLost?.(); }, [lost, onLost]);
  return loading || lost ? null : <>{children}</>;
}

/**
 * Its props must stay the same between two renders of the page that hosts it
 * (see useExamRoom): a running test must never be redrawn from outside.
 */
export default memo(ExamRoom);

function ExamRoom({ lang, job, via, onClose, onNeedsPlan, onOutOfCredits, onCreditUsed, onSessionLost }: ExamRoomProps) {
  // The exam pages speak the learner's language (they have English and French).
  useState(() => {
    const want = lang === 'fr' ? 'fr' : 'en';
    if (!String(i18n.language || '').toLowerCase().startsWith(want)) void i18n.changeLanguage(want);
    return want;
  });

  const page = job.kind === 'review' ? <AttemptReview attempt={job.attempt ?? { skill: job.skill, id: job.id }} onClose={onClose} />
    : job.kind === 'credits' ? <OutOfCreditsModal open type={job.skill} onClose={onClose} />
      : job.kind === 'ce' ? <CEExam seriesId={job.id} open onClose={onClose} />
        : job.kind === 'co' ? <COQuizTaking seriesId={job.id} onBack={onClose} />
          : job.kind === 'ee' ? (
            <EESimulation combinaisonId={job.id} open onClose={onClose}
              onCreditConsumed={onCreditUsed} onOutOfCredits={() => onOutOfCredits?.('ee')} />
          ) : (
            <EOSimulation open partieId={job.id} onClose={onClose}
              onCreditConsumed={onCreditUsed} onOutOfCredits={() => onOutOfCredits?.('eo')} />
          );

  return (
    <ConfigProvider theme={THEME} getPopupContainer={popupHome}>
      <AntApp component={false}>
        {via === 'portal'
          ? <AuthProvider><PortalReady onLost={onSessionLost}>{page}</PortalReady></AuthProvider>
          : <SiteSession lang={lang} onNeedsPlan={onNeedsPlan}>{page}</SiteSession>}
      </AntApp>
    </ConfigProvider>
  );
}
