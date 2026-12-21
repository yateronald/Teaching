// The words of the Support page (English and French).
import type { PaidPlanTier } from '../account/billingApi';
import type { Lang } from '../types';
import type { TicketCategory, TicketStatus } from './api';

/**
 * A new ticket asking for a plan that cannot be paid online (support/planTicket.ts).
 * `months` is the duration chosen, when known; `adding` is true when the learner holds
 * the other half of Premium (account/planRules.ts) and asks for the missing one.
 */
interface PlanAskCopy {
  intro: string;
  hint: string;
  subject: (plan: PaidPlanTier, months: number | null, adding: boolean) => string;
  description: (plan: PaidPlanTier, months: number | null, adding: boolean) => string;
}

export interface SupportCopy {
  title: string; sub: string;
  newTicket: string; allTickets: string; back: string;
  filterAll: string; filterOpen: string; filterDone: string;
  emptyTitle: string; emptyText: string; emptyFilter: string;
  you: string; team: string; teamShort: string;
  unread: (n: number) => string;
  messages: (n: number) => string;
  opened: (date: string) => string;
  status: Record<TicketStatus, string>;
  statusHint: Record<TicketStatus, string>;
  /** A line in the conversation: who moved the ticket to this status. */
  statusLine: (status: TicketStatus, by: 'me' | 'support') => string;
  /** The names of the columns of the list, also used for the details of one ticket. */
  col: { number: string; category: string; updated: string; status: string };
  details: string; openedLabel: string;
  category: Record<TicketCategory, string>;
  formTitle: string; formSub: string;
  about: string; subject: string; subjectHint: string; subjectPlaceholder: string;
  description: string; descriptionHint: string; descriptionPlaceholder: string;
  send: string; sending: string; cancel: string;
  planAsk: PlanAskCopy;
  tipsTitle: string; tips: string[];
  privacy: string;
  errSubject: (min: number) => string; errDescription: (min: number) => string;
  reply: string; replyPlaceholder: string; replySend: string; replyHint: string;
  solved: string; solvedAsk: string; solvedYes: string;
  resolvedNote: string; closedNote: string; waitingNote: string;
  created: (ref: string) => string;
  loadError: string; retry: string; notFound: string; notReady: string; notReadyText: string;
  guestTitle: string; guestText: string; signIn: string; signUp: string;
  today: string; yesterday: string;
  errors: Record<string, string>; errorDefault: string;
}

// The names of the plans, as on the plans page.
const EN_PLAN: Record<PaidPlanTier, string> = { standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium' };
const FR_PLAN: Record<PaidPlanTier, string> = { standard: 'Standard', exam: 'Simulateur d’examen', premium: 'Premium' };
const enMonths = (n: number) => (n === 1 ? '1 month' : `${n} months`);

const en: SupportCopy = {
  title: 'Support',
  sub: 'A question, a problem, a request? Write to us here. We answer in the same conversation.',
  newTicket: 'New ticket', allTickets: 'All tickets', back: 'Back to my tickets',
  filterAll: 'All', filterOpen: 'In progress', filterDone: 'Finished',
  emptyTitle: 'No ticket yet',
  emptyText: 'When something is not clear or does not work, open a ticket: you will find the answer here, and we will email you when it arrives.',
  emptyFilter: 'No ticket in this list.',
  you: 'You', team: 'Support team', teamShort: 'Support',
  unread: n => (n === 1 ? '1 unread message' : `${n} unread messages`),
  messages: n => (n === 1 ? '1 message' : `${n} messages`),
  opened: date => `Opened on ${date}`,
  status: { open: 'Sent', received: 'Received', in_progress: 'In progress', resolved: 'Resolved', closed: 'Closed' },
  statusHint: {
    open: 'We have your ticket. Someone from our team will take it soon.',
    received: 'Our team has received your ticket.',
    in_progress: 'Our team is working on it.',
    resolved: 'This ticket is resolved.',
    closed: 'This ticket is closed.',
  },
  statusLine: (status, by) => {
    if (by === 'me') return status === 'resolved' ? 'You marked this ticket as resolved' : 'You opened this ticket again';
    switch (status) {
      case 'received': return 'Support received your ticket';
      case 'in_progress': return 'Support is working on it';
      case 'resolved': return 'Support marked this ticket as resolved';
      case 'closed': return 'Support closed this ticket';
      default: return 'Support opened this ticket again';
    }
  },
  col: { number: 'Number', category: 'Topic', updated: 'Last update', status: 'Status' },
  details: 'Details', openedLabel: 'Opened',
  category: {
    question: 'General question', technical: 'Something does not work', billing: 'Payment or subscription',
    course: 'Courses and lessons', exam: 'Exam simulator', account: 'My account', other: 'Something else',
  },
  formTitle: 'New ticket',
  formSub: 'Tell us what you need. One subject per ticket makes the answer faster.',
  about: 'What is it about?',
  subject: 'Subject', subjectHint: 'A short title for your request.', subjectPlaceholder: 'Example: The video of lesson 3 does not start',
  description: 'Description',
  descriptionHint: 'What happened, on which page or lesson, and what you expected.',
  descriptionPlaceholder: 'Describe your request with as many details as you can…',
  send: 'Send my ticket', sending: 'Sending…', cancel: 'Cancel',
  planAsk: {
    intro: 'Online payment is not open for this plan yet. Your request is already written below: check it, complete it if needed, then send it.',
    hint: 'You can change or complete this text before sending it.',
    subject: (plan, months, adding) => {
      const what = !adding ? `Activate my ${EN_PLAN[plan]} plan`
        : plan === 'exam' ? 'Add the Exam Simulator to my plan' : 'Add Standard to my plan';
      return months ? `${what} (${enMonths(months)})` : what;
    },
    description: (plan, months, adding) => {
      const ask = !adding ? `I would like to activate the ${EN_PLAN[plan]} plan${months ? ` for ${enMonths(months)}` : ''}.`
        : plan === 'exam' ? `I would like to add the Exam Simulator to my Standard plan${months ? `, for ${enMonths(months)}` : ''}.`
        : `I would like to add Standard (the courses) to my Exam Simulator plan${months ? `, for ${enMonths(months)}` : ''}.`;
      return `Hello,\n\n${ask} Online payment was not available when I tried to pay, so I am writing to you here.\n\nCould you let me know how to proceed?\n\nThank you.`;
    },
  },
  tipsTitle: 'For a faster answer',
  tips: [
    'Say which course, lesson or page it is about.',
    'For a problem: what you did, and what you saw on the screen.',
    'For a payment: the date and the plan, never your card number.',
  ],
  privacy: 'Never write a password or a card number here. Our team will never ask for them.',
  errSubject: min => `Please write a subject (at least ${min} characters).`,
  errDescription: min => `Please describe your request (at least ${min} characters).`,
  reply: 'Your reply', replyPlaceholder: 'Write your message…', replySend: 'Send reply', replyHint: 'Ctrl + Enter to send',
  solved: 'My problem is solved', solvedAsk: 'Mark this ticket as resolved?', solvedYes: 'Yes, it is solved',
  resolvedNote: 'This ticket is resolved. If it is not, reply below: it will open again.',
  closedNote: 'This ticket is closed. For anything else, open a new ticket.',
  waitingNote: 'We have your message. You will see the answer here, and we will email you when it arrives.',
  created: ref => `Ticket ${ref} sent. We will answer here.`,
  loadError: 'Support could not be loaded. Check your connection and try again.', retry: 'Try again',
  notFound: 'This ticket does not exist, or it is not yours.',
  notReady: 'Support is being set up', notReadyText: 'This page will be available very soon. Please come back a little later.',
  guestTitle: 'Sign in to contact support', guestText: 'Your tickets and our answers are kept in your account, so you can follow them from any device.',
  signIn: 'Sign in', signUp: 'Create a free account',
  today: 'Today', yesterday: 'Yesterday',
  errors: {
    SUBJECT_REQUIRED: 'Please give your request a subject.',
    DESCRIPTION_REQUIRED: 'Please describe your request in a few words.',
    MESSAGE_REQUIRED: 'Please write your message.',
    TOO_MANY_OPEN: 'You already have several open tickets. Please reply in one of them.',
    TOO_MANY_TODAY: 'You have opened several tickets today. Please reply in one of them, or try again tomorrow.',
    TOO_MANY: 'Too many messages in a short time. Please wait a moment.',
    TICKET_CLOSED: 'This ticket is closed. Please open a new one.',
    NOT_FOUND: 'This ticket does not exist, or it is not yours.',
    NOT_READY: 'Support is not available yet. Please try again later.',
    NETWORK: 'No connection. Check your internet and try again.',
  },
  errorDefault: 'Something went wrong. Please try again.',
};

const fr: SupportCopy = {
  title: 'Assistance',
  sub: 'Une question, un problème, une demande\u00a0? Écrivez-nous ici. Nous répondons dans la même conversation.',
  newTicket: 'Nouveau ticket', allTickets: 'Tous les tickets', back: 'Retour à mes tickets',
  filterAll: 'Tous', filterOpen: 'En cours', filterDone: 'Terminés',
  emptyTitle: 'Aucun ticket pour le moment',
  emptyText: 'Quand quelque chose n’est pas clair ou ne fonctionne pas, ouvrez un ticket\u00a0: vous trouverez la réponse ici, et nous vous écrirons par e-mail quand elle arrivera.',
  emptyFilter: 'Aucun ticket dans cette liste.',
  you: 'Vous', team: 'Équipe d’assistance', teamShort: 'Assistance',
  unread: n => (n === 1 ? '1 message non lu' : `${n} messages non lus`),
  messages: n => (n === 1 ? '1 message' : `${n} messages`),
  opened: date => `Ouvert le ${date}`,
  status: { open: 'Envoyé', received: 'Reçu', in_progress: 'En cours', resolved: 'Résolu', closed: 'Fermé' },
  statusHint: {
    open: 'Nous avons bien votre ticket. Un membre de l’équipe va le prendre en charge.',
    received: 'Notre équipe a bien reçu votre ticket.',
    in_progress: 'Notre équipe s’en occupe.',
    resolved: 'Ce ticket est résolu.',
    closed: 'Ce ticket est fermé.',
  },
  statusLine: (status, by) => {
    if (by === 'me') return status === 'resolved' ? 'Vous avez marqué ce ticket comme résolu' : 'Vous avez rouvert ce ticket';
    switch (status) {
      case 'received': return 'L’assistance a bien reçu votre ticket';
      case 'in_progress': return 'L’assistance s’en occupe';
      case 'resolved': return 'L’assistance a marqué ce ticket comme résolu';
      case 'closed': return 'L’assistance a fermé ce ticket';
      default: return 'L’assistance a rouvert ce ticket';
    }
  },
  col: { number: 'Numéro', category: 'Thème', updated: 'Dernière activité', status: 'Statut' },
  details: 'Détails', openedLabel: 'Ouvert',
  category: {
    question: 'Question générale', technical: 'Quelque chose ne fonctionne pas', billing: 'Paiement ou abonnement',
    course: 'Cours et leçons', exam: 'Simulateur d’examen', account: 'Mon compte', other: 'Autre chose',
  },
  formTitle: 'Nouveau ticket',
  formSub: 'Dites-nous ce dont vous avez besoin. Un sujet par ticket\u00a0: la réponse arrive plus vite.',
  about: 'De quoi s’agit-il\u00a0?',
  subject: 'Sujet', subjectHint: 'Un titre court pour votre demande.', subjectPlaceholder: 'Exemple\u00a0: La vidéo de la leçon 3 ne démarre pas',
  description: 'Description',
  descriptionHint: 'Ce qui s’est passé, sur quelle page ou leçon, et ce que vous attendiez.',
  descriptionPlaceholder: 'Décrivez votre demande avec le plus de détails possible…',
  send: 'Envoyer mon ticket', sending: 'Envoi…', cancel: 'Annuler',
  planAsk: {
    intro: 'Le paiement en ligne n’est pas encore ouvert pour cette formule. Votre demande est déjà rédigée ci-dessous\u00a0: relisez-la, complétez-la si besoin, puis envoyez-la.',
    hint: 'Vous pouvez modifier ou compléter ce texte avant de l’envoyer.',
    subject: (plan, months, adding) => {
      const what = !adding ? `Activer ma formule ${FR_PLAN[plan]}`
        : plan === 'exam' ? 'Ajouter le Simulateur d’examen à ma formule' : 'Ajouter Standard à ma formule';
      return months ? `${what} (${months} mois)` : what;
    },
    description: (plan, months, adding) => {
      const ask = !adding ? `Je souhaite activer la formule ${FR_PLAN[plan]}${months ? ` pour ${months} mois` : ''}.`
        : plan === 'exam' ? `Je souhaite ajouter le Simulateur d’examen à ma formule Standard${months ? `, pour ${months} mois` : ''}.`
        : `Je souhaite ajouter Standard (les cours) à ma formule Simulateur d’examen${months ? `, pour ${months} mois` : ''}.`;
      return `Bonjour,\n\n${ask} Le paiement en ligne n’était pas disponible quand j’ai voulu payer, je vous écris donc ici.\n\nPouvez-vous m’indiquer la marche à suivre\u00a0?\n\nMerci d’avance.`;
    },
  },
  tipsTitle: 'Pour une réponse plus rapide',
  tips: [
    'Indiquez le cours, la leçon ou la page concernés.',
    'Pour un problème\u00a0: ce que vous avez fait, et ce que vous avez vu à l’écran.',
    'Pour un paiement\u00a0: la date et la formule, jamais votre numéro de carte.',
  ],
  privacy: 'N’écrivez jamais un mot de passe ou un numéro de carte ici. Notre équipe ne vous les demandera jamais.',
  errSubject: min => `Écrivez un sujet (au moins ${min} caractères).`,
  errDescription: min => `Décrivez votre demande (au moins ${min} caractères).`,
  reply: 'Votre réponse', replyPlaceholder: 'Écrivez votre message…', replySend: 'Envoyer la réponse', replyHint: 'Ctrl + Entrée pour envoyer',
  solved: 'Mon problème est résolu', solvedAsk: 'Marquer ce ticket comme résolu\u00a0?', solvedYes: 'Oui, c’est résolu',
  resolvedNote: 'Ce ticket est résolu. Si ce n’est pas le cas, répondez ci-dessous\u00a0: il sera rouvert.',
  closedNote: 'Ce ticket est fermé. Pour toute autre demande, ouvrez un nouveau ticket.',
  waitingNote: 'Nous avons bien votre message. Vous verrez la réponse ici, et nous vous écrirons par e-mail quand elle arrivera.',
  created: ref => `Ticket ${ref} envoyé. Nous répondrons ici.`,
  loadError: 'L’assistance n’a pas pu être chargée. Vérifiez votre connexion et réessayez.', retry: 'Réessayer',
  notFound: 'Ce ticket n’existe pas, ou ce n’est pas le vôtre.',
  notReady: 'L’assistance est en cours d’installation', notReadyText: 'Cette page sera disponible très bientôt. Revenez un peu plus tard.',
  guestTitle: 'Connectez-vous pour contacter l’assistance', guestText: 'Vos tickets et nos réponses sont gardés dans votre compte\u00a0: vous les retrouvez sur tous vos appareils.',
  signIn: 'Se connecter', signUp: 'Créer un compte gratuit',
  today: 'Aujourd’hui', yesterday: 'Hier',
  errors: {
    SUBJECT_REQUIRED: 'Donnez un sujet à votre demande.',
    DESCRIPTION_REQUIRED: 'Décrivez votre demande en quelques mots.',
    MESSAGE_REQUIRED: 'Écrivez votre message.',
    TOO_MANY_OPEN: 'Vous avez déjà plusieurs tickets ouverts. Répondez dans l’un d’eux.',
    TOO_MANY_TODAY: 'Vous avez ouvert plusieurs tickets aujourd’hui. Répondez dans l’un d’eux, ou réessayez demain.',
    TOO_MANY: 'Trop de messages en peu de temps. Patientez un instant.',
    TICKET_CLOSED: 'Ce ticket est fermé. Ouvrez-en un nouveau.',
    NOT_FOUND: 'Ce ticket n’existe pas, ou ce n’est pas le vôtre.',
    NOT_READY: 'L’assistance n’est pas encore disponible. Réessayez plus tard.',
    NETWORK: 'Pas de connexion. Vérifiez votre accès à Internet et réessayez.',
  },
  errorDefault: 'Une erreur est survenue. Réessayez.',
};

export const supportCopy = (lang: Lang): SupportCopy => (lang === 'fr' ? fr : en);

/** A refusal of the server in the reader's language. */
export function supportError(c: SupportCopy, err: unknown): string {
  const code = (err as { code?: string } | null)?.code;
  return (code && c.errors[code]) || c.errorDefault;
}
