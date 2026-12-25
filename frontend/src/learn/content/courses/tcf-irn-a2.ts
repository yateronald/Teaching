import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, P, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The TCF IRN is the French test for residence and nationality. For a first multi-year residence card, your certificate must show level A2. This course explains the four papers, trains you to understand short messages and notices, and gives you simple models for the three writing tasks and the three speaking tasks. The format was checked on the France Éducation international website in December 2026: look at the official page before your test.',
    'Le TCF IRN est le test de français pour le séjour et la nationalité. Pour une première carte de séjour pluriannuelle, votre attestation doit indiquer le niveau A2. Ce cours présente les quatre épreuves, vous entraîne à comprendre des messages et des affiches, et vous donne des modèles simples pour les trois tâches d’écriture et les trois tâches orales. Le format a été vérifié sur le site de France Éducation international en décembre 2026 : consultez la page officielle avant votre test.',
  ),
  outcomes: [
    b('Know the four papers, their length and their tasks', 'Connaître les quatre épreuves, leur durée et leurs tâches'),
    b('Find a time, a day or a place in a short message', 'Trouver une heure, un jour ou un lieu dans un message court'),
    b('Write three short texts with the right number of words', 'Écrire trois textes courts avec le bon nombre de mots'),
    b('Introduce yourself, ask questions and give a simple opinion', 'Se présenter, poser des questions et donner un avis simple'),
  ],
};

const C = 'tcf-irn-a2';
export default [
  lesson(C, 1, ['the-test-and-understanding', 'le-test-et-la-comprehension'],
    b('The test: listening and reading', 'Le test : écouter et lire'),
    b('Learn how the test works, then find the key information in short messages.', 'Découvrir le test, puis trouver l’information importante dans des messages courts.'),
    [b('Know the four papers', 'Connaître les quatre épreuves'), b('Listen for times and places', 'Écouter les heures et les lieux'), b('Read notices and messages', 'Lire des affiches et des messages')],
    13,
    [
      exam(b('The TCF IRN in one table', 'Le TCF IRN en un tableau'), b('One test for everybody. Your answers show your level, up to B2. It lasts **1 h 35** in total. For the multi-year card you need the **overall level A2**: at least A2 in three papers and at least a high A1 in the fourth.', 'Un seul test pour tous. Vos réponses montrent votre niveau, jusqu’au B2. Il dure **1 h 35** au total. Pour la carte pluriannuelle, il faut le **niveau global A2** : au moins A2 dans trois épreuves et au moins le haut du niveau A1 dans la quatrième.'), {
        table: {
          head: [b('Paper', 'Épreuve'), b('What you do', 'Ce que vous faites'), b('Time', 'Durée')],
          rows: [
            [b('Listening', 'Compréhension orale'), b('25 multiple-choice questions', '25 questions à choix multiples'), '20 min'],
            [b('Reading', 'Compréhension écrite'), b('25 multiple-choice questions', '25 questions à choix multiples'), '35 min'],
            [b('Writing', 'Expression écrite'), b('3 short texts', '3 textes courts'), '30 min'],
            [b('Speaking', 'Expression orale'), b('3 tasks, face to face, no preparation', '3 tâches, en face à face, sans préparation'), '10 min'],
          ],
        },
      }),
      tip(b('Easy questions come first', 'Les questions faciles d’abord'), b('Questions become harder little by little. For A2, your points are mostly at the **beginning**: be very careful with them. Don’t panic at the end, and never leave a question without an answer.', 'Les questions deviennent plus difficiles petit à petit. Pour le niveau A2, vos points sont surtout au **début** : soyez très attentif. Ne paniquez pas à la fin et ne laissez jamais une question sans réponse.')),
      hear('Bonjour, ici la pharmacie Saint-Jean. Votre commande de médicaments est arrivée. Vous pouvez passer la chercher aujourd’hui jusqu’à dix-neuf heures, ou demain matin dès neuf heures.', b('When can you collect the medicine?', 'Quand pouvez-vous passer chercher les médicaments ?'), [
        b('Today until 7 p.m.', 'Aujourd’hui jusqu’à 19 h'),
        b('Today at 9 p.m.', 'Aujourd’hui à 21 h'),
        b('Tomorrow at 8 a.m.', 'Demain à 8 h'),
        b('Next week', 'La semaine prochaine'),
      ], { voice: 'f' }),
      hear('Bonjour, c’est le secrétariat du docteur Lemaire. Votre contrôle de mardi à neuf heures est avancé à huit heures trente. Merci de confirmer par SMS.', b('What is the new time?', 'Quelle est la nouvelle heure ?'), [
        b('Tuesday at 8.30', 'Mardi à 8 h 30'),
        b('Tuesday at 9.00', 'Mardi à 9 h'),
        b('Tuesday at 9.30', 'Mardi à 9 h 30'),
        b('Wednesday at 8.30', 'Mercredi à 8 h 30'),
      ], { voice: 'f', explain: b('« Avancé » = moved earlier. The old time is there to test you.', '« Avancé » = plus tôt. L’ancienne heure est là pour vous tromper.') }),
      hear('Bienvenue à la mairie de Toulouse. Pour les passeports et cartes d’identité, tapez un. Pour les inscriptions scolaires, tapez deux. Pour les permis de stationnement, tapez trois. Pour réécouter ce message, faites l’étoile.', b('You want to register your child at school. Which key do you press?', 'Vous voulez inscrire votre enfant à l’école. Sur quelle touche appuyez-vous ?'), [
        b('2', '2'), b('1', '1'), b('3', '3'), b('The star', 'L’étoile'),
      ], { voice: 'f' }),
      doc({ look: 'notice', title: b('Notice at the town hall', 'Affiche à la mairie'), text: 'MAIRIE DE SAINT-MARTIN\n\nDu lundi au vendredi | de 8 h 30 à 17 h\nLe samedi | de 9 h à 12 h\n\nPour une carte d’identité, prenez rendez-vous sur notre site.\nLa mairie est fermée le mercredi après-midi.' },
        b('When is the town hall closed?', 'Quand la mairie est-elle fermée ?'), [
          b('On Wednesday at 3 p.m.', 'Le mercredi à 15 h'),
          b('On Monday at 4 p.m.', 'Le lundi à 16 h'),
          b('On Saturday at 10 a.m.', 'Le samedi à 10 h'),
          b('On Friday at 9 a.m.', 'Le vendredi à 9 h'),
        ], { explain: b('Look for « fermé » in the notice: Wednesday afternoon. 3 p.m. is in the afternoon.', 'Cherchez « fermé » dans l’affiche : le mercredi après-midi. 15 heures, c’est l’après-midi.') }),
      doc({ look: 'sms', title: b('Text message', 'Texto'), text: 'Bonjour Samira, c’est Paul, ton chef d’équipe. Demain, on commence à 7 h au lieu de 8 h. N’oublie pas tes chaussures de sécurité. À demain !' },
        b('What changes tomorrow?', 'Qu’est-ce qui change demain ?'), [
          b('The start time', 'L’heure de début'),
          b('The place of work', 'Le lieu de travail'),
          b('The team leader', 'Le chef d’équipe'),
          b('The day off', 'Le jour de repos'),
        ], { explain: b('« Au lieu de » = instead of.', '« Au lieu de » = à la place de.') }),
      sort(b('What does each phrase tell you?', 'Qu’indique chaque expression ?'), [b('a time, a day', 'une heure, un jour'), b('a place', 'un lieu')], [
        ['jusqu’à 19 h', 0], ['au premier étage', 1], ['à partir de lundi', 0], ['en face de la gare', 1], ['demain matin', 0], ['au guichet 3', 1],
      ]),
    ],
    [
      b('Listening 20 min, reading 35 min, writing 30 min, speaking 10 min.', 'Écouter 20 min, lire 35 min, écrire 30 min, parler 10 min.'),
      b('The first questions are the easiest: take care of them.', 'Les premières questions sont les plus faciles : soignez-les.'),
      b('Two times in a message? Listen for the word that shows the change.', 'Deux heures dans un message ? Écoutez le mot qui annonce le changement.'),
    ],
    [['avancer un rendez-vous', b('to bring an appointment forward', 'mettre plus tôt')], ['au lieu de', b('instead of', 'à la place de')], ['dès', b('as early as, from', 'à partir de')], ['taper un numéro', b('to press a number', 'appuyer sur une touche')]],
  ),

  lesson(C, 2, ['writing-three-short-texts', 'ecrire-trois-textes-courts'],
    b('Writing: three short texts', 'Écrire : trois textes courts'),
    b('Describe, tell and give an opinion in 30 minutes.', 'Décrire, raconter et donner son avis en 30 minutes.'),
    [b('Keep to the word limits', 'Respecter le nombre de mots'), b('Use the present and the passé composé', 'Utiliser le présent et le passé composé'), b('Link ideas with et, mais, parce que', 'Relier les idées avec et, mais, parce que')],
    13,
    [
      exam(b('Three tasks', 'Trois tâches'), b('Time is short: about 7 minutes for each text, then a few minutes to check your work.', 'Le temps est court : environ 7 minutes par texte, puis quelques minutes pour relire.'), {
        table: {
          head: [b('Task', 'Tâche'), b('You…', 'Vous…'), b('Words', 'Mots')],
          rows: [
            ['1', b('describe (a person, a place, an object)', 'décrivez (une personne, un lieu, un objet)'), b('30 to 60', '30 à 60')],
            ['2', b('tell something that happened', 'racontez quelque chose'), b('40 to 90', '40 à 90')],
            ['3', b('give your opinion', 'donnez votre avis'), b('40 to 90', '40 à 90')],
          ],
        },
      }),
      trap(b('Follow the instructions for all three texts', 'Respectez les consignes des trois textes'), b('The **whole paper** can be marked « A1 non atteint » (below A1) if a text is missing, off topic, too short or too long, if you copy sentences from the question, or if you write a text learned by heart. Write all three texts, even simple ones, and count your words.', '**Toute l’épreuve** peut être évaluée « A1 non atteint » si un texte manque, s’il est hors sujet, trop court ou trop long, si vous recopiez des phrases du sujet ou si vous écrivez un texte appris par cœur. Écrivez les trois textes, même simples, et comptez vos mots.')),
      gap(b('Task 1: complete the description.', 'Tâche 1 : complétez la description.'), 'J’habite ___ un petit appartement, au deuxième étage. Il y ___ deux chambres et une cuisine. Mon salon est clair ___ la fenêtre est grande.', ['dans', 'a', 'parce que'], {
        choices: [['dans', 'sur', 'à'], ['a', 'est', 'fait'], ['parce que', 'mais', 'ou']],
        tr: 'I live in a small flat on the second floor. There are two bedrooms and a kitchen. My living room is bright because the window is big.',
      }),
      write(b('Task 1 (30 to 60 words)', 'Tâche 1 (30 à 60 mots)'), b('A friend is coming to live in your town. Describe your neighbourhood: where it is, what there is, what you like.', 'Un ami va habiter dans votre ville. Décrivez votre quartier : où il est, ce qu’il y a, ce que vous aimez.'), 30, 60, [
        b('Where it is', 'Où il est'),
        b('Two or three places', 'Deux ou trois lieux'),
        b('What you like + parce que', 'Ce que vous aimez + parce que'),
      ], 'Mon quartier est près du centre-ville. Il y a une boulangerie, une école et un grand parc. Le bus passe toutes les dix minutes. Le samedi, il y a un marché avec des fruits pas chers. J’aime beaucoup mon quartier parce qu’il est calme et que les voisins sont gentils.', { phrases: ['Il y a…', 'C’est près de…', 'J’aime… parce que…'] }),
      sort(b('avoir or être in the passé composé?', 'avoir ou être au passé composé ?'), ['j’ai…', 'je suis…'], [
        ['mangé au restaurant', 0], ['allé au marché', 1], ['arrivé en retard', 1], ['pris le train', 0], ['rencontré mon voisin', 0], ['resté à la maison', 1],
      ], { explain: b('Verbs like aller, arriver, partir and rester take être.', 'Les verbes comme aller, arriver, partir, rester prennent être.') }),
      write(b('Task 2 (40 to 90 words)', 'Tâche 2 (40 à 90 mots)'), b('You had a very good day last weekend. Write to a friend: say what you did and with whom, and what it was like.', 'Vous avez passé une très bonne journée le week-end dernier. Écrivez à une amie : racontez ce que vous avez fait, avec qui, et dites comment c’était.'), 40, 90, [
        b('Samedi dernier / dimanche dernier…', 'Samedi dernier / dimanche dernier…'),
        b('Three actions in the passé composé', 'Trois actions au passé composé'),
        b('How it was: C’était…', 'Votre impression : C’était…'),
      ], 'Salut Nadia,\n\nSamedi dernier, je suis allé à la mer avec ma famille. Nous avons pris le train à 9 heures. Le matin, nous avons marché sur la plage et les enfants ont joué au ballon. À midi, nous avons mangé des sandwichs. L’après-midi, il a plu, alors nous avons visité un petit musée. C’était une très belle journée !\n\nÀ bientôt,\nTeo', { phrases: ['Samedi dernier…', 'D’abord… Ensuite…', 'C’était…'] }),
      write(b('Task 3 (40 to 90 words)', 'Tâche 3 (40 à 90 mots)'), b('Is life better in a big city or in a village? Give your opinion and two reasons.', 'Est-ce qu’on vit mieux dans une grande ville ou dans un village ? Donnez votre avis et deux raisons.'), 40, 90, [
        b('Your opinion: Pour moi… / Je pense que…', 'Votre avis : Pour moi… / Je pense que…'),
        b('Two reasons', 'Deux raisons'),
        b('One example from your life', 'Un exemple de votre vie'),
      ], 'Pour moi, c’est mieux d’habiter dans une grande ville. D’abord, il y a plus de travail et de transports. Ensuite, il y a beaucoup de choses à faire le week-end : le cinéma, les musées, le sport. Par exemple, dans ma ville, mes enfants vont à la piscine à pied. Un village est plus calme, mais sans voiture, c’est difficile.', { phrases: ['Pour moi,…', 'D’abord,… Ensuite,…', 'Par exemple,…'] }),
    ],
    [
      b('30 to 60 words, then 40 to 90, then 40 to 90.', '30 à 60 mots, puis 40 à 90, puis 40 à 90.'),
      b('Always write the three texts.', 'Écrivez toujours les trois textes.'),
      b('Keep three minutes to check verbs and word count.', 'Gardez trois minutes pour vérifier les verbes et le nombre de mots.'),
    ],
    [['décrire', b('to describe', 'dire comment est quelque chose')], ['raconter', b('to tell (a story)', 'dire ce qui s’est passé')], ['un avis', b('an opinion', 'ce que l’on pense')], ['hors sujet', b('off topic', 'qui ne répond pas à la question')]],
  ),

  lesson(C, 3, ['speaking-ten-minutes', 'parler-dix-minutes'],
    b('Speaking: ten minutes', 'Parler : dix minutes'),
    b('Introduce yourself, ask questions in a real situation and say what you think.', 'Se présenter, poser des questions dans une situation réelle et dire ce que l’on pense.'),
    [b('Talk about yourself for 3 minutes', 'Parler de soi pendant 3 minutes'), b('Ask useful questions', 'Poser des questions utiles'), b('Keep talking when a word is missing', 'Continuer quand un mot manque')],
    13,
    [
      exam(b('Three moments with the examiner', 'Trois moments avec l’examinateur'), b('You are alone with one examiner. There is **no preparation time**.', 'Vous êtes seul avec un examinateur. Il n’y a **pas de temps de préparation**.'), {
        points: [
          b('**Task 1, 3 min**: a guided interview. The examiner asks about your life.', '**Tâche 1, 3 min** : un entretien dirigé. L’examinateur vous pose des questions sur votre vie.'),
          b('**Task 2, 3 min 30**: a role play. You ask questions to get information.', '**Tâche 2, 3 min 30** : un jeu de rôle. Vous posez des questions pour obtenir des informations.'),
          b('**Task 3, 3 min 30**: your point of view on a simple topic.', '**Tâche 3, 3 min 30** : votre point de vue sur un sujet simple.'),
        ],
      }),
      dlg(b('Task 1: about you', 'Tâche 1 : vous'), b('The examiner starts the interview.', 'L’examinatrice commence l’entretien.'), [['Vous', 'm'], ['L’examinatrice', 'f']], [
        [1, 'Bonjour. Pouvez-vous vous présenter ?', 'Hello. Can you introduce yourself?'],
        [0, { options: ['Bonjour. Je m’appelle Ivan, j’ai 34 ans et je suis ukrainien.', 'Bonjour. Oui, je peux me présenter, et vous aussi, s’il vous plaît.', 'Bonjour. Je présente mon ami Oleg, il est au travail ce matin.'], explain: b('Give several pieces of information, not just « oui ».', 'Donnez plusieurs informations, pas seulement « oui ».') }],
        [1, 'Que faites-vous dans la vie ?', 'What do you do for a living?'],
        [0, { options: ['Je suis cuisinier dans un restaurant, depuis deux ans.', 'J’habite à Nantes avec ma femme et mes deux enfants.', 'Je vais très bien, merci, et ma famille va bien aussi.'] }],
        [1, 'Et pendant votre temps libre ?', 'And in your free time?'],
        [0, { options: ['Je joue au football et je me promène avec mes enfants.', 'Le restaurant est ouvert le midi, du mardi au samedi.', 'Oui, j’ai du temps libre lundi, à partir de dix heures.'] }],
      ]),
      tip(b('The three-sentence answer', 'La réponse en trois phrases'), b('For every question, try: **answer + detail + reason or example**. « Je suis cuisinier. Je travaille dans un petit restaurant à Nantes. J’aime ce métier parce que je travaille en équipe. »', 'À chaque question, essayez : **réponse + détail + raison ou exemple**. « Je suis cuisinier. Je travaille dans un petit restaurant à Nantes. J’aime ce métier parce que je travaille en équipe. »')),
      say('Je m’appelle Ivan, j’ai trente-quatre ans et j’habite à Nantes depuis deux ans.', 'My name is Ivan, I am thirty-four and I have lived in Nantes for two years.', { tip: b('Say it again with your own name, age and town.', 'Répétez avec votre nom, votre âge et votre ville.') }),
      card(b('Task 2: ask questions', 'Tâche 2 : poser des questions'), b('In the role play, **you** ask the questions. Learn a few questions that work everywhere.', 'Dans le jeu de rôle, c’est **vous** qui posez les questions. Apprenez quelques questions qui servent partout.'), {
        ex: [
          ['C’est à quelle heure ?', 'What time is it at?'],
          ['Combien ça coûte ?', 'How much does it cost?'],
          ['Où est-ce que c’est ?', 'Where is it?'],
          ['Est-ce que je dois réserver ?', 'Do I have to book?'],
          ['Qu’est-ce qu’il faut apporter ?', 'What do I need to bring?'],
        ],
      }),
      mc(P.best, ['Est-ce qu’il y a des cours le soir ?', 'Est-ce que votre fils vient aussi ?', 'Le soir, je suis souvent fatigué.', 'Vous avez quel âge, s’il vous plaît ?'], { explain: b('You work during the day, so you need a lesson in the evening. Your question uses the situation you were given.', 'Vous travaillez la journée, donc il vous faut un cours le soir. Votre question utilise la situation donnée.'), fr: 'Vous voulez apprendre à nager. Vous parlez à l’accueil de la piscine. Vous travaillez la journée.' }),
      gap(P.complete, 'Je pense que le sport est important, parce ___ c’est bon pour la santé. Par ___, je cours le dimanche matin.', ['que', 'exemple']),
      trap(b('Don’t stay silent', 'Ne restez pas sans rien dire'), b('You don’t know a word? Explain it in other words: « C’est une chose pour… », « C’est comme… ». You didn’t understand? Ask: « Vous pouvez répéter, s’il vous plaît ? ». One question like this will not make you fail.', 'Il vous manque un mot ? Expliquez-le avec d’autres mots : « C’est une chose pour… », « C’est comme… ». Vous n’avez pas compris ? Demandez : « Vous pouvez répéter, s’il vous plaît ? ». Une question comme celle-là ne vous fera pas échouer.')),
      say('Excusez-moi, vous pouvez répéter la question, s’il vous plaît ?', 'Excuse me, can you repeat the question, please?'),
    ],
    [
      b('Interview 3 min, role play 3 min 30, opinion 3 min 30.', 'Entretien 3 min, jeu de rôle 3 min 30, avis 3 min 30.'),
      b('Answer + detail + reason.', 'Réponse + détail + raison.'),
      b('In task 2, you ask the questions.', 'Dans la tâche 2, c’est vous qui posez les questions.'),
    ],
    [['se présenter', b('to introduce oneself', 'dire qui l’on est')], ['un jeu de rôle', b('a role play', 'exercice où l’on joue une situation')], ['il faut apporter', b('you need to bring', 'on doit venir avec')], ['depuis deux ans', b('for two years (and still now)', 'cela a commencé il y a deux ans et cela continue')]],
  ),
];
