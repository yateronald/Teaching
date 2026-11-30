import { Link, useLocation } from 'react-router-dom';
import { LoginOutlined, SafetyCertificateOutlined, UserAddOutlined } from '@ant-design/icons';
import { useMounted } from '../shell';
import type { Lang } from '../types';
import { accountPath } from './paths';
import { useAccount } from './store';

export type TrackReminderContext = 'roadmap' | 'lesson' | 'course' | 'practice' | 'progress' | 'certificate';

interface Props {
  lang: Lang;
  context?: TrackReminderContext;
  variant?: 'banner' | 'compact' | 'inline';
  nextPath?: string;
  className?: string;
}

const COPY: Record<Lang, Record<TrackReminderContext, { title: string; body: string }>> = {
  en: {
    roadmap: {
      title: 'Sign in to track your progress and earn certificates',
      body: 'Feel free to preview lessons as a guest. To save completed activities, unlock module assessments sequentially, and earn official certificates, sign in to your account.',
    },
    lesson: {
      title: 'Sign in so this score is saved to your account',
      body: 'Live corrections work immediately as a guest, but scores, XP, and module completion are only recorded when you are signed in.',
    },
    course: {
      title: 'Sign in to save lessons completed in this course',
      body: 'Progress tracking and course completion count toward your study path and certificate only when you are logged in.',
    },
    practice: {
      title: 'Sign in to keep this score and count it on your path',
      body: 'You receive full feedback right here, and signing in saves your best result, streak, and study path progress.',
    },
    progress: {
      title: 'Sign in to track your learning progress',
      body: 'Scores, XP, completed lessons, module masteries, and official PDF certificates are saved to your learner account once you sign in.',
    },
    certificate: {
      title: 'Account sign-in is required for assessments and certificates',
      body: 'Sign in or create a free account to pass each module assessment sequentially, sit the final path exam, and receive a verifiable certificate.',
    },
  },
  fr: {
    roadmap: {
      title: 'Connectez-vous pour suivre vos progrès et obtenir vos certificats',
      body: 'Vous pouvez explorer librement en tant qu’invité, mais vos scores, le déblocage progressif des modules et les certificats ne sont enregistrés qu’une fois connecté.',
    },
    lesson: {
      title: 'Connectez-vous pour enregistrer ce résultat',
      body: 'La correction s’affiche tout de suite en invité, mais vos scores, XP et leçons terminées sont enregistrés uniquement lorsque vous êtes connecté.',
    },
    course: {
      title: 'Connectez-vous pour suivre votre avancée dans ce cours',
      body: 'Le suivi des leçons et la validation des modules du parcours sont enregistrés uniquement pour les comptes connectés.',
    },
    practice: {
      title: 'Connectez-vous pour sauvegarder ce score',
      body: 'Vous obtenez la correction complète sur cette page. Connectez-vous pour conserver vos meilleurs scores et créditer votre parcours.',
    },
    progress: {
      title: 'Connectez-vous pour suivre votre progression',
      body: 'Vos scores, XP, leçons validées, évaluations de modules et certificats PDF officiels sont liés à votre compte connecté.',
    },
    certificate: {
      title: 'Connexion requise pour les évaluations et certificats',
      body: 'Connectez-vous ou créez un compte gratuit pour valider chaque module dans l’ordre, passer l’examen final et obtenir un certificat vérifiable.',
    },
  },
};

export function LoginTrackReminder({ lang, context = 'roadmap', variant = 'banner', nextPath, className = '' }: Props) {
  const mounted = useMounted();
  const account = useAccount();
  const { pathname, search } = useLocation();

  if (!mounted || account.status === 'unknown' || account.user) return null;

  const returnTo = nextPath ?? `${pathname}${search}`;
  const signInHref = accountPath('signIn', lang, returnTo);
  const signUpHref = accountPath('signUp', lang, returnTo);
  const c = COPY[lang][context];
  const fr = lang === 'fr';

  return (
    <aside
      className={`ax-track-rem is-${variant}${className ? ` ${className}` : ''}`}
      aria-label={c.title}
    >
      <div className="ax-track-rem-main">
        <div className="ax-track-rem-ico" aria-hidden>
          <SafetyCertificateOutlined />
        </div>
        <div className="ax-track-rem-body">
          <strong>{c.title}</strong>
          <p>{c.body}</p>
        </div>
      </div>
      <div className="ax-track-rem-actions">
        <Link to={signInHref} className="lp-btn lp-btn-primary lp-btn-sm">
          <LoginOutlined /> {fr ? 'Se connecter' : 'Sign in'}
        </Link>
        <Link to={signUpHref} className="lp-btn lp-btn-ghost lp-btn-sm">
          <UserAddOutlined /> {fr ? 'Créer un compte' : 'Create free account'}
        </Link>
      </div>
    </aside>
  );
}
