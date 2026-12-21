// One account, one sign-in, and up to two platforms: the account's own platform
// (the portal at /app: a student's classes, a teacher's or an administrator's
// tools, a candidate's exams) and the learning platform (the courses, here).
// What an account may open is decided by the server at sign-in; this file only
// names the two platforms and moves between them.
import type { Lang } from '../types';
import { apiUrl } from './api';
import { launchExamPortalWithConfirm } from './billingApi';
import { portalDashboardForRole } from './identity';
import { accountPath } from './paths';

export type Platform = 'portal' | 'learning';

/** What the server sends with a sign-in that opens the account's own platform. */
export interface PortalGrant {
  token: string;
  role: string;
  home: string;
  force_password_change?: boolean;
  signed_out_others?: number;
}

/** The name of the account's own platform, by role. */
export function platformName(role: string, lang: Lang): string {
  const fr = lang === 'fr';
  switch (role) {
    case 'admin': return fr ? 'Plateforme d’administration' : 'Admin platform';
    case 'teacher': return fr ? 'Plateforme professeur' : 'Teacher platform';
    case 'student': return fr ? 'Plateforme élève' : 'Student platform';
    case 'org_admin': return fr ? 'Espace entreprise' : 'Company space';
    default: return fr ? 'Plateforme d’examen' : 'Exam platform';
  }
}
/** A few words on what the account's own platform holds. */
export function platformHint(role: string, lang: Lang): string {
  const fr = lang === 'fr';
  switch (role) {
    case 'admin': return fr ? 'Personnes, classes et réglages' : 'People, classes and settings';
    case 'teacher': return fr ? 'Vos classes et vos élèves' : 'Your classes and students';
    case 'student': return fr ? 'Classes, devoirs et quiz' : 'Classes, homework and quizzes';
    case 'org_admin': return fr ? 'Apprenants et résultats' : 'Learners and results';
    default: return fr ? 'Tests, corrections et résultats' : 'Tests, corrections and results';
  }
}
export const learningName = (lang: Lang) => (lang === 'fr' ? 'Plateforme d’apprentissage' : 'Learning platform');
/** « Switch to student platform ». */
export const switchLabel = (name: string, lang: Lang) =>
  (lang === 'fr' ? `Passer à la ${name.charAt(0).toLowerCase()}${name.slice(1)}` : `Switch to ${name.charAt(0).toLowerCase()}${name.slice(1)}`)
    .replace('à la espace', 'à l’espace');

/** A page of the portal named as the place to return to (`?next=`), or '' when it is anything else. */
export function safePortalNext(raw: string | null | undefined): string {
  const s = String(raw || '');
  if (s.length > 300 || s.includes('//') || s.includes('\\') || s.includes('..')) return '';
  return /^\/app(\/[\w\-/]*)?(\?[\w\-=&%.]*)?$/.test(s) ? s : '';
}

function readToken(): string | null {
  try { return localStorage.getItem('token'); } catch { return null; }
}
export const hasPortalToken = () => !!readToken();
/** The portal sign-in this browser holds, sent with a new sign-in so the server can close it (same account only). */
export const heldPortalToken = (): string | undefined => readToken() || undefined;
/**
 * After a sign-in: the portal sign-in of the account that has just signed in, or
 * none. An earlier one never stays behind: it may be someone else's.
 */
export function storePortalToken(token: string | null) {
  try {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  } catch { /* private mode: the portal will ask to sign in */ }
}

/** True when this device holds a portal sign-in the server still accepts, for this very account. */
export async function portalSessionFor(userId: number): Promise<boolean> {
  const token = readToken();
  if (!token) return false;
  try {
    const res = await fetch(apiUrl('/auth/verify'), { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
    if (!res.ok) return false;
    const body = await res.json().catch(() => null) as { user?: { id?: number } } | null;
    return Number(body?.user?.id) === Number(userId);
  } catch {
    return false;
  }
}

/** The accounts whose own platform can be opened again from the website session, without the password. */
const BRIDGED = new Set(['student', 'candidate']);

/**
 * From the learning platform to the account's own platform. The sign-in already
 * on this device is used when the server still accepts it. Without one, a student
 * or a candidate gets a new one from their website session (same device rule as a
 * sign-in); a teacher or an administrator is asked for their password again.
 */
export async function switchToPortal(lang: Lang, user: { id: number; role: string }): Promise<{ ok: boolean; cancelled?: boolean; error?: string }> {
  if (await portalSessionFor(user.id)) {
    window.location.assign(portalDashboardForRole(user.role));
    return { ok: true };
  }
  if (BRIDGED.has(user.role)) return launchExamPortalWithConfirm(lang);
  window.location.assign(`${accountPath('signIn', lang)}?switch=portal`);
  return { ok: true };
}

/** The same, from a menu: when it cannot be opened, the account page says why. True once the page is leaving. */
export async function switchToPortalFromMenu(lang: Lang, user: { id: number; role: string }): Promise<boolean> {
  const res = await switchToPortal(lang, user);
  if (!res.ok && res.error) window.location.assign(`${accountPath('account', lang)}?portal_error=${encodeURIComponent(res.error)}`);
  return res.ok;
}
