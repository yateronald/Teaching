import type { CourseAbout } from '../../types';
import { b, card, dlg, exam, gap, hear, lesson, mc, ord, P, say, sort, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Québec uses its own scale of twelve levels: forms do not ask for A2 or B2, but for « niveau 4 », « niveau 5 » or « niveau 7 ». This course explains the scale, shows how to read a TCF, TEF or DELF result against it, then trains you at each of these three levels: a short useful conversation, a connected story, a nuanced opinion. The scale and the table of equivalence (version of 4 December 2026) were checked on official Québec websites in December 2026. Check them again before registering for a test.',
    'Le Québec utilise sa propre échelle de douze niveaux : les formulaires ne demandent pas A2 ou B2, mais « niveau 4 », « niveau 5 » ou « niveau 7 ». Ce cours explique l’échelle, montre comment y situer un résultat au TCF, au TEF ou au DELF, puis vous entraîne à chacun de ces trois niveaux : une courte conversation utile, un récit suivi, une opinion nuancée. L’échelle et le tableau de correspondance (version du 4 décembre 2026) ont été vérifiés sur les sites officiels du Québec en décembre 2026. Vérifiez-les de nouveau avant de vous inscrire à un test.',
  ),
  outcomes: [
    b('Place a test result on the Québec scale, skill by skill', 'Situer un résultat de test sur l’Échelle québécoise, compétence par compétence'),
    b('Hold a short everyday conversation (level 4)', 'Tenir une courte conversation de la vie courante (niveau 4)'),
    b('Describe an event and explain a decision (level 5)', 'Raconter un événement et expliquer une décision (niveau 5)'),
    b('Understand what is implied and defend a nuanced opinion (level 7)', 'Comprendre l’implicite et défendre une opinion nuancée (niveau 7)'),
  ],
};

const C = 'qc-scale-levels';
export default [
  lesson(C, 1, ['read-your-score-and-level-4', 'lire-son-resultat-et-le-niveau-4'],
    b('Your score, and level 4', 'Votre résultat, et le niveau 4'),
    b('Understand the scale, find your level in each skill, and practise the short conversations of level 4.', 'Comprendre l’échelle, trouver son niveau dans chaque compétence et s’exercer aux courtes conversations du niveau 4.'),
    [b('Understand the twelve levels', 'Comprendre les douze niveaux'), b('Read a result', 'Lire un résultat'), b('Solve an everyday problem in simple sentences', 'Régler un problème courant avec des phrases simples')],
    13,
    [
      exam(b('Twelve levels, four skills', 'Douze niveaux, quatre compétences'), b('The scale has three stages. **Each skill has its own level**: listening, speaking, reading, writing. A person can be at level 7 when speaking and at level 5 when writing.', 'L’échelle a trois stades. **Chaque compétence a son niveau** : écouter, parler, lire, écrire. Une personne peut être au niveau 7 à l’oral et au niveau 5 à l’écrit.'), {
        table: {
          head: [b('Stage', 'Stade'), b('Québec levels', 'Niveaux du Québec'), b('European levels', 'Niveaux européens')],
          rows: [
            [b('Beginner', 'Débutant'), b('1 to 4', '1 à 4'), 'A1, A2'],
            [b('Intermediate', 'Intermédiaire'), b('5 to 8', '5 à 8'), 'B1, B2'],
            [b('Advanced', 'Avancé'), b('9 to 12', '9 à 12'), 'C1, C2'],
          ],
        },
      }),
      exam(b('From your score to your level', 'Du résultat au niveau'), b('Official table of 4 December 2026. It gives levels **5 and 6 together**, and **7 and 8 together**. In the TEF, the ranges are the same for speaking and writing as for listening and reading. With the DELF A2, you need **16 out of 25** in a skill for level 4: from 12.5 to 15.5, it is level 3. For the skilled worker programme, the result of a test or diploma must be two years old or less when you apply.', 'Tableau officiel du 4 décembre 2026. Il donne les niveaux **5 et 6 ensemble**, et **7 et 8 ensemble**. Au TEF, les seuils sont les mêmes pour l’expression et pour la compréhension. Avec le DELF A2, il faut **16 sur 25** dans une compétence pour le niveau 4 : de 12,5 à 15,5, c’est le niveau 3. Pour le programme des travailleurs qualifiés, le résultat d’un test ou d’un diplôme doit dater de deux ans ou moins au moment de la demande.'), {
        table: {
          head: [b('Québec level', 'Niveau du Québec'), b('Listening, reading (TCF, TEF)', 'Compréhension (TCF, TEF)'), b('Speaking, writing (TCF)', 'Expression (TCF)')],
          rows: [
            ['**4** (A2)', b('260 to 299', '260 à 299'), b('4 to 5 out of 20', '4 à 5 sur 20')],
            ['**5-6** (B1)', b('300 to 399', '300 à 399'), b('6 to 9 out of 20', '6 à 9 sur 20')],
            ['**7-8** (B2)', b('400 to 499', '400 à 499'), b('10 to 13 out of 20', '10 à 13 sur 20')],
          ],
        },
      }),
      mc(b('Ana’s TCF result: listening 310, speaking 5 out of 20. What are her levels?', 'Résultat d’Ana au TCF : compréhension orale 310, expression orale 5 sur 20. Quels sont ses niveaux ?'), [
        b('Listening 5-6, speaking 4', 'Compréhension 5-6, expression 4'),
        b('Listening 4, speaking 5-6', 'Compréhension 4, expression 5-6'),
        b('Level 5-6 in both skills', 'Niveau 5-6 dans les deux'),
        b('Level 4 in both skills', 'Niveau 4 dans les deux'),
      ], { explain: b('310 is between 300 and 399. 5 out of 20 is in the line “4 to 5”. The two skills are read separately: there is no average.', '310 est entre 300 et 399. 5 sur 20 est dans la ligne « 4 à 5 ». Les deux compétences se lisent séparément : on ne fait pas de moyenne.') }),
      sort(b('Which level does each TCF result give?', 'Quel niveau donne chaque résultat au TCF ?'), [b('level 4', 'niveau 4'), b('level 5-6', 'niveau 5-6'), b('level 7-8', 'niveau 7-8')], [
        ['Compréhension orale : 275', 0],
        ['Compréhension orale : 342', 1],
        ['Compréhension écrite : 418', 2],
        ['Expression orale : 4 sur 20', 0],
        ['Expression orale : 8 sur 20', 1],
        ['Expression écrite : 11 sur 20', 2],
      ]),
      card(b('What level 4 sounds like', 'À quoi ressemble le niveau 4'), b('Short conversations about everyday situations. The sentences are simple, linked by **et, mais, ou, parce que**. Small mistakes don’t matter if the information is clear.', 'De courtes conversations sur des situations courantes. Les phrases sont simples et liées par **et, mais, ou, parce que**. Les petites erreurs ne sont pas graves si l’information est claire.'), {
        ex: [
          ['Je voudrais changer mon rendez-vous, parce que je travaille mardi.', 'I would like to change my appointment because I work on Tuesday.'],
          ['Le robinet coule depuis hier soir.', 'The tap has been dripping since last night.'],
          ['Est-ce que l’appartement est encore libre ?', 'Is the apartment still available?'],
        ],
      }),
      hear('Bonjour, ici madame Fortin. L’appartement de la rue Cartier est encore libre. Il a deux chambres et il y a un stationnement derrière. Vous pouvez le visiter jeudi à dix-huit heures. Si vous avez un chat, pas de problème, mais je n’accepte pas les chiens.', b('What does she refuse?', 'Qu’est-ce qu’elle refuse ?'), [
        b('Dogs in the apartment', 'Les chiens dans l’appartement'),
        b('Cats in the apartment', 'Les chats dans l’appartement'),
        b('Cars behind the building', 'Les voitures derrière l’immeuble'),
        b('Viewings in the evening', 'Les visites en soirée'),
      ], { voice: 'f2', explain: b('« Pas de problème, mais… »: the refusal comes after « mais ».', '« Pas de problème, mais… » : le refus arrive après « mais ».') }),
      dlg(b('Water under the sink', 'De l’eau sous l’évier'), b('Andrés phones his landlady.', 'Andrés téléphone à sa propriétaire.'), [['Andrés', 'm'], ['Madame Fortin', 'f2']], [
        [0, 'Bonjour, madame Fortin. C’est Andrés, de l’appartement trois.', 'Hello, Mrs Fortin. It’s Andrés, from apartment three.'],
        [1, 'Bonjour, Andrés. Qu’est-ce qui se passe ?', 'Hello, Andrés. What’s going on?'],
        [0, { options: ['Il y a de l’eau sous l’évier de la cuisine depuis ce matin.', 'J’ai lavé la vaisselle dans la cuisine toute la matinée.', 'Je voudrais un verre d’eau de la cuisine, s’il vous plaît.'], explain: b('The problem, the place, since when: a complete level 4 sentence.', 'Le problème, l’endroit, depuis quand : une phrase complète de niveau 4.') }],
        [1, 'Beaucoup d’eau ?', 'A lot of water?'],
        [0, { options: ['Non, un petit peu, mais le plancher est mouillé.', 'Non, je préfère boire du café le matin.', 'Non, elle est un peu froide, mais elle est bonne à boire.'] }],
        [1, 'J’appelle le plombier. Êtes-vous chez vous cet après-midi ?', 'I’ll call the plumber. Will you be at home this afternoon?'],
        [0, { options: ['Je travaille jusqu’à seize heures. Peut-il venir après ?', 'Hier, je suis resté chez moi. Il faisait trop froid pour sortir.', 'Le plombier travaille bien. Je le connais un peu.'], explain: b('Give your limit, then ask your question.', 'Donnez votre limite, puis posez votre question.') }],
        [1, 'Oui, il va passer vers dix-sept heures.', 'Yes, he’ll come by at around five.'],
        [0, 'Parfait. Merci beaucoup !', 'Perfect. Thank you very much!'],
      ]),
      gap(b('Link the sentences.', 'Liez les phrases.'), 'Je suis en retard ___ mon autobus est en panne. Je suis vraiment désolé, ___ j’arrive dans dix minutes. Voulez-vous commencer sans moi ___ m’attendre un peu ?', ['parce que', 'mais', 'ou'], {
        choices: [['parce que', 'mais', 'ou'], ['mais', 'parce que', 'ou'], ['ou', 'mais', 'parce que']],
        tr: 'I’m late because my bus has broken down. I’m really sorry, but I’ll be there in ten minutes. Do you want to start without me or wait for me a little?',
        explain: b('Four small words (et, mais, ou, parce que) are enough to go beyond isolated sentences.', 'Quatre petits mots (et, mais, ou, parce que) suffisent pour dépasser les phrases isolées.'),
      }),
      write(b('Level 4: one paragraph (40 to 60 words)', 'Niveau 4 : un paragraphe (40 à 60 mots)'), b('You can’t come to your French class on Thursday. Write to your teacher: the reason, a question about the homework, and when you will be back.', 'Vous ne pouvez pas venir à votre cours de français jeudi. Écrivez à votre enseignante : la raison, une question sur les devoirs et le jour de votre retour.'), 40, 60, [
        b('A reason with « parce que »', 'Une raison avec « parce que »'),
        b('One clear question', 'Une question claire'),
        b('The day you will be back', 'Le jour de votre retour'),
      ], 'Bonjour Madame Lévesque, je ne peux pas venir au cours jeudi, parce que ma fille est malade et je dois rester à la maison. Est-ce que vous pouvez m’envoyer les devoirs par courriel ? Je vais les faire en fin de semaine. Je serai là mardi prochain. Merci et bonne journée ! Hassan', { phrases: ['Je ne peux pas venir…, parce que…', 'Est-ce que vous pouvez… ?', 'Je serai là…'] }),
      say('Je voudrais changer mon rendez-vous, parce que je travaille mardi.', 'I would like to change my appointment, because I work on Tuesday.'),
    ],
    [
      b('Each skill has its own level: never calculate an average.', 'Chaque compétence a son niveau : ne calculez jamais de moyenne.'),
      b('TCF: 260 for level 4, 300 for levels 5-6, 400 for levels 7-8 in listening and reading.', 'TCF : 260 pour le niveau 4, 300 pour les niveaux 5-6, 400 pour les niveaux 7-8 en compréhension.'),
      b('Level 4: the problem, the place, the reason, in simple sentences.', 'Niveau 4 : le problème, l’endroit, la raison, en phrases simples.'),
    ],
    [['une échelle', b('a scale', 'une suite de niveaux')], ['une compétence', b('a skill', 'ce que l’on sait faire')], ['le stationnement', b('the parking space (Québec)', 'la place pour la voiture')], ['l’évier', b('the kitchen sink', 'on y lave la vaisselle')]],
  ),

  lesson(C, 2, ['level-5-tell-and-explain', 'niveau-5-raconter-et-expliquer'],
    b('Level 5: tell and explain', 'Niveau 5 : raconter et expliquer'),
    b('Move from separate sentences to a connected story, give a reason and understand a procedure.', 'Passer de phrases isolées à un récit suivi, donner une raison et comprendre une procédure.'),
    [b('See what changes between levels 4 and 5', 'Voir ce qui change entre les niveaux 4 et 5'), b('Describe a past event', 'Raconter un événement au passé'), b('Explain a decision on the phone', 'Expliquer une décision au téléphone')],
    13,
    [
      card(b('From 4 to 5: the sentences connect', 'De 4 à 5 : les phrases s’enchaînent'), b('At level 5, you describe an event and give your reasons with **linked** sentences: imparfait, passé composé, « que », time words. In the official scale, using « qui » and « il faut que » when you speak comes at level 6, which the tests count together with level 5.', 'Au niveau 5, vous racontez un événement et vous donnez vos raisons avec des phrases **liées** : imparfait, passé composé, « que », mots de temps. Dans l’échelle officielle, employer « qui » et « il faut que » à l’oral relève du niveau 6, que les tests comptent avec le niveau 5.'), {
        table: {
          head: [b('Level 4', 'Niveau 4'), b('Levels 5-6', 'Niveaux 5-6')],
          rows: [
            ['L’autobus n’est pas venu. J’ai marché.', 'Comme l’autobus ne venait pas, j’ai décidé de marcher.'],
            ['Je cherche un cours. Je suis libre le soir.', 'Je cherche un cours qui commence après dix-huit heures.'],
            ['Vous devez remplir ce papier.', 'Il faut que vous remplissiez ce papier avant de venir.'],
          ],
        },
      }),
      hear('Chaque été, notre rue est fermée aux voitures pendant trois jours. Au début, plusieurs voisins étaient contre, parce qu’ils ne savaient pas où se stationner. Depuis que l’école nous prête sa cour, tout le monde participe. L’an dernier, même monsieur Roy, qui critiquait tout, a apporté sa guitare.', b('Why do the neighbours accept the event now?', 'Pourquoi les voisins acceptent-ils l’événement maintenant ?'), [
        b('They can park somewhere else', 'Ils peuvent se garer ailleurs'),
        b('The street stays open to cars', 'La rue reste ouverte aux voitures'),
        b('The event is now shorter', 'L’événement est devenu plus court'),
        b('They like Mr Roy’s music', 'Ils aiment la musique de monsieur Roy'),
      ], { voice: 'f2', explain: b('« Depuis que l’école nous prête sa cour » solves the problem she has just mentioned.', '« Depuis que l’école nous prête sa cour » règle le problème dont elle vient de parler.') }),
      gap(P.completeText, 'Quand je suis arrivé à Québec, il ___ très froid et je ne ___ personne. Un soir, ma voisine ___ à ma porte avec une soupe. Depuis, nous ___ ensemble tous les dimanches.', ['faisait', 'connaissais', 'a frappé', 'soupons'], {
        choices: [['faisait', 'a fait', 'fera'], ['connaissais', 'ai connu', 'connaîtrai'], ['a frappé', 'frappait', 'frappera'], ['soupons', 'souperons', 'souperions']],
        tr: 'When I arrived in Québec City, it was very cold and I knew nobody. One evening, my neighbour knocked on my door with some soup. Since then, we have had dinner together every Sunday.',
        explain: b('Background: imparfait. Event (« un soir »): passé composé. « Depuis » + a habit that continues: present.', 'Décor : imparfait. Événement (« un soir ») : passé composé. « Depuis » + une habitude qui continue : présent.'),
      }),
      card(b('A story in four steps', 'Un récit en quatre temps'), b('This order works in conversation and in an email.', 'Cet ordre fonctionne dans une conversation et dans un courriel.'), {
        points: [
          b('**1. The background**: Samedi, je devais… Il faisait…', '**1. Le décor** : Samedi, je devais… Il faisait…'),
          b('**2. The problem**: Tout à coup… / Quand je suis arrivé…', '**2. Le problème** : Tout à coup… / Quand je suis arrivé…'),
          b('**3. The reaction**: J’ai donc décidé de…', '**3. La réaction** : J’ai donc décidé de…'),
          b('**4. The end and a comment**: Finalement… C’était…', '**4. La fin et un commentaire** : Finalement… C’était…'),
        ],
      }),
      ord(P.order, 'Comme l’autobus ne venait pas, j’ai décidé de rentrer à pied.', { tr: 'As the bus wasn’t coming, I decided to walk home.' }),
      hear('Pour inscrire votre fils au camp de jour, vous devez d’abord créer un dossier en ligne. Ensuite, il faut que vous ajoutiez une preuve d’adresse. Vous recevrez un courriel de confirmation d’ici deux jours. S’il n’arrive pas, ne refaites pas la demande, parce que cela bloque le dossier. Téléphonez-nous plutôt.', b('What should parents do if no email arrives?', 'Que doivent faire les parents si aucun courriel n’arrive ?'), [
        b('Call the office', 'Appeler le bureau'),
        b('Fill in the form again', 'Remplir de nouveau la demande'),
        b('Send another proof of address', 'Envoyer une autre preuve d’adresse'),
        b('Go to the camp in person', 'Se présenter au camp en personne'),
      ], { voice: 'm', explain: b('« Ne refaites pas… Téléphonez-nous plutôt »: « plutôt » = instead.', '« Ne refaites pas… Téléphonez-nous plutôt » : « plutôt » = à la place.') }),
      dlg(b('Ending a gym membership', 'Mettre fin à un abonnement'), b('Nadia phones the sports centre because she is moving.', 'Nadia téléphone au centre sportif parce qu’elle déménage.'), [['Nadia', 'f'], ['L’employé', 'm2']], [
        [1, 'Centre sportif, bonjour. Comment puis-je vous aider ?', 'Sports centre, hello. How can I help you?'],
        [0, { options: ['Bonjour, je voudrais annuler mon abonnement, parce que je déménage le mois prochain.', 'Bonjour, je déménage. Le centre est grand. J’aime beaucoup nager le mardi.', 'Bonjour, je voudrais un abonnement, parce que le mois prochain, c’est le printemps.'], explain: b('The request and the reason in one sentence.', 'La demande et la raison dans une seule phrase.') }],
        [1, 'C’est dommage. Avez-vous pensé à le suspendre pendant quelques mois ?', 'That’s a pity. Have you thought of suspending it for a few months?'],
        [0, { options: ['J’y ai pensé, mais je m’installe à Rimouski, donc je ne reviendrai pas.', 'J’y ai pensé, mais je pense que Rimouski est une très belle ville.', 'J’y pense souvent, parce que je suis née à Rimouski et que ma mère y habite.'] }],
        [1, 'Je comprends. Il faut que vous nous envoyiez une preuve de votre nouvelle adresse.', 'I understand. You need to send us proof of your new address.'],
        [0, 'Est-ce qu’un bail suffit ? Je n’ai pas encore de facture à mon nom.', 'Is a lease enough? I don’t have a bill in my name yet.'],
        [1, 'Oui, un bail, c’est parfait. Vous serez remboursée dans les trente jours.', 'Yes, a lease is perfect. You will be refunded within thirty days.'],
        [0, { options: ['D’accord. Donc, j’envoie le bail, puis vous me remboursez dans les trente jours.', 'D’accord. Donc, je vous rembourse le bail dans trente jours environ.', 'D’accord. Donc, j’attends trente jours avant de vous envoyer une copie du bail.'], explain: b('Summing up what will happen shows that you have followed everything.', 'Résumer la suite montre que vous avez tout suivi.') }],
      ], true),
      mc(b('Which answer matches levels 5-6?', 'Quelle réponse correspond aux niveaux 5-6 ?'), [
        'Ma sœur y habitait déjà et, comme les loyers étaient bas, nous nous y sommes installés.',
        'J’aime Gatineau. C’est une belle ville. Il y a une rivière. Je suis vraiment très content ici.',
        'Gatineau est au Québec. J’habite à Gatineau. Ma sœur aussi habite à Gatineau.',
        'Oui, j’ai choisi Gatineau. C’est bien. Il y a des parcs. Merci beaucoup, monsieur.',
      ], { fr: '« Pourquoi avez-vous choisi de vivre à Gatineau ? »', explain: b('It answers « pourquoi » with two linked reasons, in the past. The other answers are correct sentences, but they stay side by side.', 'Elle répond à « pourquoi » par deux raisons liées, au passé. Les autres phrases sont correctes, mais elles restent côte à côte.') }),
      write(b('Levels 5-6: an email to a friend (70 to 110 words)', 'Niveaux 5-6 : un courriel à un ami (70 à 110 mots)'), b('Tell a friend about a day that began badly and ended well: the situation, the problem, what you did, how it ended.', 'Racontez à un ami une journée qui a mal commencé et bien fini : la situation, le problème, votre réaction, la fin.'), 70, 110, [
        b('The background in the imparfait', 'Le décor à l’imparfait'),
        b('The events in the passé composé', 'Les événements au passé composé'),
        b('Two linking words (donc, comme, finalement…)', 'Deux mots de liaison (donc, comme, finalement…)'),
        b('A comment at the end', 'Un commentaire à la fin'),
      ], 'Salut Tomás,\n\nSamedi, je devais prendre l’autobus de sept heures pour aller cueillir des pommes avec des collègues. Il pleuvait, mon réveil n’a pas sonné et, quand je suis arrivée à l’arrêt, l’autobus était déjà parti. J’étais découragée ! J’ai donc appelé Émilie, qui habite près de chez moi. Elle a ri, puis elle est venue me chercher avec son frère. Finalement, le soleil est revenu vers midi et nous avons rempli quatre sacs. Il faut que tu viennes avec nous l’an prochain !\n\nÀ bientôt,\nLan', { phrases: ['Samedi, je devais…', 'Comme…, j’ai décidé de…', 'Finalement,…'] }),
      say('Comme mon train était annulé, j’ai décidé de partir le lendemain.', 'As my train was cancelled, I decided to leave the next day.'),
    ],
    [
      b('Levels 5-6 = linked sentences: comme, qui, donc, il faut que.', 'Niveaux 5-6 = des phrases liées : comme, qui, donc, il faut que.'),
      b('Background in the imparfait, events in the passé composé.', 'Le décor à l’imparfait, les événements au passé composé.'),
      b('On the phone, sum up at the end: « Donc, je…, puis vous… »', 'Au téléphone, résumez à la fin : « Donc, je…, puis vous… »'),
    ],
    [['se stationner', b('to park (Québec)', 'se garer')], ['un abonnement', b('a membership, a subscription', 'un contrat pour utiliser un service')], ['un bail', b('a lease', 'le contrat pour louer un logement')], ['souper', b('to have dinner (Québec)', 'manger le repas du soir')], ['découragé', b('discouraged', 'qui n’a plus envie d’essayer')]],
  ),

  lesson(C, 3, ['level-7-nuance-and-opinion', 'niveau-7-nuancer-et-argumenter'],
    b('Level 7: nuance', 'Niveau 7 : nuancer'),
    b('Understand what is only hinted at, imagine what could have happened, and negotiate with precision.', 'Comprendre les sous-entendus, imaginer ce qui aurait pu se passer et négocier avec précision.'),
    [b('Understand what is implied', 'Comprendre l’implicite'), b('Make hypotheses, including about the past', 'Formuler des hypothèses, y compris sur le passé'), b('Concede a point, then hold your position', 'Faire une concession, puis maintenir sa position')],
    13,
    [
      card(b('From 5 to 7: precision and perspective', 'De 5 à 7 : la précision et le recul'), b('At level 7, you deal with general or specific topics on your own. You compare, you suppose, you add nuance. You also catch what people **suggest** without saying it. In the official scale, a hypothesis about the past (« si j’avais réservé… ») comes at level 8, which the tests count together with level 7.', 'Au niveau 7, vous abordez sans aide des sujets généraux ou précis. Vous comparez, vous supposez, vous nuancez. Vous saisissez aussi ce que les gens **suggèrent** sans le dire. Dans l’échelle officielle, l’hypothèse sur le passé (« si j’avais réservé… ») relève du niveau 8, que les tests comptent avec le niveau 7.'), {
        table: {
          head: [b('Levels 5-6', 'Niveaux 5-6'), b('Levels 7-8', 'Niveaux 7-8')],
          rows: [
            ['Le quartier est loin, mais il est calme.', 'Même si le quartier est loin de tout, on y gagne en tranquillité.'],
            ['Je n’ai pas réservé. Il n’y avait plus de place.', 'Si j’avais réservé plus tôt, j’aurais eu une place.'],
            ['Je ne suis pas d’accord avec cette décision.', 'Je comprends l’intention, mais la mesure me paraît prématurée.'],
          ],
        },
      }),
      hear('Voilà trois ans qu’on nous annonce la nouvelle bibliothèque pour le printemps prochain. À la maison, quand les enfants demandent une piscine, je leur réponds maintenant : « Au printemps prochain. » Ils ont très bien compris. Cela dit, la semaine dernière, j’ai vu des grues sur le terrain, alors je commence presque à y croire.', b('What does he suggest?', 'Que laisse-t-il entendre ?'), [
        b('He long doubted the project', 'Il a longtemps douté du projet'),
        b('He is going to build a pool', 'Il va faire construire une piscine'),
        b('He is against the library', 'Il est contre la bibliothèque'),
        b('He is working on the site', 'Il participe aux travaux'),
      ], { voice: 'm2', explain: b('He never says « je n’y croyais pas ». The joke about the pool says it: « au printemps prochain » had come to mean « never ».', 'Il ne dit jamais « je n’y croyais pas ». La blague sur la piscine le dit pour lui : « au printemps prochain » voulait dire « jamais ».') }),
      gap(b('Complete with the right form of the verb.', 'Complétez avec la bonne forme du verbe.'), 'Si nous ___ (réserver) plus tôt, nous ___ (avoir) une meilleure salle hier soir. Je doute que le propriétaire ___ (accepter) de nous rembourser maintenant.', ['avions réservé', 'aurions eu', 'accepte'], {
        tr: 'If we had booked earlier, we would have had a better room last night. I doubt that the owner will agree to refund us now.',
        hint: b('An unreal past, then its result, then a doubt.', 'Un passé irréel, puis son résultat, puis un doute.'),
        explain: b('Si + plus-que-parfait, conditionnel passé. « Douter que » + subjunctive.', 'Si + plus-que-parfait, conditionnel passé. « Douter que » + subjonctif.'),
      }),
      sort(b('Fact or opinion?', 'Un fait ou une opinion ?'), [b('a fact', 'un fait'), b('an opinion', 'une opinion')], [
        ['Le loyer a augmenté de quatre pour cent.', 0],
        ['Le quartier a perdu son âme.', 1],
        ['La pétition a réuni trois cents signatures.', 0],
        ['La Ville aurait dû nous consulter.', 1],
        ['L’autobus passe toutes les vingt minutes.', 0],
        ['Ces heures d’ouverture sont absurdes.', 1],
      ], { explain: b('A fact can be checked. « Aurait dû » is a judgement, even without « je pense que ».', 'Un fait se vérifie. « Aurait dû » est un jugement, même sans « je pense que ».') }),
      card(b('Four tools for a balanced argument', 'Quatre outils pour argumenter avec nuance'), b('Each has its own role: « certes…, mais » concedes a point, « autrement dit » rephrases, « par conséquent » draws a consequence, « il n’en reste pas moins que » holds a position. In a long answer, one is often enough.', 'Chacun a son rôle : « certes…, mais » concède un point, « autrement dit » reformule, « par conséquent » tire une conséquence, « il n’en reste pas moins que » maintient une position. Dans une longue réponse, un seul suffit souvent.'), {
        ex: [
          ['Certes, c’est plus cher, mais c’est plus durable.', 'Admittedly, it is more expensive, but it lasts longer.'],
          ['Autrement dit, personne n’a été prévenu.', 'In other words, nobody was told.'],
          ['Par conséquent, la réunion est reportée.', 'As a result, the meeting is postponed.'],
          ['Il n’en reste pas moins que le délai est court.', 'The fact remains that the deadline is short.'],
        ],
      }),
      hear('Le programme de transport gratuit a attiré plus d’usagers que prévu. Or, la plupart d’entre eux se déplaçaient auparavant à pied ou à vélo. Autrement dit, les autobus sont pleins, mais les stationnements du centre-ville le sont tout autant. Faut-il mettre fin au programme ? Je ne le crois pas : il manque surtout de meilleures liaisons avec la banlieue.', b('What can we conclude?', 'Que peut-on en conclure ?'), [
        b('Drivers still use their cars', 'Les automobilistes prennent encore leur voiture'),
        b('The buses carry too few people', 'Les autobus transportent trop peu de gens'),
        b('The programme will end soon', 'Le programme va bientôt prendre fin'),
        b('The suburbs are already well served', 'La banlieue est déjà bien desservie par les autobus'),
      ], { voice: 'f', explain: b('« Les stationnements le sont tout autant » = the parking lots are just as full. So the cars are still there.', '« Les stationnements le sont tout autant » = ils sont aussi pleins. Les voitures sont donc toujours là.') }),
      dlg(b('A polite but firm complaint', 'Une plainte polie, mais ferme'), b('Inès has asked to see the person in charge of her training course.', 'Inès a demandé à voir le responsable de sa formation.'), [['Inès', 'f'], ['Le responsable', 'm']], [
        [1, 'Vous vouliez me parler de votre formation, je crois ?', 'You wanted to talk to me about your training course, I believe?'],
        [0, { options: ['Oui. On nous avait promis des groupes de douze personnes. Or, nous sommes vingt-six.', 'Oui. Dans la classe, il y a des personnes. C’est beaucoup, vous savez, beaucoup.', 'Oui. Je suis furieuse, et tout le monde ici raconte des mensonges du matin au soir.'], explain: b('The promise, then the fact, linked by « or ». No insult, no vagueness.', 'La promesse, puis le fait, liés par « or ». Ni insulte ni flou.') }],
        [1, 'Je comprends, mais les inscriptions ont dépassé nos prévisions.', 'I understand, but enrolments exceeded our forecasts.'],
        [0, { options: ['Je veux bien le croire. Il n’en reste pas moins que je parle à peine deux minutes par cours.', 'Je ne regarde jamais les prévisions, parce que la météo change tout le temps ici.', 'Ce n’est pas grave, dans ce cas. Je vous remercie et je vous souhaite une très bonne fin de journée.'] }],
        [1, 'Que proposez-vous, concrètement ?', 'What do you suggest, in practical terms?'],
        [0, { options: ['Soit vous ouvrez un deuxième groupe, soit vous remboursez une partie des frais.', 'Je propose une solution concrète, qui serait une bonne solution pour tous.', 'C’est à vous de trouver une idée, puisque c’est vous le responsable de la formation.'], explain: b('« Soit…, soit… » gives the other person a real choice.', '« Soit…, soit… » donne un vrai choix à l’autre personne.') }],
        [1, 'Un deuxième groupe, c’est faisable, à condition que dix personnes s’y inscrivent.', 'A second group is possible, provided that ten people sign up for it.'],
        [0, 'J’en parlerai aux autres ce soir. Pourriez-vous me le confirmer par écrit ?', 'I’ll talk to the others about it this evening. Could you confirm it to me in writing?'],
      ]),
      mc(b('Karine needs level 7 in listening and speaking, and level 5 in reading and writing. Her TCF: listening 415, speaking 9, reading 380, writing 7. What does she still have to improve?', 'Karine a besoin du niveau 7 à l’oral (écouter et parler) et du niveau 5 à l’écrit (lire et écrire). Son TCF : compréhension orale 415, expression orale 9, compréhension écrite 380, expression écrite 7. Que doit-elle encore améliorer ?'), [
        b('Her speaking', 'Son expression orale'),
        b('Her writing', 'Son expression écrite'),
        b('Her listening', 'Sa compréhension orale'),
        b('Her reading', 'Sa compréhension écrite'),
      ], { explain: b('9 out of 20 gives levels 5-6: she needs 10. Reading 380 and writing 7 are already in levels 5-6. One point can be enough to change the result, so work first on the skill that is below the level you need.', '9 sur 20 donne les niveaux 5-6 : il lui faut 10. La compréhension écrite (380) et l’expression écrite (7) sont déjà aux niveaux 5-6. Un point peut suffire à changer le résultat : travaillez d’abord la compétence qui est sous le niveau demandé.') }),
      write(b('Levels 7-8: a reasoned message (140 to 200 words)', 'Niveaux 7-8 : un message argumenté (140 à 200 mots)'), b('Your town wants to close the street in front of the school to cars every morning. Give your opinion on the town’s website: an advantage with an example, a difficulty, and a compromise.', 'Votre municipalité veut fermer la rue de l’école aux voitures chaque matin. Donnez votre avis sur le site de la ville : un avantage avec un exemple, une difficulté et un compromis.'), 140, 200, [
        b('A position that is clear but qualified', 'Une position claire, mais nuancée'),
        b('A hypothesis with « si »', 'Une hypothèse avec « si »'),
        b('The point of view of people who disagree', 'Le point de vue de ceux qui ne sont pas d’accord'),
        b('A realistic proposal', 'Une proposition réaliste'),
      ], 'Madame, Monsieur,\n\nVous proposez de fermer la rue des Pins aux voitures chaque matin. Mes deux enfants vont à l’école à pied, et je suis favorable à cette mesure, même si elle soulève de vraies questions.\n\nL’avantage saute aux yeux. Aujourd’hui, des dizaines de voitures s’arrêtent n’importe où, et mon fils a failli être renversé en novembre. Si la rue avait été fermée, cela ne serait pas arrivé. Par ailleurs, davantage de familles oseraient venir à vélo.\n\nIl faut toutefois penser à ceux qui n’ont pas le choix. Certains parents habitent loin et commencent leur quart à huit heures ; d’autres ont un enfant à mobilité réduite. Je suggère donc d’aménager une zone d’arrêt à deux rues de l’école et d’accorder quelques permis.\n\nEnfin, pourquoi ne pas faire un essai de trois mois avant de décider ? Chacun jugerait alors sur des faits, et non sur des craintes.\n\nCordialement,\nSamira Haddad', {
        phrases: ['Je suis favorable à…, même si…', 'Si… avait été…,…', 'Il faut toutefois penser à…', 'Je suggère donc de…'],
        modelNote: b('One precise memory (« en novembre ») and one real objection: the reader feels that the writer speaks from experience.', 'Un souvenir précis (« en novembre ») et une vraie objection : on sent que l’auteure parle d’expérience.'),
      }),
      say('Je comprends votre position. Il n’en reste pas moins que le problème n’est pas réglé.', 'I understand your position. The fact remains that the problem has not been solved.'),
    ],
    [
      b('Level 7 = suppose, add nuance, understand what is implied.', 'Niveau 7 = supposer, nuancer, comprendre l’implicite.'),
      b('Level 7: « Si j’avais le temps, j’irais. » Level 8: « Si j’avais su, j’aurais attendu. »', 'Niveau 7 : « Si j’avais le temps, j’irais. » Niveau 8 : « Si j’avais su, j’aurais attendu. »'),
      b('Before a new test, train the skill that is below the level you need.', 'Avant un nouveau test, travaillez la compétence qui est sous le niveau demandé.'),
    ],
    [['nuancer', b('to qualify, to add nuance', 'exprimer une idée avec plus de précision')], ['prématuré', b('premature, too early', 'qui arrive trop tôt')], ['une grue', b('a crane', 'une grande machine de chantier')], ['desservi', b('served (by transport)', 'relié par les transports')], ['or', b('and yet, now (in an argument)', 'mot qui introduit un fait contraire à ce que l’on attendait')]],
  ),
];
