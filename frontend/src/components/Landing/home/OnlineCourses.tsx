// Online courses: what there is (counted in the catalogue), one exercise to try
// at once, and the doors to the paths.
import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, categoryById, categoryPath } from '../../../learn/categories';
import { LEARN_HOME } from '../../../learn/entry';
import { tx, type CategoryId } from '../../../learn/types';
import type { Lang } from '../landingContent';
import { WORDS } from './homeContent';
import { COURSE_COUNT, LESSON_COUNT, PRACTICE_COUNT, VIDEO_COUNT, coursesOf } from './facts';
import { Icon } from './Icon';
import { Counter } from './motion';
import { WordOrder } from './WordOrder';
import beginner from '../../../assets/landing/home/shelf-beginner.webp';
import conversation from '../../../assets/landing/home/shelf-conversation.webp';
import listening from '../../../assets/landing/home/shelf-listening.webp';
import pronunciation from '../../../assets/landing/home/shelf-pronunciation.webp';
import tcf from '../../../assets/landing/home/shelf-tcf.webp';
import business from '../../../assets/landing/home/shelf-business.webp';

export const LEVEL_TEST: Record<Lang, string> = { en: '/learn/french-level-test/', fr: '/fr/apprendre/test-de-niveau/' };

const SHELF: [CategoryId, string][] = [
  ['beginner', beginner], ['conversation', conversation], ['listening', listening], ['pronunciation', pronunciation], ['tcf', tcf], ['business', business],
];
const PATH_COUNT = CATEGORIES.filter(category => coursesOf(category.id) > 0).length;

export const OnlineCourses: React.FC<{ lang: Lang; signedIn: boolean }> = ({ lang, signedIn }) => {
  const copy = WORDS[lang];
  const c = copy.online;
  return (
    <section id="online" className="hp-section is-tinted" aria-labelledby="hp-online-title">
      <div className="lp-wrap">
        <div className="hp-online">
          <div>
            <h2 id="hp-online-title" className="hp-h2 is-online" data-reveal>{c.title} <em>{c.accent}</em></h2>
            <p className="hp-lead" data-reveal>{c.lead}</p>
            <dl className="hp-numbers" data-reveal>
              <div><dt>{c.courses}</dt><dd><Counter value={COURSE_COUNT} lang={lang} /></dd></div>
              <div><dt>{c.lessons}</dt><dd><Counter value={LESSON_COUNT} lang={lang} /></dd></div>
              <div><dt>{c.practice}</dt><dd><Counter value={PRACTICE_COUNT} suffix="+" lang={lang} /></dd></div>
              <div><dt>{c.videos}</dt><dd><Counter value={VIDEO_COUNT} lang={lang} /></dd></div>
            </dl>
            <div className="hp-row" data-reveal>
              <Link to={LEARN_HOME[lang]} className="hp-btn is-red">{signedIn ? copy.hero.onlineMine : copy.hero.onlineCta}<Icon of="go" /></Link>
              <Link to={LEVEL_TEST[lang]} className="hp-btn is-line">{c.test}</Link>
            </div>
          </div>
          <div data-reveal><WordOrder lang={lang} /></div>
        </div>

        <div className="hp-shelf" data-reveal data-stagger>
          {SHELF.map(([id, picture]) => {
            const category = categoryById(id);
            if (!category) return null;
            return (
              <Link key={id} to={categoryPath(category, lang)}>
                <span className="hp-cover"><img src={picture} width="336" height="420" alt="" loading="lazy" decoding="async" /></span>
                <b>{tx(category.name, lang)}</b>
                <small>{c.pathCount(coursesOf(id))}</small>
              </Link>
            );
          })}
        </div>
        <p className="hp-shelf-all" data-reveal><Link to={LEARN_HOME[lang]} className="hp-link">{c.paths(PATH_COUNT)}</Link></p>
      </div>
    </section>
  );
};
