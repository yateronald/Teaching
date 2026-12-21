// Small pieces shared by the Exam pages: skill pictures and colours, level
// chips, error lines, the visitor's invitation, opening the Exam Simulator.
import { useCallback, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AudioOutlined, CustomerServiceOutlined, EditOutlined, ReadOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { SKILLS, dateText, toneFor, type SkillKey } from '../../components/Candidate/candidateModel';
import { launchExamPortalWithConfirm } from '../account/billingApi';
import { accountPath } from '../account/paths';
import type { Lang } from '../types';
import { isApiError } from './api';
import type { ExamCopy } from './copy';

export const SKILL_ICON: Record<SkillKey, ReactNode> = {
  ce: <ReadOutlined />, co: <CustomerServiceOutlined />, ee: <EditOutlined />, eo: <AudioOutlined />,
};

/** The skill's colours, for the styles (--ex-skill, --ex-soft, --ex-line). */
export const skillStyle = (k: SkillKey) => ({
  '--ex-skill': SKILLS[k].color, '--ex-soft': SKILLS[k].soft, '--ex-line': SKILLS[k].line,
}) as CSSProperties;

/** What went wrong, in the learner's words. */
export function errorLine(c: ExamCopy, e: unknown): string {
  if (isApiError(e)) {
    switch (e.code) {
      case 'NETWORK': return c.offline;
      case 'TOO_MANY': return c.tooMany;
      case 'FREE_TESTS_USED': return c.usedUp;
      case 'NO_TEST': return c.notReady;
      case 'PLAN_REQUIRED': return c.planNeeded;
      case 'ALREADY_ACTIVE': case 'PLAN_INCLUDED': case 'PLAN_CURRENT': return c.upAlready;
      case 'PLAN_COVERED': return c.planCovered;
      case 'NO_ATTEMPT': case 'ALREADY_SUBMITTED': return c.gone;
      default: return c.failed;
    }
  }
  return c.failed;
}

export const fmtDate = (iso: string | null | undefined, c: ExamCopy, withYear = true) => dateText(iso, withYear, c.dateLocale);

export function agoOf(iso: string | null | undefined, c: ExamCopy) {
  if (!iso) return '—';
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  return c.ago(days, fmtDate(iso, c));
}

export const clock = (seconds: number) => {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const two = (n: number) => String(n).padStart(2, '0');
  return h ? `${h}:${two(m)}:${two(s % 60)}` : `${two(m)}:${two(s % 60)}`;
};

/** CEFR level and NCLC level side by side; the NCLC chip says how close to the target it is. */
export function LevelChips({ cefr, nclc, target, c, measured = true }: {
  cefr: string | null | undefined; nclc: number | null | undefined; target?: number | null; c: ExamCopy; measured?: boolean;
}) {
  if (!measured) return null;
  return (
    <span className="ex-levels">
      {cefr && <span className="ex-cefr">{cefr}</span>}
      {nclc != null
        ? <span className={`ex-nclc is-${toneFor(nclc, target)}`}>NCLC {nclc}</span>
        : <span className="ex-nclc is-weak">{c.belowNclc4}</span>}
    </span>
  );
}

/** Opens the Exam Simulator (the learner's plan is checked again by the server). */
export function useSimulator(lang: Lang) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const open = useCallback(async (target?: string) => {
    setBusy(true);
    setError('');
    const res = await launchExamPortalWithConfirm(lang, target);
    if (!res.ok) {
      setBusy(false);
      if (!res.cancelled) setError(res.error || '');
    }
  }, [lang]);
  return { busy, error, open };
}

/** A visitor on an Exam page: what a free account gives, and where to sign in. */
export function GuestInvite({ lang, c }: { lang: Lang; c: ExamCopy }) {
  const { pathname } = useLocation();
  return (
    <section className="ex-guest">
      <div className="lp-wrap">
        <div className="ex-guest-card">
          <span className="ex-guest-ico" aria-hidden><SafetyCertificateOutlined /></span>
          <h1>{c.guestTitle}</h1>
          <p>{c.guestText}</p>
          <div className="lp-hero-ctas">
            <Link to={accountPath('signUp', lang, pathname)} className="lp-btn lp-btn-primary">{c.guestSignUp}</Link>
            <Link to={accountPath('signIn', lang, pathname)} className="lp-btn lp-btn-ghost">{c.guestSignIn}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
