// A2 grammar, a workshop: depuis, pendant, il y a, dans, en, pour.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'depuis-combien-de-temps',
  memo: {
    title: b('Six little words for time', 'Six petits mots pour le temps'),
    body: b(
      'First ask yourself: is it **still going on**, is it **over**, or is it **for later**? Then choose in the table.\n\n**Depuis** goes with the present, because it is still true: J’**habite** ici depuis deux ans (I have lived here for two years). In the negative, the passé composé is possible: Je **n’ai pas dormi** depuis hier.\n\nAfter **depuis**, put a length of time (deux ans) or a starting point (2020, lundi). After **il y a** and **dans**, put a length of time.',
      'Posez-vous d’abord la question : est-ce que **ça continue**, est-ce que **c’est fini**, ou est-ce que **c’est pour plus tard** ? Puis choisissez dans le tableau.\n\n**Depuis** va avec le présent, parce que c’est encore vrai : J’**habite** ici depuis deux ans. À la forme négative, le passé composé est possible : Je **n’ai pas dormi** depuis hier.\n\nAprès **depuis**, on met une durée (deux ans) ou un point de départ (2020, lundi). Après **il y a** et **dans**, on met une durée.',
    ),
    table: {
      head: [b('Word', 'Mot'), b('What it says', 'Ce qu’il dit'), b('Example', 'Exemple')],
      rows: [
        ['depuis', b('it started before and it goes on', 'ça a commencé avant et ça continue'), 'Elle dort **depuis** midi.'],
        ['pendant', b('from the start to the end', 'du début à la fin'), 'J’ai dormi **pendant** dix heures.'],
        ['il y a', b('from a past event to now', 'entre un événement passé et maintenant'), 'J’ai mangé **il y a** une heure.'],
        ['dans', b('from now to a future event', 'entre maintenant et un événement futur'), 'Je pars **dans** une heure.'],
        ['en', b('the time you need to do it', 'le temps nécessaire pour le faire'), 'J’ai tout rangé **en** une heure.'],
        ['pour', b('the length of time you plan', 'la durée prévue'), 'Je pars **pour** un mois.'],
      ],
    },
    examples: [
      { fr: 'Je travaille ici **depuis** mars.', note: b('I still work here: present tense.', 'J’y travaille encore : verbe au présent.') },
      { fr: 'J’ai fini **en** dix minutes. Je pars **dans** dix minutes.', note: b('En: the time I needed. Dans: the time before I leave.', 'En : le temps nécessaire. Dans : le temps avant mon départ.') },
      { fr: '**Ça fait** un mois **que** je cours.', note: b('The same as: je cours depuis un mois.', 'C’est la même chose que : je cours depuis un mois.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('One hour, six meanings. What does each sentence say?', 'Une heure, six sens différents. Que dit chaque phrase ?'),
      pairs: [
        ['Il court depuis une heure.', b('It is 3 o’clock. He started running at 2, and he is still running.', 'Il est 15 h. Il a commencé à courir à 14 h, et il court encore.')],
        ['Il a couru pendant une heure.', b('He started running at 2 and stopped at 3.', 'Il a commencé à courir à 14 h et il s’est arrêté à 15 h.')],
        ['Il a appelé il y a une heure.', b('It is 3 o’clock. He called at 2.', 'Il est 15 h. Il a appelé à 14 h.')],
        ['Il appelle dans une heure.', b('It is 3 o’clock. He will call at 4.', 'Il est 15 h. Il va appeler à 16 h.')],
        ['Il a réparé son vélo en une heure.', b('He needed one hour, and now the bike works.', 'Le travail a pris une heure, et maintenant le vélo roule.')],
        ['Il vient pour une heure.', b('He plans to stay for one hour.', 'Il va rester une heure, c’est prévu.')],
      ],
      learn: b('Before a length of time, English **for** has three translations: **depuis** (it goes on), **pendant** (from start to end), **pour** (it is planned).', 'Devant une durée, trois mots à ne pas confondre : **depuis** (ça continue), **pendant** (du début à la fin), **pour** (c’est prévu).'),
    },
    {
      kind: 'categorize', prompt: b('Is it over, still going on, or for later?', 'C’est fini, ça continue, ou c’est pour plus tard ?'),
      buckets: [b('It is over', 'C’est fini'), b('It is still going on', 'Ça continue'), b('It is for later', 'C’est pour plus tard')],
      items: [
        { text: 'Il a plu pendant trois jours.', bucket: 0 }, { text: 'Elle a appelé il y a dix minutes.', bucket: 0 }, { text: 'J’ai préparé le repas en une heure.', bucket: 0 },
        { text: 'Elle habite ici depuis 2019.', bucket: 1 }, { text: 'Je cours depuis six mois.', bucket: 1 }, { text: 'Ils se connaissent depuis l’école.', bucket: 1 },
        { text: 'Le train part dans cinq minutes.', bucket: 2 }, { text: 'Je reviens dans une heure.', bucket: 2 }, { text: 'Ils se marient dans un mois.', bucket: 2 },
      ],
      explain: b('**Depuis** + present: it goes on. **Dans**: it has not started. **Il y a**, **pendant**, **en** + passé composé: it is over.', '**Depuis** + présent : ça continue. **Dans** : ça n’a pas commencé. **Il y a**, **pendant**, **en** + passé composé : c’est fini.'),
      learn: b('**Depuis** likes durations and starting points: depuis **deux ans**, depuis **lundi**, depuis **2019**, depuis **l’école**.', 'Après **depuis**, une durée ou un point de départ : depuis **deux ans**, depuis **lundi**, depuis **2019**, depuis **l’école**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Depuis, pendant or il y a?', 'Depuis, pendant ou il y a ?'), choices: ['depuis', 'pendant', 'il y a'],
      items: [
        { fr: 'Il pleut ___ ce matin.', a: 0, why: b('It is still raining: present + **depuis**.', 'Il pleut encore : présent + **depuis**.') },
        { fr: 'J’ai trouvé cette clé dans l’escalier ___ cinq minutes.', a: 2, why: b('A past event, five minutes before now: **il y a**.', 'Un événement passé, cinq minutes avant maintenant : **il y a**.') },
        { fr: 'Hier, j’ai attendu le bus ___ une heure.', a: 1, why: b('The whole wait, from start to end: **pendant**.', 'Toute l’attente, du début à la fin : **pendant**.') },
        { fr: 'Vous habitez ici ___ longtemps ?', a: 0, why: b('The person still lives here: present + **depuis**.', 'La personne habite encore ici : présent + **depuis**.') },
        { fr: 'Je suis malade ___ lundi.', a: 0, why: b('Still ill, and lundi is a starting point: **depuis**.', 'Toujours malade, et lundi est un point de départ : **depuis**.') },
        { fr: 'J’ai posté la lettre ___ trois jours.', a: 2, why: b('One past event, three days before today: **il y a**.', 'Un événement passé, trois jours avant aujourd’hui : **il y a**.') },
        { fr: 'Elle a parlé ___ tout le repas.', a: 1, why: b('From the start to the end of the meal: **pendant**.', 'Du début à la fin du repas : **pendant**.') },
        { fr: 'J’apprends le français ___ deux ans et je continue.', a: 0, why: b('It goes on: **depuis**.', 'Ça continue : **depuis**.') },
        { fr: 'Flora a acheté ce vélo sur Internet ___ un an.', a: 2, why: b('She bought it once, a year before now: **il y a**.', 'Elle l’a acheté une fois, un an avant maintenant : **il y a**.') },
        { fr: 'J’ai travaillé à Genève ___ quinze ans en tout.', a: 1, why: b('**En tout**: we count the whole time, and it is over: **pendant**.', '**En tout** : on compte toute la durée, et c’est fini : **pendant**.') },
      ],
      learn: b('**Ago** comes after the time, **il y a** comes before it: two days ago, **il y a deux jours**.', '**Il y a** se place toujours devant la durée : **il y a deux jours**, il y a dix ans, il y a longtemps.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Ousmane lives in Marseille. He writes to a friend in Abidjan. Complete his email.', 'Ousmane habite à Marseille. Il écrit à une amie d’Abidjan. Complétez son mail.'),
      text: 'Objet : une grande nouvelle\n\nSalut Fanta,\n\nOn ne s’est pas vus ___ un an, alors voici les nouvelles : je vais courir Marseille-Cassis ! C’est une course de vingt kilomètres, avec une grande montée.\n\nJ’ai acheté de bonnes chaussures ___ deux mois et je m’entraîne ___ ce jour-là. La première fois, je suis rentré en bus… Mais dimanche dernier, j’ai couru ___ deux heures sans m’arrêter !\n\nLa course est ___ trois semaines. Les meilleurs font les vingt kilomètres ___ une heure. Moi, je voudrais surtout arriver avant la nuit.\n\nTu veux venir me voir ? Viens ___ une semaine : j’ai un grand canapé.\n\nÀ bientôt,\nOusmane',
      gaps: [
        { a: 'depuis', o: ['depuis', 'il y a', 'dans'], why: b('The year without seeing each other goes on until today: **depuis**. With a negative, the passé composé is possible.', 'Cette année sans se voir dure jusqu’à aujourd’hui : **depuis**. Avec une négation, le passé composé est possible.') },
        { a: 'il y a', o: ['il y a', 'depuis', 'dans'], why: b('He bought the shoes once, two months before today: **il y a**.', 'Il a acheté les chaussures une fois, deux mois avant aujourd’hui : **il y a**.') },
        { a: 'depuis', o: ['depuis', 'pendant', 'il y a'], why: b('Verb in the present, and a starting point (ce jour-là): **depuis**.', 'Le verbe est au présent, et ce jour-là est un point de départ : **depuis**.') },
        { a: 'pendant', o: ['pendant', 'depuis', 'dans'], why: b('Last Sunday, from start to end: **pendant** deux heures.', 'Dimanche dernier, du début à la fin : **pendant** deux heures.') },
        { a: 'dans', o: ['dans', 'il y a', 'en'], why: b('The race is still to come: **dans** trois semaines.', 'La course n’a pas encore eu lieu : **dans** trois semaines.') },
        { a: 'en', o: ['en', 'dans', 'depuis'], why: b('The time they need to run it: **en** une heure.', 'C’est le temps nécessaire pour faire la course : **en** une heure.') },
        { a: 'pour', o: ['pour', 'depuis', 'en'], why: b('The time Fanta may plan to stay: **pour** une semaine.', 'C’est la durée prévue de la visite : **pour** une semaine.') },
      ],
      learn: b('**Je le fais en dix minutes**: ten minutes of work. **Je le fais dans dix minutes**: I have not started yet.', '**Je le fais en dix minutes** : dix minutes de travail. **Je le fais dans dix minutes** : je n’ai pas encore commencé.'),
    },
    {
      kind: 'order', prompt: b('At the training session, a runner is proud of herself. Build her sentence. One word is not needed.', 'À l’entraînement, une coureuse est fière d’elle. Construisez sa phrase. Un mot est en trop.'),
      words: ['Ça fait', 'un an', 'que', 'je', 'ne', 'fume', 'plus'], extra: ['depuis'], tr: 'I have not smoked for a year.',
      explain: b('**Ça fait un an que** already means depuis un an: do not use both.', '**Ça fait un an que** veut déjà dire depuis un an : on n’emploie pas les deux.'),
      learn: b('**Ça fait deux ans que** j’habite ici = **Il y a deux ans que** j’habite ici = J’habite ici **depuis deux ans**.', 'Trois phrases, un seul sens : **Ça fait deux ans que** j’habite ici, **il y a deux ans que** j’habite ici, j’habite ici **depuis deux ans**.'),
    },
    {
      kind: 'rewrite', prompt: b('Finish each sentence. Use each word once: depuis, dans, il y a, en.', 'Terminez chaque phrase. Employez chaque mot une fois : depuis, dans, il y a, en.'),
      rounds: [
        { from: 'J’ai commencé le piano en 2024 et je continue.', start: 'Je fais du piano', answers: ['depuis 2024', 'depuis l’année 2024'], why: b('It goes on, and 2024 is the starting point: **depuis 2024**.', 'Ça continue, et 2024 est le point de départ : **depuis 2024**.') },
        { from: 'Il est 8 h. Le train part à 8 h 10.', start: 'Le train part', answers: ['dans dix minutes', 'dans 10 minutes', 'dans 10 min'], why: b('Ten minutes between now and the departure: **dans**.', 'Dix minutes entre maintenant et le départ : **dans**.') },
        { from: 'Il est 15 h. Eva a appelé à 14 h.', start: 'Eva a appelé', answers: ['il y a une heure', 'il y a 1 heure', 'il y a 1 h'], why: b('One hour between the call and now: **il y a**.', 'Une heure entre l’appel et maintenant : **il y a**.') },
        { from: 'Lundi matin, Olga commence à peindre sa chambre. Mardi soir, tout est fini.', start: 'Olga a peint sa chambre', answers: ['en deux jours', 'en 2 jours', 'en quarante-huit heures', 'en 48 heures', 'en 48 h'], why: b('The time she needed to do the whole job: **en deux jours**.', 'C’est le temps nécessaire pour finir le travail : **en deux jours**.') },
      ],
      learn: b('**Dans** looks ahead, **il y a** looks back: le bus passe **dans** cinq minutes, le bus est passé **il y a** cinq minutes.', '**Dans** regarde devant, **il y a** regarde derrière : le bus passe **dans** cinq minutes, le bus est passé **il y a** cinq minutes.'),
    },
    {
      kind: 'talk', who: 'Odile, une voisine', prompt: b('Four weeks later, Ousmane arrives at the start of the race. Answer for him.', 'Quatre semaines plus tard, Ousmane arrive au départ de la course. Répondez à sa place.'),
      scene: b('How strange: the street is empty. There is only a lady with her shopping bag.', 'C’est bizarre : la rue est vide. Il y a seulement une dame avec son sac de courses.'),
      turns: [
        { them: 'Bonjour ! Vous cherchez quelque chose ?' },
        { say: ['Oui, le départ de la course. Je m’entraîne depuis trois mois !', 'Oui, le départ de la course. Je m’entraîne il y a trois mois !', 'Oui, le départ de la course. Je m’entraîne dans trois mois !'], why: b('He still trains: present + **depuis**.', 'Il s’entraîne encore : présent + **depuis**.') },
        { them: 'La course ? Mais c’est fini, Monsieur ! C’était dimanche dernier.' },
        { say: ['Quoi ? Ils ont couru il y a une semaine ?', 'Quoi ? Ils ont couru depuis une semaine ?', 'Quoi ? Ils ont couru dans une semaine ?'], why: b('Dimanche dernier is in the past: **il y a** une semaine.', 'Dimanche dernier, c’est le passé : **il y a** une semaine.') },
        { them: 'Eh oui ! Et vous êtes prêt pour vingt kilomètres ?' },
        { say: ['Oui, hier, j’ai fait vingt kilomètres en deux heures !', 'Oui, hier, j’ai fait vingt kilomètres dans deux heures !', 'Oui, hier, j’ai fait vingt kilomètres depuis deux heures !'], why: b('The time he needed to finish: **en** deux heures.', 'Le temps nécessaire pour arriver au bout : **en** deux heures.') },
        { them: 'Bravo ! Il y a une autre belle course à Genève, la course de l’Escalade. C’est début décembre.' },
        { say: ['Nous sommes début novembre : c’est dans un mois. Parfait !', 'Nous sommes début novembre : c’est il y a un mois. Parfait !', 'Nous sommes début novembre : c’est depuis un mois. Parfait !'], why: b('From now (November) to a future event (December): **dans** un mois.', 'De maintenant (novembre) à un événement futur (décembre) : **dans** un mois.') },
        { them: 'Et vous avez un hôtel, là-bas ?' },
        { say: ['Non, mais ma sœur m’invite chez elle pour trois jours.', 'Non, mais ma sœur m’invite chez elle depuis trois jours.', 'Non, mais ma sœur m’invite chez elle il y a trois jours.'], why: b('The planned length of the visit: **pour** trois jours.', 'La durée prévue de la visite : **pour** trois jours.') },
      ],
      learn: b('To ask how long something has been going on, use the present: **Depuis combien de temps habitez-vous ici ?**', 'Pour une situation qui continue, la question est au présent : **Depuis combien de temps habitez-vous ici ?**'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Fatima est dentiste. Elle travaille dans ce cabinet ___ 2015.', options: ['depuis', 'pendant', 'il y a', 'dans'], point: b('Depuis + starting point', 'Depuis + point de départ'), why: b('Verb in the present, and a starting point (2015): **depuis**.', 'Le verbe est au présent, et 2015 est un point de départ : **depuis**.') },
      { task: 'gap', level: 'A2', fr: 'Attendez un peu : le prochain bus arrive ___ cinq minutes.', options: ['dans', 'il y a', 'depuis', 'pendant'], point: b('Dans + future event', 'Dans + événement futur'), why: b('The bus is not here yet: **dans** cinq minutes.', 'Le bus n’est pas encore là : **dans** cinq minutes.') },
      { task: 'same', level: 'A2', fr: '**Édouard a mis trois jours pour lire ce roman.**', options: ['Édouard a lu ce roman en trois jours.', 'Édouard a lu ce roman il y a trois jours.', 'Édouard lit ce roman depuis trois jours.', 'Édouard va lire ce roman dans trois jours.'], point: b('En: the time you need', 'En : le temps nécessaire'), why: b('**Mettre trois jours pour** = the time needed: **en** trois jours.', '**Mettre trois jours pour**, c’est le temps nécessaire : **en** trois jours.') },
      { task: 'situation', level: 'A2', fr: 'Vous arrivez à l’hôtel ce soir et vous partez après-demain. Vous dites à la réception :', options: ['Je voudrais une chambre pour deux nuits.', 'Je voudrais une chambre depuis deux nuits.', 'Je voudrais une chambre il y a deux nuits.', 'Je voudrais une chambre en deux nuits.'], point: b('Pour: a planned length of time', 'Pour : une durée prévue'), why: b('You plan to stay two nights: **pour** deux nuits.', 'Vous prévoyez de rester deux nuits : **pour** deux nuits.') },
      { task: 'error', level: 'A2', fr: '[[Nous avons visité]] [[Marseille]] [[depuis deux ans]], [[au printemps]].', answer: 2, fix: 'il y a deux ans', point: b('Il y a + past event', 'Il y a + événement passé'), why: b('One visit, in the past, and it is over: **il y a** deux ans.', 'Une visite passée, et c’est fini : **il y a** deux ans.') },
    ],
  },
};

export default drill;
