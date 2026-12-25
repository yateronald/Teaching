import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'To work in Canada outside Québec through Francophone Mobility, you have to show French at level NCLC 5 in speaking and listening only. This course trains exactly these two skills, in the situations of a job: a message from a supervisor, a call about an advertisement, an idea to defend. It is useful for the TCF Canada and the TEF Canada, where you will also have to take the reading and writing papers. The rule and the scores were checked on the website of Immigration, Refugees and Citizenship Canada in December 2026. Check them again before you register.',
    'Pour travailler au Canada hors Québec grâce à la Mobilité francophone, il faut prouver un niveau NCLC 5 en français, à l’oral seulement : parler et comprendre. Ce cours entraîne exactement ces deux compétences, dans les situations d’un emploi : le message d’une responsable, un appel au sujet d’une annonce, une idée à défendre. Il est utile pour le TCF Canada comme pour le TEF Canada, où vous passerez aussi les épreuves écrites. La règle et les scores ont été vérifiés sur le site d’Immigration, Réfugiés et Citoyenneté Canada en décembre 2026. Vérifiez-les de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Understand a work message that you hear only once', 'Comprendre un message de travail entendu une seule fois'),
    b('Ask useful and varied questions about a job', 'Poser des questions utiles et variées sur un emploi'),
    b('Talk about your work in connected sentences', 'Parler de votre travail en reliant vos phrases'),
    b('Defend an idea and answer an objection', 'Défendre une idée et répondre à une objection'),
  ],
};

const C = 'francophone-mobility-nclc5';
export default [
  lesson(C, 1, ['understand-at-work', 'comprendre-au-travail'],
    b('Understand at work in one listening', 'Comprendre au travail, du premier coup'),
    b('Messages, instructions, stories from colleagues: catch what matters in one listening.', 'Messages, consignes, récits de collègues : saisir l’essentiel en une seule écoute.'),
    [b('Know the scores to reach', 'Connaître les scores à atteindre'), b('Notice a change of plan', 'Repérer un changement de programme'), b('Separate the action from the details', 'Séparer l’action des détails')],
    13,
    [
      exam(b('NCLC 5, speaking and listening', 'NCLC 5, à l’oral'), b('Francophone Mobility asks for level **NCLC 5 or higher in speaking and listening**. The job must be outside Québec, but it does not have to be in French. Primary agriculture jobs in TEER categories 4 and 5 are excluded. TEF or TCF results are one accepted form of proof. The scores below come from the government’s table for Express Entry. For the TEF Canada, compare them with the column « Équivalence ancien score » (old score equivalence) of your certificate, not with the score out of 699.', 'La Mobilité francophone demande le niveau **NCLC 5 ou plus en expression et en compréhension orales**. L’emploi doit être hors du Québec, mais il n’est pas nécessairement en français. Les emplois de l’agriculture primaire des catégories FEER 4 et 5 sont exclus. Les résultats du TEF ou du TCF sont l’une des preuves acceptées. Les scores ci-dessous viennent du tableau du gouvernement pour Entrée express. Pour le TEF Canada, comparez-les avec la colonne « Équivalence ancien score » de votre attestation, et non avec le score sur 699.'), {
        table: {
          head: ['', 'TCF Canada', 'TEF Canada'],
          rows: [
            [b('Listening paper', 'Épreuve d’écoute'), b('39 questions, 35 minutes', '39 questions, 35 minutes'), b('40 questions, 40 minutes', '40 questions, 40 minutes')],
            [b('NCLC 5, listening', 'NCLC 5, compréhension'), b('369 to 397', '369 à 397'), b('181 to 216', '181 à 216')],
            [b('Speaking paper', 'Épreuve orale'), '12 minutes', '15 minutes'],
            [b('NCLC 5, speaking', 'NCLC 5, expression'), b('6 out of 20', '6 sur 20'), b('226 to 270', '226 à 270')],
          ],
        },
      }),
      card(b('One listening only', 'Une seule écoute'), b('In both tests, you hear the message **only once**. You do not need to understand every word.', 'Dans les deux tests, vous entendez le message **une seule fois**. Il n’est pas nécessaire de comprendre chaque mot.'), {
        points: [
          b('**Who** is speaking, and to whom?', '**Qui** parle, et à qui ?'),
          b('**What changes**? A time, a place, a person.', '**Qu’est-ce qui change** ? Une heure, un lieu, une personne.'),
          b('**What must I do**? The action comes after « il faut » or « pouvez-vous », or the verb is an order: « rappelez-moi », « apportez vos papiers ».', '**Que dois-je faire** ? L’action vient après « il faut » ou « pouvez-vous », ou bien le verbe est à l’impératif : « rappelez-moi », « apportez vos papiers ».'),
        ],
      }),
      hear('Bonjour Amadou, c’est Julie, du restaurant. Demain, j’ai besoin de toi à onze heures au lieu de midi, parce qu’un groupe de trente personnes a réservé. Par contre, tu pourras partir plus tôt, vers dix-neuf heures. Rappelle-moi ce soir pour confirmer, s’il te plaît.', b('What must Amadou do this evening?', 'Que doit faire Amadou ce soir ?'), [
        b('Call back to confirm', 'Rappeler pour confirmer'),
        b('Come to work at eleven', 'Venir travailler à onze heures'),
        b('Book for thirty people', 'Réserver pour trente personnes'),
        b('Leave work at seven', 'Partir à dix-neuf heures'),
      ], { voice: 'f', explain: b('Eleven and seven o’clock are for tomorrow. « Ce soir » is in the last sentence only.', 'Onze heures et dix-neuf heures, c’est pour demain. « Ce soir » est seulement dans la dernière phrase.') }),
      hear('Avant de commencer, un rappel. Le casque est obligatoire dans tout l’entrepôt, même si vous ne restez que cinq minutes. L’allée numéro quatre est fermée ce matin, alors passez par la porte du fond. Et si un chariot bloque le passage, ne le déplacez pas vous-même : appelez-moi.', b('A cart is in the way. What do you do?', 'Un chariot bloque le passage. Que faites-vous ?'), [
        b('You call the supervisor', 'Vous appelez le responsable'),
        b('You move the cart yourself', 'Vous déplacez le chariot vous-même'),
        b('You go through aisle four', 'Vous passez par l’allée quatre'),
        b('You wait for five minutes', 'Vous attendez cinq minutes'),
      ], { voice: 'm', explain: b('« Ne le déplacez pas vous-même : appelez-moi. » The negative comes first, then the right action.', '« Ne le déplacez pas vous-même : appelez-moi. » D’abord la négation, puis la bonne action.') }),
      pairs(b('Match each work word with its meaning.', 'Associez chaque mot du monde du travail à son sens.'), [
        ['un horaire', b('a timetable, a schedule', 'les heures de travail')],
        ['un quart de travail', b('a shift', 'une période de travail dans la journée')],
        ['les heures supplémentaires', b('overtime', 'les heures en plus')],
        ['un congé de maladie', b('sick leave', 'des jours à la maison quand on est malade')],
        ['la paie', b('pay, wages', 'l’argent reçu pour le travail')],
      ]),
      card(b('The words that announce a change', 'Les mots qui annoncent un changement'), b('In a listening test, the wrong answers often repeat what was planned **at first**. The right one is close to these words. Be careful with « au lieu de »: what comes after it is the old plan.', 'Dans un test d’écoute, les mauvaises réponses reprennent souvent ce qui était prévu **au départ**. La bonne se trouve près de ces mots. Attention à « au lieu de » : ce qui suit, c’est ce qui était prévu avant.'), {
        ex: [
          ['La réunion est à dix heures au lieu de neuf heures.', 'The meeting is at ten instead of nine.'],
          ['Finalement, on commence demain.', 'In the end, we start tomorrow.'],
          ['Tout le monde vient, sauf l’équipe de nuit.', 'Everyone is coming, except the night team.'],
          ['Il faut réserver, sinon il n’y aura plus de place.', 'You have to book, otherwise there will be no room left.'],
        ],
      }),
      hear('Au début, je voulais quitter cet hôtel. Les clients étaient pressés et je ne comprenais pas leurs questions. Mon responsable m’a alors proposé de travailler avec une collègue de Moncton pendant un mois. Aujourd’hui, c’est moi qui forme les nouveaux, et je n’ai plus envie de partir.', b('What helped her to stay?', 'Qu’est-ce qui l’a aidée à rester ?'), [
        b('Working alongside a colleague', 'Travailler avec une collègue'),
        b('Having fewer customers', 'Avoir moins de clients'),
        b('Moving to another town', 'Partir dans une autre ville'),
        b('Changing supervisors', 'Changer de responsable'),
      ], { voice: 'f2', explain: b('« Au début… alors… Aujourd’hui… »: a problem, a solution, a result. The question is about the solution.', '« Au début… alors… Aujourd’hui… » : un problème, une solution, un résultat. La question porte sur la solution.') }),
      gap(P.completeText, 'La livraison arrive à huit heures ___ lieu de sept heures. Tout le monde travaille samedi, ___ l’équipe de nuit, qui se repose. Il faut confirmer ce soir, ___ votre place sera donnée à quelqu’un d’autre.', ['au', 'sauf', 'sinon'], {
        choices: [['au', 'en', 'à'], ['sauf', 'comme', 'chez'], ['sinon', 'donc', 'pour que']],
        tr: 'The delivery arrives at eight instead of seven. Everyone works on Saturday, except the night team, which is resting. You have to confirm this evening, otherwise your place will be given to someone else.',
      }),
      dict('La formation aura lieu jeudi, à huit heures trente, dans la grande salle.', { voice: 'm', hint: b('A day, a time, a place.', 'Un jour, une heure, un lieu.') }),
      tip(b('You missed a sentence', 'Vous avez manqué une phrase'), b('It happens to everyone. Choose the most likely answer and let it go: the next recording is starting. On the TEF Canada, you cannot go back to an earlier listening question.', 'Cela arrive à tout le monde. Choisissez la réponse la plus probable et passez à la suite : le prochain enregistrement commence. Au TEF Canada, on ne peut pas revenir à une question d’écoute précédente.')),
    ],
    [
      b('NCLC 5 in speaking and listening, for a job outside Québec.', 'NCLC 5 à l’oral, pour un emploi hors du Québec.'),
      b('Who, what changes, what must I do?', 'Qui, qu’est-ce qui change, que dois-je faire ?'),
      b('Au lieu de, finalement, sauf, sinon: the answer is often there.', 'Au lieu de, finalement, sauf, sinon : la réponse est souvent là.'),
    ],
    [['un rappel', b('a reminder', 'un message pour ne pas oublier')], ['un entrepôt', b('a warehouse', 'un grand lieu pour garder des marchandises')], ['une livraison', b('a delivery', 'l’arrivée d’une commande')], ['former', b('to train', 'apprendre un métier à quelqu’un')], ['sinon', b('otherwise', 'si on ne le fait pas')]],
  ),

  lesson(C, 2, ['ask-about-a-job', 'se-renseigner-sur-un-emploi'],
    b('Ask about a job', 'Se renseigner sur un emploi'),
    b('Lead a conversation with an employer: varied questions, real reactions.', 'Mener une conversation avec un employeur : des questions variées, de vraies réactions.'),
    [b('Find what an advertisement does not say', 'Trouver ce qu’une annonce ne dit pas'), b('Ask in three different ways', 'Demander de trois façons différentes'), b('React before the next question', 'Réagir avant la question suivante')],
    13,
    [
      card(b('Two tests, one skill', 'Deux tests, une seule compétence'), b('In both tests you play a role: someone answers, **you** ask the questions. Prepare themes, not sentences.', 'Dans les deux tests, vous jouez un rôle : quelqu’un répond, c’est **vous** qui posez les questions. Préparez des thèmes, pas des phrases.'), {
        table: {
          head: ['TCF Canada', 'TEF Canada'],
          rows: [[b('Task 2: 5 minutes 30, including 2 minutes to prepare', 'Tâche 2 : 5 minutes 30, dont 2 minutes de préparation'), b('Section A: 5 minutes', 'Section A : 5 minutes')]],
        },
        points: [
          b('Themes to raise about a job: **tasks, schedule, pay, training, housing, transport, the next steps**.', 'Les thèmes à aborder pour un emploi : **les tâches, l’horaire, le salaire, la formation, le logement, le transport, les prochaines étapes**.'),
        ],
      }),
      doc({ look: 'ad', title: b('Job advertisement', 'Offre d’emploi'), text: 'HÔTEL DU LAC\n\nNous cherchons deux réceptionnistes pour la saison d’été.\nTravail de jour et de soir.\nExpérience souhaitée, mais pas obligatoire. Formation offerte sur place.\n\nRenseignements : Marc Bergeron, du lundi au vendredi.' },
        b('Which question is useless, because the answer is in the advertisement?', 'Quelle question est inutile, parce que la réponse est dans l’annonce ?'), [
          'Est-ce que vous offrez une formation ?',
          'Est-ce que l’hôtel loge les employés ?',
          'Combien d’heures par semaine travaille-t-on ?',
          'À quelle date commence la saison ?',
        ], { explain: b('« Formation offerte sur place ». You can ask for more details: how long does the training last? Is it paid?', '« Formation offerte sur place ». Vous pouvez demander des précisions : combien de temps dure la formation ? Est-elle payée ?') }),
      card(b('Three ways to ask', 'Trois façons de demander'), b('Ten questions that all begin with « Est-ce que » do not show much. **Vary**. After « j’aimerais savoir », use « si » in place of « est-ce que ».', 'Dix questions qui commencent toutes par « Est-ce que » ne montrent pas grand-chose. **Variez**. Après « j’aimerais savoir », « est-ce que » devient « si ».'), {
        ex: [
          ['Est-ce que les repas sont compris ?', 'Are meals included?'],
          ['Quel est l’horaire du soir ?', 'What are the evening hours?'],
          ['J’aimerais savoir si l’hôtel loge les employés.', 'I would like to know whether the hotel provides housing for employees.'],
          ['Pourriez-vous me dire combien de temps dure la formation ?', 'Could you tell me how long the training lasts?'],
        ],
      }),
      gap(b('Complete the questions.', 'Complétez les questions.'), '___ est le salaire de départ ? ___ de jours de congé a-t-on par mois ? J’aimerais aussi savoir ___ les uniformes sont fournis. Et ___ qui dois-je envoyer ma candidature ?', ['Quel', 'Combien', 'si', 'à'], {
        choices: [['Quel', 'Quelle', 'Que'], ['Combien', 'Quand', 'Comment'], ['si', 'est-ce que', 'que'], ['à', 'de', 'par']],
        tr: 'What is the starting salary? How many days off do people get each month? I would also like to know whether uniforms are provided. And who should I send my application to?',
      }),
      ord(P.order, 'Est-ce que les heures supplémentaires sont payées ?', { tr: 'Is overtime paid?' }),
      sort(b('Which theme?', 'Quel thème ?'), [b('the schedule', 'l’horaire'), b('the pay', 'le salaire'), b('the housing', 'le logement')], [
        ['À quelle heure finit le quart de soir ?', 0],
        ['Est-ce que je dois travailler la fin de semaine ?', 0],
        ['Quel est le taux horaire ?', 1],
        ['Est-ce qu’on est payé toutes les deux semaines ?', 1],
        ['Y a-t-il une chambre pour les employés ?', 2],
        ['Est-ce que les loyers sont élevés dans le village ?', 2],
      ], { explain: b('« Le taux horaire » is the money you earn for one hour of work.', '« Le taux horaire » est l’argent que l’on gagne pour une heure de travail.') }),
      dlg(b('A call to the hotel', 'Un appel à l’hôtel'), b('You are calling about the advertisement.', 'Vous appelez au sujet de l’annonce.'), [['Vous', 'f'], ['Marc Bergeron', 'm']], [
        [1, 'Hôtel du Lac, bonjour. Marc Bergeron à l’appareil.', 'Hôtel du Lac, hello. Marc Bergeron speaking.'],
        [0, { options: ['Bonjour, monsieur. J’appelle au sujet de l’annonce pour la réception. Le poste est-il encore libre ?', 'Allô, c’est pour le travail à la réception. Vous payez combien, et est-ce que je commence demain ?', 'Bonjour, monsieur. J’ai lu votre annonce pour la réception. Je vous remercie et je vous dis à bientôt.'], explain: b('Greet, say why you are calling, ask a first question.', 'Saluez, dites pourquoi vous appelez, posez une première question.') }],
        [1, 'Oui, il nous reste une place. Vous avez déjà travaillé dans un hôtel ?', 'Yes, we have one position left. Have you worked in a hotel before?'],
        [0, 'Pas dans un hôtel, mais deux ans dans un restaurant. Est-ce que la formation est payée ?', 'Not in a hotel, but two years in a restaurant. Is the training paid?'],
        [1, 'Oui, la première semaine est payée au taux normal.', 'Yes, the first week is paid at the normal rate.'],
        [0, { options: ['Parfait. Et quel serait mon horaire après cette semaine ?', 'D’accord. Et est-ce que la formation est payée, monsieur ?', 'Parfait. Alors merci beaucoup et au revoir, monsieur.'], explain: b('React in one word, then open a new theme.', 'Réagissez en un mot, puis ouvrez un nouveau thème.') }],
        [1, 'Vous travailleriez de quinze heures à vingt-trois heures, cinq jours par semaine.', 'You would work from three to eleven p.m., five days a week.'],
        [0, { options: ['Je n’ai pas de voiture. Comment font les autres employés pour rentrer la nuit ?', 'Vingt-trois heures, c’est un peu tard pour moi, mais je n’ai pas d’autre question.', 'D’accord. Et est-ce que je travaillerais plutôt le matin ou plutôt le soir ?'], explain: b('A real problem leads to a natural question.', 'Un vrai problème amène une question naturelle.') }],
        [1, 'Nous avons une navette gratuite jusqu’au centre-ville.', 'We have a free shuttle to the town centre.'],
      ], true),
      say('J’aimerais savoir si les repas sont compris et combien de temps dure la formation.', 'I would like to know whether meals are included and how long the training lasts.'),
      trap(b('Telling your life story', 'Raconter sa vie'), b('In this task, you are the one who **asks the questions**. If the other person asks you one, one sentence is enough, then ask yours: « J’ai deux ans d’expérience. Et vous, combien êtes-vous dans l’équipe ? »', 'Dans cette tâche, c’est vous qui **posez les questions**. Si l’on vous en pose une, une phrase suffit, puis posez la vôtre : « J’ai deux ans d’expérience. Et vous, combien êtes-vous dans l’équipe ? »')),
    ],
    [
      b('Prepare themes: schedule, pay, training, housing, transport.', 'Préparez des thèmes : horaire, salaire, formation, logement, transport.'),
      b('Vary: est-ce que, quel, j’aimerais savoir si.', 'Variez : est-ce que, quel, j’aimerais savoir si.'),
      b('React first, then ask.', 'Réagissez d’abord, demandez ensuite.'),
    ],
    [['se renseigner', b('to get information', 'demander des informations')], ['une candidature', b('a job application', 'la demande pour un emploi')], ['le taux horaire', b('the hourly rate', 'l’argent gagné en une heure')], ['fournir', b('to provide', 'donner ce qui est nécessaire')], ['loger', b('to house', 'donner un logement')]],
  ),

  lesson(C, 3, ['speak-and-convince', 'parler-et-convaincre'],
    b('Talk about yourself and convince', 'Parler de soi et convaincre'),
    b('Develop your answers, then defend an idea in front of someone who hesitates.', 'Développer ses réponses, puis défendre une idée devant quelqu’un qui hésite.'),
    [b('Add a reason and a detail', 'Ajouter une raison et un détail'), b('Move between past, present and future', 'Passer du passé au présent et au futur'), b('Answer an objection kindly', 'Répondre gentiment à une objection')],
    13,
    [
      card(b('Develop your answer', 'Développer sa réponse'), b('At NCLC 5, you no longer answer with one word. You **link** two or three sentences.', 'Au niveau NCLC 5, on ne répond plus par un mot. On **relie** deux ou trois phrases.'), {
        table: {
          head: [b('Question', 'Question'), b('Too short', 'Trop court'), b('NCLC 5', 'NCLC 5')],
          rows: [
            ['Quel est votre métier ?', 'Cuisinier.', 'Je suis cuisinier depuis six ans. En ce moment, je travaille dans un petit restaurant, mais j’aimerais rejoindre une plus grande équipe.'],
            ['Pourquoi le Canada ?', 'C’est un beau pays.', 'Une amie travaille à Winnipeg et elle m’a parlé de son équipe. Cela m’a donné envie d’essayer.'],
          ],
        },
      }),
      gap(P.completeText, 'Avant, je ___ dans une banque et je m’ennuyais. Il y a deux ans, j’___ à souder. Maintenant, j’___ me lever le matin. L’année prochaine, je ___ en Ontario pour un contrat d’un an.', ['travaillais', 'ai appris', 'aime', 'partirai'], {
        choices: [['travaillais', 'travaille', 'travaillerai'], ['ai appris', 'apprends', 'apprendrai'], ['aime', 'aimais', 'aimerai'], ['partirai', 'suis parti', 'partais']],
        tr: 'Before, I used to work in a bank and I was bored. Two years ago, I learned to weld. Now I like getting up in the morning. Next year, I will leave for Ontario on a one-year contract.',
        explain: b('Avant: a past situation, so the imparfait. Il y a deux ans: a finished event, so the passé composé. Maintenant: the present. L’année prochaine: the future.', 'Avant : une situation du passé, donc l’imparfait. Il y a deux ans : un fait terminé, donc le passé composé. Maintenant : le présent. L’année prochaine : le futur.'),
      }),
      dlg(b('The first minutes of the interview', 'Les premières minutes de l’entretien'), b('TCF Canada, task 1: simple questions about you. Develop, then stop.', 'TCF Canada, tâche 1 : des questions simples sur vous. Développez, puis arrêtez-vous.'), [['Vous', 'm'], ['L’examinatrice', 'f2']], [
        [1, 'Parlez-moi de votre travail.', 'Tell me about your work.'],
        [0, 'Je suis soudeur depuis quatre ans. Je répare surtout des machines agricoles.', 'I have been a welder for four years. I mostly repair farm machinery.'],
        [1, 'Qu’est-ce qui vous plaît dans ce métier ?', 'What do you like about this job?'],
        [0, { options: ['Chaque réparation est différente, et j’aime voir une machine repartir grâce à moi.', 'Oui, ce métier me plaît beaucoup. Il me plaît vraiment, et depuis très longtemps.', 'Il y a des choses qui me plaisent et des choses qui me plaisent moins, c’est normal.'], explain: b('A reason and a feeling: this is already a good answer.', 'Une raison et un sentiment : c’est déjà une bonne réponse.') }],
        [1, 'Avez-vous déjà eu un problème au travail ?', 'Have you ever had a problem at work?'],
        [0, { options: ['Oui. Un jour, une pièce manquait, alors j’en ai fabriqué une avec un collègue.', 'Oui, j’ai déjà eu un problème au travail, et c’était vraiment un gros problème.', 'Oui. Demain matin, je dois réparer une machine, et ce sera sûrement difficile.'], explain: b('One real event from the past: a problem, then a solution.', 'Un événement réel, au passé : un problème, puis une solution.') }],
        [1, 'Et dans cinq ans, où vous voyez-vous ?', 'And where do you see yourself in five years?'],
        [0, { options: ['J’aimerais avoir mon propre atelier, peut-être au Manitoba.', 'Il y a cinq ans, j’étais encore à l’école, dans ma ville.', 'Je ne sais pas, personne ne peut savoir une chose pareille.'], explain: b('« Dans cinq ans » is about the future: j’aimerais, je voudrais, je vais.', '« Dans cinq ans » parle de l’avenir : j’aimerais, je voudrais, je vais.') }],
      ]),
      card(b('Defend an idea', 'Défendre une idée'), b('TCF Canada, task 3: you give your point of view for about 4 minutes 30. TEF Canada, section B: you try to convince someone for 10 minutes. The tools are the same.', 'TCF Canada, tâche 3 : vous donnez votre point de vue pendant environ 4 minutes 30. TEF Canada, section B : pendant 10 minutes, vous essayez de convaincre quelqu’un. Les outils sont les mêmes.'), {
        ex: [
          ['À mon avis, c’est une bonne solution, parce que cela coûte moins cher.', b('In my opinion, it is a good solution, because it costs less. (an argument)', 'un argument')],
          ['Par exemple, dans mon ancienne équipe, on partageait les trajets.', b('For example, in my former team, we shared rides. (an example)', 'un exemple')],
          ['Tu as peur de ne pas aimer ? Justement, viens essayer une fois.', b('You are afraid that you will not like it? That is exactly why you should come and try once. (an answer to an objection)', 'une réponse à une objection')],
        ],
      }),
      hear('Écoute, je comprends que tu aimes ta voiture, mais regarde combien tu dépenses en essence. Avec le covoiturage, on partage les frais à quatre. Et puis, l’hiver, c’est rassurant de ne pas être seul sur la route. Essaie une semaine avec nous, tu verras bien.', b('Which two arguments does she use?', 'Quels sont ses deux arguments ?'), [
        b('Money and safety', 'L’argent et la sécurité'),
        b('Money and time', 'L’argent et le temps'),
        b('Nature and safety', 'La nature et la sécurité'),
        b('Time and comfort', 'Le temps et le confort'),
      ], { voice: 'f', explain: b('« On partage les frais » = the money. « C’est rassurant de ne pas être seul » = the safety.', '« On partage les frais » = l’argent. « C’est rassurant de ne pas être seul » = la sécurité.') }),
      sort(b('What is it for?', 'À quoi sert cette phrase ?'), [b('an argument', 'un argument'), b('an example', 'un exemple'), b('an answer to an objection', 'une réponse à une objection')], [
        ['Cela coûte moins cher.', 0],
        ['C’est bon pour l’esprit d’équipe.', 0],
        ['Par exemple, Nadia économise cent dollars par mois.', 1],
        ['L’an dernier, trois collègues ont essayé et ils ont continué.', 1],
        ['Tu as raison, c’est tôt, mais on finit aussi plus tôt.', 2],
        ['Je comprends que tu hésites. Justement, tu peux annuler quand tu veux.', 2],
      ]),
      mc(P.best, [
        'C’est vrai, mais il ne dure qu’une heure, et tu peux le suivre de chez toi.',
        'Tu es toujours fatigué, de toute façon, alors ça ne change rien.',
        'D’accord, alors n’y va pas, je vais demander à quelqu’un d’autre.',
        'Le cours est après le travail, dans la grande salle, tous les mardis soir.',
      ], { fr: 'Votre collègue dit : « Un cours de français après le travail ? Je serai trop fatigué. » Que répondez-vous pour le convaincre ?', explain: b('First accept the objection, then give a fact that answers **this** objection.', 'Acceptez d’abord l’objection, puis donnez un fait qui répond à **cette** objection.') }),
      ord(P.order, 'Je comprends, mais justement, la première séance est gratuite pour tout le monde.', { tr: 'I understand, but as it happens, the first session is free for everyone.' }),
      dlg(b('Convince Karim', 'Convaincre Karim'), b('You invite a colleague to a French conversation hour. He hesitates. You say « tu » to each other.', 'Vous invitez un collègue à une heure de conversation en français. Il hésite. Vous vous tutoyez.'), [['Vous', 'f'], ['Karim', 'm2']], [
        [0, 'Karim, j’ai pensé à toi : il y a une heure de conversation en français, le mercredi midi.', 'Karim, I thought of you: there is a French conversation hour, on Wednesdays at noon.'],
        [1, 'En français ? Mais je fais trop de fautes.', 'In French? But I make too many mistakes.'],
        [0, { options: ['Justement, c’est fait pour ça. On parle, on rit, et personne ne te juge.', 'C’est vrai, tu fais beaucoup de fautes, surtout quand tu parles vite.', 'En français, oui, bien sûr. C’est une heure de conversation en français, le midi.'], explain: b('« Justement » turns the objection into a reason to come.', '« Justement » transforme l’objection en raison de venir.') }],
        [1, 'Et je vais perdre ma pause de midi…', 'And I am going to lose my lunch break…'],
        [0, { options: ['Mais non, on mange en parlant. La semaine dernière, on a goûté des plats de six pays.', 'Oui, tu vas la perdre, mais ce n’est pas grave, une pause, c’est court, et tu en auras d’autres.', 'C’est vrai, c’est à midi, parce que la salle est déjà prise tous les après-midi.'], explain: b('An answer and an example: the picture stays in his mind.', 'Une réponse et un exemple : l’image lui reste en tête.') }],
        [1, 'Et ça coûte combien ?', 'And how much does it cost?'],
        [0, { options: ['Rien du tout. Viens une fois, et si ça ne te plaît pas, je n’en parle plus.', 'Je ne sais pas. Demande à quelqu’un d’autre, moi, je suis occupée.', 'Ce n’est pas donné, mais toi, tu gagnes bien ta vie, alors ne te plains pas.'] }],
        [1, 'Bon, d’accord. À mercredi !', 'Well, all right. See you on Wednesday!'],
      ]),
      say('Je comprends que tu hésites, mais on peut essayer une fois et décider après.', 'I understand that you are hesitating, but we can try once and decide afterwards.'),
      trap(b('A text learned by heart', 'Le texte appris par cœur'), b('At the TCF, reciting a text learned by heart can be treated as cheating, and the examiner may interrupt you with questions. After the test, the immigration officer may also ask you to take an oral assessment if the proof does not seem sufficient. Learn openings and ideas, then speak in your own words.', 'Au TCF, réciter un texte appris par cœur peut être considéré comme une fraude, et l’examinateur peut vous interrompre par des questions. Après le test, l’agent d’immigration peut aussi vous demander de passer une évaluation orale si la preuve ne lui semble pas suffisante. Apprenez des débuts de phrase et des idées, puis parlez avec vos propres mots.')),
    ],
    [
      b('One idea, one reason, one detail.', 'Une idée, une raison, un détail.'),
      b('Argument, example, answer to the objection.', 'Argument, exemple, réponse à l’objection.'),
      b('« Je comprends, mais justement… »: you answer without offending the other person.', '« Je comprends, mais justement… » : vous répondez sans vexer l’autre personne.'),
    ],
    [['un soudeur, une soudeuse', b('a welder', 'personne qui assemble des pièces de métal')], ['un atelier', b('a workshop', 'lieu où l’on répare ou fabrique')], ['le covoiturage', b('carpooling', 'le partage d’une voiture pour un trajet')], ['les frais', b('costs, expenses', 'l’argent à payer')], ['hésiter', b('to hesitate', 'ne pas savoir quoi décider')]],
  ),
];
