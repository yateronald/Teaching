// −1. Le classeur: forty models to copy, drawer by drawer; France and Québec; a postcard.
import { chapter, end, ex, f, f2, grid, m, m2, mute, page, paper, p, plate, strip } from './make';
import type { Said } from '../types';

type Row = [when: string, s: Said];
const DRAWERS: [id: string, room: string, fr: string, en: string, rows: Row[]][] = [
  ['chercher', 'cv-lettre', 'Chercher', 'To look for work', [
    ['To answer an advert', mute('Bonjour, votre annonce a retenu toute mon attention. Vous trouverez ci-joint mon CV et ma lettre de motivation.', 'Hello, your advert caught my attention. Please find attached my CV and my covering letter.')],
    ['After two weeks of silence', mute('Je me permets de revenir vers vous au sujet de ma candidature du 3 mars. Le poste m’intéresse toujours.', 'I am writing to follow up on my application of 3 March. I am still interested in the position.')],
    ['On the evening of the interview', mute('Merci pour cet échange. Il a confirmé mon envie de vous rejoindre.', 'Thank you for our conversation. It confirmed that I would like to join you.')],
    ['To say yes', mute('J’ai le plaisir d’accepter votre proposition. À lundi, 9 heures !', 'I am pleased to accept your offer. See you on Monday at 9!')],
  ]],
  ['arriver', 'arrivee-presenter', 'Arriver', 'The first weeks', [
    ['To introduce yourself', mute('Bonjour, je viens d’arriver au service commercial. Et vous, vous travaillez dans quel service ?', 'Hello, I’ve just joined the sales department. And you, which department are you in?')],
    ['You have not understood', f('Excusez-moi, je n’ai pas saisi. Vous pouvez me le redire autrement ?', 'Sorry, I didn’t catch that. Could you put it another way?')],
    ['*Tu* or *vous*', f2('On se tutoie, ou on se vouvoie ? Je ne voudrais pas me tromper.', 'Do we say *tu* or *vous* to each other? I wouldn’t want to get it wrong.')],
    ['To ask for a hand', m('Tu aurais cinq minutes ? Je bloque sur un détail.', 'Do you have five minutes? I’m stuck on a detail.')],
  ]],
  ['ecrire', 'courriels-mail', 'Écrire', 'Emails', [
    ['To ask', mute('Pourriez-vous m’envoyer le devis avant jeudi ? Merci d’avance pour votre aide.', 'Could you send me the quote before Thursday? Thank you in advance for your help.')],
    ['To send', mute('Vous trouverez le document en pièce jointe. Dites-moi s’il vous manque quelque chose.', 'You will find the document attached. Let me know if you need anything else.')],
    ['To remind', mute('Sauf erreur de ma part, je n’ai pas reçu votre réponse. Avez-vous pu regarder mon message ?', 'Unless I am mistaken, I have not received your reply. Have you had a chance to look at my message?')],
    ['You answer late', mute('Merci pour votre message, et pardon pour cette réponse tardive.', 'Thank you for your message, and sorry for this late reply.')],
  ]],
  ['telephoner', 'telephone-decrocher', 'Téléphoner', 'Calls', [
    ['To pick up', f('Service commercial, bonjour ! Que puis-je faire pour vous ?', 'Sales department, hello! What can I do for you?')],
    ['To keep somebody waiting', m('Ne quittez pas, je vous prie, je me renseigne.', 'Please hold the line, I’ll find out.')],
    ['To take a message', f('Elle est en réunion. Je peux prendre un message ?', 'She’s in a meeting. Can I take a message?')],
    ['To leave one', mute('Bonjour, je vous appelle au sujet de notre commande. Pouvez-vous me rappeler dans la journée ? Merci, au revoir.', 'Hello, I’m calling about our order. Could you call me back today? Thank you, goodbye.')],
  ]],
  ['reunir', 'reunion-avis', 'Se réunir', 'Meetings', [
    ['To open', mute('Bonjour à tous, on peut commencer. Trois points aujourd’hui, et une heure au maximum.', 'Hello everyone, we can begin. Three items today, and one hour at most.')],
    ['To get a word in', m2('Excusez-moi, je voudrais juste ajouter une chose.', 'Excuse me, I’d just like to add one thing.')],
    ['To disagree', f2('Je comprends votre idée, mais je ne suis pas tout à fait d’accord.', 'I see your point, but I don’t quite agree.')],
    ['To close', m('Donc, on résume : qui fait quoi, et pour quand ?', 'So, to sum up: who does what, and by when?')],
  ]],
  ['expliquer', 'expliquer-presenter', 'Présenter', 'Presentations', [
    ['To begin', mute('Je vais vous présenter ce projet en trois parties. N’hésitez pas à m’interrompre.', 'I’m going to present this project in three parts. Feel free to interrupt me.')],
    ['To show a figure', mute('Regardez ce chiffre : les ventes ont augmenté de dix pour cent en un an.', 'Look at this figure: sales have gone up by ten per cent in a year.')],
    ['You do not know the answer', f('Bonne question. Je n’ai pas la réponse ici : je vous l’envoie demain.', 'Good question. I don’t have the answer here: I’ll send it to you tomorrow.')],
    ['To end', mute('S’il ne fallait retenir qu’une idée, ce serait celle-là. Merci de votre attention.', 'If you were to remember only one idea, it would be this one. Thank you for your attention.')],
  ]],
  ['absences', 'cafe-partir', 'S’absenter', 'Late, ill, away', [
    ['Late', mute('Je suis désolée, mon train est bloqué. J’arrive vers 9 h 30, commencez sans moi.', 'I’m sorry, my train is stuck. I’ll be there at around 9.30, start without me.')],
    ['Ill', mute('Je suis malade et je ne pourrai pas venir aujourd’hui. Je vous envoie mon arrêt de travail dès que je l’ai.', 'I’m ill and I won’t be able to come in today. I’ll send you my sick note as soon as I have it.')],
    ['To ask for days off', mute('Je souhaiterais poser mes congés du 4 au 15 août. Ces dates vous conviennent-elles ?', 'I would like to take my leave from 4 to 15 August. Do these dates suit you?')],
    ['Automatic reply', mute('Je suis en congé jusqu’au 15 août inclus. En cas d’urgence, vous pouvez écrire à l’équipe.', 'I am on leave up to and including 15 August. If it is urgent, you can write to the team.')],
  ]],
  ['tempete', 'tempete-excuses', 'Quand ça va mal', 'Bad days', [
    ['To announce a problem', mute('Il y a un souci avec votre commande. Je m’en occupe, et je vous rappelle avant midi.', 'There’s a problem with your order. I’m dealing with it, and I’ll call you back before noon.')],
    ['To apologise to a customer', mute('Nous vous prions de nous excuser pour ce retard. Les frais de port vous seront remboursés.', 'Please accept our apologies for this delay. The delivery costs will be refunded.')],
    ['To say no', mute('Merci d’avoir pensé à moi, mais je ne pourrai pas prendre ce dossier cette semaine.', 'Thank you for thinking of me, but I won’t be able to take on this file this week.')],
    ['A joke has hurt you', mute('Cette remarque me met mal à l’aise. Je préfère qu’on ne plaisante pas là-dessus.', 'That remark makes me uncomfortable. I would rather we didn’t joke about that.')],
  ]],
  ['demander', 'bilan-demander', 'Demander', 'For yourself', [
    ['A rise', mute('J’aimerais faire le point sur ma rémunération. Quand seriez-vous disponible pour en parler ?', 'I would like to talk about my pay. When would you be available to discuss it?')],
    ['A course', mute('Je souhaiterais suivre une formation en anglais. Elle dure trois jours et peut se faire à distance.', 'I would like to take a course in English. It lasts three days and can be done remotely.')],
    ['To work from home', mute('Serait-il possible de télétravailler le vendredi ? Je resterais joignable toute la journée.', 'Would it be possible to work from home on Fridays? I would remain available all day.')],
    ['A trace', mute('Pourriez-vous me le confirmer par écrit, s’il vous plaît ?', 'Could you confirm that to me in writing, please?')],
  ]],
  ['partir', 'toit-merci', 'Partir', 'And leave well', [
    ['To resign', mute('Je vous informe de ma décision de démissionner de mon poste. Mon préavis prendra fin le 30 juin.', 'I am writing to inform you of my decision to resign from my post. My notice period will end on 30 June.')],
    ['To hand over', mute('À partir de lundi, Théo reprend mes dossiers. Vous pouvez lui écrire dès maintenant.', 'From Monday, Théo is taking over my files. You can write to him from now on.')],
    ['To thank', mute('Merci à tous pour ces deux années. J’ai beaucoup appris avec vous.', 'Thank you all for these two years. I have learned a lot with you.')],
    ['Not to lose touch', mute('Restons en contact ! Voici mon adresse personnelle.', 'Let’s keep in touch! Here is my personal address.')],
  ]],
];
const rows = (...list: [string, string, string][]) => grid(['En France', 'Au Québec', ''], '1.02fr 1.3fr 1fr', list.map(([a, b, en]) => [[a, ''], [b, ''], en]));

export const C13 = chapter('classeur',
  plate('Sous la rue, les archives. Quarante modèles, dix tiroirs. Servez-vous.', 'Under the street, the archives. Forty models, ten drawers. Help yourself.'),

  page('tiroirs', () => [{ k: 'head', text: 'Dix tiroirs' }, strip('cave'), p('Open one, press « Copy », and change the names and dates.'), { k: 'view', id: 'tiroirs', data: { rows: DRAWERS.map(([id, , fr, en]) => ({ id, fr, en })) } }]),

  ...DRAWERS.map(([id, room, fr, en, list]) => page(id, () => [{ k: 'head', text: fr, kicker: en }, { k: 'view', id: 'fiches', data: { id, rows: list.map(([when, s]) => ({ when, ...s })) }, parts: list.length }], undefined, () => room)),

  page('mots', () => [
    { k: 'head', text: 'France, Québec', kicker: 'The work, and the paper' },
    p('One language, two offices, and not the same words on the door.'),
    rows(
      ['un CDI', 'un poste permanent', 'a permanent job'], ['un entretien', 'une entrevue', 'an interview'], ['un job, un boulot', '**une** job', 'a job (friendly)'], ['une fiche de paie', 'un talon de paie', 'a pay slip'], ['un arrêt maladie', 'un congé de maladie', 'sick leave'],
      ['licencier', 'congédier', 'to dismiss'], ['la mutuelle', 'les assurances collectives', 'health cover'], ['un mail', 'un courriel', 'an email'], ['un numéro vert', 'un numéro sans frais', 'a free number'],
    ),
  ], undefined, () => 'classeur-france'),
  page('mots-2', () => [
    { k: 'head', text: 'La journée', kicker: 'And four traps' },
    rows(
      ['un tchat', 'le clavardage', 'online chat'], ['le petit-déjeuner', 'le déjeuner', 'breakfast'], ['le déjeuner', 'le dîner', 'lunch'], ['le dîner', 'le souper', 'dinner'], ['le week-end', 'la fin de semaine', 'the weekend'], ['le parking', 'le stationnement', 'the car park'], ['faire du shopping', 'magasiner', 'to go shopping'], ['De rien.', 'Bienvenue.', 'You’re welcome.'],
    ),
    { k: 'points', mark: 'dash', items: [
      { t: '*On déjeune ?* At noon in Lyon; at eight in the morning in Montréal.' },
      { t: '*La fin de semaine*: Saturday and Sunday in Québec; Thursday and Friday in France.' },
      { t: '*Une mise à pied*: a lay-off in Québec; in France, one is sent home as a punishment.' },
      { t: '*Tu* comes much sooner in Québec: often in the first minute.' },
    ] },
  ]),

  ex('tiroir', {
    kind: 'choose', title: 'Quel tiroir ?', how: 'Which model do you take out?',
    items: [
      { q: 'You have a temperature of 39.', options: [{ text: 'Je ne pourrai pas venir aujourd’hui.', ok: true, why: 'Early, short, and without the details of the illness.' }, { text: 'Commencez sans moi.', why: 'That is for a train: they will wait for you at ten.' }, { text: 'J’ai mal partout, c’est affreux !', why: 'Poor you. But will you come, yes or no?' }] },
      { q: 'A customer has not paid.', options: [{ text: 'Payez, s’il vous plaît.', why: 'After three reminders, perhaps.' }, { text: 'Sauf erreur, je n’ai rien reçu.', ok: true, why: 'It leaves them a door: perhaps it is you who are mistaken.' }, { text: 'C’est pas grave.', why: 'Solène has heard you.' }] },
      { q: 'They want a figure. You do not have it.', options: [{ text: 'Environ dix, je crois.', why: 'In a week, your *environ* will be a certainty in the minutes.' }, { text: 'Je ne suis pas payée pour ça.', why: 'It is a point of view.' }, { text: 'Je vous l’envoie demain.', ok: true, why: 'And tomorrow, one sends it.' }] },
      { q: 'You are promised a rise, in the lift.', options: [{ text: 'Vous me le confirmez par écrit ?', ok: true, why: 'With a smile. Lifts have no memory.' }, { text: 'Super, à demain !', why: 'Tomorrow, nobody will remember.' }, { text: 'Je le dis à tout le monde !', why: 'Wait for the paper.' }] },
    ],
  }),
  ex('quebec', {
    kind: 'sort', title: 'De quel côté ?', how: 'Six sentences overheard at the coffee machine. On which side of the ocean is it?', trays: ['En France', 'Au Québec'], fr: true,
    cards: [
      { front: 'Je t’envoie un courriel.', back: 'I’ll send you an email.', tray: 1, why: '*Courriel*, from *courrier* and *électronique*. In France one reads it, one hardly says it.' },
      { front: 'J’ai signé mon CDI !', back: 'I’ve signed my permanent contract!', tray: 0, why: 'In Québec: *un poste permanent*.' },
      { front: 'Bonne fin de semaine !', back: 'Have a good weekend!', tray: 1, why: 'On a Friday evening, in Montréal.' },
      { front: 'On déjeune ensemble à 13 heures ?', back: 'Shall we have lunch together at 1 p.m.?', tray: 0, why: 'In Québec, *le déjeuner* has been over since eight o’clock.' },
      { front: 'Le stationnement est complet.', back: 'The car park is full.', tray: 1, why: 'France says *le parking*.' },
      { front: 'Je pose un jour de RTT.', back: 'I’m taking a day off in lieu.', tray: 0, why: 'A very French day: it comes from the 35 hours.' },
    ],
  }),

  paper('carte', {
    look: 'lettre', head: 'A postcard, received in September. On the other side, a house with green shutters.', hint: 'Touch a line. You know the hand.',
    parts: [
      { items: [
        { fr: 'Chère Priya, cher Daniel, chers tous,', en: 'Dear Priya, dear Daniel, dear all,', means: '*Chers tous*: a warm way to write to a whole office.' },
        { fr: 'Ici, pas de badge, et le café a le goût du café.', en: 'Here, no badge, and the coffee tastes of coffee.', means: '***Avoir le goût de***: to taste of.' },
        { fr: 'La clé sans nom ouvre la maison de ma mère.', en: 'The key without a name opens my mother’s house.', means: 'For thirty years, it had been hanging on the board.' },
        { fr: 'Dimanche, un ballon rouge est passé, très haut.', en: 'On Sunday, a red balloon went by, very high up.', means: '*Passer* with *être*: it went by. *J’ai passé la journée*: I spent the day.' },
        { fr: 'Je ne dis rien. Je note.', en: 'I say nothing. I make a note.', means: 'Twelve marriages, and now a balloon.' },
        { fr: 'Arrosez l’arbre, et laissez la lumière.', en: 'Water the tree, and leave the light on.', means: 'Then she signs with her first name, like everybody at the end of a real letter.' },
        { fr: 'Odette' },
      ] },
    ],
  }),
  end,
);
