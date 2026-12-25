import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French nationality now requires level B2, spoken and written. The TCF IRN measures up to B2, in four short papers: you have only 90 words and three and a half minutes to show that you can weigh up both sides of a question. This course trains you for precision: understanding what a speaker really thinks, reading between the lines, and writing a short, well-built opinion. The format was checked on the France Éducation international website in December 2026.',
    'Pour la nationalité française, il faut désormais le niveau B2, à l’oral et à l’écrit. Le TCF IRN mesure les compétences jusqu’au B2, en quatre épreuves courtes : vous n’avez que 90 mots et trois minutes et demie pour montrer que vous savez peser le pour et le contre. Ce cours vous entraîne à la précision : comprendre ce qu’une personne pense vraiment, lire entre les lignes et rédiger une opinion courte et bien construite. Le format a été vérifié sur le site de France Éducation international en décembre 2026.',
  ),
  outcomes: [
    b('Hear a reservation behind a compliment', 'Entendre une réserve derrière un compliment'),
    b('Tell a fact from an opinion in an article', 'Distinguer un fait d’une opinion dans un article'),
    b('Write a structured opinion in 90 words', 'Écrire un avis structuré en 90 mots'),
    b('Defend a point of view and answer objections without preparation', 'Défendre un point de vue et répondre aux objections sans préparation'),
  ],
};

const C = 'tcf-irn-b2';
export default [
  lesson(C, 1, ['understanding-at-b2', 'comprendre-au-niveau-b2'],
    b('Understanding at B2', 'Comprendre au niveau B2'),
    b('Identify the speaker’s position, even when it is not said directly.', 'Identifier la position d’une personne, même quand elle n’est pas dite directement.'),
    [b('Know the score for B2', 'Connaître le score du B2'), b('Spot concession and reservation', 'Repérer la concession et la réserve'), b('Tell fact from opinion', 'Distinguer le fait de l’opinion')],
    13,
    [
      exam(b('B2 is the top of this test', 'Le B2 est le plafond de ce test'), b('The TCF IRN goes up to **B2**. In listening and reading, B2 is **400 to 499 points**: you must get the difficult questions right, at the **end** of each paper. In writing and speaking, it starts at **10 out of 20**. For nationality you need the **overall level B2**, spoken and written: at least B2 in three papers and at least a high B1 in the fourth.', 'Le TCF IRN va jusqu’au **B2**. En compréhension, le B2 correspond à **400 à 499 points** : il faut réussir les questions difficiles, à la **fin** de chaque épreuve. En expression, il commence à **10 sur 20**. Pour la nationalité, il faut le **niveau global B2**, à l’oral et à l’écrit : au moins B2 dans trois épreuves et au moins le haut du niveau B1 dans la quatrième.')),
      card(b('First yes, then no', 'D’abord oui, ensuite non'), b('A B2 speaker often concedes a point before criticising. The **second half** gives the real opinion.', 'Au niveau B2, on concède souvent un point à l’autre avant de critiquer. C’est la **seconde partie** qui exprime la véritable opinion.'), {
        table: {
          head: [b('The concession', 'La concession'), b('The reservation', 'La réserve')],
          rows: [
            ['Certes, …', '… mais / … néanmoins'],
            ['Sur le papier, …', '… en pratique, …'],
            ['C’est une bonne idée.', 'Encore faut-il que + subjonctif'],
            ['On ne peut que s’en réjouir.', 'Reste que…'],
          ],
        },
      }),
      hear('Le nouveau programme d’aide à la rénovation est une bonne idée sur le papier. Encore faut-il que les propriétaires en entendent parler : la campagne d’information, elle, est presque inexistante.', b('What does the speaker criticise?', 'Que critique cette personne ?'), [
        b('The lack of information about the programme', 'Le manque d’information sur le programme'),
        b('The cost of the programme for the State', 'Le coût du programme pour l’État'),
        b('The poor quality of the work done', 'La mauvaise qualité des travaux réalisés'),
        b('The very idea of helping owners', 'L’idée même d’aider les propriétaires'),
      ], { voice: 'm', explain: b('« Encore faut-il que… » = it can only work if… Here the condition is not met: the information is missing.', '« Encore faut-il que… » = cela ne peut marcher que si… Ici, la condition n’est pas remplie : l’information manque.') }),
      hear('On parle beaucoup de pénurie de main-d’œuvre. Pourtant, des milliers d’immigrés qualifiés occupent des emplois bien en dessous de leurs compétences, faute de reconnaissance de leurs diplômes.', b('What paradox does she point out?', 'Quel paradoxe souligne-t-elle ?'), [
        b('Workers are missing, yet skills are wasted', 'On manque de travailleurs, mais des compétences sont gâchées'),
        b('There are too many graduates for the jobs available', 'Il y a trop de diplômés pour les emplois disponibles'),
        b('Companies train people without hiring them', 'Les entreprises forment des gens sans les embaucher'),
        b('Wages are rising while jobs disappear', 'Les salaires augmentent alors que les emplois disparaissent'),
      ], { voice: 'f', explain: b('« Pourtant » announces the paradox: workers are missing, but qualified people do jobs below their level. « Faute de » (for lack of) gives the cause.', '« Pourtant » annonce le paradoxe : on manque de travailleurs, mais des personnes qualifiées occupent des emplois au-dessous de leur niveau. « Faute de » (= à cause du manque de) en donne la cause.') }),
      hear('En raison d’un pic de pollution aux particules fines demain à Lyon, la préfecture active la circulation différenciée dès six heures du matin. Seules les voitures munies d’une vignette Crit’Air zéro, un ou deux pourront circuler. Pour encourager les usagers, les transports en commun seront à tarif réduit toute la journée.', b('What will the prefecture do tomorrow?', 'Que fera la préfecture demain ?'), [
        b('Ban the most polluting cars', 'Interdire les voitures les plus polluantes'),
        b('Ban all cars for one day', 'Interdire toutes les voitures pendant une journée'),
        b('Make public transport free', 'Rendre les transports en commun gratuits'),
        b('Hand out stickers to drivers', 'Distribuer des vignettes aux conducteurs'),
      ], { voice: 'm2' }),
      doc({ look: 'article', title: b('Column', 'Tribune'), text: 'La gratuité des bus séduit de plus en plus de villes. Dunkerque l’a adoptée en 2018. Ses défenseurs y voient une mesure de justice sociale. Je partage leur ambition, mais je m’interroge sur la méthode : un bus gratuit qui passe toutes les quarante minutes ne remplacera jamais une voiture. Avant de supprimer les tickets, ne faudrait-il pas multiplier les bus ?' },
        b('What is the author’s position?', 'Quelle est la position de l’auteur ?'), [
          b('More buses should come before free tickets', 'Il faut plus de bus avant la gratuité'),
          b('Free buses are unfair', 'La gratuité est injuste'),
          b('Cars should be banned from towns', 'Il faut interdire la voiture en ville'),
          b('Free buses have solved the problem', 'La gratuité a réglé le problème'),
        ], { explain: b('« Je partage… mais je m’interroge » + a question that suggests the answer.', '« Je partage… mais je m’interroge » + une question qui suggère la réponse.') }),
      sort(b('Fact or opinion?', 'Fait ou opinion ?'), [b('fact', 'fait'), b('opinion', 'opinion')], [
        ['Dunkerque a adopté cette mesure en 2018.', 0],
        ['Cette mesure ne remplacera jamais la voiture.', 1],
        ['Le bus passe toutes les quarante minutes.', 0],
        ['Il serait plus sage d’attendre.', 1],
        ['Le budget a augmenté de 4 %.', 0],
        ['Cette réforme arrive bien trop tard.', 1],
      ]),
      pairs(P.match, [['faute de', b('for lack of', 'à cause du manque de')], ['en dépit de', b('in spite of', 'malgré')], ['d’autant plus que', b('all the more so because', 'surtout parce que')], ['reste que', b('the fact remains that', 'il n’empêche que')]]),
    ],
    [
      b('B2 = 400 to 499 in comprehension, from 10 out of 20 in expression.', 'B2 = 400 à 499 en compréhension, à partir de 10 sur 20 en expression.'),
      b('After « certes » or « sur le papier », wait for the real opinion.', 'Après « certes » ou « sur le papier », attendez la véritable opinion.'),
      b('A question can hide a statement.', 'Une question peut cacher une affirmation.'),
    ],
    [['une réserve', b('a reservation, a doubt', 'un doute, une limite')], ['faute de', b('for lack of', 'à cause du manque de')], ['une pénurie', b('a shortage', 'un manque important')], ['s’interroger sur', b('to have questions about', 'se poser des questions sur')]],
  ),

  lesson(C, 2, ['writing-at-b2-in-90-words', 'ecrire-au-niveau-b2-en-90-mots'],
    b('B2 in 90 words', 'Le niveau B2 en 90 mots'),
    b('Show precision, nuance and structure in very short texts.', 'Montrer précision, nuance et structure dans des textes très courts.'),
    [b('Replace vague words', 'Remplacer les mots vagues'), b('Combine sentences', 'Combiner les phrases'), b('Write a nuanced opinion in 90 words', 'Écrire un avis nuancé en 90 mots')],
    13,
    [
      card(b('Short does not mean simple', 'Court ne veut pas dire simple'), b('You have **30 minutes** for three texts: 30 to 60 words, 40 to 90 and 40 to 90. Every sentence must work. Three tools make the difference: a **precise verb**, a **relative clause**, a **nuance**.', 'Vous avez **30 minutes** pour trois textes : 30 à 60 mots, 40 à 90 et 40 à 90. Chaque phrase doit être utile. Trois outils font la différence : un **verbe précis**, une **proposition relative**, une **nuance**.'), {
        table: {
          head: [b('Vague', 'Vague'), b('Precise', 'Précis')],
          rows: [
            ['Il y a beaucoup de problèmes.', 'Les habitants dénoncent le bruit et le manque d’éclairage.'],
            ['C’est une bonne chose.', 'Cette mesure facilite l’accès aux soins.'],
            ['Les gens disent que…', 'Certains parents estiment que…'],
          ],
        },
      }),
      mc(b('Which sentence is the most precise?', 'Quelle phrase est la plus précise ?'), [
        'Cette association accompagne les familles dans leurs démarches.',
        'Cette association fait des choses bien pour les gens.',
        'Cette association est très importante.',
        'Il y a une association et elle aide beaucoup.',
      ], { explain: b('It says what the association does and for whom. « Bien », « importante » and « beaucoup » give no information.', 'Elle dit ce que fait l’association, et pour qui. « Bien », « importante » et « beaucoup » n’apprennent rien.') }),
      ord(b('Combine: « J’habite un quartier. Plusieurs associations y proposent des cours de français. »', 'Combinez : « J’habite un quartier. Plusieurs associations y proposent des cours de français. »'), 'J’habite un quartier où plusieurs associations proposent des cours de français.', { tr: 'I live in a neighbourhood where several associations offer French classes.' }),
      gap(P.completeText, 'Le télétravail présente un avantage évident : il supprime les trajets. ___, il isole certains salariés, notamment ceux ___ vivent seuls. Il me semble ___ préférable de l’alterner avec des journées au bureau.', ['Cependant', 'qui', 'donc'], {
        choices: [['Cependant', 'Donc', 'Parce que'], ['qui', 'que', 'dont'], ['donc', 'pourtant', 'certes']],
        tr: 'Remote work has one obvious advantage: it removes travel time. However, it isolates some employees, especially those who live alone. It therefore seems preferable to me to alternate it with days at the office.',
      }),
      card(b('90 words, four sentences', '90 mots, quatre phrases'), b('A plan that fits the limit. Count about 20 words for each step.', 'Un plan qui respecte la limite. Comptez environ 20 mots par étape.'), {
        points: [
          b('**Position**: Je suis favorable à…, à condition que…', '**Position** : Je suis favorable à…, à condition que…'),
          b('**Argument + example**: En effet, … ; dans ma ville, par exemple, …', '**Argument + exemple** : En effet, … ; dans ma ville, par exemple, …'),
          b('**Concession + answer**: Certes, … ; toutefois, …', '**Concession + réponse** : Certes, … ; toutefois, …'),
          b('**Wider question to finish**: Reste à savoir si…', '**Ouverture** : Reste à savoir si…'),
        ],
      }),
      gap(b('Put the verb in the right form.', 'Mettez le verbe à la bonne forme.'), 'Je suis favorable à cette mesure, à condition qu’elle ___ (être) bien expliquée et que chacun ___ (pouvoir) donner son avis.', ['soit', 'puisse'], { explain: b('« À condition que » takes the subjunctive.', '« À condition que » est suivi du subjonctif.') }),
      write(b('Task 3 (40 to 90 words)', 'Tâche 3 (40 à 90 mots)'), b('This training topic is broader than those of the test (a place, an object, people). « Every citizen should give a few hours a month to a charity or community group. » Do you agree? Give a nuanced opinion.', 'Ce sujet d’entraînement est plus large que ceux du test (un lieu, un objet, des personnes). « Chaque citoyen devrait donner quelques heures par mois à une association. » Êtes-vous d’accord ? Donnez un avis nuancé.'), 40, 90, [
        b('A clear position with a condition or a limit', 'Une position claire avec une condition ou une limite'),
        b('One argument with a concrete example', 'Un argument avec un exemple concret'),
        b('A concession and your answer', 'Une concession et votre réponse'),
        b('90 words at most', '90 mots au maximum'),
      ], 'Je suis favorable à l’engagement associatif, à condition qu’il reste libre. En effet, aider les autres crée des liens que l’école ou le travail ne suffisent pas à tisser : c’est en distribuant des repas que j’ai rencontré mes premiers amis français. Certes, une obligation apporterait plus de bénévoles aux associations. Toutefois, elle risquerait de transformer un geste généreux en corvée, surtout pour ceux qui manquent de temps. Mieux vaudrait donc encourager les employeurs à accorder quelques heures à leurs salariés.', {
        phrases: ['Je suis favorable à…, à condition que…', 'Certes, … Toutefois, …', 'Mieux vaudrait…'],
        modelNote: b('This model has about 80 words: compact, but never rushed.', 'Ce modèle compte environ 80 mots : dense, mais sans précipitation.'),
      }),
      trap(b('Going over the limit', 'Dépasser la limite'), b('A longer text is **not** a better text. If one task is outside the limits, the **whole paper** can be marked « A1 non atteint » (below A1). Practise with a word counter until you know what 90 words look like, by hand and on a screen: the test exists on paper and on computer.', 'Un texte plus long n’est **pas** un meilleur texte. Si une tâche ne respecte pas le nombre de mots, **toute l’épreuve** peut être évaluée « A1 non atteint ». Entraînez-vous avec un compteur de mots, jusqu’à savoir ce que représentent 90 mots, à la main et à l’écran : le test existe sur papier et sur ordinateur.')),
    ],
    [
      b('Precise verb, relative clause, nuance.', 'Verbe précis, proposition relative, nuance.'),
      b('Position, argument and example, concession, wider question to finish.', 'Position, argument et exemple, concession, ouverture.'),
      b('Never go over 90 words.', 'Ne dépassez jamais 90 mots.'),
    ],
    [['estimer que', b('to consider that', 'penser que')], ['à condition que', b('provided that (+ subjunctive)', 'seulement si (+ subjonctif)')], ['une corvée', b('a chore', 'un travail pénible')], ['toutefois', b('however', 'cependant')]],
  ),

  lesson(C, 3, ['speaking-at-b2', 'parler-au-niveau-b2'],
    b('Speaking at B2', 'Parler au niveau B2'),
    b('Speak fluently about yourself, negotiate in a role play and argue without preparation.', 'Parler de soi avec aisance, négocier dans un jeu de rôle et argumenter sans préparation.'),
    [b('Go beyond the facts', 'Aller au-delà des faits'), b('Negotiate politely', 'Négocier avec courtoisie'), b('Build an argument while speaking', 'Construire son argumentation en parlant')],
    13,
    [
      exam(b('Ten minutes, no preparation', 'Dix minutes, sans préparation'), b('Interview (3 min), interaction (3 min 30), point of view (3 min 30). At B2, the examiner expects **spontaneity**: you develop your ideas without help, you correct yourself, you react to what you hear.', 'Entretien (3 min), interaction (3 min 30), point de vue (3 min 30). Au niveau B2, l’examinateur attend de la **spontanéité** : vous développez vos idées sans aide, vous vous corrigez, vous réagissez à ce que vous entendez.')),
      card(b('Task 1: beyond the facts', 'Tâche 1 : au-delà des faits'), b('Everybody gives a job and a town. A B2 candidate says what it **means**.', 'Tout le monde donne un métier et une ville. Un candidat de niveau B2 dit ce que cela **représente**.'), {
        table: {
          head: ['B1', 'B2'],
          rows: [
            ['Je suis chauffeur de bus. J’aime mon travail.', 'Je conduis un bus de nuit. C’est un métier discret, mais j’ai le sentiment d’être utile à la ville.'],
            ['Je suis arrivé en 2017. C’était difficile.', 'Avec le recul, je me rends compte que les deux premières années ont été décisives.'],
          ],
        },
      }),
      say('Avec le recul, je me rends compte que les deux premières années ont été décisives.', 'Looking back, I realise that the first two years were decisive.'),
      dlg(b('Task 2: negotiate', 'Tâche 2 : négocier'), b('You are organising a neighbourhood party. The examiner plays the person in charge of the hall.', 'Vous organisez une fête de quartier. L’examinateur joue la personne responsable de la salle.'), [['Vous', 'f'], ['Le responsable', 'm']], [
        [1, 'La salle est libre le 14, mais elle doit être rendue à 22 heures.', 'The hall is free on the 14th, but it must be given back at 10 p.m.'],
        [0, { options: ['Je comprends. Serait-il envisageable de la garder une heure de plus, si nous nous chargeons du ménage ?', 'Je ne suis pas d’accord. Une fête ne finit pas à 22 heures, vous devez nous laisser la salle jusqu’à minuit.', 'Ah bon ? Tant pis, alors. Nous allons chercher une autre salle, ou peut-être faire la fête chez quelqu’un.'], explain: b('A conditional + something in exchange = a polite negotiation.', 'Un conditionnel + une contrepartie = une négociation polie.') }],
        [1, 'Pourquoi pas, mais les voisins se plaignent souvent du bruit.', 'Why not, but the neighbours often complain about the noise.'],
        [0, { options: ['Et si nous arrêtions la musique à 21 h 30 ? Nous pourrions aussi les inviter.', 'Les voisins se plaignent toujours de tout, vous savez. Ce n’est pas mon problème.', 'Moi non plus, je n’aime pas le bruit. Dans mon immeuble, c’est pareil le samedi.'] }],
        [1, 'Voilà une bonne idée. Et pour la caution ?', 'That’s a good idea. And what about the deposit?'],
        [0, { options: ['Justement, à combien s’élève-t-elle, et sous quel délai est-elle rendue ?', 'Pour la caution, je préfère ne rien payer du tout, c’est plus simple pour moi.', 'La caution était très élevée dans mon ancien appartement, près de la gare.'] }],
      ]),
      pairs(b('Match each phrase with its use.', 'Associez chaque formule à son usage.'), [
        ['Serait-il envisageable de… ?', b('to ask politely', 'demander poliment')],
        ['Et si nous… ?', b('to suggest', 'proposer')],
        ['Si je vous comprends bien, …', b('to check', 'vérifier')],
        ['Dans ce cas, je préférerais…', b('to state a preference', 'exprimer une préférence')],
      ]),
      card(b('Task 3: think out loud', 'Tâche 3 : réfléchir à voix haute'), b('No preparation time? Use your first sentence to gain ten seconds, then announce your plan.', 'Pas de préparation ? Utilisez la première phrase pour gagner dix secondes, puis annoncez votre plan.'), {
        ex: [
          ['C’est une question qui divise. J’y vois un avantage et une limite.', 'This question divides people. I see one advantage and one limitation.'],
          ['Tout dépend de ce qu’on entend par « réussir ».', 'It all depends on what we mean by “succeeding”.'],
          ['Je nuancerais cette idée.', 'I would qualify that idea.'],
        ],
      }),
      gap(P.complete, 'Tout dépend de ce qu’on ___ par « liberté ». Je ___ cette idée : chacun est libre, ___ respecter les autres.', ['entend', 'nuancerais', 'à condition de'], {
        choices: [['entend', 'écoute', 'parle'], ['nuancerais', 'nuance que', 'nuancer'], ['à condition de', 'à condition que', 'malgré']],
      }),
      mc(b('The examiner says: « So you think that everybody can succeed? » Which answer is the strongest?', 'L’examinateur dit : « Donc, pour vous, tout le monde peut réussir ? » Quelle réponse est la plus solide ?'), [
        'Pas exactement : je dis que l’école aide, mais que les chances de départ restent inégales.',
        'Oui, tout le monde peut réussir, il suffit de le vouloir, c’est évident pour moi.',
        'Je n’ai jamais dit cela. Vous m’avez mal compris, il faut écouter jusqu’au bout.',
        'C’est une bonne question, mais je ne sais pas quoi répondre. Passons à la suivante.',
      ], { explain: b('The examiner is simplifying your idea on purpose. Correct politely and make your idea more precise.', 'L’examinateur simplifie volontairement votre idée. Corrigez avec courtoisie et précisez.') }),
      say('Je comprends votre point de vue, mais je nuancerais cette idée.', 'I understand your point of view, but I would qualify that idea.'),
      tip(b('Your next step', 'Et ensuite ?'), b('For naturalisation, your application must also include the certificate showing that you passed the civic exam. If your application is admissible, the prefecture then calls you to an interview. For nationality through marriage, there is no civic exam, but both spouses are called to an interview.', 'Pour la naturalisation, votre dossier doit aussi contenir l’attestation de réussite à l’examen civique. Si votre demande est recevable, la préfecture vous convoque ensuite à un entretien. Pour la nationalité par mariage, il n’y a pas d’examen civique, mais les deux époux sont convoqués à un entretien.')),
    ],
    [
      b('Say what your experience means, not only what happened.', 'Dites ce que votre expérience représente, pas seulement ce qui s’est passé.'),
      b('Conditional + something in exchange = negotiation.', 'Conditionnel + contrepartie = négociation.'),
      b('Announce your plan in your first sentences.', 'Annoncez votre plan dès les premières phrases.'),
    ],
    [['avec le recul', b('looking back, with hindsight', 'en y repensant aujourd’hui')], ['envisageable', b('possible, conceivable', 'possible')], ['une contrepartie', b('something given in exchange', 'ce que l’on donne en échange')], ['nuancer', b('to qualify, to add nuance', 'rendre plus précis, moins absolu')]],
  ),
];
