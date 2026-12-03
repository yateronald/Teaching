import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master TEF Canada 2026’s dual-score report (0-699 vs Équivalence ancien score) and secure NCLC 7 (B2) across all four papers to unlock Express Entry’s +50 French CRS bonus. Train exact B2 reading/listening inference (CE 207+, CO 249+), 3-argument Section B reader letters with refutation (EE 310+), and deep Section A/B oral fluency (EO 310+).',
    'Maîtrisez le double barème du TEF Canada 2026 (0-699 vs Équivalence ancien score) et sécurisez le palier NCLC 7 (B2) dans les quatre épreuves pour débloquer les 50 points supplémentaires d’Entrée express. Travaillez l’inférence B2 (CE 207+, CO 249+), la lettre à 3 arguments et réfutation (EE 310+) et l’aisance orale (EO 310+).',
  ),
  outcomes: [
    b('Enter Équivalence ancien score correctly into Express Entry and audit exact NCLC 7 thresholds (CE 207, CO 249, EE 310, EO 310)', 'Saisir exactement l’Équivalence ancien score dans Entrée express et vérifier les seuils NCLC 7 (CE 207, CO 249, EE 310, EO 310)'),
    b('Clear B2 Reading (CE 434-461/699) and single-play Listening (CO 434-461/699) via tone, irony, and distractor filtering', 'Valider le B2 en CE et CO (434-461/699) grâce au repérage du ton, de l’implicite et des distracteurs'),
    b('Hit 310-348/450 (456-493/699) in EO using indirect conditional questions (Sec A) and concessive persuasion (Sec B)', 'Atteindre 310-348/450 (456-493/699) en EO avec questions conditionnelles (Sec A) et persuasion nuancée (Sec B)'),
    b('Reach 310-348/450 (428-471/699) in EE Section B via 3 distinct arguments, explicit refutation, and B2 subjunctive accuracy', 'Décrocher 310-348/450 (428-471/699) en EE Section B avec 3 arguments, réfutation claire et subjonctif juste'),
  ],
};

const DOC_ATTESTATION_SAMPLE: Doc = {
  look: 'receipt',
  title: b('Extrait d’attestation TEF Canada (modèle double barème)', 'Extrait d’attestation TEF Canada (modèle double barème)'),
  text: 'COMPRÉHENSION ÉCRITE | 448 / 699  (Ancien score : 215 / 300) - NCLC 7\nCOMPRÉHENSION ORALE | 455 / 699  (Ancien score : 262 / 360) - NCLC 7\nEXPRESSION ÉCRITE | 442 / 699  (Ancien score : 325 / 450) - NCLC 7\nEXPRESSION ORALE | 449 / 699  (Ancien score : 306 / 450) - NCLC 6\nNote IRCC : Saisir la colonne « Équivalence ancien score » dans Entrée express.',
};

const DOC_PRESS_TRANSIT_CAN: Doc = {
  look: 'article',
  title: b('Chronique canadienne - Gratuité des transports ou tarifs ciblés ?', 'Chronique canadienne - Gratuité des transports ou tarifs ciblés ?'),
  text: 'Alors que plusieurs élus réclament la gratuité universelle du transport collectif pour désengorger les grandes artères, la dernière analyse budgétaire publiée à Montréal incite à la prudence. Certes, supprimer les billets séduit sur le plan social ; toutefois, faute d’augmenter parallèlement la fréquence des autobus en banlieue, la mesure risque surtout de subventionner des trajets déjà courts au détriment de l’extension du réseau. Les auteurs privilégient donc une tarification modulée selon le revenu.',
};

const DOC_COWORKING_OTTAWA: Doc = {
  look: 'ad',
  title: b('Offre - Carrefour Pro Bilingue Ottawa', 'Offre - Carrefour Pro Bilingue Ottawa'),
  text: 'CARREFOUR PRO BILINGUE OTTAWA\nEspaces de travail collaboratif, salles d’entrevue et mentorat de carrière en français\nFormule flexible pour travailleurs autonomes et télétravailleurs\nAccès à deux minutes du train léger - Semaine d’essai offerte sur rendez-vous téléphonique.',
};

const DOC_PRESS_FOUR_DAY_SCHOOL: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Semaine scolaire de quatre jours', 'Courrier des lecteurs - Semaine scolaire de quatre jours'),
  text: 'Pour réduire les coûts d’exploitation et attirer de nouveaux enseignants, plusieurs commissions scolaires canadiennes étudient l’adoption d’une semaine de quatre jours dans les écoles publiques.\nÊtes-vous favorable à une telle réforme ? Écrivez au rédacteur du journal pour défendre votre position de façon structurée (minimum 200 mots).',
};

const DOC_IRCC_SCORE_AUDIT: Doc = {
  look: 'notice',
  title: b('Audit Entrée express - Relevé du candidat Karim B.', 'Audit Entrée express - Relevé du candidat Karim B.'),
  text: 'RÉSULTATS OFFICIELS TEF CANADA\nCompréhension écrite : 445 / 699  |  Équivalence ancien score : 212 / 300\nCompréhension orale : 430 / 699  |  Équivalence ancien score : 247 / 360\nExpression écrite : 465 / 699  |  Équivalence ancien score : 340 / 450\nExpression orale : 470 / 699  |  Équivalence ancien score : 330 / 450',
};

const C = 'tef26-tr-05';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-05-l1-dual-score-ircc-nclc7', 'tef26-tr-05-l1-double-bareme-ircc-et-nclc-7'],
    b('Decoding the Dual Score Sheet & NCLC 7 Thresholds', 'Décoder le double barème et les seuils NCLC 7'),
    b('Learn which score column IRCC Express Entry accepts, memorize all four NCLC 7 cutoffs, and diagnose single-skill bottlenecks instantly.', 'Savoir quelle colonne saisir dans Entrée express, retenir les quatre seuils exacts du NCLC 7 et repérer tout score bloquant.'),
    [
      b('Enter Équivalence ancien score (NOT 0-699) correctly in IRCC Express Entry profiles', 'Saisir l’Équivalence ancien score (et jamais le score sur 699) dans Entrée express'),
      b('Memorize the exact NCLC 7 bands across CE, CO, EE, and EO in both score scales', 'Connaître les fourchettes exactes du NCLC 7 dans les quatre épreuves sur les deux barèmes'),
      b('Identify how a single score 1-4 points below cutoff costs the +50 bilingual CRS bonus', 'Comprendre pourquoi une seule note juste sous le seuil fait perdre les 50 points bilingues'),
    ],
    12,
    [
      exam(
        b('IRCC Dual-Score Rule & Exact NCLC 7 Cutoffs (2026)', 'Règle du double barème IRCC et seuils exacts du NCLC 7 (2026)'),
        b(
          'Your official TEF Canada report displays **two columns**: the modernized **0-699 scale** and **Équivalence ancien score**. **CRITICAL IRCC RULE**: In **Express Entry** (*Entrée express*), you MUST enter **Équivalence ancien score** (CE `/300`, CO `/360`, EE `/450`, EO `/450`), NEVER the `0-699` score! To unlock the **+50 bilingual CRS bonus** and French-category draws, **ALL four skills must reach NCLC 7** (`CE 207+`, `CO 249+`, `EE 310+`, `EO 310+`).',
          'Votre attestation TEF Canada affiche **deux colonnes** : le nouveau barème **0-699** et l’**Équivalence ancien score**. **RÈGLE CAPITALE IRCC** : dans **Entrée express**, saisissez obligatoirement l’**Équivalence ancien score** (CE `/300`, CO `/360`, EE `/450`, EO `/450`) et JAMAIS le score sur 699 ! Pour débloquer le **bonus bilingue de 50 points** et les rondes francophones, **les quatre compétences doivent atteindre NCLC 7** (`CE 207+`, `CO 249+`, `EE 310+`, `EO 310+`).',
        ),
      ),
      card(
        b('Official NCLC 7 Conversion Reference Table', 'Tableau de référence officiel des seuils NCLC 7'),
        b(
          'Know both score bands cold so you can read your test certificate in seconds:',
          'Retenez les deux colonnes pour évaluer instantanément votre attestation officielle :',
        ),
        {
          table: {
            head: [b('TEF Paper', 'Épreuve'), b('Ancien Score (Enter in IRCC!)', 'Ancien score (à saisir IRCC)'), b('New 0-699 Equivalent', 'Équivalent 0-699')],
            rows: [
              ['CE (40 Q / 60 min)', '207 - 232 / 300', '434 - 461 / 699'],
              ['CO (40 Q / 40 min)', '249 - 279 / 360', '434 - 461 / 699'],
              ['EE (60 min: Sec A + B)', '310 - 348 / 450', '428 - 471 / 699'],
              ['EO (15 min: Sec A + B)', '310 - 348 / 450', '456 - 493 / 699'],
            ],
          },
        },
      ),
      trap(
        b('Two Costly Dual-Score Mistakes in Express Entry', 'Deux erreurs coûteuses sur le relevé dans Entrée express'),
        b(
          '1. **Typing 448 (from 0-699) into an IRCC CE box capped at 300**: Always read the **Équivalence ancien score** column (`215/300`, `262/360`, `325/450`, `310/450`)!\n2. **Assuming 449/699 means NCLC 7 everywhere**: Look at **EO**: `449/699` equals `306/450`, because NCLC 7 in EO starts at **456/699** (`310/450`)! Each paper has its own 0-699 floor.',
          '1. **Saisir 448 (/699) dans la case IRCC plafonnée à 300** : entrez uniquement l’**Équivalence ancien score** (`215/300`, `262/360`, `325/450`, `310/450`) !\n2. **Croire que 449/699 vaut NCLC 7 partout** : en **EO**, le NCLC 7 ne commence qu’à **456/699** (`310/450`) ! Chaque épreuve a son propre plancher sur 699.',
        ),
      ),
      doc(
        DOC_ATTESTATION_SAMPLE,
        b('Inspect this sample score sheet. Which numbers belong in IRCC Express Entry, and why is the +50 bonus NOT unlocked yet?', 'Examinez cet extrait d’attestation. Quels scores faut-il saisir dans Entrée express et qu’est-ce qui bloque encore le bonus de 50 points ?'),
        [
          b('Enter 215, 262, 325, 306 (Ancien score); EO at 306/450 (449/699) is NCLC 6, 4 points shy of 310', 'Saisir 215, 262, 325, 306 (ancien score) ; l’EO à 306/450 (449/699) reste NCLC 6 à 4 points du seuil 310'),
          b('Enter 448, 455, 442, 449 (0-699 scale); all four papers already exceed NCLC 7', 'Saisir 448, 455, 442, 449 (barème 0-699) ; les quatre notes dépassent déjà NCLC 7'),
          b('Enter 215, 262, 325, 306; EE at 325/450 is NCLC 6 and needs 349', 'Saisir 215, 262, 325, 306 ; l’EE à 325/450 est NCLC 6 et doit atteindre 349'),
          b('Only enter CE (448) and CO (455) because writing and speaking do not enter Express Entry', 'Saisir uniquement CE (448) et CO (455) car EE et EO ne comptent pas dans Entrée express'),
        ],
        {
          timer: 40,
          explain: b('Always enter Ancien score (215, 262, 325, 306). Here CE (207+), CO (249+), and EE (310+) hit NCLC 7, while EO at 306/450 (449/699) misses 310/450 (456/699) by 4 points!', 'Saisissez toujours l’ancien score (215, 262, 325, 306). CE, CO et EE atteignent NCLC 7, mais l’EO à 306/450 (449/699) échoue à 4 points du seuil 310 !'),
        },
      ),
      hear(
        'Attention lors de la création de votre profil Entrée express : votre relevé TEF Canada comporte deux colonnes de notes. Ne saisissez surtout pas vos résultats sur six cent quatre-vingt-dix-neuf, mais bien l’équivalence ancien score sur trois cents, trois cent soixante et quatre cent cinquante.',
        b('What exact instruction does the Canadian immigration advisor give in this voice note?', 'Quelle consigne précise la conseillère en immigration donne-t-elle dans ce message vocal ?'),
        [
          b('Do not enter the 0-699 scores; enter the Équivalence ancien score (/300, /360, /450) in Express Entry', 'Ne jamais saisir les scores sur 699, mais bien l’équivalence ancien score (/300, /360, /450) dans Entrée express'),
          b('Convert the /450 writing score into a percentage out of 100 before uploading', 'Convertir la note d’écriture sur 450 en pourcentage sur 100 avant le dépôt'),
          b('Type the highest score twice if the 0-699 column is higher than 450', 'Saisir deux fois le meilleur résultat si la note sur 699 dépasse 450'),
          b('Wait for IRCC to calculate NCLC levels from your 0-699 Listening score only', 'Attendre qu’IRCC calcule le niveau NCLC uniquement à partir de la CO sur 699'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Listen closely: « Ne saisissez surtout pas vos résultats sur 699, mais bien l’équivalence ancien score… ».', 'Message clair : toujours saisir l’équivalence ancien score (/300, /360, /450), jamais la colonne 0-699.'),
        },
      ),
      mc(
        P.best,
        [
          b('CE 207/300 (434/699), CO 249/360 (434/699), EE 310/450 (428/699), EO 310/450 (456/699).', 'CE 207/300 (434/699), CO 249/360 (434/699), EE 310/450 (428/699), EO 310/450 (456/699).'),
          b('CE 200/300 (400/699), CO 240/360 (400/699), EE 300/450 (400/699), EO 300/450 (400/699).', 'CE 200/300 (400/699), CO 240/360 (400/699), EE 300/450 (400/699), EO 300/450 (400/699).'),
          b('CE 232/300 (461/699), CO 249/360 (461/699), EE 310/450 (456/699), EO 310/450 (428/699).', 'CE 232/300 (461/699), CO 249/360 (461/699), EE 310/450 (456/699), EO 310/450 (428/699).'),
          b('CE 207/300 (428/699), CO 279/360 (456/699), EE 348/450 (461/699), EO 348/450 (434/699).', 'CE 207/300 (428/699), CO 279/360 (456/699), EE 348/450 (461/699), EO 348/450 (434/699).'),
        ],
        {
          fr: 'Quelle ligne indique les quatre seuils minimums exacts du NCLC 7 dans les deux barèmes ?',
          explain: b('Notice why EO has the highest 0-699 floor (456/699) while EE starts at 428/699: memorize each paper’s exact minimum!', 'Vérifiez chaque plancher : CE 207 (434), CO 249 (434), EE 310 (428) et EO 310 (456).'),
        },
      ),
      pairs(
        P.match,
        [
          ['CE NCLC 7 cutoff', b('207 - 232 / 300 (434 - 461 / 699)', 'Compréhension écrite NCLC 7')],
          ['CO NCLC 7 cutoff', b('249 - 279 / 360 (434 - 461 / 699)', 'Compréhension orale NCLC 7')],
          ['EE NCLC 7 cutoff', b('310 - 348 / 450 (428 - 471 / 699)', 'Expression écrite NCLC 7')],
          ['EO NCLC 7 cutoff', b('310 - 348 / 450 (456 - 493 / 699)', 'Expression orale NCLC 7')],
          ['+50 CRS Bilingual Bonus', b('Requires NCLC 7+ in all 4 skills simultaneously', 'Exige NCLC 7 ou plus dans les 4 épreuves')],
        ],
      ),
      gap(
        P.completeText,
        'Dans Entrée express, il faut saisir l’___ ancien score. Pour obtenir le bonus de 50 points, il faut au minimum ___ en CE, 249 en CO et ___ en EE et EO.',
        [['équivalence'], ['207'], ['310']],
        {
          choices: [
            ['équivalence', 'attestation', 'moyenne'],
            ['207', '200', '249'],
            ['310', '279', '428'],
          ],
          explain: b('« l’équivalence ancien score », CE min `207`, CO min `249`, EE/EO min `310`.', 'Saisir l’équivalence ancien score : seuils minimums CE 207, CO 249, EE/EO 310.'),
        },
      ),
      ord(
        P.order,
        'Chaque épreuve doit atteindre le niveau NCLC 7 pour débloquer le bonus.',
        {
          tr: b('Each paper must reach level NCLC 7 to unlock the bonus.', 'Chaque épreuve doit atteindre le niveau NCLC 7 pour débloquer le bonus.'),
          extra: ['jamais'],
          explain: b('Subject (Chaque épreuve) + modal (doit atteindre) + object + purpose clause (pour débloquer le bonus).', 'Sujet singulier + verbe modal + objectif + but.'),
        },
      ),
      sort(
        b('Sort each TEF Canada result into NCLC 7+ Achieved or Below NCLC 7 (Bottleneck).', 'Classez chaque note TEF Canada : NCLC 7+ atteint ou Sous le seuil NCLC 7 (bloquant).'),
        [b('NCLC 7+ Achieved', 'NCLC 7+ atteint'), b('Below NCLC 7 (Bottleneck)', 'Sous NCLC 7 (bloquant)')],
        [
          ['CE : 215 / 300 (448 / 699)', 0],
          ['CO : 248 / 360 (432 / 699)', 1],
          ['EE : 440 / 699 (318 / 450)', 0],
          ['EO : 450 / 699 (307 / 450)', 1],
          ['CO : 270 / 360 (458 / 699)', 0],
          ['CE : 206 / 300 (433 / 699)', 1],
        ],
      ),
      say(
        'Pour sécuriser les cinquante points dans Entrée express, je dois viser au moins deux cent sept en lecture et trois cent dix à l’oral.',
        b('To secure the fifty points in Express Entry, I must target at least 207 in reading and 310 in speaking.', 'Pour sécuriser les cinquante points dans Entrée express, je dois viser au moins deux cent sept en lecture et trois cent dix à l’oral.'),
        { tip: b('Articulate the French numbers « deux cent sept » and « trois cent dix » cleanly without rushing.', 'Détachez bien les nombres « deux cent sept » et « trois cent dix ». ') },
      ),
    ],
    [
      b('Always enter Équivalence ancien score (/300, /360, /450, /450) in IRCC Express Entry, never the 0-699 score.', 'Entrez toujours l’Équivalence ancien score dans Entrée express, jamais la colonne 0-699.'),
      b('Memorize the NCLC 7 minimums: CE 207 (434), CO 249 (434), EE 310 (428), and EO 310 (456).', 'Retenez les quatre planchers NCLC 7 : CE 207 (434), CO 249 (434), EE 310 (428) et EO 310 (456).'),
      b('Even one score 1-4 points below cutoff blocks the +50 French CRS bonus: balance your preparation across all 4 skills.', 'Une seule note à quelques points sous le seuil bloque le bonus de 50 points : équilibrez les 4 compétences.'),
    ],
    [
      ['l’équivalence ancien score', b('legacy-scale equivalent score required by IRCC', 'colonne de note historique exigée dans le portail Entrée express')],
      ['le seuil plancher', b('minimum cutoff / threshold', 'score exact à partir duquel un palier est validé')],
      ['débloquer un bonus', b('to unlock bonus points', 'obtenir des points supplémentaires en remplissant toutes les conditions')],
      ['une ronde d’invitation', b('Express Entry draw / invitation round', 'tirage périodique des candidats sélectionnés par IRCC')],
      ['plafonné à', b('capped at / limited to', 'qui ne peut pas dépasser un chiffre maximum')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-05-l2-ce-co-precision-b2-et-triage', 'tef26-tr-05-l2-ce-co-precision-b2-et-triage'],
    b('B2 CE (207+) & CO (249+) Precision Triage', 'Précision B2 en CE (207+) et CO (249+)'),
    b('Pass the B2 reading and listening cutoffs reliably: diagnose editorial nuance, hidden speaker reservations, and extreme-word distractors.', 'Dépasser les planchers B2 en CE (207+) et CO (249+) : repérer nuance éditoriale, réserves implicites et distracteurs extrêmes.'),
    [
      b('Follow a 14m / 24m / 18m / 4m CE pacing grid across all 40 questions with zero blanks', 'Appliquer un rythme exact (14 / 24 / 18 / 4 min) sur les 40 questions de CE sans case vide'),
      b('Identify subtle B2 author stance (réservé, nuancé, critique) in press editorials and single-play audio', 'Identifier la posture exacte (réservé, nuancé, critique) en éditorial et écoute unique'),
      b('Conjugate savoir in the present conditional for measured B2 deductions and hedges', 'Conjuguer savoir au conditionnel présent pour nuancer hypothèses et jugements B2'),
    ],
    12,
    [
      tip(
        b('The 60-Min CE (207+) & 40-Min CO (249+) B2 Game Plan', 'Plan de match B2 : CE en 60 min (207+) et CO en 40 min (249+)'),
        b(
          'Reaching **CE 207+/300** (`434+/699`) and **CO 249+/360** (`434+/699`) depends on handling **Q21-40** smoothly:\n• **CE (60 min, free nav)**: Q1-15 in **14 min** (notices/emails) -> Q16-30 in **24 min** (press inference/gap-fills) -> Q31-40 in **18 min** (dense opinion texts) -> **4 min** final zero-blank audit.\n• **CO (40 min, tunnel)**: Q1-20 bank easy points -> Q21-40 stay calm on long radio interviews; catch **tone shifts** (*à ceci près que*, *loin de convaincre*, *il déplore*) because **you cannot replay or go back**!',
          'Atteindre **CE 207+/300** et **CO 249+/360** se joue surtout sur les questions **21 à 40** :\n• **CE (60 min, navigation libre)** : Q1-15 en **14 min**, Q16-30 en **24 min**, Q31-40 en **18 min**, puis **4 min** de relecture et vérification zéro case vide.\n• **CO (40 min, tunnel)** : sécurisez Q1-20 puis restez calme sur les interviews longues ; repérez les **bémols** (*à ceci près que*, *loin de convaincre*, *il déplore*) sans jamais décrocher !',
        ),
      ),
      flash(
        b('B2 editorial & listening inference markers', 'Marqueurs B2 d’attitude et d’inférence'),
        [
          ['nuancer un constat', b('to qualify / add nuance to a finding', 'montrer les aspects positifs et les limites d’un fait')],
          ['à mots couverts', b('in veiled / indirect terms', 'de façon implicite, sans attaquer directement')],
          ['loin de convaincre', b('far from convincing', 'qui échoue à persuader le public ou l’auteur')],
          ['il déplore', b('he/she regrets / criticizes', 'exprime une critique ou une déception nette')],
          ['au détriment de', b('at the expense of / to the detriment of', 'en pénalisant ou en sacrifiant un autre élément')],
          ['contre toute attente', b('against all expectations', 'de manière surprenante par rapport aux prévisions')],
        ],
      ),
      doc(
        DOC_PRESS_TRANSIT_CAN,
        b('What is the main reservation expressed in the Montréal budget analysis regarding free universal transit?', 'Quelle réserve centrale l’analyse budgétaire montréalaise exprime-t-elle sur la gratuité universelle ?'),
        [
          b('Without expanding suburban bus frequency, free fares would mostly subsidize short trips at the expense of network growth, so income-based pricing is preferable', 'Sans hausse de fréquence en banlieue, la gratuité subventionnerait surtout des trajets courts au détriment du réseau ; une tarification selon le revenu est préférable'),
          b('Free transit should be launched immediately everywhere because suburbs already have excessive bus service', 'La gratuité doit être lancée partout car la banlieue a déjà trop d’autobus'),
          b('Montréal analysts want to raise ticket prices for low-income commuters to fund highways', 'Les analystes veulent augmenter les tarifs des ménages modestes pour financer les autoroutes'),
          b('Removing tickets had zero social appeal in the budget report', 'La suppression des billets n’a aucun attrait social selon l’article'),
        ],
        {
          timer: 45,
          explain: b('Look at the classic B2 structure: « Certes, supprimer les billets séduit… toutefois, faute d’augmenter… au détriment de l’extension du réseau… tarification modulée selon le revenu ».', 'Réserve exacte : sans desserte accrue en banlieue, la gratuité nuit à l’extension du réseau ; les auteurs préfèrent un tarif modulé selon le revenu.'),
        },
      ),
      hear(
        'Dans notre secteur technologique à Ottawa, le recours à des logiciels de tri automatique des CV fait gagner un temps précieux aux recruteurs lors des premières sélections. À ceci près que ces algorithmes tendent parfois à écarter des profils bilingues atypiques faute de mots clés exacts.',
        b('What limitation of automated CV screening software does the speaker point out?', 'Quelle limite des logiciels de tri de CV la personne souligne-t-elle ?'),
        [
          b('They can mistakenly screen out strong, non-standard bilingual profiles that lack exact keywords', 'Ils risquent d’écarter des profils bilingues atypiques qui n’utilisent pas les mots clés exacts'),
          b('They double the time recruiters spend reading early applications', 'Ils doublent le temps passé par les recruteurs sur les premiers tris'),
          b('They always favor bilingual applicants from Ottawa over local engineers', 'Ils avantagent systématiquement tous les candidats bilingues d’Ottawa'),
          b('Tech companies have already banned all digital job applications', 'Les entreprises technologiques ont déjà interdit les candidatures numériques'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Catch the crucial B2 pivot « À ceci près que… écarter des profils bilingues atypiques faute de mots clés exacts ».', 'Après le constat positif, repérez la faille introduite par « À ceci près que » : rejet des profils atypiques.'),
        },
      ),
      hear(
        'La mairie assure que le nouveau zonage doublera l’offre de logements abordables d’ici cinq ans. Loin de convaincre les associations de locataires, cette annonce suscite plutôt du scepticisme, car aucun plafond contraignant de loyer n’accompagne pour l’instant les permis accordés aux promoteurs.',
        b('How do tenant associations react to the city’s zoning announcement?', 'Comment les associations de locataires réagissent-elles à l’annonce de la mairie ?'),
        [
          b('With skepticism, because developer permits currently lack binding rent caps', 'Avec scepticisme, car les permis accordés aux promoteurs ne fixent aucun plafond de loyer contraignant'),
          b('With enthusiastic support because rents are already capped by law for ten years', 'Avec enthousiasme parce que les loyers sont déjà plafonnés pour dix ans'),
          b('By demanding that all residential construction stop for five years', 'En réclamant l’arrêt total de toute construction pendant cinq ans'),
          b('By thanking developers for reducing housing density downtown', 'En remerciant les promoteurs de réduire la densité au centre-ville'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Notice « Loin de convaincre… suscite plutôt du scepticisme » + causal « car aucun plafond contraignant de loyer… ».', '« Loin de convaincre » indique immédiatement le scepticisme, justifié par l’absence de plafond de loyer.'),
        },
      ),
      mc(
        P.best,
        [
          b('Nuanced and cautious: he acknowledges social appeal while warning of budget and network trade-offs.', 'Nuancé et prudent : il reconnaît l’attrait social tout en alertant sur les effets budgétaires et géographiques.'),
          b('Categorically hostile: he rejects any form of public transit investment in Canadian cities.', 'Catégoriquement hostile : il rejette tout investissement dans le transport en commun.'),
          b('Unconditionally enthusiastic: he wants every city to make transit free tomorrow morning.', 'Inconditionnellement enthousiaste : il réclame la gratuité totale dès demain matin.'),
          b('Totally indifferent: he refuses to propose any pricing alternative.', 'Totalement indifférent : il ne formule aucune recommandation tarifaire.'),
        ],
        {
          fr: 'Dans le texte « Gratuité des transports ou tarifs ciblés ? », quel adjectif résume le mieux la posture de la chronique ?',
          explain: b('B2 press questions love tone/attitude MCQs: avoid extreme distractors (« catégoriquement », « inconditionnellement ») and pick the balanced, evidence-backed tone (« nuancé et prudent »).', 'En B2, méfiez-vous des adjectifs absolus (catégoriquement, totalement) et choisissez la nuance étayée par le texte.'),
        },
      ),
      conj(
        'savoir',
        b('Present conditional (B2 polite deduction & formal ne saurait)', 'Conditionnel présent (nuance B2 et tournure « ne saurait »)'),
        [
          ['je', 'saurais'],
          ['tu', 'saurais'],
          ['il / elle', 'saurait'],
          ['nous', 'saurions'],
          ['vous', 'sauriez'],
          ['ils / elles', 'sauraient'],
        ],
        {
          given: [0, 4],
          explain: b('Conditional stem saur- + -ais/-ait/-ions/-iez/-aient; in formal B2 prose, « ne saurait » means « cannot possibly ».', 'Radical saur- du conditionnel ; à la forme négative soutenue, « ne saurait » signifie « ne peut en aucun cas ».'),
        },
      ),
      gap(
        P.completeText,
        '___ le logiciel accélère le tri initial, il ne ___ remplacer le jugement humain, ___ il risque d’écarter des candidats bilingues précieux.',
        [['Bien que'], ['saurait'], ['faute de quoi']],
        {
          choices: [
            ['Bien que', 'Parce que', 'Pendant que'],
            ['saurait', 'savait', 'savoir'],
            ['faute de quoi', 'grâce à quoi', 'malgré quoi'],
          ],
          explain: b('Concessive « Bien que » + formal « ne saurait remplacer » + consequence « faute de quoi » (otherwise / failing which).', 'Concession « Bien que », impossibilité formelle « ne saurait » et conséquence « faute de quoi ».'),
        },
      ),
      dict(
        'À ceci près que les algorithmes écartent parfois des profils bilingues atypiques.',
        {
          voice: 'm2',
          hint: b('Watch grave accent on À, silent -s in près, and plural -s on « des profils bilingues atypiques ».', 'Attention à À, à « près », au pluriel « des profils bilingues atypiques ».'),
        },
      ),
      ord(
        P.order,
        'Loin de convaincre les locataires, cette annonce suscite du scepticisme.',
        {
          tr: b('Far from convincing tenants, this announcement sparks skepticism.', 'Loin de convaincre les locataires, cette annonce suscite du scepticisme.'),
          extra: ['jamais'],
          explain: b('Participial/infinitive opener (Loin de convaincre les locataires,) + subject + verb + object.', 'Amorce B2 (« Loin de + infinitif ») + sujet + verbe + complément.'),
        },
      ),
      sort(
        b('Sort each option into Reliable B2 CE/CO Inference or Extreme / False Distractor.', 'Classez chaque proposition : Inférence B2 fiable ou Distracteur extrême à rejeter.'),
        [b('Reliable B2 Inference', 'Inférence B2 fiable'), b('Extreme / False Distractor', 'Distracteur extrême à rejeter')],
        [
          ['L’auteur préfère une tarification ciblée plutôt que la gratuité générale.', 0],
          ['Le rapport interdit absolument toute amélioration des lignes d’autobus.', 1],
          ['Les algorithmes font gagner du temps mais demandent un contrôle humain.', 0],
          ['Aucun candidat bilingue ne trouve jamais d’emploi avec des logiciels de tri.', 1],
        ],
      ),
    ],
    [
      b('Follow the CE 14m / 24m / 18m / 4m pacing schedule so difficult Q31-40 inference items get unhurried focus.', 'Respectez le découpage CE (14 / 24 / 18 / 4 min) pour traiter sereinement les questions B2 finales (Q31-40).'),
      b('Reject distractors using extreme absolutes (jamais, absolument aucun, toujours) unless the recording explicitly states them.', 'Écartez les distracteurs aux mots absolus (jamais, absolument, toujours) sauf preuve explicite dans le texte ou l’audio.'),
      b('Watch B2 pivot markers (à ceci près que, loin de convaincre, au détriment de) on single-play Listening.', 'Repérez dès l’écoute unique les charnières critiques : à ceci près que, loin de convaincre, au détriment de.'),
    ],
    [
      ['une tarification modulée', b('income-tiered / sliding-scale pricing', 'prix ajusté selon les revenus ou la situation des usagers')],
      ['désengorger', b('to relieve traffic congestion', 'réduire les embouteillages sur les grands axes')],
      ['un zonage', b('urban zoning rules', 'règles municipales décidant ce qu’on peut construire par quartier')],
      ['un promoteur immobilier', b('a property developer', 'entreprise qui construit et vend des immeubles')],
      ['à ceci près que', b('except that / with the caveat that', 'avec toutefois cette réserve importante que')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-05-l3-eo-b2-310-scoring', 'tef26-tr-05-l3-eo-b2-atteindre-310-sur-450'],
    b('EO Section A & B (310+/450): Question Depth & Persuasion', 'EO Sec A et B (310+/450) : précision et persuasion B2'),
    b('Unlock EO 310-348/450 (456-493/699) before Canadian double raters: elevate Section A with indirect conditional questions and Section B with concessive persuasion.', 'Décrocher 310-348/450 (456-493/699) en EO devant le double jury : questions conditionnelles en Sec A et persuasion concessive en Sec B.'),
    [
      b('Upgrade Section A inquiries beyond basic info using indirect and conditional question structures', 'Élever les questions de Section A grâce aux tournures indirectes et conditionnelles'),
      b('Handle 3+ tough friend objections smoothly across 10 minutes of Section B without repeating arguments', 'Répondre avec fluidité à plusieurs objections tenaces en 10 min de Section B sans se répéter'),
      b('Use natural B2 oral discourse expressions (À tout prendre, Je reconnais volontiers que, C’est donnant-donnant)', 'Intégrer des tournures B2 naturelles (À tout prendre, Je reconnais volontiers que, C’est donnant-donnant)'),
    ],
    13,
    [
      card(
        b('Why EO NCLC 7 Starts at 456/699 (310/450)', 'Pourquoi le NCLC 7 en EO commence à 456/699 (310/450)'),
        b(
          'Notice from Lesson 1 that **EO has the steepest 0-699 floor for NCLC 7 (`456/699`, vs `428/699` in EE)**! Double raters listen for **range, natural flow, and adaptation**:\n• **Section A (5 min)**: Ask **10+ varied formal questions**, weaving **indirect phrasing** (*Pourriez-vous m’expliquer comment… ?*), **hypothetical conditions** (*Dans l’hypothèse où…*), and **live reactions**.\n• **Section B (10 min)**: Present the document in **45-60s** in your own words, use warm **tu**, concede every friend excuse (*Je reconnais volontiers que…*), and counter with **fresh angles** (budget, flexibility, career value) instead of repeating one reason.',
          'Souvenez-vous que le **NCLC 7 en EO démarre à 456/699** (`310/450`), soit le seuil le plus exigeant sur 699 ! Les deux évaluateurs cherchent **variété, naturel et réactivité** :\n• **Section A (5 min)** : posez **10 questions variées au vouvoiement** mêlant **questions indirectes** (*Pourriez-vous m’expliquer comment… ?*) et **hypothèses** (*Dans l’hypothèse où…*).\n• **Section B (10 min)** : accroche vivante sans lire, tutoiement naturel, concessions sincères (*Je reconnais volontiers que…*) et **angles variés** (coût, souplesse, réseau) sans rabâcher.',
        ),
      ),
      flash(
        b('B2 EO score-boosting spoken idioms', 'Expressions B2 qui font grimper la note en EO'),
        [
          ['Auriez-vous l’amabilité de… ?', b('Would you be so kind as to…? (Sec A)', 'tournure formelle très élégante au conditionnel')],
          ['Dans l’hypothèse où…', b('Assuming / In the event that…', 'pose un scénario précis à clarifier en Sec A')],
          ['Je reconnais volontiers que…', b('I readily admit that… (Sec B)', 'valide franchement un argument opposé')],
          ['Toutefois, il faut admettre que…', b('However, one must admit that…', 'ramène l’échange vers un point fort')],
          ['À tout prendre', b('All things considered / on balance', 'synthétise avantages et limites avant de conclure')],
          ['C’est donnant-donnant.', b('It’s a fair give-and-take / win-win.', 'montre un échange équilibré entre deux amis')],
        ],
      ),
      doc(
        DOC_COWORKING_OTTAWA,
        b('On this Ottawa coworking notice, which Section A question demonstrates B2 depth rather than basic A2 recall?', 'Sur cette annonce d’Ottawa, quelle question de Section A montre une vraie maîtrise B2 ?'),
        [
          b('Dans l’hypothèse où j’aurais besoin d’une salle d’entrevue confidentielle à la dernière minute, comment fonctionne la réservation et y a-t-il des frais supplémentaires ?', 'Dans l’hypothèse où j’aurais besoin d’une salle d’entrevue confidentielle à la dernière minute, comment fonctionne la réservation et y a-t-il des frais supplémentaires ?'),
          b('Est-ce que le Carrefour Pro est situé près du train léger à Ottawa ?', 'Est-ce que le Carrefour Pro est situé près du train léger à Ottawa ?'),
          b('C’est ouvert pour les télétravailleurs ?', 'C’est ouvert pour les télétravailleurs ?'),
          b('Quelle est la couleur des chaises dans les salles ?', 'Quelle est la couleur des chaises dans les salles ?'),
        ],
        {
          timer: 35,
          explain: b('Uses « Dans l’hypothèse où + conditionnel », asks about MISSING operational rules (last-minute booking + extra fees), and avoids repeating printed LRT/remote-worker facts.', 'Emploie « Dans l’hypothèse où + conditionnel » et porte sur deux règles opérationnelles absentes de l’annonce.'),
        },
      ),
      hear(
        'Franchement, ton espace de cotravail à Ottawa a l’air moderne, mais je travaille déjà très bien depuis ma cuisine sans payer d’abonnement ! En plus, j’ai quarante minutes de trajet aller-retour et j’ai peur que les bureaux partagés soient trop bruyants quand j’ai des visioconférences importantes.',
        b('Your friend raises THREE distinct Section B objections. What are they?', 'Votre ami avance TROIS objections distinctes en Section B. Lesquelles ?'),
        [
          b('Cost compared to working free at home, 40-minute round-trip commute, and noise during important video calls', 'Le coût par rapport à la maison gratuite, 40 min de trajet aller-retour et le bruit pendant les visioconférences'),
          b('Lack of French-speaking mentors, no LRT station nearby, and mandatory five-year contracts', 'L’absence de mentors francophones, l’éloignement du train léger et un contrat obligatoire de cinq ans'),
          b('Bad winter coffee, strict weekend curfews, and slow residential internet at home', 'Un mauvais café en hiver, des horaires trop courts et une mauvaise connexion à la maison'),
          b('She dislikes Ottawa’s climate and prefers relocating immediately to Vancouver', 'Elle déteste le climat d’Ottawa et veut déménager tout de suite à Vancouver'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('At NCLC 7 (B2), examiners deliberately stack 2-3 obstacles (cost + commute + noise): address each with targeted solutions (free trial week, LRT access, closed interview rooms)!', 'Au niveau NCLC 7, l’examinateur empile 3 freins (coût + trajet + bruit) : répondez précisément à chacun !'),
        },
      ),
      dlg(
        b('Section A Call: Asking B2 Conditional Questions in Ottawa', 'Appel Section A : questions conditionnelles B2 à Ottawa'),
        b('Call M. Beaulieu at Carrefour Pro Bilingue Ottawa using formal conditional and indirect questions.', 'Appelez M. Beaulieu au Carrefour Pro Bilingue Ottawa avec des questions indirectes et conditionnelles au vouvoiement.'),
        [['Vous', 'f2'], ['M. Beaulieu', 'm']],
        [
          [0, { options: ['Bonjour Monsieur, je vous appelle au sujet du Carrefour Pro Bilingue. Auriez-vous l’amabilité de m’expliquer comment se déroule la semaine d’essai gratuite ?', 'Allô Beaulieu, ton coworking est près du train léger ?', 'Donne-moi un bureau gratuit demain matin.'], explain: b('Opens with polite vous + B2 conditional « Auriez-vous l’amabilité de… » asking about the missing trial procedure.', 'Ouverture polie avec tournure B2 « Auriez-vous l’amabilité de… » visant le fonctionnement concret de l’essai.') }],
          [1, 'Bonjour Madame ! Avec plaisir : nous vous recevons d’abord trente minutes pour visiter les espaces, puis vous disposez d’un badge valable cinq jours ouvrables.', 'Hello Madam! Gladly: we welcome you first for a 30-minute tour, then you receive a pass valid for five business days.'],
          [0, { options: ['Très bien, c’est très clair. Et dans l’hypothèse où je souhaiterais passer des entrevues confidentielles en français, les salles fermées sont-elles incluses ou facturées à l’heure ?', 'Donc c’est cinq jours ouvrables ? Merci !', 'Le Carrefour Pro s’adresse bien aux travailleurs autonomes ?'], explain: b('Reacts smoothly, deploys « Dans l’hypothèse où + conditionnel », and asks a sharp operational question.', 'Accuse réception puis enchaîne avec « Dans l’hypothèse où » sur les salles confidentielles et leur facturation.') }],
          [1, 'Les trois premières heures de salle fermée par mois sont comprises dans l’abonnement mensuel ; au-delà, le tarif est de quinze dollars de l’heure.', 'The first three hours of private room use per month are included in the monthly plan; beyond that, the rate is $15 per hour.'],
          [0, { options: ['D’accord, c’est transparent. Pourriez-vous également me préciser si les séances de mentorat en français ont lieu en groupe ou en tête-à-tête ?', 'Quinze dollars ! C’est du vol !', 'Combien de jours dure la semaine d’essai ?'], explain: b('Acknowledges pricing fairly and adds an indirect career-mentoring question via « Pourriez-vous également me préciser si… ».', 'Réaction posée et nouvelle question indirecte utile sur le format du mentorat.') }],
          [1, 'Les deux options existent : un atelier collectif le mardi midi et un suivi individuel de quarante-cinq minutes deux fois par mois.', 'Both options exist: a group workshop Tuesday noon and a 45-minute one-on-one session twice a month.'],
          [0, { options: ['À tout prendre, votre formule correspond très bien à mes besoins. Merci beaucoup Monsieur pour tous ces détails, excellente journée !', 'Ok salut !', 'Le mardi c’est en français ?'], explain: b('Wraps up cleanly using B2 summary idiom « À tout prendre » and polite thanks.', 'Conclut avec élégance grâce à « À tout prendre » et des remerciements polis.') }],
        ],
        true,
      ),
      dlg(
        b('Section B Debate: Persuading Maxime on Cost, Commute & Noise', 'Débat Section B : convaincre Maxime malgré coût, trajet et bruit'),
        b('Use B2 concessive persuasion (tu!) to answer all three doubts from Maxime without repeating yourself.', 'Répondez avec aisance (tutoiement) aux trois objections de Maxime en variant vos arguments.'),
        [['Vous', 'f2'], ['Maxime', 'm2']],
        [
          [0, { options: ['Salut Maxime ! Toi qui prépares des entrevues bilingues cette année, j’ai repéré un carrefour francophone génial à Ottawa, avec essai gratuit d’une semaine. Ça te dirait qu’on réserve ensemble ?', 'Bonjour Monsieur Maxime, il faut payer un abonnement au Carrefour Pro aujourd’hui.', 'Si tu restes dans ta cuisine, tu ne trouveras jamais de travail bilingue !'], explain: b('Links the offer to Maxime’s exact career goal with warm tu and low-risk trial.', 'Relie l’offre au projet professionnel de Maxime au tutoiement en proposant d’abord l’essai gratuit.') }],
          [1, 'Je veux bien, mais travailler de ma cuisine ne me coûte rien ! Là-bas, je perds quarante minutes de trajet et j’ai peur du bruit pendant mes appels.', 'I mean maybe, but working from my kitchen costs zero! Over there I lose 40 minutes commuting and I worry about noise during calls.'],
          [0, { options: ['Je reconnais volontiers que la maison est économique et sans trajet. Toutefois, leurs salles fermées assurent un silence total pour les entrevues, le mentorat en français peut accélérer ta carrière, et c’est justement deux minutes du train léger : à tout prendre, la semaine gratuite ne nous engage à rien !', 'Tu exagères, quarante minutes ce n’est rien et le bruit c’est super pour se concentrer !', 'Bon ben reste dans ta cuisine alors si tu refuses d’investir dans ton avenir.'], explain: b('Validates both cost & commute (« Je reconnais volontiers »), counters noise (closed rooms) + value (French mentoring) + convenience (2 min from LRT) + zero-risk trial!', 'Concède franchement le coût et le trajet, répond point par point (salles fermées, mentorat, train léger à 2 min) et conclut sans pression.') }],
          [1, 'Vu sous cet angle, si les salles fermées coupent le bruit et que l’essai de cinq jours est gratuit près du train léger, ça vaut vraiment le coup d’essayer ensemble !', 'Looked at that way, if closed rooms block noise and the 5-day trial by the LRT is free, it’s definitely worth trying together!'],
        ],
        false,
      ),
      sort(
        b('Sort each Section A question into B2 Indirect / Conditional (310+) or Basic A2 Direct Question.', 'Classez chaque question de Section A : Formulation B2 indirecte / conditionnelle (310+) ou Question simple A2.'),
        [b('B2 Indirect / Conditional (310+)', 'Question B2 élaborée (310+)'), b('Basic A2 Direct Question', 'Question simple A2')],
        [
          ['Dans l’hypothèse où j’annulerais un rendez-vous, quels sont les délais ?', 0],
          ['C’est combien par mois ?', 1],
          ['Auriez-vous l’amabilité de me préciser ce que couvre l’assurance ?', 0],
          ['Où est le bureau ?', 1],
          ['Pourriez-vous m’expliquer comment sont sélectionnés les mentors ?', 0],
          ['Vous fermez à quelle heure ?', 1],
        ],
      ),
      gap(
        P.completeText,
        'Je reconnais ___ que la maison soit économique. ___, à tout ___, l’accès aux salles fermées et au mentorat compense largement le trajet.',
        [['volontiers'], ['Toutefois'], ['prendre']],
        {
          choices: [
            ['volontiers', 'jamais', 'malheureusement'],
            ['Toutefois', 'Puisque', 'D’abord'],
            ['prendre', 'faire', 'dire'],
          ],
          explain: b('B2 oral fluency markers: « Je reconnais volontiers que » + « Toutefois » + « à tout prendre ».', 'Tournures orales B2 : Je reconnais volontiers + Toutefois + à tout prendre.'),
        },
      ),
      say(
        'Dans l’hypothèse où je devrais recevoir un client sur place, les salles fermées sont-elles comprises ?',
        b('Assuming I needed to meet a client on site, are closed rooms included?', 'Dans l’hypothèse où je devrais recevoir un client sur place, les salles fermées sont-elles comprises ?'),
        { tip: b('Keep a steady, confident rhythm across « Dans l’hypothèse où je devrais » before raising pitch on « comprises ? ».', 'Prononcez « Dans l’hypothèse où je devrais » d’un trait puis montez la voix en fin de question.') },
      ),
      say(
        'Je reconnais volontiers que cela demande un trajet ; toutefois, à tout prendre, le mentorat fait toute la différence.',
        b('I readily admit that it requires a commute; however, all things considered, the mentoring makes all the difference.', 'Je reconnais volontiers que cela demande un trajet ; toutefois, à tout prendre, le mentorat fait toute la différence.'),
        { tip: b('Sound genuine on « Je reconnais volontiers » and emphasize « toute la différence » warmly.', 'Soyez sincère sur « Je reconnais volontiers » puis mettez en valeur « toute la différence ». ') },
      ),
      ord(
        P.order,
        'Auriez-vous l’amabilité de me préciser comment fonctionne la réservation ?',
        {
          tr: b('Would you be so kind as to tell me how booking works?', 'Auriez-vous l’amabilité de me préciser comment fonctionne la réservation ?'),
          extra: ['jamais'],
          explain: b('Polite conditional inversion (Auriez-vous l’amabilité de) + pronoun + infinitive + embedded question (comment fonctionne la réservation ?).', 'Inversion conditionnelle polie + me préciser + interrogation indirecte sans inversion.'),
        },
      ),
    ],
    [
      b('Remember EO NCLC 7 starts at 456/699 (310/450): double raters reward syntactic range and natural responsiveness.', 'Le NCLC 7 en EO démarre à 456/699 (310/450) : le double jury valorise variété syntaxique et répartie naturelle.'),
      b('In Section A, blend indirect questions (Pourriez-vous me préciser si…) and hypothetical clauses (Dans l’hypothèse où…).', 'En Section A, mêlez interrogations indirectes et hypothèses au conditionnel plutôt que de simples questions brèves.'),
      b('In Section B, answer multi-part friend objections cleanly by conceding first (« Je reconnais volontiers que… ») and rotating fresh angles.', 'En Section B, répondez à chaque objection empilée en concédant franchement puis en variant vos angles d’attaque.'),
    ],
    [
      ['un travailleur autonome', b('a self-employed worker / freelancer (Canadian French)', 'personne exerçant son activité à son propre compte')],
      ['le train léger', b('light rail transit (e.g., Ottawa O-Train)', 'transport ferroviaire urbain rapide au Canada')],
      ['en tête-à-tête', b('one-on-one / private session', 'rencontre individuelle entre deux personnes')],
      ['donnant-donnant', b('give-and-take / fair exchange', 'accord équilibré où chacun trouve son compte')],
      ['à tout prendre', b('all things considered / on balance', 'en pesant l’ensemble des avantages et des limites')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-05-l4-ee-b2-310-letter-workshop', 'tef26-tr-05-l4-atelier-ee-b2-lettre-310'],
    b('EE Workshop (310+/450): 3-Argument Letter & Refutation', 'Atelier EE (310+/450) : lettre à 3 arguments et réfutation'),
    b('Secure EE 310-348/450 (428-471/699) on TEF Canada: master the 3-point + explicit-refutation architecture, subjunctive concessions, and clean 220-word press prose.', 'Sécuriser 310-348/450 (428-471/699) en EE Canada : bâtir une lettre de presse à 3 temps avec réfutation explicite et subjonctif juste.'),
    [
      b('Avoid the sub-310 trap of omitting an opposing viewpoint or dropping under 200 words in Section B', 'Éviter le plafond sous 310 dû à l’absence de réfutation ou à un texte trop court'),
      b('Conjugate pouvoir in the present subjunctive accurately after bien que and pour que', 'Conjuguer pouvoir au subjonctif présent après bien que, quoique et pour que'),
      b('Write a polished 205-260 word TEF Canada Section B reader letter opposing a four-day school week', 'Rédiger une lettre au rédacteur complète de 205 à 260 mots contre la semaine scolaire de quatre jours'),
    ],
    13,
    [
      tip(
        b('Why TEF Canada Section B Essays Stall at 290/450 Instead of 310+', 'Pourquoi une copie stagne à 290/450 au lieu de dépasser 310/450'),
        b(
          'Most candidates who miss **EE 310/450** (`428/699`) have decent B1 grammar, yet make two structural errors in **Section B (40 min, 200+ words)**:\n1. **One-sided list**: Writing only *for* or *against* without dedicating a paragraph to **anticipating and refuting the best counter-argument** (*Certes, les partisans soutiennent que… Toutefois, ces économies restent illusoires si…*).\n2. **Informal or repetitive verbs**: Using *c’est mauvais / il y a des problèmes* instead of precise B2 collocations (*nuire à la concentration*, *creuser les écarts*, *assumer des frais supplémentaires*).',
          'La plupart des copies bloquées vers **290/450** (`428/699` requis pour NCLC 7) commettent deux erreurs de structure en **Section B** :\n1. **Plaidoyer à sens unique** : oublier le paragraphe consacré à **l’objection adverse et à sa réfutation** (*Certes, les partisans soutiennent… Toutefois…*).\n2. **Verbes trop vagues** : répéter *c’est mauvais / il y a un problème* au lieu d’utiliser des collocations B2 précises (*nuire à la concentration*, *creuser les écarts*, *assumer des frais*).',
        ),
      ),
      card(
        b('NCLC 6 vs NCLC 7 Checklist for TEF Canada Section B', 'Grille de passage NCLC 6 -> NCLC 7 en EE Section B'),
        b(
          'Compare the 5 checkpoints raters use when scoring between 300 and 348/450:',
          'Vérifiez les 5 critères qui font basculer une copie au-dessus de 310/450 :',
        ),
        {
          table: {
            head: [b('Criterion', 'Critère'), b('Stuck at NCLC 6 (<310)', 'Plafonné en NCLC 6 (<310)'), b('Secure NCLC 7 (310-348)', 'Sécurisé en NCLC 7 (310-348)')],
            rows: [
              [b('Length', 'Longueur'), '175-202 words', '215-245 words (clean margin!)'],
              [b('Structure', 'Plan'), b('One-sided 2-reason list', '2 arguments + explicit refutation + synthesis')],
              [b('Subjunctive', 'Subjonctif'), b('Indicative after Bien que', 'Bien que + soient / puissent / fassent')],
              [b('Lexis', 'Lexique'), 'beaucoup de fatigue / problèmes', 'accroît la fatigue / creuse les écarts'],
            ],
          },
        },
      ),
      doc(
        DOC_PRESS_FOUR_DAY_SCHOOL,
        b('Which opening paragraph sets up a strong 310+ opposition letter against the 4-day school week?', 'Quel paragraphe d’ouverture lance au mieux une lettre NCLC 7 opposée à la semaine scolaire de quatre jours ?'),
        [
          b('J’ai lu avec un vif intérêt votre enquête sur la semaine de quatre jours. Bien que les difficultés financières des écoles soient réelles, je demeure fermement opposé à cette réforme qui pénaliserait les élèves fragiles et désorganiserait les familles.', 'J’ai lu avec un vif intérêt votre enquête sur la semaine de quatre jours. Bien que les difficultés financières des écoles soient réelles, je demeure fermement opposé à cette réforme qui pénaliserait les élèves fragiles et désorganiserait les familles.'),
          b('Bonjour le journal, je suis contre la semaine de quatre jours parce que vendredi les enfants ne travaillent pas et c’est nul.', 'Bonjour le journal, je suis contre la semaine de quatre jours parce que vendredi les enfants ne travaillent pas et c’est nul.'),
          b('Certaines commissions scolaires étudient la semaine de quatre jours pour attirer des enseignants et réduire leurs coûts.', 'Certaines commissions scolaires étudient la semaine de quatre jours pour attirer des enseignants et réduire leurs coûts.'),
          b('Je pense que les professeurs doivent travailler sept jours par semaine toute l’année sans vacances.', 'Je pense que les professeurs doivent travailler sept jours par semaine toute l’année sans vacances.'),
        ],
        {
          timer: 40,
          explain: b('Pairs a formal press hook + subjunctive concession (« Bien que… soient réelles ») + firm thesis announcing the two core harms.', 'Réunit accroche journalistique, concession au subjonctif (« Bien que… soient ») et thèse claire annonçant les deux axes.'),
        },
      ),
      mc(
        P.best,
        [
          b('Certes, les partisans soutiennent que fermer un jour allégerait les factures d’énergie ; toutefois, ces économies restent illusoires s’il faut financer des centres d’accueil le vendredi.', 'Certes, les partisans soutiennent que fermer un jour allégerait les factures d’énergie ; toutefois, ces économies restent illusoires s’il faut financer des centres d’accueil le vendredi.'),
          b('Ceux qui proposent de fermer l’école le vendredi ne comprennent rien aux mathématiques budgétaires.', 'Ceux qui proposent de fermer l’école le vendredi ne comprennent rien aux mathématiques budgétaires.'),
          b('En plus, l’électricité coûte cher en hiver au Canada quand il neige beaucoup.', 'En plus, l’électricité coûte cher en hiver au Canada quand il neige beaucoup.'),
          b('Il faut absolument refuser toute discussion sur les budgets scolaires municipaux.', 'Il faut absolument refuser toute discussion sur les budgets scolaires municipaux.'),
        ],
        {
          fr: 'Quelle phrase rédige au meilleur niveau B2 (310+) la réfutation de l’argument financier ?',
          explain: b('Concedes the energy savings fairly (« Certes, les partisans soutiennent… »), then dismantles the net budget illusion (« Toutefois, ces économies restent illusoires si… »).', 'Concède l’argument énergétique avant de montrer son effet pervers budgétaire avec « Toutefois, ces économies restent illusoires si… ».'),
        },
      ),
      conj(
        'pouvoir',
        b('Present subjunctive (essential after bien que, afin que, pour que)', 'Subjonctif présent (obligatoire après bien que, afin que, pour que)'),
        [
          ['que je', 'puisse'],
          ['que tu', 'puisses'],
          ['qu’il / elle', 'puisse'],
          ['que nous', 'puissions'],
          ['que vous', 'puissiez'],
          ['qu’ils / elles', 'puissent'],
        ],
        {
          given: [0, 3],
          explain: b('Irregular stem puiss- throughout all six persons: puisse, puisses, puisse, puissions, puissiez, puissent.', 'Radical irrégulier puiss- à toutes les personnes : que je puisse, qu’ils puissent.'),
        },
      ),
      gap(
        P.completeText,
        '___ de garde abordable le vendredi, les foyers modestes ___ assumer de nouveaux frais, ce qui ___ encore leur pouvoir d’achat.',
        [['Faute'], ['devraient'], ['affaiblirait']],
        {
          choices: [
            ['Faute', 'Grâce', 'Selon'],
            ['devraient', 'devaient', 'doivent'],
            ['affaiblirait', 'affaiblissait', 'affaiblit'],
          ],
          explain: b('Causal shortage (« Faute de ») + conditional obligation (« devraient ») + conditional consequence (« affaiblirait »).', 'Enchaînement B2 précis : « Faute de » + conditionnels « devraient » et « affaiblirait ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['nuire à la concentration', b('to harm / impair focus (takes à!)', 'gêner ou diminuer la concentration (construction avec « à »)')],
          ['creuser les écarts scolaires', b('to widen academic gaps', 'augmenter les inégalités de réussite entre élèves')],
          ['assumer des frais supplémentaires', b('to bear extra expenses', 'devoir payer de nouvelles dépenses imprévues')],
          ['des économies illusoires', b('illusory / false savings', 'baisses de coûts apparentes mais annulées par d’autres dépenses')],
          ['je demeure fermement opposé(e)', b('I remain firmly opposed', 'tournure soutenue pour maintenir son désaccord')],
        ],
      ),
      ord(
        P.order,
        'Bien que les difficultés financières soient réelles, cette réforme pénaliserait les familles.',
        {
          tr: b('Although the financial difficulties are real, this reform would penalize families.', 'Bien que les difficultés financières soient réelles, cette réforme pénaliserait les familles.'),
          extra: ['jamais'],
          explain: b('Subjunctive concession (Bien que les difficultés financières soient réelles,) + conditional main clause.', 'Concession au subjonctif suivie de la principale au conditionnel.'),
        },
      ),
      dict(
        'Toutefois, ces économies modestes demeurent illusoires si les municipalités assument d’autres frais.',
        {
          voice: 'f',
          hint: b('Watch plural -s in « ces économies modestes demeurent illusoires » and « municipalités ».', 'Attention aux pluriels « ces économies modestes demeurent illusoires » et « municipalités ».'),
        },
      ),
      sort(
        b('Sort each writing move into 310+ NCLC 7 Standard or Sub-310 Ceiling Habit.', 'Classez chaque habitude de rédaction : Niveau 310+ (NCLC 7) ou Plafond sous 310.'),
        [b('310+ NCLC 7 Standard', 'Niveau 310+ (NCLC 7)'), b('Sub-310 Ceiling Habit', 'Plafond sous 310')],
        [
          ['Consacrer un paragraphe entier à réfuter le meilleur argument adverse.', 0],
          ['Ne présenter que son propre camp sans mentionner aucune objection.', 1],
          ['Employer « nuire à », « creuser les écarts » et le subjonctif après « Bien que ».', 0],
          ['S’arrêter à 185 mots en pensant que le lecteur comprendra l’essentiel.', 1],
        ],
      ),
      write(
        b('Guided Writing: TEF Canada Section B Letter Opposing 4-Day School Week (205-260 words)', 'Atelier écrit : lettre NCLC 7 contre la semaine scolaire de 4 jours (205-260 mots)'),
        b(
          'Read the prompt:\n*"Pour réduire les coûts d’exploitation et attirer de nouveaux enseignants, plusieurs commissions scolaires canadiennes étudient l’adoption d’une semaine de quatre jours dans les écoles publiques. Êtes-vous favorable à une telle réforme ?"*\n\nWrite a complete 205-260 word letter to the editor featuring a subjunctive concession in your thesis, two well-developed harms (student fatigue + family childcare burden), an explicit refutation of the budget argument, and a forward-looking policy recommendation.',
          'Lisez le sujet :\n*« Pour réduire les coûts d’exploitation et attirer de nouveaux enseignants, plusieurs commissions scolaires canadiennes étudient l’adoption d’une semaine de quatre jours dans les écoles publiques. Êtes-vous favorable à une telle réforme ? »*\n\nRédigez une lettre au rédacteur complète de 205 à 260 mots : thèse avec subjonctif de concession, deux arguments développés (fatigue scolaire + coût familial), réfutation de l’argument financier et recommandation constructive.',
        ),
        205,
        260,
        [
          b('Uses subjunctive concession (Bien que + soient) and states clear position in Paragraph 1', 'Pose une concession au subjonctif (Bien que + soient) et une thèse nette au 1er paragraphe'),
          b('Develops two structured harms with B2 collocations (nuire à, creuser les écarts, pouvoir d’achat)', 'Développe deux effets négatifs précis avec collocations B2 justes'),
          b('Refutes energy-saving claim (Certes / Toutefois) and lands strictly within 205-260 words', 'Réfute l’argument budgétaire (Certes / Toutefois) en 205 à 260 mots'),
        ],
        'Monsieur le Rédacteur,\n\nJ’ai lu avec un vif intérêt votre enquête consacrée au passage éventuel à la semaine scolaire de quatre jours. Bien que les difficultés financières des écoles soient réelles, je demeure fermement opposé à cette réforme qui pénaliserait les élèves les plus fragiles et désorganiserait la vie des familles.\n\nEn premier lieu, concentrer le programme hebdomadaire sur quatre journées prolongées nuirait directement à la concentration des enfants. Comme le rappellent de nombreux pédagogues, l’apprentissage exige une régularité quotidienne ; allonger les heures de classe en fin d’après-midi accroît la fatigue et creuse les écarts scolaires.\n\nEn deuxième lieu, cette mesure compliquerait lourdement le quotidien des parents salariés. Faute de garde abordable le vendredi, les foyers modestes devraient assumer des frais supplémentaires ou réduire leurs heures de travail, ce qui affaiblirait encore leur pouvoir d’achat.\n\nCertes, les partisans du projet soutiennent que fermer les établissements un jour par semaine allégerait les factures d’énergie et de transport. Toutefois, ces économies modestes restent illusoires si les municipalités doivent financer en parallèle des centres d’accueil d’urgence pour encadrer tous les jeunes enfants chaque vendredi matin.\n\nEn conclusion, plutôt que de raccourcir la semaine scolaire, les autorités publiques devraient investir dans le soutien pédagogique ciblé, l’attractivité du métier et des horaires mieux adaptés aux besoins éducatifs durables de tous les jeunes élèves.\n\nVeuillez agréer, Monsieur le Rédacteur, l’expression de mes salutations distinguées.\n\nSophie Gagnon',
        {
          phrases: ['Monsieur le Rédacteur,', 'Bien que les difficultés', 'je demeure fermement opposé', 'En premier lieu,', 'En deuxième lieu,', 'Certes,', 'Toutefois,', 'En conclusion,'],
          modelNote: b('Notice the high-scoring 225-word B2 structure: formal opening, subjunctive concession, exact verbs (nuire à, accroît, affaiblirait), explicit refutation of the budget argument, and constructive closing.', 'Observez la structure NCLC 7 en 225 mots : ouverture journalistique, subjonctif après Bien que, collocations exactes (nuire à, creuser les écarts) et réfutation nette de l’argument financier.'),
        },
      ),
    ],
    [
      b('Reserve 40 minutes of EE for Section B and build 4 clear blocks plus a formal press greeting and closing.', 'Consacrez 40 minutes à la Section B en bâtissant 4 blocs nets encadrés par appel et salutations formelles.'),
      b('To clear 310/450 (428/699), never skip the explicit refutation paragraph (Certes… Toutefois…).', 'Pour dépasser 310/450 (428/699), incluez systématiquement un paragraphe de réfutation (Certes… Toutefois…).'),
      b('Verify tricky B2 verb prepositions and subjunctives: nuire à (indirect), Bien que + soient/puissent.', 'Vérifiez vos prépositions et subjonctifs B2 : nuire à (jamais direct), Bien que + soient / puissent.'),
    ],
    [
      ['une commission scolaire', b('school board / district (Canadian French)', 'organisme public gérant les écoles d’un territoire au Canada')],
      ['un foyer modeste', b('a lower-income household', 'famille aux revenus limités')],
      ['le pouvoir d’achat', b('purchasing power', 'capacité d’un ménage à payer ses dépenses courantes')],
      ['un pédagogue', b('an education specialist / educator', 'spécialiste des méthodes d’apprentissage et d’enseignement')],
      ['pénaliser', b('to disadvantage / hurt unfairly', 'placer quelqu’un dans une situation défavorable')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-05-l5-graded-nclc7-dual-score-exam', 'tef26-tr-05-l5-devoir-note-nclc7-double-bareme'],
    b('Graded TEF Assignment: TEF Canada NCLC 7 Precision Mock', 'Devoir noté type TEF : simulation précision NCLC 7'),
    b('Pass a graded NCLC 7 precision mock auditing dual scores for Express Entry, handling single-play B2 radio/consumer audio, subjunctive devoir, dictation, and a Section B debate.', 'Réussir un devoir noté NCLC 7 complet : audit du double barème Entrée express, écoutes uniques B2, subjonctif de devoir, dictée et débat Section B.'),
    [
      b('Diagnose Express Entry Ancien Score entries and exact 2-point NCLC 7 bottlenecks on real reports', 'Auditer les saisies Ancien score et repérer un écart de 2 points sous NCLC 7'),
      b('Interpret rapid B2 Canadian policy and consumer-protection recordings on single play', 'Comprendre des extraits radio et consommation canadiens B2 dès l’écoute unique'),
      b('Complete a multi-objection B2 Section B debate and deliver a strong spoken wrap-up', 'Mener un débat B2 à objections multiples en Section B et conclure avec impact'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: TEF Canada NCLC 7 & Dual-Score Verification', 'Devoir noté type TEF : validation NCLC 7 et double barème'),
        b(
          '**TEF Canada NCLC 7 Protocol**: Complete **8 timed graded tasks** auditing a real candidate dual-score sheet, solving two single-play B2 Canadian audio clips, checking NCLC 7 thresholds, mastering B2 concession connectors and subjunctive *devoir*, and typing a B2 dictation, then complete the **capstone Section B debate** and spoken synthesis. Remember: **zero penalty** on MCQs!',
          '**Protocole TEF Canada NCLC 7** : réussissez d’abord les **8 exercices notés sous chrono** (audit d’un relevé double barème, deux écoutes uniques B2 canadiennes, seuils NCLC 7, connecteurs B2, subjonctif de devoir et dictée), puis menez le **débat final de Section B** et la conclusion orale. Zéro point négatif en QCM !',
        ),
      ),
      doc(
        DOC_IRCC_SCORE_AUDIT,
        b('Timed Audit: Which values must Karim enter in Express Entry, and does he unlock the +50 NCLC 7 bonus?', 'Audit sous chrono : quelles notes Karim doit-il entrer dans Entrée express, et débloque-t-il le bonus de 50 points ?'),
        [
          b('Enter 212, 247, 340, 330; NO +50 bonus yet because CO at 247/360 (430/699) is 2 points below the 249 NCLC 7 floor', 'Saisir 212, 247, 340, 330 ; PAS encore de bonus de 50 points car sa CO à 247/360 (430/699) reste à 2 points du seuil 249'),
          b('Enter 445, 430, 465, 470; YES, he unlocks the +50 bonus because every score exceeds 428', 'Saisir 445, 430, 465, 470 ; OUI, il débloque les 50 points car toutes les notes dépassent 428'),
          b('Enter 212, 247, 340, 330; YES, because EE and EO compensate for CO', 'Saisir 212, 247, 340, 330 ; OUI, car l’EE et l’EO compensent la CO'),
          b('Enter 212, 247, 340, 330; NO bonus because CE at 212/300 requires 233 for NCLC 7', 'Saisir 212, 247, 340, 330 ; PAS de bonus car la CE à 212/300 exige 233 pour NCLC 7'),
        ],
        {
          timer: 45,
          explain: b('Karim enters Ancien score (212, 247, 340, 330). CE (207+), EE (310+), and EO (310+) all hit NCLC 7, while CO (`247/360`, `430/699`) falls 2 points shy of `249/360` (`434/699`)!', 'Karim saisit l’ancien score (212, 247, 340, 330). CE, EE et EO atteignent NCLC 7, mais la CO (247/360, 430/699) manque le seuil de 249 (434) à 2 points près !'),
        },
      ),
      hear(
        'Le nouveau programme fédéral finance désormais la formation linguistique avancée dans plusieurs provinces anglophones afin de soutenir l’intégration durable des travailleurs francophones. Toutefois, des chambres de commerce régionales déplorent que les petites entreprises rurales restent trop peu informées des démarches de parrainage.',
        b('Timed CO Check: What gap do regional chambers of commerce point out despite federal funding?', 'Sous chrono CO : quelle lacune les chambres de commerce régionales signalent-elles malgré le financement fédéral ?'),
        [
          b('Small rural businesses remain poorly informed about sponsorship procedures', 'Les petites entreprises rurales restent insuffisamment informées des démarches de parrainage'),
          b('Federal language funding has been cancelled in all English-speaking provinces', 'Le financement fédéral des cours de français a été supprimé partout'),
          b('Francophone workers refuse to relocate to major urban centers', 'Les travailleurs francophones refusent de s’installer dans les grandes villes'),
          b('Large banks blocked rural companies from hiring bilingual staff', 'Les grandes banques interdisent aux PME rurales d’embaucher des bilingues'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Listen past « soutient l’intégration durable » to « Toutefois… déplorent que les petites entreprises rurales restent trop peu informées… ».', 'Repérez le contraste après « Toutefois » : manque d’information des petites entreprises rurales sur le parrainage.'),
        },
      ),
      hear(
        'Avant de signer un abonnement annuel en ligne, méfiez-vous du renouvellement tacite : plusieurs consommateurs découvrent trop tard une clause imposant d’envoyer une demande de résiliation trente jours avant l’échéance. Exigez toujours un récapitulatif écrit avant de valider votre paiement.',
        b('Timed CO Check: What trap should online consumers watch out for before paying?', 'Sous chrono CO : quel piège les consommateurs en ligne doivent-ils éviter avant de payer ?'),
        [
          b('Automatic renewal clauses requiring cancellation notice thirty days before the expiry date', 'Les clauses de reconduction tacite exigeant une résiliation trente jours avant l’échéance'),
          b('Mandatory three-month free trial periods that cannot be cancelled early', 'Des périodes d’essai gratuites de trois mois impossibles à raccourcir'),
          b('Paying cash in person at a physical branch before signing online', 'Devoir payer en espèces au guichet avant toute commande en ligne'),
          b('Receiving an automatic written summary that voids the warranty', 'Recevoir un récapitulatif écrit qui annule automatiquement la garantie'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Catch « renouvellement tacite » + « clause imposant d’envoyer une demande de résiliation trente jours avant l’échéance ».', 'Piège signalé : le renouvellement tacite avec préavis de résiliation de 30 jours avant l’échéance.'),
        },
      ),
      mc(
        P.best,
        [
          b('Retake TEF Canada focusing on single-play CO inference & CE/CO zero-blank drills, because a 2-point gain in CO unlocks +50 CRS points across all four NCLC 7 skills.', 'Viser une nouvelle session en ciblant surtout l’inférence CO à écoute unique et le zéro vide, car 2 points de plus en CO débloquent les 50 points du bonus.'),
          b('Retake only the Listening section alone next week while keeping the old CE, EE, and EO scores.', 'Repasser uniquement l’épreuve de CO la semaine prochaine en gardant les trois autres notes.'),
          b('Enter 430 in Express Entry because 430 is higher than 249 and automatically passes CO.', 'Saisir 430 dans Entrée express parce que 430 dépasse 249.'),
          b('Focus 100% on EO because 330/450 is not yet enough for NCLC 7.', 'Travailler uniquement l’EO car 330/450 n’atteint pas encore le NCLC 7.'),
        ],
        {
          fr: 'Suite à l’audit du relevé de Karim (CE 212, CO 247, EE 340, EO 330), quelle stratégie est exacte pour Entrée express ?',
          timer: 35,
          explain: b('TEF Canada requires sitting all 4 skills in one session for IRCC (no partial single-paper retakes), and CO (`247` vs `249`) is the sole skill missing NCLC 7!', 'Pour Entrée express, les 4 épreuves doivent être passées lors d’une même session (pas de repassage d’une seule épreuve), et seuls 2 points manquent en CO (247 vs 249) !'),
        },
      ),
      gap(
        P.completeText,
        '___ le candidat obtienne 465 en EE, il ne ___ pas prétendre au bonus tant que sa CO reste sous 249. Il convient donc qu’il ___ maintenir sa concentration sur écoute unique.',
        [['Bien que'], ['saurait'], ['doive']],
        {
          choices: [
            ['Bien que', 'Parce que', 'Puisque'],
            ['saurait', 'savoir', 'sait'],
            ['doive', 'doit', 'devra'],
          ],
          explain: b('Subjunctive concession (« Bien que… obtienne »), formal negative modal (« ne saurait prétendre »), and subjunctive « doive » after « Il convient que ».', 'Concession « Bien que », impossibilité « ne saurait » et subjonctif « doive » après « Il convient que ».'),
        },
      ),
      ord(
        P.order,
        'Il convient d’exiger un récapitulatif écrit avant de valider le paiement.',
        {
          tr: b('One should insist on a written summary before confirming payment.', 'Il convient d’exiger un récapitulatif écrit avant de valider le paiement.'),
          extra: ['jamais'],
          explain: b('Impersonal B2 recommendation (Il convient d’exiger) + object + time clause (avant de valider le paiement).', 'Tournure impersonnelle soutenue + complément + avant de + infinitif.'),
        },
      ),
      conj(
        'devoir',
        b('Present subjunctive (after il convient que / bien que / avant que)', 'Subjonctif présent (après il convient que / bien que / avant que)'),
        [
          ['que je', 'doive'],
          ['que tu', 'doives'],
          ['qu’il / elle', 'doive'],
          ['que nous', 'devions'],
          ['que vous', 'deviez'],
          ['qu’ils / elles', 'doivent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch stem change: doiv- in singular + 3rd plural (doive, doives, doive, doivent) vs dev- in nous/vous (devions, deviez).', 'Alternance de radical : doiv- (singulier et ils/elles) contre dev- (nous devions, vous deviez).'),
        },
      ),
      dict(
        'Bien que cette clause paraisse discrète, elle impose un préavis écrit de trente jours.',
        {
          voice: 'm',
          hint: b('Watch subjunctive « paraisse », feminine « discrète » (grave accent), and « un préavis écrit ».', 'Attention au subjonctif « paraisse », au féminin « discrète » et à « un préavis écrit ».'),
        },
      ),
      dlg(
        b('Capstone B2 Section B Debate: Persuading a Colleague on a Bilingual Remote Role', 'Débat final B2 Section B : convaincre une collègue d’accepter un contrat bilingue à distance'),
        b('Persuade your skeptical colleague Élodie (use tu!) to co-lead a 6-month bilingual remote consulting contract despite her concerns.', 'Convainquez votre collègue sceptique Élodie (utilisez tu !) d’accepter un contrat bilingue à distance de 6 mois avec tact et précision.'),
        [['Vous', 'm'], ['Élodie', 'f']],
        [
          [0, { options: ['Salut Élodie ! On vient de me proposer un contrat bilingue de six mois en télétravail pour une PME du Québec, et j’ai pensé à toi pour le piloter à deux. Qu’est-ce que tu en dis ?', 'Bonjour Madame Élodie, veuillez signer le contrat bilingue avant ce soir.', 'Si tu refuses ce contrat, tu ne progresseras jamais dans ta carrière !'], explain: b('Warm collegial hook using tu, highlights shared 6-month opportunity, and invites her reaction.', 'Accroche chaleureuse au tutoiement mettant en avant l’intérêt du projet en binôme.') }],
          [1, 'Franchement, sur papier c’est flatteur, mais je redoute l’isolement du télétravail à temps plein et j’ai peur que les clients attendent une disponibilité permanente le soir.', 'Honestly, on paper it sounds flattering, but I dread full-time remote isolation and I fear clients will expect constant evening availability.'],
          [0, { options: ['Je reconnais volontiers ces deux risques, surtout sur un mandat à distance. Toutefois, nous pourrions fixer dès le départ des plages horaires strictes dans le contrat et travailler ensemble deux matins par semaine en espace partagé pour garder un vrai lien d’équipe : à tout prendre, c’est une chance rare sans prendre de risque excessif.', 'Mais non, tu exagères complètement, les clients n’appellent jamais le soir !', 'Bon tant pis, je vais appeler un autre collègue tout de suite.'], explain: b('Validates both remote fears (« Je reconnais volontiers »), fixes clear contractual hours + coworking mornings to defeat isolation, and closes with balanced « à tout prendre »!', 'Concède franchement les deux risques, répond par un cadre contractuel précis et du cotravail régulier, puis conclut avec équilibre.') }],
          [1, 'Présenté avec des horaires encadrés par contrat et deux matinées ensemble par semaine, ça lève mes deux freins ! On prépare la proposition demain matin ?', 'Framed with contractually capped hours and two mornings together per week, that removes both of my worries! Shall we draft the proposal tomorrow morning?'],
        ],
        false,
      ),
      say(
        'À tout prendre, bien que cette étape exige de la rigueur, maîtriser les quatre seuils NCLC 7 sécurise pleinement votre dossier Entrée express.',
        b('All things considered, although this stage demands rigor, mastering all four NCLC 7 thresholds fully secures your Express Entry profile.', 'À tout prendre, bien que cette étape exige de la rigueur, maîtriser les quatre seuils NCLC 7 sécurise pleinement votre dossier Entrée express.'),
        { tip: b('Pause lightly after « À tout prendre » and « rigueur » so every B2 clause lands crisply.', 'Marquez une brève pause après « À tout prendre » et « rigueur » pour poser la voix sur « sécurise pleinement ». ') },
      ),
    ],
    [
      b('Enter Équivalence ancien score (CE /300, CO /360, EE /450, EO /450) in Express Entry, never the 0-699 scale.', 'Saisissez toujours l’Équivalence ancien score dans Entrée express, jamais le barème 0-699.'),
      b('All 4 NCLC 7 minimums (CE 207, CO 249, EE 310, EO 310) must be achieved in the same test sitting.', 'Les quatre seuils NCLC 7 (CE 207, CO 249, EE 310, EO 310) doivent être atteints lors d’une même session.'),
      b('Use tone-shift markers in CE/CO, 3 arguments + explicit refutation in EE, and concessive persuasion in EO.', 'Repérez le ton en CE/CO, incluez réfutation en EE (310+) et maniez concession et recadrage en EO (310+).'),
      b('Never leave any blank answer on CE or CO: zero negative penalty protects borderline NCLC 7 scores.', 'Ne laissez jamais de case vide en CE ni en CO : zéro point négatif peut sauver les 2 points décisifs du NCLC 7.'),
    ],
    [
      ['le renouvellement tacite', b('automatic contract renewal', 'prolongation automatique d’un contrat si l’on ne résilie pas à temps')],
      ['le parrainage (employeur)', b('employer sponsorship / job-offer support', 'soutien administratif d’un employeur pour le recrutement ou l’immigration')],
      ['à tout prendre', b('all things considered / on balance', 'tout bien pesé, en tenant compte de chaque aspect')],
      ['un récapitulatif écrit', b('a written summary / confirmation', 'document résumant clairement prix, durée et conditions avant paiement')],
      ['une même session', b('a single test sitting / same exam date', 'passage des quatre épreuves obligatoires lors d’un seul examen')],
    ],
  ),
];

export default lessons;
