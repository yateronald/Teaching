// The phrase book: twelve situations, the numbers, the hours, and what changes from place to place.
import type { PhrasesData, PocketData, Said, SosData } from '../types';
import { chapter, ex, game, poster, s, said, text } from './make';
import type { Sheet } from '../../inside/types';

type Make = (id: string) => Sheet;
const full = (name: string, kind: string, data: object): Make => id => ({ id: `${id}-${name}`, chapter: id, full: true, blocks: [{ k: 'view', id: kind, arg: `${id}-${name}`, data }] });

/** The situations: the name of the page, its drawings, French, English. */
const LIST: [string, string[], string, string][] = [
  ['politesse', ['coucou', 'bouquet', 'carnet'], 'Les petits mots', 'Being polite'],
  ['comprendre', ['ecouteurs', 'stylo', 'livre'], 'Vous pouvez répéter ?', 'Understanding'],
  ['avion', ['passeport', 'hublot', 'chariot'], 'À l’aéroport', 'At the airport'],
  ['train', ['train', 'billet', 'taxi'], 'Train, bus et taxi', 'Trains, buses, taxis'],
  ['chemin', ['plan', 'rondpoint', 'pieds'], 'Demander son chemin', 'Asking the way'],
  ['hotel', ['cle', 'lit', 'douche'], 'À l’hôtel', 'At the hotel'],
  ['table', ['assiette', 'carafe', 'addition'], 'À table', 'Eating out'],
  ['magasin', ['panier', 'monnaie', 'tunique'], 'Dans les magasins', 'Shopping'],
  ['visite', ['fort', 'appareil', 'tableau'], 'En visite', 'Seeing the sights'],
  ['rencontre', ['the', 'cadeau', 'photos'], 'Faire connaissance', 'Meeting people'],
  ['sante', ['thermometre', 'comprimes', 'stethoscope'], 'Chez le médecin', 'At the doctor’s'],
  ['urgence', ['ambulance', 'telephone', 'accident'], 'Au secours !', 'In an emergency'],
];
const TABS = LIST.map(([name, , , en]): [string, string] => [`poche-${name}`, en]);
const phrases = (name: string, en: string, say: Said[], hear: Said[]): Make => {
  const [, pics, fr] = LIST.find(x => x[0] === name)!;
  return full(name, 'phrases', { head: `*${fr}* ${say.length + hear.length} sentences, to say and to understand.`, fr, en, pics, tabs: TABS, say, hear } satisfies PhrasesData);
};

export const POCHE = chapter('poche',
  poster('Douze situations, et les phrases qui vont avec.', 'For the queue, the counter and the platform. Find the situation, say the sentence, and read what may come back. You can cover the English: the best moment is while you wait.'),
  full('situations', 'pocket', { head: 'Twelve situations, from the airport to the doctor’s.', fr: 'Il vous faut une phrase ?', en: 'Touch the situation. On a computer, the numbers on the edge of the pages do the same.', items: LIST.map(([name, pics, fr, en]) => [`poche-${name}`, pics[0], fr, en]) } satisfies PocketData),

  phrases('politesse', 'They open every door. Begin with bonjour, always.', [
    s('Bonjour !', 'Hello! Good morning!'), s('Bonsoir !', 'Good evening!'), s('S’il vous plaît.', 'Please.', undefined, 's’il vous plaît'), s('Merci beaucoup !', 'Thank you very much!'),
    s('Excusez-moi…', 'Excuse me…', undefined, 'Excusez-moi'), s('Pardon !', 'Sorry! (you bump into someone)'), s('Ce n’est pas grave.', 'It doesn’t matter.'), s('Avec plaisir !', 'With pleasure!'), s('Merci, au revoir !', 'Thank you, goodbye!'), s('À bientôt !', 'See you soon!'),
  ], [s('Bienvenue !', 'Welcome!'), s('Je vous en prie.', 'You’re welcome. After you.'), s('Pas de souci !', 'No problem!', undefined, 'pas de souci'), s('Bonne journée !', 'Have a nice day!'), s('Bonne soirée !', 'Have a nice evening!')]),
  phrases('comprendre', 'Nobody minds. People slow down, and begin to help.', [
    s('Je n’ai pas compris.', 'I didn’t understand.'), s('Vous pouvez répéter, s’il vous plaît ?', 'Could you say that again, please?'), s('Plus lentement, s’il vous plaît.', 'More slowly, please.'), s('J’apprends le français.', 'I’m learning French.'), s('Qu’est-ce que ça veut dire ?', 'What does that mean?'),
    s('Ça s’écrit comment ?', 'How do you spell it?'), s('Vous pouvez me l’écrire ?', 'Could you write it down for me?'), s('Comment on dit ça en français ?', 'How do you say that in French?'), s('Vous parlez anglais ?', 'Do you speak English?'),
  ], [s('Pardon ?', 'Sorry? (I didn’t hear)'), s('C’est-à-dire ?', 'What do you mean?'), s('Vous me comprenez ?', 'Do you understand me?'), s('Prenez votre temps.', 'Take your time.'), s('Vous parlez très bien !', 'You speak very well!')]),

  phrases('avion', 'From the counter to the baggage hall.', [
    s('Je voudrais un siège côté couloir.', 'I’d like an aisle seat.'), s('Je peux garder ce sac avec moi ?', 'Can I keep this bag with me?'), s('Où est la porte d’embarquement ?', 'Where is the gate?'), s('Voici mon passeport.', 'Here is my passport.'), s('Je suis en vacances.', 'I’m on holiday.'),
    s('Je reste dix jours.', 'I’m staying ten days.'), s('Je n’ai rien à déclarer.', 'I have nothing to declare.'), s('Ma valise n’est pas arrivée.', 'My suitcase has not arrived.'),
  ], [s('Vous avez des liquides ?', 'Have you any liquids?'), s('L’embarquement commence porte quarante-deux.', 'Boarding begins at gate 42.'), s('Le vol est retardé.', 'The flight is delayed.'), s('Attachez votre ceinture.', 'Fasten your seat belt.'), s('Vous restez combien de temps ?', 'How long are you staying?')]),
  phrases('train', 'At the counter, on the platform, on the back seat.', [
    s('Un aller-retour pour Lyon, s’il vous plaît.', 'A return to Lyon, please.'), s('À quelle heure part le train ?', 'What time does the train leave?'), s('De quelle voie part le train ?', 'Which platform does it leave from?'), s('Il y a une correspondance ?', 'Is there a change?'), s('Cette place est libre ?', 'Is this seat free?'),
    s('Je descends au prochain arrêt.', 'I’m getting off at the next stop.'), s('À la gare, s’il vous plaît.', 'To the station, please.'), s('Vous pouvez m’arrêter ici ?', 'Could you drop me here?'),
  ], [s('Un aller simple ou un aller-retour ?', 'Single or return?'), s('Le train part de la voie trois.', 'The train leaves from platform 3.'), s('Il a dix minutes de retard.', 'It is ten minutes late.'), s('Les billets, s’il vous plaît.', 'Tickets, please.'), s('Terminus, tout le monde descend !', 'Last stop, all change!')]),

  phrases('chemin', 'Ask twice: the second answer is easier.', [
    s('Excusez-moi, je cherche la gare.', 'Excuse me, I’m looking for the station.'), s('Où est la gare ?', 'Where is the station?'), s('C’est loin d’ici ?', 'Is it far from here?'), s('On peut y aller à pied ?', 'Can one walk there?'), s('Vous pouvez me montrer sur la carte ?', 'Can you show me on the map?'),
    s('Je crois que je me suis trompé de rue.', 'I think I’ve taken the wrong street.'), s('Où sont les toilettes, s’il vous plaît ?', 'Where are the toilets, please?'),
  ], [s('Allez tout droit jusqu’au pont.', 'Go straight on to the bridge.'), s('Tournez à gauche.', 'Turn left.'), s('Prenez la deuxième rue à droite.', 'Take the second street on the right.'), s('C’est à dix minutes à pied.', 'It’s a ten-minute walk.'), s('Vous ne pouvez pas le rater.', 'You can’t miss it.'), s('Désolé, je ne suis pas d’ici.', 'Sorry, I’m not from here.')]),
  phrases('hotel', 'From the front desk to the morning of the departure.', [
    s('J’ai une réservation au nom de Peeters.', 'I have a booking in the name of Peeters.'), s('Une chambre double pour deux nuits, s’il vous plaît.', 'A double room for two nights, please.'), s('Le petit-déjeuner est compris ?', 'Is breakfast included?'), s('Quel est le code du wifi ?', 'What is the wifi password?'), s('Le chauffage ne marche pas.', 'The heating doesn’t work.'),
    s('Il n’y a pas d’eau chaude.', 'There is no hot water.'), s('Je peux laisser ma valise ici ?', 'Can I leave my suitcase here?'), s('On rend la chambre à quelle heure ?', 'What time is check-out?'),
  ], [s('C’est à quel nom ?', 'What name is it?', 'm'), s('Voici votre clé.', 'Here is your key.'), s('C’est au troisième étage.', 'It’s on the third floor.'), s('Désolé, nous sommes complets.', 'Sorry, we are full.'), s('Vous avez bien dormi ?', 'Did you sleep well?')]),

  phrases('table', 'From “a table for two” to the bill.', [
    s('Une table pour deux, s’il vous plaît.', 'A table for two, please.'), s('La carte, s’il vous plaît.', 'The menu, please.'), s('Qu’est-ce que vous nous conseillez ?', 'What do you recommend?'), s('Je vais prendre le plat du jour.', 'I’ll have the dish of the day.'), s('Une carafe d’eau, s’il vous plaît.', 'A jug of tap water, please.'),
    s('Je ne mange pas de viande.', 'I don’t eat meat.'), s('Je suis allergique aux noix.', 'I’m allergic to nuts.'), s('C’était délicieux, merci !', 'It was delicious, thank you!'), s('L’addition, s’il vous plaît !', 'The bill, please!'),
  ], [s('Vous avez réservé ?', 'Have you booked?'), s('Vous avez choisi ?', 'Have you chosen?'), s('Et comme boisson ?', 'And to drink?', 'm'), s('Bon appétit !', 'Enjoy your meal!', undefined, 'bon appétit'), s('Ça vous a plu ?', 'Did you like it?')]),
  phrases('magasin', 'In a shop, at the market, at the till.', [
    s('Je regarde juste, merci.', 'I’m just looking, thank you.'), s('Ça coûte combien ?', 'How much is it?'), s('C’est trop cher.', 'It’s too expensive.'), s('Je peux l’essayer ?', 'Can I try it on?'), s('Vous l’avez en taille moyenne ?', 'Have you got it in medium?'),
    s('Je le prends.', 'I’ll take it.', undefined, 'je le prends'), s('Un kilo de tomates, s’il vous plaît.', 'A kilo of tomatoes, please.'), s('C’est tout, merci.', 'That’s all, thank you.'), s('Je peux payer par carte ?', 'Can I pay by card?'),
  ], [s('Je peux vous aider ?', 'Can I help you?'), s('Et avec ceci ?', 'Anything else?'), s('Ce sera tout ?', 'Will that be all?'), s('Vous payez par carte ou en espèces ?', 'Are you paying by card or in cash?'), s('Vous voulez un sac ?', 'Would you like a bag?')]),

  phrases('visite', 'Museums, forts, gardens, and their opening hours.', [
    s('Combien coûte l’entrée ?', 'How much is the entrance?'), s('Deux entrées, s’il vous plaît.', 'Two tickets, please.'), s('Il y a un tarif réduit ?', 'Is there a reduced price?'), s('Est-ce que je dois réserver ?', 'Do I have to book?'), s('Vous ouvrez à quelle heure ?', 'What time do you open?'),
    s('Vous fermez à quelle heure ?', 'What time do you close?'), s('La visite dure combien de temps ?', 'How long does the visit take?'), s('On peut prendre des photos ?', 'Can one take pictures?'),
  ], [s('L’entrée coûte dix euros par personne.', 'The entrance is ten euros each.'), s('C’est fermé le mardi.', 'It’s closed on Tuesdays.'), s('La visite commence dans cinq minutes.', 'The tour starts in five minutes.'), s('Suivez-moi.', 'Follow me.'), s('Ne touchez pas, s’il vous plaît.', 'Please do not touch.')]),
  phrases('rencontre', 'On a bench, on a train, at somebody’s table.', [
    s('Je m’appelle Maya. Et vous ?', 'My name is Maya. And you?'), s('Enchanté !', 'Pleased to meet you! (a woman writes enchantée)'), s('Je viens de Bruxelles.', 'I come from Bruxelles.'), s('C’est la première fois que je viens.', 'It’s my first time here.'), s('On peut se tutoyer ?', 'Shall we say « tu »?'),
    s('Tenez, c’est pour vous.', 'Here, this is for you.'), s('Santé !', 'Cheers!'), s('Merci pour tout !', 'Thank you for everything!'), s('On reste en contact ?', 'Shall we stay in touch?'),
  ], [s('Vous venez d’où ?', 'Where do you come from?'), s('Ça vous plaît ?', 'Do you like it?'), s('Vous restez longtemps ?', 'Are you staying long?'), s('Faites comme chez vous !', 'Make yourself at home!'), s('Revenez quand vous voulez !', 'Come back whenever you like!')]),

  phrases('sante', 'Show the place with your hand. The words do the rest.', [
    s('J’ai mal à la tête.', 'I have a headache.'), s('J’ai mal à la gorge.', 'I have a sore throat.'), s('J’ai de la fièvre.', 'I have a temperature.'), s('J’ai envie de vomir.', 'I feel sick.'), s('J’ai fait une chute.', 'I’ve had a fall.'),
    s('Je suis allergique à la pénicilline.', 'I’m allergic to penicillin.'), s('Je prends déjà un médicament.', 'I’m already taking a medicine.'), s('C’est grave ?', 'Is it serious?'),
  ], [s('Où avez-vous mal exactement ?', 'Where does it hurt exactly?'), s('Vous avez de la fièvre ?', 'Have you got a temperature?'), s('Avez-vous des allergies ?', 'Have you any allergies?'), s('Respirez bien fort.', 'Breathe in deeply.'), s('Un comprimé matin et soir.', 'One tablet morning and evening.'), s('Reposez-vous.', 'Rest.', undefined, 'reposez-vous')]),
  phrases('urgence', 'Short sentences. Say them loudly, and point.', [
    s('Au secours !', 'Help!', undefined, 'au secours'), s('Aidez-moi, s’il vous plaît !', 'Help me, please!'), s('Appelez une ambulance !', 'Call an ambulance!'), s('Appelez la police !', 'Call the police!'), s('Au feu !', 'Fire!'),
    s('Il ne respire plus.', 'He is not breathing.'), s('On m’a volé mon sac.', 'My bag has been stolen.'), s('J’ai perdu mon téléphone.', 'I’ve lost my phone.'), s('Je veux appeler mon ambassade.', 'I want to call my embassy.'),
  ], [s('Où êtes-vous exactement ?', 'Where are you exactly?'), s('Qu’est-ce qui s’est passé ?', 'What happened?'), s('Une ambulance arrive. Ne raccrochez pas.', 'An ambulance is coming. Don’t hang up.', 'm'), s('Restez calme.', 'Stay calm.'), s('On arrive tout de suite.', 'We’re coming at once.')]),

  full('numeros', 'sos', {
    head: 'Emergency numbers, and what to say first.', fr: 'Les numéros à connaître', en: 'The calls are free, from any telephone. In the European Union and in Switzerland, 112 works everywhere.',
    rows: [
      ['France, Martinique', '17', '15', '18'], ['Belgique', '101', '112', '112'], ['Suisse', '117', '144', '118'], ['Luxembourg', '113', '112', '112'], ['Québec', '911', '911', '911'],
      ['Maroc', '19', '15', '15'], ['Sénégal', '17', '1515', '18'], ['Côte d’Ivoire', '111', '185', '180'], ['Polynésie française', '17', '15', '18'],
    ],
    steps: [s('Je suis devant la gare, rue du Port.', 'Where you are: always first.'), s('Il y a un blessé.', 'What has happened: somebody is hurt.'), s('Elle est consciente, elle parle.', 'How the person is.'), s('Je m’appelle Maya Peeters.', 'Who you are. Then wait for the questions.')],
    note: 'In Morocco, outside the towns, the gendarmerie answers on 177. Numbers can change: ask at your hotel when you arrive.',
  } satisfies SosData),
  ex('situation', {
    kind: 'pick', title: 'La phrase qu’il faut', how: 'Something happens. What do you say?',
    cards: [
      { front: 'Vous marchez sur le pied de quelqu’un. « ___ ! »', hint: 'on the bus', options: ['De rien', 'Pardon', 'Santé'], ok: 1, why: '*Pardon* is for a small accident. *De rien* answers a thank you.' },
      { front: 'On vous dit merci. « ___ »', hint: 'your answer', options: ['Je vous en prie.', 'S’il vous plaît.', 'Et avec ceci ?'], ok: 0, why: '*Je vous en prie*: you’re welcome. *S’il vous plaît* is for asking.' },
      { front: 'Au téléphone, la dame parle trop vite. « ___ »', hint: 'ask her', options: ['Ne quittez pas.', 'Ce sera tout.', 'Plus lentement, s’il vous plaît.'], ok: 2, why: '*Plus lentement*, more slowly. *Ne quittez pas* means “hold the line”.' },
      { front: 'Une vendeuse arrive. Vous n’avez besoin de rien. « ___ »', hint: 'politely', options: ['Je regarde juste, merci.', 'Je le prends.', 'C’est à quel nom ?'], ok: 0, why: '*Je regarde juste*: I’m just looking. With *je le prends*, you have bought it.' },
      { front: 'Votre voisin de table lève son verre. « ___ ! »', hint: 'and you, yours', options: ['Bon appétit', 'Santé', 'Bonne route'], ok: 1, why: 'A glass: *santé*. *Bon appétit* is for the plate.' },
      { front: 'Il y a une place vide dans le train. « ___ »', hint: 'before you sit down', options: ['C’est complet ?', 'Il y a une correspondance ?', 'Cette place est libre ?'], ok: 2, why: '*Libre*, free. *Complet* is full, and *une correspondance* is a change of trains.' },
      { front: 'Quelqu’un est tombé et ne bouge plus. « ___ »', hint: 'shout it', options: ['Appelez une ambulance !', 'Appelez un taxi !', 'Reposez-vous !'], ok: 0, why: '*Une ambulance*, and 15, 144, 112 or 911, according to the place.' },
      { front: 'Le guide marche devant : « ___ »', hint: 'he says it', options: ['Prenez votre temps.', 'Suivez-moi.', 'Gardez la monnaie.'], ok: 1, why: '*Suivre*, to follow: *suivez-moi*. The others mean “take your time” and “keep the change”.' },
    ],
  }),

  text('nombres',
    { k: 'head', kicker: 'Numbers', text: 'Les prix qu’on *entend*' },
    { k: 'p', text: 'A price is said fast. The word *euros* comes in the middle, and nobody says *centimes*. After 69, it depends on the country.' },
    { k: 'grid', cols: ['', 'France, Québec, Sénégal', 'Belgique, Suisse'], widths: '3.4em 1.25fr 1fr', rows: [
      ['**70**', ['soixante-dix', ''], ['septante', '']], ['**75**', ['soixante-quinze', ''], ['septante-cinq', '']], ['**80**', ['quatre-vingts', ''], ['quatre-vingts', 'or *huitante*, in some Swiss cantons']],
      ['**90**', ['quatre-vingt-dix', ''], ['nonante', '']], ['**99**', ['quatre-vingt-dix-neuf', ''], ['nonante-neuf', '']],
    ] },
    said(s('Ça fait vingt-huit euros quatre-vingt-dix.', '28,90 €'), s('Ça vous fait septante-cinq francs.', '75 CHF'), s('Cinq euros quatre-vingts.', '5,80 €')),
    { k: 'keep', items: ['*Quatre-vingts euros dix* is 80,10 €. *Quatre-vingt-dix euros* is 90 €. Listen for the place of *euros*.', 'In doubt, say: *Vous pouvez me l’écrire ?* Everybody has a pen or a telephone.'] }),
  ex('prix', {
    kind: 'match', title: 'Au marché, sans étiquette', how: 'Join what you hear and what you pay.', start: 'What is it in figures?', wide: true,
    pairs: [
      { left: 'Quatre-vingt-dix euros', right: '90 €', why: '*Euros* comes last: a round sum, 80 + 10.' },
      { left: 'Quatre-vingts euros dix', right: '80,10 €', why: 'Eighty *euros*, then ten cents.' },
      { left: 'Quatre euros quatre-vingt-dix', right: '4,90 €', why: 'Four *euros*, then ninety cents.' },
      { left: 'Nonante-cinq francs', right: '95 CHF', why: '*Nonante*, 90, in Switzerland and in Belgium.' },
      { left: 'Septante-cinq francs', right: '75 CHF', why: '*Septante*, 70. In France: *soixante-quinze*.' },
      { left: 'Soixante-cinq euros', right: '65 €', why: 'Sixty and five.' },
      { left: 'Soixante euros quinze', right: '60,15 €', why: 'Sixty *euros*, then fifteen cents.' },
    ],
  }),

  text('heures',
    { k: 'head', kicker: 'Time', text: 'L’heure qu’on *lit*, l’heure qu’on *dit*' },
    { k: 'p', text: 'Signs and loudspeakers count to twenty-four, friends to twelve. Everybody knows if it is morning or evening.' },
    { k: 'grid', cols: ['On the sign', 'At the station', 'Between friends'], widths: '4.6em 1.25fr 1.1fr', rows: [
      ['**8 h 15**', ['huit heures quinze', ''], ['huit heures et quart', '']], ['**12 h 30**', ['douze heures trente', ''], ['midi et demi', '']], ['**17 h 45**', ['dix-sept heures quarante-cinq', ''], ['six heures moins le quart', '']],
      ['**22 h 10**', ['vingt-deux heures dix', ''], ['dix heures dix', '']], ['**0 h**', ['zéro heure', ''], ['minuit', '']],
    ] },
    said(s('Il est neuf heures moins le quart.', '8 h 45, or 20 h 45'), s('Il est onze heures moins dix.', '10 h 50, or 22 h 50')),
    { k: 'keep', items: ['*Dans* une heure: an hour from now. *Il y a* une heure: an hour ago.', '*Huit jours* is one week, and *quinze jours* two weeks. Do not count: it is only a way of speaking.'] }),
  ex('heures', {
    kind: 'pick', title: 'À l’heure, ou en retard ?', how: 'Read what you are told, then choose the time on the clock or the day.',
    cards: [
      { front: '« Le car part à dix heures moins vingt. » Il part à ___.', hint: 'in the morning', options: ['10 h 20', '9 h 20', '9 h 40'], ok: 2, why: '*Moins vingt*: twenty minutes before ten.' },
      { front: '« On dîne à huit heures et demie. » On dîne à ___.', hint: 'in Paris', options: ['20 h 30', '19 h 30', '8 h 30'], ok: 0, why: 'One dines in the evening: 8 + 12 = 20, *et demie*, thirty.' },
      { front: '« Le musée ferme à midi et quart. » Il ferme à ___.', hint: 'be quick', options: ['12 h 45', '12 h 15', '0 h 15'], ok: 1, why: '*Midi* is 12 h. *Et quart*: fifteen minutes later.' },
      { front: 'Le panneau dit 23 h 50. Vos amis disent : « ___. »', hint: 'the last train', options: ['Minuit moins dix', 'Midi moins dix', 'Onze heures dix'], ok: 0, why: 'Ten minutes before *minuit*, midnight.' },
      { front: 'Il est 14 h 50. « Revenez dans un quart d’heure. » Vous revenez à ___.', hint: 'the shop is closed', options: ['14 h 35', '16 h 05', '15 h 05'], ok: 2, why: '*Dans*: from now on. 14 h 35 was *il y a un quart d’heure*.' },
      { front: 'On est lundi. « Venez dans huit jours ! » Vous venez ___.', hint: 'which day?', options: ['mardi prochain', 'lundi prochain', 'dans deux semaines'], ok: 1, why: '*Huit jours* is a week. For two weeks, one says *quinze jours*.' },
    ],
  }),

  text('ailleurs',
    { k: 'head', kicker: 'One language', text: 'Le même mot, *ailleurs*' },
    { k: 'p', text: 'The words of this book are understood everywhere. But people have their own, and these are the ones you will meet on the road.' },
    { k: 'grid', cols: ['In France', 'Elsewhere'], widths: '1fr 1.35fr', rows: [
      [['le déjeuner', 'lunch'], ['*le dîner*', 'Belgium, Switzerland, Québec']],
      [['le dîner', 'the evening meal'], ['*le souper*', 'the same three places']],
      [['un portable', 'a mobile phone'], ['*un GSM*, *un natel*, *un cellulaire*', 'Belgium, Switzerland, Québec']],
      [['le week-end', 'Saturday and Sunday'], ['*la fin de semaine*', 'Québec']],
      [['une petite épicerie', 'a corner shop'], ['*un dépanneur*, *une boutique*', 'Québec, Dakar']],
      [['un minibus', 'a shared minibus'], ['*un gbaka*, *un car rapide*', 'Abidjan, Dakar']],
      [['il pleut très fort', 'it is pouring'], ['*il drache*', 'Belgium']],
      [['de rien', 'you’re welcome'], ['*bienvenue*', 'Québec']],
    ] },
    { k: 'keep', items: ['An invitation *à dîner* in Genève may be for noon. Ask: *À quelle heure ?*'] }),
  ex('mots', {
    kind: 'match', title: 'Chacun son mot', how: 'Each of these comes from one of the places in the book. Join it and its meaning.', start: 'What does it mean?', wide: true,
    pairs: [
      { left: 'un GSM (Bruxelles)', right: 'a mobile phone', why: 'In France, *un portable*; in Genève, *un natel*.' },
      { left: 'le souper (Genève)', right: 'the evening meal', why: 'And *le dîner* is at noon.' },
      { left: 'la fin de semaine (Québec)', right: 'Saturday and Sunday', why: 'In France one says *le week-end*, in English.' },
      { left: 'Il drache ! (Bruxelles)', right: 'It is pouring!', why: '*Une drache* is a heavy shower.' },
      { left: 'un gbaka (Abidjan)', right: 'a shared minibus', why: 'It leaves when it is full.' },
      { left: 'un dépanneur (Québec)', right: 'a small shop, open late', why: 'In France, *un dépanneur* comes to repair your car.' },
      { left: 'Bienvenue. (Québec)', right: 'You’re welcome.', why: 'The answer to *merci*. Everywhere else, it only means “welcome”.' },
    ],
  }),

  game('oreille', 'Pardon ?', 'Ten people speak to you, at ordinary speed. Listen, as often as you like, and touch what you have understood.', 10, {
    rounds: [
      { who: 'agent', where: 'À l’aéroport', fr: 'L’embarquement commence porte quarante-deux.', en: 'Boarding begins at gate 42.', ask: 'Which gate?', ok: 1, pick: [['24', 'That would be *vingt-quatre*.'], ['42', ''], ['62', 'That would be *soixante-deux*.']] },
      { who: 'dame', where: 'À la gare', fr: 'Le train part de la voie trois.', en: 'The train leaves from platform 3.', ask: 'Which platform?', ok: 0, pick: [['3', ''], ['13', '*Treize* ends with a “z”. *Trois* ends with a vowel.'], ['6', '*Six* begins with an “s”.']] },
      { who: 'awa', where: 'Dans un magasin', fr: 'Ça fait vingt-huit euros quatre-vingt-dix.', en: 'That comes to 28.90 euros.', ask: 'How much is it?', ok: 2, pick: [['28,80 €', 'That would be *quatre-vingts*, without *dix*.'], ['24,90 €', 'Listen again to the first number: *vingt-huit*.'], ['28,90 €', '']] },
      { who: 'hotel', where: 'À la réception', fr: 'C’est à quel nom ?', en: 'What name is it?', v: 'm', ask: 'What does he want to know?', ok: 1, pick: [['How many nights you are staying', 'That would be *pour combien de nuits ?*'], ['The name on the booking', ''], ['What time you will leave', 'That would be *à quelle heure ?*']] },
      { who: 'cycliste', where: 'Dans la rue', fr: 'C’est à dix minutes à pied.', en: 'It’s a ten-minute walk.', ask: 'How far is it?', ok: 0, pick: [['Ten minutes on foot', ''], ['Two minutes on foot', '*Dix*, not *deux*.'], ['Ten minutes by bus', '*À pied*: on foot.']] },
      { who: 'serveur', where: 'Au restaurant', fr: 'Et comme boisson ?', en: 'And to drink?', v: 'm', ask: 'What do you answer?', ok: 2, pick: [['Bien cuit, s’il vous plaît.', 'Well done? That is for the meat.'], ['L’addition, s’il vous plaît.', 'Already? You have not eaten.'], ['Une carafe d’eau, s’il vous plaît.', '']] },
      { who: 'joseph', where: 'Sur le quai', fr: 'Il est neuf heures moins le quart.', en: 'It’s a quarter to nine.', v: 'm', ask: 'What time is it?', ok: 0, pick: [['8 h 45', ''], ['9 h 15', 'That would be *neuf heures et quart*.'], ['9 h 45', '*Moins*: before nine, not after.']] },
      { who: 'pharmacien', where: 'À la pharmacie', fr: 'Prenez deux gélules au milieu du repas.', en: 'Take two capsules in the middle of the meal.', ask: 'When do you take them?', ok: 1, pick: [['Before you eat', 'That would be *avant le repas*.'], ['While you are eating', ''], ['Two hours after the meal', '*Deux* is the number of capsules.']] },
      { who: 'douane', where: 'À Genève', fr: 'Ça vous fait septante-cinq francs.', en: 'That comes to 75 francs.', ask: 'How much is it?', ok: 2, pick: [['65 CHF', 'That would be *soixante-cinq*.'], ['95 CHF', 'That would be *nonante-cinq*.'], ['75 CHF', '']] },
      { who: 'policier', where: 'Au téléphone', fr: 'Une ambulance arrive. Ne raccrochez pas.', en: 'An ambulance is coming. Don’t hang up.', v: 'm', ask: 'What must you do?', ok: 0, pick: [['Stay on the line', ''], ['Hang up and wait', '*Ne… pas*: do not. *Raccrocher* is to hang up.'], ['Call the ambulance yourself', 'It is on its way: *une ambulance arrive*.']] },
    ],
  }),
  full('treizieme', 'treizieme', { head: 'A last poster, which waits for a name.', fr: 'La treizième affiche', en: 'Joseph has printed again. There are people on it this time, and there is room for one more place: yours.', note: ['Et vous, vous partez quand ?', 'And you, when do you leave?'] }),
);
