// What the students say: two short films that play in place, and three quotes.
import React, { useState } from 'react';
import { LANDING, QUOTES, type Lang } from '../landingContent';
import { WORDS } from './homeContent';
import { Icon } from './Icon';
import method from '../../../assets/landing/video1-poster.webp';
import stories from '../../../assets/landing/video2-poster.webp';

// Portrait phone recordings: shown in their own shape, so the speaker is never cut.
const FILMS = [
  { file: '/assets/Video1.mp4', poster: method, duration: '1:04' },
  { file: '/assets/Video2.mp4', poster: stories, duration: '0:47' },
];

export const Reviews: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = LANDING[lang].reviews;
  const [playing, setPlaying] = useState<number | null>(null);
  return (
    <section id="reviews" className="hp-section is-tinted" aria-labelledby="hp-reviews-title">
      <div className="lp-wrap">
        <h2 id="hp-reviews-title" className="hp-h2" data-reveal>{WORDS[lang].reviews.title}</h2>
        <div className="hp-reviews">
          {FILMS.map((film, i) => (
            <div key={film.file} className="hp-film" data-reveal>
              {playing === i ? (
                <video controls autoPlay playsInline preload="metadata" poster={film.poster} aria-label={c.videos[i]} onEnded={() => setPlaying(null)}>
                  <source src={film.file} type="video/mp4" />
                </video>
              ) : (
                <button type="button" onClick={() => setPlaying(i)} aria-label={`${c.play}: ${c.videos[i]}`}>
                  <img src={film.poster} width="480" height="848" alt="" loading="lazy" decoding="async" />
                  <i aria-hidden><Icon of="play" /></i>
                  <span>{c.videos[i]}<small>{film.duration}</small></span>
                </button>
              )}
            </div>
          ))}
          <div className="hp-quotes">
            {QUOTES.filter(quote => quote.extract).map(quote => (
              <figure key={quote.name} data-reveal>
                <blockquote lang="en">“{quote.extract}”</blockquote>
                <figcaption>{quote.name}, <span>{quote.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
