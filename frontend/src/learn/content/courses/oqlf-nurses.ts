import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'To get a regular permit in Québec, nurses who did not study long enough in French must pass the exam of the Office québécois de la langue française. It is not a multiple-choice test: you read a case, discuss it in a group, write recommendations, then answer a character from the case. This course follows one fictional case from beginning to end. Only French is assessed, not nursing skills. The format was checked in the official guide (June 2026) and on quebec.ca in December 2026. Check it again before registering.',
    'Pour obtenir un permis d’exercice régulier au Québec, les infirmières et infirmiers qui n’ont pas étudié assez longtemps en français doivent réussir l’examen de l’Office québécois de la langue française. Ce n’est pas un questionnaire à choix multiples : on lit un cas, on en discute en groupe, on rédige des recommandations, puis on répond à un personnage du cas. Ce cours suit un cas fictif du début à la fin. Seul le français est évalué, pas les soins infirmiers. Le format a été vérifié dans le guide officiel (juin 2026) et sur quebec.ca en décembre 2026. Vérifiez-le de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Read a case and share it in your own words', 'Lire un cas et le présenter avec vos propres mots'),
    b('Take an active part in a filmed group discussion', 'Participer activement à une discussion de groupe filmée'),
    b('Write clear, justified recommendations (about 150 or 200 words)', 'Rédiger des recommandations claires et justifiées (environ 150 ou 200 mots)'),
    b('Adapt your answer to a worried relative and to new facts', 'Adapter votre réponse à un proche inquiet et à des faits nouveaux'),
  ],
};

const C = 'oqlf-nurses';
export default [
  lesson(C, 1, ['read-the-case-and-share-it', 'lire-le-cas-et-le-presenter'],
    b('Read the case, share it', 'Lire le cas et le présenter'),
    b('Fifteen minutes to understand a context and your own sheet, then you must tell the others what you know.', 'Quinze minutes pour comprendre un contexte et sa propre fiche, puis il faut dire aux autres ce que l’on sait.'),
    [b('Know the four parts', 'Connaître les quatre parties'), b('Find what matters on your sheet', 'Repérer l’essentiel sur sa fiche'), b('Report what people said', 'Rapporter les paroles des gens')],
    13,
    [
      exam(b('One case, four parts', 'Un cas, quatre parties'), b('Everybody in the group receives the same **context**, but each person has a **different sheet**. You must pass **all four parts in the same session**. The exam is free and lasts about 3 hours 30 minutes, with a break. After a failure, you wait three months and take the whole exam again. Some secondary school exams and diplomas exempt you, and a temporary permit exists for some people trained outside Québec: ask your professional order.', 'Tout le groupe reçoit le même **contexte**, mais chaque personne a une **fiche différente**. Il faut réussir **les quatre parties au cours de la même séance**. L’examen est gratuit et dure environ 3 h 30, avec une pause. Après un échec, on attend trois mois et on repasse l’examen au complet. Certains examens et diplômes du secondaire en dispensent, et un permis temporaire existe pour certaines personnes formées hors du Québec : renseignez-vous auprès de votre ordre professionnel.'), {
        table: {
          head: [b('Part', 'Partie'), b('What you do', 'Ce que vous faites'), b('Time', 'Durée')],
          rows: [
            ['1', b('Read the case alone', 'Lire le cas individuellement'), '15 min'],
            ['2', b('Discuss it in a group (filmed)', 'En discuter en groupe, devant une caméra'), b('20 to 60 min', '20 à 60 min')],
            ['3', b('Write a text of about 150 or 200 words', 'Rédiger un texte d’environ 150 ou 200 mots'), '70 min'],
            ['4', b('Speak with the evaluator, who plays a character from the case', 'Parler avec l’évaluateur, qui joue un personnage du cas'), '10 min'],
          ],
        },
      }),
      doc({ look: 'page', title: b('Fictional case: the context (same for everybody)', 'Cas fictif : le contexte (le même pour tous)'), text: 'Lucille Bergeron, 82 ans, est hospitalisée depuis douze jours à la suite d’une chute chez elle. Opérée à la hanche, elle marche de nouveau sur de courtes distances.\n\nL’équipe doit préparer son congé, prévu vendredi. Mme Bergeron tient à retrouver son appartement, où elle vit seule depuis vingt ans. Son fils unique, qui habite loin, souhaite plutôt qu’elle s’installe dans une résidence pour aînés.\n\nVous faites partie de l’équipe de soins. Lors de la rencontre d’aujourd’hui, vous devez mettre vos informations en commun et formuler des recommandations.' },
        b('What must the team prepare at the meeting?', 'Que doit préparer l’équipe pendant la rencontre ?'), [
          b('Proposals for her discharge', 'Des propositions pour sa sortie'),
          b('A new date for her operation', 'Une nouvelle date pour son opération'),
          b('The choice of a seniors’ residence', 'Le choix d’une résidence'),
          b('A report on the causes of her fall', 'Un rapport sur les causes de sa chute'),
        ], { explain: b('In Québec, « le congé » of a patient is the discharge from hospital. The task itself is at the end: « formuler des recommandations ».', 'Au Québec, « le congé » d’un patient est sa sortie de l’hôpital. La tâche est à la fin : « formuler des recommandations ».') }),
      doc({ look: 'page', title: b('Your sheet: evenings and nights', 'Votre fiche : soirées et nuits'), text: 'Depuis trois jours, Mme Bergeron laisse sa marchette dans le placard dès que des visiteurs arrivent.\n\nElle s’est levée deux fois en pleine nuit sans utiliser la cloche d’appel. Interrogée à ce sujet, elle a répondu : « Vous avez assez de travail comme ça. »\n\nElle dort mal depuis que sa voisine de chambre est partie.' },
        b('What is the most likely reason why she puts her walker away?', 'Pour quelle raison range-t-elle probablement sa marchette ?'), [
          b('She is ashamed to be seen using it', 'Elle a honte de s’en servir en public'),
          b('She no longer needs it at all', 'Elle n’en a plus du tout besoin'),
          b('Her hands hurt when she uses it', 'Elle a mal aux mains en l’utilisant'),
          b('She has not learned how to use it yet', 'Elle ne sait pas encore s’en servir'),
        ], { explain: b('The sheet does not say it: « dès que des visiteurs arrivent » suggests it. In the discussion, present it carefully: « on dirait que… », « j’ai l’impression que… ».', 'La fiche ne le dit pas : « dès que des visiteurs arrivent » le suggère. Dans la discussion, présentez-le avec prudence : « on dirait que… », « j’ai l’impression que… ».') }),
      card(b('Tell it, don’t read it', 'Racontez, ne lisez pas'), b('In the official grid, **reading the sheet aloud** is given as a sign of a lack of ease. Note three or four key words, then speak without looking at the text.', 'Dans la grille officielle, **la lecture de la fiche** est citée comme un signe de manque d’aisance. Notez trois ou quatre mots clés, puis parlez sans regarder le texte.'), {
        table: {
          head: [b('On the sheet', 'Sur la fiche'), b('In the discussion', 'Dans la discussion')],
          rows: [
            ['Elle s’est levée deux fois sans utiliser la cloche.', 'La nuit, elle se lève toute seule. C’est arrivé deux fois.'],
            ['« Vous avez assez de travail comme ça. »', 'Elle a peur de nous déranger.'],
            ['Elle dort mal depuis le départ de sa voisine.', 'Elle se sent peut-être seule, et elle passe de mauvaises nuits.'],
          ],
        },
      }),
      pairs(b('Match each expression with a simpler way to say it.', 'Associez chaque expression à une formulation plus simple.'), [
        ['obtenir son congé', 'pouvoir quitter l’hôpital'],
        ['être autonome', 'se débrouiller sans aide'],
        ['mettre en commun', 'partager avec le groupe'],
        ['à la suite d’une chute', 'parce qu’elle est tombée'],
        ['un soin à domicile', 'un soin donné à la maison'],
      ], true),
      gap(b('Report what people said.', 'Rapportez les paroles.'), 'Samedi soir, elle m’a dit qu’elle ne ___ (vouloir) déranger personne. Puis elle m’a demandé si son fils ___ (être) au courant. Je lui ai répondu que nous le ___ (voir) dès le lendemain.', ['voulait', 'était', 'verrions'], {
        tr: 'On Saturday evening, she told me that she didn’t want to disturb anyone. Then she asked me whether her son knew. I answered that we would see him the very next day.',
        hint: b('The main verb is in the past: imparfait for what was true, conditional for what was still to come.', 'Le verbe principal est au passé : imparfait pour ce qui était vrai, conditionnel pour ce qui allait venir.'),
        explain: b('« Je ne veux pas » becomes « elle ne voulait pas ». « Nous le verrons demain » becomes « nous le verrions le lendemain ».', '« Je ne veux pas » devient « elle ne voulait pas ». « Nous le verrons demain » devient « nous le verrions le lendemain ».'),
      }),
      hear('De mon côté, j’ai les informations sur la famille. Son fils habite à Gatineau et il ne vient que la fin de semaine. Il craint une nouvelle chute, et il pense que sa mère minimise ses douleurs. En revanche, il m’a appris une chose utile : la voisine du premier a les clés et passait la voir chaque matin.', b('Which detail could help her go home?', 'Quel détail pourrait faciliter son retour ?'), [
        b('Somebody used to see her every day', 'Quelqu’un la voyait tous les jours'),
        b('Her son lives in the same town', 'Son fils habite la même ville'),
        b('Her pain has disappeared', 'Ses douleurs ont disparu'),
        b('Her son can come at night', 'Son fils peut venir la nuit'),
      ], { voice: 'm', explain: b('« En revanche » turns from the worries to a useful fact. Note it: you will need it in your text.', '« En revanche » fait passer des inquiétudes à un fait utile. Notez-le : il vous servira dans votre texte.') }),
      hear('Ma fiche parle du logement. L’appartement est au troisième étage, sans ascenseur, et la baignoire est très haute. L’ergothérapeute peut aller voir sur place dès jeudi, mais il lui faut l’accord de la patiente. Or, d’après ce que je lis, personne ne lui en a encore parlé.', b('What has to be done first?', 'Que faut-il faire en premier ?'), [
        b('Tell the patient about the visit', 'Parler de la visite à la patiente'),
        b('Replace the bath in the apartment', 'Remplacer la baignoire du logement'),
        b('Find an apartment with an elevator', 'Trouver un logement avec ascenseur'),
        b('Postpone the visit by a week', 'Reporter la visite d’une semaine'),
      ], { voice: 'f2', explain: b('« Or » introduces the obstacle: without her agreement, no visit.', '« Or » introduit l’obstacle : sans son accord, pas de visite.') }),
      ord(P.order, 'Si j’ai bien compris, son fils ne vient que la fin de semaine.', { tr: 'If I have understood correctly, her son only comes on weekends.' }),
      say('D’après ma fiche, elle se lève parfois seule la nuit, parce qu’elle ne veut pas nous déranger.', 'According to my sheet, she sometimes gets up alone at night, because she doesn’t want to disturb us.'),
    ],
    [
      b('Same context for all, a different sheet for each: your information is needed.', 'Même contexte pour tous, fiche différente pour chacun : vos informations sont nécessaires.'),
      b('Note key words, then tell the facts in your own words.', 'Notez des mots clés, puis racontez avec vos propres mots.'),
      b('Separate what is written from what you guess: « on dirait que… »', 'Séparez ce qui est écrit de ce que vous devinez : « on dirait que… »'),
    ],
    [['le congé de l’hôpital', b('the discharge from hospital (Québec)', 'la sortie du patient')], ['une fiche', b('a sheet, a card', 'une feuille avec des informations')], ['minimiser', b('to play down', 'dire que c’est moins grave')], ['l’ergothérapeute', b('the occupational therapist', 'spécialiste de l’autonomie au quotidien')], ['l’aisance', b('ease, fluency', 'le fait de parler sans effort')]],
  ),

  lesson(C, 2, ['the-group-discussion', 'la-discussion-de-groupe'],
    b('The group discussion', 'La discussion de groupe'),
    b('Give your information, collect that of the others and build solutions together.', 'Donner ses informations, recueillir celles des autres et construire des solutions ensemble.'),
    [b('Speak up without cutting people off', 'Prendre la parole sans couper les autres'), b('Disagree with courtesy', 'Exprimer un désaccord avec courtoisie'), b('Recommend with the subjunctive', 'Recommander avec le subjonctif')],
    13,
    [
      card(b('It is a team meeting, not a debate', 'Une réunion d’équipe, pas un débat'), b('The evaluator expects **active participation**: you inform, you ask, you react. Nobody wins. Speaking all the time is no better than staying silent.', 'L’évaluateur attend une **participation active** : vous informez, vous questionnez, vous réagissez. Personne ne gagne. Parler tout le temps ne vaut pas mieux que se taire.'), {
        table: {
          head: [b('You want to…', 'Vous voulez…'), b('Say', 'Dites')],
          rows: [
            [b('take the floor', 'prendre la parole'), 'J’aimerais ajouter quelque chose à ce sujet.'],
            [b('make somebody clarify', 'faire préciser'), 'Qu’est-ce que tu entends par là ?'],
            [b('build on an idea', 'rebondir sur une idée'), 'Cela rejoint ce que disait Karim.'],
            [b('sum up', 'faire le point'), 'Si je résume, nous avons deux solutions.'],
          ],
        },
      }),
      sort(b('What is each sentence for?', 'À quoi sert chaque phrase ?'), [b('to ask for a detail', 'demander une précision'), b('to disagree politely', 'exprimer un désaccord poli'), b('to conclude', 'conclure')], [
        ['Est-ce que ta fiche précise la date ?', 0],
        ['Je ne suis pas tout à fait de cet avis.', 1],
        ['Nous sommes donc d’accord sur trois points.', 2],
        ['Pourrais-tu reformuler, s’il te plaît ?', 0],
        ['Je vois les choses un peu autrement.', 1],
        ['En somme, on retient la visite de jeudi.', 2],
      ]),
      dlg(b('Three nurses around a table', 'Trois infirmiers autour d’une table'), b('The discussion begins. Your sheet is about the nights.', 'La discussion commence. Votre fiche concerne les nuits.'), [['Ioana', 'f'], ['Karim', 'm'], ['Élise', 'f2']], [
        [1, 'Bon, qui commence ? Moi, j’ai les informations sur la famille.', 'Right, who starts? I have the information about the family.'],
        [0, { options: ['Vas-y, Karim. Ensuite, je vous parlerai de ses nuits, puis Élise complétera.', 'Je commence. Je lis ma fiche : « Depuis trois jours, madame Bergeron laisse… »', 'Comme vous voulez. Sur ma fiche, il n’y a rien de vraiment intéressant.'], explain: b('Say what your subject is and give everybody a place.', 'Annoncez votre sujet et donnez une place à chacun.') }],
        [1, 'Son fils voudrait qu’elle aille en résidence, parce qu’il a peur d’une autre chute.', 'Her son would like her to move into a seniors’ residence, because he is afraid of another fall.'],
        [0, { options: ['D’accord. Et elle, est-ce qu’elle sait ce que souhaite son fils ?', 'D’accord. Moi, mon fils vient me voir presque tous les jours après le travail.', 'D’accord. La question est donc réglée, passons à l’écriture.'], explain: b('A question that brings the patient back into the discussion.', 'Une question qui remet la patiente au centre de la discussion.') }],
        [1, 'Ma fiche ne le dit pas. À mon avis, il faut qu’ils se parlent.', 'My sheet doesn’t say. In my opinion, they need to talk to each other.'],
        [2, 'Je suis d’accord. De mon côté, c’est la baignoire qui m’inquiète.', 'I agree. For my part, it’s the bath that worries me.'],
        [0, { options: ['Tu veux dire qu’elle est trop haute pour elle ? Est-ce qu’une visite est prévue ?', 'Ce n’est pas le sujet, Élise. On parlait du fils, il faut suivre un peu.', 'Une baignoire, c’est agréable. Personnellement, je préfère toujours la douche.'] }],
        [2, 'Oui, trop haute. L’ergothérapeute peut passer jeudi, si la patiente accepte.', 'Yes, too high. The occupational therapist can come on Thursday, if the patient agrees.'],
        [0, 'Donc, si je résume : une rencontre avec la famille et une visite jeudi. Avons-nous tout dit ?', 'So, to sum up: a meeting with the family and a visit on Thursday. Have we said everything?'],
      ]),
      hear('Je comprends l’inquiétude du fils, et je ne la néglige pas. Cela dit, je me méfie des décisions prises trop vite. Envoyer cette dame en résidence sans même la consulter, ce serait régler notre problème, pas le sien. Commençons par un retour à la maison, avec des visites, quitte à revoir le plan dans un mois.', b('What does he suggest?', 'Que propose-t-il ?'), [
        b('Trying the return home, then reviewing it', 'Essayer le retour à la maison, puis l’évaluer'),
        b('Following the son’s wish, then informing her', 'Suivre le souhait du fils, puis informer la mère'),
        b('Waiting a month before making a decision', 'Attendre un mois avant de prendre une décision'),
        b('Keeping her in hospital for another month', 'La garder à l’hôpital encore un mois'),
      ], { voice: 'm2', explain: b('« Quitte à » + infinitive = even if it means doing something. Here: we try, even if it means changing the plan in a month.', '« Quitte à » + infinitif = même s’il faut, en acceptant de. Ici : on essaie, même s’il faut changer le plan dans un mois.') }),
      mc(b('A participant has not spoken yet. What do you say?', 'Une participante n’a pas encore parlé. Que dites-vous ?'), [
        'Sonia, est-ce que ta fiche apporte quelque chose sur ce point ?',
        'Sonia, tu ne parles pas, et l’examen est filmé, tu sais.',
        'Continuons sans Sonia, nous avons assez d’informations.',
        'Sonia est sûrement d’accord avec nous, alors je conclus.',
      ], { explain: b('Everybody has information that nobody else has. Inviting a silent colleague helps the group, and shows that you can lead an exchange.', 'Chacun a des informations que les autres n’ont pas. Inviter une collègue silencieuse aide le groupe et montre que vous savez mener un échange.') }),
      card(b('How strongly to recommend', 'Doser ses recommandations'), b('After these expressions, the verb is in the **subjunctive** when the subject changes. Decide how strongly to put it: a suggestion is not an order.', 'Après ces expressions, le verbe est au **subjonctif** quand le sujet change. Dosez aussi votre insistance : une suggestion n’est pas un ordre.'), {
        ex: [
          ['Je propose qu’on lui en parle dès demain.', 'I suggest we talk to her about it tomorrow.'],
          ['Il serait souhaitable que son fils soit présent.', 'It would be desirable for her son to be there.'],
          ['Il est essentiel qu’elle prenne part à la décision.', 'It is essential that she take part in the decision.'],
          ['Cela peut fonctionner, à condition que tout soit prêt.', 'It can work, provided that everything is ready.'],
        ],
      }),
      gap(b('Complete with the subjunctive.', 'Complétez avec le subjonctif.'), 'Il faudrait que l’ergothérapeute ___ (faire) une visite avant vendredi. Je propose aussi que nous ___ (réunir) la mère et le fils, pour qu’ils ___ (pouvoir) s’expliquer calmement.', ['fasse', 'réunissions', 'puissent'], {
        tr: 'The occupational therapist should make a visit before Friday. I also suggest that we bring the mother and son together, so that they can talk things over calmly.',
        explain: b('faire: fasse. réunir: que nous réunissions. pouvoir: puissent, after « pour que ».', 'faire : fasse. réunir : que nous réunissions. pouvoir : puissent, après « pour que ».'),
      }),
      mc(b('You did not understand the word « appréhension » used by a colleague. What is the best reaction?', 'Vous n’avez pas compris le mot « appréhension » employé par un collègue. Quelle est la meilleure réaction ?'), [
        'Quand tu dis « appréhension », tu veux dire qu’elle a peur de rentrer ?',
        'Désolée, mon français est mauvais, je ne comprends jamais ces mots-là.',
        'Oui, oui, tout à fait, je suis entièrement d’accord avec toi, Karim.',
        'Est-ce que quelqu’un aurait un dictionnaire à me prêter, s’il vous plaît ?',
      ], { explain: b('Checking the meaning is a strategy, not a weakness: the guide invites you to ask for a clarification. No dictionary is allowed.', 'Vérifier le sens est une stratégie, pas une faiblesse : le guide invite à demander une clarification. Aucun dictionnaire n’est permis.') }),
      trap(b('Showing off your nursing knowledge', 'Montrer toutes ses connaissances en soins'), b('Professional skills are **not** assessed. Don’t add a diagnosis or a treatment that is not in the case. Use the facts you are given, and put your energy into clear sentences and good listening.', 'Les compétences professionnelles ne sont **pas** évaluées. N’ajoutez ni diagnostic ni traitement absent du cas. Servez-vous des faits donnés et mettez votre énergie dans des phrases claires et une bonne écoute.')),
      say('Je vois les choses un peu autrement : il me semble qu’on devrait d’abord consulter la patiente.', 'I see things a little differently: it seems to me that we should consult the patient first.'),
    ],
    [
      b('Inform, ask, react: three roles in the same discussion.', 'Informer, questionner, réagir : trois rôles dans la même discussion.'),
      b('« Il faudrait que », « je propose que » + subjunctive.', '« Il faudrait que », « je propose que » + subjonctif.'),
      b('Take notes while the others speak: you will use them in your text.', 'Prenez des notes pendant que les autres parlent : elles nourriront votre texte.'),
    ],
    [['rebondir sur', b('to build on (an idea)', 'continuer à partir de ce qui a été dit')], ['se méfier de', b('to be wary of', 'ne pas avoir confiance')], ['quitte à', b('even if it means', 'même s’il faut, en acceptant de')], ['souhaitable', b('desirable', 'que l’on voudrait voir arriver')], ['consulter', b('to consult, to ask for an opinion', 'demander l’avis de quelqu’un')]],
  ),

  lesson(C, 3, ['written-recommendations-and-role-play', 'texte-de-recommandations-et-jeu-de-role'],
    b('The text and the role play', 'Le texte et le jeu de rôle'),
    b('Turn your notes into a text of about 150 or 200 words, then answer the patient’s son, who brings new facts.', 'Transformer ses notes en un texte d’environ 150 ou 200 mots, puis répondre au fils de la patiente, qui apporte des faits nouveaux.'),
    [b('Organise a text of recommendations', 'Organiser un texte de recommandations'), b('Correct the most costly errors', 'Corriger les erreurs qui coûtent cher'), b('Reassure without promising', 'Rassurer sans promettre')],
    13,
    [
      card(b('A plan for 70 minutes', 'Un plan pour 70 minutes'), b('On exam day, the instructions give the length: about 150 or 200 words, depending on the profession. You write by hand or on a computer, with **no spell-checker**. Your notes and the « Étude de cas » sheet are allowed, but don’t copy whole passages.', 'Le jour de l’examen, les consignes précisent la longueur : environ 150 ou 200 mots, selon la profession. Vous écrivez à la main ou à l’ordinateur, **sans correcteur**. Vos notes et la feuille « Étude de cas » sont permises, mais ne recopiez pas de passages entiers.'), {
        points: [
          b('**10 minutes**: choose two or three recommendations, no more', '**10 minutes** : choisir deux ou trois recommandations, pas plus'),
          b('**35 minutes**: the situation, each recommendation and the reason for it, the follow-up', '**35 minutes** : la situation, chaque recommandation et sa justification, le suivi'),
          b('**25 minutes**: proofread three times: verbs, agreements, linking words', '**25 minutes** : relire trois fois : les verbes, les accords, les mots de liaison'),
        ],
      }),
      gap(b('Choose the right linking word.', 'Choisissez le bon mot de liaison.'), 'Madame Bergeron souhaite rentrer chez elle. ___, son logement n’est pas adapté. ___ nous recommandons une visite de l’ergothérapeute. ___ la patiente tient à son indépendance, elle doit participer à chaque décision.', ['Toutefois', 'C’est pourquoi', 'Comme'], {
        choices: [['Toutefois', 'Par exemple', 'En effet'], ['C’est pourquoi', 'Pourtant', 'Au contraire'], ['Comme', 'Malgré', 'Afin que']],
        tr: 'Mrs Bergeron wishes to go home. However, her apartment is not suitable. This is why we recommend a visit by the occupational therapist. As the patient values her independence, she must take part in every decision.',
        explain: b('Contrast, consequence, cause: three different linking words in three sentences, and the text holds together.', 'Opposition, conséquence, cause : trois mots de liaison différents en trois phrases, et le texte se tient.'),
      }),
      mc(b('Proofreading: which sentence is correct?', 'Relecture : quelle phrase est correcte ?'), [
        'Les mesures que nous avons proposées seront présentées à la famille.',
        'Les mesures que nous avons proposé seront présentées à la famille.',
        'Les mesures que nous avons proposées seront présentés à la famille.',
        'Les mesures que nous avons proposées serons présentées à la famille.',
      ], { explain: b('With avoir, the participle agrees with « que » placed before it (les mesures). With être, it agrees with the subject: les mesures seront présentées. « Seront » is for they, « serons » for we.', 'Avec avoir, le participe s’accorde avec « que », placé avant (les mesures). Avec être, il s’accorde avec le sujet : les mesures seront présentées. « Seront » va avec elles, « serons » avec nous.') }),
      write(b('Your recommendations (150 to 220 words)', 'Vos recommandations (150 à 220 mots)'), b('Write to the head of the department. Present Mrs Bergeron’s situation briefly, recommend two or three measures for her return home, and justify each of them.', 'Écrivez à la cheffe de service. Présentez brièvement la situation de madame Bergeron, recommandez deux ou trois mesures pour son retour à la maison et justifiez chacune.'), 150, 220, [
        b('The situation in three or four sentences', 'La situation en trois ou quatre phrases'),
        b('One paragraph for each measure', 'Un paragraphe par mesure'),
        b('A reason for each measure', 'Une raison pour chaque mesure'),
        b('Information from the other sheets, not only yours', 'Des informations des autres fiches, pas seulement de la vôtre'),
        b('A follow-up at the end', 'Un suivi à la fin'),
      ], 'Objet : retour à domicile de madame Bergeron\n\nMadame Bergeron, 82 ans, se remet d’une opération à la hanche. Elle tient à retrouver son appartement, situé au troisième étage, sans ascenseur. Son fils craint une nouvelle chute. De plus, elle se lève parfois seule la nuit et elle semble avoir honte de sa marchette.\n\nNous croyons que ce retour est possible, à condition de bien le préparer.\n\nD’abord, nous recommandons qu’une ergothérapeute visite le logement avant vendredi. Elle pourra proposer des aménagements simples, par exemple une barre d’appui près du bain. La patiente doit toutefois donner son accord.\n\nEnsuite, il serait souhaitable de réunir madame Bergeron et son fils. Chacun pourrait ainsi exprimer ses craintes, et la décision serait prise avec la patiente, non à sa place.\n\nEnfin, avant sa chute, une voisine passait la voir tous les matins. Si madame Bergeron le souhaite, nous pourrions demander à cette personne de reprendre ses visites et de prévenir l’équipe de soins à domicile en cas de problème.\n\nNous proposons de faire le point deux semaines après le retour, afin de vérifier que ces mesures suffisent.', {
        phrases: ['Nous recommandons que…', 'Il serait souhaitable de…', '…, à condition de…', 'Nous proposons de faire le point…'],
        modelNote: b('Short, complete sentences, one idea in each. The official advice goes the same way: simple and correct is better than long and shaky.', 'Des phrases courtes et complètes, une idée dans chacune. Le conseil officiel va dans le même sens : simple et juste vaut mieux que long et fragile.'),
      }),
      hear('Bonjour, je suis le fils de madame Bergeron. On m’apprend qu’elle rentre vendredi. Or, la voisine dont vous parlez déménage à la fin du mois, et moi, je pars trois semaines à l’étranger. Je ne m’oppose pas à son retour, mais si elle tombe un soir, qui s’en apercevra ?', b('What worries him most?', 'Qu’est-ce qui l’inquiète le plus ?'), [
        b('That a fall might go unnoticed', 'Qu’une chute passe inaperçue'),
        b('That his mother might move house', 'Que sa mère déménage bientôt'),
        b('That the return might be postponed', 'Que le retour soit reporté'),
        b('That the neighbour might ask for money', 'Que la voisine demande de l’argent'),
      ], { voice: 'm2', explain: b('« Qui s’en apercevra ? » = who will notice? His real fear is in that question. In part 4, the person brings **new facts**. Here, there are two: the neighbour is leaving, and so is he. Your first plan no longer works as it was.', '« Si elle tombe un soir, qui s’en apercevra ? » : sa vraie crainte est dans cette question. Dans la partie 4, la personne apporte des **faits nouveaux**. Ici, il y en a deux : la voisine part, et lui aussi. Votre premier plan ne tient plus tel quel.') }),
      card(b('Welcome, check, propose', 'Accueillir, vérifier, proposer'), b('In the role play, the person may not be in your profession. In that case, leave the jargon aside, name the worry, then adapt your solution.', 'Dans le jeu de rôle, la personne peut ne pas être du métier. Dans ce cas, laissez le jargon de côté, nommez l’inquiétude, puis adaptez votre solution.'), {
        ex: [
          ['Je comprends que cela vous inquiète.', 'I understand that this worries you.'],
          ['Si je vous comprends bien, vous craignez surtout les soirées.', 'If I understand you correctly, you are mainly worried about the evenings.'],
          ['Ce que je peux vous proposer, c’est une rencontre à trois.', 'What I can suggest is a meeting between the three of us.'],
          ['Je ne peux pas vous le garantir, mais nous serons attentifs.', 'I can’t guarantee it, but we will be watchful.'],
        ],
      }),
      dlg(b('With the patient’s son', 'Avec le fils de la patiente'), b('The evaluator plays Mr Bergeron.', 'L’évaluateur joue monsieur Bergeron.'), [['Vous', 'f'], ['Monsieur Bergeron', 'm2']], [
        [1, 'Ma mère est tombée chez elle, et vous voulez la renvoyer au même endroit ?', 'My mother fell at home, and you want to send her back to the same place?'],
        [0, { options: ['Je comprends votre inquiétude. Vous craignez qu’elle retombe quand elle sera seule, c’est bien cela ?', 'La décision est prise, monsieur, et c’est le choix de votre mère. Je ne peux rien y faire.', 'Rassurez-vous, monsieur. Je vous promets que votre mère ne tombera plus jamais chez elle.'], explain: b('Name the worry. A promise that nobody can keep destroys trust. At work, you normally need the patient’s agreement before you talk about her with a relative.', 'Nommez l’inquiétude. Une promesse impossible à tenir détruit la confiance. Au travail, il faut en principe l’accord de la patiente avant de parler d’elle à un proche.') }],
        [1, 'Exactement. Et la voisine déménage à la fin du mois.', 'Exactly. And the neighbour is moving at the end of the month.'],
        [0, { options: ['Je l’ignorais, merci de me le dire. Dans ce cas, il faut prévoir autre chose.', 'Comme je vous l’ai déjà expliqué, monsieur, la voisine passera la voir tous les matins.', 'Elle aurait pu nous prévenir. Ce n’est vraiment pas sérieux de sa part.'], explain: b('A new fact: show that you have heard it and change your plan.', 'Un fait nouveau : montrez que vous l’avez entendu et changez votre plan.') }],
        [1, 'Quoi, par exemple ? Je serai à l’étranger pendant trois semaines.', 'What, for example? I’ll be abroad for three weeks.'],
        [0, { options: ['Un bouton d’appel, qu’elle porterait sur elle. Qu’en pensez-vous ?', 'Quelque chose d’autre, avec quelqu’un d’autre, si c’est possible.', 'Le mieux serait que vous annuliez tout de suite votre voyage à l’étranger.'] }],
        [1, 'Pourquoi pas. Mais elle va refuser, je la connais.', 'Maybe. But she’ll refuse, I know her.'],
        [0, 'C’est possible. J’aimerais justement que nous en parlions avec elle, tous les trois.', 'She might. That’s exactly why I’d like the three of us to talk about it with her.'],
        [1, 'D’accord. Merci de m’avoir écouté.', 'All right. Thank you for listening to me.'],
      ]),
      mc(b('Which sentence is suitable for a relative?', 'Quelle phrase convient à un proche ?'), [
        'Une spécialiste viendra voir comment rendre la salle de bain plus sûre.',
        'Une évaluation des AVQ sera réalisée en contexte domiciliaire jeudi.',
        'La cliente bénéficiera d’une mesure visant l’optimisation du domicile.',
        'On va arranger deux ou trois petites affaires là-bas, ne vous en faites pas.',
      ], { explain: b('Clear and precise, with no jargon. « Deux ou trois petites affaires » is too vague and too familiar.', 'Claire et précise, sans jargon. « Deux ou trois petites affaires », c’est trop vague et trop familier.') }),
      say('Je l’ignorais, merci de me le dire. Dans ce cas, voici ce que je vous propose.', 'I didn’t know that, thank you for telling me. In that case, here is what I suggest.'),
    ],
    [
      b('Text: situation, two or three justified measures, follow-up.', 'Texte : situation, deux ou trois mesures justifiées, suivi.'),
      b('Keep time to proofread verbs, agreements and linking words.', 'Gardez du temps pour relire les verbes, les accords et les mots de liaison.'),
      b('Role play: name the worry, take in the new fact, adapt your plan.', 'Jeu de rôle : nommer l’inquiétude, intégrer le fait nouveau, adapter le plan.'),
    ],
    [['un aménagement', b('an adaptation (of a home)', 'un changement qui rend le lieu plus pratique')], ['passer inaperçu', b('to go unnoticed', 'ne pas être remarqué')], ['ignorer', b('not to know', 'ne pas savoir')], ['faire le point', b('to take stock', 'examiner la situation ensemble')], ['un proche', b('a relative, a close friend', 'membre de la famille ou ami')]],
  ),
];
