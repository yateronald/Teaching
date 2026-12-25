import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Before anyone meets you, they read your file. This course is for students who apply to French universities through the Études en France platform and who have to write in French about themselves: a background with no gaps, a study plan that holds together, and a motivation statement for each programme. You follow one candidate, Adjoa, and write your own version at each step. The procedure was checked on Campus France and ministry documents in December 2026. Read the current rules on your country’s Campus France site before you submit.',
    'Avant de vous rencontrer, on vous lit. Ce cours s’adresse aux étudiants qui posent leur candidature dans une université française par la plateforme Études en France et qui doivent parler d’eux par écrit : un parcours sans zone d’ombre, un projet d’études qui se tient, une motivation pour chaque formation. Vous suivez une candidate, Adjoa, et vous écrivez votre propre version à chaque étape. La procédure a été vérifiée sur des documents de Campus France et du ministère en décembre 2026. Consultez les règles en vigueur sur le site Campus France de votre pays avant l’envoi.',
  ),
  outcomes: [
    b('Present your studies and explain a break or a change', 'Présenter ses études et expliquer une interruption ou un changement'),
    b('Link your past, the programme and your future in one plan', 'Relier son passé, la formation et son avenir dans un même projet'),
    b('Write a different motivation statement for each programme', 'Écrire une motivation différente pour chaque formation'),
    b('Use the tone and formulas of a formal letter', 'Employer le ton et les formules d’une lettre formelle'),
  ],
};

const C = 'campus-france-file';
export default [
  lesson(C, 1, ['present-your-background', 'presenter-son-parcours'],
    b('Your background, with no gaps', 'Un parcours sans zone d’ombre'),
    b('Turn your years of study and work into clear lines, and explain what may surprise the reader.', 'Transformer ses années d’études et de travail en lignes claires, et expliquer ce qui peut surprendre le lecteur.'),
    [b('Know what each part of the file is for', 'Savoir à quoi sert chaque partie du dossier'), b('Describe an experience with precise words', 'Décrire une expérience avec des mots précis'), b('Explain a break in your studies', 'Expliquer une interruption d’études')],
    13,
    [
      exam(b('What the file asks for', 'Ce que le dossier vous demande'), b('On the **Études en France** platform, you describe your background, then you put programmes in a basket: **le panier de formations**. For each programme, you write a motivation statement (**une motivation**).', 'Sur la plateforme **Études en France**, vous décrivez votre parcours, puis vous choisissez des formations : c’est **le panier de formations**. Pour chaque formation, vous rédigez une **motivation**.'), {
        table: {
          head: [b('Part', 'Rubrique'), b('What it must show', 'Ce qu’elle doit montrer')],
          rows: [
            ['Mon cursus', b('Every year, with a supporting document', 'Chaque année, avec son justificatif')],
            ['Mon niveau de français', b('A test or a diploma', 'Un test ou un diplôme')],
            ['Mon panier de formations', b('Often 7 choices at most in all, including no more than 3 for the first year of a licence', 'Souvent 7 choix au maximum en tout, dont 3 au plus pour une première année de licence')],
            ['Mes motivations', b('Why this programme, and why you', 'Pourquoi cette formation, et pourquoi vous')],
          ],
        },
      }),
      doc({ look: 'email', title: b('Message from the Campus France office', 'Message de l’espace Campus France'), text: 'Bonjour,\n\nNous avons examiné votre dossier. Deux points sont à revoir avant sa validation.\n\nL’année 2025-2026 n’apparaît pas dans votre cursus. Si vous n’étiez inscrite nulle part, indiquez-le et précisez votre activité pendant cette période.\n\nPar ailleurs, la traduction de votre relevé de notes de troisième année est illisible. Merci d’en déposer une nouvelle copie.\n\nL’espace Campus France' },
        b('What does the office want to know about the year 2025-2026?', 'Que veut savoir l’espace Campus France au sujet de l’année 2025-2026 ?'), [
          b('What she did during that year', 'Ce qu’elle a fait pendant cette année-là'),
          b('Why her marks were so low', 'Pourquoi ses notes étaient si basses'),
          b('Which university she preferred', 'Quelle université elle préférait'),
          b('Who translated her documents', 'Qui a traduit ses documents'),
        ], { explain: b('An empty year is not a fault, but a silence worries the reader. « Préciser son activité » means saying what you were doing.', 'Une année sans études n’est pas une faute, mais un silence inquiète le lecteur. « Préciser son activité », c’est dire ce que l’on faisait.') }),
      card(b('One line, one action', 'Une ligne, une action'), b('In the CV and in the lists, French prefers **nouns**. In the motivation statement, you go back to **verbs** with « je ».', 'Dans le CV et dans les listes, le français préfère **les noms**. Dans la motivation, on revient aux **verbes** avec « je ».'), {
        table: {
          head: [b('In the motivation statement', 'Dans la motivation'), b('In the CV', 'Dans le CV')],
          rows: [
            ['J’ai encadré quinze bénévoles.', 'Encadrement de quinze bénévoles'],
            ['J’ai mené une enquête auprès de 80 familles.', 'Conduite d’une enquête auprès de 80 familles'],
            ['J’ai tenu les comptes d’une association.', 'Tenue des comptes d’une association'],
          ],
        },
      }),
      pairs(b('Match each verb with its noun.', 'Associez chaque verbe à son nom.'), [
        ['encadrer', 'l’encadrement'],
        ['recueillir', 'le recueil'],
        ['rédiger', 'la rédaction'],
        ['suivre', 'le suivi'],
        ['mener', 'la conduite'],
      ], true),
      card(b('Explain a break: fact, reason, benefit', 'Expliquer une interruption : le fait, la raison, l’apport'), b('Say it before anyone asks, in two or three sentences, without apologising.', 'Dites-le avant qu’on vous le demande, en deux ou trois phrases, sans vous excuser.'), {
        ex: [
          ['J’ai interrompu mes études pendant un an.', 'I interrupted my studies for one year. (fact)'],
          ['Je devais financer la suite de ma formation.', 'I had to finance the rest of my studies. (reason)'],
          ['Cette année m’a appris à travailler en équipe.', 'That year taught me to work in a team. (benefit)'],
        ],
      }),
      hear('Après ma deuxième année, j’ai arrêté l’université pendant un an, parce que mon père était malade et que je devais tenir le magasin familial. J’ai appris à gérer un stock, à négocier, à faire les comptes. C’est là que j’ai compris que je voulais étudier la gestion.', b('What does he do with this break in his studies?', 'Que fait-il de cette interruption d’études ?'), [
        b('He links it to his choice of subject', 'Il la relie au choix de ses études'),
        b('He avoids giving the reason for it', 'Il évite d’en donner la raison'),
        b('He says that he regrets it a lot', 'Il dit qu’il la regrette beaucoup'),
        b('He presents it as a long holiday', 'Il la présente comme de longues vacances'),
      ], { voice: 'm', explain: b('Fact, reason, benefit: the year now explains the project.', 'Le fait, la raison, l’apport : cette année explique maintenant le projet.') }),
      mc(P.best, [
        'J’ai redoublé ma deuxième année, faute de méthode. Depuis, je m’organise mieux et j’ai validé la troisième.',
        'Ma deuxième année s’est mal passée à cause des professeurs, qui notaient tous beaucoup trop sévèrement.',
        'Vous verrez un problème en deuxième année, mais je préfère ne pas en parler dans ce dossier.',
        'J’ai toujours été une excellente étudiante et je n’ai jamais connu la moindre difficulté.',
      ], { fr: 'Vous avez redoublé une année. Que pouvez-vous écrire ?', explain: b('A cause you take responsibility for, then what changed. The marks are in the file: denying them would destroy trust.', 'Une cause que l’on assume, puis ce qui a changé. Les notes sont dans le dossier : les nier ferait perdre la confiance du lecteur.') }),
      gap(P.completeText, '___ ma licence de géographie, j’ai travaillé un an dans une association. ___ à cette expérience, j’ai découvert les métiers de l’eau. J’ai ensuite suivi des cours du soir ___ de reprendre les statistiques, que j’avais négligées.', ['Après', 'Grâce', 'afin'], {
        choices: [['Après', 'Depuis que', 'Pendant que'], ['Grâce', 'Malgré', 'Faute'], ['afin', 'pour', 'parce']],
        tr: 'After my degree in geography, I worked for a year for a non-profit organisation. Thanks to this experience, I discovered jobs linked to water. I then took evening classes in order to brush up on statistics, which I had neglected.',
      }),
      write(b('Your background (70 to 110 words)', 'Votre parcours (70 à 110 mots)'), b('Write a short text about your background: your studies, one experience with a precise fact, and one break or change explained in two sentences.', 'Rédigez un court texte sur votre parcours : vos études, une expérience avec un fait précis, une interruption ou un changement expliqué en deux phrases.'), 70, 110, [
        b('The years follow one another, none is missing', 'Les années se suivent, aucune ne manque'),
        b('A number, a place or a result', 'Un chiffre, un lieu ou un résultat'),
        b('Fact, reason, benefit for the break', 'Le fait, la raison, l’apport pour l’interruption'),
      ], 'J’ai obtenu une licence de géographie en 2025. Pendant ma dernière année, j’ai effectué un stage de deux mois au service des eaux de ma ville, où j’ai relevé le débit de douze forages.\n\nEn 2025-2026, je n’étais pas inscrite à l’université : je devais financer la suite de mes études. J’ai travaillé dans une association qui répare des pompes dans les villages. J’y ai encadré quinze bénévoles et j’ai compris que mes connaissances techniques ne suffisaient plus. C’est pourquoi je souhaite reprendre mes études.', { phrases: ['J’ai obtenu…', 'Pendant cette période, …', 'C’est pourquoi je souhaite…'] }),
    ],
    [
      b('Every year must appear, even a year without studies.', 'Chaque année doit apparaître, même une année sans études.'),
      b('Nouns in the CV, verbs with « je » in the motivation statement.', 'Des noms dans le CV, des verbes avec « je » dans la motivation.'),
      b('A break is explained with a fact, a reason and a benefit.', 'Une interruption s’explique par un fait, une raison et un apport.'),
    ],
    [['un relevé de notes', b('a transcript of marks', 'la liste officielle des notes')], ['un justificatif', b('a supporting document', 'un document qui sert de preuve')], ['encadrer', b('to supervise, to lead', 'diriger et aider une équipe')], ['redoubler', b('to repeat a year', 'refaire la même année')], ['un forage', b('a borehole', 'un trou profond pour trouver de l’eau')]],
  ),

  lesson(C, 2, ['write-your-study-plan', 'rediger-son-projet-d-etudes'],
    b('A study plan that holds together', 'Un projet d’études qui se tient'),
    b('Link what you know, what you lack and what you want to do.', 'Relier ce que vous savez, ce qui vous manque et ce que vous voulez faire.'),
    [b('Read a programme page knowing what to look for', 'Lire une fiche de formation en sachant quoi y chercher'), b('Express a goal correctly', 'Exprimer un but correctement'), b('Write a study plan in 100 to 150 words', 'Rédiger un projet d’études en 100 à 150 mots')],
    13,
    [
      card(b('Three questions, one thread', 'Trois questions, un seul fil'), b('A study plan links your background to your future job. The reader must see **what you lack** today and understand how the programme will give it to you.', 'Un projet d’études relie votre parcours à votre futur métier. Le lecteur doit voir **ce qui vous manque** aujourd’hui et comprendre comment la formation va vous l’apporter.'), {
        table: {
          head: [b('Question', 'Question'), b('Opening', 'Début de phrase'), 'Adjoa'],
          rows: [
            [b('Where do I come from?', 'D’où est-ce que je viens ?'), 'Ma formation m’a donné…', b('Fieldwork, water', 'Le terrain, l’eau')],
            [b('What do I lack?', 'Que me manque-t-il ?'), 'Ce qui me manque aujourd’hui, c’est…', b('Maps, water law', 'Les cartes, le droit de l’eau')],
            [b('Where am I going?', 'Où est-ce que je vais ?'), 'À terme, je voudrais…', b('Advise small towns', 'Conseiller les petites communes')],
          ],
        },
      }),
      doc({ look: 'page', title: b('Programme page', 'Fiche de la formation'), text: 'Master Sciences de l’eau\n\nLa première année porte sur l’hydrologie, le droit de l’environnement et la cartographie numérique. La deuxième année comprend un atelier de groupe avec une commune partenaire, puis un stage de cinq mois.\n\nPublic : titulaires d’une licence de géographie, de sciences de la Terre ou de biologie.\n\nDes bases solides en statistiques sont attendues dès la rentrée. Aucun cours de remise à niveau n’est prévu.' },
        b('Adjoa has done little statistics. What should her plan mention?', 'Adjoa a peu étudié les statistiques. Que doit-elle préciser dans son projet ?'), [
          b('How she is catching up before September', 'Comment elle se met à niveau avant la rentrée'),
          b('That she will catch up during the first term', 'Qu’elle rattrapera son retard au premier semestre'),
          b('That statistics will not be useful to her', 'Que les statistiques ne lui serviront pas'),
          b('Which university gives easier courses', 'Quelle université propose des cours plus faciles'),
        ], { explain: b('The page says « dès la rentrée » and « aucun cours de remise à niveau ». A good plan answers the worry of the reader before it is expressed.', 'La fiche dit « dès la rentrée » et « aucun cours de remise à niveau ». Un bon projet répond à l’inquiétude du lecteur avant qu’elle soit exprimée.') }),
      mc(b('Which sentence really links the programme to the plan?', 'Quelle phrase relie vraiment la formation au projet ?'), [
        'L’atelier avec une commune m’apprendrait à présenter un projet à des élus.',
        'Votre master est très réputé et il correspond parfaitement à toutes mes attentes.',
        'Je suis passionnée par l’eau depuis l’enfance et je rêve d’étudier en France.',
        'Le programme comprend de l’hydrologie, du droit et de la cartographie numérique.',
      ], { explain: b('One precise element of the programme + what you will be able to do with it. Listing the courses only proves that you can copy.', 'Un élément précis du programme + ce qu’il vous permettra de faire. Énumérer les cours prouve seulement que l’on sait recopier.') }),
      hear('Quand je lis un projet d’études, je cherche un fil conducteur. Passer de la biologie au journalisme, ce n’est pas un problème en soi, à condition de m’expliquer pourquoi. Ce qui m’inquiète, en revanche, c’est un panier avec sept formations qui n’ont aucun rapport entre elles.', b('What worries this reader?', 'Qu’est-ce qui inquiète cette lectrice ?'), [
        b('Choices with no link between them', 'Des choix sans lien entre eux'),
        b('A change of field of study', 'Un changement de domaine d’études'),
        b('A basket that is not full', 'Un panier qui n’est pas complet'),
        b('A project linked to the press', 'Un projet lié à la presse'),
      ], { voice: 'f2', explain: b('« En revanche » announces the real problem. A change is accepted if it is explained.', '« En revanche » annonce le vrai problème. Un changement est accepté s’il est expliqué.') }),
      card(b('Saying what for', 'Dire dans quel but'), b('Same person in both parts: **infinitive**. Two different people or things: **subjunctive**.', 'La même personne dans les deux parties : **l’infinitif**. Deux personnes ou deux choses différentes : **le subjonctif**.'), {
        ex: [
          ['Je veux me former afin de conseiller les communes.', 'I want to train in order to advise towns. (I train, I advise)'],
          ['Je veux former des techniciens pour que les pompes soient réparées sur place.', 'I want to train technicians so that the pumps are repaired locally.'],
          ['Je suis des cours du soir en vue de cette formation.', 'I am taking evening classes in preparation for this programme. (+ noun)'],
        ],
      }),
      gap(b('Complete. Put the verbs in the right form.', 'Complétez. Mettez les verbes à la bonne forme.'), 'Je souhaite étudier le droit de l’eau afin ___ conseiller les petites communes. Je voudrais aussi rédiger des guides simples pour que chaque habitant ___ (pouvoir) les comprendre et que les conflits ___ (être) moins fréquents.', ['de', 'puisse', 'soient'], { explain: b('« Afin de » + infinitive: the same person. « Pour que… et que… » + subjunctive: other people or things.', '« Afin de » + infinitif : la même personne. « Pour que… et que… » + subjonctif : d’autres personnes ou d’autres choses.') }),
      ord(P.order, 'Ce qui me manque aujourd’hui, c’est une formation solide en cartographie.', { tr: 'What I lack today is solid training in map-making.', alt: ['Ce qui me manque aujourd’hui, c’est une solide formation en cartographie.'] }),
      dlg(b('A former teacher reads the plan', 'Un ancien professeur relit le projet'), b('Adjoa has sent her draft to Mr Boateng.', 'Adjoa a envoyé son brouillon à Monsieur Boateng.'), [['Adjoa', 'f'], ['Monsieur Boateng', 'm']], [
        [1, 'J’ai lu votre projet. Il est sincère, mais je me suis un peu perdu au milieu.', 'I read your plan. It is sincere, but I got a little lost in the middle.'],
        [0, { options: ['À quel endroit avez-vous décroché, exactement ?', 'Tant pis, je dois l’envoyer ce soir.', 'Vous auriez dû le lire plus attentivement.'], explain: b('Asking for the exact place turns a remark into useful help.', 'Demander l’endroit exact transforme une remarque en aide utile.') }],
        [1, 'Vous parlez de votre stage, puis tout de suite de votre futur cabinet de conseil.', 'You talk about your internship, then straight away about your future consulting firm.'],
        [0, { options: ['Je vois : je n’ai pas dit ce que le master allait m’apprendre entre les deux.', 'Oui, je voulais surtout que le texte soit court et facile à lire jusqu’au bout.', 'Je vais ajouter une phrase sur mes loisirs, alors, pour montrer qui je suis.'] }],
        [1, 'Exactement. Et « régler le problème de l’eau dans le monde », c’est généreux, mais c’est immense.', 'Exactly. And “solve the water problem in the world” is generous, but it is huge.'],
        [0, { options: ['Je pourrais parler des douze villages que je connais.', 'Je pourrais ajouter le problème de la faim.', 'Je pourrais supprimer tout mon projet professionnel.'], explain: b('A more modest goal is easier to believe.', 'Un objectif plus modeste est plus crédible.') }],
        [1, 'Voilà. Là, on vous croira.', 'There you are. Now people will believe you.'],
        [0, 'Merci, je reprends tout cela ce soir.', 'Thank you, I will rework all that this evening.'],
      ]),
      write(b('Your study plan (100 to 150 words)', 'Votre projet d’études (100 à 150 mots)'), b('Write your study plan in three steps: what your background gave you, what you lack, what the programme will let you do. Name one precise element of the programme.', 'Rédigez votre projet d’études en trois temps : ce que votre parcours vous a donné, ce qui vous manque, ce que la formation vous permettra de faire. Citez un élément précis du programme.'), 100, 150, [
        b('The three steps are easy to see', 'Les trois temps se voient clairement'),
        b('One precise element of the programme', 'Un élément précis du programme'),
        b('A goal on a human scale', 'Un but à taille humaine'),
        b('One sentence with « afin de » or « pour que »', 'Une phrase avec « afin de » ou « pour que »'),
      ], 'Ma licence de géographie et mon année dans une association m’ont donné une bonne connaissance du terrain : je sais mesurer un débit, dialoguer avec les habitants, organiser une réparation.\n\nCe qui me manque aujourd’hui, c’est la capacité de transformer ces observations en documents utiles aux élus. Le cours de cartographie numérique et l’atelier mené avec une commune partenaire répondent directement à ce besoin. Afin d’être prête en septembre, je suis depuis six mois un cours de statistiques en ligne.\n\nÀ terme, je voudrais travailler dans un service régional de l’eau et accompagner les petites communes de ma région, pour que l’entretien des pompes soit prévu avant la panne, et non après.', { phrases: ['Ma formation m’a donné…', 'Ce qui me manque aujourd’hui, c’est…', 'À terme, je voudrais…'] }),
    ],
    [
      b('Show what is missing between your past and your goal.', 'Montrez ce qui manque entre votre passé et votre but.'),
      b('Quote one precise element of the programme and say what it is for.', 'Citez un élément précis du programme et dites à quoi il vous servira.'),
      b('Afin de + infinitive, pour que + subjunctive.', 'Afin de + infinitif, pour que + subjonctif.'),
    ],
    [['à terme', b('in the long run', 'plus tard, au bout d’un certain temps')], ['se mettre à niveau', b('to catch up', 'apprendre ce qui manque')], ['un élu', b('an elected official', 'une personne choisie par un vote')], ['un brouillon', b('a draft', 'une première version')], ['le terrain', b('the field (real conditions)', 'l’endroit où l’on travaille concrètement, hors du bureau')]],
  ),

  lesson(C, 3, ['a-letter-for-each-programme', 'une-lettre-pour-chaque-formation'],
    b('One letter for each programme', 'Une lettre pour chaque formation'),
    b('Adapt, sharpen and close a motivation letter that could go nowhere else.', 'Adapter, préciser et conclure une lettre de motivation qui ne pourrait partir nulle part ailleurs.'),
    [b('Build a letter in four paragraphs', 'Construire une lettre en quatre paragraphes'), b('Choose different facts for each programme', 'Choisir des faits différents selon la formation'), b('End with the right formula', 'Finir avec la bonne formule')],
    13,
    [
      card(b('Four paragraphs, four jobs', 'Quatre paragraphes, quatre rôles'), b('A motivation statement is short: every sentence has a job.', 'Une motivation est courte : chaque phrase a un rôle.'), {
        points: [
          b('**1. Who is writing**: your diploma and the programme, in one sentence.', '**1. Qui écrit** : votre diplôme et la formation visée, en une phrase.'),
          b('**2. What you bring**: one experience, told with a fact.', '**2. Ce que vous apportez** : une expérience, racontée avec un fait.'),
          b('**3. Why here**: two elements that exist in this programme.', '**3. Pourquoi ici** : deux éléments qui existent dans cette formation.'),
          b('**4. What next**: your goal, then the polite ending.', '**4. Et ensuite** : votre but, puis la formule de politesse.'),
        ],
      }),
      doc({ look: 'letter', title: b('Adjoa’s first draft', 'Le premier brouillon d’Adjoa'), text: 'Madame, Monsieur,\n\nTitulaire d’une licence de géographie, je présente ma candidature au master Sciences de l’eau.\n\nVotre université jouit d’une excellente réputation. Pendant mon stage, j’ai relevé le débit de douze forages. J’ai alors mesuré ce que je ne savais pas faire : transformer ces chiffres en une carte claire. Votre cours de cartographie numérique répond à ce besoin.' },
        b('Which sentence would suit every university?', 'Quelle phrase conviendrait à toutes les universités ?'), [
          '« Votre université jouit d’une excellente réputation. »',
          '« Pendant mon stage, j’ai relevé le débit de douze forages. »',
          '« J’ai alors mesuré ce que je ne savais pas faire. »',
          '« Votre cours de cartographie numérique répond à ce besoin. »',
        ], { explain: b('A compliment without proof says nothing about the university or about you. Replace it with a fact taken from the programme page.', 'Un compliment sans preuve ne dit rien de l’université, ni de vous. Remplacez-le par un fait tiré de la fiche de la formation.') }),
      tip(b('The cover test', 'Le test du nom caché'), b('Cover the name of the university with your hand. If the letter still works for another one, it is not finished. On the platform, you can link the same text to several programmes: it is quick, but a vague text is soon noticed.', 'Cachez le nom de l’université avec la main. Si la lettre convient encore à une autre, elle n’est pas finie. Sur la plateforme, on peut associer le même texte à plusieurs formations : c’est rapide, mais un texte vague se remarque vite.')),
      sort(b('Adjoa applies for two different programmes. Where does each sentence belong?', 'Adjoa vise deux formations différentes. Où va chaque phrase ?'), [b('Water sciences', 'Sciences de l’eau'), b('Environmental policy', 'Politiques de l’environnement')], [
        ['Mon stage m’a appris à mesurer le débit d’un forage.', 0],
        ['J’ai assisté aux négociations entre la mairie et les agriculteurs.', 1],
        ['Je voudrais savoir modéliser une nappe souterraine.', 0],
        ['J’aimerais comparer les lois de deux pays voisins.', 1],
        ['Je me demande comment une décision publique est acceptée.', 1],
        ['J’utilise déjà un logiciel pour traiter mes mesures de débit.', 0],
      ], { explain: b('The same background gives two different facts: a measurement for the first reader, a negotiation for the second.', 'Le même parcours fournit deux faits différents : une mesure pour le premier lecteur, une négociation pour le second.') }),
      mc(P.best, [
        'Je vous serais reconnaissante de bien vouloir examiner ma candidature.',
        'Je vous demande de regarder mon dossier le plus rapidement possible.',
        'J’espère que vous allez m’accepter, car c’est vraiment mon rêve.',
        'Merci d’avance d’accepter ma candidature dans votre beau master.',
      ], { fr: 'Quelle phrase convient à la fin d’une lettre formelle ?', explain: b('The conditional (« je vous serais reconnaissante de… ») asks without giving an order. « Merci d’avance d’accepter » takes the answer for granted.', 'Le conditionnel (« je vous serais reconnaissante de… ») demande sans donner d’ordre. « Merci d’avance d’accepter » suppose que la réponse est déjà oui.') }),
      gap(b('Complete the ending of the letter.', 'Complétez la fin de la lettre.'), 'Je me tiens à votre ___ pour tout renseignement complémentaire. Dans l’attente de votre réponse, je vous ___ d’agréer, Madame, Monsieur, mes salutations ___.', ['disposition', 'prie', ['distinguées', 'respectueuses', 'cordiales', 'sincères']], { explain: b('« Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées » is a fixed formula: it is learned as one block. In French, you express feelings, not greetings: avoid « l’expression de mes salutations ».', '« Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées » est une formule figée : elle s’apprend d’un seul bloc. On exprime des sentiments, pas des salutations : évitez « l’expression de mes salutations ».') }),
      dict('Titulaire d’une licence, je souhaite poursuivre mes études dans votre université.', { voice: 'f' }),
      trap(b('The ready-made letter', 'La lettre toute faite'), b('Models circulate on the Internet, and readers recognise them: « depuis mon plus jeune âge », « la France, pays des droits de l’Homme », « votre prestigieuse université ». Borrow the **outline** of a model, never its sentences. And at the interview, you may be asked to explain what you wrote.', 'Des modèles circulent sur Internet et les lecteurs les reconnaissent : « depuis mon plus jeune âge », « la France, pays des droits de l’Homme », « votre prestigieuse université ». Prenez à un modèle son **plan**, jamais ses phrases. Et à l’entretien, on peut vous demander d’expliquer ce que vous avez écrit.')),
      write(b('Your motivation letter (150 to 210 words)', 'Votre lettre de motivation (150 à 210 mots)'), b('Choose a real programme and open its page. Write a letter in four paragraphs, with one experience, two elements of the programme and a goal.', 'Choisissez une formation réelle et ouvrez sa fiche. Écrivez une lettre en quatre paragraphes, avec une expérience, deux éléments de la formation et un but.'), 150, 210, [
        b('The name of the programme in the first sentence', 'Le nom de la formation dès la première phrase'),
        b('One experience with a fact', 'Une expérience avec un fait'),
        b('Two elements found only in this programme', 'Deux éléments propres à cette formation'),
        b('A polite formula at the beginning and at the end', 'Une formule de politesse au début et à la fin'),
      ], 'Madame, Monsieur,\n\nTitulaire d’une licence de géographie, je présente ma candidature au master Politiques de l’environnement.\n\nL’an dernier, dans une association qui répare des pompes, j’ai assisté à six réunions entre une mairie et des agriculteurs. Chacun avait raison de son point de vue, et pourtant rien n’avançait. J’ai alors compris qu’une solution technique ne vaut rien tant que les règles de partage ne sont pas acceptées.\n\nC’est précisément cette question que je souhaite étudier au sein de votre master. Le séminaire consacré aux conflits d’usage me donnerait des outils pour analyser ce que j’ai vu, et le voyage d’étude de deuxième année me permettrait de comparer plusieurs systèmes de gestion.\n\nÀ terme, je voudrais devenir médiatrice dans un service public de l’eau, afin d’aider les communes à décider avec leurs habitants.\n\nJe vous serais reconnaissante de bien vouloir examiner ma candidature et je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.', {
        phrases: ['Titulaire d’une licence de…, je présente…', 'J’ai alors compris que…', 'C’est précisément cette question que…', 'Je vous serais reconnaissant(e) de…'],
        modelNote: b('The scene of the meetings (six meetings, nothing moves) says more than « je suis motivée ».', 'La scène des réunions (six réunions, rien n’avance) en dit plus que « je suis motivée ».'),
      }),
      say('C’est précisément cette question que je souhaite étudier au sein de votre master.', 'It is precisely this question that I wish to study in your master’s programme.', { tip: b('Read your letter aloud before you send it: your ear hears the sentences that are too long.', 'Lisez votre lettre à voix haute avant de l’envoyer : l’oreille repère les phrases trop longues.') }),
    ],
    [
      b('Hide the name of the university: the letter must no longer suit another one.', 'Cachez le nom de l’université : la lettre ne doit plus convenir à une autre.'),
      b('One fact is worth more than three compliments.', 'Un fait vaut mieux que trois compliments.'),
      b('Check the length allowed on the screen, reread aloud, keep a copy.', 'Vérifiez la longueur autorisée à l’écran, relisez à voix haute, gardez une copie.'),
    ],
    [['titulaire de', b('holding (a diploma)', 'qui a obtenu un diplôme')], ['jouir de', b('to enjoy, to have', 'avoir, profiter de')], ['être reconnaissant', b('to be grateful', 'éprouver de la gratitude')], ['une nappe souterraine', b('groundwater', 'de l’eau sous la terre')], ['un médiateur', b('a mediator', 'une personne qui aide à trouver un accord')]],
  ),
];
