// Shared words and shapes of the meeting people and requests (administrators' meeting page).
import type { ReactNode } from 'react';

export interface PersonOption { id: number; first_name: string; last_name: string; email?: string; role: string }
export interface PickedPerson { value: number; label: ReactNode; title?: string }

export const nameOf = (p: { first_name?: string; last_name?: string; email?: string }) =>
  `${p.first_name || ''} ${p.last_name || ''}`.trim() || p.email || 'Someone';
export const roleWord = (role: string) => (role === 'student' ? 'Student' : role === 'learner' ? 'Learner' : role);

export function personLabel(p: PersonOption): PickedPerson {
  return {
    value: p.id,
    title: nameOf(p),
    label: (
      <span className="ml-person-opt">
        <span>{nameOf(p)}</span>
        <span className={`ml-role is-${p.role}`}>{roleWord(p.role)}</span>
      </span>
    ),
  };
}

/**
 * pending: new, or new times from the learner (the team answers) · proposed: the team suggested
 * times (the learner answers) · confirmed: the learner chose one (the team schedules it).
 */
export type RequestStatus = 'pending' | 'proposed' | 'confirmed' | 'scheduled' | 'declined' | 'cancelled';
export const OPEN_STATUSES: RequestStatus[] = ['pending', 'proposed', 'confirmed'];

export interface MeetingRequest {
  id: number;
  topic: 'speaking' | 'course' | 'exam' | 'student' | 'other';
  subject: string;
  message: string | null;
  /** The first of `slots` (kept for older screens). */
  preferred_start: string;
  /** The times the learner offered, sorted (ISO). */
  slots: string[];
  duration_minutes: number;
  timezone: string;
  status: RequestStatus;
  admin_note: string | null;
  /** The times the team suggested, last suggestion. */
  proposed: null | { slots: string[]; note: string | null; at: string; by_name: string | null };
  /** The suggested time the learner confirmed. */
  confirmed_start: string | null;
  confirmed_at: string | null;
  /** When the learner last sent new times. */
  retimed_at: string | null;
  created_at: string;
  updated_at: string;
  handled_at: string | null;
  handled_by_name: string | null;
  person: { id: number; name: string; email: string; role: string; lang: 'en' | 'fr'; active: boolean };
  meeting: null | { id: number; title: string; scheduled_start: string; scheduled_end: string; status: string; host_name: string | null };
}

export const TOPIC_LABEL: Record<MeetingRequest['topic'], string> = {
  speaking: 'Speaking practice', course: 'Course question', exam: 'TCF preparation', student: 'Becoming a student', other: 'Other',
};
