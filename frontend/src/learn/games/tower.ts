// La Tour: the questions of the six floors (A1 → C2). Content only: the game is
// in LaTour.tsx. Each floor draws one question per slot (grammar, listening,
// vocabulary, reading, twist, play), then a gate in its gate skill and, after a
// miss, a second-chance gate in the other skill.
//
// Writing rules: the right answer is ALWAYS the first option (the game shuffles
// them); a French option is a plain string, a meaning is b(en, fr); « ___ » in
// `fr` is the gap; no long dash in any text.
//
// The sixth challenge of a floor (slot `play`) is one of the interactive games:
// a flash dictation, a verb to write, pairs to match, a quick sort or a reply
// to a chat message.
import { b, type Doc, type T, type Voice } from '../types';
import { TOWER_FLOORS, type TowerFloorMeta } from './meta';

export type TowerSkill = 'listening' | 'reading' | 'grammar' | 'vocabulary';
export type TowerTwist = 'order' | 'mistake' | 'register' | 'dictation' | 'write' | 'match' | 'sort' | 'chat';
export const TOWER_SLOTS = ['grammar', 'listening', 'vocabulary', 'reading', 'twist', 'play'] as const;
export type TowerSlot = (typeof TOWER_SLOTS)[number];

interface Base {
  id: string;
  skill: TowerSkill;
  twist?: TowerTwist;
  prompt: T;
  explain?: T;
}
export interface TowerMcq extends Base {
  kind: 'mcq';
  options: T[];
  /** Listening: what the voice says (a recording). */
  audio?: string;
  voice?: Voice;
  doc?: Doc;
  /** A French sentence with « ___ ». */
  fr?: string;
  /** A picture (emoji) to name. */
  picture?: string;
  /** A conversation to answer: the options are the replies. */
  chat?: { from: string; lines: string[] };
}
export interface TowerOrder extends Base {
  kind: 'order';
  words: string[];
  /** A word that is not needed. */
  extra?: string[];
  /** The meaning of the sentence. */
  tr?: T;
}
export interface TowerMistake extends Base {
  kind: 'mistake';
  words: string[];
  /** Index of the wrong word. */
  wrong: number;
  /** The corrected sentence. */
  fix: string;
}
/** Typed by the learner: a flash dictation (audio) or a word to write in a gap (fr). */
export interface TowerType extends Base {
  kind: 'type';
  answer: string;
  /** Other accepted answers. */
  also?: string[];
  audio?: string;
  voice?: Voice;
  fr?: string;
}
/** Pairs to match: a French word on the left, its partner (picture, synonym, end of a proverb) on the right. */
export interface TowerMatch extends Base {
  kind: 'match';
  pairs: [string, string][];
}
/** Cards to send to one of two sides. */
export interface TowerSort extends Base {
  kind: 'sort';
  bins: [T, T];
  items: [string, 0 | 1][];
}
export type TowerQ = TowerMcq | TowerOrder | TowerMistake | TowerType | TowerMatch | TowerSort;

export interface TowerFloor extends TowerFloorMeta {
  /** Seconds per question (reading gets more). */
  time: number;
  /** Speed of the recordings. */
  rate: number;
  gate: 'listening' | 'reading';
  slots: Record<TowerSlot, TowerQ[]>;
  gates: { listening: TowerQ[]; reading: TowerQ[] };
}

/** Needs its sound: a dictation, or a question whose options are what is heard. */
export const soundOnly = (q: TowerQ): q is TowerMcq | TowerType =>
  (q.kind === 'type' && !!q.audio) || (q.kind === 'mcq' && !!q.audio && q.options.includes(q.audio));

/** The French a learner hears once the question is answered, when there is one. */
export function answerFr(q: TowerQ): string | null {
  if (q.kind === 'order') return q.words.join(' ');
  if (q.kind === 'mistake') return q.fix;
  if (q.kind === 'type') return q.fr ? q.fr.replace('___', q.answer) : q.answer;
  if (q.kind === 'match' || q.kind === 'sort') return null;
  const first = q.options[0];
  if (typeof first !== 'string') return null;
  return q.fr ? q.fr.replace('___', first) : first;
}

// ── Builders ──
const CHOOSE = b('Choose the right word.', 'Choisissez le bon mot.');
const CHOOSE_FORM = b('Choose the right form.', 'Choisissez la bonne forme.');
const WHAT = b('What is this?', 'Qu’est-ce que c’est ?');
const ORDER = b('Put the words in order.', 'Remettez les mots dans l’ordre.');
const ORDER_EXTRA = b('Put the words in order. One word is not needed.', 'Remettez les mots dans l’ordre. Un mot ne sert pas.');
const MISTAKE = b('Tap the wrong word.', 'Touchez le mot incorrect.');

const gap = (id: string, skill: TowerSkill, fr: string, options: string[], explain: T, prompt: T = CHOOSE): TowerMcq =>
  ({ id, kind: 'mcq', skill, prompt, fr, options, explain });
const ask = (id: string, skill: TowerSkill, prompt: T, options: T[], explain: T, more: Partial<TowerMcq> = {}): TowerMcq =>
  ({ id, kind: 'mcq', skill, prompt, options, explain, ...more });
const listen = (id: string, voice: Voice, audio: string, prompt: T, options: T[], explain: T): TowerMcq =>
  ({ id, kind: 'mcq', skill: 'listening', prompt, audio, voice, options, explain });
const read = (id: string, doc: Doc, prompt: T, options: T[], explain: T): TowerMcq =>
  ({ id, kind: 'mcq', skill: 'reading', prompt, doc, options, explain });
const order = (id: string, words: string[], tr: T, explain: T, extra?: string[]): TowerOrder =>
  ({ id, kind: 'order', skill: 'grammar', twist: 'order', prompt: extra ? ORDER_EXTRA : ORDER, words, tr, explain, ...(extra ? { extra } : {}) });
const mistake = (id: string, words: string[], wrong: number, fix: string, explain: T): TowerMistake =>
  ({ id, kind: 'mistake', skill: 'grammar', twist: 'mistake', prompt: MISTAKE, words, wrong, fix, explain });
const register = (id: string, prompt: T, options: T[], explain: T, skill: TowerSkill = 'vocabulary'): TowerMcq =>
  ({ id, kind: 'mcq', skill, twist: 'register', prompt, options, explain });

const WHICH = b('Which sentence do you hear?', 'Quelle phrase entendez-vous ?');
const DICTATION = b('Write what you hear.', 'Écrivez ce que vous entendez.');
const REPLY = b('Choose the best reply.', 'Choisissez la meilleure réponse.');
/** Listening: the sentence heard is the first option, the others sound close. */
const hear = (id: string, voice: Voice, options: string[], explain: T): TowerMcq => listen(id, voice, options[0], WHICH, options, explain);
const dictation = (id: string, voice: Voice, audio: string, explain: T): TowerType =>
  ({ id, kind: 'type', skill: 'listening', twist: 'dictation', prompt: DICTATION, audio, voice, answer: audio, explain });
const write = (id: string, prompt: T, fr: string, answer: string, explain: T, also?: string[]): TowerType =>
  ({ id, kind: 'type', skill: 'grammar', twist: 'write', prompt, fr, answer, explain, ...(also ? { also } : {}) });
const pairs = (id: string, prompt: T, list: [string, string][], explain: T): TowerMatch =>
  ({ id, kind: 'match', skill: 'vocabulary', twist: 'match', prompt, pairs: list, explain });
const sort = (id: string, skill: TowerSkill, prompt: T, bins: [T, T], items: [string, 0 | 1][], explain: T): TowerSort =>
  ({ id, kind: 'sort', skill, twist: 'sort', prompt, bins, items, explain });
const chat = (id: string, from: string, lines: string[], options: string[], explain: T): TowerMcq =>
  ({ id, kind: 'mcq', skill: 'reading', twist: 'chat', prompt: REPLY, chat: { from, lines }, options, explain });

export const FLOORS: TowerFloor[] = [
  // ───────── Rez-de-chaussée · A1 ─────────
  {
    ...TOWER_FLOORS[0],
    time: 30,
    rate: 0.86,
    gate: 'listening',
    slots: {
      play: [],
      grammar: [
        gap('a1-g1', 'grammar', 'Nous ___ deux enfants.', ['avons', 'sommes', 'avez', 'ont'], b('avoir with nous: nous avons.', 'avoir avec nous : nous avons.')),
        gap('a1-g2', 'grammar', 'Elle ___ française.', ['est', 'es', 'a', 'sont'], b('être with elle: elle est.', 'être avec elle : elle est.')),
        gap('a1-g3', 'grammar', 'J’habite ___ Montréal.', ['à', 'en', 'au', 'dans'], b('Before a city, use à: à Montréal, à Paris.', 'Devant une ville, on emploie à : à Montréal, à Paris.')),
        gap('a1-g4', 'grammar', 'Tu ___ français ?', ['parles', 'parlez', 'parlons', 'parlent'], b('-er verbs with tu end in -es: tu parles.', 'Avec tu, les verbes en -er se terminent par -es : tu parles.')),
      ],
      listening: [
        listen('a1-l1', 'm', 'Bonjour, je m’appelle Thomas. J’ai vingt-cinq ans et je suis canadien.',
          b('Listen. How old is Thomas?', 'Écoutez. Quel âge a Thomas ?'),
          [b('25 years old', '25 ans'), b('20 years old', '20 ans'), b('35 years old', '35 ans'), b('22 years old', '22 ans')],
          b('« vingt-cinq » = 25. In French you give your age with avoir: j’ai 25 ans.', '« vingt-cinq » = 25. En français, on donne son âge avec avoir : j’ai 25 ans.')),
        listen('a1-l2', 'f', 'Bonjour ! Un café et un croissant, s’il vous plaît. Ça fait combien ?',
          b('Listen. What does the customer order?', 'Écoutez. Que commande la cliente ?'),
          [b('A coffee and a croissant', 'Un café et un croissant'), b('A tea and a croissant', 'Un thé et un croissant'), b('A coffee and a sandwich', 'Un café et un sandwich'), b('Two coffees', 'Deux cafés')],
          b('« Un café et un croissant, s’il vous plaît. » « Ça fait combien ? » = How much is it?', '« Un café et un croissant, s’il vous plaît. » « Ça fait combien ? » : elle demande le prix.')),
        listen('a1-l3', 'm2', 'Le train pour Québec part à quatorze heures trente, voie numéro trois.',
          b('Listen. When does the train leave?', 'Écoutez. À quelle heure part le train ?'),
          [b('At 2:30 p.m. (14 h 30)', 'À 14 h 30'), b('At 4:30 p.m. (16 h 30)', 'À 16 h 30'), b('At 2:13 p.m. (14 h 13)', 'À 14 h 13'), b('At 3 p.m. (15 h)', 'À 15 h')],
          b('« quatorze heures trente » = 14:30, that is 2:30 p.m. « voie trois » is the track.', '« quatorze heures trente » = 14 h 30. « voie trois », c’est le quai du train.')),
      ],
      vocabulary: [
        ask('a1-v1', 'vocabulary', WHAT, ['une pomme', 'une poire', 'une fraise', 'une orange'], b('une pomme = an apple.', 'une pomme : le fruit rouge ou vert de l’image.'), { picture: '🍎' }),
        ask('a1-v2', 'vocabulary', WHAT, ['un vélo', 'une voiture', 'un autobus', 'une moto'], b('un vélo = a bicycle.', 'un vélo : on pédale pour avancer.'), { picture: '🚲' }),
        ask('a1-v3', 'vocabulary', b('Which day comes after « mardi »?', 'Quel jour vient après mardi ?'), ['mercredi', 'lundi', 'jeudi', 'samedi'],
          b('lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.', 'lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.')),
        gap('a1-v4', 'vocabulary', 'J’ai soif : je voudrais un verre ___.', ['d’eau', 'de pain', 'de fromage', 'de beurre'],
          b('avoir soif = to be thirsty; un verre d’eau = a glass of water.', 'avoir soif : avoir envie de boire ; un verre d’eau.')),
      ],
      reading: [
        read('a1-r1', { title: b('Sign', 'Panneau'), look: 'notice', text: 'BOULANGERIE MARTIN\nOuvert du mardi au dimanche, de 7 h à 19 h.\nFermé le lundi.' },
          b('Read the sign. When is the bakery closed?', 'Lisez le panneau. Quand la boulangerie est-elle fermée ?'),
          [b('On Monday', 'Le lundi'), b('On Sunday', 'Le dimanche'), b('On Tuesday', 'Le mardi'), b('Every evening after 5 p.m.', 'Tous les soirs après 17 h')],
          b('« Fermé le lundi » = closed on Mondays.', '« Fermé le lundi » : la boulangerie ne travaille pas le lundi.')),
        read('a1-r2', { title: b('Menu', 'Menu'), look: 'menu', text: 'MENU DU JOUR\n\nEntrée | Soupe de légumes\nPlat | Poulet rôti et frites\nDessert | Tarte aux pommes\n\nMenu complet | 18 $' },
          b('You don’t eat meat. Which part of the menu is not for you?', 'Vous ne mangez pas de viande. Quelle partie du menu n’est pas pour vous ?'),
          [b('The main course', 'Le plat'), b('The starter', 'L’entrée'), b('The dessert', 'Le dessert'), b('None: everything is vegetarian', 'Aucune : tout est végétarien')],
          b('« Poulet rôti » = roast chicken: it is meat.', '« Poulet rôti » : le poulet, c’est de la viande.')),
        read('a1-r3', { title: b('Notice', 'Affiche'), look: 'notice', text: 'PISCINE MUNICIPALE\nDu lundi au vendredi : de 7 h à 21 h\nSamedi et dimanche : de 9 h à 18 h\n\nBonnet de bain obligatoire.' },
          b('What must you wear in this pool?', 'Que faut-il porter dans cette piscine ?'),
          [b('A swimming cap', 'Un bonnet de bain'), b('Sandals', 'Des sandales'), b('A T-shirt', 'Un t-shirt'), b('Swimming goggles', 'Des lunettes de natation')],
          b('« obligatoire » = required.', '« obligatoire » : on doit le porter.')),
      ],
      twist: [
        order('a1-t1', ['Je', 'ne', 'parle', 'pas', 'anglais.'], b('I don’t speak English.', 'Je ne parle pas anglais.'),
          b('ne … pas goes around the verb: je ne parle pas.', 'ne … pas entoure le verbe : je ne parle pas.')),
        order('a1-t2', ['Où', 'est', 'la', 'gare', '?'], b('Where is the station?', 'Où est la gare ?'),
          b('A simple question: Où + est + the place.', 'Une question simple : Où + est + le lieu.')),
        order('a1-t3', ['Elle', 'a', 'un', 'petit', 'chien.'], b('She has a small dog.', 'Elle a un petit chien.'),
          b('Short adjectives like petit go before the noun: un petit chien.', 'Les adjectifs courts comme petit se placent avant le nom : un petit chien.')),
      ],
    },
    gates: {
      listening: [
        listen('a1-gl1', 'f', 'Bonjour ! Le cours de français commence à dix heures, salle douze, au deuxième étage.',
          b('Listen. Where is the French class?', 'Écoutez. Où est le cours de français ?'),
          [b('Room 12, 2nd floor', 'Salle 12, au 2e étage'), b('Room 10, 2nd floor', 'Salle 10, au 2e étage'), b('Room 2, 12th floor', 'Salle 2, au 12e étage'), b('Room 12, ground floor', 'Salle 12, au rez-de-chaussée')],
          b('« dix heures » is the time (10 o’clock); « salle douze » is the room.', '« dix heures », c’est l’heure ; « salle douze », c’est la salle.')),
        listen('a1-gl2', 'f2', 'Allô, c’est Julie. Je suis malade aujourd’hui, alors je ne viens pas au bureau. Je reviens jeudi.',
          b('Listen. When will Julie come back to work?', 'Écoutez. Quand Julie revient-elle au travail ?'),
          [b('On Thursday', 'Jeudi'), b('Today', 'Aujourd’hui'), b('Tomorrow', 'Demain'), b('On Tuesday', 'Mardi')],
          b('« Je reviens jeudi » = I’ll be back on Thursday.', '« Je reviens jeudi » : elle revient jeudi.')),
      ],
      reading: [
        read('a1-gr1', { title: b('Message', 'Message'), look: 'sms', text: 'Salut Paul !\nRendez-vous ce soir à 20 h devant le cinéma. Apporte les billets !\nMarie' },
          b('Read the message. What must Paul bring?', 'Lisez le message. Qu’est-ce que Paul doit apporter ?'),
          [b('The tickets', 'Les billets'), b('Some money', 'De l’argent'), b('Popcorn', 'Du pop-corn'), b('His friends', 'Ses amis')],
          b('« Apporte les billets ! » = bring the tickets.', '« Apporte les billets ! » : c’est une demande de Marie.')),
        read('a1-gr2', { title: b('Hotel', 'Hôtel'), look: 'notice', text: 'HÔTEL DU LAC\nBienvenue !\n\nPetit-déjeuner : de 7 h à 10 h, au rez-de-chaussée.\nWi-Fi gratuit dans tout l’hôtel.\nDépart des chambres : avant 11 h.' },
          b('On your last day, before what time must you leave your room?', 'Le dernier jour, avant quelle heure faut-il quitter la chambre ?'),
          [b('Before 11 a.m.', 'Avant 11 h'), b('Before 10 a.m.', 'Avant 10 h'), b('Before 7 a.m.', 'Avant 7 h'), b('Before noon', 'Avant midi')],
          b('« Départ des chambres : avant 11 h » = check-out before 11.', '« Départ des chambres : avant 11 h » : on libère la chambre avant 11 h.')),
      ],
    },
  },

  // ───────── 1er étage · A2 ─────────
  {
    ...TOWER_FLOORS[1],
    time: 30,
    rate: 0.93,
    gate: 'reading',
    slots: {
      play: [],
      grammar: [
        gap('a2-g1', 'grammar', 'Hier soir, elles ___ rentrées très tard.', ['sont', 'ont', 'est', 'avons'],
          b('rentrer takes être in the passé composé: elles sont rentrées.', 'rentrer se conjugue avec être au passé composé : elles sont rentrées.')),
        gap('a2-g2', 'grammar', 'Tu connais Marc ? Oui, je ___ connais bien.', ['le', 'lui', 'la', 'leur'],
          b('connaître quelqu’un: a direct object. Marc → le.', 'connaître quelqu’un : complément direct. Marc → le.')),
        gap('a2-g3', 'grammar', 'Quand j’étais petit, je ___ du piano tous les samedis.', ['jouais', 'ai joué', 'joue', 'jouerai'],
          b('A habit in the past takes the imparfait: je jouais.', 'Une habitude dans le passé se met à l’imparfait : je jouais.')),
        gap('a2-g4', 'grammar', 'Il reste du pain ? Oui, il y ___ a encore un peu.', ['en', 'y', 'le', 'la'],
          b('en replaces du pain (a quantity): il y en a.', 'en remplace du pain (une quantité) : il y en a.')),
      ],
      listening: [
        listen('a2-l1', 'f', 'Mesdames et messieurs, le magasin fermera dans quinze minutes. Merci de vous diriger vers les caisses.',
          b('Listen to the announcement. What should customers do?', 'Écoutez l’annonce. Que doivent faire les clients ?'),
          [b('Go to the checkouts: the store closes in 15 minutes.', 'Aller aux caisses : le magasin ferme dans quinze minutes.'), b('Leave the store right now.', 'Quitter le magasin tout de suite.'), b('Come back in fifty minutes.', 'Revenir dans cinquante minutes.'), b('Wait for a 15% discount.', 'Attendre une réduction de 15 %.')],
          b('« fermera dans quinze minutes » = will close in 15 minutes; « se diriger vers les caisses » = go to the checkouts.', '« fermera dans quinze minutes » ; « se diriger vers les caisses » = aller aux caisses.')),
        listen('a2-l2', 'm', 'Pour aller à la poste, prenez la deuxième rue à gauche, puis continuez tout droit. C’est en face de la banque.',
          b('Listen. Where is the post office?', 'Écoutez. Où est la poste ?'),
          [b('Second street on the left, opposite the bank', 'Deuxième rue à gauche, en face de la banque'), b('First street on the left, next to the bank', 'Première rue à gauche, à côté de la banque'), b('Second street on the right, behind the bank', 'Deuxième rue à droite, derrière la banque'), b('Straight ahead, inside the bank', 'Tout droit, dans la banque')],
          b('« la deuxième rue à gauche », « tout droit », « en face de » = opposite.', '« la deuxième rue à gauche », « tout droit », « en face de la banque ».')),
        listen('a2-l3', 'f2', 'Bonjour, je voudrais prendre rendez-vous avec le docteur Martin. Est-ce qu’il est disponible mardi après-midi ? Sinon, mercredi matin, c’est possible aussi.',
          b('Listen. Which times suit the caller?', 'Écoutez. Quels moments conviennent à la personne ?'),
          [b('Tuesday afternoon or Wednesday morning', 'Mardi après-midi ou mercredi matin'), b('Only Tuesday morning', 'Seulement mardi matin'), b('Wednesday afternoon', 'Mercredi après-midi'), b('Monday or Tuesday', 'Lundi ou mardi')],
          b('« Sinon » = otherwise: she gives a second option.', '« Sinon » introduit une deuxième possibilité.')),
      ],
      vocabulary: [
        gap('a2-v1', 'vocabulary', 'Il fait très froid : n’oublie pas ton ___ !', ['manteau', 'maillot de bain', 'parapluie', 'chapeau de paille'],
          b('un manteau = a (winter) coat. A parapluie is for the rain.', 'un manteau protège du froid ; un parapluie protège de la pluie.')),
        gap('a2-v2', 'vocabulary', 'Pour payer, vous pouvez utiliser votre carte ou de l’argent ___.', ['liquide', 'gratuit', 'cher', 'rapide'],
          b('l’argent liquide = cash (in Québec, also « comptant »).', 'l’argent liquide : les billets et les pièces (au Québec, on dit aussi « comptant »).')),
        ask('a2-v3', 'vocabulary', b('What is the opposite of « lourd »?', 'Quel est le contraire de « lourd » ?'), ['léger', 'grand', 'lent', 'dur'],
          b('lourd = heavy; léger = light.', 'lourd ≠ léger.')),
        gap('a2-v4', 'vocabulary', 'Mon frère travaille dans un hôpital : il est ___.', ['infirmier', 'boulanger', 'plombier', 'facteur'],
          b('un infirmier = a nurse; un boulanger = a baker; un plombier = a plumber; un facteur = a letter carrier.', 'un infirmier soigne les malades à l’hôpital.')),
      ],
      reading: [
        read('a2-r1', { title: b('Notice', 'Affiche'), look: 'notice', text: 'PHARMACIE DU CENTRE\nCet été, la pharmacie sera ouverte du lundi au samedi, de 9 h à 18 h.\nLe dimanche, en cas d’urgence, allez à la pharmacie de garde, place de la Mairie.' },
          b('You need medicine on a Sunday. What can you do?', 'Vous avez besoin d’un médicament un dimanche. Que pouvez-vous faire ?'),
          [b('Go to the on-duty pharmacy on the town hall square.', 'Aller à la pharmacie de garde, place de la Mairie.'), b('Go to the Pharmacie du Centre at 9 a.m.', 'Aller à la Pharmacie du Centre à 9 h.'), b('Nothing: everything is closed until Monday.', 'Rien : tout est fermé jusqu’à lundi.'), b('Call the Pharmacie du Centre.', 'Appeler la Pharmacie du Centre.')],
          b('« la pharmacie de garde » = the pharmacy that stays open for emergencies.', '« la pharmacie de garde » reste ouverte pour les urgences.')),
        read('a2-r2', { title: b('Classified ad', 'Petite annonce'), look: 'ad', text: 'À LOUER\nGrand 4 ½ lumineux, près du métro Jean-Talon\nChauffage et eau chaude inclus\nLibre le 1er juillet\nAnimaux non acceptés\n\n950 $ par mois' },
          b('Who cannot rent this apartment?', 'Qui ne peut pas louer cet appartement ?'),
          [b('Someone with a cat', 'Une personne qui a un chat'), b('Someone who wants to move in July', 'Une personne qui veut emménager en juillet'), b('Someone who wants heating included', 'Une personne qui veut le chauffage inclus'), b('Someone who takes the metro', 'Une personne qui prend le métro')],
          b('« Animaux non acceptés » = no pets.', '« Animaux non acceptés » : pas de chat, pas de chien.')),
        read('a2-r3', { title: b('Email', 'Courriel'), look: 'email', text: 'Objet : Réunion de parents\n\nBonjour à tous,\nLa réunion de parents aura lieu le jeudi 12 octobre à 18 h, dans le gymnase. Merci de confirmer votre présence avant le lundi 9 octobre.\n\nL’équipe de l’école' },
          b('What must parents do before Monday, October 9?', 'Que doivent faire les parents avant le lundi 9 octobre ?'),
          [b('Say if they will come', 'Dire s’ils viendront'), b('Pay for a school trip', 'Payer une sortie scolaire'), b('Go to the gym', 'Aller au gymnase'), b('Meet the teacher', 'Rencontrer l’enseignant')],
          b('« confirmer votre présence » = confirm that you will come.', '« confirmer votre présence » : dire que l’on viendra.')),
      ],
      twist: [
        order('a2-t1', ['Nous', 'allons', 'visiter', 'le', 'musée', 'demain.'], b('We are going to visit the museum tomorrow.', 'Nous allons visiter le musée demain.'),
          b('The near future is aller + infinitive: nous allons visiter.', 'Le futur proche, c’est aller + infinitif : nous allons visiter.'), ['avons']),
        order('a2-t2', ['Je', 'lui', 'ai', 'donné', 'mon', 'numéro.'], b('I gave him my number.', 'Je lui ai donné mon numéro.'),
          b('The pronoun goes before the auxiliary: je lui ai donné.', 'Le pronom se place avant l’auxiliaire : je lui ai donné.')),
        order('a2-t3', ['Il', 'n’y', 'a', 'plus', 'de', 'lait.'], b('There is no more milk.', 'Il n’y a plus de lait.'),
          b('ne … plus = no more; after a negation, du becomes de: plus de lait.', 'ne … plus : la fin d’une chose ; après la négation, du devient de : plus de lait.')),
      ],
    },
    gates: {
      reading: [
        read('a2-gr1', { title: b('Text message', 'SMS'), look: 'sms', text: 'Salut ! Désolée, mon bus est en panne. J’arriverai au restaurant avec une demi-heure de retard. Commandez sans moi, je prendrai juste un dessert. Bises, Léa' },
          b('Read Léa’s message. What should her friends do?', 'Lisez le message de Léa. Que doivent faire ses amis ?'),
          [b('Order without her.', 'Commander sans elle.'), b('Wait for her before ordering.', 'L’attendre avant de commander.'), b('Go to another restaurant.', 'Aller dans un autre restaurant.'), b('Pick her up at the bus stop.', 'Venir la chercher à l’arrêt de bus.')],
          b('« Commandez sans moi » is an instruction: order without me.', '« Commandez sans moi » : Léa demande à ses amis de commander sans l’attendre.')),
        read('a2-gr2', { title: b('Notice to tenants', 'Avis aux locataires'), look: 'notice', text: 'AVIS AUX LOCATAIRES\n\nL’eau sera coupée le mardi 5 mars, de 9 h à 14 h, pour des travaux dans l’immeuble.\nPensez à faire des réserves d’eau.\n\nLa gestion' },
          b('What does the notice ask tenants to do?', 'Que demande l’avis aux locataires ?'),
          [b('Keep some water aside before Tuesday', 'Garder de l’eau en réserve avant mardi'), b('Leave the building on Tuesday', 'Quitter l’immeuble mardi'), b('Pay for the work', 'Payer les travaux'), b('Call the management before 9 a.m.', 'Appeler la gestion avant 9 h')],
          b('« L’eau sera coupée » = there will be no water; « faire des réserves » = keep some aside.', '« L’eau sera coupée » : pas d’eau ; « faire des réserves » : en garder à l’avance.')),
      ],
      listening: [
        listen('a2-gl1', 'f', 'Bonjour madame Dupuis, c’est le cabinet du docteur Morel. Votre rendez-vous de mercredi est annulé. Pouvez-vous nous rappeler pour choisir une autre date ? Merci.',
          b('Listen to the voicemail. Why is the doctor’s office calling?', 'Écoutez le message. Pourquoi le cabinet médical appelle-t-il ?'),
          [b('Her Wednesday appointment is cancelled; she must call back.', 'Son rendez-vous de mercredi est annulé ; elle doit rappeler.'), b('Her appointment is moved to Wednesday.', 'Son rendez-vous est déplacé à mercredi.'), b('The doctor is waiting for her now.', 'Le docteur l’attend maintenant.'), b('Her test results are ready.', 'Ses résultats d’analyse sont prêts.')],
          b('« annulé » = cancelled; « rappeler » = to call back.', '« annulé » : le rendez-vous n’aura pas lieu ; « rappeler » : téléphoner à nouveau.')),
        listen('a2-gl2', 'm', 'Votre attention, s’il vous plaît. En raison de travaux, le métro ne s’arrêtera pas à la station Lionel-Groulx ce week-end. Des autobus feront le trajet entre les stations Atwater et Charlevoix.',
          b('Listen. What happens this weekend?', 'Écoutez. Que se passe-t-il ce week-end ?'),
          [b('The metro will not stop at Lionel-Groulx; buses will run instead.', 'Le métro ne s’arrêtera pas à Lionel-Groulx ; des autobus le remplaceront.'), b('The metro will be free.', 'Le métro sera gratuit.'), b('Atwater station is closed all week.', 'La station Atwater est fermée toute la semaine.'), b('The buses are cancelled.', 'Les autobus sont annulés.')],
          b('« ne s’arrêtera pas » = will not stop; « des autobus feront le trajet » = buses will do the trip.', '« ne s’arrêtera pas à la station » ; « des autobus feront le trajet » à la place.')),
      ],
    },
  },

  // ───────── 2e étage · B1 ─────────
  {
    ...TOWER_FLOORS[2],
    time: 40,
    rate: 1,
    gate: 'listening',
    slots: {
      play: [],
      grammar: [
        gap('b1-g1', 'grammar', 'Quand je suis arrivé au bureau, mon collègue ___ déjà au téléphone.', ['était', 'a été', 'est', 'sera'],
          b('An action already in progress in the past (the background) takes the imparfait.', 'Une action déjà en cours dans le passé (le décor) se met à l’imparfait.')),
        gap('b1-g2', 'grammar', 'Si j’avais plus de temps, j’___ le piano.', ['apprendrais', 'apprendrai', 'apprends', 'aurais appris'],
          b('si + imparfait → conditionnel présent: j’apprendrais.', 'si + imparfait → conditionnel présent : j’apprendrais.')),
        gap('b1-g3', 'grammar', 'C’est le collègue ___ je t’ai parlé hier.', ['dont', 'que', 'qui', 'où'],
          b('parler de quelqu’un → dont.', 'parler de quelqu’un → dont.')),
        gap('b1-g4', 'grammar', 'Je travaille dans cette entreprise ___ trois ans.', ['depuis', 'pendant', 'il y a', 'dans'],
          b('depuis + present: something that started in the past and is still going on.', 'depuis + présent : une situation qui a commencé et qui continue.')),
      ],
      listening: [
        listen('b1-l1', 'f', 'Désolée, je ne pourrai pas venir à la réunion de jeudi. Est-ce qu’on pourrait la déplacer à vendredi matin ? Sinon, envoyez-moi le compte rendu, s’il vous plaît.',
          b('Listen. What does the speaker want?', 'Écoutez. Que veut la personne ?'),
          [b('Move the meeting to Friday morning, or receive the minutes.', 'Déplacer la réunion à vendredi matin, ou recevoir le compte rendu.'), b('Cancel Thursday’s meeting for everyone.', 'Annuler la réunion de jeudi pour tout le monde.'), b('Lead the meeting on Friday.', 'Animer la réunion vendredi.'), b('Arrive late on Thursday.', 'Arriver en retard jeudi.')],
          b('« Est-ce qu’on pourrait la déplacer » = could we move it; « sinon » = otherwise.', '« Est-ce qu’on pourrait la déplacer » : une demande polie ; « sinon » introduit l’autre solution.')),
        listen('b1-l2', 'm', 'Bonjour à tous. Petit rappel : à partir de lundi, la cafétéria ouvrira à onze heures trente au lieu de midi, et elle acceptera enfin les paiements par carte.',
          b('Listen. What will change from Monday?', 'Écoutez. Qu’est-ce qui change à partir de lundi ?'),
          [b('The cafeteria opens earlier and accepts cards.', 'La cafétéria ouvre plus tôt et accepte les cartes.'), b('The cafeteria closes at noon.', 'La cafétéria ferme à midi.'), b('Only cash will be accepted.', 'Seul l’argent liquide sera accepté.'), b('The cafeteria is closed on Mondays.', 'La cafétéria est fermée le lundi.')],
          b('« à onze heures trente au lieu de midi » = at 11:30 instead of noon; « enfin » = at last.', '« à onze heures trente au lieu de midi » : plus tôt ; « enfin » : c’était attendu.')),
        listen('b1-l3', 'f2', 'Je suis vraiment déçue. J’ai travaillé sur ce projet pendant six mois, et finalement, c’est quelqu’un d’autre qui va le présenter au client.',
          b('Listen. How does she feel, and why?', 'Écoutez. Que ressent-elle, et pourquoi ?'),
          [b('Disappointed: someone else will present her project.', 'Déçue : quelqu’un d’autre présentera son projet.'), b('Happy: her project is finished.', 'Contente : son projet est terminé.'), b('Angry with the client.', 'En colère contre le client.'), b('Worried about presenting to the client.', 'Inquiète de présenter au client.')],
          b('« déçue » = disappointed; « c’est quelqu’un d’autre qui va le présenter » = someone else will present it.', '« déçue » ; « c’est quelqu’un d’autre qui va le présenter ».')),
      ],
      vocabulary: [
        ask('b1-v1', 'vocabulary', b('Which verb means “to leave your job by your own choice”?', 'Quel verbe signifie « quitter son emploi de sa propre initiative » ?'), ['démissionner', 'licencier', 'embaucher', 'postuler'],
          b('licencier = to dismiss (the employer decides), embaucher = to hire, postuler = to apply.', 'licencier : c’est l’employeur qui décide ; embaucher : engager ; postuler : poser sa candidature.')),
        ask('b1-v2', 'vocabulary', b('Which word means the money you earn each month for your work?', 'Quel mot désigne l’argent que l’on gagne chaque mois en travaillant ?'), ['le salaire', 'la facture', 'le loyer', 'la monnaie'],
          b('le salaire = salary; la facture = the bill; le loyer = the rent; la monnaie = change (coins).', 'la facture : ce que l’on doit payer ; le loyer : le prix du logement ; la monnaie : les pièces.')),
        gap('b1-v3', 'vocabulary', 'Cette semaine, j’ai trop de travail : je suis complètement ___.', ['débordé', 'détendu', 'disponible', 'en congé'],
          b('débordé = swamped, overwhelmed with work.', 'débordé : qui a trop de travail.')),
        ask('b1-v4', 'vocabulary', b('« Avoir du pain sur la planche »: what does it mean?', '« Avoir du pain sur la planche » : qu’est-ce que cela veut dire ?'),
          [b('To have a lot of work to do', 'Avoir beaucoup de travail à faire'), b('To be hungry', 'Avoir faim'), b('To work in a bakery', 'Travailler dans une boulangerie'), b('To have no money', 'Ne pas avoir d’argent')],
          b('A very common expression: lots of work ahead.', 'Une expression très courante : beaucoup de travail en perspective.')),
      ],
      reading: [
        read('b1-r1', { title: b('Email', 'Courriel'), look: 'email', text: 'Objet : Travaux dans le stationnement\n\nBonjour à tous,\nDu 3 au 14 mars, le stationnement souterrain sera fermé pour travaux. Les employés qui viennent en voiture pourront se garer au stationnement de la gare, à cinq minutes à pied. Les frais seront remboursés sur présentation du reçu.\n\nLe service des ressources humaines' },
          b('What will happen to employees who come by car?', 'Que se passera-t-il pour les employés qui viennent en voiture ?'),
          [b('They will park at the station and get the cost back.', 'Ils se gareront à la gare et seront remboursés.'), b('They will work from home for two weeks.', 'Ils télétravailleront pendant deux semaines.'), b('They will pay for parking themselves.', 'Ils paieront le stationnement eux-mêmes.'), b('They can still use the underground car park.', 'Ils pourront encore utiliser le stationnement souterrain.')],
          b('« Les frais seront remboursés sur présentation du reçu » = the cost is paid back if you show the receipt.', '« Les frais seront remboursés sur présentation du reçu » : il suffit de montrer le reçu.')),
        read('b1-r2', { title: b('Job offer', 'Offre d’emploi'), look: 'ad', text: 'CAFÉ LE PARVIS RECRUTE\nServeur ou serveuse à temps partiel (20 h par semaine), le soir et la fin de semaine.\nExpérience souhaitée, mais pas obligatoire.\nBilinguisme français-anglais exigé.\n\nPrésentez-vous avec votre CV du mardi au jeudi, entre 14 h et 16 h.' },
          b('Which candidate fits this offer best?', 'Quelle personne correspond le mieux à cette offre ?'),
          [b('A bilingual student with no experience, free in the evenings', 'Une étudiante bilingue sans expérience, libre le soir'), b('An experienced waiter who only speaks French', 'Un serveur expérimenté qui parle seulement français'), b('Someone looking for full-time day work', 'Une personne qui cherche un temps plein de jour'), b('Someone free only on weekday mornings', 'Une personne libre seulement en semaine le matin')],
          b('Experience is « souhaitée » (wanted) but not required; bilingualism is « exigé » (required).', 'L’expérience est « souhaitée » mais pas obligatoire ; le bilinguisme est « exigé ».')),
        read('b1-r3', { title: b('Article', 'Article'), look: 'article', text: 'De plus en plus d’entreprises proposent la semaine de quatre jours. Les salariés travaillent le même nombre d’heures, mais sur quatre jours au lieu de cinq. Selon les premières études, ils seraient moins stressés et plus productifs.' },
          b('According to the text, what is the four-day week?', 'D’après le texte, qu’est-ce que la semaine de quatre jours ?'),
          [b('The same hours, spread over four days', 'Le même nombre d’heures, sur quatre jours'), b('Fewer hours for the same pay', 'Moins d’heures pour le même salaire'), b('Four days at home and one at the office', 'Quatre jours à la maison et un au bureau'), b('A week off every month', 'Une semaine de congé par mois')],
          b('« le même nombre d’heures, mais sur quatre jours au lieu de cinq ». « seraient » = would be (not yet certain).', '« le même nombre d’heures, mais sur quatre jours au lieu de cinq ». « seraient » : une information encore prudente.')),
      ],
      twist: [
        mistake('b1-t1', ['Si', 'j’aurais', 'su,', 'je', 'serais', 'venu', 'plus', 'tôt.'], 1, 'Si j’avais su, je serais venu plus tôt.',
          b('After « si », never use the conditional: si + imparfait or plus-que-parfait.', 'Après « si », jamais de conditionnel : si + imparfait ou plus-que-parfait.')),
        mistake('b1-t2', ['Hier,', 'nous', 'avons', 'allés', 'au', 'cinéma.'], 2, 'Hier, nous sommes allés au cinéma.',
          b('aller takes être in the passé composé: nous sommes allés.', 'aller se conjugue avec être au passé composé : nous sommes allés.')),
        mistake('b1-t3', ['Elle', 'est', 'plus', 'meilleure', 'que', 'moi', 'en', 'maths.'], 2, 'Elle est meilleure que moi en maths.',
          b('meilleur is already a comparative: never « plus meilleur ».', 'meilleur est déjà un comparatif : jamais « plus meilleur ».')),
      ],
    },
    gates: {
      listening: [
        listen('b1-gl1', 'm', 'Bonjour, ici Karim Benali, de l’agence Habitat Plus. Je vous appelle au sujet de l’appartement de la rue Saint-Denis. Le propriétaire a accepté votre dossier, mais il demande un deuxième garant. Pourriez-vous me rappeler avant vendredi pour qu’on en parle ?',
          b('Listen to the voicemail. Why is Karim calling?', 'Écoutez le message. Pourquoi Karim appelle-t-il ?'),
          [b('The landlord wants one more guarantor.', 'Le propriétaire demande un garant supplémentaire.'), b('The apartment is no longer available.', 'L’appartement n’est plus disponible.'), b('The application was refused.', 'Le dossier a été refusé.'), b('The visit is moved to Friday.', 'La visite est déplacée à vendredi.')],
          b('« Le propriétaire a accepté votre dossier, mais il demande un deuxième garant. » Friday is only the deadline to call back.', '« … mais il demande un deuxième garant. » Vendredi, c’est seulement la date limite pour rappeler.')),
        listen('b1-gl2', 'f2', 'Bonjour, ici Nathalie, du service à la clientèle. Nous avons bien reçu votre plainte au sujet de votre dernière facture. Après vérification, vous avez raison : un montant a été facturé deux fois. Nous vous rembourserons la différence sur votre prochaine facture.',
          b('Listen. What will the company do?', 'Écoutez. Que va faire l’entreprise ?'),
          [b('Pay back the extra amount on the next bill.', 'Rembourser la différence sur la prochaine facture.'), b('Cancel the contract.', 'Annuler le contrat.'), b('Send a technician.', 'Envoyer un technicien.'), b('Ask for a second payment.', 'Demander un deuxième paiement.')],
          b('« facturé deux fois » = charged twice; « nous vous rembourserons » = we will pay you back.', '« facturé deux fois » ; « nous vous rembourserons la différence ».')),
      ],
      reading: [
        read('b1-gr1', { title: b('Classified ad', 'Petite annonce'), look: 'ad', text: 'COVOITURAGE\nJe cherche des personnes pour partager les trajets entre Laval et le centre-ville, du lundi au vendredi. Départ à 7 h 30, retour vers 17 h. Les frais d’essence seront partagés. Non-fumeurs uniquement. Écrivez-moi !\nSophie' },
          b('Who could answer Sophie’s ad?', 'Qui pourrait répondre à l’annonce de Sophie ?'),
          [b('A non-smoker who lives in Laval and works downtown from 8 a.m. to 5 p.m.', 'Une personne non-fumeuse qui habite à Laval et travaille au centre-ville de 8 h à 17 h.'), b('Someone who needs a ride on weekends.', 'Une personne qui a besoin d’un trajet le week-end.'), b('Someone who wants to travel for free.', 'Une personne qui veut voyager gratuitement.'), b('A smoker who starts work at 10 a.m.', 'Une personne qui fume et commence à 10 h.')],
          b('Weekdays only, fuel costs shared, non-smokers only.', 'En semaine seulement, frais d’essence partagés, non-fumeurs uniquement.')),
        read('b1-gr2', { title: b('Email', 'Courriel'), look: 'email', text: 'Objet : Votre commande n° 4521\n\nMadame,\nNous sommes désolés : l’article que vous avez commandé n’est plus disponible. Vous pouvez choisir un autre modèle au même prix, ou être remboursée sous cinq jours ouvrables.\n\nCordialement,\nLe service à la clientèle' },
          b('What can the customer do?', 'Que peut faire la cliente ?'),
          [b('Choose another model at the same price, or get her money back.', 'Choisir un autre modèle au même prix, ou être remboursée.'), b('Wait until the item is available again.', 'Attendre que l’article soit de nouveau disponible.'), b('Pay more for a better model.', 'Payer plus pour un meilleur modèle.'), b('Pick up the item in the store.', 'Aller chercher l’article en magasin.')],
          b('« n’est plus disponible » = no longer available; « ou être remboursée » = or get a refund.', '« n’est plus disponible » ; deux solutions : un autre modèle ou le remboursement.')),
      ],
    },
  },

  // ───────── 3e étage · B2 ─────────
  {
    ...TOWER_FLOORS[3],
    time: 45,
    rate: 1,
    gate: 'reading',
    slots: {
      play: [],
      grammar: [
        gap('b2-g1', 'grammar', 'Je vous envoie le dossier pour que vous ___ le lire avant la réunion.', ['puissiez', 'pouvez', 'pourrez', 'pourriez'],
          b('pour que is always followed by the subjunctive: que vous puissiez.', 'pour que est toujours suivi du subjonctif : que vous puissiez.')),
        gap('b2-g2', 'grammar', 'Bien qu’il ___ beaucoup travaillé, il n’a pas obtenu la promotion.', ['ait', 'a', 'avait', 'aura'],
          b('bien que + subjunctive; here the past subjunctive: qu’il ait travaillé.', 'bien que + subjonctif ; ici le subjonctif passé : qu’il ait travaillé.')),
        gap('b2-g3', 'grammar', 'Je ne pense pas que cette solution ___ la meilleure.', ['soit', 'est', 'sera', 'serait'],
          b('A negative opinion (je ne pense pas que) takes the subjunctive.', 'Une opinion à la forme négative (je ne pense pas que) entraîne le subjonctif.')),
        gap('b2-g4', 'grammar', 'Si tu m’avais prévenu, je ___ venu te chercher.', ['serais', 'aurais', 'étais', 'serai'],
          b('si + plus-que-parfait → conditionnel passé; venir takes être: je serais venu.', 'si + plus-que-parfait → conditionnel passé ; venir prend être : je serais venu.')),
      ],
      listening: [
        listen('b2-l1', 'f', 'Selon une étude publiée ce matin, près d’un salarié sur trois envisage de changer de métier dans les deux ans. Ce n’est pas tant le salaire qui les pousse à partir que le manque de reconnaissance.',
          b('Listen to the radio news. What mainly makes employees want to leave?', 'Écoutez la radio. Qu’est-ce qui pousse surtout les salariés à partir ?'),
          [b('A lack of recognition, more than salary.', 'Le manque de reconnaissance, plus que le salaire.'), b('Low salaries above all.', 'Surtout les bas salaires.'), b('Long commutes.', 'Les longs trajets.'), b('The fear of losing their job.', 'La peur de perdre leur emploi.')],
          b('« Ce n’est pas tant… que… » = it is not so much… as…', '« Ce n’est pas tant le salaire… que le manque de reconnaissance » : la vraie raison vient après « que ».')),
        listen('b2-l2', 'm', 'Certes, le nouveau tramway coûtera cher. Mais si l’on compare ce coût à celui des embouteillages, qui font perdre des heures chaque jour aux habitants, l’investissement paraît tout à fait raisonnable.',
          b('Listen. What is the speaker’s position on the tramway?', 'Écoutez. Quelle est la position de la personne sur le tramway ?'),
          [b('In favour: the cost is reasonable compared with traffic jams.', 'Pour : le coût est raisonnable comparé aux embouteillages.'), b('Against it: it is far too expensive.', 'Contre : il coûte beaucoup trop cher.'), b('Undecided: more studies are needed.', 'Indécise : il faut d’autres études.'), b('In favour, but only if it is free.', 'Pour, mais seulement s’il est gratuit.')],
          b('« Certes… Mais… » first concedes a point, then gives the real argument.', '« Certes… Mais… » : on concède d’abord, puis on donne le vrai argument.')),
        listen('b2-l3', 'f2', 'Le festival n’aura pas lieu cette année, non pas faute de public, mais parce que la ville a refusé de renouveler la subvention.',
          b('Listen. Why is the festival cancelled?', 'Écoutez. Pourquoi le festival est-il annulé ?'),
          [b('The city refused to renew its funding.', 'La ville a refusé de renouveler la subvention.'), b('There were not enough spectators.', 'Il n’y avait pas assez de public.'), b('The organisers were exhausted.', 'Les organisateurs étaient épuisés.'), b('The weather was bad.', 'Il a fait mauvais temps.')],
          b('« non pas faute de public, mais parce que… » rejects one reason and gives the real one.', '« non pas faute de public, mais parce que… » : on écarte une raison et on donne la vraie.')),
      ],
      vocabulary: [
        gap('b2-v1', 'vocabulary', 'Faute de budget, la mairie a dû ___ les travaux à l’année prochaine.', ['reporter', 'accélérer', 'achever', 'avancer'],
          b('reporter (à) = to postpone (to); faute de = for lack of.', 'reporter à : remettre à plus tard ; faute de : par manque de.')),
        gap('b2-v2', 'vocabulary', 'Il n’a ___ aucune de ses promesses : on ne peut plus lui faire confiance.', ['tenu', 'fait', 'donné', 'pris'],
          b('tenir une promesse = to keep a promise.', 'tenir une promesse : faire ce que l’on a promis.')),
        ask('b2-v3', 'vocabulary', b('Which word is a synonym of « néfaste »?', 'Quel mot est synonyme de « néfaste » ?'), ['nuisible', 'bénéfique', 'inutile', 'rapide'],
          b('néfaste = harmful, like nuisible. bénéfique is the opposite.', 'néfaste = nuisible, qui fait du tort. bénéfique est le contraire.')),
        gap('b2-v4', 'vocabulary', 'Le Parlement a ___ une nouvelle loi sur le logement.', ['adopté', 'adapté', 'opté', 'admis'],
          b('adopter une loi = to pass a law; adapter = to adjust. A classic pair of look-alike words.', 'adopter une loi : la voter ; adapter : ajuster. Deux paronymes faciles à confondre.')),
      ],
      reading: [
        read('b2-r1', { title: b('Letter to the editor', 'Courrier des lecteurs'), look: 'letter', text: 'Je lis partout que la voiture électrique va sauver la planète. J’aimerais en être convaincu. Encore faudrait-il que l’électricité soit produite proprement et que les batteries soient recyclées, ce qui est loin d’être le cas aujourd’hui.' },
          b('What does the reader think?', 'Qu’en pense le lecteur ?'),
          [b('He has doubts: it depends on clean electricity and recycled batteries.', 'Il doute : cela dépend d’une électricité propre et du recyclage des batteries.'), b('He is sure electric cars will save the planet.', 'Il est sûr que la voiture électrique sauvera la planète.'), b('He thinks batteries are already well recycled.', 'Il pense que les batteries sont déjà bien recyclées.'), b('He wants electric cars to be banned.', 'Il veut interdire la voiture électrique.')],
          b('« J’aimerais en être convaincu » and « encore faudrait-il que » express doubt and conditions.', '« J’aimerais en être convaincu » et « encore faudrait-il que » expriment le doute et des conditions.')),
        read('b2-r2', { title: b('Article', 'Article'), look: 'article', text: 'Si le nombre de cyclistes a doublé en cinq ans, les accidents, eux, n’ont pas augmenté. Pour les spécialistes, c’est la preuve que les nouvelles pistes cyclables protègent efficacement.' },
          b('What do the specialists conclude?', 'Que concluent les spécialistes ?'),
          [b('The new bike lanes protect cyclists well.', 'Les nouvelles pistes cyclables protègent bien les cyclistes.'), b('Cycling is becoming more dangerous.', 'Le vélo devient plus dangereux.'), b('There are fewer cyclists than before.', 'Il y a moins de cyclistes qu’avant.'), b('Bike lanes cause more accidents.', 'Les pistes cyclables causent plus d’accidents.')],
          b('Twice as many cyclists, but no more accidents: « c’est la preuve que… ».', 'Deux fois plus de cyclistes, mais pas plus d’accidents : « c’est la preuve que… ».')),
        read('b2-r3', { title: b('Film review', 'Critique de film'), look: 'page', text: 'Le décor est somptueux et les acteurs, impeccables. Dommage que le scénario, lui, s’essouffle dès la première heure.' },
          b('What does the critic think of the film?', 'Que pense la critique de ce film ?'),
          [b('Beautiful and well acted, but the story runs out of steam.', 'Beau et bien joué, mais l’histoire s’essouffle.'), b('Perfect in every way.', 'Parfait à tous points de vue.'), b('Badly acted, but with a strong story.', 'Mal joué, mais avec une histoire forte.'), b('Far too short.', 'Beaucoup trop court.')],
          b('« Dommage que… » = it’s a pity that…; « s’essouffler » = to run out of steam.', '« Dommage que… » exprime un regret ; « s’essouffler » : perdre son énergie.')),
      ],
      twist: [
        mistake('b2-t1', ['Il', 'faut', 'que', 'tu', 'viens', 'avec', 'nous', 'samedi.'], 4, 'Il faut que tu viennes avec nous samedi.',
          b('il faut que + subjunctive: que tu viennes.', 'il faut que + subjonctif : que tu viennes.')),
        mistake('b2-t2', ['Après', 'qu’il', 'soit', 'parti,', 'nous', 'avons', 'fermé', 'la', 'porte.'], 2, 'Après qu’il est parti, nous avons fermé la porte.',
          b('après que takes the indicative (the action really happened), unlike avant que.', 'après que se construit avec l’indicatif (l’action a eu lieu), contrairement à avant que.')),
        mistake('b2-t3', ['Ils', 'se', 'sont', 'téléphonés', 'hier', 'soir.'], 3, 'Ils se sont téléphoné hier soir.',
          b('téléphoner à quelqu’un: « se » is an indirect object, so the participle does not agree.', 'téléphoner à quelqu’un : « se » est complément indirect, donc pas d’accord du participe.')),
      ],
    },
    gates: {
      reading: [
        read('b2-gr1', { title: b('Opinion piece', 'Tribune'), look: 'article', text: 'Interdire les téléphones portables à l’école ? L’idée séduit, et on comprend pourquoi. Mais confisquer l’objet ne règle rien si l’on n’apprend pas aux élèves à s’en servir. Plutôt qu’une interdiction totale, mieux vaudrait des règles claires et une véritable éducation au numérique.' },
          b('What does the author propose?', 'Que propose l’auteur ?'),
          [b('Clear rules and teaching students to use phones well, instead of a total ban.', 'Des règles claires et une éducation au numérique plutôt qu’une interdiction totale.'), b('A total ban on phones at school.', 'Une interdiction totale des téléphones à l’école.'), b('Letting students use their phones freely.', 'Laisser les élèves utiliser librement leur téléphone.'), b('Taking phones away only during exams.', 'Confisquer les téléphones seulement pendant les examens.')],
          b('« Plutôt qu’une interdiction totale, mieux vaudrait… » = rather than a ban, it would be better to have…', '« Plutôt qu’une interdiction totale, mieux vaudrait… » : l’auteur propose une autre solution.')),
        read('b2-gr2', { title: b('Article', 'Article'), look: 'article', text: 'Longtemps présenté comme un privilège, le télétravail est devenu pour certains une contrainte : isolement, frontière floue entre travail et vie privée, disparition des échanges informels. Les entreprises qui s’en sortent le mieux sont celles qui l’encadrent, sans l’imposer ni l’interdire.' },
          b('According to the author, which companies do best?', 'Selon l’auteur, quelles entreprises s’en sortent le mieux ?'),
          [b('Those that organise remote work without imposing or banning it.', 'Celles qui encadrent le télétravail sans l’imposer ni l’interdire.'), b('Those that ban remote work.', 'Celles qui interdisent le télétravail.'), b('Those that impose remote work on everyone.', 'Celles qui imposent le télétravail à tous.'), b('Those that give employees no rules at all.', 'Celles qui ne donnent aucune règle.')],
          b('« encadrer » = to give a framework; « sans l’imposer ni l’interdire » = neither imposing nor banning it.', '« encadrer » : donner un cadre ; « sans l’imposer ni l’interdire ».')),
      ],
      listening: [
        listen('b2-gl1', 'f', 'Les habitants du quartier ne s’opposent pas au projet de piste cyclable en soi. Ce qu’ils contestent, c’est la suppression de cent places de stationnement sans aucune solution de remplacement.',
          b('Listen. What exactly do the residents object to?', 'Écoutez. À quoi les habitants s’opposent-ils exactement ?'),
          [b('Losing 100 parking spaces with no alternative.', 'La suppression de cent places de stationnement sans solution de remplacement.'), b('The bike lane project itself.', 'Le projet de piste cyclable lui-même.'), b('The cost of the bike lane.', 'Le coût de la piste cyclable.'), b('Building a new car park.', 'La construction d’un nouveau stationnement.')],
          b('« ne s’opposent pas… en soi. Ce qu’ils contestent, c’est… » separates what they accept from what they reject.', '« ne s’opposent pas… en soi. Ce qu’ils contestent, c’est… » : on distingue ce qu’ils acceptent de ce qu’ils refusent.')),
        listen('b2-gl2', 'm', 'Contrairement à ce que l’on entend souvent, les jeunes lisent toujours. Ils lisent simplement autrement : moins de romans en papier, davantage de bandes dessinées et de textes sur écran.',
          b('Listen. What does the speaker say about young people?', 'Écoutez. Que dit la personne à propos des jeunes ?'),
          [b('They still read, but differently.', 'Ils lisent toujours, mais autrement.'), b('They no longer read at all.', 'Ils ne lisent plus du tout.'), b('They only read novels.', 'Ils ne lisent que des romans.'), b('They read less than ever on screens.', 'Ils lisent moins que jamais sur écran.')],
          b('« Contrairement à ce que l’on entend » announces that a common idea is wrong; « autrement » = differently.', '« Contrairement à ce que l’on entend » : une idée reçue est fausse ; « autrement » : d’une autre façon.')),
      ],
    },
  },

  // ───────── 4e étage · C1 ─────────
  {
    ...TOWER_FLOORS[4],
    time: 50,
    rate: 1,
    gate: 'listening',
    slots: {
      play: [],
      grammar: [
        gap('c1-g1', 'grammar', 'Quoi que vous ___, ne signez rien sans avoir lu le contrat.', ['fassiez', 'faites', 'ferez', 'feriez'],
          b('quoi que (= whatever) is followed by the subjunctive: quoi que vous fassiez.', 'quoi que (= quelle que soit la chose que) est suivi du subjonctif : quoi que vous fassiez.')),
        gap('c1-g2', 'grammar', 'Je partirai demain, à moins qu’il ne ___ trop tard.', ['soit', 'est', 'sera', 'serait'],
          b('à moins que + subjunctive, often with an expletive ne: à moins qu’il ne soit.', 'à moins que + subjonctif, souvent avec un ne explétif : à moins qu’il ne soit.')),
        gap('c1-g3', 'grammar', 'Elle m’a dit qu’elle ___ le lendemain.', ['viendrait', 'viendra', 'vienne', 'viendrais'],
          b('Reported speech in the past: the future becomes the conditional (future in the past).', 'Discours rapporté au passé : le futur devient conditionnel (futur dans le passé).'), CHOOSE_FORM),
        gap('c1-g4', 'grammar', 'Les lettres que je vous ai ___ hier sont-elles arrivées ?', ['envoyées', 'envoyé', 'envoyés', 'envoyer'],
          b('With avoir, the participle agrees with a direct object placed before it: que = les lettres (feminine plural).', 'Avec avoir, le participe s’accorde avec le complément direct placé avant : que = les lettres (féminin pluriel).'), CHOOSE_FORM),
      ],
      listening: [
        listen('c1-l1', 'f', 'On aurait tort de croire que le télétravail a réglé la question de l’équilibre entre vie pro et vie perso. Pour beaucoup, il a surtout brouillé la frontière : on répond à ses courriels à vingt-deux heures depuis son canapé.',
          b('Listen. What is the speaker’s point?', 'Écoutez. Quel est le propos de la personne ?'),
          [b('Remote work has blurred the line between work and private life.', 'Le télétravail a brouillé la frontière entre travail et vie privée.'), b('Remote work has solved the work-life balance problem.', 'Le télétravail a réglé la question de l’équilibre.'), b('People should stop answering emails at the office.', 'Il faut arrêter de répondre aux courriels au bureau.'), b('Most people now work fewer hours.', 'La plupart des gens travaillent moins.')],
          b('« On aurait tort de croire que… » rejects the idea; « brouiller la frontière » = to blur the line.', '« On aurait tort de croire que… » rejette l’idée ; « brouiller la frontière » : rendre la limite floue.')),
        listen('c1-l2', 'f2', 'Je ne dis pas que la réforme est parfaite, loin de là. Mais la rejeter en bloc, sans même proposer d’alternative, me semble pour le moins irresponsable.',
          b('Listen. What does the speaker criticise?', 'Écoutez. Que critique la personne ?'),
          [b('Rejecting the reform entirely without proposing an alternative.', 'Le rejet en bloc de la réforme, sans alternative.'), b('The reform itself, which is badly written.', 'La réforme elle-même, mal écrite.'), b('The lack of debate in parliament.', 'Le manque de débat au parlement.'), b('The people who support the reform.', 'Les personnes qui soutiennent la réforme.')],
          b('« en bloc » = entirely; « pour le moins » = to say the least.', '« en bloc » : entièrement ; « pour le moins » : c’est le moins qu’on puisse dire.')),
        listen('c1-l3', 'm', 'Ce que je reproche à ce rapport, ce n’est pas tant ses conclusions que sa méthode : interroger deux cents personnes dans une seule ville ne permet guère de généraliser.',
          b('Listen. What is the speaker’s criticism?', 'Écoutez. Que reproche la personne au rapport ?'),
          [b('The method: the sample is too small to generalise.', 'La méthode : l’échantillon est trop limité pour généraliser.'), b('The conclusions are false.', 'Les conclusions sont fausses.'), b('The report is far too long.', 'Le rapport est beaucoup trop long.'), b('Too many people were interviewed.', 'Trop de personnes ont été interrogées.')],
          b('« ce n’est pas tant… que… » puts the stress on the method; « ne… guère » = hardly.', '« ce n’est pas tant… que… » met l’accent sur la méthode ; « ne… guère » : presque pas.')),
      ],
      vocabulary: [
        gap('c1-v1', 'vocabulary', 'Les résultats sont encourageants ; ___, il serait prématuré de crier victoire.', ['néanmoins', 'par conséquent', 'd’ailleurs', 'autrement dit'],
          b('néanmoins = nevertheless (contrast). par conséquent = therefore, d’ailleurs = besides, autrement dit = in other words.', 'néanmoins marque l’opposition. par conséquent : la conséquence ; d’ailleurs : un ajout ; autrement dit : une reformulation.')),
        ask('c1-v2', 'vocabulary', b('« Un discours truffé de lieux communs »: what does it mean?', '« Un discours truffé de lieux communs » : qu’est-ce que cela signifie ?'),
          [b('A speech full of clichés', 'Un discours plein de banalités'), b('A speech full of figures', 'Un discours plein de chiffres'), b('A very short speech', 'Un discours très court'), b('A speech full of jokes', 'Un discours plein de plaisanteries')],
          b('truffé de = packed with; un lieu commun = a cliché.', 'truffé de : rempli de ; un lieu commun : une idée banale.')),
        gap('c1-v3', 'vocabulary', 'Le ministre a ___ les critiques d’un revers de main.', ['balayé', 'essuyé', 'soulevé', 'porté'],
          b('balayer d’un revers de main = to brush aside. essuyer des critiques = to suffer criticism.', 'balayer d’un revers de main : écarter sans examiner. essuyer des critiques : les subir.')),
        ask('c1-v4', 'vocabulary', b('Which connector expresses a concession (“even if”)?', 'Quel connecteur exprime une concession ?'), ['quand bien même', 'dès lors que', 'afin que', 'de sorte que'],
          b('quand bien même = even if. dès lors que = since; afin que = so that (goal); de sorte que = so that (result).', 'quand bien même = même si. dès lors que : la cause ; afin que : le but ; de sorte que : la conséquence.')),
      ],
      reading: [
        read('c1-r1', { title: b('Editorial', 'Éditorial'), look: 'article', text: 'Que la mairie inaugure en grande pompe une « rue verte » de deux cents mètres, soit. On attend désormais qu’elle s’attaque au reste de la ville, où l’on cherche encore les arbres promis lors de la dernière campagne.' },
          b('What is the author’s view?', 'Quel est le point de vue de l’auteur ?'),
          [b('The project is small compared with promises still not kept.', 'Le projet est modeste au regard des promesses encore non tenues.'), b('The green street is an excellent model, and enough for now.', 'La rue verte est un excellent modèle, cela suffit pour l’instant.'), b('The city has planted all the promised trees.', 'La ville a planté tous les arbres promis.'), b('The author is against planting trees.', 'L’auteur est contre la plantation d’arbres.')],
          b('« soit » = fine (a reluctant concession); « en grande pompe » = with great ceremony; « on cherche encore les arbres promis » = the promise was not kept.', '« soit » : concession réticente ; « en grande pompe » : avec beaucoup de cérémonie ; « on cherche encore les arbres promis » : la promesse n’est pas tenue.')),
        read('c1-r2', { title: b('Column', 'Chronique'), look: 'article', text: 'Les réseaux sociaux n’ont pas inventé la désinformation ; ils lui ont simplement offert une vitesse de propagation sans précédent.' },
          b('What is the author’s point?', 'Quelle est l’idée de l’auteur ?'),
          [b('Social media didn’t create disinformation, but made it spread much faster.', 'Les réseaux sociaux n’ont pas créé la désinformation, mais l’ont rendue beaucoup plus rapide.'), b('Social media invented disinformation.', 'Les réseaux sociaux ont inventé la désinformation.'), b('Disinformation is rarer today.', 'La désinformation est plus rare aujourd’hui.'), b('Social media slows false news down.', 'Les réseaux sociaux ralentissent les fausses nouvelles.')],
          b('« n’ont pas inventé…; ils lui ont simplement offert… » = not the cause, but an accelerator.', '« n’ont pas inventé… ; ils lui ont simplement offert… » : pas la cause, mais un accélérateur.')),
        read('c1-r3', { title: b('Letter', 'Lettre'), look: 'letter', text: 'Madame la Directrice,\n\nSans remettre en cause la qualité de l’enseignement, je me permets de vous faire part de mon inquiétude quant à la taille des classes, qui ne cesse d’augmenter.' },
          b('What is the purpose of this letter?', 'Quel est le but de cette lettre ?'),
          [b('To express concern about class sizes, which keep growing.', 'Exprimer une inquiétude sur la taille des classes, qui augmente.'), b('To complain about the quality of teaching.', 'Se plaindre de la qualité de l’enseignement.'), b('To thank the director.', 'Remercier la directrice.'), b('To ask for a meeting with a teacher.', 'Demander un rendez-vous avec un enseignant.')],
          b('« Sans remettre en cause » = without questioning; « faire part de » = to share; « quant à » = regarding.', '« Sans remettre en cause » : sans critiquer ; « faire part de » : informer ; « quant à » : au sujet de.')),
      ],
      twist: [
        register('c1-t1', b('Which sentence fits a formal email to a director?', 'Quelle phrase convient à un courriel formel adressé à une directrice ?'),
          ['Je vous saurais gré de bien vouloir me communiquer votre décision.', 'Tu peux me dire ce que t’as décidé ?', 'Dites-moi vite ce que vous avez décidé, merci.', 'Faites-moi signe pour la décision, OK ?'],
          b('« Je vous saurais gré de… » is a formal, polite formula. The others are familiar or too direct.', '« Je vous saurais gré de… » est une formule soutenue et polie. Les autres sont familières ou trop directes.')),
        register('c1-t2', b('Which sentence is the most familiar (very casual speech)?', 'Quelle phrase est la plus familière ?'),
          ['T’inquiète, j’gère.', 'Ne vous inquiétez pas, je m’en occupe.', 'Soyez sans crainte, je prends la chose en main.', 'Ne t’inquiète pas, je m’en occupe.'],
          b('« T’inquiète » (no ne, no pas) and « j’gère » are typical of casual speech among friends.', '« T’inquiète » (sans ne ni pas) et « j’gère » sont typiques de l’oral familier entre amis.')),
        register('c1-t3', b('In a meeting, you want to disagree politely. Which sentence fits best?', 'En réunion, vous voulez exprimer un désaccord poliment. Quelle phrase convient le mieux ?'),
          ['Je comprends votre point de vue, mais je me permets de nuancer.', 'Vous avez tort, c’est évident.', 'N’importe quoi !', 'Bof, je suis pas trop d’accord.'],
          b('Acknowledge the other view, then « je me permets de nuancer »: polite and professional.', 'On reconnaît l’autre point de vue, puis « je me permets de nuancer » : poli et professionnel.')),
      ],
    },
    gates: {
      listening: [
        listen('c1-gl1', 'f', 'Évidemment, réunir toute l’équipe un vendredi à dix-huit heures pour annoncer une bonne nouvelle, c’était l’idée du siècle. La moitié des gens étaient déjà partis, et les autres n’arrêtaient pas de regarder leur montre.',
          b('Listen. What is the speaker’s attitude?', 'Écoutez. Quelle est l’attitude de la personne ?'),
          [b('Ironic: the time chosen for the meeting was a bad idea.', 'Ironique : l’horaire de la réunion était une mauvaise idée.'), b('Enthusiastic about the good news.', 'Enthousiaste à propos de la bonne nouvelle.'), b('Neutral: just describing the meeting.', 'Neutre : elle décrit simplement la réunion.'), b('Angry with the colleagues who left early.', 'En colère contre les collègues partis tôt.')],
          b('« l’idée du siècle », after « évidemment », means the opposite; the details (half the team gone) prove it.', '« l’idée du siècle », après « évidemment », veut dire le contraire ; les détails le prouvent.')),
        listen('c1-gl2', 'f2', 'On nous promettait une révolution. Force est de constater que, trois ans plus tard, rien n’a véritablement changé, si ce n’est le nom du programme.',
          b('Listen. What does the speaker conclude?', 'Écoutez. Que conclut la personne ?'),
          [b('Nothing really changed, except the programme’s name.', 'Rien n’a vraiment changé, sauf le nom du programme.'), b('A real revolution happened.', 'Une vraie révolution a eu lieu.'), b('The programme was cancelled.', 'Le programme a été annulé.'), b('Everything changed, including the name.', 'Tout a changé, y compris le nom.')],
          b('« Force est de constater » = one has to admit; « si ce n’est » = except.', '« Force est de constater » : on doit reconnaître ; « si ce n’est » : sauf.')),
      ],
      reading: [
        read('c1-gr1', { title: b('Column', 'Chronique'), look: 'article', text: 'Le nouveau règlement, nous assure-t-on, simplifiera la vie des usagers. Il compte quarante-deux pages.' },
          b('What does the author suggest?', 'Que suggère l’auteur ?'),
          [b('That the “simplification” is doubtful, given how long the rules are.', 'Que la simplification est douteuse, vu la longueur du règlement.'), b('That the rules are short and clear.', 'Que le règlement est court et clair.'), b('That users asked for more rules.', 'Que les usagers voulaient plus de règles.'), b('That the rules will be translated.', 'Que le règlement sera traduit.')],
          b('« nous assure-t-on » keeps a distance; the bare fact « quarante-deux pages » contradicts « simplifiera ».', '« nous assure-t-on » marque la distance ; le simple fait « quarante-deux pages » contredit « simplifiera ».')),
        read('c1-gr2', { title: b('Literary review', 'Critique littéraire'), look: 'page', text: 'Il serait réducteur d’attribuer le succès du roman à la seule campagne publicitaire : encore fallait-il que le livre trouve un écho chez ses lecteurs.' },
          b('What does the author say about the novel’s success?', 'Que dit l’auteur du succès du roman ?'),
          [b('Advertising alone doesn’t explain it: the book also had to speak to readers.', 'La publicité ne suffit pas à l’expliquer : le livre devait aussi toucher les lecteurs.'), b('It is due only to advertising.', 'Il est dû uniquement à la publicité.'), b('Readers did not like the book.', 'Les lecteurs n’ont pas aimé le livre.'), b('The author refused any advertising.', 'L’auteur a refusé toute publicité.')],
          b('« réducteur » = oversimplifying; « encore fallait-il que… » = it was still necessary that…', '« réducteur » : qui simplifie trop ; « encore fallait-il que… » : une condition supplémentaire.')),
      ],
    },
  },

  // ───────── 5e étage · C2 ─────────
  {
    ...TOWER_FLOORS[5],
    time: 60,
    rate: 1,
    gate: 'reading',
    slots: {
      play: [],
      grammar: [
        gap('c2-g1', 'grammar', '___-il été prévenu à temps, il ne serait point venu.', ['Eût', 'Fût', 'Était', 'Avait'],
          b('Literary style: « Eût-il été prévenu » = « S’il avait été prévenu » (subjonctif plus-que-parfait with inversion).', 'Style littéraire : « Eût-il été prévenu » = « S’il avait été prévenu » (subjonctif plus-que-parfait avec inversion).')),
        gap('c2-g2', 'grammar', 'Il eût fallu qu’il ___ plus tôt.', ['partît', 'partit', 'partirait', 'partait'],
          b('Classic literary style: after a past tense, the imperfect subjunctive: qu’il partît (with a circumflex). partit, without it, is the passé simple.', 'Style littéraire classique : après un temps du passé, subjonctif imparfait : qu’il partît (avec l’accent circonflexe). partit, sans accent, est le passé simple.'),
          b('Choose the form a classic literary text would use.', 'Choisissez la forme qu’emploierait un texte littéraire classique.')),
        gap('c2-g3', 'grammar', 'Ils ___ la ville à l’aube et ne revinrent jamais.', ['quittèrent', 'quittirent', 'quittâmes', 'quittassent'],
          b('Passé simple of -er verbs with ils: -èrent (ils quittèrent), like « revinrent ».', 'Passé simple des verbes en -er avec ils : -èrent (ils quittèrent), comme « revinrent ».'), CHOOSE_FORM),
        gap('c2-g4', 'grammar', 'Pour peu qu’on lui ___ la parole, il ne s’arrête plus.', ['donne', 'donnera', 'donnait', 'donnerait'],
          b('pour peu que (= if only, as soon as) is followed by the subjunctive.', 'pour peu que (= il suffit que) est suivi du subjonctif.'), CHOOSE_FORM),
      ],
      listening: [
        listen('c2-l1', 'm', 'Bon, ben, j’te dis pas la galère : le train était blindé, j’ai dû rester debout tout le trajet, et en plus, y avait pas de clim.',
          b('Listen. What happened to the speaker?', 'Écoutez. Que s’est-il passé ?'),
          [b('The train was packed and hot; he stood the whole way.', 'Le train était bondé, sans climatisation ; il a voyagé debout.'), b('The train was cancelled.', 'Le train a été annulé.'), b('He missed the train.', 'Il a raté son train.'), b('The trip was quick and comfortable.', 'Le trajet était rapide et confortable.')],
          b('Familiar speech: « la galère » = an ordeal; « blindé » = packed; « y avait pas de clim » = il n’y avait pas de climatisation.', 'Registre familier : « la galère » = une épreuve ; « blindé » = bondé ; « y avait pas de clim » = il n’y avait pas de climatisation.')),
        listen('c2-l2', 'm2', 'Il a beau multiplier les déclarations d’intention, on attend toujours le premier dollar du fonds promis.',
          b('Listen. What does the speaker mean?', 'Écoutez. Que veut dire la personne ?'),
          [b('Despite all his statements, none of the promised money has arrived.', 'Malgré toutes ses déclarations, l’argent promis n’est jamais arrivé.'), b('He has paid the whole fund.', 'Il a versé tout le fonds.'), b('He has made no statement.', 'Il n’a fait aucune déclaration.'), b('The fund is bigger than planned.', 'Le fonds est plus important que prévu.')],
          b('« avoir beau + infinitive » = however much one…; « on attend toujours » = we’re still waiting.', '« avoir beau + infinitif » : malgré les efforts ; « on attend toujours » : rien n’est arrivé.')),
        listen('c2-l3', 'f', 'Franchement, ce resto, c’était pas donné, mais alors la bouffe, une tuerie !',
          b('Listen. What does she think of the restaurant?', 'Écoutez. Que pense-t-elle du restaurant ?'),
          [b('Expensive, but the food was excellent.', 'Cher, mais la nourriture était excellente.'), b('Cheap and bad.', 'Pas cher et mauvais.'), b('Cheap but delicious.', 'Pas cher mais délicieux.'), b('Expensive and disappointing.', 'Cher et décevant.')],
          b('« c’était pas donné » = it wasn’t cheap; « la bouffe » = food (familiar); « une tuerie » = amazing.', '« c’était pas donné » : c’était cher ; « la bouffe » : la nourriture (familier) ; « une tuerie » : excellent.')),
      ],
      vocabulary: [
        ask('c2-v1', 'vocabulary', b('« C’est l’hôpital qui se moque de la charité. » What does it mean?', '« C’est l’hôpital qui se moque de la charité. » Que signifie cette expression ?'),
          [b('Criticising someone for a fault you have yourself.', 'Reprocher à quelqu’un un défaut qu’on a soi-même.'), b('Helping people who do not need it.', 'Aider des gens qui n’en ont pas besoin.'), b('Being ungrateful to someone who helped you.', 'Être ingrat envers quelqu’un qui vous a aidé.'), b('Making fun of sick people.', 'Se moquer des malades.')],
          b('It is the French “pot calling the kettle black”.', 'On l’emploie quand quelqu’un critique chez les autres un défaut qu’il a lui-même.')),
        ask('c2-v2', 'vocabulary', b('« Ménager la chèvre et le chou »: what does it mean?', '« Ménager la chèvre et le chou » : qu’est-ce que cela signifie ?'),
          [b('To try to please both sides', 'Chercher à satisfaire les deux camps'), b('To raise animals and grow vegetables', 'Élever des animaux et cultiver des légumes'), b('To waste one’s time', 'Perdre son temps'), b('To speak frankly', 'Parler franchement')],
          b('To avoid offending either side, at the risk of not deciding.', 'Éviter de froisser l’un ou l’autre, quitte à ne pas trancher.')),
        ask('c2-v3', 'vocabulary', b('« Un pis-aller »: what is it?', '« Un pis-aller » : qu’est-ce que c’est ?'),
          [b('A solution taken for lack of anything better', 'Une solution adoptée faute de mieux'), b('The worst possible outcome', 'La pire issue possible'), b('A short absence', 'Une courte absence'), b('A shortcut', 'Un raccourci')],
          b('un pis-aller = a last resort, a second-best choice.', 'un pis-aller : ce que l’on accepte faute de mieux.')),
        ask('c2-v4', 'vocabulary', b('Which word means “lasting only a short time”?', 'Quel mot signifie « qui dure peu de temps » ?'), ['éphémère', 'pérenne', 'séculaire', 'immuable'],
          b('éphémère = short-lived. pérenne = lasting; séculaire = centuries old; immuable = unchanging.', 'éphémère : de courte durée. pérenne : durable ; séculaire : très ancien ; immuable : qui ne change pas.')),
      ],
      reading: [
        read('c2-r1', { title: b('Novel (extract)', 'Roman (extrait)'), look: 'page', text: 'Il pleuvait sur la ville depuis trois jours. Elle ouvrit la fenêtre, respira l’odeur des pavés mouillés et sut, sans qu’on eût besoin de le lui dire, qu’il ne reviendrait pas.' },
          b('What does she understand?', 'Que comprend-elle ?'),
          [b('That he will not come back.', 'Qu’il ne reviendra pas.'), b('That the rain will stop.', 'Que la pluie va s’arrêter.'), b('That someone told her he was coming back.', 'Qu’on lui a annoncé son retour.'), b('That she must leave the city.', 'Qu’elle doit quitter la ville.')],
          b('Literary tenses: ouvrit, respira, sut (passé simple) and eût (subjonctif imparfait). « sans qu’on eût besoin de le lui dire » = without anyone needing to tell her.', 'Temps littéraires : ouvrit, respira, sut (passé simple) et eût (subjonctif imparfait). « sans qu’on eût besoin de le lui dire » : personne ne le lui a dit.')),
        read('c2-r2', { title: b('Memoir (extract)', 'Souvenirs (extrait)'), look: 'page', text: 'Il n’est pire sourd que celui qui ne veut pas entendre, répétait ma grand-mère ; mon oncle en fut, toute sa vie, l’illustration la plus éclatante.' },
          b('What does the narrator say about the uncle?', 'Que dit la personne qui raconte à propos de l’oncle ?'),
          [b('He never wanted to hear what bothered him.', 'Il refusait d’entendre ce qui le dérangeait.'), b('He was deaf from birth.', 'Il était sourd de naissance.'), b('He was a famous illustrator.', 'C’était un illustrateur célèbre.'), b('He always listened to the grandmother.', 'Il écoutait toujours la grand-mère.')],
          b('The proverb is about people who refuse to hear; « l’illustration la plus éclatante » = the most striking example.', 'Le proverbe parle de ceux qui refusent d’entendre ; « l’illustration la plus éclatante » : le meilleur exemple.')),
        read('c2-r3', { title: b('Satirical column', 'Billet d’humeur'), look: 'article', text: 'Grâce à la nouvelle application de la mairie, signaler un nid-de-poule ne prend plus que quarante minutes et six formulaires. Le progrès est en marche.' },
          b('What is the tone of the text?', 'Quel est le ton du texte ?'),
          [b('Ironic: the app makes things complicated.', 'Ironique : l’application complique les choses.'), b('Enthusiastic about the new app.', 'Enthousiaste à propos de la nouvelle application.'), b('Neutral and informative.', 'Neutre et informatif.'), b('Angry with drivers.', 'En colère contre les automobilistes.')],
          b('« ne prend plus que quarante minutes et six formulaires »: praise that describes a failure. « Le progrès est en marche » is mocking.', '« ne prend plus que quarante minutes et six formulaires » : un éloge qui décrit un échec. « Le progrès est en marche » est moqueur.')),
      ],
      twist: [
        register('c2-t1', b('« Va, je ne te hais point. » (Corneille, Le Cid) What does Chimène really mean?', '« Va, je ne te hais point. » (Corneille, Le Cid) Que veut vraiment dire Chimène ?'),
          [b('I love you.', 'Je t’aime.'), b('I hate you.', 'Je te hais.'), b('I do not care about you.', 'Tu m’es indifférent.'), b('Go away forever.', 'Pars pour toujours.')],
          b('A litotes says less to mean more: « je ne te hais point » means « je t’aime ».', 'Une litote dit moins pour faire entendre plus : « je ne te hais point » signifie « je t’aime ».'), 'reading'),
        register('c2-t2', b('Which sentence belongs to a formal written style?', 'Quelle phrase relève d’un registre soutenu ?'),
          ['Il sied de rappeler que nul n’est censé ignorer la loi.', 'Faut rappeler que tout le monde doit connaître la loi.', 'On rappelle que la loi, tout le monde doit la connaître.', 'Rappelons quand même que la loi, ben, faut la connaître.'],
          b('« Il sied de » (= it is fitting to) and « nul n’est censé » belong to formal writing.', '« Il sied de » (= il convient de) et « nul n’est censé » appartiennent à l’écrit soutenu.')),
        register('c2-t3', b('« Il s’est éteint paisiblement. » What does this euphemism mean?', '« Il s’est éteint paisiblement. » Que signifie cet euphémisme ?'),
          [b('He died peacefully.', 'Il est mort paisiblement.'), b('He turned off the light.', 'Il a éteint la lumière.'), b('He calmed down.', 'Il s’est calmé.'), b('He fell asleep in front of the TV.', 'Il s’est endormi devant la télévision.')],
          b('« s’éteindre » (to go out, like a flame) is a gentle way to say « mourir ».', '« s’éteindre », comme une flamme : une façon douce de dire « mourir ».')),
      ],
    },
    gates: {
      reading: [
        read('c2-gr1', { title: b('Report', 'Compte rendu'), look: 'article', text: 'À l’entendre, le projet était bouclé depuis des mois. Il n’en restait pas moins que personne, au conseil, n’avait vu l’ombre d’un budget.' },
          b('What does the second sentence suggest?', 'Que suggère la seconde phrase ?'),
          [b('Whatever he says, the project is far from ready: there is no budget.', 'Malgré ce qu’il affirme, le projet est loin d’être prêt : il n’y a aucun budget.'), b('The project has been finished for months, as he says.', 'Le projet est terminé depuis des mois, comme il le dit.'), b('The board has a budget but has not shown it.', 'Le conseil a un budget mais ne l’a pas montré.'), b('Nobody on the board supports the project.', 'Personne au conseil ne soutient le projet.')],
          b('« À l’entendre » = if you believe him (with doubt); « il n’en restait pas moins que » = nevertheless; « pas vu l’ombre d’un budget » = not the slightest budget.', '« À l’entendre » : selon lui (avec doute) ; « il n’en restait pas moins que » : pourtant ; « pas vu l’ombre d’un budget » : aucun budget.')),
        read('c2-gr2', { title: b('Editorial', 'Éditorial'), look: 'article', text: 'Qu’on ne s’y trompe pas : si le ministre a reculé, ce n’est point par conviction, mais parce que la rue l’y a contraint.' },
          b('According to the author, why did the minister back down?', 'Selon l’auteur, pourquoi le ministre a-t-il reculé ?'),
          [b('Because the protests forced him to, not out of conviction.', 'Parce que les manifestations l’y ont obligé, pas par conviction.'), b('Because he changed his mind.', 'Parce qu’il a changé d’avis.'), b('Because the law was illegal.', 'Parce que la loi était illégale.'), b('Because nobody protested.', 'Parce que personne n’a protesté.')],
          b('« Qu’on ne s’y trompe pas » = make no mistake; « la rue » = the protesters; « l’y a contraint » = forced him to.', '« Qu’on ne s’y trompe pas » : il ne faut pas se tromper ; « la rue » : les manifestants ; « l’y a contraint » : l’a obligé.')),
      ],
      listening: [
        listen('c2-gl1', 'm', 'Loin de moi l’idée de minimiser la crise ; je constate simplement que ceux qui la dénoncent le plus bruyamment sont souvent ceux qui en ont tiré profit.',
          b('Listen. What is the speaker implying?', 'Écoutez. Que sous-entend la personne ?'),
          [b('Some of the loudest critics are hypocrites who profited from the crisis.', 'Certains de ceux qui dénoncent la crise sont hypocrites : ils en ont profité.'), b('The crisis is not serious.', 'La crise n’est pas grave.'), b('Everyone suffered equally from the crisis.', 'Tout le monde a souffert de la crise.'), b('The critics should speak louder.', 'Les critiques devraient parler plus fort.')],
          b('« Loin de moi l’idée de… » = I don’t mean to…; the real point comes after: those who complain loudest profited.', '« Loin de moi l’idée de… » écarte une interprétation ; le vrai message vient ensuite.')),
        listen('c2-gl2', 'm2', 'Je ne voudrais pas jouer les rabat-joie, mais avant de sabrer le champagne, il faudrait peut-être attendre que le contrat soit signé.',
          b('Listen. What is the speaker saying?', 'Écoutez. Que dit la personne ?'),
          [b('It is too early to celebrate: the contract isn’t signed yet.', 'Il est trop tôt pour fêter : le contrat n’est pas encore signé.'), b('They should buy champagne now.', 'Il faut acheter du champagne maintenant.'), b('The contract has been signed.', 'Le contrat a été signé.'), b('He will never celebrate anything.', 'Il ne fêtera jamais rien.')],
          b('« jouer les rabat-joie » = to be a killjoy; « sabrer le champagne » = to open champagne to celebrate.', '« jouer les rabat-joie » : gâcher la joie des autres ; « sabrer le champagne » : fêter un succès.')),
      ],
    },
  },
];

// ── The interactive games, and one more listening question per floor ──
const MORE: { listening: TowerQ[]; play: TowerQ[] }[] = [
  // A1
  {
    listening: [
      hear('a1-h1', 'f', ['Il a deux sœurs.', 'Il a douze sœurs.', 'Il a dix sœurs.'],
        b('« deux » is one short sound; « douze » ends with a z sound; « dix » sounds like « dees ».', '« deux » est un son court ; « douze » finit par le son z ; « dix » se dit « disse ».')),
    ],
    play: [
      dictation('a1-p1', 'f', 'Nous avons un chat.', b('nous avons = we have (avoir). The s of « nous » links: « nou-z-avons ».', 'nous avons (avoir). Le s de « nous » se lie : « nou-z-avons ».')),
      write('a1-p2', b('Write the verb « être » in the right form.', 'Écrivez le verbe « être » à la bonne forme.'), 'Je ___ étudiante.', 'suis', b('je suis = I am.', 'je suis (être).')),
      pairs('a1-p3', b('Match each word with its picture.', 'Associez chaque mot à son image.'),
        [['une pomme', '🍎'], ['le pain', '🥖'], ['le fromage', '🧀'], ['un café', '☕']],
        b('Four words for the breakfast table.', 'Quatre mots de la table du petit-déjeuner.')),
      sort('a1-p4', 'vocabulary', b('Bonjour or bonsoir? Sort the moments.', 'Bonjour ou bonsoir ? Triez les moments.'), ['Bonjour', 'Bonsoir'],
        [['à 8 h', 0], ['à 21 h', 1], ['au petit-déjeuner', 0], ['au dîner', 1], ['à midi', 0], ['à 23 h', 1]],
        b('« Bonjour » during the day, « bonsoir » from the evening (around 18 h).', '« Bonjour » pendant la journée, « bonsoir » à partir du soir (vers 18 h).')),
      chat('a1-p5', 'Léa', ['Salut ! Tu vas bien ?'],
        ['Oui, très bien, merci ! Et toi ?', 'Je m’appelle Paul.', 'J’ai vingt ans.', 'Au revoir, madame.'],
        b('« Tu vas bien ? » asks how you are: answer, then ask back with « Et toi ? ».', '« Tu vas bien ? » demande comment vous allez : on répond, puis on retourne la question avec « Et toi ? ».')),
    ],
  },
  // A2
  {
    listening: [
      hear('a2-h1', 'm', ['J’ai mangé à midi.', 'Je mange à midi.', 'Je mangeais à midi.'],
        b('« ai mangé » (é) is the passé composé; « mange » has no é sound; « mangeais » ends like « è ».', '« ai mangé » (é) est au passé composé ; « mange » n’a pas de son é ; « mangeais » finit en « è ».')),
    ],
    play: [
      dictation('a2-p1', 'f', 'On se retrouve devant la gare.', b('se retrouver = to meet up; devant = in front of.', 'se retrouver = se donner rendez-vous ; devant la gare.')),
      write('a2-p2', b('Write « aller » in the passé composé.', 'Écrivez « aller » au passé composé.'), 'Hier, nous ___ au marché.', 'sommes allés',
        b('aller takes être: nous sommes allés (allées for a group of women).', 'aller se conjugue avec être : nous sommes allés (allées pour un groupe de femmes).'), ['sommes allées']),
      pairs('a2-p3', b('Match the opposites.', 'Associez les contraires.'),
        [['grand', 'petit'], ['ouvrir', 'fermer'], ['tôt', 'tard'], ['acheter', 'vendre']],
        b('Learning words in pairs of opposites helps you remember both.', 'Apprendre les mots par paires de contraires aide à retenir les deux.')),
      sort('a2-p4', 'grammar', b('Passé composé: with être or avoir?', 'Passé composé : avec être ou avoir ?'), ['être', 'avoir'],
        [['partir', 0], ['manger', 1], ['arriver', 0], ['finir', 1], ['naître', 0], ['prendre', 1]],
        b('Verbs of coming and going (partir, arriver, naître…) take être; most others take avoir.', 'Les verbes de mouvement et de changement d’état (partir, arriver, naître…) prennent être ; les autres prennent avoir.')),
      chat('a2-p5', 'Marc', ['Je suis en retard, désolé !', 'J’arrive dans dix minutes.'],
        ['Pas de souci, je t’attends au café.', 'Bonne nuit et à demain !', 'Oui, j’ai dix minutes.', 'Merci, c’est très gentil de m’inviter.'],
        b('Marc is late: you reassure him and say where you wait.', 'Marc est en retard : on le rassure et on dit où on l’attend.')),
    ],
  },
  // B1
  {
    listening: [
      hear('b1-h1', 'f', ['Il faut que je parte.', 'Il faut que je parle.', 'Il faut que je pars.'],
        b('« parte » ends with a t sound (subjunctive of partir); « parle » ends with l.', '« parte » finit par le son t (subjonctif de partir) ; « parle » finit par l.')),
    ],
    play: [
      dictation('b1-p1', 'm', 'Il faut que tu viennes ce soir.', b('il faut que + subjunctive: que tu viennes (venir).', 'il faut que + subjonctif : que tu viennes (venir).')),
      write('b1-p2', b('Write « lire » in the conditional.', 'Écrivez « lire » au conditionnel.'), 'Si j’avais le temps, je ___ plus.', 'lirais',
        b('si + imparfait, then the conditional: je lirais.', 'si + imparfait, puis le conditionnel : je lirais.')),
      pairs('b1-p3', b('Match the words that mean the same.', 'Associez les mots de même sens.'),
        [['commencer', 'débuter'], ['finir', 'terminer'], ['content', 'heureux'], ['rapidement', 'vite']],
        b('Synonyms make your French less repetitive.', 'Les synonymes rendent votre français moins répétitif.')),
      sort('b1-p4', 'grammar', b('Imparfait or passé composé?', 'Imparfait ou passé composé ?'), ['imparfait', 'passé composé'],
        [['je mangeais', 0], ['j’ai mangé', 1], ['nous finissions', 0], ['vous êtes partis', 1], ['ils prenaient', 0], ['elle a pris', 1]],
        b('The imparfait ends in -ais, -ait, -ions, -aient; the passé composé has avoir or être + a past participle.', 'L’imparfait finit en -ais, -ait, -ions, -aient ; le passé composé a avoir ou être + un participe passé.')),
      chat('b1-p5', 'Agence Immo', ['Bonjour, l’appartement est toujours disponible.', 'Voulez-vous le visiter jeudi à 18 h ?'],
        ['Jeudi me convient parfaitement, merci.', 'Oui, je l’ai visité jeudi dernier.', 'Il est disponible depuis jeudi.', 'Non merci, je préfère le louer.'],
        b('They offer a visit on Thursday: you accept the day, politely.', 'On vous propose une visite jeudi : vous acceptez poliment.')),
    ],
  },
  // B2
  {
    listening: [
      hear('b2-h1', 'm', ['J’aurais aimé venir.', 'J’aimerais venir.', 'J’aurai aimé venir.'],
        b('« aurais » (è) is the past conditional, a regret; « aurai » (é) is the future.', '« aurais » (è) est le conditionnel passé, un regret ; « aurai » (é) est le futur.')),
    ],
    play: [
      dictation('b2-p1', 'f', 'Bien qu’il soit tard, elle travaille.', b('bien que + subjunctive: qu’il soit (être).', 'bien que + subjonctif : qu’il soit (être).')),
      write('b2-p2', b('Write « avoir » in the subjunctive.', 'Écrivez « avoir » au subjonctif.'), 'Je doute qu’il ___ raison.', 'ait',
        b('douter que + subjunctive: qu’il ait.', 'douter que + subjonctif : qu’il ait.')),
      pairs('b2-p3', b('Match the connectors that mean the same.', 'Associez les connecteurs de même sens.'),
        [['pourtant', 'cependant'], ['donc', 'par conséquent'], ['car', 'parce que'], ['en outre', 'de plus']],
        b('Changing connectors makes an essay read better.', 'Varier les connecteurs améliore un texte argumentatif.')),
      sort('b2-p4', 'grammar', b('Indicative or subjunctive after…?', 'Indicatif ou subjonctif après… ?'), ['+ indicatif', '+ subjonctif'],
        [['Je pense que…', 0], ['Je ne pense pas que…', 1], ['Il est certain que…', 0], ['Il faut que…', 1], ['Bien que…', 1], ['Après que…', 0]],
        b('Certainty takes the indicative; doubt, necessity and « bien que » take the subjunctive. « Après que » takes the indicative.', 'La certitude prend l’indicatif ; le doute, la nécessité et « bien que » prennent le subjonctif. « Après que » prend l’indicatif.')),
      chat('b2-p5', 'Sophie (RH)', ['Pourriez-vous m’envoyer le rapport avant vendredi ?', 'La réunion avec le client a été avancée.'],
        ['Bien sûr, je vous l’envoie d’ici jeudi soir.', 'Bien sûr, je vous les envoie vendredi prochain.', 'Je suis ravi que la réunion soit annulée.', 'Pas du tout, j’ai déjà vu le client.'],
        b('The report is due before Friday and the meeting is earlier: send it Thursday. « le rapport » → « l’ ».', 'Le rapport est attendu avant vendredi et la réunion est avancée : on l’envoie jeudi. « le rapport » → « l’ ».')),
    ],
  },
  // C1
  {
    listening: [
      hear('c1-h1', 'f', ['Je croyais qu’il viendrait.', 'Je croyais qu’il viendra.', 'Je crois qu’il viendra.'],
        b('After a past verb, the future in the past is the conditional: viendrait (è).', 'Après un verbe au passé, le futur dans le passé est le conditionnel : viendrait (è).')),
    ],
    play: [
      dictation('c1-p1', 'm', 'Quoi qu’il en soit, nous maintiendrons le projet.', b('quoi qu’il en soit = in any case; maintenir → nous maintiendrons.', 'quoi qu’il en soit = en tout cas ; maintenir → nous maintiendrons.')),
      write('c1-p2', b('Write « savoir » in the subjunctive.', 'Écrivez « savoir » au subjonctif.'), 'Il aurait fallu qu’elle le ___ plus tôt.', 'sache',
        b('il aurait fallu que + subjunctive: qu’elle sache.', 'il aurait fallu que + subjonctif : qu’elle sache.')),
      pairs('c1-p3', b('Match each expression with its meaning.', 'Associez chaque expression à son sens.'),
        [['avoir le cafard', 'être triste'], ['poser un lapin', 'ne pas venir au rendez-vous'], ['coûter les yeux de la tête', 'être très cher'], ['tomber dans les pommes', 's’évanouir']],
        b('Everyday idioms: you will hear them in films and conversations.', 'Des expressions du quotidien, très fréquentes à l’oral.')),
      sort('c1-p4', 'vocabulary', b('Formal or familiar?', 'Soutenu ou familier ?'), ['soutenu', 'familier'],
        [['néanmoins', 0], ['un bouquin', 1], ['auparavant', 0], ['une bagnole', 1], ['dorénavant', 0], ['bosser', 1]],
        b('Familiar words (bouquin, bagnole, bosser) are for friends; formal ones (néanmoins, dorénavant) for writing.', 'Les mots familiers (bouquin, bagnole, bosser) sont pour les amis ; les mots soutenus (néanmoins, dorénavant) pour l’écrit.')),
      chat('c1-p5', 'Thomas (manager)', ['Le client conteste la facture.', 'Comment proposez-vous de gérer la situation ?'],
        ['Je propose de vérifier chaque ligne avec lui, puis d’ajuster si besoin.', 'La facture a été contestée par le client.', 'C’est une bonne idée de gérer la situation.', 'Je propose qu’il paye sans vérifier la facture.'],
        b('He asks for a proposal: the right reply offers concrete steps.', 'Il demande une proposition : la bonne réponse donne des étapes concrètes.')),
    ],
  },
  // C2
  {
    listening: [
      hear('c2-h1', 'm', ['Si j’avais su, je serais venu.', 'Si j’avais su, je serai venu.', 'Si je savais, je viendrais.'],
        b('si + plus-que-parfait, then the past conditional: serais (è).', 'si + plus-que-parfait, puis le conditionnel passé : serais (è).')),
    ],
    play: [
      dictation('c2-p1', 'f', 'Pour peu qu’on l’y encourage, il réussira.', b('pour peu que + subjunctive = if only a little; « l’y » = him, to it.', 'pour peu que + subjonctif = si seulement ; « l’y » = le + y.')),
      write('c2-p2', b('Write the adjective « bon » in the right form.', 'Écrivez l’adjectif « bon » à la bonne forme.'), 'Quelque ___ que soient vos raisons, la règle s’applique.', 'bonnes',
        b('quelque + adjective + que: quelque does not change, the adjective agrees with « raisons ».', 'quelque + adjectif + que : quelque est invariable, l’adjectif s’accorde avec « raisons ».')),
      pairs('c2-p3', b('Complete the proverbs.', 'Complétez les proverbes.'),
        [['Qui vole un œuf', 'vole un bœuf.'], ['Petit à petit', 'l’oiseau fait son nid.'], ['Qui sème le vent', 'récolte la tempête.'], ['Il ne faut pas vendre la peau de l’ours', 'avant de l’avoir tué.']],
        b('Four classic French proverbs.', 'Quatre proverbes français classiques.')),
      sort('c2-p4', 'vocabulary', b('Correct French or anglicism?', 'Français correct ou anglicisme ?'), ['correct', 'anglicisme'],
        [['avoir du sens', 0], ['faire du sens', 1], ['postuler à un emploi', 0], ['appliquer pour un emploi', 1], ['être chargé de', 0], ['être en charge de', 1]],
        b('« faire du sens », « appliquer pour » and « être en charge de » are copied from English.', '« faire du sens », « appliquer pour » et « être en charge de » sont calqués sur l’anglais.')),
      chat('c2-p5', 'Mme Laurent (jury)', ['Votre mémoire est prometteur, mais la conclusion reste en deçà de vos analyses.'],
        ['Je vous remercie ; je reprendrai la conclusion pour qu’elle soit à la hauteur des analyses.', 'Merci, je suis ravi que la conclusion vous ait plu.', 'Je vous remercie ; l’analyse sera donc plus courte.', 'Volontiers, je reprendrai l’introduction dès demain.'],
        b('« en deçà de » = below: the conclusion is weaker than the analyses, so you improve the conclusion.', '« en deçà de » = inférieur à : la conclusion est plus faible que les analyses, on la reprend.')),
    ],
  },
];
MORE.forEach((more, i) => {
  FLOORS[i].slots.listening.push(...more.listening);
  FLOORS[i].slots.play.push(...more.play);
});

/** Every question of the tower. */
export const allTowerQuestions = (): TowerQ[] =>
  FLOORS.flatMap(f => [...TOWER_SLOTS.flatMap(s => f.slots[s]), ...f.gates.listening, ...f.gates.reading]);

/** The recordings La Tour plays: the listening texts, then the right sentences. */
export function towerAudio(): [string, Voice][] {
  const out: [string, Voice][] = [];
  for (const q of allTowerQuestions()) {
    if ((q.kind === 'mcq' || q.kind === 'type') && q.audio) out.push([q.audio, q.voice ?? 'f']);
    // Pairs: the French words can be heard when tapped.
    if (q.kind === 'match') q.pairs.forEach(([fr]) => out.push([fr, 'f']));
    const fr = answerFr(q);
    if (fr) out.push([fr, 'f']);
  }
  return out;
}
