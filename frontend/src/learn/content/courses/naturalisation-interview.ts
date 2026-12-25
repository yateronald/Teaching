import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'After the language test and the civic exam comes a step that many candidates worry about: the interview at the prefecture. An official checks your file, listens to your story and makes sure that you share the principles of the Republic. There is no official list of questions, so this course teaches you to speak in your own words: tell your story, explain why you want to become French, say what laïcité and equality mean to you. It is language preparation, not legal advice. Procedure checked on service-public.gouv.fr in December 2026.',
    'Après le test de langue et l’examen civique vient une étape que beaucoup de candidats redoutent : l’entretien à la préfecture. Un agent vérifie votre dossier, écoute votre histoire et s’assure que vous partagez les principes de la République. Il n’existe pas de liste officielle de questions. Ce cours vous apprend donc à parler avec vos propres mots : raconter votre parcours, expliquer pourquoi vous voulez devenir français, dire ce que la laïcité et l’égalité représentent pour vous. C’est une préparation linguistique, pas un conseil juridique. Procédure vérifiée sur service-public.gouv.fr en décembre 2026.',
  ),
  outcomes: [
    b('Know the steps of the interview and what to bring', 'Connaître le déroulement de l’entretien et les documents à apporter'),
    b('Tell your story clearly in two minutes', 'Raconter votre parcours clairement, en deux minutes'),
    b('Explain your reasons with sincerity and precision', 'Expliquer vos motivations avec sincérité et précision'),
    b('Speak about the values of the Republic with real examples', 'Parler des valeurs de la République avec des exemples concrets'),
  ],
};

const C = 'naturalisation-interview';
export default [
  lesson(C, 1, ['what-happens-at-the-interview', 'le-deroulement-de-l-entretien'],
    b('What happens at the interview', 'Le déroulement de l’entretien'),
    b('Before, during and after: arrive prepared, with the right documents and the right tone.', 'Avant, pendant, après : arriver préparé, avec les bons documents et le bon ton.'),
    [b('Understand the purpose', 'Comprendre le but'), b('Prepare your documents', 'Préparer ses documents'), b('Start and end politely', 'Commencer et finir avec courtoisie')],
    13,
    [
      exam(b('Why this interview?', 'Pourquoi cet entretien ?'), b('For naturalisation by decree, the prefecture checks your **assimilation à la communauté française**: you have passed the civic exam, you speak French at level B2, and you **share the principles and values** of the Republic. The questions are about **you**, your file and your life in France. The official page gives no list of questions and does not say how long the interview lasts.', 'Pour la naturalisation par décret, la préfecture vérifie votre **assimilation à la communauté française** : vous avez réussi l’examen civique, vous parlez français au niveau B2 et vous **partagez les principes et les valeurs** de la République. Les questions portent sur **vous**, votre dossier et votre vie en France. La page officielle ne donne ni liste de questions ni durée.')),
      card(b('Four moments', 'Quatre moments'), b('Interviews differ from one prefecture to another, but they generally include these four moments.', 'Les entretiens varient d’une préfecture à l’autre, mais on y retrouve en général ces quatre moments.'), {
        points: [
          b('**1. The welcome**: identity, original documents.', '**1. L’accueil** : identité, documents originaux.'),
          b('**2. The file**: work, income, family, addresses, trips.', '**2. Le dossier** : travail, revenus, famille, adresses, voyages.'),
          b('**3. You and France**: your story, your reasons, your activities, the values.', '**3. Vous et la France** : votre parcours, vos motivations, vos activités, les valeurs.'),
          b('**4. The end**: you must sign the **Charte des droits et devoirs du citoyen français**.', '**4. La fin** : vous devez signer la **Charte des droits et devoirs du citoyen français**.'),
        ],
      }),
      doc({ look: 'letter', title: b('Invitation to the interview', 'Convocation'), text: 'Madame Okafor,\n\nVotre demande de naturalisation est recevable. Vous êtes convoquée à un entretien le mardi 9 mars à 10 h 15, à la préfecture, bureau 214.\n\nVous devez présenter les originaux des documents transmis en ligne, ainsi que vos trois derniers bulletins de paie.\n\nEn cas d’empêchement, prévenez-nous par écrit dès que possible. Toute absence sans motif légitime peut entraîner le classement sans suite de votre demande.' },
        b('What happens if she does not come and gives no reason?', 'Que se passe-t-il si elle ne vient pas, sans explication ?'), [
          b('The prefecture can close her application', 'La préfecture peut arrêter d’étudier sa demande'),
          b('She automatically gets another date', 'Elle reçoit automatiquement une autre date'),
          b('She becomes French later', 'Elle devient française plus tard'),
          b('She pays a fine', 'Elle paie une amende'),
        ], { explain: b('« Classement sans suite » = the administration stops examining the file, without giving a decision.', '« Classement sans suite » = l’administration arrête d’étudier le dossier, sans donner de décision.') }),
      doc({ look: 'letter', title: b('Invitation to the interview', 'Convocation'), text: 'Vous devez présenter les originaux des documents transmis en ligne, ainsi que vos trois derniers bulletins de paie.' },
        b('What must she bring?', 'Que doit-elle apporter ?'), [
          b('The originals and three payslips', 'Les originaux et trois bulletins de paie'),
          b('Copies of all the documents', 'Des copies de tous les documents'),
          b('Only her passport and a photo', 'Seulement son passeport et une photo'),
          b('Nothing, everything is already online', 'Rien, car tout est déjà en ligne'),
        ], { explain: b('« Les originaux » are the real documents, not copies. « Ainsi que » means « and also ».', '« Les originaux » sont les vrais documents, pas des copies. « Ainsi que » veut dire « et aussi ».') }),
      sort(b('Good idea or bad idea?', 'Bonne ou mauvaise idée ?'), [b('good idea', 'bonne idée'), b('bad idea', 'mauvaise idée')], [
        ['relire son dossier la veille', 0],
        ['apprendre un discours par cœur', 1],
        ['classer ses originaux dans l’ordre', 0],
        ['cacher un changement d’emploi', 1],
        ['dire que l’on ne sait pas, puis proposer une idée', 0],
        ['répondre à la place de son conjoint', 1],
      ]),
      trap(b('Be accurate about your own life', 'Soyez précis quand vous parlez de votre vie'), b('The official has your file open. A wrong date can look like a lie. Before the interview, write down your **arrival date**, your **addresses**, your **jobs** and your **trips abroad**. If your situation changes after you apply, report it at once in your online account, with the documents, then mention it again on the day: « Depuis le dépôt de mon dossier, j’ai changé d’employeur. »', 'L’agent a votre dossier sous les yeux. Une date fausse peut passer pour un mensonge. Avant l’entretien, notez votre **date d’arrivée**, vos **adresses**, vos **emplois** et vos **voyages à l’étranger**. Si votre situation change après le dépôt, signalez-le tout de suite dans votre espace en ligne, avec les justificatifs, puis rappelez-le le jour de l’entretien : « Depuis le dépôt de mon dossier, j’ai changé d’employeur. »')),
      dlg(b('The first minute', 'La première minute'), b('Office 214, 10.15 a.m.', 'Bureau 214, 10 h 15.'), [['Madame Okafor', 'f'], ['L’agent', 'm']], [
        [1, 'Bonjour madame, installez-vous. Vous avez vos documents originaux ?', 'Good morning, please have a seat. Do you have your original documents?'],
        [0, { options: ['Bonjour monsieur. Oui, les voici, ils sont classés dans l’ordre du dossier.', 'Bonjour. Oui, tout est dans ce sac, vous pouvez chercher ce qu’il vous faut.', 'Bonjour. Non, je vous ai déjà tout envoyé par Internet, regardez votre écran.'] }],
        [1, 'Merci. Votre situation a-t-elle changé depuis le dépôt de la demande ?', 'Thank you. Has your situation changed since you applied?'],
        [0, { options: ['Oui, j’ai signé un CDI en janvier. Voici mon contrat.', 'Non, enfin si, mais ce n’est pas très important, je crois.', 'Je préfère ne pas en parler aujourd’hui, si c’est possible.'], explain: b('Say it clearly and give the proof. A change like this must also be reported in your online account when it happens.', 'Dites-le clairement et montrez la preuve. Un tel changement doit aussi être signalé dans votre espace en ligne, dès qu’il arrive.') }],
        [1, 'Très bien. Parlons un peu de vous.', 'Very good. Let’s talk about you a little.'],
        [0, 'Avec plaisir.', 'With pleasure.'],
      ]),
      tip(b('Becoming French through marriage', 'Devenir français par mariage'), b('That is a different procedure, called **une déclaration**. There is no civic exam, but level B2 is required, and both spouses are called to the interview. The language work in lessons 2 and 3 is useful for you too.', 'C’est une autre procédure, appelée **une déclaration**. Il n’y a pas d’examen civique, mais le niveau B2 est exigé et les deux époux sont convoqués à l’entretien. Le travail de langue des leçons 2 et 3 vous sera utile aussi.')),
      gap(P.complete, 'Depuis le ___ de mon dossier, ma situation a changé : j’ai signé un ___ à durée indéterminée.', ['dépôt', 'contrat']),
    ],
    [
      b('The interview checks your file and your adherence to the values of the Republic.', 'L’entretien vérifie votre dossier et votre adhésion aux valeurs de la République.'),
      b('Bring the originals, arrive early, know your dates.', 'Apportez les originaux, arrivez en avance, connaissez vos dates.'),
      b('At the end, you sign the Charter.', 'À la fin, vous signez la Charte.'),
    ],
    [['recevable', b('admissible (the file can be examined)', 'qui peut être étudié')], ['un empêchement', b('something that prevents you from coming', 'raison qui empêche de venir')], ['le dépôt du dossier', b('the submission of the file', 'le moment où l’on envoie la demande')], ['classer sans suite', b('to close without a decision', 'arrêter l’étude du dossier')]],
  ),

  lesson(C, 2, ['tell-your-story', 'raconter-son-parcours'],
    b('Tell your story', 'Raconter son parcours'),
    b('Your story, your work, your ties with France, and the big question: why become French?', 'Votre parcours, votre travail, vos liens avec la France, et la grande question : pourquoi devenir français ?'),
    [b('Build a two-minute story', 'Construire un récit de deux minutes'), b('Go beyond the facts', 'Aller au-delà des faits'), b('Answer « Pourquoi ? » sincerely', 'Répondre à « Pourquoi ? » avec sincérité')],
    13,
    [
      card(b('A story in four sentences', 'Un parcours en quatre phrases'), b('Start from this outline, then add details if the official asks.', 'Partez de ce plan, puis ajoutez des détails si l’agent vous interroge.'), {
        table: {
          head: [b('Step', 'Étape'), b('Useful words', 'Mots utiles')],
          rows: [
            [b('Arrival', 'L’arrivée'), 'Je suis arrivé(e) en France en 2016 pour…'],
            [b('First steps', 'Les débuts'), 'Au début, j’ai… Ce qui m’a aidé(e), c’est…'],
            [b('Today', 'Aujourd’hui'), 'Aujourd’hui, je travaille comme… et je suis engagé(e) dans…'],
            [b('Tomorrow', 'Demain'), 'Je me projette ici : …'],
          ],
        },
      }),
      gap(P.completeText, 'Je suis arrivée en France ___ 2016 pour mes études. ___ début, je ne connaissais personne. Ce ___ m’a aidée, c’est une association de mon quartier. Aujourd’hui, je travaille ___ comptable et je me sens chez moi.', ['en', 'Au', 'qui', 'comme'], {
        choices: [['en', 'dans', 'à'], ['Au', 'Le', 'En'], ['qui', 'que', 'dont'], ['comme', 'pour', 'chez']],
        tr: 'I came to France in 2016 for my studies. At first, I knew nobody. What helped me was an association in my neighbourhood. Today, I work as an accountant and I feel at home.',
      }),
      card(b('« Pourquoi voulez-vous devenir français ? »', '« Pourquoi voulez-vous devenir français ? »'), b('Expect this question. A practical reason alone (« pour voyager plus facilement ») is honest, but it says little about you. Combine three things: **a tie, a value, a project**.', 'Attendez-vous à cette question. Une raison pratique seule (« pour voyager plus facilement ») est honnête, mais elle en dit peu sur vous. Réunissez trois choses : **un lien, une valeur, un projet**.'), {
        ex: [
          ['Mes enfants sont nés ici et toute notre vie s’est construite dans cette ville.', 'My children were born here and our whole life has been built in this town. (tie)'],
          ['Je suis attachée à l’égalité entre les femmes et les hommes, que je vis tous les jours.', 'I care deeply about equality between women and men, which I experience every day. (value)'],
          ['Je voudrais voter et participer pleinement à la vie de mon pays.', 'I would like to vote and take a full part in the life of my country. (project)'],
        ],
      }),
      sort(b('Tie, value or project?', 'Lien, valeur ou projet ?'), [b('a tie', 'un lien'), b('a value', 'une valeur'), b('a project', 'un projet')], [
        ['Mes enfants vont à l’école ici.', 0],
        ['Je veux pouvoir voter.', 2],
        ['Je tiens à la liberté de conscience.', 1],
        ['J’ai enterré mon père dans cette ville.', 0],
        ['J’aimerais devenir pompier volontaire.', 2],
        ['La même loi pour tous, cela compte pour moi.', 1],
      ]),
      mc(b('Which answer is the most convincing?', 'Quelle réponse est la plus convaincante ?'), [
        'Je vis ici depuis douze ans, j’y élève mes enfants, et je voudrais participer aux décisions en votant.',
        'La France est le plus beau pays du monde, j’aime tout ici : la cuisine, les villes et les paysages.',
        'C’est plus simple pour les papiers, et je pourrai voyager plus facilement avec ma famille.',
        'Je ne sais pas très bien, mais mon frère est déjà français et il en est content.',
      ], { explain: b('Concrete, personal, turned towards the future.', 'Concret, personnel, tourné vers l’avenir.') }),
      write(b('Write your answer (80 to 130 words)', 'Écrivez votre réponse (80 à 130 mots)'), b('« Pourquoi souhaitez-vous devenir français ou française ? » Write what you would like to say, with a tie, a value and a project. Then practise saying it without reading.', '« Pourquoi souhaitez-vous devenir français ou française ? » Écrivez ce que vous aimeriez dire, avec un lien, une valeur et un projet. Entraînez-vous ensuite à le dire sans lire.'), 80, 130, [
        b('A tie with France, with a precise detail', 'Un lien avec la France, avec un détail précis'),
        b('A value, with an example from your life', 'Une valeur, avec un exemple vécu'),
        b('A project as a citizen', 'Un projet de citoyen'),
        b('Your own words, not a recited text', 'Vos propres mots, pas un texte récité'),
      ], 'Je vis à Angers depuis onze ans. J’y suis arrivé pour travailler dans une exploitation horticole, et j’y ai rencontré ma femme. Nos deux filles sont nées ici et chantent des comptines que je ne connaissais pas : grâce à elles, j’ai appris un autre français.\n\nCe qui compte pour moi, c’est l’égalité. Dans mon village, mes sœurs ont dû arrêter l’école à douze ans. Mes filles, elles, choisiront leur métier.\n\nAujourd’hui, je paie mes impôts, j’entraîne une équipe de football le mercredi, mais je ne peux pas voter. Devenir français, ce serait cesser d’être spectateur et prendre ma part des décisions.', {
        phrases: ['Je vis à… depuis…', 'Ce qui compte pour moi, c’est…', 'Devenir français, ce serait…'],
        modelNote: b('One detail (the nursery rhymes, the Wednesday football team) is worth ten compliments.', 'Un détail (les comptines, l’équipe du mercredi) vaut mieux que dix compliments.'),
      }),
      dlg(b('The follow-up questions', 'Les questions de relance'), b('The official wants to know you better.', 'L’agente veut mieux vous connaître.'), [['Vous', 'm'], ['L’agente', 'f']], [
        [1, 'Vous dites que vous entraînez une équipe. Qu’est-ce que cela vous apporte ?', 'You say you coach a team. What does it bring you?'],
        [0, { options: ['J’y rencontre des familles que je ne croiserais jamais au travail. Cela m’a vraiment intégré au quartier.', 'Les entraînements ont lieu le mercredi à 14 heures, et les matchs le samedi matin, au stade municipal.', 'Rien de spécial, vous savez. C’est du football, comme partout : on court, on joue et on rentre à la maison.'] }],
        [1, 'Et qui sont vos amis ? Plutôt des compatriotes ?', 'And who are your friends? Mostly people from your country?'],
        [0, { options: ['Les deux : je vois des amis de mon pays, mais aussi des voisins et des collègues.', 'Cela ne vous regarde pas. Mes amis n’ont rien à voir avec ma demande de nationalité.', 'Je n’ai que des amis français, bien sûr. Je ne vois plus personne de mon pays d’origine.'], explain: b('Simple and honest. There is nothing wrong with keeping ties with your country.', 'Simple et honnête. Garder des liens avec son pays n’est pas une faute.') }],
        [1, 'Que lisez-vous, ou que regardez-vous, pour suivre l’actualité ?', 'What do you read or watch to follow the news?'],
        [0, { options: ['J’écoute la radio le matin et je lis le journal local pour savoir ce qui se passe ici.', 'L’actualité est souvent triste, alors je préfère ne rien lire et ne rien regarder du tout.', 'Je regarde surtout des films et des séries le soir, avec les enfants, après leurs devoirs.'] }],
      ]),
      say('Ce qui compte pour moi, c’est que mes enfants puissent choisir leur avenir.', 'What matters to me is that my children can choose their future.'),
    ],
    [
      b('Arrival, first steps, today, tomorrow.', 'L’arrivée, les débuts, aujourd’hui, demain.'),
      b('A tie + a value + a project.', 'Un lien + une valeur + un projet.'),
      b('One precise detail is better than ten compliments.', 'Un détail précis vaut mieux que dix compliments.'),
    ],
    [['le parcours', b('the background, the path in life', 'les étapes de la vie')], ['être attaché à', b('to care deeply about', 'tenir à')], ['se projeter', b('to see oneself in the future', 's’imaginer dans l’avenir')], ['cesser de', b('to stop, to cease', 'arrêter de')]],
  ),

  lesson(C, 3, ['speak-about-the-values', 'parler-des-valeurs'],
    b('Speak about the values', 'Parler des valeurs'),
    b('Laïcité, equality, freedom: explain them in your own words, then react to a delicate question.', 'Laïcité, égalité, liberté : les expliquer avec ses mots, puis réagir à une question délicate.'),
    [b('Build a three-part answer', 'Construire une réponse en trois parties'), b('React to a situation', 'Réagir à une situation'), b('Simulate the whole interview', 'Simuler l’entretien complet')],
    13,
    [
      card(b('Define, illustrate, make it personal', 'Définir, illustrer, s’impliquer'), b('In the civic exam you tick a box. Here you **explain**. Three sentences are enough.', 'À l’examen civique, vous cochez une case. Ici, vous **expliquez**. Trois phrases suffisent.'), {
        table: {
          head: [b('Step', 'Étape'), b('Example: laïcité', 'Exemple : la laïcité')],
          rows: [
            [b('Define', 'Définir'), 'La laïcité, c’est la liberté de croire ou de ne pas croire, avec un État neutre.'],
            [b('Illustrate', 'Illustrer'), 'Par exemple, à l’école de mon fils, les enseignants ne parlent jamais de leur religion.'],
            [b('Make it personal', 'S’impliquer'), 'Cela me convient : la religion, chez nous, c’est une affaire privée.'],
          ],
        },
      }),
      ord(P.order, 'La laïcité protège à\u00a0la\u00a0fois ceux qui croient et ceux qui ne croient pas.', { tr: 'Laïcité protects both those who believe and those who do not.' }),
      pairs(b('Match each question with the start of a good answer.', 'Associez chaque question au début d’une bonne réponse.'), [
        ['Que représente la devise pour vous ?', 'Des trois mots, celui qui me touche le plus est…'],
        ['Citez un droit et un devoir.', 'J’ai le droit de m’exprimer, et le devoir de…'],
        ['Quel personnage français admirez-vous ?', 'J’admire Marie Curie, parce qu’elle…'],
        ['Que ferez-vous le jour du 14 juillet ?', 'Comme chaque année, nous irons voir…'],
      ], true),
      card(b('Delicate questions', 'Les questions délicates'), b('Some questions describe a conflict: « Accepteriez-vous que votre fille épouse un homme d’une autre religion ? », « Que feriez-vous si un médecin homme devait soigner votre femme ? ». The official is not judging your faith. He or she is checking that **the law and individual freedom come first** for you.', 'Certaines questions décrivent un conflit : « Accepteriez-vous que votre fille épouse un homme d’une autre religion ? », « Que feriez-vous si un médecin homme devait soigner votre femme ? ». On ne juge pas votre foi. On vérifie que **la loi et la liberté de chacun passent d’abord** pour vous.')),
      mc(P.best, [
        'C’est son choix. Je pourrais être surpris, mais c’est elle qui décide.',
        'Non, jamais : dans ma famille, ce n’est vraiment pas possible.',
        'Oui, à condition que ce soit moi qui choisisse le mari.',
        'Je préfère ne pas répondre à cette question, c’est privé.',
      ], { fr: '« Accepteriez-vous que votre fille épouse un homme d’une autre religion ? »', explain: b('Honest (« surpris ») and clear: the choice is hers.', 'Honnête (« surpris ») et clair : c’est à elle de choisir.') }),
      gap(b('Complete with the conditional.', 'Complétez avec le conditionnel.'), 'Si mon fils refusait de serrer la main d’une collègue, je lui ___ (expliquer) que les femmes et les hommes sont égaux, et je lui ___ (demander) de s’excuser.', ['expliquerais', 'demanderais'], { explain: b('After « si » + imparfait, the main verb is in the present conditional.', 'Après « si » + imparfait, le verbe principal est au conditionnel présent.') }),
      trap(b('« I love everything about France »', '« J’aime tout en France »'), b('Flattery is not convincing, and neither is criticism without a solution. A nuance shows a real B2 level: « Les démarches sont parfois longues, mais j’ai toujours fini par trouver quelqu’un pour m’aider. »', 'La flatterie ne convainc pas, la critique sans solution non plus. Une nuance montre un vrai niveau B2 : « Les démarches sont parfois longues, mais j’ai toujours fini par trouver quelqu’un pour m’aider. »')),
      dlg(b('The simulation', 'La simulation'), b('Five questions in a row. Answer in your head before you choose.', 'Cinq questions à la suite. Répondez dans votre tête avant de choisir.'), [['Vous', 'f2'], ['L’agent', 'm2']], [
        [1, 'Que signifie pour vous la fraternité ?', 'What does fraternity mean to you?'],
        [0, { options: ['C’est ne laisser personne de côté. Chaque hiver, je participe à une collecte de nourriture.', 'C’est avoir des frères et des sœurs. Moi, j’ai deux frères, et mon mari a une grande sœur.', 'C’est le troisième mot de la devise, après la liberté et l’égalité. On le voit sur les mairies.'] }],
        [1, 'Citez une date importante de l’histoire de France, et dites pourquoi.', 'Name an important date in French history and say why.'],
        [0, { options: ['1944 : les femmes obtiennent enfin le droit de vote.', '1789, je crois, ou bien 1798. Je confonds toujours les deux.', 'Aujourd’hui, parce que je suis ici, devant vous, en France.'] }],
        [1, 'Que feriez-vous si vous étiez témoin de propos racistes au travail ?', 'What would you do if you heard racist remarks at work?'],
        [0, { options: ['Je dirais clairement que c’est inacceptable, et je préviendrais la direction.', 'Je changerais de sujet, parce que ces histoires ne me concernent pas vraiment.', 'Je répondrais par une insulte, pour que la personne comprenne ce que cela fait.'] }],
        [1, 'Garderez-vous des liens avec votre pays d’origine ?', 'Will you keep ties with your country of origin?'],
        [0, { options: ['Oui, bien sûr : j’y ai ma mère. Mais ma vie, mes projets et mes responsabilités sont ici.', 'Non, aucun. J’ai tout oublié, la langue, la cuisine et même les amis que j’avais là-bas.', 'Oui, je compte y retourner bientôt pour y vivre. La nationalité me servira surtout à voyager.'] }],
        [1, 'Souhaitez-vous ajouter quelque chose ?', 'Would you like to add anything?'],
        [0, { options: ['Oui : je vous remercie de votre écoute. Cette démarche compte beaucoup pour ma famille et pour moi.', 'Non, rien du tout. C’est déjà fini ? Je pensais que ce serait plus long et plus difficile que ça.', 'Oui : c’est beaucoup trop long, votre procédure. Dans d’autres pays, on répond en quelques semaines.'] }],
      ]),
      say('Je vous remercie de votre écoute. Cette démarche compte beaucoup pour ma famille et pour moi.', 'Thank you for listening. This step means a lot to my family and to me.'),
      tip(b('Two documents to read', 'Deux documents à lire'), b('Read the **Livret du citoyen** (the new edition, approved in July 2026) and the **Charte des droits et devoirs du citoyen français**: both are free on official websites. After the interview, the decision can take many months. You can follow your file in your online account.', 'Lisez le **Livret du citoyen** (la nouvelle édition, approuvée en juillet 2026) et la **Charte des droits et devoirs du citoyen français** : ils sont gratuits sur les sites officiels. Après l’entretien, la décision peut prendre de longs mois. Vous pouvez suivre votre dossier dans votre espace en ligne.')),
    ],
    [
      b('Define, illustrate, make it personal.', 'Définir, illustrer, s’impliquer.'),
      b('In a delicate question, the law and individual freedom come first.', 'Dans une question délicate, la loi et la liberté de chacun passent d’abord.'),
      b('Nuance is better than flattery.', 'La nuance vaut mieux que la flatterie.'),
    ],
    [['cocher', b('to tick', 'mettre une croix dans une case')], ['s’impliquer', b('to get involved', 'participer personnellement')], ['un propos', b('a remark', 'une parole')], ['laisser de côté', b('to leave out', 'oublier, exclure')]],
  ),
];
