import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master TEF Expression Orale Section A (A2) for apartment, studio, and shared-housing phone inquiries. Learn to read French and Québec housing ads quickly, vary your formal questions beyond repetitive est-ce que stems, and verify rent, utilities, security deposits, transit access, and viewing times in natural 5-minute phone calls.',
    'Maîtrisez la section A de l’expression orale du TEF (niveau A2) pour appeler au sujet d’un appartement, d’un studio ou d’une colocation. Apprenez à repérer les oublis des annonces en France et au Québec, à varier vos questions formelles au-delà de « est-ce que » et à vérifier loyer, charges, caution, transports et visites en 5 minutes.',
  ),
  outcomes: [
    b('Identify missing details on rent, utilities, deposit, and lease terms in housing ads', 'Repérer rapidement les informations absentes sur le loyer, les charges, le dépôt et le bail'),
    b('Vary formal vous questions using inversion, question words, and polite conditionals', 'Varier vos questions au vouvoiement grâce à l’inversion, aux mots interrogatifs et au conditionnel poli'),
    b('Verify transport distance, heating rules, pets, and shared-flat expectations smoothly', 'Vérifier distance des transports, chauffage, animaux et règles de colocation avec naturel'),
    b('React politely to spoken conditions and book an apartment viewing clearly on the phone', 'Réagir avec aisance aux conditions annoncées et fixer un rendez-vous de visite au téléphone'),
  ],
};

const DOC_AD_STUDIO_LYON: Doc = {
  look: 'ad',
  title: b('Petite annonce : Studio meublé - Lyon Croix-Rousse', 'Petite annonce : Studio meublé - Lyon Croix-Rousse'),
  text: 'À LOUER : Studio meublé 22 m², très lumineux.\nQuartier Croix-Rousse (Lyon), proche commerces et marché.\nLibre dès le 1er octobre. Bail étudiant ou salarié.\nContact par téléphone en journée.',
};

const DOC_AD_COLOC_MONTREAL: Doc = {
  look: 'ad',
  title: b('Petite annonce : Chambre en colocation - Montréal', 'Petite annonce : Chambre en colocation - Montréal'),
  text: 'COLOCATION : Grande chambre fermée dans un 4 ½ rénové.\nPlateau-Mont-Royal, balcon partagé, rue calme.\nTrois colocataires respectueux, ambiance studieuse.\nBail de 12 mois. Appelez pour renseignements.',
};

const DOC_AD_T2_NANTES: Doc = {
  look: 'ad',
  title: b('Petite annonce : Appartement T2 - Centre de Nantes', 'Petite annonce : Appartement T2 - Centre de Nantes'),
  text: 'APPARTEMENT T2 RÉNOVÉ - 42 m², exposition sud.\nCentre-ville de Nantes, local à vélos sécurisé.\nCuisine équipée neuve, double vitrage.\nVisites possibles cette semaine sur appel.',
};

const DOC_AD_CHAMBRE_QUEBEC: Doc = {
  look: 'ad',
  title: b('Petite annonce : Chambre chez l’habitant - Québec', 'Petite annonce : Chambre chez l’habitant - Québec'),
  text: 'CHAMBRE MEUBLÉE - Quartier Saint-Jean-Baptiste, Québec.\nCuisine et buanderie partagées avec la propriétaire.\nQuartier vivant, épiceries à pied.\nIdéal pour jeune actif ou stagiaire non-fumeur.',
};

const DOC_EXAM_APPART_BORDEAUX: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Appartement 2 pièces - Bordeaux', 'Annonce type TEF : Appartement 2 pièces - Bordeaux'),
  text: 'À LOUER : Bel appartement 2 pièces, quartier Chartrons (Bordeaux).\nProche tramway, cuisine équipée, séjour avec parquet.\nImmeuble ancien bien entretenu.\nDisponible début novembre - Visites sur rendez-vous.',
};

const C = 'tef26-eoa-02';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eoa-02-l1-housing-ad-gaps-and-rent', 'tef26-eoa-02-l1-loyer-et-charges-annonce'],
    b('Rent, utilities & missing details in housing ads', 'Loyer, charges et informations absentes d’une annonce'),
    b('Analyze A2 apartment listings, spot missing financial details, and ask polite questions about rent and utilities.', 'Analyser des annonces de logement A2, repérer les manques financiers et interroger poliment sur le loyer et les charges.'),
    [
      b('Understand the 2026 TEF Section A A2 expectation: ~10 varied formal questions in 5 minutes', 'Comprendre les attentes A2 de la section A : environ 10 questions variées au vouvoiement en 5 minutes'),
      b('Distinguish net rent (loyer hors charges) from included utilities (charges comprises / chauffé, éclairé)', 'Distinguer loyer hors charges et charges comprises (ou logement chauffé et éclairé au Québec)'),
      b('Ask natural questions about rent, utilities, and availability without reading printed ad details', 'Poser des questions naturelles sur le loyer, les charges et la disponibilité sans répéter l’annonce'),
    ],
    12,
    [
      exam(
        b('TEF EO Section A (A2): Housing Phone Calls', 'TEF EO Section A (A2) : appels pour un logement'),
        b(
          'In **TEF Expression Orale Section A**, housing ads are among the most common prompts. To score solid **A2 / NCLC 4-5**, aim for **about 10 clear, varied questions** in **5 minutes** using polite **vous**. Never ask facts printed in the ad: target missing items such as **rent**, **utilities (charges / chauffage)**, **deposit**, **floor/elevator**, **transport**, and **viewing times**.',
          'À l’**expression orale section A du TEF**, les annonces de logement sont très fréquentes. Pour réussir au niveau **A2**, posez environ **10 questions claires et variées** en **5 minutes** au **vouvoiement**. Ne redemandez jamais ce qui est écrit : ciblez **loyer**, **charges ou chauffage**, **dépôt de garantie**, **étage**, **transports** et **créneaux de visite**.',
        ),
      ),
      card(
        b('Moving beyond basic A1 questions: rent & utilities', 'Aller plus loin qu’au A1 : loyer et charges'),
        b(
          'At A2, combine a polite frame with housing vocabulary from both France (*charges comprises*) and Québec (*chauffé, éclairé*) so you understand every landlord:',
          'Au niveau A2, associez une formule polie au vocabulaire exact du logement en France (*charges comprises*) et au Québec (*chauffé, éclairé*) :',
        ),
        {
          ex: [
            ['Pourriez-vous me préciser le montant du loyer mensuel, s’il vous plaît ?', b('Could you tell me the monthly rent amount, please?', 'Question polie et précise sur le loyer.')],
            ['Les charges d’eau et de chauffage sont-elles comprises dans ce prix ?', b('Are water and heating utilities included in this price?', 'Vérifie si les charges sont incluses avec inversion.')],
            ['Le studio est-il toujours disponible à partir du premier octobre ?', b('Is the studio still available starting October first?', 'Utilise l’inversion simple avec « est-il ». ')],
          ],
        },
      ),
      flash(
        b('Essential housing vocabulary (France & Québec)', 'Vocabulaire clé du logement (France et Québec)'),
        [
          ['le loyer mensuel', b('the monthly rent', 'somme payée chaque mois pour louer un logement')],
          ['charges comprises', b('utilities included (France)', 'eau, entretien et parfois chauffage inclus dans le prix')],
          ['chauffé, éclairé', b('heat and electricity included (Québec)', 'formule courante indiquant que chauffage et électricité sont inclus')],
          ['un dépôt de garantie', b('a security deposit (caution)', 'somme bloquée à l’entrée et rendue au départ')],
          ['un logement meublé', b('a furnished apartment', 'appartement déjà équipé de meubles essentiels')],
          ['une visite', b('an apartment viewing / tour', 'rendez-vous pour visiter le logement sur place')],
        ],
      ),
      doc(
        DOC_AD_STUDIO_LYON,
        b('Read this Croix-Rousse studio ad. Which two essential financial facts are MISSING and must be asked by phone?', 'Lisez cette annonce de studio. Quelles deux informations financières manquent et doivent être demandées au téléphone ?'),
        [
          b('The monthly rent and whether utilities are included', 'Le montant du loyer mensuel et l’inclusion des charges'),
          b('The surface area in square meters and the neighborhood', 'La surface en mètres carrés et le quartier'),
          b('Whether the studio is furnished and when it becomes free', 'Si le studio est meublé et la date de disponibilité'),
          b('Whether students or employees can apply for the lease', 'Si le bail accepte un étudiant ou un salarié'),
        ],
        {
          timer: 35,
          explain: b('Surface (22 m²), neighborhood (Croix-Rousse), furnished status (meublé), move-in date (1er octobre), and tenant profile are printed; rent and utilities are missing.', 'La surface, le quartier, le statut meublé, la date et le type de bail figurent déjà dans l’annonce ; loyer et charges manquent.'),
        },
      ),
      hear(
        'Bonjour Madame, le studio est toujours libre pour octobre. Le loyer est de six cent quatre-vingts euros par mois, hors charges d’eau et d’électricité.',
        b('What did the landlord just explain, and what should you clarify next?', 'Que vient de préciser le propriétaire et que devez-vous vérifier ensuite ?'),
        [
          b('Rent is 680 euros excluding water and electricity; ask the estimated monthly utility cost', 'Le loyer est de six cent quatre-vingts euros hors eau et électricité ; demandez le montant estimé des charges'),
          b('Rent is 680 euros with all water and electricity included; ask when the lease starts', 'Tout est compris dans les six cent quatre-vingts euros ; demandez la date de disponibilité'),
          b('The studio is already rented for October; hang up right away', 'Le studio est déjà loué pour octobre ; raccrochez immédiatement'),
          b('Water is included, but the studio is completely unfurnished', 'L’eau est comprise, mais le studio est entièrement vide'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('« Hors charges » means water and electricity cost extra, so a smart follow-up checks the average monthly cost!', '« Hors charges » indique que l’eau et l’électricité s’ajoutent au loyer : demandez une estimation mensuelle.'),
        },
      ),
      mc(
        P.best,
        [
          b('Allô, bonjour Monsieur ! Je vous appelle au sujet du studio à Croix-Rousse. Pourriez-vous m’indiquer le montant du loyer ?', 'Allô, bonjour Monsieur ! Je vous appelle au sujet du studio à Croix-Rousse. Pourriez-vous m’indiquer le montant du loyer ?'),
          b('Allô ! Ton studio coûte combien par mois, là ?', 'Allô ! Ton studio coûte combien par mois, là ?'),
          b('Bonjour, est-ce que le studio est meublé et fait vingt-deux mètres carrés ?', 'Bonjour, est-ce que le studio est meublé et fait vingt-deux mètres carrés ?'),
          b('Donnez-moi les clés demain matin, s’il vous plaît.', 'Donnez-moi les clés demain matin, s’il vous plaît.'),
        ],
        {
          fr: 'Quelle phrase ouvre l’appel et pose la première question utile de façon polie et naturelle ?',
          explain: b('Uses greeting + polite vous + exact topic + polite « Pourriez-vous m’indiquer… » targeting missing rent.', 'Réunit salutation, vouvoiement, sujet de l’appel et demande polie sur le loyer absent.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Le loyer comprend-il les charges ?', b('Does the rent include utilities?', 'Demande si eau, chauffage ou entretien sont inclus.')],
          ['Quel est le montant du dépôt ?', b('How much is the security deposit?', 'Vérifie la somme demandée à l’entrée.')],
          ['Le quartier est-il bien desservi ?', b('Is the neighborhood well served by transit?', 'Vérifie la présence de bus, métro ou tramway.')],
          ['À quel étage se situe le studio ?', b('Which floor is the studio on?', 'Demande l’étage exact dans l’immeuble.')],
          ['Quand pourrais-je visiter l’appartement ?', b('When could I visit the apartment?', 'Propose de fixer un créneau de visite.')],
        ],
      ),
      gap(
        P.completeText,
        'Excusez-moi Monsieur, quel est le ___ du studio ? Et les ___ d’eau et de chauffage sont-elles ___ dans le prix ?',
        [['loyer'], ['charges'], ['comprises']],
        {
          choices: [
            ['loyer', 'balcon', 'tramway'],
            ['charges', 'clés', 'visites'],
            ['comprises', 'meublées', 'libres'],
          ],
          explain: b('Ask « le loyer » (rent), then whether « les charges » (feminine plural) are « comprises ».', 'On demande le montant du « loyer » puis si « les charges » (fém. pl.) sont « comprises ».'),
        },
      ),
      ord(
        P.order,
        'Les charges d’eau sont-elles comprises dans le loyer ?',
        {
          tr: b('Are water utilities included in the rent?', 'Les charges d’eau sont-elles comprises dans le loyer ?'),
          extra: ['toujours'],
          explain: b('Formal noun inversion: « Les charges d’eau » + verb « sont-elles » + past participle « comprises » + « dans le loyer ? ».', 'Inversion avec sujet nominal : Les charges d’eau + sont-elles + comprises + dans le loyer ?'),
        },
      ),
      conj(
        'comprendre',
        b('Present tense (checking what the rent includes)', 'Présent (savoir ce que le loyer inclut)'),
        [
          ['je', 'comprends'],
          ['tu', 'comprends'],
          ['il / elle', 'comprend'],
          ['nous', 'comprenons'],
          ['vous', 'comprenez'],
          ['ils / elles', 'comprennent'],
        ],
        {
          given: [0, 3],
          explain: b('Like prendre: singular drops -n- (comprend), plural adds -nn- only in ils/elles comprennent.', 'Modèle de prendre : il comprend (un n), nous comprenons (un n), ils comprennent (deux n).'),
        },
      ),
      say(
        'Allô, bonjour Monsieur ! Je vous appelle au sujet du studio et j’aimerais savoir quel est le loyer mensuel, s’il vous plaît.',
        b('Hello Sir! I am calling about the studio and I would like to know what the monthly rent is, please.', 'Allô, bonjour Monsieur ! Je vous appelle au sujet du studio et j’aimerais savoir quel est le loyer mensuel, s’il vous plaît.'),
        { tip: b('Keep a steady rhythm across « je vous appelle au sujet du studio » and smile slightly on « s’il vous plaît ».', 'Enchaînez calmement « au sujet du studio » et montez légèrement la voix à la fin.') },
      ),
    ],
    [
      b('Check « charges comprises » vs « hors charges » (and « chauffé, éclairé » in Québec) before accepting a rent figure.', 'Vérifiez toujours « charges comprises » contre « hors charges » (ou « chauffé, éclairé » au Québec).'),
      b('Use noun + pronoun inversion (« Les charges sont-elles comprises ? ») to boost your A2 grammar score.', 'L’inversion (« Les charges sont-elles comprises ? ») montre tout de suite votre progression vers le niveau A2.'),
      b('Never ask about details already printed in the classified ad (surface, neighborhood, move-in month).', 'Ne posez jamais de question sur un élément déjà écrit dans l’annonce.'),
    ],
    [
      ['le loyer', b('the rent', 'somme payée chaque mois au propriétaire')],
      ['les charges (f. pl.)', b('utility and building fees', 'frais d’eau, chauffage et entretien commun')],
      ['hors charges', b('excluding utilities', 'les charges restent à payer en plus du loyer')],
      ['le dépôt de garantie', b('security deposit', 'somme versée à la signature du bail')],
      ['disponible', b('available', 'libre pour emménager')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eoa-02-l2-varying-questions-deposit-rules', 'tef26-eoa-02-l2-varier-questions-caution-regles'],
    b('Varying your questions: deposit, lease & building rules', 'Varier ses questions : caution, bail et règles'),
    b('Replace repetitive est-ce que questions with inversion and polite indirect stems while checking deposits, pets, and elevator access.', 'Remplacer les « est-ce que » répétitifs par l’inversion et des questions indirectes pour vérifier caution, animaux et étage.'),
    [
      b('Avoid the repetitive « est-ce que » trap using four A2 interrogative patterns', 'Éviter la répétition de « est-ce que » grâce à quatre structures interrogatives A2'),
      b('Check deposit rules (caution), floor/elevator, laundry, and pet/smoking policies accurately', 'Vérifier caution, étage, ascenseur, buanderie et règles sur animaux ou tabac'),
      b('Distinguish natural indirect questions (« J’aimerais savoir si… ») from awkward direct word order', 'Maîtriser les questions indirectes (« J’aimerais savoir si… ») sans erreur d’inversion'),
    ],
    12,
    [
      trap(
        b('Exam Trap: Ten « Est-ce que… ? » questions in a row', 'Piège d’examen : enchaîner dix « Est-ce que… ? »'),
        b(
          'At A1, repeating *Est-ce que… ?* passes. At **A2**, examiners penalize robotic repetition (*Est-ce que c’est cher ? Est-ce qu’il y a un ascenseur ? Est-ce que les chats sont acceptés ?*). Also avoid mixing indirect + inversion (*J’aimerais savoir avez-vous…* is WRONG -> always **J’aimerais savoir si vous avez…**).',
          'Au A1, répéter *Est-ce que… ?* suffit. Dès le **A2**, le jury attend de la variété et sanctionne les suites mécaniques. Attention aussi à ne jamais cumuler formule indirecte et inversion (*J’aimerais savoir avez-vous…* est FAUX -> dites **J’aimerais savoir si vous avez…**).',
        ),
      ),
      tip(
        b('Four A2 interrogative tools for housing calls', 'Quatre tournures A2 pour varier chaque question'),
        b(
          'Rotate these four patterns naturally across your 10 questions: **1. Inversion** (*L’immeuble possède-t-il un ascenseur ?*), **2. Indirect polite stem** (*Pourriez-vous me dire si les animaux sont acceptés ?*), **3. Question word + inversion** (*À quel étage se situe le logement ?*), **4. Occasional *est-ce que*** (maximum once or twice!).',
          'Alternez ces quatre tournures durant vos 10 questions : **1. Inversion** (*L’immeuble possède-t-il un ascenseur ?*), **2. Question indirecte polie** (*Pourriez-vous me dire si les animaux sont acceptés ?*), **3. Mot interrogatif** (*À quel étage se situe la chambre ?*), **4. *Est-ce que*** (une ou deux fois maximum !).',
        ),
      ),
      flash(
        b('Polite housing stems & apartment rules', 'Formules polies et règles de logement'),
        [
          ['Pourriez-vous me dire si…', b('Could you tell me whether…', 'formule polie d’ouverture pour une question indirecte')],
          ['J’aimerais savoir si…', b('I would like to know whether…', 'introduit une question calme et naturelle')],
          ['un ascenseur', b('an elevator / lift', 'appareil pour monter aux étages')],
          ['les animaux acceptés', b('pets allowed', 'chats ou chiens autorisés dans l’appartement')],
          ['une buanderie', b('a laundry room', 'pièce équipée de machines à laver')],
          ['un garant', b('a lease guarantor', 'personne qui s’engage à payer si le locataire ne peut pas')],
        ],
      ),
      doc(
        DOC_AD_COLOC_MONTREAL,
        b('Read this Plateau-Mont-Royal room ad. Which question targets MISSING rules rather than printed details?', 'Lisez cette annonce de colocation à Montréal. Quelle question vise une règle ABSENTE de l’annonce ?'),
        [
          b('Pourriez-vous me dire si l’électricité et le Wi-Fi sont inclus dans le loyer ?', 'Pourriez-vous me dire si l’électricité et le Wi-Fi sont inclus dans le loyer ?'),
          b('La colocation compte combien de personnes au total ?', 'La colocation compte combien de personnes au total ?'),
          b('Quelle est la durée du bail proposé ?', 'Quelle est la durée du bail proposé ?'),
          b('L’appartement se situe dans quel quartier de Montréal ?', 'L’appartement se situe dans quel quartier de Montréal ?'),
        ],
        {
          timer: 35,
          explain: b('Three roommates, 12-month lease, and Plateau-Mont-Royal are written in the ad; utilities (hydro/Wi-Fi) and rent are missing!', 'Trois colocataires, bail de 12 mois et Plateau-Mont-Royal sont déjà indiqués ; électricité et Wi-Fi manquent.'),
        },
      ),
      hear(
        'Le loyer est de sept cent cinquante dollars par mois, chauffage et eau chaude inclus, mais l’électricité et l’Internet se partagent entre colocataires.',
        b('What does the flatmate explain about monthly expenses?', 'Qu’explique le colocataire au sujet des dépenses mensuelles ?'),
        [
          b('Rent is 750 dollars with heating and hot water included, while electricity and Internet are split', 'Le loyer est de sept cent cinquante dollars chauffage et eau chaude inclus, mais électricité et Internet sont partagés'),
          b('All electricity and Internet bills are completely included in the 750 dollars', 'Électricité et Internet sont totalement compris dans les sept cent cinquante dollars'),
          b('Heating costs 750 dollars extra every month during winter', 'Le chauffage coûte sept cent cinquante dollars de plus en hiver'),
          b('Internet is banned inside the apartment by the landlord', 'Internet est interdit dans l’appartement par le propriétaire'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Listen closely to the contrast: « chauffage et eau chaude inclus, mais l’électricité et l’Internet se partagent ».', 'Repérez le contraste : chauffage et eau chaude inclus, mais électricité et Internet partagés.'),
        },
      ),
      mc(
        P.form,
        [
          b('J’aimerais savoir si les animaux sont acceptés dans cette colocation.', 'J’aimerais savoir si les animaux sont acceptés dans cette colocation.'),
          b('J’aimerais savoir sont les animaux acceptés dans cette colocation ?', 'J’aimerais savoir sont les animaux acceptés dans cette colocation ?'),
          b('J’aimerais savoir si acceptez-vous les animaux ?', 'J’aimerais savoir si acceptez-vous les animaux ?'),
          b('Dis-moi si tu acceptes les chiens dans ton quatre et demi.', 'Dis-moi si tu acceptes les chiens dans ton quatre et demi.'),
        ],
        {
          explain: b('Indirect questions after « J’aimerais savoir si… » NEVER invert subject and verb: keep normal order « si + subject + verb ».', 'Après « J’aimerais savoir si… », l’ordre reste normal (sujet + verbe), sans inversion ni tutoiement.'),
        },
      ),
      sort(
        b('Sort each sentence: Good Varied A2 Question vs Trap (repetitive, rude, or broken grammar).', 'Classez chaque phrase : Bonne question variée A2 ou Piège (répétitif, familier ou incorrect).'),
        [b('Varied A2 polite question', 'Bonne question variée A2'), b('Trap to avoid', 'Piège à éviter')],
        [
          ['L’immeuble dispose-t-il d’un ascenseur jusqu’au quatrième étage ?', 0],
          ['Est-ce que tu as un ascenseur chez toi ?', 1],
          ['Pourriez-vous me dire à combien s’élève le dépôt de garantie ?', 0],
          ['J’aimerais savoir est-ce que les chats sont permis ?', 1],
          ['Dans quel délai faut-il donner son préavis avant de partir ?', 0],
          ['C’est beaucoup trop cher, baissez le prix !', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ me dire si le chauffage est électrique ? Et l’immeuble ___ d’une buanderie commune ? À quel ___ se situe la chambre ?',
        [['Pourriez-vous'], ['dispose-t-il'], ['étage']],
        {
          choices: [
            ['Pourriez-vous', 'Est-ce que', 'Savoir'],
            ['dispose-t-il', 'disposent-ils', 'dispose'],
            ['étage', 'caution', 'bail'],
          ],
          explain: b('« Pourriez-vous me dire si… » (indirect polite), « dispose-t-il » (singular inversion with immeuble), and « À quel étage… ? ».', '« Pourriez-vous me dire si… », inversion « dispose-t-il » avec immeuble, et « À quel étage… ».'),
        },
      ),
      ord(
        P.order,
        'J’aimerais savoir si le propriétaire demande un garant .',
        {
          tr: b('I would like to know whether the landlord asks for a guarantor.', 'J’aimerais savoir si le propriétaire demande un garant.'),
          extra: ['est-ce'],
          explain: b('Indirect frame « J’aimerais savoir si » + normal subject-verb order « le propriétaire demande un garant ».', 'Après « J’aimerais savoir si », on garde l’ordre sujet + verbe sans « est-ce ».'),
        },
      ),
      conj(
        'devoir',
        b('Present tense (asking about obligations: deposit, notice, rules)', 'Présent (demander les obligations : caution, préavis, règlement)'),
        [
          ['je', 'dois'],
          ['tu', 'dois'],
          ['il / elle / on', 'doit'],
          ['nous', 'devons'],
          ['vous', 'devez'],
          ['ils / elles', 'doivent'],
        ],
        {
          given: [0, 4],
          explain: b('Essential for checking rules: « Dois-je verser un mois de caution ? » or « Quel préavis doit-on respecter ? ».', 'Indispensable pour les conditions : « Dois-je fournir un garant ? » ou « Combien doit-on verser ? ».'),
        },
      ),
      say(
        'Pourriez-vous me dire si le bâtiment dispose d’un ascenseur et si les animaux sont acceptés ?',
        b('Could you tell me whether the building has an elevator and whether pets are allowed?', 'Pourriez-vous me dire si le bâtiment dispose d’un ascenseur et si les animaux sont acceptés ?'),
        { tip: b('Keep a smooth pause before « et si les animaux » without rushing the two clauses.', 'Marquez une courte respiration avant « et si les animaux » pour rester clair.') },
      ),
    ],
    [
      b('Vary your questions using inversion (« Le loyer inclut-il… ? ») and indirect openings (« Pourriez-vous me dire si… »).', 'Alternez inversion (« Le loyer inclut-il… ? ») et question indirecte (« Pourriez-vous me dire si… »).'),
      b('Never mix « J’aimerais savoir si » with « est-ce que » or verb inversion.', 'Ne mélangez jamais « J’aimerais savoir si » avec « est-ce que » ou une inversion.'),
      b('Always check security deposit, guarantor requirement, floor/elevator, and pet/smoking rules.', 'Pensez à vérifier caution, garant, étage ou ascenseur et règlement sur les animaux.'),
    ],
    [
      ['un garant', b('a guarantor for the lease', 'personne qui garantit le paiement du loyer')],
      ['un ascenseur', b('an elevator', 'cabine pour monter aux étages')],
      ['le préavis', b('notice period before leaving', 'délai légal avant de quitter un logement')],
      ['disposer de', b('to have / be equipped with', 'posséder un équipement comme un balcon ou un parking')],
      ['partager les frais', b('to split the costs', 'diviser les factures entre colocataires')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eoa-02-l3-live-call-transit-viewing', 'tef26-eoa-02-l3-appel-transports-et-visite'],
    b('Live phone simulation: transit, heating & viewing slots', 'Appel simulé : transports, chauffage et visite'),
    b('Navigate an audio-only phone call about a Nantes T2 apartment, react naturally to spoken answers, and ask follow-up clarifications.', 'Mener un appel audio sur un T2 à Nantes, réagir naturellement aux réponses et demander des précisions complémentaires.'),
    [
      b('React naturally between questions using polite phrases instead of awkward silence', 'Réagir avec naturel entre deux questions au lieu d’enchaîner mécaniquement'),
      b('Probe neighborhood transit distance, heating system, and viewing availability in a live audio call', 'Interroger sur la distance des transports, le chauffage et les horaires de visite en appel audio'),
      b('Write and speak accurate follow-up clarifications aloud', 'Écrire et prononcer des relances claires pour vérifier un détail'),
    ],
    13,
    [
      card(
        b('Natural reactions & smooth follow-ups (relances)', 'Réactions polies et relances fluides'),
        b(
          'Even at A2, sounding human separates a 250/699 from a 400+/699 score! Acknowledge each answer warmly, then link your next question with **À ce propos**, **Justement**, or **Et concernant…**.',
          'Réagir de façon humaine fait la différence à l’examen ! Accusez réception avec naturel, puis relancez avec **À ce propos**, **Justement** ou **Et concernant…**.',
        ),
        {
          ex: [
            ['D’accord, je note cela. Et concernant les transports, le tramway est-il loin ?', b('Okay, I will note that down. And regarding transit, is the tram far?', 'Relance fluide après une réponse.')],
            ['Très bien, c’est rassurant. Justement, quel type de chauffage équipe l’appartement ?', b('Very good, that is reassuring. Actually, what kind of heating does the flat have?', 'Enchaîne naturellement sur un sujet lié.')],
            ['Je comprends tout à fait. Quand pourrais-je passer visiter cette semaine ?', b('I understand completely. When could I come by for a viewing this week?', 'Rebondit vers l’action pratique : la visite.')],
          ],
        },
      ),
      doc(
        DOC_AD_T2_NANTES,
        b('Check this Nantes T2 ad. Which group of questions covers ONLY missing information?', 'Observez cette annonce de T2 à Nantes. Quel groupe de questions porte UNIQUEMENT sur des détails manquants ?'),
        [
          b('Rent, heating system, distance to the tram stop, and available viewing hours', 'Le loyer, le mode de chauffage, la distance du tramway et les créneaux de visite'),
          b('Whether there is bike storage, double glazing, and what city it is in', 'S’il y a un local à vélos, du double vitrage et dans quelle ville se trouve le T2'),
          b('Whether the kitchen is newly equipped and which direction it faces', 'Si la cuisine est équipée et quelle est l’exposition'),
          b('Whether visits can happen this week by phone appointment', 'Si des visites sont possibles cette semaine sur appel'),
        ],
        {
          timer: 35,
          explain: b('The ad already states Nantes center, 42 m², south-facing, bike storage, new kitchen, double glazing, and visits this week.', 'Centre de Nantes, exposition sud, local à vélos, cuisine neuve et double vitrage sont déjà mentionnés.'),
        },
      ),
      dlg(
        b('Audio phone call: calling about the Nantes T2 apartment', 'Appel téléphonique : se renseigner sur le T2 à Nantes'),
        b('Listen to Monsieur Lefèvre on the phone and choose the smartest, most varied A2 response at each turn.', 'Écoutez Monsieur Lefèvre au téléphone et choisissez la réplique A2 la plus juste et variée à chaque étape.'),
        [['Vous', 'f'], ['Monsieur Lefèvre', 'm']],
        [
          [0, { options: ['Allô, bonjour Monsieur ! Je vous appelle au sujet du deux-pièces à Nantes. Auriez-vous quelques minutes à m’accorder ?', 'Salut ! Ton appartement au centre de Nantes fait bien quarante-deux mètres carrés ?', 'Bonjour, est-ce que la cuisine est équipée et il y a un local à vélos ?'], explain: b('Open politely using vous and ask availability without repeating printed ad details.', 'Ouvrez poliment au vouvoiement et vérifiez sa disponibilité sans répéter l’annonce.') }],
          [1, 'Bonjour Madame ! Oui, avec grand plaisir, je suis disponible. Quelles précisions aimeriez-vous obtenir sur cet appartement ?', 'Hello Madam! Yes, gladly, I am available. What details would you like about this apartment?'],
          [0, { options: ['Merci beaucoup. Pourriez-vous d’abord m’indiquer le loyer mensuel et si les charges sont comprises ?', 'Est-ce que le loyer est cher et est-ce que le tram est près ?', 'Tu loues combien cet appartement et est-ce qu’il est exposé au sud ?'], explain: b('Uses polite « Pourriez-vous m’indiquer… » targeting missing financial facts.', 'Utilise une tournure polie variée (« Pourriez-vous m’indiquer… ») sur le loyer et les charges.') }],
          [1, 'Le loyer est de huit cents euros charges comprises, ce qui inclut l’eau froide et l’entretien de l’immeuble.', 'The rent is eight hundred euros utilities included, which covers cold water and building maintenance.'],
          [0, { options: ['D’accord, c’est très clair, merci. Justement, l’appartement est-il meublé et quel mode de chauffage utilise-t-il ?', 'Huit cents euros, ça va. Et le double vitrage, il fonctionne bien ?', 'Est-ce que l’eau froide est comprise dans les huit cents euros ?'], explain: b('Reacts warmly, pivots with « Justement », and asks missing furnished/heating details using inversion.', 'Réagit poliment, relance avec « Justement » et vérifie meublé + chauffage par inversion.') }],
          [1, 'Il n’est pas meublé, et le chauffage est individuel électrique. En revanche, la ligne de tramway est à trois minutes à pied.', 'It is unfurnished, and heating is individual electric. However, the tram line is three minutes away on foot.'],
          [0, { options: ['Très bien, merci pour cette précision ! Quand pourrais-je venir visiter le logement cette semaine ?', 'D’accord, à trois minutes à pied, j’ai compris. Au revoir !', 'Où est la ligne de tramway et combien coûte le loyer ?'], explain: b('Reacts naturally and smoothly proposes the logical next step: booking a viewing slot!', 'Réagit avec politesse puis enchaîne logiquement sur la prise de rendez-vous pour la visite.') }],
        ],
        true,
      ),
      hear(
        'L’arrêt de bus se trouve juste en bas de la rue, et l’appartement est au troisième étage sans ascenseur, avec une belle vue dégagée.',
        b('Which two facts did the owner just reveal about access to the apartment?', 'Quelles deux réalités pratiques le propriétaire vient-il de préciser ?'),
        [
          b('The bus stop is right down the street, and the flat is on the third floor with no elevator', 'L’arrêt de bus est en bas de la rue et le logement est au troisième étage sans ascenseur'),
          b('The metro is twenty minutes away and there is a modern elevator', 'Le métro est à vingt minutes et il y a un ascenseur moderne'),
          b('The apartment is on the ground floor far from any public transport', 'Le logement est au rez-de-chaussée très loin des transports'),
          b('Only cars can reach the building because buses do not stop nearby', 'Seule la voiture permet de venir car aucun bus ne passe dans le quartier'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Catch « juste en bas de la rue » (right down the street) and « troisième étage sans ascenseur » (3rd floor walk-up).', 'Repérez « juste en bas de la rue » et « troisième étage sans ascenseur ».'),
        },
      ),
      dict(
        'Le tramway se trouve à combien de minutes à pied du logement, s’il vous plaît ?',
        {
          voice: 'f',
          hint: b('Watch « à combien de minutes » and « à pied » with the grave accent on à.', 'Attention aux accents graves sur « à combien » et « à pied ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Je comprends, merci. Et concernant la cuisine, le réfrigérateur et le four sont-ils déjà installés ?', 'Je comprends, merci. Et concernant la cuisine, le réfrigérateur et le four sont-ils déjà installés ?'),
          b('OK. Réfrigérateur et four ?', 'OK. Réfrigérateur et four ?'),
          b('J’ai oublié ma question sur la cuisine.', 'J’ai oublié ma question sur la cuisine.'),
          b('Est-ce que votre cuisine est neuve comme dans l’annonce ?', 'Est-ce que votre cuisine est neuve comme dans l’annonce ?'),
        ],
        {
          fr: 'Le propriétaire vient de vous dire que l’appartement est non meublé. Comment réagir et poser une relance précise ?',
          explain: b('Acknowledges the answer (« Je comprends, merci. »), bridges with « Et concernant la cuisine », and checks appliances via inversion.', 'Accuse réception, relance avec « Et concernant la cuisine » et précise les appareils électroménagers.'),
        },
      ),
      sort(
        b('Sort each expression by its role in a housing call: Financial, Location & Access, or Viewing & Lease.', 'Classez chaque question selon son thème : Finances, Lieu et accès, ou Visite et bail.'),
        [b('Rent & deposit', 'Finances et caution'), b('Transit & building access', 'Lieu et accès'), b('Viewing & lease terms', 'Visite et bail')],
        [
          ['Le dépôt de garantie correspond à un mois de loyer ?', 0],
          ['Y a-t-il une station de métro ou un arrêt de bus à proximité ?', 1],
          ['Quels jours seriez-vous disponible pour une visite ?', 2],
          ['Le chauffage individuel coûte-t-il cher en hiver ?', 0],
          ['L’appartement se situe-t-il côté rue ou côté cour ?', 1],
          ['Quel est le délai de préavis pour résilier le bail ?', 2],
        ],
      ),
      gap(
        P.completeText,
        'D’accord, ___ beaucoup. Et ___ les visites, ___ passer jeudi en fin d’après-midi ?',
        [['merci'], ['concernant'], ['pourrais-je']],
        {
          choices: [
            ['merci', 'pardon', 'bonjour'],
            ['concernant', 'pendant', 'malgré'],
            ['pourrais-je', 'est-ce que', 'je peux pas'],
          ],
          explain: b('Reaction « D’accord, merci beaucoup. » + bridge « Et concernant les visites » + polite conditional inversion « pourrais-je passer… ? ».', 'Réaction polie, transition « Et concernant » et conditionnel poli avec inversion « pourrais-je passer ».') ,
        },
      ),
      ord(
        P.order,
        'Quand pourrais-je visiter cet appartement cette semaine ?',
        {
          tr: b('When could I visit this apartment this week?', 'Quand pourrais-je visiter cet appartement cette semaine ?'),
          extra: ['est-ce'],
          explain: b('Question word « Quand » + polite conditional inversion « pourrais-je » + infinitive « visiter » + object + time.', 'Mot interrogatif « Quand » + inversion polie « pourrais-je » + verbe à l’infinitif.'),
        },
      ),
      pairs(
        P.match,
        [
          ['D’accord, c’est très clair.', b('Okay, that is very clear.', 'Réaction naturelle montrant que vous avez bien saisi.')],
          ['À ce propos, avez-vous un parking ?', b('On that note, do you have parking?', 'Permet de relier une question à la précédente.')],
          ['Côté cour ou côté rue ?', b('Facing the courtyard or the street?', 'Vérifie si le logement est calme ou bruyant.')],
          ['À trois minutes à pied.', b('Three minutes away on foot.', 'Précise la distance en marchant.')],
          ['Au troisième étage sans ascenseur.', b('On the third floor with no elevator.', 'Indique l’étage et l’absence d’ascenseur.')],
        ],
      ),
      say(
        'Très bien, c’est noté. Et concernant les visites, quand pourrais-je passer découvrir le logement cette semaine ?',
        b('Very good, noted. And regarding viewings, when could I come by to see the apartment this week?', 'Très bien, c’est noté. Et concernant les visites, quand pourrais-je passer découvrir le logement cette semaine ?'),
        { tip: b('Pause lightly after « c’est noté » and sound enthusiastic on « découvrir le logement ».', 'Faites une pause après « c’est noté » et gardez un ton chaleureux pour demander la visite.') },
      ),
    ],
    [
      b('Bridge naturally between answers and new questions with « À ce propos », « Justement », or « Et concernant… ».', 'Reliez vos questions grâce aux transitions « À ce propos », « Justement » ou « Et concernant… ».'),
      b('Always check floor, elevator, heating type (individuel vs collectif), and courtyard vs street orientation.', 'Pensez à vérifier étage, ascenseur, mode de chauffage et exposition cour ou rue.'),
      b('Use polite conditional inversion « Quand pourrais-je visiter… ? » to arrange viewings gracefully.', 'Employez le conditionnel poli (« Quand pourrais-je visiter… ? ») pour proposer une visite.'),
    ],
    [
      ['à ce propos', b('on that note / speaking of which', 'transition naturelle vers une question liée')],
      ['côté cour', b('facing the inner courtyard', 'généralement plus calme que côté rue')],
      ['à pied', b('on foot / walking', 'temps de trajet en marchant')],
      ['les appareils ménagers', b('household appliances', 'réfrigérateur, four, cuisinière, lave-linge')],
      ['le chauffage individuel', b('individual heating system', 'chauffage réglé et payé directement par le locataire')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eoa-02-l4-probing-hidden-rules-closing', 'tef26-eoa-02-l4-verifier-conditions-et-conclure'],
    b('Probing hidden clauses, tenant files & polite closings', 'Vérifier dossier, conditions cachées et conclure'),
    b('Handle unexpected rental conditions on the phone, check tenant-file documents, and reach 10 distinct questions cleanly.', 'Gérer les conditions imprévues au téléphone, vérifier les pièces du dossier et enchaîner 10 questions distinctes avec naturel.'),
    [
      b('Organize a mental 3-zone checklist to hit 10 questions effortlessly within 5 minutes', 'Utiliser un plan mental en 3 blocs pour poser 10 questions variées en 5 minutes'),
      b('Handle tricky landlord caveats (no guarantor, deposit size, house rules) smoothly in an audio call', 'Réagir calmement aux conditions délicates (garant, caution, règlement) en appel audio'),
      b('Deliver clear spoken probes about tenant documents and warm call closings', 'Prononcer avec aisance des questions sur le dossier locataire et conclure chaleureusement'),
    ],
    13,
    [
      tip(
        b('The 3-Zone Mental Grid to Reach 10 Questions Without Panic', 'La grille en 3 zones pour réussir 10 questions sans stress'),
        b(
          'During your quick reading of the ad, group missing questions into three blocks: **1. Money & Contract** (rent, utilities, deposit, lease length, notice), **2. Flat & Neighborhood** (floor, elevator, heating, appliances, transit, quietness), **3. Rules & Next Steps** (pets, guests, tenant documents / *dossier*, viewing time). That instantly yields 9 to 11 clear questions!',
          'Pendant la lecture rapide de l’annonce, classez vos manques en trois blocs : **1. Budget et bail** (loyer, charges, caution, durée, préavis), **2. Logement et quartier** (étage, ascenseur, chauffage, électroménager, transports, calme), **3. Règles et visite** (animaux, invités, pièces du dossier, horaire de visite). Vous obtenez aussitôt 9 à 11 questions nettes !',
        ),
      ),
      flash(
        b('Tenant file, homestay rules & closing formulas', 'Dossier locataire, règles et prise de congé'),
        [
          ['le dossier de location', b('the rental application file', 'pièces demandées : identité, fiches de paie, garant')],
          ['les pièces justificatives', b('supporting documents', 'justificatifs de revenus ou d’emploi demandés')],
          ['avoir le droit de…', b('to be allowed to…', 'vérifier une autorisation comme recevoir un ami')],
          ['les horaires d’arrivée', b('check-in / curfew rules', 'règles de bruit ou de visites le soir')],
          ['Je vous remercie vivement.', b('Thank you very warmly.', 'remerciement poli et soigné de niveau A2-B1')],
          ['Je réfléchis et je vous rappelle.', b('I will think about it and call you back.', 'formule idéale si une condition ne vous convient pas tout de suite')],
        ],
      ),
      doc(
        DOC_AD_CHAMBRE_QUEBEC,
        b('Read this Québec City homestay room ad. Which 3 questions probe essential MISSING household rules?', 'Lisez cette annonce de chambre chez l’habitant à Québec. Quelles 3 questions visent des règles manquantes essentielles ?'),
        [
          b('Are utilities and Wi-Fi included, may friends visit occasionally, and are there quiet hours?', 'Eau, chauffage et Wi-Fi sont-ils inclus, peut-on recevoir des amis parfois et y a-t-il des règles pour le soir ?'),
          b('Is the kitchen shared, is the neighborhood lively, and are smokers accepted?', 'La cuisine est-elle partagée, le quartier est-il vivant et les fumeurs sont-ils acceptés ?'),
          b('Are grocery stores within walking distance and is there a laundry room?', 'Y a-t-il des épiceries à pied et une buanderie dans la maison ?'),
          b('Is the room furnished and is it in Saint-Jean-Baptiste?', 'La chambre est-elle meublée et située dans Saint-Jean-Baptiste ?'),
        ],
        {
          timer: 35,
          explain: b('Shared kitchen/laundry, non-smoker rule, grocery access, furnished room, and district are all written; utilities/Wi-Fi and guest/quiet rules are missing!', 'Cuisine, buanderie, non-fumeur, épiceries et quartier sont déjà écrits ; Wi-Fi, factures et règles de vie manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: checking a Québec homestay room & subtle rules', 'Appel téléphonique : vérifier une chambre chez l’habitant à Québec'),
        b('Listen carefully to Madame Gagnon’s conditions and choose the calmest, most polite A2 reaction at each turn.', 'Écoutez attentivement les conditions de Madame Gagnon et choisissez la réaction A2 la plus polie et pertinente.'),
        [['Vous', 'm'], ['Madame Gagnon', 'f']],
        [
          [0, 'Allô, bonjour Madame ! Je vous appelle au sujet de la chambre meublée à Saint-Jean-Baptiste. Auriez-vous un court moment pour répondre à mes questions ?', 'Hello Madam! I am calling about the furnished room in Saint-Jean-Baptiste. Would you have a brief moment to answer my questions?'],
          [1, 'Bonjour Monsieur ! Oui, avec plaisir. Cette chambre se libère très bientôt. Quelles informations souhaitez-vous connaître ?', 'Hello Sir! Yes, gladly. This room becomes free very soon. What information would you like to know?'],
          [0, { options: ['Merci beaucoup. Pourriez-vous me préciser quel est le loyer mensuel et si le chauffage et le Wi-Fi sont compris ?', 'Est-ce que je peux fumer dans la chambre et utiliser la buanderie ?', 'C’est combien et c’est dans quel quartier de Québec ?'], explain: b('Avoid repeating non-smoker, laundry, or district; probe missing rent, heating, and Wi-Fi politely.', 'Ne redemandez ni non-fumeur, ni buanderie, ni quartier ; demandez loyer, chauffage et Wi-Fi.') }],
          [1, 'C’est six cents dollars par mois tout compris, y compris Internet. En revanche, je demande deux mois d’avance et je n’accepte aucun invité le soir après vingt et une heures.', 'It is six hundred dollars per month all-inclusive, including Internet. However, I ask for two months upfront and allow no evening guests after nine p.m.'],
          [0, { options: ['Je comprends, merci de me le dire franchement. Et concernant la cuisine, avons-nous chacun un espace dans le réfrigérateur ?', 'Deux mois d’avance ? C’est beaucoup trop cher, je ne prends pas !', 'Est-ce que je peux inviter des amis à vingt-trois heures ?'], explain: b('Stay polite even when surprised by a strict rule; react calmly and verify another practical detail.', 'Restez courtois face à une règle stricte, accusez réception et passez à une précision pratique utile.') }],
          [1, 'Oui, bien sûr, vous aurez une étagère réservée dans le frigo et un placard fermé pour vos courses.', 'Yes, of course, you will have a reserved shelf in the fridge and a closed cupboard for your groceries.'],
          [0, { options: ['C’est parfait, merci beaucoup pour votre accueil et ces renseignements ! Je vais réfléchir et je vous rappelle demain, bonne journée !', 'D’accord, bonsoir !', 'Quel est votre numéro de téléphone ?'], explain: b('Close warmly, thank her, and use the diplomatic « Je vais réfléchir et je vous rappelle » formula.', 'Remerciez chaleureusement et utilisez la formule diplomatique pour garder le temps de réfléchir.') }],
        ],
        true,
      ),
      hear(
        'Pour réserver le logement, il faut présenter une pièce d’identité, vos trois derniers bulletins de salaire, ainsi qu’une attestation d’assurance habitation dès la remise des clés.',
        b('Which documents are required to secure the rental?', 'Quels documents faut-il fournir pour obtenir le logement ?'),
        [
          b('An ID document, three latest payslips, and home insurance proof on move-in day', 'Une pièce d’identité, trois fiches de paie et une attestation d’assurance habitation'),
          b('Only a student card and two passport photos', 'Uniquement une carte étudiante et deux photos'),
          b('A bank loan contract and a driver’s licence only', 'Seulement un prêt bancaire et le permis de conduire'),
          b('No documents are needed until six months after moving in', 'Aucun document n’est exigé avant six mois'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Listen for the three items: « pièce d’identité », « trois derniers bulletins de salaire », and « attestation d’assurance habitation ».', 'Repérez les trois pièces demandées : identité, trois bulletins de salaire et attestation d’assurance.'),
        },
      ),
      mc(
        P.best,
        [
          b('Quelles pièces justificatives faut-il préparer pour déposer un dossier de location, s’il vous plaît ?', 'Quelles pièces justificatives faut-il préparer pour déposer un dossier de location, s’il vous plaît ?'),
          b('Quels papiers tu veux que je te donne pour signer ?', 'Quels papiers tu veux que je te donne pour signer ?'),
          b('Pourquoi demandez-vous toujours autant de documents inutiles ?', 'Pourquoi demandez-vous toujours autant de documents inutiles ?'),
          b('Est-ce qu’il faut des papiers ?', 'Est-ce qu’il faut des papiers ?'),
        ],
        {
          fr: 'Comment demander poliment la liste des documents exigés pour louer un appartement ?',
          explain: b('Uses accurate A2/B1 vocabulary (« pièces justificatives », « dossier de location ») with polite vous.', 'Emploie le vocabulaire juste (« pièces justificatives », « dossier de location ») avec politesse.'),
        },
      ),
      sort(
        b('Sort each sentence into Question Strategy: Money & Contract, Practical Rules, or Polite Closing.', 'Classez chaque phrase : Budget et dossier, Règles pratiques, ou Clôture polie.'),
        [b('Money & tenant file', 'Budget et dossier'), b('Rules & daily life', 'Règles de vie'), b('Warm diplomatic closing', 'Clôture polie')],
        [
          ['Quels justificatifs demandez-vous pour le dossier ?', 0],
          ['A-t-on le droit de recevoir de la famille le week-end ?', 1],
          ['Je vous remercie vivement pour toutes ces précisions, bonne journée !', 2],
          ['Le dépôt de garantie correspond-il à un ou deux mois de loyer ?', 0],
          ['Comment fonctionne le tri des déchets et l’accès à la buanderie ?', 1],
          ['Je vais en parler avec mon conjoint et je vous recontacte rapidement.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Quelles pièces ___ dois-je ___ pour le dossier ? Et je vous ___ vivement pour votre temps, ___ journée !',
        [['justificatives'], ['fournir'], ['remercie'], ['bonne']],
        {
          choices: [
            ['justificatives', 'meublées', 'électriques'],
            ['fournir', 'visiter', 'partager'],
            ['remercie', 'appelle', 'visite'],
            ['bonne', 'chère', 'petite'],
          ],
          explain: b('Standard housing terms: « pièces justificatives » + « fournir » + « je vous remercie vivement » + « bonne journée ! ».', 'Expressions exactes : pièces justificatives, fournir, je vous remercie vivement, bonne journée !'),
        },
      ),
      ord(
        P.order,
        'Quelles pièces justificatives faut-il apporter lors de la visite ?',
        {
          tr: b('Which supporting documents should one bring to the viewing?', 'Quelles pièces justificatives faut-il apporter lors de la visite ?'),
          extra: ['combien'],
          explain: b('« Quelles » (feminine plural agreeing with « pièces justificatives ») + « faut-il apporter » + « lors de la visite ? ».', 'Accord féminin pluriel « Quelles pièces justificatives » suivi de l’inversion « faut-il apporter ».'),
        },
      ),
      say(
        'Quelles pièces justificatives faut-il préparer si je souhaite déposer un dossier après la visite ?',
        b('Which supporting documents should I prepare if I wish to submit an application after the viewing?', 'Quelles pièces justificatives faut-il préparer si je souhaite déposer un dossier après la visite ?'),
        { tip: b('Pronounce « pièces justificatives » clearly and pause slightly before « si je souhaite ».', 'Articulez bien « pièces justificatives » puis enchaînez avec fluidité.') },
      ),
      say(
        'Je vous remercie vivement pour toutes ces précisions. Je vais réfléchir et je vous rappelle demain, bonne journée !',
        b('Thank you very warmly for all these details. I will think it over and call you back tomorrow, have a nice day!', 'Je vous remercie vivement pour toutes ces précisions. Je vais réfléchir et je vous rappelle demain, bonne journée !'),
        { tip: b('Deliver the closing smoothly with a courteous falling-then-warm tone on « bonne journée ! ».', 'Gardez un rythme naturel et souriant pour conclure votre appel comme à l’examen.') },
      ),
    ],
    [
      b('Group missing questions into 3 mental zones (Money/Lease, Flat/Transit, Rules/Viewing) to reach 10 questions smoothly.', 'Classez vos questions en 3 blocs (Budget/Bail, Logement/Transports, Règles/Visite) pour atteindre 10 questions.'),
      b('React calmly even if the landlord imposes strict rules or high deposits; use « Je comprends, merci de me le préciser ».', 'Restez toujours courtois face à une règle stricte : « Je comprends, merci de me le préciser ».'),
      b('Always check tenant-file documents (« pièces justificatives ») before closing warmly.', 'Vérifiez toujours les pièces justificatives du dossier avant de conclure poliment.'),
    ],
    [
      ['les pièces justificatives', b('supporting documents for a lease', 'carte d’identité, fiches de paie, attestation d’employeur')],
      ['le dossier de location', b('tenant application file', 'ensemble des documents remis au propriétaire')],
      ['avoir le droit de', b('to be allowed to', 'être autorisé par le règlement')],
      ['remercier vivement', b('to thank warmly', 'exprimer sa gratitude de façon soutenue')],
      ['recontacter quelqu’un', b('to get back in touch with someone', 'rappeler ou écrire à nouveau plus tard')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eoa-02-l5-graded-tef-assignment', 'tef26-eoa-02-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Housing Phone Call', 'Devoir noté type TEF : appel pour un logement'),
    b('Complete your graded A2 TEF Section A assignment on a Bordeaux apartment listing with timed checks and a full audio phone call.', 'Réussir le devoir noté type TEF Section A (A2) sur une annonce d’appartement à Bordeaux avec questions chronométrées et appel audio complet.'),
    [
      b('Filter printed ad details from 10 genuine missing questions under TEF Section A timing', 'Distinguer rapidement les éléments écrits et 10 vraies questions manquantes sous chrono'),
      b('Combine inversion, indirect questions, and polite reactions in one coherent 5-minute inquiry', 'Alterner inversion, questions indirectes et réactions polies dans un même appel'),
      b('Pass the capstone audio-only phone simulation on a Bordeaux 2-room apartment ad', 'Réussir la simulation téléphonique audio complète sur un deux-pièces à Bordeaux'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section A Housing Call (A2)', 'Devoir noté type TEF : EO Section A Appel logement (A2)'),
        b(
          '**Exam Protocol**: Read the Bordeaux apartment listing carefully, complete the timed prep and listening drills (zero penalty on MCQs), then pass the **full audio-only phone call** covering ~10 varied formal questions: **rent & utilities**, **deposit & guarantor**, **furnished status & floor**, **heating**, **tenant file**, and **viewing slot**.',
          '**Protocole d’examen** : lisez l’annonce bordelaise, validez les exercices chronométrés (zéro pénalité), puis menez l’**appel téléphonique audio complet**. Couvrez environ **10 questions variées au vouvoiement** : **loyer et charges**, **caution et garant**, **meublé et étage**, **chauffage**, **dossier** et **visite**.',
        ),
      ),
      doc(
        DOC_EXAM_APPART_BORDEAUX,
        b('Which single statement lists ONLY details that are ALREADY printed in this Bordeaux ad?', 'Quelle option contient UNIQUEMENT des informations DÉJÀ écrites dans l’annonce bordelaise ?'),
        [
          b('Chartrons neighborhood, near the tram, equipped kitchen, available early November', 'Quartier Chartrons, proche du tramway, cuisine équipée, libre début novembre'),
          b('Monthly rent, security deposit, floor level, and heating type', 'Montant du loyer, dépôt de garantie, étage et mode de chauffage'),
          b('Whether utilities are included, furnished status, and Tuesday viewing hours', 'Charges comprises ou non, appartement meublé ou vide, et heures de visite'),
          b('Whether pets are permitted and what guarantor documents are required', 'Animaux acceptés ou non et documents exigés pour le garant'),
        ],
        {
          timer: 40,
          explain: b('Chartrons, tram proximity, equipped kitchen, and early November are printed; all the other items are missing and fair game on the phone!', 'Quartier, tramway, cuisine équipée et début novembre figurent dans l’annonce ; tout le reste est à demander au téléphone.'),
        },
      ),
      hear(
        'Allô, bonjour ! Oui, j’ai justement cinq minutes devant moi. Vous appelez pour le deux-pièces du quartier Chartrons ?',
        b('Choose the sharpest A2 response confirming the ad and opening with a varied financial question.', 'Choisissez la meilleure réponse A2 confirmant l’annonce puis posant une première question financière variée.'),
        [
          b('Oui, bonjour Madame ! Je vous appelle bien pour ce logement. Pourriez-vous m’indiquer quel est le loyer mensuel, charges comprises ou non ?', 'Oui, bonjour Madame ! Je vous appelle bien pour ce logement. Pourriez-vous m’indiquer quel est le loyer mensuel, charges comprises ou non ?'),
          b('Oui, salut ! Le logement est bien proche du tramway et disponible début novembre ?', 'Oui, salut ! Le logement est bien proche du tramway et disponible début novembre ?'),
          b('Non, est-ce que la cuisine est équipée dans le quartier Chartrons ?', 'Non, est-ce que la cuisine est équipée dans le quartier Chartrons ?'),
          b('Merci beaucoup pour votre aide, je vous souhaite une excellente journée !', 'Merci beaucoup pour votre aide, je vous souhaite une excellente journée !'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Polite vous greeting, confirms the ad, and uses « Pourriez-vous m’indiquer… » on missing rent and utilities.', 'Salutation polie au vouvoiement, confirmation de l’annonce et question variée sur le loyer et les charges.'),
        },
      ),
      hear(
        'Le loyer s’élève à huit cent cinquante euros, dont soixante euros de charges pour l’eau froide et la minuterie. L’appartement est au quatrième étage sans ascenseur.',
        b('What exact information did you just learn, and what is your smartest follow-up?', 'Quelles précisions venez-vous d’entendre et quelle relance logique poser ensuite ?'),
        [
          b('Rent is 850 euros total including 60 euros for water/lighting, on the 4th floor walk-up; ask about heating type and furnished status next', 'Loyer total de huit cent cinquante euros dont soixante de charges, quatrième étage sans ascenseur ; demandez ensuite le chauffage et s’il est meublé'),
          b('Rent is 850 euros excluding all water, on the 1st floor with a lift; ask where the tram is', 'Loyer de huit cent cinquante euros hors eau, au premier étage avec ascenseur ; demandez où est le tramway'),
          b('Rent is 750 euros including heating; ask how much water costs separately', 'Loyer de sept cent cinquante euros chauffage inclus ; demandez le coût de l’eau'),
          b('The apartment is on the 4th floor with elevator access; repeat the rent question', 'Quatrième étage avec ascenseur ; redemandez le montant du loyer'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('« Huit cent cinquante euros dont soixante euros de charges » = 850 € total (790 + 60), plus 4th floor walk-up (« quatrième étage sans ascenseur »).', 'Repérez « huit cent cinquante euros dont soixante de charges » et « quatrième étage sans ascenseur ».'),
        },
      ),
      mc(
        P.form,
        [
          b('J’aimerais savoir si le propriétaire accepte les animaux et quel est le montant du dépôt de garantie.', 'J’aimerais savoir si le propriétaire accepte les animaux et quel est le montant du dépôt de garantie.'),
          b('J’aimerais savoir accepte-t-il les animaux et quelle est le dépôt de garantie ?', 'J’aimerais savoir accepte-t-il les animaux et quelle est le dépôt de garantie ?'),
          b('Est-ce que tu acceptes les animaux et c’est combien la caution ?', 'Est-ce que tu acceptes les animaux et c’est combien la caution ?'),
          b('Pourriez-vous me dire si acceptez-vous les chats dans ce logement ?', 'Pourriez-vous me dire si acceptez-vous les chats dans ce logement ?'),
        ],
        {
          timer: 30,
          explain: b('Indirect « si + subject + verb » (no inversion!) and masculine « quel est le montant du dépôt ».', 'Ordre normal après « si », genre masculin « quel est le montant » et vouvoiement soutenu.'),
        },
      ),
      gap(
        P.completeText,
        'Pourriez-vous me ___ si le logement est meublé ? L’immeuble ___ -il d’une cave ? Très bien, c’est ___ ! Merci pour votre ___ , bonne journée !',
        [['dire'], ['dispose'], ['noté'], ['aide']],
        {
          choices: [
            ['dire', 'parler', 'visiter'],
            ['dispose', 'disposent', 'avoir'],
            ['noté', 'cher', 'garant'],
            ['aide', 'caution', 'étage'],
          ],
          explain: b('Indirect « Pourriez-vous me dire si… », singular inversion « L’immeuble dispose-t-il… », reaction « c’est noté ! », closing « votre aide ».', 'Formules exactes : Pourriez-vous me dire si, L’immeuble dispose-t-il, c’est noté, merci pour votre aide.'),
        },
      ),
      ord(
        P.order,
        'À partir de quand puis-je visiter cet appartement à Bordeaux ?',
        {
          tr: b('From when onward can I visit this apartment in Bordeaux?', 'À partir de quand puis-je visiter cet appartement à Bordeaux ?'),
          extra: ['est-ce'],
          explain: b('Question phrase « À partir de quand » + formal inversion « puis-je » + infinitive « visiter cet appartement à Bordeaux ? ».', 'Formule soignée avec « À partir de quand » + inversion « puis-je ».'),
        },
      ),
      conj(
        'pouvoir',
        b('Conditional polite (essential for A2/B1 requests: Pourriez-vous… ? / Pourrais-je… ?)', 'Conditionnel de politesse (Pourriez-vous… ? / Pourrais-je… ?)'),
        [
          ['je', 'pourrais'],
          ['tu', 'pourrais'],
          ['il / elle', 'pourrait'],
          ['nous', 'pourrions'],
          ['vous', 'pourriez'],
          ['ils / elles', 'pourraient'],
        ],
        {
          given: [0, 3],
          explain: b('Double r! Always use « pourriez-vous » and « pourrais-je » to make direct requests sound polite on the TEF.', 'Attention aux deux r : « pourrais-je » et « pourriez-vous » adoucissent toutes vos questions au TEF.'),
        },
      ),
      dict(
        'J’aimerais savoir si le chauffage individuel est compris dans les charges mensuelles.',
        {
          voice: 'm',
          hint: b('Watch agreement on « compris » (masculine singular with chauffage) and « charges mensuelles » (feminine plural).', 'Accord de « compris » avec « chauffage » et de « mensuelles » avec « charges ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-A Audio Phone Call: Bordeaux 2-Room Apartment', 'Appel noté TEF EO-A : Deux-pièces à Bordeaux Chartrons'),
        b('Complete the full audio-only simulated TEF phone inquiry with Madame Delacroix covering finances, flat specs, documents, and viewing.', 'Menez l’appel téléphonique audio complet avec Madame Delacroix : budget, caractéristiques, dossier et visite.'),
        [['Vous', 'm'], ['Madame Delacroix', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet du deux-pièces dans le quartier Chartrons. Auriez-vous cinq minutes pour quelques questions ?', 'Bonjour ! Est-ce que le logement est bien proche du tramway et disponible en novembre ?', 'Salut Madame, c’est combien le loyer de ton deux-pièces ?'], explain: b('Open formally with greeting, vous, ad context, and availability check without repeating ad facts.', 'Accueil formel au vouvoiement, confirmation de l’annonce et demande de disponibilité.') }],
          [1, 'Allô, bonjour Monsieur ! Oui, bien sûr, je vous écoute avec plaisir. Que souhaitez-vous savoir en priorité ?', 'Hello Sir! Yes, of course, I am listening gladly. What would you like to know first?'],
          [0, { options: ['Merci beaucoup. Pourriez-vous d’abord m’indiquer le montant du loyer, et les charges sont-elles comprises ?', 'Est-ce que la cuisine est équipée ? Et est-ce que c’est dans les Chartrons ?', 'Je veux savoir le prix tout de suite, s’il vous plaît.'], explain: b('Polite indirect + inversion combo covering missing rent and utilities.', 'Combinaison polie sur le loyer et l’inclusion des charges.') }],
          [1, 'Le loyer est de huit cent cinquante euros charges comprises, ce qui couvre l’eau froide et l’entretien. Le chauffage est individuel au gaz.', 'Rent is eight hundred fifty euros utilities included, covering cold water and maintenance. Heating is individual gas.'],
          [0, { options: ['Très bien, c’est très clair. À ce propos, l’appartement est-il meublé, et à quel étage se situe-t-il ?', 'D’accord, huit cent cinquante euros. Et les charges couvrent l’eau froide ?', 'Est-ce que vous avez un grand salon avec parquet ?'], explain: b('Reacts warmly, transitions with « À ce propos », and asks missing furnished status + floor.', 'Réagit poliment, relance avec « À ce propos » et vérifie meublé et étage.') }],
          [1, 'Il est non meublé, situé au deuxième étage sans ascenseur, côté cour. Le dépôt de garantie est d’un mois hors charges.', 'It is unfurnished, located on the second floor without an elevator, courtyard-facing. The security deposit is one month excluding utilities.'],
          [0, { options: ['D’accord, je note tout cela ! Quelles pièces faut-il préparer pour le dossier, et quand pourrais-je visiter ?', 'C’est trop haut sans ascenseur, au revoir !', 'Quel est le montant du dépôt de garantie déjà ?'], explain: b('Acknowledges smoothly and asks two practical closing-stage questions: tenant file + viewing slot.', 'Accuse réception puis enchaîne logiquement sur les pièces du dossier et le créneau de visite.') }],
          [1, 'Une pièce d’identité et vos trois derniers bulletins de salaire suffisent. Je propose des visites ce jeudi à dix-huit heures.', 'An ID and your last three payslips are enough. I am holding viewings this Thursday at six p.m.'],
          [0, { options: ['Parfait, jeudi dix-huit heures me convient très bien ! Merci beaucoup pour votre aide, bonne journée Madame !', 'Okay, salut !', 'Pourquoi jeudi à dix-huit heures ?'], explain: b('Confirms the viewing enthusiastically and closes with warm thanks.', 'Confirme le rendez-vous de visite et conclut avec des remerciements chaleureux.') }],
        ],
        true,
      ),
      say(
        'Parfait, jeudi dix-huit heures me convient très bien ! Merci beaucoup pour votre temps, bonne journée Madame !',
        b('Perfect, Thursday at six p.m. suits me very well! Thank you very much for your time, have a nice day Madam!', 'Parfait, jeudi dix-huit heures me convient très bien ! Merci beaucoup pour votre temps, bonne journée Madame !'),
        { tip: b('Keep a crisp, friendly delivery from « Parfait » through « bonne journée Madame ! ».', 'Concluez d’une voix posée, claire et chaleureuse.') },
      ),
    ],
    [
      b('Deliver ~10 distinct housing questions across 3 mental blocks in 5 minutes without repeating « est-ce que ».', 'Posez environ 10 questions variées réparties en 3 blocs en 5 minutes sans répéter « est-ce que ».'),
      b('Master the conditional polite verb « pouvoir » (pourrais-je / pourriez-vous) and noun inversions.', 'Maîtrisez le conditionnel poli (pourrais-je / pourriez-vous) et l’inversion du sujet.'),
      b('React naturally to every landlord answer and close with clear viewing confirmation or polite reflection time.', 'Réagissez avec naturel à chaque réponse puis confirmez la visite ou demandez un délai de réflexion poli.'),
    ],
    [
      ['un deux-pièces', b('a one-bedroom apartment (T2)', 'logement avec un séjour et une chambre')],
      ['meublé / non meublé', b('furnished / unfurnished', 'équipé de meubles ou loué vide')],
      ['convenir à quelqu’un', b('to suit someone (schedule/price)', 'être adapté à son emploi du temps ou budget')],
      ['le bulletin de salaire', b('payslip / pay stub', 'document mensuel prouvant ses revenus')],
      ['pourriez-vous… ?', b('could you… ? (polite conditional)', 'tournure polie de demande au vouvoiement')],
    ],
  ),
];

export default lessons;
