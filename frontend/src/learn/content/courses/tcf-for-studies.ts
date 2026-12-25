import type { CourseAbout } from '../../types';
import { b, card, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'To enter the first year of a French university, many foreign candidates take the TCF tout public with the writing paper, which is compulsory in this case. This course trains that version of the test at level B2, on student subjects: a room that is not ready, an online course, compulsory attendance. You write the three tasks, each with an annotated model, and you practise listening and language structures. The format was checked on the France Éducation international website and in the ministry’s notice for 2027-2028 in December 2026. Check it before you register, and ask whether you are exempt.',
    'Pour entrer en première année dans une université française, beaucoup de candidats étrangers passent le TCF tout public avec l’expression écrite, obligatoire dans ce cas. Ce cours prépare cette version du test au niveau B2, sur des sujets d’étudiants : une chambre qui n’est pas prête, un cours en ligne, la présence obligatoire. Vous rédigez les trois tâches, avec un modèle commenté, et vous travaillez l’écoute et les structures. Le format a été vérifié en décembre 2026 sur le site de France Éducation international et dans la notice du ministère pour 2027-2028. Vérifiez-le avant de vous inscrire et demandez si vous êtes dispensé.',
  ),
  outcomes: [
    b('Know the four papers and the score you are aiming for', 'Connaître les quatre épreuves et le score visé'),
    b('Write a precise and polite message (task 1)', 'Écrire un message précis et courtois (tâche 1)'),
    b('Tell an experience and comment on it (task 2)', 'Raconter une expérience et la commenter (tâche 2)'),
    b('Compare two points of view, then give your own (task 3)', 'Comparer deux points de vue, puis donner le sien (tâche 3)'),
  ],
};

const C = 'tcf-for-studies';
export default [
  lesson(C, 1, ['the-test-and-the-message', 'le-test-et-le-message'],
    b('The test, and task 1 at B2', 'Le test, et la tâche 1 au niveau B2'),
    b('Get an overview of the test, warm up on structures, then write a message that works.', 'Découvrir l’ensemble du test, s’échauffer sur les structures, puis écrire un message efficace.'),
    [b('Know the papers and the times', 'Connaître les épreuves et les durées'), b('Recognise typical B2 structures', 'Reconnaître des structures typiques du B2'), b('Write a message of 60 to 120 words', 'Rédiger un message de 60 à 120 mots')],
    13,
    [
      exam(b('Four papers, 2 h 25', 'Quatre épreuves, 2 h 25'), b('B2 is the usual reference for university: **400 to 499** in the multiple-choice papers, **10 to 13 out of 20** in writing. Each university decides for itself. The certificate is valid for two years.', 'Le B2 est la référence habituelle à l’université : **400 à 499** aux questions à choix multiple, **10 à 13 sur 20** en expression écrite. Chaque université décide. L’attestation est valable deux ans.'), {
        table: {
          head: [b('Paper', 'Épreuve'), b('Content', 'Contenu'), b('Time', 'Durée')],
          rows: [
            [b('Listening', 'Compréhension orale'), '29 questions', '25 min'],
            [b('Language structures', 'Maîtrise des structures de la langue'), '18 questions', '15 min'],
            [b('Reading', 'Compréhension écrite'), '29 questions', '45 min'],
            [b('**Writing (compulsory here)**', '**Expression écrite (obligatoire ici)**'), b('3 tasks', '3 tâches'), '60 min'],
          ],
          caption: b('On a computer, extra questions that do not count are added.', 'Sur ordinateur, des questions supplémentaires, non comptées, sont ajoutées.'),
        },
      }),
      hear('On croit souvent que les étages de la bibliothèque sont silencieux parce que le règlement l’impose. En réalité, le règlement n’a pas changé. Mais depuis l’ouverture des salles de travail en groupe au rez-de-chaussée, ceux qui veulent discuter restent en bas, et les étages se sont calmés tout seuls.', b('Why are the upper floors quiet now?', 'Pourquoi les étages sont-ils silencieux maintenant ?'), [
        b('Groups work somewhere else', 'Les groupes travaillent ailleurs'),
        b('The rules have become stricter', 'Le règlement est devenu plus strict'),
        b('Fewer students come to study', 'Moins d’étudiants viennent travailler'),
        b('People who talk are punished', 'Les bavards y sont sanctionnés'),
      ], { voice: 'm', explain: b('« On croit souvent… En réalité… »: the first idea is there to be corrected. The answer comes after « mais depuis ».', '« On croit souvent… En réalité… » : la première idée est là pour être corrigée. La réponse arrive après « mais depuis ».') }),
      gap(b('Language structures: choose the right form.', 'Structures de la langue : choisissez la bonne forme.'), 'Bien qu’il ___ commencé en retard, il a validé son semestre. Il a trouvé en ligne tous les documents ___ il avait besoin. S’il avait su que la salle était fermée, il ne ___ pas venu.', ['ait', 'dont', 'serait'], {
        choices: [['ait', 'a', 'avait'], ['dont', 'que', 'auxquels'], ['serait', 'était', 'sera']],
        explain: b('Bien que + subjunctive. Avoir besoin **de**: dont. Si + plus-que-parfait, past conditional.', 'Bien que + subjonctif. Avoir besoin **de** : dont. Si + plus-que-parfait, conditionnel passé.'),
      }),
      mc(b('Which sentence means the same thing?', 'Quelle phrase a le même sens ?'), [
        'On paie seulement si l’on demande une attestation.',
        'On doit demander une attestation pour s’inscrire.',
        'On reçoit une attestation gratuite à l’inscription.',
        'On ne peut pas demander d’attestation papier.',
      ], { fr: 'L’inscription est gratuite, à moins que vous ne demandiez une attestation.', explain: b('« À moins que » = « sauf si ». The little « ne » after it is not a negation: it only marks a careful style.', '« À moins que » = « sauf si ». Le petit « ne » qui suit n’est pas une négation : il marque seulement un style soigné.') }),
      card(b('From B1 to B2 in a message', 'Du B1 au B2 dans un message'), b('The request stays short. What changes: **the link** between facts, **the consequence** for you, **the conditional**.', 'La demande reste courte. Ce qui change : **le lien** entre les faits, **la conséquence** pour vous, **le conditionnel**.'), {
        table: {
          head: ['B1', 'B2'],
          rows: [
            ['Je ne peux pas venir lundi. J’ai un examen.', 'Je ne pourrai pas être présente lundi, car je passe un examen à la même heure.'],
            ['C’est un problème pour moi.', 'Cela m’obligerait à manquer trois séances.'],
            ['Je veux changer de groupe.', 'Serait-il possible de rejoindre le groupe du mardi ?'],
          ],
        },
      }),
      sort(b('To a fellow student or to the university office?', 'À une camarade ou au secrétariat de l’université ?'), [b('a fellow student', 'une camarade'), b('the office', 'le secrétariat')], [
        ['Je me permets de vous relancer au sujet de mon inscription.', 1],
        ['Tu pourrais me passer tes notes de mardi ?', 0],
        ['Je vous saurais gré de me confirmer la date.', 1],
        ['Dis-moi si ça te va, sinon on décale.', 0],
        ['Vous trouverez ci-joint le document demandé.', 1],
        ['Au fait, tu as compris le plan du dossier ?', 0],
      ]),
      trap(b('The rule that costs the most', 'La règle qui coûte le plus cher'), b('If one task is missing, off the subject or outside the word limits (minimum and maximum), the whole writing paper may be marked « A1 non atteint ». Three correct texts are worth more than one brilliant text and a blank page. Count your words.', 'Si une tâche manque, est hors sujet ou ne respecte pas le nombre de mots demandé (minimum et maximum), toute l’épreuve écrite peut être notée « A1 non atteint ». Trois textes corrects valent mieux qu’un texte brillant et une page blanche. Comptez vos mots.')),
      write(b('Task 1 (60 to 120 words)', 'Tâche 1 (60 à 120 mots)'), b('You have been given a room in a student residence, but it will be free only on 12 September. Your classes start on 1 September. Write to the manager of the residence: explain the situation, say what it means for you and propose a solution.', 'Vous avez obtenu une chambre dans une résidence universitaire, mais elle ne sera libre que le 12 septembre. Vos cours commencent le 1er septembre. Écrivez au responsable de la résidence : expliquez la situation, dites ce qu’elle entraîne pour vous et proposez une solution.'), 60, 120, [
        b('The two dates are clear', 'Les deux dates sont claires'),
        b('The consequence for you', 'La conséquence pour vous'),
        b('A proposal in the conditional', 'Une proposition au conditionnel'),
        b('A greeting and a closing formula', 'Une formule au début et à la fin'),
      ], 'Madame, Monsieur,\n\nVous m’avez attribué la chambre 214 et je vous en remercie. Votre courrier précise toutefois qu’elle ne sera libre que le 12 septembre, alors que mes cours commencent le 1er. Comme je ne connais personne dans la ville, je serais obligée de payer au moins onze nuits d’hôtel, ce que mon budget ne permet pas.\n\nSerait-il possible d’occuper une autre chambre jusqu’à cette date, même plus petite ou partagée ? Je pourrais également laisser mes bagages à l’accueil dès mon arrivée.\n\nJe vous remercie par avance de votre réponse.\n\nCordialement,\nAmina Diallo', {
        phrases: ['Votre courrier précise toutefois que…', 'Serait-il possible de… ?', 'Je pourrais également…'],
        modelNote: b('« Alors que » does two jobs at once: it links the two dates and shows that they do not fit together.', '« Alors que » fait deux choses à la fois : il relie les deux dates et montre qu’elles ne vont pas ensemble.'),
      }),
    ],
    [
      b('Three writing tasks in 60 minutes, and none may be left out.', 'Trois tâches écrites en 60 minutes, et aucune ne doit manquer.'),
      b('B2 = 400 to 499 points, 10 to 13 out of 20 in writing.', 'B2 = 400 à 499 points, 10 à 13 sur 20 en expression écrite.'),
      b('In a message: fact, consequence, proposal.', 'Dans un message : le fait, la conséquence, la proposition.'),
    ],
    [['à moins que', b('unless', 'sauf si')], ['relancer quelqu’un', b('to send someone a reminder', 'écrire une deuxième fois')], ['savoir gré à quelqu’un', b('to be grateful to someone', 'être reconnaissant')], ['attribuer', b('to allocate', 'donner officiellement')], ['toutefois', b('however', 'cependant')]],
  ),

  lesson(C, 2, ['task-2-tell-and-comment', 'tache-2-raconter-et-commenter'],
    b('Task 2: tell, then say what it means', 'Tâche 2 : raconter, puis donner du sens'),
    b('Go beyond the story: place events in time and comment on them.', 'Dépasser le simple récit : situer les événements et les commenter.'),
    [b('Use three past tenses together', 'Employer trois temps du passé ensemble'), b('Comment on an experience', 'Commenter une expérience'), b('Write an article of 120 to 150 words', 'Rédiger un article de 120 à 150 mots')],
    13,
    [
      card(b('Two voices in one text', 'Deux voix dans un même texte'), b('At B1, the text **tells a story**. At B2, it also **comments** on it: there is the person who lived through the scene, and the person who looks back on it today.', 'Au B1, le texte **raconte**. Au B2, il raconte et il **commente** : il y a la personne qui a vécu la scène, et celle qui la regarde aujourd’hui.'), {
        table: {
          head: [b('The person in the story', 'Celle qui vit la scène'), b('The person looking back', 'Celle qui prend du recul')],
          rows: [
            ['Je n’ai pas osé poser de question.', 'Aujourd’hui, je sais que les autres étaient aussi perdus que moi.'],
            ['Nous avons travaillé toute la nuit.', 'Ce n’était pas du courage, c’était un manque d’organisation.'],
            ['Le professeur m’a rendu ma copie sans un mot.', 'Avec le recul, ce silence m’a été plus utile qu’un compliment.'],
          ],
        },
      }),
      hear('Au début, notre groupe ne fonctionnait pas du tout : chacun travaillait dans son coin et personne n’osait rien dire. Puis Camille m’a annoncé, devant tout le monde, que mon introduction était confuse. Sur le moment, j’ai été vexé. Mais, avec le recul, c’est ce jour-là que nous sommes devenus une équipe.', b('How does he see Camille’s remark today?', 'Comment voit-il la remarque de Camille aujourd’hui ?'), [
        b('As a useful turning point', 'Comme un tournant utile'),
        b('As an unfair criticism', 'Comme une critique injuste'),
        b('As the end of the group', 'Comme la fin du groupe'),
        b('As a clumsy joke', 'Comme une plaisanterie maladroite'),
      ], { voice: 'm2', explain: b('« Sur le moment » = at the time it happened. « Avec le recul » = looking back today. The question is about today.', '« Sur le moment » = au moment où cela s’est passé. « Avec le recul » = en y repensant aujourd’hui. La question porte sur aujourd’hui.') }),
      pairs(P.match, [
        ['sur le moment', b('at the time it happened', 'au moment où cela s’est passé')],
        ['avec le recul', b('looking back, in hindsight', 'en y repensant plus tard')],
        ['à ma grande surprise', b('to my great surprise', 'je ne m’y attendais pas du tout')],
        ['si c’était à refaire', b('if I had to do it again', 'si je pouvais recommencer')],
        ['ce qui m’a frappée', b('what struck me', 'ce que j’ai surtout remarqué')],
      ]),
      card(b('The past before the past', 'Le passé avant le passé'), b('The **plus-que-parfait** is for what happened before another moment in the past. Used well, it gives your text depth.', 'Le **plus-que-parfait** parle de ce qui s’est passé avant un autre moment du passé. Bien employé, il donne de la profondeur au récit.'), {
        ex: [
          ['Il pleuvait quand je suis arrivée à Dijon.', 'It was raining when I arrived in Dijon. (setting, event)'],
          ['J’avais noté l’adresse sur un papier que j’ai perdu dans le train.', 'I had written the address on a piece of paper, which I lost on the train. (before, then event)'],
          ['Je n’avais jamais dormi loin de ma famille.', 'I had never slept away from my family. (before)'],
        ],
      }),
      gap(P.completeText, 'Quand je suis arrivée à l’amphithéâtre, le cours ___. La veille, j’___ mon réveil à la mauvaise heure. J’___ devant la porte, sans oser entrer, quand un étudiant m’___ signe de venir.', ['avait déjà commencé', 'avais réglé', 'attendais', 'a fait'], {
        choices: [['avait déjà commencé', 'a déjà commencé', 'commencerait déjà'], ['avais réglé', 'aurais réglé', 'aurai réglé'], ['attendais', 'ai attendu', 'attendrais'], ['a fait', 'faisait', 'aurait fait']],
        tr: 'When I got to the lecture hall, the class had already started. The day before, I had set my alarm to the wrong time. I was waiting outside the door, not daring to go in, when a student signalled to me to come.',
      }),
      doc({ look: 'page', title: b('Instruction for task 2', 'Consigne de la tâche 2'), text: 'Vous avez suivi un cours entièrement en ligne pendant plusieurs mois. Vous écrivez un article pour le site de votre établissement.\n\nVous racontez votre expérience et vous dites à quels étudiants vous la recommandez.\n\n(120 mots minimum, 150 mots maximum)' },
        b('Apart from the story, what does this instruction ask for?', 'En plus du récit, que demande cette consigne ?'), [
          b('Saying who it would suit', 'Dire à qui cela conviendrait'),
          b('Describing the computer used', 'Décrire l’ordinateur utilisé'),
          b('Giving the price of the course', 'Donner le prix du cours'),
          b('Thanking the online teacher', 'Remercier l’enseignant en ligne'),
        ], { explain: b('Underline every verb of the instruction: « racontez », « dites à quels étudiants ». A story without this second part is incomplete.', 'Soulignez chaque verbe de la consigne : « racontez », « dites à quels étudiants ». Un récit sans cette deuxième partie est incomplet.') }),
      mc(b('Which sentence comments instead of telling?', 'Quelle phrase commente au lieu de raconter ?'), [
        'Cet échec m’a appris à demander de l’aide plus tôt.',
        'Nous avons rendu le dossier le vendredi, juste avant midi.',
        'Le professeur nous a répondu par un long courriel.',
        'J’avais noté toutes les dates dans un petit carnet bleu.',
      ], { explain: b('The three others are facts that a camera could film. A comment gives the meaning of the facts.', 'Les trois autres sont des faits qu’une caméra pourrait filmer. Un commentaire donne le sens des faits.') }),
      write(b('Task 2 (120 to 150 words)', 'Tâche 2 (120 à 150 mots)'), b('Do the task you have just read: an article for your school’s website about several months of online classes. Say which students you recommend it to.', 'Faites la tâche que vous venez de lire : un article pour le site de votre établissement sur plusieurs mois de cours en ligne. Dites à quels étudiants vous recommandez cette expérience.'), 120, 150, [
        b('A title', 'Un titre'),
        b('A precise scene in the past', 'Une scène précise au passé'),
        b('At least one plus-que-parfait', 'Au moins un plus-que-parfait'),
        b('A comment, then a recommendation', 'Un commentaire, puis une recommandation'),
      ], 'Quatre mois seule devant l’écran\n\nJ’avais imaginé la liberté : un café, un pyjama et des cours à toute heure. La première semaine, j’ai adoré. La troisième, j’avais déjà six vidéos de retard.\n\nUn soir, j’ai écrit sur le forum que je ne comprenais plus rien. À ma grande surprise, onze personnes ont répondu qu’elles étaient dans la même situation. Nous avons alors fixé un rendez-vous tous les mardis, caméra allumée, pour travailler ensemble. C’est ce rendez-vous, et non les vidéos, qui m’a permis de réussir l’examen.\n\nAvec le recul, je crois que le cours en ligne ne supprime pas les horaires : il oblige à se les fixer soi-même. Je le recommande donc aux étudiants qui travaillent ou qui vivent loin d’une université, à condition qu’ils ne restent pas seuls. Aux autres, je conseille d’essayer d’abord avec une seule matière.', {
        phrases: ['J’avais imaginé…', 'À ma grande surprise, …', 'Avec le recul, je crois que…', 'Je le recommande à ceux qui…'],
        modelNote: b('One evening, one forum, eleven answers: one small, precise scene is better than a summary of the four months.', 'Un soir, un forum, onze réponses : une petite scène précise vaut mieux qu’un résumé des quatre mois.'),
      }),
      tip(b('Sharing out the 60 minutes', 'Répartir les 60 minutes'), b('A suggestion: **10 minutes** for task 1, **18** for task 2, **25** for task 3, and **7** to reread everything. Whatever your plan, start task 3 at least half an hour before the end.', 'Une proposition : **10 minutes** pour la tâche 1, **18** pour la tâche 2, **25** pour la tâche 3 et **7** pour tout relire. Quel que soit votre plan, commencez la tâche 3 au moins une demi-heure avant la fin.')),
    ],
    [
      b('Tell a scene, then say what it taught you.', 'Racontez une scène, puis dites ce qu’elle vous a appris.'),
      b('The plus-que-parfait is for what happened before another moment in the past.', 'Le plus-que-parfait parle de ce qui s’est passé avant un autre moment du passé.'),
      b('Underline each verb of the instruction and answer all of them.', 'Soulignez chaque verbe de la consigne et répondez à tous.'),
    ],
    [['le recul', b('distance, hindsight', 'la distance dans le temps')], ['vexé', b('offended, hurt', 'blessé dans son amour-propre')], ['un tournant', b('a turning point', 'un moment de changement')], ['oser', b('to dare', 'avoir le courage de')], ['un établissement', b('a school, an institution', 'une école, un lycée, une université')]],
  ),

  lesson(C, 3, ['task-3-compare-two-views', 'tache-3-comparer-deux-points-de-vue'],
    b('Task 3: compare, then take a position', 'Tâche 3 : comparer, puis prendre position'),
    b('Find the real point of disagreement between two texts and build your answer on it.', 'Trouver le vrai point de désaccord entre deux textes et en faire la base de sa réponse.'),
    [b('Read two texts in five minutes', 'Lire deux textes en cinq minutes'), b('Compare instead of summarising twice', 'Comparer au lieu de résumer deux fois'), b('Write 120 to 180 words', 'Rédiger 120 à 180 mots')],
    13,
    [
      card(b('One question before you write', 'Une question avant d’écrire'), b('Many candidates summarise text 1, then text 2. The task asks you to **compare**. Before writing, finish this sentence: « Ils sont d’accord sur…, mais ils s’opposent sur… »', 'Beaucoup de candidats résument le texte 1, puis le texte 2. La tâche demande de **comparer**. Avant d’écrire, terminez cette phrase : « Ils sont d’accord sur…, mais ils s’opposent sur… »')),
      doc({ look: 'article', title: b('Text 1: a teacher', 'Texte 1 : un enseignant'), text: '« Assister à un cours, ce n’est pas seulement recevoir des informations. C’est apprendre à suivre un raisonnement, à poser une question, à échanger avec les autres. Chaque année, des étudiants de première année cessent de venir, puis abandonnent, sans que personne s’en aperçoive. Pour eux, je suis favorable à la présence obligatoire. »' },
        b('What worries this teacher most?', 'Qu’est-ce qui inquiète le plus cet enseignant ?'), [
          b('Students who drop out unnoticed', 'Les étudiants qui abandonnent sans bruit'),
          b('Students who ask no questions', 'Les étudiants qui ne posent pas de questions'),
          b('Students who arrive late to class', 'Les étudiants qui arrivent en retard'),
          b('Students who get wrong information', 'Les étudiants qui sont mal informés'),
        ], { explain: b('« Pour eux » refers to those who drop out « sans que personne s’en aperçoive ». That is the reason for the rule he wants.', '« Pour eux » renvoie à ceux qui abandonnent « sans que personne s’en aperçoive ». C’est la raison de la règle qu’il souhaite.') }),
      doc({ look: 'article', title: b('Text 2: a student', 'Texte 2 : une étudiante'), text: '« Je travaille quinze heures par semaine pour payer mon loyer. Si l’on m’oblige à assister à tous les cours, je devrai choisir entre mon salaire et mes études. Contrôler les présences n’empêchera personne d’abandonner : on peut être assis au premier rang et ne rien comprendre. Donnez-nous plutôt des enregistrements et un rendez-vous régulier avec un enseignant. »' },
        b('What does she propose?', 'Que propose-t-elle ?'), [
          b('Personal support and recordings', 'Un suivi personnel et des enregistrements'),
          b('Better wages for student jobs', 'De meilleurs salaires pour les étudiants'),
          b('Front-row seats for workers', 'Des places au premier rang pour les salariés'),
          b('Fewer classes for everyone', 'Moins d’heures de cours pour tout le monde'),
        ], { explain: b('« Donnez-nous plutôt… » announces the alternative. « Un rendez-vous régulier » = regular support.', '« Donnez-nous plutôt… » annonce l’autre solution. « Un rendez-vous régulier » = un suivi.') }),
      mc(b('Which sentence shows the real point of disagreement?', 'Quelle phrase montre le vrai point de désaccord ?'), [
        'Tous deux veulent éviter l’abandon, mais l’un compte sur la règle, l’autre sur l’accompagnement.',
        'L’enseignant aime les cours et l’étudiante ne les aime pas, parce qu’elle préfère travailler.',
        'Le premier texte parle de la présence et le second texte parle du loyer et des salaires.',
        'L’enseignant pense que c’est bien, alors que l’étudiante pense que ce n’est pas bien du tout.',
      ], { explain: b('A shared goal, two methods: the comparison is already an idea. The others oppose the people, or list the topics.', 'Un but commun, deux méthodes : la comparaison est déjà une idée. Les autres opposent les personnes, ou énumèrent les sujets.') }),
      card(b('Sentences that compare', 'Des phrases pour comparer'), b('Both texts should appear **in the same sentence** at least once.', 'Les deux textes doivent apparaître **dans la même phrase** au moins une fois.'), {
        ex: [
          ['Là où l’enseignant voit une protection, l’étudiante voit une contrainte.', 'Where the teacher sees protection, the student sees a constraint.'],
          ['Si le premier insiste sur la présence, la seconde demande surtout un suivi.', 'While the first insists on attendance, the second mainly asks for regular support.'],
          ['Ni l’un ni l’autre ne nie le problème de l’abandon.', 'Neither of them denies the problem of students dropping out.'],
        ],
      }),
      ord(P.order, 'Tous deux constatent ce problème, mais chacun propose une solution différente.', { tr: 'Both notice this problem, but each one proposes a different solution.' }),
      gap(P.completeText, '___ l’enseignant souhaite rendre la présence obligatoire, l’étudiante réclame plus de souplesse. ___ lui, cette règle protège les plus fragiles ; aux yeux de l’étudiante, au contraire, elle pénalise ___ qui travaillent.', ['Alors que', 'Selon', 'ceux'], {
        choices: [['Alors que', 'Contrairement à', 'Afin que'], ['Selon', 'Malgré', 'Sans'], ['ceux', 'eux', 'lesquels']],
        explain: b('« Alors que » opposes two facts. « Contrairement à » also opposes, but it is followed by a noun. « Selon lui » gives the source of an idea: it is not your opinion yet.', '« Alors que » oppose deux faits. « Contrairement à » oppose aussi, mais il est suivi d’un nom. « Selon lui » donne la source d’une idée : ce n’est pas encore votre avis.'),
      }),
      hear('Je ne dis pas que l’enregistrement remplace le cours. Je dis simplement qu’on ne peut pas exiger la même chose d’un étudiant logé chez ses parents et d’un autre qui termine son service à minuit. Une règle identique pour tous n’est pas toujours une règle juste.', b('What is her position?', 'Quelle est sa position ?'), [
        b('Rules should fit people’s situations', 'Les règles doivent tenir compte des situations'),
        b('Recordings are as good as lectures', 'Les enregistrements valent autant que les cours'),
        b('Students should avoid night work', 'Les étudiants devraient éviter le travail de nuit'),
        b('The same rule must apply to everyone', 'La même règle doit s’appliquer à tous'),
      ], { voice: 'f2', explain: b('« Je ne dis pas que… Je dis simplement que… »: she removes a misunderstanding, then gives her idea. You can use this pattern in your own text.', '« Je ne dis pas que… Je dis simplement que… » : elle écarte un malentendu, puis donne son idée. Vous pouvez reprendre cette tournure dans votre texte.') }),
      say('Une règle identique pour tous n’est pas toujours une règle juste.', 'The same rule for everyone is not always a fair rule.'),
      write(b('Task 3 (120 to 180 words)', 'Tâche 3 (120 à 180 mots)'), b('« Should attendance at university lectures be compulsory? » Compare the points of view of the teacher and the student, in your own words, then give your opinion.', '« La présence aux cours doit-elle être obligatoire à l’université ? » Comparez les points de vue de l’enseignant et de l’étudiante, avec vos propres mots, puis donnez votre avis.'), 120, 180, [
        b('Both views compared in 40 to 60 words', 'Les deux avis comparés en 40 à 60 mots'),
        b('No sentence copied from the texts', 'Aucune phrase recopiée'),
        b('Your opinion in 80 to 120 words, with a reason and an example', 'Votre avis en 80 à 120 mots, avec une raison et un exemple'),
        b('A short conclusion', 'Une conclusion brève'),
      ], 'Faut-il contrôler les présences à l’université ? L’enseignant et l’étudiante font le même constat : trop de jeunes abandonnent. Mais là où le premier compte sur une règle commune pour repérer ceux qui décrochent, la seconde rappelle que certains doivent gagner leur vie et demande un accompagnement plus souple.\n\nPour ma part, je crois que l’obligation n’est utile que si elle est suivie d’une aide. Dans mon lycée, l’appel était fait à chaque heure, et pourtant deux camarades sont partis sans qu’on leur ait posé la moindre question. Une croix dans un tableau n’a jamais aidé personne.\n\nJe serais donc favorable à une solution intermédiaire : la présence serait exigée dans les travaux en petits groupes, où l’on apprend en échangeant, mais les grands cours seraient enregistrés. Chaque étudiant rencontrerait aussi un tuteur une fois par mois. On saurait ainsi qui a besoin d’aide, sans punir ceux qui travaillent.', {
        phrases: ['… font le même constat : …', 'Là où le premier…, la seconde…', 'Pour ma part, je crois que…', 'Je serais donc favorable à…'],
        modelNote: b('The opinion starts from the point of disagreement (rule or support?) and goes further than both texts.', 'L’avis part du point de désaccord (la règle ou l’aide ?) et va plus loin que les deux textes.'),
      }),
    ],
    [
      b('Look for what the two texts share before what separates them.', 'Cherchez ce que les deux textes partagent avant ce qui les sépare.'),
      b('Put both views in one sentence: là où…, si le premier…, alors que…', 'Mettez les deux avis dans une phrase : là où…, si le premier…, alors que…'),
      b('Support your opinion with a reason and an example of your own.', 'Appuyez votre avis sur une raison et un exemple personnels.'),
    ],
    [['l’assiduité', b('regular attendance', 'le fait de venir régulièrement')], ['décrocher', b('to drop out, to lose touch', 'abandonner peu à peu')], ['un constat', b('an observation', 'ce que l’on remarque')], ['la souplesse', b('flexibility', 'le contraire de la rigidité')], ['pénaliser', b('to put at a disadvantage', 'désavantager')]],
  ),
];
