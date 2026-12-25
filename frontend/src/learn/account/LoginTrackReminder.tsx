import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CloseOutlined, ExclamationCircleFilled, LoginOutlined, UserAddOutlined } from '@ant-design/icons';
import { useMounted } from '../shell';
import type { Lang } from '../types';
import { accountPath } from './paths';
import { useAccount } from './store';

export type TrackReminderContext =
  | 'roadmap'
  | 'lesson'
  | 'course'
  | 'practice'
  | 'progress'
  | 'certificate'
  | 'game'
  | 'placement';

interface Props {
  lang: Lang;
  context?: TrackReminderContext;
  variant?: 'banner' | 'compact' | 'inline' | 'player';
  nextPath?: string;
  className?: string;
}

const COPY: Record<Lang, Record<TrackReminderContext, { title: string; body: string; player: string }>> = {
  en: {
    roadmap: {
      title: 'Guest mode: your progress will be lost unless you sign in',
      body: 'You can browse lessons freely without an account, but none of your completed steps, scores, XP, or module quizzes are saved. Sign in to save all your progress and unlock certificates.',
      player: 'Guest mode: your progress is not saved and will be lost.',
    },
    lesson: {
      title: 'Not signed in: this lesson score will not be saved',
      body: 'You get instant corrections as a guest, but your score, XP, streak, and course progress will be lost when you leave. Sign in to keep everything saved.',
      player: 'Guest mode: this lesson progress will be lost when you leave.',
    },
    course: {
      title: 'Sign in so you do not lose your course progress',
      body: 'Completed lessons, quiz scores, and module mastery are deleted at the end of a guest session. Sign in or create a free account to save everything automatically.',
      player: 'Guest mode: course progress is not saved.',
    },
    practice: {
      title: 'Guest session: practice scores are not saved',
      body: 'You see live feedback right here, but your listening, reading, and dictation scores will be lost unless you sign in to save your full activity history.',
      player: 'Guest mode: practice scores are not saved.',
    },
    progress: {
      title: 'Sign in to save all your learning progress',
      body: 'As a guest, everything you complete is temporary and will be lost. Sign in to track every course, practice studio, daily streak and certificate in one dashboard.',
      player: 'Sign in to save your progress.',
    },
    certificate: {
      title: 'Sign in required to save module quizzes and earn certificates',
      body: 'Module progress, final exams and PDF certificates are stored only on a signed-in learner account.',
      player: 'Sign in required for module quizzes and certificates.',
    },
    game: {
      title: 'Playing as a guest: high scores and streaks will be lost',
      body: 'High scores, story stars, daily word streaks, and XP are only saved when you are signed in. Sign in to keep every game result on your dashboard.',
      player: 'Guest mode: game scores are not saved.',
    },
    placement: {
      title: 'Sign in to save your CEFR level result to your profile',
      body: 'Without an account, your placement level and recommended study path reset when you leave. Sign in to keep your result and track progress from it.',
      player: 'Sign in to save your level result.',
    },
  },
  fr: {
    roadmap: {
      title: 'Mode invité : votre progression sera perdue sans connexion',
      body: 'Vous pouvez explorer les leçons librement, mais ni vos étapes validées, ni vos scores, ni vos XP ne sont enregistrés. Connectez-vous pour tout sauvegarder et obtenir vos certificats.',
      player: 'Mode invité : votre progression n’est pas enregistrée et sera perdue.',
    },
    lesson: {
      title: 'Hors connexion : le score de cette leçon ne sera pas sauvegardé',
      body: 'La correction s’affiche tout de suite en invité, mais vos points, votre série et votre avancée seront perdus en quittant. Connectez-vous pour tout conserver.',
      player: 'Mode invité : l’avancée de cette leçon sera perdue en quittant.',
    },
    course: {
      title: 'Connectez-vous pour ne pas perdre votre avancée dans ce cours',
      body: 'Les leçons terminées et résultats aux quiz sont perdus sans compte connecté. Connectez-vous ou créez un compte gratuit pour tout sauvegarder automatiquement.',
      player: 'Mode invité : ce cours n’est pas enregistré.',
    },
    practice: {
      title: 'Session invité : vos scores de pratique ne sont pas sauvegardés',
      body: 'Vous voyez la correction immédiatement, mais vos scores d’écoute, de lecture et de dictée seront perdus sans connexion à votre compte.',
      player: 'Mode invité : vos scores ne sont pas sauvegardés.',
    },
    progress: {
      title: 'Connectez-vous pour sauvegarder toute votre progression',
      body: 'En mode invité, vos activités restent temporaires et sont perdues à la fermeture. Connectez-vous pour suivre cours, ateliers, séries et certificats dans votre tableau de bord.',
      player: 'Connectez-vous pour tout sauvegarder.',
    },
    certificate: {
      title: 'Connexion requise pour sauvegarder les quiz et obtenir un certificat',
      body: 'La validation des modules, l’examen final et les certificats PDF sont enregistrés uniquement sur un compte connecté.',
      player: 'Connexion requise pour les évaluations.',
    },
    game: {
      title: 'Mode invité : vos meilleurs scores et séries seront perdus',
      body: 'Vos meilleurs scores, étoiles d’histoire, séries du mot du jour et XP sont conservés uniquement lorsque vous êtes connecté. Connectez-vous pour garder vos résultats.',
      player: 'Mode invité : scores non enregistrés.',
    },
    placement: {
      title: 'Connectez-vous pour enregistrer votre niveau CECRL',
      body: 'Sans compte, le résultat du test de niveau est perdu en quittant la page. Connectez-vous pour sauvegarder votre niveau et personnaliser votre parcours.',
      player: 'Connectez-vous pour garder votre niveau.',
    },
  },
};

export function LoginTrackReminder({ lang, context = 'roadmap', variant = 'banner', nextPath, className = '' }: Props) {
  const mounted = useMounted();
  const account = useAccount();
  const { pathname, search } = useLocation();
  const [dismissed, setDismissed] = useState(false);

  // Drawn from the start for a visitor, so that nothing moves when the account answers. On a
  // device where someone signed in (mode null until the answer) it waits: they must not see it.
  if (account.user || account.mode === null) return null;
  if (variant === 'player' && dismissed) return null;

  const returnTo = nextPath ?? `${pathname}${mounted ? search : ''}`;
  const signInHref = accountPath('signIn', lang, returnTo);
  const signUpHref = accountPath('signUp', lang, returnTo);
  const c = COPY[lang][context];
  const fr = lang === 'fr';

  if (variant === 'player') {
    return (
      <div className={`ax-track-player${className ? ` ${className}` : ''}`} role="status" data-nosnippet="">
        <span className="ax-track-player-msg">
          <ExclamationCircleFilled aria-hidden />
          <span>{c.player}</span>
        </span>
        <span className="ax-track-player-acts">
          <Link to={signInHref} className="ax-track-player-btn">
            <LoginOutlined aria-hidden /> {fr ? 'Se connecter pour sauvegarder' : 'Sign in to save'}
          </Link>
          <button
            type="button"
            className="ax-track-player-close"
            onClick={() => setDismissed(true)}
            aria-label={fr ? 'Fermer l’avis' : 'Dismiss notice'}
          >
            <CloseOutlined aria-hidden />
          </button>
        </span>
      </div>
    );
  }

  return (
    <aside
      className={`ax-track-rem is-${variant}${className ? ` ${className}` : ''}`}
      aria-label={c.title}
      data-nosnippet=""
    >
      <div className="ax-track-rem-main">
        <div className="ax-track-rem-ico" aria-hidden>
          <ExclamationCircleFilled />
        </div>
        <div className="ax-track-rem-body">
          <span className="ax-track-rem-kicker">
            {fr ? 'Hors connexion · Non sauvegardé' : 'Not signed in · Not saved'}
          </span>
          <strong>{c.title}</strong>
          <p>{c.body}</p>
        </div>
      </div>
      <div className="ax-track-rem-actions">
        <Link to={signInHref} className="lp-btn lp-btn-primary lp-btn-sm">
          <LoginOutlined /> {fr ? 'Se connecter' : 'Sign in'}
        </Link>
        <Link to={signUpHref} className="lp-btn lp-btn-ghost lp-btn-sm">
          <UserAddOutlined /> {fr ? 'Créer un compte gratuit' : 'Create free account'}
        </Link>
      </div>
    </aside>
  );
}
