// Feedback: the learner rates the platform (stars and a comment), suggests a
// feature or asks for a course, and sees what became of what they sent.
import { dateTag } from '../../locale/core';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckOutlined, CommentOutlined, LoadingOutlined } from '@ant-design/icons';
import { accountPath } from '../account/paths';
import { useAccount } from '../account/store';
import { habitPath } from '../paths';
import { LearnShell, useMounted } from '../shell';
import type { Lang } from '../types';
import { EmptyState, PageHead } from '../workspace/Page';
import { DEFAULT_LIMITS, KINDS, getMyFeedback, sendFeedback, type FeedbackKind, type FeedbackLimits, type MyFeedback } from './api';
import { feedbackCopy, feedbackError, type FeedbackCopy } from './copy';
import { Stars, StarsShown } from './parts';
import './feedback.css';

type PageState = 'loading' | 'ready' | 'signin' | 'unavailable' | 'error';

export default function FeedbackPage({ lang }: { lang: Lang }) {
  const c = feedbackCopy(lang);
  const account = useAccount();
  const mounted = useMounted();
  const userId = account.user?.id ?? null;
  const here = habitPath('feedback', lang);

  const [state, setState] = useState<PageState>('loading');
  const [mine, setMine] = useState<MyFeedback[]>([]);
  const [limits, setLimits] = useState<FeedbackLimits>(DEFAULT_LIMITS);

  const load = useCallback(async () => {
    try {
      const data = await getMyFeedback();
      if (!data.ready) { setState('unavailable'); return; }
      setMine(data.mine);
      setLimits(data.limits);
      setState('ready');
    } catch (err) {
      setState((err as { status?: number }).status === 401 ? 'signin' : 'error');
    }
  }, []);

  useEffect(() => {
    if (!mounted || account.status === 'unknown') return;
    if (!userId) { setState('signin'); return; }
    void load();
  }, [mounted, account.status, userId, load]);

  const seo = { title: `${c.title} · Learn French with Natives`, description: c.sub, path: here, noindex: true };
  return (
    <LearnShell lang={lang} alternates={{ en: habitPath('feedback', 'en'), fr: habitPath('feedback', 'fr') }} seo={seo}>
      {state === 'signin' ? <Guest lang={lang} c={c} /> : (
        <section className="fb-page">
          <div className="lp-wrap ws-section">
            <PageHead title={c.title} sub={c.sub} />
            {state === 'loading' && <div className="fb-skel" aria-hidden><span /><span /></div>}
            {state === 'error' && (
              <EmptyState icon={<CommentOutlined />} title={c.loadError}>
                <button type="button" className="ws-btn is-primary" onClick={() => { setState('loading'); void load(); }}>{c.retry}</button>
              </EmptyState>
            )}
            {state === 'unavailable' && <EmptyState icon={<CommentOutlined />} title={c.notReady} text={c.notReadyText} />}
            {state === 'ready' && (
              <>
                <div className="fb-view">
                  <FeedbackForm lang={lang} c={c} limits={limits} onSent={setMine} />
                  <aside className="fb-panel fb-mine" aria-labelledby="fb-mine-h">
                    <h2 id="fb-mine-h">{c.mineTitle}</h2>
                    {mine.length === 0 ? <p className="fb-mine-empty">{c.mineEmpty}</p> : (
                      <ul>
                        {mine.map(m => (
                          <li key={m.id}>
                            <p className="fb-mine-top">
                              <b>{c.kinds[m.kind].label}</b>
                              <time dateTime={m.at}>{new Intl.DateTimeFormat(dateTag(lang, 'en', 'fr'), { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(m.at))}</time>
                            </p>
                            {m.rating != null && <StarsShown value={m.rating} c={c} />}
                            {m.comment && <p className="fb-mine-text">{m.comment}</p>}
                            <span className={`fb-status is-${m.status}`} title={c.statusHint[m.status]}>{c.status[m.status]}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </aside>
                </div>
                <p className="fb-help">{c.needHelp} <Link to={habitPath('support', lang)}>{c.needHelpLink}</Link></p>
              </>
            )}
          </div>
        </section>
      )}
    </LearnShell>
  );
}

function FeedbackForm({ lang, c, limits, onSent }: { lang: Lang; c: FeedbackCopy; limits: FeedbackLimits; onSent: (mine: MyFeedback[]) => void }) {
  const [kind, setKind] = useState<FeedbackKind>('feedback');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<{ rating?: string; comment?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  // After sending: the form is ready for another message, and a line above it says the first one left.
  const thanks = useRef<HTMLDivElement>(null);
  useEffect(() => { if (sent) thanks.current?.focus(); }, [sent]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const next: typeof errors = {};
    if (kind === 'feedback' && !rating) next.rating = c.errRating;
    if (kind !== 'feedback' && comment.trim().length < limits.commentMin) next.comment = c.errComment(limits.commentMin);
    setErrors(next);
    if (next.comment) { area.current?.focus(); return; }
    if (next.rating) return;
    setBusy(true);
    try {
      const saved = await sendFeedback({
        kind, rating: kind === 'feedback' ? rating : null, comment: comment.trim(), source: 'page', lang, page: window.location.pathname,
      });
      onSent(saved.mine);
      setSent(true);
      setRating(0);
      setComment('');
    } catch (err) {
      setErrors({ form: feedbackError(c, err) });
    } finally {
      setBusy(false);
    }
  };

  const k = c.kinds[kind];
  return (
    <form className="fb-panel fb-form" onSubmit={submit} noValidate>
      {sent && (
        <div className="fb-notice" ref={thanks} tabIndex={-1} role="status">
          <CheckOutlined aria-hidden />
          <p><strong>{c.thanksTitle}</strong> {c.thanksText}</p>
        </div>
      )}

      <fieldset className="fb-field">
        <legend>{c.formTitle}</legend>
        <div className="fb-choices">
          {KINDS.map(id => (
            <label key={id} className={kind === id ? 'is-on' : undefined}>
              <input type="radio" name="fb-kind" value={id} checked={kind === id} onChange={() => { setKind(id); setErrors({}); setSent(false); }} />
              <span><strong>{c.kinds[id].label}</strong><small>{c.kinds[id].hint}</small></span>
            </label>
          ))}
        </div>
      </fieldset>

      {kind === 'feedback' && (
        <div className="fb-field">
          <span className="fb-label" id="fb-rating-l">{c.rating} <b aria-hidden>*</b></span>
          <Stars value={rating} onChange={n => { setRating(n); setSent(false); if (errors.rating) setErrors(x => ({ ...x, rating: undefined })); }} c={c} label={c.rating}
            invalid={!!errors.rating} />
          {errors.rating && <p className="fb-err" role="alert">{errors.rating}</p>}
        </div>
      )}

      <div className="fb-field">
        <label className="fb-label" htmlFor="fb-comment">
          {k.question} {kind === 'feedback' ? <em>({c.optional})</em> : <b aria-hidden>*</b>}
        </label>
        <textarea id="fb-comment" ref={area} value={comment} rows={6} maxLength={limits.commentMax} placeholder={k.placeholder}
          aria-invalid={!!errors.comment} aria-describedby="fb-comment-help" required={kind !== 'feedback'}
          onChange={e => { setComment(e.target.value); setSent(false); if (errors.comment) setErrors(x => ({ ...x, comment: undefined })); }} />
        <p id="fb-comment-help" className={`fb-help-line${errors.comment ? ' is-error' : ''}`} role={errors.comment ? 'alert' : undefined}>
          <span>{errors.comment || c.promise}</span>
          <span className="fb-counter">{comment.length}/{limits.commentMax}</span>
        </p>
      </div>

      {errors.form && <p className="fb-err is-box" role="alert">{errors.form}</p>}
      <div className="fb-actions">
        <button type="submit" className="ws-btn is-primary" disabled={busy}>
          {busy && <LoadingOutlined aria-hidden />} {busy ? c.sending : c.send}
        </button>
      </div>
    </form>
  );
}

function Guest({ lang, c }: { lang: Lang; c: FeedbackCopy }) {
  const { pathname } = useLocation();
  return (
    <section className="fb-guest">
      <div className="lp-wrap">
        <div className="fb-guest-card">
          <h1>{c.guestTitle}</h1>
          <p>{c.guestText}</p>
          <div className="lp-hero-ctas">
            <Link to={accountPath('signUp', lang, pathname)} className="lp-btn lp-btn-primary">{c.signUp}</Link>
            <Link to={accountPath('signIn', lang, pathname)} className="lp-btn lp-btn-ghost">{c.signIn}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
