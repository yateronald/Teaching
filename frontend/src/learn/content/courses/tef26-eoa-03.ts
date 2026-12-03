import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare for TEF Expression Orale Section A (A2) on sports clubs, language/arts classes, and community workshops. Learn to ask ~10 clear, varied formal questions by phone covering trial sessions, included vs rented equipment, beginner level placement, medical certificates, and refund or make-up rules.',
    'Préparez l’expression orale section A du TEF (niveau A2) autour des clubs de sport, cours collectifs et ateliers de loisirs. Apprenez à poser environ 10 questions nettes et variées au téléphone sur les séances d’essai, le matériel fourni, les groupes débutants, le certificat médical et le remboursement.',
  ),
  outcomes: [
    b('Ask varied formal vous questions about trial classes, pricing tiers, and beginner placement', 'Poser des questions variées au vouvoiement sur les séances d’essai, tarifs et groupes débutants'),
    b('Verify whether equipment, uniforms, or materials are included or require rental fees', 'Vérifier si le matériel, la tenue ou les fournitures sont inclus ou loués en supplément'),
    b('Probe refund policies, missed-class make-ups, and medical certificates smoothly on the phone', 'Vérifier remboursements, rattrapages d’absences et certificat médical avec fluidité au téléphone'),
    b('Handle complete audio-only club inquiries with natural reactions and warm polite closings', 'Mener un appel audio complet au secrétariat d’un club avec réactions naturelles et prise de congé'),
  ],
};

const DOC_AD_NATATION_LAVAL: Doc = {
  look: 'ad',
  title: b('Petite annonce : Club aquatique de Laval - Natation', 'Petite annonce : Club aquatique de Laval - Natation'),
  text: 'CLUB AQUATIQUE DE LAVAL - Cours de natation adultes.\nPiscine couverte et chauffée, petits groupes dynamiques.\nSession d’automne ouverte dès le mois de septembre.\nAppelez le secrétariat pour plus de précisions.',
};

const DOC_AD_POTERIE_LYON: Doc = {
  look: 'ad',
  title: b('Petite annonce : Atelier Terre & Formes - Poterie (Lyon)', 'Petite annonce : Atelier Terre & Formes - Poterie (Lyon)'),
  text: 'ATELIER TERRE & FORMES - Cours de poterie et céramique.\nQuartier Jean-Macé (Lyon 7e), ambiance conviviale.\nSéances de 2 heures par semaine, tous âges bienvenus.\nInscriptions ouvertes par téléphone.',
};

const DOC_AD_ESCALADE_MONTREAL: Doc = {
  look: 'ad',
  title: b('Petite annonce : Salle d’escalade Bloc-Nord (Montréal)', 'Petite annonce : Salle d’escalade Bloc-Nord (Montréal)'),
  text: 'SALLE BLOC-NORD - Escalade intérieure (Rosemont, Montréal).\nOuvert 7 jours sur 7, murs variés, encadrement par moniteurs diplômés.\nIdéal pour se remettre en forme en toute saison.\nAppelez pour connaître nos formules.',
};

const DOC_AD_THEATRE_TOULOUSE: Doc = {
  look: 'ad',
  title: b('Petite annonce : Compagnie La Scène - Atelier théâtre', 'Petite annonce : Compagnie La Scène - Atelier théâtre'),
  text: 'COMPAGNIE LA SCÈNE - Atelier théâtre du soir à Toulouse.\nTravail de la voix, improvisation et spectacle en juin.\nPlaces limitées à 12 participants maximum.\nRenseignements auprès de la responsable au téléphone.',
};

const DOC_EXAM_YOGA_QUEBEC: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Centre Équilibre - Yoga & Pilates', 'Annonce type TEF : Centre Équilibre - Yoga & Pilates'),
  text: 'CENTRE ÉQUILIBRE - Cours de yoga et Pilates (Limoilou, Québec).\nSéances du lundi au samedi en petit groupe.\nSalle lumineuse, accès facile par plusieurs lignes de bus.\nInscriptions ouvertes pour la nouvelle session.',
};

const C = 'tef26-eoa-03';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eoa-03-l1-trial-sessions-beginner-groups', 'tef26-eoa-03-l1-essai-et-niveau-debutant'],
    b('Trial sessions, beginner groups & club fees', 'Séances d’essai, groupes débutants et tarifs'),
    b('Identify missing details in sports and workshop ads and ask polite A2 questions about trial lessons, level, and membership costs.', 'Repérer les oublis d’annonces de sport ou d’atelier et interroger poliment sur l’essai, le niveau requis et la cotisation.'),
    [
      b('Review TEF Section A rules for club and workshop ads (~10 varied questions in 5 minutes)', 'Maîtriser le scénario TEF Section A pour un club ou atelier (10 questions variées en 5 minutes)'),
      b('Ask politely about free or paid trial sessions (séance d’essai) and beginner group availability', 'Demander poliment les modalités de séance d’essai et de groupe débutant'),
      b('Distinguish annual membership dues (cotisation) from single-class or term fees', 'Distinguer cotisation annuelle, abonnement trimestriel et tarif à la séance'),
    ],
    12,
    [
      exam(
        b('TEF EO Section A (A2): Sports Clubs & Workshops', 'TEF EO Section A (A2) : clubs sportifs et ateliers'),
        b(
          'Leisure and sports ads appear constantly in **TEF Section A**. During your **5-minute phone call**, avoid repeating printed perks (*petits groupes*, *piscine chauffée*). Instead, cover the big missing topics with polite **vous**: **trial session**, **beginner group**, **equipment**, **schedule**, **membership fees**, **medical form**, and **refund/cancellation rules**.',
          'Les annonces de clubs et d’ateliers reviennent très souvent en **section A du TEF**. Pendant vos **5 minutes d’appel**, ne répétez pas ce qui est écrit (*petits groupes*, *piscine chauffée*). Visez les vraies questions absentes au **vouvoiement** : **séance d’essai**, **groupe débutant**, **matériel**, **horaires**, **cotisation**, **certificat médical** et **remboursement**.',
        ),
      ),
      card(
        b('Asking clearly about trial sessions & skill levels', 'Interroger sur la séance d’essai et le niveau'),
        b(
          'Never jump straight to price alone. At A2, combine polite verbs like **proposer** and **accepter** with inversion or indirect phrasing:',
          'Ne vous limitez pas au tarif. Au niveau A2, utilisez les verbes **proposer**, **accepter** ou **accueillir** avec inversion ou tournure indirecte :',
        ),
        {
          ex: [
            ['Proposez-vous une séance d’essai gratuite avant l’inscription définitive ?', b('Do you offer a free trial session before final registration?', 'Utilise l’inversion polie avec « Proposez-vous… ? ».')],
            ['Acceptez-vous les grands débutants dans le cours du soir ?', b('Do you accept complete beginners in the evening class?', 'Vérifie l’accès aux vrais débutants.')],
            ['J’aimerais savoir quel est le tarif pour une session de trois mois.', b('I would like to know what the fee is for a three-month term.', 'Formule indirecte calme sur le prix.')],
          ],
        },
      ),
      flash(
        b('Key club & workshop vocabulary', 'Vocabulaire clé des clubs et ateliers'),
        [
          ['une séance d’essai', b('a trial session / class', 'premier cours pour tester avant de s’inscrire')],
          ['un grand débutant', b('a complete beginner', 'personne qui n’a jamais pratiqué cette activité')],
          ['la cotisation annuelle', b('annual membership fee', 'somme payée pour adhérer à un club pendant un an')],
          ['l’inscription (f.)', b('registration / enrollment', 'démarche pour réserver sa place dans un cours')],
          ['un créneau horaire', b('a time slot', 'jour et heure disponibles pour une séance')],
          ['sans engagement', b('with no long-term commitment', 'possibilité d’arrêter sans rester bloqué')],
        ],
      ),
      doc(
        DOC_AD_NATATION_LAVAL,
        b('Check this Laval swim club ad. Which two questions cover MISSING information?', 'Observez cette annonce du club aquatique de Laval. Quelles deux questions demandent des informations absentes ?'),
        [
          b('What are the exact days and times, and do you offer a trial session for beginners?', 'Quels sont les jours et heures exacts, et proposez-vous une séance d’essai pour débutants ?'),
          b('Is the swimming pool indoor and heated?', 'La piscine est-elle couverte et chauffée ?'),
          b('Are classes aimed at adults in small groups?', 'Les cours s’adressent-ils aux adultes en petits groupes ?'),
          b('Does the fall session start in September?', 'La session d’automne commence-t-elle en septembre ?'),
        ],
        {
          timer: 35,
          explain: b('Indoor heated pool, adults, small groups, and September start are already printed; exact days/hours, trial session, and beginner groups are missing!', 'Piscine couverte chauffée, adultes, petits groupes et septembre sont écrits ; créneaux horaires et séance d’essai manquent.'),
        },
      ),
      hear(
        'Bonjour Madame, nos cours pour débutants ont lieu le mardi soir à dix-neuf heures, et la première séance d’essai coûte quinze dollars, déduits si vous vous inscrivez.',
        b('What did the club secretary explain about the trial session?', 'Qu’a précisé la secrétaire au sujet de la séance d’essai ?'),
        [
          b('It costs 15 dollars, which is deducted from the fee if you register afterward', 'Elle coûte quinze dollars, mais cette somme est déduite si vous vous inscrivez'),
          b('It is completely free even if you decide not to register', 'Elle est totalement gratuite même sans inscription par la suite'),
          b('Beginners cannot take a trial session before paying the full year', 'Les débutants ne peuvent pas faire d’essai avant de payer l’année'),
          b('The beginner swim class takes place on Friday morning at nine', 'Le cours débutant se déroule le vendredi matin à neuf heures'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Listen for « quinze dollars, déduits si vous vous inscrivez » (deducted upon enrollment) and « mardi soir à dix-neuf heures ».', 'Repérez « quinze dollars, déduits si vous vous inscrivez » et « mardi soir à dix-neuf heures ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Allô, bonjour Madame ! Je vous appelle au sujet des cours de natation. Proposez-vous un groupe pour les adultes débutants ?', 'Allô, bonjour Madame ! Je vous appelle au sujet des cours de natation. Proposez-vous un groupe pour les adultes débutants ?'),
          b('Salut ! Est-ce que ta piscine à Laval est couverte et chauffée ?', 'Salut ! Est-ce que ta piscine à Laval est couverte et chauffée ?'),
          b('Allô ! C’est quand la session d’automne déjà ?', 'Allô ! C’est quand la session d’automne déjà ?'),
          b('Je veux nager mardi soir, inscrivez-moi maintenant !', 'Je veux nager mardi soir, inscrivez-moi maintenant !'),
        ],
        {
          fr: 'Quelle phrase ouvre poliment l’appel et vérifie une information absente de l’annonce ?',
          explain: b('Polite greeting + vous + clear context + inversion « Proposez-vous… » targeting missing beginner-group details.', 'Accueil poli au vouvoiement et inversion « Proposez-vous… » sur une donnée manquante (niveau débutant).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Proposez-vous une séance d’essai ?', b('Do you offer a trial session?', 'Pour tester un cours avant de payer la session.')],
          ['Le cours est-il adapté aux débutants ?', b('Is the class suitable for beginners?', 'Vérifie si aucune expérience préalable n’est exigée.')],
          ['Quels sont vos créneaux disponibles ?', b('What are your available time slots?', 'Demande les jours et heures où il reste de la place.')],
          ['Quelle est la cotisation trimestrielle ?', b('What is the quarterly fee?', 'Demande le tarif pour trois mois.')],
          ['Reste-t-il des places pour septembre ?', b('Are there still spots left for September?', 'Vérifie la disponibilité avant de venir s’inscrire.')],
        ],
      ),
      gap(
        P.completeText,
        '___ -vous une séance d’essai gratuite ? Et le cours du mardi ___ -il aux grands ___ , s’il vous plaît ?',
        [['Proposez'], ['convient'], ['débutants']],
        {
          choices: [
            ['Proposez', 'Nagez', 'Payez'],
            ['convient', 'conviennent', 'propose'],
            ['débutants', 'piscines', 'essais'],
          ],
          explain: b('« Proposez-vous… ? » (vous inversion), « convient-il » (singular verb with « le cours »), and « grands débutants ».', 'Inversion « Proposez-vous », accord singulier « le cours convient-il » et « grands débutants ».'),
        },
      ),
      ord(
        P.order,
        'Proposez-vous une séance d’essai gratuite pour les nouveaux ?',
        {
          tr: b('Do you offer a free trial session for newcomers?', 'Proposez-vous une séance d’essai gratuite pour les nouveaux ?'),
          extra: ['est-ce'],
          explain: b('Polite inversion « Proposez-vous » + « une séance d’essai gratuite » + « pour les nouveaux ? ».', 'Inversion directe « Proposez-vous » sans utiliser « est-ce ».'),
        },
      ),
      conj(
        'proposer',
        b('Present tense (essential for asking what a club or workshop offers)', 'Présent (demander ce qu’un club propose)'),
        [
          ['je', 'propose'],
          ['tu', 'proposes'],
          ['il / elle', 'propose'],
          ['nous', 'proposons'],
          ['vous', 'proposez'],
          ['ils / elles', 'proposent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: « Proposez-vous des cours le week-end ? » and « Le club propose-t-il un tarif étudiant ? ».', 'Verbe régulier en -er très utile avec inversion : « Proposez-vous… ? » / « Le club propose-t-il… ? ».'),
        },
      ),
      say(
        'Allô, bonjour Madame ! Je vous appelle pour les cours de natation et j’aimerais savoir si vous proposez une séance d’essai.',
        b('Hello Madam! I am calling about the swimming classes and I would like to know if you offer a trial session.', 'Allô, bonjour Madame ! Je vous appelle pour les cours de natation et j’aimerais savoir si vous proposez une séance d’essai.'),
        { tip: b('Keep « si vous proposez » smooth and avoid adding « est-ce que » after « si ».', 'Articulez nettement « si vous proposez » sans ajouter « est-ce que ».') },
      ),
    ],
    [
      b('Target missing facts first on club ads: trial session, beginner level, exact time slots, and membership price.', 'Ciblez d’abord les données absentes : séance d’essai, niveau débutant, horaires précis et cotisation.'),
      b('Use verb-subject inversion (« Proposez-vous… ? », « Reste-t-il… ? ») to keep A2 calls dynamic.', 'Variez avec des inversions (« Proposez-vous… ? », « Reste-t-il… ? ») pour dynamiser votre appel.'),
      b('Always check whether a trial fee is free or deducted from enrollment.', 'Vérifiez toujours si la séance d’essai est gratuite ou déduite lors de l’inscription.'),
    ],
    [
      ['une séance d’essai', b('a trial session', 'cours unique pour découvrir l’activité')],
      ['la cotisation', b('membership fee / dues', 'montant à payer pour adhérer au club')],
      ['un créneau', b('a time slot', 'plage horaire proposée pour un cours')],
      ['débutant / intermédiaire', b('beginner / intermediate level', 'niveaux de pratique dans un cours')],
      ['déduit du tarif', b('deducted from the total fee', 'somme retirée du prix final si l’on s’inscrit')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eoa-03-l2-equipment-medical-rules-traps', 'tef26-eoa-03-l2-materiel-certificat-et-pieges'],
    b('Equipment, medical forms & avoiding repetitive stems', 'Matériel, certificat médical et pièges à éviter'),
    b('Check whether gear is provided or rented, ask about medical certificates or dress codes, and avoid robotic question loops.', 'Vérifier si le matériel est fourni ou loué, demander certificat médical ou tenue exigée et éviter les questions répétitives.'),
    [
      b('Avoid repeating « Est-ce que… ? » and wrong adjective/noun agreement on equipment questions', 'Éviter la répétition de « Est-ce que… ? » et les fautes d’accord sur le matériel'),
      b('Verify provided vs required gear (matériel fourni, location, tenue exigée) and medical certificates', 'Vérifier matériel fourni ou loué, tenue exigée et certificat médical'),
      b('Contrast informal phrasing against polite A2 formal structures on the phone', 'Distinguer tournures familières et questions formelles au vouvoiement'),
    ],
    12,
    [
      trap(
        b('Three common A2 mistakes on workshop & sports calls', 'Trois erreurs fréquentes A2 sur les annonces de clubs'),
        b(
          'Watch out for: **1. Gender errors with *matériel* and *tenue*** (*le matériel* is masculine -> *Le matériel est-il **fourni** ?*; *une tenue* is feminine -> *Quelle tenue est **exigée** ?*); **2. Saying *Est-ce que* ten times**; **3. Forgetting practical blockers** like **medical certificates**, **showers/lockers**, or **shoe rental**.',
          'Évitez ces trois pièges : **1. Erreur d’accord** (*le matériel* est masculin -> *Le matériel est-il **fourni** ?* ; *la tenue* est féminine -> *Quelle tenue est **exigée** ?*) ; **2. Répéter *Est-ce que*** dix fois ; **3. Oublier les conditions bloquantes** comme le **certificat médical**, les **vestiaires** ou la **location d’équipement**.',
        ),
      ),
      tip(
        b('Smart ways to ask about equipment & requirements', 'Formules variées pour matériel et conditions'),
        b(
          'Alternate these clean A2 questions: **1. *Le matériel de base est-il fourni ou faut-il l’apporter ?*** **2. *Faut-il fournir un certificat médical à l’inscription ?*** **3. *Pourriez-vous me dire quelle tenue est recommandée ?*** **4. *Les vestiaires sont-ils équipés de casiers ?***',
          'Alternez ces questions naturelles : **1. *Le matériel de base est-il fourni ou faut-il l’apporter ?*** **2. *Faut-il fournir un certificat médical à l’inscription ?*** **3. *Pourriez-vous me dire quelle tenue est recommandée ?*** **4. *Les vestiaires sont-ils équipés de casiers ?***',
        ),
      ),
      flash(
        b('Equipment, clothing & club requirements', 'Matériel, tenue et conditions d’inscription'),
        [
          ['le matériel fourni', b('equipment provided / included', 'outils, tapis ou terre déjà compris dans le cours')],
          ['des frais de location', b('rental fees', 'somme payée en plus pour louer des chaussons ou raquettes')],
          ['un certificat médical', b('a medical certificate / doctor’s note', 'document du médecin autorisant la pratique sportive')],
          ['une tenue de sport', b('sportswear / athletic clothing', 'vêtements et chaussures adaptés à la séance')],
          ['les vestiaires (m. pl.)', b('locker rooms / changing rooms', 'pièce où se changer avant et après le sport')],
          ['compris dans le tarif', b('included in the price', 'sans supplément à payer sur place')],
        ],
      ),
      doc(
        DOC_AD_POTERIE_LYON,
        b('Read this Lyon pottery workshop ad. Which missing practical details must you ask about?', 'Lisez cette annonce d’atelier poterie à Lyon. Quelles informations pratiques absentes devez-vous demander ?'),
        [
          b('Price per session or term, whether clay and firing are included, and exact day/time', 'Le tarif, si la terre et la cuisson sont incluses, et le jour ainsi que l’heure exacts'),
          b('Which Lyon district it is in and how long each session lasts', 'Dans quel arrondissement de Lyon cela se passe et la durée de la séance'),
          b('Whether children or adults are accepted and the name of the studio', 'Si tous les âges sont acceptés et le nom de l’atelier'),
          b('Whether you need to apply by email instead of calling', 'S’il faut envoyer un courriel au lieu de téléphoner'),
        ],
        {
          timer: 35,
          explain: b('Lyon 7e (Jean-Macé), 2 hours/week, all ages, and phone registration are printed; fee, clay/kiln firing, and exact weekday/hour are missing.', 'Quartier, durée de deux heures, tous âges et téléphone sont déjà écrits ; tarif, terre, cuisson et horaire exact manquent.'),
        },
      ),
      hear(
        'Tout l’outillage de base est prêté sur place, et la terre est comprise dans l’abonnement mensuel. En revanche, la cuisson des grandes pièces coûte cinq euros de plus.',
        b('What extra charge did the pottery teacher mention?', 'Quel supplément l’enseignante de poterie vient-elle de mentionner ?'),
        [
          b('Firing large pottery pieces costs 5 euros extra, while basic tools and clay are included', 'La cuisson des grandes pièces coûte cinq euros en plus, alors que outils et terre sont inclus'),
          b('Students must buy all their own clay and tools before attending', 'Les élèves doivent acheter eux-mêmes la terre et tous les outils'),
          b('Monthly subscriptions do not include any studio access', 'L’abonnement mensuel ne comprend aucun accès à l’atelier'),
          b('Every small bowl costs fifteen euros extra to fire in the kiln', 'Chaque petit bol coûte quinze euros supplémentaires pour la cuisson'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('« Prêté sur place » (lent) and « comprise » (clay included), contrasted by « En revanche, la cuisson des grandes pièces coûte cinq euros de plus ».', 'Repérez l’opposition « En revanche, la cuisson des grandes pièces coûte cinq euros de plus ».'),
        },
      ),
      mc(
        P.form,
        [
          b('Le matériel nécessaire est-il fourni ou doit-on acheter son propre équipement ?', 'Le matériel nécessaire est-il fourni ou doit-on acheter son propre équipement ?'),
          b('Le matériel nécessaire est-elle fournie ou doit-on acheter ?', 'Le matériel nécessaire est-elle fournie ou doit-on acheter ?'),
          b('Est-ce que tu fournis le matériel ou je dois payer ?', 'Est-ce que tu fournis le matériel ou je dois payer ?'),
          b('Faut-il me dire si le matériel est-il fourni ?', 'Faut-il me dire si le matériel est-il fourni ?'),
        ],
        {
          explain: b('« Le matériel » is masculine singular -> « est-il fourni » (not « est-elle fournie »), polite impersonal « doit-on ».', '« Le matériel » est masculin singulier (« est-il fourni »), et on évite « tu » ou la double inversion.'),
        },
      ),
      sort(
        b('Sort each phrase: Varied Formal Question vs Exam Trap (gender error, casual tu, or repetitive stem).', 'Classez chaque phrase : Question formelle variée ou Piège d’examen (accord, tutoiement ou répétition).'),
        [b('Clean varied A2 question', 'Question formelle variée'), b('Trap to fix', 'Piège à corriger')],
        [
          ['Faut-il présenter un certificat médical dès la première séance ?', 0],
          ['Est-ce que tu prêtes des chaussons d’escalade gratis ?', 1],
          ['Pourriez-vous me préciser quelle tenue est conseillée pour ce cours ?', 0],
          ['Le matériel de peinture est-elle comprise dans le prix ?', 1],
          ['Les vestiaires disposent-ils de douches et de casiers fermés ?', 0],
          ['J’aimerais savoir avez-vous des places le samedi ?', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ fournir un certificat médical ? Pourriez-vous également me dire quelle tenue est ___ et si les chaussures peuvent être ___ sur place ?',
        [['Faut-il'], ['exigée'], ['louées']],
        {
          choices: [
            ['Faut-il', 'Faut', 'Est-ce que'],
            ['exigée', 'exigé', 'fourni'],
            ['louées', 'loué', 'compris'],
          ],
          explain: b('Inversion « Faut-il fournir… ? », feminine « tenue est exigée », and feminine plural « les chaussures… louées ».', 'Inversion « Faut-il », accord féminin « tenue exigée » et féminin pluriel « chaussures louées ».'),
        },
      ),
      ord(
        P.order,
        'Faut-il apporter son propre tapis de sport pour le cours ?',
        {
          tr: b('Must one bring one’s own exercise mat for the class?', 'Faut-il apporter son propre tapis de sport pour le cours ?'),
          extra: ['avoir'],
          explain: b('Impersonal inversion « Faut-il » + infinitive « apporter » + object « son propre tapis de sport » + purpose.', 'Tournure impersonnelle « Faut-il apporter » suivie du complément et de « pour le cours ? ».'),
        },
      ),
      conj(
        'fournir',
        b('Present tense (regular -ir verb: providing documents or equipment)', 'Présent (verbe régulier en -ir : fournir un document ou du matériel)'),
        [
          ['je', 'fournis'],
          ['tu', 'fournis'],
          ['il / elle', 'fournit'],
          ['nous', 'fournissons'],
          ['vous', 'fournissez'],
          ['ils / elles', 'fournissent'],
        ],
        {
          given: [0, 3],
          explain: b('Like finir (-iss- in plural): « Le club fournit-il le matériel ? » / « Fournissez-vous les raquettes ? ».', 'Modèle de finir avec -iss- au pluriel : « Le club fournit-il… ? », « Vous fournissez… ».'),
        },
      ),
      say(
        'Le matériel de base est-il fourni sur place, ou faut-il prévoir des frais de location supplémentaires ?',
        b('Is basic equipment provided on site, or should one plan for extra rental fees?', 'Le matériel de base est-il fourni sur place, ou faut-il prévoir des frais de location supplémentaires ?'),
        { tip: b('Liaise gently on « est-il fourni » and raise your pitch slightly on « sur place » before the second clause.', 'Faites bien la liaison « est-il » et marquez une légère pause après « sur place ». ') },
      ),
    ],
    [
      b('Check agreement carefully: « Le matériel est-il fourni ? » (m.) vs « Quelle tenue est exigée ? » (f.).', 'Vérifiez les accords : « Le matériel est-il fourni ? » (masc.) contre « Quelle tenue est exigée ? » (fém.).'),
      b('Always ask about medical certificates, equipment rental fees, and locker/shower facilities.', 'Pensez à vérifier certificat médical, frais de location et présence de vestiaires.'),
      b('Use « Faut-il + infinitive » to ask concisely about rules and required documents.', 'Employez « Faut-il + infinitif » pour poser des questions rapides sur les obligations.'),
    ],
    [
      ['fourni / prêté', b('provided / lent', 'mis à disposition sans achat nécessaire')],
      ['la location', b('rental', 'fait de payer temporairement pour utiliser un équipement')],
      ['un certificat médical', b('medical certificate', 'attestation signée par un médecin')],
      ['une tenue adaptée', b('appropriate outfit/gear', 'vêtements et chaussures convenables pour l’activité')],
      ['les vestiaires (m. pl.)', b('changing rooms', 'espace pour se changer et ranger ses affaires')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eoa-03-l3-live-call-climbing-gym', 'tef26-eoa-03-l3-appel-salle-escalade'],
    b('Live phone simulation: schedules, coaching & safety rules', 'Appel simulé : créneaux, encadrement et sécurité'),
    b('Practice a realistic audio-only phone inquiry with a Montréal climbing gym, reacting naturally and asking clear follow-ups.', 'Mener un appel audio avec une salle d’escalade à Montréal en réagissant avec naturel et en relançant sur l’encadrement.'),
    [
      b('React actively to spoken prices and conditions before asking your next question', 'Réagir de façon vivante aux réponses avant d’enchaîner sur le sujet suivant'),
      b('Probe coaching ratios, beginner safety briefings, and equipment rental in an audio phone call', 'Interroger sur l’initiation sécurité, l’encadrement et la location de chaussons en appel audio'),
      b('Master polite follow-up stems (« Et si jamais… », « Parfait, je note ») aloud and in dictation', 'Maîtriser les relances polies (« Et si jamais… », « Parfait, je note ») à l’oral et en dictée'),
    ],
    13,
    [
      card(
        b('Keeping a club phone call natural with reactions & pivots', 'Garder un ton naturel grâce aux réactions et relances'),
        b(
          'Examiners award higher A2 interaction scores when you respond to what they just said before pivoting. Try pairing a **2-second reaction** with a **logical follow-up**:',
          'Le jury récompense l’interaction vraie : répondez brièvement à ce que l’interlocuteur vient de dire avant de passer à la question suivante :',
        ),
        {
          ex: [
            ['Parfait, je vous remercie pour cette précision. Et concernant l’encadrement, proposez-vous une initiation sécurité ?', b('Perfect, thank you for clarifying that. And regarding coaching, do you offer a safety orientation?', 'Réagit puis relance sur la sécurité.')],
            ['Je vois, c’est très raisonnable ! Est-ce que les chaussons sont inclus dans cette formule ?', b('I see, that is very reasonable! Are climbing shoes included in this package?', 'Réagit au prix puis vérifie les inclusions.')],
            ['C’est noté, merci. Et si jamais je suis absent une semaine, peut-on rattraper la séance ?', b('Noted, thank you. And if I ever miss a week, can one make up the session?', 'Enchaîne sur un cas concret d’absence.')],
          ],
        },
      ),
      doc(
        DOC_AD_ESCALADE_MONTREAL,
        b('Inspect this Montréal climbing gym ad. Which set contains ONLY missing questions you should ask by phone?', 'Observez l’annonce de Bloc-Nord à Montréal. Quelle option contient UNIQUEMENT des questions manquantes ?'),
        [
          b('Entry prices, shoe/harness rental fees, beginner intro sessions, and locker availability', 'Les tarifs, la location de chaussons, l’initiation débutant et les casiers'),
          b('Whether the gym is open seven days a week in Rosemont', 'Si la salle ouvre sept jours sur sept dans Rosemont'),
          b('Whether certified instructors supervise the climbing walls', 'Si des moniteurs diplômés encadrent les parcours'),
          b('Whether the climbing happens indoors or outdoors', 'Si l’escalade se pratique en intérieur ou dehors'),
        ],
        {
          timer: 35,
          explain: b('7-day opening, Rosemont location, indoor walls, and certified instructors are stated in the ad; prices, gear rental, and beginner intro are missing.', 'Ouverture 7 jours sur 7, Rosemont, intérieur et moniteurs diplômés sont déjà écrits ; tarifs, location et initiation manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: calling Bloc-Nord climbing gym', 'Appel téléphonique : appeler la salle d’escalade Bloc-Nord'),
        b('Listen carefully to Olivier at the front desk and pick the best A2 response at each turn.', 'Écoutez Olivier à l’accueil et choisissez la réplique A2 la plus fluide et pertinente à chaque tour.'),
        [['Vous', 'f'], ['Olivier', 'm']],
        [
          [0, { options: ['Allô, bonjour Monsieur ! Je vous appelle au sujet de la salle d’escalade Bloc-Nord. Auriez-vous quelques minutes pour me renseigner ?', 'Allô ! Est-ce que la salle est bien située dans Rosemont et ouverte sept jours sur sept ?', 'Salut Olivier, tu as des moniteurs diplômés pour l’escalade ?'], explain: b('Open politely using vous and do not ask facts already printed in the ad.', 'Ouvrez poliment au vouvoiement sans redemander Rosemont, l’ouverture ou les moniteurs.') }],
          [1, 'Bonjour Madame ! Oui, tout à fait, je suis disponible pour répondre à vos questions. Souhaitez-vous venir essayer prochainement ?', 'Hello Madam! Yes, certainly, I am free to answer your questions. Would you like to come try soon?'],
          [0, { options: ['Oui, justement ! Proposez-vous une séance d’initiation pour les débutants, et quel est le tarif d’une entrée ?', 'Est-ce que vous avez des murs variés dans votre salle d’escalade ?', 'Combien de jours par semaine ouvrez-vous exactement ?'], explain: b('React naturally (« Oui, justement ! ») and ask missing beginner intro + entry price.', 'Rebondissez (« Oui, justement ! ») pour demander l’initiation débutant et le prix d’entrée.') }],
          [1, 'Oui, nous proposons une séance découverte encadrée chaque mercredi soir à dix-neuf heures pour vingt-cinq dollars, entrée incluse.', 'Yes, we offer a supervised discovery session every Wednesday evening at seven p.m. for twenty-five dollars, admission included.'],
          [0, { options: ['C’est très raisonnable, merci ! Pourriez-vous me dire si la location des chaussons est comprise dans ces vingt-cinq dollars ?', 'Vingt-cinq dollars ! Et c’est quel jour la séance découverte ?', 'Est-ce qu’un moniteur est présent le mercredi soir ?'], explain: b('React positively to the price and use an indirect polite check on shoe rental.', 'Réagissez au tarif puis demandez poliment si la location des chaussons est comprise.') }],
          [1, 'Les chaussons coûtent cinq dollars en location la première fois, puis ils sont offerts si vous prenez un abonnement mensuel.', 'Shoes cost five dollars to rent the first time, then they are free if you take a monthly membership.'],
          [0, { options: ['Parfait, c’est très clair ! Et avant de venir mercredi, faut-il réserver sa place par téléphone ou en ligne ?', 'D’accord, cinq dollars pour les chaussons. Au revoir !', 'Où se trouve le quartier Rosemont à Montréal ?'], explain: b('Acknowledge cleanly and ask a smart final logistics question about booking the spot.', 'Accusez réception puis posez une question logique sur la réservation de la séance.') }],
        ],
        true,
      ),
      hear(
        'Le cours de découverte est limité à huit personnes par moniteur, et nous demandons simplement d’arriver quinze minutes avant le début pour signer le formulaire de sécurité.',
        b('What does the gym ask new climbers to do before the session?', 'Que demande la salle aux nouveaux grimpeurs avant la séance ?'),
        [
          b('Arrive 15 minutes early to sign the safety form, in a group of at most 8 people', 'Arriver quinze minutes en avance pour signer le formulaire de sécurité, en groupe de huit maximum'),
          b('Bring a medical certificate from a doctor 15 days ahead', 'Apporter un certificat médical quinze jours avant la séance'),
          b('Join a large group of twenty-eight climbers without booking', 'Rejoindre un grand groupe de vingt-huit personnes sans prévenir'),
          b('Wait inside the locker room for fifteen minutes after class starts', 'Attendre dans les vestiaires quinze minutes après le début'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Listen for « limité à huit personnes » and « arriver quinze minutes avant le début pour signer le formulaire de sécurité ».', 'Repérez « huit personnes par moniteur », « quinze minutes avant le début » et « formulaire de sécurité ».'),
        },
      ),
      dict(
        'Pourriez-vous me préciser si les chaussons sont inclus dans le tarif de découverte ?',
        {
          voice: 'f',
          hint: b('Watch plural « les chaussons sont inclus » and « tarif de découverte ».', 'Attention au pluriel « les chaussons sont inclus » et à l’accent aigu sur « découverte ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Je comprends, merci ! Et si jamais le cours est complet mercredi, avez-vous d’autres créneaux en fin de semaine ?', 'Je comprends, merci ! Et si jamais le cours est complet mercredi, avez-vous d’autres créneaux en fin de semaine ?'),
          b('Ah bon, mercredi soir. Fini pour moi !', 'Ah bon, mercredi soir. Fini pour moi !'),
          b('Est-ce que vous avez un autre jour ? Oui ou non ?', 'Est-ce que vous avez un autre jour ? Oui ou non ?'),
          b('Je n’aime pas le mercredi, changez votre horaire.', 'Je n’aime pas le mercredi, changez votre horaire.'),
        ],
        {
          fr: 'Comment vérifier poliment s’il existe un autre créneau disponible si le mercredi ne vous convient pas ?',
          explain: b('Uses natural reaction (« Je comprends, merci ! ») + soft hypothetical « Et si jamais… » + clear alternative request.', 'Réaction courtoise suivie de « Et si jamais… » pour demander un autre créneau sans brusquer.'),
        },
      ),
      sort(
        b('Sort each question by topic: Trial & Level, Gear & Safety, or Schedule & Registration.', 'Classez chaque question selon son thème : Essai et niveau, Matériel et sécurité, ou Horaires et inscription.'),
        [b('Trial & level', 'Essai et niveau'), b('Gear & safety', 'Matériel et sécurité'), b('Schedule & signup', 'Horaires et inscription')],
        [
          ['Proposez-vous une séance découverte pour débutants ?', 0],
          ['La location du matériel est-elle incluse dans le tarif ?', 1],
          ['À quelle heure faut-il arriver le premier jour ?', 2],
          ['Combien y a-t-il de niveaux de pratique différents ?', 0],
          ['Faut-il présenter une attestation médicale ou d’assurance ?', 1],
          ['Doit-on réserver sa place à l’avance par téléphone ?', 2],
        ],
      ),
      gap(
        P.completeText,
        'C’est très ___ , merci ! Et si ___ je dois annuler ma séance, dans quel ___ faut-il prévenir ?',
        [['clair'], ['jamais'], ['délai']],
        {
          choices: [
            ['clair', 'inclus', 'équipé'],
            ['jamais', 'toujours', 'avant'],
            ['délai', 'vestiaire', 'niveau'],
          ],
          explain: b('Reaction « C’est très clair, merci ! », natural hypothesis « Et si jamais », and masculine noun « dans quel délai ».', 'Réaction polie « C’est très clair », relance « Et si jamais » et question précise « dans quel délai ».'),
        },
      ),
      ord(
        P.order,
        'À quelle heure faut-il arriver avant la première séance ?',
        {
          tr: b('At what time should one arrive before the first session?', 'À quelle heure faut-il arriver avant la première séance ?'),
          extra: ['quand'],
          explain: b('Time stem « À quelle heure » + impersonal inversion « faut-il arriver » + « avant la première séance ? ».', 'Question nette : À quelle heure + faut-il arriver + avant la première séance ?'),
        },
      ),
      pairs(
        P.match,
        [
          ['Une séance découverte', b('A discovery / intro session', 'Premier cours encadré pour tester l’activité.')],
          ['Si jamais je suis absent…', b('If by any chance I am absent…', 'Permet de vérifier les règles en cas d’imprévu.')],
          ['Dans quel délai prévenir ?', b('How far in advance to notify?', 'Demande le temps minimum avant d’annuler.')],
          ['C’est très raisonnable.', b('That is very reasonable.', 'Réaction positive face à un prix correct.')],
          ['Réserver sa place à l’avance', b('To book one’s spot ahead', 'S’inscrire avant la séance pour être sûr d’entrer.')],
        ],
      ),
      say(
        'Parfait, je vous remercie pour cette précision. Et si jamais je manque un cours, peut-on rattraper la séance un autre jour ?',
        b('Perfect, thank you for clarifying that. And if I ever miss a class, can one make up the session another day?', 'Parfait, je vous remercie pour cette précision. Et si jamais je manque un cours, peut-on rattraper la séance un autre jour ?'),
        { tip: b('Pause briefly after « cette précision » and emphasize « un autre jour » cleanly.', 'Marquez une légère pause après « cette précision » avant d’enchaîner sur « Et si jamais… ». ') },
      ),
    ],
    [
      b('Pair a 2-second reaction (« Parfait, c’est très clair ») with a follow-up (« Et si jamais… ») on every phone turn.', 'Associez toujours une courte réaction (« Parfait, c’est très clair ») à une relance (« Et si jamais… »).'),
      b('Check hidden onboarding steps: arriving 15 minutes early, signing waivers, or pre-booking spots.', 'Vérifiez les formalités d’arrivée : avance demandée, formulaire de sécurité ou réservation préalable.'),
      b('Use « Dans quel délai… ? » to check how many hours or days ahead you must cancel or reschedule.', 'Employez « Dans quel délai… ? » pour connaître la règle d’annulation ou de report.'),
    ],
    [
      ['une séance découverte', b('an introductory / taster session', 'premier rendez-vous encadré pour essayer')],
      ['rattraper un cours', b('to make up a missed class', 'suivre une autre séance pour compenser une absence')],
      ['dans quel délai', b('within what timeframe / notice', 'combien d’heures ou de jours avant')],
      ['si jamais', b('if ever / in case', 'introduit poliment une situation imprévue')],
      ['l’encadrement (m.)', b('supervision / coaching', 'présence et suivi des moniteurs')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eoa-03-l4-refunds-makeups-10-questions', 'tef26-eoa-03-l4-remboursements-et-10-questions'],
    b('Refund rules, make-up classes & hitting 10 questions', 'Remboursements, rattrapages et cap des 10 questions'),
    b('Ask tactfully about refunds, missed sessions, and waitlist rules, and organize 10 varied questions effortlessly in 5 minutes.', 'Interroger avec tact sur remboursements, absences et liste d’attente, puis structurer 10 questions variées en 5 minutes.'),
    [
      b('Structure a fast 4-pillar mental roadmap to reach ~10 questions on any club or workshop ad', 'Suivre un plan en 4 piliers pour atteindre environ 10 questions sur tout club ou atelier'),
      b('Verify cancellation, refund, and class make-up rules politely without sounding suspicious', 'Vérifier conditions d’annulation, remboursement et rattrapage avec tact au téléphone'),
      b('Handle tight waiting lists or strict non-refund policies smoothly in an audio phone call', 'Gérer une liste d’attente ou un refus de remboursement avec diplomatie en appel audio'),
    ],
    13,
    [
      tip(
        b('The 4-Pillar Plan for 10 Questions on Any Club or Course Ad', 'La méthode en 4 piliers pour poser 10 questions à coup sûr'),
        b(
          'When you see a sports or workshop ad, tick off 4 pillars mentally: **1. Trial & Level** (trial class? beginner group? group size?), **2. Schedule & Location** (exact days/hours? exact address/transit? lockers?), **3. Budget & Gear** (fee/instalments? gear included or rented? medical form?), **4. Flexibility & Refunds** (missed class make-up? refund if stopping early? registration deadline?).',
          'Devant toute annonce de cours ou de club, suivez 4 piliers : **1. Essai et niveau** (séance d’essai, débutants, taille du groupe), **2. Lieu et horaires** (créneaux exacts, adresse ou métro, vestiaires), **3. Tarif et matériel** (cotisation, paiement en plusieurs fois, matériel inclus, certificat), **4. Souplesse** (rattrapage d’absence, remboursement, date limite).',
        ),
      ),
      flash(
        b('Refunds, cancellations & commitment terms', 'Remboursements, annulations et souplesse'),
        [
          ['un remboursement partiel', b('a partial refund', 'somme rendue en partie en cas d’arrêt anticipé')],
          ['en plusieurs fois', b('in several instalments', 'paiement étalé sur deux ou trois mois')],
          ['une liste d’attente', b('a waiting list', 'liste pour entrer si quelqu’un se désiste')],
          ['se désister', b('to cancel / pull out', 'annuler sa participation avant ou pendant la session')],
          ['en cas d’empêchement', b('in case of a scheduling conflict / emergency', 'si un imprévu empêche de venir')],
          ['Je vous remercie chaleureusement.', b('Thank you very warmly.', 'formule polie de remerciement final')],
        ],
      ),
      doc(
        DOC_AD_THEATRE_TOULOUSE,
        b('Read this Toulouse theater workshop ad. Which 3 questions probe crucial MISSING flexibility & budget rules?', 'Lisez cette annonce d’atelier théâtre à Toulouse. Quelles 3 questions visent des règles manquantes sur budget et souplesse ?'),
        [
          b('What is the fee, can one pay monthly, and what happens if one has to stop mid-year?', 'Quel est le tarif, peut-on payer au mois et que se passe-t-il si l’on doit arrêter en cours d’année ?'),
          b('Is the class in the evening, is there a June show, and is the group capped at 12?', 'L’atelier a-t-il lieu le soir, y a-t-il un spectacle en juin et un maximum de douze participants ?'),
          b('What city is the theater company located in?', 'Dans quelle ville se trouve la compagnie ?'),
          b('Do participants work on voice and improvisation?', 'Travaille-t-on la voix et l’improvisation ?'),
        ],
        {
          timer: 35,
          explain: b('Evening format, June show, 12-person limit, Toulouse, and voice/improv are already written; fee, instalment options, and mid-year refund/cancellation rules are missing.', 'Soir, spectacle en juin, douze places, Toulouse, voix et improvisation sont déjà écrits ; prix, paiement et annulation manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: probing refund rules & full waitlists with diplomacy', 'Appel téléphonique : négocier liste d’attente et remboursement'),
        b('Listen carefully to Madame Arnaud on the phone and handle the strict policy politely without losing momentum.', 'Écoutez attentivement Madame Arnaud au téléphone et gérez les conditions strictes avec tact.'),
        [['Vous', 'm'], ['Madame Arnaud', 'f']],
        [
          [0, 'Allô, bonjour Madame ! Je vous appelle au sujet de l’atelier théâtre du soir à Toulouse. Auriez-vous un moment pour quelques questions ?', 'Hello Madam! I am calling about the evening theater workshop in Toulouse. Would you have a moment for a few questions?'],
          [1, 'Bonjour Monsieur ! Oui, volontiers. Par contre, je vous préviens tout de suite qu’il ne reste qu’une seule place libre pour la rentrée.', 'Hello Sir! Yes, gladly. However, I must warn you right away that only one spot remains open for the new term.'],
          [0, { options: ['Merci de me prévenir ! Avant de réserver, pourriez-vous m’indiquer le tarif annuel et s’il est possible de faire un essai ?', 'Une seule place ? Non, gardez-la pour quelqu’un d’autre !', 'Est-ce que le groupe est limité à douze participants ?'], explain: b('React positively (« Merci de me prévenir ! ») and verify price + trial lesson using polite indirect phrasing.', 'Remerciez de l’info puis demandez tarif annuel et séance d’essai sans répéter les douze participants.') }],
          [1, 'La cotisation est de trois cent soixante euros l’année, payable en trois fois, et la première séance d’essai est offerte.', 'The fee is three hundred sixty euros for the year, payable in three instalments, and the first trial session is free.'],
          [0, { options: ['Très bien, le paiement en trois fois est appréciable. J’aimerais aussi savoir s’il existe un remboursement partiel en cas de déménagement en cours d’année.', 'Trois cent soixante euros ! Vous remboursez tout si je manque un soir, j’espère ?', 'Est-ce qu’on peut payer en trois fois sans frais ?'], explain: b('Acknowledge the instalment option positively, then ask tactfully about partial refund in case of moving.', 'Valorisez le paiement en trois fois puis demandez avec tact les règles de remboursement en cas d’imprévu.') }],
          [1, 'Malheureusement, nous ne remboursons pas les trimestres entamés, mais nous mettons fin aux paiements suivants sur justificatif.', 'Unfortunately, we do not refund started terms, but we stop subsequent payments with supporting proof.'],
          [0, { options: ['Je comprends tout à fait, c’est très correct ! Je viens volontiers pour l’essai mardi soir : à quelle heure et à quelle adresse faut-il se présenter ?', 'C’est inadmissible de ne pas tout rembourser ! Au revoir !', 'Quelle est l’adresse pour le spectacle de juin ?'], explain: b('Accept the fair compromise gracefully and confirm time + address for the trial session.', 'Acceptez le compromis avec politesse et demandez l’heure et l’adresse de l’essai.') }],
        ],
        true,
      ),
      hear(
        'En cas de blessure ou d’absence prolongée sur certificat médical, nous reportons vos séances sur la session d’hiver sans aucuns frais de dossier.',
        b('What happens if a participant misses classes due to an injury?', 'Que se passe-t-il si un participant manque des séances pour blessure ?'),
        [
          b('Sessions are carried over to the winter term with no admin fee if a medical note is shown', 'Les séances sont reportées sur la session d’hiver sans frais sur certificat médical'),
          b('All paid tuition is refunded in cash the very same day without proof', 'Toute la cotisation est remboursée en espèces le jour même sans justificatif'),
          b('Missed classes are permanently lost even with a doctor’s note', 'Les séances manquées sont définitivement perdues même avec un justificatif médical'),
          b('The participant must pay double administration fees to transfer to winter', 'Le participant doit payer le double des frais de dossier pour reporter en hiver'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Listen for « sur certificat médical », « reportons vos séances sur la session d’hiver », and « sans aucuns frais de dossier ».', 'Repérez « certificat médical », « reportons vos séances » et « sans aucuns frais de dossier ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Pourriez-vous m’indiquer quelles sont vos conditions d’annulation en cas d’empêchement imprévu ?', 'Pourriez-vous m’indiquer quelles sont vos conditions d’annulation en cas d’empêchement imprévu ?'),
          b('Tu me rends mon argent si j’ai la flemme de venir ?', 'Tu me rends mon argent si j’ai la flemme de venir ?'),
          b('Pourquoi ne remboursez-vous jamais les clients mécontents ?', 'Pourquoi ne remboursez-vous jamais les clients mécontents ?'),
          b('Annulation, c’est comment chez vous ?', 'Annulation, c’est comment chez vous ?'),
        ],
        {
          fr: 'Comment interroger avec diplomatie sur les règles d’annulation ou de remboursement ?',
          explain: b('Polite conditional « Pourriez-vous m’indiquer » + plural agreement « quelles sont vos conditions » + neutral « en cas d’empêchement ».', 'Tournure soignée et neutre : Pourriez-vous m’indiquer + quelles sont vos conditions + en cas d’empêchement.'),
        },
      ),
      sort(
        b('Sort each phrase by function: Probing Budget & Refunds, Asking About Logistics, or Graceful Reaction & Closing.', 'Classez chaque phrase selon sa fonction : Budget et remboursement, Logistique, ou Réaction et clôture.'),
        [b('Budget & refund policy', 'Budget et remboursement'), b('Schedule & group logistics', 'Logistique et groupe'), b('Reaction & closing', 'Réaction et clôture')],
        [
          ['Est-il possible de régler la cotisation en trois mensualités ?', 0],
          ['Combien de personnes au maximum composent le groupe débutant ?', 1],
          ['Je comprends tout à fait, cette solution me paraît très juste.', 2],
          ['Un remboursement partiel est-il prévu sur justificatif médical ?', 0],
          ['À quelle heure exacte débute la séance de mardi soir ?', 1],
          ['Merci beaucoup pour ces explications détaillées, excellente journée !', 2],
        ],
      ),
      gap(
        P.completeText,
        'Est-il possible de ___ la cotisation en plusieurs fois ? Et en ___ d’empêchement, proposez-vous un ___ ou un avoir ?',
        [['régler'], ['cas'], ['report']],
        {
          choices: [
            ['régler', 'rembourser', 'nager'],
            ['cas', 'délai', 'tarif'],
            ['report', 'essai', 'casier'],
          ],
          explain: b('Formal verb « régler » (pay), fixed phrase « en cas d’empêchement », and « un report » (rescheduling/carryover).', 'Vocabulaire précis : régler la cotisation, en cas d’empêchement, un report ou un avoir.'),
        },
      ),
      ord(
        P.order,
        'Quelles sont vos conditions de remboursement en cas d’absence prolongée ?',
        {
          tr: b('What are your refund conditions in case of prolonged absence?', 'Quelles sont vos conditions de remboursement en cas d’absence prolongée ?'),
          extra: ['est-ce'],
          explain: b('Feminine plural « Quelles sont vos conditions de remboursement » + « en cas d’absence prolongée ? ».', 'Accord féminin pluriel « Quelles sont vos conditions » suivi de « en cas d’absence prolongée ? ».'),
        },
      ),
      say(
        'Pourriez-vous me préciser s’il est possible de régler en plusieurs fois et quelles sont vos conditions de remboursement ?',
        b('Could you specify whether it is possible to pay in instalments and what your refund rules are?', 'Pourriez-vous me préciser s’il est possible de régler en plusieurs fois et quelles sont vos conditions de remboursement ?'),
        { tip: b('Keep a steady diplomatic tone and link « s’il est possible » smoothly without rushing.', 'Gardez un ton calme et diplomatique sur « régler en plusieurs fois » et « conditions de remboursement ». ') },
      ),
      say(
        'Je comprends tout à fait, merci pour votre patience ! Je vais réfléchir ce soir et je vous rappelle demain matin, bonne journée !',
        b('I understand completely, thank you for your patience! I will think it over tonight and call you back tomorrow morning, have a nice day!', 'Je comprends tout à fait, merci pour votre patience ! Je vais réfléchir ce soir et je vous rappelle demain matin, bonne journée !'),
        { tip: b('End warmly and clearly; avoid rushing the final « bonne journée ! ».', 'Terminez avec assurance et chaleur sur « bonne journée ! ». ') },
      ),
    ],
    [
      b('Cover 4 mental pillars (Trial/Level, Schedule/Place, Budget/Gear, Refunds/Make-ups) to generate 10 solid questions.', 'Utilisez les 4 piliers (Essai/Niveau, Lieu/Horaires, Tarif/Matériel, Souplesse) pour atteindre 10 questions nettes.'),
      b('Ask politely about refunds and payment instalments with « en cas d’empêchement » and « régler en plusieurs fois ».', 'Abordez paiement étalé et remboursement avec tact : « régler en plusieurs fois », « en cas d’empêchement ».'),
      b('Accept fair limits gracefully (« Je comprends tout à fait ») and confirm next steps before hanging up.', 'Acceptez les règles avec courtoisie (« Je comprends tout à fait ») avant de confirmer la suite.'),
    ],
    [
      ['régler en plusieurs fois', b('to pay in instalments', 'payer le montant en deux ou trois versements')],
      ['un report', b('a deferral / carry-over', 'déplacement d’une séance à une session future')],
      ['en cas d’empêchement', b('in case something comes up', 'si une raison sérieuse empêche de participer')],
      ['se désister', b('to withdraw / cancel one’s spot', 'renoncer à une place réservée')],
      ['sur justificatif', b('with supporting proof', 'en présentant un document officiel (médical, emploi)')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eoa-03-l5-graded-tef-assignment', 'tef26-eoa-03-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Sports & Workshop Call', 'Devoir noté type TEF : appel club ou atelier'),
    b('Complete your graded A2 TEF Section A assignment on a Québec City yoga and Pilates studio listing with timed checks and a full audio phone call.', 'Réussir le devoir noté type TEF Section A (A2) sur une annonce de yoga et Pilates à Québec avec exercices chronométrés et appel audio complet.'),
    [
      b('Separate printed studio facts from 10 genuine phone questions under TEF Section A timing', 'Séparer rapidement les mentions écrites de 10 vraies questions manquantes sous chrono'),
      b('Catch single-play spoken details on fees, mats, beginner groups, and cancellations', 'Comprendre dès la première écoute tarif, matériel, niveau débutant et annulation'),
      b('Complete the full audio-only simulated phone inquiry on Centre Équilibre in Limoilou', 'Réussir l’appel téléphonique audio complet auprès du Centre Équilibre à Limoilou'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section A Club & Workshop Call (A2)', 'Devoir noté type TEF : EO Section A Appel club et atelier (A2)'),
        b(
          '**Exam Protocol**: Read the Centre Équilibre yoga/Pilates ad carefully, clear the timed reading, listening, and grammar checks (zero penalty on MCQs), then lead the **full audio-only phone call** covering ~10 varied formal questions: **trial session**, **beginner group**, **mats/equipment**, **schedule**, **membership fees**, **medical clearance**, and **refund/make-up policy**.',
          '**Protocole d’examen** : lisez l’annonce du Centre Équilibre, réussissez les questions chronométrées (zéro pénalité), puis réalisez l’**appel téléphonique audio complet** en posant environ **10 questions variées au vouvoiement** : **séance d’essai**, **groupe débutant**, **tapis**, **horaires**, **tarifs**, **certificat** et **remboursement**.',
        ),
      ),
      doc(
        DOC_EXAM_YOGA_QUEBEC,
        b('Which set lists ONLY information that is ALREADY printed in the Centre Équilibre ad (so avoid asking it)?', 'Quelle option regroupe UNIQUEMENT des informations DÉJÀ écrites dans l’annonce du Centre Équilibre ?'),
        [
          b('Limoilou neighborhood (Québec), Monday to Saturday, small groups, bus access', 'Quartier Limoilou à Québec, du lundi au samedi, petits groupes, accès en bus'),
          b('Price per session, free trial option, mat provision, and beginner group times', 'Tarif par séance, séance d’essai, prêt de tapis et horaires des débutants'),
          b('Refund rules, changing-room lockers, exact street address, and group size limit', 'Règles de remboursement, vestiaires, adresse exacte et effectif maximal'),
          b('Whether a medical note is needed and if missed sessions carry over', 'Besoin d’un certificat médical et possibilité de rattraper un cours manqué'),
        ],
        {
          timer: 40,
          explain: b('Limoilou, Monday-Saturday, small groups, and easy bus access are stated in the ad; fees, trial, mats, exact street, and refund rules are missing!', 'Limoilou, du lundi au samedi, petits groupes et bus sont déjà écrits ; tout le reste est à demander au téléphone.'),
        },
      ),
      hear(
        'Allô, bonjour ! Oui, je travaille à l’accueil du Centre Équilibre et j’ai quelques minutes pour vous renseigner. Quel type de cours vous intéresse ?',
        b('Choose your strongest formal opening reply with a missing A2 question.', 'Choisissez votre meilleure réponse polie au vouvoiement suivie d’une première question manquante.'),
        [
          b('Bonjour Madame ! Je m’intéresse aux cours de yoga et j’aimerais savoir si vous proposez une séance d’essai pour les grands débutants.', 'Bonjour Madame ! Je m’intéresse aux cours de yoga et j’aimerais savoir si vous proposez une séance d’essai pour les grands débutants.'),
          b('Salut ! Vos séances se passent bien du lundi au samedi en petit groupe à Limoilou ?', 'Salut ! Vos séances se passent bien du lundi au samedi en petit groupe à Limoilou ?'),
          b('Est-ce qu’il y a plusieurs lignes de bus près de votre salle lumineuse ?', 'Est-ce qu’il y a plusieurs lignes de bus près de votre salle lumineuse ?'),
          b('Parfait, merci beaucoup pour tous ces détails, bonne journée !', 'Parfait, merci beaucoup pour tous ces détails, bonne journée !'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Polite greeting + specifies yoga + uses indirect « j’aimerais savoir si » on missing trial lesson and beginner group.', 'Accueil poli, précision du cours souhaité et question indirecte sur essai et niveau débutant.'),
        },
      ),
      hear(
        'Nous offrons un cours d’essai gratuit le mercredi à dix-huit heures, et nos tapis sont prêtés sans frais supplémentaires. En revanche, une carte de dix séances coûte cent quatre-vingts dollars.',
        b('What did the receptionist confirm, and what smart question comes next?', 'Qu’avez-vous appris et quelle question logique poser maintenant ?'),
        [
          b('Free trial Wednesday at 6 p.m., free mats, 10-class pass for 180 dollars; ask validity duration and refund/make-up rules next', 'Essai gratuit mercredi à dix-huit heures, tapis prêtés, carte de dix séances à cent quatre-vingts dollars ; demandez la durée de validité et le report en cas d’absence'),
          b('Trial costs 180 dollars and students must bring their own mats; ask whether classes run Monday to Saturday', 'Essai à cent quatre-vingts dollars sans tapis fournis ; demandez si le centre ouvre du lundi au samedi'),
          b('Mats cost eighteen dollars extra per Wednesday session; ask which neighborhood the center is in', 'Les tapis coûtent dix-huit dollars en plus chaque mercredi ; demandez dans quel quartier se situe le centre'),
          b('The center is closed on Wednesdays; hang up immediately', 'Le centre ferme le mercredi ; raccrochez tout de suite'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Free trial + lent mats + 180 $ for 10 classes (« cent quatre-vingts dollars »), so next ask pass expiry, address, or make-up rules!', 'Essai gratuit, tapis prêtés et carte à cent quatre-vingts dollars : enchaînez sur la durée de validité, l’adresse ou les absences.'),
        },
      ),
      mc(
        P.form,
        [
          b('Pourriez-vous me préciser quelle tenue est conseillée et s’il faut fournir un certificat médical ?', 'Pourriez-vous me préciser quelle tenue est conseillée et s’il faut fournir un certificat médical ?'),
          b('Pourriez-vous me préciser quel tenue est conseillé et faut-il un certificat ?', 'Pourriez-vous me préciser quel tenue est conseillé et faut-il un certificat ?'),
          b('Est-ce que tu sais si je dois mettre une tenue spéciale pour ton cours ?', 'Est-ce que tu sais si je dois mettre une tenue spéciale pour ton cours ?'),
          b('Faut-il me dire si les tapis sont-ils prêtés gratuitement ?', 'Faut-il me dire si les tapis sont-ils prêtés gratuitement ?'),
        ],
        {
          timer: 30,
          explain: b('Feminine « quelle tenue est conseillée », polite « Pourriez-vous me préciser », and clean indirect clause « et s’il faut fournir… ».', 'Accord féminin « quelle tenue est conseillée » et coordination fluide « et s’il faut fournir… ».'),
        },
      ),
      gap(
        P.completeText,
        '___ -vous une carte mensuelle ou trimestrielle ? Le matériel de base est-il ___ ? Et en cas d’absence, peut-on ___ une séance manquée ?',
        [['Proposez'], ['fourni'], ['rattraper']],
        {
          choices: [
            ['Proposez', 'Répétez', 'Louez'],
            ['fourni', 'fournie', 'comprises'],
            ['rattraper', 'payer', 'fournir'],
          ],
          explain: b('Inversion « Proposez-vous », masculine singular « matériel… fourni », and « rattraper une séance manquée ».', 'Inversion « Proposez-vous », masculin singulier « fourni » et infinitif « rattraper ».'),
        },
      ),
      ord(
        P.order,
        'Où se situe exactement votre centre dans le quartier Limoilou ?',
        {
          tr: b('Where exactly is your center located in the Limoilou district?', 'Où se situe exactement votre centre dans le quartier Limoilou ?'),
          extra: ['combien'],
          explain: b('Question word « Où » + reflexive verb « se situe » + adverb « exactement » + subject + location.', '« Où » + « se situe » + « exactement » + sujet + précision du quartier.'),
        },
      ),
      conj(
        'savoir',
        b('Present tense (essential for indirect inquiries: Savez-vous si… ? / Je veux savoir…)', 'Présent (indispensable pour demander un renseignement : Savez-vous si… ? / Je voudrais savoir…)'),
        [
          ['je', 'sais'],
          ['tu', 'sais'],
          ['il / elle', 'sait'],
          ['nous', 'savons'],
          ['vous', 'savez'],
          ['ils / elles', 'savent'],
        ],
        {
          given: [0, 4],
          explain: b('Notice singular -s / -s / -t and plural stem sav- (nous savons, vous savez, ils savent).', 'Attention au singulier (je sais, il sait) et au radical sav- au pluriel (nous savons, vous savez).'),
        },
      ),
      dict(
        'J’aimerais savoir si les vestiaires disposent de casiers sécurisés et de douches.',
        {
          voice: 'm2',
          hint: b('Plural « les vestiaires disposent » (-ent), « casiers sécurisés » (-s), and « de douches » (-s).', 'Pluriel sur « disposent », « casiers sécurisés » et « de douches ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-A Audio Phone Call: Centre Équilibre (Québec)', 'Appel noté TEF EO-A : Centre Équilibre à Limoilou'),
        b('Lead the full audio-only simulated TEF phone inquiry with Receptionist Chloé covering trial class, gear, schedule, fees, refunds, and booking.', 'Menez l’appel téléphonique audio complet avec Chloé à l’accueil : essai, matériel, horaires, tarifs, remboursement et inscription.'),
        [['Vous', 'm'], ['Chloé (Accueil)', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet des cours de yoga au Centre Équilibre. Auriez-vous cinq minutes pour répondre à quelques questions ?', 'Bonjour ! Vos séances se passent bien dans une salle lumineuse en petit groupe à Limoilou ?', 'Salut Chloé, c’est combien ton cours de yoga du lundi au samedi ?'], explain: b('Open politely using vous, name the center/class, and check availability without repeating ad copy.', 'Accueil poli au vouvoiement, mention du centre et demande de disponibilité.') }],
          [1, 'Bonjour Monsieur ! Oui, avec grand plaisir, je suis disponible. Quels renseignements aimeriez-vous obtenir sur nos séances ?', 'Hello Sir! Yes, gladly, I am available. What details would you like about our sessions?'],
          [0, { options: ['Merci beaucoup. Proposez-vous une séance d’essai gratuite, et existe-t-il un groupe réservé aux débutants ?', 'Est-ce que votre salle est facile d’accès en bus ?', 'Vos séances durent du lundi au samedi, c’est bien cela ?'], explain: b('Avoid repeating bus access or Monday-Saturday; ask missing trial class and beginner group placement.', 'Ne redemandez ni bus ni lundi-samedi ; demandez essai gratuit et groupe débutant.') }],
          [1, 'Oui, la première séance d’essai est offerte, et notre cours débutant a lieu le mardi et le jeudi soir à dix-huit heures trente.', 'Yes, the first trial session is free, and our beginner class runs Tuesday and Thursday evenings at six thirty p.m.'],
          [0, { options: ['C’est parfait, cet horaire me convient bien ! Le tapis de yoga est-il prêté sur place, et quel est le tarif mensuel ?', 'D’accord, dix-huit heures trente. Et est-ce qu’il y a beaucoup de monde ?', 'C’est le mardi ou le mercredi soir pour les débutants déjà ?'], explain: b('React positively to the schedule, then check gear provision and monthly pricing using inversion.', 'Réagissez positivement à l’horaire puis demandez le prêt de tapis et le tarif mensuel.') }],
          [1, 'Nous prêtons les tapis gratuitement, et l’abonnement mensuel sans engagement est à soixante-dix dollars, taxes comprises.', 'We lend mats free of charge, and the no-commitment monthly pass is seventy dollars, taxes included.'],
          [0, { options: ['C’est très clair, merci ! En cas d’absence ou d’arrêt, quelles sont vos conditions de report ou de remboursement, et quelle est votre adresse exacte ?', 'Soixante-dix dollars sans engagement, super ! Au revoir !', 'Est-ce que les taxes sont comprises dans les soixante-dix dollars ?'], explain: b('Acknowledge smoothly, then ask missing refund/make-up rules and exact street address.', 'Accusez réception puis demandez règles de report/remboursement et adresse exacte.') }],
          [1, 'Nous sommes au deux cent dix, troisième Avenue à Limoilou. Chaque séance manquée peut être rattrapée pendant le même mois sur réservation.', 'We are at 210 Troisième Avenue in Limoilou. Any missed session can be made up during the same month by booking ahead.'],
          [0, { options: ['Parfait, je vais réserver mon essai pour mardi soir ! Merci beaucoup pour votre accueil et bonne journée, Madame !', 'Okay, merci, salut !', 'Quel autobus passe devant chez vous ?'], explain: b('Confirm your next action (« réserver mon essai ») and close warmly at the end of the call.', 'Confirmez votre essai de mardi soir et concluez chaleureusement votre appel.') }],
        ],
        true,
      ),
      say(
        'Parfait, je vais réserver ma séance d’essai pour mardi soir ! Merci beaucoup pour votre aide et excellente journée, Madame !',
        b('Perfect, I will book my trial session for Tuesday evening! Thank you very much for your help and have a great day, Madam!', 'Parfait, je vais réserver ma séance d’essai pour mardi soir ! Merci beaucoup pour votre aide et excellente journée, Madame !'),
        { tip: b('Speak calmly and warmly to finish your A2 Section A assignment with natural confidence.', 'Parlez d’une voix posée et souriante pour conclure brillamment votre appel.') },
      ),
    ],
    [
      b('Hit all 4 club pillars smoothly: Trial/Level, Schedule/Address, Fees/Gear, and Make-ups/Refunds.', 'Couvrez les 4 piliers du club : Essai/Niveau, Horaires/Adresse, Tarif/Matériel et Rattrapage/Remboursement.'),
      b('Vary every second question between inversion (« Proposez-vous… ? ») and indirect phrasing (« J’aimerais savoir si… »).', 'Alternez inversion (« Proposez-vous… ? ») et tournure indirecte (« J’aimerais savoir si… ») à chaque étape.'),
      b('Always check if missed classes carry over and confirm your trial booking before saying goodbye.', 'Vérifiez toujours les conditions de report d’absence et confirmez la suite avant de raccrocher.'),
    ],
    [
      ['une carte de dix séances', b('a ten-class pass', 'forfait prépayé valable pour dix cours')],
      ['sans frais supplémentaires', b('at no extra cost', 'inclus dans le prix annoncé')],
      ['taxes comprises', b('taxes included', 'montant final tout compris au Québec et au Canada')],
      ['sur réservation', b('by reservation / booking ahead', 'en prévenant à l’avance')],
      ['la troisième Avenue', b('Third Avenue (street name in Québec)', 'artère principale du quartier Limoilou')],
    ],
  ),
];

export default lessons;
