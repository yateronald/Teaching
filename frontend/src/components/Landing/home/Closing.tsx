// The end of the page: the same two doors, one last time.
import React from 'react';
import { Link } from 'react-router-dom';
import { LEARN_HOME } from '../../../learn/entry';
import type { Lang } from '../landingContent';
import { WORDS } from './homeContent';
import { Icon } from './Icon';

export const Closing: React.FC<{ lang: Lang; signedIn: boolean; onClasses: () => void }> = ({ lang, signedIn, onClasses }) => {
  const { end: c, hero } = WORDS[lang];
  return (
    <div className="hp-end">
      <section>
        <div>
          <h2>{c.liveTitle}</h2><p>{c.liveText}</p>
          <button type="button" className="hp-btn is-white" onClick={onClasses}>{hero.liveCta}<Icon of="go" /></button>
        </div>
      </section>
      <section>
        <div>
          <h2>{c.onlineTitle}</h2><p>{c.onlineText}</p>
          <Link to={LEARN_HOME[lang]} className="hp-btn is-white">{signedIn ? hero.onlineMine : hero.onlineCta}<Icon of="go" /></Link>
        </div>
      </section>
    </div>
  );
};
