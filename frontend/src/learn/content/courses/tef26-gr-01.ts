import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Build rock-solid A1 sentence structure for the 2026 TEF Canada, TEFAQ, and TEF IRN exams. You will master French Subject-Verb-Object-Time-Place word order, distinguish c’est from il/elle est in introductions, form natural questions across three registers, and avoid the classic ne… pas / jamais / rien / plus / de traps that cost easy points in listening, reading, and speaking.',
    'Construisez des phrases A1 solides pour le TEF Canada, le TEFAQ et le TEF IRN 2026. Vous maîtriserez l’ordre sujet-verbe-complément, la différence entre c’est et il/elle est, les trois registres de la question et les pièges de négation (ne… pas, jamais, rien, plus, pas de) en écoute, lecture et expression.',
  ),
  outcomes: [
    b('Keep clean French word order across statements and questions', 'Respecter l’ordre des mots en phrase affirmative et interrogative'),
    b('Choose accurately between c’est and il/elle est', 'Choisir sans erreur entre c’est et il/elle est'),
    b('Decode spoken and written negations (pas, jamais, rien, plus, personne)', 'Décoder la négation à l’oral et à l’écrit (pas, jamais, rien, plus, personne)'),
    b('Apply the de / d’ rule vs the être exception after negation', 'Appliquer la règle de / d’ et l’exception du verbe être à la négation'),
  ],
};

const C = 'tef26-gr-01';

const lessons: Lesson[] = [
  lesson(
    C, 1,
    ['tef26-gr-01-l1-word-order', 'tef26-gr-01-l1-ordre-des-mots'],
    b('Word order and c’est vs il est', 'Ordre des mots et c’est ou il est'),
    b('Lock in French sentence architecture and introduce people, jobs, and places accurately in opening TEF items.', 'Maîtriser l’architecture de la phrase française et présenter personnes, métiers et lieux dès les premières questions du TEF.'),
    [
      b('Understand how A1 grammar powers TEF CE and CO', 'Comprendre le rôle de la grammaire A1 en CE et CO'),
      b('Place subject, verb, object, place, and time cleanly', 'Placer sujet, verbe, objet, lieu et temps dans l’ordre'),
      b('Distinguish c’est + noun from il/elle est + adjective/job', 'Distinguer c’est + nom de il/elle est + adjectif ou métier'),
    ],
    12,
    [
      exam(
        b('TEF 2026 opening grammar roadmap', 'Feuille de route A1 du TEF 2026'),
        b('In the modernized TEF, **Compréhension écrite** (40 questions, 60 min, free navigation) and **Compréhension orale** (40 questions, 40 min, single play) both carry **zero penalty for wrong answers**. Early A1 items test clean **word order** and **identification structures** (c’est vs il/elle est), which you also need in **EO Section A**.', 'Dans le TEF modernisé, la **Compréhension écrite** (40 questions, 60 min, navigation libre) et la **Compréhension orale** (40 questions, 40 min, écoute unique) n’appliquent **aucune pénalité pour erreur**. Les premières questions A1 vérifient l’**ordre des mots** et l’**identification** (c’est ou il/elle est), essentielles aussi en **EO section A**.'),
      ),
      card(
        b('Core word order & c’est vs il est', 'Ordre de base et c’est vs il est'),
        b('French sentences follow **Subject + Verb + Object + Place / Time**: *Je travaille à la mairie tous les matins.* Use **c’est / ce sont** before a **determiner + noun** (*C’est mon collègue*, *C’est une bonne idée*) or standalone adjective (*C’est super !*). Use **il / elle est** directly before an **adjective** or **profession without an article** (*Il est ingénieur*, *Elle est très ponctuelle*).', 'La phrase suit l’ordre **Sujet + Verbe + Objet + Lieu / Temps** : *Je travaille à la mairie tous les matins.* Employez **c’est / ce sont** devant un **déterminant + nom** (*C’est mon collègue*, *C’est une bonne idée*) ou un adjectif seul (*C’est super !*). Employez **il / elle est** directement devant un **adjectif** ou un **métier sans article** (*Il est ingénieur*, *Elle est très ponctuelle*).'),
        {
          table: {
            head: [b('Structure', 'Structure'), b('Rule', 'Règle'), b('Example', 'Exemple')],
            rows: [
              ['c’est / ce sont', b('+ determiner + noun / proper name', '+ déterminant + nom / nom propre'), 'C’est le directeur. / C’est Paul.'],
              ['il / elle est', b('+ profession (no article) or adjective', '+ métier (sans article) ou adjectif'), 'Il est médecin. / Elle est prête.'],
              ['c’est + adj.', b('general comment on a situation', 'commentaire général sur une situation'), 'Travailler ici, c’est pratique !'],
            ],
          },
          ex: [
            ['Voici Karim : c’est un ami et il est pharmacien.', 'Here is Karim: he is a friend and he is a pharmacist.'],
            ['La bibliothèque est ouverte ici le samedi.', 'The library is open here on Saturdays.'],
          ],
        },
      ),
      flash(
        b('Core identification & place words', 'Mots clés d’identification et de lieu'),
        [
          ['c’est', b('it is / this is (+ noun)', 'c’est (+ nom avec article)')],
          ['il est / elle est', b('he / she is (+ job or adjective)', 'il / elle est (+ métier ou adjectif)')],
          ['voici', b('here is', 'sert à présenter quelqu’un ou quelque chose')],
          ['maintenant', b('now', 'en ce moment')],
          ['ici', b('here', 'dans cet endroit')],
          ['tous les matins', b('every morning', 'chaque matin')],
        ],
      ),
      hear(
        'Bonjour, la clinique médicale est ouverte aujourd’hui de huit heures à dix-neuf heures. L’accueil est au deuxième étage, juste devant l’ascenseur.',
        b('Where is the clinic reception?', 'Où se trouve l’accueil de la clinique ?'),
        [
          b('On the second floor, in front of the lift', 'Au deuxième étage, devant l’ascenseur'),
          b('On the ground floor, behind the stairs', 'Au rez-de-chaussée, derrière l’escalier'),
          b('On the eighth floor, next to the pharmacy', 'Au huitième étage, à côté de la pharmacie'),
          b('Closed today until 7 p.m.', 'Fermé aujourd’hui jusqu’à 19 h'),
        ],
        { voice: 'f', timer: 35, explain: b('Listen for place cues at the end: au deuxième étage, devant l’ascenseur.', 'Repérez les indices de lieu : au deuxième étage, devant l’ascenseur.') },
      ),
      doc(
        {
          look: 'notice',
          title: b('Municipal Library - Montréal', 'Bibliothèque municipale - Montréal'),
          text: 'BIBLIOTHÈQUE SAINT-HENRI\nOuvert du mardi au dimanche.\nL’inscription est gratuite pour les résidents.\nPrésentez une pièce d’identité et une preuve d’adresse à l’accueil.',
        },
        b('What must a resident bring to register?', 'Que faut-il présenter pour s’inscrire ?'),
        [
          b('An ID document and proof of address', 'Une pièce d’identité et un justificatif de domicile'),
          b('A registration fee of 20 dollars', 'Des frais d’inscription de 20 dollars'),
          b('A library card from another city', 'Une carte d’une autre ville'),
          b('A written letter from an employer', 'Une lettre écrite d’un employeur'),
        ],
        { timer: 40 },
      ),
      mc(P.form, ['Il est', 'C’est', 'Il a', 'C’est un'], {
        fr: 'Mon collègue ? ___ informaticien à Ottawa.',
        explain: b('Profession without an article after être uses il/elle est.', 'Un métier sans article après être demande il/elle est.'),
      }),
      mc(P.form, ['C’est', 'Il est', 'Elle est', 'Il y a'], {
        fr: 'Qui attend devant la porte ? ___ le facteur.',
        explain: b('With a determiner + noun (le facteur), French uses c’est.', 'Devant un déterminant + nom (le facteur), on emploie c’est.'),
      }),
      pairs(
        P.match,
        [
          ['C’est un bon quartier.', b('It is a nice neighbourhood.', 'C’est un endroit agréable pour vivre.')],
          ['Elle est comptable.', b('She is an accountant.', 'C’est sa profession.')],
          ['Il est très patient.', b('He is very patient.', 'Il garde son calme.')],
          ['Voici mon passeport.', b('Here is my passport.', 'Je vous montre mon passeport.')],
          ['Le bureau est fermé.', b('The office is closed.', 'On ne peut pas entrer.')],
        ],
      ),
      gap(
        P.completeText,
        'Voici Marc. ___ mon voisin de palier. ___ ingénieur à Montréal et ___ vraiment sympathique.',
        [['C’est'], ['Il est'], ['il est']],
        {
          choices: [
            ['C’est', 'Il est', 'Elle est'],
            ['Il est', 'C’est', 'Il a'],
            ['il est', 'c’est', 'il fait'],
          ],
          explain: b('Determiner + noun -> C’est; profession/adjective -> Il est.', 'Déterminant + nom -> C’est ; métier ou adjectif -> Il est.'),
        },
      ),
      ord(P.order, 'Je travaille à la mairie tous les matins.', {
        extra: ['ne', 'pas'],
        tr: 'I work at the city hall every morning.',
      }),
      conj(
        'être',
        b('present', 'présent'),
        [['je', 'suis'], ['tu', 'es'], ['il / elle', 'est'], ['nous', 'sommes'], ['vous', 'êtes'], ['ils / elles', 'sont']],
        { given: [0], explain: b('Master être first: it anchors both c’est and il/elle est.', 'Maîtrisez être en priorité : il porte c’est et il/elle est.') },
      ),
    ],
    [
      b('Standard French order: Subject + Verb + Object + Place + Time.', 'Ordre standard : Sujet + Verbe + Objet + Lieu + Temps.'),
      b('Use c’est / ce sont + determiner + noun, or c’est + general adjective.', 'Employez c’est / ce sont + déterminant + nom, ou c’est + adjectif général.'),
      b('Use il / elle est + adjective or profession (no article).', 'Employez il / elle est + adjectif ou métier sans article.'),
      b('TEF CE/CO have zero guessing penalty: answer every item.', 'Les épreuves de CE/CO du TEF n’ont aucune pénalité : répondez à tout.'),
    ],
    [
      ['la mairie', b('city hall', 'administration municipale')],
      ['le facteur', b('mail carrier', 'employé qui distribue le courrier')],
      ['une pièce d’identité', b('ID document', 'document officiel avec photo')],
      ['ponctuel / ponctuelle', b('punctual, on time', 'qui arrive à l’heure')],
      ['le voisin de palier', b('next-door neighbour', 'personne qui habite sur le même étage')],
    ],
  ),

  lesson(
    C, 2,
    ['tef26-gr-01-l2-negation-traps', 'tef26-gr-01-l2-pieges-de-negation'],
    b('Negation traps: pas, jamais, rien, plus', 'Pièges de négation : pas, jamais, rien, plus'),
    b('Spot spoken and written negations fast so you never reverse the meaning of a TEF listening clip.', 'Repérer vite les formes négatives à l’oral et à l’écrit pour ne jamais inverser le sens d’un extrait du TEF.'),
    [
      b('Build ne… pas, ne… jamais, ne… rien, ne… plus, ne… personne', 'Construire ne… pas, ne… jamais, ne… rien, ne… plus, ne… personne'),
      b('Catch fast spoken negations when ne is dropped', 'Repérer la négation à l’oral familier quand ne disparaît'),
      b('Separate ne… plus (no longer) from ne… jamais (never)', 'Distinguer ne… plus (arrêt) de ne… jamais (fréquence nulle)'),
    ],
    12,
    [
      trap(
        b('Spoken ne drops, but the second word carries the meaning!', 'À l’oral, ne disparaît, mais le second mot garde tout le sens !'),
        b('In everyday French heard in TEF CO dialogues, speakers often drop **ne**: *J’ai pas le temps*, *Il vient plus ici*. Always listen for **pas, jamais, rien, plus, personne** right after the verb. Also remember **ne… plus** means *not anymore* (it happened before, now stopped), whereas **ne… jamais** means *never*.', 'Dans les dialogues courants de la CO, les locuteurs omettent souvent **ne** : *J’ai pas le temps*, *Il vient plus ici*. Écoutez toujours **pas, jamais, rien, plus, personne** après le verbe. Attention : **ne… plus** signifie *pas davantage* (changement), tandis que **ne… jamais** signifie *à aucun moment*.'),
      ),
      tip(
        b('The negation sandwich rule', 'La règle du sandwich négatif'),
        b('Place **ne / n’** right before the conjugated verb and the second element (**pas / jamais / rien / plus / personne**) right after it: *Je **n’**habite **pas** loin.* Note: **n’** replaces **ne** before a vowel or silent h (*n’aime, n’habite*).', 'Placez **ne / n’** juste avant le verbe conjugué et le second terme (**pas / jamais / rien / plus / personne**) juste après : *Je **n’**habite **pas** loin.* **n’** remplace **ne** devant une voyelle ou un h muet (*n’aime, n’habite*).'),
      ),
      flash(
        b('Essential TEF negation pairs', 'Paires négatives essentielles au TEF'),
        [
          ['ne… pas', b('not (basic negation)', 'négation simple')],
          ['ne… jamais', b('never (0% frequency)', 'à aucun moment')],
          ['ne… plus', b('no longer / no more (stopped)', 'changement : c’est fini')],
          ['ne… rien', b('nothing (replaces tout / quelque chose)', 'aucune chose')],
          ['ne… personne', b('nobody / no one (replaces quelqu’un)', 'aucun individu')],
          ['pas encore', b('not yet (expected soon)', 'pas jusqu’à maintenant')],
        ],
      ),
      hear(
        'Désolé madame, il n’y a plus de billets pour le train de quatorze heures. Le prochain départ disponible est à seize heures trente.',
        b('Why can the woman not take the 2 p.m. train?', 'Pourquoi la voyageuse ne peut-elle pas prendre le train de 14 h ?'),
        [
          b('There are no tickets left for 2 p.m.', 'Il n’y a plus de billets pour 14 h'),
          b('The train was cancelled for repairs', 'Le train est annulé pour travaux'),
          b('She arrived at the wrong station', 'Elle s’est trompée de gare'),
          b('Tickets are only sold tomorrow', 'Les billets sont vendus demain seulement'),
        ],
        { voice: 'm', timer: 35, explain: b('Il n’y a plus de billets = sold out / no longer available.', 'Il n’y a plus de billets indique que tout est vendu.') },
      ),
      mc(P.word, ['rien', 'personne', 'jamais', 'plus'], {
        fr: 'Excusez-moi, je n’ai ___ compris à la consigne, pouvez-vous répéter ?',
        explain: b('Nothing = ne… rien.', 'Rien exprime l’absence de chose comprise.'),
      }),
      mc(P.word, ['plus', 'jamais', 'rien', 'pas encore'], {
        fr: 'Avant, je prenais la voiture tous les jours, mais maintenant je ne conduis ___.',
        explain: b('Change from past habit to now -> ne… plus (no longer).', 'Changement par rapport au passé -> ne… plus.'),
      }),
      sort(
        b('Sort each negation by what it cancels.', 'Classez chaque négation selon son sens.'),
        [b('Time or habit (jamais / plus)', 'Temps ou habitude (jamais / plus)'), b('Thing or person (rien / personne)', 'Chose ou personne (rien / personne)')],
        [
          ['Je ne prends jamais le taxi.', 0],
          ['Il ne travaille plus le samedi.', 0],
          ['Elle ne voit personne dans la salle.', 1],
          ['Nous n’achetons rien aujourd’hui.', 1],
          ['Tu ne viens plus au club ?', 0],
          ['Ils ne connaissent personne à Lyon.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Le bureau n’est ___ ouvert le samedi. Je n’ai ___ à envoyer aujourd’hui, et je ne travaille ___ dans ce bâtiment le week-end.',
        [['jamais'], ['rien'], ['plus']],
        {
          choices: [
            ['jamais', 'personne', 'rien'],
            ['rien', 'jamais', 'plus'],
            ['plus', 'personne', 'rien'],
          ],
          explain: b('Never open (jamais), nothing to send (rien), no longer work there on weekends (plus).', 'Jamais ouvert, rien à envoyer, ne travaille plus le week-end.'),
        },
      ),
      ord(P.order, 'Je ne comprends rien à cette règle.', {
        extra: ['personne', 'toujours'],
        tr: 'I do not understand anything about this rule.',
      }),
      pairs(
        P.match,
        [
          ['Je mange souvent ici.', 'Je ne mange jamais ici.'],
          ['Il reste du café.', 'Il n’y a plus de café.'],
          ['Quelqu’un téléphone.', 'Personne ne téléphone.'],
          ['Je vois tout.', 'Je ne vois rien.'],
          ['C’est déjà prêt.', 'Ce n’est pas encore prêt.'],
        ],
        true,
      ),
      dict('Je ne prends jamais le métro le dimanche.', {
        voice: 'm2',
        hint: b('Watch the verb ending on prends and the negative sandwich ne… jamais.', 'Attention au -s final de prends et à la structure ne… jamais.'),
      }),
    ],
    [
      b('Wrap ne / n’ + conjugated verb + pas / jamais / rien / plus / personne.', 'Encadrez le verbe conjugué : ne / n’ + verbe + pas / jamais / rien / plus / personne.'),
      b('In speech, ne is often dropped; listen closely to the second negative word.', 'À l’oral, ne tombe souvent ; écoutez bien le deuxième mot négatif.'),
      b('ne… plus = not anymore; ne… jamais = never; pas encore = not yet.', 'ne… plus = c’est fini ; ne… jamais = à aucun moment ; pas encore = bientôt peut-être.'),
    ],
    [
      ['la consigne', b('instruction, rule', 'indication donnée à un candidat')],
      ['disponible', b('available', 'libre, prêt à être utilisé')],
      ['conduire', b('to drive', 'diriger une voiture')],
      ['comprendre', b('to understand', 'saisir le sens')],
      ['le bâtiment', b('building', 'construction, immeuble')],
    ],
  ),

  lesson(
    C, 3,
    ['tef26-gr-01-l3-questions-and-dialogues', 'tef26-gr-01-l3-questions-et-dialogues'],
    b('Questions and TEF phone calls', 'Questions et appels téléphoniques TEF'),
    b('Ask clear questions with est-ce que, question words, and inversion in authentic TEF notices and phone dialogues.', 'Poser des questions claires avec est-ce que, les mots interrogatifs et l’inversion dans des avis et appels types du TEF.'),
    [
      b('Switch smoothly between intonation, est-ce que, and inversion', 'Passer de l’intonation à est-ce que et à l’inversion'),
      b('Match quel / quelle / où / quand / combien accurately', 'Accorder quel / quelle et choisir où / quand / combien'),
      b('Handle a simulated TEF EO Section A phone call', 'Réussir un appel simulé de type TEF EO section A'),
    ],
    13,
    [
      card(
        b('Three question registers & key question words', 'Trois registres de question et mots interrogatifs'),
        b('French has three question forms: **1. Intonation** (casual speech): *Vous ouvrez à quelle heure ?* **2. Est-ce que** (neutral, ideal in TEF EO-A): *Est-ce que vous ouvrez à neuf heures ?* **3. Inversion** (formal/written): *Ouvrez-vous le dimanche ?* Remember **quel** agrees with the noun: *quel jour, quelle adresse, quels tarifs*.', 'Il existe trois façons de poser une question : **1. L’intonation** (oral familier) : *Vous ouvrez à quelle heure ?* **2. Est-ce que** (neutre, idéal en TEF EO-A) : *Est-ce que vous ouvrez à neuf heures ?* **3. L’inversion** (formel/écrit) : *Ouvrez-vous le dimanche ?* **Quel** s’accorde avec le nom : *quel jour, quelle adresse, quels tarifs*.'),
        {
          ex: [
            ['Est-ce que le bureau est ouvert le samedi ?', 'Is the office open on Saturday?'],
            ['Quelle est votre adresse courriel ?', 'What is your email address?'],
            ['Combien coûte l’abonnement mensuel ?', 'How much does the monthly pass cost?'],
          ],
        },
      ),
      doc(
        {
          look: 'sms',
          title: b('Text from Nadia', 'SMS de Nadia'),
          text: 'Salut ! Tu arrives à quelle heure à la gare ? Le rendez-vous avec la conseillère n’est pas à 10 h, il est à 10 h 30, salle 4. N’oublie pas ton passeport !',
        },
        b('At what time is the appointment?', 'À quelle heure est le rendez-vous ?'),
        [
          b('At 10:30 a.m. in room 4', 'À 10 h 30, en salle 4'),
          b('At 10:00 a.m. at the train station', 'À 10 h, devant la gare'),
          b('At 4:00 p.m. without documents', 'À 16 h, sans document'),
          b('Cancelled until tomorrow', 'Reporté à demain'),
        ],
        { timer: 40, explain: b('Watch the negation correction: n’est pas à 10 h, il est à 10 h 30.', 'Attention à la correction négative : n’est pas à 10 h, il est à 10 h 30.') },
      ),
      doc(
        {
          look: 'email',
          title: b('Evening French Classes', 'Cours de français du soir'),
          text: 'Objet : Inscriptions de printemps\n\nBonjour,\nLes inscriptions ne commencent pas lundi, mais mercredi à 9 h précises. Le tarif est de 45 dollars par trimestre pour les nouveaux arrivants.\nCordialement,\nLe secrétariat',
        },
        b('When do registrations actually open?', 'Quand les inscriptions commencent-elles vraiment ?'),
        [
          b('Wednesday at 9:00 a.m.', 'Mercredi à 9 h'),
          b('Monday at 9:00 a.m.', 'Lundi à 9 h'),
          b('Next spring only', 'Seulement au printemps prochain'),
          b('Every evening for 45 dollars', 'Tous les soirs pour 45 dollars'),
        ],
        { timer: 45 },
      ),
      hear(
        'Bonjour, vous écoutez la boîte vocale de la pharmacie du Centre. Nous sommes fermés le lundi matin. Le lundi après-midi, nous ouvrons de quatorze heures à vingt heures.',
        b('When does the pharmacy open on Mondays?', 'Quand la pharmacie ouvre-t-elle le lundi ?'),
        [
          b('At 2:00 p.m.', 'À 14 h'),
          b('At 8:00 a.m.', 'À 8 h'),
          b('It is closed all Monday', 'Elle est fermée toute la journée'),
          b('At 8:00 p.m.', 'À 20 h'),
        ],
        { voice: 'f2', timer: 35 },
      ),
      hear(
        'Allô Léa, c’est Thomas. Je ne suis pas chez moi ce soir, je rentre seulement demain matin. Ne sonne pas à mon appartement après vingt heures, ma colocataire dort tôt !',
        b('Why should Léa not ring the doorbell after 8 p.m.?', 'Pourquoi Léa ne doit-elle pas sonner après 20 h ?'),
        [
          b('Thomas’s flatmate goes to bed early', 'La colocataire de Thomas se couche tôt'),
          b('The building door is broken', 'La porte de l’immeuble est cassée'),
          b('Thomas is hosting a loud meeting', 'Thomas organise une réunion'),
          b('Léa does not have the code', 'Léa n’a pas le code d’entrée'),
        ],
        { voice: 'm', timer: 40 },
      ),
      dlg(
        b('TEF EO-A simulation: calling the municipal pool', 'Simulation TEF EO-A : appel à la piscine'),
        b('You phone the municipal pool reception to ask about hours and prices.', 'Vous téléphonez à l’accueil de la piscine municipale pour vous renseigner.'),
        [['Camille', 'f'], ['Accueil Piscine', 'm2']],
        [
          [1, 'Bonjour, piscine municipale Saint-Jean, j’écoute.', 'Hello, Saint-Jean municipal pool, how can I help?'],
          [0, {
            options: [
              'Bonjour ! Est-ce que la piscine est ouverte le dimanche matin ?',
              'Bonjour ! La piscine ouverte dimanche matin non ?',
              'Bonjour ! Pourquoi fermez-vous tous les jours ?',
              'Bonjour ! Où habitez-vous le dimanche ?',
            ],
            explain: b('Use est-ce que + clear verb for polite, natural TEF EO-A questions.', 'Utilisez est-ce que + verbe pour une question polie et claire en TEF EO-A.'),
          }],
          [1, 'Oui, nous sommes ouverts de neuf heures à dix-sept heures le dimanche.', 'Yes, we are open from 9 a.m. to 5 p.m. on Sundays.'],
          [0, {
            options: [
              'Parfait ! Et quel est le tarif pour les résidents ?',
              'Parfait ! Combien êtes-vous le tarif ?',
              'Parfait ! Quelle prix est pour les résidents ?',
              'Parfait ! Qui coûte le billet ?',
            ],
            explain: b('Tarif is masculine singular, so use quel est le tarif.', 'Tarif est masculin singulier : quel est le tarif.'),
          }],
          [1, 'C’est cinq dollars avec une carte de résident. Il n’y a pas besoin de réserver.', 'It’s five dollars with a resident card. No need to book.'],
          [0, 'Merci beaucoup pour ces informations, bonne journée !', 'Thank you very much for this information, have a nice day!'],
        ],
        true,
      ),
      mc(P.form, ['Quelle', 'Quel', 'Quelles', 'Combien'], {
        fr: '___ est votre date de naissance ?',
        explain: b('La date is feminine singular -> Quelle.', 'La date est féminin singulier -> Quelle.'),
      }),
      gap(
        P.complete,
        '___ coûte le billet d’autobus, et ___ part le prochain car pour Sherbrooke ?',
        [['Combien'], ['quand']],
        {
          choices: [
            ['Combien', 'Quel', 'Où'],
            ['quand', 'qui', 'combien'],
          ],
          explain: b('Price = combien; time of departure = quand.', 'Prix = combien ; heure de départ = quand.'),
        },
      ),
      ord(P.order, 'Est-ce que vous habitez près de la gare ?', {
        extra: ['qui', 'jamais'],
        tr: 'Do you live near the train station?',
      }),
      say(
        'Bonjour, est-ce que le bureau est encore ouvert aujourd’hui ?',
        'Hello, is the office still open today?',
        { tip: b('Keep rising intonation on aujourd’hui at the end of the question.', 'Montez légèrement la voix sur aujourd’hui à la fin de la question.') },
      ),
      dict('Quel est votre numéro de téléphone, s’il vous plaît ?', {
        voice: 'f',
        hint: b('Numéro is masculine singular (Quel) and s’il vous plaît ends with -t.', 'Numéro est masculin (Quel) et s’il vous plaît prend un -t final.'),
      }),
    ],
    [
      b('Three question styles: intonation (casual), est-ce que (standard), inversion (formal).', 'Trois formes : intonation (courant), est-ce que (standard), inversion (soutenu).'),
      b('Quel agrees with the noun: quel tarif, quelle date, quels jours, quelles heures.', 'Quel s’accorde : quel tarif, quelle date, quels jours, quelles heures.'),
      b('In TEF messages/emails, negation often corrects a wrong time or date.', 'Dans les messages du TEF, la négation sert souvent à corriger une date ou une heure.'),
    ],
    [
      ['le tarif', b('rate, price', 'prix fixé pour un service')],
      ['le nouveau arrivant / la nouvelle arrivante', b('newcomer', 'personne installée récemment')],
      ['la colocataire', b('female flatmate', 'personne qui partage un logement')],
      ['la boîte vocale', b('voicemail', 'messagerie téléphonique')],
      ['sonner', b('to ring (doorbell / phone)', 'appuyer sur la sonnette')],
    ],
  ),

  lesson(
    C, 4,
    ['tef26-gr-01-l4-negation-article-clinic', 'tef26-gr-01-l4-clinique-articles-et-negation'],
    b('Negative articles: pas de vs pas un', 'Articles négatifs : pas de contre pas un'),
    b('Master the de / d’ shift after negation and keep un / une after être to stop losing easy A1 points.', 'Maîtriser le passage à de / d’ après la négation et conserver un / une après être pour sécuriser tous les points A1.'),
    [
      b('Change un, une, des, du, de la to de / d’ in negative sentences', 'Transformer un, une, des, du, de la en de / d’ à la forme négative'),
      b('Keep un / une / des after negative être (ce n’est pas un…)', 'Maintenir un / une / des après être négatif (ce n’est pas un…)'),
      b('Apply il n’y a pas de and sans + noun accurately', 'Employer il n’y a pas de et sans + nom sans erreur'),
    ],
    13,
    [
      trap(
        b('The pas de rule vs the être exception', 'La règle du pas de face à l’exception d’être'),
        b('After **ne… pas / jamais / plus**, indefinite (**un, une, des**) and partitive (**du, de la, de l’**) articles become **de / d’**: *J’ai **une** voiture -> Je n’ai **pas de** voiture.* *Il y a **du** bruit -> Il n’y a **pas de** bruit.* **Crucial exception:** with the verb **être**, keep the article! *Ce n’est **pas un** problème.* *Ce ne sont **pas des** touristes.*', 'Après **ne… pas / jamais / plus**, les articles indéfinis (**un, une, des**) et partitifs (**du, de la, de l’**) deviennent **de / d’** : *J’ai **une** voiture -> Je n’ai **pas de** voiture.* *Il y a **du** bruit -> Il n’y a **pas de** bruit.* **Exception capitale :** avec le verbe **être**, on garde l’article ! *Ce n’est **pas un** problème.* *Ce ne sont **pas des** touristes.*'),
      ),
      tip(
        b('Self-editing checklist for TEF A1-B1 writing and speaking', 'Vérification rapide pour l’écrit et l’oral du TEF'),
        b('Before finishing any TEF message or reply, scan your negatives for three triggers: **je n’ai pas de…**, **il n’y a pas de…**, and **ce n’est pas un / une…**. That single habit removes one of the most frequent A1 grammar slips.', 'Avant de valider un texte ou une réponse orale au TEF, vérifiez trois structures : **je n’ai pas de…**, **il n’y a pas de…** et **ce n’est pas un / une…**. Ce réflexe élimine l’une des fautes les plus courantes au niveau A1.'),
      ),
      flash(
        b('Negation + article frames', 'Structures négatives avec articles'),
        [
          ['il y a', b('there is / there are', 'indique la présence')],
          ['il n’y a pas de', b('there is no / there are no', 'indique l’absence (toujours de / d’)')],
          ['je n’ai pas de', b('I do not have any / a', 'possession négative (de / d’)')],
          ['ce n’est pas un', b('it is not a (être exception)', 'exception avec être : on garde un / une')],
          ['sans', b('without (no article needed)', 'sans + nom direct : sans sucre')],
        ],
      ),
      mc(P.word, ['de', 'du', 'le', 'un'], {
        fr: 'Non merci, je ne bois pas ___ café le soir.',
        explain: b('After ne… pas + boire, du changes to de.', 'Après une négation avec un autre verbe qu’être, du devient de.'),
      }),
      mc(P.word, ['une', 'de', 'd’', 'la'], {
        fr: 'Attention, ce n’est pas ___ erreur, c’est la nouvelle règle.',
        explain: b('With être (ce n’est pas), keep the indefinite article une.', 'Avec le verbe être (ce n’est pas), on garde l’article une.'),
      }),
      sort(
        b('Keep un/une/des/du or change to de/d’?', 'Garder l’article ou utiliser de / d’ ?'),
        [b('Keep article (être)', 'Garder l’article (avec être)'), b('Use de / d’ (other verbs)', 'Employer de / d’ (autres verbes)')],
        [
          ['Ce n’est pas ___ problème.', 0],
          ['Ce ne sont pas ___ étudiants.', 0],
          ['Je n’ai pas ___ passeport ici.', 1],
          ['Il n’y a pas ___ ascenseur.', 1],
          ['Nous n’achetons jamais ___ viande.', 1],
          ['C’est ___ bon quartier.', 0],
        ],
      ),
      gap(
        P.completeText,
        'Dans ce studio, il n’y a pas ___ balcon et je n’ai pas ___ télévision, mais ce n’est pas ___ souci !',
        [['de'], ['de'], ['un']],
        {
          choices: [
            ['de', 'un', 'du'],
            ['de', 'une', 'de la'],
            ['un', 'de', 'du'],
          ],
          explain: b('il n’y a pas de + je n’ai pas de, then ce n’est pas un (être exception).', 'il n’y a pas de et je n’ai pas de, puis ce n’est pas un (verbe être).'),
        },
      ),
      doc(
        {
          look: 'ad',
          title: b('Studio for rent - Lille', 'Studio à louer - Lille'),
          text: 'STUDIO MEUBLÉ - CENTRE\nLoyer : 580 EUR charges comprises.\n3e étage : il n’y a pas d’ascenseur, mais l’immeuble est très calme.\nPas d’animaux. Libre dès lundi.',
        },
        b('What does the building NOT have?', 'Qu’est-ce qui manque dans cet immeuble ?'),
        [
          b('An elevator', 'Un ascenseur'),
          b('Furniture in the studio', 'Des meubles dans le studio'),
          b('Included utility fees', 'Les charges comprises'),
          b('Quiet neighbours', 'Un immeuble calme'),
        ],
        { timer: 40 },
      ),
      ord(P.order, 'Il n’y a pas de place dans ce parking.', {
        extra: ['du', 'une'],
        tr: 'There is no space in this car park.',
      }),
      conj(
        'avoir',
        b('present', 'présent'),
        [['j’', 'ai'], ['tu', 'as'], ['il / elle', 'a'], ['nous', 'avons'], ['vous', 'avez'], ['ils / elles', 'ont']],
        { given: [0], explain: b('Avoir triggers de/d’ when negated (je n’ai pas de…).', 'Avoir négatif entraîne de/d’ (je n’ai pas de…).') },
      ),
      say(
        'Non merci, je ne veux pas de sucre dans mon thé.',
        'No thank you, I do not want any sugar in my tea.',
        { tip: b('Link pas de smoothly without pausing.', 'Enchaînez pas de sans coupure.') },
      ),
    ],
    [
      b('After negative avoir, vouloir, acheter, il y a: un / une / des / du / de la -> de / d’.', 'Après une négation (hors être) : un / une / des / du / de la -> de / d’.'),
      b('After negative être (ce n’est pas…): keep un / une / des.', 'Avec être négatif (ce n’est pas…) : gardez un / une / des.'),
      b('After sans, drop the article directly: sans sucre, sans problème.', 'Après sans, supprimez l’article : sans sucre, sans problème.'),
    ],
    [
      ['le souci', b('worry, problem', 'petit problème')],
      ['les charges comprises', b('utilities included', 'eau et chauffage inclus dans le loyer')],
      ['le balcon', b('balcony', 'petite terrasse en hauteur')],
      ['l’ascenseur (m.)', b('lift, elevator', 'cabine pour monter aux étages')],
      ['meublé', b('furnished', 'équipé de meubles')],
    ],
  ),

  lesson(
    C, 5,
    ['tef26-gr-01-l5-graded-assignment', 'tef26-gr-01-l5-devoir-note'],
    b('Graded TEF Assignment: Sentence & Negation', 'Devoir noté type TEF : phrase et négation'),
    b('Put your A1 sentence architecture, question accuracy, and negation control to the test under TEF timing.', 'Testez votre maîtrise de la phrase A1, des questions et de la négation dans les conditions du TEF.'),
    [
      b('Complete timed TEF reading and listening items without error', 'Réussir des items chronométrés de CE et CO sans faute'),
      b('Apply negation and article exceptions automatically', 'Appliquer automatiquement les règles de négation'),
      b('Transcribe a full A1 synthesis sentence accurately', 'Transcrire sans faute une phrase de synthèse A1'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Core Syntax & Negation', 'Devoir noté type TEF : syntaxe de base et négation'),
        b('Work through these **10 timed exam tasks** simulating TEF **Compréhension écrite** (free navigation, 0 penalty) and **Compréhension orale** (single-play tunnel, 0 penalty). Your accuracy across negative scopes, **c’est / il est**, and **pas de** builds the bedrock needed toward **NCLC 7** (CE 207-232 / CO 249-279 equivalent) and **TEF IRN 2026 A2-B2** milestones.', 'Réalisez ces **10 tâches chronométrées** inspirées de la **Compréhension écrite** (navigation libre, 0 pénalité) et de la **Compréhension orale** (écoute unique, 0 pénalité). La maîtrise des négations, de **c’est / il est** et de **pas de** pose les bases vers le **NCLC 7** et les seuils **TEF IRN 2026 A2-B2**.'),
      ),
      doc(
        {
          look: 'notice',
          title: b('Transit Advisory - Sunday Marathon', 'Avis aux voyageurs - Marathon'),
          text: 'RÉSEAU D’AUTOBUS\nEn raison du marathon, la ligne 12 ne s’arrête pas à la place Royale dimanche matin de 7 h à 13 h. Utilisez la ligne 5 ou le métro.',
        },
        b('What happens to bus route 12 on Sunday morning?', 'Que se passe-t-il pour la ligne 12 dimanche matin ?'),
        [
          b('It skips the Place Royale stop until 1 p.m.', 'Elle ne s’arrête pas à la place Royale jusqu’à 13 h'),
          b('It does not run at all on Sunday', 'Elle ne circule pas du tout dimanche'),
          b('The metro is closed for the marathon', 'Le métro est fermé pour le marathon'),
          b('Passengers must pay double on line 5', 'Il faut payer double sur la ligne 5'),
        ],
        { timer: 45 },
      ),
      doc(
        {
          look: 'email',
          title: b('Onboarding - Badge Pickup', 'Accueil - Retrait du badge'),
          text: 'Bonjour Sara,\nVotre badge d’accès n’est pas encore prêt aujourd’hui. Passez au bureau 204 jeudi à 10 h avec une photo d’identité. Ce n’est pas obligatoire d’apporter votre contrat.\nBien à vous,\nRessources humaines',
        },
        b('What does Sara need to bring on Thursday?', 'Que doit apporter Sara jeudi ?'),
        [
          b('An ID photo', 'Une photo d’identité'),
          b('Her signed employment contract', 'Son contrat de travail signé'),
          b('Her old access badge', 'Son ancien badge d’accès'),
          b('Nothing at all', 'Rien du tout'),
        ],
        { timer: 45 },
      ),
      hear(
        'Bonjour ! Aujourd’hui, nous n’avons plus de croissants au beurre, mais il reste encore des pains au chocolat et des brioches chaudes.',
        b('What is sold out at the bakery?', 'Qu’est-ce qui n’est plus disponible à la boulangerie ?'),
        [
          b('Butter croissants', 'Les croissants au beurre'),
          b('Chocolate pastries', 'Les pains au chocolat'),
          b('Warm brioches', 'Les brioches chaudes'),
          b('All morning pastries', 'Toutes les viennoiseries'),
        ],
        { voice: 'm2', timer: 35 },
      ),
      hear(
        'Cabinet médical Beaulieu. Le docteur Martin ne reçoit pas le mercredi après-midi. Pour un rendez-vous urgent, appuyez sur la touche deux.',
        b('When is Dr Martin unavailable?', 'Quand le docteur Martin ne consulte-t-il pas ?'),
        [
          b('On Wednesday afternoons', 'Le mercredi après-midi'),
          b('Every morning before ten', 'Tous les matins avant dix heures'),
          b('On Mondays and Tuesdays', 'Le lundi et le mardi'),
          b('Only during emergencies', 'Seulement en cas d’urgence'),
        ],
        { voice: 'f', timer: 40 },
      ),
      mc(P.form, ['Elle est', 'C’est', 'C’est une', 'Elle a'], {
        fr: 'Ma sœur ? ___ professeure de mathématiques à Toulouse.',
      }),
      mc(P.word, ['personne', 'rien', 'jamais', 'pas de'], {
        fr: 'Tu connais quelqu’un dans ce quartier ? Non, je ne connais ___.',
      }),
      gap(
        P.completeText,
        'Est-ce que vous avez ___ frères ? Non, je n’ai pas ___ frère, mais ce n’est pas ___ problème !',
        [['des'], ['de'], ['un']],
        {
          choices: [
            ['des', 'de', 'un'],
            ['de', 'des', 'un'],
            ['un', 'de', 'du'],
          ],
        },
      ),
      ord(P.order, 'Pourquoi ne prenez-vous jamais le bus le soir ?', {
        extra: ['rien', 'est'],
        tr: 'Why do you never take the bus in the evening?',
      }),
      conj(
        'aller',
        b('present', 'présent'),
        [['je', 'vais'], ['tu', 'vas'], ['il / elle', 'va'], ['nous', 'allons'], ['vous', 'allez'], ['ils / elles', 'vont']],
        { given: [0], explain: b('Aller prepares you for near-future plans in Course 2.', 'Aller prépare les projets au futur proche dans le cours 2.') },
      ),
      dict('Ce n’est pas un problème, mais il n’y a plus de place ici.', {
        voice: 'f2',
        strict: true,
        prompt: b('Capstone dictation: transcribe carefully with accents and apostrophes.', 'Dictée finale : transcrivez avec soin les accents et les apostrophes.'),
      }),
    ],
    [
      b('Double-check c’est (+ determiner + noun) vs il/elle est (+ adjective/job).', 'Vérifiez c’est (+ déterminant + nom) contre il/elle est (+ adjectif/métier).'),
      b('Distinguish ne… plus (stopped), ne… jamais (never), and pas encore (not yet).', 'Distinguez ne… plus (arrêt), ne… jamais (jamais) et pas encore (attente).'),
      b('Use de/d’ after negative avoir/il y a, and keep un/une after negative être.', 'Employez de/d’ après avoir/il y a négatif, et gardez un/une après être négatif.'),
    ],
    [
      ['en raison de', b('because of', 'à cause de (style officiel)')],
      ['obligatoire', b('mandatory', 'qu’on doit absolument faire')],
      ['le cabinet médical', b('medical practice', 'lieu de travail d’un médecin')],
      ['il reste', b('there is/are left', 'ce qui demeure disponible')],
      ['la touche', b('keypad button', 'bouton du téléphone')],
    ],
  ),
];

export default lessons;
