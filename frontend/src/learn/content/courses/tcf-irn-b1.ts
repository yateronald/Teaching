import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'For a first resident card, the ten-year card, you need level B1. At B1 you no longer look only for a time or a price: you follow a story, understand a reason and defend a simple opinion. This course trains the four papers of the TCF IRN at that level, with recorded documents, model texts and the sentences that take a text from A2 to B1. The format was checked on the France Éducation international website in December 2026.',
    'Pour une première carte de résident, la carte de dix ans, il faut le niveau B1. À ce niveau, on ne cherche plus seulement une heure ou un prix : on suit un récit, on comprend une raison et on défend une opinion simple. Ce cours vous entraîne aux quatre épreuves du TCF IRN à ce niveau, avec des documents enregistrés, des modèles de textes et les phrases qui font passer un texte du niveau A2 au niveau B1. Le format a été vérifié sur le site de France Éducation international en décembre 2026.',
  ),
  outcomes: [
    b('Understand why someone says or does something', 'Comprendre pourquoi une personne dit ou fait quelque chose'),
    b('Tell a past event with the passé composé and the imparfait', 'Raconter un événement au passé composé et à l’imparfait'),
    b('Give an opinion with reasons and an example', 'Donner son avis avec des raisons et un exemple'),
    b('Get information in a role play without preparation', 'Obtenir des informations dans un jeu de rôle, sans préparation'),
  ],
};

const C = 'tcf-irn-b1';
export default [
  lesson(C, 1, ['listening-and-reading-at-b1', 'comprendre-au-niveau-b1'],
    b('Understanding at B1', 'Comprendre au niveau B1'),
    b('Move from isolated details to reasons, changes and opinions.', 'Passer des détails isolés aux raisons, aux changements et aux opinions.'),
    [b('Know the score you are aiming for', 'Connaître le score visé'), b('Hear the word that changes the meaning', 'Entendre le mot qui change le sens'), b('Read a letter from the administration', 'Lire un courrier administratif')],
    13,
    [
      exam(b('The score for B1', 'Le score pour le B1'), b('The TCF IRN is one test for all levels. Listening and reading: 25 questions each, in **20** and **35 minutes**. For the resident card you need the **overall level B1**: at least B1 in three papers and at least a high A2 in the fourth.', 'Le TCF IRN est un seul test pour tous les niveaux. Compréhension orale et écrite : 25 questions chacune, en **20** et **35 minutes**. Pour la carte de résident, il faut le **niveau global B1** : au moins B1 dans trois épreuves et au moins le haut du niveau A2 dans la quatrième.'), {
        table: {
          head: [b('Level', 'Niveau'), b('Listening, reading', 'Compréhension'), b('Writing, speaking (out of 20)', 'Expression (sur 20)')],
          rows: [
            ['A2', b('200 to 299', '200 à 299'), b('2 to 5', '2 à 5')],
            ['**B1**', b('**300 to 399**', '**300 à 399**'), b('**6 to 9**', '**6 à 9**')],
            ['B2', b('400 to 499', '400 à 499'), b('10 to 13', '10 à 13')],
          ],
        },
      }),
      card(b('Small words that change everything', 'Les petits mots qui changent tout'), b('At B1, the answer often comes **after** one of these words.', 'Au niveau B1, la réponse arrive souvent **après** l’un de ces mots.'), {
        ex: [
          ['mais, pourtant, par contre', 'but, however, on the other hand'],
          ['finalement, en fait', 'in the end, actually'],
          ['depuis que', 'since'],
          ['à cause de, grâce à', 'because of, thanks to'],
          ['au lieu de', 'instead of'],
        ],
      }),
      hear('Avant, je travaillais quarante-cinq heures au bureau et je passais dix heures dans les embouteillages. Depuis que je fais deux jours de télétravail, j’ai retrouvé de l’énergie et je dîne enfin avec mes enfants.', b('What has changed for her?', 'Qu’est-ce qui a changé pour elle ?'), [
        b('She has more time with her family', 'Elle passe plus de temps avec sa famille'),
        b('She has found a new job', 'Elle a trouvé un nouvel emploi'),
        b('She works more than before', 'Elle travaille plus qu’avant'),
        b('She has moved near her office', 'Elle a déménagé près de son bureau'),
      ], { voice: 'f', explain: b('« Depuis que… » introduces the new situation.', '« Depuis que… » introduit la nouvelle situation.') }),
      hear('Honnêtement, l’ouverture de la piste cyclable a rendu le quartier beaucoup plus calme. Cela dit, plusieurs commerçants perdent des clients parce qu’il n’y a plus de places pour se garer juste devant leurs vitrines.', b('What is his opinion?', 'Quelle est son opinion ?'), [
        b('There are advantages and disadvantages', 'Il y a des avantages et des inconvénients'),
        b('The cycle path is a complete failure', 'La piste cyclable est un échec complet'),
        b('Shopkeepers are happy', 'Les commerçants sont contents'),
        b('The area has become noisier', 'Le quartier est devenu plus bruyant'),
      ], { voice: 'm', explain: b('« Cela dit » = however. After the good point, it announces a bad one.', '« Cela dit » = pourtant. Après le point positif, cela annonce un point négatif.') }),
      hear('Bonjour, c’est Thomas, le technicien fibre optique. Je suis bien prévu demain après-midi entre quatorze heures et seize heures pour raccorder votre logement. Par contre, mon bon d’intervention n’indique ni votre numéro d’appartement ni le code de l’interphone. Rappelez-moi ce soir à ce numéro pour me les donner.', b('Why must you call him back?', 'Pourquoi devez-vous le rappeler ?'), [
        b('To complete your address', 'Pour compléter votre adresse'),
        b('To change the time of the visit', 'Pour changer l’heure de la visite'),
        b('To cancel his visit tomorrow', 'Pour annuler sa visite de demain'),
        b('To pay for the work in advance', 'Pour payer les travaux à l’avance'),
      ], { voice: 'm2' }),
      doc({ look: 'letter', title: b('Letter from the health insurance office', 'Courrier de l’Assurance maladie'), text: 'Madame, Monsieur,\n\nNous avons bien reçu votre demande de carte Vitale. Cependant, la photo que vous avez envoyée ne peut pas être utilisée, car elle est trop sombre.\n\nNous vous invitons à envoyer une nouvelle photo depuis votre compte en ligne. Votre carte sera fabriquée dès que nous aurons reçu cette photo.\n\nEn attendant, vos droits restent ouverts : vous pouvez présenter votre attestation à la pharmacie.' },
        b('What is the problem?', 'Quel est le problème ?'), [
          b('The photo is not good enough', 'La photo n’est pas de bonne qualité'),
          b('The person is no longer insured', 'La personne n’est plus assurée'),
          b('The request arrived too late', 'La demande est arrivée trop tard'),
          b('The card was lost in the post', 'La carte a été perdue par la poste'),
        ], { explain: b('« Cependant… car… » gives the problem, then the reason.', '« Cependant… car… » donne le problème, puis la raison.') }),
      doc({ look: 'article', title: b('Local newspaper', 'Journal local'), text: 'Un repas pour se connaître\n\nIl y a cinq ans, Fatou ne connaissait aucun de ses voisins. Un dimanche, elle a posé une grande table dans la cour de son immeuble et a invité tout le monde à apporter un plat. Douze personnes sont venues. Aujourd’hui, ils sont plus de soixante et la mairie prête les chaises. « Je voulais seulement parler à quelqu’un », sourit-elle.' },
        b('Why did Fatou organise the first meal?', 'Pourquoi Fatou a-t-elle organisé le premier repas ?'), [
          b('Because she wanted to meet people', 'Parce qu’elle voulait rencontrer des gens'),
          b('Because the town hall asked her to', 'Parce que la mairie le lui a demandé'),
          b('Because she wanted to sell her dishes', 'Parce qu’elle voulait vendre ses plats'),
          b('Because she was leaving the building', 'Parce qu’elle quittait l’immeuble'),
        ], { explain: b('She gives the reason herself, at the end: « Je voulais seulement parler à quelqu’un ».', 'Elle donne elle-même la raison, à la fin : « Je voulais seulement parler à quelqu’un ».') }),
      gap(P.complete, 'Mon train a été annulé à ___ de la neige. ___ à un collègue, je suis quand même arrivé à l’heure.', ['cause', 'Grâce'], { explain: b('à cause de = bad result. grâce à = good result.', 'à cause de = résultat négatif. grâce à = résultat positif.') }),
    ],
    [
      b('B1 = 300 to 399 in listening and reading, 6 to 9 out of 20 in writing and speaking.', 'B1 = 300 à 399 en compréhension, 6 à 9 sur 20 en expression.'),
      b('Listen for mais, cela dit, par contre: the answer often follows.', 'Écoutez mais, cela dit, par contre : la réponse suit souvent.'),
      b('Never leave a question empty.', 'Ne laissez jamais une question sans réponse.'),
    ],
    [['cela dit', b('that said, however', 'pourtant')], ['raccorder', b('to connect (internet, water)', 'relier au réseau')], ['l’interphone', b('the entry phone', 'appareil à l’entrée de l’immeuble')], ['dès que', b('as soon as', 'aussitôt que, juste après le moment où')]],
  ),

  lesson(C, 2, ['writing-at-b1', 'ecrire-au-niveau-b1'],
    b('Writing at B1', 'Écrire au niveau B1'),
    b('Describe, tell and give an opinion with linked sentences.', 'Décrire, raconter et donner son avis avec des phrases liées.'),
    [b('See the difference between A2 and B1', 'Voir la différence entre A2 et B1'), b('Mix passé composé and imparfait', 'Mélanger passé composé et imparfait'), b('Organise an opinion in 90 words', 'Organiser un avis en 90 mots')],
    13,
    [
      card(b('From A2 to B1', 'De A2 à B1'), b('The same idea, at two levels. At B1, sentences are **linked** and you give **reasons**.', 'La même idée, à deux niveaux. Au B1, les phrases sont **liées** et vous donnez des **raisons**.'), {
        table: {
          head: ['A2', 'B1'],
          rows: [
            ['Mon travail est loin. Je suis fatigué.', 'Comme mon travail est loin de chez moi, je rentre souvent fatigué.'],
            ['Il a plu. Nous sommes restés à la maison.', 'Il pleuvait, alors nous sommes restés à la maison.'],
            ['J’aime mon quartier. Il est calme.', 'Ce qui me plaît dans mon quartier, c’est qu’il est calme.'],
          ],
        },
      }),
      ord(P.order, 'Comme il pleuvait, nous sommes restés à la maison.', { tr: 'As it was raining, we stayed at home.' }),
      card(b('Telling a story: two tenses', 'Raconter : deux temps'), b('**Imparfait** for the background: how things were. **Passé composé** for the events: what happened.', '**L’imparfait** pour le décor : comment c’était. **Le passé composé** pour les événements : ce qui s’est passé.'), {
        ex: [
          ['Il faisait froid et j’attendais le bus.', 'It was cold and I was waiting for the bus. (background)'],
          ['Tout à coup, une femme m’a parlé.', 'Suddenly, a woman spoke to me. (event)'],
        ],
      }),
      gap(P.completeText, 'Le premier jour, je ne ___ personne. J’___ un peu peur. À midi, une collègue m’___ à déjeuner avec elle. Nous avons parlé de nos familles et l’après-midi ___ plus facile.', ['connaissais', 'avais', 'a invité', 'a été'], {
        choices: [['connaissais', 'ai connu', 'connais'], ['avais', 'aurai', 'ai'], ['a invité', 'invitait', 'invite'], ['a été', 'est', 'sera']],
        tr: 'On the first day, I knew nobody. I was a little afraid. At noon, a colleague invited me to have lunch with her. We talked about our families and the afternoon was easier.',
      }),
      write(b('Task 2 (40 to 90 words)', 'Tâche 2 (40 à 90 mots)'), b('Tell about your first day at work, at school or in a new town: the situation, what happened, how you felt.', 'Racontez votre premier jour au travail, à l’école ou dans une nouvelle ville : la situation, ce qui s’est passé, vos impressions.'), 40, 90, [
        b('The background in the imparfait', 'Le décor à l’imparfait'),
        b('Three events in the passé composé', 'Trois événements au passé composé'),
        b('A feeling and a reason', 'Une impression et une raison'),
      ], 'Quand je suis arrivée à Rennes, il pleuvait et je ne connaissais personne. Le premier matin, j’ai pris le mauvais bus et je suis arrivée en retard à mon cours. J’étais vraiment gênée ! Heureusement, la professeure m’a souri et un étudiant m’a prêté son plan. Après le cours, nous avons bu un café ensemble. Ce soir-là, j’étais fatiguée mais rassurée, parce que j’avais déjà un ami.', { phrases: ['Quand je suis arrivé(e)…', 'Heureusement,…', 'Ce soir-là,…'] }),
      card(b('An opinion in four moves', 'Un avis en quatre temps'), b('This plan works for almost every topic in task 3.', 'Ce plan fonctionne pour presque tous les sujets de la tâche 3.'), {
        points: [
          b('**1. My opinion**: À mon avis, … / Je suis plutôt d’accord avec…', '**1. Mon avis** : À mon avis, … / Je suis plutôt d’accord avec…'),
          b('**2. A reason and an example**: D’abord, … Par exemple, …', '**2. Une raison et un exemple** : D’abord, … Par exemple, …'),
          b('**3. The other side**: C’est vrai que… mais…', '**3. L’autre point de vue** : C’est vrai que… mais…'),
          b('**4. The end**: C’est pourquoi…', '**4. La fin** : C’est pourquoi…'),
        ],
      }),
      sort(b('Which part of the plan is it?', 'À quelle partie du plan correspond chaque phrase ?'), [b('my opinion', 'mon avis'), b('a reason or example', 'raison ou exemple'), b('the other side', 'l’autre point de vue'), b('the end', 'la fin')], [
        ['À mon avis, le sport devrait être gratuit.', 0],
        ['Par exemple, mes enfants vont au judo le mercredi.', 1],
        ['C’est vrai que cela coûte cher à la ville, mais…', 2],
        ['C’est pourquoi je soutiens cette idée.', 3],
        ['D’abord, cela aide les jeunes à se faire des amis.', 1],
      ]),
      write(b('Task 3 (40 to 90 words)', 'Tâche 3 (40 à 90 mots)'), b('« Children should not have a mobile phone before they are 12. » Do you agree? Give your opinion with reasons and an example.', '« Les enfants ne devraient pas avoir de téléphone portable avant 12 ans. » Êtes-vous d’accord ? Donnez votre avis avec des raisons et un exemple.'), 40, 90, [
        b('A clear opinion in the first sentence', 'Un avis clair dès la première phrase'),
        b('A reason with an example', 'Une raison avec un exemple'),
        b('The other side: C’est vrai que… mais…', 'L’autre point de vue : C’est vrai que… mais…'),
        b('A short conclusion', 'Une conclusion courte'),
      ], 'À mon avis, avoir un téléphone avant 12 ans n’est pas une bonne idée. D’abord, les enfants dorment moins bien quand ils regardent un écran le soir. Par exemple, mon neveu jouait sur son téléphone dans son lit et il était toujours fatigué à l’école. C’est vrai qu’un téléphone rassure les parents, mais un appareil simple, sans Internet, suffit pour appeler. C’est pourquoi je préfère attendre 12 ans pour un téléphone avec Internet.', { phrases: ['À mon avis,…', 'C’est vrai que… mais…', 'C’est pourquoi…'] }),
    ],
    [
      b('B1 = linked sentences and reasons.', 'B1 = des phrases liées et des raisons.'),
      b('Imparfait for the background, passé composé for the events.', 'L’imparfait pour le décor, le passé composé pour les événements.'),
      b('Opinion, reason and example, other side, conclusion.', 'Avis, raison et exemple, autre point de vue, conclusion.'),
    ],
    [['comme', b('as, since (reason at the start)', 'parce que, au début de la phrase')], ['gêné', b('embarrassed', 'mal à l’aise')], ['rassurer', b('to reassure', 'enlever la peur')], ['suffire', b('to be enough', 'être suffisant')]],
  ),

  lesson(C, 3, ['speaking-at-b1', 'parler-au-niveau-b1'],
    b('Speaking at B1', 'Parler au niveau B1'),
    b('Develop your answers, lead a role play and defend a point of view.', 'Développer ses réponses, mener un jeu de rôle et défendre un point de vue.'),
    [b('Develop an answer about your life', 'Développer une réponse sur sa vie'), b('Ask useful questions in a role play', 'Poser des questions utiles dans un jeu de rôle'), b('React to an objection', 'Réagir à une objection')],
    13,
    [
      exam(b('What the examiner listens for', 'Ce que l’examinateur écoute'), b('Three tasks, about **10 minutes**, no preparation. At B1 the examiner checks that you can develop your answer **without help**: several linked sentences, past and future, reasons. Small mistakes are normal.', 'Trois tâches, environ **10 minutes**, sans préparation. Au niveau B1, l’examinateur vérifie que vous pouvez développer votre réponse **sans aide** : plusieurs phrases liées, le passé, le futur, des raisons. Les petites erreurs sont normales.')),
      dlg(b('Task 1: develop your answers', 'Tâche 1 : développer ses réponses'), b('The guided interview.', 'L’entretien dirigé.'), [['Vous', 'f'], ['L’examinateur', 'm']], [
        [1, 'Pourquoi avez-vous choisi de vivre dans cette ville ?', 'Why did you choose to live in this town?'],
        [0, { options: ['Mon mari avait trouvé un travail ici, et puis la ville m’a plu tout de suite.', 'J’habite dans cette ville depuis trois ans, dans un petit appartement au centre.', 'Je choisirai peut-être une autre ville l’année prochaine, plus près de la mer.'], explain: b('« Pourquoi » asks for a reason. A reason + a second idea = a B1 answer.', '« Pourquoi » demande une raison. Une raison + une deuxième idée = une réponse B1.') }],
        [1, 'Racontez-moi un bon souvenir depuis votre arrivée.', 'Tell me about a good memory since you arrived.'],
        [0, { options: ['Un jour, ma voisine m’a invitée à la fête de l’immeuble. C’était très gai !', 'J’aime beaucoup les souvenirs, et j’en achète toujours quand je suis en voyage.', 'Mon arrivée est prévue lundi matin à la gare, avec deux valises et un sac.'] }],
        [1, 'Et quels sont vos projets ?', 'And what are your plans?'],
        [0, { options: ['J’aimerais suivre une formation d’aide-soignante l’année prochaine.', 'L’année dernière, j’ai suivi une formation d’aide-soignante à Rennes.', 'Mes enfants sont à l’école, et ils travaillent bien en ce moment.'] }],
      ]),
      say('J’aimerais suivre une formation l’année prochaine, parce que je voudrais changer de métier.', 'I would like to take a course next year, because I would like to change jobs.'),
      card(b('Task 2: lead the conversation', 'Tâche 2 : mener la conversation'), b('You receive a situation, for example: « Vous voulez inscrire votre enfant dans un club de sport. Je suis le responsable. Posez-moi des questions. » Think of asking **who, what, when, where, how much, what to bring and what happens if there is a problem**.', 'Vous recevez une situation, par exemple : « Vous voulez inscrire votre enfant dans un club de sport. Je suis le responsable. Posez-moi des questions. » Pensez à demander **qui, quoi, quand, où, combien, ce qu’il faut apporter et ce qui se passe en cas de problème**.')),
      pairs(b('Match each question with what you want to know.', 'Associez chaque question à ce que vous voulez savoir.'), [
        ['À partir de quel âge peut-on s’inscrire ?', b('the age', 'l’âge')],
        ['Est-ce qu’on peut payer en plusieurs fois ?', b('the payment', 'le paiement')],
        ['Que se passe-t-il s’il est malade ?', b('a problem', 'un problème')],
        ['Est-ce qu’il peut essayer un cours avant ?', b('a trial', 'un essai')],
      ]),
      mc(P.best, [
        'D’accord. Et si le cours ne lui plaît pas, est-ce que je suis remboursé ?',
        'D’accord, merci. Je vais réfléchir et je vous dis au revoir.',
        'Mon enfant s’appelle Adam et il a déjà sept ans.',
        'Pourquoi est-ce que vous travaillez dans ce club ?',
      ], { fr: 'Le jeu de rôle n’est pas terminé. Le responsable dit : « L’inscription coûte 120 euros pour l’année. » Quelle est la meilleure suite ?', explain: b('React (« d’accord »), then ask a question linked to what you have just heard.', 'Réagissez (« d’accord »), puis posez une question liée à ce que vous venez d’entendre.') }),
      card(b('Task 3: defend your point of view', 'Tâche 3 : défendre son point de vue'), b('The examiner can interrupt you with a question, for example to ask you to explain an argument. That is part of the task, not a bad sign. These phrases help you defend your position.', 'L’examinateur peut vous interrompre par une question, par exemple pour vous faire préciser un argument. Cela fait partie de la tâche, ce n’est pas mauvais signe. Ces formules vous aident à défendre votre position.'), {
        ex: [
          ['Je comprends, mais à mon avis…', 'I understand, but in my opinion…'],
          ['Ça dépend. Dans mon pays, par exemple…', 'It depends. In my country, for example…'],
          ['Vous avez raison sur ce point, pourtant…', 'You are right on this point, and yet…'],
        ],
      }),
      dlg(b('« Should people work on Sundays? »', '« Faut-il travailler le dimanche ? »'), undefined, [['Vous', 'm2'], ['L’examinatrice', 'f']], [
        [1, 'Que pensez-vous de l’ouverture des magasins le dimanche ?', 'What do you think of shops opening on Sundays?'],
        [0, 'Je suis plutôt contre. Le dimanche, c’est le seul jour où toute la famille est ensemble.', 'I am rather against it. Sunday is the only day when the whole family is together.'],
        [1, 'Mais certaines personnes n’ont pas le temps de faire leurs courses en semaine.', 'But some people don’t have time to shop during the week.'],
        [0, { options: ['C’est vrai, mais les magasins pourraient fermer plus tard le soir.', 'Non, vous avez tort, et je ne vais pas changer d’avis sur ce sujet.', 'Moi, je fais mes courses le mercredi soir avec ma femme et mon fils.'], explain: b('Accept the point, then answer it with an idea.', 'Acceptez l’argument, puis répondez avec une idée.') }],
      ]),
      trap(b('Learning a speech by heart', 'Le texte appris par cœur'), b('If you seem to recite, the examiner can interrupt you with questions. A recited text can bring the whole speaking paper down to « A1 non atteint » (below A1) and be treated as fraud. Learn **openings** (« À mon avis… », « Ce qui me plaît, c’est… ») and ideas, never a full text.', 'Si vous semblez réciter, l’examinateur peut vous interrompre par des questions. Un texte récité peut faire évaluer toute l’épreuve orale « A1 non atteint » et être considéré comme une fraude. Apprenez des **débuts de phrase** (« À mon avis… », « Ce qui me plaît, c’est… ») et des idées, jamais un texte entier.')),
    ],
    [
      b('Give a reason, then a second idea.', 'Donnez une raison, puis une deuxième idée.'),
      b('In the role play, react before you ask.', 'Dans le jeu de rôle, réagissez avant de poser une question.'),
      b('A question or an objection is not a bad sign: accept it, then answer.', 'Une question ou une objection n’est pas mauvais signe : acceptez-la, puis répondez.'),
    ],
    [['s’inscrire', b('to register', 'donner son nom pour participer')], ['être remboursé', b('to get one’s money back', 'récupérer l’argent que l’on a payé')], ['une formation', b('a training course', 'cours pour apprendre un métier')], ['plutôt contre', b('rather against', 'pas vraiment d’accord')]],
  ),
];
