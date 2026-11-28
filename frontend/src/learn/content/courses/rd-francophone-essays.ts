import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Contemporary Francophone essays move fluidly across continents, questioning language, colonial memory, and everyday civic life. At C1 level, read nuanced prose from Montréal, Dakar, Brussels, and Marseille to unpack rhetorical concessions, implicit critiques, and cultural framing.',
    'Les essais francophones contemporains circulent d’un continent à l’autre pour interroger la langue, la mémoire et la vie en société. Au niveau C1, lisez des textes exigeants de Montréal, Dakar, Bruxelles ou Marseille pour saisir concessions rhétoriques, critiques implicites et enjeux culturels.',
  ),
  outcomes: [
    b('Follow complex C1 rhetorical concessions such as non pas que and encore faut-il', 'Suivre les concessions rhétoriques de niveau C1 comme non pas que et encore faut-il'),
    b('Analyse essays on bilingualism, linguistic hospitality, and plural identities', 'Analyser des essais sur le bilinguisme, l’hospitalité linguistique et les identités plurielles'),
    b('Decode how writers weave intimate family silences into collective memory', 'Décoder l’articulation entre silences familiaux et mémoire collective'),
    b('Summarise and respond to a contemporary cultural thesis in fluent C1 prose', 'Résumer et discuter une thèse culturelle contemporaine dans une prose C1 nuancée'),
  ],
};

const ESSAY_LANGUE: Doc = {
  look: 'page',
  title: b('Essay excerpt – Writing from elsewhere', 'Extrait d’essai – Écrire depuis ailleurs'),
  source: b('Cultural essay collection (C1)', 'Recueil d’essais contemporains (C1)'),
  text: 'Écrire en français depuis les rives du Saint-Laurent ou du fleuve Sénégal ne revient nullement à solliciter une place à la marge d’un centre supposé immuable. Non pas que la langue héritée soit neutre ou dépourvue d’ombres historiques ; encore faut-il admettre qu’elle cesse d’appartenir à un seul rivage dès lors que d’autres imaginaires viennent l’habiter.\n\nCe décentrement fécond n’appauvrit pas la syntaxe : il y inscrit des cadences, des emprunts et une hospitalité nouvelle qui obligent le lecteur métropolitain à renoncer à l’illusion d’une norme figée.',
};

const ESSAY_MEMOIRE: Doc = {
  look: 'page',
  title: b('Essay excerpt – What silence transmits', 'Extrait d’essai – Ce que le silence transmet'),
  source: b('Memory & transmission essay (C1)', 'Essai sur la mémoire et la filiation (C1)'),
  text: 'Longtemps, j’ai pris le mutisme de mon grand-père sur ses années d’exil pour de la froideur. À relire aujourd’hui les rares lettres conservées dans une boîte en fer-blanc, je comprends plutôt que ces mots retenus relevaient d’une pudeur farouche, presque d’un geste de protection envers les enfants nés sur l’autre rive.\n\nFaire œuvre de mémoire ne consiste donc pas à forcer les coffres ni à céder à une nostalgie consolatrice, mais à écouter en creux ce qui s’est dit à demi-mot entre deux générations.',
};

const ESSAY_VILLE: Doc = {
  look: 'article',
  title: b('Essay excerpt – Reclaiming the urban commons', 'Extrait d’essai – La ville comme bien commun'),
  source: b('Urban society chronicle (C1)', 'Chronique société et espace urbain (C1)'),
  text: 'De Dakar à Marseille, la multiplication de bancs segmentés et de places entièrement dédiées aux terrasses marchandes transforme insensiblement le passant en simple consommateur. L’espace public se voit ainsi mesuré à l’aune de sa rentabilité immédiate.\n\nLoin d’être un détail esthétique, cette privatisation feutrée érode le lien civique : là où l’on ne peut plus s’asseoir sans acheter, la ville perd sa fonction première d’accueil gratuit et de rencontre imprévue.',
};

const C = 'rd-francophone-essays';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['francophone-essays-language-hospitality', 'essais-francophones-hospitalite-langue'],
    b('Language, exile & linguistic hospitality', 'Langue, exil et hospitalité linguistique'),
    b('Unpack how Francophone essayists reframe linguistic norms, borrowings, and shared ownership of French.', 'Comprendre comment les essayistes francophones déplacent la norme et réinventent le partage du français.'),
    [
      b('Track C1 counter-arguments built with non pas que and encore faut-il', 'Suivre les mouvements argumentatifs introduits par non pas que et encore faut-il'),
      b('Understand key cultural concepts: décentrement, norme, and hospitalité linguistique', 'Maîtriser les notions clés : décentrement, norme et hospitalité linguistique'),
      b('Distinguish factual observation from an essayist’s polemical stance', 'Distinguer le constat neutre de la prise de position argumentative'),
    ],
    13,
    [
      card(
        b('How C1 essays pivot with concessions', 'L’art de la nuance dans l’essai C1'),
        b(
          'Contemporary Francophone essayists rarely argue in blunt binaries. Watch how **non pas que + subjunctive** rules out a naive interpretation (*Not that the language is neutral…*), while **encore faut-il + infinitive** introduces the decisive condition (*yet one must acknowledge…*). Mastering these pivots keeps you aligned with the author’s exact thesis.',
          'Les essayistes contemporains évitent les oppositions simplistes. Repérez **non pas que + subjonctif**, qui écarte une lecture naïve (*Non pas que la langue soit neutre…*), suivi de **encore faut-il + infinitif**, qui pose la condition décisive. Ces charnières éclairent la thèse exacte du texte.',
        ),
        {
          ex: [
            ['Non pas que l’héritage soit simple, encore faut-il en reconnaître la fécondité.', 'Not that the heritage is simple, yet one must recognise its richness.'],
            ['Loin d’être figée, la langue se transforme au contact des autres parlers.', 'Far from being frozen, the language evolves through contact with other varieties.'],
          ],
        },
      ),
      flash(
        b('Language & identity essay lexicon', 'Lexique des essais sur la langue'),
        [
          ['le décentrement', b('decentering / shifting the focal centre', 'déplacement hors d’un centre unique')],
          ['immuable', b('unchanging / static', 'qui ne change pas avec le temps')],
          ['dépourvu de', b('devoid of / lacking', 'privé de, sans')],
          ['une cadence', b('rhythm / musical phrasing', 'rythme singulier d’une phrase')],
          ['une norme figée', b('a rigid, frozen standard', 'règle rigide refusant l’évolution')],
        ],
      ),
      doc(
        ESSAY_LANGUE,
        b('What central claim does the essayist defend about writing in French outside Paris?', 'Quelle thèse centrale l’essayiste défend-il sur l’écriture en français hors de Paris ?'),
        [
          b('Writers in Québec or Senegal reshape French into a shared space rather than sitting on the margins of one fixed centre.', 'Les écrivains du Québec ou du Sénégal déplacent le centre de la langue et en renouvellent la vitalité.'),
          b('Authors outside France should avoid local expressions to preserve grammatical purity.', 'Les auteurs hors de France doivent bannir les emprunts afin de préserver la norme.'),
          b('French remains an exclusively European possession despite global speakers.', 'La langue française reste la propriété d’un seul rivage malgré sa diffusion.'),
          b('The essay argues for abandoning French altogether in literary publishing.', 'L’essai préconise d’abandonner complètement l’écriture en français.'),
        ],
        {
          explain: b('The text states that writing from Montreal or Dakar is not « à la marge d’un centre supposé immuable » and « cesse d’appartenir à un seul rivage ».', 'L’auteur rejette l’idée d’une périphérie soumise et défend un décentrement fécond de la langue.'),
        },
      ),
      doc(
        ESSAY_LANGUE,
        b('Why does the author write « Non pas que la langue héritée soit neutre »?', 'Quelle fonction remplit la tournure « Non pas que la langue héritée soit neutre » ?'),
        [
          b('To acknowledge the complex historical weight of French before asserting its creative transformation', 'Reconnaître le poids historique du français avant d’affirmer sa réappropriation créative'),
          b('To deny that colonial history ever influenced language choices', 'Nier que l’histoire ait la moindre influence sur l’usage de la langue'),
          b('To complain that contemporary syntax has grown poorer over time', 'Déplorer l’appauvrissement récent de la syntaxe française'),
          b('To suggest that readers in Dakar and Montreal cannot understand each other', 'Suggérer une rupture d’intercompréhension entre lecteurs francophones'),
        ],
        {
          explain: b('« Non pas que… » concedes historical complexity (« ombres historiques ») so the main argument cannot be dismissed as naive.', '« Non pas que… » anticipe l’objection historique pour mieux fonder la suite du raisonnement.'),
        },
      ),
      sort(
        b('Sort each phrase: Neutral observation or Rhetorical stance / pivot?', 'Classez : constat factuel ou mouvement argumentatif ?'),
        [b('Neutral observation', 'Constat descriptif'), b('Rhetorical stance / pivot', 'Charnière argumentative')],
        [
          ['Le texte rassemble des auteurs de Montréal et de Dakar.', 0],
          ['Non pas que la langue soit neutre…', 1],
          ['Encore faut-il admettre ce déplacement.', 1],
          ['Cet essai a paru en 2024 à Bruxelles.', 0],
          ['Loin d’appauvrir la syntaxe, l’emprunt l’enrichit.', 1],
          ['L’ouvrage comporte trois chapitres.', 0],
        ],
      ),
      pairs(
        P.match,
        [
          ['solliciter une place', b('to ask for a spot / approval', 'demander à être admis')],
          ['dès lors que', b('as soon as / once', 'à partir du moment où')],
          ['en filigrane', b('between the lines / subtly present', 'visible en arrière-plan')],
          ['à rebours de', b('counter to / against the grain of', 'à l’opposé de')],
          ['s’affranchir de', b('to break free from', 'se libérer d’une contrainte')],
        ],
      ),
      gap(
        P.complete,
        'Écrire depuis Montréal ou Dakar ne revient ___ à imiter une norme unique, ___ à déplacer le centre de la langue pour y ___ une mémoire singulière.',
        [['pas'], ['mais'], ['inscrire']],
        {
          choices: [
            ['pas', 'trop', 'très'],
            ['mais', 'car', 'sinon'],
            ['inscrire', 'oublier', 'suspendre'],
          ],
          explain: b('ne revient pas à… mais à… contrasts two stances; inscrire une mémoire = weave a distinct memory into the language.', 'La structure « ne revient pas à… mais à… » oppose soumission et création ; « inscrire » reprend le texte.'),
        },
      ),
      ord(
        P.order,
        'Loin d’appauvrir la langue, ce métissage lexical en renouvelle la vitalité.',
        {
          tr: 'Far from impoverishing the language, this lexical blending renews its vitality.',
          extra: ['guère'],
          explain: b('Loin de + infinitive opens the C1 concession; en refers back to la langue.', '« Loin de + infinitif » ouvre l’argument, et « en » reprend « la langue ».'),
        },
      ),
      culture(
        b('francophonie vs Francophonie', 'francophonie ou Francophonie ?'),
        b(
          'With a lowercase **f**, *la francophonie* refers to all French speakers worldwide across North Africa, West Africa, Europe, the Caribbean, and North America. With a capital **F**, *la Francophonie* designates the official diplomatic and cultural institutions (*OIF*). Contemporary essays often critique institutional labels while celebrating everyday linguistic creativity.',
          'Avec une minuscule, *la francophonie* désigne l’ensemble des locuteurs du français dans le monde. Avec une majuscule, *la Francophonie* renvoie aux institutions officielles. Les essais actuels interrogent souvent cette frontière entre discours officiel et création vivante.',
        ),
      ),
    ],
    [
      b('non pas que + subjunctive dismisses a simplistic reading before stating the main claim.', 'non pas que + subjonctif écarte une interprétation simpliste avant de poser la thèse.'),
      b('encore faut-il + infinitive highlights the indispensable condition of an argument.', 'encore faut-il + infinitif introduit la condition indispensable du raisonnement.'),
      b('décentrement names the shift away from a single European linguistic standard.', 'le décentrement désigne le dépassement d’un centre unique de la norme.'),
    ],
    [
      ['le décentrement', b('decentering / shifting the centre', 'déplacement hors d’un centre unique')],
      ['immuable', b('immutable / unchanging', 'qui ne peut ni changer ni bouger')],
      ['dès lors que', b('from the moment that / provided that', 'à partir du moment où')],
      ['à rebours de', b('against the grain of', 'à contre-courant de')],
      ['s’affranchir de', b('to emancipate oneself from', 'se libérer d’une tutelle')],
    ],
  ),

  lesson(
    C,
    2,
    ['francophone-essays-memory-transmission', 'essais-francophones-memoire-transmission'],
    b('Memory, silence & plural heritage', 'Mémoire, silence et héritage pluriel'),
    b('Read essays exploring intergenerational silence, family archives, and the ethics of memory.', 'Lire des essais sur les silences familiaux, les archives intimes et le travail de mémoire.'),
    [
      b('Interpret subtle idioms of memory: pudeur, en creux, and à demi-mot', 'Interpréter le lexique fin de la mémoire : pudeur, en creux, à demi-mot'),
      b('Distinguish respectful inquiry from facile nostalgia in C1 prose', 'Distinguer l’enquête mémorielle lucide de la nostalgie complaisante'),
      b('Spot shifts from personal anecdote to broader historical reflection', 'Repérer le passage du souvenir intime à la réflexion collective'),
    ],
    13,
    [
      card(
        b('From intimate archive to historical essay', 'Du souvenir intime à l’essai mémoriel'),
        b(
          'Many Francophone essays start from a modest object—a tin box of letters, a photograph, an accent—to meditate on exile and transmission. Notice how writers avoid melodrama by contrasting **le mutisme** (silence) with **la pudeur** (modesty/emotional restraint) and using **en creux** (negatively / through what is missing) to read unwritten history.',
          'Nombre d’essais francophones partent d’un objet modeste — une boîte de lettres, une photo, un accent — pour penser l’exil et la transmission. Les auteurs évitent le pathos en opposant **le mutisme** à **la pudeur** et en lisant l’histoire **en creux** (par ce qui manque).',
        ),
        {
          ex: [
            ['Ce silence relevait moins de l’indifférence que d’une pudeur farouche.', 'That silence stemmed less from indifference than from fierce restraint.'],
            ['L’histoire familiale se dessine en creux dans les marges des lettres.', 'Family history takes shape implicitly in the margins of the letters.'],
          ],
        },
      ),
      flash(
        b('Memory & transmission vocabulary', 'Vocabulaire de la mémoire'),
        [
          ['le mutisme', b('persistent silence / refusal to speak', 'silence obstiné et prolongé')],
          ['la pudeur', b('modesty / emotional restraint', 'réserve délicate devant l’intime')],
          ['la filiation', b('lineage / generational bond', 'lien entre générations')],
          ['à demi-mot', b('implicitly / half-spoken', 'sans tout formuler explicitement')],
          ['en creux', b('by implication / through absence', 'en négatif, par ce qui fait défaut')],
        ],
      ),
      doc(
        ESSAY_MEMOIRE,
        b('How did the narrator’s view of his grandfather’s silence change over time?', 'Comment le regard du narrateur sur le silence de son grand-père a-t-il évolué ?'),
        [
          b('He first misread it as coldness, then recognised protective restraint.', 'Il l’a d’abord pris pour de la froideur avant d’y voir une pudeur protectrice.'),
          b('He discovered that his grandfather had forgotten his native city.', 'Il a découvert que son grand-père avait tout oublié de son pays.'),
          b('He regretted that his family destroyed all the letters from exile.', 'Il déplore que sa famille ait brûlé toutes les lettres d’exil.'),
          b('He now views silence as a refusal to acknowledge his grandchildren.', 'Il juge aujourd’hui ce mutisme comme un rejet des petits-enfants.'),
        ],
        {
          explain: b('He shifted from thinking it was « de la froideur » to seeing « une pudeur farouche, presque d’un geste de protection ».', 'Il comprend que ce silence venait d’une « pudeur farouche » destinée à protéger les enfants.'),
        },
      ),
      doc(
        ESSAY_MEMOIRE,
        b('According to the second paragraph, what should « faire œuvre de mémoire » avoid?', 'Selon le second paragraphe, que doit éviter le travail de mémoire ?'),
        [
          b('Intrusive forcing of secrets and soothing nostalgia', 'Forcer les confidences et céder à une nostalgie consolatrice'),
          b('Reading old family letters kept in metal boxes', 'Relire les lettres conservées dans les archives familiales'),
          b('Listening carefully to unspoken gaps between generations', 'Prêter attention aux non-dits entre générations'),
          b('Asking questions about life on the other shore', 'S’interroger sur la vie vécue sur l’autre rive'),
        ],
        {
          explain: b('The text rejects « forcer les coffres » and « céder à une nostalgie consolatrice ».', 'L’auteur refuse l’effraction (« forcer les coffres ») comme l’illusion nostalgique.'),
        },
      ),
      mc(
        P.meaning,
        [
          'S’interroger sur le passé avec lucidité sans l’idéaliser pour se rassurer.',
          'Raconter uniquement les souvenirs heureux de son enfance.',
          'Refuser toute recherche historique sur les migrations.',
          'Publier des archives privées sans demander l’avis des proches.',
        ],
        {
          fr: 'Que signifie « faire œuvre de mémoire sans céder à la nostalgie consolatrice » ?',
          explain: b('Lucid remembrance faces gaps and wounds honestly without sugarcoating them into comfort.', 'Faire œuvre de mémoire lucide refuse d’enjoliver le passé pour se consoler.'),
        },
      ),
      pairs(
        P.match,
        [
          ['par pudeur', b('out of restraint / delicacy', 'par réserve et discrétion')],
          ['relever de', b('to stem from / belong to', 'dépendre de, s’expliquer par')],
          ['combler une lacune', b('to fill a gap', 'suppléer à un manque')],
          ['l’oubli sélectif', b('selective forgetting', 'mémoire qui trie et efface')],
          ['farouche', b('fierce / fiercely guarded', 'intense, difficile à apprivoiser')],
        ],
      ),
      gap(
        P.complete,
        'Loin d’___ le passé dans une nostalgie figée, l’essayiste interroge ce qui demeure ___ dans les récits familiaux.',
        [['enfermer'], ['silencieux']],
        {
          choices: [
            ['enfermer', 'libérer', 'oublier'],
            ['silencieux', 'bruyant', 'public'],
          ],
          explain: b('enfermer dans une nostalgie = trap in nostalgia; demeurer silencieux = remain unspoken.', 'On évite d’enfermer le passé et on interroge ce qui reste silencieux.'),
        },
      ),
      ord(
        P.order,
        'Ce qui se dit à demi-mot pèse souvent davantage que les discours officiels.',
        {
          tr: 'What is spoken half-aloud often carries more weight than official speeches.',
          extra: ['néanmoins'],
          explain: b('Ce qui se dit à demi-mot = subject clause; pèse davantage que = carries more weight than.', 'La proposition sujet « Ce qui se dit à demi-mot » précède « pèse souvent davantage que… ».'),
        },
      ),
      trap(
        b('Nuance trap: pudeur vs honte', 'Faux ami conceptuel : pudeur et honte'),
        b(
          'In C1 cultural prose, **la pudeur** is not shame (**la honte**) and not prudishness alone: it names dignified restraint, holding back painful or intimate truths out of respect or protection. Misreading *pudeur* as *honte* reverses the ethical portrait of a witness.',
          'Dans les essais C1, **la pudeur** ne signifie pas **la honte** : elle désigne une retenue digne, le choix de taire une douleur intime par respect ou souci de protection.',
        ),
      ),
    ],
    [
      b('en creux = read through what is absent or omitted rather than stated directly.', 'en creux = perceptible à travers les manques et les non-dits.'),
      b('la pudeur designates dignified emotional restraint, not shame (la honte).', 'la pudeur désigne une retenue digne et protectrice, distincte de la honte.'),
      b('relever de + noun means “to stem from / fall under the category of”.', 'relever de + nom signifie s’expliquer par ou appartenir à un registre.'),
    ],
    [
      ['le mutisme', b('stubborn / prolonged silence', 'silence prolongé et fermé')],
      ['la pudeur', b('dignified restraint', 'réserve délicate sur l’intime')],
      ['en creux', b('implicitly / through absence', 'de manière indirecte, par le vide')],
      ['à demi-mot', b('half-spoken / by hints', 'à mots couverts, sans tout dire')],
      ['la filiation', b('lineage / generational link', 'lien de transmission entre générations')],
    ],
  ),

  lesson(
    C,
    3,
    ['francophone-essays-city-commons', 'essais-francophones-ville-communs'],
    b('Cities, commons & civic critique', 'Villes, communs et critique sociale'),
    b('Follow contemporary essays from across the Francophonie on urban space, privatisation, and civic life.', 'Suivre les essais actuels sur l’espace urbain, la privatisation et les biens communs.'),
    [
      b('Decode social-critique idioms: à l’aune de, les communs, and éroder le lien civique', 'Maîtriser le lexique critique : à l’aune de, les communs, éroder le lien civique'),
      b('Contrast market logic with civic hospitality in urban chronicles', 'Opposer logique marchande et hospitalité civique dans les chroniques urbaines'),
      b('Draft a C1 critical response weighing an essayist’s urban argument', 'Rédiger un paragraphe critique C1 évaluant la thèse d’un essai contemporain'),
    ],
    13,
    [
      card(
        b('Reading urban & ecological chronicles', 'Décoder la critique urbaine francophone'),
        b(
          'Across West Africa, Europe, and Québec, essayists scrutinise how public squares, cafés, and green belts are redesigned. Notice key critical idioms: **à l’aune de** (measured by the yardstick of), **insensiblement** (imperceptibly, bit by bit), **feutré** (quiet/discreet, often hiding a hard policy), and **les communs** (shared civic spaces or resources).',
          'D’Abidjan à Bruxelles ou Montréal, les essayistes observent la transformation des places et des quartiers. Repérez **à l’aune de** (mesuré selon le critère de), **insensiblement** (peu à peu, sans qu’on s’en aperçoive), **feutré** (discret mais réel) et **les communs**.',
        ),
        {
          ex: [
            ['Tout est désormais évalué à l’aune de la rentabilité.', 'Everything is now judged by the yardstick of profitability.'],
            ['Cette privatisation feutrée modifie nos habitudes sans bruit.', 'This quiet privatisation reshapes our habits noiselessly.'],
          ],
        },
      ),
      flash(
        b('Civic & urban essay vocabulary', 'Lexique de la ville et des communs'),
        [
          ['à l’aune de', b('by the measure / standard of', 'selon le critère exclusif de')],
          ['insensiblement', b('imperceptibly / gradually', 'progressivement, presque sans y penser')],
          ['feutré', b('muted / discreet / stealthy', 'discret, sans éclat apparent')],
          ['éroder', b('to erode / wear away', 'user, affaiblir peu à peu')],
          ['les communs', b('shared public commons', 'ressources partagées hors logique marchande')],
        ],
      ),
      doc(
        ESSAY_VILLE,
        b('What concrete change does the essayist critique in cities from Dakar to Marseille?', 'Quelle évolution concrète l’essayiste critique-t-il de Dakar à Marseille ?'),
        [
          b('Segmented benches and commercial terraces turning passersby into paying customers', 'Des bancs segmentés et des terrasses qui transforment le passant en client'),
          b('The lack of cafés and restaurants in historic city centres', 'Le manque de cafés et de restaurants dans les centres-villes'),
          b('The decision to make public transport free for all residents', 'La gratuité des transports publics décidée par les municipalités'),
          b('A decline in tourist visits to coastal Mediterranean ports', 'Une baisse de la fréquentation touristique sur le littoral'),
        ],
        {
          explain: b('The text links « bancs segmentés » and « terrasses marchandes » to turning « le passant en simple consommateur ».', 'L’article montre comment bancs segmentés et terrasses restreignent l’usage gratuit de la place publique.'),
        },
      ),
      doc(
        ESSAY_VILLE,
        b('Why does the author say this trend is « loin d’être un détail esthétique »?', 'Pourquoi l’auteur affirme-t-il que ce phénomène est « loin d’être un détail esthétique » ?'),
        [
          b('Because excluding non-buyers weakens free civic encounter and hospitality', 'Parce qu’empêcher de s’asseoir sans payer affaiblit le lien civique et l’accueil'),
          b('Because segmented benches match modern architectural trends poorly', 'Parce que le mobilier urbain manque simplement d’harmonie visuelle'),
          b('Because café owners struggle to pay municipal terrace fees', 'Parce que les restaurateurs peinent à régler les taxes municipales'),
          b('Because tourists prefer sitting inside museums rather than squares', 'Parce que les visiteurs préfèrent rester à l’intérieur des musées'),
        ],
        {
          explain: b('He concludes that losing free seating erodes « le lien civique » and the city’s « fonction première d’accueil gratuit ».', 'Pour l’auteur, il s’agit d’un enjeu politique touchant à l’hospitalité gratuite de la ville.'),
        },
      ),
      sort(
        b('Sort each phrase into Market privatisation or Civic commons.', 'Classez : logique marchande ou logique des communs ?'),
        [b('Market privatisation', 'Logique marchande'), b('Civic commons', 'Logique des communs')],
        [
          ['Rentabilité immédiate de chaque mètre carré', 0],
          ['Rencontre imprévue et gratuite', 1],
          ['Passant réduit au statut de consommateur', 0],
          ['Espace ouvert sans obligation d’achat', 1],
          ['Privatisation feutrée des trottoirs', 0],
          ['Hospitalité urbaine accessible à tous', 1],
        ],
      ),
      gap(
        P.complete,
        'Encore faut-il concevoir le quartier non comme un simple lieu de ___, mais comme un bien ___ ouvert à tous.',
        [['passage'], ['commun']],
        {
          choices: [
            ['passage', 'mémoire', 'silence'],
            ['commun', 'fermé', 'privé'],
          ],
          explain: b('lieu de passage = mere transit corridor; bien commun = shared civic good.', 'L’opposition porte entre simple lieu de passage (ou de consommation) et bien commun ouvert.'),
        },
      ),
      dlg(
        b('After a public lecture in Montréal', 'À la sortie d’une conférence à Montréal'),
        b('Nadia and Sami discuss the urban commons essay over coffee.', 'Nadia et Sami commentent l’essai sur les biens communs autour d’un café.'),
        [['Nadia', 'f'], ['Sami', 'm']],
        [
          [0, 'Ce qui m’a frappée dans sa conférence, c’est l’expression « privatisation feutrée ». Tu as trouvé son constat juste ?', 'What struck me in her talk was the phrase “quiet privatisation”. Did you find her observation accurate?'],
          [1, {
            options: [
              'Oui, tout à fait : dès qu’on retire les bancs publics, l’espace n’est plus pensé à l’aune de l’accueil gratuit.',
              'Non, elle a dit que les terrasses gratuites manquaient d’esthétique.',
              'Je crois surtout qu’elle voulait interdire les cafés en ville.',
            ],
            explain: b('Sami connects removing public benches with measuring space by profit rather than free hospitality.', 'Sami relie directement la disparition des bancs à la perte d’hospitalité gratuite.'),
          }],
          [0, 'Et puis son parallèle entre Dakar et Marseille montre bien que le débat dépasse un seul pays.', 'And her parallel between Dakar and Marseille shows the debate goes well beyond one country.'],
          [1, {
            options: [
              'Exactement : c’est toute la force de ces essais francophones qui confrontent nos villes à distance.',
              'C’est dommage, car elle n’a parlé que d’un seul quartier parisien.',
              'Oui, mais elle ignore complètement le rôle des places publiques.',
            ],
            explain: b('Cross-Francophone comparison reveals shared urban stakes across continents.', 'La comparaison transversale entre villes francophones élargit la portée de l’essai.'),
          }],
        ],
      ),
      write(
        b('Write a C1 critical response', 'Rédigez une réponse critique C1'),
        b('In 70–105 words, summarise and respond to either the language essay (decentering French) or the urban commons essay. Include at least one C1 concession (non pas que, loin de, or encore faut-il) and one precise idiom (à l’aune de, en creux, décentrement…).', 'En 70 à 105 mots, résumez puis commentez au choix l’essai sur le décentrement du français ou celui sur la ville comme bien commun. Intégrez au moins une concession C1 (non pas que, loin de, encore faut-il) et une locution précise.'),
        70,
        105,
        [
          b('State the essayist’s core thesis accurately without oversimplifying', 'Restituer fidèlement la thèse centrale sans la caricaturer'),
          b('Use a formal C1 concession or condition (non pas que, loin de, encore faut-il)', 'Employer une concession ou condition C1 maîtrisée'),
          b('Offer a reasoned critical perspective or concrete nuance', 'Apporter une nuance personnelle argumentée'),
        ],
        'Loin de condamner toute activité commerciale en ville, l’essayiste montre que l’espace public ne saurait être jugé à la seule aune de sa rentabilité immédiate. Non pas que les terrasses nuisent par principe à la vie de quartier ; encore faut-il préserver des lieux gratuits où l’on puisse s’asseoir et demeurer sans consommer. À défaut, la privatisation feutrée des places finit par éroder le lien civique et par exclure insensiblement les habitants les plus fragiles.',
      ),
      tip(
        b('C1 Reading Strategy: Map the arc before zooming in', 'Stratégie C1 : cartographier le mouvement d’ensemble'),
        b(
          'Before tackling vocabulary details in a C1 essay, identify three anchors: 1) **geographic/cultural anchorage** (where the author speaks from), 2) **conceded counter-view** (*certes, non pas que*), and 3) **normative pivot** (*encore faut-il, loin de*). Once those three joints are clear, even dense abstract paragraphs fall into place.',
          'Face à un essai C1, repérez d’abord trois appuis : 1) **l’ancrage culturel** de la voix, 2) **l’objection concédée** (*certes, non pas que*), 3) **le pivot de thèse** (*encore faut-il, loin de*). L’architecture de la page devient aussitôt lisible.',
        ),
      ),
    ],
    [
      b('à l’aune de = judged/measured by the standard of.', 'à l’aune de = mesuré à l’étalon de, selon le critère de.'),
      b('insensiblement = gradually/imperceptibly; feutré = discreet yet consequential.', 'insensiblement = imperceptiblement ; feutré = feutré, discret sans perdre son impact.'),
      b('Map concession pivots before translating individual words in C1 cultural prose.', 'Repérez les charnières de concession avant de déchiffrer chaque mot isolé.'),
    ],
    [
      ['à l’aune de', b('measured by the yardstick of', 'selon le critère de')],
      ['insensiblement', b('imperceptibly / bit by bit', 'progressivement sans y prêter garde')],
      ['feutré', b('quiet / discreet / understated', 'discret, sans bruit apparent')],
      ['éroder', b('to erode / wear down', 'affaiblir peu à peu')],
      ['les communs', b('civic commons / shared resources', 'biens partagés accessibles à tous')],
    ],
  ),
];

export default lessons;
