import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, tip, trap, write, sort } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare effectively for DELF A2 Production Orale across its key speaking formats: building a clear 2-minute guided monologue that never dries up early, and navigating polite everyday role-plays in shops, sports clubs, and travel offices with natural A2 phrases.',
    'Préparez efficacement l’épreuve orale du DELF A2 dans ses moments décisifs : bâtir un monologue suivi clair de deux minutes sans rester à court d’idées, et réussir avec naturel les jeux de rôle en magasin, club sportif ou agence de voyage.',
  ),
  outcomes: [
    b('Structure a smooth 2-minute DELF A2 monologue with past, present, and personal preference', 'Structurer un monologue suivi de deux minutes mêlant présent, passé et goûts personnels'),
    b('Handle shop exchanges, returns, and sports-club registrations politely using vous', 'Gérer poliment achats, échanges d’articles et inscriptions en club avec le vouvoiement'),
    b('Manage travel-desk role-plays (train timetables, tickets, hotel requests) confidently', 'Réussir un jeu de rôle à la gare, à l’hôtel ou au guichet touristique'),
    b('Use je voudrais, pouvoir, and simple connectors (d’abord, ensuite, parce que) smoothly', 'Enchaîner avec aisance je voudrais, pouvoir et les connecteurs essentiels du A2'),
  ],
};

const PROMPT_TRAVEL: Doc = {
  look: 'notice',
  title: b('DELF A2 – Jeu de rôle (Partie 3)', 'DELF A2 – Sujet de jeu de rôle (Partie 3)'),
  text: 'Situation : Vous arrivez à la gare de Lyon avec votre billet pour Marseille, mais votre train vient d’être annulé. Vous allez au guichet pour trouver une autre solution aujourd’hui, demander l’heure et le quai du prochain train, et vérifier si vous devez payer un supplément.',
};

const C = 'delf2-a2-oral-interaction';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['delf2-a2-monologue-suivi', 'delf2-a2-monologue-suivi-fr'],
    b('Structuring a clear 2-minute monologue', 'Réussir le monologue suivi (2 minutes)'),
    b('Use a reliable four-part A2 blueprint so your Part 2 monologue flows easily for two full minutes.', 'Adopter un plan simple en quatre étapes pour tenir facilement deux minutes lors du monologue suivi.'),
    [
      b('Stretch an A2 prompt into a full 2-minute talk without repeating yourself', 'Développer un sujet A2 sur deux minutes complètes sans se répéter'),
      b('Combine present habits, one past anecdote (passé composé), and one preference', 'Allier habitudes au présent, un souvenir au passé composé et un goût personnel'),
      b('Link points cleanly with d’abord, ensuite, par exemple, and parce que', 'Enchaîner ses idées avec d’abord, ensuite, par exemple et parce que'),
    ],
    13,
    [
      exam(
        b('Inside DELF A2 Production Orale (3 parts · 10 min prep · 6–8 min talk)', 'Le format exact de l’oral DELF A2 (3 parties · 10 min prép.)'),
        b(
          'DELF A2 Speaking has three parts:\n1. **Entretien dirigé (~1 min 30)**: easy warm-up questions about family, work, hobbies.\n2. **Monologue suivi (~2 min)**: pick one of two short topic cards (e.g., *Un lieu que vous aimez*, *Votre dernier voyage*, *Vos loisirs du week-end*) and speak continuously for **about 2 minutes**.\n3. **Exercice en interaction (~3–4 min)**: a polite role-play with the examiner.\nNever worry about accent perfection—clarity and structure win the points!',
          'L’oral du DELF A2 comporte trois parties :\n1. **Entretien dirigé (~1 min 30)** : questions simples sur vous, votre travail, vos loisirs.\n2. **Monologue suivi (~2 min)** : vous choisissez une carte entre deux thèmes (ex. : *Un lieu que vous aimez*, *Votre dernier voyage*, *Vos loisirs du week-end*) et parlez seul environ **2 minutes**.\n3. **Jeu de rôle (~3–4 min)** : situation pratique avec l’examinateur.\nL’examinateur évalue la clarté et l’enchaînement des idées !',
        ),
      ),
      card(
        b('The 4-beat A2 monologue blueprint', 'Le plan en 4 temps du monologue A2'),
        b(
          'If you stop after 30 seconds, the examiner has to rescue you. Use **4 mini-chapters**:\n1. **Annonce + Lieu/Quoi** (15s): *Aujourd’hui, je vais vous parler du parc près de chez moi…*\n2. **Description + Habitudes** (35s): *Il est grand et calme. J’y vais souvent le samedi matin pour courir ou lire.*\n3. **Un souvenir précis au passé composé** (40s): *Le mois dernier, j’y ai organisé un pique-nique avec mes amis ; nous avons apporté des sandwichs et il a fait très beau.*\n4. **Pourquoi j’aime + Conclusion** (30s): *J’adore cet endroit parce qu’il me détend après le travail. Et vous, aimez-vous ce genre de parc ?*',
          'Pour ne jamais bloquer après 30 secondes, déroulez **4 petites étapes** :\n1. **Annonce + Présentation** (15 s) : *Aujourd’hui, je vais vous parler du parc près de chez moi…*\n2. **Description + Habitudes** (35 s) : *Il est calme et verdoyant. J’y vais souvent le samedi matin pour marcher ou lire.*\n3. **Un souvenir précis au passé composé** (40 s) : *Le mois dernier, j’y ai organisé un pique-nique avec deux amis ; nous avons apporté des tartes et nous avons beaucoup ri.*\n4. **Opinion + Conclusion** (30 s) : *J’aime beaucoup cet endroit parce qu’il me détend après le travail.*',
        ),
      ),
      flash(
        b('Essential monologue connectors A2', 'Connecteurs clés du monologue A2'),
        [
          ['Aujourd’hui, je vais vous parler de…', b('Today I am going to tell you about…', 'Phrase claire d’introduction')],
          ['D’habitude / Le week-end', b('Usually / On weekends', 'Introduit une habitude au présent')],
          ['Le mois dernier / L’été dernier', b('Last month / Last summer', 'Lance l’exemple au passé composé')],
          ['Ce qui me plaît le plus, c’est…', b('What I like most is…', 'Met en valeur une préférence')],
          ['Pour conclure / En résumé', b('To conclude / In short', 'Signale poliment la fin du monologue')],
        ],
      ),
      mc(
        P.best,
        [
          'Aujourd’hui, je vais vous parler de la bibliothèque municipale de mon quartier. J’y vais deux fois par semaine parce qu’elle est calme, lumineuse et gratuite.',
          'La bibliothèque est bien. J’aime lire des livres. C’est fini.',
          'Je vais peut-être parler d’une bibliothèque mais je ne lis pas beaucoup en fait.',
          'Il y a beaucoup de bibliothèques dans toutes les villes de France et elles ont des livres.',
        ],
        {
          fr: 'Quelle introduction lance le mieux un monologue suivi sur « Un lieu que vous aimez fréquenter » ?',
          explain: b('Names the specific topic clearly, states frequency, and immediately adds descriptive reasons (calme, lumineuse, gratuite).', 'Elle annonce clairement le lieu choisi, la fréquence et déjà trois raisons concrètes.'),
        },
      ),
      gap(
        P.completeText,
        'D’habitude, j’___ au cinéma le vendredi soir. Le week-end ___, j’ai vu une comédie française très drôle avec ma sœur : nous ___ beaucoup ri !',
        [['vais'], ['dernier'], ['avons']],
        {
          choices: [
            ['vais', 'suis allé', 'irai'],
            ['dernier', 'prochain', 'demain'],
            ['avons', 'sommes', 'étions'],
          ],
          explain: b('Present habit (je vais), specific past marker (le week-end dernier), and passé composé of rire with avoir (nous avons ri).', 'Habitude au présent (je vais), repère passé (dernier), et passé composé avec avoir (nous avons ri).'),
        },
      ),
      pairs(
        P.match,
        [
          ['se détendre', b('to relax / unwind', 'se reposer l’esprit')],
          ['avoir lieu', b('to take place', 'se dérouler à un endroit ou un moment')],
          ['à mon avis', b('in my opinion', 'selon ce que je pense')],
          ['tout près de chez moi', b('very close to my home', 'à deux pas de ma maison')],
        ],
      ),
      ord(
        P.order,
        'J’aime cet endroit parce qu’il est calme et très agréable.',
        {
          tr: b('I like this place because it is quiet and very pleasant.', 'J’aime cet endroit parce qu’il est calme et très agréable.'),
          extra: ['hier'],
          explain: b('J’aime cet endroit + parce qu’il est + calme et très agréable.', 'Justification simple et claire avec « parce que ».'),
        },
      ),
      write(
        b('Write your 2-minute monologue script (65–95 words)', 'Préparer votre monologue de 2 minutes (65–95 mots)'),
        b('Topic card: « Mon loisir préféré » (My favourite hobby). Write a complete A2 monologue script (65–95 words) following the 4-beat plan: 1) Announce your hobby; 2) Say when/where you practise it; 3) Tell one short memory in the passé composé; 4) Say why you love it.', 'Sujet : « Mon loisir préféré ». Rédigez un script complet de monologue A2 (65–95 mots) en quatre étapes : 1) annonce du loisir ; 2) quand et où vous le pratiquez ; 3) un souvenir bref au passé composé ; 4) pourquoi vous l’aimez.'),
        65,
        95,
        [
          b('Clear topic announcement and closing phrase', 'Phrase d’annonce nette et conclusion polie'),
          b('Mix of present habits and one specific passé composé memory', 'Mélange d’habitudes au présent et d’un souvenir au passé composé'),
          b('65–95 words connected cleanly with parce que / ensuite', '65 à 95 mots reliés avec parce que / ensuite'),
        ],
        'Aujourd’hui, je vais vous parler de mon loisir préféré : la cuisine. D’habitude, je prépare de nouveaux plats le dimanche après-midi dans ma cuisine parce que j’ai plus de temps libre. La semaine dernière, j’ai invité quatre amis à dîner et j’ai cuisiné une tarte aux pommes maison. Tout le monde a beaucoup aimé le dessert ! Ce qui me plaît le plus dans la cuisine, c’est de partager un bon moment ensemble. Pour conclure, c’est une activité simple qui me rend vraiment heureux.',
        {
          phrases: ['Aujourd’hui, je vais vous parler de…', 'D’habitude…', 'La semaine dernière, j’ai…', 'Ce qui me plaît le plus…'],
        },
      ),
    ],
    [
      b('Never stop at one sentence—follow the 4-beat plan (Announce → Habit → Past memory → Reason).', 'Déroulez le plan en 4 étapes (Annonce → Habitude → Souvenir au passé → Raison) pour parler deux minutes.'),
      b('One short anecdote in the passé composé proves solid A2 tense control.', 'Glisser une courte anecdote au passé composé valorise aussitôt la maîtrise du niveau A2.'),
      b('Signal the end clearly (« Pour conclure… ») instead of stopping abruptly.', 'Annoncez la fin poliment (« Pour conclure… ») au lieu de vous arrêter brusquement.'),
    ],
    [
      ['un loisir', b('a hobby / leisure activity', 'activité pratiquée pendant son temps libre')],
      ['se détendre', b('to relax', 'relâcher la fatigue et le stress')],
      ['la semaine dernière', b('last week', 'la semaine passée')],
      ['pour conclure', b('to conclude', 'pour terminer son propos')],
    ],
  ),

  lesson(
    C,
    2,
    ['delf2-a2-jeu-de-role-commerce-club', 'delf2-a2-jeu-de-role-commerce-club-fr'],
    b('Polite shop & club role-plays', 'Jeux de rôle : magasin et club sportif'),
    b('Ask prices, request a size or refund, and register at a sports club politely in DELF A2 Part 3.', 'Demander un prix, échanger un article ou s’inscrire dans un club sportif avec politesse en partie 3.'),
    [
      b('Soften every request with je voudrais, est-ce que je peux, and s’il vous plaît', 'Adoucir chaque demande avec je voudrais, est-ce que je peux et s’il vous plaît'),
      b('Conjugate vouloir and pouvoir accurately across all persons', 'Conjuguer vouloir et pouvoir sans hésitation au présent'),
      b('Handle a defective item or club-registration obstacle calmly in dialogue', 'Gérer poliment un article défectueux ou une difficulté d’inscription'),
    ],
    13,
    [
      tip(
        b('Politeness magic words in DELF A2 role-plays', 'Les mots magiques de politesse au DELF A2'),
        b(
          'In Part 3 role-plays, the examiner plays a shop assistant, receptionist, or clerk. Never say *« Je veux changer ce pull »* (too blunt). Soften with **Je voudrais…**, **Est-ce que je pourrais… ?**, and **Excusez-moi de vous déranger**. Always explain **why** (*Il y a un petit trou sur la manche / Je préfère une taille au-dessus*).',
          'En partie 3, l’examinateur joue un vendeur ou un agent d’accueil. Évitez le sec *« Je veux changer ce pull »*. Adoucissez avec **Je voudrais…**, **Est-ce que je pourrais… ?** et **Excusez-moi**. Expliquez toujours le **motif** (*Il y a un petit trou / J’ai besoin d’une autre taille*).',
        ),
      ),
      trap(
        b('Always keep your receipt—and check the card’s exact goal!', 'Gardez le ticket de caisse et respectez la consigne !'),
        b(
          'Role-play cards tell you **what problem to solve** (e.g., *le cours du mardi est complet ; trouvez un autre horaire*). Do **not** simply say *« Ah d’accord, au revoir ! »* when the examiner says a slot is full—propose a second option (*« Et le jeudi soir, avez-vous encore de la place ? »*).',
          'La fiche précise un **petit problème à résoudre** (ex. : *le cours du mardi est complet ; cherchez une autre solution*). Ne dites jamais *« Ah d’accord, au revoir ! »* dès le premier refus : proposez un autre créneau (*« Et le jeudi soir, reste-t-il une place ? »*).',
        ),
      ),
      flash(
        b('Shop & sports-club vocabulary A2', 'Vocabulaire magasin et club A2'),
        [
          ['le ticket de caisse', b('store receipt', 'papier remis après le paiement')],
          ['échanger / se faire rembourser', b('to exchange / get a refund', 'remplacer un article ou récupérer l’argent')],
          ['une taille au-dessus / en dessous', b('a size up / down', 'taille plus grande ou plus petite')],
          ['un certificat médical', b('a medical fitness certificate', 'papier du médecin pour le sport')],
          ['l’inscription annuelle', b('annual membership / registration', 'adhésion pour toute l’année')],
        ],
      ),
      conj(
        'pouvoir',
        b('present tense', 'présent de l’indicatif'),
        [
          ['je', 'peux'],
          ['tu', 'peux'],
          ['il / elle', 'peut'],
          ['nous', 'pouvons'],
          ['vous', 'pouvez'],
          ['ils / elles', 'peuvent'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate pouvoir in the present tense (essential for polite A2 questions).', 'Conjuguez pouvoir au présent (indispensable pour les demandes polies A2).'),
          explain: b('Stem shifts: peux / peut in singular, pouvons / pouvez with ou, and peuvent with euv.', 'Changement de radical : peux / peut au singulier, pouvons / pouvez, puis peuvent.'),
        },
      ),
      mc(
        P.best,
        [
          'Bonjour madame, j’ai acheté ce pull hier mais il est un peu trop petit. Est-ce que je peux l’échanger contre une taille au-dessus ? Voici mon ticket de caisse.',
          'Bonjour, ce pull est nul et trop petit, rendez-moi mon argent tout de suite !',
          'Salut ! Tu as le même pull en plus grand ou pas ?',
          'Excusez-moi, je veux acheter un pull, combien ça coûte aujourd’hui ?',
        ],
        {
          fr: 'Dans un magasin, vous rapportez un pull trop petit avec le ticket. Quelle phrase convient le mieux au DELF A2 ?',
          explain: b('Polite greeting + clear reason + polite question with « Est-ce que je peux » + mentioning the receipt.', 'Salutation polie, explication claire, demande avec « Est-ce que je peux » et ticket de caisse.'),
        },
      ),
      sort(
        b('Sort into Useful shop role-play or Useful sports-club role-play.', 'Classez : utile au magasin ou utile au club sportif.'),
        [b('Shop role-play', 'Jeu de rôle magasin'), b('Sports-club role-play', 'Jeu de rôle club sportif')],
        [
          ['Puis-je essayer la taille M dans la cabine, s’il vous plaît ?', 0],
          ['Est-ce que vous avez encore des places pour le cours de natation du jeudi ?', 1],
          ['Je voudrais échanger cette chemise, j’ai gardé le ticket de caisse.', 0],
          ['Faut-il apporter un certificat médical pour l’inscription ?', 1],
          ['Est-ce que le tarif inclut l’accès à la salle de musculation ?', 1],
        ],
      ),
      gap(
        P.completeText,
        'Bonjour monsieur, je ___ m’inscrire au club de tennis. Malheureusement, je travaille mardi soir ; ___ -vous me proposer un ___ créneau ?',
        [['voudrais'], ['pouvez'], ['autre']],
        {
          choices: [
            ['voudrais', 'veux', 'vais'],
            ['pouvez', 'voulez', 'devez'],
            ['autre', 'grand', 'cher'],
          ],
          explain: b('je voudrais (polite wish), pouvez-vous (can you), un autre créneau (another time slot).', 'On utilise « je voudrais », « pouvez-vous » et « un autre créneau ».'),
        },
      ),
      ord(
        P.order,
        'Est-ce que je peux payer par carte bancaire ou en espèces ?',
        {
          tr: b('Can I pay by bank card or in cash?', 'Est-ce que je peux payer par carte bancaire ou en espèces ?'),
          extra: ['ticket'],
          explain: b('Est-ce que je peux + payer + par carte bancaire ou en espèces ?', 'Question claire et polie en fin d’achat ou d’inscription.'),
        },
      ),
      dlg(
        b('DELF A2 Part 3 – Sports club registration', 'DELF A2 Partie 3 – Inscription au club de natation'),
        b('You want to join a municipal swimming class on Tuesday evenings, but Tuesday is full. Negotiate an alternative calmly.', 'Vous souhaitez vous inscrire à la natation le mardi soir, mais le groupe est complet. Trouvez une autre solution.'),
        [['Agent d’accueil', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! Bienvenue au centre sportif. Comment puis-je vous aider ?', 'Hello! Welcome to the sports centre. How can I help you?'],
          [1, {
            options: [
              'Bonjour madame, je voudrais m’inscrire aux cours de natation du mardi soir, s’il vous plaît.',
              'Salut, donne-moi une carte pour la piscine vite fait !',
              'Bonjour, je nage déjà très bien, au revoir.',
            ],
            explain: b('Open politely with « Bonjour madame, je voudrais… s’il vous plaît ».', 'Ouvrez avec vouvoiement, « je voudrais » et « s’il vous plaît ».'),
          }],
          [0, 'Je suis désolée, le cours du mardi soir est complet pour ce trimestre.', 'I am sorry, Tuesday evening’s class is full for this term.'],
          [1, {
            options: [
              'Ah, quel dommage ! Est-ce que vous avez un autre créneau le soir, par exemple le jeudi ou le vendredi ?',
              'Tant pis alors, je rentre chez moi, bonne journée.',
              'C’est impossible ! Vous devez me donner une place mardi !',
            ],
            explain: b('Keep the interaction moving by reacting warmly and proposing two concrete alternative evenings.', 'Ne vous arrêtez pas au refus : proposez deux autres soirs avec naturel.'),
          }],
          [0, 'Oui, il reste deux places le jeudi à 19 h. L’inscription coûte quatre-vingts euros pour le trimestre, avec certificat médical.', 'Yes, two spots remain on Thursday at 7 p.m. Registration costs eighty euros for the term, with a medical certificate.'],
          [1, {
            options: [
              'Jeudi à 19 h, c’est parfait pour moi ! Est-ce que je peux réserver ma place aujourd’hui et apporter le certificat médical la semaine prochaine ?',
              'Quatre-vingts euros, c’est trop cher, je ne veux rien faire.',
              'Merci, j’adore le mardi mais je ne viens jamais le jeudi.',
            ],
            explain: b('Confirm the alternative clearly and ask one practical follow-up question about registration documents.', 'Validez le créneau proposé et posez une question pratique sur les pièces demandées.'),
          }],
        ],
      ),
    ],
    [
      b('Always trade blunt commands (« Je veux ») for polite A2 requests (« Je voudrais », « Est-ce que je peux… ? »).', 'Remplacez « Je veux » par « Je voudrais » et « Est-ce que je peux… ? » dans chaque jeu de rôle.'),
      b('When the examiner says something is unavailable or full, propose an alternative instead of giving up.', 'Si l’examinateur annonce qu’un horaire est complet, proposez aussitôt une autre solution.'),
      b('Include essential vocabulary naturally: ticket de caisse, échanger, taille, certificat médical, espèces.', 'Utilisez le vocabulaire concret : ticket de caisse, échanger, taille, certificat médical, espèces.'),
    ],
    [
      ['le ticket de caisse', b('store receipt', 'justificatif d’achat')],
      ['échanger', b('to exchange', 'remplacer contre un autre article')],
      ['un créneau', b('a time slot', 'horaire disponible')],
      ['en espèces', b('in cash', 'en billets et pièces')],
    ],
  ),

  lesson(
    C,
    3,
    ['delf2-a2-jeu-de-role-voyage', 'delf2-a2-jeu-de-role-voyage-fr'],
    b('Travel role-plays & oral exam mastery', 'Jeux de rôle voyage et maîtrise de l’épreuve'),
    b('Handle train disruptions, hotel enquiries, and station counter problems cleanly in DELF A2 Part 3.', 'Gérer poliment un train annulé, une demande à l’hôtel ou un imprévu de voyage en partie 3 du DELF A2.'),
    [
      b('Ask clearly about next departures, platform numbers, refunds, and hotel bookings', 'Demander horaires de remplacement, quai, remboursement et services hôteliers'),
      b('React smoothly when an examiner presents an unexpected travel delay or fee', 'Réagir avec calme lorsqu’un guichetier annonce un retard ou un changement'),
      b('Draft a polite, practical A2 travel dialogue or service request script', 'Rédiger un dialogue ou message pratique complet de voyage (65–95 mots)'),
    ],
    13,
    [
      exam(
        b('How to close every DELF A2 role-play strongly', 'Comment bien terminer chaque jeu de rôle DELF A2'),
        b(
          'Examiners check whether you **actually solve the task** before ending the conversation. In a travel role-play:\n1. **State your situation** (*Mon train de 10 h vient d’être annulé*).\n2. **Verify the replacement** (*À quelle heure part le prochain train et de quel quai ?*).\n3. **Check money & confirmation** (*Dois-je payer un supplément ou changer mon billet ?*).\n4. **Thank & say goodbye warmly** (*Merci beaucoup pour votre aide, bonne journée !*).',
          'Le jury vérifie que vous avez **résolu le problème jusqu’au bout**. Au guichet de gare ou à l’hôtel :\n1. **Expliquez la situation** (*Mon train de 10 h vient d’être annulé*).\n2. **Vérifiez la solution** (*À quelle heure part le suivant et sur quel quai ?*).\n3. **Vérifiez le coût / billet** (*Dois-je échanger mon billet ou payer un supplément ?*).\n4. **Remerciez poliment** (*Merci beaucoup pour votre aide, bonne journée !*).',
        ),
      ),
      doc(
        PROMPT_TRAVEL,
        b('According to PROMPT_TRAVEL, which three questions must you make sure to ask at the ticket counter?', 'Selon la consigne du jeu de rôle, quelles trois informations devez-vous vérifier au guichet ?'),
        [
          b('An alternative train today, the exact departure time & platform, and whether there is an extra fee.', 'Une solution pour partir aujourd’hui, l’heure et le quai du prochain train, et l’existence d’un supplément.'),
          b('The history of Marseille, lunch prices on board, and hotel discounts.', 'L’histoire de Marseille, le menu du wagon-bar et le prix des hôtels.'),
          b('How to rent a bicycle in Lyon and buy a monthly metro pass.', 'Comment louer un vélo à Lyon et acheter un abonnement de métro.'),
          b('Why the driver was sick and whether the café on the platform stays open.', 'Pourquoi le conducteur est absent et si le café du quai reste ouvert.'),
        ],
        {
          explain: b('Ticking off every bullet point on the role-play card secures full task-completion marks.', 'Couvrir chaque consigne indiquée sur la fiche rapporte l’intégralité des points d’accomplissement.'),
        },
      ),
      flash(
        b('Train station & hotel essentials A2', 'Vocabulaire gare, train et hôtel A2'),
        [
          ['le guichet', b('ticket counter / desk', 'comptoir où l’on parle à un agent')],
          ['le quai (voie 4)', b('platform (track 4)', 'endroit où l’on attend le train')],
          ['annulé / retardé', b('cancelled / delayed', 'supprimé / qui part plus tard')],
          ['une correspondance', b('a connection / transfer', 'changement de train ou de bus')],
          ['un supplément', b('an extra charge / fee', 'somme à payer en plus')],
        ],
      ),
      mc(
        P.best,
        [
          'Bonjour monsieur, mon train pour Marseille vient d’être annulé. Est-ce qu’il y a un autre train cet après-midi, et dois-je échanger mon billet sans frais ?',
          'Bonjour, mon train est annulé, je veux prendre n’importe quel train maintenant !',
          'Excusez-moi, où est la ville de Marseille sur la carte s’il vous plaît ?',
          'Salut, ton train ne marche pas aujourd’hui, c’est vraiment pas cool.',
        ],
        {
          fr: 'Vous arrivez au guichet de la gare après l’annulation (PROMPT_TRAVEL). Que dites-vous en premier ?',
          explain: b('It states the problem clearly, asks about today’s replacement train, and checks fee-free ticket exchange politely.', 'Elle expose le fait, demande le prochain départ et vérifie l’échange gratuit avec politesse.'),
        },
      ),
      pairs(
        P.match,
        [
          ['changer de train à Valence', b('to change trains in Valence', 'faire une correspondance à Valence')],
          ['sans frais supplémentaires', b('at no extra charge', 'gratuitement, sans payer plus')],
          ['le billet est valable', b('the ticket is valid', 'le billet reste utilisable')],
          ['comprendre le petit-déjeuner', b('to include breakfast', 'inclure le repas du matin')],
        ],
      ),
      gap(
        P.completeText,
        'Votre billet reste ___ dans le prochain TGV de 14 h 15 sans ___ supplémentaire ; vous n’avez pas de ___ à faire jusqu’à Marseille, et le départ se fait ___ 7.',
        [['valable'], ['frais'], ['correspondance'], ['voie']],
        {
          choices: [
            ['valable', 'fermé', 'retardé'],
            ['frais', 'quai', 'billet'],
            ['correspondance', 'valise', 'chambre'],
            ['voie', 'guichet', 'hôtel'],
          ],
          explain: b('billet valable (valid ticket), sans frais supplémentaire (no extra fee), pas de correspondance (direct), voie 7 (track 7).', 'Termes exacts de la gare : valable, sans frais, correspondance et voie 7.'),
        },
      ),
      dlg(
        b('DELF A2 Part 3 – Cancelled train at the ticket counter', 'DELF A2 Partie 3 – Train annulé au guichet'),
        b('Complete the station counter role-play from PROMPT_TRAVEL by picking the polite, proactive answers.', 'Complétez le jeu de rôle au guichet de la gare en choisissant les réponses polies et efficaces.'),
        [['Agent SNCF', 'm2'], ['Vous', 'f']],
        [
          [0, 'Bonjour madame, que puis-je faire pour vous ?', 'Hello madam, how may I help you?'],
          [1, {
            options: [
              'Bonjour monsieur, mon train de 11 h pour Marseille vient d’être annulé. Pouvez-vous me mettre sur le prochain train d’aujourd’hui, s’il vous plaît ?',
              'Mon train est parti sans moi, je suis furieuse !',
              'Bonjour, à quelle heure ouvre le restaurant de la gare ?',
            ],
            explain: b('Explain the cancellation clearly and politely ask to be rebooked onto today’s next departure.', 'Expliquez l’annulation et demandez poliment le report sur le train suivant.'),
          }],
          [0, 'Bien sûr. Le prochain train part à 12 h 40 avec un changement à Avignon. Votre billet reste valable sans payer de supplément.', 'Of course. The next train leaves at 12:40 p.m. with a change in Avignon. Your ticket remains valid with no extra fee.'],
          [1, {
            options: [
              'Merci beaucoup, c’est parfait ! Savez-vous de quel quai il part et combien de temps dure la correspondance à Avignon ?',
              'Je n’aime pas Avignon, donnez-moi plutôt un avion.',
              'D’accord, je vais attendre demain matin à l’hôtel alors.',
            ],
            explain: b('Confirm the platform number (quel quai) and connection window—checking off every detail of the card!', 'Vérifiez le quai et la durée de correspondance pour couvrir toute la consigne.'),
          }],
          [0, 'Il part du quai B, et vous avez quinze minutes pour changer à Avignon. Bon voyage !', 'It leaves from platform B, and you have fifteen minutes to change in Avignon. Have a great trip!'],
          [1, {
            options: [
              'Merci énormément pour votre aide et bonne journée à vous !',
              'C’est tout ? Bon, salut.',
              'Quinze minutes, c’est trop court, je refuse de partir.',
            ],
            explain: b('Warm, natural thank-you closes the DELF A2 role-play on a high note.', 'Un remerciement chaleureux conclut l’interaction sur une note très positive.'),
          }],
        ],
      ),
      write(
        b('Write a polite travel-hotel enquiry or complaint message (65–95 words)', 'Rédiger un message pratique de voyage ou d’hôtel (65–95 mots)'),
        b('Because your train was delayed, you will arrive at your Marseille hotel at 11 p.m. instead of 6 p.m. Write a polite A2 email to the hotel (65–95 words): explain the train delay, ask if reception is still open late, confirm you keep your reservation, and ask one question about breakfast.', 'À cause d’un train retardé, vous arriverez à votre hôtel de Marseille à 23 h au lieu de 18 h. Écrivez un courriel poli (65–95 mots) : expliquez le retard, demandez si la réception reste ouverte, confirmez votre chambre et posez une question sur le petit-déjeuner.'),
        65,
        95,
        [
          b('Polite vous greeting, reason for delay, and new arrival time', 'Appel poli, motif du retard et nouvelle heure d’arrivée'),
          b('Clear questions about late check-in and breakfast hours', 'Questions claires sur l’accueil tardif et le petit-déjeuner'),
          b('Polite sign-off within 65–95 words', 'Formule de politesse finale entre 65 et 95 mots'),
        ],
        'Bonjour Madame, Monsieur,\n\nJ’ai réservé une chambre dans votre hôtel pour ce soir, au nom de Claire Martin. Malheureusement, mon train en provenance de Lyon a été annulé et je vais prendre le suivant. J’arriverai donc vers 23 h au lieu de 18 h.\n\nJe souhaite confirmer que je garde bien ma réservation. Pourriez-vous m’indiquer si la réception reste ouverte à cette heure-là et à quelle heure est servi le petit-déjeuner demain matin ?\n\nMerci d’avance pour votre aide.\n\nCordialement,\nClaire Martin',
        {
          phrases: ['J’ai réservé une chambre…', 'Malheureusement, mon train…', 'Pourriez-vous m’indiquer…', 'Merci d’avance…'],
        },
      ),
    ],
    [
      b('Cover every prompt point in your role-play: time, platform, transfer, and extra cost.', 'Couvrez chaque point de la fiche pendant le jeu de rôle : heure, quai, correspondance et tarif.'),
      b('Keep politeness consistent from Bonjour to Merci beaucoup, bonne journée !', 'Gardez la même politesse du début (« Bonjour… ») jusqu’à la fin (« Merci beaucoup, bonne journée ! »).'),
      b('Practise key travel nouns: guichet, quai, voie, correspondance, valable, sans frais.', 'Maîtrisez le lexique pratique du voyage : guichet, quai, voie, correspondance, valable, sans frais.'),
    ],
    [
      ['le guichet', b('ticket counter', 'comptoir d’information ou de vente')],
      ['le quai', b('station platform', 'bordure où s’arrête le train')],
      ['la correspondance', b('transfer / connection', 'changement de train')],
      ['valable', b('valid', 'accepté et utilisable')],
    ],
  ),
];

export default lessons;
