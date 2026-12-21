// The words of the Feedback page and of the window that asks for feedback (English and French).
import type { Lang } from '../types';
import type { FeedbackKind, MyFeedback } from './api';

export interface FeedbackCopy {
  title: string; sub: string;
  formTitle: string;
  kinds: Record<FeedbackKind, { label: string; hint: string; question: string; placeholder: string }>;
  rating: string; ratingWords: [string, string, string, string, string];
  stars: (n: number) => string;
  optional: string;
  send: string; sending: string;
  errRating: string; errComment: (min: number) => string;
  thanksTitle: string; thanksText: string; another: string;
  mineTitle: string; mineEmpty: string;
  status: Record<MyFeedback['status'], string>;
  statusHint: Record<MyFeedback['status'], string>;
  promise: string;
  needHelp: string; needHelpLink: string;
  loadError: string; retry: string; notReady: string; notReadyText: string;
  guestTitle: string; guestText: string; signIn: string; signUp: string;
  // The window that asks.
  askTitle: string; askText: string; askMore: string; askOther: string;
  askLater: string; askNever: string; askClose: string; askThanks: string; askThanksText: string;
  errors: Record<string, string>; errorDefault: string;
}

const en: FeedbackCopy = {
  title: 'Feedback',
  sub: 'Your opinion shapes the platform. Tell us what you like, what is missing, and the courses you would like to find.',
  formTitle: 'What would you like to tell us?',
  kinds: {
    feedback: {
      label: 'Rate the platform', hint: 'Stars, and a few words if you wish',
      question: 'What do you like? What could be better?', placeholder: 'The lessons, the videos, the exercises, the exam simulator…',
    },
    feature: {
      label: 'Suggest a feature', hint: 'Something the platform should do',
      question: 'What would you like the platform to do?', placeholder: 'Describe your idea and how it would help you learn…',
    },
    course: {
      label: 'Request a course', hint: 'A subject you would like to study',
      question: 'Which course or subject would you like to find?', placeholder: 'Example: French for job interviews, level B1…',
    },
  },
  rating: 'Your rating', ratingWords: ['Poor', 'Could be better', 'Good', 'Very good', 'Excellent'],
  stars: n => (n === 1 ? '1 star' : `${n} stars`),
  optional: 'optional',
  send: 'Send my feedback', sending: 'Sending…',
  errRating: 'Please choose a number of stars.',
  errComment: min => `Please write a few words (at least ${min} characters).`,
  thanksTitle: 'Thank you!', thanksText: 'We read every message. Yours is with our team now.', another: 'Send something else',
  mineTitle: 'What you have sent', mineEmpty: 'Nothing yet. Your messages will be listed here, with what became of them.',
  status: { received: 'Received', planned: 'Planned', done: 'Done' },
  statusHint: { received: 'Our team has it.', planned: 'We plan to do it.', done: 'It is done. Thank you!' },
  promise: 'Read by our team, never published.',
  needHelp: 'A problem or a question about your account?', needHelpLink: 'Contact support',
  loadError: 'Feedback could not be loaded. Check your connection and try again.', retry: 'Try again',
  notReady: 'Feedback is being set up', notReadyText: 'This page will be available very soon. Please come back a little later.',
  guestTitle: 'Sign in to give your feedback', guestText: 'Your opinion helps us improve the courses. Sign in so we know which learner it comes from.',
  signIn: 'Sign in', signUp: 'Create a free account',
  askTitle: 'How is your experience so far?',
  askText: 'Your opinion helps us improve the platform. It takes less than a minute.',
  askMore: 'Tell us more', askOther: 'Or:',
  askLater: 'Not now', askNever: 'Do not ask again', askClose: 'Close', askThanks: 'Thank you!', askThanksText: 'Your feedback is with our team.',
  errors: {
    RATING_REQUIRED: 'Please choose a number of stars.',
    COMMENT_REQUIRED: 'Please describe your request in a few words.',
    TOO_MANY_TODAY: 'Thank you! You have already sent several messages today. Please try again tomorrow.',
    TOO_MANY: 'Too many messages in a short time. Please wait a moment.',
    NOT_READY: 'Feedback is not available yet. Please try again later.',
    NETWORK: 'No connection. Check your internet and try again.',
  },
  errorDefault: 'Something went wrong. Please try again.',
};

const fr: FeedbackCopy = {
  title: 'Votre avis',
  sub: 'Votre avis fait évoluer la plateforme. Dites-nous ce qui vous plaît, ce qui manque, et les cours que vous aimeriez trouver.',
  formTitle: 'Que souhaitez-vous nous dire\u00a0?',
  kinds: {
    feedback: {
      label: 'Noter la plateforme', hint: 'Des étoiles, et quelques mots si vous le souhaitez',
      question: 'Qu’est-ce qui vous plaît\u00a0? Que pourrait-on améliorer\u00a0?', placeholder: 'Les leçons, les vidéos, les exercices, le simulateur d’examen…',
    },
    feature: {
      label: 'Proposer une fonctionnalité', hint: 'Quelque chose que la plateforme devrait faire',
      question: 'Qu’aimeriez-vous que la plateforme fasse\u00a0?', placeholder: 'Décrivez votre idée et comment elle vous aiderait à apprendre…',
    },
    course: {
      label: 'Demander un cours', hint: 'Un sujet que vous aimeriez étudier',
      question: 'Quel cours ou quel sujet aimeriez-vous trouver\u00a0?', placeholder: 'Exemple\u00a0: le français pour un entretien d’embauche, niveau B1…',
    },
  },
  rating: 'Votre note', ratingWords: ['Insuffisant', 'À améliorer', 'Bien', 'Très bien', 'Excellent'],
  stars: n => (n === 1 ? '1 étoile' : `${n} étoiles`),
  optional: 'facultatif',
  send: 'Envoyer mon avis', sending: 'Envoi…',
  errRating: 'Choisissez un nombre d’étoiles.',
  errComment: min => `Écrivez quelques mots (au moins ${min} caractères).`,
  thanksTitle: 'Merci\u00a0!', thanksText: 'Nous lisons chaque message. Le vôtre est entre les mains de notre équipe.', another: 'Envoyer autre chose',
  mineTitle: 'Ce que vous avez envoyé', mineEmpty: 'Rien pour le moment. Vos messages apparaîtront ici, avec ce qu’ils sont devenus.',
  status: { received: 'Reçu', planned: 'Prévu', done: 'Fait' },
  statusHint: { received: 'Notre équipe l’a bien reçu.', planned: 'Nous prévoyons de le faire.', done: 'C’est fait. Merci\u00a0!' },
  promise: 'Lu par notre équipe, jamais publié.',
  needHelp: 'Un problème ou une question sur votre compte\u00a0?', needHelpLink: 'Contacter l’assistance',
  loadError: 'La page n’a pas pu être chargée. Vérifiez votre connexion et réessayez.', retry: 'Réessayer',
  notReady: 'Cette page est en cours d’installation', notReadyText: 'Elle sera disponible très bientôt. Revenez un peu plus tard.',
  guestTitle: 'Connectez-vous pour donner votre avis', guestText: 'Votre avis nous aide à améliorer les cours. Connectez-vous pour que nous sachions de quel apprenant il vient.',
  signIn: 'Se connecter', signUp: 'Créer un compte gratuit',
  askTitle: 'Comment se passe votre expérience\u00a0?',
  askText: 'Votre avis nous aide à améliorer la plateforme. Cela prend moins d’une minute.',
  askMore: 'Dites-nous-en plus', askOther: 'Ou\u00a0:',
  askLater: 'Plus tard', askNever: 'Ne plus me demander', askClose: 'Fermer', askThanks: 'Merci\u00a0!', askThanksText: 'Votre avis est entre les mains de notre équipe.',
  errors: {
    RATING_REQUIRED: 'Choisissez un nombre d’étoiles.',
    COMMENT_REQUIRED: 'Décrivez votre demande en quelques mots.',
    TOO_MANY_TODAY: 'Merci\u00a0! Vous avez déjà envoyé plusieurs messages aujourd’hui. Réessayez demain.',
    TOO_MANY: 'Trop de messages en peu de temps. Patientez un instant.',
    NOT_READY: 'Cette page n’est pas encore disponible. Réessayez plus tard.',
    NETWORK: 'Pas de connexion. Vérifiez votre accès à Internet et réessayez.',
  },
  errorDefault: 'Une erreur est survenue. Réessayez.',
};

export const feedbackCopy = (lang: Lang): FeedbackCopy => (lang === 'fr' ? fr : en);

/** A refusal of the server in the reader's language. */
export function feedbackError(c: FeedbackCopy, err: unknown): string {
  const code = (err as { code?: string } | null)?.code;
  return (code && c.errors[code]) || c.errorDefault;
}
