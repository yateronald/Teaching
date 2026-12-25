import type { CourseAbout } from '../../types';
import { b, card, conj, dlg, doc, exam, gap, hear, lesson, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'A guest arrives a day late, a family asks for a high chair, a boat trip is cancelled because of the wind. These are the situations of the Diplôme de français professionnel Tourisme-Hôtellerie-Restauration. This course trains the tasks of levels A2 and B1: you note bookings, take orders and answer reviews, then you propose a trip and present a guided tour. It is for people who work, or want to work, in hotels, restaurants and travel. Format checked in December 2026 on the website of Le français des affaires (CCI Paris Île-de-France); check it again before you register.',
    'Un client arrive avec un jour de retard, une famille demande une chaise haute, une sortie en bateau est annulée à cause du vent. Voilà les situations du Diplôme de français professionnel Tourisme-Hôtellerie-Restauration. Ce cours vous entraîne aux tâches des niveaux A2 et B1 : vous notez des réservations, prenez des commandes et répondez à des avis, puis vous proposez un voyage et présentez une visite. Il s’adresse à ceux qui travaillent, ou veulent travailler, dans ce secteur. Format vérifié en décembre 2026 sur le site du Français des affaires (CCI Paris Île-de-France) ; vérifiez-le de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Note a booking or a change without a mistake', 'Noter une réservation ou un changement sans erreur'),
    b('Present a menu and take a special order', 'Présenter un menu et prendre une commande particulière'),
    b('Answer an email and an online review', 'Répondre à un courriel et à un avis en ligne'),
    b('Recommend a trip and present the outline of a guided tour', 'Conseiller un circuit et présenter le plan d’une visite'),
  ],
};

const C = 'dfp-tourism';
export default [
  lesson(C, 1, ['bookings-requests-directions', 'reservations-demandes-itineraires'],
    b('Bookings, requests and directions', 'Réservations, demandes et itinéraires'),
    b('The A2 tasks at reception and on the phone: listen, note, pass on to the right department, show the way.', 'Les tâches A2 à la réception et au téléphone : écouter, noter, transmettre au bon service, indiquer le chemin.'),
    [b('Know the A2 and B1 exams', 'Connaître les examens A2 et B1'), b('Note a change of booking', 'Noter un changement de réservation'), b('Give information about a town', 'Donner des informations sur une ville')],
    13,
    [
      exam(b('The diploma in short', 'Le diplôme en bref'), b('You choose your level: A2, B1 or B2. You need at least **50%** in each of the two series and **60%** on average. The diploma is valid for life.', 'Vous choisissez votre niveau : A2, B1 ou B2. Il faut au moins **50 %** dans chacune des deux séries et **60 %** de moyenne. Le diplôme est valable à vie.'), {
        table: {
          head: ['', 'A2', 'B1'],
          rows: [
            [b('On the computer', 'Sur ordinateur'), b('7 tasks, 45 minutes', '7 tâches, 45 minutes'), b('6 tasks, 1 h 20', '6 tâches, 1 h 20')],
            [b('Speaking', 'À l’oral'), b('information about a town, a menu', 'une ville, un menu'), b('a choice of trips, a guided tour', 'un circuit, une visite guidée')],
            [b('Text to write', 'Texte à écrire'), b('45 to 60 words', '45 à 60 mots'), b('125 to 170 words', '125 à 170 mots')],
          ],
        },
      }),
      pairs(b('What does the guest want to do? Match.', 'Que veut faire le client ? Associez.'), [
        ['Je voudrais confirmer ma réservation.', b('say that he is coming as planned', 'dire qu’il vient comme prévu')],
        ['Je dois annuler ma réservation.', b('say that he is not coming', 'dire qu’il ne vient pas')],
        ['J’aimerais décaler mon arrivée.', b('come on another day', 'venir un autre jour')],
        ['Peut-on prolonger notre séjour ?', b('stay longer', 'rester plus longtemps')],
        ['Est-il possible d’ajouter un lit ?', b('sleep one more person', 'loger une personne de plus')],
      ]),
      hear('Bonsoir, je voudrais réserver une table pour samedi, à vingt heures trente. Nous serons six, dont un bébé. Est-ce que vous avez une chaise haute ? C’est au nom de Ferreira. Merci, à samedi !', b('What do you write in the reservations book?', 'Que notez-vous dans le cahier de réservation ?'), [
        'Samedi, 20 h 30, six personnes, chaise haute',
        'Samedi, 20 h 30, sept personnes, chaise haute',
        'Samedi, 20 h, six personnes, chaise haute',
        'Dimanche, 20 h 30, six personnes, sans bébé',
      ], { voice: 'f', explain: b('« Six, dont un bébé » = the baby is one of the six. « Six et un bébé » would be seven.', '« Six, dont un bébé » = le bébé fait partie des six. « Six et un bébé », cela ferait sept.') }),
      hear('Bonjour, ici Daniel Okoro. J’ai réservé une chambre double du douze au quinze mars. J’arriverai finalement un jour plus tard, le treize, mais je pars toujours le quinze. Et si c’est possible, je voudrais une chambre calme, côté cour. Merci.', b('How do you update the register?', 'Comment mettez-vous le registre à jour ?'), [
        b('Two nights, from 13 to 15 March', 'Deux nuits, du 13 au 15 mars'),
        b('Three nights, from 12 to 15 March', 'Trois nuits, du 12 au 15 mars'),
        b('Three nights, from 13 to 16 March', 'Trois nuits, du 13 au 16 mars'),
        b('One night, from 12 to 13 March', 'Une nuit, du 12 au 13 mars'),
      ], { voice: 'm', explain: b('« Finalement » announces a change. Listen to the end: only the arrival changes.', '« Finalement » annonce un changement. Écoutez jusqu’au bout : seule l’arrivée change.') }),
      sort(b('Which department should read this comment?', 'Quel service doit lire ce commentaire ?'), [b('reception', 'réception'), b('housekeeping', 'ménage'), b('maintenance', 'service technique'), b('restaurant', 'restaurant')], [
        ['La douche fuit.', 2],
        ['Il n’y avait pas de serviettes propres.', 1],
        ['Le café du matin était froid.', 3],
        ['On a attendu vingt minutes pour avoir la clé.', 0],
        ['La télévision ne s’allume pas.', 2],
        ['Personne n’a fait la chambre hier.', 1],
        ['Le serveur a oublié notre dessert.', 3],
      ]),
      card(b('Show the way in three steps', 'Indiquer le chemin en trois temps'), b('The start, the turns, the landmark. Finish with the time: it reassures the visitor.', 'Le départ, les changements de direction, le repère. Terminez par la durée : cela rassure le visiteur.'), {
        ex: [
          ['En sortant de l’hôtel, prenez à gauche.', 'When you leave the hotel, turn left.'],
          ['Allez tout droit jusqu’au pont.', 'Go straight on as far as the bridge.'],
          ['Traversez la place, le musée est en face de la mairie.', 'Cross the square; the museum is opposite the town hall.'],
          ['C’est à dix minutes à pied.', 'It is a ten-minute walk.'],
        ],
      }),
      gap(P.completeText, 'En ___ de la gare, prenez la première rue à droite. Allez tout droit ___ feu, puis ___ la rue. L’hôtel est juste ___ la pharmacie. C’est à cinq minutes ___ pied.', ['sortant', 'jusqu’au', 'traversez', 'à côté de', 'à'], {
        choices: [['sortant', 'sortir', 'sorti'], ['jusqu’au', 'pendant le', 'depuis le'], ['traversez', 'arrivez', 'marchez'], ['à côté de', 'à côté', 'au milieu'], ['à', 'en', 'au']],
        tr: 'When you leave the station, take the first street on the right. Go straight on to the traffic light, then cross the street. The hotel is right next to the chemist’s. It is a five-minute walk.',
      }),
      dlg(b('What is there to do here?', 'Que peut-on faire ici ?'), b('A2 oral task: give information about the activities of a town. You work at the reception of a small hotel.', 'Tâche orale A2 : renseigner sur les activités d’une ville. Vous travaillez à la réception d’un petit hôtel.'), [['Vous', 'f'], ['Le client', 'm2']], [
        [1, 'Bonjour. Nous restons deux jours. Qu’est-ce qu’on peut visiter ici ?', 'Hello. We are staying for two days. What can we visit here?'],
        [0, { options: ['Bonjour, monsieur. Vous préférez les musées ou la nature ?', 'Tout est sur Internet, monsieur, vous pouvez regarder.', 'Je ne visite jamais la ville, monsieur, parce que j’habite plus loin.'], explain: b('A short question first: then your advice fits the person.', 'D’abord une petite question : votre conseil correspondra à la personne.') }],
        [1, 'Plutôt la nature. Nous avons un enfant de six ans.', 'Nature, rather. We have a six-year-old child.'],
        [0, { options: ['Alors je vous conseille le tour du lac. C’est facile et il y a des jeux pour les enfants.', 'Alors je vous conseille la montagne. La vue est très belle, et la promenade dure sept heures.', 'Alors allez au musée du vin. C’est très intéressant, et il y a une dégustation pour les adultes.'] }],
        [1, 'Très bien. On peut y aller à pied ?', 'Very good. Can we walk there?'],
        [0, { options: ['Oui, c’est à quinze minutes. Je vous montre le chemin sur le plan.', 'Oui, il y a un grand lac, monsieur, et l’eau est très belle en été.', 'À pied, en bus ou en voiture, c’est comme vous voulez, monsieur.'] }],
        [1, 'Parfait, merci beaucoup !', 'Perfect, thank you very much!'],
        [0, 'Je vous en prie. Bonne journée à tous les trois !', 'You are welcome. Have a nice day, all three of you!'],
      ]),
      say('Je vous conseille le tour du lac : c’est facile et il y a des jeux pour les enfants.', 'I recommend the walk around the lake: it is easy and there is a playground for the children.'),
    ],
    [
      b('Listen to the end: « finalement » often changes the booking.', 'Écoutez jusqu’au bout : « finalement » change souvent la réservation.'),
      b('Send each comment to the right department.', 'Transmettez chaque commentaire au bon service.'),
      b('Ask one question before you give advice.', 'Posez une question avant de conseiller.'),
    ],
    [['décaler', b('to move to another time', 'changer le jour ou l’heure')], ['prolonger', b('to extend', 'rendre plus long')], ['une chaise haute', b('a high chair', 'chaise pour un bébé')], ['côté cour', b('facing the courtyard', 'du côté calme, pas du côté de la rue')], ['fuir', b('to leak', 'laisser couler l’eau')]],
  ),

  lesson(C, 2, ['at-the-table-and-in-writing', 'a-table-et-par-ecrit'],
    b('At the table and in writing', 'À table et par écrit'),
    b('From A2 to B1: present a menu, take a special order, confirm by email, answer a review.', 'De A2 à B1 : présenter un menu, prendre une commande particulière, confirmer par courriel, répondre à un avis.'),
    [b('Describe a dish simply', 'Décrire un plat simplement'), b('Write a confirmation in 45 to 60 words', 'Écrire une confirmation en 45 à 60 mots'), b('Answer criticism calmly', 'Répondre calmement à une critique')],
    13,
    [
      card(b('Describe a dish', 'Décrire un plat'), b('Say what it is, how it is cooked and what comes with it. Four expressions are enough: **c’est**, **cuit**, **servi avec**, **sans**.', 'Dites ce que c’est, comment c’est cuit et ce qui l’accompagne. Quatre expressions suffisent : **c’est**, **cuit**, **servi avec**, **sans**.'), {
        ex: [
          ['C’est un poisson de rivière, cuit au four.', 'It is a river fish, baked in the oven.'],
          ['Il est servi avec des légumes de saison.', 'It is served with seasonal vegetables.'],
          ['La tarte est faite maison, sans gluten.', 'The tart is home-made and gluten-free.'],
          ['Le plat du jour est un curry de lentilles, assez épicé.', 'The dish of the day is a lentil curry, quite spicy.'],
        ],
      }),
      doc({ look: 'menu', title: b('The menus of the day', 'Les menus du jour'), text: 'MENU DU JARDIN\nSalade de tomates et basilic\nGratin de courgettes au fromage\nSorbet à la fraise\n\nMENU DU LAC\nSalade de betteraves\nTruite aux amandes\nMousse au chocolat\n\nMENU DU VILLAGE\nSalade verte et jambon\nPoulet rôti, riz\nTarte aux pommes\n\nMENU DU POTAGER\nSoupe de carottes\nCouscous aux légumes\nSalade d’oranges' },
        b('A group asks for a menu with no meat, no fish and no dairy products. Which one do you suggest?', 'Un groupe demande un menu sans viande, sans poisson et sans produits laitiers. Lequel proposez-vous ?'), [
          'Le menu du potager',
          'Le menu du jardin',
          'Le menu du lac',
          'Le menu du village',
        ], { explain: b('The « menu du jardin » has no meat, but the gratin is made with cheese. Always check each of the three conditions, and ask the kitchen if you are not sure.', 'Le menu du jardin est sans viande, mais le gratin contient du fromage. Vérifiez toujours les trois conditions, et demandez à la cuisine si vous n’êtes pas sûr.') }),
      hear('Pour moi, le poulet, mais sans la sauce, je ne supporte pas la crème. Pour ma femme, la truite, avec des légumes à la place du riz. Et les enfants vont partager une pizza, sans olives, s’il vous plaît.', b('What do you write for his wife?', 'Que notez-vous pour sa femme ?'), [
        'Une truite, légumes, pas de riz',
        'Une truite, riz, pas de légumes',
        'Un poulet, légumes, pas de sauce',
        'Une truite sans sauce, avec du riz',
      ], { voice: 'm2', explain: b('« À la place de » = instead of. The first thing comes to the table, the second does not.', '« À la place de » = au lieu de. La première chose est servie, la deuxième non.') }),
      dlg(b('Welcome and present the menu', 'Accueillir et présenter le menu'), b('A2 oral task. A woman comes in for lunch.', 'Tâche orale A2. Une cliente entre pour déjeuner.'), [['Vous', 'm'], ['La cliente', 'f2']], [
        [0, { options: ['Bonjour, madame. C’est pour une personne ? Installez-vous près de la fenêtre, si vous voulez.', 'Bonjour, madame. Vous êtes toute seule aujourd’hui ? C’est triste. Attendez là, je vais voir.', 'Bonjour. C’est pour manger ou pour boire ? Dites-moi vite, il y a beaucoup de monde ce midi.'] }],
        [1, 'Merci. Qu’est-ce que vous avez aujourd’hui ? Je n’ai pas beaucoup de temps.', 'Thank you. What do you have today? I do not have much time.'],
        [0, { options: ['Le plat du jour est prêt tout de suite : un poulet rôti, servi avec du riz.', 'Le lapin est très bon, je vous le conseille. Il faut attendre quarante minutes.', 'Nous avons tout ce qui est sur la carte, madame. Prenez le temps de la lire.'], explain: b('She has little time: your advice answers this need.', 'Elle a peu de temps : votre conseil répond à ce besoin.') }],
        [1, 'Je suis allergique aux fruits à coque. Il y en a dans le plat ?', 'I am allergic to nuts. Are there any in the dish?'],
        [0, { options: ['Je vais vérifier avec le chef et je reviens tout de suite.', 'Non, non, je ne pense pas. Ne vous inquiétez pas.', 'Un petit peu, mais vous pouvez les laisser au bord de l’assiette.'], explain: b('With an allergy, never guess. Go and ask.', 'Pour une allergie, ne devinez jamais. Allez demander.') }],
        [1, 'Merci, c’est gentil.', 'Thank you, that is kind.'],
        [0, 'Il n’y a pas de fruits à coque dans ce plat, le chef me l’a confirmé. Voici aussi notre liste des allergènes.', 'There are no nuts in this dish, the chef has confirmed it. Here is our list of allergens too.'],
      ]),
      card(b('A confirmation in five short sentences', 'Une confirmation en cinq phrases courtes'), b('Thank the person, confirm, answer the question, add a useful detail, say goodbye.', 'Remerciez, confirmez, répondez à la question, ajoutez un détail utile, saluez.'), {
        ex: [
          ['Nous vous remercions de votre message.', 'Thank you for your message.'],
          ['Nous confirmons votre réservation pour deux nuits.', 'We confirm your booking for two nights.'],
          ['Le petit-déjeuner est compris dans le prix.', 'Breakfast is included in the price.'],
          ['Vous pouvez arriver à partir de quinze heures.', 'You can arrive from three o’clock.'],
          ['Nous serons heureux de vous accueillir.', 'We look forward to welcoming you.'],
        ],
      }),
      write(b('A2: confirm a booking (45 to 60 words)', 'A2 : confirmer une réservation (45 à 60 mots)'), b('Ms Kowalska asks for a double room from 8 to 10 May. She will arrive at about 11 p.m. and asks if there is a car park. Your hotel: the room is free, the car park is free of charge, reception closes at 10 p.m. but there is a code for the door.', 'Madame Kowalska demande une chambre double du 8 au 10 mai. Elle arrivera vers 23 heures et demande s’il y a un parking. Votre hôtel : la chambre est libre, le parking est gratuit, la réception ferme à 22 heures, mais il y a un code pour la porte.'), 45, 60, [
        b('The dates and the room', 'Les dates et la chambre'),
        b('An answer about the car park', 'La réponse pour le parking'),
        b('A solution for the late arrival', 'Une solution pour l’arrivée tardive'),
      ], 'Bonjour Madame Kowalska,\n\nMerci de votre message. Nous confirmons votre chambre double du 8 au 10 mai. Oui, nous avons un parking, et il est gratuit.\n\nLa réception ferme à 22 heures. Nous vous enverrons donc un code pour ouvrir la porte. Votre clé sera sur le comptoir, à votre nom.\n\nÀ bientôt,\nLa réception', { phrases: ['Merci de votre message.', 'Nous confirmons…', 'Vous pouvez…'] }),
      hear('Bonjour, c’est Yann, du port. À cause du vent, la promenade en bateau de demain matin est annulée. Celle de quinze heures est maintenue pour le moment. Vos clients du matin peuvent venir l’après-midi, il reste des places, ou être remboursés. Merci de les prévenir !', b('What notice do you put up at reception?', 'Quelle affiche mettez-vous à la réception ?'), [
        'Bateau du matin annulé. Départ de 15 h maintenu. Remboursement possible.',
        'Bateau de 15 h annulé. Départ du matin maintenu. Remboursement possible.',
        'Tous les bateaux sont annulés demain. Remboursement à la réception du port.',
        'Bateau du matin complet. Places libres à 15 h. Pas de remboursement.',
      ], { voice: 'm', explain: b('« Annulé » and « maintenu » are opposites. A good notice says what changes, what does not change and what people can do.', '« Annulé » et « maintenu » sont des contraires. Une bonne affiche dit ce qui change, ce qui ne change pas et ce que les gens peuvent faire.') }),
      doc({ look: 'notice', title: b('Online review, three stars', 'Avis en ligne, trois étoiles'), text: 'Accueil charmant et chambre très propre. En revanche, impossible de dormir avant une heure du matin à cause de la musique du bar. Dommage, car nous venions pour nous reposer.\n\nIris, avril' },
        b('B1: which answer do you publish?', 'B1 : quelle réponse publiez-vous ?'), [
          'Merci, Iris. Nous sommes désolés pour le bruit. Depuis le 2 mai, la musique s’arrête à 22 heures.',
          'Merci, Iris. Notre bar est très apprécié, et les autres clients ne se plaignent jamais du bruit.',
          'Merci, Iris. Nous sommes ravis de votre séjour chez nous et nous espérons vous revoir bientôt.',
          'Merci, Iris. La prochaine fois, demandez une chambre au calme, comme le font nos habitués.',
        ], { explain: b('It names the problem, apologises and says what has changed. A simple thank-you would leave Iris with the feeling that nobody had read her review.', 'La réponse nomme le problème, s’excuse et dit ce qui a changé. Un simple remerciement donnerait à Iris l’impression que personne n’a lu son avis.') }),
      ord(P.order, 'Nous sommes désolés d’apprendre que le bruit vous a dérangée.', { tr: 'We are sorry to hear that the noise disturbed you.' }),
    ],
    [
      b('A dish: c’est…, cuit…, servi avec…, sans…', 'Un plat : c’est…, cuit…, servi avec…, sans…'),
      b('Allergy: check with the kitchen, never guess.', 'Allergie : vérifiez avec la cuisine, ne devinez jamais.'),
      b('A review: name the problem, apologise, say what has changed.', 'Un avis : nommez le problème, excusez-vous, dites ce qui a changé.'),
    ],
    [['à la place de', b('instead of', 'au lieu de')], ['les fruits à coque', b('nuts (walnuts, almonds, hazelnuts…)', 'noix, amandes, noisettes…')], ['maintenu', b('going ahead as planned', 'qui n’est pas annulé')], ['compris dans le prix', b('included in the price', 'sans supplément')], ['prévenir quelqu’un', b('to let someone know', 'donner une information avant')]],
  ),

  lesson(C, 3, ['propose-a-trip-lead-a-guided-tour', 'proposer-un-voyage-guider-une-visite'],
    b('Propose a trip, lead a guided tour', 'Proposer un voyage, guider une visite'),
    b('The B1 tasks: recommend a trip, write a tailor-made offer, announce the outline of a guided tour.', 'Les tâches B1 : défendre un circuit, rédiger une offre sur mesure, annoncer le plan d’une visite.'),
    [b('Link a tour to the client’s wishes', 'Relier un circuit aux envies du client'), b('Write an offer in 125 to 170 words', 'Rédiger une offre en 125 à 170 mots'), b('Use the future tense to guide', 'Utiliser le futur pour guider')],
    13,
    [
      card(b('Make your case in the client’s own words', 'Argumenter avec les mots du client'), b('Do not say « c’est magnifique » about everything. Start from what the person told you: **comme**, **puisque**, **pour que**.', 'Ne répétez pas « c’est magnifique » à tout propos. Partez de ce que la personne vous a dit : **comme**, **puisque**, **pour que**.'), {
        ex: [
          ['Comme vous voyagez avec deux enfants, je vous conseille le circuit court.', 'As you are travelling with two children, I recommend the short tour.'],
          ['Puisque vous aimez marcher, vous apprécierez le deuxième jour.', 'Since you like walking, you will enjoy the second day.'],
          ['Nous avons prévu une pause pour que chacun puisse se reposer.', 'We have planned a break so that everyone can rest.'],
        ],
      }),
      doc({ look: 'ad', title: b('Two tours in the region', 'Deux circuits dans la région'), text: 'CIRCUIT DES CHÂTEAUX\nTrois jours en autocar, quarante personnes\nCinq châteaux, visites avec guide\nChaque soir un nouvel hôtel, à l’extérieur de la ville\nDépart tous les matins à 7 h 30\n\nCIRCUIT DES VIGNES\nTrois jours en minibus, huit personnes au maximum\nDeux petits châteaux avec guide, un marché, une ferme\nMême hôtel pendant tout le séjour, au centre\nDépart à 10 h' },
        b('A retired couple hate getting up early and like small groups. Which argument is the strongest?', 'Un couple de retraités déteste se lever tôt et aime les petits groupes. Quel argument est le plus fort ?'), [
          'Avec le circuit des vignes, vous partirez à 10 heures, à huit personnes au plus.',
          'Avec le circuit des vignes, vous verrez beaucoup plus de châteaux que les autres.',
          'Avec le circuit des châteaux, vous profiterez de vos journées dès 7 h 30 du matin.',
          'Avec le circuit des châteaux, vous dormirez loin du bruit et du centre de la ville.',
        ], { explain: b('An argument is strong when it answers a wish that the client has expressed.', 'Un argument est fort quand il répond à une envie que le client a exprimée.') }),
      gap(P.completeText, 'Le circuit des vignes est ___ fatigant que l’autre, parce que vous gardez le même hôtel. Le groupe est ___ petit : huit personnes au lieu de quarante. Et comme le départ est à 10 heures, vous dormirez ___ longtemps. Pour vous, c’est sans doute ___ choix.', ['moins', 'plus', 'plus', 'le meilleur'], {
        choices: [['moins', 'plus', 'aussi'], ['plus', 'moins', 'meilleur'], ['plus', 'moins', 'aussi'], ['le meilleur', 'le mieux', 'le plus bon']],
        tr: 'The vineyard tour is less tiring than the other one, because you keep the same hotel. The group is smaller: eight people instead of forty. And as you leave at ten o’clock, you will sleep longer. For you, it is probably the best choice.',
        explain: b('« Meilleur » goes with a noun (le meilleur choix), « mieux » with a verb (vous dormirez mieux).', '« Meilleur » accompagne un nom (le meilleur choix), « mieux » un verbe (vous dormirez mieux).'),
      }),
      dlg(b('B1: recommend and convince', 'B1 : conseiller et convaincre'), b('At the travel agency. Madame Petit would like to go away for three quiet days with her father.', 'À l’agence de voyages. Madame Petit voudrait partir trois jours au calme avec son père.'), [['Vous', 'f'], ['Madame Petit', 'f2']], [
        [1, 'Mon père a quatre-vingts ans. Il est en forme, mais il se fatigue vite.', 'My father is eighty. He is fit, but he gets tired quickly.'],
        [0, { options: ['Dans ce cas, je vous propose le circuit des vignes : un seul hôtel et peu de route.', 'Dans ce cas, je vous propose le circuit des châteaux : cinq visites en trois jours.', 'Dans ce cas, il vaut mieux que votre père reste à la maison, vous ne croyez pas ?'] }],
        [1, 'Mais il adore l’histoire. Avec deux châteaux seulement, il sera déçu.', 'But he loves history. With only two castles, he will be disappointed.'],
        [0, { options: ['Je comprends. Mais vous passerez plus de temps dans chacun, et le guide répondra à ses questions.', 'Deux, c’est déjà beaucoup pour trois jours. Tous les châteaux se ressemblent, à mon avis.', 'Alors prenez l’autre circuit, avec cinq châteaux, et il se reposera dans l’autocar entre les visites.'], explain: b('The objection becomes an argument: fewer visits, but longer and calmer.', 'L’objection devient un argument : moins de visites, mais plus longues et plus calmes.') }],
        [1, 'Et s’il préfère rester à l’hôtel un matin ?', 'And if he prefers to stay at the hotel one morning?'],
        [0, { options: ['C’est possible : l’hôtel est au centre, et le groupe revient déjeuner en ville le deuxième jour.', 'Ce n’est pas possible, madame, tout le monde doit suivre le groupe du matin au soir, sans exception.', 'Il fera ce qu’il voudra, mais je ne pourrai pas vous rembourser, je vous préviens.'] }],
        [1, 'Cela me rassure. Vous pouvez m’envoyer une proposition ?', 'That reassures me. Can you send me an offer?'],
        [0, 'Bien sûr. Vous l’aurez ce soir, avec le détail de chaque journée.', 'Of course. You will have it this evening, with the details of each day.'],
      ]),
      card(b('The tailor-made offer', 'La proposition sur mesure'), b('The client must be able to see each day. One idea per paragraph.', 'Le client doit pouvoir imaginer chaque journée. Une idée par paragraphe.'), {
        points: [
          b('**The reminder**: « Suite à notre conversation, voici… »', '**Le rappel** : « Suite à notre conversation, voici… »'),
          b('**The programme**: day by day, in the future tense.', '**Le programme** : jour par jour, au futur.'),
          b('**The advantages**: two, chosen for this client.', '**Les avantages** : deux, choisis pour ce client.'),
          b('**The practical side**: what is included, how to book.', '**Le côté pratique** : ce qui est compris, comment réserver.'),
        ],
      }),
      write(b('B1: a tailor-made offer (125 to 170 words)', 'B1 : une proposition sur mesure (125 à 170 mots)'), b('Write to Madame Petit: three days for two people in a wine region. Her father is 80, loves history and tires quickly. Included: two rooms, breakfast, the visits, the minibus. Not included: dinners. Reply needed before the end of the month.', 'Écrivez à madame Petit : trois jours pour deux personnes dans une région de vignes. Son père a 80 ans, il adore l’histoire et se fatigue vite. Compris : deux chambres, le petit-déjeuner, les visites, le minibus. Non compris : les dîners. Réponse attendue avant la fin du mois.'), 125, 170, [
        b('A reminder of the request', 'Un rappel de la demande'),
        b('The three days, in the future tense', 'Les trois jours, au futur'),
        b('Two advantages for her father', 'Deux avantages pour son père'),
        b('What is included and what is not', 'Ce qui est compris et ce qui ne l’est pas'),
      ], 'Objet : Votre séjour dans les vignes\n\nBonjour Madame Petit,\n\nSuite à notre conversation, voici une proposition pour votre père et vous.\n\nLe premier jour, vous arriverez à midi et vous découvrirez le centre à votre rythme. Le deuxième jour, le guide vous fera visiter un petit château du quinzième siècle, puis vous déjeunerez en ville. L’après-midi sera libre. Le troisième jour, vous visiterez une ferme et un deuxième château avant le départ.\n\nComme votre père se fatigue vite, nous avons choisi un seul hôtel, au centre, et des départs à 10 heures. Et puisqu’il aime l’histoire, le guide prendra le temps de répondre à ses questions.\n\nLe prix comprend deux chambres, le petit-déjeuner, les visites et le minibus. Les dîners ne sont pas compris.\n\nPour réserver, il vous suffit de répondre à ce message avant la fin du mois.\n\nBien cordialement,\nLéa Marchand', { phrases: ['Suite à notre conversation,…', 'Comme votre père…, nous avons choisi…', 'Le prix comprend…'] }),
      conj('découvrir', b('future', 'futur simple'), [['je', 'découvrirai'], ['tu', 'découvriras'], ['il/elle', 'découvrira'], ['nous', 'découvrirons'], ['vous', 'découvrirez'], ['ils/elles', 'découvriront']], { given: [0], explain: b('Guides use « nous » and « vous » all day long: nous découvrirons, vous verrez, vous pourrez.', 'Les guides emploient « nous » et « vous » toute la journée : nous découvrirons, vous verrez, vous pourrez.') }),
      hear('Bienvenue à tous ! Je m’appelle Farid. Nous commencerons par la vieille ville, puis nous monterons en haut de la tour. Attention, il y a cent vingt marches : ceux qui préfèrent attendre en bas trouveront un café juste à côté. Nous terminerons au marché couvert, où vous aurez une demi-heure de temps libre.', b('Where will the visitors have free time?', 'Où les visiteurs auront-ils du temps libre ?'), [
        b('at the covered market', 'au marché couvert'),
        b('at the top of the tower', 'en haut de la tour'),
        b('in the old town', 'dans la vieille ville'),
        b('in the café at the bottom', 'au café, en bas de la tour'),
      ], { voice: 'm', explain: b('A good opening: a name, the order of the visit, one practical warning, the end. The café is only for those who do not climb.', 'Une bonne introduction : un nom, l’ordre de la visite, un conseil pratique, la fin. Le café est seulement pour ceux qui ne montent pas.') }),
      say('Nous commencerons par la vieille ville et nous terminerons au marché couvert.', 'We will start with the old town and we will finish at the covered market.'),
      trap(b('The tour recited by heart', 'La visite récitée par cœur'), b('You have a few minutes to present a plan, not the whole history of the town. And the rules of the diploma forbid texts learned by heart. Prepare three stops, one idea for each stop, one question to the group: « Savez-vous pourquoi cette porte est si petite ? »', 'Vous avez quelques minutes pour présenter un plan, pas toute l’histoire de la ville. Et le règlement du diplôme interdit les textes appris par cœur. Préparez trois étapes, une idée par étape, une question au groupe : « Savez-vous pourquoi cette porte est si petite ? »')),
    ],
    [
      b('An argument answers a wish: comme, puisque, pour que.', 'Un argument répond à une envie : comme, puisque, pour que.'),
      b('An offer: reminder, programme, advantages, practical side.', 'Une proposition : rappel, programme, avantages, côté pratique.'),
      b('A guided tour: three stops, one idea each, one question to the group.', 'Une visite : trois étapes, une idée par étape, une question au groupe.'),
    ],
    [['sur mesure', b('tailor-made', 'préparé spécialement pour une personne')], ['à votre rythme', b('at your own pace', 'sans se presser')], ['un autocar', b('a coach', 'grand bus pour les voyages')], ['tardif', b('late', 'qui arrive tard')], ['une marche', b('a step', 'partie d’un escalier')]],
  ),
];
