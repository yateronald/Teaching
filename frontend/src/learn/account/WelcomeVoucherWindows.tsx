// The windows of the welcome voucher of a new account (set by an administrator in Special offers):
//   'welcome'   shown once after the sign-up: the gift, and what it makes of the prices
//   'last_day'  shown once when one day is left
//   'redeem'    the summary: the plan and its duration, the usual price, the discount, the
//               price to pay, and the button that opens the payment page
// Every figure comes from the server with the account (store.ts); the payment is checked and
// priced again by the server when the page is opened. Downloaded only when shown.
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { CloseOutlined, LoadingOutlined, LockOutlined, SafetyCertificateOutlined, ThunderboltOutlined } from '@ant-design/icons';
import type { Lang } from '../types';
import type { ApiError } from './api';
import { formatPrice, startCheckout, type PaidPlanTier } from './billingApi';
import { errorText } from './copy';
import { accountPath } from './paths';
import { usePayProvider } from './payProvider';
import type { OfferVoucher, WelcomeVoucher, WelcomeVoucherPlan } from './store';
import { isVoucherError, voucherCopy } from './voucherCopy';
import { welcomeVoucherCopy } from './welcomeVoucherCopy';
import './account.css';
import './welcome-voucher.css';

export type VoucherWindow = 'welcome' | 'last_day' | 'redeem';
const TIER_ORDER: PaidPlanTier[] = ['standard', 'exam', 'premium'];

/** Escape closes the window, and the page behind does not scroll while it is open. */
function useWindow(onClose: () => void, locked: boolean) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !locked) { e.stopPropagation(); onClose(); }
    };
    window.addEventListener('keydown', onKey, true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = prev;
    };
  }, [onClose, locked]);
}

/** The cheapest plan of each kind the voucher applies to: what the gift makes of a price. */
const examples = (v: WelcomeVoucher): WelcomeVoucherPlan[] => TIER_ORDER
  .map(tier => v.plans.filter(p => p.tier === tier).sort((a, b) => a.amount_before - b.amount_before)[0])
  .filter((p): p is WelcomeVoucherPlan => !!p);

function Gift({ lang, voucher, last, onRedeem, onClose }: {
  lang: Lang; voucher: WelcomeVoucher; last: boolean; onRedeem: () => void; onClose: () => void;
}) {
  const c = welcomeVoucherCopy(lang);
  const main = useRef<HTMLButtonElement>(null);
  useWindow(onClose, false);
  useEffect(() => { main.current?.focus(); }, []);
  const tiers = TIER_ORDER.filter(t => voucher.plans.some(p => p.tier === t));
  return createPortal(
    <div className="lp ax-co-backdrop" role="dialog" aria-modal="true" aria-labelledby="wv-title" aria-describedby="wv-text"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="ax-co-sheet wv-sheet">
        <div className="ax-co-grab" aria-hidden />
        <header className="ax-co-head">
          <div>
            <h2 id="wv-title">{last ? c.lastTitle : c.title}</h2>
          </div>
          <button type="button" className="ax-co-close" aria-label={c.close} onClick={onClose}><CloseOutlined aria-hidden /></button>
        </header>
        <div className="ax-co-body">
          <p className="wv-text" id="wv-text">{last ? c.lastText(voucher.percent_off, voucher.ends_at) : c.lead}</p>
          <div className={`wv-coupon${voucher.last_day ? ' is-last' : ''}`}>
            <strong>{c.off(voucher.percent_off)}</strong>
            <span>{c.onPlans(tiers)}</span>
            <small>{c.when(voucher)}</small>
          </div>
          <dl className="ax-co-lines wv-lines">
            {examples(voucher).map(p => (
              <div key={p.offer}>
                <dt>{c.tierName(p.tier)} · {c.period(p.period, p.days)}</dt>
                <dd><s className="ax-co-was">{formatPrice(p.amount_before, p.currency, lang)}</s> {formatPrice(p.amount_after, p.currency, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <footer className="ax-co-foot">
          <button type="button" ref={main} className="ax-tier-btn is-crimson ax-co-paybtn" onClick={onRedeem}>
            <span>{last ? c.redeemNow : c.redeem}</span>
          </button>
          <button type="button" className="ax-co-back" onClick={onClose}>{last ? c.noThanks : c.later}</button>
          {!last && <p className="wv-stays">{c.stays}</p>}
        </footer>
      </div>
    </div>,
    document.body,
  );
}

function Summary({ lang, voucher, onClose }: { lang: Lang; voucher: WelcomeVoucher | OfferVoucher; onClose: (gone: boolean) => void }) {
  const c = welcomeVoucherCopy(lang);
  // A voucher given by the team: its own name, and a percentage or an amount.
  const given = 'kind' in voucher ? voucher : null;
  const provider = usePayProvider();
  const tiers = useMemo(() => TIER_ORDER.filter(t => voucher.plans.some(p => p.tier === t)), [voucher.plans]);
  // The plan most people choose first, when the voucher covers it.
  const [tier, setTier] = useState<PaidPlanTier>(() => (tiers.includes('premium') ? 'premium' : tiers[0]));
  const options = useMemo(() => voucher.plans.filter(p => p.tier === tier).sort((a, b) => a.days - b.days), [voucher.plans, tier]);
  const [offer, setOffer] = useState<string>(() => options[0]?.offer ?? '');
  const plan = options.find(p => p.offer === offer) ?? options[0];
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [gone, setGone] = useState(false);
  const close = () => { if (!busy) onClose(gone); };
  useWindow(close, busy);

  const pickTier = (next: PaidPlanTier) => {
    if (next === tier) return;
    // The same duration on the other plan, when it is sold.
    const same = voucher.plans.find(p => p.tier === next && p.period === plan?.period);
    setTier(next);
    setOffer((same ?? voucher.plans.filter(p => p.tier === next).sort((a, b) => a.days - b.days)[0])?.offer ?? '');
    setError('');
  };
  const pay = async () => {
    if (!plan || busy || gone) return;
    setBusy(true);
    setError('');
    try {
      await startCheckout(plan.offer, lang, voucher.code);
    } catch (e) {
      const err = e as ApiError;
      // Too many payment pages open at once: said as the payment window says it, and tried again later.
      if (err.code === 'TOO_MANY' || err.code === 'VOUCHER_BUSY') setError(voucherCopy(lang).error(err));
      // Ended or used a moment ago: said plainly, and the plans stay there at their usual price.
      else if (isVoucherError(err)) setGone(true);
      else setError(errorText(lang, err));
      setBusy(false);
    }
  };

  if (!plan) return null;
  const price = (n: number) => formatPrice(n, plan.currency, lang);
  const offText = given
    ? (given.percent_off != null ? c.off(given.percent_off) : c.offAmount(formatPrice(given.amount_off ?? 0, given.currency, lang)))
    : c.off((voucher as WelcomeVoucher).percent_off);
  return createPortal(
    <div className="lp ax-co-backdrop" role="dialog" aria-modal="true" aria-labelledby="wv-sum-title"
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="ax-co-sheet wv-sheet is-sum">
        <div className="ax-co-grab" aria-hidden />
        <header className="ax-co-head">
          <div>
            <h2 id="wv-sum-title">{given ? given.name : c.sumTitle}</h2>
            <p>{given ? c.offerWhen(offText, given) : `${offText} · ${c.when(voucher as WelcomeVoucher)}`}</p>
          </div>
          <button type="button" className="ax-co-close" aria-label={c.close} disabled={busy} onClick={close}><CloseOutlined aria-hidden /></button>
        </header>
        <div className="ax-co-body">
          <fieldset className="wv-pick" style={{ ['--wv-n' as string]: Math.max(1, tiers.length) }}>
            <legend>{c.choosePlan}</legend>
            {tiers.length > 1 && (
              <div className="ax-seg-bar">
                {tiers.map(t => (
                  <button key={t} type="button" className={`ax-seg-btn${t === tier ? ' is-active' : ''}`} aria-pressed={t === tier} disabled={busy} onClick={() => pickTier(t)}>
                    {c.tierName(t)}
                  </button>
                ))}
              </div>
            )}
            <p>{tiers.length > 1 ? c.opens(tier) : <><strong>{c.tierName(tier)}</strong> · {c.opens(tier)}</>}</p>
          </fieldset>
          {options.length > 1 && (
            <fieldset className="wv-pick" style={{ ['--wv-n' as string]: options.length }}>
              <legend>{c.duration}</legend>
              <div className="ax-seg-bar">
                {options.map(p => (
                  <button key={p.offer} type="button" className={`ax-seg-btn${p.offer === plan.offer ? ' is-active' : ''}`} aria-pressed={p.offer === plan.offer} disabled={busy}
                    onClick={() => { setOffer(p.offer); setError(''); }}>
                    {c.period(p.period, p.days)}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <dl className="ax-co-lines" aria-live="polite">
            <div>
              <dt>{c.linePlan}</dt>
              <dd>{c.tierName(plan.tier)} · {c.period(plan.period, plan.days)}</dd>
            </div>
            <div>
              <dt>{c.lineAccess}</dt>
              <dd>{c.days(plan.days)}</dd>
            </div>
            <div>
              <dt>{c.linePrice}</dt>
              <dd>{price(plan.amount_before)}</dd>
            </div>
            <div className="is-savings">
              <dt>{given ? c.offerLine(given.percent_off, formatPrice(given.amount_off ?? 0, given.currency, lang)) : c.lineVoucher((voucher as WelcomeVoucher).percent_off)}</dt>
              <dd>-{price(plan.discount)}</dd>
            </div>
            <div className="is-total">
              <dt>{c.lineTotal}</dt>
              <dd><s className="ax-co-was">{price(plan.amount_before)}</s> {price(plan.amount_after)}</dd>
            </div>
          </dl>
          <p className="wv-once">{c.once}{provider === 'polar' ? ` ${c.tax}` : ''}</p>

          <div className="ax-co-trust">
            <span><SafetyCertificateOutlined aria-hidden /> {c.trustPage}</span>
            <span><ThunderboltOutlined aria-hidden /> {c.trustNow}</span>
          </div>
        </div>
        <footer className="ax-co-foot">
          {(gone || error) && <p className="ax-error" role="alert">{gone ? c.gone : error}</p>}
          {!gone && (
            <button type="button" className={`ax-tier-btn ${plan.tier === 'premium' ? 'is-crimson' : plan.tier === 'exam' ? 'is-teal' : 'is-navy'} ax-co-paybtn`}
              disabled={busy} onClick={() => void pay()}>
              {busy ? <LoadingOutlined /> : <LockOutlined aria-hidden />}
              <span>{busy ? c.paying : c.pay(price(plan.amount_after))}</span>
            </button>
          )}
          <div className="wv-foot-row">
            <button type="button" className="ax-co-back" disabled={busy} onClick={close}>{gone ? c.close : c.notNow}</button>
            <Link className="wv-foot-link" to={accountPath('subscription', lang)} onClick={() => onClose(gone)}>{c.compare}</Link>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  );
}

export default function WelcomeVoucherWindows({ lang, voucher, view, onRedeem, onClose }: {
  lang: Lang;
  /** The welcome voucher, or a voucher the team gave this learner (the summary only). */
  voucher: WelcomeVoucher | OfferVoucher;
  view: VoucherWindow;
  /** « Redeem » of the welcome or of the reminder: the summary takes its place. */
  onRedeem: () => void;
  /** Closed. `gone`: the server refused the voucher at the payment (ended, used): the account is read again. */
  onClose: (gone: boolean) => void;
}) {
  if (typeof document === 'undefined') return null;
  if (view === 'redeem' || 'kind' in voucher) return <Summary lang={lang} voucher={voucher} onClose={onClose} />;
  return <Gift lang={lang} voucher={voucher} last={view === 'last_day'} onRedeem={onRedeem} onClose={() => onClose(false)} />;
}
