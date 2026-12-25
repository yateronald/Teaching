// The top of the home page: the two ways of learning, each behind its window.
// The shutters open once, in CSS only (home.css): without JavaScript, or for a
// visitor who asked for less movement, the pictures are simply there.
import React from 'react';
import { Link } from 'react-router-dom';
import { LEARN_HOME } from '../../../learn/entry';
import type { Lang } from '../landingContent';
import { WORDS } from './homeContent';
import { COURSE_COUNT, formatNumber } from './facts';
import { Icon } from './Icon';
import live640 from '../../../assets/landing/home/door-live-640.webp';
import live1100 from '../../../assets/landing/home/door-live-1100.webp';
import online640 from '../../../assets/landing/home/door-online-640.webp';
import online1100 from '../../../assets/landing/home/door-online-1100.webp';

const SIZES = '(max-width: 700px) 92vw, (max-width: 1200px) 46vw, 580px';

interface Props { lang: Lang; signedIn: boolean; onClasses: () => void }

export const Hero: React.FC<Props> = ({ lang, signedIn, onClasses }) => {
  const c = WORDS[lang].hero;
  return (
    <section className="hp-hero" aria-labelledby="hp-title">
      <div className="lp-wrap">
        <h1 id="hp-title">
          <span>{c.before} <b className="is-live">{c.live}</b> </span>
          <span>{c.or} <b className="is-online">{c.online}</b></span>
        </h1>
        <p className="hp-hero-lead">{c.lead}</p>

        <div className="hp-doors">
          <article className="hp-door is-live">
            <div className="hp-window">
              <img src={live1100} srcSet={`${live640} 640w, ${live1100} 1100w`} sizes={SIZES} width="1100" height="522" alt={c.liveAlt} fetchPriority="high" decoding="async" />
              <i className="hp-leaf is-a" aria-hidden /><i className="hp-leaf is-b" aria-hidden />
            </div>
            <div className="hp-door-text">
              <div><h2>{c.liveTitle}</h2><p>{c.liveText}</p></div>
              <button type="button" className="hp-btn is-white" onClick={onClasses}>{c.liveCta}<Icon of="go" /></button>
            </div>
          </article>
          <article className="hp-door is-online">
            <div className="hp-window">
              <img src={online1100} srcSet={`${online640} 640w, ${online1100} 1100w`} sizes={SIZES} width="1100" height="522" alt={c.onlineAlt} decoding="async" />
              <i className="hp-leaf is-a" aria-hidden /><i className="hp-leaf is-b" aria-hidden />
            </div>
            <div className="hp-door-text">
              <div><h2>{c.onlineTitle}</h2><p>{c.onlineText(formatNumber(COURSE_COUNT, lang))}</p></div>
              <Link to={LEARN_HOME[lang]} className="hp-btn is-white">{signedIn ? c.onlineMine : c.onlineCta}<Icon of="go" /></Link>
            </div>
          </article>
        </div>

        <ul className="hp-proof">
          <li><b>{c.learners}</b> {c.learnersText}</li>
          <li><b>{c.teachers}</b> {c.teachersText}</li>
          <li><b>{c.levels}</b> {c.levelsText}</li>
        </ul>
      </div>
    </section>
  );
};
