// Shown to a visitor who arrived with a friend's invitation link (?ref=…)
// until they create their account or close it.
import { Link } from 'react-router-dom';
import { CloseOutlined } from '@ant-design/icons';
import { accountPath } from '../account/paths';
import type { Lang } from '../types';
import { pointsCopy } from './copy';
import { PointsCoin } from './PointsPill';

export function InviteBanner({ lang, welcome, onSignUpPage, onClose }: {
  lang: Lang; welcome: number; onSignUpPage: boolean; onClose: () => void;
}) {
  const t = pointsCopy(lang);
  return (
    <div className="pts-banner" role="region" aria-label={t.banner.textPlain}>
      <PointsCoin size={30} />
      <p>{welcome > 0 ? t.banner.text(t.num(welcome)) : t.banner.textPlain}</p>
      {!onSignUpPage && <Link to={accountPath('signUp', lang)} className="pts-banner-cta">{t.banner.cta}</Link>}
      <button type="button" className="pts-banner-x" onClick={onClose} aria-label={t.banner.close}><CloseOutlined /></button>
    </div>
  );
}
