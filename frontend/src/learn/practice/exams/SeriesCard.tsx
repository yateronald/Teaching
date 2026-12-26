// A series in a list: its picture, its exam and number, what it covers.
import { Link } from 'react-router-dom';
import { ArrowRightOutlined } from '@ant-design/icons';
import { openPremiumModal } from '../../account/premiumModal';
import { LockActionPill } from '../../account/PremiumWidget';
import { isTierLocked, useAccount } from '../../account/store';
import { imageUrl } from '../../categories';
import { minutesText } from '../../minutes';
import { LevelChip, useMounted } from '../../shell';
import { tx, type Lang, type Level } from '../../types';
import { pctOf, readDrills } from '../drills/store';
import { SERIES_COPY } from './copy';
import { coverKey, levelsOf, seriesPath } from './meta';
import { seriesTitle, sizeText } from './names';
import type { SeriesMeta } from './types';

export function SeriesCard({ s, lang }: { s: SeriesMeta; lang: Lang }) {
  const c = SERIES_COPY[lang];
  const account = useAccount();
  const mounted = useMounted();
  const locked = isTierLocked(account, s.tier);
  const href = seriesPath(s, lang);
  const title = seriesTitle(s, lang);
  const theme = tx(s.theme, lang);
  const best = mounted ? readDrills()[s.id] : undefined;
  const cover = coverKey(s);
  return (
    <Link to={href} className={`dr-card${locked ? ' ax-locked-card' : ''}`} aria-labelledby={`sx-t-${s.id}`}
      onClick={e => {
        if (!locked) return;
        e.preventDefault();
        openPremiumModal({ title, subtitle: theme, tier: s.tier, kind: 'practice', level: (s.level ?? 'B1') as Level, to: href });
      }}>
      <span className={`dr-card-img${locked ? ' ax-locked-media' : ''}`}>
        <img src={imageUrl(cover, 640)} srcSet={`${imageUrl(cover, 640)} 640w, ${imageUrl(cover, 1200)} 1200w`}
          sizes="(min-width: 1120px) 285px, (min-width: 860px) 32vw, 46vw" alt="" width="640" height="360" loading="lazy" decoding="async" />
        <LevelChip level={levelsOf(s)} size="sm" />
      </span>
      <span className="dr-card-body">
        <strong id={`sx-t-${s.id}`}>{title}</strong>
        <span className="dr-card-point sx-card-theme">{theme}</span>
        <span className="dr-card-foot">
          <span>{best && !locked ? c.best(pctOf(best)) : `${sizeText(s, lang)} · ${minutesText(Math.round(s.seconds / 60), lang)}`}</span>
          {locked ? <LockActionPill lang={lang} tier={s.tier} compact /> : <span className="dr-card-go" aria-hidden>{best ? c.again : c.open} <ArrowRightOutlined /></span>}
        </span>
      </span>
    </Link>
  );
}
