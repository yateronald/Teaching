import type { CourseAbout } from '../../types';
import { b, card, conj, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'For public servants who already work at level B and need level C in the Oral Language Assessment of the Second Language Evaluation (SLE). Level C is not level B with rare words: you give detailed explanations on complex subjects, sum up a discussion, defend an opinion and answer hypothetical questions. The three lessons help you practise nuance, the conditional and tactful persuasion, in everyday office situations. The format and the levels were checked on canada.ca (Public Service Commission, Treasury Board) in December 2026. Check them again before your test.',
    'Pour les fonctionnaires de niveau B qui visent le niveau C à l’Évaluation linguistique à l’oral, la partie orale de l’Évaluation de langue seconde (ELS). Le C n’est pas un B avec des mots rares : il faut expliquer en détail un sujet complexe, résumer une discussion, défendre une opinion et répondre à des questions hypothétiques. Vous travaillez la nuance, le conditionnel et l’art de convaincre avec tact, dans des situations de bureau. Le format et les niveaux ont été vérifiés sur canada.ca (Commission de la fonction publique, Conseil du Trésor) en décembre 2026. Vérifiez-les de nouveau avant votre test.',
  ),
  outcomes: [
    b('Turn a factual answer into a nuanced one', 'Transformer une réponse factuelle en réponse nuancée'),
    b('Sum up a discussion and the positions of each side', 'Résumer une discussion et la position de chacun'),
    b('Answer hypothetical questions, in the present and in the past', 'Répondre à des questions hypothétiques, au présent et au passé'),
    b('Persuade on a sensitive subject without hurting anyone', 'Convaincre sur un sujet délicat sans blesser personne'),
  ],
};

const C = 'sle-oral-c';
export default [
  lesson(C, 1, ['from-facts-to-nuance', 'des-faits-a-la-nuance'],
    b('From facts to nuance', 'Des faits à la nuance'),
    b('See what separates B from C, qualify a judgement and sum up a meeting.', 'Voir ce qui sépare B et C, nuancer un jugement et résumer une réunion.'),
    [b('Know what level C adds', 'Savoir ce que le niveau C ajoute'), b('Qualify a statement', 'Nuancer une affirmation'), b('Report who defended what', 'Rapporter qui a défendu quoi')],
    13,
    [
      exam(b('What separates C from B', 'Ce qui sépare C de B'), b('The format is the same for everyone: **20 to 40 minutes**, instructions included, on Microsoft Teams. Your level is the one that you **sustain** over the whole conversation: one brilliant sentence is not enough, and one mistake is not serious. You cannot register by yourself: a federal department or agency invites you.', 'Le format est le même pour tous : **20 à 40 minutes**, consignes comprises, sur Microsoft Teams. Votre niveau est celui que vous **maintenez** pendant toute la conversation : une phrase brillante ne suffit pas, et une erreur n’est pas grave. On ne s’inscrit pas soi-même : c’est un ministère ou un organisme fédéral qui vous invite.'), {
        table: {
          head: ['', b('Level B', 'Niveau B'), b('Level C', 'Niveau C')],
          rows: [
            [b('Subjects', 'Sujets'), b('concrete, familiar', 'concrets, connus'), b('complex, abstract or sensitive', 'complexes, abstraits ou délicats')],
            [b('Explanations', 'Explications'), b('facts and main points', 'des faits, l’essentiel'), b('detailed, with links between ideas', 'détaillées, avec des liens entre les idées')],
            [b('Opinion', 'Opinion'), b('compare options', 'comparer des options'), b('give an opinion and support it', 'donner une opinion et la soutenir')],
            [b('Hypotheses', 'Hypothèses'), b('not expected', 'non exigées'), b('expected', 'attendues')],
          ],
        },
      }),
      card(b('One question, two answers', 'Une question, deux réponses'), b('« Comment se passe le travail hybride dans votre équipe ? » The level C answer has no rare word. It has **a general judgement, a condition, a contrast**, and it names **the real issue**.', '« Comment se passe le travail hybride dans votre équipe ? » La réponse de niveau C ne contient aucun mot rare. Elle contient **un jugement d’ensemble, une condition, un contraste**, et elle nomme **le véritable enjeu**.'), {
        table: {
          head: [b('Level B', 'Niveau B'), b('Level C', 'Niveau C')],
          rows: [
            ['Ça va bien. Nous venons au bureau plusieurs jours par semaine. J’aime travailler à la maison, parce que c’est calme.', 'Dans l’ensemble, ça fonctionne, même si tout dépend des tâches. Pour rédiger, la maison est idéale ; pour former les nouveaux, en revanche, rien ne remplace la présence. La question est de savoir qui doit être là, et quand.'],
          ],
        },
      }),
      mc(b('Which answer is the closest to level C?', 'Quelle réponse est la plus proche du niveau C ?'), [
        'Elle a réduit les délais, mais au prix d’une charge plus lourde pour les régions.',
        'Oui, c’est une réussite, parce que les délais sont plus courts et que c’est bien.',
        'Je pense que oui : tout le monde est content, et les citoyens sont contents aussi.',
        'La procédure compte quatre étapes, et chaque étape a un formulaire à remplir.',
      ], { fr: '« La nouvelle procédure est-elle une réussite ? »', explain: b('A result weighed against its cost: that is a nuanced judgement. The other answers approve or describe, but do not weigh anything.', 'Un résultat mis en balance avec son coût : voilà un jugement nuancé. Les autres réponses approuvent ou décrivent, mais ne pèsent rien.') }),
      card(b('Say « yes, but » with finesse', 'Dire « oui, mais » avec finesse'), b('These structures let you agree and limit your agreement in one breath.', 'Ces structures permettent d’approuver et de limiter son approbation dans le même souffle.'), {
        ex: [
          ['Certes, les délais sont plus courts ; encore faut-il que la qualité suive.', 'Admittedly, the waiting times are shorter; but quality still has to keep up.'],
          ['C’est vrai dans la mesure où l’équipe est au complet.', 'That is true insofar as the team is fully staffed.'],
          ['Le projet avance. La question du budget n’est pas réglée pour autant.', 'The project is moving forward. That does not mean the budget question is settled.'],
          ['Quitte à perdre une semaine, mieux vaut consulter les régions.', 'Even if it means losing a week, it is better to consult the regions.'],
        ],
      }),
      gap(P.completeText, '___, le nouveau système est plus rapide ; ___ faut-il que tout le monde y ait accès. Il fonctionne bien dans la ___ où la connexion est stable. Dans les régions éloignées, les plaintes n’ont pas disparu pour ___.', ['Certes', 'encore', 'mesure', 'autant'], {
        choices: [['Certes', 'Malgré', 'Bien que'], ['encore', 'jamais', 'plutôt'], ['mesure', 'limite', 'manière'], ['autant', 'tant', 'plus']],
        tr: 'Admittedly, the new system is faster; but everyone still has to have access to it. It works well insofar as the connection is stable. In remote regions, complaints have not disappeared for all that.',
        explain: b('« Encore faut-il que » is followed by the subjunctive: que tout le monde y **ait** accès.', '« Encore faut-il que » est suivi du subjonctif : que tout le monde y **ait** accès.'),
      }),
      hear('Au comité, tout le monde est d’accord sur l’objectif : des services plus rapides. Là où ça bloque, c’est sur la méthode. Les régions craignent qu’un guichet unique les prive de leur contact avec les citoyens, tandis que le bureau central y voit surtout des économies. Personne ne le dit ouvertement, mais c’est une question de confiance.', b('According to her, what is at the heart of the disagreement?', 'D’après elle, qu’y a-t-il au cœur du désaccord ?'), [
        b('A lack of trust between the two sides', 'Un manque de confiance entre les deux parties'),
        b('An objective that nobody really shares', 'Un objectif que personne ne partage vraiment'),
        b('The high cost of the single service counter', 'Le coût trop élevé du guichet unique'),
        b('The complaints received from citizens', 'Les plaintes reçues des citoyens'),
      ], { voice: 'f', explain: b('« Personne ne le dit ouvertement, mais… » introduces the speaker’s own reading of the situation. At level C, this is what you must catch.', '« Personne ne le dit ouvertement, mais… » introduit l’interprétation de la personne qui parle. Au niveau C, c’est cela qu’il faut saisir.') }),
      card(b('Sum up a discussion', 'Résumer une discussion'), b('Do not tell who spoke first. Say **what was at stake, who defended what, how it ended**. The verb carries the attitude.', 'Ne dites pas qui a parlé en premier. Dites **quel était l’enjeu, qui a défendu quoi, comment cela s’est conclu**. C’est le verbe qui porte l’attitude.'), {
        ex: [
          ['La directrice a fait valoir que les délais étaient intenables.', 'The director argued that the deadlines were impossible to meet.'],
          ['Les bureaux régionaux craignaient qu’on ne les consulte pas.', 'The regional offices feared that they would not be consulted.'],
          ['Un collègue a nuancé ce point en rappelant les résultats de l’an dernier.', 'A colleague qualified this point by recalling last year’s results.'],
          ['Au bout du compte, le comité s’est entendu sur un essai de trois mois.', 'In the end, the committee agreed on a three-month trial.'],
        ],
      }),
      sort(b('What does the speaker do?', 'Que fait la personne qui parle ?'), [b('defends an idea', 'elle défend une idée'), b('expresses a doubt', 'elle exprime une réserve'), b('reaches an agreement', 'elle trouve un accord')], [
        ['faire valoir que', 0],
        ['plaider pour', 0],
        ['craindre que', 1],
        ['émettre des réserves', 1],
        ['s’entendre sur', 2],
        ['parvenir à un compromis', 2],
      ]),
      ord(P.order, 'Les régions craignent que leur expertise ne soit pas prise en compte.', { tr: 'The regions fear that their expertise will not be taken into account.', explain: b('Craindre que + subjunctive.', 'Craindre que + subjonctif.') }),
      dlg(b('« Sum up a discussion for me »', '« Résumez-moi une discussion »'), b('The assessor wants the outline of the debate, not the minutes.', 'On vous demande les grandes lignes du débat, pas le procès-verbal.'), [['Vous', 'f'], ['L’évaluateur', 'm2']], [
        [1, 'Pouvez-vous me résumer une discussion récente à laquelle vous avez participé ?', 'Can you sum up a recent discussion that you took part in?'],
        [0, { options: ['Bien sûr. Il s’agissait de décider si nous devions centraliser les achats, et les avis étaient partagés.', 'Bien sûr. Nadia a parlé, puis Paul a répondu, puis Nadia a parlé encore, et il y a eu une pause.', 'Bien sûr. La discussion était très intéressante, elle a duré deux heures et tout le monde a bien participé.'], explain: b('The issue first, then the state of opinions.', 'L’enjeu d’abord, puis l’état des opinions.') }],
        [1, 'Quels étaient les arguments de part et d’autre ?', 'What were the arguments on both sides?'],
        [0, { options: ['Les uns mettaient de l’avant les économies ; les autres redoutaient de perdre en souplesse.', 'Les uns étaient pour, parce qu’ils étaient favorables ; les autres étaient contre.', 'Il y avait de bons et de mauvais arguments des deux côtés, comme toujours dans ce genre de réunion.'] }],
        [1, 'Et vous, de quel côté penchiez-vous ?', 'And you, which side were you leaning towards?'],
        [0, { options: ['Plutôt du côté des seconds, tout en reconnaissant que la situation actuelle nous coûte cher.', 'Je n’ai rien dit ce jour-là, parce que je prends rarement la parole dans les réunions.', 'Des deux côtés, parce que tout le monde avait raison et que chacun a pu donner son avis.'], explain: b('« Tout en reconnaissant que… »: a position and its limit in one sentence.', '« Tout en reconnaissant que… » : une position et sa limite dans la même phrase.') }],
        [1, 'Comment la discussion s’est-elle conclue ?', 'How did the discussion end?'],
        [0, 'Nous avons retenu une solution intermédiaire : centraliser les gros achats et laisser le reste aux équipes.', 'We chose an intermediate solution: centralize the large purchases and leave the rest to the teams.'],
      ]),
      say('Il ne s’agit pas tant de surveiller les équipes que de les accompagner.', 'It is not so much a matter of monitoring the teams as of supporting them.'),
    ],
    [
      b('Level C = a judgement, a condition, a contrast.', 'Niveau C = un jugement, une condition, un contraste.'),
      b('To sum up: the issue, the positions, the outcome.', 'Pour résumer : l’enjeu, les positions, l’issue.'),
      b('Precise verbs do more than rare adjectives.', 'Des verbes précis valent mieux que des adjectifs rares.'),
    ],
    [['un enjeu', b('what is at stake', 'ce que l’on peut gagner ou perdre')], ['faire valoir', b('to argue, to put forward', 'présenter comme argument')], ['pour autant', b('for all that', 'malgré cela, dans une phrase négative')], ['quitte à', b('even if it means', 'en acceptant le risque de')], ['redouter', b('to dread, to fear', 'craindre fortement')]],
  ),

  lesson(C, 2, ['answer-hypothetical-questions', 'repondre-aux-questions-hypothetiques'],
    b('Answer hypothetical questions', 'Répondre aux questions hypothétiques'),
    b('Answer « Que feriez-vous si… ? » with accurate grammar and a clear line of thought.', 'Répondre à « Que feriez-vous si… ? » avec une grammaire sûre et un raisonnement clair.'),
    [b('Master the sentences with si', 'Maîtriser les phrases avec si'), b('Express a hypothesis without si', 'Formuler une hypothèse sans si'), b('Structure an improvised answer', 'Structurer une réponse improvisée')],
    13,
    [
      card(b('Three times, three patterns', 'Trois moments, trois modèles'), b('In a hypothesis, the verb after **si** is never in the conditional. The conditional belongs to **the other half** of the sentence.', 'Dans une hypothèse, le verbe qui suit **si** n’est jamais au conditionnel. Le conditionnel est dans **l’autre moitié** de la phrase.'), {
        ex: [
          ['Si j’avais le choix, je consulterais d’abord les employés.', b('If I had the choice, I would consult the employees first. (now, imagined)', 'aujourd’hui, situation imaginée')],
          ['Si nous avions été avertis, nous aurions reporté la rencontre.', b('If we had been warned, we would have postponed the meeting. (past, too late)', 'dans le passé, trop tard')],
          ['Si nous avions investi plus tôt, nous serions prêts aujourd’hui.', b('If we had invested earlier, we would be ready today. (past cause, present result)', 'cause passée, résultat présent')],
        ],
      }),
      mc(b('Which sentence is correct?', 'Quelle phrase est correcte ?'), [
        'Si j’avais su, j’aurais demandé un délai.',
        'Si j’aurais su, j’aurais demandé un délai.',
        'Si j’avais su, j’avais demandé un délai.',
        'Si je saurais, je demanderais un délai.',
      ], { explain: b('Si + plus-que-parfait (avais su), then the past conditional (aurais demandé). « Si j’aurais » is a very common mistake, even among native speakers.', 'Si + plus-que-parfait (avais su), puis le conditionnel passé (aurais demandé). « Si j’aurais » est une faute très répandue, même chez les francophones.') }),
      conj('réagir', b('past conditional', 'conditionnel passé'), [['j’', 'aurais réagi'], ['tu', 'aurais réagi'], ['il', 'aurait réagi'], ['nous', 'aurions réagi'], ['vous', 'auriez réagi'], ['elles', 'auraient réagi']], { given: [0], explain: b('Avoir in the conditional + past participle.', 'Avoir au conditionnel + participe passé.') }),
      gap(b('Complete with the right form of the conditional.', 'Complétez avec la bonne forme du conditionnel.'), 'Si je dirigeais cette unité, je ___ (commencer) par écouter les employés. Et si ce conflit avait éclaté pendant mon mandat, j’___ (rencontrer) chaque personne séparément.', ['commencerais', 'aurais rencontré'], {
        tr: 'If I were running this unit, I would start by listening to the employees. And if this conflict had broken out during my term, I would have met each person separately.',
        explain: b('Dirigeais (imparfait) calls for the present conditional. Avait éclaté (plus-que-parfait) calls for the past conditional.', 'Dirigeais (imparfait) appelle le conditionnel présent. Avait éclaté (plus-que-parfait) appelle le conditionnel passé.'),
      }),
      card(b('Hypotheses without si', 'Des hypothèses sans si'), b('Five « si » in one answer sound heavy. Vary how you begin.', 'Cinq « si » dans une réponse, c’est lourd. Variez les débuts de phrase.'), {
        ex: [
          ['À supposer que le budget soit réduit, que garderions-nous ?', 'Assuming that the budget were cut, what would we keep?'],
          ['En cas de refus, nous reviendrions au plan de départ.', 'In case of refusal, we would go back to the original plan.'],
          ['Faute de temps, je limiterais la consultation aux chefs d’équipe.', 'For lack of time, I would limit the consultation to team leaders.'],
          ['Quand bien même la mesure serait populaire, elle resterait coûteuse.', 'Even if the measure were popular, it would still be costly.'],
        ],
      }),
      pairs(b('Match each French expression with its meaning.', 'Associez chaque expression à son sens.'), [
        ['faute de temps', b('for lack of time', 'parce que les délais sont trop courts')],
        ['quitte à attendre', b('even if it means waiting', 'même si cela doit prendre plus longtemps')],
        ['à supposer que ce soit vrai', b('assuming that it is true', 'en admettant que l’information soit exacte')],
        ['le cas échéant', b('if need be', 'si la situation se présente')],
        ['à moins d’un miracle', b('barring a miracle', 'sauf événement extraordinaire')],
      ]),
      card(b('An improvised answer in four moves', 'Une réponse improvisée en quatre temps'), b('You cannot prepare the question, but you can prepare **the outline of your answer**.', 'Vous ne pouvez pas préparer la question, mais vous pouvez préparer **le plan de votre réponse**.'), {
        points: [
          b('**1. Restate**, to understand and to gain a few seconds: « Il faudrait donc choisir entre… »', '**1. Reformuler**, pour comprendre et gagner quelques secondes : « Il faudrait donc choisir entre… »'),
          b('**2. Act**: « Dans un premier temps, je… »', '**2. Agir** : « Dans un premier temps, je… »'),
          b('**3. Set a condition**: « Tout dépendrait de… »', '**3. Poser une condition** : « Tout dépendrait de… »'),
          b('**4. Set a limit**: « Ce que j’éviterais, c’est… »', '**4. Fixer une limite** : « Ce que j’éviterais, c’est… »'),
        ],
      }),
      hear('Si on me confiait ce projet, je ne commencerais pas par embaucher. J’irais d’abord passer une semaine dans les bureaux régionaux, parce qu’on ne corrige bien que ce qu’on a vu de près. Et si, au retour, je constatais que l’équipe est vraiment trop petite, alors seulement je demanderais des postes.', b('In what case would he ask for more staff?', 'Dans quel cas demanderait-il plus de personnel ?'), [
        b('If his visit showed a real need', 'Si sa visite révélait un vrai besoin'),
        b('If the regional offices asked for it', 'Si les bureaux régionaux le demandaient'),
        b('If the project fell behind schedule', 'Si le projet prenait du retard'),
        b('If he were given a larger budget', 'Si on lui donnait un plus gros budget'),
      ], { voice: 'm', explain: b('« Alors seulement » = only then. The condition was given just before.', '« Alors seulement » = pas avant. La condition vient d’être donnée.') }),
      dlg(b('« Imagine that… »', '« Imaginez que… »'), b('Each answer brings a harder question.', 'Chaque réponse amène une question plus difficile.'), [['Vous', 'f2'], ['L’évaluateur', 'm']], [
        [1, 'Imaginez qu’un collègue très compétent refuse d’utiliser le nouvel outil. Que feriez-vous ?', 'Imagine that a very competent colleague refuses to use the new tool. What would you do?'],
        [0, { options: ['J’essaierais d’abord de comprendre son refus : manque de temps, de formation, ou désaccord de fond ?', 'Je dirai à mon collègue que l’outil est obligatoire, et il l’utilise dès le lendemain matin.', 'Cela n’est jamais arrivé dans mon équipe, donc il m’est difficile de répondre à cette question.'], explain: b('The conditional, and several possible causes: you are thinking aloud.', 'Le conditionnel, et plusieurs causes possibles : vous réfléchissez à voix haute.') }],
        [1, 'Et si, malgré vos efforts, rien ne changeait ?', 'And if, in spite of your efforts, nothing changed?'],
        [0, { options: ['Je lui rappellerais les règles, quitte à en parler avec notre gestionnaire.', 'Je lui rappelle les règles, et rien ne change malgré mes efforts.', 'Rien ne changerait, alors je ne ferais rien de plus et j’attendrais son départ.'] }],
        [1, 'Ne risqueriez-vous pas de perdre sa confiance ?', 'Wouldn’t you risk losing their trust?'],
        [0, { options: ['C’est un risque, mais mon silence en ferait courir un autre à toute l’équipe.', 'Non, il n’y aurait aucun risque, parce qu’il serait content de mes explications.', 'Oui, je risquerais de perdre sa confiance, et ce serait dommage pour nous deux.'], explain: b('You accept the risk, then you weigh it against another one.', 'Vous admettez le risque, puis vous le mettez en balance avec un autre.') }],
        [1, 'Avec le recul, aurait-on pu éviter cette situation ?', 'Looking back, could this situation have been avoided?'],
        [0, 'Sans doute. Si l’équipe avait participé au choix de l’outil, il aurait été mieux accepté.', 'Probably. If the team had taken part in choosing the tool, it would have been better accepted.'],
      ]),
      write(b('Think in writing (120 to 170 words)', 'Réfléchir par écrit (120 à 170 mots)'), b('« Si vous pouviez changer une seule chose dans le fonctionnement de votre organisation, que changeriez-vous, et à quelles conditions ? » First answer aloud for two minutes. Then write a better version, and compare.', '« Si vous pouviez changer une seule chose dans le fonctionnement de votre organisation, que changeriez-vous, et à quelles conditions ? » Répondez d’abord à voix haute pendant deux minutes. Écrivez ensuite une meilleure version, puis comparez.'), 120, 170, [
        b('One change only, and why', 'Un seul changement, et pourquoi'),
        b('A first action in the conditional', 'Une première action au conditionnel'),
        b('A condition and an objection', 'Une condition et une objection'),
        b('A hypothesis without si', 'Une hypothèse sans si'),
      ], 'Si je pouvais changer une seule chose, je reverrais la manière dont nous prenons les petites décisions. Aujourd’hui, une dépense modeste passe par quatre signatures, ce qui ralentit le travail et, surtout, dilue la responsabilité.\n\nDans un premier temps, je fixerais un seuil au-dessous duquel un chef d’équipe pourrait décider seul. Tout dépendrait cependant de la clarté des règles : faute de critères précis, on remplacerait la lenteur par l’arbitraire. Je prévoirais donc un bilan après six mois.\n\nCertains craindraient une perte de contrôle, et je le comprends. Je crois pourtant que l’on contrôle mieux dix grandes décisions que mille petites. Ce que j’éviterais à tout prix, c’est d’imposer cette réforme sans l’avoir testée : un essai dans deux équipes volontaires en dirait plus long que tous les rapports.', {
        phrases: ['Dans un premier temps, je…', 'Tout dépendrait de…', 'Faute de…', 'Ce que j’éviterais, c’est…'],
        modelNote: b('One idea, followed to the end, with its risk: this is what is expected at level C.', 'Une seule idée, suivie jusqu’au bout, avec son risque : voilà ce que l’on attend au niveau C.'),
      }),
      say('Si nous avions investi plus tôt, nous serions prêts aujourd’hui.', 'If we had invested earlier, we would be ready today.'),
    ],
    [
      b('In a hypothesis, never the conditional after si.', 'Dans une hypothèse, jamais de conditionnel après si.'),
      b('Restate, act, set a condition, set a limit.', 'Reformuler, agir, poser une condition, fixer une limite.'),
      b('Vary: à supposer que, en cas de, faute de.', 'Variez : à supposer que, en cas de, faute de.'),
    ],
    [['avec le recul', b('looking back, with hindsight', 'en y repensant plus tard')], ['un seuil', b('a threshold', 'une limite chiffrée')], ['diluer', b('to dilute, to water down', 'affaiblir en répartissant')], ['un désaccord de fond', b('a fundamental disagreement', 'une opposition sur l’essentiel')], ['constater', b('to observe, to note', 'remarquer un fait')]],
  ),

  lesson(C, 3, ['persuade-on-a-sensitive-subject', 'convaincre-sur-un-sujet-delicat'],
    b('Persuade on a sensitive subject', 'Convaincre sur un sujet délicat'),
    b('Defend a position, resist objections and keep a professional tone until the end.', 'Défendre une position, résister aux objections et garder un ton professionnel jusqu’au bout.'),
    [b('Concede without giving in', 'Concéder sans céder'), b('Disagree with tact', 'Exprimer un désaccord avec tact'), b('Avoid expressions copied from English', 'Éviter les calques de l’anglais')],
    13,
    [
      card(b('Firm on the idea, flexible in the wording', 'Ferme sur le fond, souple sur la forme'), b('To persuade is not to insist. It is to show that you have already thought about what the other person will say.', 'Convaincre, ce n’est pas insister. C’est montrer que vous avez déjà pensé à ce que l’autre va dire.'), {
        table: {
          head: [b('Move', 'Étape'), b('Opening', 'Début de phrase')],
          rows: [
            [b('Take a position', 'Prendre position'), 'Je serais plutôt favorable à…'],
            [b('Support it', 'La soutenir'), 'On l’a bien vu lorsque…'],
            [b('Concede', 'Concéder'), 'Je conçois que cela puisse…'],
            [b('Come back', 'Revenir à son idée'), 'Il n’en reste pas moins que…'],
            [b('Set a limit', 'Poser une limite'), 'À une condition, toutefois : …'],
          ],
        },
      }),
      hear('On me dit souvent que les réunions bilingues font perdre du temps. C’est possible, si l’on traduit chaque phrase. Mais quand chacun parle dans sa langue et que les documents existent dans les deux, on gagne en franchise ce qu’on perd en minutes. Le vrai problème, c’est que personne n’ose commencer.', b('What is her position?', 'Quelle est sa position ?'), [
        b('Well run, bilingual meetings are worth it', 'Bien menées, les réunions bilingues valent la peine'),
        b('Bilingual meetings waste everybody’s time', 'Les réunions bilingues font perdre du temps à tous'),
        b('Everything should be translated in meetings', 'Il faudrait tout traduire pendant les réunions'),
        b('It is enough to have bilingual documents', 'Il suffit d’avoir des documents bilingues'),
      ], { voice: 'f2', explain: b('« On me dit souvent que… C’est possible, si… Mais… »: she reports the criticism, limits it, then gives her view.', '« On me dit souvent que… C’est possible, si… Mais… » : elle rapporte la critique, la limite, puis donne son avis.') }),
      gap(b('Complete with the subjunctive.', 'Complétez avec le subjonctif.'), 'Bien que la mesure ___ (être) coûteuse, je la soutiens. Je conçois que certains collègues ___ (avoir) des doutes, et il est normal que l’on nous ___ (demander) des preuves.', ['soit', 'aient', 'demande'], {
        tr: 'Although the measure is costly, I support it. I understand that some colleagues have doubts, and it is normal that we are asked for evidence.',
        explain: b('Bien que, concevoir que, il est normal que: the subjunctive marks a concession or a judgement.', 'Bien que, concevoir que, il est normal que : le subjonctif marque la concession ou le jugement.'),
      }),
      ord(P.order, 'Je conçois que ce changement puisse inquiéter, mais il me paraît nécessaire.', { tr: 'I understand that this change may cause concern, but it seems necessary to me.' }),
      mc(b('Your director wants to launch a tool next week. You think it is too early. Which sentence is the most persuasive?', 'Votre directrice veut lancer un outil la semaine prochaine. Vous trouvez que c’est trop tôt. Quelle phrase convainc le mieux ?'), [
        'Je comprends l’urgence. Je me demande toutefois si les équipes auront le temps de se former.',
        'Vous vous trompez : sans formation, ce projet va échouer, et tout le monde ici le sait bien.',
        'Comme vous voulez. Personnellement, je n’ai pas vraiment d’opinion sur ce lancement.',
        'C’est une excellente idée. Je n’ai absolument rien à ajouter, tout me semble parfait.',
      ], { explain: b('You recognize the other person’s reason, then you raise the problem as a question. She can change her mind without losing face.', 'Vous reconnaissez la raison de l’autre, puis vous posez le problème sous forme de question. Elle peut changer d’avis sans perdre la face.') }),
      trap(b('French words, English meaning', 'Des mots français, un sens anglais'), b('In a bilingual office, English slips into French: « adresser un problème », « faire du sens », « sauver du temps », « être en charge de ». They are understood, but at level C you should have the French expression ready.', 'Dans un bureau bilingue, l’anglais se glisse dans le français : « adresser un problème », « faire du sens », « sauver du temps », « être en charge de ». On vous comprendra, mais au niveau C, mieux vaut avoir l’expression française toute prête.')),
      pairs(b('Match each French expression with its meaning.', 'Associez chaque expression à son sens.'), [
        ['s’attaquer à un problème', b('to address a problem', 'chercher à le résoudre')],
        ['tenir pour acquis', b('to take for granted', 'croire que c’est certain')],
        ['avoir du sens', b('to make sense', 'être logique')],
        ['gagner du temps', b('to save time', 'aller plus vite')],
        ['être responsable d’un dossier', b('to be in charge of a file', 'en avoir la charge')],
      ]),
      mc(P.word, ['finalement', 'éventuellement', 'définitivement', 'actuellement'], {
        fr: 'Les discussions ont duré six mois, mais les deux ministères ont ___ trouvé un accord.',
        explain: b('« Eventually » = finalement. **Éventuellement** means « possibly », **définitivement** means « for good », and **actuellement** means « at the moment ».', '« Finalement » = à la fin. **Éventuellement** veut dire « peut-être », **définitivement** « pour toujours » et **actuellement** « en ce moment ».'),
      }),
      doc({ look: 'page', title: b('Internal note: results of the pilot project', 'Note interne : bilan du projet pilote'), text: 'Le nouveau formulaire a réduit de moitié les erreurs de saisie. La satisfaction des usagers, elle, n’a pas bougé : beaucoup jugent le langage encore trop technique.\n\nL’équipe recommande donc de prolonger l’essai de trois mois, le temps de réécrire les consignes, plutôt que d’étendre dès maintenant le formulaire à l’ensemble des bureaux.' },
        b('Your director only has ten seconds. Which summary is the most faithful?', 'Votre directeur n’a que dix secondes. Quel résumé est le plus fidèle ?'), [
          'Moins d’erreurs, mais un texte encore trop technique : on le réécrit avant d’aller plus loin.',
          'C’est un succès complet : les erreurs ont baissé de moitié, on peut donc étendre le formulaire.',
          'C’est un échec : les usagers ne sont pas satisfaits, il vaut mieux abandonner le formulaire.',
          'Les usagers sont plus satisfaits, mais les erreurs continuent : il faut prolonger l’essai.',
        ], { explain: b('A faithful summary keeps both results and the recommendation. The others keep only one side, or reverse the facts.', 'Un résumé fidèle garde les deux résultats et la recommandation. Les autres n’en gardent qu’un côté, ou inversent les faits.') }),
      dlg(b('Under pressure', 'Sous pression'), b('The assessor plays devil’s advocate. It is part of the exercise.', 'L’évaluatrice se fait l’avocate du diable. Cela fait partie de l’exercice.'), [['Vous', 'm2'], ['L’évaluatrice', 'f']], [
        [1, 'Selon vous, devrait-on rendre publics les résultats de tous les sondages internes ?', 'In your opinion, should the results of all internal surveys be made public?'],
        [0, { options: ['J’y serais plutôt favorable, à condition de protéger l’anonymat des petites équipes.', 'Oui, absolument, parce qu’un résultat est un résultat et que le public doit tout savoir.', 'Un sondage interne, c’est une liste de questions que l’on pose aux employés d’un ministère.'], explain: b('A position and its condition, from the first sentence.', 'Une position et sa condition, dès la première phrase.') }],
        [1, 'N’est-ce pas risqué pour la réputation de l’organisation ?', 'Isn’t it risky for the organization’s reputation?'],
        [0, { options: ['À court terme, peut-être. Mais cacher de mauvais résultats finit par coûter plus cher.', 'Non, pas du tout. Vous exagérez complètement, il n’y a aucun danger à publier un sondage.', 'Oui, vous avez raison. Dans ce cas, je change d’avis : il vaut mieux ne rien publier du tout.'] }],
        [1, 'Certains gestionnaires y verraient une mise en cause personnelle.', 'Some managers would take it as a personal criticism.'],
        [0, { options: ['Je le conçois. C’est pourquoi je publierais aussi ce que chacun compte améliorer.', 'Ils n’ont qu’à mieux gérer leurs équipes, et ils n’auront plus rien à craindre.', 'Les gestionnaires n’aiment jamais les sondages, c’est bien connu dans les ministères.'], explain: b('« Je le conçois » receives the objection. « C’est pourquoi » turns it into an argument.', '« Je le conçois » accueille l’objection. « C’est pourquoi » la transforme en argument.') }],
        [1, 'Et si un ministère refusait ?', 'And if a department refused?'],
        [0, 'Je ne l’y obligerais pas. Je ferais plutôt en sorte que l’exemple des autres soit convaincant.', 'I would not force it. I would rather make sure that the example of the others is convincing.'],
      ]),
      tip(b('Keep going until the end', 'Tenir jusqu’au bout'), b('The assessor may move on before you have finished: it means that your answer is enough on this point. You may write key words on paper during the test, but you must destroy them afterwards, and notes prepared in advance are forbidden. Correct yourself only when the mistake changes the meaning: constant corrections break the flow.', 'On vous interrompra peut-être avant la fin de votre réponse : cela signifie que votre réponse suffit sur ce point. Vous pouvez noter des mots-clés sur papier pendant le test, mais vous devez ensuite détruire ces notes, et les notes préparées à l’avance sont interdites. Corrigez-vous seulement si l’erreur change le sens : les corrections continuelles cassent le rythme.')),
    ],
    [
      b('Position, support, concession, return, limit.', 'Position, appui, concession, retour, limite.'),
      b('« Je conçois que » + subjunctive, then « il n’en reste pas moins que ».', '« Je conçois que » + subjonctif, puis « il n’en reste pas moins que ».'),
      b('An objection? Admit what is true, then come back to your idea.', 'Une objection ? Admettez ce qui est vrai, puis revenez à votre idée.'),
    ],
    [['concéder', b('to concede', 'admettre un point de l’adversaire')], ['il n’en reste pas moins que', b('the fact remains that', 'cela ne change pas le fait que')], ['perdre la face', b('to lose face', 'être humilié devant les autres')], ['la franchise', b('frankness, openness', 'le fait de parler avec sincérité')], ['une mise en cause', b('criticism that holds someone responsible', 'le fait de désigner quelqu’un comme responsable')]],
  ),
];
