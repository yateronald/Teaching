import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Consolidate solid B1 French and unlock early B2 structures across all four TEF Canada 2026 papers (CE 40Q/60m, CO 40Q/40m, EE 60m, EO 15m). Designed for Canadian work permits (Mobilité francophone NCLC 5+) and candidates preparing the jump toward NCLC 7, this course diagnoses and eliminates the single-skill bottlenecks that keep B1 candidates stuck.',
    'Consolidez votre niveau B1 et amorcez les structures B2 dans les quatre épreuves du TEF Canada 2026 (CE 40 Q / 60 min, CO 40 Q / 40 min, EE 60 min, EO 15 min). Pensé pour la Mobilité francophone (NCLC 5+) et la montée vers le NCLC 7, ce parcours repère et élimine les blocages qui freinent votre score global.',
  ),
  outcomes: [
    b('Manage TEF Canada’s 60-min free-navigation CE and 40-min single-play tunnel CO with zero blank answers', 'Gérer les 60 min de CE (navigation libre) et les 40 min de CO (tunnel à écoute unique) sans case vide'),
    b('Bridge B1 workplace, mobility, and consumer French in Ottawa, Montréal, Toronto, and Moncton contexts', 'Maîtriser le français professionnel et citoyen au Canada (Ottawa, Montréal, Toronto, Moncton)'),
    b('Sustain 15 minutes of TEF Canada Oral: ~10 non-repetitive Sec A questions and warm Sec B persuasion', 'Tenir les 15 minutes d’EO Canada : ~10 questions variées en Sec A et persuasion amicale en Sec B'),
    b('Cross the 205-word threshold smoothly in EE Section B using three structured blocks and polite refutation', 'Franchir aisément le cap des 205 mots en EE Section B avec plan structuré et nuance polie'),
  ],
};

const DOC_OTTAWA_JOB: Doc = {
  look: 'ad',
  title: b('Offre d’emploi - Coordonnateur(trice) bilingue (Ottawa)', 'Offre d’emploi - Coordonnateur(trice) bilingue (Ottawa)'),
  text: 'CENTRE DE SERVICES COMMUNAUTAIRES OTTAWA-GATINEAU\nPoste permanent à temps plein (37,5 h / semaine), mode hybride (3 jours sur place).\nExigences : français et anglais fonctionnels (NCLC 5 minimum en expression et compréhension orales), deux ans d’expérience en coordination de projets.\nAvantages sociaux complets après trois mois et remboursement partiel du laissez-passer de transport en commun.\nDate limite de candidature : vendredi 18 octobre à 17 h 00.',
};

const DOC_TORONTO_CENTRE: Doc = {
  look: 'email',
  title: b('Infolettre - Centre francophone de Toronto', 'Infolettre - Centre francophone de Toronto'),
  text: 'Objet : Nouveaux ateliers professionnels d’automne\n\nBonjour chers membres,\nDès la semaine prochaine, nos ateliers d’aide à la recherche d’emploi se tiendront désormais en format hybride afin de mieux servir les travailleurs arrivant de toute la région du Grand Toronto.\nAttention : en raison de travaux sur la rue Spadina, le stationnement souterrain demeure fermé le mardi soir ; nous vous recommandons vivement d’emprunter le métro.\nAu plaisir de vous accueillir,\nL’équipe du Centre',
};

const DOC_MONTREAL_COOP: Doc = {
  look: 'ad',
  title: b('Affiche - Coopérative Vélo & Autopartage Montréal', 'Affiche - Coopérative Vélo & Autopartage Montréal'),
  text: 'PASSE MOBILITÉ PARTAGÉE MONTRÉAL\nAccédez aux vélos électriques et aux voitures partagées du quartier sans frais d’achat.\nFormule fin de semaine pensée pour les travailleurs et nouveaux arrivants.\nSéance d’essai gratuite ce samedi au parc Lafontaine - Inscription par téléphone.',
};

const DOC_PRESS_MEETING_FREE_FRIDAY: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Débat municipal canadien', 'Courrier des lecteurs - Débat municipal canadien'),
  text: 'Une grande municipalité canadienne envisage de supprimer toutes les réunions en personne le vendredi afin d’instaurer une journée obligatoire de travail individuel sans réunion.\nÉcrivez au rédacteur du journal pour donner votre avis motivé (minimum 200 mots).',
};

const DOC_VANCOUVER_MEMO: Doc = {
  look: 'notice',
  title: b('Avis public - Services bilingues en Colombie-Britannique', 'Avis public - Services bilingues en Colombie-Britannique'),
  text: 'ACCUEIL EN FRANÇAIS AU GUICHET ET EN LIGNE\nDepuis le 1er septembre, les résidents peuvent demander un rendez-vous administratif en français dans trois nouveaux points de service de la région de Vancouver.\nToutefois, pour les dossiers urgents traités sans rendez-vous, la présence d’un agent francophone n’est garantie que le mercredi et le vendredi matin de 9 h 00 à 12 h 30.',
};

const C = 'tef26-tr-03';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-03-l1-tef-canada-nclc56-map', 'tef26-tr-03-l1-carte-tef-canada-nclc-5-6'],
    b('TEF Canada Format & NCLC 5-6 Bottleneck Audit', 'Format TEF Canada et diagnostic du palier NCLC 5-6'),
    b('Understand TEF Canada’s four-paper timing, why Mobilité francophone focuses on NCLC 5+ oral skills, and how to clear B1 bottlenecks.', 'Comprendre les 4 épreuves du TEF Canada, les exigences orales de Mobilité francophone (NCLC 5+) et lever les blocages B1.'),
    [
      b('Distinguish TEF Canada’s 4 paper timings (CE 60m, CO 40m, EE 60m, EO 15m) and zero-penalty rules', 'Maîtriser les durées des 4 épreuves du TEF Canada et la règle zéro pénalité'),
      b('Identify why NCLC 5-6 opens work mobility and bridges directly toward NCLC 7 Express Entry', 'Savoir comment le palier NCLC 5-6 sécurise la mobilité professionnelle et prépare le NCLC 7'),
      b('Analyze Canadian bilingual job postings and Moncton workplace briefings accurately', 'Comprendre offres d’emploi bilingues et consignes professionnelles canadiennes'),
    ],
    12,
    [
      exam(
        b('TEF Canada 2026: Four Papers & The NCLC 5-6 Bridge', 'TEF Canada 2026 : les 4 épreuves et le palier NCLC 5-6'),
        b(
          'In **TEF Canada**, every paper follows strict timing:\n• **CE (Reading)**: **40 MCQs / 60 min** (**free navigation**: skip hard items, flag, return at the end).\n• **CO (Listening)**: **40 MCQs / 40 min** (**single play, tunnel format**: cannot pause or go back).\n• **EE (Writing)**: **60 min**: Section A (*fait divers*, 80+ words) + Section B (opinion letter, 200+ words).\n• **EO (Speaking)**: **15 min recorded**: Section A (5-min phone inquiry) + Section B (10-min friend persuasion).\n**Zero penalty** for wrong answers in CE/CO! Reaching solid **NCLC 5-6 (B1)** qualifies for programs like *Mobilité francophone* (NCLC 5+ in CO & EO) and builds the springboard to NCLC 7.',
          'Au **TEF Canada**, chaque épreuve obéit à un format précis :\n• **CE** : **40 QCM / 60 min**, **navigation libre** (vous pouvez passer et revenir plus tard).\n• **CO** : **40 QCM / 40 min**, **format tunnel à écoute unique** (aucun retour en arrière).\n• **EE** : **60 min** : Section A (fait divers 80+ mots) + Section B (lettre 200+ mots).\n• **EO** : **15 min enregistrées** : Section A (appel 5 min) + Section B (persuasion 10 min).\n**Zéro point négatif** en CE/CO ! Le palier **NCLC 5-6 (B1)** répond déjà aux permis comme *Mobilité francophone* (NCLC 5+ en CO/EO) tout en préparant le NCLC 7.',
        ),
      ),
      card(
        b('Where B1 candidates get stuck between NCLC 5, 6, and 7', 'Où bloquent souvent les candidats entre NCLC 5, 6 et 7'),
        b(
          'Audit your four skills honestly so no single weakness caps your goal:',
          'Repérez vite votre compétence la plus fragile pour l’élever au niveau de vos points forts :',
        ),
        {
          table: {
            head: [b('Skill', 'Épreuve'), b('Typical NCLC 5-6 Bottleneck', 'Frein typique NCLC 5-6'), b('Bridge Fix to NCLC 6-7', 'Clé vers NCLC 6-7')],
            rows: [
              [b('CE (60m)', 'CE (60 min)'), b('Stalling on Q20-30 & rushing Q35-40', 'Bloquer à Q20-30 et bâcler la fin'), b('Two-pass triage + synonym scan', 'Double passage + repérage de synonymes')],
              [b('CO (40m)', 'CO (40 min)'), b('Freezing after missing one fast detail', 'Paniquer après un détail manqué'), b('Stay calm, catch attitude pivot, never leave blanks', 'Garder le fil, capter le ton, zéro vide')],
              [b('EE (60m)', 'EE (60 min)'), b('Writing < 190 words in Section B', 'Rester sous 190 mots en Section B'), b('4-block plan + examples + refutation', 'Plan en 4 blocs + exemples + réfutation')],
              [b('EO (15m)', 'EO (15 min)'), b('Short yes/no replies & reading the ad', 'Réponses brèves et lecture de l’affiche'), b('Chained Sec A questions + 3R Sec B answers', 'Questions enchaînées Sec A + méthode 3R Sec B')],
            ],
          },
        },
      ),
      flash(
        b('Canadian workplace & mobility vocabulary', 'Vocabulaire travail et mobilité au Canada'),
        [
          ['un poste bilingue', b('a bilingual position', 'emploi exigeant l’usage courant du français et de l’anglais')],
          ['les avantages sociaux', b('employee benefits (health, dental, leave)', 'assurances et congés payés offerts par l’employeur')],
          ['en mode hybride', b('hybrid work arrangement', 'alternance entre bureau sur place et télétravail')],
          ['un laissez-passer', b('a transit pass', 'carte mensuelle de métro ou d’autobus au Canada')],
          ['en vigueur', b('currently in force / effective', 'règle déjà appliquée officiellement')],
          ['une date limite', b('a deadline / cut-off date', 'dernier jour possible pour déposer un dossier')],
        ],
      ),
      doc(
        DOC_OTTAWA_JOB,
        b('Which requirement is strictly needed for this Ottawa bilingual coordinator job?', 'Quelle exigence est indispensable pour décrocher ce poste à Ottawa ?'),
        [
          b('At least NCLC 5 in oral comprehension and speaking plus two years of project coordination experience', 'Avoir au moins NCLC 5 en compréhension et expression orales et deux ans d’expérience en coordination'),
          b('Working five full days every week on site in Gatineau from day one', 'Travailler cinq jours complets sur place à Gatineau dès le premier jour'),
          b('Applying before Monday October 18 at noon in person', 'Déposer sa candidature en personne lundi 18 octobre à midi'),
          b('Waiting one full year before receiving employee benefits', 'Attendre une année complète pour obtenir les avantages sociaux'),
        ],
        {
          timer: 35,
          explain: b('Check all facts carefully: hybrid (3 days on site), NCLC 5 min CO/EO, 2 years’ experience, benefits after 3 months, deadline Friday Oct 18 at 17:00.', 'Vérifiez chaque précision : mode hybride 3 jours, NCLC 5 CO/EO, 2 ans d’expérience, avantages après 3 mois et date limite vendredi 18 octobre à 17 h.'),
        },
      ),
      hear(
        'Bienvenue à notre équipe de Moncton ! Au cours de vos trois premiers mois, vous suivrez un programme de mentorat en français deux matins par semaine. Les réunions interprovinciales du jeudi se tiennent toutefois en anglais et en français.',
        b('What will the new employee do during their first three months in Moncton?', 'Que fera le nouvel employé pendant ses trois premiers mois à Moncton ?'),
        [
          b('Follow a French mentoring program two mornings a week, alongside bilingual Thursday meetings', 'Suivre un mentorat en français deux matins par semaine, en plus des réunions bilingues du jeudi'),
          b('Work completely alone in English before learning any French', 'Travailler uniquement en anglais sans aucun accompagnement en français'),
          b('Attend three weekly French classes every Friday afternoon', 'Suivre trois cours de français chaque vendredi après-midi'),
          b('Lead interprovincial meetings in French from the first Monday', 'Diriger les réunions interprovinciales uniquement en français dès lundi'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Listen for « trois premiers mois », « mentorat en français deux matins par semaine », and « toutefois… jeudi… en anglais et en français ».', 'Notez : mentorat en français deux matins par semaine pendant trois mois, puis réunions bilingues le jeudi.'),
        },
      ),
      mc(
        P.best,
        [
          b('Flag difficult CE questions to revisit later within the 60 minutes, since CE lets you navigate freely, unlike CO’s tunnel.', 'Marquer les questions CE difficiles pour y revenir avant la fin des 60 min, car la CE autorise la navigation libre contrairement au tunnel CO.'),
          b('Re-listen to hard CO tracks twice during the 40-minute exam and skip ahead in CO freely.', 'Réécouter deux fois les pistes difficiles de CO et sauter librement d’une question à l’autre.'),
          b('Spend 50 minutes on CE questions 1 to 20 so you never make an early mistake.', 'Passer 50 minutes sur les questions 1 à 20 de CE pour assurer le début.'),
          b('Leave hard questions blank in CE and CO to avoid negative points.', 'Laisser les questions difficiles sans réponse pour éviter des pénalités.'),
        ],
        {
          fr: 'Quelle stratégie respecte exactement les règles du TEF Canada 2026 ?',
          explain: b('CE has free navigation (60m); CO is single-play tunnel (40m); neither penalizes wrong guesses!', 'La CE permet de naviguer librement en 60 min, la CO est un tunnel à écoute unique, et il n’y a aucun point négatif.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un mode hybride', b('a hybrid schedule (home + office)', 'mélange de travail à distance et sur place')],
          ['le mentorat', b('mentoring / workplace coaching', 'accompagnement par un collègue expérimenté')],
          ['en vigueur', b('active / currently in effect', 'déjà appliqué officiellement')],
          ['à temps plein', b('full-time', 'horaire hebdomadaire complet')],
          ['déposer sa candidature', b('to submit a job application', 'envoyer son CV et sa lettre pour un poste')],
        ],
      ),
      gap(
        P.completeText,
        'Pour ce ___ bilingue à Ottawa, la maîtrise orale du français est exigée. Les employés travaillent trois jours ___ et deux jours à ___ dès le premier mois.',
        [['poste'], ['sur place'], ['distance']],
        {
          choices: [
            ['poste', 'laissez-passer', 'retard'],
            ['sur place', 'en vigueur', 'en retard'],
            ['distance', 'temps', 'demain'],
          ],
          explain: b('« poste bilingue », « sur place » (in office), and « à distance » (remotely).', 'Lexique professionnel courant : poste bilingue, sur place et à distance.'),
        },
      ),
      ord(
        P.order,
        'Les avantages sociaux commencent après trois mois de travail.',
        {
          tr: b('Employee benefits start after three months of work.', 'Les avantages sociaux commencent après trois mois de travail.'),
          extra: ['jamais'],
          explain: b('Subject (Les avantages sociaux) + verb (commencent) + time phrase (après trois mois de travail).', 'Sujet pluriel + verbe au présent + durée.'),
        },
      ),
      sort(
        b('Sort each tactic into CE Free Navigation (60m) or CO Single-Play Tunnel (40m).', 'Classez chaque tactique : Navigation libre CE (60 min) ou Tunnel CO (40 min).'),
        [b('CE Free Navigation (60m)', 'Navigation libre CE (60 min)'), b('CO Tunnel (40m)', 'Tunnel CO (40 min)')],
        [
          ['Sauter une question longue et y revenir à la minute 50', 0],
          ['Choisir tout de suite après l’unique écoute sans pouvoir revenir en arrière', 1],
          ['Relire un article de presse deux fois pour vérifier un adjectif', 0],
          ['Lire les quatre choix en 3 secondes avant le début de l’enregistrement', 1],
          ['Réserver 3 minutes à la fin pour vérifier qu’aucune case sur 40 n’est vide', 0],
          ['Rester concentré sur la phrase suivante même si un chiffre a échappé', 1],
        ],
      ),
      say(
        'J’ai deux ans d’expérience en coordination de projets et je peux travailler en mode hybride.',
        b('I have two years of experience in project coordination and I can work in hybrid mode.', 'J’ai deux ans d’expérience en coordination de projets et je peux travailler en mode hybride.'),
        { tip: b('Link « deux ans » clearly with the z liaison and articulate « coordination » steadily.', 'Faites bien la liaison « deux_ans » et détachez « coordination ». ') },
      ),
    ],
    [
      b('TEF Canada pairs 60-min free-navigation CE with 40-min single-play tunnel CO: adjust your strategy per paper.', 'Le TEF Canada combine 60 min de CE libre et 40 min de CO tunnel : adaptez votre méthode à chaque épreuve.'),
      b('Neither CE nor CO deducts points for wrong guesses: never leave any of the 40 questions empty.', 'Ni la CE ni la CO ne retirent de point : répondez absolument à toutes les 40 questions.'),
      b('Strong B1 oral and listening fluency already opens Mobilité francophone (NCLC 5+) while paving the way to NCLC 7.', 'Un solide palier B1 ouvre déjà des voies comme Mobilité francophone (NCLC 5+) tout en préparant le NCLC 7.'),
    ],
    [
      ['la mobilité francophone', b('Canadian Francophone work-mobility stream', 'programme canadien facilitant l’embauche francophone hors Québec')],
      ['la coordination de projets', b('project coordination', 'organisation du travail et des délais d’une équipe')],
      ['un employé permanent', b('a permanent employee', 'salarié engagé sans date de fin de contrat')],
      ['l’embauche (f.)', b('hiring / recruitment', 'action de recruter un nouveau salarié')],
      ['un laissez-passer', b('transit pass (Québec / Canada)', 'carte mensuelle de transport en commun')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-03-l2-ce-co-pacing-distractors', 'tef26-tr-03-l2-ce-co-rythme-et-pieges'],
    b('CE 60-Min Pacing & CO 40-Min Tunnel Discipline', 'Rythme CE (60 min) et sang-froid CO (40 min)'),
    b('Keep pace across 40 CE items and stay calm through 40 single-play Canadian CO recordings by spotting synonym paraphrases and attitude pivots.', 'Tenir le rythme sur 40 questions de CE et garder son sang-froid sur 40 écoutes uniques de CO grâce aux synonymes et aux charnières.'),
    [
      b('Follow a 15-25-15-5 pacing split across the 40 CE questions so Q30-40 never get rushed', 'Respecter un découpage horaire sûr sur les 40 questions de CE pour finir sans précipitation'),
      b('Recognize synonym paraphrases in Canadian radio and consumer audio clips', 'Repérer les reformulations par synonymes dans les extraits radio et clients canadiens'),
      b('Conjugate pouvoir in the present conditional to soften requests and express potential outcomes', 'Conjuguer pouvoir au conditionnel présent pour nuancer demandes et possibilités'),
    ],
    12,
    [
      trap(
        b('Two NCLC 5-6 Traps: Time Burn in CE & Exact-Word Echo in CO', 'Deux pièges NCLC 5-6 : perte de temps en CE et mot-écho en CO'),
        b(
          'B1 candidates rarely lose points from lack of French: they lose points from **pacing and exact-word traps**:\n1. **Burning 35 minutes on Q1-20 of CE**: Later questions carry heavy weight! Set strict checkpoints: **Q15 by 15 min, Q30 by 40 min**.\n2. **Exact-word echo trap in CO**: A wrong choice repeats a word heard in the clip (*stationnement fermé*), while the right answer paraphrases it (*emprunter le métro*).',
          'Les candidats B1 perdent surtout des points par **mauvais rythme et pièges de mots identiques** :\n1. **Passer 35 min sur Q1-20 en CE** : respectez des repères stricts (**Q15 à 15 min, Q30 à 40 min**).\n2. **Piège du mot-écho en CO** : une mauvaise option répète exactement un mot entendu (*travaux*), alors que la bonne réponse reformule (*prendre les transports*).',
        ),
      ),
      tip(
        b('Three-second CO pre-read & synonym radar', 'Lecture rapide de 3 secondes avant l’audio et radar à synonymes'),
        b(
          'Before a TEF Canada Listening recording plays:\n• Read the **question stem** and scan the **first verb** of the 4 choices (*annuler, reporter, encourager, critiquer*).\n• Listen for **paraphrase pairs** rather than identical words: *reporter* = *remettre à plus tard*; *faute de* = *par manque de*; *vivement* = *fortement*.',
          'Avant le début de l’enregistrement en CO :\n• Lisez la **question** et repérez le **premier verbe** des 4 choix (*annuler, reporter, recommander, critiquer*).\n• Cherchez des **synonymes** plutôt que le mot exact : *reporter* = *remettre à plus tard* ; *faute de* = *par manque de* ; *vivement* = *fortement*.',
        ),
        {
          ex: [
            ['Faute de bénévoles disponibles, l’atelier est reporté.', b('Due to lack of volunteers, the workshop is postponed.', '« Faute de » = manque ; « reporté » = remis à plus tard.')],
            ['Nous vous conseillons vivement d’utiliser les transports.', b('We strongly advise you to take transit.', '« Vivement » renforce la recommandation.')],
          ],
        },
      ),
      flash(
        b('B1+ bridge words & paraphrase connectors', 'Mots passerelles B1+ et synonymes fréquents'),
        [
          ['toutefois', b('however / yet', 'cependant, malgré ce qui vient d’être dit')],
          ['faute de', b('for lack of / due to a shortage of', 'par manque de quelque chose')],
          ['reporter / remettre', b('to postpone / reschedule', 'déplacer à une date ultérieure')],
          ['d’après / selon', b('according to', 'd’après l’avis ou les chiffres d’une source')],
          ['vivement', b('strongly / warmly (advise)', 'avec beaucoup d’insistance positive')],
          ['renoncer à', b('to give up / cancel a plan', 'décider de ne plus faire quelque chose')],
        ],
      ),
      doc(
        DOC_TORONTO_CENTRE,
        b('Why does the Toronto Francophone center advise members to take the subway on Tuesday evenings?', 'Pourquoi le Centre francophone de Toronto recommande-t-il le métro le mardi soir ?'),
        [
          b('Roadwork on Spadina means the underground parking garage stays closed on Tuesday nights', 'Des travaux rue Spadina maintiennent le stationnement souterrain fermé le mardi soir'),
          b('All Tuesday evening employment workshops have moved to Montreal permanently', 'Tous les ateliers d’emploi du mardi ont déménagé définitivement à Montréal'),
          b('Subway rides are offered free of charge by the Francophone Center every day', 'Le métro est offert gratuitement par le centre tous les jours'),
          b('Hybrid workshops are open only to members who drive from downtown Toronto', 'Les ateliers hybrides sont réservés aux membres qui viennent en voiture'),
        ],
        {
          timer: 40,
          explain: b('Notice: workshops move to « format hybride » to serve Greater Toronto, AND « en raison de travaux sur la rue Spadina, le stationnement souterrain demeure fermé le mardi soir ».', 'Les ateliers deviennent hybrides, et les travaux rue Spadina ferment le stationnement souterrain le mardi soir.'),
        },
      ),
      hear(
        'Ici Radio-Montréal, point mobilité : en raison d’un entretien majeur sur la ligne verte ce samedi et ce dimanche, trois stations du centre-ville resteront fermées toute la fin de semaine. Toutefois, la société de transport a mis en place des autobus fréquents sans frais supplémentaires.',
        b('What can weekend passengers in downtown Montréal rely on?', 'Sur quoi les voyageurs du centre-ville de Montréal peuvent-ils compter cette fin de semaine ?'),
        [
          b('Frequent shuttle buses at no extra cost replacing the three closed green-line stations', 'Des autobus fréquents sans coût supplémentaire pendant la fermeture de trois stations de la ligne verte'),
          b('Full normal service on the green line throughout Saturday and Sunday', 'Le maintien normal de toute la ligne verte samedi et dimanche'),
          b('Half-price taxi vouchers handed out inside every metro station', 'Des bons de taxi à moitié prix distribués dans chaque station'),
          b('Free electric bicycles reserved exclusively for downtown residents', 'Des vélos électriques gratuits réservés aux résidents du centre'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Catch « resteront fermées toute la fin de semaine » + « Toutefois… autobus fréquents sans frais supplémentaires ».', 'Repérez la fermeture des trois stations compensée par des « autobus fréquents sans frais supplémentaires ».'),
        },
      ),
      hear(
        'Bonjour, je vous appelle au sujet de ma facture de téléphonie mobile. On m’avait garanti un tarif mensuel fixe de quarante-cinq dollars pendant deux ans, or je constate une hausse de huit dollars ce mois-ci sans aucun préavis écrit. Je souhaite donc rétablir l’ancien montant.',
        b('Why is the Canadian customer calling their mobile carrier?', 'Pourquoi ce client canadien appelle-t-il son fournisseur de téléphonie ?'),
        [
          b('Because his bill rose by $8 without prior written notice despite a two-year fixed-rate promise', 'Parce que sa facture a augmenté de 8 $ sans préavis écrit malgré la promesse d’un tarif fixe de deux ans'),
          b('Because he wants to upgrade to a more expensive unlimited international plan', 'Parce qu’il souhaite passer à un forfait international plus cher'),
          b('Because he lost his SIM card during a trip to Ottawa', 'Parce qu’il a perdu sa carte SIM lors d’un voyage à Ottawa'),
          b('Because the company already sent him a letter lowering his bill by $8', 'Parce que l’entreprise a déjà réduit sa facture de 8 $ par courrier'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Notice « tarif mensuel fixe… or je constate une hausse de huit dollars… sans aucun préavis écrit ».', 'Le mot « or » oppose la promesse de tarif fixe à la hausse imprévue de 8 $.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The organizers had to postpone the event to a later date because too few volunteers signed up.', 'Les organisateurs ont dû reporter l’événement faute d’un nombre suffisant de bénévoles.'),
          b('The organizers cancelled the event forever because too many volunteers arrived.', 'Les organisateurs ont annulé définitivement l’événement à cause d’un trop grand nombre de bénévoles.'),
          b('The volunteers asked to hold the workshop twice a week instead of once.', 'Les bénévoles ont demandé de tenir l’atelier deux fois par semaine.'),
          b('The organizers criticized the city for refusing to provide a room.', 'Les organisateurs ont critiqué la mairie pour le manque de salle.'),
        ],
        {
          fr: 'Dans un enregistrement CO, vous entendez : « Faute d’inscriptions suffisantes, la conférence est remise à la mi-novembre. » Quelle option dit exactement la même chose ?',
          explain: b('« Faute de » = lack of; « remise à la mi-novembre » = postponed to mid-November!', 'Double synonyme typique du TEF : « faute de » = manque de, « remise à » = reportée à.'),
        },
      ),
      conj(
        'pouvoir',
        b('Present conditional (polite requests & nuanced possibilities)', 'Conditionnel présent (demandes polies et possibilités)'),
        [
          ['je', 'pourrais'],
          ['tu', 'pourrais'],
          ['il / elle', 'pourrait'],
          ['nous', 'pourrions'],
          ['vous', 'pourriez'],
          ['ils / elles', 'pourraient'],
        ],
        {
          given: [0, 4],
          explain: b('Notice the double -rr- in stem pourr- + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', 'Attention aux deux r du radical pourr- suivis des terminaisons de l’imparfait.'),
        },
      ),
      gap(
        P.completeText,
        '___ de temps pour vérifier le contrat, plusieurs clients acceptent des frais cachés. ___, une lecture attentive ___ éviter bien des litiges.',
        [['Faute'], ['Toutefois'], ['pourrait']],
        {
          choices: [
            ['Faute', 'Grâce', 'Malgré'],
            ['Toutefois', 'D’abord', 'Ensuite'],
            ['pourrait', 'pouvait', 'peut'],
          ],
          explain: b('« Faute de temps » (for lack of time) + « Toutefois » (however) + polite conditional « pourrait éviter » (could prevent).', '« Faute de temps », « Toutefois » et le conditionnel d’atténuation « pourrait éviter ».'),
        },
      ),
      dict(
        'Toutefois, faute de places disponibles, la réunion est reportée à jeudi matin.',
        {
          voice: 'f',
          hint: b('Watch « faute de places » (plural) and feminine agreement « reportée ».', 'Attention au pluriel « places » et à l’accord féminin « reportée ».'),
        },
      ),
      ord(
        P.order,
        'Nous vous recommandons vivement d’emprunter les transports en commun.',
        {
          tr: b('We strongly recommend that you take public transit.', 'Nous vous recommandons vivement d’emprunter les transports en commun.'),
          extra: ['jamais'],
          explain: b('Subject (Nous) + pronoun (vous) + verb (recommandons) + adverb (vivement) + infinitive phrase.', 'Sujet + pronom + verbe + adverbe + d’emprunter + complément.'),
        },
      ),
    ],
    [
      b('Protect your CE score with checkpoints: Q15 by 15 min, Q30 by 40 min, leaving 5 min to verify every answer.', 'Protégez votre score CE par des repères stricts : Q15 à 15 min, Q30 à 40 min, 5 min de contrôle final.'),
      b('Expect synonym paraphrases in both CE and CO (faute de = manque de, remettre = reporter).', 'Cherchez les équivalents synonymiques en CE et CO plutôt que la répétition du mot exact.'),
      b('Use the double-r conditional stem pourr- (pourrait / pourriez) to sound measured in both EO and EE.', 'Maîtrisez le conditionnel en deux r (pourrait, pourriez) pour formuler demandes et hypothèses avec nuance.'),
    ],
    [
      ['une infolettre', b('a newsletter (Canadian French)', 'bulletin d’information envoyé par courriel aux membres')],
      ['la téléphonie mobile', b('mobile phone service', 'service de téléphone cellulaire / portable')],
      ['sans préavis', b('without prior notice', 'sans avoir averti le client à l’avance')],
      ['rétablir', b('to restore / bring back', 'remettre en place un montant ou service initial')],
      ['un litige', b('a dispute / formal disagreement', 'désaccord officiel sur un contrat ou une facture')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-03-l3-eo-canada-sec-a-b', 'tef26-tr-03-l3-eo-canada-sections-a-et-b'],
    b('TEF Canada Oral: Sec A 10-Question Flow & Sec B Pushback', 'EO Canada : enchaîner en Sec A et convaincre en Sec B'),
    b('Build fluency across the full 15-minute recorded TEF Canada Oral: chain ~10 open questions in Section A and defend an idea warmly in Section B.', 'Gagner en aisance sur les 15 minutes d’EO Canada : enchaîner ~10 questions ouvertes en Section A et défendre un choix avec chaleur en Section B.'),
    [
      b('Avoid yes/no dead-end questions in TEF Canada Section A by chaining open follow-ups', 'Éviter les questions fermées en Section A grâce aux relances ouvertes et enchaînées'),
      b('Handle skeptical Canadian workplace and winter-commute objections naturally in Section B', 'Répondre naturellement aux objections climatiques ou professionnelles en Section B'),
      b('Use natural spoken transitions (Justement, D’un autre côté, On ne risque rien à…)', 'Employer des charnières orales fluides comme Justement, D’un autre côté et On ne risque rien à…'),
    ],
    13,
    [
      card(
        b('Breaking the B1 ceiling in TEF Canada’s 15-minute recorded Oral', 'Dépasser le plafond B1 pendant les 15 minutes d’EO Canada'),
        b(
          'Your 15-minute TEF Canada Speaking session is **recorded for double-marking**. Here is what separates NCLC 5-6 from NCLC 7:\n• **Section A (5 min)**: Aim for **8 to 10 logical, varied questions** without repeating printed ad details. Group related points (*Quel est le tarif, et est-ce que l’assurance est incluse ?*) and react naturally (*C’est raisonnable, merci !*).\n• **Section B (10 min)**: Present the offer to your friend using **tu** in **45-60 seconds**, then respond energetically to **multiple excuses** without sounding angry or repetitive.',
          'Votre épreuve orale de 15 minutes est **enregistrée pour une double correction**. Ce qui fait grimper la note de NCLC 5 vers NCLC 6-7 :\n• **Section A (5 min)** : posez **8 à 10 questions variées et logiques** sans relire l’affiche. Réagissez après chaque réponse et rebondissez.\n• **Section B (10 min)** : présentez l’idée à votre ami avec **tu** en **45-60 secondes**, puis répondez avec naturel à toutes ses hésitations sans vous fâcher.',
        ),
      ),
      flash(
        b('Spoken French bridge expressions for EO', 'Tournures orales naturelles pour l’EO Canada'),
        [
          ['Justement, c’est l’occasion de…', b('Precisely, it’s a chance to…', 'rebondit sur la remarque de l’ami')],
          ['D’un autre côté', b('On the other hand', 'introduit un point d’équilibre')],
          ['Pour être franc / franche', b('To be honest', 'donne un ton authentique et spontané')],
          ['Cela nous permettrait de…', b('That would allow us to…', 'met en avant un bénéfice concret')],
          ['On ne risque rien à essayer.', b('There’s zero risk in trying.', 'rassure sans forcer')],
          ['Tu vois ce que je veux dire ?', b('Do you see what I mean?', 'maintient l’échange interactif en Section B')],
        ],
      ),
      doc(
        DOC_MONTREAL_COOP,
        b('What should you ask in Section A that is NOT printed on the Montréal co-op flyer?', 'Que devez-vous demander en Section A qui N’EST PAS imprimé sur l’affiche montréalaise ?'),
        [
          b('The weekend pass price, exact Saturday trial time, and what happens in winter or rain', 'Le tarif de la passe fin de semaine, l’heure exacte de l’essai samedi et le fonctionnement l’hiver ou par pluie'),
          b('Which city and park host Saturday’s trial session', 'Dans quelle ville et quel parc a lieu la séance d’essai'),
          b('Whether members have to buy their own vehicle first', 'Si les membres doivent acheter leur propre voiture d’abord'),
          b('Who the target audience of the weekend pass is', 'À qui s’adresse la formule fin de semaine'),
        ],
        {
          timer: 35,
          explain: b('Montréal, Parc Lafontaine, Saturday, and zero purchase fee are printed; price, clock hours, and winter conditions are ideal Section A questions!', 'Montréal, parc Lafontaine, samedi et absence de frais d’achat sont écrits : demandez le prix, l’heure et les conditions hivernales !'),
        },
      ),
      hear(
        'Franchement, une passe de vélo et d’auto partagée à Montréal, ça paraît sympa sur papier, mais en novembre il fait déjà froid et il pleut tout le temps ! En plus, j’ai peur qu’il n’y ait jamais de voiture disponible près de chez moi quand j’en aurai besoin.',
        b('What two practical doubts does your friend voice about the Montréal mobility pass?', 'Quelles deux craintes concrètes votre ami formule-t-il sur la passe mobilité à Montréal ?'),
        [
          b('Cold rainy November weather for cycling and fear of no shared cars available nearby when needed', 'Le froid et la pluie de novembre pour le vélo, et la crainte de manquer de voitures près de chez lui'),
          b('He already owns three electric cars and hates cycling in summer', 'Il possède déjà trois voitures électriques et déteste le vélo en été'),
          b('Parc Lafontaine is completely closed on weekends all year round', 'Le parc Lafontaine est fermé toutes les fins de semaine de l’année'),
          b('He refuses to pay any membership fee even if the first trial is free', 'Il refuse tout essai gratuit par manque d’intérêt pour l’environnement'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('In Section B, answer BOTH objections: shared cars cover rainy/cold November days, and you can check live availability on the co-op map!', 'Répondez aux deux points : les voitures partagées compensent la pluie de novembre et la carte indique les véhicules libres.'),
        },
      ),
      dlg(
        b('Section A Call: Vancouver Bilingual Networking & Career Center', 'Appel Section A : Centre de réseautage francophone à Vancouver'),
        b('Call M. Gagnon at a Vancouver Francophone career center to ask missing schedule, fee, and certification details using vous.', 'Appelez M. Gagnon au centre carrière francophone de Vancouver pour obtenir horaires, tarif et attestation au vouvoiement.'),
        [['Vous', 'f'], ['M. Gagnon', 'm2']],
        [
          [0, { options: ['Allô, bonjour Monsieur ! Je vous appelle au sujet de vos ateliers d’insertion professionnelle en français. Auriez-vous deux minutes ?', 'Salut Gagnon, c’est gratuit ton truc à Vancouver ?', 'Je veux venir demain matin, donne l’adresse vite.'], explain: b('Polite phone greeting with vous + clear subject + availability check.', 'Accueil poli au vouvoiement avec objet précis et question sur la disponibilité.') }],
          [1, 'Allô, bonjour Madame ! Oui bien sûr, je vous écoute avec plaisir.', 'Hello Madam! Yes of course, go ahead.'],
          [0, { options: ['Merci ! Pouvez-vous me préciser à quels horaires ont lieu les rencontres et s’il y a des frais d’inscription ?', 'Les ateliers sont en français à Vancouver ?', 'Est-ce que je dois quitter mon emploi actuel ?'], explain: b('Ask two logical missing details (clock times + registration fee) clearly.', 'Posez deux questions concrètes sur les horaires précis et les frais.') }],
          [1, 'Nous nous réunissons le mercredi de dix-huit heures à vingt heures, et l’inscription coûte vingt-cinq dollars pour toute la session d’automne.', 'We meet Wednesdays from 6:00 to 8:00 p.m., and registration is $25 for the entire fall session.'],
          [0, { options: ['D’accord, c’est très abordable ! Et délivrez-vous une attestation de participation ou un suivi individuel de CV ?', 'Vingt-cinq dollars ! Je suis pauvre, salut !', 'Quel jour avez-vous dit déjà ?'], explain: b('React positively (« c’est très abordable ») and chain a strong workplace follow-up question (certificate / CV coaching).', 'Réagissez positivement puis rebondissez sur une vraie question pratique (attestation / suivi CV).') }],
          [1, 'Oui, chaque participant bénéficie d’une relecture individuelle de CV et reçoit une attestation en fin de parcours.', 'Yes, each participant gets an individual CV review and receives a certificate at the end.'],
          [0, { options: ['C’est parfait, merci beaucoup Monsieur pour ces renseignements très clairs. Bonne journée !', 'Ok merci ciao !', 'Est-ce qu’il y a une relecture de CV ?'], explain: b('Warm, concise polite closing using vous.', 'Clôture polie, naturelle et sans répétition.') }],
        ],
        true,
      ),
      dlg(
        b('Section B Debate: Persuading Hugo on an Inter-Provincial Bilingual Project', 'Échange Section B : motiver Hugo pour un projet bilingue à Ottawa'),
        b('Convince your coworker Hugo (use tu!) to join a short bilingual team project in Ottawa despite his hesitation.', 'Encouragez votre collègue Hugo (utilisez tu !) à rejoindre un court projet bilingue à Ottawa malgré ses réticences.'),
        [['Vous', 'f'], ['Hugo', 'm']],
        [
          [0, { options: ['Salut Hugo ! Tu sais que la direction cherche deux volontaires pour coordonner le projet bilingue avec Ottawa ? J’ai pensé à toi tout de suite, ça te dirait qu’on postule ensemble ?', 'Bonjour Monsieur Hugo, veuillez lire la note officielle du directeur.', 'Si tu ne postules pas aujourd’hui, tu n’auras jamais de promotion.'], explain: b('Friendly colleague hook with tu, personal compliment, and collaborative invite (« ensemble »).', 'Accroche complice au tutoiement, valorisation de l’ami et proposition d’équipe.') }],
          [1, 'Pour être franc, ça m’intéresse, mais j’ai peur que mon français ne soit pas encore assez rapide en réunion et je ne veux pas négliger mes tâches actuelles.', 'To be honest, it interests me, but I’m worried my French isn’t fast enough in meetings and I don’t want to neglect my current tasks.'],
          [0, { options: ['Je comprends tout à fait, j’avais la même crainte au début ! Mais justement, c’est un projet en binôme donc on se complète, et la cheffe libère une demi-journée par semaine pour éviter la surcharge.', 'Mais non, ton français est nul uniquement quand tu stresses, viens quand même !', 'Bon d’accord, je vais proposer le projet à quelqu’un d’autre alors.'], explain: b('Acknowledge his fear empathetically, reframe teamwork (« en binôme »), and solve workload worry (« demi-journée libérée »)!', 'Reconnaissez sa crainte, valorisez le binôme et rassurez sur la charge de travail.') }],
          [1, 'Ah, si on travaille en binôme avec une demi-journée dédiée par semaine, là je suis vraiment partant ! On en parle à la responsable demain matin ?', 'Oh, if we work in pairs with half a day set aside per week, then I’m definitely in! Shall we talk to the manager tomorrow morning?'],
        ],
        false,
      ),
      sort(
        b('Sort each Section A question into Open / Rich B1 Question or Closed / Dead-End A1 Question.', 'Classez chaque question de Section A : Question ouverte / riche B1 ou Question fermée / sèche.'),
        [b('Open / Rich B1 Question', 'Question ouverte / riche B1'), b('Closed / Dead-End Question', 'Question fermée / sèche')],
        [
          ['Quels documents faut-il fournir et dans quel délai reçoit-on la réponse ?', 0],
          ['Est-ce que c’est cher ?', 1],
          ['Comment fonctionne l’inscription si je travaille en soirée cette semaine ?', 0],
          ['C’est mardi ?', 1],
          ['Quelles garanties proposez-vous en cas d’annulation météo ?', 0],
          ['Vous êtes ouvert ?', 1],
        ],
      ),
      gap(
        P.completeText,
        'Pour être ___, j’avais la même crainte. ___, travailler en binôme nous ___ de progresser sans pression.',
        [['franc'], ['Justement'], ['permettrait']],
        {
          choices: [
            ['franc', 'rapide', 'cher'],
            ['Justement', 'Malheureusement', 'Jamais'],
            ['permettrait', 'permettais', 'permettront'],
          ],
          explain: b('Spoken opener « Pour être franc » + pivot « Justement » + conditional « permettrait ».', 'Tournure orale fluide : Pour être franc + Justement + conditionnel « permettrait ».'),
        },
      ),
      say(
        'Pouvez-vous me préciser si l’assurance est incluse et comment se passe la réservation ?',
        b('Could you tell me whether insurance is included and how booking works?', 'Pouvez-vous me préciser si l’assurance est incluse et comment se passe la réservation ?'),
        { tip: b('Chain the two halves naturally with a brief pause before « et ».', 'Liez les deux questions poliment avec une courte respiration avant « et ». ') },
      ),
      say(
        'Justement, travailler en binôme nous permettrait de partager la charge et de pratiquer ensemble !',
        b('Precisely, working as a pair would allow us to share the load and practice together!', 'Justement, travailler en binôme nous permettrait de partager la charge et de pratiquer ensemble !'),
        { tip: b('Sound collaborative and upbeat on « partager » and « ensemble ».', 'Gardez une voix enthousiaste et chaleureuse sur « partager » et « ensemble ». ') },
      ),
      ord(
        P.order,
        'On ne risque rien à essayer une seule séance ensemble.',
        {
          tr: b('There is no risk in trying one single session together.', 'On ne risque rien à essayer une seule séance ensemble.'),
          extra: ['jamais'],
          explain: b('Idiomatic structure: « On ne risque rien à + infinitive » + object + « ensemble ».', 'Expression orale utile : « On ne risque rien à » + infinitif + complément.'),
        },
      ),
    ],
    [
      b('In Section A, replace choppy yes/no queries with chained open questions (Quels… / Comment… / Dans quel délai…).', 'En Section A, remplacez les petites questions fermées par des questions ouvertes enchaînées.'),
      b('In Section B, match your friend’s pace, validate their hesitation, and propose low-risk teamwork.', 'En Section B, écoutez le frein de votre ami et proposez un essai sans risque ni pression.'),
      b('Oral expressions like Pour être franc, Justement, and Cela nous permettrait de instantly sound natural.', 'Des tournures comme Pour être franc, Justement et Cela nous permettrait de donnent du naturel dès B1.'),
    ],
    [
      ['l’autopartage (m.)', b('car-sharing / shared car network', 'service de location de voitures en libre-service pour de courts trajets')],
      ['abordable', b('affordable / reasonably priced', 'dont le prix reste accessible')],
      ['en binôme', b('in pairs / as a two-person team', 'à deux personnes qui collaborent sur un même projet')],
      ['la surcharge de travail', b('work overload / excessive workload', 'trop grand volume de tâches en même temps')],
      ['l’insertion professionnelle (f.)', b('career entry / job integration', 'accès durable au marché du travail')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-03-l4-ee-bridge-200-words', 'tef26-tr-03-l4-atelier-ee-cap-200-mots'],
    b('TEF Writing Workshop: Hitting 205+ Words in Section B', 'Atelier EE : franchir le cap des 205 mots en Section B'),
    b('Clear the 200-word TEF Canada Section B hurdle every time: build a 4-paragraph reader letter with concrete examples and a polite refutation.', 'Franchir à coup sûr le seuil des 200 mots en EE Section B grâce à un plan en 4 paragraphes, des exemples concrets et une réfutation polie.'),
    [
      b('Divide the 60-minute EE paper cleanly (20m Section A / 40m Section B) without word-count panic', 'Répartir efficacement les 60 minutes d’EE (20 min Sec A / 40 min Sec B) sans stress de longueur'),
      b('Develop each Section B point with a realistic consequence so every paragraph hits 40-50 words', 'Développer chaque argument avec une conséquence concrète pour atteindre 40-50 mots par bloc'),
      b('Write a complete 205-260 word TEF Canada reader letter on meeting-free Fridays', 'Rédiger une lettre au rédacteur complète de 205 à 260 mots sur le vendredi sans réunion'),
    ],
    13,
    [
      tip(
        b('How to cross 205+ words cleanly in TEF Canada Section B (40 min)', 'Comment dépasser 205 mots sans remplissage en EE Section B (40 min)'),
        b(
          'In **TEF Canada EE (60 minutes total)**, give **20 min max** to Section A (*80+ words*) and **40 full minutes** to Section B (*200+ words*; aim for **215-245 words**). B1 candidates fall short of 200 words when they write only 1 sentence per point. Use this **4-paragraph target**:\n1. **Salutation + Context + Thesis** (~45 words)\n2. **Argument 1 + Real-World Consequence** (~45 words)\n3. **Argument 2 + Concrete Workplace Example** (~45 words)\n4. **Refutation (*Certes… Toutefois*) + Conclusion & Sign-Off** (~75 words)',
          'En **EE du TEF Canada (60 minutes)**, consacrez **20 min max** à la Section A (*80+ mots*) et **40 min** à la Section B (*200+ mots* ; visez **215-245 mots**). Pour ne jamais rester bloqué sous les 200 mots, appliquez ce **gabarit en 4 blocs** :\n1. **Appel + Contexte + Thèse** (~45 mots)\n2. **Argument 1 + Conséquence concrète** (~45 mots)\n3. **Argument 2 + Exemple réel** (~45 mots)\n4. **Réfutation (*Certes… Toutefois*) + Conclusion et formule finale** (~75 mots).',
        ),
      ),
      card(
        b('Why arguments stall at 140 words, and how one "So what?" sentence fixes it', 'Pourquoi un texte bloque à 140 mots et comment l’étoffer utilement'),
        b(
          'Never repeat the same adjective twice. Expand every argument by answering **"What happens in daily life if we do this?"**:',
          'Évitez le remplissage. Développez chaque idée en répondant à : **« Que se passe-t-il concrètement au quotidien ? »** :',
        ),
        {
          table: {
            head: [b('Step', 'Étape'), b('Thin 14-word B1 draft', 'Ébauche trop courte (14 mots)'), b('Expanded 40-word bridge paragraph', 'Paragraphe développé (40 mots)')],
            rows: [
              [b('Arg 1', 'Arg 1'), 'D’abord, moins de réunions aide à travailler plus vite au bureau.', 'En premier lieu, la suppression des réunions du vendredi permettrait aux employés de terminer leurs dossiers complexes sans interruption constante. Les appels répétés fragmentent l’attention et obligent souvent le personnel à rattraper son retard en fin de journée.'],
              [b('Refutation', 'Réfutation'), 'Certes, des chefs veulent parler le vendredi, mais on peut écrire.', 'Certes, certains gestionnaires craignent que la communication devienne plus lente avant la fin de semaine. Toutefois, rien n’empêche de régler une question urgente par un court message écrit ou un appel de cinq minutes.'],
            ],
          },
        },
      ),
      doc(
        DOC_PRESS_MEETING_FREE_FRIDAY,
        b('Which plan ensures a complete, persuasive TEF Canada Section B reader letter?', 'Quel plan garantit une lettre au rédacteur complète et convaincante pour le TEF Canada ?'),
        [
          b('Formal greeting -> Clear stance -> 2 developed workplace benefits -> Anticipated manager objection + refutation -> Conclusion & polite closing', 'Appel formel -> Position nette -> 2 bénéfices illustrés -> Objection d’un gestionnaire + réfutation -> Conclusion et formule polie'),
          b('Casual greeting -> List of 6 short one-line opinions -> Immediate signature without refutation', 'Salut amical -> Liste de 6 phrases courtes sans lien -> Signature directe sans réfutation'),
          b('Three paragraphs summarizing the newspaper prompt word-for-word -> Personal anecdote about vacation', 'Trois paragraphes qui recopient le sujet mot pour mot -> Souvenir de vacances'),
          b('Single 210-word paragraph with no line breaks and informal exclamation marks', 'Un seul bloc de 210 mots sans alinéa avec beaucoup de points d’exclamation'),
        ],
        {
          timer: 35,
          explain: b('Reader letters require formal press greeting/sign-off, paragraph structure, 2-3 developed arguments, and explicit counter-argument refutation.', 'La lettre au rédacteur exige formule formelle, paragraphes aérés, arguments illustrés et réfutation d’une objection.'),
        },
      ),
      mc(
        P.best,
        [
          b('Certes, certains gestionnaires craignent que les échanges deviennent plus lents ; toutefois, un court message écrit suffit en cas d’urgence.', 'Certes, certains gestionnaires craignent que les échanges deviennent plus lents ; toutefois, un court message écrit suffit en cas d’urgence.'),
          b('Les gestionnaires qui aiment les réunions n’ont vraiment rien compris au travail moderne.', 'Les gestionnaires qui aiment les réunions n’ont vraiment rien compris au travail moderne.'),
          b('Il n’y a absolument aucun inconvénient à interdire toute conversation le vendredi.', 'Il n’y a absolument aucun inconvénient à interdire toute conversation le vendredi.'),
          b('En plus, j’aime bien rester chez moi le vendredi pour cuisiner tranquille.', 'En plus, j’aime bien rester chez moi le vendredi pour cuisiner tranquille.'),
        ],
        {
          fr: 'Quelle phrase rédige le mieux la réfutation polie d’une objection dans une lettre au rédacteur ?',
          explain: b('Acknowledges managers’ concern calmly with « Certes » and resolves it constructively with « toutefois ».', 'Reconnaît posément la crainte avec « Certes » et propose une solution réaliste après « toutefois ».'),
        },
      ),
      conj(
        'obtenir',
        b('Present tense (expressing work/service outcomes)', 'Présent (exprimer des résultats concrets au travail)'),
        [
          ['j’', 'obtiens'],
          ['tu', 'obtiens'],
          ['il / elle', 'obtient'],
          ['nous', 'obtenons'],
          ['vous', 'obtenez'],
          ['ils / elles', 'obtiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like tenir: stem obtien- in singular, obten- for nous/vous, and double -nn- (obtiennent) for ils/elles.', 'Modèle de tenir : obtiens / obtient au singulier, obtenons / obtenez, et double n dans obtiennent.'),
        },
      ),
      gap(
        P.completeText,
        'Monsieur le ___, j’ai lu votre article avec intérêt. ___ lieu, cette mesure réduirait le stress. ___, rien n’empêche d’envoyer un message en cas d’urgence.',
        [['Rédacteur'], ['En premier'], ['Toutefois']],
        {
          choices: [
            ['Rédacteur', 'Ami', 'Voisin'],
            ['En premier', 'Au dernier', 'Ensuite'],
            ['Toutefois', 'Puisque', 'Grâce à'],
          ],
          explain: b('Press letter salutation « Monsieur le Rédacteur », clear opening ordinal « En premier lieu », and refutation pivot « Toutefois ».', 'Appel de presse « Monsieur le Rédacteur », amorce « En premier lieu » et charnière de réfutation « Toutefois ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['Monsieur le Rédacteur,', b('Dear Editor, (male / generic)', 'formule d’ouverture classique d’une lettre au journal')],
          ['En premier lieu,', b('In the first place / First,', 'introduit le premier argument structuré')],
          ['le travail de fond', b('deep / focused work', 'tâches complexes exigeant concentration et calme')],
          ['rattraper son retard', b('to catch up on delayed tasks', 'finir un travail qui avait pris du retard')],
          ['Veuillez agréer mes salutations distinguées.', b('Yours sincerely, (formal closing)', 'formule finale polie en fin de lettre')],
        ],
      ),
      ord(
        P.order,
        'Cette réforme moderne mérite pleinement d’être testée pendant six mois.',
        {
          tr: b('This modern reform fully deserves to be tested for six months.', 'Cette réforme moderne mérite pleinement d’être testée pendant six mois.'),
          extra: ['jamais'],
          explain: b('Subject (Cette réforme moderne) + verb (mérite) + adverb (pleinement) + passive infinitive (d’être testée) + duration.', 'Sujet + verbe + adverbe + infinitif passif + durée.'),
        },
      ),
      dict(
        'En deuxième lieu, les employés répondraient avec plus de précision aux demandes urgentes.',
        {
          voice: 'm2',
          hint: b('Watch conditional -aient in répondraient and plural « demandes urgentes ».', 'Attention au conditionnel pluriel « répondraient » et à l’accord de « demandes urgentes ».'),
        },
      ),
      sort(
        b('Sort each phrase into Appropriate Formal Reader Letter or Casual / Off-Register.', 'Classez chaque tournure : Lettre formelle au journal ou Registre familier à éviter.'),
        [b('Formal Reader Letter', 'Lettre formelle au journal'), b('Casual / Off-Register', 'Registre familier à éviter')],
        [
          ['J’ai lu avec beaucoup d’intérêt votre récent article.', 0],
          ['Salut le journal, votre idée est trop cool !', 1],
          ['Certes, certains gestionnaires craignent un ralentissement ; toutefois…', 0],
          ['Moi franchement j’aime pas les chefs qui parlent tout le temps.', 1],
        ],
      ),
      write(
        b('Guided Writing: TEF Canada Section B Reader Letter (205-260 words)', 'Atelier écrit : lettre au rédacteur TEF Canada Section B (205-260 mots)'),
        b(
          'Read the prompt:\n*"Une grande municipalité canadienne envisage de supprimer toutes les réunions en personne le vendredi afin d’instaurer une journée obligatoire de travail individuel sans réunion. Qu’en pensez-vous ?"*\n\nWrite a complete 205-260 word letter to the editor with a formal greeting, clear stance, 2 developed arguments, 1 anticipated objection + refutation (Certes / Toutefois), and a formal closing.',
          'Lisez le sujet :\n*« Une grande municipalité canadienne envisage de supprimer toutes les réunions en personne le vendredi afin d’instaurer une journée obligatoire de travail individuel sans réunion. Qu’en pensez-vous ? »*\n\nRédigez une lettre au rédacteur complète de 205 à 260 mots : formule d’appel, thèse claire, 2 arguments développés, 1 réfutation (Certes / Toutefois), conclusion et formule de politesse.',
        ),
        205,
        260,
        [
          b('Includes formal newspaper salutation and closing (Monsieur le Rédacteur / salutations distinguées)', 'Contient appel et formule finale formels adaptés au courrier des lecteurs'),
          b('Develops 2 concrete arguments with real workplace consequences (En premier lieu / En deuxième lieu)', 'Développe 2 arguments illustrés par leurs conséquences au travail'),
          b('Refutes a counter-argument calmly (Certes / Toutefois) and lands between 205 and 260 words', 'Réfute une objection avec Certes / Toutefois en respectant 205 à 260 mots'),
        ],
        'Monsieur le Rédacteur,\n\nJ’ai lu avec beaucoup d’intérêt votre récent article sur le projet municipal d’instaurer un vendredi sans réunion pour les employés de la ville. À mon avis, cette initiative serait très bénéfique pour la productivité et le bien-être des équipes, à condition de conserver quelques règles simples en cas d’urgence.\n\nEn premier lieu, la suppression des réunions du vendredi permettrait aux employés de terminer leurs dossiers complexes sans interruption constante. Comme chacun le sait, les appels répétés fragmentent l’attention et obligent souvent le personnel à rattraper son retard en fin de journée ou pendant la fin de semaine.\n\nEn deuxième lieu, une journée consacrée au travail de fond réduirait fortement le stress professionnel. Les équipes disposeraient enfin d’un moment calme pour préparer la semaine suivante et répondre avec plus de précision aux demandes urgentes des citoyens locaux tout au long de l’année.\n\nCertes, certains gestionnaires craignent que la communication entre services devienne plus lente avant le week-end. Toutefois, rien n’empêche de régler une question urgente par un court message écrit ou un appel de cinq minutes si une situation imprévue survient.\n\nEn conclusion, adopter un vendredi sans réunion représente une réforme moderne, réaliste et efficace qui mérite pleinement d’être testée pendant six mois dans tous les services administratifs de notre grande ville.\n\nVeuillez agréer, Monsieur le Rédacteur, mes salutations distinguées.\n\nJulien Tremblay',
        {
          phrases: ['Monsieur le Rédacteur,', 'En premier lieu,', 'En deuxième lieu,', 'Certes,', 'Toutefois,', 'En conclusion,', 'Veuillez agréer,'],
          modelNote: b('Notice how each paragraph hits ~40-50 words naturally by explaining real daily consequences, putting the full letter cleanly around 225 words without filler.', 'Chaque paragraphe atteint naturellement 40 à 50 mots grâce aux conséquences concrètes au bureau, dépassant nettement le seuil des 200 mots sans remplissage.'),
        },
      ),
    ],
    [
      b('Reserve 40 full minutes of your 60-minute TEF Canada EE session for Section B so you comfortably exceed 205 words.', 'Gardez 40 minutes entières sur les 60 d’EE pour la Section B afin de dépasser aisément les 205 mots.'),
      b('Expand every argument with a concrete workplace consequence instead of adding fluff or copying the prompt.', 'Développez chaque argument par son impact concret plutôt que par des répétitions.'),
      b('Always include one explicit objection + calm refutation (Certes… Toutefois…) to break past the B1 writing ceiling.', 'Ajoutez systématiquement une objection anticipée et sa réfutation (Certes… Toutefois…) pour viser le haut du palier B1-B2.'),
    ],
    [
      ['la productivité', b('productivity / output quality', 'efficacité et qualité du travail accompli')],
      ['fragmenter l’attention', b('to break / scatter focus', 'couper la concentration en petits morceaux')],
      ['instaurer', b('to introduce / establish a rule', 'mettre en place une nouvelle organisation')],
      ['imprévu(e)', b('unexpected / unforeseen', 'qui arrive sans avoir été annoncé à l’avance')],
      ['un gestionnaire', b('a manager / supervisor (Canadian French)', 'responsable d’équipe ou de service')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-03-l5-graded-nclc56-bridge-exam', 'tef26-tr-03-l5-devoir-note-nclc-5-6'],
    b('Graded TEF Assignment: NCLC 5-6 Readiness Check', 'Devoir noté type TEF : validation palier NCLC 5-6'),
    b('Pass a graded 4-skill TEF Canada check covering Vancouver bilingual service rules, single-play Radio-Canada & HR audio, future tense, dictation, and a Section A call.', 'Réussir un devoir noté TEF Canada complet : avis bilingue de Vancouver, écoutes uniques radio et travail, stratégie NCLC 5-6, futur, dictée et appel Section A.'),
    [
      b('Solve timed TEF Canada Reading and single-play Listening items on Canadian public and workplace themes', 'Réussir des questions chronométrées de CE et de CO canadiennes à écoute unique'),
      b('Spot exam-day pacing, zero-penalty, and bottleneck principles accurately', 'Maîtriser le rythme d’examen, l’absence de pénalité et la gestion du point faible'),
      b('Complete a fluent Section A inquiry with a Montréal coworking hub and deliver a structured spoken argument', 'Mener un appel Section A fluide à Montréal et formuler une conclusion orale structurée'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: TEF Canada NCLC 5-6 Readiness Mock', 'Devoir noté type TEF : validation TEF Canada NCLC 5-6'),
        b(
          '**TEF Canada Protocol**: Complete **8 timed graded tasks** across Reading (CE), single-play Listening (CO), exam-strategy diagnostics, grammar connectors, future conjugation, and dictation, then complete the **capstone Section A audio call** with a Montréal coworking hub and deliver your final spoken bridge summary. Zero guessing penalty on MCQs!',
          '**Protocole TEF Canada** : réalisez d’abord les **8 exercices notés sous chrono** (lecture CE, écoutes uniques CO, stratégie d’épreuve, connecteurs, futur simple et dictée), puis menez l’**appel audio de synthèse en Section A** avec un espace de cotravail à Montréal avant votre conclusion orale.',
        ),
      ),
      doc(
        DOC_VANCOUVER_MEMO,
        b('Timed CE Check: According to the Vancouver public notice, when is a French-speaking clerk guaranteed WITHOUT an appointment?', 'Sous chrono CE : selon l’avis de Vancouver, quand un agent francophone est-il garanti SANS rendez-vous ?'),
        [
          b('Only on Wednesday and Friday mornings from 9:00 a.m. to 12:30 p.m. for urgent walk-in files', 'Uniquement le mercredi et le vendredi matin de 9 h 00 à 12 h 30 pour les dossiers urgents sans rendez-vous'),
          b('Every weekday from Monday to Friday all day long in all three offices', 'Tous les jours du lundi au vendredi toute la journée sans exception'),
          b('Only online after booking at least three weeks in advance', 'Uniquement en ligne après avoir réservé trois semaines avant'),
          b('Every Saturday morning starting September 1', 'Tous les samedis matin à partir du 1er septembre'),
        ],
        {
          timer: 45,
          explain: b('Distinguish the two cases: WITH appointment (3 new offices), vs WITHOUT appointment (« sans rendez-vous » -> Wed & Fri 9:00-12:30 only!).', 'Distinguez l’accueil sur rendez-vous de l’accueil urgent sans rendez-vous (mercredi et vendredi matin seulement).'),
        },
      ),
      hear(
        'Selon une récente étude économique publiée à Ottawa, près de quarante pour cent des entreprises technologiques recrutent désormais des employés francophones vivant à l’extérieur du Québec. Toutefois, plusieurs candidats perdent des occasions d’emploi faute d’aisance lors des appels téléphoniques spontanés.',
        b('Timed CO Check: What stops several qualified Francophone applicants from getting hired outside Québec?', 'Sous chrono CO : qu’est-ce qui freine plusieurs candidats francophones hors Québec ?'),
        [
          b('A lack of ease during spontaneous telephone interviews and calls', 'Un manque d’aisance lors des appels téléphoniques spontanés'),
          b('Tech companies outside Québec no longer hire French-speaking staff', 'Les entreprises technologiques hors Québec ne recrutent plus de francophones'),
          b('Candidates refuse to accept salaries higher than forty percent above average', 'Les candidats refusent les emplois bien payés'),
          b('All interviews now require ten years of living in Ottawa first', 'Toutes les entrevues exigent dix ans de résidence préalable à Ottawa'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Listen past the positive opening statistic to « Toutefois, plusieurs candidats perdent des occasions… faute d’aisance lors des appels téléphoniques spontanés ».', 'Après « Toutefois », le vrai frein est nommé : le manque d’aisance lors des appels spontanés.'),
        },
      ),
      hear(
        'Attention à tout le personnel de l’entrepôt : à partir de lundi prochain, le port du gilet réfléchissant devient obligatoire dès l’entrée sur le quai de chargement, y compris pour les visites rapides. Des gilets neufs vous seront remis gratuitement à l’accueil vendredi après-midi.',
        b('Timed CO Check: What change takes effect next Monday at the warehouse?', 'Sous chrono CO : quelle règle entre en vigueur lundi prochain à l’entrepôt ?'),
        [
          b('Everyone must wear a reflective vest as soon as they step onto the loading dock, even for brief visits', 'Chacun devra porter un gilet réfléchissant dès l’entrée sur le quai de chargement, même pour un court passage'),
          b('Workers must buy their own vests at a store before Friday afternoon', 'Les employés doivent acheter leur gilet en magasin avant vendredi'),
          b('Only forklift drivers need to wear vests during nighttime shifts', 'Seuls les conducteurs de chariot portent le gilet la nuit'),
          b('The loading dock will close completely starting Monday morning', 'Le quai de chargement fermera totalement lundi matin'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Catch « devient obligatoire dès l’entrée sur le quai… y compris pour les visites rapides » + free vests distributed Friday afternoon.', 'Notez : gilet obligatoire pour tous dès lundi (même visites rapides), remis gratuitement vendredi après-midi.'),
        },
      ),
      mc(
        P.best,
        [
          b('Focus targeted training on Listening (CO) using 3-second pre-reading and synonym drills, because CO is below NCLC 5 for Mobilité francophone.', 'Concentrer la préparation sur la CO avec lecture rapide et synonymes, car c’est la compétence sous NCLC 5 qui bloque le dossier.'),
          b('Spend 90% of study time on Reading (CE) to push it from NCLC 7 to NCLC 10.', 'Consacrer 90 % du temps à la CE pour passer de NCLC 7 à NCLC 10.'),
          b('Skip EO practice completely since CE already satisfies all Canadian streams.', 'Arrêter de travailler l’EO puisque la CE suffit pour tous les permis.'),
          b('Wait until the last 10 minutes of CO to go back and re-listen to missed tracks.', 'Attendre les 10 dernières minutes de CO pour réécouter les pistes ratées.'),
        ],
        {
          fr: 'Amir vise un permis Mobilité francophone (exigeant NCLC 5+ en CO et EO) : il obtient NCLC 7 en CE, NCLC 6 en EE, NCLC 6 en EO mais NCLC 4 en CO. Quelle priorité choisir ?',
          timer: 30,
          explain: b('Mobilité francophone requires NCLC 5+ in both CO and EO; NCLC 4 in CO is the exact bottleneck blocking eligibility!', 'Mobilité francophone exige NCLC 5+ en CO et EO : le NCLC 4 en CO est le verrou exact à débloquer en priorité.'),
        },
      ),
      gap(
        P.completeText,
        '___ un suivi attentif de l’équipe, le projet a respecté l’échéance. ___, la communication orale ___ encore être améliorée avant l’hiver.',
        [['Grâce à'], ['Toutefois'], ['devra']],
        {
          choices: [
            ['Grâce à', 'Faute de', 'À cause de'],
            ['Toutefois', 'D’abord', 'Ensuite'],
            ['devra', 'devait', 'devons'],
          ],
          explain: b('Positive cause (« Grâce à »), contrast (« Toutefois »), and future obligation (« devra » = will have to).', 'Cause positive « Grâce à », nuance « Toutefois » et obligation future « devra ».'),
        },
      ),
      ord(
        P.order,
        'Faute d’aisance au téléphone, plusieurs candidats manquent de belles occasions.',
        {
          tr: b('For lack of ease on the phone, several applicants miss great opportunities.', 'Faute d’aisance au téléphone, plusieurs candidats manquent de belles occasions.'),
          extra: ['jamais'],
          explain: b('Initial prepositional phrase (Faute d’aisance au téléphone,) + subject + verb + object.', 'Complément de cause en tête + sujet + verbe + complément d’objet.'),
        },
      ),
      conj(
        'savoir',
        b('Simple future (asserting confidence and readiness clearly)', 'Futur simple (affirmer ce que l’on saura faire avec assurance)'),
        [
          ['je', 'saurai'],
          ['tu', 'sauras'],
          ['il / elle', 'saura'],
          ['nous', 'saurons'],
          ['vous', 'saurez'],
          ['ils / elles', 'sauront'],
        ],
        {
          given: [0, 4],
          explain: b('Irregular future stem saur- across all six forms: saurai, sauras, saura, saurons, saurez, sauront.', 'Radical irrégulier saur- à toutes les personnes : je saurai, vous saurez.'),
        },
      ),
      dict(
        'À partir de lundi prochain, le port du badge devient obligatoire dès l’entrée.',
        {
          voice: 'f2',
          hint: b('Watch grave accents on À and dès, plus feminine agreement on obligatoire? Wait: invariable -e ending on obligatoire!', 'Attention aux accents graves de À et dès, et à l’orthographe de obligatoire.'),
        },
      ),
      dlg(
        b('Capstone TEF Canada Section A Call: Montréal Coworking Space', 'Appel final TEF Canada Section A : espace de cotravail à Montréal'),
        b('Call Mme Bélanger at a Montréal bilingual coworking hub to ask missing membership, private booth, and transit details.', 'Appelez Mme Bélanger dans un espace de cotravail à Montréal pour vérifier abonnement, cabines d’appel et accès métro.'),
        [['Vous', 'm'], ['Mme Bélanger', 'f']],
        [
          [0, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet de votre passe mensuelle de cotravail près du métro Rosemont. Vous avez deux minutes ?', 'Salut Bélanger, je veux un bureau tout de suite.', 'Est-ce que le métro est à Montréal ?'], explain: b('Polite opening with vous, specific mention of the Rosemont coworking pass, and availability check.', 'Ouverture polie au vouvoiement avec objet précis de l’appel.') }],
          [1, 'Allô, bonjour Monsieur ! Oui bien sûr, comment puis-je vous aider ?', 'Hello Sir! Yes of course, how can I help you?'],
          [0, { options: ['Merci ! Pouvez-vous me préciser quel est le tarif mensuel pour un bureau partagé et si vous disposez de cabines fermées pour mes appels clients ?', 'Est-ce que c’est près du métro Rosemont ?', 'Vous parlez français à Montréal ?'], explain: b('Combines two high-value workplace questions (price + soundproof call booths) without repeating Rosemont.', 'Deux questions concrètes et utiles : tarif mensuel et cabines insonorisées pour les appels.') }],
          [1, 'Le forfait est de deux cent vingt dollars par mois avec accès illimité, et oui, nous avons six cabines insonorisées réservables gratuitement.', 'The plan is $220 per month with unlimited access, and yes, we have six soundproof booths bookable for free.'],
          [0, { options: ['D’accord, c’est très pratique ! En outre, l’accès est-il ouvert vingt-quatre heures sur vingt-quatre, et y a-t-il un engagement minimum ?', 'Deux cent vingt dollars c’est trop cher, bye !', 'Combien de cabines avez-vous déjà ?'], explain: b('React smoothly, use connector « En outre », and chain two crucial practical questions (24/7 access + minimum term).', 'Réaction positive puis relance logique avec « En outre » sur horaires d’accès et durée d’engagement.') }],
          [1, 'Oui, votre carte magnétique ouvre les portes sept jours sur sept de six heures à vingt-trois heures, et notre formule est sans engagement.', 'Yes, your keycard opens doors seven days a week from 6 a.m. to 11 p.m., and our plan has no minimum commitment.'],
          [0, { options: ['C’est exactement ce que je cherchais, merci beaucoup pour votre accueil chaleureux et passez une excellente journée !', 'Ok merci salut !', 'Y a-t-il un engagement minimum ?'], explain: b('Confirms fit and closes politely using vous.', 'Confirme que l’offre convient et conclut avec chaleur au vouvoiement.') }],
        ],
        true,
      ),
      say(
        'En conclusion, cette mesure améliorerait la concentration ; toutefois, un court appel reste possible en cas d’urgence.',
        b('In conclusion, this measure would improve focus; however, a quick call remains possible in an emergency.', 'En conclusion, cette mesure améliorerait la concentration ; toutefois, un court appel reste possible en cas d’urgence.'),
        { tip: b('Deliver the conclusion + conditional + toutefois concession cleanly as a strong Section B wrap-up.', 'Enchaînez conclusion, conditionnel et nuance après toutefois comme en fin de Section B.') },
      ),
    ],
    [
      b('Audit your 4 TEF Canada skills continuously so no single paper stays below NCLC 5-6.', 'Surveillez régulièrement vos 4 compétences pour éviter qu’une seule épreuve ne bloque votre dossier.'),
      b('Never leave unanswered questions in CE or CO: wrong guesses incur zero penalty.', 'Ne laissez aucune question vide en CE ni en CO grâce à l’absence totale de pénalité.'),
      b('In EO Section A, ask 8-10 chained, open questions; in EO Section B, balance empathy with practical compromises.', 'En EO Section A, enchaînez 8 à 10 questions ouvertes ; en Section B, alliez écoute et solutions concrètes.'),
      b('In EE Section B, clear 205+ words cleanly via 4 structured blocks (Intro, 2 Consequences, Refutation, Conclusion).', 'En EE Section B, franchissez les 205 mots grâce aux 4 blocs structurés et à une réfutation calme.'),
    ],
    [
      ['une cabine insonorisée', b('a soundproof phone booth', 'petit espace fermé pour passer des appels au calme')],
      ['sans engagement', b('no minimum lock-in / cancel anytime', 'formule qu’on peut arrêter à tout moment sans pénalité')],
      ['un gilet réfléchissant', b('a high-visibility safety vest', 'vêtement fluo obligatoire sur les zones de chargement')],
      ['l’échéance (f.)', b('deadline / due date', 'date limite fixée pour terminer un travail')],
      ['le cotravail (coworking)', b('coworking / shared workspace', 'espace de bureaux partagés entre travailleurs indépendants')],
    ],
  ),
];

export default lessons;
