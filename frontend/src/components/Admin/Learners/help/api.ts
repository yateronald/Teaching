// Admin → Online courses → Support and Feedback: the calls and the shapes
// (backend/routes/adminLearnSupport.js, adminLearnFeedback.js).
import { call } from '../../../Org/orgModel';

type ApiCall = Parameters<typeof call>[0];

/* ── Support ── */
export type TicketStatus = 'open' | 'received' | 'in_progress' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'normal' | 'high';
export type TicketView = 'active' | 'unread' | 'resolved' | 'closed' | 'archived' | 'all';
export const VIEWS: TicketView[] = ['active', 'unread', 'resolved', 'closed', 'archived', 'all'];

export interface AdminTicket {
  id: number;
  ref: string;
  subject: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  lang: string | null;
  /** Messages of the learner no administrator has read. */
  unread: number;
  /** Answers the learner has not read yet. */
  learner_unread: number;
  messages: number;
  last_at: string;
  last_by: 'learner' | 'admin' | null;
  preview: string;
  first_reply_at: string | null;
  resolved_at: string | null;
  closed_at: string | null;
  archived: boolean;
  archived_at: string | null;
  created_at: string;
  learner: { id: number; name: string; email: string };
}

export interface AdminMessage {
  id: number;
  role: 'learner' | 'admin';
  /** message: said to the other side; status: a change of status; note: between administrators only. */
  kind: 'message' | 'status' | 'note';
  body: string;
  status: TicketStatus | null;
  at: string;
  author: string | null;
}

export interface SupportAlerts { unread: number; tickets: number; waiting: number }

export interface AdminThread {
  read: boolean;
  ticket: AdminTicket & {
    context: { plan?: string | null; page?: string | null; browser?: string | null };
    learner: AdminTicket['learner'] & {
      role: string;
      country: string | null;
      since: string;
      plans: { tier: string; until: string | null }[];
      others: { ref: string; subject: string; status: TicketStatus; created_at: string }[];
    };
  };
  messages: AdminMessage[];
  alerts: SupportAlerts;
}

export interface AdminTicketList {
  tickets: AdminTicket[];
  total: number;
  page: number;
  pageSize: number;
  counts: Partial<Record<TicketView, number>>;
  categories: string[];
  statuses: TicketStatus[];
  alerts: SupportAlerts;
}

const BASE = '/admin/learn-support';

export const supportApi = (api: ApiCall) => ({
  list: (q: { view: TicketView; q: string; category: string; page: number }) => {
    const p = new URLSearchParams({ view: q.view, page: String(q.page) });
    if (q.q) p.set('q', q.q);
    if (q.category) p.set('category', q.category);
    return call<AdminTicketList>(api, `${BASE}/tickets?${p}`);
  },
  /** Opening a conversation marks it read; `peek` leaves it unread. */
  thread: (id: number, peek = false) => call<AdminThread>(api, `${BASE}/tickets/${id}${peek ? '?peek=1' : ''}`),
  reply: (id: number, body: string, status?: 'resolved' | 'closed') =>
    call<AdminThread>(api, `${BASE}/tickets/${id}/messages`, 'POST', status ? { body, status } : { body }),
  note: (id: number, body: string) => call<AdminThread>(api, `${BASE}/tickets/${id}/messages`, 'POST', { body, note: true }),
  status: (id: number, status: TicketStatus) => call<AdminThread>(api, `${BASE}/tickets/${id}/status`, 'POST', { status }),
  archive: (id: number, archived: boolean) => call<AdminThread>(api, `${BASE}/tickets/${id}/archive`, 'POST', { archived }),
  priority: (id: number, priority: TicketPriority) => call<AdminThread>(api, `${BASE}/tickets/${id}/priority`, 'POST', { priority }),
  unread: (id: number) => call<AdminThread>(api, `${BASE}/tickets/${id}/unread`, 'POST', {}),
});

/* ── Feedback ── */
export type FeedbackKind = 'feedback' | 'feature' | 'course';
export type FeedbackStatus = 'new' | 'read' | 'planned' | 'done' | 'declined';

export interface FeedbackItem {
  id: number;
  kind: FeedbackKind;
  rating: number | null;
  comment: string;
  /** page: sent from the Feedback page; prompt: an answer to the window that asks. */
  source: 'page' | 'prompt';
  lang: string | null;
  status: FeedbackStatus;
  note: string;
  context: { plan?: string | null; page?: string | null };
  reviewed_at: string | null;
  created_at: string;
  learner: { id: number; name: string; email: string };
}

export interface FeedbackSummary {
  total: number;
  fresh: number;
  last30: number;
  kinds: Record<FeedbackKind, number>;
  rated: number;
  average: number | null;
  average30: number | null;
  stars: { stars: number; n: number }[];
  prompt: { shown: number; answered: number; opted_out: number };
}

export interface FeedbackList {
  items: FeedbackItem[];
  total: number;
  page: number;
  pageSize: number;
  summary: FeedbackSummary;
  kinds: FeedbackKind[];
  statuses: FeedbackStatus[];
}

export const feedbackApi = (api: ApiCall) => ({
  list: (q: { kind: string; rating: string; status: string; q: string; page: number }) => {
    const p = new URLSearchParams({ page: String(q.page) });
    if (q.kind) p.set('kind', q.kind);
    if (q.rating) p.set('rating', q.rating);
    if (q.status) p.set('status', q.status);
    if (q.q) p.set('q', q.q);
    return call<FeedbackList>(api, `/admin/learn-feedback?${p}`);
  },
  review: (id: number, change: { status?: FeedbackStatus; note?: string }) =>
    call<{ id: number; status: FeedbackStatus; note: string; alerts: { waiting: number } }>(api, `/admin/learn-feedback/${id}`, 'POST', change),
});

/* ── Words and dates shared by the two pages ── */
export const STATUS_LABEL: Record<TicketStatus, string> = {
  open: 'Waiting', received: 'Received', in_progress: 'In progress', resolved: 'Resolved', closed: 'Closed',
};
export const CATEGORY_LABEL: Record<string, string> = {
  question: 'Question', technical: 'Technical problem', billing: 'Payment & plan', course: 'Courses',
  exam: 'Exam practice', account: 'Account', other: 'Other',
};
export const PLAN_LABEL: Record<string, string> = {
  free: 'Free', trial: 'Free trial', visitor: 'Visitor', standard: 'Standard', exam: 'Exam', premium: 'Premium',
};
export const ROLE_LABEL: Record<string, string> = {
  learner: 'Website learner', student: 'Student', candidate: 'Company candidate', org_admin: 'Company manager',
  teacher: 'Teacher', admin: 'Administrator',
};

const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const DAY_SHORT = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const TIME = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });

export const dayOf = (iso: string) => DAY.format(new Date(iso));
export const timeOf = (iso: string) => TIME.format(new Date(iso));
export const stampOf = (iso: string) => `${DAY.format(new Date(iso))}, ${TIME.format(new Date(iso))}`;

/** "now", "12 min", "3 h", "2 d", then the date. */
export function agoOf(iso: string, now = Date.now()): string {
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (s < 60) return 'now';
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  if (s < 86_400) return `${Math.floor(s / 3600)} h`;
  if (s < 7 * 86_400) return `${Math.floor(s / 86_400)} d`;
  return DAY_SHORT.format(new Date(iso));
}
