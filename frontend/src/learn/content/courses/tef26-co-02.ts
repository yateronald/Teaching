import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master the trickiest A1 listening bottleneck in the modernized TEF Compréhension orale (40 questions, 40 minutes, single-play tunnel, zero penalty): French base-20 numbers (70s, 80s, 90s), 24-hour times, dates, phone digits, prices, and spelled names or street addresses heard only once.',
    'Maîtrisez dès le niveau A1 le piège numéro un du TEF Compréhension orale modernisé (40 questions, 40 minutes, écoute unique, aucun point négatif) : nombres en soixante-dix et quatre-vingt-dix, horaires sur 24 heures, dates, numéros de téléphone, prix et noms épelés sans réécoute.',
  ),
  outcomes: [
    b('Distinguish 60-69 vs 70-79 and 80-89 vs 90-99 prices and routes instantly on first listen', 'Distinguer dès la première écoute 60-69 contre 70-79 et 80-89 contre 90-99 dans les prix et numéros'),
    b('Catch 24-hour opening times, closing exceptions, and platform numbers without mixing digits', 'Repérer horaires sur 24 heures, fermetures exceptionnelles et numéros de quai sans confusion'),
    b('Recognize spoken dates (le premier, le vingt et un, du… au…) and French phone-number pairs', 'Comprendre dates parlées (le premier, le vingt et un, du… au…) et numéros dictés par paires'),
    b('Decode tricky French alphabet letters (G/J, E/I, H, W, Y) when names and streets are spelled aloud', 'Identifier sans erreur les lettres pièges (G/J, E/I, H, W, Y) lors de l’épellation d’un nom ou d’une rue'),
  ],
};

const C = 'tef26-co-02';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-02-l1-numbers-60-to-99', 'tef26-co-02-l1-pieges-soixante-quatre-vingts'],
    b('Numbers & prices: 60s, 70s, 80s & 90s', 'Nombres et prix : 60, 70, 80 et 90'),
    b('Avoid 60/70 and 80/90 swaps in single-play TEF prices, bus numbers, and room numbers.', 'Éviter les confusions entre 60 et 70 ou 80 et 90 dans les tarifs, bus et chambres d’hôtel.'),
    [
      b('Wait for the second half of soixante-… and quatre-vingt-… before clicking an option', 'Attendre la fin de « soixante-… » et « quatre-vingt-… » avant de choisir'),
      b('Hear the difference between 71-79 and 91-99 in natural French prices and room numbers', 'Entendre l’écart entre 71-79 et 91-99 dans les prix et numéros de chambre'),
      b('Recall TEF CO tunnel pacing: single play, 40 items in 40 minutes, zero penalty', 'Appliquer la discipline TEF CO : écoute unique, 40 items en 40 min, zéro pénalité'),
    ],
    12,
    [
      exam(
        b('Number traps in the 40-Q TEF Listening tunnel', 'Les pièges chiffrés dans le tunnel du TEF CO'),
        b(
          'In the modernized **TEF Compréhension orale** (40 questions, 40 minutes, single play, zero penalty), early A1 clips almost always place **two close numbers** among the options (for example `69 €` vs `79 €`, or `82` vs `92`). Never click as soon as you hear *soixante* or *quatre-vingts*: wait half a second to hear whether **dix, onze, douze… dix-neuf** follows!',
          'Dans le **TEF Compréhension orale** modernisé (40 questions en 40 minutes, écoute unique, aucun point négatif), les choix A1 opposent presque toujours **deux nombres proches** (`69 €` contre `79 €`, `82` contre `92`). Ne cliquez jamais dès que vous entendez *soixante* ou *quatre-vingts* : attendez une demi-seconde pour vérifier si **dix, onze… dix-neuf** suit !',
        ),
      ),
      card(
        b('French 60-99 listening map', 'Tableau d’écoute rapide de 60 à 99'),
        b(
          'Compare the sound ending every time you hear *soixante* or *quatre-vingt*:',
          'Comparez systématiquement la finale après *soixante* ou *quatre-vingt* :',
        ),
        {
          table: {
            head: [b('Range', 'Tranche'), b('Spoken French', 'À l’oral'), b('Watch the ending!', 'Repère sonore')],
            rows: [
              ['60 - 69', 'soixante-deux (62), soixante-neuf (69)', b('Ends with 1-9', 'Finit par 1 à 9')],
              ['70 - 79', 'soixante-dix (70), soixante et onze (71), soixante-dix-neuf (79)', b('Adds 10-19!', 'Ajoute 10 à 19 !')],
              ['80 - 89', 'quatre-vingts (80), quatre-vingt-deux (82), quatre-vingt-huit (88)', b('Ends with 1-9', 'Finit par 1 à 9')],
              ['90 - 99', 'quatre-vingt-dix (90), quatre-vingt-douze (92), quatre-vingt-seize (96)', b('Adds 10-19!', 'Ajoute 10 à 19 !')],
            ],
          },
        },
      ),
      flash(
        b('Key 70s & 90s number forms', 'Formes clés de 70 à 99'),
        [
          ['soixante et onze', b('71 (60 + 11)', 'soixante-dix + un = 71')],
          ['soixante-treize', b('73 (60 + 13)', 'soixante + treize = 73')],
          ['soixante-dix-neuf', b('79 (60 + 19)', 'soixante + dix-neuf = 79')],
          ['quatre-vingt-quatre', b('84 (80 + 4)', 'quatre-vingts + quatre = 84')],
          ['quatre-vingt-douze', b('92 (80 + 12)', 'quatre-vingts + douze = 92')],
          ['quatre-vingt-dix-huit', b('98 (80 + 18)', 'quatre-vingts + dix-huit = 98')],
        ],
      ),
      hear(
        'Bonjour monsieur, pour ces vitamines et le sirop, ça fait soixante-dix-neuf euros cinquante, s’il vous plaît.',
        b('How much does the customer have to pay?', 'Combien le client doit-il payer ?'),
        [
          '79,50 €',
          '69,50 €',
          '89,50 €',
          '99,50 €',
        ],
        {
          voice: 'f',
          timer: 20,
          explain: b('"Soixante-dix-neuf euros cinquante" = 60 + 19 = 79,50 € (not 69,50 €).', '« Soixante-dix-neuf euros cinquante » correspond à 79,50 €.'),
        },
      ),
      hear(
        'Pour venir à la mairie, prenez l’autobus numéro quatre-vingt-douze jusqu’au terminus devant le parc.',
        b('Which bus route goes to the town hall?', 'Quel numéro d’autobus va à la mairie ?'),
        [
          'Le bus 92',
          'Le bus 82',
          'Le bus 72',
          'Le bus 62',
        ],
        {
          voice: 'm',
          timer: 20,
          explain: b('"Quatre-vingt-douze" = 80 + 12 = 92 (whereas 82 is quatre-vingt-deux).', '« Quatre-vingt-douze » vaut 92 (tandis que 82 se dit quatre-vingt-deux).'),
        },
      ),
      hear(
        'Un billet normal coûte soixante-douze dollars, mais avec la carte étudiante vous payez seulement soixante-deux dollars.',
        b('How much does a student pay for the ticket?', 'Combien paie un étudiant pour ce billet ?'),
        [
          '62 $',
          '72 $',
          '82 $',
          '92 $',
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('Regular price is 72 $ ("soixante-douze"), yet with a student card it is 62 $ ("soixante-deux").', 'Le tarif normal est 72 $, mais avec la carte étudiante il tombe à 62 $ (« soixante-deux »).'),
        },
      ),
      hear(
        'Voici votre carte d’accès, madame. Votre chambre est la quatre-vingt-seize, juste au bout du couloir à droite.',
        b('What is the guest’s room number?', 'Quel est le numéro de chambre de la cliente ?'),
        [
          '96',
          '86',
          '76',
          '66',
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('"Quatre-vingt-seize" = 80 + 16 = 96.', '« Quatre-vingt-seize » équivaut à 80 + 16 = 96.'),
        },
      ),
      sort(
        b('Listen to each number and sort it into 60-69, 70-79, or 80-99.', 'Écoutez chaque nombre et classez-le : 60-69, 70-79 ou 80-99.'),
        ['60 - 69', '70 - 79', '80 - 99'],
        [
          ['soixante-quatre', 0],
          ['soixante-quinze', 1],
          ['quatre-vingt-treize', 2],
          ['soixante-neuf', 0],
          ['soixante et onze', 1],
          ['quatre-vingt-cinq', 2],
        ],
        { listen: true },
      ),
      pairs(
        P.match,
        [
          ['soixante-douze', '72'],
          ['quatre-vingt-quatorze', '94'],
          ['soixante et onze', '71'],
          ['quatre-vingt-trois', '83'],
        ],
      ),
      gap(
        P.completeText,
        'Le manteau coûte ___ euros et l’autobus ___ passe devant le parc toutes les dix minutes.',
        [['soixante-treize'], ['quatre-vingt-douze']],
        {
          choices: [
            ['soixante-treize', 'soixante-trois', 'quatre-vingts'],
            ['quatre-vingt-douze', 'soixante-douze', 'quatre-vingts'],
          ],
          explain: b('Soixante-treize = 73; quatre-vingt-douze = 92.', '« Soixante-treize » (73) et « quatre-vingt-douze » (92).'),
        },
      ),
      ord(
        P.order,
        'Ce manteau d’hiver coûte quatre-vingt-douze euros.',
        {
          tr: b('This winter coat costs ninety-two euros.', 'Ce manteau d’hiver coûte quatre-vingt-douze euros.'),
          extra: ['gratuits'],
          explain: b('Ce manteau d’hiver + coûte + quatre-vingt-douze euros.', '« Coûte » reste invariable au singulier avec « ce manteau ».'),
        },
      ),
    ],
    [
      b('Hold your answer for half a second after « soixante » or « quatre-vingt » to catch 1-9 vs 10-19.', 'Attendez la fin de « soixante » ou « quatre-vingt » pour distinguer 1-9 de 10-19.'),
      b('Contrast pairs often appear in the same TEF clip (e.g. « soixante-douze » regular vs « soixante-deux » discounted).', 'Les clips TEF opposent parfois deux tarifs proches (« soixante-douze » contre « soixante-deux »).'),
      b('In Belgium and Switzerland, septante (70) and nonante (90) also occur, while TEF Canada favours standard French 70/90.', 'En Suisse et en Belgique, septante (70) et nonante (90) existent aussi à côté des formes standard.'),
    ],
    [
      ['soixante et onze', b('seventy-one (71)', '71')],
      ['soixante-dix-neuf', b('seventy-nine (79)', '79')],
      ['quatre-vingt-douze', b('ninety-two (92)', '92')],
      ['quatre-vingt-seize', b('ninety-six (96)', '96')],
      ['un aller simple', b('a one-way ticket', 'billet pour un seul trajet sans retour')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-02-l2-time-hours-platforms', 'tef26-co-02-l2-heures-horaires-et-quais'],
    b('Times, opening hours & platforms', 'Heures, horaires d’ouverture et quais'),
    b('Catch 24-hour times, quarter-hour expressions, opening vs closing hours, and train tracks accurately.', 'Repérer heures sur 24 h, quarts d’heure, ouvertures, fermetures et voies en gare sans erreur.'),
    [
      b('Convert spoken 24-hour announcements (quatorze heures trente, dix-neuf heures) without mixing 12h/24h digits', 'Convertir les horaires officiels sur 24 h (quatorze heures trente, dix-neuf heures)'),
      b('Catch « moins le quart » (:45 of the PREVIOUS hour!) vs « et quart » (:15)', 'Distinguer « moins le quart » (:45 de l’heure précédente !) de « et quart » (:15)'),
      b('Separate opening time (« dès / de ») from closing time (« ferme à / jusqu’à »)', 'Distinguer l’heure d’ouverture (« dès / de ») de l’heure de fermeture (« ferme à / jusqu’à »)'),
    ],
    12,
    [
      trap(
        b('Time traps: « moins le quart » and « douze heures » vs « deux heures »', 'Pièges horaires : « moins le quart » et « douze heures / deux heures »'),
        b(
          '• **sept heures moins le quart** is **6:45** (NOT 7:45 and NOT 7:15!). Always subtract 15 minutes from the named hour.\n• **midi** = **12:00 p.m.**, **minuit** = **00:00 / midnight**.\n• **dix-sept heures** (17:00 = 5 p.m.) vs **sept heures** (07:00 = 7 a.m.): listen for the *dix-* prefix!',
          '• **sept heures moins le quart** signifie **6 h 45** (jamais 7 h 45 ni 7 h 15 !). Retranchez toujours 15 minutes à l’heure annoncée.\n• **midi** = **12 h 00**, **minuit** = **00 h 00**.\n• **dix-sept heures** (17 h) contre **sept heures** (7 h) : guettez bien le préfixe *dix-* !',
        ),
      ),
      tip(
        b('Official 24-hour schedules in France & Québec', 'L’heure officielle sur 24 heures en France et au Québec'),
        b(
          'Train stations, museums, clinics, and store voicemails almost always use the **24-hour clock**: **quatorze heures quarante-cinq** (`14 h 45`), **dix-huit heures quinze** (`18 h 15`), **vingt heures trente** (`20 h 30`). Notice also **sans interruption** = open continuously all day (no lunch break!).',
          'Gares, musées, cliniques et répondeurs utilisent presque toujours l’**horaire sur 24 heures** : **quatorze heures quarante-cinq** (`14 h 45`), **dix-huit heures quinze** (`18 h 15`), **vingt heures trente** (`20 h 30`). Retenez aussi **sans interruption** = ouvert en continu toute la journée.',
        ),
      ),
      flash(
        b('Time & schedule expressions', 'Expressions d’heure et d’horaire'),
        [
          ['et quart', b('quarter past (:15)', 'plus quinze minutes (:15)')],
          ['et demie', b('half past (:30)', 'plus trente minutes (:30)')],
          ['moins le quart', b('quarter to (:45 of prior hour)', 'quinze minutes avant l’heure dite (:45)')],
          ['midi / minuit', b('noon (12:00) / midnight (00:00)', 'douze heures (jour) / zéro heure (nuit)')],
          ['sans interruption', b('non-stop / open through lunch', 'ouvert en continu sans pause de midi')],
          ['dès + heure', b('starting from / as early as', 'à partir de cette heure précise')],
        ],
      ),
      hear(
        'Bienvenue au musée des Beaux-Arts. Nous sommes ouverts du mardi au dimanche, de neuf heures trente à dix-huit heures quinze.',
        b('At what time does the museum close?', 'À quelle heure le musée ferme-t-il ?'),
        [
          '18 h 15',
          '9 h 30',
          '18 h 45',
          '16 h 15',
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('"De neuf heures trente à dix-huit heures quinze" means it opens at 9:30 and closes at 18:15.', '« De neuf heures trente à dix-huit heures quinze » donne 18 h 15 comme heure de fermeture.'),
        },
      ),
      hear(
        'Votre attention, s’il vous plaît : le train express pour Ottawa partira à quatorze heures quarante-cinq sur le quai numéro dix-sept.',
        b('What are the exact departure time and platform for the Ottawa train?', 'Quels sont l’heure de départ et le numéro de quai du train pour Ottawa ?'),
        [
          '14 h 45, quai 17',
          '14 h 15, quai 7',
          '15 h 45, quai 17',
          '14 h 45, quai 7',
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Quatorze heures quarante-cinq" = 14:45; "quai numéro dix-sept" = platform 17 (not 7!).', '« Quatorze heures quarante-cinq » = 14 h 45 ; « quai numéro dix-sept » = quai 17.'),
        },
      ),
      hear(
        'Bonjour monsieur, le cabinet médical ferme exceptionnellement à dix-sept heures aujourd’hui. Demain matin, nous ouvrons dès huit heures trente.',
        b('What is unusual about the clinic schedule today?', 'Qu’est-ce qui est particulier aujourd’hui au cabinet médical ?'),
        [
          b('It closes at 5:00 p.m. today (17 h).', 'Il ferme exceptionnellement à 17 h aujourd’hui.'),
          b('It opens at 7:00 a.m. today.', 'Il ouvre dès 7 h aujourd’hui.'),
          b('It is closed all day tomorrow morning.', 'Il est fermé demain matin.'),
          b('It closes at 8:30 p.m. today.', 'Il ferme à 20 h 30 aujourd’hui.'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('"Ferme exceptionnellement à dix-sept heures aujourd’hui" = 17:00 (5 p.m.); 8:30 a.m. is tomorrow’s opening time.', 'Aujourd’hui, il ferme à dix-sept heures (17 h) ; huit heures trente concerne demain matin.'),
        },
      ),
      hear(
        'La boulangerie du quartier est ouverte sans interruption, de sept heures moins le quart jusqu’à vingt heures trente.',
        b('At what time does this bakery open?', 'À quelle heure cette boulangerie ouvre-t-elle ?'),
        [
          '6 h 45',
          '7 h 15',
          '7 h 45',
          '20 h 30',
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('"Sept heures moins le quart" = 15 minutes before 7:00 = 6:45 a.m.!', '« Sept heures moins le quart » correspond à 6 h 45.'),
        },
      ),
      dict(
        'Le magasin ferme à dix-neuf heures trente du lundi au samedi.',
        {
          voice: 'f',
          hint: b('Write the time out in words ("dix-neuf heures trente").', 'Écrivez l’heure en toutes lettres (« dix-neuf heures trente »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['quatorze heures et quart', '14 h 15'],
          ['dix-neuf heures moins le quart', '18 h 45'],
          ['midi et demi', '12 h 30'],
          ['vingt-trois heures', '23 h 00'],
        ],
      ),
      gap(
        P.completeText,
        'La bibliothèque ouvre ___ neuf heures et ___ à dix-huit heures ___, sans interruption à midi.',
        [['dès'], ['ferme'], ['trente']],
        {
          choices: [
            ['dès', 'jusqu’à', 'moins'],
            ['ferme', 'arrive', 'part'],
            ['trente', 'quai', 'billet'],
          ],
          explain: b('Ouvre dès neuf heures (opens at 9), ferme à dix-huit heures trente (closes at 18:30).', '« Ouvre dès neuf heures et ferme à dix-huit heures trente ».'),
        },
      ),
      say(
        'Le train pour Montréal part à quinze heures vingt sur le quai douze.',
        b('The train to Montreal leaves at 3:20 p.m. from platform 12.', 'Le train pour Montréal part à quinze heures vingt sur le quai douze.'),
        { tip: b('Keep "quinze heures vingt" clear and crisp, without swallowing the final -t in "vingt"? Careful: in French "vingt" alone has a silent t!', 'Attention : le -t final de « vingt » seul est muet (dîtes « vin ») !') },
      ),
    ],
    [
      b('« Moins le quart » always means :45 of the PREVIOUS hour (e.g. sept heures moins le quart = 6 h 45).', '« Moins le quart » indique toujours :45 de l’heure précédente (sept heures moins le quart = 6 h 45).'),
      b('Distinguish « de [open] à [close] » carefully: catch whether the question asks when it opens or closes!', 'Vérifiez si la question demande l’heure d’ouverture (« dès / de ») ou de fermeture (« ferme à / jusqu’à »).'),
      b('Listen closely for « dix- » in 17 h, 18 h, and 19 h versus morning 7 h, 8 h, and 9 h.', 'Écoutez attentivement « dix- » dans 17 h, 18 h et 19 h pour ne pas confondre avec 7 h, 8 h et 9 h.'),
    ],
    [
      ['moins le quart', b('quarter to (:45)', 'quinze minutes avant l’heure annoncée')],
      ['et quart', b('quarter past (:15)', 'quinze minutes après l’heure')],
      ['sans interruption', b('open continuously / non-stop', 'sans fermeture le midi')],
      ['exceptionnellement', b('exceptionally (for today only)', 'de manière inhabituelle')],
      ['dès + heure', b('from / starting at (time)', 'à partir de cette heure')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-02-l3-days-months-dates', 'tef26-co-02-l3-jours-mois-et-dates'],
    b('Days, months, dates & scheduling', 'Jours, mois, dates et rendez-vous'),
    b('Capture spoken dates, multi-day closures, and exact appointment days in single-play TEF audio.', 'Saisir dates exactes, fermetures de plusieurs jours et rendez-vous dès la première écoute au TEF.'),
    [
      b('Catch « le premier » (1st) vs cardinal dates (le 21, le 31) and date ranges (du… au…)', 'Identifier « le premier » (1er) et les plages de dates (« du… au… »)'),
      b('Separate « fermé du X au Y » from « nous rouvrons le Z » in shop & clinic voicemails', 'Distinguer la période de fermeture (« fermé du… au… ») de la date de réouverture (« rouvre le… »)'),
      b('Confirm a day, date, and hour inside an A1 clinic scheduling dialogue', 'Confirmer jour, date et heure dans un dialogue guidé de prise de rendez-vous'),
    ],
    13,
    [
      card(
        b('French date patterns you hear on TEF CO', 'Comment s’annoncent les dates à l’oral au TEF'),
        b(
          'In French, only the 1st of the month uses an ordinal word (**le premier mai**). Every other day uses a normal number (**le quatorze juillet**, **le vingt et un mars**, **le trente et un octobre**). Also note that months and days have **no capital letters** in French!',
          'En français, seul le 1er jour emploie un ordinal (**le premier mai**). Tous les autres jours utilisent un nombre cardinal (**le quatorze juillet**, **le vingt et un mars**, **le trente et un octobre**). Jours et mois restent toujours en minuscules en français.',
        ),
        {
          ex: [
            ['fermé du premier au neuf septembre', b('closed September 1 through September 9', 'fermé du 1er au 9 septembre inclus')],
            ['nous rouvrons le lundi dix septembre', b('we reopen on Monday September 10', 'réouverture le lundi 10 septembre')],
            ['jusqu’au vendredi vingt-quatre mai', b('until Friday May 24', 'date limite : vendredi 24 mai')],
          ],
        },
      ),
      hear(
        'Bonjour madame, ici la bibliothèque municipale. Votre livre réservé est arrivé. Vous pouvez venir le chercher jusqu’au vendredi vingt-quatre mai.',
        b('What is the last day to pick up the reserved book?', 'Quel est le dernier jour pour récupérer le livre réservé ?'),
        [
          b('Friday, May 24', 'Le vendredi 24 mai'),
          b('Friday, May 14', 'Le vendredi 14 mai'),
          b('Tuesday, May 24', 'Le mardi 24 mai'),
          b('Saturday, May 25', 'Le samedi 25 mai'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Vendredi vingt-quatre mai" = Friday May 24 (watch 24 vs 14 and Friday vs Tuesday!).', '« Vendredi vingt-quatre mai » correspond au vendredi 24 mai.'),
        },
      ),
      hear(
        'Le festival d’été aura lieu dans le parc central du quatorze au vingt-trois juillet. L’entrée est gratuite pour tous les enfants.',
        b('When does the summer festival take place?', 'Quand se déroule le festival d’été ?'),
        [
          b('From July 14 to July 23', 'Du 14 au 23 juillet'),
          b('From June 4 to June 23', 'Du 4 au 23 juin'),
          b('From July 14 to July 30', 'Du 14 au 30 juillet'),
          b('On July 24 only', 'Le 24 juillet uniquement'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('"Du quatorze au vingt-trois juillet" = July 14 to 23 (juillet vs juin!).', '« Du quatorze au vingt-trois juillet » = du 14 au 23 juillet.'),
        },
      ),
      hear(
        'Attention, notre pharmacie sera fermée pour travaux du premier au neuf septembre. Nous rouvrons le lundi dix septembre à neuf heures.',
        b('When will customers be able to visit this pharmacy again?', 'Quand les clients pourront-ils revenir dans cette pharmacie ?'),
        [
          b('On Monday, September 10 at 9:00 a.m.', 'Le lundi 10 septembre à 9 h'),
          b('On September 1 at 9:00 a.m.', 'Le 1er septembre à 9 h'),
          b('On September 9 at 9:00 a.m.', 'Le 9 septembre à 9 h'),
          b('On Monday, September 19 at 9:00 a.m.', 'Le lundi 19 septembre à 9 h'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('Closed 1st-9th ("du premier au neuf"); reopens Monday September 10 ("lundi dix septembre") at 9:00 a.m.', 'Fermée du 1er au 9 ; réouverture le lundi 10 septembre à 9 h.'),
        },
      ),
      hear(
        'Bonjour monsieur, votre entretien administratif est fixé au mercredi trente et un mars à dix heures précises, au deuxième étage.',
        b('When is the administrative interview scheduled?', 'Quand l’entretien administratif est-il prévu ?'),
        [
          b('Wednesday, March 31 at 10:00 a.m.', 'Mercredi 31 mars à 10 h'),
          b('Tuesday, March 21 at 10:00 a.m.', 'Mardi 21 mars à 10 h'),
          b('Wednesday, March 13 at 10:00 a.m.', 'Mercredi 13 mars à 10 h'),
          b('Thursday, May 31 at 10:00 a.m.', 'Jeudi 31 mai à 10 h'),
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('"Mercredi trente et un mars à dix heures précises" = Wednesday March 31 at 10:00 a.m.', '« Mercredi trente et un mars à dix heures précises » = mercredi 31 mars à 10 h.'),
        },
      ),
      dlg(
        b('Scheduling a dental appointment', 'Prendre rendez-vous chez le dentiste'),
        b('You call a dental receptionist and confirm an available morning date.', 'Vous appelez la secrétaire d’un cabinet dentaire et confirmez une date disponible le matin.'),
        [['Secrétaire', 'f'], ['Patient', 'm2']],
        [
          [0, 'Cabinet dentaire bonjour ! Vous voulez un rendez-vous cette semaine ou la semaine prochaine ?', 'Dental clinic hello! Would you like an appointment this week or next week?'],
          [1, 'La semaine prochaine, s’il vous plaît. Je suis libre le matin.', 'Next week, please. I am free in the morning.'],
          [0, 'Alors j’ai une place le jeudi quatorze novembre à dix heures trente. Ça vous convient ?', 'Then I have an opening on Thursday November 14 at 10:30 a.m. Does that suit you?'],
          [1, {
            options: [
              'Oui, jeudi quatorze novembre à dix heures trente, c’est parfait. Merci !',
              'Non, je préfère le soir à dix-neuf heures mardi dernier.',
              'Voici soixante-dix-neuf euros en espèces.',
            ],
            explain: b('Repeat back the exact day, date, and time to avoid misunderstandings.', 'Répétez exactement jour, date et heure pour confirmer le créneau.'),
          }],
        ],
      ),
      dict(
        'Votre rendez-vous est fixé au mardi douze octobre.',
        {
          voice: 'f2',
          hint: b('No capital letter on "mardi" or "octobre", and hyphenate "rendez-vous".', 'Pas de majuscule à « mardi » ni à « octobre », trait d’union dans « rendez-vous ».'),
        },
      ),
      sort(
        b('Sort each French month into Spring / Summer or Autumn / Winter.', 'Classez chaque mois : Printemps / Été ou Automne / Hiver.'),
        [b('Spring / Summer', 'Printemps / Été'), b('Autumn / Winter', 'Automne / Hiver')],
        [
          ['avril', 0],
          ['juillet', 0],
          ['novembre', 1],
          ['février', 1],
          ['octobre', 1],
          ['juin', 0],
        ],
      ),
      gap(
        P.completeText,
        'La piscine est fermée pour travaux du ___ août au trente et un août ; elle rouvre le ___ quatre ___.',
        [['premier'], ['lundi'], ['septembre']],
        {
          choices: [
            ['premier', 'un', 'dix'],
            ['lundi', 'janvier', 'matin'],
            ['septembre', 'midi', 'quai'],
          ],
          explain: b('Du premier août (August 1st = premier), le lundi quatre septembre (Monday September 4).', '« Du premier août… » (toujours premier pour le 1er) et « le lundi quatre septembre ».'),
        },
      ),
      ord(
        P.order,
        'Mon cours de français commence le lundi neuf septembre.',
        {
          tr: b('My French class starts on Monday, September 9.', 'Mon cours de français commence le lundi neuf septembre.'),
          extra: ['finit'],
          explain: b('Mon cours de français + commence + le lundi neuf septembre.', 'On dit « le + jour + chiffre + mois » sans préposition « en » ni « sur ».'),
        },
      ),
      conj(
        'ouvrir',
        b('Present tense (stating opening hours for shops and offices)', 'Présent (horaires d’ouverture des commerces et services)'),
        [
          ['j’', 'ouvre'],
          ['tu', 'ouvres'],
          ['il / elle', 'ouvre'],
          ['nous', 'ouvrons'],
          ['vous', 'ouvrez'],
          ['ils / elles', 'ouvrent'],
        ],
        {
          given: [0, 3],
          explain: b('Ouvrir conjugates in the present like a regular -er verb (-e, -es, -e, -ons, -ez, -ent), even though its infinitive ends in -ir!', 'Même si l’infinitif finit en -ir, « ouvrir » prend au présent les terminaisons du 1er groupe (-e, -es, -e…).'),
        },
      ),
    ],
    [
      b('Only day 1 uses « premier » (« le premier mai »); days 2-31 use normal numbers (« le douze juin »).', 'Seul le 1er du mois utilise « premier » ; du 2 au 31, on emploie le nombre simple (« le douze juin »).'),
      b('In closure notices, separate the end of closure (« jusqu’au neuf ») from reopening day (« rouvre le dix »).', 'Séparez bien la fin de fermeture (« jusqu’au neuf ») et le jour de réouverture (« rouvre le dix »).'),
      b('Never capitalize French days or months inside a sentence (mardi, octobre).', 'Pas de majuscule aux jours ni aux mois en français (mardi, octobre).'),
    ],
    [
      ['le premier (du mois)', b('the 1st (of the month)', 'seul ordinal utilisé pour la date')],
      ['rouvrir', b('to reopen', 'ouvrir de nouveau après fermeture')],
      ['jusqu’au', b('until / through (that date)', 'limite finale d’une période')],
      ['un entretien', b('an interview / formal meeting', 'rendez-vous officiel en face à face')],
      ['fixé au (date)', b('scheduled for (date)', 'arrêté à une date précise')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-02-l4-alphabet-spelling-addresses', 'tef26-co-02-l4-epellation-noms-adresses-telephone'],
    b('Spelled names, streets & phone digits', 'Épellation des noms, rues et téléphone'),
    b('Decode tricky French alphabet letters (G/J, E/I, H, W, Y), double letters, street addresses, and phone numbers.', 'Distinguer lettres pièges (G/J, E/I, H, W, Y), doubles lettres, adresses et numéros de téléphone à l’oral.'),
    [
      b('Separate G (« jé ») vs J (« ji ») and E (« euh ») vs I (« i ») cleanly when names are spelled', 'Distinguer G (« jé ») et J (« ji »), E (« euh ») et I (« i ») lors d’une épellation'),
      b('Catch street numbers + « avenue / rue » + spelled surname in a single listen', 'Capturer numéro de rue + nom épelé en une seule écoute'),
      b('Hear 10-digit French phone numbers read in two-digit pairs cleanly', 'Noter un numéro de téléphone français dicté par paires de deux chiffres'),
    ],
    13,
    [
      card(
        b('French alphabet letters that trap TEF candidates', 'Les lettres de l’alphabet qui piègent au TEF'),
        b(
          'English speakers often swap pairs of French letter names on single play:\n• **E** (*euh*) vs **I** (*ee*)\n• **G** (*zhé*, like "jey") vs **J** (*zhee*, like "gee"!)\n• **H** (*ash*), **K** (*ka*), **Q** (*ku*), **W** (*double-vé*), **Y** (*i grec*), **Z** (*zède*)\n• Also listen for **deux L** (double L), **accent aigu / grave**, and **tiret** (hyphen).',
          'À l’écoute unique, plusieurs paires créent des confusions fréquentes :\n• **E** (*euh*) contre **I** (*i*)\n• **G** (*gé*) contre **J** (*ji*) !\n• **H** (*ache*), **K** (*ka*), **Q** (*ku*), **W** (*double-vé*), **Y** (*i grec*), **Z** (*zède*)\n• Repérez aussi **deux L** (lettre doublée), **accent aigu / grave** et **tiret**.',
        ),
      ),
      trap(
        b('Phone number trap: 2-digit blocks in France vs single digits in Canada', 'Numéros de téléphone : par paires en France, chiffre par chiffre au Canada'),
        b(
          'In France, phone numbers have 10 digits read as **five two-digit numbers**: *zéro six, soixante-quatorze, quatre-vingt-un, trente-deux, dix-neuf* (`06 74 81 32 19`). In Québec / Canada, speakers often read **digit by digit** (`cinq, un, quatre…`). Either way, all 60-99 rules apply!',
          'En France, un numéro à dix chiffres se dicte en **cinq nombres de deux chiffres** : *zéro six, soixante-quatorze, quatre-vingt-un, trente-deux, dix-neuf* (`06 74 81 32 19`). Au Québec, on lit souvent **chiffre par chiffre** (`cinq, un, quatre…`). Les mêmes pièges 70/90 s’y cachent !',
        ),
      ),
      flash(
        b('Spelling & address dictation terms', 'Vocabulaire de l’épellation et de l’adresse'),
        [
          ['épeler', b('to spell out letter by letter', 'dire chaque lettre d’un mot à voix haute')],
          ['un tiret', b('a hyphen / dash (-)', 'petit trait horizontal entre deux mots')],
          ['en majuscule', b('in capital letter(s)', 'en grande lettre initiale')],
          ['deux T / deux S', b('double T / double S', 'la lettre répétée deux fois de suite')],
          ['accent grave (è)', b('grave accent (è)', 'accent sur e dans Lefèvre, père')],
          ['le code postal', b('postal / ZIP code', 'code de 5 chiffres (France) ou 6 caractères (Canada)')],
        ],
      ),
      hear(
        'Bonjour madame, mon nom de famille est Joubert. Je vous l’épelle doucement : J, O, U, B, E, R, T.',
        b('Which spelling matches the surname spelled aloud?', 'Quelle orthographe correspond au nom épelé ?'),
        [
          'Joubert',
          'Goubert',
          'Jaubert',
          'Jubert',
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('Starts with J ("ji"), followed by O-U ("ou"), B-E-R-T -> Joubert (not G- "jé"!).', 'L’épellation commence par J (« ji ») suivi de O-U (« ou ») : Joubert.'),
        },
      ),
      hear(
        'J’habite au quatre cent soixante-quinze, rue Guizot. Guizot s’écrit G, U, I, Z, O, T.',
        b('Which street address did the speaker give?', 'Quelle adresse la locutrice a-t-elle donnée ?'),
        [
          '475, rue Guizot',
          '465, rue Guizot',
          '475, rue Juizot',
          '475, rue Guisot',
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Quatre cent soixante-quinze" = 475 (not 465), and "G, U, I, Z, O, T" starts with G ("gé") and uses Z.', '475 (« quatre cent soixante-quinze ») + G-U-I-Z-O-T.'),
        },
      ),
      hear(
        'Pour mon adresse courriel, écrivez mon nom sans faute : Lefèvre, L, E, F, E accent grave, V, R, E.',
        b('How is this last name spelled?', 'Comment s’écrit ce nom de famille ?'),
        [
          'Lefèvre',
          'Lefèbvre',
          'Léfèvre',
          'Lafaivre',
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('L-E-F-È-V-R-E (no silent B, and accent grave only on the second E!).', 'L-E-F-È-V-R-E : aucun B et accent grave sur le deuxième E.'),
        },
      ),
      hear(
        'Si vous avez une question, rappelez-moi au zéro six, soixante-quatorze, quatre-vingt-un, trente-deux, dix-neuf.',
        b('Which callback phone number did the speaker dictate?', 'Quel numéro de rappel l’homme a-t-il dicté ?'),
        [
          '06 74 81 32 19',
          '06 64 81 32 19',
          '06 74 91 32 19',
          '06 74 81 22 19',
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('06 + 74 (soixante-quatorze) + 81 (quatre-vingt-un) + 32 + 19.', '06, 74 (« soixante-quatorze »), 81 (« quatre-vingt-un »), 32, 19.'),
        },
      ),
      dict(
        'Mon adresse est le douze, rue Saint-Jean, et mon nom s’écrit G, A, G, N, O, N.',
        {
          voice: 'm',
          hint: b('Spell the number "douze", hyphenate "Saint-Jean", and write "G, A, G, N, O, N".', 'Écrivez « douze » en lettres, « Saint-Jean » avec trait d’union, et « G, A, G, N, O, N ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['G', b('pronounced « zhé » (as in Gérard)', 'prononcé « gé »')],
          ['J', b('pronounced « zhee » (as in Joubert)', 'prononcé « ji »')],
          ['Y', b('called « i grec »', 'nommé « i grec »')],
          ['W', b('called « double-vé »', 'nommé « double-vé »')],
        ],
      ),
      gap(
        P.completeText,
        'Pouvez-vous ___ votre nom de famille, préciser s’il y a un ___ entre deux prénoms et noter le code ___ ?',
        [['épeler'], ['tiret'], ['postal']],
        {
          choices: [
            ['épeler', 'payer', 'ouvrir'],
            ['tiret', 'colis', 'quai'],
            ['postal', 'gratuit', 'chaud'],
          ],
          explain: b('Épeler (spell), un tiret (hyphen), le code postal (postal code).', '« Épeler votre nom », « un tiret », « le code postal ».'),
        },
      ),
      say(
        'J’habite au deux cent quatre-vingts, rue Saint-Denis.',
        b('I live at 280 Saint-Denis Street.', 'J’habite au deux cent quatre-vingts, rue Saint-Denis.'),
        { tip: b('Note: « deux cent quatre-vingts » takes -s at the end when nothing follows, though the -s stays silent!', 'Le nombre 280 s’écrit « deux cent quatre-vingts » (avec s muet à vingts).'), },
      ),
    ],
    [
      b('Lock down G (« gé ») vs J (« ji ») and E (« euh ») vs I (« i ») before test day.', 'Sécurisez la distinction G (« gé ») / J (« ji ») et E (« euh ») / I (« i ») avant l’examen.'),
      b('In French phone numbers, stay alert to 70s and 90s inside two-digit blocks (soixante-quatorze = 74).', 'Dans les numéros de téléphone, surveillez les blocs 70 et 90 (« soixante-quatorze » = 74).'),
      b('Watch spoken spelling cues: « deux L », « accent aigu / grave », « tiret ».', 'Repérez les précisions orales : « deux L », « accent aigu / grave », « tiret ».'),
    ],
    [
      ['épeler', b('to spell aloud', 'énoncer les lettres une à une')],
      ['un tiret', b('a hyphen', 'trait d’union entre deux mots')],
      ['le code postal', b('postal code', 'code de localisation postale')],
      ['l’accent grave (m.)', b('grave accent (è / à / ù)', 'accent incliné vers la gauche')],
      ['l’adresse courriel (f.)', b('email address (Canada)', 'adresse électronique')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-02-l5-devoir-note-tef', 'tef26-co-02-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Numbers, Dates & Spelling', 'Devoir noté type TEF : chiffres, dates, prix et épellation'),
    b('Pass a timed single-play A1 listening exam covering 70/90 prices, trains, half-day closures, dates, phone numbers, and spelled contacts.', 'Réussir un devoir noté à écoute unique sur prix en 70/90, trains, demi-fermetures, dates, numéros et noms épelés.'),
    [
      b('Catch 90s prices, train codes, closing exceptions, and phone blocks under 25-30s timers', 'Saisir prix en 90, numéros de train, fermetures et téléphones en 25-30 secondes'),
      b('Distinguish spelled surname traps (Girard vs Jirard vs Gérard) on single listen', 'Distinguer des noms épelés proches (Girard / Jirard / Gérard) à la première écoute'),
      b('Combine date, spelled client name, and total price accurately on a capstone audio clip', 'Associer date, nom épelé et tarif total sur un message de synthèse final'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Numbers, Dates, Prices & Spelling', 'Devoir noté type TEF : chiffres, dates, tarifs et épellation'),
        b(
          '**TEF A1 Exam Rules**: Each recording plays **once** in tunnel mode with a 25-35s timer and **zero guessing penalty**. Listen all the way through **soixante-… / quatre-vingt-…**, **exception / sauf**, and **spelled letters**!',
          '**Règles du devoir TEF A1** : chaque piste passe **une seule fois** sous chrono de 25 à 35 s et **sans point négatif**. Écoutez jusqu’au bout **soixante-… / quatre-vingt-…**, **sauf…** et chaque **lettre épelée** !',
        ),
      ),
      hear(
        'Bonjour monsieur, pour ces deux billets de train et le café, le total est de quatre-vingt-treize euros quarante, s’il vous plaît.',
        b('What is the total amount to pay?', 'Quel est le montant total à payer ?'),
        [
          '93,40 €',
          '83,40 €',
          '73,40 €',
          '94,30 €',
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Quatre-vingt-treize euros quarante" = 93,40 € (80 + 13 = 93).', '« Quatre-vingt-treize euros quarante » correspond à 93,40 €.'),
        },
      ),
      hear(
        'Attention, le train numéro sept cent soixante-deux pour Bordeaux partira à dix-neuf heures quinze sur le quai numéro quatorze.',
        b('Which option lists the right train number, time, and platform?', 'Quelle réponse indique le bon numéro de train, l’heure et le quai ?'),
        [
          b('Train 762, 19 h 15, platform 14', 'Train 762, 19 h 15, quai 14'),
          b('Train 772, 19 h 15, platform 14', 'Train 772, 19 h 15, quai 14'),
          b('Train 762, 19 h 50, platform 4', 'Train 762, 19 h 50, quai 4'),
          b('Train 662, 19 h 15, platform 14', 'Train 662, 19 h 15, quai 14'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('"Sept cent soixante-deux" = 762; "dix-neuf heures quinze" = 19 h 15; "quai numéro quatorze" = quai 14.', '762 (« sept cent soixante-deux »), 19 h 15 et quai 14 (« quatorze »).'),
        },
      ),
      hear(
        'Le secrétariat de l’école est ouvert du lundi au vendredi de huit heures trente à dix-sept heures, sauf le mercredi où nous fermons à midi.',
        b('At what time does the school office close on Wednesdays?', 'À quelle heure le secrétariat ferme-t-il le mercredi ?'),
        [
          '12 h 00',
          '17 h 00',
          '8 h 30',
          '14 h 00',
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('"Sauf le mercredi où nous fermons à midi" gives the Wednesday exception: 12:00 p.m.', '« Sauf le mercredi où nous fermons à midi » précise l’horaire spécial du mercredi : 12 h 00.'),
        },
      ),
      hear(
        'Pour participer à la sortie d’automne, merci de vous inscrire avant le jeudi vingt-neuf septembre à seize heures au secrétariat.',
        b('What is the exact registration deadline?', 'Quelle est la date limite exacte pour s’inscrire ?'),
        [
          b('Thursday, September 29 at 4:00 p.m. (16 h)', 'Jeudi 29 septembre à 16 h'),
          b('Thursday, October 29 at 4:00 p.m. (16 h)', 'Jeudi 29 octobre à 16 h'),
          b('Tuesday, September 19 at 4:00 p.m. (16 h)', 'Mardi 19 septembre à 16 h'),
          b('Thursday, September 29 at 6:00 a.m. (6 h)', 'Jeudi 29 septembre à 6 h'),
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('"Jeudi vingt-neuf septembre à seize heures" = Thursday Sept 29 at 16:00.', '« Jeudi vingt-neuf septembre à seize heures » = jeudi 29 septembre à 16 h.'),
        },
      ),
      hear(
        'Bonjour madame, ce colis recommandé est au nom de madame Girard, G, I, R, A, R, D, au soixante-seize, avenue Victor-Hugo.',
        b('Which recipient name and street number are correct?', 'Quel nom de destinataire et quel numéro de rue sont exacts ?'),
        [
          'Mme Girard, 76',
          'Mme Jirard, 76',
          'Mme Girard, 66',
          'Mme Gérard, 76',
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('G ("gé") + I ("i") -> Girard (not Jirard or Gérard), and "soixante-seize" = 76 (not 66).', 'G-I-R-A-R-D = Girard, et « soixante-seize » = 76.'),
        },
      ),
      hear(
        'Pour confirmer votre rendez-vous, rappelez notre cabinet au zéro un, quatre-vingt-douze, soixante et onze, quarante-cinq, dix-huit.',
        b('Which callback number should the listener dial?', 'Quel numéro faut-il composer pour rappeler le cabinet ?'),
        [
          '01 92 71 45 18',
          '01 82 61 45 18',
          '01 92 61 45 18',
          '01 92 71 55 18',
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('01 + 92 (quatre-vingt-douze) + 71 (soixante et onze) + 45 + 18.', '01, 92 (« quatre-vingt-douze »), 71 (« soixante et onze »), 45, 18.'),
        },
      ),
      dict(
        'Ce billet coûte soixante-dix-huit euros pour le quatorze juillet.',
        {
          voice: 'f2',
          hint: b('Hyphenate "soixante-dix-huit" and keep "juillet" lowercase.', 'Traits d’union dans « soixante-dix-huit » et minuscule à « juillet ».'),
        },
      ),
      gap(
        P.completeText,
        'Votre chambre est réservée pour le ___ octobre au tarif de ___ euros, au nom de madame ___.',
        [['vingt et un'], ['quatre-vingt-dix'], ['Martin']],
        {
          choices: [
            ['vingt et un', 'quai douze', 'tiret'],
            ['quatre-vingt-dix', 'jeudi matin', 'postal'],
            ['Martin', 'octobre', 'premier'],
          ],
          explain: b('Vingt et un octobre (Oct 21), quatre-vingt-dix euros (90 €), madame Martin.', '« Le vingt et un octobre », « quatre-vingt-dix euros », « madame Martin ».'),
        },
      ),
      ord(
        P.order,
        'Le secrétariat ferme exceptionnellement à midi le mercredi.',
        {
          tr: b('The office closes exceptionally at noon on Wednesdays.', 'Le secrétariat ferme exceptionnellement à midi le mercredi.'),
          extra: ['jamais'],
          explain: b('Le secrétariat + ferme exceptionnellement + à midi + le mercredi.', 'Place naturelle de l’adverbe « exceptionnellement » juste après le verbe.'),
        },
      ),
      conj(
        'noter',
        b('Present tense (jotting down numbers and spelled names)', 'Présent (noter chiffres et noms épelés)'),
        [
          ['je', 'note'],
          ['tu', 'notes'],
          ['il / elle', 'note'],
          ['nous', 'notons'],
          ['vous', 'notez'],
          ['ils / elles', 'notent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: note only one t in "noter" (unlike "donner"!).', 'Verbe régulier en -er : attention à l’orthographe avec un seul t (je note, nous notons).'),
        },
      ),
      hear(
        'Bonjour, ici l’agence Voyage Soleil. Vos deux billets pour le dix-huit août sont réservés au nom de monsieur Bouchard, B, O, U, C, H, A, R, D, pour un montant total de quatre-vingt-seize euros.',
        b('Capstone check: Which option matches ALL THREE details (passenger name, travel date, and total price)?', 'Synthèse : quelle option rassemble les TROIS informations exactes (nom, date et prix total) ?'),
        [
          b('M. Bouchard, August 18, 96 €', 'M. Bouchard, 18 août, 96 €'),
          b('M. Pouchard, August 18, 86 €', 'M. Pouchard, 18 août, 86 €'),
          b('M. Bouchard, August 8, 96 €', 'M. Bouchard, 8 août, 96 €'),
          b('M. Bouchard, August 18, 76 €', 'M. Bouchard, 18 août, 76 €'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('B-O-U-C-H-A-R-D = Bouchard; "dix-huit août" = August 18 (not 8!); "quatre-vingt-seize euros" = 96 € (not 86 or 76).', 'Bouchard (B-O-U-C-H-A-R-D), 18 août (« dix-huit août ») et 96 € (« quatre-vingt-seize »).'),
        },
      ),
    ],
    [
      b('Cross-check all three elements on longer A1 confirmations: spelled letter + date digit + 70/90 price.', 'Contrôlez les trois éléments clés : lettre épelée + chiffre de la date + prix en 70/90.'),
      b('Watch « sauf » in schedule clips: it changes closing hours for one specific day (e.g. mercredi à midi).', 'Guettez « sauf » dans les horaires : il modifie l’heure d’un jour précis (ex. le mercredi à midi).'),
      b('In French phone pairs, break down « quatre-vingt-douze / soixante et onze » mentally into 92 / 71 right away.', 'Traduisez mentalement chaque paire (« quatre-vingt-douze » -> 92, « soixante et onze » -> 71) sans attendre la fin du numéro.'),
    ],
    [
      ['un montant total', b('a total amount', 'somme globale à régler')],
      ['un colis recommandé', b('a registered parcel', 'paquet remis contre signature')],
      ['sauf le mercredi', b('except on Wednesdays', 'hormis le mercredi')],
      ['vingt et un', b('twenty-one (21)', 'nombre 21 (avec « et » sans trait d’union ou rectifié)')],
      ['noter', b('to write down / note', 'écrire pour ne pas oublier')],
    ],
  ),
];

export default lessons;
