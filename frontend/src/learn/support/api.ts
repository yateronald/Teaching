// Calls to /api/learn/support (backend/routes/learnSupport.js). A learner only
// ever receives their own tickets: the server decides that, not this page.
import { siteApi } from '../account/api';
import type { Lang } from '../types';

export type TicketStatus = 'open' | 'received' | 'in_progress' | 'resolved' | 'closed';
export type TicketCategory = 'question' | 'technical' | 'billing' | 'course' | 'exam' | 'account' | 'other';

export interface Ticket {
  /** The ticket number as people see it: "LF-10001". */
  ref: string;
  subject: string;
  category: TicketCategory;
  status: TicketStatus;
  /** Messages from the team this learner has not read yet. */
  unread: number;
  messages: number;
  last_at: string;
  last_by: 'me' | 'support';
  preview: string;
  created_at: string;
  can_reply: boolean;
  can_resolve: boolean;
}

export interface Message {
  id: number;
  by: 'me' | 'support';
  /** A written message, or a line saying the ticket changed status. */
  kind: 'message' | 'status';
  body: string;
  status: TicketStatus | null;
  at: string;
}

export interface Thread { ticket: Ticket; messages: Message[] }

export interface SupportLimits { subjectMin: number; subjectMax: number; descriptionMin: number; descriptionMax: number; messageMax: number }

export interface TicketList {
  tickets: Ticket[];
  unread: number;
  open: number;
  categories: TicketCategory[];
  limits: SupportLimits;
}

/** Used until the server has answered (the server checks the same lengths again). */
export const DEFAULT_LIMITS: SupportLimits = { subjectMin: 3, subjectMax: 120, descriptionMin: 10, descriptionMax: 4000, messageMax: 4000 };
export const CATEGORIES: TicketCategory[] = ['question', 'technical', 'billing', 'course', 'exam', 'account', 'other'];

export const getSupportSummary = () => siteApi<{ ready: boolean; unread: number }>('/learn/support/summary');
export const getTickets = () => siteApi<TicketList>('/learn/support/tickets');
export const getThread = (ref: string) => siteApi<Thread>(`/learn/support/tickets/${encodeURIComponent(ref)}`);

export const createTicket = (input: { subject: string; description: string; category: TicketCategory; lang: Lang; page: string }) =>
  siteApi<Thread>('/learn/support/tickets', { method: 'POST', body: input });

export const sendReply = (ref: string, body: string) =>
  siteApi<Thread>(`/learn/support/tickets/${encodeURIComponent(ref)}/messages`, { method: 'POST', body: { body } });

export const resolveTicket = (ref: string) =>
  siteApi<Thread>(`/learn/support/tickets/${encodeURIComponent(ref)}/resolve`, { method: 'POST', body: {} });
