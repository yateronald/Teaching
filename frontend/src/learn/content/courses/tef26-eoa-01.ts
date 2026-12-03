import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare for TEF Expression Orale Section A at A1 level. In this 5-minute phone task, you read a short classified ad and call the advertiser to ask simple, polite questions. You will master essential phone greetings, core question words (price, place, day, time), active listening reactions, and natural call closings.',
    'Préparez la section A de l’expression orale du TEF dès le niveau A1. Pendant cette épreuve téléphonique de 5 minutes, vous lisez une petite annonce et vous appelez pour obtenir des informations simples. Vous maîtriserez l’accueil poli, les questions essentielles (prix, lieu, jour, heure), les réactions courtes et la prise de congé.',
  ),
  outcomes: [
    b('Open a simulated TEF phone call politely using Allô, bonjour and vous', 'Ouvrir un appel téléphonique du TEF avec politesse grâce à Allô, bonjour et au vouvoiement'),
    b('Ask clear A1 questions for missing ad details (price, location, schedule)', 'Poser des questions simples et justes sur le prix, le lieu, le jour et l’horaire'),
    b('React politely to spoken replies and close the call warmly with Merci beaucoup, bonne journée', 'Réagir poliment aux réponses et conclure naturellement avec Merci beaucoup, bonne journée'),
    b('Avoid beginner traps such as using tu, skipping greetings, or repeating details printed in the ad', 'Éviter les pièges A1 : tutoiement, absence de bonjour ou questions déjà écrites dans l’annonce'),
  ],
};

const DOC_AD_VELO: Doc = {
  look: 'ad',
  title: b('Petite annonce : Vélo à vendre', 'Petite annonce : Vélo à vendre'),
  text: 'À VENDRE : Vélo de ville bleu\nTrès bon état, peu utilisé\nVisible dans le centre de Lyon\nContact par téléphone uniquement.',
};

const DOC_AD_TABLE: Doc = {
  look: 'ad',
  title: b('Petite annonce : Table en bois', 'Petite annonce : Table en bois'),
  text: 'À VENDRE : Grande table en bois\nPour la cuisine, six places\nTrès bon état\nQuartier Plateau, Montréal.',
};

const DOC_AD_COURS_FRANCAIS: Doc = {
  look: 'ad',
  title: b('Petite annonce : Club de français', 'Petite annonce : Club de français'),
  text: 'CLUB DE CONVERSATION EN FRANÇAIS\nPratiquez en petit groupe !\nCentre culturel Saint-Jean - Tarif doux\nInscription rapide par téléphone.',
};

const DOC_AD_GUITARE: Doc = {
  look: 'ad',
  title: b('Petite annonce : Cours de guitare', 'Petite annonce : Cours de guitare'),
  text: 'COURS DE GUITARE DÉBUTANTS\nProfesseur patient, tous âges bienvenus\nGuitare prêtée pour le premier cours\nAppelez en soirée pour plus d’infos.',
};

const DOC_EXAM_ATELIER_CUISINE: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Atelier de cuisine', 'Annonce type TEF : Atelier de cuisine'),
  text: 'ATELIER DE CUISINE FACILE\nApprenez trois recettes simples en petit groupe !\nLe samedi après-midi - Quartier Saint-Roch, Québec\nPlaces limitées : réservez par téléphone.',
};

const C = 'tef26-eoa-01';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eoa-01-l1-phone-openers-ad-basics', 'tef26-eoa-01-l1-ouvrir-l-appel-et-lire-l-annonce'],
    b('Opening the call politely & reading a small ad', 'Ouvrir l’appel poliment et lire l’annonce'),
    b('Learn the 5-minute TEF Section A phone format, spot missing ad details, and greet politely with vous.', 'Découvrir le format de 5 minutes en section A, repérer les manques d’une annonce et saluer au vouvoiement.'),
    [
      b('Understand the 5-minute TEF Section A phone-call format', 'Comprendre le déroulement en 5 minutes de la section A du TEF'),
      b('Spot missing facts in a short classified ad before calling', 'Repérer les informations absentes dans une petite annonce avant d’appeler'),
      b('Open every call cleanly with Allô, bonjour and Je vous appelle pour…', 'Ouvrir chaque appel avec Allô, bonjour et Je vous appelle pour…'),
    ],
    12,
    [
      exam(
        b('TEF Speaking Section A: 5-Minute Phone Call', 'TEF Expression Orale Section A : appel de 5 minutes'),
        b(
          'In **Section A**, you read a **short classified ad** and phone the examiner, who plays the advertiser. You have about **5 minutes** to ask roughly **10 simple questions** about details **missing from the ad** (price, schedule, location, rules). Always open politely, use **vous**, and thank the speaker before hanging up.',
          'En **section A**, vous lisez une **courte annonce** puis vous appelez l’examinateur qui joue l’annonceur. Pendant environ **5 minutes**, posez une **dizaine de questions** simples sur les informations **absentes de l’annonce** (prix, lieu, horaire, conditions). Commencez toujours poliment, utilisez **vous** et remerciez à la fin.',
        ),
      ),
      card(
        b('Your 3-step A1 phone opener', 'Ouvrir l’appel en 3 étapes simples'),
        b(
          'Never jump straight into your first question. Use this friendly, polite three-step opening on every TEF call:',
          'Ne posez jamais votre question tout de suite. Utilisez cette ouverture polie en trois temps :',
        ),
        {
          ex: [
            ['Allô, bonjour Madame.', b('Hello (on the phone), good morning/afternoon Madam.', 'Salutation polie au téléphone.')],
            ['Je vous appelle pour votre annonce.', b('I am calling about your ad.', 'Présente la raison de votre appel.')],
            ['Est-ce que vous avez deux minutes, s’il vous plaît ?', b('Do you have two minutes, please?', 'Demande poliment la permission de parler.')],
          ],
        },
      ),
      flash(
        b('Essential A1 phone starters', 'Mots clés pour débuter un appel'),
        [
          ['Allô, bonjour', b('Hello (answering or opening a phone call)', 'formule d’ouverture au téléphone')],
          ['une annonce', b('a classified ad / listing', 'petit texte proposant un objet ou un service')],
          ['je vous appelle pour…', b('I am calling you about…', 'pour expliquer le sujet de l’appel')],
          ['s’il vous plaît', b('please (formal vous)', 'formule de politesse indispensable')],
          ['un moment', b('a moment / a minute', 'un court instant disponible')],
          ['d’accord', b('okay / understood', 'pour montrer que vous comprenez')],
        ],
      ),
      doc(
        DOC_AD_VELO,
        b('Look at this classified ad. Which key information is MISSING and should be asked on the phone?', 'Regardez cette annonce. Quelle information importante MANQUE et doit être demandée au téléphone ?'),
        [
          b('The price of the bicycle', 'Le prix du vélo'),
          b('The color of the bicycle', 'La couleur du vélo'),
          b('The city where the bicycle is located', 'La ville où se trouve le vélo'),
          b('The condition of the bicycle', 'L’état du vélo'),
        ],
        {
          timer: 30,
          explain: b('The ad states the color (bleu), condition (très bon état), and city (Lyon), but gives NO price!', 'L’annonce précise la couleur (bleu), l’état (très bon) et la ville (Lyon), mais n’indique pas le prix.'),
        },
      ),
      hear(
        'Allô, bonjour ! Oui, j’ai deux minutes. Vous appelez pour quelle annonce, s’il vous plaît ?',
        b('How should you answer the advertiser politely?', 'Comment devez-vous répondre poliment à l’annonceur ?'),
        [
          b('Je vous appelle pour votre annonce du vélo bleu, s’il vous plaît.', 'Je vous appelle pour votre annonce du vélo bleu, s’il vous plaît.'),
          b('Salut, je veux voir ton vélo maintenant.', 'Salut, je veux voir ton vélo maintenant.'),
          b('Le vélo est bleu et à Lyon.', 'Le vélo est bleu et à Lyon.'),
          b('Merci beaucoup, au revoir !', 'Merci beaucoup, au revoir !'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Confirm politely why you are calling using vous: « Je vous appelle pour votre annonce… »', 'Expliquez poliment l’objet de l’appel avec « vous » : « Je vous appelle pour votre annonce… »'),
        },
      ),
      mc(
        P.best,
        [
          b('Allô, bonjour Monsieur, je vous appelle pour votre annonce. Vous avez un moment ?', 'Allô, bonjour Monsieur, je vous appelle pour votre annonce. Vous avez un moment ?'),
          b('Allô ! C’est combien ton vélo ?', 'Allô ! C’est combien ton vélo ?'),
          b('Salut, tu vends un vélo aujourd’hui ?', 'Salut, tu vends un vélo aujourd’hui ?'),
          b('Donnez-moi le prix tout de suite.', 'Donnez-moi le prix tout de suite.'),
        ],
        {
          fr: 'Quelle phrase ouvre l’appel du TEF de façon naturelle et polie ?',
          explain: b('Combines greeting (« Allô, bonjour Monsieur »), purpose (« pour votre annonce »), and polite availability check (« Vous avez un moment ? »).', 'Réunit salutation, motif de l’appel et vérification polie de disponibilité au vouvoiement.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Allô, bonjour Madame.', b('Hello, good morning Madam.', 'Salutation polie au téléphone.')],
          ['Je vous appelle pour l’annonce.', b('I am calling about the ad.', 'Annonce la raison de l’appel.')],
          ['Oui, je vous écoute.', b('Yes, I am listening.', 'L’annonceur vous invite à parler.')],
          ['Vous avez deux minutes ?', b('Do you have two minutes?', 'Demande polie de disponibilité.')],
          ['Excusez-moi, j’ai une question.', b('Excuse me, I have a question.', 'Introduit poliment une question.')],
        ],
      ),
      gap(
        P.completeText,
        '___ , bonjour Madame. Je vous ___ pour votre ___ de vélo, s’il vous plaît.',
        [['Allô'], ['appelle'], ['annonce']],
        {
          choices: [
            ['Allô', 'Salut', 'Merci'],
            ['appelle', 'parle', 'cherche'],
            ['annonce', 'adresse', 'journée'],
          ],
          explain: b('Standard A1 phone greeting: « Allô, bonjour… Je vous appelle pour votre annonce… »', 'Formule classique d’ouverture : Allô, bonjour… Je vous appelle pour votre annonce…'),
        },
      ),
      ord(
        P.order,
        'Bonjour Madame , je vous appelle pour votre annonce .',
        {
          tr: b('Hello Madam, I am calling you about your ad.', 'Bonjour Madame, je vous appelle pour votre annonce.'),
          extra: ['salut'],
          explain: b('Greeting first (« Bonjour Madame , »), then subject-object-verb (« je vous appelle ») + purpose.', 'D’abord la salutation, puis « je vous appelle pour votre annonce ».'),
        },
      ),
      conj(
        'appeler',
        b('Present tense (essential phone verb - watch double l!)', 'Présent (verbe clé du téléphone : attention aux deux l)'),
        [
          ['j’', 'appelle'],
          ['tu', 'appelles'],
          ['il / elle', 'appelle'],
          ['nous', 'appelons'],
          ['vous', 'appelez'],
          ['ils / elles', 'appellent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem doubles the l (ll) when the ending is silent (j’appelle, ils appellent), single l with nous/vous (nous appelons, vous appelez).', 'Deux l devant une syllabe muette (j’appelle, ils appellent), un seul l avec nous et vous (appelons, appelez).'),
        },
      ),
      say(
        'Allô, bonjour Madame, je vous appelle pour votre annonce.',
        b('Hello, good morning Madam, I am calling about your ad.', 'Allô, bonjour Madame, je vous appelle pour votre annonce.'),
        { tip: b('Speak clearly and pause slightly after "Madame".', 'Parlez calmement et marquez une petite pause après « Madame ».') },
      ),
    ],
    [
      b('Always start every TEF Section A phone call with Allô, bonjour + Madame/Monsieur + Je vous appelle pour…', 'Commencez chaque appel par Allô, bonjour + Madame/Monsieur + Je vous appelle pour…'),
      b('Use polite vous with the examiner; never switch to tu or salut.', 'Utilisez toujours le vouvoiement ; jamais de « tu » ni de « salut ».'),
      b('Check the ad carefully first so you only ask about missing information.', 'Lisez bien l’annonce avant d’appeler pour ne demander que ce qui manque.'),
    ],
    [
      ['Allô, bonjour', b('Hello (on the phone)', 'formule polie pour commencer un appel')],
      ['une annonce', b('an advertisement', 'message court proposant un bien, un cours ou un logement')],
      ['appeler quelqu’un', b('to call someone on the phone', 'téléphoner à une personne')],
      ['s’il vous plaît', b('please (formal)', 'expression de politesse avec vous')],
      ['avoir un moment', b('to have a minute / be free', 'être disponible quelques minutes')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eoa-01-l2-question-words-etiquette-traps', 'tef26-eoa-01-l2-mots-interrogatifs-et-pieges'],
    b('Essential questions (price, place, time) & A1 traps', 'Questions essentielles (prix, lieu, heure) et pièges A1'),
    b('Ask about price, place, day, and time politely while avoiding beginner grammar and redundancy traps.', 'Demander prix, lieu, jour et heure avec politesse en évitant les erreurs de débutant.'),
    [
      b('Spot and avoid three A1 Section A traps (tu, no greeting, repeating printed ad info)', 'Éviter trois pièges A1 (tutoiement, oubli de politesse, question déjà écrite dans l’annonce)'),
      b('Use four reliable A1 question frames: Quel est… ?, Où se trouve… ?, Quand… ?, À quelle heure… ?', 'Maîtriser quatre questions clés : Quel est… ?, Où se trouve… ?, Quand… ?, À quelle heure… ?'),
      b('Ask politely for prices using Excusez-moi, quel est le prix, s’il vous plaît ?', 'Demander un prix poliment avec Excusez-moi, quel est le prix, s’il vous plaît ?'),
    ],
    12,
    [
      trap(
        b('Three beginner traps that cost points in Section A', 'Trois erreurs classiques au niveau A1 en section A'),
        b(
          'Avoid these three mistakes on exam day: **1. Using *tu*** (*Tu vends combien ?*) instead of polite **vous**; **2. Asking what the ad already states** (if the ad says *Quartier Plateau*, do NOT ask *C’est dans quel quartier ?*); **3. Saying *Quelle est le prix ?*** (*le prix* is masculine -> always **Quel est le prix ?**).',
          'Évitez ces trois fautes le jour de l’examen : **1. Tutoyer** (*Tu vends combien ?*) au lieu de **vouvoyer** ; **2. Redemander ce qui est écrit** (si l’annonce dit *Quartier Plateau*, ne demandez pas *C’est dans quel quartier ?*) ; **3. Dire *Quelle est le prix ?*** (*prix* est masculin -> toujours **Quel est le prix ?**).',
        ),
      ),
      tip(
        b('Four high-value A1 question patterns', 'Quatre questions A1 efficaces sur toute annonce'),
        b(
          'Even at A1, these four clear, polite questions unlock almost any ad: **1. Excusez-moi, quel est le prix, s’il vous plaît ?** **2. Où se trouve votre boutique / appartement ?** **3. Quel jour et à quelle heure est-ce ouvert ?** **4. Est-ce que c’est toujours disponible ?**',
          'Même au niveau A1, ces quatre tournures polies couvrent presque toutes les annonces : **1. Excusez-moi, quel est le prix, s’il vous plaît ?** **2. Où se trouve votre boutique / logement ?** **3. Quel jour et à quelle heure est-ce ouvert ?** **4. Est-ce que c’est toujours disponible ?**',
        ),
      ),
      flash(
        b('Core A1 question words & polite phrases', 'Mots interrogatifs et formules de base'),
        [
          ['Quel est le prix ?', b('What is the price?', 'pour demander combien coûte un objet ou un service')],
          ['Où se trouve… ?', b('Where is … located?', 'pour demander l’adresse ou le lieu exact')],
          ['Quand ?', b('When?', 'pour demander le jour ou le moment')],
          ['À quelle heure ?', b('At what time?', 'pour demander l’heure exacte')],
          ['Combien coûte… ?', b('How much does … cost?', 'autre façon simple de demander le prix')],
          ['Excusez-moi', b('Excuse me (formal)', 'pour introduire une question avec politesse')],
        ],
      ),
      doc(
        DOC_AD_TABLE,
        b('Which question asks useful MISSING information from this table ad?', 'Quelle question demande une information UTILE et absente de cette annonce ?'),
        [
          b('Excusez-moi, quel est le prix de la table, s’il vous plaît ?', 'Excusez-moi, quel est le prix de la table, s’il vous plaît ?'),
          b('La table est pour combien de personnes ?', 'La table est pour combien de personnes ?'),
          b('Dans quel quartier de Montréal habitez-vous ?', 'Dans quel quartier de Montréal habitez-vous ?'),
          b('La table est-elle en bois ou en plastique ?', 'La table est-elle en bois ou en plastique ?'),
        ],
        {
          timer: 35,
          explain: b('The ad already gives material (bois), seats (six places), and neighborhood (Plateau, Montréal); only the price is missing!', 'L’annonce précise déjà bois, six places et Plateau ; seul le prix manque.'),
        },
      ),
      hear(
        'La table coûte quatre-vingts dollars, et elle est disponible samedi matin.',
        b('What two pieces of information did the seller just give you?', 'Quelles deux informations le vendeur vient-il de vous donner ?'),
        [
          b('The price (80 dollars) and the pickup day (Saturday morning)', 'Le prix (80 dollars) et la disponibilité (samedi matin)'),
          b('The street number and the phone number', 'Le numéro de rue et le numéro de téléphone'),
          b('The table color and the size in meters', 'La couleur de la table et la taille en mètres'),
          b('That the table is already sold', 'Que la table est déjà vendue'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('Listen for the number (« quatre-vingts dollars ») and time (« samedi matin »).', 'Repérez le chiffre (« quatre-vingts dollars ») et le moment (« samedi matin »).'),
        },
      ),
      mc(
        P.form,
        [
          b('Excusez-moi, quel est le prix de cette table, s’il vous plaît ?', 'Excusez-moi, quel est le prix de cette table, s’il vous plaît ?'),
          b('Excusez-moi, quelle est le prix de cette table ?', 'Excusez-moi, quelle est le prix de cette table ?'),
          b('Tu vends la table à quel prix ?', 'Tu vends la table à quel prix ?'),
          b('Où est le prix de cette table ?', 'Où est le prix de cette table ?'),
        ],
        {
          explain: b('« Prix » is masculine -> « quel est le prix » (never « quelle » or « où »), and always use polite « vous ».', '« Prix » est masculin : on dit toujours « quel est le prix » avec le vouvoiement.'),
        },
      ),
      sort(
        b('Sort each phrase into Good A1 TEF Question vs Exam Trap (rude or redundant).', 'Classez chaque phrase : Bonne question A1 ou Piège (impoli ou déjà écrit).'),
        [b('Good polite A1 question', 'Bonne question polie A1'), b('Exam trap to avoid', 'Piège à éviter')],
        [
          ['Excusez-moi, quel est le prix par mois, s’il vous plaît ?', 0],
          ['Salut, combien tu veux pour ton vélo ?', 1],
          ['À quelle heure commence le cours du samedi ?', 0],
          ['Est-ce que la table a six places ? (déjà écrit dans l’annonce)', 1],
          ['Où se trouve exactement votre magasin ?', 0],
          ['C’est trop cher ! Au revoir !', 1],
        ],
      ),
      gap(
        P.completeText,
        'Excusez-moi, ___ est le prix du billet ? Et ___ se trouve la salle ? ___ commencent les cours, s’il vous plaît ?',
        [['quel'], ['où'], ['À quelle heure']],
        {
          choices: [
            ['quel', 'quelle', 'quand'],
            ['où', 'combien', 'qui'],
            ['À quelle heure', 'Quel est', 'Où est'],
          ],
          explain: b('Masculine « quel est le prix », location « où se trouve », and time « À quelle heure commencent… ? ».', '« Quel est le prix » (masculin), « où se trouve » (lieu) et « À quelle heure » (horaire).'),
        },
      ),
      ord(
        P.order,
        'Excusez-moi , quel est le prix du vélo ?',
        {
          tr: b('Excuse me, what is the price of the bicycle?', 'Excusez-moi, quel est le prix du vélo ?'),
          extra: ['quand'],
          explain: b('Polite opener « Excusez-moi , » + masculine interrogative « quel est le prix du vélo ? ».', 'Ouverture polie suivie de « quel est le prix du vélo ? ».'),
        },
      ),
      conj(
        'être',
        b('Present tense (essential for asking time, place, and availability)', 'Présent (indispensable pour lieu, heure et disponibilité)'),
        [
          ['je', 'suis'],
          ['tu', 'es'],
          ['il / elle / c’', 'est'],
          ['nous', 'sommes'],
          ['vous', 'êtes'],
          ['ils / elles', 'sont'],
        ],
        {
          given: [0, 2],
          explain: b('Use c’est / il est for singular questions (« Où est le bureau ? ») and vous êtes (« Vous êtes ouvert le dimanche ? »).', 'Employez « Où est… ? », « C’est quand ? » et « Vous êtes ouvert… ? ».'),
        },
      ),
      say(
        'Excusez-moi, quel est le prix, s’il vous plaît ?',
        b('Excuse me, what is the price, please?', 'Excusez-moi, quel est le prix, s’il vous plaît ?'),
        { tip: b('Keep a rising, friendly question tone at the end of "s’il vous plaît ?".', 'Montez légèrement la voix à la fin pour poser une question ouverte et polie.') },
      ),
    ],
    [
      b('Check gender on key question words: Quel est le prix ? (m.) vs Quelle est l’adresse ? (f.).', 'Attention au genre : Quel est le prix ? (masc.) et Quelle est l’adresse ? (fém.).'),
      b('Never ask details already printed in the ad; ask about missing price, exact time, or address.', 'Ne redemandez jamais ce qui figure dans l’annonce ; ciblez prix, heure exacte et adresse.'),
      b('Put « Excusez-moi » before direct questions and « s’il vous plaît » at the end.', 'Ajoutez « Excusez-moi » et « s’il vous plaît » pour adoucir chaque question directe.'),
    ],
    [
      ['quel est le prix ?', b('what is the price?', 'question polie pour demander le tarif')],
      ['où se trouve… ?', b('where is … located?', 'question polie pour demander un lieu précis')],
      ['à quelle heure ?', b('at what time?', 'question pour connaître l’horaire exact')],
      ['disponible', b('available', 'libre, pas encore vendu ou complet')],
      ['coûter', b('to cost', 'avoir tel prix')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eoa-01-l3-live-call-location-schedule', 'tef26-eoa-01-l3-appel-en-direct-lieu-et-horaires'],
    b('Live phone simulation: asking where & when', 'Appel simulé : demander où et quand'),
    b('Practice a realistic audio-only TEF Section A phone call focused on schedule, location, and exact address.', 'S’entraîner à un appel audio réaliste de section A centré sur les horaires, le jour et l’adresse exacte.'),
    [
      b('Ask clear follow-up questions about days, opening hours, and exact street address', 'Poser des questions précises sur le jour, l’heure et l’adresse exacte'),
      b('Navigate a live audio-only phone call without seeing the speaker’s lines first', 'Suivre un appel téléphonique audio seul en choisissant la réplique juste'),
      b('Ask « Où se trouve… ? » clearly and accurately aloud', 'Prononcer avec aisance « Où se trouve… ? » à l’oral'),
    ],
    13,
    [
      card(
        b('Asking where and when clearly on the phone', 'Demander où et quand avec précision au téléphone'),
        b(
          'Even when an ad names a building or neighborhood, you still need the **exact address** and **exact hours**. Use these clear A1 questions:',
          'Même si l’annonce cite un quartier ou un centre, demandez toujours l’**adresse exacte** et les **horaires précis** :',
        ),
        {
          ex: [
            ['Où se trouve exactement le centre culturel ?', b('Where exactly is the cultural center located?', 'Demande l’adresse exacte ou le repère de transport.')],
            ['Quel jour et à quelle heure commence le cours ?', b('Which day and at what time does the class start?', 'Demande le jour et l’heure de début.')],
            ['C’est près d’une station de métro ou d’un arrêt de bus ?', b('Is it near a metro station or a bus stop?', 'Demande comment venir en transports.')],
          ],
        },
      ),
      doc(
        DOC_AD_COURS_FRANCAIS,
        b('What essential schedule information is MISSING from this French club ad?', 'Quelle information essentielle sur l’horaire MANQUE dans cette annonce ?'),
        [
          b('The days and exact hours of the sessions', 'Les jours et les heures exactes des séances'),
          b('Whether the sessions are in small groups', 'Si les séances se font en petit groupe'),
          b('How to register for the club', 'Comment s’inscrire au club'),
          b('The name of the cultural center', 'Le nom du centre culturel'),
        ],
        {
          timer: 35,
          explain: b('The ad names the center (Saint-Jean), group format (petit groupe), and registration method (par téléphone), but gives NO day or time.', 'L’annonce indique le centre, le petit groupe et l’inscription par téléphone, mais aucun jour ni horaire.'),
        },
      ),
      dlg(
        b('Audio phone call: calling the French conversation club', 'Appel téléphonique : appeler le club de conversation'),
        b('Listen carefully to Madame Dupont on the phone and choose the best A1 line at each turn.', 'Écoutez Madame Dupont au téléphone et choisissez la meilleure réponse A1 à chaque étape.'),
        [['Vous', 'm'], ['Madame Dupont', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle pour l’annonce du club de français. Avez-vous un moment ?', 'Allô, c’est quand le club ?', 'Salut ! Tu fais un cours de français ?'], explain: b('Open every TEF phone call with a polite greeting, vous, and the reason for your call.', 'Ouvrez chaque appel avec bonjour, le vouvoiement et le motif de l’appel.') }],
          [1, 'Bonjour Monsieur ! Oui, bien sûr, je vous écoute.', 'Hello Sir! Yes, of course, I am listening.'],
          [0, { options: ['Merci beaucoup. Quel jour et à quelle heure ont lieu les séances, s’il vous plaît ?', 'C’est en petit groupe ?', 'Comment on s’inscrit par téléphone ?'], explain: b('Group size and phone registration are already in the ad! Ask for missing day and time.', 'Le petit groupe et l’inscription par téléphone sont déjà écrits ; demandez le jour et l’heure.') }],
          [1, 'Le mardi soir, de dix-huit heures à dix-neuf heures trente.', 'On Tuesday evenings, from six to seven thirty p.m.'],
          [0, { options: ['Très bien, je note. Et où se trouve exactement le centre culturel, s’il vous plaît ?', 'D’accord, bonsoir !', 'Quel jour c’est le mardi ?'], explain: b('React briefly (« Très bien, je note. ») then ask for the missing exact location.', 'Réagissez brièvement (« Très bien, je note ») puis demandez l’adresse exacte.') }],
          [1, 'Au dix-huit, rue Victor-Hugo, juste devant la station de métro Saint-Jean.', 'At 18 Victor-Hugo Street, right in front of the Saint-Jean metro station.'],
        ],
        true,
      ),
      hear(
        'Le club est ouvert le mardi soir, de dix-huit heures à dix-neuf heures trente. Nous sommes juste devant la station de métro.',
        b('When does the club meet and where is it?', 'Quand le club se réunit-il et où se trouve-t-il ?'),
        [
          b('Tuesday from 6:00 to 7:30 p.m., right in front of the metro station', 'Le mardi de 18 h à 19 h 30, juste devant le métro'),
          b('Wednesday morning at 8:00 a.m., behind the hospital', 'Le mercredi matin à 8 h, derrière l’hôpital'),
          b('Tuesday at 9:30 p.m., far from the bus stop', 'Le mardi à 21 h 30, loin de l’arrêt de bus'),
          b('Saturday afternoon, next to the train station', 'Le samedi après-midi, à côté de la gare'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Listen for « mardi soir », « dix-huit heures » (18 h), « dix-neuf heures trente » (19 h 30), and « devant la station de métro ».', 'Repérez « mardi soir », « dix-huit heures à dix-neuf heures trente » et « devant la station de métro ».'),
        },
      ),
      dict(
        'Où se trouve le centre culturel, s’il vous plaît ?',
        {
          voice: 'm',
          hint: b('Notice the grave accent on « Où » and the cedilla/t? No cedilla needed: « centre culturel ».', 'Attention à l’accent grave sur « Où » et à la virgule avant « s’il vous plaît ».'),
        },
      ),
      mc(
        P.form,
        [
          b('Excusez-moi, où se trouve votre magasin, s’il vous plaît ?', 'Excusez-moi, où se trouve votre magasin, s’il vous plaît ?'),
          b('Excusez-moi, où se trouvent votre magasin ?', 'Excusez-moi, où se trouvent votre magasin ?'),
          b('Excusez-moi, où trouve votre magasin ?', 'Excusez-moi, où trouve votre magasin ?'),
          b('Excusez-moi, quand se trouve votre magasin ?', 'Excusez-moi, quand se trouve votre magasin ?'),
        ],
        {
          explain: b('Singular subject « votre magasin » takes reflexive singular « se trouve » (is located), with « où » (where).', 'Sujet singulier « votre magasin » : on emploie le verbe pronominal singulier « où se trouve… ».'),
        },
      ),
      gap(
        P.completeText,
        'Excusez-moi, où ___ la salle de sport, s’il vous plaît ? Et ___ ont lieu les cours pour débutants ?',
        [['se trouve'], ['quel jour']],
        {
          choices: [
            ['se trouve', 'se trouvent', 'habite'],
            ['quel jour', 'combien coûte', 'quelle rue'],
          ],
          explain: b('« La salle de sport » is singular -> « se trouve »; asking when classes happen uses « quel jour ».', '« La salle de sport » est singulier (« se trouve ») ; pour le moment des cours, « quel jour ».'),
        },
      ),
      sort(
        b('Sort each question by what it asks: Place, Time, or Price.', 'Classez chaque question selon son thème : Lieu, Horaire ou Prix.'),
        [b('Place (Où ?)', 'Lieu (Où ?)'), b('Time / Day (Quand ?)', 'Horaire / Jour (Quand ?)'), b('Price (Combien ?)', 'Prix (Combien ?)')],
        [
          ['Où se trouve la boutique, s’il vous plaît ?', 0],
          ['À quelle heure ferme le centre le soir ?', 1],
          ['Quel est le prix pour un mois ?', 2],
          ['C’est près de la station de métro ?', 0],
          ['Combien coûte la leçon d’essai ?', 2],
          ['Les cours ont lieu quel jour ?', 1],
        ],
      ),
      ord(
        P.order,
        'Où se trouve votre boutique , s’il vous plaît ?',
        {
          tr: b('Where is your shop located, please?', 'Où se trouve votre boutique, s’il vous plaît ?'),
          extra: ['combien'],
          explain: b('Question word « Où » + reflexive verb « se trouve » + subject « votre boutique » + polite ending.', '« Où » + « se trouve » + sujet + « s’il vous plaît ? ».'),
        },
      ),
      say(
        'Où se trouve exactement votre magasin, s’il vous plaît ?',
        b('Where exactly is your store located, please?', 'Où se trouve exactement votre magasin, s’il vous plaît ?'),
        { tip: b('Link "se trouve exactement" smoothly and keep a polite question rise.', 'Enchaînez « se trouve exactement » sans couper les mots.') },
      ),
    ],
    [
      b('Use « Où se trouve… ? » + singular noun for exact addresses, and ask if transit is nearby.', 'Employez « Où se trouve… ? » pour l’adresse exacte et demandez s’il y a un métro ou un bus proche.'),
      b('Combine day and time clearly: « Quel jour et à quelle heure… ? ».', 'Regroupez jour et horaire clairement : « Quel jour et à quelle heure… ? ».'),
      b('React with 2-3 words (« Très bien, je note ») between questions instead of jumping coldly.', 'Placez une courte réaction (« Très bien, je note ») avant la question suivante.'),
    ],
    [
      ['où se trouve… ?', b('where is … located?', 'sert à demander l’adresse précise d’un lieu')],
      ['exactement', b('exactly', 'avec précision')],
      ['les séances (f. pl.)', b('sessions / meetings', 'rendez-vous d’un club ou d’un atelier')],
      ['juste devant', b('right in front of', 'directement à l’entrée ou en face')],
      ['le mardi soir', b('on Tuesday evenings (every Tuesday evening)', 'tous les mardis en soirée')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eoa-01-l4-reacting-and-closing-call', 'tef26-eoa-01-l4-reagir-et-conclure-l-appel'],
    b('Reacting politely & closing the phone call', 'Réagir poliment et conclure l’appel'),
    b('Listen to the examiner’s answers, react naturally between questions, and end every call warmly.', 'Écouter les réponses de l’examinateur, réagir naturellement entre deux questions et conclure avec chaleur.'),
    [
      b('Acknowledge answers naturally with D’accord, merci and C’est noté', 'Accuser réception naturellement avec D’accord, merci et C’est noté'),
      b('Handle a complete audio-only phone inquiry including availability and price', 'Mener un appel audio complet en demandant disponibilité, prix et horaire'),
      b('Deliver a warm, natural TEF closing: Merci beaucoup, bonne journée !', 'Prononcer une conclusion polie et fluide : Merci beaucoup, bonne journée !'),
    ],
    13,
    [
      tip(
        b('Don’t rush the end of the call!', 'Soignez vos réactions et la fin de l’appel'),
        b(
          'In TEF Section A, examiners evaluate **interaction**, not just a list of questions. After an answer, say **D’accord, merci.** or **C’est noté !** before moving on. At the end of the 5 minutes, always close warmly: **Merci beaucoup pour votre aide, bonne journée !**',
          'En section A du TEF, le jury note l’**interaction**, pas une simple récitation. Après chaque réponse, dites **D’accord, merci.** ou **C’est noté !**. À la fin de l’appel, concluez toujours chaleureusement : **Merci beaucoup pour votre aide, bonne journée !**',
        ),
      ),
      flash(
        b('Essential reaction & closing formulas', 'Formules pour réagir et prendre congé'),
        [
          ['D’accord, merci.', b('Okay, thank you.', 'réaction simple et polie après une réponse')],
          ['C’est noté.', b('Noted / Got it.', 'montre que vous notez l’information reçue')],
          ['C’est parfait !', b('That is great / perfect!', 'montre que l’horaire ou le prix vous convient')],
          ['Merci beaucoup.', b('Thank you very much.', 'remerciement poli et chaleureux')],
          ['Bonne journée !', b('Have a nice day!', 'formule de fin d’appel en journée')],
          ['Au revoir, Monsieur.', b('Goodbye, Sir.', 'salutation finale polie')],
        ],
      ),
      doc(
        DOC_AD_GUITARE,
        b('Which two questions ask for useful information MISSING from this guitar lesson ad?', 'Quelles deux questions demandent des informations absentes de cette annonce ?'),
        [
          b('What is the price per hour, and where do the lessons take place?', 'Quel est le prix pour une heure, et où se trouvent les cours ?'),
          b('Is the course good for beginners, and are guitars lent at the first class?', 'Est-ce pour les débutants, et prêtez-vous une guitare au premier cours ?'),
          b('Can adults join, and when should one call?', 'Les adultes peuvent-ils venir, et quand faut-il appeler ?'),
          b('Is the teacher patient, and is it a piano class?', 'Le professeur est-il patient, et est-ce un cours de piano ?'),
        ],
        {
          timer: 35,
          explain: b('Beginners, all ages, borrowed guitar for the first class, and calling in the evening are already printed. Price and location are missing!', 'Débutants, tous âges, prêt d’instrument et appel le soir sont déjà écrits ; prix et lieu manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: calling the guitar teacher', 'Appel téléphonique : appeler le professeur de guitare'),
        b('Listen to Monsieur Martin on the phone. React politely to his answers and close the call warmly.', 'Écoutez Monsieur Martin au téléphone. Réagissez poliment à ses réponses puis concluez chaleureusement.'),
        [['Vous', 'f'], ['Monsieur Martin', 'm']],
        [
          [0, 'Allô, bonjour Monsieur ! Je vous appelle pour votre annonce de cours de guitare. Avez-vous un moment ?', 'Hello Sir! I am calling about your guitar lesson ad. Do you have a moment?'],
          [1, 'Bonjour Madame ! Oui, avec plaisir. Que voulez-vous savoir ?', 'Hello Madam! Yes, gladly. What would you like to know?'],
          [0, { options: ['Excusez-moi, quel est le prix du cours et à quelle heure commence-t-il ?', 'Tu joues bien de la guitare ?', 'Est-ce que vous prêtez une guitare au premier cours ?'], explain: b('Ask missing details (price and time) politely instead of repeating what is in the ad.', 'Demandez les infos absentes (prix et heure) avec politesse sans répéter l’annonce.') }],
          [1, 'Le cours coûte vingt euros pour une heure, et c’est le samedi matin à dix heures.', 'The class costs twenty euros for one hour, and it is on Saturday morning at ten o’clock.'],
          [0, { options: ['D’accord, c’est noté ! Et où se trouve exactement votre salle, s’il vous plaît ?', 'Vingt euros ! Non merci !', 'Le cours coûte combien déjà ?'], explain: b('Acknowledge the price/time (« D’accord, c’est noté ! ») then ask for the missing address.', 'Réagissez (« D’accord, c’est noté ! ») avant de demander l’adresse absente.') }],
          [1, 'Nous sommes au quatre, rue des Fleurs, près de la mairie.', 'We are at 4 Rue des Fleurs, near city hall.'],
          [0, { options: ['C’est parfait, merci beaucoup pour votre aide ! Bonne journée, Monsieur !', 'Salut !', 'Où est la mairie ?'], explain: b('Thank the speaker and say « Bonne journée ! » to close the call naturally.', 'Remerciez et souhaitez une bonne journée pour clôturer poliment l’appel.') }],
        ],
        true,
      ),
      hear(
        'Le cours coûte vingt euros pour une heure, et c’est le samedi matin à dix heures.',
        b('What are the price and schedule of the guitar class?', 'Quel est le prix et quel est l’horaire du cours de guitare ?'),
        [
          b('20 euros per hour, Saturday morning at 10:00 a.m.', '20 euros pour une heure, le samedi matin à 10 h'),
          b('10 euros per hour, Saturday evening at 8:00 p.m.', '10 euros pour une heure, le samedi soir à 20 h'),
          b('20 euros per month, Sunday morning at 10:00 a.m.', '20 euros par mois, le dimanche matin à 10 h'),
          b('12 euros per hour, Tuesday morning at 10:00 a.m.', '12 euros pour une heure, le mardi matin à 10 h'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('Twenty euros (« vingt euros ») for one hour (« pour une heure ») on Saturday morning at ten (« samedi matin à dix heures »).', 'Repérez « vingt euros », « une heure » et « samedi matin à dix heures ».'),
        },
      ),
      mc(
        P.best,
        [
          b('D’accord, merci ! Et où se trouve votre salle, s’il vous plaît ?', 'D’accord, merci ! Et où se trouve votre salle, s’il vous plaît ?'),
          b('Adresse.', 'Adresse.'),
          b('Je n’écoute pas, c’est où ?', 'Je n’écoute pas, c’est où ?'),
          b('Quel est le prix encore une fois ?', 'Quel est le prix encore une fois ?'),
        ],
        {
          fr: 'Le vendeur vient de vous donner le prix. Comment réagir et poser la question suivante ?',
          explain: b('React briefly (« D’accord, merci ! ») then introduce your next question smoothly with « Et… ».', 'Accusez réception (« D’accord, merci ! ») puis enchaînez avec « Et où se trouve… ? ».'),
        },
      ),
      sort(
        b('Sort each phrase by its place in the phone call: Opening, Middle Reaction, or Closing.', 'Classez chaque phrase selon le moment de l’appel : Début, Milieu ou Fin.'),
        [b('Open the call', 'Ouvrir l’appel'), b('React in the middle', 'Réagir au milieu'), b('Close warmly', 'Conclure poliment')],
        [
          ['Allô, bonjour Monsieur, je vous appelle pour votre annonce.', 0],
          ['D’accord, c’est noté, merci.', 1],
          ['Merci beaucoup pour votre aide, bonne journée !', 2],
          ['Est-ce que vous avez deux minutes, s’il vous plaît ?', 0],
          ['Très bien, c’est parfait !', 1],
          ['Je vais réfléchir et je vous rappelle. Au revoir !', 2],
        ],
      ),
      gap(
        P.completeText,
        'D’accord, c’est ___ ! Merci ___ pour ces informations, bonne ___ et au revoir !',
        [['noté'], ['beaucoup'], ['journée']],
        {
          choices: [
            ['noté', 'cher', 'vendu'],
            ['beaucoup', 'petit', 'comment'],
            ['journée', 'annonce', 'question'],
          ],
          explain: b('« C’est noté ! » + « Merci beaucoup » + « bonne journée » = classic polite French closing.', 'Formules exactes : « C’est noté ! », « Merci beaucoup » et « bonne journée ! ».'),
        },
      ),
      ord(
        P.order,
        'Merci beaucoup pour votre aide , bonne journée !',
        {
          tr: b('Thank you very much for your help, have a nice day!', 'Merci beaucoup pour votre aide, bonne journée !'),
          extra: ['salut'],
          explain: b('Thanking phrase (« Merci beaucoup pour votre aide ») followed cleanly by « bonne journée ! ».', 'Remerciement poli suivi du souhait final « bonne journée ! ».'),
        },
      ),
      say(
        'D’accord, c’est noté. Et quel est le prix du cours, s’il vous plaît ?',
        b('Okay, noted. And what is the price of the class, please?', 'D’accord, c’est noté. Et quel est le prix du cours, s’il vous plaît ?'),
        { tip: b('Pause briefly after "c’est noté" before raising your pitch for the question.', 'Marquez une pause après « c’est noté » avant d’enchaîner sur la question.') },
      ),
      say(
        'Merci beaucoup pour votre aide, bonne journée !',
        b('Thank you very much for your help, have a nice day!', 'Merci beaucoup pour votre aide, bonne journée !'),
        { tip: b('Smile slightly as you speak so "bonne journée !" sounds warm and natural.', 'Gardez une intonation chaleureuse sur « bonne journée ! ». ') },
      ),
    ],
    [
      b('React after each answer (« D’accord, merci », « C’est noté ») before asking your next question.', 'Réagissez toujours en quelques mots (« D’accord, merci », « C’est noté ») entre deux questions.'),
      b('Close every call warmly with « Merci beaucoup pour votre aide, bonne journée ! ».', 'Terminez toujours poliment par « Merci beaucoup pour votre aide, bonne journée ! ».'),
      b('Avoid repeating questions whose answers were just spoken or printed in the ad.', 'Écoutez la réponse reçue pour rebondir sans poser deux fois la même question.'),
    ],
    [
      ['c’est noté', b('noted / got it', 'j’ai bien compris et noté l’information')],
      ['c’est parfait', b('that is perfect', 'cela me convient très bien')],
      ['merci beaucoup', b('thank you very much', 'remerciement chaleureux')],
      ['bonne journée', b('have a great day', 'formule amicale et polie pour dire au revoir en journée')],
      ['votre aide (f.)', b('your help', 'le soutien ou les renseignements donnés')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eoa-01-l5-devoir-note-tef', 'tef26-eoa-01-l5-devoir-note-tef'],
    b('Graded TEF Assignment: EO Section A Phone Call', 'Devoir noté type TEF : appel téléphonique Section A'),
    b('Complete your graded A1 TEF Section A phone inquiry assignment on a cooking workshop ad.', 'Réussir le devoir noté type TEF Section A (niveau A1) autour d’un atelier de cuisine.'),
    [
      b('Filter printed ad details from missing questions under timed TEF Section A prep', 'Séparer rapidement les informations écrites de celles à demander sous chrono'),
      b('Understand spoken replies on price, schedule, and location on single play', 'Comprendre prix, horaire et lieu dès la première écoute au téléphone'),
      b('Complete a full audio-only simulated phone call from Allô, bonjour to Bonne journée', 'Réussir un appel audio complet de l’ouverture polie à la prise de congé finale'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section A Phone Call (A1)', 'Devoir noté type TEF : EO Section A Appel téléphonique (A1)'),
        b(
          '**Exam Protocol**: Read the new classified ad carefully, pass the timed comprehension and question-form items (zero penalty on MCQs), then complete the **full audio-only phone simulation** on the cooking workshop ad. Keep **vous**, clear **question words**, polite **reactions**, and a **warm goodbye**.',
          '**Protocole d’examen** : lisez attentivement l’annonce, répondez aux questions chronométrées (écoute, forme et ordre des mots), puis réussissez l’**appel téléphonique audio complet** sur l’atelier de cuisine. Gardez le **vouvoiement**, des **questions simples et justes**, des **réactions polies** et une **clôture chaleureuse**.',
        ),
      ),
      doc(
        DOC_EXAM_ATELIER_CUISINE,
        b('Which detail is ALREADY in this cooking workshop ad (so do NOT ask it on the phone)?', 'Quelle information est DÉJÀ écrite dans l’annonce (donc inutile à demander) ?'),
        [
          b('The day and neighborhood (Saturday afternoon, Saint-Roch, Québec)', 'Le jour et le quartier (samedi après-midi, Saint-Roch, Québec)'),
          b('The exact price of the workshop', 'Le prix exact de l’atelier'),
          b('The exact start and end time', 'L’heure précise de début et de fin'),
          b('Whether ingredients are included in the price', 'Si les ingrédients sont compris dans le prix'),
        ],
        {
          timer: 40,
          explain: b('« Samedi après-midi » and « Quartier Saint-Roch, Québec » are printed in the ad; price, exact clock times, and inclusions are missing!', 'Le samedi après-midi et le quartier Saint-Roch sont déjà indiqués ; prix, heure exacte et ingrédients inclus manquent.'),
        },
      ),
      hear(
        'Allô, bonjour ! Oui, je suis libre un moment. Vous appelez pour l’atelier de cuisine ?',
        b('Choose your best polite opening reply with a relevant first question.', 'Choisissez votre meilleure réponse polie suivie d’une première question utile.'),
        [
          b('Oui, bonjour Madame ! Je vous appelle pour l’atelier de cuisine. Quel est le prix, s’il vous plaît ?', 'Oui, bonjour Madame ! Je vous appelle pour l’atelier de cuisine. Quel est le prix, s’il vous plaît ?'),
          b('Salut ! C’est quel jour l’atelier de cuisine ?', 'Salut ! C’est quel jour l’atelier de cuisine ?'),
          b('Non, je cherche un vélo bleu à Lyon.', 'Non, je cherche un vélo bleu à Lyon.'),
          b('Merci beaucoup pour votre aide, bonne journée !', 'Merci beaucoup pour votre aide, bonne journée !'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Confirms the ad politely using vous and asks for missing info (price), rather than repeating the day (Saturday) or hanging up early.', 'Confirme l’objet de l’appel au vouvoiement et pose la question utile sur le prix (absent de l’annonce).'),
        },
      ),
      hear(
        'L’atelier coûte trente-cinq dollars par personne. Tout est compris dans le prix.',
        b('What did the speaker tell you, and what is the most logical next question?', 'Que vient de dire l’interlocutrice et quelle question logique poser ensuite ?'),
        [
          b('It costs 35 dollars all-inclusive; ask the exact start time or street address next.', 'Cela coûte 35 dollars tout compris ; demandez maintenant l’heure précise ou l’adresse exacte.'),
          b('It costs 35 dollars; ask again if ingredients are extra.', 'Cela coûte 35 dollars ; redemandez si les ingrédients sont payants en plus.'),
          b('It costs 55 dollars; ask which city it is in.', 'Cela coûte 55 dollars ; demandez dans quelle ville cela a lieu.'),
          b('It is free; hang up immediately without saying goodbye.', 'C’est gratuit ; raccrochez tout de suite sans dire au revoir.'),
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('« Tout est compris » answers inclusions, so move smoothly to another missing detail: exact time or street address.', '« Tout est compris » répond déjà aux frais inclus ; enchaînez sur l’heure précise ou l’adresse exacte.'),
        },
      ),
      mc(
        P.form,
        [
          b('Excusez-moi, à quelle heure commence l’atelier, s’il vous plaît ?', 'Excusez-moi, à quelle heure commence l’atelier, s’il vous plaît ?'),
          b('Excusez-moi, à quel heure commence l’atelier ?', 'Excusez-moi, à quel heure commence l’atelier ?'),
          b('Tu commences à quelle heure l’atelier ?', 'Tu commences à quelle heure l’atelier ?'),
          b('Quelle est le prix de l’atelier ?', 'Quelle est le prix de l’atelier ?'),
        ],
        {
          timer: 30,
          explain: b('« Heure » is feminine -> « à quelle heure », polite « Excusez-moi » + « s’il vous plaît », and polite vous context.', '« Heure » est féminin : toujours « à quelle heure » avec politesse et vouvoiement.'),
        },
      ),
      gap(
        P.completeText,
        '___ , bonjour Madame. Je vous ___ pour l’atelier. Quel est le ___ , s’il vous plaît ? Très bien, merci beaucoup, bonne ___ !',
        [['Allô'], ['appelle'], ['prix'], ['journée']],
        {
          choices: [
            ['Allô', 'Salut', 'Au revoir'],
            ['appelle', 'regarde', 'habite'],
            ['prix', 'nom', 'jour'],
            ['journée', 'table', 'adresse'],
          ],
          explain: b('Covers the full phone arc: « Allô, bonjour » -> « Je vous appelle » -> « Quel est le prix » -> « bonne journée ! ».', 'Reprend les quatre temps clés de l’appel : accueil, motif, prix et salutations finales.'),
        },
      ),
      ord(
        P.order,
        'Excusez-moi , à quelle heure finit l’atelier de cuisine ?',
        {
          tr: b('Excuse me, at what time does the cooking workshop end?', 'Excusez-moi, à quelle heure finit l’atelier de cuisine ?'),
          extra: ['salut'],
          explain: b('Polite opener « Excusez-moi , » + time phrase « à quelle heure » + verb « finit » + subject.', '« Excusez-moi , » + « à quelle heure » + verbe « finit » + sujet.'),
        },
      ),
      conj(
        'pouvoir',
        b('Present tense (polite phone questions: Est-ce que je peux… ? / Pouvez-vous… ?)', 'Présent (demander avec politesse : Est-ce que je peux… ? / Pouvez-vous… ?)'),
        [
          ['je', 'peux'],
          ['tu', 'peux'],
          ['il / elle', 'peut'],
          ['nous', 'pouvons'],
          ['vous', 'pouvez'],
          ['ils / elles', 'peuvent'],
        ],
        {
          given: [0, 4],
          explain: b('Use « Est-ce que je peux réserver aujourd’hui ? » or « Pouvez-vous répéter, s’il vous plaît ? ».', 'Indispensable au téléphone : « Est-ce que je peux… ? » et « Pouvez-vous répéter… ? ».'),
        },
      ),
      dict(
        'Merci beaucoup pour ces informations, bonne journée et au revoir.',
        {
          voice: 'f',
          hint: b('Watch plural « ces informations » and comma before « bonne journée ».', 'Attention au pluriel « ces informations » et à la virgule avant « bonne journée ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-A Audio Phone Call: Cooking Workshop', 'Appel noté TEF EO-A : Atelier de cuisine au Québec'),
        b('Complete the full audio-only simulated TEF phone inquiry with Chef Camille from opening greeting to final goodbye.', 'Menez l’appel téléphonique audio complet avec la cheffe Camille, de l’accueil poli jusqu’à l’au revoir.'),
        [['Vous', 'm'], ['Cheffe Camille', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle pour votre annonce de l’atelier de cuisine. Vous avez un moment ?', 'Bonjour ! C’est dans quel quartier de Québec ?', 'Salut Camille, ça coûte combien ?'], explain: b('Open politely with Allô, bonjour + vous, and do not ask the neighborhood already written in the ad.', 'Ouvrez poliment avec Allô, bonjour et le vouvoiement sans redemander le quartier déjà écrit.') }],
          [1, 'Allô, bonjour Monsieur ! Oui, bien sûr, je vous écoute avec plaisir.', 'Hello Sir! Yes, of course, I am listening gladly.'],
          [0, { options: ['Merci ! Excusez-moi, quel est le prix de l’atelier, s’il vous plaît ?', 'L’atelier est le samedi après-midi ?', 'C’est pour combien de recettes ?'], explain: b('Ask the missing price rather than repeating Saturday afternoon or three recipes.', 'Demandez le prix absent au lieu de répéter le samedi ou les trois recettes.') }],
          [1, 'C’est trente-cinq dollars par personne, et tous les ingrédients sont inclus.', 'It is thirty-five dollars per person, and all ingredients are included.'],
          [0, { options: ['D’accord, c’est noté ! À quelle heure commence l’atelier, et où se trouve votre cuisine exactement ?', 'Non, merci, c’est trop cher !', 'Est-ce que les ingrédients sont compris ?'], explain: b('React politely (« D’accord, c’est noté ! ») and ask missing start time + exact street address.', 'Réagissez puis enchaînez sur deux informations manquantes : l’heure exacte et l’adresse.') }],
          [1, 'Nous commençons à quatorze heures précises, au vingt-deux, rue Saint-Joseph, dans le quartier Saint-Roch.', 'We start at two o’clock sharp, at 22 Rue Saint-Joseph, in the Saint-Roch district.'],
          [0, { options: ['C’est parfait, merci beaucoup pour votre aide ! Bonne journée, Madame !', 'Okay, salut !', 'Quelle est la couleur de la porte ?'], explain: b('Confirm cheerfully and close with « Merci beaucoup… Bonne journée, Madame ! ».', 'Concluez chaleureusement avec remerciement et « Bonne journée, Madame ! ». ') }],
        ],
        true,
      ),
      say(
        'Merci beaucoup pour ces informations, bonne journée et au revoir !',
        b('Thank you very much for this information, have a nice day and goodbye!', 'Merci beaucoup pour ces informations, bonne journée et au revoir !'),
        { tip: b('Speak calmly and warmly to finish your TEF Section A call strongly.', 'Concluez d’une voix posée et souriante pour réussir la fin de l’épreuve.') },
      ),
    ],
    [
      b('Follow the 4-beat A1 Section A rhythm: Polite Opener -> Missing Questions -> Short Reactions -> Warm Close.', 'Suivez le rythme en 4 temps : Accueil poli -> Questions utiles -> Réactions courtes -> Fin chaleureuse.'),
      b('Always check gender and agreement in your core stems: Quel est le prix ? / À quelle heure ? / Où se trouve… ?', 'Vérifiez vos formules réflexes : Quel est le prix ? / À quelle heure ? / Où se trouve… ?'),
      b('Speak clearly at a steady pace and never hesitate to ask « Pouvez-vous répéter, s’il vous plaît ? ».', 'Parlez calmement et n’hésitez pas à dire « Pouvez-vous répéter, s’il vous plaît ? » si besoin.'),
    ],
    [
      ['un atelier de cuisine', b('a cooking workshop', 'cours pratique pour apprendre des recettes en groupe')],
      ['tout est compris', b('everything is included', 'il n’y a rien à payer en plus')],
      ['quatorze heures précises', b('two o’clock sharp (14:00)', 'à deux heures de l’après-midi exactement')],
      ['pouvez-vous répéter ?', b('could you repeat, please?', 'formule polie quand on n’a pas bien compris')],
      ['ces informations (f. pl.)', b('this information', 'les renseignements donnés par téléphone')],
    ],
  ),
];

export default lessons;
