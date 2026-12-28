// The welcome voucher of a new account, kept at the top of the learner's pages until it is
// used or ends (set by an administrator in Special offers). One line and one button: the
// window with the prices opens from it. Light on purpose: the frame of every page loads it.
import { GiftFilled } from '@ant-design/icons';
import type { Lang } from '../types';
import { formatPrice } from './billingApi';
import type { OfferVoucher, WelcomeVoucher } from './store';
import { welcomeVoucherCopy } from './welcomeVoucherCopy';
import './welcome-voucher.css';

export function WelcomeVoucherBand({ lang, voucher, onRedeem }: { lang: Lang; voucher: WelcomeVoucher; onRedeem: () => void }) {
  const c = welcomeVoucherCopy(lang);
  return (
    <aside className={`wv-band${voucher.last_day ? ' is-last' : ''}`} aria-label={c.bannerLabel}>
      <GiftFilled aria-hidden />
      <p><strong>{c.banner(voucher.percent_off, voucher.tiers)}</strong><span>{c.bannerWhen(voucher)}</span></p>
      <button type="button" className="wv-band-btn" onClick={onRedeem}>{c.bannerRedeem}</button>
    </aside>
  );
}

/**
 * The same line for a voucher the team gave this learner (by name, or to a group): whoever
 * missed the email sees the offer here. Shown only while there is no welcome voucher.
 */
export function OfferVoucherBand({ lang, voucher, onOpen }: { lang: Lang; voucher: OfferVoucher; onOpen: () => void }) {
  const c = welcomeVoucherCopy(lang);
  const off = voucher.percent_off != null ? c.off(voucher.percent_off) : c.offAmount(formatPrice(voucher.amount_off ?? 0, voucher.currency, lang));
  return (
    <aside className={`wv-band${voucher.last_day ? ' is-last' : ''}`} aria-label={c.offerLabel}>
      <GiftFilled aria-hidden />
      <p>
        <strong>{c.offerBanner(voucher.name, off, voucher.tiers)}</strong>
        {voucher.ends_at && <span>{c.bannerWhen({ ends_at: voucher.ends_at, last_day: voucher.last_day })}</span>}
      </p>
      <button type="button" className="wv-band-btn" onClick={onOpen}>{c.bannerRedeem}</button>
    </aside>
  );
}
