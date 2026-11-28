import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'City brochures, museum noticeboards, and neighbourhood itineraries pack opening hours, ticket discounts, and walking routes into compact lines. Practise scanning French schedules, catching weekly closure traps, and mapping a full day out.',
    'Dépliants touristiques, panneaux de musées et programmes de visite condensent horaires, tarifs réduits et trajets piétons. Entraînez-vous à repérer les jours de fermeture, les réductions et les étapes d’une belle journée en ville.',
  ),
  outcomes: [
    b('Read museum opening hours, late evenings, and last-entry rules', 'Lire les horaires de musées, nocturnes et heures de dernier accès'),
    b('Identify free admission rules, youth discounts, and city passes', 'Repérer gratuité, tarifs réduits et conditions de passe visite'),
    b('Follow walking directions and neighbourhood itinerary highlights', 'Suivre un itinéraire à pied et les points d’intérêt d’un quartier'),
    b('Plan a realistic day trip around booking notes and market times', 'Organiser une journée de visite selon les réservations et horaires locaux'),
  ],
};

const MUSEUM: Doc = {
  look: 'notice',
  title: b('Museum visitor board', 'Panneau d’information – Musée'),
  text: 'MUSÉE DES BEAUX-ARTS – Infos pratiques\n\nHoraires\nMercredi à lundi | 10 h – 18 h\nNocturne jeudi | jusqu’à 21 h\nFermé le mardi et le 1er mai\nDernier accès aux salles : 45 min avant la fermeture\n\nTarifs\nTarif plein | 12 €\nTarif réduit (étudiants, seniors +65 ans) | 8 €\nGratuit | moins de 26 ans et 1er dimanche du mois',
};

const WALK: Doc = {
  look: 'article',
  title: b('Morning walk – Vieux-Lyon', 'Balade du matin – Vieux-Lyon'),
  text: 'Itinéraire à pied : 2 h environ (niveau facile)\n\n9 h 30 : Rendez-vous place Saint-Jean, devant la cathédrale. Prenez la rue Saint-Jean vers le nord et entrez dans deux traboules ouvertes le matin (passage couvert entre deux cours).\n\n10 h 30 : Prenez le funiculaire à la station Vieux-Lyon jusqu’à Fourvière (trajet : 3 min, ticket métro valable). Profitez de la vue panoramique sur toute la ville.\n\n11 h 15 : Redescendez à pied par les jardins du Rosaire et faites une pause café rue du Bœuf.',
};

const DAYPLAN: Doc = {
  look: 'page',
  title: b('One day in Annecy', 'Une journée à Annecy'),
  text: 'Programme conseillé – Pass Ville 24 h (18 €)\n\nMatin (8 h 30 – 12 h) : Marché de la vieille ville (mardi, vendredi et dimanche), puis visite libre du château (inclus dans le Pass).\n\nMidi (12 h 30) : Croisière d’une heure sur le lac — réservation obligatoire au guichet du port avant 11 h.\n\nAprès-midi (14 h 30 – 17 h 30) : Location de vélo sur la piste du lac (-20 % avec le Pass Ville).\n\nEn cas de pluie : visite du Palais de l’Île et goûter dans un salon de thé.',
};

const C = 'rd-city-guides-itineraries';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['museum-hours-and-discounts', 'horaires-de-musees-et-tarifs'],
    b('Museum hours & ticket discounts', 'Horaires de musées et tarifs'),
    b('Scan French museum signs for opening days, late evenings, and discount prices.', 'Repérer les jours d’ouverture, nocturnes et tarifs réduits sur les panneaux de musées.'),
    [
      b('Spot weekly closure days and public-holiday exceptions', 'Repérer le jour de fermeture hebdomadaire et les jours fériés'),
      b('Calculate last entry using dernier accès', 'Calculer l’heure limite d’entrée avec dernier accès'),
      b('Tell apart tarif plein, tarif réduit, and gratuit', 'Distinguer tarif plein, tarif réduit et entrée gratuite'),
    ],
    13,
    [
      card(
        b('Reading a museum info board', 'Lire les infos pratiques d’un musée'),
        b(
          'In France, many public museums close on **Monday** or **Tuesday** (*fermé le mardi*). Look for **nocturne** (one late-opening evening per week) and **dernier accès** (when ticket desks stop letting visitors in). **Tarif plein** is the standard adult price; **tarif réduit** is the concession rate.',
          'En France, beaucoup de musées ferment le **lundi** ou le **mardi**. Cherchez la **nocturne** (soirée d’ouverture tardive) et le **dernier accès** (heure limite d’entrée). **Tarif plein** désigne le prix adulte normal et **tarif réduit** le tarif préférentiel.',
        ),
        {
          ex: [
            ['Le musée est fermé tous les mardis.', 'The museum is closed every Tuesday.'],
            ['Le jeudi, la nocturne dure jusqu’à vingt et une heures.', 'On Thursdays, late opening lasts until 9 p.m.'],
            ['L’entrée est gratuite le premier dimanche du mois.', 'Admission is free on the first Sunday of the month.'],
          ],
        },
      ),
      trap(
        b('Do not arrive 10 minutes before closing!', 'Attention au dernier accès !'),
        b(
          'If a museum closes at 18 h with **dernier accès 45 min avant**, the doors close to new visitors at **17 h 15**. Checking *dernier accès* saves a wasted trip across town.',
          'Si un musée ferme à 18 h avec un **dernier accès 45 min avant**, la billetterie ferme dès **17 h 15**. Vérifier cette ligne évite un déplacement inutile.',
        ),
      ),
      doc(
        MUSEUM,
        b('When can a 24-year-old visitor enter for free?', 'Quand un visiteur de 24 ans peut-il entrer gratuitement ?'),
        [
          b('Any open day, because entry is free under 26.', 'N’importe quel jour d’ouverture, car c’est gratuit pour les moins de 26 ans.'),
          b('Only on the first Sunday of the month.', 'Seulement le premier dimanche du mois.'),
          b('Only on Thursday evenings during nocturne.', 'Seulement le jeudi soir en nocturne.'),
          b('Never: they must pay the 8 € reduced rate.', 'Jamais : il doit payer le tarif réduit de 8 €.'),
        ],
        {
          explain: b('Under-26s enter free every open day; the 1st Sunday makes it free for everyone.', 'C’est gratuit tous les jours d’ouverture pour les moins de 26 ans ; le 1er dimanche concerne tout le monde.'),
        },
      ),
      doc(
        MUSEUM,
        b('On a normal Wednesday, what is the latest time you can enter the rooms?', 'Un mercredi normal, à quelle heure maximale peut-on entrer dans les salles ?'),
        [
          '17 h 15',
          '18 h 00',
          '20 h 15',
          '17 h 45',
        ],
        {
          explain: b('Closing is 18 h on Wednesday, and last entry is 45 minutes earlier: 17 h 15.', 'Le mercredi ferme à 18 h, et le dernier accès est 45 minutes avant, soit 17 h 15.'),
        },
      ),
      flash(
        b('Museum board terms', 'Vocabulaire des panneaux'),
        [
          ['tarif plein', b('full adult fare', 'prix normal sans réduction')],
          ['tarif réduit', b('concession / discount fare', 'prix diminué sur justificatif')],
          ['gratuit', b('free of charge', 'à 0 €')],
          ['la nocturne', b('late-evening opening', 'ouverture prolongée le soir')],
          ['dernier accès', b('last admission time', 'heure limite pour entrer')],
        ],
      ),
      sort(
        b('Sort each visitor situation for a Friday visit at 11 h.', 'Classez chaque visiteur pour une visite un vendredi à 11 h.'),
        [b('Pays 0 € (Free)', 'Gratuit (0 €)'), b('Pays 8 € or 12 €', 'Payant (8 € ou 12 €)')],
        [
          ['Un jeune de 22 ans', 0],
          ['Une lycéenne de 17 ans', 0],
          ['Un étudiant de 28 ans', 1],
          ['Une dame de 68 ans', 1],
          ['Un visiteur de 40 ans', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['fermé le mardi', b('closed on Tuesdays', 'fermeture hebdomadaire du mardi')],
          ['1er dimanche du mois', b('first Sunday of the month', 'premier dimanche chaque mois')],
          ['jusqu’à 21 h', b('until 9 p.m.', 'fermeture à vingt et une heures')],
          ['étudiants et seniors', b('students and seniors', 'public ayant droit au tarif réduit')],
        ],
      ),
      gap(
        P.complete,
        'Le jeudi soir, il y a une ___ jusqu’à 21 h, mais le musée est ___ le mardi.',
        [['nocturne'], ['fermé']],
        {
          choices: [
            ['nocturne', 'gratuit', 'matin'],
            ['fermé', 'ouvert', 'plein'],
          ],
          explain: b('Late Thursday evening is a nocturne; Tuesdays are closed (fermé).', 'Le jeudi soir propose une nocturne ; le mardi, le musée est fermé.'),
        },
      ),
      ord(
        P.order,
        'Le tarif réduit coûte huit euros pour les étudiants.',
        {
          tr: 'The concession ticket costs eight euros for students.',
          extra: ['gratuit'],
          explain: b('Subject (Le tarif réduit) + coûte huit euros + pour les étudiants.', 'Sujet (Le tarif réduit) + coûte huit euros + pour les étudiants.'),
        },
      ),
    ],
    [
      b('Check closed days first (often lundi or mardi in France).', 'Vérifiez d’abord le jour de fermeture (souvent lundi ou mardi).'),
      b('Subtract dernier accès from closing time to know your arrival cutoff.', 'Retirez le délai de dernier accès de l’heure de fermeture.'),
      b('tarif plein = full price; tarif réduit = discount; gratuit = free.', 'tarif plein = prix normal ; tarif réduit = réduction ; gratuit = sans frais.'),
    ],
    [
      ['la nocturne', b('late evening opening', 'ouverture tardive en soirée')],
      ['tarif plein', b('full price', 'tarif normal adulte')],
      ['tarif réduit', b('discount rate', 'prix réduit sur justificatif')],
      ['dernier accès', b('last entry', 'heure limite pour entrer')],
    ],
  ),

  lesson(
    C,
    2,
    ['neighbourhood-walks-and-maps', 'balades-de-quartier-et-itineraires'],
    b('Neighbourhood walks & itineraries', 'Balades de quartier et itinéraires'),
    b('Follow walking routes, local transit links, and scenic stops in a city guide.', 'Suivre un itinéraire piéton, les liaisons locales et les arrêts conseillés dans un guide.'),
    [
      b('Understand time stamps and walking durations in a guide', 'Lire les repères horaires et la durée d’un parcours'),
      b('Follow basic directional cues such as vers le nord and redescendez', 'Comprendre les indications comme vers le nord ou redescendez'),
      b('Recognise transport tips like ticket valable and vue panoramique', 'Repérer les infos pratiques comme ticket valable et vue panoramique'),
    ],
    13,
    [
      card(
        b('Reading a walking route', 'Lire un parcours de balade'),
        b(
          'French city guides structure walks with **rendez-vous** (meeting point), **niveau facile** (easy walk), compass cues (**vers le nord / sud / est / ouest**), and practical transit notes like **ticket métro valable** (a regular metro ticket works here too!).',
          'Les guides structurent les balades avec le lieu de **rendez-vous**, le **niveau facile**, les directions (**vers le nord / sud**) et les infos transport comme **ticket métro valable** (le billet normal fonctionne aussi !).',
        ),
        {
          ex: [
            ['Rendez-vous devant la cathédrale à neuf heures trente.', 'Meet in front of the cathedral at 9:30 a.m.'],
            ['Montez en funiculaire pour voir la vue panoramique.', 'Go up by funicular to see the panoramic view.'],
            ['Redescendez à pied par les jardins.', 'Walk back down through the gardens.'],
          ],
        },
      ),
      doc(
        WALK,
        b('How long is the funicular ride up to Fourvière?', 'Combien de temps dure le trajet en funiculaire jusqu’à Fourvière ?'),
        [
          '3 minutes',
          '2 heures',
          '45 minutes',
          '15 minutes',
        ],
        {
          explain: b('The text states: « trajet : 3 min, ticket métro valable ».', 'Le guide précise : « trajet : 3 min, ticket métro valable ».'),
        },
      ),
      doc(
        WALK,
        b('Do you need a special ticket for the funicular?', 'Faut-il acheter un billet spécial pour le funiculaire ?'),
        [
          b('No, a standard metro ticket is valid.', 'Non, un ticket de métro normal est valable.'),
          b('Yes, you must buy a pass at the cathedral.', 'Oui, il faut un billet spécial à la cathédrale.'),
          b('No, it is free before noon every day.', 'Non, c’est gratuit avant midi tous les jours.'),
          b('Yes, only cash tickets sold on board work.', 'Oui, seuls les billets achetés à bord fonctionnent.'),
        ],
        {
          explain: b('« Ticket métro valable » means your regular metro ticket covers the ride.', '« Ticket métro valable » veut dire que le titre de métro habituel suffit.'),
        },
      ),
      flash(
        b('Walking guide words', 'Mots d’itinéraire'),
        [
          ['le rendez-vous', b('starting / meeting point', 'point de départ du parcours')],
          ['vers le nord', b('heading north', 'en direction du nord')],
          ['une traboule', b('covered passage between courtyards', 'passage couvert typique de Lyon')],
          ['le funiculaire', b('hill railway / cable car', 'train court qui monte une colline')],
          ['une pause café', b('coffee break', 'arrêt pour boire un café')],
        ],
      ),
      pairs(
        P.match,
        [
          ['devant la cathédrale', b('in front of the cathedral', 'sur le parvis de la cathédrale')],
          ['à pied', b('on foot', 'en marchant')],
          ['la vue panoramique', b('panoramic view', 'grand point de vue sur la ville')],
          ['niveau facile', b('easy level', 'parcours accessible sans effort difficile')],
        ],
      ),
      gap(
        P.complete,
        'Prenez le funiculaire pour monter, puis ___ à ___ par les jardins.',
        [['redescendez'], ['pied']],
        {
          choices: [
            ['redescendez', 'fermez', 'payez'],
            ['pied', 'voiture', 'avion'],
          ],
          explain: b('Walk back down on foot: redescendez à pied.', 'On descend en marchant : redescendez à pied.'),
        },
      ),
      mc(
        P.best,
        [
          'Environ deux heures',
          'Toute la journée',
          'Trois minutes seulement',
          'Uniquement le soir',
        ],
        {
          fr: 'D’après le guide, combien de temps faut-il pour cette balade à pied ?',
          explain: b('The header says « Itinéraire à pied : 2 h environ ».', 'L’en-tête indique « Itinéraire à pied : 2 h environ ».'),
        },
      ),
      ord(
        P.order,
        'Prenez la rue Saint-Jean vers le nord puis faites une pause café.',
        {
          tr: 'Take Rue Saint-Jean heading north then have a coffee break.',
          extra: ['fermé'],
          explain: b('Imperative (Prenez) + street + direction (vers le nord) + puis faites une pause café.', 'Impératif (Prenez) + rue + direction (vers le nord) + puis faites une pause café.'),
        },
      ),
    ],
    [
      b('Walking itineraries list meeting spot, duration, and difficulty level upfront.', 'Les balades donnent point de départ, durée et niveau dès le début.'),
      b('vers le nord / sud / est / ouest gives walking compass orientation.', 'vers le nord / sud / est / ouest indique l’orientation du trajet.'),
      b('ticket métro valable = no special fare needed.', 'ticket métro valable = le titre de transport classique suffit.'),
    ],
    [
      ['un itinéraire', b('a route / itinerary', 'parcours tracé à suivre')],
      ['à pied', b('on foot', 'en marchant')],
      ['redescendre', b('to go back down', 'descendre vers le point bas')],
      ['valable', b('valid', 'accepté, utilisable')],
    ],
  ),

  lesson(
    C,
    3,
    ['day-itineraries-and-booking-tips', 'programmes-d-une-journee-et-conseils'],
    b('Day itineraries & booking tips', 'Programmes d’une journée et conseils'),
    b('Compare morning and afternoon slots, spot booking deadlines, and read bad-weather plans.', 'Organiser matin et après-midi, repérer les délais de réservation et lire les options en cas de pluie.'),
    [
      b('Distinguish included pass items from discounted add-ons', 'Distinguer visites incluses dans un pass et réductions'),
      b('Catch booking rules such as réservation obligatoire avant 11 h', 'Repérer une règle de réservation comme avant 11 h'),
      b('Read rainy-day alternatives and weekly market days', 'Comprendre les plans en cas de pluie et jours de marché'),
    ],
    13,
    [
      tip(
        b('Spotting conditions in a day planner', 'Repérer les conditions dans un programme'),
        b(
          'City pass brochures love short tags: **inclus** (0 € extra with the pass), **-20 %** (20% discount), **réservation obligatoire** (must book ahead), vs **visite libre** (walk right in, self-guided). Always read the **En cas de pluie** line just in case!',
          'Les dépliants utilisent des repères rapides : **inclus** (compris sans payer plus), **-20 %** (réduction), **réservation obligatoire** (inscription indispensable), contre **visite libre** (sans guide ni créneau). Lisez aussi **En cas de pluie** par prudence !',
        ),
      ),
      doc(
        DAYPLAN,
        b('Which days can you visit the old-town market in the morning?', 'Quels jours peut-on visiter le marché de la vieille ville le matin ?'),
        [
          b('Tuesday, Friday, and Sunday', 'Mardi, vendredi et dimanche'),
          b('Every day from 8:30 to noon', 'Tous les jours de 8 h 30 à midi'),
          b('Only Saturday and Sunday', 'Seulement samedi et dimanche'),
          b('Monday, Wednesday, and Friday', 'Lundi, mercredi et vendredi'),
        ],
        {
          explain: b('The text states in parentheses: « (mardi, vendredi et dimanche) ».', 'Le programme indique entre parenthèses : « (mardi, vendredi et dimanche) ».'),
        },
      ),
      doc(
        DAYPLAN,
        b('You have the 24h City Pass and arrive at the port at 11:45 for the 12:30 boat. What is the problem?', 'Vous avez le Pass 24 h et arrivez au port à 11 h 45 pour le bateau de 12 h 30. Quel est le problème ?'),
        [
          b('Booking at the ticket desk is mandatory before 11:00.', 'Il fallait réserver au guichet avant 11 h.'),
          b('The boat only sails on Tuesdays and Sundays.', 'Le bateau ne part que mardi et dimanche.'),
          b('The City Pass is not valid after midday.', 'Le Pass Ville n’est plus valable après midi.'),
          b('The boat trip takes three hours, not one hour.', 'La croisière dure trois heures, pas une heure.'),
        ],
        {
          explain: b('The brochure warns: « réservation obligatoire au guichet du port avant 11 h ».', 'Le texte précise : « réservation obligatoire au guichet du port avant 11 h ».'),
        },
      ),
      sort(
        b('Sort each detail from the Annecy day plan.', 'Classez chaque élément du programme d’Annecy.'),
        [b('Included / Discounted with Pass', 'Inclus ou réduit avec le Pass'), b('Rule or Backup Plan', 'Règle ou plan de secours')],
        [
          ['Visite libre du château', 0],
          ['Location de vélo à -20 %', 0],
          ['Réservation au guichet avant 11 h', 1],
          ['Marché mardi, vendredi, dimanche', 1],
          ['Palais de l’Île en cas de pluie', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['le guichet', b('ticket counter / booth', 'comptoir où l’on achète les billets')],
          ['en cas de pluie', b('in case of rain', 's’il pleut')],
          ['visite libre', b('self-guided visit', 'visite sans guide')],
          ['réservation obligatoire', b('booking required', 'il faut réserver avant')],
        ],
      ),
      gap(
        P.complete,
        'La location de vélo offre -20 % avec le Pass, et en cas de ___, on visite le Palais de l’Île.',
        [['pluie']],
        {
          choices: [['pluie', 'neige', 'soleil']],
          explain: b('« En cas de pluie » introduces the indoor backup plan.', '« En cas de pluie » annonce l’activité abritée.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('an afternoon snack / tea break', 'une petite pause sucrée l’après-midi'),
          b('a boat ticket', 'un billet de bateau'),
          b('a bicycle helmet', 'un casque de vélo'),
          b('a morning train', 'un train du matin'),
        ],
        {
          fr: 'Un goûter dans un salon de thé',
          explain: b('Un goûter is an afternoon snack, often cake or pastry with tea.', 'Le goûter est une pause sucrée de l’après-midi, souvent avec une boisson chaude.'),
        },
      ),
      ord(
        P.order,
        'La croisière dure une heure sur le lac après midi.',
        {
          tr: 'The cruise lasts one hour on the lake after noon.',
          extra: ['fermé'],
          explain: b('Subject (La croisière) + dure une heure + sur le lac + après midi.', 'Sujet (La croisière) + dure une heure + sur le lac + après midi.'),
        },
      ),
      write(
        b('Write a short day itinerary', 'Rédigez un petit programme de journée'),
        b('Write 25–45 words describing a simple one-day city itinerary (morning, midday, afternoon) with one opening hour or booking note.', 'Écrivez 25 à 45 mots pour présenter un programme simple sur une journée (matin, midi, après-midi) avec un horaire ou un conseil de réservation.'),
        25,
        45,
        [
          b('Cover morning, midday, and afternoon', 'Mentionner le matin, le midi et l’après-midi'),
          b('Include at least one time or day condition', 'Inclure au moins un horaire ou une condition'),
          b('Keep sentences clear and beginner-friendly', 'Garder des phrases simples et claires'),
        ],
        'Le matin, à 9 h, je visite le marché de la vieille ville. À midi, je fais une pause dans un petit café du port. L’après-midi, je loue un vélo et, en cas de pluie, je vais au musée !',
      ),
    ],
    [
      b('inclus = no extra fee; -20 % = 20% off; visite libre = self-guided.', 'inclus = sans supplément ; -20 % = réduction ; visite libre = sans guide.'),
      b('réservation obligatoire + time cutoff (avant 11 h) requires early action.', 'réservation obligatoire + limite horaire impose de réserver tôt.'),
      b('en cas de pluie points to indoor backup ideas.', 'en cas de pluie indique une solution de repli à l’abri.'),
    ],
    [
      ['le guichet', b('ticket window / desk', 'comptoir de vente des billets')],
      ['réservation obligatoire', b('booking required', 'inscription indispensable à l’avance')],
      ['en cas de pluie', b('if it rains', 's’il fait mauvais temps')],
      ['le goûter', b('afternoon tea / snack', 'collation sucrée vers 16 h')],
    ],
  ),
];

export default lessons;
