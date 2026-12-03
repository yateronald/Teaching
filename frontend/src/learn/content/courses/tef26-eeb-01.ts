import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'TEF Expression Écrite Section B requires a formal reader letter of at least 200 words, which catches many B1 candidates who pad with fake postal headers or empty clichés. This course teaches you how to strip out zero-value filler, build three distinct concrete arguments with a simple concession, and cross 215-240 words reliably inside 40 minutes.',
    'La section B de l’expression écrite du TEF exige une lettre formelle d’au moins 200 mots, un cap difficile quand on remplit la page d’en-têtes fictifs ou de phrases creuses. Ce cours vous apprend à supprimer le remplissage inutile, bâtir trois arguments concrets avec une concession simple et atteindre 215 à 240 mots en 40 minutes.',
  ),
  outcomes: [
    b('Open a TEF Section B reader letter directly without wasting words on fake postal addresses', 'Ouvrir une lettre au journal sans perdre de mots dans des en-têtes postaux fictifs'),
    b('Replace empty B1 clichés with the Point + Why + Real Example expander', 'Remplacer les formules creuses par la méthode Idée + Pourquoi + Exemple réel'),
    b('Organise three distinct arguments, one fair concession, and an actionable closing', 'Structurer trois arguments distincts, une concession loyale et une conclusion concrète'),
    b('Draft and proofread full 215-245 word B1+ letters within the 40-minute Section B budget', 'Rédiger et relire des lettres complètes de 215 à 245 mots dans le temps imparti'),
  ],
};

const PROMPT_BIBLIO: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Débat municipal', 'Courrier des lecteurs - Débat municipal'),
  text: 'Extrait d’un article récent : « Ouvrir les bibliothèques municipales le dimanche coûte trop cher aux mairies alors que presque tous les contenus sont déjà accessibles sur Internet. Il faudrait donc renoncer à ce service dominical. »\nÉcrivez au journal pour donner votre avis (200 mots minimum, trois arguments et une réfutation).',
};

const PROMPT_TRANSIT_JEUNES: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Mobilité et budget', 'Courrier des lecteurs - Mobilité et budget'),
  text: 'Extrait d’un article récent : « Pour lutter contre le coût de la vie et encourager l’écologie, la ville devrait rendre les autobus et le métro totalement gratuits pour tous les jeunes de moins de vingt-six ans, sans condition de revenu. »\nÉcrivez au journal pour défendre votre point de vue (200 mots minimum, trois arguments et une concession).',
};

const C = 'tef26-eeb-01';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-01-l1-format-zero-filler', 'tef26-eeb-01-l1-format-sans-remplissage'],
    b('Format rules & cutting empty filler', 'Format TEF et chasse au remplissage'),
    b('Eliminate fake postal headers and empty openers so every single word earns points.', 'Supprimer les en-têtes postaux fictifs et les phrases vides pour que chaque mot rapporte des points.'),
    [
      b('Know the 2026 TEF Writing Section B timing (40 min) and 200-word hard minimum', 'Maîtriser le budget temps (40 min) et le seuil strict des 200 mots en section B'),
      b('Cut fake street addresses, dates, and clichés like "Depuis la nuit des temps"', 'Supprimer adresses inventées, objets administratifs et clichés du type « Depuis la nuit des temps »'),
      b('Launch straight into Madame, Monsieur, + article hook + clear B1 stance', 'Démarrer directement par Madame, Monsieur, + référence à l’article + position claire'),
    ],
    12,
    [
      exam(
        b('TEF Writing 2026: Section B rubric at B1 / NCLC 7', 'TEF EE 2026 : la section B pour viser B1+ / NCLC 7'),
        b(
          'The whole **Expression Écrite** exam lasts **60 minutes** (Section A: ~20 min, 80+ words; **Section B: ~40 min, 200+ words**). Writing under 200 words cuts your task score directly. Aim safely for **215-245 words**, starting straight with **Madame, Monsieur,** and using **four crisp blocks** with zero padding.',
          'L’épreuve d’**Expression écrite** dure **60 minutes** au total (section A : ~20 min, 80+ mots ; **section B : ~40 min, 200+ mots**). Rester sous 200 mots pénalise immédiatement la note : visez **215 à 245 mots**, ouvrez directement par **Madame, Monsieur,** et avancez en **quatre blocs nets** sans remplissage.',
        ),
      ),
      trap(
        b('Two B1 traps that waste words and irritate examiners', 'Deux pièges B1 qui gaspillent vos mots'),
        b(
          '1. **Fake postal headers**: typing *« Marc Dupont, 14 rue des Lilas, Québec, le 5 mai 2026, Objet : lettre »* looks artificial in a newspaper readers column and examiners ignore header padding.\n2. **Empty clichés**: *« Depuis la nuit des temps, l’homme aime lire »* or *« Tout le monde sait que le sujet est très important »* add zero argument value.',
          '1. **Les faux en-têtes postaux** : écrire *« Marc Dupont, 14 rue des Lilas, Québec, le 5 mai 2026, Objet : réponse »* alourdit inutilement un courrier des lecteurs et ne rapporte aucun point d’argumentation.\n2. **Les formules creuses** : *« Depuis la nuit des temps... »* ou *« Tout le monde sait que c’est un vaste débat »* n’apportent aucune idée.',
        ),
      ),
      flash(
        b('Zero-filler Section B opener toolkit', 'Outils d’ouverture sans remplissage'),
        [
          ['Madame, Monsieur,', b('Dear Sir or Madam, (standard editor greeting)', 'Appel formel standard pour un journal')],
          ['Suite à votre récent article…', b('Further to your recent article…', 'Renvoie immédiatement à l’article lu')],
          ['Je souhaite réagir à la proposition de…', b('I wish to respond to the proposal to…', 'Annonce une réaction directe au débat')],
          ['Une telle décision serait regrettable.', b('Such a decision would be regrettable.', 'Position nette en registre soutenu')],
          ['En dépit de son coût,…', b('Despite its cost,…', 'Nuance concise sans phrase lourde')],
          ['les usagers du service public', b('public service users', 'personnes qui utilisent un service municipal')],
        ],
      ),
      doc(
        PROMPT_BIBLIO,
        b('Which opening respects TEF Section B format with zero filler?', 'Quelle ouverture respecte le format de la section B sans remplissage ?'),
        [
          b('Madame, Monsieur, Votre récent article proposant de fermer les bibliothèques le dimanche soulève la question des budgets municipaux, mais une telle fermeture pénaliserait gravement les habitants.', 'Madame, Monsieur, Votre récent article proposant de fermer les bibliothèques le dimanche soulève la question des budgets municipaux, mais une telle fermeture pénaliserait gravement les habitants.'),
          b('Marc Lavoie, 22 avenue Laurier, Montréal, le 12 mars 2026. Objet : Les bibliothèques. Bonjour, depuis la nuit des temps, les humains aiment les livres et la lecture est très importante pour la société.', 'Marc Lavoie, 22 avenue Laurier, Montréal, le 12 mars 2026. Objet : Les bibliothèques. Bonjour, depuis la nuit des temps, les humains aiment les livres et la lecture est très importante pour la société.'),
          b('Salut l’équipe du journal ! Je vous écris vite pour dire que votre idée de fermer le dimanche est vraiment nulle pour nous.', 'Salut l’équipe du journal ! Je vous écris vite pour dire que votre idée de fermer le dimanche est vraiment nulle pour nous.'),
          b('Dans le monde d’aujourd’hui, il y a beaucoup d’Internet mais il y a aussi des bibliothèques avec des avantages et des inconvénients.', 'Dans le monde d’aujourd’hui, il y a beaucoup d’Internet mais il y a aussi des bibliothèques avec des avantages et des inconvénients.'),
        ],
        {
          explain: b('Formal salutation, concise article reference, and immediate clear stance without fake addresses or clichés.', 'Appel formel, rappel sobre du sujet et thèse nette dès la première phrase, sans fausse adresse ni cliché.'),
        },
      ),
      sort(
        b('Sort each sentence into Useful B1 Substance or Empty Filler / Format Error.', 'Classez chaque phrase : contenu utile B1 ou remplissage / erreur de format.'),
        [b('Useful Section B substance', 'Contenu utile en section B'), b('Empty filler / format error', 'Remplissage ou erreur de format')],
        [
          ['Votre récent dossier sur les bibliothèques appelle plusieurs remarques concrètes.', 0],
          ['Objet : Réponse urgente à votre journal du lundi 4 avril 2026.', 1],
          ['Depuis l’Antiquité, l’être humain cherche à apprendre des choses nouvelles.', 1],
          ['Dans mon quartier, les étudiants utilisent les salles calmes le dimanche après-midi.', 0],
          ['Il faut peser le pour et le contre car chaque médaille a son revers.', 1],
        ],
      ),
      mc(
        P.best,
        [
          'Toutefois, renoncer à l’ouverture dominicale priverait les familles actives d’un accès gratuit à la culture.',
          'En fait, pour commencer mon opinion personnelle sur ce sujet très vaste, je pense que c’est un mauvais choix.',
          'Comme chacun le sait déjà dans notre belle société moderne, les livres sont nos meilleurs amis.',
          'Bref, voilà pourquoi je suis complètement contre ce que le journaliste a écrit hier.',
        ],
        {
          fr: 'Quelle phrase exprime clairement votre position avec concision ?',
          explain: b('Direct, formal, and informative: explains exactly who loses out and why.', 'Directe, formelle et précise : elle dit exactement qui serait pénalisé.'),
        },
      ),
      gap(
        P.completeText,
        'Madame, Monsieur,\nSuite à votre ___ article sur le budget des bibliothèques, je souhaite vous faire part de mon désaccord. Même si Internet offre de nombreuses ressources, fermer ces lieux le dimanche ___ d’abord les foyers qui ne ___ pas d’espace calme à la maison.',
        [['récent'], ['pénaliserait'], ['disposent']],
        {
          choices: [
            ['récent', 'ancien', 'prochain'],
            ['pénaliserait', 'aiderait', 'fermerait'],
            ['disposent', 'donnent', 'vendent'],
          ],
          explain: b('récent article = recent article; pénaliserait = conditional (would penalise); disposent de = have available.', 'Suite à votre récent article ; le conditionnel pénaliserait ; disposer de = avoir à disposition.'),
        },
      ),
      ord(
        P.order,
        'Je souhaite réagir à votre récent article concernant les bibliothèques.',
        {
          tr: b('I wish to respond to your recent article regarding libraries.', 'Je souhaite réagir à votre récent article concernant les bibliothèques.'),
          extra: ['bonjour'],
          explain: b('Je souhaite réagir à + votre récent article + concernant les bibliothèques.', 'Structure fluide pour lancer l’introduction juste après Madame, Monsieur,.'),
        },
      ),
      conj(
        'devoir',
        b('Conditional present (polite policy recommendations)', 'Conditionnel présent (recommandations mesurées)'),
        [
          ['je', 'devrais'],
          ['tu', 'devrais'],
          ['il / elle', 'devrait'],
          ['nous', 'devrions'],
          ['vous', 'devriez'],
          ['ils / elles', 'devraient'],
        ],
        {
          given: [0, 3],
          explain: b('Conditional of devoir uses the stem devr- + imperfect endings (-ais, -ait, -ions, -iez, -aient).', 'Le conditionnel de devoir (devrait, devraient) permet de proposer des solutions sans agressivité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un lieu de proximité', b('a neighbourhood community space', 'service proche des habitants')],
          ['pénaliser les familles', b('to penalise families', 'mettre les familles en difficulté')],
          ['faire l’impasse sur', b('to overlook / skip over', 'oublier un élément essentiel')],
          ['à moindre coût', b('at a lower cost', 'avec une dépense limitée')],
        ],
      ),
      mc(
        P.choose,
        [
          b('Aim for 215-245 words so you clear the 200-word floor safely without rushing.', 'Viser 215 à 245 mots pour dépasser largement les 200 mots sans se précipiter.'),
          b('Copy the two-sentence newspaper prompt word-for-word to add 45 extra words.', 'Recopier mot pour mot l’énoncé du journal pour gagner 45 mots faciles.'),
          b('Stop right at 195 words because Madame, Monsieur, counts as five words.', 'S’arrêter à 195 mots car la signature compte pour cinq mots.'),
          b('Add a full fake street address, postal code, and phone number at the top.', 'Ajouter une fausse adresse complète, un code postal et un numéro de téléphone en haut.'),
        ],
        {
          fr: 'Quelle règle protège le mieux votre note de longueur en section B ?',
          explain: b('Examiners subtract copied prompt lines and ignore fake postal headers; 215-245 original words gives a safe buffer.', 'Les correcteurs excluent les phrases recopiées et les faux en-têtes ; viser 215-245 mots offre une marge sûre.'),
        },
      ),
    ],
    [
      b('Start directly with Madame, Monsieur, and skip fake street addresses or "Objet:" headers.', 'Ouvrez directement par Madame, Monsieur, sans adresse fictive ni ligne « Objet : ».'),
      b('Never paste prompt sentences verbatim: paraphrase the debate in one crisp sentence.', 'Ne recopiez jamais l’énoncé : reformulez le débat en une phrase nette.'),
      b('Target 215-245 original words across four clear blocks within 40 minutes.', 'Visez 215 à 245 mots originaux répartis en quatre blocs clairs en 40 minutes.'),
    ],
    [
      ['le remplissage', b('padding / filler words', 'mots ajoutés sans réelle idée')],
      ['un en-tête fictif', b('a fake letter header', 'adresse inventée en haut de page')],
      ['l’ouverture dominicale', b('Sunday opening', 'fait d’ouvrir le dimanche')],
      ['disposer de', b('to have available', 'avoir à sa disposition')],
      ['pénaliser', b('to penalise / disadvantage', 'porter préjudice à quelqu’un')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-01-l2-four-paragraph-plan', 'tef26-eeb-01-l2-plan-quatre-paragraphes'],
    b('The 4-block blueprint & concrete expansion', 'Plan en 4 blocs et exemples concrets'),
    b('Reach 220+ words naturally by expanding each point with Why + a real everyday example.', 'Atteindre 220+ mots naturellement en développant chaque idée par Pourquoi + Exemple du quotidien.'),
    [
      b('Use the 4-block budget table so each paragraph stays balanced and focused', 'Appliquer le tableau de répartition des mots pour équilibrer les quatre blocs'),
      b('Apply the Point + Why + Real Example formula to turn 12-word thoughts into 45-word paragraphs', 'Transformer une idée de 12 mots en paragraphe de 45 mots grâce à Idée + Pourquoi + Exemple'),
      b('Avoid repeating the same argument across two paragraphs with different connectors', 'Éviter de répéter deux fois la même idée sous des connecteurs différents'),
    ],
    12,
    [
      card(
        b('How to hit 225 words without fluff', 'Comment atteindre 225 mots sans blabla'),
        b(
          'Most B1 learners fall short of 200 words because they write **one sentence per argument** (*« C’est bien pour les étudiants »*). Instead, allocate words deliberately across **4 clean blocks**:',
          'Beaucoup de candidats B1 restent sous 200 mots parce qu’ils n’écrivent qu’**une phrase par idée** (*« C’est bien pour les étudiants »*). Répartissez vos mots sur **4 blocs clairs** :',
        ),
        {
          table: {
            head: [b('Letter block', 'Bloc de la lettre'), b('Role', 'Rôle'), b('Word target', 'Mots visés')],
            rows: [
              [b('1. Opening', '1. Ouverture'), b('Salutation + article hook + clear stance', 'Appel + rappel du sujet + position'), '32-38'],
              [b('2. Arg 1 + Arg 2', '2. Arg 1 + Arg 2'), b('Two distinct points (each: Point + Why + Example)', 'Deux angles distincts (Idée + Pourquoi + Exemple)'), '85-95'],
              [b('3. Arg 3 + Concession', '3. Arg 3 + Concession'), b('Third angle + fair concession + rebuttal', 'Troisième axe + concession loyale + réfutation'), '65-75'],
              [b('4. Proposal + Close', '4. Solution + Clôture'), b('Practical fix + formal closing + signature', 'Proposition réaliste + politesse + nom'), '35-40'],
            ],
          },
        },
      ),
      tip(
        b('The "Where & Who" example expander', 'L’outil d’expansion « Où et Qui »'),
        b(
          'Whenever an argument feels thin, add **one specific person and place**:\n• Thin (11 words): *Les étudiants ont besoin d’un endroit calme pour étudier le dimanche.*\n• Expanded (34 words): *Dans les grandes villes comme Montréal ou Lyon, de nombreux étudiants vivent dans des studios bruyants ; la bibliothèque devient alors le seul endroit gratuit où ils peuvent réviser sereinement avant leurs examens.*',
          'Dès qu’un paragraphe paraît trop court, ajoutez **un lieu et une personne précis** :\n• Court (11 mots) : *Les étudiants ont besoin d’un endroit calme pour étudier le dimanche.*\n• Développé (34 mots) : *Dans les grandes villes comme Montréal ou Lyon, de nombreux étudiants vivent dans des studios bruyants ; la bibliothèque devient alors le seul endroit gratuit où ils peuvent réviser sereinement avant leurs examens.*',
        ),
      ),
      flash(
        b('Distinct angles for civic debates', 'Angles distincts pour éviter les redites'),
        [
          ['sur le plan social', b('on a social level', 'sous l’angle de l’égalité et du lien entre habitants')],
          ['du point de vue pratique', b('from a practical standpoint', 'sur le plan concret du quotidien')],
          ['en matière de cohésion', b('regarding community cohesion', 'pour rapprocher les habitants d’un quartier')],
          ['à l’échelle budgétaire', b('on a municipal budget scale', 'du côté des coûts et économies publiques')],
          ['faute de temps en semaine', b('due to lack of time on weekdays', 'parce que la semaine est trop chargée')],
        ],
      ),
      mc(
        P.best,
        [
          '1) Familles actives et horaires de semaine ; 2) Calme et postes informatiques pour étudiants ; 3) Lutte contre l’isolement des personnes âgées.',
          '1) Lire est important ; 2) Les livres enrichissent la culture ; 3) Tout le monde aime lire des romans intéressants.',
          '1) Fermer coûte moins cher ; 2) Ouvrir coûte très cher ; 3) Le budget de la ville est parfois difficile.',
          '1) Internet est utile ; 2) Internet a des défauts ; 3) On utilise trop les écrans le soir.',
        ],
        {
          fr: 'Quel trio d’arguments couvre trois angles vraiment distincts pour la bibliothèque le dimanche ?',
          explain: b('Family schedule, student study space + equipment, and senior social inclusion are three non-overlapping angles.', 'Horaires familiaux, espace calme/équipement étudiant et lien social des aînés : trois angles nettement distincts.'),
        },
      ),
      sort(
        b('Match each statement to Abstract Point or Concrete Everyday Example.', 'Classez chaque phrase : idée générale ou exemple concret du quotidien.'),
        [b('Abstract point', 'Idée générale'), b('Concrete everyday example', 'Exemple concret du quotidien')],
        [
          ['La bibliothèque joue un rôle essentiel dans l’égalité d’accès au savoir.', 0],
          ['Dans mon quartier, parents et enfants participent aux ateliers de lecture à 14 h.', 1],
          ['Un jeune en colocation partage parfois un salon bruyant où il est impossible de réviser.', 1],
          ['Ce service répond également à un besoin de lien social dans les quartiers.', 0],
          ['Plusieurs voisins retraités viennent y feuilleter les quotidiens régionaux autour d’un café.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Tout d’abord, le dimanche reste le seul jour ___ pour les foyers qui travaillent tard en semaine. Dans mon quartier à Québec, par exemple, de nombreux parents ___ leurs enfants aux contes de l’après-midi, ___ d’un vrai moment de partage gratuit.',
        [['disponible'], ['emmènent'], ['profitant']],
        {
          choices: [
            ['disponible', 'fermé', 'coûteux'],
            ['emmènent', 'laissent', 'achètent'],
            ['profitant', 'perdant', 'refusant'],
          ],
          explain: b('jour disponible = free/available day; emmènent = bring along; profitant de = enjoying.', 'Le seul jour disponible ; les parents emmènent leurs enfants ; profitant d’un moment gratuit.'),
        },
      ),
      ord(
        P.order,
        'De nombreux étudiants vivent dans des logements trop bruyants pour réviser.',
        {
          tr: b('Many students live in housing that is too noisy to study in.', 'De nombreux étudiants vivent dans des logements trop bruyants pour réviser.'),
          extra: ['toujours'],
          explain: b('De nombreux étudiants + vivent dans + des logements trop bruyants + pour réviser.', 'Exemple précis expliquant pourquoi le silence de la bibliothèque reste irremplaçable.'),
        },
      ),
      conj(
        'pouvoir',
        b('Conditional present (expressing realistic possibilities)', 'Conditionnel présent (possibilités réalistes)'),
        [
          ['je', 'pourrais'],
          ['tu', 'pourrais'],
          ['il / elle', 'pourrait'],
          ['nous', 'pourrions'],
          ['vous', 'pourriez'],
          ['ils / elles', 'pourraient'],
        ],
        {
          given: [1, 4],
          explain: b('Notice the double r in the stem of pouvoir (pourr-) at the conditional.', 'Retenez le double « r » du radical (pourrait, pourrions, pourraient) pour nuancer vos propositions.'),
        },
      ),
      pairs(
        P.match,
        [
          ['en horaires décalés', b('on shift / non-standard hours', 'en travaillant tôt ou tard hors horaires classiques')],
          ['feuilleter la presse', b('to browse newspapers', 'lire rapidement les journaux disponibles')],
          ['en colocation', b('in a shared flat', 'en partageant un appartement avec d’autres')],
          ['rompre l’isolement', b('to break isolation', 'sortir de la solitude quotidienne')],
        ],
      ),
      mc(
        P.choose,
        [
          b('It repeats the exact same point as Argument 1 (calm reading space) using different words.', 'Elle répète exactement la même idée que l’argument 1 (un endroit calme) avec d’autres mots.'),
          b('It is too formal because it uses "en outre" and "notamment".', 'Elle est trop formelle parce qu’elle emploie « en outre » et « notamment ».'),
          b('It contains a subjunctive verb after "bien que".', 'Elle contient un verbe au subjonctif après « bien que ».'),
          b('It mentions a specific neighbourhood example.', 'Elle mentionne un exemple précis de quartier.'),
        ],
        {
          fr: 'Arg 1 : « La bibliothèque offre le silence pour travailler. » Arg 2 : « En outre, c’est un endroit très tranquille sans bruit pour lire. » Quel est le défaut de Arg 2 ?',
          explain: b('Silence and "tranquille sans bruit" are the exact same idea: examiners count them as only one argument!', 'Silence et « sans bruit » forment la même idée : le correcteur n’y verra qu’un seul argument.'),
        },
      ),
    ],
    [
      b('Follow the 4-block word budget so intro, 3 pillars, concession, and closing stay balanced.', 'Suivez le plan en 4 blocs pour équilibrer introduction, 3 arguments, concession et clôture.'),
      b('Expand thin points by naming one realistic place (a studio, a neighbourhood branch) and one group of people.', 'Étoffez chaque idée en nommant un lieu réel et un public concret (familles, étudiants, aînés).'),
      b('Check that Argument 1, 2, and 3 never repeat the same core reason under a new connector.', 'Vérifiez que les trois arguments explorent bien trois réalités différentes sans redite.'),
    ],
    [
      ['en horaires décalés', b('working shift hours', 'en travaillant le soir, tôt ou le week-end')],
      ['la colocation', b('shared housing', 'partage d’un logement entre plusieurs locataires')],
      ['rompre l’isolement', b('to ease loneliness', 'aider les personnes seules à voir du monde')],
      ['sereinement', b('calmly / peacefully', 'dans le calme et sans stress')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-01-l3-concession-closing-practice', 'tef26-eeb-01-l3-concession-et-cloture'],
    b('Fair concessions & constructive closings', 'Concession loyale et clôture constructive'),
    b('Acknowledge the budget objection cleanly, counter with a targeted compromise, and close formally.', 'Reconnaître l’objection budgétaire, répondre par un compromis réaliste et conclure avec élégance.'),
    [
      b('Write a B1+ concession-rebuttal pair using Certes… toutefois or Il est vrai que… cependant', 'Construire une concession suivie d’une réfutation avec Certes… toutefois ou Il est vrai que… cependant'),
      b('Offer a realistic municipal compromise instead of demanding everything or nothing', 'Proposer un compromis municipal crédible plutôt qu’une position extrême'),
      b('Avoid informal sign-offs and copy-paste errors in the closing salutation', 'Éviter les formules familières et fautes d’orthographe dans la politesse finale'),
    ],
    13,
    [
      card(
        b('Why a simple concession lifts B1 into B2 range', 'Pourquoi une concession simple fait grimper la note'),
        b(
          'Even at B1, examiners love seeing that you read the opposing argument fairly. Keep it crystal clear:\n• **Acknowledge**: *Certes, rémunérer les équipes le dimanche coûte cher à la commune.*\n• **Counter**: *Toutefois, ouvrir seulement deux bibliothèques centrales avec des volontaires limiterait largement la facture.*\n• **Propose**: *Plutôt que de tout fermer, il vaudrait mieux adapter les horaires de midi à 17 h.*',
          'Même au niveau B1, montrer que vous comprenez l’argument adverse valorise énormément votre copie :\n• **Reconnaître** : *Certes, payer des équipes le dimanche pèse sur le budget communal.*\n• **Répondre** : *Toutefois, ouvrir seulement deux grandes succursales avec du personnel volontaire limiterait nettement ce coût.*\n• **Proposer** : *Plutôt que de tout fermer, mieux vaut tester un horaire ciblé de 12 h à 17 h.*',
        ),
      ),
      doc(
        {
          look: 'letter',
          title: b('Extrait d’un brouillon B1 à corriger', 'Extrait d’un brouillon B1 à corriger'),
          text: 'Certes, votre article a 100 % raison de dire que les livres papier coûtent trop cher et que tout est gratuit sur Internet. Donc je trouve qu’il faut quand même ouvrir les bibliothèques parce que voilà, c’est mieux.\n\nMerci d’avance pour votre attention, amicalement, Paul.',
        },
        b('What are the TWO biggest weaknesses in this B1 draft closing?', 'Quelles sont les DEUX faiblesses majeures de cette fin de brouillon ?'),
        [
          b('It concedes too much ("100 % raison", "tout est gratuit sur Internet"), gives no concrete compromise, and ends informally ("amicalement").', 'Il concède beaucoup trop (« 100 % raison »), n’offre aucun compromis concret et finit de façon familière (« amicalement »).'),
          b('It uses "Certes" at the beginning of a sentence, which is forbidden in French.', 'Il place « Certes » en début de phrase, ce qui est interdit en français.'),
          b('It exceeds 250 words and mentions the city budget.', 'Il dépasse 250 mots et parle du budget de la ville.'),
          b('It includes a formal salutation addressed to Madame, Monsieur.', 'Il emploie une formule adressée à Madame, Monsieur.'),
        ],
        {
          explain: b('A concession must acknowledge a specific constraint (staff pay), never destroy your own thesis ("100% right that everything is free online"), and must close formally.', 'La concession doit rester mesurée sans détruire votre thèse, et la lettre doit se clore sur une formule formelle.'),
        },
      ),
      mc(
        P.best,
        [
          'Il est vrai que l’ouverture dominicale demande un budget supplémentaire ; cependant, ouvrir deux sites centraux permettrait de maîtriser cette dépense.',
          'Vous avez entièrement raison sur le coût, donc finalement fermer toutes les bibliothèques est sans doute inévitable.',
          'Même si votre article dit des choses fausses, les bibliothèques resteront ouvertes parce que les citoyens décident.',
          'Par ailleurs, personne ne regarde le coût quand il s’agit des livres.',
        ],
        {
          fr: 'Quelle réfutation reconnaît le coût sans affaiblir votre position ?',
          explain: b('Acknowledges the real extra cost, then proposes opening only two central branches to control spending.', 'Elle reconnaît la hausse de dépense puis répond concrètement par l’ouverture de deux sites centraux.'),
        },
      ),
      dlg(
        b('Editorial debate: Testing your compromise on a sceptic', 'Débat de rédaction : défendre son compromis face à un sceptique'),
        b('You are defending your reader-letter position to a municipal councillor worried about Sunday staffing costs.', 'Vous défendez la position de votre lettre face à un conseiller municipal inquiet du coût dominical.'),
        [['Conseiller municipal', 'm'], ['Vous (lectrice)', 'f']],
        [
          [0, 'Soyons réalistes : si nous gardons les douze bibliothèques de la ville ouvertes tout le dimanche, les heures supplémentaires vont exploser notre budget.', 'Let’s be realistic: if we keep all twelve city libraries open all Sunday, overtime will blow up our budget.'],
          [1, {
            options: [
              'Je comprends cette contrainte budgétaire. Justement, au lieu d’ouvrir les douze annexes, la ville pourrait concentrer le service sur deux grandes bibliothèques de midi à dix-sept heures.',
              'L’argent ne compte jamais dans une mairie, vous devez juste augmenter les impôts tout de suite.',
              'Alors fermez-les toutes, finalement les gens liront sur leur téléphone.',
            ],
            explain: b('Acknowledge the cost constraint and counter with a realistic scaled compromise (2 central branches, 12:00-17:00).', 'Validez la contrainte budgétaire et proposez un compromis réaliste (deux sites, 12 h - 17 h).'),
          }],
          [0, 'Et qui travaillera le dimanche si les bibliothécaires souhaitent rester en famille ?', 'And who will work Sundays if librarians want to stay with their families?'],
          [1, {
            options: [
              'Il serait judicieux de s’appuyer sur des équipes volontaires et des étudiants formés, rémunérés avec une majoration claire, sans rien imposer au personnel habituel.',
              'Les bibliothécaires n’ont pas le choix, c’est leur métier de travailler sept jours sur sept.',
              'On n’a besoin d’aucun salarié : laissez simplement les portes ouvertes sans surveillance.',
            ],
            explain: b('Voluntary shifts + trained students with clear pay solve the staffing objection calmly.', 'Le volontariat et des emplois étudiants encadrés répondent calmement à la question du personnel.'),
          }],
        ],
      ),
      gap(
        P.completeText,
        '___, ouvrir un bâtiment public le dimanche entraîne des frais de chauffage et de personnel. ___, limiter ce service à deux succursales centrales permettrait de ___ cette dépense tout en aidant les habitants.',
        [['Certes'], ['Toutefois'], ['réduire']],
        {
          choices: [
            ['Certes', 'Jamais', 'Donc'],
            ['Toutefois', 'Aussi', 'Puisque'],
            ['réduire', 'doubler', 'ignorer'],
          ],
          explain: b('Certes... Toutefois... frames a balanced concession-rebuttal; réduire cette dépense = reduce that expense.', 'Certes... Toutefois... articule concession et réfutation, suivis de « réduire cette dépense ».'),
        },
      ),
      ord(
        P.order,
        'Plutôt que de supprimer ce service, adaptons simplement les horaires.',
        {
          tr: b('Rather than cancelling this service, let us simply adjust the hours.', 'Plutôt que de supprimer ce service, adaptons simplement les horaires.'),
          extra: ['jamais'],
          explain: b('Plutôt que de + infinitif, + imperative/recommendation (adaptons simplement les horaires).', '« Plutôt que de + infinitif » introduit élégamment votre proposition alternative.'),
        },
      ),
      sort(
        b('Sort each closing phrase into Accepted Formal TEF Close or Too Casual / Wrong Format.', 'Classez chaque clôture : formule formelle acceptée ou trop familière / erronée.'),
        [b('Formal TEF close', 'Clôture formelle TEF'), b('Too casual / wrong format', 'Trop familier / erroné')],
        [
          ['Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', 0],
          ['Je vous prie d’agréer, Madame, Monsieur, mes salutations respectueuses.', 0],
          ['Merci beaucoup et bonne journée à toute la rédaction !', 1],
          ['Cordialement, en espérant une réponse rapide par téléphone.', 1],
          ['Bien à vous, un lecteur très fâché.', 1],
        ],
      ),
      conj(
        'proposer',
        b('Present & conditional forms used in conclusions', 'Présent et conditionnel pour conclure'),
        [
          ['je', 'propose'],
          ['nous', 'proposons'],
          ['on', 'pourrait proposer'],
          ['la ville', 'propose'],
          ['les élus', 'proposent'],
        ],
        {
          given: [2, 3],
          explain: b('Simple -er verb proposer stays rock-solid in conclusions (je propose, les élus proposent).', 'Le verbe proposer reste régulier et efficace pour introduire une solution en fin de lettre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['maîtriser la dépense', b('to keep spending under control', 'éviter que le budget ne dépasse')],
          ['du personnel volontaire', b('volunteer / opt-in staff', 'employés qui choisissent librement ce créneau')],
          ['une succursale centrale', b('a central branch', 'bâtiment principal bien desservi')],
          ['un compromis réaliste', b('a realistic compromise', 'solution équilibrée applicable')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.',
          'Veillez agréer, Madame, Monsieur, l’expression de mes salutations distingués.',
          'Veuillez agréez, Madame, Monsieur, l’expression de ma salutation distinguée.',
          'Veuillez agréer, Madame et Monsieur, mes sentiments amicaux.',
        ],
        {
          fr: 'Quelle formule finale ne comporte aucune faute d’orthographe ?',
          explain: b('Veuillez (not veillez), agréer (infinitive), salutations distinguées (feminine plural -ées).', 'Orthographe exacte : Veuillez (et non veillez), agréer (infinitif) et salutations distinguées (-ées).'),
        },
      ),
    ],
    [
      b('Use Certes... toutefois... or Il est vrai que... cependant... to concede one specific point without sinking your thesis.', 'Utilisez Certes... toutefois... pour concéder un point précis sans ruiner votre propre thèse.'),
      b('Answer cost objections with a practical compromise (two central branches, voluntary shifts, shorter Sunday hours).', 'Répondez aux objections budgétaires par un compromis concret (horaires ciblés, volontariat).'),
      b('Memorise one zero-error closing line: Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', 'Mémorisez sans faute : Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.'),
    ],
    [
      ['certes', b('admittedly / certainly', 'reconnaît un fait avant de nuancer')],
      ['toutefois', b('however / nevertheless', 'introduit la réfutation ou la nuance')],
      ['une annexe', b('a local branch', 'petite bibliothèque de quartier')],
      ['maîtriser un coût', b('to keep a cost in check', 'contrôler une dépense')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-01-l4-guided-draft-libraries', 'tef26-eeb-01-l4-atelier-bibliotheques'],
    b('Guided workshop: Sunday library letter', 'Atelier guidé : lettre sur les bibliothèques'),
    b('Assemble, proofread, and write your complete 205-260 word reader letter on Sunday library hours.', 'Assembler, corriger et rédiger votre lettre complète de 205 à 260 mots sur l’ouverture dominicale.'),
    [
      b('Diagnose and rescue an under-length 175-word draft without adding empty clichés', 'Corriger un brouillon trop court (175 mots) sans recourir à des clichés vides'),
      b('Assemble Argument 2, Argument 3, concession, and conclusion cleanly', 'Enchaîner avec fluidité arguments 2 et 3, concession et solution finale'),
      b('Write a full 205-260 word Section B reader letter and check it against the rubric', 'Rédiger une lettre complète de 205 à 260 mots et la vérifier grâce à la grille TEF'),
    ],
    13,
    [
      tip(
        b('Your 4-minute proofreading audit before submitting', 'Votre relecture en 4 minutes avant de valider'),
        b(
          'Reserve the final **4 minutes** of your 40-minute Section B slot to check four items:\n1. **Word count**: at least **215 words** (safely above 200).\n2. **Agreements**: plural *-s* on nouns/adjectives (*des horaires adaptés*, *les personnes âgées*).\n3. **Verbs**: check infinitive vs past participle (*fermer* vs *fermé*) and conditional endings.\n4. **Accents & punctuation**: *à, où, déjà, coût, plutôt*, and formal closing commas.',
          'Gardez toujours **4 minutes** à la fin pour vérifier quatre points :\n1. **Nombre de mots** : au moins **215 mots**.\n2. **Accords** : pluriels (*des horaires adaptés*, *les personnes âgées*).\n3. **Verbes** : infinitif ou participe passé (*pour réviser*, *être fermé*) et terminaisons du conditionnel.\n4. **Accents et virgules** : *à, où, déjà, coût, plutôt* et virgules autour de *Madame, Monsieur,*.',
        ),
      ),
      doc(
        PROMPT_BIBLIO,
        b('Before drafting, verify all four mandatory checklist points for PROMPT_BIBLIO.', 'Avant d’écrire, vérifiez les quatre exigences obligatoires du sujet.'),
        [
          b('Newspaper reader letter format, clear opinion on Sunday library closures, 3 distinct concrete arguments + 1 concession/rebuttal, 200+ words.', 'Format lettre au journal, position nette sur la fermeture dominicale, 3 arguments concrets distincts + 1 concession-réfutation, 200+ mots.'),
          b('A balanced summary of the journalist’s text in 120 words with no personal stance.', 'Un résumé neutre de l’article en 120 mots sans avis personnel.'),
          b('An informal email to a friend asking when the library opens on Tuesday.', 'Un courriel amical demandant à quelle heure ouvre la bibliothèque le mardi.'),
          b('A press story in the past tense describing a theft at the city library.', 'Un fait divers au passé racontant un vol à la bibliothèque municipale.'),
        ],
        {
          explain: b('Section B always demands a formal reader letter taking a supported stand in 200+ words.', 'La section B demande toujours une lettre formelle au journal défendant une thèse en 200+ mots.'),
        },
      ),
      mc(
        P.best,
        [
          'Add one concrete neighbourhood example per argument (e.g., noisy student flats or senior reading groups) plus a short concession-rebuttal.',
          'Insert a fake sender street address, city, postal code, and date at the top of the letter.',
          'Copy the three sentences of the newspaper prompt into your first paragraph.',
          'Repeat your first sentence at the end of every paragraph to add 35 words.',
        ],
        {
          fr: 'Votre brouillon ne fait que 175 mots. Comment gagner 45 mots de qualité ?',
          explain: b('Concrete real-life details and a fair concession raise both word count and your argumentation score.', 'Des exemples vécus précis et une concession ajoutent à la fois des mots utiles et des points de contenu.'),
        },
      ),
      sort(
        b('Place each sentence into its correct paragraph slot in the letter.', 'Rangez chaque phrase dans le bon paragraphe de la lettre.'),
        [b('Opening / Stance', 'Ouverture / Thèse'), b('Body (3 Arguments)', 'Corps (3 arguments)'), b('Concession & Closing', 'Concession et conclusion')],
        [
          ['Pourtant, renoncer à cette ouverture dominicale serait une erreur sociale et éducative majeure.', 0],
          ['De nombreux étudiants vivant dans de petits logements bruyants y trouvent un calme indispensable.', 1],
          ['Le dimanche après-midi, les personnes âgées y lisent la presse au lieu de rester isolées.', 1],
          ['Certes, rémunérer le personnel le dimanche représente une dépense réelle pour la municipalité.', 2],
          ['Plutôt que de supprimer ce service, il serait préférable de cibler deux succursales centrales.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Enfin, la bibliothèque constitue un ___ civique gratuit face à l’isolement. Le dimanche après-midi, les personnes âgées y ___ la presse locale et échangent quelques mots avec les bibliothécaires au lieu de ___ seules chez elles.',
        [['refuge'], ['lisent'], ['rester']],
        {
          choices: [
            ['refuge', 'danger', 'magasin'],
            ['lisent', 'écrivent', 'ferment'],
            ['rester', 'partir', 'acheter'],
          ],
          explain: b('un refuge civique = a civic haven; elles lisent = present plural of lire; au lieu de + infinitive rester.', 'Un refuge civique ; les personnes âgées lisent ; au lieu de + infinitif rester.'),
        },
      ),
      ord(
        P.order,
        'Plutôt que de fermer toutes les bibliothèques, adaptons les horaires.',
        {
          tr: b('Rather than closing all the libraries, let us adjust the hours.', 'Plutôt que de fermer toutes les bibliothèques, adaptons les horaires.'),
          extra: ['toujours'],
          explain: b('Plutôt que de fermer toutes les bibliothèques, + adaptons les horaires.', 'Phrase charnière claire pour ouvrir la conclusion.'),
        },
      ),
      conj(
        'soutenir',
        b('Present tense (expressing strong civic support)', 'Présent (exprimer un soutien net)'),
        [
          ['je', 'soutiens'],
          ['tu', 'soutiens'],
          ['il / elle', 'soutient'],
          ['nous', 'soutenons'],
          ['vous', 'soutenez'],
          ['ils / elles', 'soutiennent'],
        ],
        {
          given: [1, 4],
          explain: b('Soutenir follows tenir: je soutiens, nous soutenons, ils soutiennent (double n before mute e).', 'Soutenir suit tenir : je soutiens, il soutient, ils soutiennent (avec deux « n »).'),
        },
      ),
      mc(
        P.choose,
        [
          b('...le seul endroit où ils peuvent réviser sereinement avant leurs examens.', '...le seul endroit où ils peuvent réviser sereinement avant leurs examens.'),
          b('...le seul endroit ou ils peuvent révisé sereinement avant leurs examens.', '...le seul endroit ou ils peuvent révisé sereinement avant leurs examens.'),
          b('...le seul endroit où ils peux réviser sereinement avant leur examens.', '...le seul endroit où ils peux réviser sereinement avant leur examens.'),
          b('...le seul endroit ou ils peuvent réviser sereinement avant leurs examen.', '...le seul endroit ou ils peuvent réviser sereinement avant leurs examen.'),
        ],
        {
          fr: 'Repérez la phrase qui ne contient aucune erreur de grammaire ou d’accent.',
          explain: b('où (place, with accent), peuvent (plural verb), réviser (infinitive after peuvent), leurs examens (plural).', '« où » avec accent (lieu), « peuvent » au pluriel, infinitif « réviser » et « leurs examens » au pluriel.'),
        },
      ),
      pairs(
        P.match,
        [
          ['les foyers modestes', b('low-income households', 'familles disposant d’un petit budget')],
          ['une équipe volontaire', b('a volunteer team of staff', 'salariés qui acceptent ce créneau')],
          ['une erreur éducative', b('an educational mistake', 'mauvaise décision pour l’apprentissage')],
          ['un créneau adapté', b('an adjusted time slot', 'horaire ciblé selon les besoins')],
        ],
      ),
      write(
        b('Write your Section B reader letter (205-260 words)', 'Rédigez votre lettre au journal (205-260 mots)'),
        b('Write a complete formal reader letter responding to PROMPT_BIBLIO (should municipal libraries drop Sunday opening?). Include: Madame, Monsieur, + hook & stance, three distinct arguments with concrete everyday examples (families, students, seniors), one fair concession + rebuttal, a practical scheduling compromise, and formal closing.', 'Rédigez une lettre formelle complète en réponse au sujet sur les bibliothèques le dimanche : Madame, Monsieur, + rappel du sujet et prise de position, trois arguments distincts illustrés d’exemples concrets (familles, étudiants, aînés), une concession suivie d’une réfutation, un compromis réaliste et la formule de politesse.'),
        205,
        260,
        [
          b('No fake postal header or prompt copy-paste; opens with Madame, Monsieur, and clear stance', 'Aucun faux en-tête postal ni copier-coller ; ouverture nette avec Madame, Monsieur,'),
          b('Three distinct concrete arguments (each with a specific place or group)', 'Trois arguments distincts appuyés d’un exemple précis'),
          b('One fair cost concession + rebuttal + realistic solution (205-260 words)', 'Une concession budgétaire loyale, réfutation, solution et 205-260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent article proposant de fermer les bibliothèques municipales le dimanche soulève la question légitime des budgets publics. Pourtant, renoncer à cette ouverture dominicale serait une erreur sociale et éducative majeure.\n\nTout d’abord, le dimanche reste le seul moment où de nombreuses familles et les salariés en horaires décalés peuvent lire ensemble. Dans mon quartier à Limoilou, par exemple, parents et enfants profitent des ateliers de lecture dominicaux, faute de temps en semaine entre l’école et les trajets.\n\nEnsuite, ces lieux offrent bien plus que des écrans personnels. De nombreux étudiants vivant dans de petits logements bruyants y trouvent le calme indispensable, des postes informatiques fiables et des manuels coûteux qu’ils ne peuvent pas acheter eux-mêmes.\n\nEnfin, la bibliothèque constitue un refuge civique gratuit face à l’isolement. Le dimanche après-midi, les personnes âgées y lisent la presse locale et échangent quelques mots avec les bibliothécaires au lieu de rester seules chez elles.\n\nCertes, rémunérer le personnel le dimanche représente une dépense réelle pour la municipalité. Toutefois, ce coût reste modeste si l’on ouvre uniquement les deux succursales centrales avec des équipes volontaires et mieux rémunérées.\n\nPlutôt que de supprimer ce service essentiel, il serait donc préférable de cibler quelques bibliothèques de quartier grâce à des horaires adaptés de midi à dix-sept heures.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nCamille Gagnon',
        {
          phrases: ['Votre récent article proposant de…', 'Tout d’abord, le dimanche reste…', 'Certes, rémunérer le personnel…', 'Plutôt que de supprimer ce service…'],
          modelNote: b('Notice zero filler: 225 whitespace words (231 apostrophe-split), 3 distinct human examples, bounded cost concession, and practical compromise.', 'Zéro remplissage : 225 mots (231 avec apostrophes), trois scènes concrètes distinctes, concession réaliste et compromis précis.'),
        },
      ),
    ],
    [
      b('Reserve 4 minutes at the end to verify word count (>215), plural agreements, verb endings, and accents.', 'Gardez 4 minutes pour vérifier le volume (>215 mots), les accords, les verbes et les accents.'),
      b('Expand thin paragraphs using specific people and neighbourhoods rather than vague generalities.', 'Enrichissez chaque paragraphe par des exemples situés (quartiers, étudiants, familles) plutôt que par du flou.'),
      b('Pair every cost objection with one concrete mitigation proposal.', 'Répondez toujours à l’argument du coût par une piste d’organisation concrète.'),
    ],
    [
      ['un refuge civique', b('a civic haven', 'lieu public accueillant et gratuit')],
      ['des horaires adaptés', b('adjusted opening hours', 'plages horaires ciblées selon l’usage')],
      ['un atelier de lecture', b('a reading workshop', 'activité encadrée autour des livres')],
      ['faute de temps', b('for lack of time', 'parce qu’on manque de temps')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-01-l5-devoir-note-transports', 'tef26-eeb-01-l5-devoir-note-transports-fr'],
    b('Graded TEF Assignment: Free Youth Transit', 'Devoir noté type TEF : gratuité des transports'),
    b('Complete a timed Section B skills audit and write a full 205-260 word reader letter on free public transit for under-26s.', 'Réussir l’audit noté de section B et rédiger une lettre complète de 205 à 260 mots sur la gratuité des transports pour les jeunes.'),
    [
      b('Verify task requirements, zero-filler openings, and nuanced concession logic under exam rules', 'Valider consignes, ouvertures sans remplissage et concessions nuancées en conditions d’épreuve'),
      b('Check verb conjugation, agreement, and formal letter closings without careless slips', 'Maîtriser conjugaison, accords et formule finale sans faute d’inattention'),
      b('Deliver a complete 205-260 word reader letter on free youth transit within 40 minutes', 'Produire une lettre complète de 205 à 260 mots sur la gratuité des transports jeunes en 40 minutes'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Section B Zero-Filler Assessment', 'Devoir noté type TEF : épreuve complète de section B'),
        b(
          '**2026 TEF Exam Rules**: Plan **40 minutes** for Section B (out of 60 minutes total for Writing). Minimum length is **200 words** (stay safely between **205 and 260 words**). In this graded assignment, complete 8 rapid-fire editorial checks first, then draft your full reader letter on youth transit fares.',
          '**Règles d’épreuve TEF 2026** : comptez **40 minutes** pour la section B (sur 60 minutes au total). Le minimum est de **200 mots** (visez **205 à 260 mots**). Réussissez d’abord les 8 contrôles éditoriaux notés, puis rédigez votre lettre complète au journal.',
        ),
      ),
      doc(
        PROMPT_TRANSIT_JEUNES,
        b('Task check: what stance and structure does PROMPT_TRANSIT_JEUNES allow?', 'Vérification du sujet : quelle position et quelle structure le sujet attend-il ?'),
        [
          b('You may agree, disagree, or propose an income-targeted compromise, provided you write a formal 200+ word reader letter with 3 arguments and a concession.', 'Vous pouvez approuver, refuser ou proposer un compromis selon les revenus, dans une lettre formelle de 200+ mots avec 3 arguments et une concession.'),
          b('You must agree 100% with free transit for all under-26s or you lose marks.', 'Vous devez obligatoirement approuver la gratuité totale sans nuance sous peine de pénalité.'),
          b('You should write a 90-word news report in the past tense about a bus strike.', 'Vous devez rédiger un article de 90 mots au passé sur une grève des autobus.'),
          b('You must copy the full prompt text at the top and sign with a fake postal address.', 'Vous devez recopier tout l’énoncé en haut et ajouter une adresse postale fictive.'),
        ],
        {
          timer: 40,
          explain: b('In TEF Section B, any well-argued position (for, against, or nuanced compromise) earns top marks when backed by 3 distinct points and a rebuttal.', 'En section B, toute position cohérente (pour, contre ou nuancée) est valorisée si elle s’appuie sur trois arguments et une réfutation.'),
        },
      ),
      mc(
        P.best,
        [
          'Madame, Monsieur, Votre récent dossier proposant la gratuité totale des transports pour les moins de vingt-six ans part d’une intention louable, mais une mesure sans condition de revenu ne semble ni juste ni durable.',
          'Monsieur le journaliste, de nos jours la jeunesse a besoin d’aide partout et votre article parle des bus gratuits pour les jeunes de moins de 26 ans.',
          'Bonjour ! À mon avis, le métro gratuit c’est bien mais il y a du pour et du contre dans la vie moderne.',
          '15 rue Saint-Denis, Montréal. Objet : Les autobus gratuits. Les jeunes n’ont pas beaucoup d’argent en ce moment.',
        ],
        {
          timer: 40,
          fr: 'Quelle phrase d’ouverture lance le mieux votre lettre sur le tarif des transports ?',
          explain: b('Clean formal greeting, concise paraphrase, and clear nuanced stance with zero filler.', 'Appel formel, reformulation précise et prise de position nuancée sans aucun remplissage.'),
        },
      ),
      gap(
        P.completeText,
        'Premièrement, les ressources municipales ne sont pas illimitées. À Montréal comme à Lyon, le réseau d’autobus a d’abord besoin de lignes plus ___ en banlieue, et priver la régie de millions de ___ réduirait les investissements ___.',
        [['fréquentes'], ['recettes'], ['nécessaires']],
        {
          choices: [
            ['fréquentes', 'vides', 'fermées'],
            ['recettes', 'voitures', 'fenêtres'],
            ['nécessaires', 'inutiles', 'gratuites'],
          ],
          explain: b('lignes plus fréquentes = more frequent routes; recettes = ticket revenue; investissements nécessaires = needed investments.', 'Des lignes fréquentes, des recettes tarifaires et des investissements nécessaires.'),
        },
      ),
      gap(
        P.completeText,
        'Certes, un abonnement mensuel pèse lourd sur le budget d’un étudiant ou d’un ___. Cependant, des tarifs réduits déjà efficaces pourraient devenir gratuits uniquement ___ un plafond de revenu familial, ce qui aiderait ___ les plus fragiles.',
        [['apprenti'], ['sous'], ['vraiment']],
        {
          choices: [
            ['apprenti', 'autobus', 'immeuble'],
            ['sous', 'contre', 'entre'],
            ['vraiment', 'jamais', 'moins'],
          ],
          explain: b('un apprenti = an apprentice; sous un plafond de revenu = below an income threshold; aiderait vraiment = would genuinely help.', 'Un apprenti, sous un plafond de revenu, et « aiderait vraiment » pour cibler la réfutation.'),
        },
      ),
      ord(
        P.order,
        'Une gratuité universelle profiterait autant aux jeunes issus de ménages aisés.',
        {
          tr: b('Universal free fares would benefit youth from wealthy households just as much.', 'Une gratuité universelle profiterait autant aux jeunes issus de ménages aisés.'),
          extra: ['jamais'],
          explain: b('Une gratuité universelle + profiterait autant + aux jeunes issus de ménages aisés.', 'Argument social clé montrant le manque d’équité d’une gratuité sans critère de revenu.'),
        },
      ),
      conj(
        'permettre',
        b('Conditional present (explaining what a targeted pass would achieve)', 'Conditionnel présent (montrer l’effet d’une mesure ciblée)'),
        [
          ['je', 'permettrais'],
          ['il / elle', 'permettrait'],
          ['ce passe', 'permettrait'],
          ['nous', 'permettrions'],
          ['ils / elles', 'permettraient'],
        ],
        {
          given: [0, 3],
          explain: b('Permettre takes double t in the conditional stem: permettr- + -ais/-ait/-ions/-aient.', 'Retenez les deux « t » au conditionnel de permettre (permettrait, permettraient).'),
        },
      ),
      mc(
        P.choose,
        [
          b('Remove the fake address header, add a third concrete point (short bus trips replacing walking) and a formal closing.', 'Supprimer le faux en-tête postal, ajouter un troisième argument concret (trajets courts au lieu de la marche) et la formule finale.'),
          b('Leave the fake postal address because it adds twelve words toward the 200-word count.', 'Laisser la fausse adresse postale parce qu’elle ajoute douze mots au compteur.'),
          b('Delete the concession paragraph so the letter becomes strictly one-sided.', 'Supprimer la concession afin de rendre la lettre totalement unilatérale.'),
          b('Replace "Madame, Monsieur," with "Chers amis lecteurs," to sound warmer.', 'Remplacer « Madame, Monsieur, » par « Chers amis lecteurs, » pour paraître plus chaleureux.'),
        ],
        {
          timer: 40,
          fr: 'Avant de rendre votre lettre, quel ajustement garantit la note maximale ?',
          explain: b('Zero fake headers + 3 distinct concrete arguments + formal closing ensures clean rubric alignment.', 'Sans faux en-tête, avec trois arguments distincts et une clôture formelle, la copie coche toute la grille.'),
        },
      ),
      mc(
        P.spelling,
        [
          'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.',
          'Veuillez agréez, Madame, Monsieur, l’expression de mes salutations distingué.',
          'Veillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.',
          'Merci beaucoup à toute l’équipe du journal, bien cordialement.',
        ],
        {
          timer: 35,
          fr: 'Choisissez la formule de politesse finale sans aucune faute avant de rédiger votre lettre.',
          explain: b('Veuillez + agréer (infinitive) + salutations distinguées (feminine plural).', 'Veuillez (et non veillez), agréer à l’infinitif et salutations distinguées au féminin pluriel.'),
        },
      ),
      write(
        b('Graded TEF Assignment: Full 205-260 word reader letter', 'Devoir noté : lettre complète au journal (205-260 mots)'),
        b('Write your complete formal TEF Section B reader letter responding to PROMPT_TRANSIT_JEUNES (should buses and metro be free for everyone under 26 without income conditions?). Include: Madame, Monsieur, + concise hook & stance, 3 distinct concrete arguments, 1 fair concession + rebuttal, an actionable alternative, and formal closing.', 'Rédigez votre lettre formelle complète de section B en réponse au sujet sur la gratuité des transports pour les moins de 26 ans : Madame, Monsieur, + rappel du débat et position claire, trois arguments concrets distincts, une concession suivie d’une réfutation, une solution ciblée et la formule de politesse finale.'),
        205,
        260,
        [
          b('Zero fake postal headers or copied prompt lines; clear opening stance', 'Aucun faux en-tête ni copier-coller du sujet ; position nette dès l’ouverture'),
          b('Three distinct arguments (budget/network quality, social fairness, short-trip crowding)', 'Trois arguments distincts (financement du réseau, équité sociale, saturation des trajets courts)'),
          b('Fair concession + targeted alternative + formal close within 205-260 words', 'Concession loyale, proposition ciblée et politesse finale entre 205 et 260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent dossier proposant la gratuité totale des transports en commun pour tous les moins de vingt-six ans part d’une intention louable. Néanmoins, une gratuité sans aucune condition de revenu ne me semble ni juste ni durable financièrement.\n\nPremièrement, les ressources municipales ne sont pas illimitées. À Montréal comme à Lyon, le réseau d’autobus a d’abord besoin de lignes plus fréquentes en banlieue, et priver la régie de millions de recettes réduirait les investissements nécessaires.\n\nDeuxièmement, une mesure universelle profiterait autant aux jeunes issus de ménages aisés qu’à ceux qui travaillent déjà avec un salaire confortable, alors que les familles modestes de plus de vingt-six ans continueraient de payer plein tarif.\n\nTroisièmement, la gratuité absolue entraîne souvent une baisse du sentiment de valeur du service public, avec davantage de trajets très courts effectués en autobus plutôt qu’à pied ou à vélo aux heures de pointe.\n\nCertes, un abonnement mensuel pèse lourd sur le budget d’un étudiant ou d’un apprenti. Cependant, des tarifs réduits déjà efficaces pourraient devenir entièrement gratuits uniquement sous un plafond de revenu familial, ce qui aiderait vraiment les plus fragiles.\n\nEn conclusion, plutôt que de supprimer tous les billets selon l’âge, il conviendrait de créer un passe social ciblé tout en finançant la qualité du réseau.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nThomas Tremblay',
        {
          phrases: ['Votre récent dossier proposant…', 'Premièrement, les ressources municipales…', 'Certes, un abonnement mensuel…', 'En conclusion, plutôt que de…'],
          modelNote: b('227 whitespace words (239 apostrophe-split): direct opening, three complementary arguments, fair income-based rebuttal, and clean formal close.', '227 mots (239 avec apostrophes) : ouverture directe, trois arguments complémentaires, réfutation ciblée sur le revenu et clôture impeccable.'),
        },
      ),
    ],
    [
      b('Any reasoned stance (for, against, or targeted compromise) scores high when backed by three distinct angles.', 'Toute position (pour, contre ou compromis ciblé) réussit si trois angles distincts la soutiennent.'),
      b('Keep word count safely between 215 and 245 words with zero fake headers or copied prompt sentences.', 'Maintenez le volume entre 215 et 245 mots sans en-tête fictif ni phrase recopiée du sujet.'),
      b('Always follow a concession with an actionable alternative before signing off formally.', 'Faites toujours suivre la concession d’une solution réaliste avant la formule finale.'),
    ],
    [
      ['une intention louable', b('a praiseworthy intention', 'objectif positif au départ')],
      ['la régie de transports', b('transit authority', 'organisme qui gère bus et métro')],
      ['un ménage aisé', b('a high-income household', 'foyer disposant de revenus élevés')],
      ['un passe social ciblé', b('a targeted low-income transit pass', 'abonnement aidé selon les revenus')],
    ],
  ),
];

export default lessons;
