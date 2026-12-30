import React from 'react';
import { Link } from 'react-router-dom';
import { MailOutlined } from '@ant-design/icons';
import { BRAND_LOGO, CONTACT_EMAIL, LANDING, PATHS, type Lang } from './landingContent';
import { LanguageLinks } from './LanguageMenu';
import { EXAM_SIMULATOR_PATHS, OFFERS_PATHS, TOPIC_PATHS, type TopicId } from './sitePages';
import { TOPICS } from './topicContent';
import { LEGAL_PATHS } from '../../legal/paths';
import { publicAddress } from '../../locale/addresses';
import { BOOKS_HOME, booksLabel } from '../../learn/books/menu';
import { BOOKS_SAMPLE } from '../../learn/books/sample';

const LEARN_LINKS: Record<Lang, [string, string][]> = {
  en: [['All online courses', '/learn/'], ['Free level test', '/learn/french-level-test/'], ['French games', '/learn/games/']],
  fr: [['Tous les cours en ligne', '/fr/apprendre/'], ['Test de niveau gratuit', '/fr/apprendre/test-de-niveau/'], ['Jeux de français', '/fr/apprendre/jeux/']],
};

const COURSE_TOPICS: TopicId[] = ['online', 'business', 'kids'];
/** The page of upcoming groups and current offers. */
const OFFERS_LABEL: Record<Lang, string> = { en: 'Upcoming groups and offers', fr: 'Prochains groupes et offres' };
const SIM_PAGE_LABEL: Record<Lang, string> = { en: 'TCF Exam Simulator', fr: 'Simulateur d’examen TCF' };

interface Props {
  lang: Lang;
  /** Prefix of the section links: '' on the home page, the home path elsewhere. */
  sectionBase?: string;
  onDemo: () => void;
}

/**
 * Footer shared by every public page. Its links to the exam and course pages
 * are how visitors and search engines find those pages from anywhere on the site.
 */
const SiteFooter: React.FC<Props> = ({ lang, sectionBase = '', onDemo }) => {
  const f = LANDING[lang].footer;
  const href = (h: string) => publicAddress(h.startsWith('#') ? `${sectionBase}${h}` : h);
  return (
    <footer className="lp-footer">
      <div className="lp-wrap">
        <div className="lp-footer-grid">
          <div className="lp-footer-brand">
            <Link to={PATHS[lang]} className="lp-brand is-light" aria-label="Learn French with Natives">
              <img src={BRAND_LOGO} alt="" width="40" height="40" loading="lazy" />
              <span><strong>Learn French</strong><em>with Natives</em></span>
            </Link>
            <p>{f.tagline}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="lp-footer-mail"><MailOutlined /><span><small>{f.contactLabel}</small>{CONTACT_EMAIL}</span></a>
          </div>
          <nav aria-label={f.exams}>
            <p className="lp-footer-title">{f.exams}</p>
            <ul>
              <li><Link to={EXAM_SIMULATOR_PATHS[lang]}>{SIM_PAGE_LABEL[lang]}</Link></li>
              {f.examLinks.map(x => <li key={x.topic}><Link to={TOPIC_PATHS[x.topic][lang]}>{x.label}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label={f.live}>
            <p className="lp-footer-title">{f.live}</p>
            <ul>
              {COURSE_TOPICS.map(id => <li key={id}><Link to={TOPIC_PATHS[id][lang]}>{TOPICS[lang][id].name}</Link></li>)}
              <li><Link to={OFFERS_PATHS[lang]}>{OFFERS_LABEL[lang]}</Link></li>
              {f.liveLinks.map(x => <li key={x.label}><a href={href(x.href)}>{x.label}</a></li>)}
            </ul>
          </nav>
          <nav aria-label={f.online}>
            <p className="lp-footer-title">{f.online}</p>
            <ul>
              {LEARN_LINKS[lang].map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}
              {BOOKS_SAMPLE && <li><Link to={BOOKS_HOME[lang]}>{booksLabel(lang)}</Link></li>}
              {f.onlineLinks.map(x => <li key={x.label}><a href={href(x.href)}>{x.label}</a></li>)}
            </ul>
          </nav>
          <nav aria-label={f.company}>
            <p className="lp-footer-title">{f.company}</p>
            <ul>
              {f.companyLinks.map(x => (
                <li key={x.label}>{x.demo ? <button type="button" onClick={onDemo}>{x.label}</button> : <a href={href(x.href)}>{x.label}</a>}</li>
              ))}
            </ul>
            <p className="lp-footer-title is-spaced">{f.languages}</p>
            <LanguageLinks lang={lang} />
          </nav>
        </div>
        <div className="lp-footer-bottom">
          <p>© {new Date().getFullYear()} Learn French with Natives · {f.rights}</p>
          <p className="lp-footer-legal">
            <Link to={LEGAL_PATHS.privacy[lang]}>{lang === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy'}</Link>
            <Link to={LEGAL_PATHS.terms[lang]}>{lang === 'fr' ? 'Conditions d’utilisation' : 'Terms of Service'}</Link>
          </p>
          <p>{f.made}</p>
        </div>
      </div>
      <div className="lp-tricolore" aria-hidden><i /><i /><i /></div>
    </footer>
  );
};

export default SiteFooter;
