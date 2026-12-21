// Support: the learner's tickets. Three views of one page, chosen by the
// address so a link (the "you have an answer" email) lands on the right one:
//   (nothing)          the list of tickets, as a table
//   ?ticket=LF-10001   one ticket: the conversation, the reply, its details
//   ?new=1             the form of a new ticket
//   ?new=1&category=billing&plan=premium&period=quarterly
//                      the same form, already written for a plan that cannot be paid online (planTicket.ts)
import { dateTag } from '../../locale/core';
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  CheckOutlined, CustomerServiceOutlined, LoadingOutlined, MessageOutlined, PlusOutlined, SafetyCertificateOutlined,
} from '@ant-design/icons';
import { PERIOD_MONTHS } from '../account/billingApi';
import { accountPath } from '../account/paths';
import { missingHalf } from '../account/planRules';
import { useAccount } from '../account/store';
import { habitPath } from '../paths';
import { LearnShell, useMounted } from '../shell';
import type { Lang } from '../types';
import { EmptyState, PageHead, PageTabs } from '../workspace/Page';
import {
  CATEGORIES, DEFAULT_LIMITS, createTicket, getThread, getTickets, resolveTicket, sendReply,
  type Message, type SupportLimits, type Thread, type Ticket, type TicketCategory, type TicketList, type TicketStatus,
} from './api';
import { supportCopy, supportError, type SupportCopy } from './copy';
import { readTicketPrefill, type TicketPrefill } from './planTicket';
import { SUPPORT_CHANGED, setSupportUnread } from './store';
import './support.css';

type PageState = 'loading' | 'ready' | 'signin' | 'unavailable' | 'error';
type Filter = 'all' | 'open' | 'done';
interface Me { name: string; initials: string }

const DONE: TicketStatus[] = ['resolved', 'closed'];

/** "5 minutes ago", "yesterday", then the date. */
function agoText(lang: Lang, iso: string, now: number) {
  const then = new Date(iso).getTime();
  if (!then) return '';
  const s = Math.max(0, Math.round((now - then) / 1000));
  if (s >= 7 * 86400 || typeof Intl.RelativeTimeFormat === 'undefined') {
    return new Intl.DateTimeFormat(dateTag(lang, 'en', 'fr'), { day: 'numeric', month: 'short', year: now - then > 300 * 86400e3 ? 'numeric' : undefined }).format(then);
  }
  const rtf = new Intl.RelativeTimeFormat(dateTag(lang, 'en', 'fr'), { numeric: 'auto', style: 'short' });
  if (s < 60) return rtf.format(0, 'second');
  if (s < 3600) return rtf.format(-Math.floor(s / 60), 'minute');
  if (s < 86400) return rtf.format(-Math.floor(s / 3600), 'hour');
  return rtf.format(-Math.floor(s / 86400), 'day');
}
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const timeOf = (lang: Lang, iso: string) => new Intl.DateTimeFormat(dateTag(lang, 'en', 'fr'), { hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
const dateOf = (lang: Lang, iso: string) => new Intl.DateTimeFormat(dateTag(lang, 'en', 'fr'), { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
/** "Today, 14:32", "Yesterday, 09:10", then "19 Dec 2026, 14:32". */
function stampOf(lang: Lang, iso: string, c: SupportCopy) {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const day = dayKey(d) === dayKey(today) ? c.today
    : dayKey(d) === dayKey(yesterday) ? c.yesterday
    : new Intl.DateTimeFormat(dateTag(lang, 'en', 'fr'), { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
  return `${day}, ${timeOf(lang, iso)}`;
}

/** The status of a ticket: a dot and a word, as on the payments page. */
function Status({ status, c }: { status: TicketStatus; c: SupportCopy }) {
  return <span className={`tk-status is-${status}`}>{c.status[status]}</span>;
}

export default function SupportPage({ lang }: { lang: Lang }) {
  const c = supportCopy(lang);
  const account = useAccount();
  const mounted = useMounted();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const ref = (params.get('ticket') || '').toUpperCase() || null;
  const composing = !ref && params.get('new') === '1';
  const show = params.get('show');
  const filter: Filter = show === 'open' || show === 'done' ? show : 'all';
  const userId = account.user?.id ?? null;
  const here = habitPath('support', lang);

  const [list, setList] = useState<TicketList | null>(null);
  const [state, setState] = useState<PageState>('loading');
  const [notice, setNotice] = useState<string | null>(null);
  const [now, setNow] = useState(0);

  const load = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await getTickets();
      setList(data);
      setSupportUnread(userId, data.unread);
      setNow(Date.now());
      setState('ready');
    } catch (err) {
      const e = err as { status?: number; code?: string };
      if (e.status === 401) setState('signin');
      else if (e.code === 'NOT_READY') setState('unavailable');
      else setState(s => (s === 'ready' ? s : 'error'));
    }
  }, [userId]);

  useEffect(() => {
    if (!mounted || account.status === 'unknown') return;
    if (!userId) { setState('signin'); return; }
    void load();
  }, [mounted, account.status, userId, load]);

  // An answer arrives while the page is open: the server says so at once (a live event); a slow
  // check covers a browser without live events.
  useEffect(() => {
    if (!userId) return;
    const refresh = () => { void load(); };
    const tick = window.setInterval(() => { if (document.visibilityState === 'visible') void load(); }, 60 * 1000);
    window.addEventListener(SUPPORT_CHANGED, refresh);
    return () => { window.clearInterval(tick); window.removeEventListener(SUPPORT_CHANGED, refresh); };
  }, [userId, load]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 8000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const tickets = list?.tickets ?? [];
  const shown = useMemo(() => tickets.filter(t => filter === 'all' || (filter === 'done') === DONE.includes(t.status)), [tickets, filter]);
  const counts = useMemo(() => ({
    all: tickets.length,
    open: tickets.filter(t => !DONE.includes(t.status)).length,
    done: tickets.filter(t => DONE.includes(t.status)).length,
  }), [tickets]);
  const current = ref ? tickets.find(t => t.ref === ref) ?? null : null;
  const limits = list?.limits ?? DEFAULT_LIMITS;
  const user = account.user;
  const me: Me = useMemo(() => {
    const name = [user?.first_name, user?.last_name].filter(Boolean).join(' ').trim();
    const initials = ((user?.first_name?.[0] || '') + (user?.last_name?.[0] || '') || user?.email?.[0] || '?').toUpperCase();
    return { name: name || c.you, initials };
  }, [user?.first_name, user?.last_name, user?.email, c.you]);
  const seo = { title: `${c.title} · Learn French with Natives`, description: c.sub, path: here, noindex: true };
  const ready = state === 'ready' && !!list;

  return (
    <LearnShell lang={lang} alternates={{ en: habitPath('support', 'en'), fr: habitPath('support', 'fr') }} seo={seo}>
      {state === 'signin' ? <Guest lang={lang} c={c} /> : (
        <section className="tk-page">
          <div className="lp-wrap ws-section">
            {ready && ref ? (
              <TicketView key={ref} lang={lang} c={c} refId={ref} listed={current} limits={limits} back={here} me={me} notice={notice} onChanged={load} />
            ) : ready && composing ? (
              <NewTicket lang={lang} c={c} limits={limits} userId={userId!} back={here}
                prefill={readTicketPrefill(params)} half={missingHalf(account.access)}
                onCreated={thread => {
                  setNotice(c.created(thread.ticket.ref));
                  void load();
                  navigate(`${here}?ticket=${thread.ticket.ref}`, { replace: true });
                }} />
            ) : (
              <>
                <PageHead title={c.title} sub={c.sub}>
                  {ready && tickets.length > 0 && <Link className="ws-btn is-primary" to={`${here}?new=1`}><PlusOutlined aria-hidden /> {c.newTicket}</Link>}
                </PageHead>

                {state === 'loading' && <Skeleton />}
                {state === 'error' && (
                  <EmptyState icon={<CustomerServiceOutlined />} title={c.loadError}>
                    <button type="button" className="ws-btn is-primary" onClick={() => { setState('loading'); void load(); }}>{c.retry}</button>
                  </EmptyState>
                )}
                {state === 'unavailable' && <EmptyState icon={<CustomerServiceOutlined />} title={c.notReady} text={c.notReadyText} />}

                {ready && tickets.length === 0 && (
                  <EmptyState icon={<MessageOutlined />} title={c.emptyTitle} text={c.emptyText}>
                    <Link className="ws-btn is-primary" to={`${here}?new=1`}><PlusOutlined aria-hidden /> {c.newTicket}</Link>
                  </EmptyState>
                )}

                {ready && tickets.length > 0 && (
                  <>
                    <PageTabs label={c.allTickets} active={filter} tabs={[
                      { id: 'all', label: c.filterAll, to: here, count: counts.all },
                      { id: 'open', label: c.filterOpen, to: `${here}?show=open`, count: counts.open },
                      { id: 'done', label: c.filterDone, to: `${here}?show=done`, count: counts.done },
                    ]} />
                    <div className="tk-list">
                      {shown.length === 0 ? <p className="tk-none">{c.emptyFilter}</p> : (
                        <div className="tk-table">
                          <div className="tk-thead" aria-hidden>
                            <span>{c.subject}</span><span>{c.col.number}</span><span>{c.col.category}</span><span>{c.col.updated}</span><span>{c.col.status}</span>
                          </div>
                          <ul>
                            {shown.map(t => (
                              <li key={t.ref}>
                                <Link to={`${here}?ticket=${t.ref}`} className={`tk-tr${t.unread ? ' is-unread' : ''}`}>
                                  <span className="tk-td-subject">
                                    <span className="tk-subject">
                                      <strong>{t.subject}</strong>
                                      {t.unread > 0 && <b className="tk-badge" aria-label={c.unread(t.unread)}>{t.unread > 99 ? '99+' : t.unread}</b>}
                                    </span>
                                    <small>{t.last_by === 'support' ? c.teamShort : c.you}: {t.preview}</small>
                                  </span>
                                  <span className="tk-td-ref">{t.ref}</span>
                                  <span className="tk-td-topic">{c.category[t.category]}</span>
                                  <time className="tk-td-when" dateTime={t.last_at}>{agoText(lang, t.last_at, now)}</time>
                                  <span className="tk-td-status"><Status status={t.status} c={c} /></span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </section>
      )}
    </LearnShell>
  );
}

// ── A new ticket ─────────────────────────────────────────────────────────────

const draftKey = (userId: number) => `lfwn-support-draft:${userId}`;

function NewTicket({ lang, c, limits, userId, back, prefill, half, onCreated }: {
  lang: Lang; c: SupportCopy; limits: SupportLimits; userId: number; back: string;
  /** What the link that opened the form asks it to hold (planTicket.ts), or null. */
  prefill: TicketPrefill | null;
  /** The half of Premium the learner does not hold yet, if they hold the other one (account/planRules.ts). */
  half: 'standard' | 'exam' | null;
  onCreated: (thread: Thread) => void;
}) {
  const { state: from } = useLocation();
  const navigate = useNavigate();
  const [category, setCategory] = useState<TicketCategory>('question');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  // The text was written for a plan the learner asked for: the page says what to do with it.
  const [planAsked, setPlanAsked] = useState(false);
  const [errors, setErrors] = useState<{ subject?: string; description?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);
  const subjectRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  // What was being written is kept while this tab is open: a wrong click does not lose it.
  // A link asking for a plan that cannot be paid online (planTicket.ts) wins over that older
  // draft. The address then becomes the plain form again, so that reloading the page keeps
  // what the learner changed (the draft) instead of writing the text once more.
  useEffect(() => {
    if (prefill?.plan) {
      const months = prefill.period ? PERIOD_MONTHS[prefill.period] : null;
      const adding = half === prefill.plan;
      setCategory(prefill.category ?? 'billing');
      setSubject(c.planAsk.subject(prefill.plan, months, adding).slice(0, limits.subjectMax));
      setDescription(c.planAsk.description(prefill.plan, months, adding).slice(0, limits.descriptionMax));
      setPlanAsked(true);
    } else {
      try {
        const saved = JSON.parse(sessionStorage.getItem(draftKey(userId)) || 'null') as { category?: TicketCategory; subject?: string; description?: string } | null;
        if (saved) {
          if (saved.category && CATEGORIES.includes(saved.category)) setCategory(saved.category);
          if (typeof saved.subject === 'string') setSubject(saved.subject.slice(0, limits.subjectMax));
          if (typeof saved.description === 'string') setDescription(saved.description.slice(0, limits.descriptionMax));
        }
      } catch { /* nothing kept */ }
      // A link naming the topic only keeps the draft's text.
      if (prefill?.category) setCategory(prefill.category);
    }
    if (prefill) navigate(`${back}?new=1`, { replace: true, state: from });
    subjectRef.current?.focus();
    // Read once, when the form opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);
  useEffect(() => {
    try {
      if (subject || description) sessionStorage.setItem(draftKey(userId), JSON.stringify({ category, subject, description }));
      else sessionStorage.removeItem(draftKey(userId));
    } catch { /* private window */ }
  }, [userId, category, subject, description]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const next: typeof errors = {};
    if (subject.trim().length < limits.subjectMin) next.subject = c.errSubject(limits.subjectMin);
    if (description.trim().length < limits.descriptionMin) next.description = c.errDescription(limits.descriptionMin);
    setErrors(next);
    if (next.subject) { subjectRef.current?.focus(); return; }
    if (next.description) { descriptionRef.current?.focus(); return; }
    setBusy(true);
    try {
      // The page the learner came from (a link "Contact support" may say so), else this one.
      const page = typeof (from as { from?: unknown } | null)?.from === 'string' ? (from as { from: string }).from : window.location.pathname;
      const thread = await createTicket({ subject: subject.trim(), description: description.trim(), category, lang, page });
      try { sessionStorage.removeItem(draftKey(userId)); } catch { /* private window */ }
      onCreated(thread);
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code === 'SUBJECT_REQUIRED') { setErrors({ subject: supportError(c, err) }); subjectRef.current?.focus(); }
      else if (code === 'DESCRIPTION_REQUIRED') { setErrors({ description: supportError(c, err) }); descriptionRef.current?.focus(); }
      else setErrors({ form: supportError(c, err) });
      setBusy(false);
    }
  };

  return (
    <>
      <PageHead title={c.formTitle} sub={planAsked ? c.planAsk.intro : c.formSub} back={{ to: back, label: c.back }} />
      <div className="tk-view">
        <form className="tk-panel tk-form" onSubmit={submit} noValidate>
          <div className="tk-field">
            <label htmlFor="tk-topic">{c.about}</label>
            <span className="tk-select">
              <select id="tk-topic" value={category} onChange={e => setCategory(e.target.value as TicketCategory)}>
                {CATEGORIES.map(k => <option key={k} value={k}>{c.category[k]}</option>)}
              </select>
            </span>
          </div>

          <div className="tk-field">
            <label htmlFor="tk-subject">{c.subject} <span aria-hidden>*</span></label>
            <input id="tk-subject" ref={subjectRef} type="text" value={subject} maxLength={limits.subjectMax} required autoComplete="off"
              placeholder={c.subjectPlaceholder} aria-invalid={!!errors.subject} aria-describedby="tk-subject-help"
              onChange={e => { setSubject(e.target.value); if (errors.subject) setErrors(x => ({ ...x, subject: undefined })); }} />
            <p id="tk-subject-help" className={`tk-help${errors.subject ? ' is-error' : ''}`} role={errors.subject ? 'alert' : undefined}>
              <span>{errors.subject || c.subjectHint}</span><span className="tk-counter">{subject.length}/{limits.subjectMax}</span>
            </p>
          </div>

          <div className="tk-field">
            <label htmlFor="tk-description">{c.description} <span aria-hidden>*</span></label>
            <textarea id="tk-description" ref={descriptionRef} value={description} maxLength={limits.descriptionMax} rows={8} required
              placeholder={c.descriptionPlaceholder} aria-invalid={!!errors.description} aria-describedby="tk-description-help"
              onChange={e => { setDescription(e.target.value); if (errors.description) setErrors(x => ({ ...x, description: undefined })); }} />
            <p id="tk-description-help" className={`tk-help${errors.description ? ' is-error' : ''}`} role={errors.description ? 'alert' : undefined}>
              <span>{errors.description || (planAsked ? c.planAsk.hint : c.descriptionHint)}</span><span className="tk-counter">{description.length}/{limits.descriptionMax}</span>
            </p>
          </div>

          {errors.form && <p className="tk-error" role="alert">{errors.form}</p>}
          <div className="tk-form-actions">
            <button type="submit" className="ws-btn is-primary" disabled={busy}>
              {busy && <LoadingOutlined aria-hidden />} {busy ? c.sending : c.send}
            </button>
            <Link className="ws-btn is-ghost" to={back}>{c.cancel}</Link>
          </div>
        </form>

        <aside className="tk-panel tk-side">
          <h2>{c.tipsTitle}</h2>
          <ul className="tk-tips">{c.tips.map(t => <li key={t}>{t}</li>)}</ul>
          <p className="tk-privacy"><SafetyCertificateOutlined aria-hidden /> {c.privacy}</p>
        </aside>
      </div>
    </>
  );
}

// ── One ticket ───────────────────────────────────────────────────────────────

function TicketView({ lang, c, refId, listed, limits, back, me, notice, onChanged }: {
  lang: Lang; c: SupportCopy; refId: string; listed: Ticket | null; limits: SupportLimits; back: string; me: Me;
  notice: string | null; onChanged: () => void | Promise<void>;
}) {
  const [thread, setThread] = useState<Thread | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing' | 'error'>('loading');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState<'send' | 'resolve' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const loading = useRef(false);

  const load = useCallback(async (quiet = false) => {
    if (loading.current) return;
    loading.current = true;
    try {
      const data = await getThread(refId);
      setThread(data);
      setState('ready');
      // Reading it cleared its unread number: the list and the menu follow.
      if (!quiet) void onChanged();
    } catch (err) {
      const e = err as { status?: number };
      setState(s => (s === 'ready' ? s : e.status === 404 ? 'missing' : 'error'));
    } finally {
      loading.current = false;
    }
  }, [refId, onChanged]);

  useEffect(() => { void load(); }, [load]);

  // The list was read again and says this ticket moved (a new answer, another status): read it again.
  const stamp = listed ? `${listed.last_at}|${listed.status}|${listed.unread > 0}` : '';
  useEffect(() => {
    if (!thread || !listed) return;
    const mine = thread.ticket;
    if (listed.unread > 0 || listed.last_at !== mine.last_at || listed.status !== mine.status) void load(listed.unread === 0);
    // Only when the list changes, not when this conversation does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stamp]);

  // The newest message is the one to read: a long conversation opens at its end, where the reply is
  // written, and follows a new message.
  const count = thread?.messages.length ?? 0;
  const seen = useRef(0);
  useEffect(() => {
    const first = seen.current === 0;
    if (count && (first ? count > 3 : count > seen.current)) end.current?.scrollIntoView({ block: 'end' });
    seen.current = count;
  }, [count]);

  const send = async () => {
    const body = text.trim();
    if (!body || busy || !thread) return;
    setBusy('send');
    setError(null);
    try {
      setThread(await sendReply(refId, body));
      setText('');
      void onChanged();
    } catch (err) {
      setError(supportError(c, err));
      if ((err as { code?: string }).code === 'TICKET_CLOSED') void load(true);
    } finally {
      setBusy(null);
    }
  };
  const resolve = async () => {
    if (busy) return;
    setBusy('resolve');
    setError(null);
    try {
      setThread(await resolveTicket(refId));
      setConfirm(false);
      void onChanged();
    } catch (err) {
      setError(supportError(c, err));
    } finally {
      setBusy(null);
    }
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); void send(); }
  };

  const goBack = { to: back, label: c.back };
  if (state === 'loading') {
    return (
      <>
        <PageHead title={listed?.subject || refId} back={goBack} />
        <Skeleton thread />
      </>
    );
  }
  if (state === 'missing' || state === 'error' || !thread) {
    return (
      <>
        <PageHead title={refId} back={goBack} />
        <EmptyState icon={<MessageOutlined />} title={state === 'missing' ? c.notFound : c.loadError}>
          {state === 'missing'
            ? <Link className="ws-btn is-primary" to={back}>{c.allTickets}</Link>
            : <button type="button" className="ws-btn is-primary" onClick={() => { setState('loading'); void load(); }}>{c.retry}</button>}
        </EmptyState>
      </>
    );
  }

  const { ticket, messages } = thread;
  const answered = messages.some(m => m.by === 'support' && m.kind === 'message');
  const closed = ticket.status === 'closed';
  return (
    <>
      <PageHead title={ticket.subject} back={goBack}
        sub={`${ticket.ref} · ${c.category[ticket.category]} · ${c.opened(dateOf(lang, ticket.created_at))}`}>
        {/* Beside the title only while the details panel is under the conversation (narrow window). */}
        <span className="tk-head-status"><Status status={ticket.status} c={c} /></span>
      </PageHead>
      {notice && <p className="tk-notice" role="status"><CheckOutlined aria-hidden /> {notice}</p>}

      <div className="tk-view">
        <article className="tk-panel tk-thread">
          <ol className="tk-timeline" role="log" aria-live="polite" aria-label={ticket.subject}>
            {messages.map((m: Message) => (m.kind === 'status' && m.status ? (
              <li key={m.id} className={`tk-event is-${m.status}`}>
                <i aria-hidden />
                <span>{c.statusLine(m.status, m.by)}</span>
                <time dateTime={m.at}>{stampOf(lang, m.at, c)}</time>
              </li>
            ) : (
              <li key={m.id} className={`tk-entry is-${m.by}`}>
                <span className="tk-ava" aria-hidden>{m.by === 'me' ? me.initials : <CustomerServiceOutlined />}</span>
                <div className="tk-comment">
                  <p className="tk-comment-head">
                    <b>{m.by === 'me' ? me.name : c.team}</b>
                    {m.by === 'me' && me.name !== c.you && <span>{c.you}</span>}
                    <time dateTime={m.at}>{stampOf(lang, m.at, c)}</time>
                  </p>
                  <p className="tk-comment-body">{m.body}</p>
                </div>
              </li>
            )))}
          </ol>

          <div className="tk-end" ref={end}>
            {closed ? (
              <div className="tk-closed">
                <p>{c.closedNote}</p>
                <Link className="ws-btn is-primary" to={`${back}?new=1`}><PlusOutlined aria-hidden /> {c.newTicket}</Link>
              </div>
            ) : (
              <form className="tk-reply" onSubmit={e => { e.preventDefault(); void send(); }}>
                <span className="tk-ava" aria-hidden>{me.initials}</span>
                <div className="tk-reply-box">
                  <label htmlFor="tk-reply">{c.reply}</label>
                  <textarea id="tk-reply" value={text} rows={4} maxLength={limits.messageMax} placeholder={c.replyPlaceholder} aria-describedby="tk-reply-note"
                    onChange={e => { setText(e.target.value); if (error) setError(null); }} onKeyDown={onKey} />
                  <p id="tk-reply-note" className="tk-help">
                    <span>{ticket.status === 'resolved' ? c.resolvedNote : answered ? c.statusHint[ticket.status] : c.waitingNote}</span>
                    {text.length > limits.messageMax * 0.8 && <span className="tk-counter">{text.length}/{limits.messageMax}</span>}
                  </p>
                  {error && <p className="tk-error" role="alert">{error}</p>}
                  <div className="tk-reply-foot">
                    {ticket.can_resolve && answered && !confirm && (
                      <button type="button" className="ws-btn is-ghost" onClick={() => setConfirm(true)} disabled={!!busy}><CheckOutlined aria-hidden /> {c.solved}</button>
                    )}
                    {confirm && (
                      <span className="tk-confirm" role="group" aria-label={c.solvedAsk}>
                        <span>{c.solvedAsk}</span>
                        <button type="button" className="ws-btn is-ghost" onClick={() => void resolve()} disabled={!!busy}>
                          {busy === 'resolve' ? <LoadingOutlined aria-hidden /> : <CheckOutlined aria-hidden />} {c.solvedYes}
                        </button>
                        <button type="button" className="ws-btn is-quiet" onClick={() => setConfirm(false)} disabled={!!busy}>{c.cancel}</button>
                      </span>
                    )}
                    <span className="tk-reply-send">
                      <small>{c.replyHint}</small>
                      <button type="submit" className="ws-btn is-primary" disabled={!text.trim() || !!busy}>
                        {busy === 'send' && <LoadingOutlined aria-hidden />} {c.replySend}
                      </button>
                    </span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </article>

        <aside className="tk-panel tk-side" aria-labelledby="tk-details-h">
          <h2 id="tk-details-h">{c.details}</h2>
          <dl className="tk-facts">
            <div><dt>{c.col.status}</dt><dd><Status status={ticket.status} c={c} /></dd></div>
            <div><dt>{c.col.number}</dt><dd>{ticket.ref}</dd></div>
            <div><dt>{c.col.category}</dt><dd>{c.category[ticket.category]}</dd></div>
            <div><dt>{c.openedLabel}</dt><dd>{stampOf(lang, ticket.created_at, c)}</dd></div>
            <div><dt>{c.col.updated}</dt><dd>{stampOf(lang, ticket.last_at, c)}</dd></div>
          </dl>
          <p className="tk-privacy"><SafetyCertificateOutlined aria-hidden /> {c.privacy}</p>
        </aside>
      </div>
    </>
  );
}

// ── Small parts ──────────────────────────────────────────────────────────────

function Skeleton({ thread = false }: { thread?: boolean }) {
  return (
    <div className={`tk-skel${thread ? ' is-thread' : ''}`} aria-hidden>
      {(thread ? [0, 1, 2] : [0, 1, 2, 3]).map(i => <span key={i} />)}
    </div>
  );
}

function Guest({ lang, c }: { lang: Lang; c: SupportCopy }) {
  const { pathname, search } = useLocation();
  // Back to the same view once signed in (a ticket, or the form a plan button prepared).
  const next = pathname + search;
  return (
    <section className="tk-guest">
      <div className="lp-wrap">
        <div className="tk-guest-card">
          <h1>{c.guestTitle}</h1>
          <p>{c.guestText}</p>
          <div className="lp-hero-ctas">
            <Link to={accountPath('signUp', lang, next)} className="lp-btn lp-btn-primary">{c.signUp}</Link>
            <Link to={accountPath('signIn', lang, next)} className="lp-btn lp-btn-ghost">{c.signIn}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
