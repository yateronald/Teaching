// Calls to /api/learn/habits (backend/routes/learnHabits.js): learning email
// choices, invitations, and the AI conversation partner.
import { siteApi } from '../account/api';
import type { Lang, Level } from '../types';

export interface ReminderPrefs { reminders: boolean; weekly: boolean; tz: string | null; enabled: boolean; first_name?: string }

export const getReminderPrefs = () => siteApi<ReminderPrefs>('/learn/habits/reminders/me');
export const saveReminderPrefs = (patch: Partial<Pick<ReminderPrefs, 'reminders' | 'weekly' | 'tz'>>) =>
  siteApi<ReminderPrefs>('/learn/habits/reminders/me', { method: 'PUT', body: patch });
export const getPrefsByToken = (t: string) => siteApi<ReminderPrefs>(`/learn/habits/reminders/token?t=${encodeURIComponent(t)}`);
export const savePrefsByToken = (t: string, patch: { reminders: boolean; weekly: boolean }) =>
  siteApi<{ ok: true }>('/learn/habits/reminders/token', { method: 'POST', body: { t, ...patch } });

/** The invitation link and counts (the points themselves: ../points/api.ts). */
export interface ReferralInfo {
  code: string;
  link: string;
  invited: number;
  qualified: number;
  clicks: number;
  mode: 'free' | 'premium';
}
export const getReferral = () => siteApi<ReferralInfo>('/learn/habits/referrals/me');
export const claimReferral = (code: string) => siteApi<{ ok: true }>('/learn/habits/referrals/claim', { method: 'POST', body: { code } });

export interface ChatTurn { role: 'me' | 'ai'; text: string }
export interface ChatReply { reply: string; translation: string; correction: string; remaining: number; limit: number }
export interface ChatQuota { allowed: boolean; reason?: 'signin' | 'plan' | 'off'; remaining: number; limit: number }

export const getChatQuota = () => siteApi<ChatQuota>('/learn/habits/conversation/quota');
export const sendChat = (body: { scenario: string; level: Level; lang: Lang; messages: ChatTurn[] }) =>
  siteApi<ChatReply>('/learn/habits/conversation', { method: 'POST', body });

/** The browser's time zone (reminders arrive at the learner's local evening). */
export function browserTimeZone(): string | null {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch { return null; }
}
