import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Final 7-day execution bootcamp for TEF 2026 (C1 pacing & zero-penalty discipline). Automate the 60-minute Compréhension écrite triage across 40 free-navigation questions, stay calm through the 40-minute single-play Compréhension orale tunnel without carry-over panic, apply the strict zero-blank guessing rule (0 negative marking), budget the 60-minute Expression écrite split (20+35+5), and sustain energetic Expression orale delivery after hours of screen focus.',
    'Programme intensif des 7 derniers jours avant le TEF 2026 (rythme C1 et réflexe zéro pénalité). Automatisez la gestion des 60 minutes en Compréhension écrite (40 Q en navigation libre), gardez votre sang-froid dans le tunnel de 40 minutes en Compréhension orale, appliquez la règle zéro question vide (zéro point négatif), tenez le découpage 20+35+5 en Expression écrite et préservez votre énergie à l’Expression orale.',
  ),
  outcomes: [
    b('Execute the 3-phase 60-minute CE triage (banking speed on Q1-Q15 to win deep time on Q28-Q40)', 'Appliquer le triage en 3 phases sur 60 min de CE pour préserver du temps sur les textes C1-C2 (Q28-40)'),
    b('Prevent the CO tunnel domino spiral using the 3-second click-and-reset reflex on single-play clips', 'Éviter l’effet domino en CO grâce au réflexe validation-en-3-secondes sur chaque extrait unique'),
    b('Maximize expected score with disciplined two-option elimination and zero-blank completion (0 penalty)', 'Maximiser le score par élimination rapide et règle absolue zéro vide (zéro pénalité)'),
    b('Complete timed Sec A (85-130 w) and Sec B (205-260 w) essays plus energetic post-exam speaking resets', 'Réussir l’écrit complet chronométré (Sec A + Sec B) et la bascule d’énergie vers l’oral final'),
  ],
};

const DOC_AVIS_PISCINE_TRIAGE: Doc = {
  look: 'notice',
  title: b('Piscine Municipale Saint-Laurent - Horaires de vidange', 'Piscine Municipale Saint-Laurent - Horaires de vidange'),
  text: 'FERMETURE TECHNIQUE ANNUELLE\nLes bassins sportif et ludique seront fermés au public du lundi 12 au dimanche 18 mai inclus pour vidange réglementaire.\n• Les cartes d’abonnement trimestrielles sont prolongées automatiquement d’une semaine sans démarche.\n• Les cours d’aquagym du mardi soir sont transférés à la piscine du Parc dès 19 h.',
};

const DOC_CHRONIQUE_NUISANCES_SONORES: Doc = {
  look: 'article',
  title: b('Analyse urbaine : Capteurs sonores contre médiation de quartier', 'Analyse urbaine : Capteurs sonores contre médiation de quartier'),
  text: 'Déployés à titre expérimental le long des grands boulevards nocturnes, les radars antibruit automatiques sanctionnent efficacement les deux-roues modifiés mais montrent vite leurs limites face aux attroupements saisonniers devant les cafés. Faute d’associer les exploitants et riverains à une charte de médiation locale, la verbalisation pure tend à déplacer les nuisances de deux rues sans restaurer durablement la quiétude nocturne.',
};

const DOC_CONSIGNE_SALLE_TEF: Doc = {
  look: 'notice',
  title: b('Centre d’examen agréé - Protocole du jour J', 'Centre d’examen agréé - Protocole du jour J'),
  text: 'RÈGLES D’ACCÈS ET POSTE INFORMATIQUE\n• Présentez-vous 30 minutes avant l’appel avec la pièce d’identité exacte fournie lors de l’inscription et votre convocation.\n• Téléphones, montres connectées et notes papier demeurent enfermés au casier jusqu’à la sortie définitive.\n• Vérifiez aussitôt la disposition du clavier (AZERTY ou QWERTY), les touches d’accents et le volume du casque avant de lancer la session.',
};

const DOC_LEAD_VERGLAS_TRAM: Doc = {
  look: 'article',
  title: b('Faits divers - Verglas et tramways à l’arrêt à Grenoble', 'Faits divers - Verglas et tramways à l’arrêt à Grenoble'),
  text: 'Ce matin à Grenoble, une pluie verglaçante soudaine a immobilisé trois lignes de tramway dès sept heures. Coincés devant les stations gelées, des commerçants et des conducteurs ont rapidement improvisé une chaîne de covoiturage solidaire. Poursuivez ce récit en respectant le rythme 20 minutes (85 à 130 mots).',
};

const DOC_SUJET_CHRONO_ORDI: Doc = {
  look: 'article',
  title: b('Débat : Épreuves chronométrées sur ordinateur', 'Débat : Épreuves chronométrées sur ordinateur'),
  text: '« Les examens chronométrés sur ordinateur favorisent la rapidité superficielle au détriment de la réflexion approfondie. »\nRédigez une lettre argumentée au journal (205 à 260 mots) en rythme réel d’examen.',
};

const DOC_EXAM_BRUIT_TRAFIC: Doc = {
  look: 'article',
  title: b('Urbanisme : Pourquoi élargir les rocades aggrave la congestion', 'Urbanisme : Pourquoi élargir les rocades aggrave la congestion'),
  text: 'Contre l’intuition courante, l’ajout de voies autoroutières en entrée d’agglomération ne résorbe la congestion que de manière transitoire. En abaissant temporairement le temps de parcours, la capacité accrue incite de nouveaux ménages à s’éloigner davantage du centre et dissuade le report vers le train régional, reconstituant en quelques années un engorgement identique sur un axe pourtant élargi.',
};

const C = 'tef26-tr-09';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-09-l1-ce-60min-triage', 'tef26-tr-09-l1-triage-ce-60-minutes'],
    b('Days 7-6: 60-Min CE Triage & Free-Navigation Math', 'Jours 7-6 : triage 60 min en CE et navigation libre'),
    b('Stop losing late-exam points to clock drift: bank easy speed on Q1-Q15 and invest calmly in dense Q28-Q40 texts.', 'Cesser de manquer les dernières questions par manque de temps : gagner de la marge sur Q1-15 pour sécuriser Q28-40.'),
    [
      b('Follow the 3-phase 60-minute budget across all 40 free-navigation CE questions', 'Appliquer le découpage en 3 phases sur 60 min pour les 40 QCM en navigation libre de la CE'),
      b('Solve short practical notices inside 30 seconds while reserving 90-120 seconds for complex editorials', 'Traiter les avis courts en 30 secondes afin d’allouer jusqu’à deux minutes aux articles denses'),
      b('Execute a strict minute-58 flag sweep so zero questions ever remain blank', 'Effectuer un balayage final à la 58e minute pour ne laisser aucune question vide'),
    ],
    12,
    [
      exam(
        b('TEF CE Clock Math: 40 Questions, 60 Minutes, Free Navigation', 'Calcul horaire TEF CE : 40 questions, 60 minutes, navigation libre'),
        b(
          'Although 60 minutes for 40 questions averages **90 seconds per item**, spending 90 seconds on Q4 or Q11 leaves you panicked at Q33! Unlike Listening, **Compréhension écrite lets you navigate freely backward and forward** and carries **zero negative marking**. Use Q1-Q15 to **bank 10+ spare minutes** for the dense philosophical and press passages at Q28-Q40.',
          'Soixante minutes pour 40 questions donnent en moyenne **90 secondes par item**, mais passer 90 s sur la question 4 vous met en danger dès la question 33 ! En **Compréhension écrite**, la **navigation est libre** et les erreurs entraînent **zéro pénalité**. Utilisez Q1-Q15 pour **économiser plus de 10 minutes d’avance** avant Q28-Q40.',
        ),
      ),
      card(
        b('The Three-Phase 60-Minute CE Pacing Split', 'Le plan en trois phases sur 60 minutes en CE'),
        b(
          'Stick to these checkpoints on the top-right exam clock:',
          'Gardez ces repères exacts sur le chronomètre de l’écran :',
        ),
        {
          table: {
            head: [b('Phase', 'Phase'), b('Target Clock', 'Horloge cible'), b('Tactic', 'Réflexe')],
            rows: [
              ['Q1 - Q15 (A1-B1)', b('00:00 -> 12:00 (12 min)', '00:00 -> 12:00 (12 min)'), b('Scan keyword -> match -> move on in ~45 s max', 'Repérage direct en 45 s max sans relire trois fois')],
              ['Q16 - Q30 (B2)', b('12:00 -> 34:00 (22 min)', '12:00 -> 34:00 (22 min)'), b('Watch contrast/scope; flag & click best guess after 85 s', 'Surveiller les pivots ; marquer et avancer à 85 s')],
              ['Q31 - Q40 (C1-C2)', b('34:00 -> 56:00 (22 min)', '34:00 -> 56:00 (22 min)'), b('Read full argument carefully; check nuance & tone', 'Lire l’argument complet ; vérifier portée et ironie')],
              ['Sweep (All flagged)', b('56:00 -> 60:00 (4 min)', '56:00 -> 60:00 (4 min)'), b('Resolve flags & confirm 40/40 answered (0 blanks!)', 'Revoir les questions marquées et vérifier 40/40')],
            ],
          },
        },
      ),
      flash(
        b('Pacing & triage vocabulary for exam week', 'Vocabulaire de stratégie et gestion du temps'),
        [
          ['en amont', b('upstream / ahead of time', 'à l’avance, avant la difficulté principale')],
          ['trancher sans délai', b('to decide promptly without stalling', 'choisir une option rapidement sans s’enliser')],
          ['faire l’impasse sur', b('to skip / leave blank (fatal error!)', 'négliger ou laisser sans réponse (erreur évitable)')],
          ['cocher d’office', b('to check / select immediately as fallback', 'valider systématiquement une option plutôt que du vide')],
          ['sous peine de', b('on pain of / at the risk of', 'sous la menace directe d’une conséquence')],
          ['un filet de sécurité', b('a safety net / time cushion', 'marge de temps réservée contre les imprévus')],
        ],
      ),
      doc(
        DOC_AVIS_PISCINE_TRIAGE,
        b('Speed Triage (30s target): What must quarterly pass holders do during the May 12-18 pool closure?', 'Triage rapide (30 s) : que doivent faire les titulaires d’un abonnement trimestriel du 12 au 18 mai ?'),
        [
          b('Nothing: their quarterly passes are automatically extended by one week.', 'Aucune démarche : leur abonnement est prolongé automatiquement d’une semaine.'),
          b('Call reception before May 12 to request a one-week paper voucher.', 'Téléphoner avant le 12 mai pour obtenir un bon de prolongation.'),
          b('Attend all swim sessions at Parc Pool every evening at 7:00 p.m.', 'Suivre tous les bains libres à la piscine du Parc chaque soir à 19 h.'),
          b('Purchase a new pass because subscriptions pause only for aquagym members.', 'Acheter un nouvel abonnement car seuls les inscrits d’aquagym sont couverts.'),
        ],
        {
          timer: 30,
          explain: b('Scan bullet 1 immediately: « prolongées automatiquement d’une semaine sans démarche » -> solved in under 20 seconds!', 'Le premier point donne directement la réponse (« automatiquement… sans démarche ») : gagnez 60 secondes d’avance !'),
        },
      ),
      doc(
        DOC_CHRONIQUE_NUISANCES_SONORES,
        b('Deep Read (55s target): Why do automated noise radars alone fail to restore lasting neighborhood calm near cafés?', 'Lecture ciblée (55 s) : pourquoi les radars antibruit seuls échouent-ils à rétablir durablement le calme près des cafés ?'),
        [
          b('Without involving local owners and residents in mediation, ticketing merely shifts street noise two blocks away.', 'Sans charte de médiation locale avec exploitants et riverains, les amendes déplacent simplement le bruit de deux rues.'),
          b('Automated sensors fail to detect modified motorcycles along major boulevards.', 'Les capteurs ne parviennent pas à détecter les deux-roues modifiés sur les boulevards.'),
          b('Bar owners have successfully banned all automated sensors across the city center.', 'Les gérants de cafés ont fait interdire tous les capteurs sonores en centre-ville.'),
          b('Seasonal crowds disappear permanently once fines are issued automatically.', 'Les attroupements saisonniers disparaissent définitivement dès la première verbalisation.'),
        ],
        {
          timer: 55,
          explain: b('Contrast « sanctionnent efficacement les deux-roues » vs « montrent vite leurs limites… tend à déplacer les nuisances de deux rues ».', 'Les radars marchent sur les deux-roues mais déplacent seulement les attroupements faute de médiation locale.'),
        },
      ),
      mc(
        P.best,
        [
          b('Éliminer deux options manifestement fausses, valider votre meilleur choix, marquer la question et poursuivre aussitôt.', 'Éliminer deux options manifestement fausses, valider votre meilleur choix, marquer la question et poursuivre aussitôt.'),
          b('Relire le texte entier quatre fois jusqu’à obtenir une certitude absolue au prix de cinq minutes.', 'Relire le texte entier quatre fois jusqu’à obtenir une certitude absolue au prix de cinq minutes.'),
          b('Laisser la question vide sans rien cocher pour éviter un retrait de points.', 'Laisser la question vide sans rien cocher pour éviter un retrait de points.'),
          b('Cliquer au hasard en cinq secondes sur les dix questions restantes sans lire aucun mot.', 'Cliquer au hasard en cinq secondes sur les dix questions restantes sans lire aucun mot.'),
        ],
        {
          fr: 'À la 42e minute de la CE, il reste douze questions et l’une d’elles vous résiste après 85 secondes. Quel réflexe protège le mieux votre score ?',
          explain: b('Eliminate + pick provisional answer + flag + move on: guarantees a 50%+ guess right now AND lets you return if you finish with spare minutes!', 'Éliminer deux choix, cocher une réponse provisoire et marquer protège des zéros vides tout en laissant place à un retour en fin d’épreuve.'),
        },
      ),
      sort(
        b('Sort these CE behaviors: High-ROI Pacing Habit vs Costly Clock-Trap.', 'Classez ces réflexes de Compréhension écrite : Habitude rentable ou Piège chronophage.'),
        [b('High-ROI pacing habit', 'Habitude rentable'), b('Costly clock-trap', 'Piège chronophage')],
        [
          ['Traiter Q1-Q15 en moins de 12 minutes pour constituer une réserve de temps.', 0],
          ['Passer trois minutes sur une ambiguïté de la question 9 par perfectionnisme.', 1],
          ['Toujours cocher une réponse provisoire avant de marquer une question douteuse.', 0],
          ['Laisser des cases vides par crainte imaginaire de points négatifs.', 1],
          ['Consacrer les 4 dernières minutes à vérifier que les 40 cercles sont remplis.', 0],
        ],
      ),
      gap(
        P.completeText,
        'En Compréhension écrite, la navigation libre permet d’économiser un ___ de sécurité en ___ sur les avis courts, sans jamais faire l’ ___ sur une question finale faute de temps.',
        [['filet'], ['amont'], ['impasse']],
        {
          choices: [
            ['filet', 'bruit', 'retard'],
            ['amont', 'aval', 'retard'],
            ['impasse', 'avance', 'économie'],
          ],
          explain: b('« Un filet de sécurité » (safety cushion), « en amont » (early on / upstream), and « faire l’impasse sur » (skip/leave blank).', '« Un filet de sécurité en amont » et « faire l’impasse sur » (expression idiomatique exacte).'),
        },
      ),
      ord(
        P.order,
        'Écartez deux options fausses et validez votre meilleur choix sans laisser aucun vide.',
        {
          tr: b('Eliminate two wrong options and confirm your best choice without leaving any blank.', 'Écartez deux options fausses et validez votre meilleur choix sans laisser aucun vide.'),
          extra: ['jamais'],
          explain: b('Clean positive-negative structure: « Écartez… et validez… sans laisser aucun vide » (no « jamais » needed).', 'Impératif double net suivi de « sans laisser aucun vide ».'),
        },
      ),
      say(
        'Je gagne de l’avance sur les quinze premières questions afin d’aborder sereinement la fin de l’épreuve.',
        b('I build a lead on the first fifteen questions in order to tackle the end of the test calmly.', 'Je gagne de l’avance sur les quinze premières questions afin d’aborder sereinement la fin de l’épreuve.'),
        { tip: b('Speak calmly and steadily as a mental pacing anchor before starting practice sets.', 'Prononcez cette phrase avec calme comme repère mental de gestion du rythme.') },
      ),
    ],
    [
      b('Bank 10+ spare minutes on Q1-Q15 so you never rush dense C1-C2 readings at Q31-Q40.', 'Gagnez plus de 10 minutes d’avance sur Q1-15 pour lire sereinement les textes denses Q31-40.'),
      b('Always lock a provisional guess before flagging a hard CE item: zero penalty makes blank answers pure self-sabotage.', 'Validez toujours une réponse provisoire avant de marquer un item : un vide coûte des points gratuits.'),
      b('Reserve the final 4 minutes strictly for resolving flags and confirming 40/40 submitted items.', 'Gardez 4 minutes en fin d’épreuve pour revoir les questions marquées et vérifier le 40/40.'),
    ],
    [
      ['en amont', b('ahead of time / early in the process', 'avant l’étape critique, en préparation préalable')],
      ['faire l’impasse sur', b('to skip / leave unanswered', 'laisser de côté ou négliger par manque de temps')],
      ['un filet de sécurité', b('a buffer / time cushion', 'réserve protectrice contre un imprévu')],
      ['la quiétude nocturne', b('nighttime peace and quiet', 'calme paisible des rues durant la nuit')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-09-l2-co-tunnel-zero-penalty', 'tef26-tr-09-l2-endurance-co-et-zero-penalite'],
    b('Days 5-4: 40-Min CO Tunnel & Zero-Blank Reflex', 'Jours 5-4 : endurance tunnel en CO et zéro pénalité'),
    b('Survive the forward-only 40-minute Listening tunnel by pre-reading options, clicking inside 3 seconds, and preventing domino panic.', 'Tenir les 40 minutes en sens unique de la Compréhension orale : prélecture des choix, clic en trois secondes et zéro effet domino.'),
    [
      b('Pre-read the four choices during pre-audio silence to spot the exact contrast you need to listen for', 'Pré-lire les quatre options durant le silence initial pour cibler l’écoute sur le contraste clé'),
      b('Apply the 3-second click-and-reset rule after each single-play clip so one tough item never ruins Q+1', 'Valider dans les 3 secondes après chaque extrait unique afin d’éviter l’effet domino sur la question suivante'),
      b('Maximize zero-penalty guessing odds using quick polarity and partial-elimination instincts', 'Optimiser ses choix sans pénalité par élimination rapide des contraires'),
    ],
    12,
    [
      trap(
        b('The Double-Loss Spiral in CO Tunnel Mode', 'L’effet domino mortel dans le tunnel CO'),
        b(
          'In **Compréhension orale (40 Q / 40 min)**, clips play **once only** and **you cannot go back**. The #1 exam-day disaster is **regret carry-over**: you hesitate for 8 extra seconds over Q19, miss the opening sentence of Q20, panic on Q21, and lose **three points for one hard clip**! Train the **3-second release**: click your best educated guess, exhale, and focus 100% on the new screen.',
          'En **Compréhension orale (40 Q / 40 min)**, l’extrait passe **une seule fois** et **tout retour en arrière est impossible**. La pire erreur du jour J est l’**effet domino** : hésiter 8 secondes de trop sur la question 19 fait manquer le début de la question 20 puis déstabilise la 21, soit **trois points perdus pour un seul extrait difficile** ! Validez en **3 secondes**, expirez et passez mentalement à l’écran suivant.',
        ),
      ),
      tip(
        b('The 4-Step Single-Play Audio Loop', 'La boucle en 4 gestes à chaque extrait audio'),
        b(
          '1. **Pre-read (5-8s)**: Scan verbs and differences across A/B/C/D (e.g., *only Tuesday* vs *except Tuesday*). 2. **Track the pivot**: Wait past false starts and compliments for *en fait non*, *sauf*, *toutefois*. 3. **Lock in 3s**: Click immediately once the clip ends (0 negative marking!). 4. **Clean slate**: Zero regret before the next clip starts.',
          '1. **Prélecture (5-8 s)** : repérez les écarts entre A, B, C, D (ex. *uniquement mardi* vs *sauf mardi*). 2. **Guettez le pivot** : attendez *en fait non*, *sauf*, *toutefois*. 3. **Clic en 3 s** : validez dès la fin du son (**zéro pénalité !**). 4. **Page tournée** : aucun regret avant l’extrait suivant.',
        ),
      ),
      flash(
        b('CO tunnel survival & elimination reflexes', 'Réflexes d’écoute unique et d’élimination'),
        [
          ['sans retour en arrière', b('forward-only / no going back', 'impossible de revenir sur une question précédente')],
          ['dès la première écoute', b('on the very first listen', 'sans seconde diffusion de l’enregistrement')],
          ['l’effet domino (m.)', b('domino chain-reaction error', 'une erreur qui fait manquer les questions suivantes')],
          ['une écoute active', b('targeted active listening', 'écoute orientée par la prélecture des choix')],
          ['valider dans les trois secondes', b('to lock an answer within 3 seconds', 'cliquer vite sans hésitation prolongée')],
          ['zéro point négatif', b('zero negative marking', 'aucun point retiré pour une mauvaise réponse')],
        ],
      ),
      hear(
        'Attention aux abonnés de la ligne B du tramway : en raison de travaux nocturnes sur les voies, la circulation sera entièrement interrompue après vingt-deux heures du lundi au jeudi inclus. En revanche, le service reprendra normalement le vendredi soir ainsi que toute la fin de semaine, sauf avis météorologique contraire.',
        b('Quick Contrast Drill (25s): When does the tramway still run normally after 10:00 p.m.?', 'Exercice contraste rapide (25 s) : quand le tramway circule-t-il normalement après 22 heures ?'),
        [
          b('Friday evenings and all weekend, unless weather alerts say otherwise', 'Le vendredi soir et toute la fin de semaine, sauf alerte météo contraire'),
          b('Every evening from Monday to Thursday after ten p.m.', 'Tous les soirs du lundi au jeudi après vingt-deux heures'),
          b('Only on Thursday evenings once track repairs finish early', 'Uniquement le jeudi soir après la fin anticipée des travaux'),
          b('Never: all evening tram service is suspended seven days a week', 'Jamais : le service du soir est supprimé sept jours sur sept'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Pre-reading Monday-Thursday vs Friday-weekend locks your ear onto « du lundi au jeudi inclus. En revanche… le vendredi soir ainsi que toute la fin de semaine ».', 'La prélecture des jours permet de capter aussitôt « En revanche… vendredi soir ainsi que toute la fin de semaine ».'),
        },
      ),
      hear(
        'Allô Thomas, c’est Sophie de la comptabilité. Tu avais réservé la salle Athéna pour mardi à quatorze heures ? Euh attends, je vérifie l’agenda partagé… pardon, l’équipe juridique l’occupe jusqu’à quinze heures, donc je viens de déplacer votre réunion en salle Minerve à quatorze heures trente. Merci de prévenir les deux clients externes par courriel.',
        b('Rapid Reset Drill (35s): Where and at what time does Thomas’s meeting finally take place?', 'Exercice réinitialisation (35 s) : où et à quelle heure la réunion de Thomas a-t-elle finalement lieu ?'),
        [
          b('In Room Minerve at 2:30 p.m. on Tuesday', 'En salle Minerve mardi à quatorze heures trente'),
          b('In Room Athéna at 2:00 p.m. on Tuesday', 'En salle Athéna mardi à quatorze heures'),
          b('In Room Minerve at 3:00 p.m. with the legal team', 'En salle Minerve à quinze heures avec l’équipe juridique'),
          b('In Room Athéna at 2:30 p.m. because the legal team canceled', 'En salle Athéna à quatorze heures trente suite à une annulation'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('« Attends, je vérifie… pardon » shifts BOTH room (Minerve) and time (14 h 30); do not anchor on Athéna 14 h!', 'La rectification change à la fois la salle (Minerve) et l’heure (14 h 30).'),
        },
      ),
      hear(
        'Soyons lucides : publier chaque trimestre un classement comparatif des hôpitaux rassure peut-être certains commentateurs épris de transparence chiffrée. Encore faudrait-il vérifier si ces palmarès ne poussent pas mécaniquement certains établissements à sélectionner les cas simples pour préserver leur rang statistique.',
        b('Endurance Drill (45s): What hidden risk of hospital rankings does the speaker question?', 'Endurance C1 (45 s) : quel effet pervers des classements d’hôpitaux l’orateur met-il en question ?'),
        [
          b('Rankings may incentivize hospitals to select easier medical cases simply to protect their statistical score.', 'Ces classements risquent d’inciter des hôpitaux à trier les cas simples pour préserver leur rang chiffré.'),
          b('Quarterly hospital rankings consistently improve emergency care for complex patients.', 'Les classements trimestriels améliorent systématiquement l’accueil des cas complexes.'),
          b('Hospital directors refuse on principle to publish any quarterly statistics.', 'Les hôpitaux refusent par principe toute transparence statistique.'),
          b('Commentators universally reject quantitative indicators as useless.', 'Les commentateurs jugent unanimement les indicateurs chiffrés inutiles.'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Wait past « rassure peut-être certains commentateurs » for « Encore faudrait-il vérifier si… sélectionner les cas simples ».', 'Après la concession initiale, « Encore faudrait-il vérifier si… » révèle l’effet pervers de sélection des patients.'),
        },
      ),
      mc(
        P.best,
        [
          b('Éliminer C et D en 1 seconde, cliquer sur A ou B avant la 3e seconde, puis concentrer toute votre attention sur le nouvel écran.', 'Éliminer C et D en 1 seconde, cliquer sur A ou B avant la 3e seconde, puis concentrer toute votre attention sur le nouvel écran.'),
          b('Rester huit secondes immobile à espérer que votre mémoire retrouve le dernier mot du locuteur.', 'Rester huit secondes immobile à espérer que votre mémoire retrouve le dernier mot du locuteur.'),
          b('Ne rien sélectionner pour éviter une éventuelle sanction négative dans le calcul final.', 'Ne rien sélectionner pour éviter une éventuelle sanction négative dans le calcul final.'),
          b('Appeler le surveillant en levant la main pour signaler que l’extrait était trop rapide.', 'Appeler le surveillant en levant la main pour signaler que l’extrait était trop rapide.'),
        ],
        {
          fr: 'En CO tunnel (Q29), l’extrait vient de finir : vous hésitez entre A et B après avoir écarté C et D. Que faites-vous ?',
          explain: b('50/50 odds with 0 penalty means locking A or B within 3 seconds protects both Q29 expected score AND Q30 focus!', 'Une chance sur deux avec zéro pénalité impose de cliquer en moins de 3 secondes pour sauver à la fois Q29 et votre écoute de Q30.'),
        },
      ),
      sort(
        b('Sort each CO behavior: Smart Tunnel Survival Move vs Costly Domino Mistake.', 'Classez ces attitudes en CO tunnel : Réflexe gagnant ou Erreur domino coûteuse.'),
        [b('Smart tunnel survival', 'Réflexe gagnant'), b('Costly domino mistake', 'Erreur domino coûteuse')],
        [
          ['Lire les différences entre A, B, C, D pendant le silence avant la bande-son.', 0],
          ['Ruminer une question manquée pendant que le locuteur suivant commence déjà à parler.', 1],
          ['Valider en moins de trois secondes dès la fin de l’enregistrement, même en cas de doute.', 0],
          ['Tenter de recopier mot à mot tout le discours sur le brouillon au risque de perdre le sens global.', 1],
          ['Repérer les mots pivots (« toutefois », « pardon, je rectifie », « sauf si »).', 0],
        ],
      ),
      gap(
        P.completeText,
        'En écoute ___, le fonctionnement ___ retour en arrière interdit toute hésitation prolongée : pré-lisez les options, repérez les pivots et validez en trois secondes pour éviter l’ ___ domino.',
        [['unique'], ['sans'], ['effet']],
        {
          choices: [
            ['unique', 'double', 'libre'],
            ['sans', 'avec', 'sous'],
            ['effet', 'effort', 'écart'],
          ],
          explain: b('Single play (« écoute unique »), forward-only (« sans retour en arrière »), and domino effect (« effet domino »).', 'Écoute unique, tunnel sans retour en arrière et prévention de l’effet domino.'),
        },
      ),
      conj(
        'réagir',
        b('Present tense (reacting cleanly in 3 seconds during CO & EO)', 'Présent (réagir avec sang-froid en CO et en EO)'),
        [
          ['je', 'réagis'],
          ['tu', 'réagis'],
          ['il / elle', 'réagit'],
          ['nous', 'réagissons'],
          ['vous', 'réagissez'],
          ['ils / elles', 'réagissent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -ir verb with -iss- plural infix: je réagis, nous réagissons, ils réagissent.', 'Verbe régulier du 2e groupe en -iss- au pluriel : nous réagissons, ils réagissent.'),
        },
      ),
    ],
    [
      b('Pre-read options during the pre-audio silence so your ear hunts contrasts rather than isolated words.', 'Pré-lisez toujours les différences entre A, B, C et D avant le démarrage de l’audio.'),
      b('Lock your best guess within 3 seconds after every clip to stop regret from ruining the next recording.', 'Validez votre meilleur choix en 3 secondes maximum pour ne jamais gâcher l’écoute suivante.'),
      b('Zero penalty applies across all 40 CO questions: a 50/50 educated guess beats a blank every time.', 'Zéro pénalité sur les 40 questions de CO : une estimation réfléchie sur deux l’emporte toujours sur un vide.'),
    ],
    [
      ['sans retour en arrière', b('forward-only without backtracking', 'navigation à sens unique impossible à inverser')],
      ['l’effet domino', b('domino cascade effect', 'enchaînement où un incident déclenche les suivants')],
      ['un palmarès', b('a ranking / league table', 'classement comparatif publié selon des critères chiffrés')],
      ['épris de', b('enamored of / deeply attached to', 'passionnément attaché à un principe ou idéal')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-09-l3-ee-clock-eo-energy-reset', 'tef26-tr-09-l3-clavier-ee-et-relance-eo'],
    b('Days 3-2: EE Clock, Keyboard & EO Energy Reset', 'Jours 3-2 : clavier EE et bascule d’énergie vers l’EO'),
    b('Prevent keyboard-accent slowdowns in Expression écrite and transition smoothly from screen fatigue into lively EO performance.', 'Éviter les blocages de clavier en Expression écrite et réussir la transition d’énergie vers une Expression orale vivante.'),
    [
      b('Audit exam-day logistics (ID match, locker rules, AZERTY vs QWERTY accent typing) before clicking Start', 'Vérifier les réflexes logistiques du jour J (pièce d’identité, casier, clavier AZERTY/QWERTY, accents) avant de démarrer'),
      b('Type diacritic-rich French prose swiftly and triage the last 4 proofreading minutes in Expression écrite', 'Saisir vite les accents français et rentabiliser les 4 dernières minutes de relecture en Expression écrite'),
      b('Reset voice warmth and conversational agility during EO Section A and Section B after 2+ hours of silent screens', 'Retrouver chaleur vocale et répartie en EO Section A et B après plus de deux heures d’épreuves sur écran'),
    ],
    13,
    [
      card(
        b('Exam-Room Logistics & The Pre-EO Energy Switch', 'Logistique de salle et bascule d’énergie avant l’EO'),
        b(
          'Most TEF testing centers run **CE -> CO -> EE** continuously (nearly **2 hours 40 minutes** on screen) before **Expression orale**.\n• **Before EE starts**: Check immediately whether your station runs **AZERTY** or **QWERTY** (Canadian Multilingual / French accents) and test **é, è, ê, à, ç, ô** during the tutorial.\n• **Before EO starts**: Drink water, straighten your posture, smile slightly while greeting the examiner : warmth and crisp intonation immediately lift **fluency and sociolinguistic scores** even when you feel tired.',
          'La plupart des centres enchaînent **CE -> CO -> EE** (~**2 h 40** d’écran) avant l’**Expression orale**.\n• **Avant l’EE** : repérez tout de suite le clavier (**AZERTY** ou **QWERTY** multilingue) et testez **é, è, ê, à, ç, ô**.\n• **Avant l’EO** : buvez une gorgée d’eau, redressez les épaules et souriez dès le bonjour : une voix vivante et posée relève aussitôt la note d’aisance même après la fatigue des écrits.',
        ),
      ),
      doc(
        DOC_CONSIGNE_SALLE_TEF,
        b('Which single checklist error risks delaying or disqualifying your exam-day check-in?', 'Quelle erreur de préparation risque de retarder ou bloquer votre accueil le jour de l’examen ?'),
        [
          b('Bringing a driver’s license when you registered online using your passport number, or arriving only at the exact start minute.', 'Présenter un permis de conduire alors que l’inscription portait votre passeport, ou arriver à l’heure pile sans marge.'),
          b('Storing your turned-off smartphone and smartwatch inside the assigned exam locker.', 'Déposer téléphone éteint et montre connectée dans le casier attribué.'),
          b('Checking the headphone volume and accent keys during the on-screen pre-test.', 'Tester le volume du casque et les touches d’accents avant le chronomètre.'),
          b('Arriving thirty minutes prior to check-in with your original passport and exam notice.', 'Arriver trente minutes avant l’appel avec passeport d’origine et convocation.'),
        ],
        {
          timer: 35,
          explain: b('Rule 1 strictly demands arriving 30 min early with the **exact ID used during registration** plus your convocation.', 'La règle 1 exige d’arriver 30 min avant avec la **pièce d’identité exacte de l’inscription** et la convocation.'),
        },
      ),
      dlg(
        b('Audio Reset: Sound Check & Immediate EO Sec A Launch', 'Relance audio : test micro et démarrage EO Section A'),
        b('Practice resetting smoothly from proctor check-in to a sharp formal Section A call on a municipal cultural pass despite post-written fatigue.', 'Passez sans accroc du contrôle technique avec le surveillant à un appel Section A dynamique malgré la fatigue des écrits.'),
        [['Examinatrice', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour Monsieur, nous lançons l’enregistrement dans trente secondes. Avez-vous bien lu le document de la section A sur l’abonnement culturel municipal ?', 'Hello Sir, we start recording in thirty seconds. Did you read the Section A document on the municipal cultural pass carefully?'],
          [1, { options: ['Oui Madame, merci ! Tout est très clair et je suis prêt à commencer dès que vous me donnez le signal.', 'Euh oui je crois, j’ai très mal aux yeux après trois heures d’ordinateur, mais allons-y quand même.', 'Salut ! Oui j’ai lu rapidement mais je préfère commencer d’abord par la section B si c’est possible.'], explain: b('Projects calm poise and readiness before the recording button starts.', 'Projette calme et disponibilité immédiate avant le lancement de l’enregistrement.') }],
          [0, 'Parfait, l’enregistrement tourne. Je vous écoute : je représente le service abonnements du théâtre municipal.', 'Perfect, recording is live. Go ahead: I represent the subscription desk of the municipal theater.'],
          [1, { options: ['Allô, bonjour Madame ! Je vous appelle au sujet du passeport culturel annuel. Pourriez-vous d’abord m’indiquer les conditions de résiliation anticipée et si le tarif réduit s’applique aux étudiants en alternance ?', 'Bonjour ! Est-ce que le théâtre municipal propose un passeport culturel annuel dans votre ville cette saison ?', 'Allô, quel est le numéro de téléphone exact du théâtre pour appeler plus tard dans la journée ?'], explain: b('Opens warmly and skips printed basics immediately to probe cancellation terms and student-apprentice eligibility.', 'Ouverture vive en vouvoiement évitant les données déjà écrites pour cibler résiliation et statut d’alternant.') }],
        ],
        true,
      ),
      dlg(
        b('Fatigue-Resistance Drill: EO Sec B Final 3 Minutes with Thomas', 'Résistance à la fatigue : dernières minutes en EO Sec B avec Thomas'),
        b('Keep your voice engaged at minute 14 of EO when friend Thomas raises a stubborn final excuse about joining a weekend photography club.', 'Gardez énergie et répartie à la 14e minute de l’EO quand votre ami Thomas oppose une dernière excuse pour le club photo.'),
        [['Thomas (Ami)', 'm2'], ['Vous', 'f']],
        [
          [0, 'Bon écoute, même avec le prêt d’appareil, je n’ai vraiment aucune confiance en mon œil artistique, je vais me sentir ridicule dès la première séance.', 'Look, even with the camera loan, I really have zero confidence in my artistic eye, I will feel ridiculous at the very first session.'],
          [1, { options: ['Justement, personne ne naît photographe ! L’atelier débute par des binômes entre débutants complets, sans jugement ni note, et on sort prendre un café juste après pour débriefer en riant. Tu viens tester juste samedi ?', 'C’est vrai que sans aucun talent naturel c’est parfois difficile, alors laisse tomber pour cette année.', 'Monsieur Thomas, vous manquez beaucoup d’estime personnelle, il faut absolument croire en vos capacités artistiques.'], explain: b('Warmly normalizes beginner anxiety (« personne ne naît photographe »), highlights beginner-only pairs, adds social coffee reward, and closes with a single-Saturday ask!', 'Décomplexe avec humour et chaleur, mentionne les binômes de débutants, ajoute la pause café conviviale et propose un essai samedi.') }],
        ],
        false,
      ),
      mc(
        P.best,
        [
          b('Contrôler dans l’ordre : compteur de mots minimal (80+ / 200+), accords sujet-verbe et participes, homophones (à/a, où/ou, ces/ses) et accents oubliés.', 'Contrôler dans l’ordre : compteur de mots minimal (80+ / 200+), accords sujet-verbe et participes, homophones (à/a, où/ou, ces/ses) et accents oubliés.'),
          b('Effacer entièrement le troisième paragraphe à trois minutes de la fin pour récrire une nouvelle thèse.', 'Effacer entièrement le troisième paragraphe à trois minutes de la fin pour récrire une nouvelle thèse.'),
          b('Remplacer chaque phrase courte par deux subordonnées complexes sans vérifier le nombre de mots.', 'Remplacer chaque phrase courte par deux subordonnées complexes sans vérifier le nombre de mots.'),
          b('Fermer les yeux pendant quatre minutes et soumettre la copie sans jamais regarder l’écran.', 'Fermer les yeux pendant quatre minutes et soumettre la copie sans jamais regarder l’écran.'),
        ],
        {
          fr: 'En Expression écrite, il vous reste exactement quatre minutes au chronomètre. Quel plan de relecture rapporte le plus de points sûrs ?',
          explain: b('Word count floor first (penalty if below 80 / 200!), then high-ROI mechanical checks: subject-verb/participle agreement, homophones, and missing accents.', 'Priorité absolue : seuils de mots atteints, puis accords, homophones fréquents et accents oubliés.'),
        },
      ),
      dict(
        'À la côte d’Azur ou ailleurs, l’élève dûment préparé maîtrise où et quand poser chaque accent.',
        {
          voice: 'm',
          hint: b('Watch grave vs circumflex accents across « À », « côte », « élève », « dûment » (circumflex on u!), « où ».', 'Surveillez chaque accent : « À », « côte », « élève », « dûment » (circonflexe) et « où ».'),
        },
      ),
      gap(
        P.completeText,
        'Avant de lancer l’épreuve écrite, vérifiez si le poste utilise un clavier AZERTY ___ QWERTY, surveillez le ___ de mots final et gardez cinq minutes pour ___ vos accords.',
        [['ou'], ['compteur'], ['relire']],
        {
          choices: [
            ['ou', 'où', 'ni'],
            ['compteur', 'casier', 'casque'],
            ['relire', 'effacer', 'redémarrer'],
          ],
          explain: b('Coordinating « ou » (or, no accent!), « compteur de mots » (word counter), and « relire » (proofread).', 'Conjonction « ou » sans accent, « compteur de mots » et verbe « relire ».'),
        },
      ),
      ord(
        P.order,
        'Gardez cinq minutes finales pour vérifier vos accords et le compteur de mots.',
        {
          tr: b('Keep five final minutes to check your agreements and the word counter.', 'Gardez cinq minutes finales pour vérifier vos accords et le compteur de mots.'),
          extra: ['jamais'],
          explain: b('Imperative reminder « Gardez cinq minutes finales pour vérifier… ».', 'Consigne claire à l’impératif : garder cinq minutes pour accords et compteur.'),
        },
      ),
      pairs(
        P.match,
        [
          ['clavier AZERTY / QWERTY', b('check accent key layout during tutorial', 'vérifier la position des accents dès le tutoriel')],
          ['compteur de mots', b('verify 80+ (Sec A) and 200+ (Sec B) clearly exceeded', 'contrôler les seuils minimums 80+ et 200+ mots')],
          ['casier verrouillé', b('store smartwatch and phone before seating', 'laisser montre connectée et téléphone avant l’entrée')],
          ['bascule vocale EO', b('drink water, sit tall, and greet warmly despite fatigue', 'boire un peu d’eau et retrouver une voix souriante')],
        ],
      ),
      say(
        'Je vérifie d’abord le clavier et le compteur de mots, puis je prends le temps de relire chaque accord avec calme.',
        b('First I check the keyboard and word counter, then I take time to proofread every agreement calmly.', 'Je vérifie d’abord le clavier et le compteur de mots, puis je prends le temps de relire chaque accord avec calme.'),
        { tip: b('Speak deliberately, pausing cleanly on the comma before « puis je prends… ».', 'Marquez la virgule clairement avant « puis je prends le temps de relire… ». ') },
      ),
    ],
    [
      b('Bring the exact ID used during registration 30 minutes early and leave all smartwatches/phones in the locker.', 'Arrivez 30 minutes en avance avec la pièce exacte de l’inscription et laissez montres et téléphones au casier.'),
      b('Check AZERTY vs QWERTY accent shortcuts in the tutorial before the 60-minute EE clock begins.', 'Repérez les touches d’accents du clavier (AZERTY/QWERTY) avant le déclenchement du chrono EE.'),
      b('During the last 4 minutes of EE, check word-count minimums, agreements, à/a, où/ou, and accents.', 'En fin d’EE, vérifiez dans l’ordre : seuils de mots, accords, homophones et accents.'),
    ],
    [
      ['dûment', b('duly / properly (watch circumflex on u)', 'comme il convient, dans les formes requises')],
      ['un binôme', b('a pair / two-person buddy team', 'équipe de deux personnes travaillant ensemble')],
      ['une démarche', b('an administrative step / formal procedure', 'action entreprise auprès d’un service ou organisme')],
      ['le compteur de mots', b('on-screen word counter', 'indicateur affichant en direct le nombre de mots saisis')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-09-l4-ee-dress-rehearsal-sprint', 'tef26-tr-09-l4-repetition-ecrit-chronometree'],
    b('Day 1 Dress Rehearsal: Timed Sec A + Sec B Writing Sprint', 'Jour -1 Répétition : sprint écrit Sec A + Sec B chronométré'),
    b('Rehearse exact 60-minute Expression écrite execution: Section A in 20 minutes (85-130 w) plus Section B in 40 minutes (205-260 w).', 'Répéter en conditions réelles les 60 minutes d’Expression écrite : Section A en 20 minutes (85-130 mots) puis Section B en 40 minutes (205-260 mots).'),
    [
      b('Draft a vivid 85-130 word freezing-rain tramway continuation in strict 20-minute sprint mode', 'Rédiger un fait divers de 85 à 130 mots sur le verglas à Grenoble en strict mode 20 minutes'),
      b('Build a 4-minute plan before typing a 205-260 word essay on timed computer-based exams', 'Bâtir un plan en 4 minutes avant de rédiger 205 à 260 mots sur les examens chronométrés sur ordinateur'),
      b('Swap time-wasting drafting habits for high-speed C1 structuring routines', 'Remplacer les habitudes lentes par des routines d’écriture rapides et précises'),
    ],
    13,
    [
      tip(
        b('The Day-1 Golden Rule: Plan 4 Minutes, Never Edit Mid-Sentence', 'Règle J-1 : planifiez 4 minutes, ne corrigez jamais en milieu de phrase'),
        b(
          'In **Expression écrite**, perfectionist editing while typing slows you down and causes missed word counts. Follow the strict **60-minute pipeline**:\n• **00-20 min (Sec A)**: 2 min outline -> 15 min fast typing (95-115 words) -> 3 min concordance/quote check.\n• **20-60 min (Sec B)**: 4 min thesis + 3-point plan -> 30 min clean typing (215-245 words) -> 6 min agreement/accent/counter sweep.',
          'En **Expression écrite**, corriger chaque mot en cours de frappe fait perdre du temps et menace la longueur finale. Suivez ce **calendrier strict de 60 minutes** :\n• **00-20 min (Sec A)** : 2 min plan -> 15 min rédaction (95-115 mots) -> 3 min relecture concordance/citation.\n• **20-60 min (Sec B)** : 4 min plan en 3 points -> 30 min rédaction fluide (215-245 mots) -> 6 min relecture accords/accents/compteur.',
        ),
      ),
      doc(
        DOC_LEAD_VERGLAS_TRAM,
        b('Section A 20-Min Check: Which sentence moves this Grenoble freezing-rain story cleanly from problem to solidarity action?', 'Contrôle rapide Section A : quelle phrase fait basculer ce fait divers grenoblois de la panne vers l’action solidaire ?'),
        [
          b('Une agente du réseau avait précisé au mégaphone que les caténaires resteraient coupés jusqu’à midi, si bien que vingt automobilistes ont aussitôt proposé leurs sièges libres.', 'Une agente du réseau avait précisé au mégaphone que les caténaires resteraient coupés jusqu’à midi, si bien que vingt automobilistes ont aussitôt proposé leurs sièges libres.'),
          b('Une agente explique au mégaphone que « les caténaires sont gelés aujourd’hui donc rentrez chez vous à pied ».', 'Une agente explique au mégaphone que « les caténaires sont gelés aujourd’hui donc rentrez chez vous à pied ».'),
          b('Tous les habitants de Grenoble ont acheté une bicyclette neuve devant la gare dès huit heures.', 'Tous les habitants de Grenoble ont acheté une bicyclette neuve devant la gare dès huit heures.'),
          b('Ce triste matin prouve que les transports modernes tombent toujours en panne quand il pleut.', 'Ce triste matin prouve que les transports modernes tombent toujours en panne quand il pleut.'),
        ],
        {
          timer: 35,
          explain: b('Clean backshift (« avait précisé… que les caténaires resteraient coupés ») paired directly with credible commuter solidarity (« vingt automobilistes… sièges libres »).', 'Concordance exacte au plus-que-parfait et conditionnel temporel suivie d’une entraide crédible.'),
        },
      ),
      write(
        b('Dress Rehearsal Sec A: Grenoble Freezing-Rain Solidarity (85-130 words)', 'Répétition Sec A : Verglas et entraide à Grenoble (85-130 mots)'),
        b('Continue the Grenoble tramway lead inside 20-minute pace (85-130 words): sudden freezing rain halts three tram lines at 7 a.m., and shopkeepers plus drivers improvise solidarity carpools. Include one backshifted announcement, one short direct quote, and a crisp closing.', 'Poursuivez ce fait divers au rythme de 20 minutes (85-130 mots) : à Grenoble, une pluie verglaçante bloque trois tramways dès 7 h ; commerçants et conducteurs organisent un covoiturage solidaire. Intégrez discours rapporté concordant, citation brève et chute nette.'),
        85,
        130,
        [
          b('Stays consistent with Grenoble, 7 a.m., freezing rain, and three halted tram lines', 'Fidèle à Grenoble, 7 h, pluie verglaçante et trois lignes arrêtées'),
          b('1 backshifted announcement + 1 punctuated witness quote', '1 annonce au discours rapporté concordant + 1 citation directe ponctuée'),
          b('85-130 words completed cleanly without moralizing cliché', 'Entre 85 et 130 mots sans fin moralisatrice'),
        ],
        'En quelques minutes, la file d’attente glacée s’est muée en point de rencontre chaleureux devant la place centrale. Une agente du réseau avait précisé au mégaphone que les caténaires resteraient coupés jusqu’à midi et que des navettes de remplacement mettraient quarante minutes à arriver. Sans attendre, le boulanger du coin a distribué du thé brûlant tandis que vingt automobilistes proposaient leurs sièges libres vers le campus universitaire. « Partager ma voiture par ce verglas était le moindre des gestes », a souri une infirmière partie tôt. À neuf heures, presque tous les usagers avaient rejoint leur bureau grâce à cette entraide spontanée.',
        {
          phrases: ['s’est muée en', 'avait précisé au mégaphone que', 'ne… que / jusqu’à midi', 'a souri une infirmière'],
          modelNote: b('100 words: swift scene transition, exact past conditional backshifts (« resteraient », « mettraient »), natural quote, and punctual 9 a.m. resolution.', '100 mots : bascule vive vers l’action, concordance exacte (« resteraient », « mettraient »), citation naturelle et chute chronologique nette.'),
        },
      ),
      doc(
        DOC_SUJET_CHRONO_ORDI,
        b('4-Min Planning Drill: Which outline provides balanced C1 depth on computer-based timed exams?', 'Planification en 4 min : quel plan offre le meilleur équilibre C1 sur les examens chronométrés sur ordinateur ?'),
        [
          b('Concede screen/timer stress, argue time management reflects authentic synthesis skill and digital tools boost fairness/legibility, and propose realistic time budgets.', 'Reconnaître le stress du chrono, montrer que gérer le temps relève d’une vraie maîtrise synthétique et que l’ordinateur assure lisibilité et compteur utile, puis demander des durées calibrées.'),
          b('Agree completely that computers are terrible and demand returning all exams to handwritten essays with no timer.', 'Affirmer que l’ordinateur ruine toute réflexion et réclamer le retour au papier sans aucune limite de temps.'),
          b('Claim timed computer tests have zero drawbacks and anyone feeling stressed simply lacks intelligence.', 'Soutenir que les tests rapides n’ont aucun défaut et que les candidats stressés manquent de méthode.'),
          b('Spend three paragraphs listing software bugs without discussing reflection or time pressure.', 'Passer trois paragraphes à critiquer les pannes informatiques sans traiter la question du temps ni de la réflexion.'),
        ],
        {
          timer: 40,
          explain: b('Balanced C1 framing moves beyond "computers bad vs good" to address cognitive pressure, fairness/legibility, and realistic calibration.', 'Un plan C1 dépasse le pour/contre simpliste : il valide la pression mentale, valorise équité et lisibilité, puis propose un calibrage réaliste.'),
        },
      ),
      mc(
        P.best,
        [
          b('À cette critique légitime s’ajoute pourtant une réalité souvent oubliée : la gestion raisonnée du temps fait partie intégrante de la maîtrise intellectuelle.', 'À cette critique légitime s’ajoute pourtant une réalité souvent oubliée : la gestion raisonnée du temps fait partie intégrante de la maîtrise intellectuelle.'),
          b('Deuxièmement, il faut aussi dire que le temps est très important quand on travaille vite dans une entreprise moderne.', 'Deuxièmement, il faut aussi dire que le temps est très important quand on travaille vite dans une entreprise moderne.'),
          b('En plus, personne dans la vie réelle n’a jamais tout son temps pour rédiger tranquillement un texte long.', 'En plus, personne dans la vie réelle n’a jamais tout son temps pour rédiger tranquillement un texte long.'),
          b('Ensuite, je vais maintenant parler du fait que gérer les minutes montre qu’on est vraiment intelligent.', 'Ensuite, je vais maintenant parler du fait que gérer les minutes montre qu’on est vraiment intelligent.'),
        ],
        {
          fr: 'Dans la Section B sur les épreuves chronométrées, quelle phrase opère une transition organique C1 sans marqueur scolaire ?',
          explain: b('« À cette critique légitime s’ajoute pourtant… » connects directly to the prior paragraph while framing time-management as intellectual skill.', 'La reprise « À cette critique légitime s’ajoute pourtant… » assure un passage fluide vers l’argument suivant.'),
        },
      ),
      gap(
        P.completeText,
        'Si une contrainte horaire mal calibrée peut ___ de la précipitation, le véritable enjeu tient ___ à l’outil numérique ___ à la conception des sujets proposés.',
        [['engendrer'], ['moins'], ['qu’à']],
        {
          choices: [
            ['engendrer', 'résorber', 'bannir'],
            ['moins', 'plus', 'jamais'],
            ['qu’à', 'que', 'de'],
          ],
          explain: b('« Engendrer de la précipitation » (generate haste), paired with C1 reframe « tient moins à X qu’à Y ».', '« Engendrer de la précipitation » et recadrage « tient moins à X qu’à Y ».'),
        },
      ),
      ord(
        P.order,
        'Calibrons des durées réalistes qui évaluent à la fois la réactivité et l’analyse.',
        {
          tr: b('Let us calibrate realistic durations that assess both responsiveness and analysis.', 'Calibrons des durées réalistes qui évaluent à la fois la réactivité et l’analyse.'),
          extra: ['jamais'],
          explain: b('Concise 1st-plural imperative proposal + « à la fois X et Y ».', 'Chute dynamique à l’impératif associant deux qualités complémentaires.'),
        },
      ),
      write(
        b('Dress Rehearsal Sec B: Timed Computer Exams (205-260 words)', 'Répétition Sec B : Épreuves chronométrées sur ordinateur (205-260 mots)'),
        b('Write a complete 205-260 word reader letter reacting to the prompt above (« Les examens chronométrés sur ordinateur favorisent la rapidité superficielle au détriment de la réflexion approfondie ») in strict 35+5 min sprint discipline: organic transitions, concession + counter-perspective, and concrete conclusion.', 'Rédigez en rythme réel une lettre de 205 à 260 mots réagissant au débat sur les examens chronométrés sur ordinateur. Appliquez transitions organiques, concession loyale, contre-arguments précis et proposition finale équilibrée.'),
        205,
        260,
        [
          b('Built from a 4-minute outline without Tout d’abord / Ensuite / Enfin', 'Construite sur un plan clair sans Tout d’abord / Ensuite / Enfin'),
          b('Concedes screen/timer stress while defending synthesis skill and fair digital legibility', 'Valide le stress d’écran tout en défendant la synthèse sous contrainte et l’équité'),
          b('205-260 words checked with 5-minute final proofreading sweep', 'Longueur vérifiée entre 205 et 260 mots et relecture soignée'),
        ],
        'Madame, Monsieur,\n\nAffirmer que les épreuves chronométrées sur ordinateur privilégient mécaniquement la vitesse contre la réflexion approfondie traduit une inquiétude compréhensible chez de nombreux candidats. Si une contrainte horaire mal calibrée peut effectivement engendrer de la précipitation, le véritable enjeu tient moins à l’outil numérique qu’à la conception des sujets proposés.\n\nLes détracteurs du format numérique soulignent à juste titre que le défilement d’un chronomètre à l’écran augmente la pression psychologique. Privé de brouillon libre ou contraint de naviguer entre plusieurs fenêtres, un étudiant scrupuleux risque parfois de sacrifier la nuance pour livrer sa réponse à temps.\n\nÀ cette critique légitime s’ajoute pourtant une réalité souvent oubliée : la gestion raisonnée du temps fait partie intégrante de la compétence professionnelle et citoyenne. Savoir hiérarchiser l’information sous contrainte et synthétiser sa pensée avec clarté reflète une maîtrise authentique plutôt qu’un simple réflexe superficiel.\n\nAu demeurant, l’informatisation offre des atouts précieux pour l’équité des évaluations : saisie lisible pour tous les correcteurs, compteur de mots instantané et navigation structurée entre les exercices permettent au contraire de consacrer davantage d’énergie à l’argumentation de fond et à la relecture rigoureuse.\n\nDès lors, plutôt que de rejeter ces épreuves modernes, calibrons des durées réalistes qui évaluent à la fois la réactivité mentale et la profondeur analytique.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nOlivier Tremblay',
        {
          phrases: [
            'le véritable enjeu tient moins à',
            'À cette critique légitime s’ajoute',
            'Au demeurant, l’informatisation offre',
            'Dès lors, plutôt que de rejeter',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Complete C1 model built cleanly inside 35 minutes: opens with balanced reframing, concedes screen stress fairly, reframes time-budgeting as competence, adds digital equity advantages, and ends smoothly.', 'Lettre C1 complète et réaliste sous contrainte horaire : recadrage d’entrée, concession juste, défense de la synthèse, équité numérique et chute mesurée.'),
        },
      ),
      pairs(
        P.match,
        [
          ['corriger chaque virgule en tapant', 'rédiger tout le jet puis relire 5 minutes à la fin'],
          ['dépasser 30 minutes en Section A', 'verrouiller la Section A à la 20e minute pile'],
          ['improviser sans plan en Section B', 'esquisser thèse et trois axes en 4 minutes'],
          ['ignorer le compteur de mots', 'vérifier 95+ mots (A) et 215+ mots (B) avant rendu'],
        ],
        true,
      ),
      say(
        'Je rédige d’abord l’ensemble du raisonnement sur un plan clair, puis je relis tous les accords lors des cinq dernières minutes.',
        b('First I draft the full argument on a clear outline, then I proofread every agreement during the final five minutes.', 'Je rédige d’abord l’ensemble du raisonnement sur un plan clair, puis je relis tous les accords lors des cinq dernières minutes.'),
        { tip: b('Keep a confident, steady cadence separating drafting (« d’abord ») and final editing (« puis »).', 'Distinguez nettement à la voix le temps de rédaction (« d’abord ») et celui de relecture (« puis »). ') },
      ),
    ],
    [
      b('Split 60 writing minutes strictly: 20 min Section A (95-115 w), 4 min plan + 30 min draft + 6 min edit on Section B (215-245 w).', 'Découpez strictement les 60 min d’EE : 20 min Sec A (95-115 m.), puis 4 min plan + 30 min rédaction + 6 min relecture en Sec B.'),
      b('Draft forward continuously without polishing every clause mid-sentence; fix agreements and accents in the dedicated final sweep.', 'Rédigez d’un trait sans bloquer au milieu des phrases ; corrigez accords et accents pendant les 5-6 dernières minutes.'),
      b('Always build a 3-point + concession outline before typing Section B so you never run out of ideas at word 140.', 'Esquissez toujours plan et concession en 4 minutes pour éviter la panne sèche à 140 mots.'),
    ],
    [
      ['une caténaire', b('overhead tram/train power cable', 'fil électrique aérien alimentant les tramways et trains')],
      ['engendrer', b('to generate / trigger / bring about', 'provoquer ou faire naître un effet')],
      ['hiérarchiser l’information', b('to prioritize / rank information', 'classer les idées par ordre d’importance')],
      ['l’équité (f.)', b('fairness / impartiality', 'justice égale dans le traitement de chaque candidat')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-09-l5-day0-graded-bootcamp-exam', 'tef26-tr-09-l5-devoir-note-jour-j'],
    b('Graded TEF Assignment: Day-0 Pacing & Zero-Penalty Sim', 'Devoir noté type TEF : répétition générale Jour J'),
    b('Execute a final Day-0 full simulation combining timed CE triage, single-play CO resets, proofreading precision, and a capstone Section B essay.', 'Réussir l’ultime répétition générale du Jour J : triage CE minuté, écoute unique sans effet domino, relecture ciblée et lettre finale.'),
    [
      b('Solve both rapid practical notices (35s) and counter-intuitive C1 urban policy texts (55s) within CE triage targets', 'Réussir avis pratiques (35 s) et textes analytiques C1 (55 s) selon les cibles de triage CE'),
      b('Maintain calm focus across back-to-back single-play CO reversals and ironic critiques without blanks', 'Garder son calme sur rectifications rapides et critiques ironiques en CO unique sans laisser de vide'),
      b('Complete a 205-260 word capstone letter on standardized testing while hitting every agreement check', 'Rédiger une lettre finale de 205 à 260 mots sur les tests standardisés avec relecture sans faute'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Day-0 Exam-Day Bootcamp', 'Devoir noté type TEF : Répétition générale Jour J'),
        b(
          '**Day-0 Rules**: Respect every countdown timer (**35s** early CE, **55s** late CE, **30-45s** single-play CO), apply the **zero-blank guessing rule** on every MCQ, verify high-trap proofreading items, and deliver your **205-260 word capstone letter** cleanly inside your budget.',
          '**Consignes du Jour J** : respectez chaque chronomètre (**35 s** en début de CE, **55 s** en fin de CE, **30-45 s** en CO unique), appliquez le **réflexe zéro question vide** sur chaque QCM, validez les points de relecture critiques et rédigez votre **lettre finale de 205 à 260 mots**.',
        ),
      ),
      doc(
        DOC_AVIS_PISCINE_TRIAGE,
        b('Rapid CE Gate (35s): When does the Tuesday evening aquagym class take place during the May 12-18 maintenance week?', 'Passage rapide CE (35 s) : comment se déroulent les séances d’aquagym du mardi soir durant la semaine de vidange ?'),
        [
          b('They are relocated to Parc Pool starting at 7:00 p.m.', 'Elles sont transférées à la piscine du Parc dès 19 h.'),
          b('They are canceled until Sunday May 18 without compensation.', 'Elles sont annulées jusqu’au dimanche 18 mai sans report.'),
          b('They continue normally inside the sports pool at Saint-Laurent.', 'Elles se maintiennent normalement dans le bassin sportif habituel.'),
          b('They require an extra weekly subscription card at Parc Pool.', 'Elles exigent l’achat d’une nouvelle carte d’abonnement au Parc.'),
        ],
        {
          timer: 35,
          explain: b('Second bullet gives location and time cleanly (« piscine du Parc dès 19 h »). Lock and move on fast!', 'Deuxième puce directe : « transférés à la piscine du Parc dès 19 h ». Validé en 20 secondes !'),
        },
      ),
      doc(
        DOC_EXAM_BRUIT_TRAFIC,
        b('Late-CE Analytical Text (55s): Why does widening urban ring roads fail to eliminate traffic congestion long-term?', 'Texte analytique fin de CE (55 s) : pourquoi l’élargissement des rocades ne supprime-t-il pas durablement les embouteillages ?'),
        [
          b('Short-term faster trips encourage households to move farther out and shift away from regional rail, recreating the exact same bottleneck.', 'La baisse provisoire du temps de trajet incite des ménages à s’éloigner davantage et freine le report vers le train, recréant la même saturation.'),
          b('Adding highway lanes slows traffic immediately during the very first week after opening.', 'Ajouter des voies ralentit la circulation dès la toute première semaine d’ouverture.'),
          b('Regional trains become too expensive once highway lanes are widened.', 'Les trains régionaux augmentent leurs tarifs dès l’élargissement des routes.'),
          b('Households consistently refuse to move to outer suburbs when commutes drop.', 'Les ménages refusent systématiquement de s’éloigner lorsque les trajets raccourcissent.'),
        ],
        {
          timer: 55,
          explain: b('Paraphrase of induced traffic demand: shorter initial commute -> suburban sprawl + fewer rail riders -> congestion returns.', 'Mécanisme exact de demande induite : gain passager -> éloignement résidentiel + moindre report ferroviaire -> retour de la saturation.'),
        },
      ),
      hear(
        'Bonjour madame Girard, c’est l’accueil du centre d’examen de Lyon. Votre convocation mentionne l’ouverture des portes à huit heures trente en salle B. Attention, un changement de dernière minute déplace l’ensemble du groupe vers le bâtiment Annexe quatre, au même horaire, et pensez bien à prendre votre passeport original plutôt qu’une photocopie.',
        b('Single-Play CO (30s): What last-minute update must Madame Girard follow at 8:30 a.m.?', 'CO écoute unique (30 s) : quelle consigne modifiée madame Girard doit-elle suivre à 8 h 30 ?'),
        [
          b('Go to Annex Building 4 at 8:30 a.m. bringing her original passport instead of a photocopy', 'Se rendre au bâtiment Annexe quatre à 8 h 30 avec son passeport original sans photocopie'),
          b('Wait in Room B at 8:30 a.m. with a clear paper photocopy of her ID', 'Attendre en salle B à 8 h 30 avec une photocopie lisible de sa pièce'),
          b('Arrive at 9:30 a.m. in Annex Building 4 because the room change delayed the session', 'Arriver à 9 h 30 au bâtiment Annexe quatre suite à un report d’horaire'),
          b('Bring both her original passport and an extra letter from Room B', 'Apporter son passeport original et une attestation retirée en salle B'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Time stays 8:30 a.m., room shifts to « bâtiment Annexe quatre », ID must be « passeport original ».', 'Horaire maintenu (8 h 30), mais bâtiment modifié (Annexe quatre) et passeport original exigé.'),
        },
      ),
      hear(
        'Quelle initiative géniale que d’obliger les candidats fatigués à choisir entre trois claviers différents sans jamais les prévenir avant l’ouverture du chronomètre : on ne saurait imaginer façon plus efficace de tester leur zen attitude avant même la première phrase.',
        b('Ironic CO Clip (40s): What attitude does the speaker express toward unannounced keyboard swaps?', 'Extrait CO ironique (40 s) : quelle attitude la locutrice exprime-t-elle face aux changements de clavier non annoncés ?'),
        [
          b('Sarcastic frustration that unannounced keyboard setups needlessly stress candidates at the start of a timed test', 'Une exaspération ironique face à une désorganisation qui perturbe inutilement les candidats dès le départ'),
          b('Sincere admiration for testing candidates’ calmness through surprise keyboards', 'Une admiration sincère pour cette méthode testant le calme des candidats'),
          b('Neutral curiosity about whether three keyboard layouts are fast enough', 'Une curiosité neutre quant à la vitesse de trois modèles de clavier'),
          b('Warm gratitude toward the center for saving time before starting the timer', 'Une vive gratitude envers le centre qui fait gagner du temps avant le chrono'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Antiphrasis signals: « Quelle initiative géniale… obliger les candidats fatigués… on ne saurait imaginer façon plus efficace » = sharp sarcasm!', 'Antiphrase flagrante : éloge exagéré d’une contrainte absurde pour dénoncer une mauvaise organisation.'),
        },
      ),
      mc(
        P.best,
        [
          b('Cliquer immédiatement sur la liste de révision, ouvrir les quatre questions marquées et vérifier que toutes affichent une réponse cochée.', 'Cliquer immédiatement sur la liste de révision, ouvrir les quatre questions marquées et vérifier que toutes affichent une réponse cochée.'),
          b('Relire depuis la question 1 à la question 36 pour voir si vous voulez modifier d’anciennes réponses faciles.', 'Relire depuis la question 1 à la question 36 pour voir si vous voulez modifier d’anciennes réponses faciles.'),
          b('Effacer vos deux choix provisoires douteux afin d’éviter une pénalité hypothétique.', 'Effacer vos deux choix provisoires douteux afin d’éviter une pénalité hypothétique.'),
          b('Attendre passivement que le chronomètre expire en espérant que le système remplisse le reste.', 'Attendre passivement que le chronomètre expire en espérant que le système remplisse le reste.'),
        ],
        {
          fr: 'Minute 58 en Compréhension écrite : vous avez 4 questions marquées et tout le reste est coché. Quel geste exécutez-vous tout de suite ?',
          timer: 35,
          explain: b('Jump straight to the flagged list, lock your best educated option on all 4 items (0 penalty!), and confirm 40/40 completed.', 'Ouvrez directement l’écran récapitulatif pour résoudre les 4 questions marquées et garantir 40/40 réponses validées.'),
        },
      ),
      gap(
        P.completeText,
        'Chaque candidat est ___ relire attentivement ses accords avant la fin du temps ; cette vérification ___ permet souvent de repérer deux fautes d’inattention ___ nuiraient à la note finale.',
        [['censé'], ['rapide'], ['qui']],
        {
          choices: [
            ['censé', 'sensé', 'forcé'],
            ['rapide', 'rapides', 'rapidement'],
            ['qui', 'que', 'dont'],
          ],
          explain: b('« Censé » (supposed to, NOT sensé!), singular feminine adjective « rapide », and subject relative « qui nuiraient ».', 'Paronyme « censé », adjectif singulier « rapide » et pronom sujet « qui ».'),
        },
      ),
      ord(
        P.order,
        'Une évaluation équilibrée associe des repères objectifs à des productions ouvertes.',
        {
          tr: b('A balanced assessment combines objective benchmarks with open-ended productions.', 'Une évaluation équilibrée associe des repères objectifs à des productions ouvertes.'),
          extra: ['toujours'],
          explain: b('Clean C1 topic sentence linking objective metrics (« repères objectifs ») and creative open work (« productions ouvertes »).', 'Phrase directrice équilibrée liant critères objectifs et tâches ouvertes.'),
        },
      ),
      conj(
        'maintenir',
        b('Present tense (maintaining calm, pace, and concentration across 4 papers)', 'Présent (maintenir son rythme et son sang-froid)'),
        [
          ['je', 'maintiens'],
          ['tu', 'maintiens'],
          ['il / elle', 'maintient'],
          ['nous', 'maintenons'],
          ['vous', 'maintenez'],
          ['ils / elles', 'maintiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Like tenir: double -nn- in 3rd plural « ils maintiennent »; single n in nous maintenons / vous maintenez.', 'Comme tenir : double -nn- à la 3e personne du pluriel (« ils maintiennent ») mais un seul n pour nous/vous.'),
        },
      ),
      dict(
        'Où que vous passiez l’épreuve, maintenez votre calme et ne laissez aucune réponse vide.',
        {
          voice: 'm',
          hint: b('Watch grave accent on « Où » (wherever) and plural imperative « maintenez ».', 'Attention à l’accent grave sur « Où » et à l’impératif « maintenez ».'),
        },
      ),
      write(
        b('Capstone Day-0 Essay: Standardized Testing & Creativity (205-260 words)', 'Devoir final Jour J : Évaluations standardisées et créativité (205-260 mots)'),
        b('Write a complete 205-260 word reader letter reacting to: « La généralisation des évaluations standardisées nuit à la créativité des étudiants. » Use your full 4+30+6 minute routine: organic transitions, equity counter-perspective, synthesis of technique + creativity, and spotless proofreading.', 'Rédigez en conditions réelles une lettre de 205 à 260 mots en réaction au sujet : « La généralisation des évaluations standardisées nuit à la créativité des étudiants. » Appliquez votre routine 4+30+6 minutes : transitions organiques, enjeu d’équité sociale, alliance maîtrise/originalité et relecture impeccable.'),
        205,
        260,
        [
          b('Zero Tout d’abord / Ensuite / Enfin mechanical signposts', 'Zéro connecteur mécanique (Tout d’abord / Ensuite / Enfin)'),
          b('Concedes rote-memorization risk + defends fairness/anonymity + integrates open tasks', 'Valide le risque de bachotage, défend l’équité anonyme et unit critères + tâches ouvertes'),
          b('205-260 word count & verified zero agreement/accent slips', 'Entre 205 et 260 mots avec accords et accents vérifiés'),
        ],
        'Madame, Monsieur,\n\nAccuser les évaluations standardisées d’étouffer systématiquement la créativité des étudiants repose sur une opposition trompeuse entre rigueur commune et liberté d’expression. Si une grille trop rigide risque parfois de brider les démarches originales, le véritable défi réside moins dans la suppression de critères partagés que dans leur juste équilibre pédagogique.\n\nLes adversaires des tests nationaux rappellent avec raison que les questionnaires fermés valorisent souvent la mémorisation rapide plutôt que la réflexion personnelle approfondie. Lorsqu’un enseignement entier se réduit à bachoter des pièges répétitifs, les élèves hésitent naturellement à explorer des pistes intellectuelles inédites ou audacieuses.\n\nÀ cette dérive réelle s’ajoute toutefois l’argument décisif de l’équité sociale. Sans référentiels communs ni corrections anonymes, la notation repose davantage sur la subjectivité d’un établissement ou la maîtrise implicite de codes familiaux, pénalisant lourdement les candidats issus de milieux éloignés des grandes écoles.\n\nLoin de s’opposer, maîtrise technique et originalité intellectuelle se nourrissent mutuellement dans toute discipline. Une évaluation moderne et équilibrée associe ainsi des repères objectifs vérifiables à des productions ouvertes d’écriture ou d’argumentation orale où chaque candidat déploie librement son propre jugement critique et personnel.\n\nDès lors, plutôt que de bannir les épreuves communes, enrichissons-les d’ateliers créatifs exigeants afin d’allier durablement justice académique et véritable audace intellectuelle.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nClaire Lefèvre',
        {
          phrases: [
            'repose sur une opposition trompeuse',
            'À cette dérive réelle s’ajoute',
            'Loin de s’opposer, maîtrise technique',
            'Dès lors, plutôt que de bannir',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Model hits exact 220-240 balance: reframes the false rigour-vs-freedom binary, concedes rote-test risks honestly, brings out social equity via anonymous standards, and concludes with hybrid open tasks.', 'Modèle maîtrisé : récuse l’opposition rigueur/liberté, reconnaît le risque de bachotage, rappelle l’équité des grilles anonymes et propose d’allier ateliers ouverts et repères communs.'),
        },
      ),
      say(
        'En gardant le contrôle de mon temps et en répondant à chaque question sans panique, je livre pleinement mon vrai niveau.',
        b('By staying in control of my time and answering every question without panic, I deliver my true level fully.', 'En gardant le contrôle de mon temps et en répondant à chaque question sans panique, je livre pleinement mon vrai niveau.'),
        { tip: b('Deliver this final affirmation calmly with clear rhythm and natural French confidence.', 'Prononcez cette phrase avec calme, assurance et naturel avant votre jour J.') },
      ),
    ],
    [
      b('Enter Day 0 with one automated rule per test: CE 3-phase triage, CO 3-second release, EE 20+35+5 split, EO warm reset.', 'Arrivez le jour J avec une règle automatisée par épreuve : triage CE, clic en 3 s en CO, 20+35+5 en EE, relance vocale en EO.'),
      b('Zero negative marking in TEF 2026 means 40/40 answered questions in CE and CO is non-negotiable.', 'Zéro point négatif au TEF 2026 : 40 réponses cochées sur 40 en CE et en CO restent impératives.'),
      b('Trust your preparation, breathe cleanly between sections, and let your French speak clearly.', 'Faites confiance à votre entraînement, respirez entre les épreuves et gardez votre clarté jusqu’à la dernière seconde.'),
    ],
    [
      ['la demande induite', b('induced travel demand', 'hausse du trafic provoquée par une nouvelle capacité routière')],
      ['bachoter', b('to cram mechanically for a test', 'préparer superficiellement par mémorisation d’annales')],
      ['un référentiel commun', b('a shared assessment standard / benchmark', 'cadre officiel de compétences identique pour tous')],
      ['l’audace personnelle', b('individual intellectual boldness / originality', 'prise de risque créative dans le raisonnement')],
    ],
  ),
];

export default lessons;
