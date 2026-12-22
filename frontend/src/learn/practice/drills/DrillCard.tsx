// A practice in a list: its picture, its title, what it trains.
import { Link } from 'react-router-dom';
import { ArrowRightOutlined } from '@ant-design/icons';
import { itemTier } from '../../access';
import { openPremiumModal } from '../../account/premiumModal';
import { LockActionPill } from '../../account/PremiumWidget';
import { isTierLocked, useAccount } from '../../account/store';
import { imageUrl } from '../../categories';
import { minutesText } from '../../minutes';
import { LevelChip, useMounted } from '../../shell';
import { tx, type Lang } from '../../types';
import { DRILL_COPY } from './copy';
import { drillPath, levelText } from './meta';
import { pctOf, readDrills } from './store';
import type { DrillMeta } from './types';

export function DrillCard({ d, lang }: { d: DrillMeta; lang: Lang }) {
  const c = DRILL_COPY[lang];
  const account = useAccount();
  const mounted = useMounted();
  const href = drillPath(d, lang);
  const tier = itemTier(`drill:${d.id}`);
  const locked = isTierLocked(account, tier);
  const best = mounted ? readDrills()[d.id] : undefined;
  return (
    <Link to={href} className={`dr-card${locked ? ' ax-locked-card' : ''}`} aria-labelledby={`dr-t-${d.id}`}
      onClick={e => {
        if (!locked) return;
        e.preventDefault();
        openPremiumModal({ title: d.title, subtitle: tx(d.point, lang), tier, kind: 'practice', level: d.level, to: href });
      }}>
      <span className={`dr-card-img${locked ? ' ax-locked-media' : ''}`}>
        <img src={imageUrl(d.image, 640)} srcSet={`${imageUrl(d.image, 640)} 640w, ${imageUrl(d.image, 1200)} 1200w`}
          sizes="(min-width: 1120px) 285px, (min-width: 860px) 32vw, 46vw" alt="" width="640" height="360" loading="lazy" decoding="async" />
        <LevelChip level={d.span ? levelText(d) : d.level} size="sm" />
      </span>
      <span className="dr-card-body">
        <strong id={`dr-t-${d.id}`} lang="fr">{d.title}</strong>
        <span className="dr-card-point">{tx(d.point, lang)}</span>
        <span className="dr-card-foot">
          <span>{c.formatName[d.format]} · {best && !locked ? c.best(pctOf(best)) : minutesText(d.minutes, lang)}</span>
          {locked ? <LockActionPill lang={lang} tier={tier} compact /> : <span className="dr-card-go" aria-hidden>{best ? c.again : c.start} <ArrowRightOutlined /></span>}
        </span>
      </span>
    </Link>
  );
}
