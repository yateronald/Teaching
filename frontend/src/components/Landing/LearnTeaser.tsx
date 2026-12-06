import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, AudioOutlined, CheckOutlined, CustomerServiceOutlined, SafetyCertificateOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { CATEGORIES, LEARN_BASE, categoryPath, imageUrl } from '../../learn/categories';
import { COURSES } from '../../learn/catalog';
import { DICTATIONS } from '../../learn/practice/dictation/catalog';
import { tx } from '../../learn/types';
import type { Lang } from './landingContent';

const TOTAL_COURSES = COURSES.length;
const TOTAL_DICTATIONS = DICTATIONS.length;

// The home page section that opens the courses (/learn/, /fr/apprendre/).
const COPY = {
  en: {
    eyebrow: 'French online academy',
    title: 'Start learning now, for free',
    paidTitle: `All ${TOTAL_COURSES}+ interactive French paths, from starter to fluency`,
    sub: 'More than 490 interactive courses, 221 reading & listening activities and 5 French games designed by our teaching team, from your first words to C2 in TCF and TEF Canada. The first module of every path is free.',
    paidSub: `${TOTAL_COURSES}+ interactive courses, ${TOTAL_DICTATIONS} graded dictations, 400+ practice labs and 5 French games from A1 to C2. Module 1 of every path is free with an account; Standard and Premium unlock everything.`,
    points: ['Native French audio', '221 practice drills', 'Certificates of completion (Premium)'],
    paidPoints: ['Native French audio', `${TOTAL_DICTATIONS} studio dictations`, 'Verifiable certificates (Standard & Premium)'],
    all: 'Explore free courses',
    paidAll: 'Browse all courses',
    comparePlans: 'See Standard & Premium plans',
    test: 'Free 10-min level test',
    practiceLabel: 'Reading & Listening Studio',
    studioCardKicker: `All ${CATEGORIES.length} paths · A1–C2`,
    studioCardTitle: 'Explore 490+ free courses & 221 practice drills',
    paidStudioCardTitle: `Explore ${TOTAL_COURSES}+ courses & ${TOTAL_DICTATIONS} dictations`,
    studioCardCta: 'Open free academy',
    paidStudioCardCta: 'Open full academy',
    allPathsLabel: `All ${CATEGORIES.length} learning paths:`,
  },
  fr: {
    eyebrow: 'Académie en ligne',
    title: 'Commencez à apprendre maintenant, gratuitement',
    paidTitle: `${TOTAL_COURSES}+ parcours de français interactifs, du niveau A1 au niveau C2`,
    sub: 'Plus de 490 cours interactifs, 221 activités d’écoute et de lecture et 5 jeux conçus par notre équipe pédagogique, de vos premiers mots jusqu’au C2 du TCF et du TEF Canada. Le premier module de chaque parcours est gratuit.',
    paidSub: `${TOTAL_COURSES}+ cours interactifs, ${TOTAL_DICTATIONS} dictées corrigées, 400+ ateliers pratiques et 5 jeux de A1 à C2. Le premier module de chaque parcours est gratuit ; Standard et Premium débloquent l’intégralité du catalogue.`,
    points: ['Audio en français natif', '221 activités pratiques', 'Certificats de réussite (Premium)'],
    paidPoints: ['Audio en français natif', `${TOTAL_DICTATIONS} dictées guidées`, 'Certificats vérifiables (Standard & Premium)'],
    all: 'Explorer les cours gratuits',
    paidAll: 'Explorer le catalogue',
    comparePlans: 'Voir Standard & Premium',
    test: 'Test de niveau gratuit (10 min)',
    practiceLabel: 'Atelier d’écoute & lecture',
    studioCardKicker: `${CATEGORIES.length} parcours · A1–C2`,
    studioCardTitle: 'Explorer plus de 490 cours gratuits et 221 exercices',
    paidStudioCardTitle: `Explorer ${TOTAL_COURSES}+ cours et ${TOTAL_DICTATIONS} dictées`,
    studioCardCta: 'Ouvrir l’espace gratuit',
    paidStudioCardCta: 'Ouvrir l’académie',
    allPathsLabel: `Les ${CATEGORIES.length} parcours gratuits :`,
  },
};
const POINT_ICONS = [<AudioOutlined />, <CustomerServiceOutlined />, <SafetyCertificateOutlined />];
const PLACEMENT: Record<Lang, string> = { en: '/learn/french-level-test/', fr: '/fr/apprendre/test-de-niveau/' };
const FEATURED_IDS = ['beginner', 'tcf', 'tef-quebec', 'delf-dalf', 'listening', 'reading', 'grammar'];

const LearnTeaser: React.FC<{ lang: Lang; isPremiumMode?: boolean }> = ({ lang, isPremiumMode = false }) => {
  const c = COPY[lang];
  const featured = FEATURED_IDS
    .map(id => CATEGORIES.find(cat => cat.id === id))
    .filter((cat): cat is (typeof CATEGORIES)[number] => Boolean(cat));
  const pts = isPremiumMode ? c.paidPoints : c.points;

  return (
    <section id="learn" className="lp-section lp-learn" aria-labelledby="lp-learn-title">
      <div className="lp-wrap">
        <div className="lp-learn-head" data-reveal>
          <div>
            <p className="lp-eyebrow">{c.eyebrow}</p>
            <h2 id="lp-learn-title">{isPremiumMode ? c.paidTitle : c.title}</h2>
            <p>{isPremiumMode ? c.paidSub : c.sub}</p>
            <ul>{pts.map((p, i) => <li key={p}><span aria-hidden>{POINT_ICONS[i]}</span>{p}</li>)}</ul>
          </div>
          <div className="lp-learn-ctas">
            <Link to={LEARN_BASE[lang]} className="lp-btn lp-btn-primary">{isPremiumMode ? c.paidAll : c.all}<ArrowRightOutlined /></Link>
            {isPremiumMode ? (
              <a href="#pricing" className="lp-btn lp-btn-ghost">{c.comparePlans}</a>
            ) : (
              <Link to={PLACEMENT[lang]} className="lp-btn lp-btn-ghost"><ThunderboltOutlined />{c.test}</Link>
            )}
          </div>
        </div>

        {/* Balanced 4x2 visual grid (7 flagship paths + 1 dark-navy academy spotlight tile — zero orphans) */}
        <ul className="lp-learn-grid" data-reveal data-stagger>
          {featured.map(cat => (
            <li key={cat.id}>
              <Link to={categoryPath(cat, lang)} className="lp-learn-tile">
                <img src={imageUrl(cat.image, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />
                <span className="lp-learn-tile-body">
                  <strong>{tx(cat.name, lang)}</strong>
                  <em>{tx(cat.tag, lang)}</em>
                </span>
                <ArrowRightOutlined className="lp-learn-arrow" aria-hidden />
              </Link>
            </li>
          ))}
          <li>
            <Link to={LEARN_BASE[lang]} className="lp-learn-tile is-all">
              <span className="lp-learn-all-flag" aria-hidden><i /><i /><i /></span>
              <span className="lp-learn-all-k">{c.studioCardKicker}</span>
              <strong>{isPremiumMode ? c.paidStudioCardTitle : c.studioCardTitle}</strong>
              <span className="lp-learn-all-go">{isPremiumMode ? c.paidStudioCardCta : c.studioCardCta} <ArrowRightOutlined aria-hidden /></span>
            </Link>
          </li>
        </ul>

        {/* Complete SEO & quick-jump strip covering every path */}
        <nav className="lp-learn-pills" aria-label={c.allPathsLabel} data-reveal>
          <span><CheckOutlined aria-hidden /> {c.allPathsLabel}</span>
          {CATEGORIES.map(cat => (
            <Link key={cat.id} to={categoryPath(cat, lang)}>{tx(cat.name, lang)}</Link>
          ))}
        </nav>
      </div>
    </section>
  );
};

export default LearnTeaser;
