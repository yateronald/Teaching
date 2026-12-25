// Live classes: a class shown as it happens on the platform, how to start, and
// the programmes (also described to search engines, landingSchema.ts).
import React from 'react';
import { Link } from 'react-router-dom';
import { LANDING, type Lang } from '../landingContent';
import { TOPIC_PATHS, type TopicId } from '../sitePages';
import { TOPICS } from '../topicContent';
import { WORDS } from './homeContent';
import { Icon, type IconName } from './Icon';
import teacher from '../../../assets/landing/home/room-teacher.webp';
import student from '../../../assets/landing/home/room-student.webp';
import you from '../../../assets/landing/home/room-you.webp';

/** The pages that tell the whole story of each programme. */
const PROGRAM_TOPICS: Record<string, TopicId[]> = {
  canada: ['tcf-canada', 'tef-canada'],
  quebec: ['quebec'],
  diplomas: ['delf-dalf'],
  everyday: ['business', 'online', 'kids'],
};
const BAR: [IconName, string][] = [['mic', 'on'], ['camera', 'on'], ['hand', ''], ['pen', ''], ['screen', ''], ['chat', ''], ['leave', 'out']];

/** The class: the teacher strikes out the mistake on the board and writes it right. French, like the class itself. */
const Classroom: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = WORDS[lang].live;
  return (
    <figure className="hp-room" role="img" aria-label={c.roomLabel} data-play>
      <div aria-hidden>
        <div className="hp-room-top"><i /><span>{c.roomTitle}</span><span>18:32</span></div>
        <div className="hp-room-main">
          <div className="hp-board">
            <div className="hp-board-text" lang="fr" translate="no">
              <p className="hp-line is-1">Hier, <span className="hp-wrong">j’ai allé<span className="hp-right">je suis allé</span></span> au marché.</p>
              <p className="hp-line is-2">aller, venir, partir : avec « être »</p>
            </div>
            <p className="hp-note"><b>{c.teacher}</b><span lang="fr" translate="no">Très bien ! Et maintenant, avec « venir » ?</span></p>
          </div>
          <div className="hp-tiles">
            <div className="is-talking"><img src={teacher} width="340" height="255" alt="" loading="lazy" decoding="async" /><span>{c.teacher}</span></div>
            <div><img src={you} width="320" height="240" alt="" loading="lazy" decoding="async" /><span>{c.you}</span></div>
            <div><img src={student} width="340" height="255" alt="" loading="lazy" decoding="async" /><span>{c.student}</span></div>
          </div>
        </div>
        <div className="hp-room-bar">{BAR.map(([icon, state]) => <span key={icon} data-state={state || undefined}><Icon of={icon} /></span>)}</div>
      </div>
    </figure>
  );
};

export const LiveClasses: React.FC<{ lang: Lang; onClasses: () => void }> = ({ lang, onClasses }) => {
  const c = WORDS[lang].live;
  const programs = LANDING[lang].programs;
  return (
    <section id="live" className="hp-section" aria-labelledby="hp-live-title">
      <div className="lp-wrap">
        <div className="hp-live">
          <Classroom lang={lang} />
          <div>
            <h2 id="hp-live-title" className="hp-h2 is-live" data-reveal>{c.title} <em>{c.accent}</em></h2>
            <ul className="hp-facts" data-reveal>
              {c.facts.map(([name, text]) => <li key={name}><b>{name}</b>{text}</li>)}
            </ul>
            <div className="hp-row" data-reveal>
              <button type="button" className="hp-btn is-blue" onClick={onClasses}>{c.cta}<Icon of="go" /></button>
              <Link to={TOPIC_PATHS.online[lang]} className="hp-btn is-line">{c.how}</Link>
            </div>
          </div>
        </div>

        <ol id="how" className="hp-steps" data-reveal data-stagger>
          {c.steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
        </ol>

        <div id="programs" className="hp-programs">
          <div data-reveal><h3>{c.programsTitle}</h3><p>{c.programsText}</p></div>
          <div data-reveal>
            {programs.items.map((item, i) => (
              <details key={item.id} name="hp-programs" open={i === 0 || undefined}>
                <summary><span><b>{item.tab}</b><small>{item.exams}</small></span><Icon of="down" /></summary>
                <div className="hp-program">
                  <p>{item.desc}</p>
                  <ul>{item.includes.map(line => <li key={line}>{line}</li>)}</ul>
                  <p className="hp-program-links">
                    {PROGRAM_TOPICS[item.id].map(id => <Link key={id} to={TOPIC_PATHS[id][lang]} className="hp-link">{TOPICS[lang][id].name}</Link>)}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
