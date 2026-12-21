// Words of the Meetings page (meetings/MeetingsPage.tsx), in English and French. Hindi and
// Punjabi readers get the English texts through the reading-language dictionaries
// (frontend/locales/hi|pa/interface.json), like every other page of the learner space.
// The French is written for French readers, not translated word for word.
import type { Lang } from '../types';
import type { JoinState, RequestStatus, RequestTopic } from './api';

export interface MeetingsCopy {
  title: string; sub: string; ask: string;
  tabsLabel: string; tabUpcoming: string; tabRequests: string; tabPast: string;
  yourTime: (zone: string) => string;
  col: { meeting: string; date: string; time: string; status: string; subject: string; number: string; when: string; updated: string };
  withHost: (name: string) => string; ourTeam: string;
  join: string; joining: string;
  opensAt: (time: string) => string;
  state: Record<JoinState, string>;
  emptyUpcoming: string; emptyUpcomingText: string;
  emptyRequests: string; emptyRequestsText: string;
  emptyPast: string; emptyPastText: string;
  requestStatus: Record<RequestStatus, string>;
  /** The topics of a request (not `topic`: the reading-language scan skips that key, used for ids). */
  topics: Record<RequestTopic, string>;
  timesOffered: (n: number) => string;
  timesSuggested: (n: number) => string;
  answerNeeded: (n: number) => string;
  // One request.
  allRequests: string;
  requestSub: (number: number, topic: string, date: string) => string;
  you: string; team: string; today: string; yesterday: string;
  /** "Tuesday 22 December at 15:00". */
  moment: (day: string, time: string) => string;
  askedNoMessage: string;
  offeredLabel: string; newTimesLabel: string; suggestedLabel: string;
  eventConfirmed: (time: string) => string;
  eventScheduled: (time: string) => string; eventScheduledShort: string;
  eventCancelled: string; declinedDefault: string;
  chooseTitle: string; chooseText: string; confirmTime: string; confirming: string;
  noneWork: string; offerTitle: string; offerText: string; sendTimes: string; sendingTimes: string;
  pendingText: string; changeTimes: string;
  confirmedText: (time: string) => string;
  scheduledText: string; seeMeetings: string;
  closedText: string; newRequest: string;
  cancelRequest: string; cancelConfirm: string; cancelYes: string; cancelNo: string;
  confirmedNotice: string; timesNotice: string; cancelledNotice: string;
  details: string;
  facts: { status: string; number: string; about: string; length: string; zone: string; sent: string; updated: string };
  notFound: string;
  // The form.
  formTitle: string; formSub: string; back: string;
  topicLabel: string; subject: string; subjectPlaceholder: string; subjectHint: string;
  whenLegend: string; whenHint: (max: number) => string;
  day: string; time: string; chooseTimeOption: string; timeN: (n: number) => string;
  addTime: string; removeTime: string; removeTimeN: (n: number) => string;
  zone: string; zoneHint: string; length: string; duration: (minutes: number) => string;
  message: string; optional: string; messagePlaceholder: string; messageHint: string;
  send: string; sending: string; cancel: string; sent: string;
  full: (n: number) => string;
  tipsTitle: string; tips: string[]; privacy: string;
  // Field checks (also answered by the server).
  errSubject: (min: number) => string; errNone: string; errIncomplete: string; errSoon: string; errFar: (days: number) => string; errSame: string;
  errChoose: string;
  // Signed out, not ready, failed.
  guestTitle: string; guestText: string; signIn: string; signUp: string;
  notReady: string; notReadyText: string; loadError: string; retry: string;
  errors: Record<string, string>; errorDefault: string;
}

const en: MeetingsCopy = {
  title: 'Meetings',
  sub: 'Your online meetings with our team, and your requests for one.',
  ask: 'Ask for a meeting',
  tabsLabel: 'Meetings', tabUpcoming: 'Upcoming', tabRequests: 'Requests', tabPast: 'Past',
  yourTime: zone => `Times are shown in your time zone (${zone}).`,
  col: { meeting: 'Meeting', date: 'Date', time: 'Time', status: 'Status', subject: 'Subject', number: 'Number', when: 'Time', updated: 'Updated' },
  withHost: name => `With ${name}`, ourTeam: 'our team',
  join: 'Join', joining: 'Opening…',
  opensAt: time => `Opens at ${time}`,
  state: { early: 'Planned', open: 'Open', live: 'Live', ended: 'Ended', missed: 'Did not take place' },
  emptyUpcoming: 'No meeting planned',
  emptyUpcomingText: 'When our team plans a meeting with you, it shows here and you receive an email. You can also ask for one.',
  emptyRequests: 'No request yet',
  emptyRequestsText: 'Offer the times that suit you. Our team picks one, or suggests another, and answers you by email and here.',
  emptyPast: 'No past meeting',
  emptyPastText: 'Your meetings are listed here once they are over.',
  requestStatus: {
    pending: 'With our team', proposed: 'Your answer needed', confirmed: 'Being scheduled',
    scheduled: 'Scheduled', declined: 'Declined', cancelled: 'Cancelled',
  },
  topics: { speaking: 'Speaking practice', course: 'Course question', exam: 'TCF preparation', student: 'Becoming a student', other: 'Other' },
  timesOffered: n => (n === 1 ? '1 time offered' : `${n} times offered`),
  timesSuggested: n => (n === 1 ? '1 time suggested' : `${n} times suggested`),
  answerNeeded: n => (n === 1 ? '1 request needs your answer' : `${n} requests need your answer`),
  allRequests: 'All my requests',
  requestSub: (number, topic, date) => `Request ${number} · ${topic} · Sent on ${date}`,
  you: 'You', team: 'Our team', today: 'Today', yesterday: 'Yesterday',
  moment: (day, time) => `${day} at ${time}`,
  askedNoMessage: 'You asked for a meeting.',
  offeredLabel: 'Times you offered', newTimesLabel: 'You offered new times', suggestedLabel: 'Times we suggest',
  eventConfirmed: time => `You confirmed ${time}`,
  eventScheduled: time => `Meeting scheduled for ${time}`, eventScheduledShort: 'Meeting scheduled',
  eventCancelled: 'You cancelled the request',
  declinedDefault: 'We can’t take this request forward.',
  chooseTitle: 'Choose a time',
  chooseText: 'Confirm the time that suits you. We then schedule the meeting and send you the invitation.',
  confirmTime: 'Confirm this time', confirming: 'Confirming…',
  noneWork: 'None of these times work',
  offerTitle: 'Offer other times',
  offerText: 'Our team will look at your request again with these times.',
  sendTimes: 'Send these times', sendingTimes: 'Sending…',
  pendingText: 'Our team is looking at your times. You will receive an email as soon as there is an answer.',
  changeTimes: 'Change my times',
  confirmedText: time => `You confirmed ${time}. Our team is scheduling the meeting: the invitation will come by email.`,
  scheduledText: 'Your meeting is scheduled. It is in your upcoming meetings, with the Join button.',
  seeMeetings: 'See my meetings',
  closedText: 'This request is closed. You can make a new one at any time.',
  newRequest: 'New request',
  cancelRequest: 'Cancel the request', cancelConfirm: 'Cancel this request?', cancelYes: 'Yes, cancel', cancelNo: 'Keep it',
  confirmedNotice: 'Time confirmed. Our team schedules the meeting and emails you the invitation.',
  timesNotice: 'Your new times were sent to our team.',
  cancelledNotice: 'Request cancelled.',
  details: 'Details',
  facts: { status: 'Status', number: 'Number', about: 'Topic', length: 'Length', zone: 'Time zone', sent: 'Sent', updated: 'Updated' },
  notFound: 'This request is not in your list.',
  formTitle: 'Ask for a meeting',
  formSub: 'Offer one or more times that suit you, on one day or several. Our team picks one, or suggests another time.',
  back: 'Back to my meetings',
  topicLabel: 'What is it about?',
  subject: 'Subject', subjectPlaceholder: 'For example: practise for the TCF speaking test',
  subjectHint: 'One short sentence: the first thing our team reads.',
  whenLegend: 'When are you free?',
  whenHint: max => `Offer up to ${max} times. The more you offer, the sooner we can plan the meeting.`,
  day: 'Day', time: 'Time', chooseTimeOption: 'Choose', timeN: n => `Time ${n}`,
  addTime: 'Add another time', removeTime: 'Remove', removeTimeN: n => `Remove time ${n}`,
  zone: 'Time zone', zoneHint: 'Your device’s time zone is chosen for you. Change it if you will be somewhere else.',
  length: 'Length', duration: m => (m < 60 ? `${m} minutes` : m === 60 ? '1 hour' : `1 hour ${m - 60}`),
  message: 'Message', optional: 'optional',
  messagePlaceholder: 'Your level, what you would like to work on, anything that helps us prepare.',
  messageHint: 'Our team reads it before planning the meeting.',
  send: 'Send my request', sending: 'Sending…', cancel: 'Cancel',
  sent: 'Request sent. Our team answers you by email and here.',
  full: n => `You already have ${n} requests in progress. Cancel one, or wait for our reply.`,
  tipsTitle: 'How it works',
  tips: [
    'Offer the times that suit you, in your own time zone.',
    'Our team picks one of them, or suggests another time.',
    'If we suggest a time, confirm it from this page.',
    'On the day, the Join button opens 15 minutes before the start.',
  ],
  privacy: 'Meetings take place in our own video room, in your browser: nothing to install.',
  errSubject: min => `Write a subject of at least ${min} characters.`,
  errNone: 'Offer at least one day and time.',
  errIncomplete: 'Choose both a day and a time, or remove this line.',
  errSoon: 'Choose a time at least one hour from now.',
  errFar: days => `Choose a time within the next ${days} days.`,
  errSame: 'You already offered this time.',
  errChoose: 'Choose one of the times.',
  guestTitle: 'Your meetings',
  guestText: 'Sign in to see your meetings with our team, or to ask for one.',
  signIn: 'Sign in', signUp: 'Create a free account',
  notReady: 'Meetings are not open yet', notReadyText: 'Please come back a little later.',
  loadError: 'Your meetings could not be loaded.', retry: 'Try again',
  errors: {
    TOPIC_REQUIRED: 'Choose what the meeting is about.',
    TIMEZONE_INVALID: 'Choose your time zone.',
    DURATION_INVALID: 'Choose how long the meeting should last.',
    TIME_REQUIRED: 'Offer at least one day and time.',
    TIME_INVALID: 'One of the times is not valid. Choose it again.',
    TIME_TOO_SOON: 'Choose times at least one hour from now.',
    TOO_MANY_TIMES: 'Offer at most 6 times.',
    TOO_MANY_PENDING: 'You already have 3 requests in progress. Cancel one, or wait for our reply.',
    TIME_NOT_OFFERED: 'Choose one of the times our team suggested.',
    TIME_PASSED: 'This time is too close or already over. Offer other times instead.',
    NOT_PROPOSED: 'There is no suggested time to confirm any more. The page has been updated.',
    NOT_OPEN: 'This request can no longer be changed. The page has been updated.',
    NOT_FOUND: 'This meeting or request is no longer in your list.',
    NOT_AVAILABLE: 'This meeting cannot be joined from here. Please contact us.',
    ENDED: 'This meeting has ended.',
    TOO_EARLY: 'You can join 15 minutes before the start.',
    REMOVED: 'The host removed you from this meeting.',
    NOT_READY: 'Meetings are not open yet. Please come back a little later.',
    TOO_MANY: 'Too many tries. Wait a moment, then try again.',
    NETWORK: 'No connection. Check your internet, then try again.',
  },
  errorDefault: 'Something went wrong. Please try again.',
};

const fr: MeetingsCopy = {
  title: 'Réunions',
  sub: 'Vos réunions en ligne avec notre équipe, et vos demandes de réunion.',
  ask: 'Demander une réunion',
  tabsLabel: 'Réunions', tabUpcoming: 'À venir', tabRequests: 'Demandes', tabPast: 'Passées',
  yourTime: zone => `Les horaires sont affichés dans votre fuseau horaire (${zone}).`,
  col: { meeting: 'Réunion', date: 'Date', time: 'Horaire', status: 'Statut', subject: 'Objet', number: 'Numéro', when: 'Créneau', updated: 'Mise à jour' },
  withHost: name => `Avec ${name}`, ourTeam: 'notre équipe',
  join: 'Rejoindre', joining: 'Ouverture…',
  opensAt: time => `Accès dès ${time}`,
  state: { early: 'Prévue', open: 'Ouverte', live: 'En direct', ended: 'Terminée', missed: 'N’a pas eu lieu' },
  emptyUpcoming: 'Aucune réunion prévue',
  emptyUpcomingText: 'Quand notre équipe prévoit une réunion avec vous, elle s’affiche ici et vous recevez un e-mail. Vous pouvez aussi en demander une.',
  emptyRequests: 'Aucune demande pour le moment',
  emptyRequestsText: 'Proposez les créneaux qui vous conviennent. Notre équipe en retient un ou vous en propose un autre, et vous répond par e-mail et ici.',
  emptyPast: 'Aucune réunion passée',
  emptyPastText: 'Vos réunions apparaissent ici une fois terminées.',
  requestStatus: {
    pending: 'Chez notre équipe', proposed: 'À vous de répondre', confirmed: 'En cours de programmation',
    scheduled: 'Programmée', declined: 'Refusée', cancelled: 'Annulée',
  },
  topics: { speaking: 'Pratique de l’oral', course: 'Question sur un cours', exam: 'Préparation au TCF', student: 'Devenir étudiant', other: 'Autre' },
  timesOffered: n => (n === 1 ? '1 créneau proposé' : `${n} créneaux proposés`),
  timesSuggested: n => (n === 1 ? '1 créneau suggéré' : `${n} créneaux suggérés`),
  answerNeeded: n => (n === 1 ? '1 demande attend votre réponse' : `${n} demandes attendent votre réponse`),
  allRequests: 'Toutes mes demandes',
  requestSub: (number, topic, date) => `Demande ${number} · ${topic} · Envoyée le ${date}`,
  you: 'Vous', team: 'Notre équipe', today: 'Aujourd’hui', yesterday: 'Hier',
  moment: (day, time) => `${day} à ${time}`,
  askedNoMessage: 'Vous avez demandé une réunion.',
  offeredLabel: 'Vos créneaux', newTimesLabel: 'Vous avez proposé d’autres créneaux', suggestedLabel: 'Nos créneaux',
  eventConfirmed: time => `Vous avez confirmé le créneau du ${time}`,
  eventScheduled: time => `Réunion programmée le ${time}`, eventScheduledShort: 'Réunion programmée',
  eventCancelled: 'Vous avez annulé la demande',
  declinedDefault: 'Nous ne pouvons pas donner suite à cette demande.',
  chooseTitle: 'Choisissez un créneau',
  chooseText: 'Confirmez celui qui vous convient. Nous programmons ensuite la réunion et vous envoyons l’invitation.',
  confirmTime: 'Confirmer ce créneau', confirming: 'Confirmation…',
  noneWork: 'Aucun ne me convient',
  offerTitle: 'Proposer d’autres créneaux',
  offerText: 'Notre équipe réexaminera votre demande avec ces créneaux.',
  sendTimes: 'Envoyer ces créneaux', sendingTimes: 'Envoi…',
  pendingText: 'Notre équipe étudie vos créneaux. Vous recevrez un e-mail dès qu’il y aura une réponse.',
  changeTimes: 'Modifier mes créneaux',
  confirmedText: time => `Vous avez confirmé le créneau du ${time}. Notre équipe programme la réunion\u00a0: l’invitation arrivera par e-mail.`,
  scheduledText: 'Votre réunion est programmée. Elle figure dans vos réunions à venir, avec le bouton Rejoindre.',
  seeMeetings: 'Voir mes réunions',
  closedText: 'Cette demande est close. Vous pouvez en faire une nouvelle à tout moment.',
  newRequest: 'Nouvelle demande',
  cancelRequest: 'Annuler la demande', cancelConfirm: 'Annuler cette demande\u00a0?', cancelYes: 'Oui, annuler', cancelNo: 'La garder',
  confirmedNotice: 'Créneau confirmé. Notre équipe programme la réunion et vous envoie l’invitation par e-mail.',
  timesNotice: 'Vos nouveaux créneaux ont été envoyés à notre équipe.',
  cancelledNotice: 'Demande annulée.',
  details: 'Détails',
  facts: { status: 'Statut', number: 'Numéro', about: 'Sujet', length: 'Durée', zone: 'Fuseau horaire', sent: 'Envoyée', updated: 'Mise à jour' },
  notFound: 'Cette demande ne figure pas dans votre liste.',
  formTitle: 'Demander une réunion',
  formSub: 'Proposez un ou plusieurs créneaux qui vous conviennent, le même jour ou sur plusieurs jours. Notre équipe en retient un, ou vous en propose un autre.',
  back: 'Retour à mes réunions',
  topicLabel: 'De quoi s’agit-il\u00a0?',
  subject: 'Objet', subjectPlaceholder: 'Par exemple\u00a0: m’entraîner pour l’oral du TCF',
  subjectHint: 'Une phrase courte\u00a0: c’est ce que notre équipe lit en premier.',
  whenLegend: 'Quand êtes-vous disponible\u00a0?',
  whenHint: max => `Jusqu’à ${max} créneaux. Plus vous en proposez, plus vite nous pouvons organiser la réunion.`,
  day: 'Jour', time: 'Heure', chooseTimeOption: 'Choisir', timeN: n => `Créneau ${n}`,
  addTime: 'Ajouter un créneau', removeTime: 'Retirer', removeTimeN: n => `Retirer le créneau ${n}`,
  zone: 'Fuseau horaire', zoneHint: 'Le fuseau de votre appareil est choisi pour vous. Changez-le si vous serez ailleurs ce jour-là.',
  length: 'Durée', duration: m => (m < 60 ? `${m} minutes` : m === 60 ? '1 heure' : `1 h ${m - 60}`),
  message: 'Message', optional: 'facultatif',
  messagePlaceholder: 'Votre niveau, ce que vous aimeriez travailler, tout ce qui nous aide à préparer la réunion.',
  messageHint: 'Notre équipe le lit avant d’organiser la réunion.',
  send: 'Envoyer ma demande', sending: 'Envoi…', cancel: 'Annuler',
  sent: 'Demande envoyée. Notre équipe vous répond par e-mail et ici.',
  full: n => `Vous avez déjà ${n} demandes en cours. Annulez-en une ou attendez notre retour.`,
  tipsTitle: 'Comment ça marche',
  tips: [
    'Proposez les créneaux qui vous conviennent, dans votre fuseau horaire.',
    'Notre équipe en retient un, ou vous propose un autre créneau.',
    'Si nous vous proposons un créneau, confirmez-le depuis cette page.',
    'Le jour venu, le bouton Rejoindre s’active 15 minutes avant le début.',
  ],
  privacy: 'Les réunions ont lieu dans notre propre salle vidéo, dans votre navigateur\u00a0: rien à installer.',
  errSubject: min => `Écrivez un objet d’au moins ${min} caractères.`,
  errNone: 'Proposez au moins un jour et une heure.',
  errIncomplete: 'Choisissez un jour et une heure, ou retirez cette ligne.',
  errSoon: 'Choisissez un horaire dans une heure au moins.',
  errFar: days => `Choisissez un horaire dans les ${days} prochains jours.`,
  errSame: 'Vous avez déjà proposé ce créneau.',
  errChoose: 'Choisissez l’un des créneaux.',
  guestTitle: 'Vos réunions',
  guestText: 'Connectez-vous pour voir vos réunions avec notre équipe, ou pour en demander une.',
  signIn: 'Se connecter', signUp: 'Créer un compte gratuit',
  notReady: 'Les réunions ne sont pas encore ouvertes', notReadyText: 'Revenez un peu plus tard.',
  loadError: 'Impossible de charger vos réunions.', retry: 'Réessayer',
  errors: {
    TOPIC_REQUIRED: 'Indiquez de quoi il s’agit.',
    TIMEZONE_INVALID: 'Choisissez votre fuseau horaire.',
    DURATION_INVALID: 'Choisissez la durée de la réunion.',
    TIME_REQUIRED: 'Proposez au moins un jour et une heure.',
    TIME_INVALID: 'L’un des créneaux n’est pas valide. Choisissez-le à nouveau.',
    TIME_TOO_SOON: 'Choisissez des horaires dans une heure au moins.',
    TOO_MANY_TIMES: 'Proposez 6 créneaux au maximum.',
    TOO_MANY_PENDING: 'Vous avez déjà 3 demandes en cours. Annulez-en une ou attendez notre retour.',
    TIME_NOT_OFFERED: 'Choisissez l’un des créneaux proposés par notre équipe.',
    TIME_PASSED: 'Ce créneau est trop proche ou déjà passé. Proposez-en d’autres.',
    NOT_PROPOSED: 'Il n’y a plus de créneau à confirmer. La page a été mise à jour.',
    NOT_OPEN: 'Cette demande ne peut plus être modifiée. La page a été mise à jour.',
    NOT_FOUND: 'Cette réunion ou cette demande ne figure plus dans votre liste.',
    NOT_AVAILABLE: 'Cette réunion ne peut pas être rejointe d’ici. Contactez-nous.',
    ENDED: 'Cette réunion est terminée.',
    TOO_EARLY: 'Vous pourrez la rejoindre 15 minutes avant le début.',
    REMOVED: 'L’hôte vous a retiré de cette réunion.',
    NOT_READY: 'Les réunions ne sont pas encore ouvertes. Revenez un peu plus tard.',
    TOO_MANY: 'Trop d’essais. Patientez un instant, puis réessayez.',
    NETWORK: 'Pas de connexion. Vérifiez votre accès à Internet, puis réessayez.',
  },
  errorDefault: 'Une erreur est survenue. Réessayez.',
};

export const meetingsCopy = (lang: Lang): MeetingsCopy => (lang === 'fr' ? fr : en);

/** A refusal of the server in the reader's language. */
export function meetingsError(c: MeetingsCopy, err: unknown): string {
  const e = err as { code?: string; status?: number } | null;
  if (e?.code === 'SUBJECT_REQUIRED') return c.errSubject(4);
  if (e?.code === 'TIME_TOO_FAR') return c.errFar(90);
  if (e?.status === 429) return c.errors.TOO_MANY;
  return (e?.code && c.errors[e.code]) || c.errorDefault;
}
