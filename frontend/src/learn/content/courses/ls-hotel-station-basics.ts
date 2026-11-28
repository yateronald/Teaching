import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Train stations and hotel desks pack vital information into fast greetings and loudspeaker announcements. Learn to pick out platform letters and numbers, departure times, floor levels, breakfast hours, and spelled-out Wi-Fi passwords right away.',
    'En gare comme à la réception d’un hôtel, les informations essentielles tombent vite dans les annonces et les phrases d’accueil. Apprenez à repérer numéro de voie, horaire, étage, horaires du petit déjeuner et code Wi-Fi sans hésiter.',
  ),
  outcomes: [
    b('Pick out train destinations, departure times, platforms (voie/quai), and delays', 'Repérer destination, heure de départ, numéro de voie/quai et retard en gare'),
    b('Catch hotel room numbers, French floor numbering, and elevator directions', 'Saisir numéro de chambre, étage à la française et direction de l’ascenseur'),
    b('Decode breakfast hours, key-card check-out times, and luggage storage', 'Comprendre horaires du petit déjeuner, heure de départ et consigne à bagages'),
    b('Follow spoken Wi-Fi network names and lowercase/uppercase password cues', 'Noter sans erreur le nom du réseau Wi-Fi et les précisions minuscules/majuscules'),
  ],
};

const STATION_PA: Doc = {
  look: 'notice',
  title: b('Station announcement transcript', 'Transcription – Annonce en gare'),
  text: 'Annonce SNCF : Mesdames, messieurs, votre attention s’il vous plaît. Le train TER numéro 8642 à destination de Tours, départ prévu à neuf heures vingt-cinq, partira voie quatre. Il desservira Saint-Pierre-des-Corps. Les voyageurs sont priés de monter en voiture deux ou trois.',
};

const HOTEL_CHECKIN: Doc = {
  look: 'notice',
  title: b('Reception transcript – Check-in', 'Transcription – Arrivée à la réception'),
  text: 'Réceptionniste : Bonsoir monsieur ! Voici votre carte magnétique pour la chambre 312, au troisième étage. L’ascenseur se trouve au fond du couloir, à gauche. Le petit déjeuner est servi au rez-de-chaussée, de sept heures à dix heures du matin.',
};

const HOTEL_WIFI: Doc = {
  look: 'sms',
  title: b('Reception transcript – Wi-Fi & luggage', 'Transcription – Wi-Fi et bagages'),
  text: 'Réceptionniste : Pour vous connecter, choisissez le réseau Hotel-Lumiere. Le mot de passe est bienvenue2026, tout en minuscules et sans espace. Demain matin, il faut libérer la chambre avant onze heures, mais notre consigne à bagages est gratuite toute la journée !',
};

const C = 'ls-hotel-station-basics';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['hotel-station-platforms-times', 'gare-hotel-quais-horaires'],
    b('Station announcements, platforms & times', 'Annonces en gare, voies et horaires'),
    b('Pick out destinations, platforms, car numbers, and delays in French station announcements.', 'Repérer destination, voie, numéro de voiture et retard dans les annonces de gare.'),
    [
      b('Tell apart à destination de (going to) and en provenance de (arriving from)', 'Distinguer à destination de et en provenance de'),
      b('Catch platform labels (voie / quai) and carriage numbers (voiture)', 'Repérer les numéros de voie, de quai et de voiture'),
      b('Understand delay announcements (retard estimé de dix minutes)', 'Comprendre les annonces de retard (retard estimé de…)'),
    ],
    13,
    [
      card(
        b('How French station announcements are built', 'La structure d’une annonce en gare'),
        b(
          'Train announcements follow a clear order: **train type + destination** (**Le TGV à destination de Lyon**), **scheduled time** (**départ prévu à 14 h 18**), and **platform** (**voie G** or **quai numéro 4**). Watch for **en provenance de** (arriving from), **avec un retard de…** (delayed by…), and **à l’heure** (on time).',
          'Les annonces en gare suivent presque toujours le même ordre : **type de train + destination** (**à destination de…**), **horaire** (**départ prévu à…**) et **voie / quai**. Repérez aussi **en provenance de** (qui arrive de), **avec un retard de…** et **à l’heure**.',
        ),
        {
          ex: [
            ['Le TGV à destination de Nantes partira voie C à dix heures quarante.', 'The TGV bound for Nantes will depart from platform C at 10:40.'],
            ['Le train en provenance de Lille est annoncé avec dix minutes de retard.', 'The train arriving from Lille is announced with a 10-minute delay.'],
          ],
        },
      ),
      flash(
        b('Train station listening cues', 'Mots clés des annonces en gare'),
        [
          ['à destination de', b('bound for / going to', 'en direction de cette ville')],
          ['en provenance de', b('arriving from', 'qui vient de cette ville')],
          ['la voie / le quai', b('track / platform', 'emplacement d’embarquement du train')],
          ['la voiture', b('train carriage / car', 'wagon du train indiqué sur le billet')],
          ['un retard de…', b('a delay of…', 'temps d’attente supplémentaire')],
        ],
      ),
      doc(
        STATION_PA,
        b('Which platform and carriages should passengers for Tours look for?', 'Quelle voie et quelles voitures concernent les voyageurs pour Tours ?'),
        [
          b('Platform 4, carriages 2 or 3, departing at 9:25', 'Voie 4, voitures 2 ou 3, départ à 9 h 25'),
          b('Platform 2, carriage 4, departing at 8:25', 'Voie 2, voiture 4, départ à 8 h 25'),
          b('Platform 3, carriage 8, departing at 9:42', 'Voie 3, voiture 8, départ à 9 h 42'),
          b('Platform 6, carriage 1, delayed by 25 minutes', 'Voie 6, voiture 1, avec 25 minutes de retard'),
        ],
        {
          explain: b('The PA specifies: « départ prévu à neuf heures vingt-cinq, partira voie quatre » and « monter en voiture deux ou trois ».', 'L’annonce précise 9 h 25, voie 4, et voitures 2 ou 3.'),
        },
      ),
      mc(
        P.best,
        [
          'Le train qui vient de Marseille aura 15 minutes de retard sur la voie B.',
          'Le train pour Marseille part à l’heure sur la voie B.',
          'Le train pour Marseille part avec 15 minutes d’avance.',
          'La voie B est fermée jusqu’à demain matin.',
        ],
        {
          fr: 'Vous entendez : « Le TGV en provenance de Marseille entrera en gare voie B avec quinze minutes de retard. » Que comprenez-vous ?',
          explain: b('en provenance de = coming from; quinze minutes de retard = 15 minutes late.', '« En provenance de » signifie qu’il arrive de Marseille, avec 15 minutes de retard.'),
        },
      ),
      sort(
        b('Sort each phrase: Platform & train car or Time & schedule?', 'Classez : voie et voiture ou horaire et retard ?'),
        [b('Platform & carriage', 'Voie et voiture'), b('Time & delay', 'Horaire et retard')],
        [
          ['Voie quatre', 0],
          ['Départ prévu à huit heures dix', 1],
          ['En voiture six', 0],
          ['Quinze minutes de retard', 1],
          ['Sur le quai B', 0],
          ['Le train est à l’heure', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['à l’heure', b('on time', 'sans aucun retard')],
          ['avoir du retard', b('to be delayed / late', 'arriver ou partir après l’heure prévue')],
          ['en provenance de', b('arriving from', 'qui arrive de')],
          ['à destination de', b('going to / bound for', 'qui part vers')],
          ['le panneau d’affichage', b('departure board', 'écran indiquant voies et horaires')],
        ],
      ),
      gap(
        P.complete,
        'Le train pour Bordeaux ___ à dix heures quinze, ___ numéro sept.',
        [['part'], ['voie']],
        {
          choices: [
            ['part', 'dort', 'mange'],
            ['voie', 'table', 'chambre'],
          ],
          explain: b('Le train part à [time], voie numéro sept (from platform 7).', '« Le train part à… » annonce le départ et « voie numéro sept » le quai.'),
        },
      ),
      ord(
        P.order,
        'Le train pour Lyon part voie huit à midi.',
        {
          tr: 'The train to Lyon leaves from platform eight at noon.',
          extra: ['valise'],
          explain: b('Subject (Le train pour Lyon) + verb (part) + platform (voie huit) + time (à midi).', 'Sujet + verbe « part » + voie + heure.'),
        },
      ),
    ],
    [
      b('à destination de = bound for; en provenance de = arriving from.', 'à destination de = vers ; en provenance de = en venant de.'),
      b('voie = track/platform; voiture = train carriage/car (not a road car!).', 'voie = quai d’embarquement ; voiture = wagon du train.'),
      b('Listen for the number right after retard (cinq, dix, quinze minutes).', 'Repérez le chiffre juste après le mot retard.'),
    ],
    [
      ['à destination de', b('bound for', 'en direction de')],
      ['en provenance de', b('arriving from', 'venant de')],
      ['la voie', b('platform / track', 'quai du train')],
      ['la voiture', b('train carriage', 'wagon numéroté')],
      ['avoir du retard', b('to be delayed', 'avoir du temps de retard')],
    ],
  ),

  lesson(
    C,
    2,
    ['hotel-station-checkin-rooms', 'gare-hotel-reception-chambres'],
    b('Hotel check-in, floors & breakfast', 'Réception d’hôtel, étages et petit déjeuner'),
    b('Catch room numbers, French floor levels, elevator directions, and breakfast hours at check-in.', 'Comprendre numéro de chambre, étage, ascenseur et horaires du petit déjeuner à l’arrivée.'),
    [
      b('Count French floors accurately from le rez-de-chaussée upwards', 'Compter les étages à la française à partir du rez-de-chaussée'),
      b('Follow quick desk directions: au fond du couloir, à gauche, en face de', 'Suivre les indications rapides : au fond du couloir, à gauche, en face de'),
      b('Catch breakfast hours and dining room location', 'Saisir les horaires et le lieu du petit déjeuner'),
    ],
    13,
    [
      card(
        b('At the hotel reception desk', 'L’accueil à la réception de l’hôtel'),
        b(
          'At check-in, staff speak quickly as they hand over your key: **Voici votre carte magnétique** (key card), **chambre 208 au deuxième étage** (room 208 on the 2nd floor), **l’ascenseur est au fond à droite** (the elevator is at the back on the right), and **le petit déjeuner est servi de 7 h à 10 h**.',
          'À la réception, on vous donne les infos essentielles d’un bloc : **Voici votre carte magnétique**, **chambre 208 au deuxième étage**, **l’ascenseur est au fond à droite** et **le petit déjeuner est servi de 7 h à 10 h**.',
        ),
        {
          ex: [
            ['Votre chambre est la 104, au premier étage à gauche.', 'Your room is 104, on the first floor on the left.'],
            ['Le petit déjeuner est compris et commence à sept heures.', 'Breakfast is included and starts at seven o’clock.'],
          ],
        },
      ),
      trap(
        b('Watch out: le rez-de-chaussée vs le premier étage!', 'Piège classique : le rez-de-chaussée et les étages'),
        b(
          'In France, the street level is **le rez-de-chaussée** (abbreviated **RDC** or button **0** in the elevator). **Le premier étage** (button **1**) is one level above the street—what North Americans call the 2nd floor! So **chambre 312** is on **le troisième étage** (button **3**).',
          'En France, le niveau de la rue est **le rez-de-chaussée** (bouton **0** dans l’ascenseur). **Le premier étage** (bouton **1**) est le niveau juste au-dessus. La **chambre 312** se trouve donc au **troisième étage** (bouton **3**).',
        ),
      ),
      doc(
        HOTEL_CHECKIN,
        b('Where is the elevator and when is breakfast served?', 'Où se trouve l’ascenseur et à quelle heure sert-on le petit déjeuner ?'),
        [
          b('Elevator at the end of the corridor on the left; breakfast on the ground floor from 7 to 10 a.m.', 'Ascenseur au fond du couloir à gauche ; petit déjeuner au rez-de-chaussée de 7 h à 10 h'),
          b('Elevator on the third floor on the right; breakfast from 6 to 9 a.m.', 'Ascenseur au troisième étage à droite ; petit déjeuner de 6 h à 9 h'),
          b('No elevator in the building; breakfast served directly in room 312', 'Pas d’ascenseur ; petit déjeuner servi en chambre 312'),
          b('Elevator near the entrance on the right; breakfast until noon', 'Ascenseur à l’entrée à droite ; petit déjeuner jusqu’à midi'),
        ],
        {
          explain: b('« L’ascenseur se trouve au fond du couloir, à gauche » and « au rez-de-chaussée, de sept heures à dix heures ».', 'L’ascenseur est au fond à gauche, et le petit déjeuner au RDC de 7 h à 10 h.'),
        },
      ),
      dlg(
        b('Checking into your room', 'Enregistrement à l’hôtel'),
        b('Confirm your booking and pick the right questions for the desk clerk.', 'Confirmez votre réservation et posez les bonnes questions à la réception.'),
        [['Réceptionniste', 'f'], ['Vous', 'm2']],
        [
          [0, 'Bonsoir ! Vous avez une réservation à quel nom ?', 'Good evening! Under what name do you have a reservation?'],
          [1, {
            options: [
              'Bonsoir ! Au nom de Martin, pour deux nuits.',
              'Oui, le rez-de-chaussée est à gauche.',
              'Je suis deux cartes magnétiques.',
            ],
            explain: b('Give your family name with « Au nom de… » + length of stay.', 'On donne son nom avec « Au nom de… » et la durée du séjour.'),
          }],
          [0, 'Parfait monsieur Martin. Chambre 205 au deuxième étage. L’ascenseur est juste en face.', 'Perfect Mr Martin. Room 205 on the second floor. The elevator is right opposite.'],
          [1, {
            options: [
              'Merci ! Et le petit déjeuner commence à quelle heure demain ?',
              'D’accord, je prends le train voie deux.',
              'Non, ma valise est au troisième.',
            ],
            explain: b('Ask naturally about breakfast hours with « commence à quelle heure ? ».', 'Question pratique classique : demander l’heure du petit déjeuner.'),
          }],
          [0, 'Dès six heures trente dans la salle près de l’entrée. Bonne nuit !', 'From 6:30 in the room near the entrance. Good night!'],
        ],
      ),
      pairs(
        P.match,
        [
          ['le rez-de-chaussée', b('ground floor (level 0)', 'niveau de la rue, bouton 0')],
          ['l’ascenseur', b('elevator / lift', 'cabine pour monter aux étages')],
          ['la carte magnétique', b('electronic key card', 'carte servant à ouvrir la chambre')],
          ['au fond du couloir', b('at the end of the hallway', 'tout au bout du passage')],
          ['en face de', b('opposite / right across from', 'devant, de l’autre côté')],
        ],
      ),
      gap(
        P.complete,
        'Votre ___ est au deuxième ___, juste en face de l’ascenseur.',
        [['chambre'], ['étage']],
        {
          choices: [
            ['chambre', 'gare', 'voie'],
            ['étage', 'billet', 'matin'],
          ],
          explain: b('chambre (room) + deuxième étage (2nd floor).', 'La chambre se situe au deuxième étage.'),
        },
      ),
      mc(
        P.best,
        [
          'Il faut monter au niveau 1 dans l’ascenseur et tourner à droite.',
          'Il faut rester au niveau 0 et sortir dans la rue.',
          'Il faut prendre l’escalier jusqu’au troisième niveau.',
          'La chambre se trouve à côté de la gare.',
        ],
        {
          fr: 'On vous dit : « Chambre 108, au premier étage à droite. » Que faites-vous ?',
          explain: b('Premier étage corresponds to elevator button 1 (one floor above the ground floor).', 'Le premier étage correspond au bouton 1 de l’ascenseur.'),
        },
      ),
      ord(
        P.order,
        'Votre chambre est au troisième étage à droite.',
        {
          tr: 'Your room is on the third floor on the right.',
          extra: ['gare'],
          explain: b('Votre chambre + est + au troisième étage + à droite.', 'Emplacement donné dans l’ordre : étage puis côté.'),
        },
      ),
    ],
    [
      b('le rez-de-chaussée = level 0; le premier étage = level 1 above the street.', 'le rez-de-chaussée = niveau 0 ; le premier étage = niveau 1.'),
      b('Room numbers usually show the floor in their first digit (312 -> 3e étage).', 'Le premier chiffre du numéro de chambre indique l’étage (312 -> 3e étage).'),
      b('au fond du couloir = at the end of the hall; en face de = opposite.', 'au fond du couloir = tout au bout ; en face de = juste devant.'),
    ],
    [
      ['le rez-de-chaussée', b('ground floor (0)', 'niveau de l’entrée sur rue')],
      ['l’étage', b('floor / storey', 'niveau au-dessus du rez-de-chaussée')],
      ['l’ascenseur', b('elevator / lift', 'appareil pour monter')],
      ['la carte magnétique', b('key card', 'carte d’accès à la chambre')],
      ['le petit déjeuner', b('breakfast', 'repas du matin')],
    ],
  ),

  lesson(
    C,
    3,
    ['hotel-station-wifi-checkout', 'gare-hotel-wifi-depart'],
    b('Wi-Fi codes, check-out & luggage storage', 'Code Wi-Fi, départ et consigne à bagages'),
    b('Catch spoken Wi-Fi network names, lowercase/uppercase instructions, check-out times, and bag check options.', 'Noter le réseau Wi-Fi, les minuscules/majuscules, l’heure de départ et la consigne à bagages.'),
    [
      b('Understand spelling cues: en minuscules, en majuscules, sans espace', 'Comprendre les précisions : en minuscules, en majuscules, sans espace'),
      b('Catch check-out deadlines (libérer la chambre avant 11 h) and minibar checks', 'Saisir l’heure limite de départ et les questions sur le minibar'),
      b('Use station or hotel luggage storage (la consigne à bagages)', 'Demander et comprendre le service de consigne à bagages'),
    ],
    13,
    [
      card(
        b('Catching Wi-Fi and check-out details', 'Noter le Wi-Fi et préparer son départ'),
        b(
          'When asking for Wi-Fi, listen for **le réseau** (network name), **le mot de passe** (password), **tout en minuscules** (all lowercase), **en majuscules** (uppercase), **un tiret** (a hyphen `-`), and **sans espace** (no spaces). Before leaving, catch **libérer la chambre avant…** (check out before…) and **la consigne à bagages** (luggage storage).',
          'Pour le Wi-Fi, repérez **le réseau**, **le mot de passe**, **tout en minuscules**, **en majuscules**, **un tiret** (`-`) et **sans espace**. Pour le départ, écoutez **libérer la chambre avant…** et **la consigne à bagages**.',
        ),
        {
          ex: [
            ['Le mot de passe est tout en minuscules, sans espace.', 'The password is all lowercase, with no spaces.'],
            ['Vous pouvez laisser vos valises à la consigne jusqu’à dix-huit heures.', 'You can leave your suitcases at luggage storage until 6 p.m.'],
          ],
        },
      ),
      flash(
        b('Wi-Fi & check-out vocabulary', 'Lexique Wi-Fi et départ'),
        [
          ['le réseau', b('Wi-Fi network name', 'nom de connexion affiché')],
          ['le mot de passe', b('password', 'code secret pour se connecter')],
          ['en minuscules', b('in lowercase letters', 'en petites lettres')],
          ['libérer la chambre', b('to check out / vacate the room', 'quitter la chambre et rendre la clé')],
          ['la consigne à bagages', b('luggage storage / left luggage', 'lieu sûr pour déposer ses valises')],
        ],
      ),
      doc(
        HOTEL_WIFI,
        b('How should you enter the password, and what happens to your bags after 11 a.m.?', 'Comment taper le mot de passe, et que faire de vos bagages après 11 h ?'),
        [
          b('Type bienvenue2026 in lowercase with no space; leave bags at the free luggage room all day.', 'Taper bienvenue2026 en minuscules sans espace ; laisser les bagages à la consigne gratuite toute la journée.'),
          b('Type BIENVENUE 2026 in uppercase; carry bags to the station before 10 a.m.', 'Taper BIENVENUE 2026 en majuscules ; emporter ses sacs avant 10 h.'),
          b('Type the room number as password; pay extra to stay until 18:00.', 'Entrer le numéro de chambre ; payer un supplément pour la consigne.'),
          b('Ask for a new password every morning before breakfast.', 'Demander un nouveau code chaque matin avant le petit déjeuner.'),
        ],
        {
          explain: b('« bienvenue2026, tout en minuscules et sans espace » + « consigne à bagages est gratuite toute la journée ».', 'Le code s’écrit en minuscules sans espace, et la consigne est gratuite toute la journée.'),
        },
      ),
      mc(
        P.best,
        [
          'Elle demande si vous avez consommé quelque chose dans le minibar avant de clôturer la note.',
          'Elle vous propose une boisson gratuite pour le trajet en train.',
          'Elle dit que votre carte bancaire ne fonctionne pas.',
          'Elle demande à quelle heure vous êtes arrivé hier soir.',
        ],
        {
          fr: 'Au départ, la réceptionniste demande : « Vous avez pris quelque chose au minibar ? » Que vérifie-t-elle ?',
          explain: b('At check-out, reception checks for extra minibar charges before closing your bill.', 'Au départ, on vérifie s’il faut ajouter des boissons du minibar à la facture.'),
        },
      ),
      sort(
        b('Sort each phrase: Wi-Fi & password or Check-out & bags?', 'Classez : Wi-Fi et code ou départ et bagages ?'),
        [b('Wi-Fi & password', 'Wi-Fi et code'), b('Check-out & bags', 'Départ et bagages')],
        [
          ['Tout en minuscules', 0],
          ['Libérer la chambre avant onze heures', 1],
          ['Sans espace entre les mots', 0],
          ['Laisser les valises à la consigne', 1],
          ['Choisir le réseau de l’hôtel', 0],
          ['Rendre la carte magnétique', 1],
        ],
      ),
      gap(
        P.complete,
        'Le mot de ___ est écrit sur la carte, tout en ___.',
        [['passe'], ['minuscules']],
        {
          choices: [
            ['passe', 'train', 'prix'],
            ['minuscules', 'étages', 'bagages'],
          ],
          explain: b('mot de passe = password; en minuscules = in lowercase.', '« Le mot de passe » est indiqué « tout en minuscules ».'),
        },
      ),
      dlg(
        b('Checking out & storing your suitcase', 'Rendre la clé et déposer sa valise'),
        b('You check out before noon and want to visit the city without your suitcase.', 'Vous quittez votre chambre le matin et souhaitez laisser votre valise.'),
        [['Réceptionniste', 'f2'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! Vous partez déjà ? Tout s’est bien passé dans la chambre ?', 'Hello! Checking out already? Was everything alright in the room?'],
          [1, {
            options: [
              'Oui, très bien merci ! Voici ma carte. Est-ce que je peux laisser ma valise jusqu’à seize heures ?',
              'Oui, je prends le réseau sans espace.',
              'Non, la voiture quatre part voie huit.',
            ],
            explain: b('Return the card and politely ask to leave your suitcase until a clear time.', 'Rendez la carte et demandez poliment jusqu’à quelle heure laisser votre valise.'),
          }],
          [0, 'Bien sûr ! La consigne est juste ici derrière le comptoir. Voici votre ticket.', 'Of course! The luggage room is right here behind the desk. Here is your tag.'],
          [1, 'Merci beaucoup, bonne journée !', 'Thank you very much, have a great day!'],
        ],
      ),
      write(
        b('Write a quick reception request', 'Écrivez une courte demande à la réception'),
        b('Write 20–40 words to hotel reception asking for the Wi-Fi password, confirming breakfast hours, and asking if you can leave two bags in luggage storage after check-out.', 'Écrivez 20 à 40 mots à la réception pour demander le code Wi-Fi, vérifier l’heure du petit déjeuner et demander si vous pouvez déposer deux valises à la consigne après le départ.'),
        20,
        40,
        [
          b('Ask politely for le code / mot de passe Wi-Fi', 'Demander poliment le mot de passe Wi-Fi'),
          b('Check the time of le petit déjeuner', 'Vérifier l’horaire du petit déjeuner'),
          b('Ask about la consigne à bagages after check-out', 'Demander pour la consigne à bagages'),
        ],
        'Bonjour ! Quel est le mot de passe pour le Wi-Fi, s’il vous plaît ? De plus, le petit déjeuner commence à quelle heure ? Demain, est-ce que je peux laisser deux valises à la consigne après onze heures ? Merci !',
      ),
    ],
    [
      b('en minuscules = lowercase; en majuscules = uppercase; sans espace = no spaces.', 'en minuscules / en majuscules / sans espace précisent la saisie du mot de passe.'),
      b('libérer la chambre = check out / vacate the room.', 'libérer la chambre = quitter la chambre avant l’heure limite.'),
      b('la consigne à bagages stores your bags safely before or after a trip.', 'la consigne à bagages permet de voyager mains libres avant un train.'),
    ],
    [
      ['le mot de passe', b('password', 'code d’accès')],
      ['en minuscules', b('in lowercase', 'en petites lettres')],
      ['sans espace', b('without spaces', 'collé, sans intervalle')],
      ['libérer la chambre', b('to check out of the room', 'quitter la chambre')],
      ['la consigne à bagages', b('luggage storage', 'dépôt sécurisé des valises')],
    ],
  ),
];

export default lessons;
