// The welcome voucher of a new account, kept at the top of the learner's pages until it is
// used or ends (set by an administrator in Special offers). One line and one button: the
// window with the prices opens from it. Light on purpose: the frame of every page loads it.
import { GiftFilled } from '@ant-design/icons';
import type { Lang } from '../types';
import type { WelcomeVoucher } from './store';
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
