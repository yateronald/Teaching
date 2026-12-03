import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The modernized 2026 TEF Compréhension orale runs as a strict single-play tunnel: 40 MCQs in 40 minutes with no pause, no replay, and no going back, yet zero negative penalty for guessing. Many B2 candidates lose points not because their French is weak, but because they try to transcribe every detail, freeze on one missed term, or read options too slowly. This course trains your pre-reading speed, three-hook working memory, instant recovery, and zero-penalty elimination under timed tunnel conditions.',
    'L’épreuve modernisée de Compréhension orale du TEF 2026 suit un format tunnel strict à écoute unique : 40 QCM en 40 minutes, sans pause, sans réécoute et sans retour en arrière, mais avec zéro point négatif. Beaucoup de candidats B2 perdent des points non par manque de vocabulaire, mais parce qu’ils notent trop, bloquent sur un mot manqué ou lisent les choix trop lentement. Ce cours entraîne lecture anticipée rapide, ancrage mental en trois repères, rebond immédiat et élimination chronométrée.',
  ),
  outcomes: [
    b('Scan the prompt and spot the key difference among 4 options in under 5 seconds before audio begins', 'Lire la question et repérer ce qui distingue les 4 choix en moins de 5 secondes avant l’audio'),
    b('Anchor three mental hooks (topic, pivot, final decision) instead of looking down to write full phrases', 'Mémoriser trois repères mentaux (sujet, pivot, décision finale) au lieu d’écrire au risque de décrocher'),
    b('Recover immediately from an unknown technical word using verb polarity and sentence structure', 'Rebondir instantanément après un mot inconnu grâce au verbe et à l’orientation de la phrase'),
    b('Eliminate extreme distractors rapidly under single-play countdowns and never leave a blank item', 'Éliminer les distracteurs absolus sous chrono et ne jamais laisser une question sans réponse'),
  ],
};

const C = 'tef26-co-13';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-13-l1-preread-anticipation', 'tef26-co-13-l1-prelecture-et-anticipation'],
    b('The 5-second pre-read & question prediction', 'Prélecture en cinq secondes et anticipation'),
    b('Spot what separates the four options before the recording starts so your ear hunts only for the deciding clue.', 'Repérer ce qui oppose les quatre choix avant le début de la piste pour cibler directement l’indice décisif.'),
    [
      b('Master the 2026 TEF CO single-play tunnel structure (40 questions, 40 minutes, zero penalty)', 'Maîtriser le cadre du tunnel TEF CO 2026 (40 questions, 40 minutes, zéro pénalité)'),
      b('Compare options vertically to locate the exact variable being tested (time, cause, audience, rule)', 'Comparer les choix à la verticale pour isoler la variable testée (lieu, cause, condition, changement)'),
      b('Predict the French trigger words before a single-play announcement begins', 'Anticiper les mots déclencheurs avant le lancement de l’enregistrement'),
    ],
    12,
    [
      exam(
        b('Inside the 2026 TEF CO single-play tunnel', 'Dans le tunnel du TEF CO 2026 à écoute unique'),
        b(
          'In the modernized **TEF Listening test (40 questions, 40 minutes)**, each track plays **once only**, moves forward in **tunnel order** (no replay, no backtracking), and gives **zero penalty** for wrong answers. Your greatest advantage happens **before the voice starts**: you get a short reading window on screen. Do not read all 4 choices like four essays; scan the **question word** and underline mentally **what differs** between A, B, C, and D.',
          'Dans le **TEF CO** modernisé (**40 QCM en 40 minutes**), chaque piste passe **une seule fois** en **format tunnel** (sans retour ni réécoute) et avec **zéro point négatif**. Votre meilleur atout se joue **avant la première syllabe** : le bref temps d’affichage à l’écran. Ne lisez pas 4 longues phrases mot à mot : isolez le **mot interrogatif** et repérez uniquement **ce qui change** entre A, B, C et D.',
        ),
      ),
      card(
        b('The 5-second vertical option scan', 'Le balayage vertical en 5 secondes'),
        b(
          'Compare options **vertically** rather than reading each full line horizontally:\n1. **Question stem first**: *Où ? / Pour quelle raison ? / Quelle mesure reste inchangée ?*\n2. **Shared stem vs. variable**: if all four options start with *« Le nouveau règlement s’applique aux… »*, ignore those five words and read only the endings: **commerces de nuit / marchés couverts / riverains / livraisons**.\n3. **Trigger mental radar**: your ear waits solely for who is named in the rule!',
          'Lisez les choix **à la verticale** plutôt que ligne par ligne :\n1. **Question d’abord** : *Où ? / Pour quelle raison ? / Quelle mesure reste inchangée ?*\n2. **Tronc commun contre variable** : si les 4 choix commencent par *« Le nouveau règlement concerne les… »*, sautez ce début et comparez seulement la fin : **commerces de nuit / marchés couverts / riverains / livraisons**.\n3. **Radar mental** : votre oreille ne guette plus que l’élément qui tranche !',
        ),
        {
          ex: [
            ['La piscine ferme pour travaux ; les nageurs sont orientés vers le bassin Nord.', b('Focus only on which facility stays open when options contrast four venues.', 'Concentrez-vous uniquement sur le lieu ouvert quand les choix opposent quatre sites.')],
            ['Contrairement au tarif horaire, l’abonnement annuel ne subit aucune hausse.', b('Focus on what stays unchanged when the stem asks "what remains identical".', 'Ciblez ce qui ne change pas quand la question porte sur la mesure maintenue.')],
          ],
        },
      ),
      flash(
        b('Pre-reading & anticipation vocabulary', 'Mots-clés de l’anticipation rapide'),
        [
          ['anticiper la question', b('to predict what the question tests', 'deviner l’information attendue avant l’écoute')],
          ['ce qui distingue les choix', b('what sets the options apart', 'la différence précise entre les quatre réponses')],
          ['le mot déclencheur', b('the trigger word that signals the answer', 'indice sonore qui annonce l’information utile')],
          ['demeurer inchangé', b('to remain unchanged', 'rester exactement comme avant')],
          ['le fil conducteur', b('the main thread of the clip', 'idée directrice qui relie les phrases')],
          ['trancher sans hésiter', b('to decide cleanly without hesitation', 'choisir une réponse nette sans blocage')],
        ],
      ),
      hear(
        'En raison de la réfection du toit de la piscine municipale du Centre à partir de lundi matin, les cours d’aquagym et les créneaux du public sont intégralement transférés vers le complexe sportif des Lilas, accessible par le tramway ligne trois. Les tarifs et les horaires habituels restent en revanche strictement identiques pendant toute la durée du chantier.',
        b('If your 5-second scan shows options contrasting four venues, where should swimmers go starting Monday?', 'Si votre prélecture oppose quatre lieux, où les nageurs doivent-ils se rendre dès lundi ?'),
        [
          b('To the Lilas sports complex on tram line 3', 'Au complexe sportif des Lilas sur la ligne 3 du tramway'),
          b('To the downtown municipal pool as usual', 'À la piscine municipale du Centre comme d’habitude'),
          b('To an outdoor lake outside the tram network', 'À un lac extérieur non desservi par le tramway'),
          b('Swim classes are cancelled completely during the roof repair', 'Les cours sont intégralement annulés pendant les travaux'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Pre-reading the four venues lets you ignore the roof details and catch "transférés vers le complexe sportif des Lilas".', 'En repérant d’avance les quatre lieux proposés, vous captez aussitôt « transférés vers le complexe sportif des Lilas ».'),
        },
      ),
      hear(
        'À compter de la rentrée de septembre, la bibliothèque universitaire prolonge son ouverture du samedi jusqu’à vingt-deux heures pour les révisions. Les prêts de manuels papier passent de quatorze à vingt et un jours. Seul le nombre maximal de cinq ouvrages empruntés simultanément par carte étudiante demeure inchangé.',
        b('Quick contrast scan: which library rule remains unchanged in September?', 'Balayage rapide : quelle règle de la bibliothèque demeure inchangée en septembre ?'),
        [
          b('Students may still borrow at most five books at the same time', 'Le plafond de cinq livres empruntés en même temps reste identique'),
          b('Saturday closing stays at its previous earlier hour', 'L’heure de fermeture du samedi reste inchangée'),
          b('Paper textbook loan periods remain locked at fourteen days', 'La durée d’emprunt des manuels reste fixée à quatorze jours'),
          b('Student library cards are being replaced by digital passes only', 'Les cartes étudiantes papier sont supprimées dès septembre'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Two numbers change (Saturday closing -> 22:00; loan length -> 21 days); "demeure inchangé" signals the stable 5-book cap.', 'Les horaires et la durée changent, mais « demeure inchangé » isole clairement le plafond de cinq ouvrages.'),
        },
      ),
      sort(
        b('Sort each pre-reading behaviour into Effective Tunnel Habit or Time-Wasting Trap.', 'Classez chaque comportement avant l’audio : Réflexe efficace ou Piège chronophage.'),
        [b('Effective Tunnel Habit', 'Réflexe efficace en tunnel'), b('Time-Wasting Trap', 'Piège chronophage')],
        [
          ['Lire d’abord le mot interrogatif de la question', 0],
          ['Comparer uniquement les mots qui changent entre A, B, C et D', 0],
          ['Relire trois fois les quatre phrases complètes avant l’audio', 1],
          ['Essayer de traduire mot à mot chaque option en anglais', 1],
          ['Prévoir quel type d’indice (lieu, cause, exception) écouter', 0],
          ['Chercher un bouton pour remettre la piste à zéro', 1],
        ],
      ),
      pairs(
        b('Match each TEF question stem with the exact mental radar it activates.', 'Associez chaque amorce de question TEF à l’indice sonore à guetter.'),
        [
          ['À quelle fin… ?', b('Listen for goal / purpose (afin de, pour)', 'Écouter le but ou l’objectif (afin de, pour)')],
          ['Quelle mesure demeure inchangée… ?', b('Listen for contrast / stability (en revanche, reste identique)', 'Guetter ce qui ne bouge pas (reste identique, seul…)')],
          ['Qu’est-ce qui motive ce report… ?', b('Listen for cause (en raison de, faute de)', 'Guetter la cause précise (en raison de, faute de)')],
          ['À qui s’adresse l’avis… ?', b('Listen for exact target group (les riverains, les abonnés)', 'Cibler le public précis concerné')],
          ['Qu’implique la nouvelle règle… ?', b('Listen for practical consequence (désormais, il faudra)', 'Chercher l’obligation ou l’effet concret')],
        ],
      ),
      gap(
        P.completeText,
        'Avant que l’audio ne démarre, repérez d’abord le sens de la ___ , puis comparez les ___ entre les quatre options afin de guetter le mot ___ .',
        [['question'], ['divergences'], ['déclencheur']],
        {
          choices: [
            ['question', 'pénalité', 'réponse'],
            ['divergences', 'longueurs', 'virgules'],
            ['déclencheur', 'inconnu', 'ancien'],
          ],
          explain: b('Scan question first, spot differences (divergences) among choices, then listen for the trigger word (déclencheur).', 'Cibler la question, comparer les divergences entre choix, puis attendre le mot déclencheur.'),
        },
      ),
      ord(
        P.order,
        'Comparez les quatre choix à la verticale avant que l’enregistrement ne commence.',
        {
          tr: b('Compare the four choices vertically before the recording begins.', 'Comparez les quatre choix à la verticale avant que l’enregistrement ne commence.'),
          extra: ['jamais'],
          explain: b('Vertical comparison + avant que + subjunctive (ne commence).', 'Comparaison verticale avant que + subjonctif (ne commence).'),
        },
      ),
      conj(
        'anticiper',
        b('Present tense (predicting upcoming cues during pre-reading)', 'Présent (prévoir les repères avant l’écoute)'),
        [
          ['j’', 'anticipe'],
          ['tu', 'anticipes'],
          ['il / elle', 'anticipe'],
          ['nous', 'anticipons'],
          ['vous', 'anticipez'],
          ['ils / elles', 'anticipent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb starting with a vowel: elide je to j’anticipe; plural -ons / -ez / -ent.', 'Verbe régulier en -er avec élision j’anticipe ; terminaisons -ons, -ez, -ent.'),
        },
      ),
      say(
        'Je repère ce qui change entre les quatre choix avant de lancer l’écoute.',
        b('I spot what differs across the four choices before starting the audio.', 'Je repère ce qui change entre les quatre choix avant de lancer l’écoute.'),
      ),
    ],
    [
      b('Spend the pre-audio seconds scanning the question stem and the exact words that differ across A, B, C, and D.', 'Consacrez les secondes avant l’audio au mot interrogatif et aux seules différences entre A, B, C et D.'),
      b('Ignore repeated introductory phrases shared by all four options.', 'Sautez les débuts de phrases identiques répétés dans les quatre options.'),
      b('Predict the French signal words (en raison de, transféré vers, demeure inchangé) matching the question.', 'Anticipez les mots déclencheurs français correspondant à la question posée.'),
      b('Remember 2026 TEF CO rules: 40 MCQs in 40 minutes, single play in tunnel mode, zero negative penalty.', 'Rappel TEF CO 2026 : 40 QCM en 40 minutes, écoute unique en tunnel, zéro pénalité.'),
    ],
    [
      ['la prélecture', b('quick pre-reading before audio starts', 'lecture rapide des choix avant l’audio')],
      ['le mot déclencheur', b('trigger word signalling key info', 'mot repère qui annonce l’information utile')],
      ['demeurer inchangé', b('to remain unchanged', 'ne subir aucune modification')],
      ['la réfection', b('repair / renovation (of roof, road)', 'travaux de remise en état')],
      ['intégralement', b('completely / in full', 'en totalité, sans exception')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-13-l2-keyword-anchoring-no-scribbling', 'tef26-co-13-l2-ancrage-mental-sans-notes-pieges'],
    b('Mental keyword anchoring vs. the note-taking trap', 'Ancrage mental contre piège de la prise de notes'),
    b('Stop writing down whole clauses while the audio moves on; hold three crisp mental hooks instead.', 'Cesser d’écrire de longues phrases pendant que la piste avance ; retenir trois repères mentaux clairs.'),
    [
      b('Understand why looking down to scribble causes candidates to miss French mid-turn pivots', 'Comprendre pourquoi écrire en détail fait manquer le pivot décisif en fin de phrase'),
      b('Apply the 3-Hook Working Memory Grid (Subject, Constraint, Final Decision)', 'Appliquer la grille à 3 repères mentaux (Sujet, Contrainte, Décision finale)'),
      b('Decode fast logistics and scheduling updates using micro-anchors only', 'Suivre annonces logistiques et changements horaires avec des micro-repères'),
    ],
    12,
    [
      trap(
        b('The "Scribbling Blindness" trap on scratch paper', 'Le piège de la « cécité d’écriture » sur brouillon'),
        b(
          'At B2, many candidates try to write full sentences (*« livraison prévue mardi à Lyon mais reportée… »*). While your hand finishes writing **mardi**, the speaker already dropped **« finalement jeudi matin »** or **« faute de camion frigorifique »**! Writing slows down your ear by 2 to 3 seconds, right when TEF places the **real answer**.',
          'Au niveau B2, beaucoup tentent de tout noter sur leur feuille (*« livraison prévue mardi à Lyon mais… »*). Pendant que votre stylo écrit **mardi**, la voix a déjà lancé **« finalement jeudi matin »** ou **« faute de camion frigorifique »** ! Écrire décale votre attention de 2 à 3 secondes, exactement là où tombe la **bonne réponse**.',
        ),
      ),
      tip(
        b('The 3-Hook Working Memory Grid (eyes up, ears open)', 'La grille en 3 repères mentaux (yeux levés, oreille vive)'),
        b(
          'Keep your eyes near the 4 options on screen and lock only **3 mental hooks** as you listen:\n1. **Hook 1 - Who / What changes**: *le colis agricole / la consultation*\n2. **Hook 2 - Constraint / Pivot**: *faute de…, à défaut de…, sous réserve de…*\n3. **Hook 3 - Final outcome**: *jeudi dix heures / bâtiment C*.\nIf you jot anything at all on scratch paper, write at most **one isolated digit or initial** without breaking focus.',
          'Gardez les yeux près des 4 choix à l’écran et fixez seulement **3 repères mentaux** :\n1. **Repère 1 - Objet du changement** : *livraison / consultation*\n2. **Repère 2 - Contrainte ou pivot** : *faute de…, à défaut de…, sous réserve de…*\n3. **Repère 3 - Décision finale** : *jeudi dix heures / bâtiment C*.\nSi vous griffonnez quoi que ce soit, notez au plus **un chiffre ou une initiale** sans quitter le fil sonore.',
        ),
      ),
      hear(
        'Bonjour madame Girard, ici le dépôt de la coopérative agricole de Tours. Votre commande de plants bio devait arriver mardi matin par le transporteur habituel. Or, faute de véhicule disponible sur ce secteur, la tournée passe exceptionnellement au jeudi matin entre huit heures et dix heures, au quai de déchargement numéro deux plutôt qu’à l’entrée principale.',
        b('Using 3 mental hooks (shipment, constraint, final plan), when and where will the delivery arrive?', 'Avec les 3 repères mentaux (colis, contrainte, décision), quand et où la livraison arrivera-t-elle ?'),
        [
          b('Thursday between 8 and 10 a.m. at unloading dock number two', 'Jeudi entre 8 h et 10 h au quai de déchargement numéro deux'),
          b('Tuesday morning at the main entrance as originally scheduled', 'Mardi matin à l’entrée principale comme prévu'),
          b('Thursday afternoon at the main entrance by the usual carrier', 'Jeudi après-midi à l’entrée principale par le livreur habituel'),
          b('Tuesday between 8 and 10 a.m. at unloading dock number two', 'Mardi entre 8 h et 10 h au quai numéro deux'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('Hook 1: organic seedlings ("plants bio"). Hook 2: "Or, faute de véhicule". Hook 3: "jeudi matin entre huit heures et dix heures, quai numéro deux".', 'Repère 1 : plants bio. Repère 2 : faute de véhicule. Repère 3 : jeudi matin entre huit heures et dix heures, quai numéro deux.'),
        },
      ),
      hear(
        'Service des rendez-vous médicaux, bonjour. En raison de travaux électriques au rez-de-chaussée du pavillon Pasteur, les consultations d’ophtalmologie du vendredi après-midi sont déplacées au deuxième étage de l’aile nord. Votre horaire de quinze heures trente reste valable, à condition de vous présenter vingt minutes avant à l’accueil central pour valider votre dossier.',
        b('Hold the 3 hooks: what must Friday afternoon patients actually do?', 'Gardez vos 3 repères : que doivent faire les patients du vendredi après-midi ?'),
        [
          b('Arrive 20 minutes early at central reception, then go to north wing 2nd floor for 3:30 p.m.', 'Se présenter 20 minutes avant à l’accueil central puis monter au 2e étage de l’aile nord pour 15 h 30'),
          b('Come 20 minutes later than 3:30 p.m. to the ground floor of Pasteur', 'Arriver 20 minutes après 15 h 30 au rez-de-chaussée du pavillon Pasteur'),
          b('Reschedule Friday afternoon appointments because electrical work closed the whole clinic', 'Reporter leur rendez-vous car toute la clinique ferme vendredi'),
          b('Wait directly at Pasteur ground floor without checking in at central reception', 'Attendre au rez-de-chaussée Pasteur sans passer par l’accueil central'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('Electrical work shifts the location ("deuxième étage aile nord"); time stays 3:30 p.m. ("quinze heures trente") with a 20-min early check-in at central reception.', 'Déplacement au 2e étage de l’aile nord, horaire de 15 h 30 maintenu sous réserve d’arriver 20 minutes avant à l’accueil central.'),
        },
      ),
      sort(
        b('Sort each listening action into Safe Micro-Anchor or Dangerous Writing Trap.', 'Classez chaque habitude : Micro-repère sûr ou Piège d’écriture dangereux.'),
        [b('Safe Micro-Anchor', 'Micro-repère sûr'), b('Dangerous Writing Trap', 'Piège d’écriture dangereux')],
        [
          ['Garder le regard sur les quatre choix pendant la phrase de conclusion', 0],
          ['Recopier en entier la première date mentionnée au début', 1],
          ['Retenir mentalement : cause + pivot + décision finale', 0],
          ['Écrire l’adresse complète pendant que le locuteur change d’avis', 1],
          ['Repérer à l’oreille des charnières comme « faute de » ou « en définitive »', 0],
          ['Noter chaque adjectif descriptif du début d’extrait', 1],
        ],
      ),
      gap(
        P.completeText,
        'Écrire de longues notes provoque un retard d’écoute ; il vaut mieux ancrer trois repères : l’objet du changement, la ___ après « faute de », et la ___ finale.',
        [['contrainte'], ['décision']],
        {
          choices: [
            ['contrainte', 'virgule', 'brouillon'],
            ['décision', 'faute', 'question'],
          ],
          explain: b('Track the object of change, the constraint (contrainte), and the final decision (décision).', 'Suivre objet, contrainte (« faute de ») et décision finale sans écrire de phrases complètes.'),
        },
      ),
      pairs(
        b('Match each spoken pivot/constraint signpost with its exact meaning.', 'Associez chaque repère oral de contrainte ou de conclusion à son sens.'),
        [
          ['faute de', b('for lack of / due to a shortage of', 'par manque de')],
          ['en définitive', b('ultimately / in the end', 'au final, après tout')],
          ['à défaut de', b('failing that / in the absence of', 'si cela n’est pas disponible')],
          ['sous réserve de', b('subject to / provided that', 'à condition de respecter')],
          ['dorénavant', b('from now on / henceforth', 'à partir de maintenant')],
        ],
      ),
      ord(
        P.order,
        'Gardez les yeux sur les choix au lieu d’écrire toute la phrase.',
        {
          tr: b('Keep your eyes on the choices instead of writing the whole sentence.', 'Gardez les yeux sur les choix au lieu d’écrire toute la phrase.'),
          extra: ['toujours'],
          explain: b('Imperative advice: Gardez les yeux sur les choix + au lieu d’ + infinitive.', 'Conseil pratique : Gardez les yeux sur les choix + au lieu d’écrire.'),
        },
      ),
      dict(
        'Faute de salle libre, la réunion passe finalement en visioconférence.',
        {
          voice: 'f',
          hint: b('Watch final e on libre and single s in visioconférence.', 'Attention à libre et à l’orthographe de visioconférence.'),
        },
      ),
      mc(
        P.choose,
        [
          b('Stop writing immediately, refocus on the speaker’s final clause, and verify the 4 options on screen', 'Lâcher aussitôt le stylo, écouter la phrase finale et vérifier les 4 choix à l’écran'),
          b('Keep finishing the street name on paper even if the final 10 seconds pass', 'Finir d’écrire le nom de rue sur papier quitte à manquer les dix dernières secondes'),
          b('Leave the question blank because you missed one street name', 'Laisser la question vide faute d’avoir noté le nom de la rue'),
          b('Close your eyes and try to recall the spelling of the street name', 'Fermer les yeux pour retrouver l’orthographe du nom de rue'),
        ],
        {
          fr: 'En pleine écoute unique, vous commencez à noter un nom de quartier, mais la voix continue rapidement vers « en définitive… ». Quel réflexe tunnel adoptez-vous ?',
          explain: b('Dropping the pen immediately saves the final clause ("en définitive"), where TEF places the verified outcome.', 'Poser le stylo permet de capter la conclusion (« en définitive ») sans perdre le fil.'),
        },
      ),
    ],
    [
      b('Writing full phrases pulls attention away for 2-3 seconds, right when TEF speakers pivot.', 'Écrire des phrases complètes détourne l’attention juste au moment où le locuteur pivote.'),
      b('Keep eyes near the screen options and hold 3 mental hooks: Topic, Constraint, Final Decision.', 'Gardez les yeux près des choix avec 3 repères : Sujet, Contrainte, Décision finale.'),
      b('Listen sharply after signposts like "faute de", "en définitive", "à défaut de", and "dorénavant".', 'Redoublez d’attention après « faute de », « en définitive », « à défaut de » et « dorénavant ».'),
      b('If a detail slips while holding a pen, drop the pen immediately and catch the ending.', 'Si vous écrivez encore quand la voix repart, lâchez le stylo et sauvez la fin de phrase.'),
    ],
    [
      ['un repère mental', b('a mental anchor / hook', 'point d’appui gardé en mémoire')],
      ['faute de', b('for lack of', 'par manque de')],
      ['en définitive', b('ultimately / in the final analysis', 'au bout du compte')],
      ['un quai de déchargement', b('an unloading dock', 'zone réservée aux livraisons')],
      ['dorénavant', b('from now on', 'désormais, à partir d’aujourd’hui')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-13-l3-recovery-missed-words-simulation', 'tef26-co-13-l3-rebondir-apres-un-mot-manque'],
    b('Never freeze: recovering from missed words & fast turns', 'Ne jamais bloquer : rebondir après un mot manqué'),
    b('Keep listening forward when an unfamiliar technical noun flashes by, using verbs and polarity to recover the meaning.', 'Continuer d’écouter quand un terme technique passe vite, en s’appuyant sur le verbe et l’orientation du propos.'),
    [
      b('Apply the "Airlock Rule": isolate an unknown word and stay locked onto the main verb', 'Appliquer la règle du sas : isoler un mot inconnu sans lâcher le verbe principal'),
      b('Deduce unfamiliar B2 vocabulary (étiage, péréquation, moratoire) from surrounding polarity cues', 'Déduire le sens de mots rares grâce aux indices positifs ou négatifs de la phrase'),
      b('Simulate real-time recovery inside a tunnel coaching dialogue', 'S’entraîner à reprendre le fil en direct lors d’un dialogue de coaching'),
    ],
    13,
    [
      card(
        b('The "Airlock Rule" for unfamiliar words in a single play', 'La règle du sas face à un mot inconnu'),
        b(
          'In B2/C1 recordings, you will inevitably hear an unfamiliar noun (*un étiage*, *une péréquation*, *un moratoire*). Freezing for 3 seconds to translate it mentally destroys the **next sentence**, which contains the answer! Instead, seal that word behind an **airlock**: replace it silently with **"quelque chose"** and grab the **verb + polarity** (*freine, compense, suspend, oblige*) plus the **final result**.',
          'À l’écoute B2, un nom rare surgira forcément (*un étiage*, *une péréquation*, *un moratoire*). Bloquer 3 secondes pour le traduire vous fait perdre la **phrase suivante**, où se trouve la réponse ! Mettez le mot dans un **sas** : remplacez-le mentalement par **« quelque chose »** et saisissez le **verbe et le sens général** (*freine, compense, suspend, impose*).',
        ),
        {
          ex: [
            ['La municipalité instaure un moratoire de six mois sur les nouvelles enseignes lumineuses.', b('Even without knowing "moratoire", "de six mois sur" shows a temporary pause/freeze on new neon signs.', 'Sans connaître « moratoire », « de six mois » + contexte révèle une suspension temporaire.')],
            ['Faute d’étiage suffisant, les barrages restreignent l’irrigation agricole jusqu’à l’automne.', b('Even if "étiage" passes fast, "Faute de… restreignent l’irrigation" makes low water levels obvious.', '« Faute de… restreignent » suffit à comprendre qu’il manque d’eau.')],
          ],
        },
      ),
      hear(
        'En raison d’un étiage particulièrement précoce sur l’ensemble du bassin versant depuis la fin mai, la préfecture vient d’instaurer un moratoire temporaire sur le lavage des véhicules et le remplissage des piscines privées, tout en maintenant l’alimentation prioritaire des exploitations maraîchères équipées de goutte-à-goutte.',
        b('Even if a technical noun passed fast, what does the prefecture actually allow to continue?', 'Même si un terme technique passe vite, qu’est-ce que la préfecture autorise à poursuivre ?'),
        [
          b('Watering market-garden farms that use drip irrigation', 'L’arrosage prioritaire des fermes maraîchères dotées de goutte-à-goutte'),
          b('Filling private swimming pools until the end of May', 'Le remplissage des piscines privées jusqu’à la fin mai'),
          b('Washing private cars across the entire river basin', 'Le lavage des véhicules dans tout le bassin versant'),
          b('Stopping all agricultural irrigation immediately without exception', 'L’arrêt total de toute irrigation agricole sans exception'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Tout en maintenant l’alimentation prioritaire des exploitations maraîchères" clearly isolates drip-irrigated vegetable farms from the ban.', '« Tout en maintenant » marque clairement ce qui reste autorisé malgré les restrictions : les fermes maraîchères au goutte-à-goutte.'),
        },
      ),
      hear(
        'Pour éviter que la fermeture de trois lignes déficitaires ne pénalise les bourgs isolés, la région applique dès janvier une péréquation tarifaire : un léger supplément de deux euros sur les trajets interurbains très fréquentés financera intégralement les navettes rurales gratuites du matin et du soir.',
        b('How are morning and evening rural shuttles funded according to the region’s plan?', 'Comment les navettes rurales du matin et du soir sont-elles financées selon la région ?'),
        [
          b('By a modest two-euro surcharge on busy intercity routes', 'Par un léger supplément de deux euros sur les lignes interurbaines très fréquentées'),
          b('By shutting down three profitable intercity routes immediately', 'Par la fermeture immédiate de trois lignes très fréquentées'),
          b('By charging rural passengers two euros per morning shuttle trip', 'Par un ticket de deux euros payé par chaque voyageur rural'),
          b('By cutting all morning and evening rural service starting in January', 'Par la suppression des navettes rurales dès janvier'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('You do not need "péréquation" beforehand: "un léger supplément de deux euros… financera intégralement les navettes rurales" explains the exact mechanism.', 'Inutile de connaître « péréquation » à l’avance : la deuxième partie explique que 2 € sur les axes fréquentés paient les navettes rurales.'),
        },
      ),
      dlg(
        b('Tunnel coaching: bouncing back after Question 18', 'Coaching tunnel : rebondir après la question 18'),
        b('Tariq froze on an unknown word and missed Question 18. Help him protect Questions 19 and 20.', 'Tariq bloque sur un mot inconnu à la question 18. Aidez-le à sauver la suite du tunnel.'),
        [['Camille (Coach)', 'f2'], ['Tariq', 'm']],
        [
          [0, 'Stop ! À la question dix-huit, tu viens d’entendre le mot « vétusté » et tu t’es figé pendant quatre secondes.', 'Stop! On question 18, you just heard the word "vétusté" and froze for four seconds.'],
          [1, 'Oui, je cherchais sa traduction exacte dans ma tête… et du coup j’ai raté la fin de l’annonce et la question dix-neuf a déjà démarré.', 'Yes, I tried translating it in my head, so I missed the ending and question 19 already started.'],
          [0, {
            options: [
              'Applique la règle du sas : remplace le mot par « quelque chose », écoute le verbe suivant et coche l’option la plus plausible sans regret.',
              'Relis la question dix-huit pendant toute la question dix-neuf pour retrouver ce mot exact.',
              'Laisse la question dix-huit vide pour punir ton erreur et repose-toi cinq secondes.',
            ],
            explain: b('In tunnel mode, zero penalty applies: guess briskly on Q18 using the airlock rule and lock 100% focus onto Q19.', 'En format tunnel sans pénalité, répondez vite à la Q18 et basculez aussitôt sur la Q19 sans regret.'),
          }],
          [1, 'D’accord ! Donc je n’essaie plus de deviner le nom rare, j’attrape plutôt « entraîne une hausse » ou « permet d’éviter » juste après ?', 'Got it! So I stop decoding the rare noun and grab "triggers a rise" or "helps avoid" right after it?'],
          [0, {
            options: [
              'Exactement : le verbe et la conclusion te donnent neuf fois sur dix la bonne réponse.',
              'Non, il faut toujours traduire chaque nom technique avant d’écouter la fin.',
              'Oui, et profite de la question vingt pour revenir corriger la dix-huit.',
            ],
            explain: b('Verb + conclusion reveal 90% of TEF B2 meaning, and tunnel mode never allows returning to Q18 anyway.', 'Le verbe et la conclusion livrent l’essentiel, et aucun retour arrière n’existe en mode tunnel.'),
          }],
        ],
        false,
      ),
      hear(
        'Longtemps critiqués pour leur opacité, les fabricants d’électroménager devront afficher dès le printemps un indice de réparabilité visible en rayon. Contrairement aux promesses volontaires du passé, l’affichage devient contraignant : toute enseigne qui l’omettra s’expose à une amende administrative dès le premier contrôle.',
        b('What changes this spring for appliance stores?', 'Qu’est-ce qui change dès le printemps pour les magasins d’électroménager ?'),
        [
          b('Displaying a repairability rating becomes legally mandatory, with fines for omission', 'L’affichage d’un indice de réparabilité devient obligatoire sous peine d’amende'),
          b('Manufacturers switch back to purely voluntary promises without inspections', 'Les fabricants reviennent à de simples promesses volontaires sans contrôle'),
          b('Appliances become harder to repair by law starting in spring', 'La réparation des appareils devient interdite par la loi au printemps'),
          b('Administrative fines are removed for stores that skip product labels', 'Les amendes administratives sont supprimées pour les magasins'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Contrairement aux promesses volontaires… devient contraignant… s’expose à une amende" makes the shift from voluntary to mandatory unmistakable.', '« Contrairement aux promesses volontaires… contraignant… amende » montre le passage au caractère obligatoire.'),
        },
      ),
      dict(
        'Même si un terme technique vous échappe, écoutez le verbe qui suit.',
        {
          voice: 'm2',
          hint: b('Watch grave accent on Même, and no s on suit after le verbe.', 'Attention à Même, échappe, et au singulier suit.'),
        },
      ),
      gap(
        P.completeText,
        'Face à un mot inconnu, ne bloquez pas : isolez-le mentalement et appuyez-vous sur la ___ du verbe ainsi que sur les mots de ___ qui annoncent l’issue.',
        [['polarité'], ['conclusion']],
        {
          choices: [
            ['polarité', 'traduction', 'vitesse'],
            ['conclusion', 'pénalité', 'brouillon'],
          ],
          explain: b('Rely on verb polarity (positive/negative action) and conclusion cues (conclusion).', 'S’appuyer sur la polarité du verbe et les repères de conclusion.'),
        },
      ),
      sort(
        b('Sort each clue heard after a rare noun into Decisive Polarity/Verb or Ignorable Background.', 'Classez chaque élément : Verbe / polarité décisive ou Détail secondaire.'),
        [b('Decisive Polarity / Verb', 'Verbe ou polarité décisive'), b('Ignorable Background', 'Détail contextuel secondaire')],
        [
          ['maintient l’accès prioritaire', 0],
          ['financera intégralement les navettes', 0],
          ['sur l’ensemble du secteur depuis mai', 1],
          ['devient strictement contraignant', 0],
          ['longtemps critiqués par le passé', 1],
          ['s’expose à une amende immédiate', 0],
        ],
      ),
      ord(
        P.order,
        'Remplacez mentalement le mot difficile et continuez jusqu’à la fin.',
        {
          tr: b('Mentally replace the hard word and keep going until the end.', 'Remplacez mentalement le mot difficile et continuez jusqu’à la fin.'),
          extra: ['jamais'],
          explain: b('Direct imperative sequence: Remplacez mentalement… et continuez jusqu’à la fin.', 'Deux impératifs simples reliés par et : continuez jusqu’à la fin.'),
        },
      ),
      say(
        'Si un mot passe trop vite, je garde le fil sur la phrase suivante.',
        b('If a word flies past too fast, I stay locked onto the next sentence.', 'Si un mot passe trop vite, je garde le fil sur la phrase suivante.'),
      ),
      conj(
        'poursuivre',
        b('Present tense (continuing smoothly through the tunnel)', 'Présent (continuer son écoute sans bloquer)'),
        [
          ['je', 'poursuis'],
          ['tu', 'poursuis'],
          ['il / elle', 'poursuit'],
          ['nous', 'poursuivons'],
          ['vous', 'poursuivez'],
          ['ils / elles', 'poursuivent'],
        ],
        {
          given: [0, 3],
          explain: b('Follows suivre: drop -v- in singular (poursuis, poursuit) and keep -v- in plural (poursuivons, poursuivent).', 'Comme suivre : sans v au singulier (je poursuis, il poursuit), avec v au pluriel (nous poursuivons).'),
        },
      ),
    ],
    [
      b('Never spend 3 seconds trying to translate a rare noun: put it in a mental airlock and listen forward.', 'Ne cherchez jamais pendant 3 secondes la traduction d’un nom rare : continuez d’écouter la suite.'),
      b('Action verbs and contrast cues (tout en maintenant, financera, contraignant) clarify unknown nouns.', 'Verbes d’action et marqueurs de contraste (« tout en maintenant », « contraignant ») éclairent les mots difficiles.'),
      b('When one item slips, lock your best guess quickly because 2026 TEF CO has zero penalty and protects the next item.', 'Si un item glisse, validez votre meilleur choix sans regret : zéro pénalité et priorité à la question suivante.'),
      b('Look for structural markers (contrairement à, afin d’éviter que) that reveal whether the outcome is positive or negative.', 'Guettez « contrairement à » ou « afin d’éviter » pour savoir si la mesure autorise, paie ou sanctionne.'),
    ],
    [
      ['un étiage', b('low seasonal water level of a river', 'niveau le plus bas d’un cours d’eau')],
      ['un moratoire', b('temporary suspension / freeze', 'suspension officielle temporaire d’une activité')],
      ['une péréquation', b('cost-balancing cross-subsidy', 'mécanisme répartissant les recettes entre zones')],
      ['contraignant', b('legally binding / mandatory', 'obligatoire avec sanction prévue')],
      ['s’exposer à', b('to face / lay oneself open to (a fine)', 'risquer de subir une sanction')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-13-l4-elimination-zero-penalty-clinic', 'tef26-co-13-l4-elimination-et-decision-rapide'],
    b('Zero-penalty elimination & last-second lock-in', 'Élimination rapide et validation sans case vide'),
    b('Spot absolutist distractors and agent/patient swaps rapidly so you lock the right answer before auto-advance.', 'Repérer aussitôt les pièges absolus et inversions de rôles pour valider avant le passage automatique.'),
    [
      b('Detect extreme absolutist distractors (systématiquement, exclusivement, aucun) that contradict nuanced French audio', 'Démasquer les pièges absolus (toujours, exclusivement, aucun) contredits par l’extrait'),
      b('Catch agent-vs-patient role reversals in 35-second rapid tunnel items', 'Déjouer les inversions sujet-objet sur des pistes courtes de 35 secondes'),
      b('Make disciplined 50/50 lock-in decisions before the tunnel advances', 'Trancher efficacement entre deux choix restants avant la fin du chrono'),
    ],
    13,
    [
      trap(
        b('The "Extreme Absolute & Role-Swap" trap in 50/50 decisions', 'Le piège des extrêmes absolus et des rôles inversés'),
        b(
          'When 8 seconds remain before auto-advance and two choices look tempting, run two fast filters:\n1. **Absolute-word filter**: TEF speakers almost always qualify claims (*sauf urgence, certains axes, partiellement*). Any option claiming **toujours / aucun / exclusivement / jamais** is usually false unless the speaker said it explicitly.\n2. **Who does what filter**: distractors love flipping subject and object (*« Les commerçants bloquent la rue »* vs *« Les livreurs bloquent la rue »*).',
          'S’il ne reste que 8 secondes avant le passage automatique entre deux options proches, appliquez deux filtres :\n1. **Filtre des absolus** : les locuteurs nuancent (*sauf urgence, certains axes*). Une option portant **toujours / aucun / exclusivement / jamais** est presque toujours fausse si l’audio ne l’affirme pas.\n2. **Filtre qui fait quoi** : les pièges inversent souvent auteur et cible de l’action.',
        ),
      ),
      flash(
        b('Fast elimination & qualifier markers', 'Marqueurs de nuance contre pièges absolus'),
        [
          ['systématiquement', b('systematically / in every single case', 'sans exception, dans tous les cas')],
          ['exclusivement', b('exclusively / solely', 'uniquement, à l’exclusion de tout autre')],
          ['partiellement', b('partially / in part', 'en partie seulement')],
          ['à l’exception de', b('with the exception of / except', 'sauf dans ce cas précis')],
          ['en priorité', b('as a priority / first', 'avant les autres cas')],
          ['à tort', b('wrongly / mistakenly', 'par erreur, sans raison valable')],
        ],
      ),
      hear(
        'Cet hiver, le service de déneigement dégage en priorité les grandes pistes cyclables reliant les hôpitaux et les gares dès six heures du matin. Les petites rues résidentielles restent traitées plus tard dans la journée, à l’exception des pentes raides qui reçoivent du sel dès l’aube.',
        b('Fast 35s tunnel scan: which winter clearance claim is accurate?', 'Test rapide 35 s : quelle affirmation sur le déneigement est exacte ?'),
        [
          b('Steep residential hills get salted at dawn, while flat side streets wait until later', 'Les pentes raides sont salées dès l’aube tandis que les autres rues attendent plus tard'),
          b('Every single residential street is cleared systematically before 6 a.m.', 'Toutes les rues résidentielles sont déneigées systématiquement avant 6 h'),
          b('Hospital bike paths are cleared exclusively after residential streets finish', 'Les pistes cyclables des hôpitaux passent uniquement après les rues résidentielles'),
          b('No salt is ever used anywhere on steep winter slopes', 'Aucun sel n’est jamais utilisé sur les pentes raides'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Eliminate the three extremes ("toutes systématiquement", "exclusivement après", "aucun jamais"). "À l’exception des pentes raides" confirms dawn salting on steep hills.', 'Trois distracteurs absolus (« toutes », « exclusivement », « aucun ») s’éliminent aussitôt.'),
        },
      ),
      hear(
        'À la médiathèque centrale, l’espace du deuxième étage est désormais réservé au travail silencieux individuel. Ce ne sont donc plus les lecteurs de presse qui gênent les étudiants, mais bien les ateliers jeunesse du rez-de-chaussée lorsque les portes de la verrière restent entrouvertes par inadvertance.',
        b('Fast 35s scan: what actually causes noise disturbance for students right now?', 'Test rapide 35 s : qu’est-ce qui gêne réellement les étudiants actuellement ?'),
        [
          b('Ground-floor youth workshops when glass-atrium doors are accidentally left ajar', 'Les ateliers jeunesse du rez-de-chaussée quand les portes de la verrière restent entrouvertes'),
          b('Newspaper readers talking loudly on the silent second floor', 'Les lecteurs de presse qui parlent fort au deuxième étage silencieux'),
          b('Students interrupting ground-floor youth workshops during silent study', 'Les étudiants qui dérangent les ateliers jeunesse du rez-de-chaussée'),
          b('The complete cancellation of all youth workshops across the library', 'L’annulation définitive de tous les ateliers jeunesse à la médiathèque'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Watch the negation "Ce ne sont donc plus les lecteurs de presse… mais bien les ateliers jeunesse… portes entrouvertes". Avoid swapping students and workshops!', '« Ce ne sont plus… mais bien » écarte les lecteurs de presse et désigne les ateliers jeunesse portes ouvertes.'),
        },
      ),
      hear(
        'Afin de retenir les infirmières sur les équipes de nuit, le centre hospitalier offre non pas une prime ponctuelle, jugée insuffisante par les syndicats, mais quatre journées de repos compensatoire par trimestre et un stationnement gratuit garanti dans le garage souterrain pour chaque quart nocturne.',
        b('What exact retention measure did the hospital adopt?', 'Quelle mesure de fidélisation le centre hospitalier a-t-il finalement adoptée ?'),
        [
          b('Four compensatory rest days per quarter plus guaranteed free underground parking on night shifts', 'Quatre jours de repos compensatoire par trimestre et un parking souterrain gratuit par nuit travaillée'),
          b('A single one-off cash bonus demanded by the unions', 'Une prime financière ponctuelle jugée suffisante par les syndicats'),
          b('Free underground parking only for daytime medical staff', 'Un stationnement gratuit réservé uniquement au personnel de jour'),
          b('Replacing all night shifts with four quarterly meetings', 'Le remplacement des quarts de nuit par quatre réunions par trimestre'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Non pas une prime ponctuelle… mais quatre journées de repos… et un stationnement gratuit" cleanly pairs the negation + true double benefit.', '« Non pas… mais… » élimine la prime ponctuelle et retient les repos trimestriels plus le stationnement de nuit.'),
        },
      ),
      dlg(
        b('Last-second 50/50 drill on the phone', 'Simulation téléphonique : trancher en 50/50'),
        b('Only 6 seconds left before auto-advance. Choose the fastest zero-penalty tactic.', 'Il reste 6 secondes avant la piste suivante. Choisissez le meilleur réflexe.'),
        [['Claire (Formatrice)', 'f'], ['Samir', 'm2']],
        [
          [0, 'Il te reste six secondes avant la question suivante, et tu hésites entre B et D. Que fais-tu ?', 'You have six seconds left before the next item, hesitating between B and D. What do you do?'],
          [1, {
            options: [
              'Je regarde quel choix contient « toujours » ou « aucun », je l’élimine aussitôt et je clique l’autre avant zéro seconde.',
              'Je laisse la case vide pour éviter de perdre un point en cas de doute.',
              'J’attends encore cinq secondes après la fin du chrono pour relire toute la page.',
            ],
            explain: b('Zero negative marking makes blank answers pure loss; cutting the absolute distractor wins fast.', 'Avec zéro point négatif, il faut éliminer l’option extrême et cliquer avant le passage automatique.'),
          }],
          [0, 'Parfait ! Et si la voix mentionne deux groupes, par exemple « ce ne sont plus les clients, mais les fournisseurs », quel piège guettes-tu ?', 'Perfect! And if the audio contrasts two groups ("no longer clients, but suppliers"), what trap do you watch?'],
          [1, {
            options: [
              'L’inversion des rôles entre celui qui agit et celui qui subit l’action.',
              'L’absence totale d’adjectifs qualificatifs dans les quatre options.',
              'La présence d’une virgule entre deux mots identiques.',
            ],
            explain: b('Agent-patient role reversals are a top distractor when two groups are mentioned in one sentence.', 'L’inversion de rôle entre deux groupes cités dans la même phrase est un piège classique.'),
          }],
        ],
        true,
      ),
      sort(
        b('Sort each option modifier into Extreme Trap Signal or Nuanced Realistic Qualifier.', 'Classez chaque terme d’option : Signal de piège extrême ou Nuance réaliste.'),
        [b('Extreme Trap Signal', 'Signal de piège extrême'), b('Nuanced Realistic Qualifier', 'Nuance réaliste')],
        [
          ['systématiquement sans exception', 0],
          ['exclusivement le dimanche', 0],
          ['en priorité aux heures de pointe', 1],
          ['à l’exception des pentes raides', 1],
          ['absolument aucun effet', 0],
          ['sous réserve d’accord préalable', 1],
        ],
      ),
      gap(
        P.completeText,
        'En l’absence de point négatif, éliminez d’abord les options portant des mots ___ comme « exclusivement », puis vérifiez qui accomplit l’action pour éviter l’___ des rôles.',
        [['absolus'], ['inversion']],
        {
          choices: [
            ['absolus', 'inconnus', 'courtes'],
            ['inversion', 'exception', 'attente'],
          ],
          explain: b('Strike out absolute terms (absolus) and check who performs the action to avoid role swaps (inversion).', 'Écarter les mots absolus et vérifier les acteurs contre l’inversion des rôles.'),
        },
      ),
      ord(
        P.order,
        'Ne laissez jamais une question vide puisque les erreurs ne retirent aucun point.',
        {
          tr: b('Never leave a question blank since mistakes deduct no points.', 'Ne laissez jamais une question vide puisque les erreurs ne retirent aucun point.'),
          extra: ['souvent'],
          explain: b('Negative imperative Ne… jamais + justification clause (puisque…).', 'Impératif négatif Ne laissez jamais… + cause connue (puisque…).'),
        },
      ),
      dict(
        'Ce ne sont plus les anciens tarifs, mais bien les abonnements annuels qui augmentent.',
        {
          voice: 'f2',
          hint: b('Watch plural agreement on abonnements annuels and verb augmentent.', 'Attention à l’accord pluriel abonnements annuels qui augmentent.'),
        },
      ),
      mc(
        P.choose,
        [
          b('Eliminate D ("jamais") immediately and select A ("sous certaines conditions") before auto-advance', 'Éliminer aussitôt D (« jamais ») et cocher A (« sous certaines conditions ») avant la bascule'),
          b('Leave the item blank so the system skips it cleanly', 'Laisser la question vide pour ne pas risquer de pénalité'),
          b('Pick D precisely because "jamais" sounds decisive and confident', 'Choisir D justement parce que « jamais » paraît catégorique'),
          b('Refresh the exam window to replay the last five seconds of audio', 'Actualiser la page pour réécouter les cinq dernières secondes'),
        ],
        {
          fr: 'Vous avez 5 secondes avant la fin du chrono : vous savez que la mairie impose des conditions aux camions de livraison, sans interdiction totale. Reste A (« sous certaines conditions ») et D (« jamais autorisés »). Que faites-vous ?',
          explain: b('D contradicts the partial restriction with "jamais", while A preserves the conditional allowance.', 'D contredit l’autorisation conditionnelle par « jamais » ; cochez A sans attendre.'),
        },
      ),
    ],
    [
      b('In 2026 TEF CO, zero negative marking means every blank answer throws away points: always lock a choice.', 'Au TEF CO 2026, zéro point négatif signifie qu’une case vide fait perdre des points : validez toujours.'),
      b('Cut options containing unproven absolutes (toujours, jamais, exclusivement, systématiquement) first.', 'Éliminez en premier les options contenant des absolus non dits (toujours, jamais, exclusivement).'),
      b('Watch "non pas X mais Y" and "ce ne sont plus A mais B" to avoid swapping actors or measures.', 'Guettez « non pas X mais Y » et « ce ne sont plus A mais B » pour ne pas inverser les acteurs.'),
      b('Keep 5 seconds of margin before auto-advance to click confidently rather than rushing blindly.', 'Gardez 5 secondes de marge pour valider calmement avant la piste suivante.'),
    ],
    [
      ['un repos compensatoire', b('time off in lieu / compensatory rest', 'journée de congé donnée en compensation')],
      ['un quart nocturne', b('a night work shift', 'période de travail de nuit')],
      ['entrouvert', b('ajar / slightly open', 'ouvert partiellement sans être fermé')],
      ['en priorité', b('as a top priority', 'avant les autres tâches')],
      ['à l’exception de', b('except for / apart from', 'hormis ce cas précis')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-13-l5-graded-tef-tunnel-exam', 'tef26-co-13-l5-devoir-note-tef-tunnel'],
    b('Graded TEF Assignment: Single-Play Tunnel Simulation', 'Devoir noté type TEF : simulation tunnel à écoute unique'),
    b('Pass a 6-clip single-play timed tunnel assignment plus synthesis drills combining pre-reading, 3 mental hooks, airlock recovery, and zero-penalty elimination.', 'Réussir 6 écoutes uniques chronométrées type TEF B2 ainsi que la synthèse sur prélecture, trois repères, rebond et élimination.'),
    [
      b('Complete 6 single-play timed tunnel items (35s to 50s) across varied Francophone voices', 'Réussir 6 pistes chronométrées à écoute unique (35 s à 50 s) sur des voix variées'),
      b('Apply mental anchoring and airlock recovery without stopping on unfamiliar terms', 'Appliquer ancrage mental et règle du sas sans bloquer sur les termes rares'),
      b('Execute fast zero-penalty elimination on multi-clause municipal and workplace clips', 'Éliminer rapidement les pièges sur des annonces municipales et professionnelles'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B2 Single-Play Tunnel Drill', 'Devoir noté type TEF : épreuve tunnel B2 à écoute unique'),
        b(
          '**2026 TEF CO Exam Simulation**: Each audio clip below runs **once** under a **35s to 50s countdown** across four distinct voices. Scan the question and options **first**, anchor your **3 mental hooks** (Topic, Pivot/Constraint, Final Outcome), use the **airlock rule** if a hard word passes, and **answer every item** (zero penalty!).',
          '**Simulation TEF CO 2026** : chaque piste passe **une seule fois** sous **chrono de 35 s à 50 s** avec quatre voix différentes. Balayez d’abord question et choix, fixez vos **3 repères mentaux**, mettez tout mot rare sous **sas**, et répondez à **tout** (zéro point négatif !).',
        ),
      ),
      hear(
        'Le Théâtre du Beffroi annonce que sa grande salle reste fermée jusqu’à fin novembre pour mise aux normes acoustiques. Tous les spectacles maintenus sont transférés à la Halle des Arts, sauf le concert symphonique du douze octobre qui aura lieu à l’auditorium Saint-Jean.',
        b('Where will the October 12 symphonic concert actually take place?', 'Où le concert symphonique du 12 octobre aura-t-il finalement lieu ?'),
        [
          b('At the Saint-Jean auditorium', 'À l’auditorium Saint-Jean'),
          b('At the Halle des Arts like all other shows', 'À la Halle des Arts comme tous les autres spectacles'),
          b('Inside the main hall of Théâtre du Beffroi', 'Dans la grande salle du Théâtre du Beffroi'),
          b('It has been postponed until the end of November', 'Il est reporté à la fin du mois de novembre'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Scan all four venues first: most shows move to Halle des Arts, EXCEPT ("sauf") the October 12 concert, which moves to Saint-Jean auditorium.', 'Repérez l’exception « sauf le concert symphonique » qui part à l’auditorium Saint-Jean.'),
        },
      ),
      hear(
        'La chambre de métiers prolonge de quinze jours la subvention pour l’équipement ergonomique des ateliers artisanaux. Contrairement à l’an dernier, les dossiers déposés par courrier postal ne sont plus traités : seule la plateforme en ligne reste ouverte jusqu’au trente avril à minuit, sans aucune dérogation.',
        b('What strict rule now applies to submitting ergonomic grant applications?', 'Quelle règle stricte s’applique désormais pour déposer un dossier de subvention ?'),
        [
          b('Applications must be filed exclusively via the online platform by April 30 at midnight', 'Le dépôt se fait uniquement via la plateforme en ligne jusqu’au 30 avril à minuit'),
          b('Paper applications sent by post remain accepted for fifteen more days', 'Les dossiers papier envoyés par la poste restent acceptés quinze jours de plus'),
          b('Late exceptions are granted automatically upon written request', 'Des dérogations après le 30 avril sont accordées sur demande écrite'),
          b('Only craftspeople who applied last year may use the online platform', 'Seuls les ateliers ayant déjà déposé l’an dernier accèdent au site'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Negation removes paper mail ("ne sont plus traités"), and "seule la plateforme en ligne… sans aucune dérogation" locks the online deadline.', 'Le courrier postal est écarté ; seule la plateforme en ligne reste ouverte sans dérogation.'),
        },
      ),
      hear(
        'Afin de réduire ses émissions de soufre dans l’estuaire, la compagnie maritime équipe dès l’été deux traversiers d’une propulsion hybride batterie-gaz. Les traversées nocturnes de fret conservent provisoirement les anciens navires jusqu’à l’achèvement des bornes de recharge haute tension sur la rive sud.',
        b('Why do overnight freight crossings still keep the older ferries temporarily?', 'Pourquoi les traversées nocturnes de fret gardent-elles provisoirement les anciens navires ?'),
        [
          b('High-voltage charging stations on the south shore are not finished yet', 'Les bornes de recharge haute tension sur la rive sud ne sont pas encore achevées'),
          b('Hybrid ferries produce more sulfur emissions during night crossings', 'Les navires hybrides émettent davantage de soufre pendant la nuit'),
          b('Battery propulsion is banned permanently for freight transport in the estuary', 'La propulsion par batterie est interdite définitivement pour le fret'),
          b('All daytime passenger crossings were halted for summer construction', 'Toutes les traversées passagers de jour sont suspendues cet été'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Jusqu’à l’achèvement des bornes… sur la rive sud" explains the temporary constraint holding back night freight electrification.', 'La contrainte temporelle (« jusqu’à l’achèvement des bornes sur la rive sud ») explique le maintien provisoire.'),
        },
      ),
      hear(
        'À l’issue de l’état des lieux de sortie, la résidence universitaire rappelle que la restitution du dépôt de garantie intervient sous trente jours lorsque le logement est rendu conforme. En cas de dégradation constatée, seul le montant justifié par facture de réparation peut être retenu, et jamais une somme forfaitaire arbitraire.',
        b('If damage is noted upon move-out, what may the student residence deduct from the deposit?', 'En cas de dégradation constatée, que peut retenir la résidence sur le dépôt de garantie ?'),
        [
          b('Only the exact amount supported by an actual repair invoice', 'Uniquement le montant exact justifié par une facture de réparation'),
          b('An automatic flat penalty regardless of actual repair costs', 'Une somme forfaitaire fixe sans aucun lien avec le coût réel'),
          b('The entire security deposit in every situation without justification', 'La totalité du dépôt dans tous les cas, sans facture'),
          b('Nothing at all, even when repairs require billed invoices', 'Absolument rien, même si une facture de réparation est produite'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('Ignore legal fluff and track "seul le montant justifié par facture… et jamais une somme forfaitaire".', '« Seul le montant justifié par facture… jamais une somme forfaitaire » tranche clairement entre B et A.'),
        },
      ),
      hear(
        'En prévision de la campagne vaccinale d’automne, le centre de santé élargit ses plages sans rendez-vous aux mercredis et samedis matin. En revanche, les bilans pédiatriques complets nécessitent toujours une inscription préalable en ligne afin d’éviter un engorgement prolongé dans la salle d’attente.',
        b('Which visits still require advance online booking during the autumn campaign?', 'Quelles consultations exigent toujours une inscription préalable en ligne cet automne ?'),
        [
          b('Comprehensive pediatric check-ups', 'Les bilans pédiatriques complets'),
          b('Walk-in autumn vaccinations on Wednesday and Saturday mornings', 'Les vaccinations d’automne du mercredi et du samedi matin'),
          b('Every single appointment at the health center without exception', 'Toutes les visites au centre de santé sans aucune exception'),
          b('Only adult check-ups booked by phone on weekends', 'Uniquement les bilans pour adultes réservés par téléphone'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"En revanche, les bilans pédiatriques complets nécessitent toujours une inscription" isolates pediatric exams from walk-in slots.', '« En revanche… nécessitent toujours » sépare nettement les bilans pédiatriques des plages sans rendez-vous.'),
        },
      ),
      hear(
        'Pour le quartier historique, la mairie a écarté la fermeture totale vingt-quatre heures sur vingt-quatre, impraticable pour les commerces. En définitive, les bornes rétractables resteront abaissées de six heures à dix heures pour les livraisons, avant d’interdire la circulation jusqu’à minuit, sauf aux résidents et secours.',
        b('Capstone check: when are commercial deliveries allowed into the historic pedestrian zone?', 'Synthèse : quand les livraisons commerciales peuvent-elles accéder à la zone piétonne ?'),
        [
          b('Between 6 a.m. and 10 a.m., when the retractable bollards stay lowered', 'Entre 6 h et 10 h du matin, lorsque les bornes rétractables sont abaissées'),
          b('Twenty-four hours a day without any bollard restrictions', 'Vingt-quatre heures sur vingt-quatre sans aucune borne'),
          b('Only between 10 a.m. and midnight alongside resident badge holders', 'Uniquement entre 10 h et minuit avec les résidents'),
          b('Deliveries are completely banned every morning for bakeries and pharmacies', 'Les livraisons sont totalement interdites chaque matin'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('Filter out the rejected 24/7 ban ("a écarté") and grab the final decision after "En définitive": lowered bollards from 6 to 10 a.m. for deliveries.', 'La fermeture 24 h/24 a été écartée ; « En définitive » fixe la fenêtre des livraisons de 6 h à 10 h.'),
        },
      ),
      gap(
        P.completeText,
        'En format tunnel, faites une ___ verticale des choix, retenez trois repères sans trop écrire, placez tout mot rare sous ___ et validez avant zéro pour éviter toute case ___ .',
        [['prélecture'], ['sas'], ['vide']],
        {
          choices: [
            ['prélecture', 'réécoute', 'traduction'],
            ['sas', 'brouillon', 'tableau'],
            ['vide', 'juste', 'longue'],
          ],
          explain: b('Vertical pre-reading (prélecture), airlock rule (sas), and zero blank items (case vide).', 'Prélecture verticale, mise sous sas des mots rares et aucune case vide.'),
        },
      ),
      ord(
        P.order,
        'Anticipez la question, suivez le pivot et répondez avant la fin du chrono.',
        {
          tr: b('Anticipate the question, follow the pivot, and answer before the timer runs out.', 'Anticipez la question, suivez le pivot et répondez avant la fin du chrono.'),
          extra: ['jamais'],
          explain: b('Three-part tunnel rhythm: Anticipez…, suivez…, et répondez…', 'Les trois réflexes du tunnel en impératifs enchaînés.'),
        },
      ),
      conj(
        'retenir',
        b('Present tense (retaining the three key hooks without writing)', 'Présent (garder en mémoire les trois repères)'),
        [
          ['je', 'retiens'],
          ['tu', 'retiens'],
          ['il / elle', 'retient'],
          ['nous', 'retenons'],
          ['vous', 'retenez'],
          ['ils / elles', 'retiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like tenir: je retiens, nous retenons, double nn in ils/elles retiennent.', 'Comme tenir : je retiens, nous retenons, deux n à ils/elles retiennent.'),
        },
      ),
      dict(
        'En définitive, seule la plateforme en ligne reste ouverte jusqu’à la fin du mois.',
        {
          voice: 'f',
          hint: b('Watch feminine seule matching plateforme and circumflex in jusqu’à.', 'Accord féminin seule la plateforme et accent de jusqu’à.'),
        },
      ),
    ],
    [
      b('Pre-reading options vertically lets you catch exceptions ("sauf", "seul") effortlessly on a single listen.', 'Le balayage vertical permet de saisir immédiatement les exceptions (« sauf », « seul ») en écoute unique.'),
      b('Ignore rejected proposals ("a écarté", "ne sont plus traités") and lock onto final clauses ("en définitive").', 'Écartez les projets abandonnés (« a écarté ») et verrouillez la décision finale (« en définitive »).'),
      b('When a dense clip names multiple constraints, hold Topic + Constraint + Final Outcome in mind.', 'Sur les pistes denses, gardez en tête Objet + Contrainte + Décision finale.'),
      b('Never surrender points to silence: zero negative marking rewards fast elimination on every item.', 'Zéro point négatif en 2026 : éliminez les extrêmes et ne laissez jamais une case vide.'),
    ],
    [
      ['une dérogation', b('an official exemption / waiver', 'autorisation exceptionnelle dérogeant à la règle')],
      ['une borne rétractable', b('retractable street bollard', 'poteau escamotable régulant l’accès')],
      ['un engorgement', b('congestion / severe bottleneck', 'saturation ou blocage d’un lieu')],
      ['forfaitaire', b('flat-rate / fixed regardless of real cost', 'fixé d’avance sans justificatif exact')],
      ['provisoirement', b('temporarily / for the time being', 'de manière temporaire en attendant mieux')],
    ],
  ),
];

export default lessons;
