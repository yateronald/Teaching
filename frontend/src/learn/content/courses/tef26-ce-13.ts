import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Running out of time on the last twelve items is the #1 score killer in the modernized TEF Compréhension écrite (40 questions in 60 minutes, free navigation, zero negative marking). This speed-scanning clinic teaches you how to sweep Q1-14 in 12 minutes, deploy question-first visual anchors, skip time sinks without guilt, map four-paragraph articles in 15 seconds, and protect 25 minutes for high-value B2/C1 points.',
    'Manquer de temps sur les douze dernières questions reste la première cause de perte de points au TEF Compréhension écrite modernisé (40 questions en 60 minutes, navigation libre, zéro point négatif). Cet entraînement vous apprend à boucler les questions 1 à 14 en 12 minutes, à scanner par ancres visuelles, à sauter les blocages et à préserver 25 minutes pour les textes B2/C1.',
  ),
  outcomes: [
    b('Allocate your 60 minutes across all 40 TEF Reading items instead of spending 90 seconds equally', 'Répartir stratégiquement vos 60 minutes sur les 40 questions au lieu de diviser par 90 secondes uniformes'),
    b('Use question-first scanning and visual anchors (numbers, proper nouns, hormis/sauf) to locate answers fast', 'Appliquer la lecture par la question et le repérage d’ancres visuelles (chiffres, noms propres, restrictions)'),
    b('Leverage TEF free navigation and zero penalty to flag bottlenecks and return cleanly', 'Exploiter la navigation libre et l’absence de pénalité pour marquer un blocage et sécuriser les points suivants'),
    b('Map four-paragraph press and policy texts in 15 seconds so you jump directly to the answer zone', 'Cartographier un texte long en quatre paragraphes en 15 secondes pour cibler aussitôt la zone utile'),
  ],
};

const DOC_ARRETE_MUSEE_LYON: Doc = {
  look: 'notice',
  title: b('Musée des Confluences - Avis aux visiteurs', 'Musée des Confluences - Avis aux visiteurs'),
  source: b('Information d’accueil', 'Information d’accueil'),
  text: 'FERMETURE PARTIELLE EXCEPTIONNELLE\nEn raison de la maintenance annuelle des éclairages, les galeries permanentes du 2e étage restent inaccessibles du mardi 14 au vendredi 17 avril inclus.\nL’ensemble des expositions temporaires et le planétarium demeurent ouverts aux horaires habituels (10 h - 18 h). Pendant ces quatre jours, un tarif réduit unique de 7 € s’applique automatiquement à tous les billets achetés sur place comme en ligne, hormis pour les groupes scolaires déjà exonérés.',
};

const DOC_COURRIEL_RH_CONGE: Doc = {
  look: 'email',
  title: b('Direction RH - Report des congés annuels', 'Direction RH - Report des congés annuels'),
  source: b('Courriel interne à tout le personnel', 'Courriel interne à tout le personnel'),
  text: 'Objet : Rappel - Solde de congés 2025 avant le 31 mars\n\nBonjour à toutes et à tous,\nConformément à l’accord d’entreprise, jusqu’à cinq jours de congés non pris peuvent être reportés sur le premier trimestre 2026, sous réserve d’une validation écrite de votre responsable hiérarchique déposée sur le portail RH avant le 15 février.\nPassé cette date, aucun report manuel ne sera traité, sauf arrêt maladie prolongé ou congé parental dûment justifié.',
};

const DOC_RAPPORT_MOBILITE_SCAN: Doc = {
  look: 'page',
  title: b('Ville de Strasbourg - Bilan mobilité douce 2026', 'Ville de Strasbourg - Bilan mobilité douce 2026'),
  source: b('Extrait du rapport annuel', 'Extrait du rapport annuel'),
  text: '1. Fréquentation des pistes : Le comptage automatique recense une hausse de 19 % des passages matinaux sur les trois axes est-ouest depuis la mise en service des capteurs intelligents.\n\n2. Stationnement sécurisé : Vingt-quatre nouveaux abris collectifs fermés par badge magnétique ont ouvert près des gares de banlieue, ramenant les vols signalés à leur plus bas niveau depuis dix ans.\n\n3. Aide aux vélos-cargos : À compter du 1er juin, la subvention municipale à l’achat d’un vélo-cargo électrique passe à 600 € pour les ménages dont le quotient familial est inférieur à 1 100 €, et à 900 € pour les artisans locaux immatriculés dans la commune.\n\n4. Perspectives 2027 : Un audit technique évaluera cet automne l’éclairage solaire sur douze kilomètres de pistes intercommunales.',
};

const DOC_LETTRE_GARANTIE_PRO: Doc = {
  look: 'letter',
  title: b('Atelier Nordik Électro - Extension de garantie', 'Atelier Nordik Électro - Extension de garantie'),
  source: b('Conditions générales de prise en charge', 'Conditions générales de prise en charge'),
  text: 'Madame, Monsieur,\nVotre réfrigérateur professionnel bénéficie désormais de notre garantie prolongée de cinq ans couvrant pièces, compresseur et main-d’œuvre sur site.\nPour rester valable, cette couverture impose un dépoussiérage annuel de la grille arrière consigné par un technicien agréé et l’utilisation de prises conformes.\nAttention : le remplacement des joints de porte en caoutchouc, les rayures extérieures et toute panne consécutive à une coupure électrique du réseau municipal demeurent expressément exclus du contrat.',
};

const DOC_ARTICLE_ENERGIE_RESEAU: Doc = {
  look: 'article',
  title: b('Des microréseaux solaires pour sécuriser les zones rurales', 'Des microréseaux solaires pour sécuriser les zones rurales'),
  source: b('Revue Transition Énergétique', 'Revue Transition Énergétique'),
  text: 'Lors des tempêtes hivernales au Nouveau-Brunswick comme en Ardèche, la chute de lignes aériennes isole parfois plusieurs villages durant quarante-huit heures. Pour limiter ces coupures, trois coopératives testent depuis janvier des microréseaux reliant toitures publiques et batteries communautaires.\n\nContrairement aux promesses publicitaires parfois hâtives, ces boucles locales ne visent pas l’autarcie complète toute l’année : en période de pointe prolongée par grand froid, le réseau principal reste indispensable pour recharger les accumulateurs nocturnes.\n\nEn revanche, en cas d’incident climatique majeur, l’îlotage automatique maintient l’alimentation des cliniques, pompes à eau et boulangeries pendant soixante-douze heures sans génératrice diesel.',
};

const DOC_NOTE_UNIVERSITE_BOURSE: Doc = {
  look: 'notice',
  title: b('Université de Sherbrooke - Bourse de mobilité Francophonie', 'Université de Sherbrooke - Bourse de mobilité Francophonie'),
  source: b('Bureau des relations internationales', 'Bureau des relations internationales'),
  text: 'CONDITIONS CUMULATIVES D’ADMISSIBILITÉ\n• Être inscrit à temps plein en 2e ou 3e année de baccalauréat ou en maîtrise.\n• Maintenir une moyenne cumulative minimale de 3,3 / 4,3 (ou équivalent B+).\n• Déposer avant le 1er mars le plan de cours signé par la direction de département ET une attestation de compétence B2 en français, hormis pour les diplômés d’un lycée francophone.\n\nMontant attribué : 2 500 $ versés en deux tranches (septembre et novembre), cumulable uniquement avec la bourse d’excellence facultaire.',
};

const DOC_COURRIEL_LOGISTIQUE: Doc = {
  look: 'email',
  title: b('Urgent : modification quai de livraison commande #8840', 'Urgent : modification quai de livraison commande #8840'),
  source: b('Service Approvisionnement Mercier', 'Service Approvisionnement Mercier'),
  text: 'Bonjour,\nEn raison d’une intervention imprévue sur la rampe hydraulique du secteur Nord, votre livraison prévue initialement mercredi matin à 8 h est décalée à jeudi 14 h au quai C (entrée rue Saint-Laurent).\nMerci de conserver exactement le bon de commande #8840 sans rééditer de facture. Si votre transporteur ne peut honorer ce créneau, appelez le poste 412 avant 16 h aujourd’hui afin d’obtenir un créneau samedi matin.',
};

const DOC_ARTICLE_BIODIVERSITE_VILLE: Doc = {
  look: 'article',
  title: b('Gestion différenciée des parcs : succès écologique ou négligence ?', 'Gestion différenciée des parcs : succès écologique ou négligence ?'),
  source: b('Le Courrier des Communes', 'Le Courrier des Communes'),
  text: 'P1. Depuis trois ans, vingt-cinq municipalités espacent la tonte de leurs pelouses publiques pour restaurer les populations d’abeilles sauvages et réduire la consommation d’eau estivale.\n\nP2. Les relevés entomologiques confirment un doublement des espèces pollinisatrices en deux étés, tandis que la facture d’arrosage des terrains non sportifs a chuté de 38 %.\n\nP3. Toutefois, plusieurs associations de riverains jugent ces herbes hautes disgracieuses et craignent la prolifération de tiques près des aires de jeux pour enfants.\n\nP4. Le vote budgétaire du mois prochain tranchera un compromis : maintenir une tonte rase de deux mètres en bordure des sentiers et autour des bancs, tout en préservant des îlots fleuris au cœur des parcs.',
};

const DOC_PAGE_DROIT_DECONNEXION: Doc = {
  look: 'page',
  title: b('Charte interne - Droit à la déconnexion numérique 2026', 'Charte interne - Droit à la déconnexion numérique 2026'),
  source: b('Manuel du personnel', 'Manuel du personnel'),
  text: 'P1. Champ d’application : La présente charte s’applique à l’ensemble des salariés équipés d’un téléphone ou d’un ordinateur professionnels, y compris en mission extérieure.\n\nP2. Plage protégée et exceptions : Aucun courriel ou message interne n’appelle de réponse entre 19 h 30 et 7 h 30 ni le week-end, sauf astreinte technique rémunérée ou crise informatique déclarée par la direction.\n\nP3. Responsabilité managériale : L’envoi régulier de messages nocturnes non programmés en envoi différé fait l’objet d’un suivi semestriel lors de l’entretien des gestionnaires.\n\nP4. Bilan salarié : Selon le sondage interne anonyme, 76 % des équipes estiment que leur récupération nocturne s’est améliorée depuis l’activation du blocage de notifications.',
};

const C = 'tef26-ce-13';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-13-l1-60-minute-budget-map', 'tef26-ce-13-l1-budget-60-minutes-navigation'],
    b('The 40-Q / 60-minute budget & free navigation', 'Répartir 60 minutes sur 40 questions grâce à la navigation libre'),
    b('Replace linear panic with a realistic 3-zone time budget across the modernized 40-question TEF Reading paper.', 'Remplacer la lecture linéaire stressante par un budget temps en 3 zones sur les 40 questions du TEF CE modernisé.'),
    [
      b('Know why dividing 60 minutes by 40 questions (90s each) starves the hardest B2/C1 items', 'Comprendre pourquoi accorder 90 secondes égales à chaque question pénalise la fin de l’épreuve'),
      b('Apply the 12 / 20 / 24 / 4 time pyramid using TEF free navigation and zero penalty', 'Appliquer la pyramide 12 / 20 / 24 / 4 grâce à la navigation libre et à l’absence de pénalité'),
      b('Clear opening notice and workplace email items cleanly in 35-45 seconds', 'Traiter avis courts et courriels professionnels avec justesse en 35 à 45 secondes'),
    ],
    12,
    [
      exam(
        b('Modernized TEF CE 2026: 40 Q / 60 min, free nav, zero penalty', 'TEF CE 2026 modernisé : 40 Q / 60 min, navigation libre, zéro point négatif'),
        b(
          'On the modernized TEF Compréhension écrite, all **40 questions share one 60-minute clock** with **free backward/forward navigation** and **zero penalty for wrong answers**. Never budget 90 seconds per item! Clear Q1-14 in **~12 minutes** (~45s each) and Q15-28 in **~20 minutes** (~75-85s each) so **24 minutes remain for Q29-40** plus a **4-minute final safety sweep**.',
          'Au TEF Compréhension écrite modernisé, les **40 questions partagent un chrono unique de 60 minutes** avec **navigation libre** et **aucun point négatif**. Ne consacrez pas 90 s égales à chaque item ! Bouclez Q1-14 en **~12 min** (~45 s/item) et Q15-28 en **~20 min** pour garder **24 min sur Q29-40** et **4 min de relecture finale**.',
        ),
      ),
      card(
        b('The 60-Minute TEF CE Time Pyramid', 'La pyramide horaire des 60 minutes'),
        b(
          'Compare equal-time pacing against smart TEF pacing across difficulty zones:',
          'Comparez un rythme uniforme risqué à une répartition ciblée par difficulté :',
        ),
        {
          table: {
            head: [b('Exam zone', 'Zone d’épreuve'), b('Target budget', 'Budget visé'), b('Action rule', 'Règle d’action')],
            rows: [
              ['Q1 - Q14 (A1-B1 signs, emails, lexicon)', '12 min (~45s / Q)', b('Scan question first, verify 1 match, click & move on', 'Question d’abord, 1 indice vérifié, valider et avancer')],
              ['Q15 - Q28 (B1-B2 letters, lacunaires)', '20 min (~85s / Q)', b('Flag & skip any item stalling past 1 min 45', 'Marquer et sauter tout blocage dépassant 1 min 45')],
              ['Q29 - Q40 (B2-C1 press, surveys, essays)', '24 min (~2 min / Q)', b('Use saved minutes to read concessions and scope traps', 'Utiliser la réserve pour vérifier concessions et nuances')],
              ['Safety sweep (Min 56 - 60)', '4 min', b('Revisit flagged items; fill EVERY blank (0 penalty!)', 'Revenir sur les drapeaux et ne laisser AUCUN vide (0 pénalité !)')],
            ],
          },
        },
      ),
      flash(
        b('Speed-scanning & navigation vocabulary', 'Vocabulaire du balayage et de la gestion du temps'),
        [
          ['le balayage visuel', b('rapid visual scanning for specific keywords', 'parcours rapide des yeux pour localiser un mot ou chiffre précis')],
          ['l’écrémage', b('skimming for overall gist and structure', 'lecture rapide de survol pour saisir l’idée générale et le plan')],
          ['la navigation libre', b('free movement forward/backward across test items', 'possibilité de passer une question et d’y revenir plus tard')],
          ['un mot-pivot', b('a logical hinge word (toutefois, hormis, sauf)', 'mot charnière qui renverse ou restreint le sens')],
          ['une question chronophage', b('a time-draining bottleneck question', 'question qui menace d’absorber trop de minutes')],
          ['lever un doute', b('to resolve remaining uncertainty between two options', 'vérifier un détail précis pour trancher entre deux réponses')],
        ],
      ),
      doc(
        DOC_ARRETE_MUSEE_LYON,
        b('Speed drill (35s): How much does an individual online visitor pay on Wednesday April 15 to visit the planetarium?', 'Chrono (35 s) : combien paie un visiteur individuel en ligne le mercredi 15 avril pour visiter le planétarium ?'),
        [
          b('7 €, because the flat reduced rate applies automatically online and on site from April 14 to 17.', '7 €, car le tarif réduit unique s’applique automatiquement en ligne et sur place du 14 au 17 avril.'),
          b('Nothing, because all museum visitors are exempt during maintenance.', 'Rien, car tous les visiteurs sont exonérés pendant la maintenance.'),
          b('Full regular price, because the planetarium remains open normally.', 'Le plein tarif, car le planétarium demeure ouvert normalement.'),
          b('Nothing, because the planetarium is closed from April 14 to 17.', 'Rien, car le planétarium est fermé du 14 au 17 avril.'),
        ],
        {
          timer: 35,
          explain: b('Scan numbers/dates first: April 14-17 -> planetarium stays open -> "tarif réduit unique de 7 €" applies both on site and online ("hormis" excludes only school groups already free).', 'Repérage rapide des dates : 14-17 avril, planétarium ouvert, tarif réduit unique de 7 € sur place et en ligne (seuls les groupes scolaires étaient déjà exonérés).'),
        },
      ),
      doc(
        DOC_COURRIEL_RH_CONGE,
        b('Speed drill (45s): By what exact date must staff submit manager approval to carry over up to 5 unused leave days?', 'Chrono (45 s) : au plus tard à quelle date le salarié doit-il déposer l’accord du responsable pour reporter jusqu’à 5 jours ?'),
        [
          b('Before February 15 on the HR portal (unless covered by extended sick or parental leave).', 'Avant le 15 février sur le portail RH (sauf arrêt maladie prolongé ou congé parental justifié).'),
          b('Before March 31 directly by phone to HR.', 'Avant le 31 mars par simple appel aux ressources humaines.'),
          b('Anytime during the first quarter of 2026 without manager approval.', 'À tout moment au premier trimestre 2026 sans accord hiérarchique.'),
          b('Only after February 15 via manual paper request.', 'Uniquement après le 15 février sur demande papier manuelle.'),
        ],
        {
          timer: 45,
          explain: b('Trap check: Subject says "avant le 31 mars" (the quarter window or headline decoy), whereas the submission deadline for manager validation is "avant le 15 février" on the HR portal!', 'Piège classique : l’objet cite le 31 mars, mais la date limite de dépôt de validation écrite sur le portail RH est bien avant le 15 février !'),
        },
      ),
      mc(
        P.best,
        [
          b('Pick your best provisional option, flag the question, and move immediately to protect Q29-40.', 'Cocher la meilleure hypothèse provisoire, marquer la question d’un drapeau et avancer aussitôt pour protéger Q29-40.'),
          b('Stay on Question 19 for five full minutes until 100 % sure, leaving Q36-40 blank.', 'Rester cinq minutes sur la question 19 jusqu’à certitude absolue quitte à laisser Q36-40 vides.'),
          b('Leave Question 19 blank forever to avoid losing penalty points.', 'Laisser la question 19 vide pour éviter des points négatifs.'),
          b('Re-read every word of the text three times before reading the four choices.', 'Relire chaque mot du texte trois fois avant même de regarder les quatre options.'),
        ],
        {
          fr: 'Vous êtes bloqué depuis 1 min 45 sur la question 19 entre deux options très proches. Quel réflexe garantit le meilleur score final au TEF CE 2026 ?',
          explain: b('Zero negative marking + free navigation means leaving a provisional pick + flag costs 0 points if time runs short, while rescuing 3-4 later questions!', 'Sans point négatif et avec la navigation libre, cocher une réponse provisoire + drapeau protège contre un manque de temps final tout en sauvant les questions suivantes.'),
        },
      ),
      sort(
        b('Sort each TEF item into Fast-Sweep Target (<45s) or Protected Deep-Read (90-120s).', 'Classez : Cible balayage rapide (<45 s) ou Lecture protégée approfondie (90-120 s).'),
        [b('Fast-Sweep Target (<45s)', 'Balayage rapide (<45 s)'), b('Protected Deep-Read (90-120s)', 'Lecture protégée (90-120 s)')],
        [
          ['Avis d’horaires de fermeture exceptionnelle', 0],
          ['Comparaison de deux éditoriaux opposés (B2/C1)', 1],
          ['Courriel court précisant une date limite de report', 0],
          ['Essai dense sur le paradoxe de la productivité (C1)', 1],
          ['Annonce de tarif réduit sur place et en ligne', 0],
          ['Rapport de sondage avec réserve méthodologique implicite', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['le balayage visuel', b('scanning eyes rapidly for a target anchor', 'repérage visuel rapide d’un chiffre ou mot clé')],
          ['marquer d’un drapeau', b('flagging an item to revisit later', 'signaler une question pour y revenir en fin d’épreuve')],
          ['hormis', b('except for / excluding', 'à l’exception de')],
          ['sous réserve de', b('subject to / provided that', 'à condition que soit rempli')],
          ['chronophage', b('excessively time-consuming', 'qui consomme trop de minutes précieuses')],
        ],
      ),
      gap(
        P.completeText,
        'Grâce à la ___ libre, inutile de bloquer sur une question ___ : cochez une réponse provisoire, marquez-la et gardez vos minutes pour les textes ___ en fin d’épreuve.',
        [['navigation'], ['chronophage'], ['denses']],
        {
          choices: [
            ['navigation', 'pénalité', 'validation'],
            ['chronophage', 'exonérée', 'gratuite'],
            ['denses', 'hormis', 'manuels'],
          ],
          explain: b('Navigation libre (free navigation), question chronophage (time-consuming item), textes denses (dense passages).', 'Navigation libre, question chronophage, textes denses.'),
        },
      ),
      ord(
        P.order,
        'Ne laissez jamais une question difficile vous voler vos dernières minutes.',
        {
          tr: b('Never let one hard question steal your final minutes.', 'Ne laissez jamais une question difficile vous voler vos dernières minutes.'),
          extra: ['toujours'],
          explain: b('Negative imperative (Ne laissez jamais) + object (une question difficile) + infinitive clause (vous voler vos dernières minutes).', 'Conseil clé de gestion du temps à l’impératif négatif.'),
        },
      ),
      conj(
        'repérer',
        b('Present tense (spotting visual clues rapidly)', 'Présent (repérer vite un indice dans un texte)'),
        [
          ['je', 'repère'],
          ['tu', 'repères'],
          ['il / elle', 'repère'],
          ['nous', 'repérons'],
          ['vous', 'repérez'],
          ['ils / elles', 'repèrent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem é becomes è before mute endings (je repère, ils repèrent), keeping é in nous repérons / vous repérez.', 'Alternance é -> è devant e muet : je repère, ils repèrent, nous repérons.'),
        },
      ),
    ],
    [
      b('Split 60 minutes asymmetrically: ~12 min (Q1-14), ~20 min (Q15-28), ~24 min (Q29-40), +4 min review.', 'Répartissez les 60 minutes de façon asymétrique : ~12 min (Q1-14), ~20 min (Q15-28), ~24 min (Q29-40), +4 min bilan.'),
      b('Always verify subject-line date decoys (31 mars) against action deadlines inside the body (avant le 15 février).', 'Vérifiez toujours si l’objet contient une date piège différente de la vraie date limite dans le corps du texte.'),
      b('Never spend over 1 min 45 on a mid-test stall: select a best guess, flag it, and move forward.', 'Ne dépassez jamais 1 min 45 sur un blocage intermédiaire : répondez provisoirement, marquez et avancez.'),
      b('Because wrong answers carry zero penalty in 2026 TEF CE, leave zero blanks before submitting.', 'Puisqu’il n’y a aucun point négatif au TEF CE 2026, ne laissez jamais une seule question sans réponse.'),
    ],
    [
      ['le balayage visuel', b('visual scanning', 'lecture sélective guidée par des repères visuels')],
      ['la navigation libre', b('free question navigation', 'possibilité de naviguer librement entre les 40 questions')],
      ['chronophage', b('time-draining', 'qui prend un temps disproportionné')],
      ['hormis', b('except for / apart from', 'excepté, à l’exclusion de')],
      ['sous réserve de', b('subject to', 'à la condition expresse de')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-13-l2-question-first-keyword-anchors', 'tef26-ce-13-l2-lecture-par-la-question-et-ancres'],
    b('Question-first scanning & unmissable visual anchors', 'Lire la question d’abord et cibler les ancres visuelles'),
    b('Cut reading time in half by extracting one anchor from the question stem before sweeping structured reports and warranties.', 'Diviser par deux votre temps de lecture en ciblant une ancre précise tirée de la question avant de balayer le document.'),
    [
      b('Select the highest-visibility scan anchor (number, proper noun, negative condition) from any question stem', 'Choisir l’ancre visuelle la plus rapide (chiffre, nom propre, restriction) dans l’énoncé de la question'),
      b('Skip irrelevant paragraphs immediately instead of reading linear top-to-bottom prose', 'Sauter sans remords les paragraphes hors sujet au lieu de tout lire dans l’ordre'),
      b('Verify exclusions (expressément exclus, sauf, à compter du) hidden in final lines', 'Repérer vite les exclusions et conditions cachées en fin de document'),
    ],
    12,
    [
      trap(
        b('The Linear Reading Habit', 'Le réflexe coûteux de la lecture linéaire intégrale'),
        b(
          'In daily life, you start reading a page at word 1 and stop at the last line. On a 4-paragraph TEF document when the question asks specifically about **cargo-bike subsidies for artisans**, reading Paragraphs 1, 2, and 4 carefully wastes **35 seconds per item** (= 12 lost minutes across a full paper!). Always read the **question stem BEFORE touching the text**.',
          'Dans la vie courante, on lit du premier au dernier mot. Mais sur un rapport en 4 sections si la question porte uniquement sur **l’aide aux vélos-cargos pour artisans**, lire attentivement les paragraphes 1, 2 et 4 vous fait perdre **35 secondes par question** (= 12 minutes sur l’épreuve !). Lisez toujours **la question AVANT le texte**.',
        ),
      ),
      tip(
        b('The 4 Fastest Visual Anchors on Any Page', 'Les 4 ancres visuelles les plus rapides à repérer'),
        b(
          'Your eyes catch these four shapes without reading whole sentences:\n1. **Numbers, currencies & dates** (`600 €`, `1 100 €`, `1er juin`, `5 ans`).\n2. **Capital letters & proper nouns** (`Strasbourg`, `quai C`, `Nordik`).\n3. **Section headers & bold bullets** (`3. Aide aux vélos-cargos`, `Attention :`).\n4. **Exclusion pivots** (`hormis`, `sauf`, `exclus`, `à l’exception de`).',
          'L’œil repère ces quatre formes sans lire les phrases complètes :\n1. **Chiffres, devises et dates** (`600 €`, `1 100 €`, `1er juin`, `5 ans`).\n2. **Majuscules et noms propres** (`Strasbourg`, `quai C`, `Nordik`).\n3. **Titres de sections et alertes** (`3. Aide aux vélos-cargos`, `Attention :`).\n4. **Mots d’exclusion** (`hormis`, `sauf`, `exclus`, `à l’exception de`).',
        ),
      ),
      flash(
        b('High-speed anchor & restriction markers', 'Marqueurs visuels et restrictions rapides'),
        [
          ['à compter du', b('starting from / effective on (a date)', 'à partir de cette date précise')],
          ['en revanche', b('on the other hand / conversely', 'marque un renversement visuel immédiat')],
          ['par ailleurs', b('furthermore / besides (new point)', 'annonce un second élément distinct')],
          ['demeurer exclu', b('to remain excluded from coverage', 'ne pas être couvert malgré la garantie')],
          ['consécutif à', b('resulting from / caused by', 'qui fait suite directement à')],
          ['en dernier lieu', b('lastly / finally', 'introduit le dernier volet d’une liste')],
        ],
      ),
      doc(
        DOC_RAPPORT_MOBILITE_SCAN,
        b('Question-first scan (45s): What municipal grant amount applies to an artisan registered in Strasbourg buying an electric cargo bike starting June 1?', 'Balayage ciblé (45 s) : quel montant reçoit un artisan immatriculé dans la commune pour l’achat d’un vélo-cargo électrique dès le 1er juin ?'),
        [
          b('900 €, whereas households below the 1 100 € family quotient receive 600 €.', '900 €, tandis que les ménages sous le quotient de 1 100 € perçoivent 600 €.'),
          b('600 €, matching the household maximum amount.', '600 €, soit exactement le montant fixé pour les ménages.'),
          b('1 100 €, paid only after the autumn lighting audit.', '1 100 €, versés seulement après l’audit d’automne.'),
          b('Nothing, because grants apply strictly to magnetic bike shelters near train stations.', 'Rien, car l’aide finance uniquement les abris fermés près des gares.'),
        ],
        {
          timer: 45,
          explain: b('Jump straight to Header "3. Aide aux vélos-cargos" (skip 1, 2, 4 completely!), anchor on "artisans locaux", and read 900 € (not 600 € for households!).', 'Sautez directement au point « 3. Aide aux vélos-cargos » sans lire 1, 2 ni 4 : « artisans locaux » = 900 € (600 € concerne les ménages).'),
        },
      ),
      doc(
        DOC_LETTRE_GARANTIE_PRO,
        b('Question-first scan (45s): Under Nordik Électro’s extended warranty, which breakdown is NOT covered?', 'Balayage ciblé (45 s) : selon l’extension Nordik Électro, quelle panne n’est PAS couverte ?'),
        [
          b('Damage caused by a municipal power grid outage or worn rubber door seals.', 'Une panne due à une coupure du réseau électrique municipal ou le remplacement des joints de porte.'),
          b('Compressor replacement within the first five years when rear dust cleaning is logged.', 'Le remplacement du compresseur dans les cinq ans si le dépoussiérage annuel est consigné.'),
          b('On-site technician labor for covered internal parts.', 'La main-d’œuvre sur site pour les pièces internes couvertes.'),
          b('Any breakdown occurring after a certified technician cleans the rear grille.', 'Toute panne survenant après l’entretien annuel par un technicien agréé.'),
        ],
        {
          timer: 45,
          explain: b('Anchor directly on "Attention : ... demeurent expressément exclus du contrat" in the final sentence: rubber door seals, scratches, and municipal grid outage damage.', 'Ciblez aussitôt « Attention : ... demeurent expressément exclus » en fin de lettre : joints de porte, rayures et coupure électrique municipale.'),
        },
      ),
      mc(
        P.best,
        [
          b('"Attention :" / "exclus du contrat" and capitalized proper names or numbers in the final paragraph.', 'Les repères « Attention : » / « exclus du contrat » et les chiffres ou noms propres en fin de texte.'),
          b('Reading every adjective in Paragraph 1 twice to check the tone.', 'Relire deux fois chaque adjectif du premier paragraphe pour vérifier le ton.'),
          b('Scanning solely for common articles like "le", "de", and "pour".', 'Chercher uniquement des mots outils fréquents comme « le », « de » et « pour ».'),
          b('Memorizing all numbers in sections unrelated to the question.', 'Mémoriser tous les chiffres des sections sans rapport avec la question.'),
        ],
        {
          fr: 'Dans une question demandant « Quelle exception reste non couverte par le contrat ? », quelle ancre visuelle vous fait gagner le plus de temps ?',
          explain: b('Exception questions jump instantly to exclusion hinges ("Attention :", "sauf", "hormis", "exclus").', 'Une question sur les exceptions cible directement les pivots d’exclusion (« Attention : », « sauf », « hormis », « exclus »).'),
        },
      ),
      gap(
        P.completeText,
        'En lisant d’abord la question, vous repérez l’___ visuelle la plus nette, comme « à ___ du 1er juin » ou « expressément ___ », sans perdre de temps dans les paragraphes hors ___ .',
        [['ancre'], ['compter'], ['exclus'], ['sujet']],
        {
          choices: [
            ['ancre', 'coupure', 'grille'],
            ['compter', 'couverts', 'consignés'],
            ['exclus', 'agréés', 'habituels'],
            ['sujet', 'réseau', 'badge'],
          ],
          explain: b('Ancre visuelle (visual anchor), à compter du (starting from), expressément exclus (explicitly excluded), hors sujet (off-topic).', 'Ancre visuelle, à compter du, expressément exclus, paragraphes hors sujet.'),
        },
      ),
      sort(
        b('Sort each phrase into High-speed visual anchor or Slow generic text.', 'Classez : Ancre visuelle rapide ou Texte générique lent.'),
        [b('High-speed visual anchor', 'Ancre visuelle rapide'), b('Slow generic text', 'Texte générique lent')],
        [
          ['Attention : expressément exclus', 0],
          ['Dans le cadre habituel de notre activité', 1],
          ['À compter du 1er juin : 900 €', 0],
          ['Nous remercions nos précieux partenaires', 1],
          ['Hormis pour les groupes scolaires', 0],
          ['Une démarche appréciée par tous nos membres', 1],
        ],
      ),
      ord(
        P.order,
        'Repérez d’abord le mot clé dans la question avant de lire le texte.',
        {
          tr: b('Spot the keyword in the question first before reading the text.', 'Repérez d’abord le mot clé dans la question avant de lire le texte.'),
          extra: ['jamais'],
          explain: b('Imperative + adverb (Repérez d’abord) + object (le mot clé dans la question) + sequence (avant de lire le texte).', 'Règle d’or du balayage sélectif : question puis ancre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['à compter du', b('effective starting on', 'à partir de telle date')],
          ['consécutif à', b('resulting directly from', 'qui survient à la suite de')],
          ['consigner', b('to record / log officially in writing', 'inscrire officiellement dans un dossier ou carnet')],
          ['expressément', b('explicitly / specifically stated', 'mentionné de façon claire et formelle')],
          ['un quotient familial', b('household income-to-size bracket', 'indice calculé selon revenu et taille du foyer')],
        ],
      ),
      dict(
        'Les pannes consécutives à une coupure réseau demeurent expressément exclues.',
        {
          voice: 'f2',
          hint: b('Watch plural agreements on "pannes consécutives" and "demeurent expressément exclues".', 'Accordez au féminin pluriel « pannes consécutives » et « exclues ».'),
        },
      ),
    ],
    [
      b('Read the question stem FIRST so your eye hunts one concrete anchor instead of passively reading every word.', 'Lisez la question EN PREMIER pour chercher une ancre concrète au lieu de tout lire passivement.'),
      b('Skip whole numbered sections whose headings clearly do not match the question topic.', 'Sautez sans hésiter les sections numérotées dont le titre ne correspond pas à la question.'),
      b('In contracts and warranties, jump quickly to "Attention :", "hormis", "sauf", and "exclus".', 'Dans contrats et garanties, cherchez aussitôt « Attention : », « hormis », « sauf » et « exclus ».'),
      b('Verify WHO a number belongs to (e.g. 600 € households vs 900 € artisans) before clicking.', 'Contrôlez toujours à QUI s’applique un chiffre (ex. 600 € ménages contre 900 € artisans).'),
    ],
    [
      ['une ancre visuelle', b('a visual scan anchor', 'élément saillant (chiffre, majuscule, titre) qui attire l’œil')],
      ['à compter du', b('starting from (date)', 'à partir de cette date précise')],
      ['consécutif à', b('resulting from', 'causé à la suite de')],
      ['consigner', b('to log / record formally', 'noter par écrit à titre de preuve')],
      ['expressément', b('explicitly', 'de manière formelle et explicite')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-13-l3-timed-elimination-lacunaires', 'tef26-ce-13-l3-elimination-rapide-et-lacunaires'],
    b('Rapid elimination & speed-solving logistics/policy traps', 'Élimination rapide et repérage sur textes techniques'),
    b('Disqualify wrong options in seconds using the 3-strike filter (Off-text, Contradiction, Exaggeration) across timed microgrid, grant, and logistics texts.', 'Éliminer en quelques secondes les mauvais choix grâce aux 3 filtres (Hors-texte, Contresens, Exagération) sous chrono.'),
    [
      b('Apply the 3-second elimination filter when two choices look tempting', 'Appliquer le filtre d’élimination en 3 secondes quand deux options hésitent'),
      b('Verify cumulative "ET" vs alternative "OU" criteria on university and grant notices', 'Vérifier critères cumulatifs (« ET ») contre alternatives (« OU ») sur les avis académiques'),
      b('Debrief pacing discipline and flagging habits in a realistic exam-prep dialogue', 'Corriger ses réflexes de saut et de marquage dans un échange entre candidats'),
    ],
    13,
    [
      exam(
        b('The 3-Second Distractor Elimination Filter', 'Le filtre d’élimination en 3 secondes'),
        b(
          'Often you spot the zone fast, yet two choices still look plausible. Eliminate wrong options instantly by tagging the classic TEF flaws:\n1. **Exagération**: `toujours`, `entièrement`, `jamais`, `seul` where the text hedges.\n2. **Contresens**: flips cause/effect, "ET" vs "OU", or forgets `hormis / sauf`.\n3. **Hors-texte**: plausible real-world claim that simply is not written in the document!',
          'Souvent vous trouvez vite la zone utile, mais deux choix restent proches. Éliminez aussitôt les pièges classiques :\n1. **Exagération** : `toujours`, `entièrement`, `jamais`, `seul` là où le texte nuance.\n2. **Contresens** : inverse cause/effet, « ET » contre « OU », ou oublie `hormis / sauf`.\n3. **Hors-texte** : idée vraie dans la vie réelle mais absente du document !',
        ),
      ),
      doc(
        DOC_ARTICLE_ENERGIE_RESEAU,
        b('Speed check (45s): What is the true role of the solar microgrids tested in New Brunswick and Ardèche?', 'Chrono (45 s) : quel est le rôle exact des microréseaux solaires testés au Nouveau-Brunswick et en Ardèche ?'),
        [
          b('They do not replace the main grid year-round, yet isolate during severe storms to power clinics, water pumps, and bakeries for 72 hours.', 'Ils ne remplacent pas le réseau principal toute l’année, mais assurent en îlotage 72 h d’alimentation aux cliniques, pompes et boulangeries lors d’une tempête.'),
          b('They guarantee full year-round energy self-sufficiency even during prolonged winter cold snaps.', 'Ils garantissent une autonomie complète toute l’année même par grand froid prolongé.'),
          b('They rely on diesel generators whenever storms strike rural villages.', 'Ils dépendent de génératrices diesel dès qu’une tempête frappe les villages.'),
          b('They cut residential electricity bills to zero across the province.', 'Ils suppriment toute facture d’électricité résidentielle dans la région.'),
        ],
        {
          timer: 45,
          explain: b('Option 2 fails by exaggeration ("autarcie complète toute l’année", contradicted by Paragraph 2); Option 3 flips "sans génératrice diesel"; Option 4 is Hors-texte!', 'Option 2 exagère (« autarcie complète » contredite par P2) ; Option 3 inverse « sans génératrice diesel » ; Option 4 est hors-texte.'),
        },
      ),
      doc(
        DOC_NOTE_UNIVERSITE_BOURSE,
        b('Speed check (45s): Which applicant is eligible for the 2 500 $ Francophonie mobility grant without submitting a French B2 certificate?', 'Chrono (45 s) : quel candidat est admissible à la bourse de 2 500 $ sans fournir d’attestation B2 de français ?'),
        [
          b('A full-time master’s student holding a 3.6 GPA who graduated from a French-language high school.', 'Un étudiant à temps plein en maîtrise ayant 3,6 de moyenne et diplômé d’un lycée francophone.'),
          b('A part-time second-year bachelor student with a 3.8 GPA from an English high school.', 'Un étudiant à temps partiel de 2e année avec 3,8 issu d’un lycée anglophone.'),
          b('A first-year bachelor student who submits the form on March 10.', 'Un étudiant de 1re année qui dépose son dossier le 10 mars.'),
          b('A full-time third-year student with a 3.1 GPA who graduated from a French high school.', 'Un étudiant à temps plein de 3e année ayant 3,1 de moyenne et diplômé d’un lycée francophone.'),
        ],
        {
          timer: 45,
          explain: b('Check cumulative anchors: full-time (temps plein), 2nd/3rd yr or master’s (not 1st yr), >= 3.3 GPA (rules out 3.1), <= March 1, B2 waived ONLY ("hormis") for French high-school graduates.', 'Critères cumulatifs : temps plein, 2e/3e année ou maîtrise, moyenne >= 3,3, dépôt avant le 1er mars, dispense du B2 uniquement pour les diplômés d’un lycée francophone.'),
        },
      ),
      doc(
        DOC_COURRIEL_LOGISTIQUE,
        b('Speed check (40s): What must the recipient do if their carrier CAN make the revised Thursday 2 p.m. slot at dock C?', 'Chrono (40 s) : que doit faire le destinataire si son transporteur PEUT honorer le nouveau créneau de jeudi 14 h au quai C ?'),
        [
          b('Keep purchase order #8840 unchanged without re-issuing an invoice, and deliver at dock C on Thursday at 2 p.m.', 'Conserver le bon de commande #8840 tel quel sans rééditer de facture et livrer jeudi à 14 h au quai C.'),
          b('Call extension 412 before 4 p.m. today to move the delivery to Saturday morning.', 'Appeler le poste 412 avant 16 h aujourd’hui pour reporter à samedi matin.'),
          b('Deliver to the North sector dock on Wednesday at 8 a.m. as originally scheduled.', 'Livrer mercredi matin à 8 h au secteur Nord comme prévu au départ.'),
          b('Cancel purchase order #8840 and issue a new invoice.', 'Annuler le bon #8840 et établir une nouvelle facture.'),
        ],
        {
          timer: 40,
          explain: b('Watch the conditional "Si votre transporteur ne peut honorer ce créneau, appelez le poste 412": if he CAN make Thursday 2 p.m., no call is needed, just keep #8840 and no new invoice!', 'Attention à la condition « Si votre transporteur ne peut honorer… » : s’il peut livrer jeudi à 14 h au quai C, il garde #8840 sans refaire de facture ni appeler.'),
        },
      ),
      dlg(
        b('Debriefing a timed 40-question TEF mock session', 'Débriefing après une simulation TEF chronométrée'),
        b('Two learners, Léa and Maxime, review why Maxime ran out of time at Question 33.', 'Deux candidats, Léa et Maxime, analysent pourquoi Maxime a manqué de temps à la question 33.'),
        [['Léa', 'f'], ['Maxime', 'm']],
        [
          [0, 'Tu as pourtant répondu juste aux vingt premières questions ! Où as-tu perdu dix minutes ?', 'You answered the first twenty items right! Where did you lose ten minutes?'],
          [1, 'Je suis resté bloqué presque cinq minutes sur la question 17 parce que deux choix parlaient du même chiffre.', 'I stayed stuck nearly five minutes on question 17 because two choices mentioned the same figure.'],
          [0, {
            options: [
              'Avec la navigation libre et zéro pénalité, tu aurais dû poser une réponse provisoire, marquer Q17 et vérifier le mot-pivot en fin d’épreuve.',
              'Tu aurais dû laisser Q17 vide pour économiser un point négatif.',
              'Il fallait relire deux fois les textes 1 à 16 avant de passer à la question 18.',
            ],
            explain: b('Free navigation + zero penalty means capping stuck items at ~105s, placing a provisional pick, flagging, and using the 4-minute buffer later.', 'Navigation libre + zéro pénalité : on plafonne un blocage, on coche une hypothèse, on marque et on continue.'),
          }],
          [1, {
            options: [
              'C’est vrai ! Et sur la bourse de Sherbrooke, j’ai aussi raté « hormis pour les diplômés d’un lycée francophone » parce que je lisais trop vite la fin.',
              'Oui, donc au prochain test je lirai chaque mot du texte lentement avant de regarder la question.',
              'Je vais désormais supprimer toutes les réponses incertaines avant la fin du chrono.',
            ],
            explain: b('Speed-scanning stays accurate only when your eye verifies end-of-line exclusions ("hormis", "sauf", "si... ne peut").', 'La lecture rapide reste fiable à condition de vérifier les pivots d’exception en fin de phrase (« hormis », « sauf »).'),
          }],
        ],
      ),
      dict(
        'Le réexamen des questions marquées s’effectue sereinement durant les quatre dernières minutes.',
        {
          voice: 'm',
          hint: b('Watch "réexamen" (no hyphen), plural "questions marquées", and adverb "sereinement".', 'Attention à « réexamen », au féminin pluriel « marquées » et à « sereinement ».'),
        },
      ),
      gap(
        P.completeText,
        'Pour éliminer vite un distracteur, vérifiez s’il contient une ___ abusive comme « toujours », un ___ sur « hormis », ou un détail ___ absent du document.',
        [['exagération'], ['contresens'], ['hors-texte']],
        {
          choices: [
            ['exagération', 'tranche', 'admissibilité'],
            ['contresens', 'créneau', 'quai'],
            ['hors-texte', 'cumulatif', 'imprévu'],
          ],
          explain: b('Exagération (exaggeration), contresens (misreading/reversal), hors-texte (not in text).', 'Les 3 filtres rapides : exagération, contresens, hors-texte.'),
        },
      ),
      sort(
        b('Sort each distractor flaw into Exaggeration / Contradiction or Out-of-scope (Hors-texte).', 'Classez : Exagération / Contresens ou Hors-texte absent du document.'),
        [b('Exaggeration / Contradiction', 'Exagération / Contresens'), b('Out-of-scope (Hors-texte)', 'Hors-texte absent du document')],
        [
          ['Autarcie totale toute l’année malgré les tempêtes', 0],
          ['Factures d’électricité réduites à zéro dans la province', 1],
          ['Obligation d’appeler le poste 412 même si jeudi 14 h convient', 0],
          ['Le transporteur préfère changer d’itinéraire routier en hiver', 1],
          ['Bourse accessible en 1re année avec 3,1 de moyenne', 0],
          ['Les pompes à eau fonctionnent mieux avec une batterie au lithium', 1],
        ],
      ),
      ord(
        P.order,
        'Éliminez d’abord les options excessives ou étrangères au texte.',
        {
          tr: b('Eliminate extreme or out-of-text options first.', 'Éliminez d’abord les options excessives ou étrangères au texte.'),
          extra: ['toujours'],
          explain: b('Imperative + adverb (Éliminez d’abord) + plural object (les options excessives ou étrangères au texte).', 'Conseil tactique : éliminer d’abord excès et hors-texte.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un contresens', b('opposite misreading of the text', 'interprétation contraire au sens du texte')],
          ['hors-texte', b('unsupported detail absent from passage', 'affirmation inventée non présente dans le document')],
          ['cumulatif', b('all listed rules must hold together', 'toutes les conditions doivent être réunies ensemble')],
          ['l’autarcie', b('complete self-sufficiency / off-grid autonomy', 'autonomie totale sans apport extérieur')],
          ['honorer un créneau', b('to meet / keep an assigned time slot', 'respecter l’heure ou la plage prévue')],
        ],
      ),
      say(
        'Je marque les questions incertaines et j’utilise les quatre dernières minutes pour trancher.',
        b('I flag uncertain items and use the final four minutes to decide.', 'Je marque les questions incertaines et j’utilise les quatre dernières minutes pour trancher.'),
        { tip: b('Link "questions_incertaines" smoothly and stress "quatre dernières minutes".', 'Enchaînez « questions_incertaines » sans couper l’articulation finale.'), },
      ),
    ],
    [
      b('Check every distractor against the 3-strike filter: Exaggeration, Contradiction ("hormis / si ne"), or Hors-texte.', 'Passez chaque distracteur au filtre des 3 défauts : exagération, contresens ou hors-texte.'),
      b('Verify cumulative lists ("ET" / all bullets required) one item at a time: one missed rule disqualifies a candidate.', 'Dans les listes cumulatives, un seul critère manquant suffit à invalider le profil.'),
      b('Beware conditional actions ("Si votre transporteur ne peut…"): do not apply an action meant only for failure cases.', 'Lisez la condition préalable (« Si… ne peut pas ») avant de retenir l’action corrective.'),
      b('Never spend 5 minutes defending pride on a middle-tier item when 12 high-value items wait ahead.', 'Ne sacrifiez jamais 5 minutes par entêtement sur une question moyenne avant les 12 dernières.'),
    ],
    [
      ['un contresens', b('misreading / reversal of meaning', 'erreur qui inverse ou fausse le sens réel')],
      ['hors-texte', b('not stated in the passage', 'élément absent du texte source')],
      ['cumulatif', b('cumulative (all required)', 'dont chaque condition s’ajoute obligatoirement')],
      ['l’autarcie', b('total self-sufficiency', 'fonctionnement autonome sans ressource externe')],
      ['honorer un créneau', b('to keep a scheduled slot', 'respecter le rendez-vous ou créneau fixé')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-13-l4-paragraph-mapping-long-texts', 'tef26-ce-13-l4-cartographie-paragraphes-textes-longs'],
    b('Paragraph mapping & protecting the last 12 items', 'Cartographier les paragraphes et sécuriser les 12 dernières questions'),
    b('Tag four-paragraph articles with 2-word mental labels in 15 seconds so you navigate B2/C1 texts without re-reading earlier paragraphs.', 'Étiqueter en 15 secondes la fonction de chaque paragraphe pour naviguer vite dans les textes longs B2/C1.'),
    [
      b('Create a 15-second mental map ([Contexte | Bilan | Limite | Décision]) across four paragraphs', 'Construire une carte mentale rapide ([Contexte | Bilan | Limite | Décision]) sur quatre paragraphes'),
      b('Predict which paragraph holds a specific detail (objections, cost savings, exceptions) before scanning', 'Prédire quel paragraphe contient la réponse avant même de le relire'),
      b('Execute a disciplined 4-minute end-of-test sweep using zero-penalty rules', 'Mener une relecture finale méthodique en 4 minutes sans laisser de vide'),
    ],
    13,
    [
      tip(
        b('15-Second Paragraph Mapping (P1 -> P4)', 'Cartographie en 15 secondes (P1 -> P4)'),
        b(
          'On Q29-40 long texts, reading every line twice blows the clock. Spend **15 seconds** scanning the **first 6 words of each paragraph** to tag its role:\n• **P1**: Context / Measure (`Depuis trois ans…` / `Champ d’application…`)\n• **P2**: Figures / Mechanism (`Les relevés confirment…` / `Plage protégée…`)\n• **P3**: Critique / Exception / Oversight (`Toutefois, plusieurs…` / `Responsabilité…`)\n• **P4**: Compromise / Vote / Survey outcome (`Le vote tranchera…` / `Bilan salarié…`)',
          'Sur les textes longs Q29-40, tout relire deux fois ruine votre chrono. Passez **15 secondes** sur les **6 premiers mots de chaque paragraphe** :\n• **P1** : Contexte / Champ (`Depuis trois ans…`)\n• **P2** : Résultats / Règle (`Les relevés confirment…`)\n• **P3** : Limite / Contrôle (`Toutefois, plusieurs…`)\n• **P4** : Compromis / Bilan (`Le vote tranchera…`)',
        ),
      ),
      doc(
        DOC_ARTICLE_BIODIVERSITE_VILLE,
        b('Paragraph-map drill (50s): How does the upcoming budget vote address residents’ concern about ticks and overgrown lawns?', 'Cartographie (50 s) : comment le compromis soumis au vote répond-il aux inquiétudes des riverains sur les herbes hautes et les tiques ?'),
        [
          b('By mowing a two-meter border closely along paths and around benches while keeping flowered islands inside parks.', 'En tondant ras une bordure de deux mètres le long des allées et bancs tout en gardant des îlots fleuris au centre.'),
          b('By returning to weekly close mowing across 100 % of municipal parks.', 'En revenant partout à une tonte rase hebdomadaire sur l’ensemble des parcs.'),
          b('By closing all playground paths next month during insect counts.', 'En fermant les sentiers des aires de jeux le mois prochain.'),
          b('By cutting municipal watering budgets by another 38 % near benches.', 'En réduisant encore de 38 % l’arrosage autour des bancs.'),
        ],
        {
          timer: 50,
          explain: b('Map P1=goal, P2=ecological/water results, P3=tick/aesthetic complaint, P4=compromise vote! Jump straight to P4: 2-meter close-mowed border + central wildflower islands.', 'La carte P1-P4 mène aussitôt à P4 : tonte rase sur deux mètres en bordure des sentiers et bancs, îlots fleuris préservés au cœur.'),
        },
      ),
      doc(
        DOC_PAGE_DROIT_DECONNEXION,
        b('Paragraph-map drill (50s): Under this 2026 charter, when CAN an employee be required to reply at 10 p.m., and how are night-sending managers tracked?', 'Cartographie (50 s) : selon cette charte, quand doit-on répondre à 22 h, et comment suit-on les envois nocturnes des managers ?'),
        [
          b('Only during paid technical on-call duty or a declared IT crisis; managers who regularly send non-scheduled night messages are reviewed every six months.', 'Seulement en astreinte technique rémunérée ou crise informatique déclarée ; les envois nocturnes non différés sont examinés lors d’un suivi semestriel.'),
          b('Whenever staff travel off-site; night messages are blocked completely for all managers.', 'Dès qu’un salarié est en mission extérieure ; tous les messages nocturnes sont interdits aux cadres.'),
          b('Every weekend unless an anonymous employee survey shows 76 % disapproval.', 'Chaque week-end sauf avis contraire de 76 % des équipes.'),
          b('Never under any circumstances, even during a declared corporate IT crisis.', 'Jamais en aucune circonstance, même en cas de crise informatique déclarée.'),
        ],
        {
          timer: 50,
          explain: b('Combine P2 ("astreinte technique rémunérée ou crise informatique") and P3 ("envoi différé" / "suivi semestriel lors de l’entretien des gestionnaires") while ignoring P1 and P4.', 'Croisez P2 (astreinte rémunérée ou crise déclarée) et P3 (suivi semestriel des gestionnaires si les messages nocturnes ne sont pas programmés en envoi différé).'),
        },
      ),
      mc(
        P.best,
        [
          b('Paragraph 3 ("Toutefois, plusieurs associations…") and Paragraph 4 ("Le vote budgétaire…").', 'Le paragraphe 3 (« Toutefois… ») et le paragraphe 4 (« Le vote budgétaire… »).'),
          b('Only Paragraph 1, because it mentions how many municipalities joined three years ago.', 'Uniquement le paragraphe 1, qui indique le nombre de communes participantes.'),
          b('Only Paragraph 2, because it gives the percentage drop in park watering.', 'Uniquement le paragraphe 2, qui chiffre la baisse d’arrosage.'),
          b('The newspaper title line alone, without reading any paragraph.', 'Le nom du journal seul, sans consulter les paragraphes.'),
        ],
        {
          fr: 'Dans DOC_ARTICLE_BIODIVERSITE_VILLE, si la question porte sur « les objections des habitants et la solution envisagée », vers quels paragraphes devez-vous sauter immédiatement ?',
          explain: b('Objection markers ("Toutefois") always flag P3, and resolution/future action ("vote du mois prochain") sits in P4.', 'Le pivot « Toutefois » marque la critique en P3 et la décision à venir figure en P4.'),
        },
      ),
      mc(
        P.choose,
        [
          b('Verify every flagged item where a clue remained unclear, then ensure no question among all 40 is left unanswered.', 'Revenir sur les questions marquées pour lever le doute, puis vérifier qu’aucune des 40 cases n’est vide.'),
          b('Change ten confident answers from Zone 1 based on a last-second hunch.', 'Modifier dix réponses sûres de la zone 1 sur une intuition de dernière minute.'),
          b('Erase guesses on the final two questions so they do not hurt your score.', 'Effacer vos réponses incertaines sur les deux dernières questions.'),
          b('Re-read every single word of all forty passages from question 1 onward.', 'Relire mot à mot l’ensemble des quarante textes depuis le début.'),
        ],
        {
          fr: 'Il vous reste quatre minutes avant la fin de l’épreuve du TEF CE. Quelle routine de révision maximise vos points ?',
          explain: b('Target ONLY flagged items first, trust your earlier clear reads, and verify 40/40 bubbles are filled (zero negative penalty!).', 'Concentrez les 4 minutes sur les drapeaux et vérifiez que les 40 questions ont bien une réponse validée.'),
        },
      ),
      gap(
        P.completeText,
        'En lisant les premiers mots de chaque ___, on distingue vite le bilan chiffré de l’___ des riverains, puis on cible le ___ proposé au vote.',
        [['paragraphe'], ['objection'], ['compromis']],
        {
          choices: [
            ['paragraphe', 'banc', 'badge'],
            ['objection', 'astreinte', 'tonte'],
            ['compromis', 'comptage', 'sondage'],
          ],
          explain: b('Paragraphe (paragraph), objection des riverains (residents’ objection), compromis proposé au vote (compromise put to vote).', 'Premier mots du paragraphe, objection des riverains, compromis soumis au vote.'),
        },
      ),
      sort(
        b('Sort each opening phrase into Context / Positive outcome or Criticism / Future compromise.', 'Classez : Contexte / Bilan positif ou Critique / Compromis à venir.'),
        [b('Context / Positive outcome', 'Contexte / Bilan positif'), b('Criticism / Future compromise', 'Critique / Compromis à venir')],
        [
          ['Les relevés confirment un doublement…', 0],
          ['Toutefois, plusieurs associations jugent…', 1],
          ['La présente charte s’applique à l’ensemble…', 0],
          ['Le vote budgétaire tranchera un compromis…', 1],
          ['76 % des équipes estiment que…', 0],
          ['Sauf astreinte technique rémunérée ou crise…', 1],
        ],
      ),
      ord(
        P.order,
        'Chaque paragraphe remplit une fonction précise qu’on repère dès la première ligne.',
        {
          tr: b('Each paragraph serves a clear role spotted right from its first line.', 'Chaque paragraphe remplit une fonction précise qu’on repère dès la première ligne.'),
          extra: ['jamais'],
          explain: b('Subject (Chaque paragraphe) + verb (remplit) + object (une fonction précise) + relative clause (qu’on repère dès la première ligne).', 'Remarquez le pronom relatif « qu’ » reprenant « fonction précise ».'),
        },
      ),
      conj(
        'parcourir',
        b('Present tense (skimming or scanning through a document)', 'Présent (parcourir rapidement un texte)'),
        [
          ['je', 'parcours'],
          ['tu', 'parcours'],
          ['il / elle', 'parcourt'],
          ['nous', 'parcourons'],
          ['vous', 'parcourez'],
          ['ils / elles', 'parcourent'],
        ],
        {
          given: [0, 3],
          explain: b('Like courir: je parcours, il parcourt (-t, no double r in present!), nous parcourons, ils parcourent.', 'Comme courir : un seul r au présent (il parcourt, nous parcourons, ils parcourent).'),
        },
      ),
      dict(
        'L’envoi différé protège la récupération nocturne sans bloquer les urgences techniques.',
        {
          voice: 'f',
          hint: b('Watch "L’envoi" (masculine noun, no final -e), "différé", and "récupération".', 'Attention au masculin « L’envoi différé » (sans e) et à « récupération ».'),
        },
      ),
      say(
        'Je repère la fonction de chaque paragraphe avant de vérifier le détail exact.',
        b('I identify each paragraph’s role before verifying the exact detail.', 'Je repère la fonction de chaque paragraphe avant de vérifier le détail exact.'),
        { tip: b('Keep smooth rhythm across "de_chaque_paragraphe" and clear stress on "détail exact".', 'Articulez nettement la fin de « détail exact ».'), },
      ),
    ],
    [
      b('Spend 15 seconds tagging paragraph roles ([Context | Data | Objection | Compromise]) before diving into details.', 'Consacrez 15 secondes à étiqueter chaque paragraphe avant de chercher un détail précis.'),
      b('Cross-reference two short paragraphs cleanly when a single question asks both "when" and "how".', 'Croisez vite deux paragraphes ciblés si la question combine deux critères (ex. exception + suivi).'),
      b('Do not second-guess clear Zone 1 answers during the final 4-minute buffer; focus exclusively on flagged items.', 'Pendant les 4 dernières minutes, vérifiez uniquement vos questions marquées sans défaire vos choix sûrs.'),
      b('Anchor on "Toutefois" (P3) and "Le vote / La décision" (P4) whenever a prompt asks about objections or resolutions.', 'Cherchez « Toutefois » pour les objections et la fin du texte pour le compromis ou la décision.'),
    ],
    [
      ['une gestion différenciée', b('selective / differentiated park maintenance', 'entretien adapté selon les zones d’un espace vert')],
      ['une astreinte', b('paid on-call duty', 'période où le salarié reste joignable en cas d’urgence')],
      ['un envoi différé', b('scheduled delayed email sending', 'programmation d’un courriel pour les heures ouvrées')],
      ['un suivi semestriel', b('half-yearly / six-month review', 'évaluation réalisée tous les six mois')],
      ['trancher un compromis', b('to decide / settle on a compromise', 'valider officiellement une solution d’équilibre')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-13-l5-tef-assignment', 'tef26-ce-13-l5-devoir-note-tef'],
    b('Graded TEF Assignment: High-Speed 60-Minute Simulation', 'Devoir noté type TEF : simulation rapide sous contrainte de temps'),
    b('Run a full-speed TEF CE sprint alternating 35s notices, 40s emails, 45s letters, 50s articles, and a 55s four-paragraph capstone.', 'Réussir un sprint chronométré type TEF alternant avis en 35 s, courriels en 40 s, lettres en 45 s, articles en 50 s et synthèse en 55 s.'),
    [
      b('Switch seamlessly between 35-second rapid notices and 55-second multi-paragraph syntheses', 'Passer sans rupture des avis rapides en 35 s aux synthèses multi-paragraphes en 55 s'),
      b('Apply question-first anchors and 3-strike elimination automatically under countdown timers', 'Appliquer automatiquement ancres visuelles et filtre d’élimination sous compte à rebours'),
      b('Reach 100 % completion with zero unverified guesses on high-speed B2 reading prompts', 'Boucler l’ensemble du devoir dans les temps en vérifiant chaque pivot restrictif'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Speed-Scanning Sprint (B2)', 'Devoir noté type TEF : sprint de lecture rapide (B2)'),
        b(
          '**Simulation Protocol**: Notice how the countdown timers tighten across document formats (`35s` notice -> `40s` email -> `45s` letter -> `50s` articles -> `55s` capstone). Read the **question stem first**, lock onto the **anchor**, reject **exaggerations/hors-texte**, and protect your finish!',
          '**Protocole du sprint** : les chronos s’ajustent au format (`35 s` avis -> `40 s` courriel -> `45 s` lettre -> `50 s` articles -> `55 s` synthèse). Lisez **la question d’abord**, ciblez l’**ancre**, éliminez **excès et hors-texte** et tenez le rythme !',
        ),
      ),
      doc(
        {
          look: 'notice',
          title: b('Complexe aquatique Jean-Drapeau - Bassin olympique', 'Complexe aquatique Jean-Drapeau - Bassin olympique'),
          text: 'HORAIRE SPÉCIAL COMPÉTITION\nEn raison du championnat régional de natation, le bassin olympique de 50 mètres est réservé exclusivement aux athlètes accrédités du vendredi 12 juin à 14 h au dimanche 14 juin à 18 h.\nLe bassin récréatif à vagues et la pataugeoire demeurent accessibles au grand public sans modification de tarif, mais les couloirs de nage libre sont suspendus durant tout le week-end.',
        },
        b('Fast notice (35s): Can an ordinary swimmer use lap-swim lanes on Saturday June 13 afternoon?', 'Avis rapide (35 s) : un nageur grand public peut-il utiliser les couloirs de nage libre le samedi 13 juin après-midi ?'),
        [
          b('No; lap-swim lanes are suspended all weekend, though the wave pool and wading pool remain open.', 'Non ; les couloirs de nage libre sont suspendus tout le week-end, seuls le bassin à vagues et la pataugeoire restent ouverts.'),
          b('Yes, at a reduced entrance fee from 2 p.m. onward.', 'Oui, à tarif réduit à partir de 14 h.'),
          b('No, the entire aquatic complex is closed to all visitors until Monday.', 'Non, tout le complexe aquatique ferme au public jusqu’à lundi.'),
          b('Yes, provided they bring a swimming cap to the 50-meter pool.', 'Oui, s’il porte un bonnet dans le bassin de 50 mètres.'),
        ],
        {
          timer: 35,
          explain: b('Anchor on "couloirs de nage libre" in line 4: "sont suspendus durant tout le week-end" (June 12 2 p.m. - June 14 6 p.m.).', 'Ancre sur « couloirs de nage libre » : suspendus tout le week-end ; seuls bassin à vagues et pataugeoire restent accessibles.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Colloque Francophonie 2026 - Remboursement des billets de train', 'Colloque Francophonie 2026 - Remboursement des billets de train'),
          text: 'Objet : Justificatifs de transport - Intervenants invités\n\nChers intervenants,\nNous prenons en charge votre aller-retour en train 2e classe sur présentation des justificatifs originaux numérisés en PDF sur la plateforme dédiée avant le 25 mai.\nLes réservations en 1re classe seront remboursées uniquement à hauteur du tarif 2e classe de référence, et les factures transmises par simple courriel sans dépôt sur la plateforme ne pourront pas être réglées.',
        },
        b('Fast email (40s): What happens if an invited speaker booked a 1st-class train ticket and emails the PDF instead of uploading it?', 'Courriel rapide (40 s) : que se passe-t-il si un intervenant a pris un billet 1re classe et envoie le PDF par simple courriel ?'),
        [
          b('It will not be reimbursed until uploaded onto the dedicated platform, and even then only up to the 2nd-class rate.', 'Il ne sera pas remboursé tant qu’il n’est pas déposé sur la plateforme, et uniquement à hauteur du tarif 2e classe.'),
          b('The organizers refund 100 % of the 1st-class fare straight from the email.', 'Les organisateurs remboursent 100 % de la 1re classe dès réception du courriel.'),
          b('Only tickets sent by postal mail before May 25 qualify for full payment.', 'Seuls les billets envoyés par la poste avant le 25 mai sont payés intégralement.'),
          b('1st-class travelers lose all reimbursement rights even on the platform.', 'Les voyageurs en 1re classe perdent tout droit au remboursement même sur la plateforme.'),
        ],
        {
          timer: 40,
          explain: b('Two anchors: "uniquement à hauteur du tarif 2e classe" AND "factures transmises par simple courriel... ne pourront pas être réglées".', 'Double verrou : plafond au tarif 2e classe ET dépôt obligatoire sur la plateforme (le simple courriel est refusé).'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Banque Mutuelle Atlantique - Renouvellement et plafonds', 'Banque Mutuelle Atlantique - Renouvellement et plafonds'),
          text: 'Madame,\nVotre nouvelle carte bancaire vient d’être expédiée par pli séparé ; son code confidentiel reste identique au précédent.\nPour des raisons de sécurité, les paiements hors zone euro sont temporairement désactivés par défaut jusqu’à votre premier retrait ou achat avec saisie du code PIN en magasin. Vous pourrez ensuite activer l’option voyage internationale à tout moment depuis votre application mobile sans contacter de conseiller.',
        },
        b('Fast letter (45s): Before flying abroad tomorrow, what must this customer do first so her new card works outside the eurozone?', 'Lettre rapide (45 s) : avant de partir à l’étranger demain, que doit faire d’abord cette cliente pour payer hors zone euro ?'),
        [
          b('Make one ATM withdrawal or in-store PIN purchase first, then enable international travel in the mobile app.', 'Effectuer un premier retrait ou achat en magasin avec code PIN, puis activer l’option voyage dans l’application mobile.'),
          b('Wait for a brand-new secret PIN code arriving by registered mail.', 'Attendre un nouveau code confidentiel envoyé par lettre recommandée.'),
          b('Call a bank advisor to unlock international payments manually.', 'Téléphoner obligatoirement à un conseiller pour activer la carte.'),
          b('Ask the bank to send a second card specifically for non-euro purchases.', 'Demander une deuxième carte bancaire réservée à l’étranger.'),
        ],
        {
          timer: 45,
          explain: b('PIN stays identical; foreign payments stay blocked UNTIL ("jusqu’à") first ATM/store PIN use, followed by self-activation in the mobile app ("sans contacter de conseiller").', 'Même code confidentiel ; déblocage après un premier retrait ou achat avec code PIN, puis activation dans l’appli mobile sans appeler de conseiller.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Le retour subventionné des trains de nuit régionaux', 'Le retour subventionné des trains de nuit régionaux'),
          text: 'Relancées depuis 2024 avec un appui budgétaire public, trois liaisons nocturnes reliant Lyon, Toulouse et Nice affichent un taux de remplissage supérieur à 82 % pendant les vacances scolaires.\n\nCependant, leur rentabilité hors congés reste fragile en raison des coûts de traction nocturne et des fenêtres de travaux ferroviaires qui décalent certains départs après minuit, décourageant la clientèle d’affaires.',
        },
        b('Fast article (50s): What prevents these regional night trains from achieving steady profitability outside school holidays?', 'Article rapide (50 s) : qu’est-ce qui fragilise la rentabilité de ces trains de nuit hors vacances scolaires ?'),
        [
          b('High nighttime traction costs and rail-maintenance windows pushing departures past midnight, deterring business travelers.', 'Les coûts de traction nocturne et les fenêtres de travaux qui retardent certains départs après minuit, dissuadant la clientèle d’affaires.'),
          b('Empty trains averaging under 20 % occupancy during school holidays.', 'Un taux de remplissage inférieur à 20 % pendant les vacances scolaires.'),
          b('Lack of any public subsidy support since 2024.', 'L’absence totale de subvention publique depuis 2024.'),
          b('Too many daytime business travelers crowding out sleeping cars.', 'L’afflux excessif de voyageurs d’affaires qui sature les voitures-couchettes.'),
        ],
        {
          timer: 50,
          explain: b('Anchor on "rentabilité hors congés reste fragile en raison de": nighttime traction costs + track works pushing departures past midnight -> business travelers stay away.', 'Deux causes précises après « en raison de » : coûts de traction nocturne et travaux décalant des départs après minuit.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Réseau des médiathèques - Priorités budgétaires 2026', 'Réseau des médiathèques - Priorités budgétaires 2026'),
          text: 'Face à une hausse de 28 % des licences de livres numériques facturées aux bibliothèques publiques, la direction métropolitaine a choisi de maintenir inchangé le budget d’acquisition papier pour les ouvrages jeunesse et les manuels de français langue étrangère.\n\nL’économie nécessaire est réalisée sur les abonnements aux bases de revues spécialisées peu consultées, dont la fréquentation annuelle représentait moins de 2 % des connexions du réseau.',
        },
        b('Fast brief (50s): How does the library network absorb the 28 % spike in e-book license fees?', 'Note rapide (50 s) : comment le réseau absorbe-t-il la hausse de 28 % des licences numériques ?'),
        [
          b('By cutting rarely used specialist journal subscriptions (<2 % of traffic) while protecting youth books and French-learning manuals.', 'En réduisant les abonnements à des revues spécialisées peu consultées (<2 % des clics) tout en préservant jeunesse et manuels de FLE.'),
          b('By cutting print purchases of children’s books and French-language manuals by 28 %.', 'En réduisant de 28 % les achats papier jeunesse et de français langue étrangère.'),
          b('By cancelling all digital e-book lending across metropolitan branches.', 'En supprimant totalement le prêt de livres numériques dans le réseau.'),
          b('By charging library members an extra 28 % annual subscription fee.', 'En augmentant de 28 % la cotisation annuelle des usagers.'),
        ],
        {
          timer: 50,
          explain: b('Anchor on "L’économie nécessaire est réalisée sur": rarely consulted specialist journal subscriptions (<2 % traffic), leaving print youth + FLE manuals intact.', 'L’économie cible les revues spécialisées peu consultées (<2 %), sans toucher aux achats papier jeunesse et FLE.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Des espaces de cotravail dans les villes moyennes du Québec', 'Des espaces de cotravail dans les villes moyennes du Québec'),
          text: 'Implantés dans d’anciennes gares ou caisses populaires à Rimouski, Joliette et Drummondville, les tiers-lieux municipaux affichent un taux d’abonnement de 88 % chez les travailleurs hybrides.\n\nAu-delà du débit fibre optique, les usagers citent en premier lieu la rupture de l’isolement professionnel et la séparation claire entre domicile et bureau, même si le manque de salles insonorisées pour visioconférences reste le principal point à corriger.',
        },
        b('Fast article (50s): What is both the #1 benefit cited by hybrid users and the main flaw needing improvement?', 'Article rapide (50 s) : quel est à la fois le premier atout cité par les usagers et le principal défaut à corriger ?'),
        [
          b('Breaking isolation and separating home from work; lack of soundproof video-call rooms remains the main weakness.', 'Rompre l’isolement et séparer foyer et bureau ; le manque de salles insonorisées pour visioconférences reste le point faible.'),
          b('Slow optical fiber speed; municipal subscription rates stay below 50 %.', 'Un débit fibre insuffisant ; un abonnement municipal inférieur à 50 %.'),
          b('Free coffee service; hybrid workers refuse to meet colleagues locally.', 'Le café gratuit ; le refus des travailleurs hybrides de croiser des collègues.'),
          b('Converting active train platforms; noise from passing trains disrupts fiber cables.', 'La présence de trains bruyants qui coupent la connexion fibre.'),
        ],
        {
          timer: 50,
          explain: b('Anchor on "en premier lieu" (breaking isolation + home/work boundary, beyond fiber) and "principal point à corriger" (lack of soundproof video-call booths).', 'Atout principal : rompre l’isolement et séparer domicile/bureau ; défaut principal : manque de salles insonorisées pour visio.'),
        },
      ),
      gap(
        P.completeText,
        'Devant un texte long, lisez d’abord la question, repérez un chiffre ou un ___ d’exclusion comme « hormis », vérifiez le ___ concerné et éliminez tout détail ___ .',
        [['pivot'], ['paragraphe'], ['hors-texte']],
        {
          choices: [
            ['pivot', 'quai', 'tarif'],
            ['paragraphe', 'code', 'créneau'],
            ['hors-texte', 'hybride', 'nocturne'],
          ],
          explain: b('Un pivot d’exclusion (exclusion hinge), le paragraphe concerné (relevant paragraph), détail hors-texte (out-of-scope detail).', 'Pivot d’exclusion, paragraphe concerné, détail hors-texte.'),
        },
      ),
      ord(
        P.order,
        'En cas de blocage, marquez la question pour préserver vos dernières minutes.',
        {
          tr: b('If stuck, flag the question to protect your final minutes.', 'En cas de blocage, marquez la question pour préserver vos dernières minutes.'),
          extra: ['toujours'],
          explain: b('Condition (En cas de blocage,) + imperative (marquez la question) + purpose (pour préserver vos dernières minutes).', 'Réflexe d’examen chronométré : sauter, marquer et protéger la fin.'),
        },
      ),
      conj(
        'résoudre',
        b('Present tense (solving tough exam items efficiently)', 'Présent (résoudre rapidement une difficulté)'),
        [
          ['je', 'résous'],
          ['tu', 'résous'],
          ['il / elle', 'résout'],
          ['nous', 'résolvons'],
          ['vous', 'résolvez'],
          ['ils / elles', 'résolvent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular drops d and takes -s/-s/-t (je résous, il résout); plural switches stem to résolv- (nous résolvons, ils résolvent).', 'Singulier en -s/-s/-t sans d (je résous, il résout), pluriel sur le radical résolv- (nous résolvons, ils résolvent).'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Synthèse finale - Projet pilote de navettes autonomes électriques', 'Synthèse finale - Projet pilote de navettes autonomes électriques'),
          text: 'P1. Cadre : Pendant dix-huit mois, deux agglomérations francophones ont testé six navettes électriques sans conducteur sur un boulevard réservé reliant un hôpital universitaire à la gare centrale.\n\nP2. Exploitation : Circulant à 22 km/h de moyenne avec un opérateur de sécurité à bord durant toute la phase d’essai, les véhicules ont transporté 140 000 passagers sans collision responsable.\n\nP3. Obstacles techniques : Toutefois, les chutes de neige abondantes et les feuilles mouillées d’automne ont perturbé les capteurs optiques à dix-neuf reprises, obligeant l’opérateur à reprendre la conduite manuelle.\n\nP4. Décision 2026 : Le conseil de mobilité valide la prolongation du service sur site protégé jusqu’en 2028, mais écarte tout déploiement sur voirie ouverte mixte tant que la fiabilité hivernale n’atteindra pas 99,5 %.',
        },
        b('Capstone synthesis (55s): Which statement accurately captures BOTH the pilot’s safety constraint (P2-P3) AND the 2026 board decision (P4)?', 'Synthèse finale (55 s) : quelle phrase résume exactement la contrainte technique (P2-P3) ET la décision 2026 (P4) ?'),
        [
          b('An onboard safety operator took manual control 19 times due to snow or wet leaves; the board extended the protected-lane pilot until 2028 but barred open mixed traffic until winter reliability hits 99.5 %.', 'Un opérateur à bord a repris les commandes à 19 reprises à cause de la neige ou des feuilles mouillées ; le conseil prolonge l’essai en voie réservée jusqu’en 2028 mais exclut la voirie ouverte tant que la fiabilité hivernale n’atteint pas 99,5 %.'),
          b('The driverless shuttles ran completely unattended with zero weather incidents and now enter open city traffic immediately.', 'Les navettes ont circulé sans aucun agent à bord ni incident météo et intègrent dès maintenant la circulation générale.'),
          b('Because of 19 severe collisions, the mobility board cancelled the shuttle service permanently.', 'En raison de 19 collisions graves, le conseil a annulé définitivement les navettes.'),
          b('The shuttles reached 99.5 km/h average speed between the hospital and central station.', 'Les navettes atteignaient une vitesse moyenne de 99,5 km/h entre l’hôpital et la gare.'),
        ],
        {
          timer: 55,
          explain: b('Paragraph-map synthesis: P2 had a safety operator onboard + 0 at-fault collisions; P3 notes 19 manual takeovers in snow/wet leaves; P4 extends protected corridor to 2028 while barring open mixed streets until 99.5 % winter reliability.', 'Croisement P2-P3-P4 : opérateur présent à bord, 19 reprises manuelles pour météo, prolongation en site protégé jusqu’en 2028 mais refus en voirie mixte sous 99,5 %.'),
        },
      ),
    ],
    [
      b('Adapt pacing per format: 35s notices, 40s emails, 45s letters, 50s B2 articles, 55s multi-paragraph syntheses.', 'Adaptez votre rythme au format : 35 s avis, 40 s courriel, 45 s lettre, 50 s article, 55 s synthèse.'),
      b('Check every conditional lock ("uniquement à hauteur de", "jusqu’à votre premier retrait") before clicking.', 'Vérifiez chaque verrou conditionnel (« uniquement à hauteur de », « jusqu’à… ») avant de valider.'),
      b('In four-paragraph texts, read P1-P4 role anchors first so multi-part capstone questions connect P2+P3+P4 smoothly.', 'Dans les textes à quatre paragraphes, reliez vite les rôles (Exploitation + Obstacle + Décision).'),
      b('Never leave any of the 40 TEF CE questions empty: zero penalty means every completed bubble can only add points.', 'Ne laissez jamais aucune des 40 questions sans réponse : sans point négatif, chaque case remplie peut rapporter.'),
    ],
    [
      ['un site protégé', b('dedicated / segregated transit lane', 'voie réservée séparée de la circulation générale')],
      ['la voirie ouverte', b('public mixed-traffic streets', 'chaussée partagée avec les véhicules ordinaires')],
      ['un taux de remplissage', b('passenger occupancy / load factor', 'pourcentage moyen de places occupées')],
      ['à hauteur de', b('up to a maximum limit of', 'dans la limite maximale d’un certain montant')],
      ['par pli séparé', b('under separate cover (separate mail)', 'dans un envoi postal distinct pour sécurité')],
    ],
  ),
];

export default lessons;
