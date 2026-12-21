// Calls to /api/learn/meetings (backend/routes/learnMeetings.js). A learner only ever
// receives the meetings they were added to and their own requests: the server decides
// that, not this page. A learner cannot create a meeting: they ask for one, offering one
// or more times; our team schedules one of them, or suggests others for the learner to
// confirm (or to answer with new times).
import { siteApi } from '../account/api';

/** Where the learner stands with a meeting: too early, open (15 minutes before), live, over. */
export type JoinState = 'early' | 'open' | 'live' | 'ended' | 'missed';
export type RequestTopic = 'speaking' | 'course' | 'exam' | 'student' | 'other';
/**
 * pending: our team answers; proposed: other times suggested, the learner answers;
 * confirmed: the learner chose one, our team schedules it; then scheduled, or declined
 * (by our team) or cancelled (by the learner).
 */
export type RequestStatus = 'pending' | 'proposed' | 'confirmed' | 'scheduled' | 'declined' | 'cancelled';

export interface LearnerMeeting {
  id: number;
  title: string;
  description: string | null;
  status: 'scheduled' | 'waiting' | 'active' | 'ended';
  scheduled_start: string;
  scheduled_end: string;
  started_at: string | null;
  ended_at: string | null;
  host_name: string | null;
  host_role: 'admin' | 'teacher';
  join: JoinState;
  can_join: boolean;
}

export interface MeetingRequest {
  id: number;
  topic: RequestTopic;
  subject: string;
  message: string | null;
  /** The times the learner offers (UTC, in order). */
  slots: string[];
  duration_minutes: number;
  /** The learner's own time zone (IANA), as they chose it. */
  timezone: string;
  status: RequestStatus;
  /** Other times our team suggests, with a word (the latest suggestion). */
  proposed: { slots: string[]; note: string | null; at: string } | null;
  /** The suggested time the learner confirmed. */
  confirmed_start: string | null;
  confirmed_at: string | null;
  /** When the learner last offered new times. */
  retimed_at: string | null;
  /** The team's answer, when the request was declined. */
  admin_note: string | null;
  meeting_id: number | null;
  /** The meeting it became (while the learner is in it). */
  meeting: { scheduled_start: string; scheduled_end: string } | null;
  created_at: string;
  updated_at: string;
  handled_at: string | null;
}

export interface MeetingLimits {
  subjectMin: number; subjectMax: number; messageMax: number; pendingMax: number;
  /** The earliest time that can be asked for, in minutes from now. */
  leadMinutes: number;
  daysAhead: number;
  /** How many times one request may offer. */
  slotsMax: number;
  durations: number[];
}

export interface MeetingList {
  meetings: LearnerMeeting[];
  requests: MeetingRequest[];
  topics: RequestTopic[];
  limits: MeetingLimits;
  now: string;
}

/** Used until the server has answered (the server checks everything again). */
export const DEFAULT_LIMITS: MeetingLimits = {
  subjectMin: 4, subjectMax: 160, messageMax: 1500, pendingMax: 3, leadMinutes: 60, daysAhead: 90, slotsMax: 6, durations: [15, 30, 45, 60, 90],
};
export const TOPICS: RequestTopic[] = ['speaking', 'course', 'exam', 'student', 'other'];

export const getMeetingSummary = () => siteApi<{ ready: boolean; live: number; upcoming: number; answer?: number }>('/learn/meetings/summary');
export const getMeetings = () => siteApi<MeetingList>('/learn/meetings');

export const askForMeeting = (input: {
  topic: RequestTopic; subject: string; message: string; slots: string[]; duration_minutes: number; timezone: string;
}) => siteApi<{ request: MeetingRequest }>('/learn/meetings/requests', { method: 'POST', body: input });

export const cancelRequest = (id: number) =>
  siteApi<{ request: MeetingRequest }>(`/learn/meetings/requests/${id}/cancel`, { method: 'POST', body: {} });

/** Accepts one of the times our team suggested. */
export const confirmTime = (id: number, start: string) =>
  siteApi<{ request: MeetingRequest }>(`/learn/meetings/requests/${id}/confirm`, { method: 'POST', body: { start } });

/** Offers new times instead: the request goes back to our team. */
export const offerTimes = (id: number, input: { slots: string[]; timezone: string }) =>
  siteApi<{ request: MeetingRequest }>(`/learn/meetings/requests/${id}/times`, { method: 'PUT', body: input });

/** The way in: a guest pass of that meeting, already admitted (never a code or a passcode to type). */
export const getPass = (id: number) =>
  siteApi<{ code: string; guest_token: string; display_name: string; email: string }>(`/learn/meetings/${id}/pass`, { method: 'POST', body: {} });
