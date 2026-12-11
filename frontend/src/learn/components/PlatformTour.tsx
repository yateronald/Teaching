import { useEffect, useRef } from 'react';
import { CheckCircleFilled, CloseOutlined, PlayCircleFilled } from '@ant-design/icons';
import { mediaUrl } from '../mediaUrl';
import { useMounted } from '../shell';
import type { Lang } from '../types';
import './PlatformTour.css';

const TOUR_VIDEO = mediaUrl('/learn/video/platform-tour.mp4');
const TOUR_POSTER = mediaUrl('/learn/video/platform-tour-poster.jpg');
const TOUR_VTT = mediaUrl('/learn/video/platform-tour-en.vtt');
const TOUR_DURATION = '4:43';

// Starts from videos/platform-tour/chapters.json (written by build2.mjs).
const CHAPTERS = [
  { t: 0, time: '0:00', en: 'Welcome', fr: 'Bienvenue' },
  { t: 16, time: '0:16', en: 'Your language: Hindi & Punjabi', fr: 'Votre langue : hindi et pendjabi' },
  { t: 59, time: '0:59', en: 'Find your level', fr: 'Trouver son niveau' },
  { t: 98, time: '1:38', en: 'Your study path', fr: 'Votre parcours' },
  { t: 125, time: '2:05', en: 'Inside a lesson', fr: 'Dans une leçon' },
  { t: 152, time: '2:32', en: 'Your daily routine', fr: 'La routine quotidienne' },
  { t: 192, time: '3:12', en: 'Search & library', fr: 'Recherche et bibliothèque' },
  { t: 207, time: '3:27', en: 'Practice studios & games', fr: 'Ateliers et jeux' },
  { t: 262, time: '4:22', en: 'Get started', fr: 'Commencer' },
] as const;

/**
 * Horizontal preview card inviting learners on /learn/ to launch the
 * narrated platform walkthrough modal.
 */
export function PlatformTourCard({ lang, onOpen }: { lang: Lang; onOpen: () => void }) {
  const fr = lang === 'fr';
  const points = fr
    ? [
        'Le site en hindi ou en pendjabi pour les apprenants indiens',
        'Test de niveau et parcours personnalisé',
        'Plan du jour, révision des mots et des erreurs',
        'Recherche, bibliothèque, lecture, écoute, dictée et jeux',
      ]
    : [
        'The site in Hindi or Punjabi for learners from India',
        'Level test and your own study path',
        'Daily plan, word review and mistakes to fix',
        'Search, library, reading, listening, dictation and games',
      ];

  return (
    <section className="pt-sec" aria-labelledby="pt-tour-title">
      <div className="lp-wrap">
        <div className="pt-card">
          <button
            type="button"
            className="pt-thumb-btn"
            onClick={onOpen}
            aria-label={fr ? 'Regarder la visite guidée de la plateforme (4 minutes 43)' : 'Watch the guided platform walkthrough video (4 minutes 43)'}
          >
            <img
              src={TOUR_POSTER}
              alt={fr ? 'Aperçu de la visite vidéo de Learn French with Natives' : 'Learn French with Natives guided platform walkthrough preview'}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
            />
            <span className="pt-play-badge">
              <PlayCircleFilled aria-hidden /> {fr ? 'Lancer la visite' : 'Watch tour'}
            </span>
            <span className="pt-dur-pill">{TOUR_DURATION}</span>
          </button>

          <div className="pt-copy">
            <p className="lp-eyebrow">{fr ? 'Visite guidée · Vidéo en anglais' : 'Guided Walkthrough · Video Tour'}</p>
            <h2 id="pt-tour-title">
              {fr ? 'Utilisez la plateforme efficacement, en moins de 5 minutes' : 'Learn to use the platform well, in under 5 minutes'}
            </h2>
            <p>
              {fr
                ? 'Une vraie visite du site : choisir sa langue (anglais, français, hindi ou pendjabi), passer le test de niveau, suivre son parcours, garder une routine de 10 minutes par jour et s’entraîner avec la lecture, l’écoute, la dictée et les jeux.'
                : 'A real walkthrough of the site: choose your language (English, French, Hindi or Punjabi), take the level test, follow your study path, keep a 10-minute daily routine and practise with reading, listening, dictation and games.'}
            </p>
            <ul className="pt-points">
              {points.map((point) => (
                <li key={point}>
                  <CheckCircleFilled aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-actions">
              <button type="button" className="lp-btn lp-btn-primary" onClick={onOpen}>
                <PlayCircleFilled aria-hidden /> {fr ? 'Regarder la visite guidée' : 'Watch platform tour'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Lazy-mounted modal video player with English captions and clickable
 * chapter markers aligned to the rendered walkthrough video.
 */
export function PlatformTourModal({ lang, open, onClose }: { lang: Lang; open: boolean; onClose: () => void }) {
  const fr = lang === 'fr';
  const mounted = useMounted();
  const videoRef = useRef<HTMLVideoElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open || !mounted) return;
    const video = videoRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      video?.pause();
    };
  }, [open, mounted]);

  if (!open || !mounted) return null;

  const jumpTo = (sec: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = sec;
    video.play().catch(() => {});
  };

  return (
    <div
      className="pt-modal-bg"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pt-modal" role="dialog" aria-modal="true" aria-labelledby="pt-modal-title">
        <div className="pt-modal-head">
          <div>
            <strong id="pt-modal-title">
              {fr ? 'Visite guidée — Learn French with Natives' : 'Platform Walkthrough — Learn French with Natives'}
            </strong>
            <small>
              {fr
                ? 'Voix anglaise · Sous-titres à l’écran · Cliquez sur un chapitre pour y accéder'
                : 'English voice guide · On-screen subtitles · Click any chapter to jump'}
            </small>
          </div>
          <button
            type="button"
            className="pt-close"
            onClick={onClose}
            aria-label={fr ? 'Fermer la vidéo' : 'Close tour video'}
          >
            <CloseOutlined aria-hidden />
          </button>
        </div>

        <div className="pt-video-wrap">
          <video
            ref={videoRef}
            controls
            playsInline
            autoPlay
            preload="metadata"
            poster={TOUR_POSTER}
          >
            <source src={TOUR_VIDEO} type="video/mp4" />
            <track kind="captions" src={TOUR_VTT} srcLang="en" label="English" />
          </video>
        </div>

        <div className="pt-chapters" aria-label={fr ? 'Chapitres de la vidéo' : 'Video chapters'}>
          {CHAPTERS.map((ch) => (
            <button key={ch.t} type="button" className="pt-chap-btn" onClick={() => jumpTo(ch.t)}>
              <b>{ch.time}</b>
              <span>{fr ? ch.fr : ch.en}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
