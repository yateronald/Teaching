import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'DELF Junior and DELF Scolaire are the DELF for teenagers: the same diploma as the adult DELF, with topics from your own life. This course is for secondary school students who already manage in French and aim for B1 or B2. You practise the four papers around school, friends, phones, clothes and volunteering. At B1, you describe what happened and explain; at B2, you weigh ideas and convince. The format was checked on the France Éducation international website in December 2026. Check it again before you register.',
    'Le DELF junior et le DELF scolaire sont le DELF des adolescents : le même diplôme que pour les adultes, avec des sujets proches de vous. Ce cours s’adresse aux élèves du secondaire qui se débrouillent déjà en français et visent le B1 ou le B2. Vous travaillez les quatre épreuves autour de l’école, des amis, du téléphone, des vêtements et du bénévolat. Au B1, on raconte et on explique ; au B2, on pèse les idées et on convainc. Le format a été vérifié sur le site de France Éducation international en décembre 2026. Vérifiez-le de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Recognise a speaker’s reasons and point of view', 'Reconnaître les raisons et le point de vue de quelqu’un'),
    b('Write a B1 text of at least 160 words with an experience and an opinion', 'Écrire un texte B1 d’au moins 160 mots avec une expérience et un avis'),
    b('Write a convincing B2 letter of at least 250 words', 'Écrire une lettre B2 convaincante d’au moins 250 mots'),
    b('Solve a problem in a role play and defend an idea in a debate', 'Résoudre un problème dans un jeu de rôle et défendre une idée dans un débat'),
  ],
};

const C = 'delf-junior-b1-b2';
export default [
  lesson(C, 1, ['understand-facts-and-opinions', 'comprendre-les-faits-et-les-opinions'],
    b('Understanding: facts, reasons, opinions', 'Comprendre : faits, raisons, opinions'),
    b('At B1, find the reason. At B2, find the point of view.', 'Au B1, trouver la raison. Au B2, trouver le point de vue.'),
    [b('Know the four papers at both levels', 'Connaître les quatre épreuves aux deux niveaux'), b('Follow a story and find the reason', 'Suivre un récit et trouver la raison'), b('Hear a nuance in an opinion', 'Entendre une nuance dans une opinion')],
    13,
    [
      exam(b('The four papers', 'Les quatre épreuves'), b('Each paper is out of 25. You need **50 out of 100**, with **at least 5 in each paper**. The official candidate’s manual of July 2026 says that **two formats are in use**: in reading you may find 2 or 3 exercises, and at B2 in listening too. Train for both. In France, DELF Scolaire is for newly arrived pupils and stops at B1: for B2, ask an exam centre about DELF Junior.', 'Chaque épreuve est notée sur 25. Il faut **50 sur 100**, avec **au moins 5 à chaque épreuve**. Le manuel officiel du candidat de juillet 2026 précise que **deux formats sont en circulation** : en compréhension des écrits, vous pouvez trouver 2 ou 3 exercices, et c’est aussi le cas en compréhension de l’oral au B2. Préparez-vous aux deux. En France, le DELF scolaire est réservé aux élèves arrivés récemment et s’arrête au B1 : pour le B2, renseignez-vous sur le DELF junior dans un centre d’examen.'), {
        table: {
          head: [b('Paper', 'Épreuve'), 'B1', 'B2'],
          rows: [
            [b('Listening', 'Compréhension de l’oral'), '25 minutes', '30 minutes'],
            [b('Reading', 'Compréhension des écrits'), '45 minutes', b('1 hour', '1 heure')],
            [b('Writing', 'Production écrite'), b('45 minutes, at least 160 words', '45 minutes, 160 mots minimum'), b('1 hour, at least 250 words', '1 heure, 250 mots minimum')],
            [b('Speaking', 'Production orale'), b('15 minutes, plus 10 to prepare', '15 minutes, plus 10 de préparation'), b('20 minutes, plus 30 to prepare', '20 minutes, plus 30 de préparation')],
          ],
        },
      }),
      card(b('Listen for the turning point', 'Repérez le mot charnière'), b('At B1 the question is often **why**. At B2 it is often **what the person really thinks**. In both cases, the key comes with a small word that changes the direction of the sentence.', 'Au B1, la question est souvent **pourquoi**. Au B2, c’est souvent **ce que la personne pense vraiment**. Dans les deux cas, la clé arrive avec un petit mot qui fait basculer la phrase.'), {
        ex: [
          ['Au départ, je voulais arrêter. Finalement, j’ai continué.', 'At first I wanted to stop. In the end I carried on.'],
          ['Certes, c’est pratique, mais cela coûte cher.', 'Admittedly it is practical, but it is expensive.'],
          ['Il n’empêche que le problème reste entier.', 'The fact remains that the problem is not solved.'],
          ['À première vue, l’idée est bonne.', 'At first sight, the idea is good.'],
        ],
      }),
      hear('Au début, je me suis inscrit au club de théâtre pour faire plaisir à ma sœur. J’avais horreur de parler en public ! Finalement, j’y suis resté deux ans, parce que j’y ai rencontré mes meilleurs amis et que je suis devenu beaucoup moins timide.', b('B1. Why did he join the club?', 'B1. Pourquoi s’est-il inscrit au club ?'), [
        b('To please his sister', 'Pour faire plaisir à sa sœur'),
        b('To make new friends', 'Pour se faire des amis'),
        b('To become less shy', 'Pour devenir moins timide'),
        b('To learn to speak in public', 'Pour apprendre à parler en public'),
      ], { voice: 'm', explain: b('« Au début » gives the first reason. The friends and the confidence explain why he stayed, not why he came.', '« Au début » donne la première raison. Les amis et la confiance expliquent pourquoi il est resté, pas pourquoi il est venu.') }),
      hear('Le téléphone est désormais interdit au lycée. Certes, les élèves se parlent davantage pendant les pauses. Il n’empêche que l’interdiction ne leur apprend pas à s’en servir raisonnablement. À mon avis, on déplace le problème : il revient dès qu’ils rentrent chez eux.', b('B2. What does she think of the ban?', 'B2. Que pense-t-elle de l’interdiction ?'), [
        b('It has one benefit, but it is not enough', 'Elle a un intérêt, mais elle ne suffit pas'),
        b('It is excellent and should be extended', 'Elle est excellente et devrait être étendue'),
        b('It stops students from talking together', 'Elle empêche les élèves de se parler'),
        b('It is impossible to apply in a school', 'Elle est impossible à appliquer au lycée'),
      ], { voice: 'f2', explain: b('« Certes » concedes a point to the opposite view. « Il n’empêche que » then introduces her real opinion.', '« Certes » concède un point à l’avis contraire. « Il n’empêche que » introduit ensuite sa véritable opinion.') }),
      doc({ look: 'article', title: b('School newspaper', 'Journal du lycée'), text: 'Une friperie au lycée\n\nDepuis la rentrée, les élèves du lycée des Tilleuls peuvent acheter des vêtements d’occasion sans quitter leur établissement. L’idée est venue de Nour, en seconde. « Au départ, je voulais seulement vider mon armoire avant un déménagement, raconte-t-elle. Puis des amies m’ont apporté leurs affaires. »\n\nChaque jeudi, six bénévoles trient les habits et les vendent entre un et cinq euros. L’argent sert à financer des sorties scolaires. Certains parents étaient inquiets : ils craignaient que leurs enfants perdent du temps. Aujourd’hui, plusieurs d’entre eux viennent eux-mêmes déposer des sacs.' },
        b('B1. What did Nour want at first?', 'B1. Que voulait Nour au départ ?'), [
          b('To get rid of some clothes', 'Se débarrasser de vêtements'),
          b('To pay for a school trip', 'Payer une sortie scolaire'),
          b('To help a friend who was moving', 'Aider une amie à déménager'),
          b('To give clothes to volunteers', 'Donner des habits à des bénévoles'),
        ], { explain: b('« Au départ, je voulais seulement vider mon armoire. » The trips came later.', '« Au départ, je voulais seulement vider mon armoire. » Les sorties sont venues plus tard.') }),
      doc({ look: 'article', title: b('Opinion column', 'Chronique'), text: 'Et si les cours commençaient à neuf heures ?\n\nL’idée séduit beaucoup de lycéens : à l’adolescence, on s’endort plus tard et le réveil sonne toujours trop tôt. Commencer une heure plus tard permettrait sans doute d’arriver en classe plus attentif.\n\nEncore faudrait-il que le reste suive. À la campagne, les cars scolaires desservent plusieurs établissements et leurs horaires ne se modifient pas facilement. Quant aux entraînements sportifs, ils finiraient à la nuit tombée.\n\nLa mesure mérite donc mieux qu’un oui enthousiaste ou qu’un non de principe : elle suppose que l’on repense la journée entière, et pas seulement son début.' },
        b('B2. What is the writer’s position?', 'B2. Quelle est la position de l’auteur ?'), [
          b('A good idea, if the whole day is rethought', 'Une bonne idée, si l’on revoit toute la journée'),
          b('A good idea, to be applied everywhere at once', 'Une bonne idée, à appliquer partout dès demain'),
          b('A bad idea, because teenagers go to bed late', 'Une mauvaise idée, car les jeunes se couchent tard'),
          b('A bad idea, because sport comes before sleep', 'Une mauvaise idée, car le sport passe avant le sommeil'),
        ], { explain: b('« Encore faudrait-il que… » sets a condition. The last sentence refuses both a simple yes and a simple no.', '« Encore faudrait-il que… » pose une condition. La dernière phrase refuse à la fois le oui et le non trop simples.') }),
      sort(b('Fact or opinion?', 'Fait ou opinion ?'), [b('a fact', 'un fait'), b('an opinion', 'une opinion')], [
        ['Six bénévoles trient les vêtements le jeudi.', 0],
        ['Ce projet mérite d’être imité.', 1],
        ['La vente a rapporté trois cents euros.', 0],
        ['On devrait commencer les cours plus tard.', 1],
        ['Le car passe à sept heures dix.', 0],
        ['Il est dommage que les entraînements finissent si tard.', 1],
      ], { explain: b('« mériter de », « devrait » and « il est dommage que » express a judgement. A fact can be checked.', '« mériter de », « devrait » et « il est dommage que » expriment un jugement. Un fait, lui, peut se vérifier.') }),
      pairs(b('Match each B2 phrase with its meaning.', 'Associez chaque phrase B2 à son sens.'), [
        ['Rien ne prouve que ce soit vrai.', b('There is no evidence.', 'On n’a aucune preuve.')],
        ['Cela va de soi.', b('It is obvious.', 'C’est évident.')],
        ['Je reste sceptique.', b('I am not convinced.', 'Je ne suis pas convaincu.')],
        ['Tout dépend du contexte.', b('It is not always the same.', 'Ce n’est pas toujours pareil.')],
        ['Cela revient au même.', b('It makes no difference.', 'Il n’y a pas de différence.')],
      ]),
      gap(b('Choose the right linking word.', 'Choisissez le bon connecteur.'), 'Le téléphone est utile en cours de langue. ___, il distrait facilement. ___ l’interdire complètement, on pourrait l’autoriser à certains moments. Les élèves apprendraient ___ à s’en servir, à ___ que les règles soient claires.', ['En revanche', 'Au lieu de', 'ainsi', 'condition'], {
        choices: [['En revanche', 'Par conséquent', 'En effet'], ['Au lieu de', 'Afin de', 'Grâce à'], ['ainsi', 'quant', 'dont'], ['condition', 'raison', 'cause']],
        tr: 'The phone is useful in language lessons. On the other hand, it can easily distract you. Instead of banning it completely, we could allow it at certain times. In this way, students would learn to use it, provided that the rules are clear.',
        explain: b('« à condition que » is followed by the subjunctive: soient.', '« à condition que » est suivi du subjonctif : soient.'),
      }),
      tip(b('Ready for both formats', 'Prêt pour les deux formats'), b('Read the first line of each paper: it tells you how to answer.', 'Lisez la première ligne de chaque épreuve : elle dit comment répondre.'), {
        points: [
          b('**Boxes to tick**: one right answer. To change your mind, circle the answer you keep.', '**Cases à cocher** : une seule bonne réponse. Pour changer d’avis, entourez la réponse que vous gardez.'),
          b('**Short answers**: a word or a number is often enough. At B2, you sometimes have to reword the text.', '**Réponses courtes** : un mot ou un chiffre suffit souvent. Au B2, il faut parfois reformuler le texte.'),
          b('**True or false with proof**: copy the exact words of the text.', '**Vrai ou faux avec justification** : recopiez les mots exacts du texte.'),
          b('**Questions almost always follow the order of the document.** One exception: the first B1 reading exercise, where you compare several short texts. Answer everything, even when you are not sure.', '**Les questions suivent presque toujours l’ordre du document.** Une exception : le premier exercice de lecture du B1, où l’on compare plusieurs petits textes. Répondez à tout, même sans être sûr.'),
        ],
      }),
    ],
    [
      b('B1: find the reason. B2: find the real opinion.', 'B1 : trouver la raison. B2 : trouver l’opinion véritable.'),
      b('« Certes » concedes a point, « mais » brings in the real opinion.', '« Certes » concède un point, « mais » introduit l’avis véritable.'),
      b('Two formats are in use: read the instructions first.', 'Deux formats sont en circulation : lisez d’abord la consigne.'),
    ],
    [['une friperie', b('a second-hand clothes shop', 'magasin de vêtements d’occasion')], ['un bénévole', b('a volunteer', 'personne qui aide sans être payée')], ['certes', b('admittedly', 'c’est vrai, mais…')], ['en revanche', b('on the other hand', 'par contre, d’un autre côté')], ['desservir', b('to serve (a place)', 's’arrêter à un endroit')]],
  ),

  lesson(C, 2, ['write-at-b1-and-b2', 'ecrire-au-b1-et-au-b2'],
    b('Writing: from telling to convincing', 'Écrire : de raconter à convaincre'),
    b('A personal article at B1, a formal letter at B2: two plans you can use again.', 'Un article personnel au B1, une lettre formelle au B2 : deux plans à réutiliser.'),
    [b('See what is expected at each level', 'Voir ce qui est attendu à chaque niveau'), b('Mix an experience and an opinion', 'Mêler une expérience et un avis'), b('Build a respectful argument', 'Construire une argumentation respectueuse')],
    13,
    [
      card(b('Two levels, two aims', 'Deux niveaux, deux buts'), b('The topics are similar, but the reader does not expect the same thing.', 'Les sujets se ressemblent, mais le lecteur n’attend pas la même chose.'), {
        table: {
          head: ['', 'B1', 'B2'],
          rows: [
            [b('Your aim', 'Le but'), b('Say what happened and give your opinion', 'Raconter et donner son avis'), b('Take a position and convince', 'Prendre position et convaincre')],
            [b('Your reader', 'Le lecteur'), b('A friend, a forum, a school newspaper', 'Un ami, un forum, le journal du collège'), b('Often a person in charge', 'Souvent un responsable')],
            [b('What makes the difference', 'Ce qui fait la différence'), b('Real examples from your life', 'Des exemples vécus'), b('The other side of the question, and a proposal', 'L’avis contraire et une proposition')],
          ],
        },
      }),
      gap(b('Choose the right past tense.', 'Choisissez le bon temps du passé.'), 'Au début de l’année, je ne ___ personne et je ___ seul à la cantine. Un midi, un garçon de ma classe s’___ à côté de moi. Nous ___ de musique pendant une heure.', ['connaissais', 'mangeais', 'est assis', 'avons parlé'], {
        choices: [['connaissais', 'connais', 'connaîtrai'], ['mangeais', 'mange', 'mangerai'], ['est assis', 'asseyait', 'assoit'], ['avons parlé', 'parlions', 'parlerons']],
        tr: 'At the start of the year I knew nobody and I ate alone in the canteen. One lunchtime, a boy from my class sat down next to me. We talked about music for an hour.',
        explain: b('The situation is in the imparfait. « Un midi » opens the events: passé composé.', 'La situation est à l’imparfait. « Un midi » ouvre les événements : passé composé.'),
      }),
      write(b('B1 task (160 to 200 words)', 'Tâche B1 (160 à 200 mots)'), b('Your school organised a « week without screens ». Write an article for the school newspaper. Describe what you did, say how you felt and give your opinion on this kind of week.', 'Votre collège a organisé une « semaine sans écran ». Écrivez un article pour le journal du collège. Racontez ce que vous avez fait, dites ce que vous avez ressenti et donnez votre avis sur ce type de semaine.'), 160, 200, [
        b('A title and a first sentence that gives the subject', 'Un titre et une première phrase qui annonce le sujet'),
        b('Three events, with feelings', 'Trois événements, avec des sentiments'),
        b('An opinion with a reason and an example', 'Un avis avec une raison et un exemple'),
        b('A proposal or a question to end', 'Une proposition ou une question pour finir'),
      ], 'Une semaine sans écran : et si on essayait ?\n\nLe mois dernier, notre collège a organisé une semaine sans écran. Au départ, je n’étais pas du tout enthousiaste, parce que je discute tous les soirs avec mes amis sur mon téléphone.\n\nLe premier jour, je m’ennuyais et je regardais l’heure sans arrêt. Le mardi, j’ai ressorti un vieux jeu de société et j’ai joué avec mon petit frère jusqu’au dîner. Il était ravi ! Le jeudi, je suis allée courir avec ma voisine, que je connaissais à peine. À la fin de la semaine, je dormais mieux et j’avais terminé un roman.\n\nÀ mon avis, cette expérience est utile, car elle nous aide à comprendre nos habitudes. Par exemple, je prenais souvent mon téléphone seulement par ennui. C’est vrai que c’est difficile quand on a des devoirs en ligne. C’est pourquoi je propose une seule soirée sans écran par semaine : ce serait plus réaliste et on pourrait la passer ensemble.\n\nEt vous, êtes-vous prêts à essayer ?', { phrases: ['Au départ, je n’étais pas…', 'À la fin de la semaine, …', 'C’est pourquoi je propose…'] }),
      tip(b('Your time', 'Votre temps'), b('**B1, 45 minutes**: about 10 for ideas, 30 for writing, 5 for checking. **B2, 1 hour**: about 15 for the plan, 35 for writing, 10 for checking. Write the number of words at the bottom of your text. The draft is not marked.', '**B1, 45 minutes** : environ 10 pour les idées, 30 pour écrire, 5 pour relire. **B2, 1 heure** : environ 15 pour le plan, 35 pour écrire, 10 pour relire. Notez le nombre de mots en bas du texte. Le brouillon n’est pas corrigé.')),
      card(b('A B2 letter in five moves', 'Une lettre B2 en cinq temps'), b('You disagree with a decision. First show that you understand the person who made it, then ask for something else.', 'Vous n’êtes pas d’accord avec une décision. Montrez d’abord que vous comprenez la personne qui l’a prise, puis demandez autre chose.'), {
        ex: [
          ['Je me permets de vous écrire au sujet du voyage de fin d’année.', b('I am writing to you about the end-of-year trip. (subject)', 'le sujet')],
          ['Nous partageons votre inquiétude.', b('We share your concern. (understanding)', 'la compréhension')],
          ['Cependant, cette décision nous semble excessive.', b('However, this decision seems excessive to us. (position)', 'la position')],
          ['Nous pourrions choisir une destination accessible en train.', b('We could choose a place that can be reached by train. (proposal)', 'la proposition')],
          ['Nous serions heureux de vous présenter ce projet.', b('We would be happy to present this project to you. (request)', 'la demande')],
        ],
      }),
      sort(b('What is each sentence for?', 'À quoi sert chaque phrase ?'), [b('an argument', 'un argument'), b('an example', 'un exemple'), b('a concession', 'une concession'), b('a proposal', 'une proposition')], [
        ['Ce voyage renforce les liens entre les élèves.', 0],
        ['L’an dernier, deux classes ont ainsi monté une pièce.', 1],
        ['Certes, le train coûte parfois plus cher.', 2],
        ['Nous pourrions organiser une vente de gâteaux.', 3],
        ['Il est vrai que la préparation prend du temps.', 2],
        ['Chaque classe pourrait trouver un partenaire.', 3],
      ]),
      mc(b('You write to the headteacher. Which sentence has the right tone?', 'Vous écrivez au chef d’établissement. Quelle phrase a le ton juste ?'), [
        'Nous souhaiterions vous rencontrer afin d’en parler.',
        'On voudrait bien te voir pour en parler un peu.',
        'Vous devez nous recevoir cette semaine sans faute.',
        'Il faut absolument qu’on se voie, c’est super urgent.',
      ], { explain: b('The conditional « souhaiterions » and « vous » are polite. An order, « tu » or a casual word like « super » does not suit a letter to a headteacher.', 'Le conditionnel « souhaiterions » et « vous » sont polis. Un ordre, le tutoiement ou un mot familier comme « super » ne conviennent pas dans une lettre à un chef d’établissement.') }),
      ord(P.order, 'Bien que cette mesure soit utile, elle ne suffit pas.', { tr: 'Although this measure is useful, it is not enough.', explain: b('« Bien que » is followed by the subjunctive: soit.', '« Bien que » est suivi du subjonctif : soit.') }),
      write(b('B2 task (250 to 300 words)', 'Tâche B2 (250 à 300 mots)'), b('Your school wants to cancel the end-of-year trip in order to pollute less. You are a class representative. Write a formal letter to the headteacher: show that you understand the reason, defend the trip and propose a solution.', 'Votre lycée veut supprimer le voyage de fin d’année pour moins polluer. Vous êtes délégué ou déléguée de classe. Écrivez une lettre formelle à la proviseure : montrez que vous comprenez la raison, défendez le voyage et proposez une solution.'), 250, 300, [
        b('An opening and an ending for a formal letter', 'Une formule d’appel et une formule de politesse'),
        b('Two arguments, with a precise example', 'Deux arguments, avec un exemple précis'),
        b('A concession: Certes… Toutefois…', 'Une concession : Certes… Toutefois…'),
        b('A realistic proposal', 'Une proposition réaliste'),
      ], 'Madame la Proviseure,\n\nAu nom des délégués de première, je me permets de vous écrire au sujet du voyage de fin d’année, que la direction envisage de supprimer pour des raisons écologiques.\n\nNous partageons votre inquiétude. Faire voyager cent vingt élèves en avion pour quatre jours n’est pas raisonnable, et un lycée qui parle d’environnement en classe doit montrer l’exemple.\n\nCependant, supprimer complètement ce voyage nous semble excessif. D’abord, pour certains d’entre nous, c’est la seule occasion de découvrir une autre région. L’un de mes camarades, par exemple, n’avait jamais vu la mer avant la sortie de l’an dernier. Ensuite, bien que quatre jours paraissent peu de chose, ce séjour change l’ambiance d’une classe : des élèves qui ne se parlaient pas reviennent amis, et les professeurs le remarquent aussi.\n\nIl existe pourtant des solutions. Nous pourrions choisir une destination accessible en train, à moins de quatre heures du lycée. Le groupe logerait dans une auberge de jeunesse et mangerait des produits locaux. De plus, chaque classe pourrait préparer une activité utile, comme le nettoyage d’une plage. Le voyage deviendrait ainsi un véritable projet, au lieu d’être une simple récompense.\n\nCertes, le train coûte parfois plus cher que l’avion. Toutefois, une vente de gâteaux et une demande d’aide à la région permettraient de réduire la différence.\n\nNous serions heureux de vous présenter ce projet lors d’un rendez-vous, avant les vacances d’hiver si cela vous convient.\n\nDans l’attente de votre réponse, je vous prie d’agréer, Madame la Proviseure, mes salutations respectueuses.\n\nSacha Morel, pour les délégués de première', {
        phrases: ['Je me permets de vous écrire au sujet de…', 'Certes, … Toutefois, …', 'Nous pourrions…'],
        modelNote: b('Notice the order: understanding first, then the position, then a solution with details.', 'Observez l’ordre : d’abord la compréhension, puis la position, puis une solution avec des détails.'),
      }),
      trap(b('Never sign with your real name', 'Ne signez jamais de votre vrai nom'), b('The papers are anonymous. In your letter or article, the rules ask you to use an **invented name**. Choose one before the exam, so that you do not waste time.', 'Les copies sont anonymes. Dans votre lettre ou votre article, le règlement demande d’utiliser un **nom inventé**. Choisissez-le avant l’examen pour ne pas perdre de temps.')),
    ],
    [
      b('B1: an experience, feelings, an opinion.', 'B1 : une expérience, des sentiments, un avis.'),
      b('B2: understand, take a position, propose.', 'B2 : comprendre, prendre position, proposer.'),
      b('Sign with an invented name.', 'Signez avec un nom inventé.'),
    ],
    [['envisager de', b('to consider doing', 'penser à faire quelque chose, sans avoir encore décidé')], ['un délégué', b('a class representative', 'élève qui parle au nom de sa classe')], ['s’ennuyer', b('to be bored', 'ne rien trouver d’intéressant à faire')], ['à peine', b('hardly', 'presque pas')], ['une auberge de jeunesse', b('a youth hostel', 'logement simple pour les jeunes')]],
  ),

  lesson(C, 3, ['speak-at-b1-and-b2', 'parler-au-b1-et-au-b2'],
    b('Speaking: from the role play to the debate', 'Parler : du jeu de rôle au débat'),
    b('Solve a small problem at B1, defend an idea in front of two examiners at B2.', 'Résoudre un petit problème au B1, défendre une idée devant deux examinateurs au B2.'),
    [b('Negotiate with a friend', 'Négocier avec un ami'), b('Turn a document into a question', 'Tirer une question d’un document'), b('Answer an objection', 'Répondre à une objection')],
    13,
    [
      exam(b('How the oral is organised', 'Le déroulement de l’oral'), b('You are alone with two examiners. For the prepared part, and for the role play at B1, you draw two topics and keep one.', 'Vous êtes seul devant deux examinateurs. Pour la partie préparée, et pour le jeu de rôle au B1, vous tirez deux sujets au sort et vous en gardez un.'), {
        table: {
          head: [b('Level', 'Niveau'), b('Part', 'Partie'), b('Length', 'Durée'), b('Preparation', 'Préparation')],
          rows: [
            ['B1', b('1. Interview about you', '1. Entretien sur vous'), b('2 to 3 minutes', '2 à 3 minutes'), b('no', 'non')],
            ['B1', b('2. Role play: a problem to solve', '2. Jeu de rôle : un problème à résoudre'), b('3 to 4 minutes', '3 à 4 minutes'), b('no', 'non')],
            ['B1', b('3. Your point of view on a short text', '3. Votre point de vue sur un texte court'), b('5 to 7 minutes', '5 à 7 minutes'), '10 minutes'],
            ['B2', b('1. Your argued point of view', '1. Votre point de vue argumenté'), b('5 to 7 minutes', '5 à 7 minutes'), '30 minutes'],
            ['B2', b('2. Debate with the examiners', '2. Débat avec les examinateurs'), b('10 to 13 minutes', '10 à 13 minutes'), b('no', 'non')],
          ],
        },
      }),
      card(b('B1: solve the problem together', 'B1 : résoudre le problème ensemble'), b('The scene comes from daily life, but something unexpected has happened. Explain the problem, suggest a solution, listen, adapt. You may insist, but stay pleasant. Check which role the examiner is playing: **tu** for a friend, **vous** for an adult.', 'La scène se passe dans la vie quotidienne, mais il y a un imprévu. Expliquez le problème, proposez une solution, écoutez, adaptez-vous. Vous pouvez insister, mais restez agréable. Vérifiez quel rôle joue l’examinateur : **tu** pour un ami, **vous** pour un adulte.'), {
        ex: [
          ['Et si on trouvait une autre solution ?', 'What if we found another solution?'],
          ['Je te propose de partager les frais.', 'I suggest that we share the costs.'],
          ['Je comprends, mais ça ne m’arrange pas du tout.', 'I understand, but that does not suit me at all.'],
          ['D’accord, à condition que tu me préviennes avant.', 'OK, provided that you let me know in advance.'],
        ],
      }),
      dlg(b('B1: the broken camera', 'B1 : l’appareil photo cassé'), b('You lent your camera to a friend. The examiner plays the friend.', 'Vous avez prêté votre appareil photo à un ami. L’examinateur joue l’ami.'), [['Vous', 'f'], ['L’ami', 'm']], [
        [1, 'Salut… Écoute, je suis vraiment désolé. Ton appareil photo est tombé dans l’escalier.', 'Hi… Listen, I am really sorry. Your camera fell down the stairs.'],
        [0, { options: ['Oh non ! J’en ai besoin samedi pour mon exposé. Comment on peut faire ?', 'Oh non ! Je l’avais acheté dans une petite boutique du centre-ville.', 'Ce n’est pas grave du tout. Bon, je dois rentrer, à plus tard !'], explain: b('You react, you explain the problem and you open the discussion.', 'Vous réagissez, vous expliquez le problème et vous ouvrez la discussion.') }],
        [1, 'Je peux payer, mais je n’ai pas beaucoup d’argent en ce moment.', 'I can pay, but I do not have much money at the moment.'],
        [0, { options: ['Je comprends. Et si on demandait d’abord le prix de la réparation ?', 'Je comprends. Et si on allait plutôt au cinéma ce soir ?', 'Tant pis pour toi ! Tu me donnes deux cents euros demain.'], explain: b('« Et si on » + imparfait makes a suggestion, and this one deals with the problem. The cinema is off topic, and an order would block the discussion.', '« Et si on » + imparfait fait une proposition, et celle-ci répond au problème. Le cinéma est hors sujet, et un ordre bloquerait la discussion.') }],
        [1, 'Bonne idée, mais il ne sera jamais prêt pour samedi.', 'Good idea, but it will never be ready for Saturday.'],
        [0, { options: ['C’est vrai. Tu pourrais demander à ta sœur de me prêter le sien ?', 'C’est vrai. Samedi, je fais mon exposé sur les volcans.', 'C’est faux. Les réparations sont toujours très rapides.'], explain: b('You accept the point, then you look for something else.', 'Vous acceptez l’argument, puis vous cherchez autre chose.') }],
        [1, 'D’accord, je l’appelle tout de suite. Et je paierai la réparation petit à petit.', 'OK, I will call her right away. And I will pay for the repair bit by bit.'],
        [0, 'Ça me va. Merci, c’est gentil.', 'That suits me. Thanks, that’s kind of you.'],
      ]),
      pairs(b('What does each sentence do?', 'Que fait chaque phrase ?'), [
        ['Et si on demandait à ton cousin ?', b('suggests', 'propose')],
        ['Tu as raison sur ce point.', b('concedes', 'concède')],
        ['Je tiens vraiment à y aller.', b('insists', 'insiste')],
        ['Si j’ai bien compris, tu es libre jeudi ?', b('checks', 'vérifie')],
        ['Non merci, ça ne me dit rien.', b('refuses', 'refuse')],
      ]),
      card(b('B2: from the document to a real question', 'B2 : du document à une vraie question'), b('The document is short. Do not repeat it. Find the **question** behind it: two reasonable people must be able to answer differently. Then announce two or three parts.', 'Le document est court. Ne le répétez pas. Cherchez la **question** qu’il pose : deux personnes raisonnables doivent pouvoir y répondre différemment. Annoncez ensuite deux ou trois parties.'), {
        ex: [
          ['Le document porte sur les notes à l’école.', 'The document is about marks at school.'],
          ['On peut se demander si les notes aident vraiment à progresser.', 'We may wonder whether marks really help students to improve.'],
          ['Je parlerai d’abord de leurs avantages, puis de leurs limites.', 'I will first talk about their advantages, then about their limits.'],
        ],
      }),
      doc({ look: 'article', title: b('Topic for the oral', 'Sujet d’oral'), text: 'Bénévolat : dix heures pour tous ?\n\nDans certains lycées, on envisage de demander à chaque élève dix heures de bénévolat par an : aide aux devoirs, visites dans une maison de retraite, nettoyage d’une rivière. Les partisans du projet y voient une école de la solidarité. Ses adversaires répondent qu’un geste imposé n’a plus rien de généreux.' },
        b('Which question would open the best talk?', 'Quelle question ouvrirait le meilleur exposé ?'), [
          'Peut-on apprendre la solidarité en l’imposant ?',
          'Combien d’heures de bénévolat font les lycéens ?',
          'Pourquoi faut-il nettoyer les rivières de France ?',
          'Où les élèves préfèrent-ils faire du bénévolat ?',
        ], { explain: b('It takes the conflict of the text: solidarity against obligation. The others ask for information, not for an opinion.', 'Elle reprend le conflit du texte : la solidarité contre l’obligation. Les autres demandent une information, pas une opinion.') }),
      hear('Le document que j’ai choisi porte sur le bénévolat au lycée. On peut se demander si la solidarité s’apprend sous la contrainte. Je montrerai d’abord ce que cette expérience apporte aux élèves, puis j’expliquerai pourquoi je préférerais qu’on l’encourage sans l’imposer.', b('What will this student defend?', 'Que va défendre cet élève ?'), [
        b('Volunteering that is free but encouraged', 'Un bénévolat libre, mais encouragé'),
        b('Volunteering that is compulsory for all', 'Un bénévolat obligatoire pour tous'),
        b('Volunteering for older students only', 'Un bénévolat réservé aux plus âgés'),
        b('No volunteering during the school year', 'Aucun bénévolat pendant l’année'),
      ], { voice: 'm2', explain: b('« qu’on l’encourage sans l’imposer »: the position comes at the end of the plan.', '« qu’on l’encourage sans l’imposer » : la position arrive à la fin du plan.') }),
      dlg(b('B2: the debate', 'B2 : le débat'), b('The examiner questions your position on volunteering.', 'L’examinatrice discute votre position sur le bénévolat.'), [['Vous', 'm2'], ['L’examinatrice', 'f2']], [
        [1, 'Vous refusez l’obligation. Mais sans obligation, qui fera du bénévolat ?', 'You reject the obligation. But without it, who will volunteer?'],
        [0, { options: ['La question se pose. Cela dit, beaucoup de jeunes s’engagent quand le projet est concret.', 'Vous avez raison, je change d’avis : il faut obliger tout le monde.', 'Je l’ai déjà dit dans mon exposé : le bénévolat ne doit pas être obligatoire.'], explain: b('Take the objection seriously, then move your idea forward. Do not give up and do not repeat.', 'Prenez l’objection au sérieux, puis faites avancer votre idée. N’abandonnez pas et ne vous répétez pas.') }],
        [1, 'Avez-vous un exemple ?', 'Do you have an example?'],
        [0, { options: ['Oui. Dans mon club, trois joueurs aident les plus petits à faire leurs devoirs.', 'Oui, il y a énormément d’exemples dans tous les pays du monde.', 'Non, mais tout le monde sait bien que les jeunes sont généreux.'], explain: b('A precise example is worth more than « tout le monde sait ».', 'Un exemple précis vaut mieux que « tout le monde sait ».') }],
        [1, 'Trois joueurs, ce n’est pas la majorité…', 'Three players is not the majority…'],
        [0, { options: ['En effet. C’est pourquoi le lycée devrait mieux faire connaître ces actions.', 'En effet. Alors mon exemple est mauvais, je préfère changer de sujet.', 'Si, c’est la majorité, parce que les autres joueurs sont souvent absents.'], explain: b('« En effet » accepts the fact. « C’est pourquoi » turns it into an argument for you.', '« En effet » accepte le fait. « C’est pourquoi » en fait un argument pour vous.') }],
        [1, 'Et ceux qui n’ont pas de temps libre ?', 'And those who have no free time?'],
        [0, 'Vous touchez un point sensible. Il faudrait proposer des actions courtes, pendant la journée de cours.', 'You raise a sensitive point. We should offer short activities during the school day.'],
        [1, 'Je vous remercie.', 'Thank you.'],
      ]),
      say('Je comprends votre point de vue. Toutefois, obliger quelqu’un à être généreux me paraît contradictoire.', 'I understand your point of view. However, forcing someone to be generous seems contradictory to me.'),
      gap(b('Complete with the subjunctive.', 'Complétez avec le subjonctif.'), 'Il faudrait que chaque élève ___ (pouvoir) choisir son association. Bien que ce ___ (être) plus difficile à organiser, je préfère qu’on ___ (faire) confiance aux jeunes.', ['puisse', 'soit', 'fasse'], { tr: 'Each student should be able to choose their own charity. Although it is harder to organise, I prefer to trust young people.', explain: b('« il faudrait que », « bien que » and « je préfère que » all take the subjunctive.', '« il faudrait que », « bien que » et « je préfère que » demandent tous le subjonctif.') }),
      trap(b('Notes, not a script', 'Des notes, pas un texte'), b('If you write full sentences during the preparation, you will read them, and the examiners will hear it. Write **one line** for the question, **three key words** for each part and **one example** for each idea. Look at the examiners, not at your notes.', 'Si vous écrivez des phrases entières pendant la préparation, vous allez les lire, et cela s’entendra. Notez **une ligne** pour la question, **trois mots clés** par partie et **un exemple** par idée. Regardez les examinateurs, pas votre feuille.')),
    ],
    [
      b('B1: react, propose, adapt.', 'B1 : réagir, proposer, s’adapter.'),
      b('B2: ask a question that has two possible answers.', 'B2 : poser une question qui a deux réponses possibles.'),
      b('Take the objection seriously, then move your idea forward.', 'Prenez l’objection au sérieux, puis faites avancer votre idée.'),
    ],
    [['le bénévolat', b('volunteering', 'travail gratuit pour aider')], ['prêter', b('to lend', 'donner pour un temps')], ['sous la contrainte', b('under pressure, by force', 'quand on est obligé')], ['un exposé', b('a talk, a presentation', 'présentation orale d’un sujet')], ['tenir à', b('to really want to, to care about', 'vouloir vraiment, être attaché à')]],
  ),
];
