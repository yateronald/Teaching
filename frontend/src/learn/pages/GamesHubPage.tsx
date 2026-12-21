// /learn/games/ and /fr/apprendre/jeux/: the six games.
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, CheckOutlined, ClockCircleOutlined, CrownFilled, CustomerServiceOutlined, EditOutlined, FireOutlined, LockOutlined, PlayCircleFilled, PlayCircleOutlined, SafetyCertificateOutlined, StarOutlined, TrophyOutlined } from '@ant-design/icons';
import { imageUrl } from '../categories';
import { absoluteMediaUrl } from '../mediaUrl';
import { itemTier } from '../access';
import { openPremiumModal } from '../account/premiumModal';
import { LockActionPill, PremiumInfoWidget } from '../account/PremiumWidget';
import { G } from '../games/copy';
import { GameArt, Stars } from '../games/frame';
import { GAMES, gameById, gamePath, gamesPath, type GameMeta } from '../games/meta';
import { EPISODES } from '../games/story';
import { AUTOSTART, hubPath } from '../paths';
import { useProgress } from '../progress';
import { gameJsonLd } from '../schema';
import { Crumbs, LearnShell, useDemo, useMounted } from '../shell';
import { tx, type Lang } from '../types';
import { UI } from '../ui';
import { freeForAllCopy, isTierLocked, useAccount } from '../account/store';
import { LoginTrackReminder } from '../account/LoginTrackReminder';
import { PageHead } from '../workspace/Page';
import { workspaceCopy } from '../workspace/copy';

const WHY_ICONS = [<CustomerServiceOutlined />, <EditOutlined />, <SafetyCertificateOutlined />];

/** A game card: the whole card opens the game page, “Play” starts the game (or opens Premium modal when locked). */
export function GameCard({ game, lang, wide = false }: { game: GameMeta; lang: Lang; wide?: boolean }) {
  const g = G[lang];
  const p = useProgress();
  const mounted = useMounted();
  const account = useAccount();
  const tier = itemTier(`game:${game.id}`);
  const locked = isTierLocked(account, tier);
  const title = tx(game.title, lang);
  const href = gamePath(game, lang);
  const best = mounted ? p.games?.[game.id]?.best : undefined;
  const stars = mounted && game.id === 'story' ? EPISODES.reduce((n, e) => n + (p.story?.[e.id] ?? 0), 0) : 0;
  const onOpenModal = (e: React.MouseEvent) => {
    if (!locked) return;
    e.preventDefault();
    openPremiumModal({ title, subtitle: tx(game.tagline, lang), tier, kind: 'game', level: game.level, to: href });
  };
  return (
    <article className={`gx-gcard${wide ? ' is-wide' : ''}${locked ? ' ax-locked-card' : ''}`}>
      <div className={`gx-gcard-art${locked ? ' ax-locked-media' : ''}`}>
        {game.id === 'story' ? <img src={imageUrl('story-airport', wide ? 1200 : 640)} alt="" loading="lazy" width="640" height="360" /> : <GameArt id={game.id} />}
        <span className="gx-gcard-tag">{tx(game.tag, lang)}</span>
      </div>
      <div className={`gx-gcard-body${locked ? ' ax-locked-copy' : ''}`}>
        <h3><Link to={href} onClick={onOpenModal} className="lx-stretch">{title}</Link></h3>
        <p>{tx(game.tagline, lang)}</p>
        <div className="gx-gcard-meta">
          <span><b>{game.level}</b></span>
          <span><ClockCircleOutlined /> {tx(game.duration, lang)}</span>
          {best !== undefined && <span className="gx-gcard-best"><TrophyOutlined /> {best}</span>}
          {stars > 0 && <span className="gx-gcard-best"><Stars n={Math.min(3, Math.round(stars / EPISODES.length))} size="sm" /> {stars}/{EPISODES.length * 3}</span>}
        </div>
        {locked ? (
          <button type="button" onClick={onOpenModal} style={{ border: 'none', background: 'transparent', padding: 0, position: 'relative', zIndex: 2 }}>
            <LockActionPill lang={lang} tier={tier} compact />
          </button>
        ) : (
          <Link to={href} state={AUTOSTART} className="gx-gcard-play"><PlayCircleFilled />{g.play}</Link>
        )}
      </div>
    </article>
  );
}

/** The learner's own numbers, above the games: what was played, and the best results. */
function GameScores({ lang }: { lang: Lang }) {
  const w = workspaceCopy(lang);
  const p = useProgress();
  const played = Object.values(p.games ?? {});
  const plays = played.reduce((n, x) => n + x.plays, 0);
  const stars = EPISODES.reduce((n, e) => n + (p.story?.[e.id] ?? 0), 0);
  const tried = new Set([...Object.keys(p.games ?? {}), ...(stars ? ['story'] : []), ...(p.daily?.wins ? ['daily'] : [])]).size;
  return (
    <ul className="ws-kpis" aria-label={w.games}>
      <li className="ws-kpi"><i aria-hidden><PlayCircleOutlined /></i><div><span>{w.gamesPlayed}</span><b>{plays}</b></div></li>
      <li className="ws-kpi is-ok"><i aria-hidden><TrophyOutlined /></i><div><span>{w.gamesTried}</span><b>{Math.min(tried, GAMES.length)} / {GAMES.length}</b></div></li>
      <li className="ws-kpi is-gold"><i aria-hidden><StarOutlined /></i><div><span>{w.storyStars}</span><b>{stars} / {EPISODES.length * 3}</b></div></li>
      <li className="ws-kpi is-warn"><i aria-hidden><FireOutlined /></i><div><span>{w.wordStreak}</span><b>{p.daily?.streak ?? 0}</b></div></li>
    </ul>
  );
}

export default function GamesHubPage({ lang }: { lang: Lang }) {
  const ui = UI[lang];
  const g = G[lang];
  const account = useAccount();
  const mounted = useMounted();
  const free = freeForAllCopy(account);
  const { openDemo } = useDemo();
  const path = gamesPath(lang);
  const trail: [string, string][] = [[ui.home, lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(lang)], [g.crumb, path]];
  const story = gameById('story');
  const daily = gameById('daily');
  const storyTier = itemTier(`game:${story.id}`);
  const storyLocked = isTierLocked(account, storyTier);
  const dailyTier = itemTier(`game:${daily.id}`);
  const dailyLocked = isTierLocked(account, dailyTier);
  const seo = {
    title: g.hubMetaTitle,
    description: g.hubMetaDescription,
    path,
    jsonLd: gameJsonLd({ lang, path, name: g.hubTitle.join(' '), description: g.hubMetaDescription, trail, items: GAMES.map(x => ({ name: tx(x.title, lang), path: gamePath(x, lang) })) }),
    image: absoluteMediaUrl(imageUrl('games-hero')),
  };

  // The signed-in learner's page: the learner's scores, then the games. The page that
  // presents the games to a visitor (what they are, why, « no account ») is not for them.
  if (mounted && account.user) {
    const w = workspaceCopy(lang);
    return (
      <LearnShell lang={lang} alternates={{ en: gamesPath('en'), fr: gamesPath('fr') }} seo={seo}>
        <div className="lp-wrap ws-section ws-gamespage">
          <PageHead title={w.games} sub={w.gamesSub} />
          <GameScores lang={lang} />
          <PremiumInfoWidget lang={lang} variant="banner" />
          <ul className="gx-gcards">
            {GAMES.map((x, i) => <li key={x.id} className={i < 2 ? 'is-feature' : ''}><GameCard game={x} lang={lang} wide={i < 2} /></li>)}
          </ul>
        </div>
      </LearnShell>
    );
  }

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: gamesPath('en'), fr: gamesPath('fr') }}
      seo={seo}
    >
      <section className="gx-hero" aria-labelledby="gx-hub-title">
        <div className="lp-wrap gx-hero-grid">
          <div>
            <Crumbs lang={lang} items={[[ui.learnHome, hubPath(lang)], [g.crumb]]} />
            <p className="lp-eyebrow">{g.hubEyebrow}</p>
            <h1 id="gx-hub-title">{g.hubTitle[0]} <em>{g.hubTitle[1]}</em></h1>
            <p className="lx-hero-sub">{free ? g.hubSubFree : g.hubSub}</p>
            <div className="lp-hero-ctas">
              {storyLocked ? (
                <button type="button" onClick={() => openPremiumModal({ title: tx(story.title, lang), subtitle: tx(story.tagline, lang), tier: storyTier, kind: 'game', level: story.level, to: gamePath(story, lang) })} className="lp-btn lp-btn-primary lp-btn-lg">
                  <CrownFilled /> {lang === 'fr' ? 'Débloquer les jeux' : 'Unlock with Premium'}
                </button>
              ) : (
                <Link to={gamePath(story, lang)} state={AUTOSTART} className="lp-btn lp-btn-primary lp-btn-lg"><PlayCircleFilled />{g.hubCta}</Link>
              )}
              {dailyLocked ? (
                <button type="button" onClick={() => openPremiumModal({ title: tx(daily.title, lang), subtitle: tx(daily.tagline, lang), tier: dailyTier, kind: 'game', level: daily.level, to: gamePath(daily, lang) })} className="lp-btn lp-btn-ghost lp-btn-lg">
                  <LockOutlined /> {g.hubCta2}
                </button>
              ) : (
                <Link to={gamePath(daily, lang)} state={AUTOSTART} className="lp-btn lp-btn-ghost lp-btn-lg">{g.hubCta2}</Link>
              )}
            </div>
            <p className="lx-cat-facts"><span><CheckOutlined /> {free ? g.freeNow : g.free}</span></p>
          </div>
          <figure className="lx-cat-img"><img src={imageUrl('games-hero')} alt="" width="1200" height="675" fetchPriority="high" /></figure>
        </div>
      </section>

      <div className="lp-wrap">
        <PremiumInfoWidget lang={lang} variant="banner" />
        <div style={{ marginTop: 14 }}>
          <LoginTrackReminder lang={lang} context="game" variant="banner" />
        </div>
      </div>

      <section className="lp-section" aria-labelledby="gx-all">
        <div className="lp-wrap">
          <header className="lp-head is-left">
            <h2 id="gx-all">{g.hubAll}</h2>
            <p>{g.hubAllSub}</p>
          </header>
          <ul className="gx-gcards">
            {/* The story and La Tour lead, side by side; the four short games below. */}
            {GAMES.map((x, i) => <li key={x.id} className={i < 2 ? 'is-feature' : ''}><GameCard game={x} lang={lang} wide={i < 2} /></li>)}
          </ul>
        </div>
      </section>

      <section className="lp-section lp-tint" aria-labelledby="gx-why">
        <div className="lp-wrap">
          <header className="lp-head">
            <p className="lp-eyebrow">{g.hubWhyEyebrow}</p>
            <h2 id="gx-why">{g.hubWhyTitle}</h2>
          </header>
          <ul className="gx-why">
            {g.hubWhy.map(([t, d], i) => <li key={t}><span aria-hidden>{WHY_ICONS[i]}</span><strong>{t}</strong><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="lp-section" aria-labelledby="gx-next">
        <div className="lp-wrap gx-next">
          <div>
            <h2 id="gx-next" className="lx-h2">{g.hubToCourses}</h2>
            <p>{g.hubToCoursesText}</p>
            <Link to={hubPath(lang)} className="lp-btn lp-btn-primary">{g.hubToCoursesCta}<ArrowRightOutlined /></Link>
          </div>
          <div>
            <h2 className="lx-h2">{g.teacherTitle}</h2>
            <p>{g.teacherText}</p>
            <button type="button" className="lp-btn lp-btn-ghost" onClick={openDemo}>{ui.demo}<ArrowRightOutlined /></button>
          </div>
        </div>
      </section>
    </LearnShell>
  );
}
