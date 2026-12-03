import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French press articles and high-band TEF Section B essays pack complex events into crisp noun phrases rather than heavy relative or "le fait que" clauses. Master regular and irregular nominalization suffixes (-tion, -ment, -age, -té, -ance), exact prepositional pairings (l’accès à, la lutte contre), verbless headlines, and clause-to-noun compression for faster CE reading and sharper B2 writing.',
    'La presse francophone et les copies B2/NCLC 7+ condensent des idées entières en groupes nominaux précis plutôt que d’empiler les subordonnées lourdes. Maîtrisez les suffixes réguliers et irréguliers (-tion, -ment, -age, -té, -ance), les prépositions justes (l’accès à, la lutte contre), les titres sans verbe et la réduction des propositions pour accélérer votre lecture CE et muscler votre section B.',
  ),
  outcomes: [
    b('Decode verbless TEF press headlines and lead paragraphs instantly at sight', 'Décoder immédiatement les titres journalistiques sans verbe et chapôs denses en CE'),
    b('Form regular and irregular B2 nouns from verbs and adjectives with reliable gender and prepositions', 'Former les noms B2 réguliers et irréguliers avec le bon genre et la bonne préposition'),
    b('Compress bulky "parce que / bien que / avant que" clauses into sleek prepositional noun phrases', 'Condenser les subordonnées lourdes en groupes nominaux prépositionnels précis'),
    b('Write a crisp 205-255 word TEF Section B reader letter powered by nominal subjects and dense press style', 'Rédiger une lettre au lecteur de 205 à 255 mots portée par des sujets nominaux soutenus'),
  ],
};

const DOC_L1_HEADLINES: Doc = {
  look: 'article',
  title: b('La Gazette urbaine - Titres de la semaine', 'La Gazette urbaine - Titres de la semaine'),
  text: '1. Réouverture partielle du pont Champlain dès lundi après réfection des voies.\n2. Ralentissement marqué des mises en chantier malgré la baisse des taux.\n3. Prolongation de l’aide à la rénovation énergétique jusqu’au 31 décembre.',
  source: b('La Gazette urbaine - Édition du matin', 'La Gazette urbaine - Édition du matin'),
};

const DOC_L3_PRESS: Doc = {
  look: 'article',
  title: b('Le Monde des Villes - Bilan du plan vélo', 'Le Monde des Villes - Bilan du plan vélo'),
  text: 'À la suite de l’extension des pistes protégées sur douze kilomètres, la fréquentation cyclable a progressé de quarante pour cent en un an. En dépit d’une réduction ponctuelle des places de stationnement sur les grands boulevards, l’apaisement de la circulation favorise la promenade familiale. La mairie prépare désormais la sécurisation des abords d’écoles en vue d’une généralisation du savoir-rouler.',
  source: b('Le Monde des Villes - Dossier Mobilité 2026', 'Le Monde des Villes - Dossier Mobilité 2026'),
};

const DOC_L5_PRESS: Doc = {
  look: 'article',
  title: b('Journal des Collectivités - Plan mobilité 2026', 'Journal des Collectivités - Plan mobilité 2026'),
  text: 'Face à l’engorgement croissant des axes périphériques, l’agglomération mise sur la création de trois pôles d’échanges multimodaux. Malgré le report de l’ouverture de la gare ouest, le renforcement des cadences ferroviaires et l’instauration d’un tarif unique visent la baisse durable du trafic individuel aux heures de pointe.',
  source: b('Journal des Collectivités - Cahier Transports', 'Journal des Collectivités - Cahier Transports'),
};

const C = 'tef26-gr-14';
const PRES_IND = b('présent de l’indicatif', 'présent de l’indicatif');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-14-l1-noun-suffixes-and-press-headlines', 'tef26-gr-14-l1-suffixes-et-titres-de-presse'],
    b('Noun suffixes & verbless TEF press headlines', 'Suffixes nominaux et titres de presse sans verbe'),
    b('Decode verb-free newspaper headlines in seconds and build accurate press nouns using core French suffixes and genders.', 'Décoder en quelques secondes les titres sans verbe et maîtriser les suffixes nominaux de presse et leur genre.'),
    [
      b('Expand verbless French press headlines back into full actions mentally', 'Déplier mentalement les titres sans verbe de la presse francophone'),
      b('Choose the right suffix and grammatical gender (-tion fém., -té fém., -ment masc., -age masc.)', 'Choisir le bon suffixe et son genre grammatical (-tion f., -té f., -ment m., -age m.)'),
      b('Upgrade basic "quand / parce que" clauses into crisp nominal headlines and topic sentences', 'Transformer des phrases verbales banales en amorces nominales percutantes'),
    ],
    12,
    [
      exam(
        b('2026 TEF Press Condensation Rubric: CE speed & EE authority', 'Barème TEF 2026 : vitesse en CE et autorité en EE'),
        b(
          'In TEF Compréhension Écrite (40 MCQs / 60 min), nearly every press headline and Section B lead paragraph compresses whole clauses into **noun phrases** (*Fermeture imminente*, *Hausse sensible*). Meanwhile, in EE Section B (200+ words), opening arguments with **nominal subjects** (*La généralisation du télétravail...*) immediately lifts style from B1 conversational prose to **NCLC 7+ / TEF IRN B2**.',
          'En CE du TEF (40 QCM / 60 min), presque tous les titres de presse et chapeaux d’articles condensent des phrases entières en **groupes nominaux** (*Fermeture imminente*, *Hausse sensible*). En EE section B (200+ mots), ouvrir un argument par un **sujet nominal précis** (*La généralisation du télétravail...*) hisse aussitôt le texte du niveau B1 au niveau **NCLC 7+ / TEF IRN B2**.',
        ),
      ),
      card(
        b('Core nominalization suffixes & reliable genders', 'Principaux suffixes nominaux et genre fiable'),
        b(
          'Knowing the suffix gives you both the **noun** and its **gender** in TEF Lexique & Structure gap-fills:',
          'Identifier le suffixe donne à la fois le **nom exact** et son **genre** dans les QCM de Lexique et Structure :',
        ),
        {
          table: {
            head: [b('Suffix & Gender', 'Suffixe et genre'), b('Source word', 'Mot d’origine'), b('TEF Press Noun', 'Nom de presse TEF')],
            rows: [
              ['-tion / -sion (fém.)', 'réduire / supprimer', 'la réduction / la suppression'],
              ['-ment (masc.)', 'financer / ralentir', 'le financement / le ralentissement'],
              ['-age (masc., rares exc.)', 'recycler / trier', 'le recyclage / le tri (ou triage)'],
              ['-té / -ité (fém.)', 'fiable / gratuit', 'la fiabilité / la gratuité'],
              ['-ance / -ence (fém.)', 'croître / transparent', 'la croissance / la transparence'],
            ],
          },
          ex: [
            ['On ferme trois guichets -> La fermeture de trois guichets.', 'Three counters are closing -> The closure of three counters.'],
            ['Les transports deviennent plus fiables -> La fiabilité accrue des transports.', 'Transit becomes more reliable -> The increased reliability of transit.'],
          ],
        },
      ),
      tip(
        b('How to read verbless press headlines in 2 seconds', 'Lire un titre sans verbe en deux secondes'),
        b(
          'French newspapers drop conjugated verbs in headlines and chain **Noun + Adjective + de + Noun**: *« Suspension temporaire du service de nuit »* means *« On suspend temporairement le service de nuit »*. Spot the **head noun** first (*Suspension*, *Hausse*, *Baisse*, *Ouverture*) to grasp the core event before reading the details.',
          'La presse francophone supprime le verbe conjugué dans les titres pour enchaîner **Nom + Adjectif + de + Nom** : *« Suspension temporaire du service de nuit »* signifie *« On suspend temporairement... »*. Repérez d’abord le **nom noyau** (*Suspension*, *Hausse*, *Baisse*, *Ouverture*) pour saisir l’information principale.',
        ),
      ),
      flash(
        b('Essential TEF press nouns', 'Noms indispensables de la presse TEF'),
        [
          ['la mise en œuvre', b('implementation / putting into effect', 'application concrète d’une décision')],
          ['le ralentissement', b('slowdown / deceleration', 'baisse de rythme ou de vitesse')],
          ['la suppression', b('elimination / abolition / cancellation', 'disparition décidée d’un service ou poste')],
          ['l’essor (m.)', b('boom / rapid rise / expansion', 'développement rapide et dynamique')],
          ['la fiabilité', b('reliability', 'qualité de ce qui fonctionne sans panne')],
          ['le maintien', b('keeping / preservation / continuation', 'fait de garder quelque chose en place')],
        ],
      ),
      doc(
        DOC_L1_HEADLINES,
        b('What does headline #2 ("Ralentissement marqué des mises en chantier...") report?', 'Qu’annonce le titre n° 2 (« Ralentissement marqué des mises en chantier... ») ?'),
        [
          b('New construction starts have slowed down noticeably even though interest rates fell.', 'Le lancement de nouveaux chantiers diminue nettement malgré la baisse des taux.'),
          b('Interest rates jumped sharply while construction accelerated.', 'Les taux d’intérêt ont fortement augmenté pendant que les chantiers accéléraient.'),
          b('Construction workers went on strike until December 31.', 'Les ouvriers du bâtiment sont en grève jusqu’au 31 décembre.'),
          b('New housing starts doubled thanks to lower interest rates.', 'Les mises en chantier ont doublé grâce à la baisse des taux.'),
        ],
        {
          explain: b('"Ralentissement marqué" = noticeable slowdown; "malgré la baisse des taux" = despite the drop in interest rates.', '« Ralentissement marqué » signifie forte baisse de rythme ; « malgré la baisse des taux » indique que les taux ont baissé.'),
        },
      ),
      mc(
        P.form,
        ['la fiabilité', 'le fiable', 'le fiablement', 'la fiabilisation'],
        {
          fr: '« Les usagers attendent que le réseau soit fiable. » -> « Les usagers attendent ___ du réseau. »',
          explain: b('Adjective "fiable" nominalizes to feminine noun "la fiabilité".', 'L’adjectif « fiable » donne le nom féminin « la fiabilité ».'),
        },
      ),
      mc(
        P.form,
        ['La fermeture', 'La fermeté', 'Le fermement', 'L’enfermement'],
        {
          fr: '« On a fermé trois bureaux de poste en zone rurale. » -> « ___ de trois bureaux de poste suscite l’inquiétude. »',
          explain: b('Closing a building/service is "la fermeture" (whereas "la fermeté" means resolve/firmness).', 'Fermer un établissement donne « la fermeture » (alors que « la fermeté » désigne la rigueur morale).'),
        },
      ),
      sort(
        b('Sort each nominalized press word by its grammatical gender.', 'Classez chaque nom de presse selon son genre grammatical.'),
        [b('Feminine (la / une)', 'Féminin (la / une)'), b('Masculine (le / un)', 'Masculin (le / un)')],
        [
          ['réduction (-tion)', 0],
          ['gratuité (-té)', 0],
          ['transparence (-ence)', 0],
          ['financement (-ment)', 1],
          ['recyclage (-age)', 1],
          ['allongement (-ment)', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ de cette nouvelle charte marque une avancée concrète. Toutefois, ___ des bornes électriques reste inégal selon les cantons, d’où ___ récente des demandes d’aides publiques.',
        [['L’adoption'], ['le déploiement'], ['la hausse']],
        {
          choices: [
            ['L’adoption', 'L’adoptement', 'L’adopter'],
            ['le déploiement', 'la déploie', 'le déployage'],
            ['la hausse', 'le hausser', 'la hautement'],
          ],
          explain: b('adopter -> l’adoption (f.); déployer -> le déploiement (m.); hausser -> la hausse (f.).', 'adopter -> l’adoption ; déployer -> le déploiement ; hausser -> la hausse.'),
        },
      ),
      ord(
        P.order,
        'La hausse rapide des loyers fragilise les jeunes ménages.',
        {
          tr: b('The rapid rise in rents weakens young households.', 'La hausse rapide des loyers fragilise les jeunes ménages.'),
          extra: ['hausser', 'fragile'],
          explain: b('Nominal subject "La hausse rapide des loyers" drives the verb "fragilise".', 'Le sujet nominal « La hausse rapide des loyers » commande directement le verbe « fragilise ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['Parce qu’on ferme l’atelier', 'En raison de la fermeture de l’atelier'],
          ['Quand le trafic augmente', 'Lors de l’augmentation du trafic'],
          ['Pour que les coûts baissent', 'En vue d’une baisse des coûts'],
          ['Si l’on interdit l’accès', 'En cas d’interdiction d’accès'],
        ],
        true,
      ),
    ],
    [
      b('In verbless press headlines, isolate the head noun first (Hausse, Réouverture, Suppression) to read faster.', 'Dans les titres sans verbe, repérez d’abord le nom noyau (Hausse, Réouverture, Suppression) pour comprendre vite.'),
      b('Use suffix gender rules: -tion / -té / -ence are feminine; -ment / -age are almost always masculine.', 'Retenez le genre des suffixes : -tion / -té / -ence sont féminins ; -ment / -age sont masculins.'),
      b('Distinguish "la fermeture" (closing a site) from "la fermeté" (firmness of resolve).', 'Distinguez « la fermeture » (clôture d’un lieu) de « la fermeté » (rigueur d’attitude).'),
    ],
    [
      ['la réfection', b('repair / resurfacing / overhaul', 'remise en état d’une infrastructure')],
      ['les mises en chantier', b('housing / construction starts', 'démarrage de nouveaux travaux immobiliers')],
      ['la prolongation', b('extension (of time or deadline)', 'allongement de la durée d’une mesure')],
      ['l’engorgement', b('congestion / gridlock', 'saturation d’un réseau ou d’un service')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-14-l2-verb-and-adjective-nominalization', 'tef26-gr-14-l2-nominaliser-verbes-et-adjectifs'],
    b('Irregular nominalizations & B2 paronym traps', 'Nominalisations irrégulières et pièges de paronymes B2'),
    b('Master high-frequency irregular nouns from verbs and adjectives (croître, maintenir, disparaître, lent, complexe) without falling for traps.', 'Maîtriser les noms irréguliers tirés de verbes et d’adjectifs (croître, maintenir, disparaître, lent, complexe) sans tomber dans les pièges.'),
    [
      b('Produce irregular B2 nouns accurately from key TEF verbs and adjectives', 'Produire avec exactitude les noms irréguliers fréquents au TEF'),
      b('Separate close lexical paronyms inside nominalizations (fermeture/fermeté, règlement/régulation)', 'Séparer les faux amis et paronymes proches (fermeture/fermeté, règlement/régulation)'),
      b('Decode dense radio summaries built around irregular B2 nouns', 'Comprendre à l’écoute des synthèses radio riches en noms abstraits B2'),
    ],
    12,
    [
      card(
        b('Irregular B2 verb & adjective nominalizations', 'Nominalisations irrégulières clés au TEF B2'),
        b(
          'Many top TEF nouns do not add *-tion* or *-ment* mechanically; learn these irregular families by heart:',
          'Beaucoup de noms indispensables en CE et en section B ne se forment pas par simple ajout de *-tion* ou *-ment* :',
        ),
        {
          table: {
            head: [b('Verb / Adjective', 'Verbe / Adjectif'), b('TEF B2 Noun', 'Nom B2 exact'), b('In a B2 sentence', 'En phrase B2')],
            rows: [
              ['croître / disparaître', 'la croissance / la disparition', 'La disparition des petits commerces inquiète.'],
              ['maintenir / soutenir', 'le maintien / le soutien', 'Le maintien de cette ligne est vital.'],
              ['résoudre / échouer', 'la résolution / l’échec (m.)', 'L’échec du plan appelle un audit.'],
              ['exiger / manquer', 'l’exigence / la pénurie (le manque)', 'Face à la pénurie d’eau, chacun agit.'],
              ['lent / complexe', 'la lenteur / la complexité', 'On déplore la lenteur des procédures.'],
              ['cohérent / efficace', 'la cohérence / l’efficacité', 'L’efficacité du tri dépend de tous.'],
            ],
          },
          ex: [
            ['Le maintien des trains régionaux garantit le dynamisme des campagnes.', 'Keeping regional trains guarantees the vitality of rural areas.'],
            ['La lenteur des démarches décourage souvent les candidats.', 'The slowness of procedures often discourages applicants.'],
          ],
        },
      ),
      trap(
        b('Paronym traps: fermeture vs fermeté, règlement vs régulation', 'Pièges de paronymes : fermeture ou fermeté, règlement ou régulation'),
        b(
          'TEF Lexique & Structure loves testing two real French nouns from the same root:\n- **la fermeture** (closing a shop/road) vs **la fermeté** (firmness of character/policy).\n- **le règlement** (set of rules / financial payment) vs **la régulation** (public market/traffic regulation).\n- **la compréhension** (understanding) vs **l’incompréhension** (confusion/lack of sympathy).\n- **la maintenance** (technical servicing of machines) vs **le maintien** (keeping a service/rule in place).',
          'Lexique et Structure aime opposer deux noms proches de même famille :\n- **la fermeture** (d’un lieu) contre **la fermeté** (d’une décision).\n- **le règlement** (règles ou paiement) contre **la régulation** (encadrement public).\n- **la maintenance** (entretien technique d’appareils) contre **le maintien** (conservation d’un service ou droit).',
        ),
      ),
      flash(
        b('Six irregular B2 press nouns', 'Six noms irréguliers incontournables'),
        [
          ['le maintien', b('retention / keeping in place (from maintenir)', 'conservation d’une mesure ou d’un service')],
          ['la disparition', b('disappearance / loss (from disparaître)', 'fait de ne plus exister')],
          ['la croissance', b('growth (from croître)', 'augmentation économique ou démographique')],
          ['l’aboutissement (m.)', b('culmination / successful outcome (from aboutir)', 'résultat final d’un long effort')],
          ['la pénurie', b('severe shortage', 'manque grave d’un bien ou de main-d’œuvre')],
          ['la cohérence', b('coherence / consistency (from cohérent)', 'logique interne sans contradiction')],
        ],
      ),
      mc(
        P.form,
        ['Le maintien', 'La maintenance', 'La mainmise', 'Le maintenu'],
        {
          fr: '« Il faut maintenir ces lignes ferroviaires rurales. » -> « ___ de ces lignes ferroviaires rurales est vital pour la région. »',
          explain: b('Keeping a transit service running is "le maintien" ("la maintenance" refers to technical equipment servicing).', 'Conserver une ligne ouverte se dit « le maintien » (« la maintenance » désigne l’entretien technique du matériel).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('firmness and determination in enforcement', 'détermination et rigueur dans la décision'),
          b('closing all municipal offices early', 'fermeture anticipée des bureaux municipaux'),
          b('closing down an agricultural farm', 'fermeture d’une exploitation agricole'),
          b('technical servicing of heating equipment', 'entretien technique des appareils de chauffage'),
        ],
        {
          fr: '« Face aux incivilités répétées dans les parcs, le maire a annoncé faire preuve de fermeté. » Que signifie « fermeté » ici ?',
          explain: b('"Faire preuve de fermeté" means showing resolve/strictness (not "fermeture", which means physical closure).', '« Faire preuve de fermeté » signifie agir avec rigueur et résolution (à ne pas confondre avec « fermeture »).'),
        },
      ),
      conj(
        'maintenir',
        PRES_IND,
        [['je', 'maintiens'], ['tu', 'maintiens'], ['il / elle', 'maintient'], ['nous', 'maintenons'], ['vous', 'maintenez'], ['ils / elles', 'maintiennent']],
        { given: [0], explain: b('Follows tenir: stem maintien- in singular, mainten- with nous/vous, maintiennent in plural.', 'Modèle de tenir : radical maintien- au singulier, mainten- à nous/vous, maintiennent au pluriel.') },
      ),
      sort(
        b('Is each noun formed from a Verb or from an Adjective?', 'Chaque nom dérive-t-il d’un verbe ou d’un adjectif ?'),
        [b('Derived from a verb', 'Dérivé d’un verbe'), b('Derived from an adjective', 'Dérivé d’un adjectif')],
        [
          ['le maintien (maintenir)', 0],
          ['l’ouverture (ouvrir)', 0],
          ['la disparition (disparaître)', 0],
          ['la complexité (complexe)', 1],
          ['l’efficacité (efficace)', 1],
          ['la lenteur (lent)', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ des petits commerces de proximité inquiète les maires. Tous réclament ___ des aides locales afin d’accroître ___ des centres-bourgs face aux zones commerciales.',
        [['La disparition'], ['le maintien'], ['l’attractivité']],
        {
          choices: [
            ['La disparition', 'Le disparaître', 'La disparue'],
            ['le maintien', 'la maintenance', 'le maintenu'],
            ['l’attractivité', 'l’attraction', 'l’attrayant'],
          ],
          explain: b('disparaître -> la disparition; maintenir -> le maintien (keeping policy); attractif -> l’attractivité (appeal of a district).', 'disparaître -> la disparition ; maintenir -> le maintien ; attractif -> l’attractivité.'),
        },
      ),
      ord(
        P.order,
        'Le maintien des services publics garantit l’attractivité des zones rurales.',
        {
          tr: b('Maintaining public services guarantees the attractiveness of rural areas.', 'Le maintien des services publics garantit l’attractivité des zones rurales.'),
          extra: ['maintenir', 'attire'],
          explain: b('Two strong nominalizations frame the sentence: "Le maintien..." and "l’attractivité...".', 'Deux nominalisations nettes encadrent la phrase : « Le maintien... » et « l’attractivité... ».'),
        },
      ),
      hear(
        'Face à l’essor rapide du covoiturage et à la saturation des rocades le matin, l’agglomération annonce l’élargissement des aides à l’achat d’un vélo électrique dès le premier juin.',
        b('What prompted the urban area to expand electric-bike subsidies?', 'Qu’est-ce qui pousse l’agglomération à élargir les aides au vélo électrique ?'),
        [
          b('The growth of carpooling and heavy morning ring-road congestion.', 'L’essor du covoiturage et l’engorgement matinal des rocades.'),
          b('A decline in carpooling and empty ring roads.', 'Le recul du covoiturage et des rocades désertes.'),
          b('The closure of all bike lanes on June 1.', 'La fermeture des pistes cyclables dès le 1er juin.'),
          b('A drop in electric-bike reliability.', 'Une baisse de fiabilité des vélos électriques.'),
        ],
        {
          voice: 'f',
          explain: b('"Face à l’essor du covoiturage et à la saturation des rocades" states the twin developments motivating the subsidy expansion.', '« Face à l’essor du covoiturage et à la saturation des rocades » résume le contexte exact.'),
        },
      ),
      pairs(
        P.match,
        [
          ['simplifier', 'la simplification'],
          ['lent / lente', 'la lenteur'],
          ['exiger', 'l’exigence'],
          ['interdire', 'l’interdiction'],
        ],
        true,
      ),
    ],
    [
      b('Learn irregular verb-to-noun families: croître -> croissance, disparaître -> disparition, maintenir -> maintien.', 'Mémorisez les familles irrégulières : croître -> croissance, disparaître -> disparition, maintenir -> maintien.'),
      b('Separate "le maintien" (keeping a policy/service) from "la maintenance" (technical repair), and "la fermeture" from "la fermeté".', 'Distinguez « le maintien » de « la maintenance », et « la fermeture » de « la fermeté ».'),
      b('Turn adjectives (lent, complexe, efficace, gratuit) into crisp abstract nouns (-eur, -ité, -té).', 'Transformez les adjectifs (lent, complexe, efficace, gratuit) en noms abstraits précis (-eur, -ité, -té).'),
    ],
    [
      ['la rocade', b('ring road / bypass', 'voie rapide contournant une ville')],
      ['le covoiturage', b('carpooling', 'partage d’un trajet en voiture entre particuliers')],
      ['un centre-bourg', b('small-town centre', 'cœur commerçant d’une commune rurale')],
      ['la saturation', b('gridlock / full capacity', 'encombrement maximal d’une voie ou salle')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-14-l3-clause-to-noun-condensation', 'tef26-gr-14-l3-condenser-en-groupes-nominaux'],
    b('Clause-to-noun compression & editorial briefing', 'Condenser en groupes nominaux et point presse'),
    b('Compress bulky subordinate clauses into sleek prepositional noun phrases under timed CE, CO, and a live editorial phone call.', 'Réduire les subordonnées lourdes en groupes nominaux prépositionnels en lecture, écoute et appel éditorial chronométrés.'),
    [
      b('Transform temporal, causal, concessive, and purpose clauses into prepositional noun phrases', 'Convertir subordonnées de temps, cause, concession et but en groupes nominaux'),
      b('Extract multi-factor arguments rapidly from dense nominalized press extracts', 'Extraire vite des arguments complexes dans un article dense nominalisé'),
      b('Tighten wordy drafts live during a simulated radio/press editorial call', 'Resserer un texte trop long lors d’un appel téléphonique de rédaction'),
    ],
    13,
    [
      card(
        b('The Clause -> Noun Phrase compression matrix', 'Matrice de condensation : proposition -> groupe nominal'),
        b(
          'Replacing a subordinate clause with **Preposition + Noun Phrase** removes extra conjugated verbs and cuts wordiness by a third:',
          'Remplacer une subordonnée par **Préposition + Groupe nominal** élimine les verbes superflus et densifie le style :',
        ),
        {
          table: {
            head: [b('Verbose clause', 'Subordonnée lourde'), b('Crisp B2 Noun Phrase', 'Groupe nominal B2 condensé')],
            rows: [
              ['Quand le décret est entré en vigueur', 'Dès l’entrée en vigueur du décret'],
              ['Avant que la loi soit votée', 'Avant le vote de la loi'],
              ['Parce que la demande a chuté', 'En raison de la chute de la demande'],
              ['Bien que le budget ait baissé', 'Malgré la baisse du budget'],
              ['Pour que les délais diminuent', 'En vue d’une réduction des délais'],
            ],
          },
          ex: [
            ['Dès la publication du rapport, la ministre a convoqué les élus.', 'Upon publication of the report, the minister summoned local officials.'],
            ['En vue d’une meilleure coordination, un guichet unique ouvrira en mai.', 'With a view to better coordination, a one-stop desk will open in May.'],
          ],
        },
      ),
      doc(
        DOC_L3_PRESS,
        b('According to this press extract, what made cycling increase by 40% over one year?', 'D’après cet extrait de presse, qu’est-ce qui a permis une hausse de 40 % du vélo en un an ?'),
        [
          b('Extending protected bike lanes across twelve kilometres.', 'L’extension des pistes protégées sur douze kilomètres.'),
          b('Adding more car parking spots along major boulevards.', 'L’ajout de places de stationnement sur les grands boulevards.'),
          b('Banning all family walks on major boulevards.', 'L’interdiction des promenades familiales sur les boulevards.'),
          b('Making school zones closed to pedestrians.', 'La fermeture des abords d’écoles aux piétons.'),
        ],
        {
          timer: 45,
          explain: b('"À la suite de l’extension des pistes protégées sur douze kilomètres, la fréquentation cyclable a progressé..." states the cause cleanly.', '« À la suite de l’extension des pistes protégées... » nomme exactement la cause de la hausse.'),
        },
      ),
      hear(
        'À la suite de l’augmentation des tarifs autoroutiers et malgré la modernisation rapide des rames régionales, la fréquentation des trains reste freinée par l’insuffisance des correspondances en fin de journée.',
        b('What continues to hold back train ridership according to the report?', 'Qu’est-ce qui freine encore la fréquentation des trains selon ce bulletin ?'),
        [
          b('Insufficient connecting trains late in the day.', 'L’insuffisance des correspondances en fin de journée.'),
          b('A lack of modern regional train carriages.', 'Le manque de modernisation des rames régionales.'),
          b('A sharp drop in highway toll prices.', 'Une forte baisse des tarifs autoroutiers.'),
          b('Too many late-evening train connections.', 'Un excès de correspondances en fin de journée.'),
        ],
        {
          timer: 35,
          voice: 'm2',
          explain: b('"la fréquentation des trains reste freinée par l’insuffisance des correspondances en fin de journée" isolates the remaining obstacle.', '« freinée par l’insuffisance des correspondances en fin de journée » identifie le frein précis.'),
        },
      ),
      mc(
        P.form,
        ['Avant le vote', 'Avant voter', 'En votant', 'Lors voter'],
        {
          fr: '« Avant que la réforme fiscale soit votée, un audit indépendant sera publié. » -> « ___ de la réforme fiscale, un audit indépendant sera publié. »',
          explain: b('"Avant que... soit votée" compresses cleanly into "Avant le vote de..." (whereas "Avant voter" misses "de" and lacks the passive sense).', '« Avant que... soit votée » se condense en « Avant le vote de... ».'),
        },
      ),
      mc(
        P.form,
        ['En raison de la chute', 'Grâce à la chute', 'Malgré la chute', 'En vue de la chute'],
        {
          fr: '« Parce que la demande hivernale a chuté, le site ferme deux mois. » -> « ___ de la demande hivernale, le site ferme deux mois. »',
          explain: b('Neutral/unfavorable cause of closing -> "En raison de la chute de..." (never "grâce à" for a closing!).', 'Cause d’une fermeture -> « En raison de la chute de... » (jamais « grâce à »).'),
        },
      ),
      dlg(
        b('Editorial phone call: tightening a wordy radio bulletin', 'Appel de rédaction : condenser un flash radio trop long'),
        b('Your editor Nadia calls from the newsroom in Montréal: tighten Marc’s bloated sentences into crisp nominalized copy.', 'Nadia appelle de la salle de rédaction à Montréal : condensez les phrases trop longues en style presse nominal.'),
        [['Nadia', 'f'], ['Marc', 'm']],
        [
          [0, 'Marc, on n’a que trente secondes à l’antenne ! Ta phrase « Parce que les travaux ont pris du retard, le pont rouvre en juillet » est trop longue.', 'Marc, we only have thirty seconds on air! Your sentence "Because works fell behind schedule..." is too long.'],
          [1, {
            options: [
              'D’accord, je condense : « En raison du retard des travaux, la réouverture du pont est repoussée à juillet. »',
              'Alors je mets : « Parce que le pont tarde beaucoup à ouvrir, il ouvrira en juillet. »',
              'On peut dire : « Grâce au retard du chantier, le pont ouvrira plus tard. »',
            ],
            explain: b('Cleanly transforms both clauses into "En raison du retard..." and "la réouverture... est repoussée".', 'Condense efficacement les deux propositions en « En raison du retard... » et « la réouverture... ».'),
          }],
          [0, 'Parfait ! Et comment résumes-tu « même si les usagers protestent encore, on augmente la fréquence dès lundi » ?', 'Perfect! And how do you summarize "even though commuters still protest, frequency increases Monday"?'],
          [1, {
            options: [
              '« Malgré la persistance des protestations, le renforcement des cadences débute lundi. »',
              '« Bien que les protestations, la fréquence sera très augmentée lundi. »',
              '« En raison de protester des usagers, les trains seront plus fréquents. »',
            ],
            explain: b('Pairs "Malgré + la persistance de..." with "le renforcement des cadences", avoiding *bien que + noun*.', 'Associe « Malgré + la persistance... » à « le renforcement des cadences », sans faute de construction.'),
          }],
          [0, 'Impeccable, c’est clair, neutre et prêt pour le journal de huit heures !', 'Spot on, that is clear, neutral, and ready for the eight o’clock bulletin!'],
        ],
        true,
      ),
      gap(
        P.completeText,
        '___ l’annonce du plan climat, la mairie mise sur ___ progressive des logements anciens ___ d’une baisse durable de la consommation hivernale.',
        [['À la suite de'], ['la rénovation'], ['en vue']],
        {
          choices: [
            ['À la suite de', 'Malgré que', 'Faute que'],
            ['la rénovation', 'le rénovement', 'la rénovance'],
            ['en vue', 'à cause', 'faute'],
          ],
          explain: b('1. Following announcement -> À la suite de. 2. rénover -> la rénovation (f.). 3. Purpose before "d’une baisse" -> en vue.', '1. Après l’annonce -> À la suite de. 2. rénover -> la rénovation. 3. But devant « d’une baisse » -> en vue.'),
        },
      ),
      dict('Dès l’annonce de cette réforme, la multiplication des recours a ralenti sa mise en œuvre.'),
      say(
        'Face au vieillissement de la population, l’amélioration des transports de proximité devient une priorité.',
        'Faced with an ageing population, improving local transit becomes a priority.',
      ),
      ord(
        P.order,
        'L’allongement des délais entraîne une baisse sensible de la satisfaction.',
        {
          tr: b('Longer delays cause a noticeable drop in satisfaction.', 'L’allongement des délais entraîne une baisse sensible de la satisfaction.'),
          extra: ['allonger', 'baisser'],
          explain: b('Nominal subject "L’allongement des délais" + strong causal verb "entraîne" + nominal object.', 'Sujet nominal « L’allongement des délais » + verbe « entraîne » + objet nominal.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le fait que les loyers montent', 'la hausse continue des loyers'],
          ['parce que les fonds manquent', 'faute de financements suffisants'],
          ['quand le service a repris', 'dès la reprise du service'],
          ['pour que les rues soient sûres', 'en vue de la sécurisation des rues'],
        ],
        true,
      ),
    ],
    [
      b('Replace "avant que / parce que / bien que + clause" with "avant / en raison de / malgré + noun phrase" for crisp prose.', 'Remplacez « avant que / parce que / bien que + verbe » par « avant / en raison de / malgré + nom » pour gagner en concision.'),
      b('Avoid repetitive "le fait que..." in Section B essays by switching directly to abstract nouns.', 'Évitez les « le fait que... » lourds en section B grâce aux groupes nominaux.'),
      b('Verify verb-to-noun endings carefully: adopter -> adoption, rénover -> rénovation, déployer -> déploiement.', 'Soignez les suffixes précis : adopter -> adoption, rénover -> rénovation, déployer -> déploiement.'),
    ],
    [
      ['une correspondance', b('transit transfer / connection', 'changement de ligne ou de train')],
      ['un recours', b('legal appeal / formal challenge', 'démarche juridique contestant une décision')],
      ['les abords d’écoles', b('areas around schools', 'rues situées juste autour des écoles')],
      ['un guichet unique', b('one-stop service desk', 'bureau centralisant toutes les démarches')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-14-l4-press-editing-and-section-b-style', 'tef26-gr-14-l4-edition-presse-et-style-section-b'],
    b('Press editing & Section B nominal style', 'Édition presse et style nominal en section B'),
    b('Fix prepositional mismatches inside noun phrases, ditch bloated B1 clauses, and write a sharp 205-255 word TEF Section B reader letter.', 'Corriger les fautes de prépositions dans les groupes nominaux, supprimer les lourdeurs B1 et rédiger une lettre de section B de 205 à 255 mots.'),
    [
      b('Pair abstract nouns with their exact French prepositions (accès à, lutte contre, recours à)', 'Associer les noms abstraits à leur préposition exacte (accès à, lutte contre, recours à)'),
      b('Replace conversational "quand les gens..." openings with B2 nominal subjects', 'Remplacer les ouvertures familières par des sujets nominaux soutenus'),
      b('Write a complete 205-255 word TEF Section B reader letter using dense nominal phrasing', 'Rédiger une lettre complète de 205 à 255 mots enrichie de tournures nominales précises'),
    ],
    13,
    [
      trap(
        b('Preposition mismatches inside nominalizations!', 'Pièges de prépositions dans les groupes nominaux !'),
        b(
          'When turning a verb into a noun, check whether the preposition changes:\n- *accéder à* -> **l’accès à / aux** (*l’accès aux soins*, NOT *l’accès des soins*)\n- *lutter contre* -> **la lutte contre** (*la lutte contre le gaspillage*, NOT *la lutte de*)\n- *recourir à* -> **le recours à / au** (*le recours à la voiture*)\n- *mettre en place un plan* -> **la mise en place d’un plan** (drop *du un*!).',
          'En nominalisant un verbe, vérifiez toujours la préposition attendue :\n- **l’accès à / aux** (*l’accès aux soins*, jamais *des soins*)\n- **la lutte contre** (*la lutte contre le gaspillage*)\n- **le recours à / au** (*le recours à la voiture*)\n- **la mise en place d’un plan** (et non *d’un* mal accordé ou *du un*).',
        ),
      ),
      tip(
        b('Open Section B topic sentences with a strong nominal subject', 'Ouvrez vos paragraphes par un sujet nominal fort'),
        b(
          'Compare two openings for the same Section B paragraph:\n- **B1**: *« Quand tout le monde trie ses déchets à la maison, ça aide beaucoup à réduire la pollution. »* (16 words, conversational)\n- **B2**: *« La généralisation du tri sélectif réduit sensiblement le volume des déchets incinérés. »* (12 words, crisp, authoritative!).',
          'Comparez ces deux amorces pour le même paragraphe :\n- **B1** : *« Quand tout le monde trie ses déchets à la maison, ça aide beaucoup la planète. »*\n- **B2** : *« La généralisation du tri sélectif réduit sensiblement le volume des déchets incinérés. »* : plus court, plus précis, et aussitôt valorisé.',
        ),
      ),
      mc(
        P.best,
        [
          'La suppression progressive des tickets papier soulève de légitimes inquiétudes quant à l’accès des seniors aux transports.',
          'Quand on supprime les tickets en papier peu à peu, ça rend inquiets les vieux pour monter dans le bus.',
          'La supprimance des tickets papier inquiète beaucoup sur l’accès des seniors des transports.',
          'Le fait de supprimer des tickets papier fait que beaucoup de gens sont contre l’accès aux transports.',
        ],
        {
          fr: 'Quelle phrase exprime cette idée avec la meilleure concision nominale B2 ?',
          explain: b('Option 1 combines "La suppression progressive" + "quant à l’accès... aux transports" cleanly with zero suffix or preposition slips.', 'La 1re option associe « La suppression progressive » et « l’accès... aux transports » sans faute de suffixe ni de préposition.'),
        },
      ),
      mc(
        P.word,
        ['le recours', 'la recourance', 'le recourir', 'l’encours'],
        {
          fr: 'La municipalité encourage ___ aux énergies renouvelables pour chauffer les piscines et les écoles.',
          explain: b('Verb "recourir à" nominalizes into masculine noun "le recours à".', 'Le verbe « recourir à » donne le nom masculin « le recours à ».'),
        },
      ),
      sort(
        b('Sort each sentence into Crisp B2 Nominal Style or Bloated B1 Clause Style.', 'Classez : style nominal B2 concis ou phrase B1 alourdie.'),
        [b('Crisp B2 nominal style', 'Style nominal B2 concis'), b('Bloated B1 style', 'Style B1 verbeux')],
        [
          ['La modernisation du réseau ferroviaire favorise les déplacements quotidiens.', 0],
          ['Le plafonnement des loyers répond à l’urgence sociale.', 0],
          ['L’instauration d’une consigne réduit les emballages jetables.', 0],
          ['Le fait que les trains deviennent plus modernes aide les gens quand ils voyagent.', 1],
          ['Beaucoup de personnes pensent que quand les loyers montent, c’est mauvais.', 1],
          ['Si on met en place une règle où on rend les bouteilles, ça pollue moins.', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ du télétravail a modifié l’organisation des bureaux. Si ___ des trajets quotidiens séduit les actifs, ___ des liens humains reste un défi que ___ des temps d’échange en équipe permet de relever.',
        [['La généralisation'], ['la réduction'], ['le maintien'], ['l’organisation']],
        {
          choices: [
            ['La généralisation', 'Le général', 'La généraliste'],
            ['la réduction', 'le réduisement', 'la réduite'],
            ['le maintien', 'la maintenance', 'le maintenant'],
            ['l’organisation', 'l’organisage', 'l’organise'],
          ],
          explain: b('généraliser -> la généralisation; réduire -> la réduction; maintenir -> le maintien; organiser -> l’organisation.', 'généraliser -> la généralisation ; réduire -> la réduction ; maintenir -> le maintien ; organiser -> l’organisation.'),
        },
      ),
      ord(
        P.order,
        'La remise en cause de cette aide pénalise les étudiants boursiers.',
        {
          tr: b('Calling this grant into question penalizes scholarship students.', 'La remise en cause de cette aide pénalise les étudiants boursiers.'),
          extra: ['remettre', 'pénaliser'],
          explain: b('Complex nominal subject "La remise en cause de cette aide" + direct transitive verb.', 'Sujet nominal complexe « La remise en cause de cette aide » + verbe actif direct.'),
        },
      ),
      dict('La lourdeur des démarches décourage souvent les candidats, malgré la pertinence du programme.'),
      write(
        b('Write a full TEF Section B reader letter (205-255 words)', 'Rédigez une lettre complète de section B (205-255 mots)'),
        b(
          'Newspaper prompt: « Pour démocratiser la culture, l’entrée des musées nationaux devrait être gratuite toute l’année pour l’ensemble des résidents. » Write a formal reader letter (205-255 words) with 3 arguments, 1 fair concession, and at least 5 crisp nominalizations (e.g. la gratuité, la fréquentation, le financement, l’entretien, l’accès à la culture).',
          'Sujet de presse : « L’entrée des musées nationaux devrait être gratuite toute l’année pour tous les résidents. » Rédigez une lettre formelle au journal (205-255 mots, 3 arguments, 1 concession nuancée, au moins 5 nominalisations précises).',
        ),
        205,
        255,
        [
          b('Formal salutation and closing formula', 'Appel formel et formule de politesse finale'),
          b('Three arguments + one balanced concession with concrete examples', 'Trois arguments et une concession équilibrée avec exemples précis'),
          b('At least 5 accurate nominalizations with right genders and prepositions', 'Au moins 5 nominalisations exactes avec le bon genre et la bonne préposition'),
        ],
        'Madame, Monsieur,\n\nVotre récent article sur la gratuité permanente des musées nationaux pose une question stimulante, mais mérite selon moi une approche nuancée : l’accès gratuit ciblé reste préférable à une gratuité généralisée.\n\nTout d’abord, la suppression totale de la billetterie priverait les grands établissements de recettes indispensables à la conservation des œuvres et au renouvellement des expositions temporaires. L’entretien de bâtiments historiques exige un financement public déjà sous tension.\n\nPar ailleurs, les enquêtes montrent que la gratuité complète profite d’abord aux visiteurs diplômés déjà habitués des salles, sans lever à elle seule les barrières sociales. La démocratisation culturelle passe davantage par l’organisation de visites scolaires, de nocturnes de quartier et d’une médiation accessible.\n\nEnfin, une gratuité permanente risque de provoquer la saturation de certains musées très fréquentés aux périodes touristiques, nuisant au confort de visite.\n\nCertes, l’abolition du tarif d’entrée pour les jeunes de moins de vingt-six ans, les demandeurs d’emploi et les bénéficiaires de minima sociaux demeure une avancée juste et nécessaire. Toutefois, le maintien d’un billet modique pour les autres visiteurs, complété par un dimanche gratuit chaque mois, préserve à la fois l’équité sociale et l’équilibre budgétaire.\n\nC’est par cette mesure équilibrée que nous élargirons durablement l’accès à la culture.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nClaire Moreau',
        {
          phrases: [
            'la suppression totale de la billetterie',
            'le renouvellement des expositions',
            'la démocratisation culturelle',
            'la saturation de certains musées',
            'le maintien d’un billet modique',
            'l’accès à la culture',
          ],
          modelNote: b('Notice how nominal subjects and prepositional objects pack strong arguments into clean, crisp sentences well within 205-255 words.', 'Remarquez comment sujets nominaux et compléments nominalisés densifient chaque argument sans alourdir la phrase.'),
        },
      ),
      say(
        'La gratuité permanente favoriserait la démocratisation culturelle, sous réserve d’un financement public stable.',
        'Permanent free admission would promote cultural democratization, subject to stable public funding.',
      ),
    ],
    [
      b('Check exact prepositions after nominalizations: accès à, lutte contre, recours à, mise en place de.', 'Vérifiez la préposition exacte après chaque nom : accès à, lutte contre, recours à, mise en place de.'),
      b('Replace conversational "quand on + verb" openings with crisp B2 nominal subjects.', 'Remplacez les ouvertures familières par des sujets nominaux précis de niveau B2.'),
      b('Keep nominalizations clear and varied rather than stacking three heavy abstract nouns in one clause.', 'Dosez les noms abstraits pour rester fluide et lisible sans lourdeur administrative.'),
    ],
    [
      ['la billetterie', b('ticketing / box-office receipts', 'vente et recettes des billets d’entrée')],
      ['modique', b('modest / affordable (price)', 'd’un montant très faible')],
      ['la démocratisation culturelle', b('widening access to culture', 'ouverture des arts à tous les publics')],
      ['la remise en cause', b('calling into question / challenge', 'fait de contester ou supprimer un acquis')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-14-l5-graded-tef-assignment', 'tef26-gr-14-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Press Condensation', 'Devoir noté type TEF : condensation de presse'),
    b('Prove B2 mastery of press nominalization under timed CE, CO, Lexique & Structure, and Section B condensation rules.', 'Valider la maîtrise B2 de la nominalisation en lecture, écoute, Lexique et Structure et condensation de texte chronométrées.'),
    [
      b('Decode dense nominalized CE headlines and CO news bulletins rapidly under exam timers', 'Décoder rapidement articles et bulletins radio nominalisés sous contrainte de temps'),
      b('Choose exact B2 nominal forms, suffixes, and prepositions in 30-second gap-fills', 'Choisir les noms, suffixes et prépositions justes en 30 secondes en Lexique et Structure'),
      b('Compress a wordy opinion into a sleek 95-135 word nominalized Section B paragraph', 'Condenser un argument verbeux en un paragraphe nominalisé de 95 à 135 mots'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Condensation & Lexique Targets', 'Devoir noté type TEF : objectifs de concision et lexique'),
        b(
          'Complete all exam tasks under realistic timing: **45 s** on the CE press brief, **35 s** on the single-play CO radio report, **30 s** per Lexique & Structure item, and **95-135 words** for your final nominalized compression task. Zero negative marking applies in TEF 2026: inspect suffix gender and preposition fit before locking every answer.',
          'Enchaînez chaque tâche au rythme réel : **45 s** en CE, **35 s** en écoute unique CO, **30 s** par QCM de Lexique et Structure et **95 à 135 mots** pour l’exercice final de condensation. Aucune pénalité pour erreur : vérifiez toujours le suffixe, le genre et la préposition.',
        ),
      ),
      doc(
        DOC_L5_PRESS,
        b('What are the main objectives of the urban area’s 2026 mobility plan?', 'Quels sont les objectifs du plan mobilité 2026 selon cet article ?'),
        [
          b('Increasing rail frequency and introducing a single fare to cut rush-hour car traffic.', 'Renforcer les cadences ferroviaires et instaurer un tarif unique pour réduire le trafic individuel.'),
          b('Closing all multimodal hubs to protect western rail stations.', 'Fermer les pôles multimodaux pour protéger les gares de l’ouest.'),
          b('Raising individual car traffic on ring roads during rush hours.', 'Accroître la circulation automobile aux heures de pointe sur les périphériques.'),
          b('Cancelling the west station permanently without replacement.', 'Supprimer définitivement la gare ouest sans alternative.'),
        ],
        {
          timer: 45,
          explain: b('"le renforcement des cadences ferroviaires et l’instauration d’un tarif unique visent la baisse durable du trafic individuel" summarizes the plan’s core aim.', '« le renforcement des cadences ferroviaires et l’instauration d’un tarif unique visent la baisse... » exprime l’objectif exact.'),
        },
      ),
      hear(
        'En dépit de l’ouverture récente de deux lignes express de banlieue, la saturation matinale des axes routiers persiste, poussant la métropole à accélérer l’aménagement de parkings relais.',
        b('How is the metropolitan area responding to persistent morning road congestion?', 'Comment la métropole réagit-elle à la saturation matinale persistante ?'),
        [
          b('It is speeding up the construction of park-and-ride facilities.', 'Elle accélère l’aménagement de parkings relais.'),
          b('It is closing the two recently opened express commuter lines.', 'Elle ferme les deux lignes express récemment ouvertes.'),
          b('It confirms that morning road traffic congestion has disappeared.', 'Elle constate la disparition totale des embouteillages matinaux.'),
          b('It cancels all future transit construction projects.', 'Elle annule tous les projets d’aménagement de transport.'),
        ],
        {
          timer: 35,
          voice: 'f',
          explain: b('"poussant la métropole à accélérer l’aménagement de parkings relais" clearly identifies the response.', '« accélérer l’aménagement de parkings relais » indique la réponse adoptée face à la saturation.'),
        },
      ),
      mc(
        P.form,
        ['l’appauvrissement', 'la pauvreté', 'l’appauvrissage', 'le pauvrement'],
        {
          fr: '« Les agronomes craignent que les sols cultivables ne s’appauvrissent. » -> « Les agronomes craignent ___ des sols cultivables. »',
          timer: 30,
          explain: b('Verb "s’appauvrir" (gradual depletion of soil quality) nominalizes into "l’appauvrissement" (whereas "la pauvreté" describes human economic poverty).', 'Le verbe « s’appauvrir » donne le nom d’action « l’appauvrissement » (distinct de « la pauvreté » économique).'),
        },
      ),
      mc(
        P.form,
        ['la complexité', 'le complexe', 'la complication', 'le complexage'],
        {
          fr: '« Cette règle administrative est devenue bien trop complexe. » -> « Les usagers déplorent ___ excessive de cette règle. »',
          timer: 30,
          explain: b('Adjective "complexe" forms the abstract quality noun "la complexité".', 'L’adjectif « complexe » forme le nom de qualité « la complexité ».'),
        },
      ),
      mc(
        P.form,
        ['La baisse des budgets', 'Baisser des budgets', 'En baissant des budgets', 'Pour baisser les budgets'],
        {
          fr: '« Comme les budgets diminuent, les sorties scolaires reculent. » -> « ___ entraîne le recul des sorties scolaires. »',
          timer: 30,
          explain: b('Verb "entraîner" needs a crisp nominal subject ("La baisse des budgets") rather than an ungrammatical gerund or infinitive phrase.', 'Le verbe « entraîne » appelle un sujet nominal net (« La baisse des budgets »).'),
        },
      ),
      conj(
        'réduire',
        PRES_IND,
        [['je', 'réduis'], ['tu', 'réduis'], ['il / elle', 'réduit'], ['nous', 'réduisons'], ['vous', 'réduisez'], ['ils / elles', 'réduisent']],
        { given: [0], explain: b('Note -s, -s, -t in singular and -s- stem in plural (réduisons, réduisent), matching noun "réduction".', 'Terminaisons -s, -s, -t au singulier et radical en -s- au pluriel (réduisons, réduisent).') },
      ),
      gap(
        P.completeText,
        '___ du matériel roulant et ___ des fréquences répondent aux attentes du territoire. Toutefois, ___ totale des usagers suppose aussi une tarification lisible et équitable.',
        [['La modernisation'], ['le renforcement'], ['l’adhésion']],
        {
          choices: [
            ['La modernisation', 'Le modernisme', 'La modernage'],
            ['le renforcement', 'la renforçation', 'le renforcage'],
            ['l’adhésion', 'l’adhérence', 'l’adhérent'],
          ],
          explain: b('1. moderniser -> la modernisation. 2. renforcer -> le renforcement. 3. adhering/buy-in to a policy -> l’adhésion (whereas "l’adhérence" means physical tire grip!).', '1. moderniser -> la modernisation. 2. renforcer -> le renforcement. 3. soutien d’un public -> l’adhésion (≠ « adhérence » physique).'),
        },
      ),
      ord(
        P.order,
        'L’accélération de la transition exige une coordination étroite entre les acteurs.',
        {
          tr: b('Accelerating the transition requires close coordination among stakeholders.', 'L’accélération de la transition exige une coordination étroite entre les acteurs.'),
          extra: ['accélérer', 'coordonner'],
          explain: b('Two clean -tion nouns anchor the subject and object around "exige".', 'Deux noms précis en -tion encadrent le verbe « exige ».'),
        },
      ),
      dict('Le renforcement du contrôle sanitaire répond à une attente forte des consommateurs.'),
      write(
        b('Capstone: Condense into nominalized Section B prose (95-135 words)', 'Tâche finale : condenser en prose nominale B2 (95-135 mots)'),
        b(
          'Rewrite and condense the topic of hybrid work into a crisp 95-135 word B2 argument paragraph packed with accurate nominalizations (e.g. l’essor du télétravail, la réduction des trajets, le risque d’isolement, le maintien de la cohésion, la mise en place).',
          'Rédigez un paragraphe argumentatif B2 très condensé (95 à 135 mots) sur le travail hybride en privilégiant les groupes nominaux précis (ex. l’essor du télétravail, la réduction des trajets, le risque d’isolement, le maintien de la cohésion, la mise en place).',
        ),
        95,
        135,
        [
          b('Avoids bloated "quand les gens / le fait que" filler completely', 'Élimine totalement les lourdeurs du type « quand les gens / le fait que »'),
          b('Uses at least five varied nominalizations with accurate genders and prepositions', 'Intègre au moins cinq nominalisations variées sans faute de genre ni de préposition'),
          b('Stays between 95 and 135 words with clear B2 argumentation', 'Respecte la longueur de 95 à 135 mots avec une progression claire'),
        ],
        'L’essor rapide du travail hybride transforme durablement l’organisation quotidienne des entreprises modernes. D’une part, la réduction nette des trajets domicile-bureau favorise la baisse des émissions polluantes urbaines et l’amélioration sensible de l’équilibre familial. D’autre part, la généralisation prolongée du travail à distance accroît parfois le sentiment d’isolement professionnel chez les jeunes recrues et fragilise la transmission informelle des savoirs pratiques. Dès lors, le maintien durable de la cohésion collective repose sur la mise en place d’un rythme partagé combinant deux journées fixes de présence commune au bureau et une autonomie encadrée le reste de la semaine. Cette régulation souple concilie ainsi performance économique et bien-être des équipes.',
        {
          phrases: [
            'L’essor du travail hybride',
            'la réduction des trajets quotidiens',
            'la baisse des émissions',
            'la généralisation du travail à distance',
            'le maintien de la cohésion',
            'la mise en place d’un rythme partagé',
          ],
          modelNote: b('Notice how virtually every sentence opens with a crisp noun phrase rather than a heavy subordinate clause, producing dense, effortless B2 press prose.', 'Chaque phrase s’appuie sur un groupe nominal précis plutôt que sur une subordonnée pesante, donnant un style B2 dense et fluide.'),
        },
      ),
    ],
    [
      b('Master both regular suffixes (-tion, -ment, -age, -té) and irregular B2 nouns (maintien, croissance, disparition, lenteur).', 'Maîtrisez suffixes réguliers (-tion, -ment, -age, -té) et noms irréguliers (maintien, croissance, disparition, lenteur).'),
      b('Beware semantic pairs: adhésion (support) vs adhérence (grip); maintien (keeping) vs maintenance (servicing); fermeture vs fermeté.', 'Attention aux paronymes : adhésion / adhérence, maintien / maintenance, fermeture / fermeté.'),
      b('Replace "le fait que" and "parce que" clauses with Preposition + Noun Phrase to hit B2 concision.', 'Remplacez « le fait que » et les subordonnées lourdes par Préposition + Groupe nominal pour gagner en concision B2.'),
    ],
    [
      ['un pôle multimodal', b('multimodal transit hub', 'gare reliant train, bus, vélo et métro')],
      ['les heures de pointe', b('rush hour / peak hours', 'moments de trafic maximal')],
      ['la tarification', b('pricing / fare structure', 'grille et organisation des prix')],
      ['l’instauration', b('establishment / introduction (of a rule/system)', 'mise en place officielle d’un dispositif')],
    ],
  ),
];

export default lessons;
