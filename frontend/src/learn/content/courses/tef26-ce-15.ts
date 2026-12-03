import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Targeted at C1 candidates aiming for NCLC 9-10 on the modernized 2026 TEF Compréhension écrite (40 questions in 60 minutes, free navigation, zero penalty), this course tackles dense analytical essays on generative AI, the productivity paradox, decarbonized industrial transitions, and algorithmic labor. You will unpack abstract nominalizations, concessive C1 connectors (nonobstant, quand bien même), and implicit theses at high reading speed.',
    'Destiné aux candidats C1 visant le NCLC 9-10 au TEF Compréhension écrite modernisé (40 questions en 60 minutes, navigation libre, zéro point négatif), ce cours porte sur des essais exigeants consacrés à l’intelligence artificielle générative, au paradoxe de la productivité, à la transition climatique et aux mutations du travail. Vous apprendrez à décrypter nominalisations abstraites, charnières concessives (nonobstant, quand bien même) et thèses implicites.',
  ),
  outcomes: [
    b('Synthesize dense C1 essays on generative AI verification overhead, tacit knowledge erosion, and productivity gaps', 'Analyser des essais C1 denses sur le coût de vérification de l’IA, l’érosion du savoir tacite et le paradoxe de la productivité'),
    b('Decode climate-economics arguments on the rebound effect (effet rebond), structural sobriety, and just transitions', 'Décoder les arguments d’économie climatique sur l’effet rebond, la sobriété structurelle et la transition juste'),
    b('Parse C1 concessive and conditional hinges (quand bien même, nonobstant, pour peu que, loin s’en faut) accurately', 'Maîtriser les charnières concessives et hypothétiques de niveau C1 (quand bien même, nonobstant, pour peu que, loin s’en faut)'),
    b('Interpret abstract metaphors and multi-factor policy tradeoffs under strict 55-to-65-second exam timers', 'Interpréter métaphores analytiques et arbitrages complexes en 55 à 65 secondes par question'),
  ],
};

const DOC_ESSAI_IA_SOLOW: Doc = {
  look: 'article',
  title: b('Productivité et IA générative : le retour du paradoxe de Solow', 'Productivité et IA générative : le retour du paradoxe de Solow'),
  source: b('Revue Économie et Travail 2026', 'Revue Économie et Travail 2026'),
  text: 'L’enthousiasme suscité par les assistants conversationnels masque un constat plus nuancé dans les comptes des entreprises. Si la rédaction d’un premier jet s’accélère indéniablement, l’ensemble de la chaîne productive ne progresse pas dans les mêmes proportions, loin s’en faut.\n\nEn effet, le gain de temps initial se voit souvent grignoté par le coût cognitif de vérification : relire des synthèses plausibles mais parfois inventées, réconcilier des formats hétérogènes et sécuriser la confidentialité des requêtes mobilisent les cadres les plus expérimentés, différant la traduction macroéconomique de ces outils tant que les processus métiers ne sont pas refondus.',
};

const DOC_ESSAI_SAVOIR_TACITE: Doc = {
  look: 'page',
  title: b('Automatisation des tâches juniors : la menace sur le savoir tacite', 'Automatisation des tâches juniors : la menace sur le savoir tacite'),
  source: b('Cahiers des Ressources Humaines', 'Cahiers des Ressources Humaines'),
  text: 'À court terme, confier à des modèles génératifs la synthèse documentaire, le débogage courant ou le tri de contrats séduit les directions désireuses de comprimer la masse salariale d’entrée.\n\nOr cette rationalisation recèle une contradiction de moyen terme : c’est précisément en exécutant ces tâches subalternes mais formatrices que les débutants acquéraient le jugement critique et le savoir tacite indispensables pour superviser, dix ans plus tard, des systèmes automatisés dont ils risquent désormais de ne plus comprendre les failles.',
};

const DOC_ESSAI_JEVONS_IA: Doc = {
  look: 'article',
  title: b('Efficacité énergétique et centres de données : l’ombre du paradoxe de Jevons', 'Efficacité énergétique et centres de données : l’ombre du paradoxe de Jevons'),
  source: b('Dossier Climat et Numérique 2026', 'Dossier Climat et Numérique 2026'),
  text: 'Quand bien même les nouveaux processeurs dédiés à l’intelligence artificielle consomment trois fois moins d’électricité par requête qu’en 2023, la facture énergétique totale du secteur continue de grimper.\n\nOn retrouve ici le classique effet rebond mis en évidence par Jevons dès le XIXe siècle : chaque baisse du coût marginal d’un calcul encourage l’intégration de requêtes automatisées dans des usages jadis anodins, de la recherche web ordinaire aux réunions résumées par défaut, annulant les économies unitaires à défaut d’une discipline de sobriété sur les volumes traités.',
};

const DOC_RAPPORT_TRANSITION_JUSTE: Doc = {
  look: 'page',
  title: b('Transition juste : entre réindustrialisation verte et acceptabilité sociale', 'Transition juste : entre réindustrialisation verte et acceptabilité sociale'),
  source: b('Institut des Politiques Publiques', 'Institut des Politiques Publiques'),
  text: 'Nonobstant l’urgence climatique reconnue dans les enquêtes d’opinion, la fiscalité carbone uniforme bute régulièrement sur une asymétrie territoriale : elle pèse lourdement sur les ménages périurbains captifs de l’automobile avant même que les alternatives collectives ne soient livrées.\n\nInversement, concentrer les subventions industrielles sur les seules usines de batteries neuves sans financer la reconversion qualifiante des sous-traitants thermiques expose des bassins ouvriers entiers au déclassement, transformant des actifs industriels historiques en coûts échoués socialement explosifs.',
};

const DOC_ESSAI_MANAGEMENT_ALGO: Doc = {
  look: 'article',
  title: b('Le pilotage algorithmique du travail : flexibilité promise, autonomie rognée', 'Le pilotage algorithmique du travail : flexibilité promise, autonomie rognée'),
  source: b('Sociologie du Travail Contemporain', 'Sociologie du Travail Contemporain'),
  text: 'Dans la livraison urbaine comme dans certains entrepôts automatisés, le discours managérial célèbre l’absence de contremaître direct et la souplesse des créneaux choisis sur application.\n\nÀ l’aune de l’observation de terrain, cette apparente liberté s’accompagne toutefois d’une prescription minutée des gestes et d’une notation opaque en temps réel : l’opérateur perd son pouvoir d’agir sur l’organisation concrète de son rythme, subissant une subordination algorithmique d’autant plus contraignante qu’elle se dissimule sous le vocabulaire de l’indépendance.',
};

const DOC_ESSAI_METIERS_SOIN: Doc = {
  look: 'page',
  title: b('Polarisation de l’emploi : l’angle mort des métiers du lien et du soin', 'Polarisation de l’emploi : l’angle mort des métiers du lien et du soin'),
  source: b('Observatoire des Mutations Professionnelles', 'Observatoire des Mutations Professionnelles'),
  text: 'À mesure que les logiciels cognitifs absorbent une part croissante des tâches administratives intermédiaires, le marché du travail tend à se scinder entre des fonctions d’expertise abstraite très rémunérées et des emplois d’accompagnement physique non délocalisables.\n\nSi les métiers du soin aux personnes âgées ou de la petite enfance résistent par nature à l’automatisation, leur utilité sociale élevée demeure paradoxalement déconnectée de leur reconnaissance salariale, nourrissant une pénurie chronique de vocation malgré le vieillissement démographique.',
};

const DOC_TRIBUNE_TEMPS_TRAVAIL: Doc = {
  look: 'article',
  title: b('Réduction du temps de travail et intensification : un gain ambigu', 'Réduction du temps de travail et intensification : un gain ambigu'),
  source: b('Tribune Santé au Travail', 'Tribune Santé au Travail'),
  text: 'Présenter la réduction hebdomadaire du temps de présence grâce aux gains d’automatisation comme un progrès sanitaire automatique relève d’une lecture incomplète.\n\nPour peu que les objectifs quantitatifs demeurent inchangés sur quatre jours au lieu de cinq sans embauche compensatoire, la compression des délais entraîne une densification pénible des tâches, privant les salariés des temps informels de respiration et d’entraide qui protègent précisément contre l’épuisement professionnel.',
};

const DOC_ESSAI_SOVEREIGNTY_CLIMATE: Doc = {
  look: 'article',
  title: b('Métaux critiques et décarbonation : déplacer la dépendance ou la réduire ?', 'Métaux critiques et décarbonation : déplacer la dépendance ou la réduire ?'),
  source: b('Géopolitique des Ressources 2026', 'Géopolitique des Ressources 2026'),
  text: 'L’électrification accélérée des flottes automobiles et des réseaux solaires risque de déplacer la vulnérabilité géopolitique des importations d’hydrocarbures vers le raffinage de lithium, de cuivre et de terres rares concentré hors d’Europe et d’Amérique du Nord.\n\nÀ supposer que l’on multiplie les mines domestiques, les délais d’autorisation dépassent souvent la décennie : seule l’articulation entre sobriété dimensionnelle des véhicules, standardisation des batteries démontables et recyclage urbain à haute pureté peut desserrer durablement cet étau minier.',
};

const DOC_ESSAI_ATTENTION_ECO: Doc = {
  look: 'page',
  title: b('Écologie cognitive : quand l’abondance synthétique renchérit le jugement humain', 'Écologie cognitive : quand l’abondance synthétique renchérit le jugement humain'),
  source: b('Essais sur la Culture Numérique', 'Essais sur la Culture Numérique'),
  text: 'Lorsque le coût marginal de production d’un rapport, d’une image ou d’une note de synthèse tend vers zéro grâce aux modèles génératifs, l’attention humaine devient la ressource véritablement rare.\n\nPar un renversement économique inattendu, plus les flux textuels se saturent de contenus génériques lisses et plausibles, plus la valeur de la lecture lente, de la source vérifiée sur le terrain et d’une parole singulière assumant sa responsabilité augmente dans les organisations.',
};

const C = 'tef26-ce-15';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-15-l1-ai-productivity-paradox', 'tef26-ce-15-l1-ia-et-paradoxe-productivite'],
    b('AI & the productivity paradox in dense essays', 'L’IA et le paradoxe de la productivité dans les essais C1'),
    b('Unpack dense C1 analytical prose explaining why faster individual drafting does not automatically produce organization-wide productivity or long-term talent pipelines.', 'Décrypter des essais C1 montrant pourquoi l’accélération de la rédaction individuelle ne produit pas automatiquement de gains globaux ni de relève qualifiée.'),
    [
      b('Decode C1 nominalizations (coût cognitif de vérification, masse salariale d’entrée, savoir tacite)', 'Décoder les nominalisations abstraites de niveau C1 (coût cognitif, savoir tacite, masse salariale)'),
      b('Trace counter-intuitive paradoxes ("gain initial grignoté", "contradiction de moyen terme")', 'Suivre un paradoxe analytique du gain à court terme au blocage structurel'),
      b('Spot C1 emphasis and reversal markers (loin s’en faut, or, indéniablement… mais)', 'Repérer les charnières C1 de renversement et d’insistance (loin s’en faut, or)'),
    ],
    12,
    [
      exam(
        b('TEF C1 Reading for NCLC 9-10 (Q33-40 zone)', 'TEF CE niveau C1 pour viser le NCLC 9-10 (zone Q33-40)'),
        b(
          'In the hardest items of the modernized **TEF CE** (40 questions in 60 minutes, free navigation, zero penalty), passages come from **analytical essays and policy journals**. Sentences stack **abstract noun phrases** (`le coût cognitif de vérification`), **paradoxical reversals** (`loin s’en faut`, `or cette rationalisation recèle…`), and **implicit causal chains**. Never match isolated buzzwords: match the **exact logical tension**!',
          'Dans les questions les plus sélectives du **TEF CE** modernisé (40 questions en 60 minutes, navigation libre, sans point négatif), les textes proviennent d’**essais socioéconomiques**. Les phrases condensent **groupes nominaux abstraits**, **paradoxes** (`loin s’en faut`, `or cette rationalisation recèle…`) et **chaînes de conséquences implicites**. Ne cherchez jamais un mot isolé : vérifiez la **tension logique exacte** !',
        ),
      ),
      card(
        b('C1 Nominalization & Essay Architecture', 'Nominalisations abstraites et architecture C1'),
        b(
          'Translate compact C1 noun blocks into plain cause-and-effect actions while scanning:',
          'Traduisez mentalement les groupes nominaux compacts en mécanismes concrets :',
        ),
        {
          ex: [
            ['le coût cognitif de vérification', b('mental effort and senior time spent fact-checking AI drafts', 'temps et attention mobilisés par les cadres pour contrôler les textes générés')],
            ['la compression de la masse salariale d’entrée', b('cutting entry-level junior hiring budgets', 'réduction des embauches de jeunes débutants')],
            ['l’érosion du savoir tacite', b('gradual loss of hands-on judgment built through practice', 'perte progressive du savoir-faire pratique acquis par l’expérience')],
            ['loin s’en faut', b('far from it / not by a long shot (strong negation)', 'il s’en faut de beaucoup (démenti catégorique de ce qui précède)')],
          ],
        },
      ),
      flash(
        b('C1 AI & productivity essay lexicon', 'Lexique C1 des essais sur l’IA et la productivité'),
        [
          ['loin s’en faut', b('far from it / nowhere close', 'pas du tout dans ces proportions, il s’en faut de beaucoup')],
          ['être grignoté par', b('to be steadily eaten away / eroded by', 'être peu à peu absorbé ou réduit par')],
          ['le savoir tacite', b('tacit hands-on judgment uncodified in manuals', 'expérience pratique difficile à formuler dans un manuel')],
          ['une contradiction de moyen terme', b('a medium-term structural tension/contradiction', 'effet pervers qui apparaît après quelques années')],
          ['à l’aune de', b('measured against / in light of', 'en prenant comme critère d’évaluation')],
          ['différer (un effet)', b('to postpone / delay an outcome', 'retarder dans le temps l’apparition d’un résultat')],
        ],
      ),
      doc(
        DOC_ESSAI_IA_SOLOW,
        b('Why do AI drafting gains fail to translate rapidly into company-wide productivity according to this essay?', 'Pourquoi le gain de temps sur les premiers jets ne se traduit-il pas aussitôt en productivité globale selon cet essai ?'),
        [
          b('Because experienced managers spend substantial mental effort fact-checking plausible errors, harmonizing formats, and securing data while workflows remain unchanged.', 'Parce que les cadres expérimentés consacrent du temps à vérifier d’éventuelles inventions, harmoniser les formats et sécuriser les requêtes sans refonte des processus.'),
          b('Because conversational assistants fail to accelerate first-draft writing in any department.', 'Parce que les assistants conversationnels n’accélèrent même pas la rédaction des premiers jets.'),
          b('Because senior managers prefer banning all digital tools rather than reading summaries.', 'Parce que les cadres refusent par principe de relire toute synthèse numérique.'),
          b('Because companies already redesigned every workflow before launching AI tools.', 'Parce que les entreprises avaient déjà entièrement refondu leurs processus avant l’IA.'),
        ],
        {
          explain: b('"Loin s’en faut" denies proportional firm-wide gains: verification overhead ("coût cognitif de vérification"), format reconciliation, confidentiality checks, and un-redesigned workflows absorb initial savings.', 'Le gain initial est « grignoté » par le contrôle des erreurs plausibles, l’harmonisation des formats, la confidentialité et l’absence de refonte des processus.'),
        },
      ),
      doc(
        DOC_ESSAI_SAVOIR_TACITE,
        b('What medium-term risk does automating junior entry-level work create for organizations?', 'Quel risque à moyen terme l’automatisation des tâches de débutants crée-t-elle pour les entreprises ?'),
        [
          b('Future senior staff may lack the critical judgment and tacit knowledge once learned by doing basic tasks, leaving them unable to spot AI flaws.', 'Les futurs cadres risquent de manquer du jugement critique et du savoir tacite acquis dans les tâches de base, devenant incapables de déceler les failles des systèmes.'),
          b('Entry-level salaries immediately double when junior tasks are automated.', 'Les salaires d’entrée doublent immédiatement lorsque les tâches simples sont automatisées.'),
          b('Generative models permanently eliminate the need for human supervision within ten years.', 'Les modèles génératifs suppriment définitivement tout besoin de supervision humaine d’ici dix ans.'),
          b('Senior managers learn faster by outsourcing debugging to outside contractors.', 'Les cadres supérieurs apprennent plus vite en confiant le débogage à des sous-traitants.'),
        ],
        {
          explain: b('Paragraph 2 exposes the paradox ("Or cette rationalisation recèle une contradiction de moyen terme"): entry-level tasks look expendable now, yet serve as the training ground for future human supervisors.', 'Le paradoxe réside dans la formation : ces tâches « subalternes mais formatrices » bâtissaient le jugement critique indispensable dix ans plus tard.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('No, company-wide productivity improves nowhere near as much as drafting speed.', 'Non, la productivité globale progresse beaucoup moins vite, il s’en faut de beaucoup.'),
          b('Yes, every department matches the speed gain of the first draft.', 'Oui, chaque service progresse exactement dans les mêmes proportions.'),
          b('Employees have already moved too far away from their office.', 'Les salariés travaillent désormais beaucoup trop loin de l’entreprise.'),
          b('Managers wish to speed up the workflow even more.', 'Les dirigeants souhaitent aller encore plus vite dès demain.'),
        ],
        {
          fr: 'Dans DOC_ESSAI_IA_SOLOW, que signifie exactement la clausule « loin s’en faut » en fin de paragraphe 1 ?',
          explain: b('"Loin s’en faut" (literally "far is missing from it") is an elevated C1 negation meaning "far from it / not by a long shot".', '« Loin s’en faut » est une tournure soutenue signifiant « pas du tout, il s’en faut de beaucoup ».'),
        },
      ),
      sort(
        b('Sort each element into Short-term apparent gain or Hidden C1 structural cost.', 'Classez : Gain apparent à court terme ou Coût structurel caché (C1).'),
        [b('Short-term apparent gain', 'Gain apparent à court terme'), b('Hidden C1 structural cost', 'Coût structurel caché')],
        [
          ['Accélération rapide d’un premier jet', 0],
          ['Coût cognitif de vérification par les cadres', 1],
          ['Compression immédiate des coûts d’entrée', 0],
          ['Érosion progressive du savoir tacite chez les recrues', 1],
          ['Tri rapide d’extraits documentaires courants', 0],
          ['Incapacité future à repérer les failles automatisées', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['loin s’en faut', b('far from it / nowhere near', 'il s’en faut de beaucoup (démenti soutenu)')],
          ['grignoter un gain', b('to eat away / erode an advantage', 'réduire progressivement un avantage obtenu')],
          ['un savoir tacite', b('unwritten judgment gained through practice', 'compétence pratique non codifiée dans les règles')],
          ['receler une contradiction', b('to harbor / conceal a contradiction', 'contenir de façon cachée une tension interne')],
          ['différer un effet', b('to delay / postpone an impact', 'reporter l’effet dans le temps')],
        ],
      ),
      gap(
        P.completeText,
        'Les gains initiaux sont souvent ___ par la charge de vérification, ___ s’en faut qu’ils se traduisent aussitôt en croissance ; surtout, supprimer les tâches formatrices menace le ___ tacite des futures recrues.',
        [['grignotés'], ['loin'], ['savoir']],
        {
          choices: [
            ['grignotés', 'différés', 'refondus'],
            ['loin', 'or', 'jadis'],
            ['savoir', 'jet', 'tri'],
          ],
          explain: b('Grignotés (eroded), loin s’en faut que (far from it that), savoir tacite (tacit knowledge).', 'Gains grignotés par la vérification, loin s’en faut, menace sur le savoir tacite.'),
        },
      ),
      ord(
        P.order,
        'Cette rationalisation apparente recèle une contradiction majeure à moyen terme.',
        {
          tr: b('This apparent streamlining conceals a major medium-term contradiction.', 'Cette rationalisation apparente recèle une contradiction majeure à moyen terme.'),
          extra: ['toujours'],
          explain: b('Subject (Cette rationalisation apparente) + verb (recèle) + object (une contradiction majeure) + horizon (à moyen terme).', 'Verbe C1 clé : « receler » (contenir de manière dissimulée).'),
        },
      ),
      conj(
        'induire',
        b('Present tense (indicating unintended consequences or bias)', 'Présent (induire un effet ou une erreur)'),
        [
          ['j’', 'induis'],
          ['tu', 'induis'],
          ['il / elle', 'induit'],
          ['nous', 'induisons'],
          ['vous', 'induisez'],
          ['ils / elles', 'induisent'],
        ],
        {
          given: [0, 3],
          explain: b('Verbs in -uire take -s/-s/-t in singular and insert -s- in plural (nous induisons, ils induisent).', 'Modèle de conduire : -s / -s / -t au singulier et -s- au pluriel (nous induisons, ils induisent).'),
        },
      ),
    ],
    [
      b('In C1 AI essays, distinguish local task speed ("premier jet") from system-wide productivity ("ensemble de la chaîne").', 'Dans les essais sur l’IA, distinguez vitesse locale d’une tâche et productivité globale de la chaîne.'),
      b('"Loin s’en faut" strongly negates the claim just cited: never treat the opening statement as the final conclusion.', '« Loin s’en faut » nie fortement l’idée précédente : ne retenez pas la promesse d’ouverture.'),
      b('Spot medium-term paradoxes introduced by "Or": saving money on junior staff today weakens future senior oversight.', 'Repérez les paradoxes introduits par « Or » : économiser sur les débutants fragilise la relève experte.'),
      b('Unpack dense abstract nouns ("coût cognitif de vérification") into who pays the cost (experienced managers).', 'Traduisez les noms abstraits (« coût cognitif de vérification ») pour voir qui assume réellement l’effort.'),
    ],
    [
      ['loin s’en faut', b('far from it', 'pas du tout dans cette mesure')],
      ['grignoter', b('to erode / nibble away', 'réduire peu à peu un bénéfice')],
      ['le savoir tacite', b('tacit practical judgment', 'maîtrise née de l’expérience concrète')],
      ['receler', b('to conceal / harbor within', 'contenir de manière latente')],
      ['différer', b('to delay / defer', 'retarder la concrétisation d’un résultat')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-15-l2-climate-transition-rebound-effect', 'tef26-ce-15-l2-transition-climatique-et-effet-rebond'],
    b('Climate economics, rebound effect & sobriety', 'Économie du climat, effet rebond et sobriété'),
    b('Analyze C1 climate-policy essays balancing unit efficiency vs total volume (Jevons rebound effect) and territorial equity vs stranded industrial assets.', 'Analyser les essais climatiques C1 opposant efficacité unitaire et sobriété globale (effet rebond) ainsi qu’équité territoriale et reconversion.'),
    [
      b('Distinguish unit energy efficiency from total system-wide emission reductions (effet rebond)', 'Distinguer efficacité énergétique unitaire et baisse réelle des volumes globaux (effet rebond)'),
      b('Parse C1 concessive structures (quand bien même, nonobstant, à défaut d’une discipline de)', 'Décoder avec justesse les charnières C1 (quand bien même, nonobstant, à défaut de)'),
      b('Track socioeconomic asymmetry in carbon pricing and industrial retraining ("coûts échoués")', 'Repérer les asymétries sociales de la fiscalité carbone et des coûts échoués industriels'),
    ],
    12,
    [
      trap(
        b('The C1 Techno-Optimism Trap (Unit Gain != Total Drop)', 'Le piège C1 efficacité unitaire = baisse totale'),
        b(
          'C1 climate essays love contrasting **per-unit engineering progress** with **system-wide rebound growth** (*effet rebond*). Even when chips get **3x more efficient per query**, cheaper cost triggers **10x more default queries**, so **total energy climbs**! Never pick an option claiming better efficiency automatically reduces total energy consumption.',
          'Les essais climatiques C1 opposent souvent **progrès technique par unité** et **hausse du volume total** (*effet rebond*). Même quand un processeur consomme **3 fois moins par requête**, la baisse du coût multiplie les usages par défaut, faisant **monter la facture totale** ! N’inférez jamais qu’une meilleure efficacité suffit à réduire la consommation totale.',
        ),
      ),
      tip(
        b('3 High-Yield C1 Concessive & Conditional Hinges', '3 charnières C1 décisives en compréhension écrite'),
        b(
          '• **Quand bien même + indicatif/conditionnel**: *even though / even if* -> grants the strongest possible counter-fact (`Quand bien même les puces consomment 3x moins…`) before refuting its conclusion.\n• **Nonobstant + nom**: *notwithstanding / despite* -> formal C1 equivalent of *malgré* (`Nonobstant l’urgence climatique…`).\n• **À défaut de + nom**: *lacking / in the absence of* -> identifies the missing policy lever without which efficiency gains evaporate.',
          '• **Quand bien même + verbe** : *même si* -> accorde le fait le plus fort à l’adversaire avant de le dépasser.\n• **Nonobstant + nom** : équivalent très soutenu de *malgré* (`Nonobstant l’urgence climatique…`).\n• **À défaut de + nom** : *faute de* -> pointe la condition manquante sans laquelle les gains s’annulent.',
        ),
      ),
      flash(
        b('Climate economics & transition vocabulary', 'Vocabulaire C1 de l’économie climatique'),
        [
          ['l’effet rebond', b('rebound effect (efficiency gains spur higher total usage)', 'hausse d’usage global qui annule l’économie unitaire')],
          ['la sobriété structurelle', b('systemic sufficiency / demand restraint', 'réduction organisée des volumes consommés à la source')],
          ['quand bien même', b('even though / even if (strong concession)', 'même dans l’hypothèse où, bien que')],
          ['nonobstant', b('notwithstanding / despite (formal)', 'en dépit de, malgré')],
          ['un coût échoué', b('stranded asset / sunk economic write-off', 'équipement ou site devenu inutilisable avant amortissement')],
          ['une asymétrie territoriale', b('uneven geographic impact across regions', 'impact très inégal selon le lieu d’habitation')],
        ],
      ),
      doc(
        DOC_ESSAI_JEVONS_IA,
        b('Why does total energy use in the AI data-center sector keep climbing despite processors being three times more efficient per query?', 'Pourquoi la facture énergétique totale du secteur continue-t-elle d’augmenter malgré des processeurs trois fois plus sobres par requête ?'),
        [
          b('Lower marginal computing cost encourages embedding automated queries into everyday routine tasks, wiping out per-unit savings unless volumes are curbed.', 'La baisse du coût marginal encourage l’ajout de requêtes automatisées dans des usages quotidiens ordinaires, annulant le gain unitaire faute de sobriété sur les volumes.'),
          b('Processors made since 2023 consume three times more electricity per individual query.', 'Les processeurs récents consomment trois fois plus d’électricité par requête individuelle.'),
          b('Users have stopped summarizing meetings or running standard web searches.', 'Les utilisateurs ont cessé d’utiliser les résumés de réunions et les recherches en ligne.'),
          b('Jevons’s nineteenth-century law proves energy-efficiency engineers purposefully waste electricity.', 'La loi de Jevons montre que les ingénieurs gaspillent volontairement l’électricité.'),
        ],
        {
          explain: b('Classic Jevons rebound effect: cheaper marginal cost per query expands default usage (routine web search, automatic meeting summaries), erasing unit efficiency without volume sobriety ("à défaut d’une discipline de sobriété").', 'Effet rebond de Jevons : la baisse du coût marginal multiplie les requêtes par défaut et annule l’économie unitaire faute de sobriété sur les volumes.'),
        },
      ),
      doc(
        DOC_RAPPORT_TRANSITION_JUSTE,
        b('Which twin policy pitfall does the "Transition juste" report warn against?', 'Contre quel double écueil politique le rapport sur la transition juste met-il en garde ?'),
        [
          b('Flat carbon taxes squeeze car-dependent outer-suburb households lacking transit, while focusing subsidies solely on new battery plants strands legacy supplier workers.', 'Une taxe carbone uniforme pèse sur les ménages périurbains sans transport collectif, et concentrer les aides sur les seules usines neuves déclasse les sous-traitants thermiques.'),
          b('Public opinion surveys completely reject the urgency of climate action.', 'Les enquêtes d’opinion nient totalement l’urgence de la transition climatique.'),
          b('Outer-suburb households already enjoy comprehensive public transit before carbon taxes begin.', 'Les zones périurbaines disposent déjà de transports collectifs complets avant la taxe carbone.'),
          b('Battery plants employ solely traditional combustion-engine subcontractors without retraining.', 'Les usines de batteries emploient sans reconversion l’ensemble des sous-traitants thermiques.'),
        ],
        {
          explain: b('Two symmetric policy flaws: (1) uniform carbon pricing hits captive peri-urban drivers before transit alternatives arrive; (2) subsidizing only new plants leaves legacy subcontractors as stranded social/industrial losses ("coûts échoués").', 'Double asymétrie : fiscalité uniforme sans alternative pour le périurbain, et subventions exclusives aux usines neuves sans reconversion des sous-traitants.'),
        },
      ),
      mc(
        P.best,
        [
          b('Even acknowledging strong per-unit progress, total demand growth still prevents net savings.', 'Même en reconnaissant un fort progrès unitaire, la hausse de la demande globale empêche toute économie nette.'),
          b('Once hardware efficiency triples, volume sobriety becomes unnecessary.', 'Dès que l’efficacité matérielle triple, toute sobriété devient inutile.'),
          b('Despite public indifference, uniform carbon taxes easily solve regional inequality.', 'Malgré l’indifférence du public, la taxe uniforme supprime les inégalités territoriales.'),
          b('Legacy industrial sites automatically convert into clean battery factories with zero training.', 'Les sites anciens deviennent automatiquement des usines de batteries sans reconversion.'),
        ],
        {
          fr: 'Quelle idée correspond à la logique exprimée par « Quand bien même X diminue par unité, Y continue de croître faute de sobriété » ?',
          explain: b('"Quand bien même" grants X’s strong improvement, yet concludes Y keeps rising due to unrestrained aggregate volume.', '« Quand bien même » concède pleinement la performance unitaire, tout en démontrant que le volume global reste orienté à la hausse.'),
        },
      ),
      gap(
        P.completeText,
        '___ les progrès techniques rapides, l’___ rebond annule les économies unitaires à défaut de ___ ; de même, une taxe uniforme creuse une ___ territoriale.',
        [['Nonobstant'], ['effet'], ['sobriété'], ['asymétrie']],
        {
          choices: [
            ['Nonobstant', 'Inversement', 'Jadis'],
            ['effet', 'coût', 'bassin'],
            ['sobriété', 'facture', 'requête'],
            ['asymétrie', 'reconversion', 'discipline'],
          ],
          explain: b('Nonobstant (despite), effet rebond (rebound effect), à défaut de sobriété (lacking sufficiency), asymétrie territoriale (regional asymmetry).', 'Nonobstant les progrès, effet rebond, à défaut de sobriété, asymétrie territoriale.'),
        },
      ),
      sort(
        b('Sort each climate-policy mechanism into Unit / Narrow Techno-Fix or Systemic / Equity-Focused Approach.', 'Classez : Approche unitaire / partielle ou Approche systémique / équitable.'),
        [b('Unit / Narrow Techno-Fix', 'Approche unitaire / partielle'), b('Systemic / Equity-Focused Approach', 'Approche systémique / équitable')],
        [
          ['Réduire la consommation électrique par requête isolée', 0],
          ['Encadrer le volume global des usages automatisés par défaut', 1],
          ['Appliquer une taxe carbone uniforme sans transport alternatif', 0],
          ['Financer la reconversion qualifiante des sous-traitants historiques', 1],
          ['Subventionner uniquement les usines neuves de batteries', 0],
          ['Déployer des liaisons collectives avant de taxer le périurbain captif', 1],
        ],
      ),
      ord(
        P.order,
        'Quand bien même l’efficacité progresse, la consommation totale continue d’augmenter.',
        {
          tr: b('Even though efficiency improves, total consumption keeps rising.', 'Quand bien même l’efficacité progresse, la consommation totale continue d’augmenter.'),
          extra: ['toujours'],
          explain: b('Concessive clause (Quand bien même l’efficacité progresse,) + main clause (la consommation totale continue d’augmenter.).', 'Remarquez la syntaxe C1 « Quand bien même + indicatif/conditionnel ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['nonobstant', b('notwithstanding / despite', 'malgré, en dépit de')],
          ['un coût échoué', b('stranded asset / unrecoverable investment', 'investissement ou site rendu obsolète avant amortissement')],
          ['captif de l’automobile', b('car-dependent without transit alternatives', 'contraint d’utiliser la voiture faute d’alternative')],
          ['un usage anodin', b('an everyday / trivial routine use', 'pratique courante jugée sans conséquence')],
          ['le déclassement', b('loss of economic status / downward mobility', 'perte de niveau professionnel ou social')],
        ],
      ),
      dict(
        'Nonobstant l’urgence climatique, une taxe uniforme fragilise les ménages périurbains captifs.',
        {
          voice: 'f2',
          hint: b('Check spelling of "Nonobstant", "périurbains", and plural agreement on "captifs".', 'Vérifiez l’orthographe de « Nonobstant » et l’accord « ménages périurbains captifs ».'),
        },
      ),
    ],
    [
      b('Whenever a C1 climate passage cites per-unit efficiency ("par requête"), immediately check total aggregate volume ("facture totale").', 'Dès qu’un essai mentionne un gain par unité (« par requête »), vérifiez aussitôt le volume total (« facture totale »).'),
      b('Read "Quand bien même" and "Nonobstant" as strong C1 concessive hinges preparing a sober structural counter-claim.', 'Lisez « Quand bien même » et « Nonobstant » comme des concessions fortes avant l’objection structurelle.'),
      b('Trace both halves of "just transition" critiques: household mobility captivity AND legacy worker retraining.', 'Repérez les deux volets de la transition juste : mobilité des ménages captifs et reconversion des bassins ouvriers.'),
      b('"À défaut de" marks the missing ingredient (e.g. volume sobriety) whose absence voids technical gains.', '« À défaut de » désigne la condition absente sans laquelle l’innovation reste vaine.'),
    ],
    [
      ['l’effet rebond', b('rebound effect', 'hausse globale de consommation annulant un gain unitaire')],
      ['nonobstant', b('notwithstanding / in spite of', 'malgré (registre soutenu C1)')],
      ['quand bien même', b('even though / even if', 'même dans l’hypothèse où')],
      ['un coût échoué', b('stranded asset / sunk write-off', 'actif industriel déprécié par la transition')],
      ['captif', b('locked-in / lacking alternatives', 'dépendant d’un mode faute d’offre alternative')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-15-l3-algorithmic-labor-fragmentation', 'tef26-ce-15-l3-travail-algorithmique-et-polarisation'],
    b('Algorithmic management, care work & polarization', 'Gestion algorithmique, métiers du soin et polarisation'),
    b('Synthesize C1 sociology of work essays on algorithmic subordination, undervalued care labor, and work-time densification under timed exam rules.', 'Analyser sous chrono des essais C1 de sociologie du travail sur subordination algorithmique, métiers du soin et densification du temps.'),
    [
      b('Expose rhetorical contrasts between managerial "flexibility" claims and real-time algorithmic control', 'Déconstruire l’écart entre rhétorique d’indépendance et contrôle algorithmique minuté'),
      b('Identify why non-automatable care professions face chronic shortages despite rising demographic demand', 'Expliquer pourquoi les métiers du soin peinent à recruter malgré le vieillissement et l’inautomatisabilité'),
      b('Evaluate "work-time reduction vs work densification" nuances in a live C1 seminar dialogue', 'Discuter le paradoxe « semaine réduite contre densification » dans un échange académique'),
    ],
    13,
    [
      exam(
        b('60-second C1 decoding: Discourse vs Observation', 'Décodage C1 en 60 secondes : discours contre terrain'),
        b(
          'C1 labor-sociology essays often open with **corporate or optimistic framing** (*"le discours managérial célèbre…"*, *"présenter la réduction comme un progrès automatique…"*) and then test it **"à l’aune de l’observation de terrain"** or **"pour peu que…"**. Separate the **quoted ideal** from the **author’s structural diagnosis**!',
          'Les essais C1 sur le travail opposent fréquemment le **discours officiel** (*« le discours managérial célèbre… »*, *« présenter la réduction comme automatique… »*) au **constat de terrain** (*« à l’aune de l’observation… »*, *« pour peu que… »*). Séparez toujours la **promesse affichée** du **diagnostic réel** !',
        ),
      ),
      doc(
        DOC_ESSAI_MANAGEMENT_ALGO,
        b('What paradox lies at the heart of algorithmic management in urban delivery and warehouses?', 'Quel paradoxe se trouve au cœur du pilotage algorithmique dans la livraison et les entrepôts ?'),
        [
          b('Behind apparent boss-free flexibility, real-time scoring and timed micro-instructions impose tight subordination disguised as independence.', 'Sous une souplesse apparente sans contremaître, la notation en temps réel et la prescription minutée créent une subordination plus stricte déguisée en indépendance.'),
          b('Algorithmic scheduling eliminates all performance tracking in modern warehouses.', 'La gestion algorithmique supprime toute évaluation des performances en entrepôt.'),
          b('Workers gain full autonomy over their pace because no human supervisor stands nearby.', 'Les opérateurs maîtrisent totalement leur rythme grâce à l’absence de contremaître direct.'),
          b('Independent status guarantees higher hourly pay whenever software assigns slots.', 'Le statut d’indépendant garantit un revenu horaire supérieur à chaque créneau.'),
        ],
        {
          timer: 55,
          explain: b('"Apparente liberté" contrasts with "prescription minutée des gestes" and "notation opaque en temps réel", stripping workers’ agency ("pouvoir d’agir") under independence rhetoric.', 'L’apparence de souplesse masque une subordination algorithmique stricte (gestes minutés, notation opaque) qui prive l’opérateur de son pouvoir d’agir.'),
        },
      ),
      doc(
        DOC_ESSAI_METIERS_SOIN,
        b('What mismatch explains chronic labor shortages in care professions despite immunity to automation?', 'Quel décalage explique la pénurie chronique dans les métiers du soin malgré leur résistance à l’automatisation ?'),
        [
          b('High social value and human presence do not translate into proportional pay recognition as labor polarizes toward abstract high-wage roles.', 'Leur forte utilité sociale ne se traduit pas en reconnaissance salariale à mesure que l’emploi se polarise au profit des fonctions abstraites bien payées.'),
          b('Cognitive software has already automated elderly care and early-childhood nurseries.', 'Les logiciels cognitifs ont déjà automatisé les soins aux aînés et la petite enfance.'),
          b('Demographic aging is steadily shrinking demand for eldercare workers.', 'Le vieillissement démographique réduit rapidement le besoin de personnel de soin.'),
          b('Mid-tier clerical workers automatically transfer into senior care with doubled wages.', 'Les employés administratifs se reconvertissent en masse vers le soin avec un salaire doublé.'),
        ],
        {
          timer: 60,
          explain: b('Mid-tier clerical jobs shrink; high-pay abstract roles soar; non-offshorable care jobs stay needed ("vieillissement démographique") yet face shortages because pay disconnects from social utility ("déconnectée de leur reconnaissance salariale").', 'L’emploi se polarise et le soin, bien qu’inautomatisable, souffre d’un décalage entre utilité sociale et rémunération.'),
        },
      ),
      doc(
        DOC_TRIBUNE_TEMPS_TRAVAIL,
        b('Under what condition can an automation-backed four-day week harm worker health rather than protect it?', 'Dans quelle condition la réduction du temps de présence peut-elle nuire à la santé des salariés plutôt que la protéger ?'),
        [
          b('When output quotas remain unchanged across four days without extra hiring, compressing deadlines and erasing informal breaks and mutual aid.', 'Si les objectifs quantitatifs restent identiques sur quatre jours sans embauche compensatoire, densifiant les tâches au détriment des pauses informelles et de l’entraide.'),
          b('Whenever automation raises hourly productivity in administrative offices.', 'Dès que l’automatisation accroît la productivité horaire dans les bureaux.'),
          b('Only when companies hire additional staff to balance shorter shifts.', 'Uniquement lorsque les entreprises recrutent du personnel supplémentaire pour compenser.'),
          b('Because informal workplace mutual aid increases employee burnout.', 'Parce que l’entraide informelle au travail aggrave l’épuisement professionnel.'),
        ],
        {
          timer: 55,
          explain: b('"Pour peu que les objectifs quantitatifs demeurent inchangés... sans embauche compensatoire" triggers painful work densification ("densification pénible"), erasing informal mutual aid ("entraide") that prevents burnout.', 'Sans baisse d’objectifs ni embauches, la semaine de quatre jours entraîne une densification qui supprime les temps de respiration et d’entraide.'),
        },
      ),
      dlg(
        b('Research seminar on 2026 labor transformations', 'Séminaire de recherche sur les mutations du travail 2026'),
        b('Two researchers, Claire and Yanis, test C1 comprehension of algorithmic control and work densification.', 'Deux chercheurs, Claire et Yanis, confrontent leurs analyses sur contrôle algorithmique et densification.'),
        [['Claire', 'f'], ['Yanis', 'm2']],
        [
          [0, 'Beaucoup d’entreprises soutiennent que les applications donnent enfin aux livreurs la liberté d’organiser leur journée. Comment nuancer ce point dans notre synthèse ?', 'Many firms claim apps finally give couriers freedom to organize their day. How should we qualify this in our brief?'],
          [1, {
            options: [
              'Soulignons que la souplesse horaire s’accompagne d’une notation opaque et d’une prescription minutée qui rognent en réalité leur pouvoir d’agir.',
              'Confirmons que l’absence de chef humain supprime toute forme de subordination professionnelle.',
              'Écrivons que les entrepôts automatisés n’utilisent aucune mesure de rythme en temps réel.',
            ],
            explain: b('Slot flexibility hides algorithmic subordination via opaque real-time scoring and timed gestures.', 'La souplesse affichée masque une subordination algorithmique via notation opaque et gestes minutés.'),
          }],
          [0, 'Et sur la semaine de quatre jours financée par l’IA : suffit-il de réduire le nombre d’heures pour prévenir l’épuisement ?', 'And on an AI-backed four-day week: is cutting hours enough on its own to prevent burnout?'],
          [1, {
            options: [
              'Pas si la charge reste fixe sans embauche compensatoire : on observe alors une densification qui efface les temps informels de récupération et d’entraide.',
              'Oui, réduire d’un jour protège automatiquement la santé quel que soit le volume d’objectifs.',
              'Non, car les pauses informelles entre collègues nuisent toujours à la santé mentale.',
            ],
            explain: b('"Pour peu que les objectifs quantitatifs demeurent inchangés... sans embauche compensatoire", work densification wipes out protective recovery and mutual aid.', 'Sans ajustement des objectifs ni embauches, la densification détruit les marges de respiration protectrices.'),
          }],
        ],
      ),
      dict(
        'La compression des délais entraîne une densification pénible faute d’embauches compensatoires.',
        {
          voice: 'm2',
          hint: b('Watch double-s in "compression" and plural "d’embauches compensatoires".', 'Attention aux deux s de « compression » et au pluriel « d’embauches compensatoires ».'),
        },
      ),
      gap(
        P.completeText,
        'À l’___ de l’observation, cette souplesse ___ masque une subordination stricte ; parallèlement, la ___ des tâches sur quatre jours menace les temps d’___ entre collègues.',
        [['aune'], ['apparente'], ['densification'], ['entraide']],
        {
          choices: [
            ['aune', 'heure', 'issue'],
            ['apparente', 'chronique', 'opaque'],
            ['densification', 'notation', 'polarisation'],
            ['entraide', 'embauche', 'notation'],
          ],
          explain: b('À l’aune de (measured against), souplesse apparente (apparent flexibility), densification des tâches (work intensification), entraide (mutual aid).', 'À l’aune de l’observation, souplesse apparente, densification des tâches, temps d’entraide.'),
        },
      ),
      sort(
        b('Sort each factor into Worker agency / real protection or Algorithmic control / labor strain.', 'Classez : Autonomie / protection réelle ou Contrôle / tension au travail.'),
        [b('Worker agency / real protection', 'Autonomie / Protection réelle'), b('Algorithmic control / labor strain', 'Contrôle / Tension au travail')],
        [
          ['Temps informels de respiration et d’entraide', 0],
          ['Notation opaque et prescription minutée des gestes', 1],
          ['Embauches compensatoires accompagnant la semaine réduite', 0],
          ['Objectifs inchangés comprimés sur quatre journées', 1],
          ['Maîtrise concrète de son propre rythme de travail', 0],
          ['Déconnexion entre utilité sociale du soin et salaire', 1],
        ],
      ),
      ord(
        P.order,
        'Cette souplesse apparente dissimule une subordination algorithmique particulièrement contraignante.',
        {
          tr: b('This apparent flexibility conceals an especially restrictive algorithmic subordination.', 'Cette souplesse apparente dissimule une subordination algorithmique particulièrement contraignante.'),
          extra: ['toujours'],
          explain: b('Subject (Cette souplesse apparente) + verb (dissimule) + object (une subordination algorithmique particulièrement contraignante).', 'Contraste C1 typique entre apparence (« souplesse apparente ») et réalité (« subordination contraignante »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['à l’aune de', b('judged by the yardstick of / in light of', 'mesuré à l’aide d’un critère précis')],
          ['le pouvoir d’agir', b('worker agency / real control over work', 'capacité concrète d’influencer son propre travail')],
          ['rogné', b('pared down / whittled away', 'diminué progressivement dans ses marges')],
          ['une embauche compensatoire', b('offsetting hiring to prevent overload', 'recrutement destiné à absorber la réduction du temps')],
          ['la polarisation de l’emploi', b('split between high-skill abstract and low-pay service jobs', 'écart croissant entre hauts postes abstraits et services peu payés')],
        ],
      ),
      say(
        'Le discours managérial célèbre la souplesse tout en rognant l’autonomie concrète des opérateurs.',
        b('Managerial rhetoric celebrates flexibility while whittling down workers’ concrete autonomy.', 'Le discours managérial célèbre la souplesse tout en rognant l’autonomie concrète des opérateurs.'),
        { tip: b('Keep crisp contrast between "célèbre la souplesse" and "rognant l’autonomie concrète".', 'Marquez l’opposition entre la promesse (« célèbre ») et l’effet réel (« tout en rognant »).'), },
      ),
    ],
    [
      b('Contrast corporate labels ("souplesse", "indépendance") against operational reality ("notation opaque", "gestes minutés").', 'Comparez toujours l’étiquette managériale (« souplesse », « indépendance ») aux mécanismes réels (« notation opaque »).'),
      b('Read "pour peu que + subjunctive" as "provided even slightly that / if only": it flags the tipping point into overload.', '« Pour peu que + subjonctif » introduit la condition suffisante qui bascule vers l’effet négatif.'),
      b('Notice labor-market polarization paradoxes: indispensable human-care jobs resist AI yet remain underpaid.', 'Repérez le paradoxe des métiers du soin : indispensables et inautomatisables, mais sous-valorisés.'),
      b('Watch "d’autant plus contraignante qu’elle se dissimule": the hidden nature of control makes it stronger, not weaker.', 'Dans « d’autant plus X qu’elle se dissimule », l’invisibilité renforce la contrainte au lieu de l’alléger.'),
    ],
    [
      ['à l’aune de', b('measured against', 'en évaluant par rapport à')],
      ['rogner', b('to pare back / erode', 'réduire progressivement l’étendue de')],
      ['le pouvoir d’agir', b('agency / real autonomy', 'capacité réelle de décider et d’agir')],
      ['une densification', b('work-pace intensification', 'concentration accrue de tâches sur un temps plus court')],
      ['non délocalisable', b('impossible to outsource abroad', 'qui exige une présence physique locale')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-15-l4-metaphors-c1-connectors-synthesis', 'tef26-ce-15-l4-metaphores-connecteurs-et-synthese-c1'],
    b('Abstract metaphors, C1 connectors & inference', 'Métaphores abstraites, connecteurs C1 et inférences'),
    b('Decode C1 figurative phrases ("desserrer l’étau minier", "déplacer la dépendance") and economic paradoxes around resources and attention.', 'Interpréter métaphores analytiques (« desserrer l’étau minier », « déplacer la dépendance ») et paradoxes de l’attention au niveau C1.'),
    [
      b('Translate concrete C1 metaphors (étau minier, déplacer la dépendance) into exact geopolitical or economic claims', 'Traduire les métaphores abstraites (étau minier, déplacer la dépendance) en sens économique exact'),
      b('Track double-condition hypotheses ("À supposer que… seule l’articulation entre…")', 'Suivre les raisonnements hypothétiques complexes (« À supposer que… seule l’articulation… »)'),
      b('Explain the inverted scarcity dynamic of AI text abundance raising the value of slow human judgment', 'Comprendre le renversement économique où l’abondance synthétique revalorise l’attention et la vérification'),
    ],
    13,
    [
      tip(
        b('Decoding C1 Hypothetical & Causal Hinges', 'Décoder les charnières hypothétiques et causales C1'),
        b(
          '• **À supposer que + subjonctif**: *even assuming that* -> concedes an ambitious scenario (`À supposer qu’on ouvre des mines…`), then shows why timing/limits still block it (`les délais dépassent la décennie`).\n• **D’autant plus que**: *all the more so because* -> amplifies an existing irony or tension.\n• **Par un renversement inattendu**: signals an inverted economic value curve (what becomes abundant drops in scarcity value; what stays slow/verified becomes premium!).',
          '• **À supposer que + subjonctif** : *même en admettant l’hypothèse* -> montre qu’un scénario optimiste reste bloqué par les délais ou contraintes.\n• **D’autant plus que** : renforce l’intensité d’un paradoxe ou d’une cause.\n• **Par un renversement inattendu** : annonce une inversion de valeur (ce qui abonde se banalise ; le rare vérifié gagne en prix).',
        ),
      ),
      doc(
        DOC_ESSAI_SOVEREIGNTY_CLIMATE,
        b('Why does the essay warn that rapid electrification could merely "shift dependency rather than eliminate it"?', 'Pourquoi l’essai avertit-il qu’une électrification rapide risque seulement de « déplacer la dépendance » ?'),
        [
          b('Because replacing oil imports with lithium, copper, and rare-earth refining concentrated abroad leaves geopolitical vulnerability intact unless size restraint and recycling expand.', 'Parce que substituer aux hydrocarbures le raffinage étranger de lithium, cuivre et terres rares maintient une vulnérabilité géopolitique sans sobriété dimensionnelle et recyclage.'),
          b('Because European and North American mines can all open within six months.', 'Parce que les mines européennes et nord-américaines ouvrent en moins de six mois.'),
          b('Because electric fleets require zero copper, lithium, or rare earths.', 'Parce que les flottes électriques fonctionnent sans cuivre ni lithium.'),
          b('Because urban recycling already supplies 100 % of global battery metals.', 'Parce que le recyclage urbain couvre déjà 100 % des besoins mondiaux.'),
        ],
        {
          timer: 60,
          explain: b('Hydrocarbon import dependence shifts toward foreign mineral refining; even domestic mines take >10 years ("À supposer que..."), so sizing restraint + modular dismantling + pure urban recycling must work together.', 'La dépendance aux hydrocarbures se déplace vers les métaux raffinés à l’étranger ; même avec de nouvelles mines (>10 ans), il faut articuler sobriété dimensionnelle, démontabilité et recyclage.'),
        },
      ),
      doc(
        DOC_ESSAI_ATTENTION_ECO,
        b('What unexpected economic reversal occurs when generative AI floods organizations with cheap text?', 'Quel renversement économique inattendu se produit lorsque l’IA générative inonde les organisations de textes peu coûteux ?'),
        [
          b('Human attention, slow reading, field-verified facts, and accountable individual judgment rise in value as generic synthetic prose loses scarcity.', 'L’attention humaine, la lecture lente, la vérification sur le terrain et une parole responsable prennent de la valeur à mesure que la prose générique abonde.'),
          b('Companies stop caring whether facts in reports have been verified on the ground.', 'Les organisations renoncent à vérifier les sources sur le terrain.'),
          b('Human reading speed doubles automatically when synthetic texts saturate inboxes.', 'La vitesse de lecture humaine double dès que les textes synthétiques saturent les flux.'),
          b('Generic plausible reports become the scarcest resource inside firms.', 'Les rapports génériques plausibles deviennent la ressource la plus rare.'),
        ],
        {
          timer: 60,
          explain: b('Marginal cost of text -> 0, so human attention becomes the scarce asset ("la ressource véritablement rare"), elevating slow reading, field verification, and accountable human voice.', 'Quand le coût marginal d’un texte tend vers zéro, l’attention devient rare et revalorise lecture lente, source vérifiée et responsabilité individuelle.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('To ease lasting geopolitical pressure caused by scarce critical mineral supply chains.', 'Alléger durablement la contrainte géopolitique liée à l’approvisionnement en métaux critiques.'),
          b('To close down all urban recycling facilities in North America.', 'Fermer tous les centres de recyclage urbain en Amérique du Nord.'),
          b('To dig deeper copper mines without safety permits.', 'Creuser des mines de cuivre sans autorisation administrative.'),
          b('To build heavier electric vehicles with larger batteries.', 'Construire des véhicules électriques plus lourds avec de plus grosses batteries.'),
        ],
        {
          fr: 'Dans DOC_ESSAI_SOVEREIGNTY_CLIMATE, que signifie l’image « desserrer durablement cet étau minier » ?',
          explain: b('An "étau" is a tightening vise/pinch; "desserrer cet étau minier" means relieving the strategic supply squeeze through sobriety, modular design, and recycling.', 'Un « étau » serre et contraint ; « desserrer cet étau minier » signifie réduire la dépendance stratégique aux minerais.'),
        },
      ),
      mc(
        P.best,
        [
          b('Even if domestic mines open, decade-long permitting delays prevent mining alone from meeting rapid targets.', 'Même si des mines ouvrent localement, les délais supérieurs à dix ans empêchent la seule extraction de répondre à l’urgence.'),
          b('Mining permits never delay projects beyond one year.', 'Les autorisations minières ne prennent jamais plus d’un an.'),
          b('Domestic mining replaces the need for battery standardization entirely.', 'L’extraction domestique rend inutile la standardisation des batteries.'),
          b('Vehicle weight reduction harms urban mineral recycling.', 'Réduire la taille des véhicules nuit au recyclage des métaux.'),
        ],
        {
          fr: 'Dans DOC_ESSAI_SOVEREIGNTY_CLIMATE, quel rôle joue la phrase commençant par « À supposer que l’on multiplie les mines domestiques… » ?',
          explain: b('"À supposer que" grants domestic mine expansion hypothetically, only to refute it as too slow (>10 years) without sobriety and recycling.', '« À supposer que » concède par hypothèse l’ouverture de mines locales pour montrer aussitôt l’impasse des délais (>10 ans).'),
        },
      ),
      gap(
        P.completeText,
        'À ___ que l’extraction locale s’accélère, ses délais dépassent dix ans : seule la ___ entre sobriété des véhicules et ___ urbain peut desserrer l’___ minier.',
        [['supposer'], ['convergence'], ['recyclage'], ['étau']],
        {
          choices: [
            ['supposer', 'mesure', 'déplacer'],
            ['convergence', 'abondance', 'saturée'],
            ['recyclage', 'raffinage', 'coût'],
            ['étau', 'flux', 'terrain'],
          ],
          explain: b('À supposer que (assuming even that), convergence (articulation/alignment), recyclage urbain (urban mining), étau minier (mineral squeeze).', 'À supposer que, convergence, recyclage urbain, étau minier.'),
        },
      ),
      sort(
        b('Sort each phrase into Condition / Hypothesis (C1) or Paradox / Consequence (C1).', 'Classez : Condition / Hypothèse (C1) ou Paradoxe / Conséquence (C1).'),
        [b('Condition / Hypothesis (C1)', 'Condition / Hypothèse (C1)'), b('Paradox / Consequence (C1)', 'Paradoxe / Conséquence (C1)')],
        [
          ['À supposer que l’on multiplie les mines domestiques', 0],
          ['Par un renversement économique inattendu', 1],
          ['Pour peu que les objectifs demeurent inchangés', 0],
          ['Risque de déplacer la vulnérabilité plutôt que de l’abolir', 1],
          ['Seule l’articulation entre sobriété et recyclage peut…', 0],
          ['Plus les flux se saturent, plus le jugement vérifié s’apprécie', 1],
        ],
      ),
      ord(
        P.order,
        'Plus les contenus synthétiques abondent, plus la lecture critique gagne en valeur.',
        {
          tr: b('The more synthetic content abounds, the more critical reading gains in value.', 'Plus les contenus synthétiques abondent, plus la lecture critique gagne en valeur.'),
          extra: ['jamais'],
          explain: b('Correlative C1 structure: Plus + clause 1, + plus + clause 2 (without "que" or "et").', 'Structure corrélative sans « que » : « Plus…, plus… ».'),
        },
      ),
      conj(
        'requérir',
        b('Present tense (requiring high standards or complex conditions)', 'Présent (requérir une vigilance ou une compétence)'),
        [
          ['je', 'requiers'],
          ['tu', 'requiers'],
          ['il / elle', 'requiert'],
          ['nous', 'requérons'],
          ['vous', 'requérez'],
          ['ils / elles', 'requièrent'],
        ],
        {
          given: [0, 3],
          explain: b('Like acquérir: stem switches to -quièr- in singular and 3rd plural (il requiert, ils requièrent), keeping -quér- in nous requérons / vous requérez.', 'Modèle d’acquérir : alternance -ièr- au singulier et à la 3e du pluriel (il requiert, ils requièrent), mais nous requérons.'),
        },
      ),
      dict(
        'L’abondance de textes lisses renchérit mécaniquement la valeur de la vérification humaine.',
        {
          voice: 'f',
          hint: b('Watch "L’abondance", plural "textes lisses", and circumflex in "renchérit" (Wait: no circumflex! é in renchérit).', 'Attention à « L’abondance », « textes lisses » et « renchérit ».'),
        },
      ),
      say(
        'L’électrification rapide déplace parfois la dépendance plutôt qu’elle ne l’abolit véritablement.',
        b('Rapid electrification sometimes shifts dependency rather than genuinely abolishing it.', 'L’électrification rapide déplace parfois la dépendance plutôt qu’elle ne l’abolit véritablement.'),
        { tip: b('Notice formal expletive "ne" after "plutôt que" ("plutôt qu’elle ne l’abolit") - keep crisp natural pacing!', 'Prononcez avec aisance le « ne » explétif soutenu dans « plutôt qu’elle ne l’abolit ».'), },
      ),
    ],
    [
      b('Translate C1 metaphors ("étau minier", "déplacer la dépendance") into exact policy constraints before reading options.', 'Traduisez chaque métaphore C1 (« étau minier », « déplacer la dépendance ») en réalité concrète avant de comparer les choix.'),
      b('Spot "Plus X…, plus Y…" inverted scarcity arguments across technology and media essays.', 'Repérez la logique « Plus X abonde, plus Y rare prend de la valeur » dans les essais sur le numérique.'),
      b('Remember "À supposer que + subjunctive" grants a best-case scenario only to show its practical limits.', '« À supposer que + subjonctif » accorde l’hypothèse la plus favorable pour mieux en montrer l’insuffisance.'),
      b('In C1 French, formal "ne" after "plutôt que" ("plutôt qu’elle ne l’abolit") does NOT double-negate the verb!', 'Après « plutôt que », le « ne » explétif soutenu n’inverse pas le sens positif du verbe.'),
    ],
    [
      ['desserrer un étau', b('to ease a tight strategic squeeze', 'relâcher une contrainte matérielle ou géopolitique')],
      ['à supposer que', b('even assuming that (hypothetical)', 'en admettant même par hypothèse que')],
      ['renchérir', b('to raise the value / price of', 'augmenter le coût ou la valeur de')],
      ['la sobriété dimensionnelle', b('right-sizing (avoiding oversized vehicles/devices)', 'réduction volontaire de la taille et du poids des équipements')],
      ['une parole singulière', b('a distinct, accountable human voice', 'expression personnelle assumant son point de vue')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-15-l5-tef-assignment', 'tef26-ce-15-l5-devoir-note-tef'],
    b('Graded TEF Assignment: C1 Essays on AI, Climate & Labor', 'Devoir noté type TEF : essais C1 sur l’IA, le climat et le travail'),
    b('Complete a timed C1 TEF Reading assessment across essays on AI copyright, climate insurance, green reshoring, public AI infrastructure, aging workers, water-energy tradeoffs, and a multi-theme capstone.', 'Réussir un devoir noté type TEF C1 chronométré sur droits d’auteur et IA, assurance climatique, réindustrialisation verte, infrastructure publique, vieillissement, eau et synthèse finale.'),
    [
      b('Solve 7 timed C1 analytical essay items in 55-65 seconds each without buzzword matching', 'Résoudre 7 questions chronométrées C1 sans tomber dans le piège des mots-clés isolés'),
      b('Infer authorial theses across multi-variable tradeoffs (climate vs equity, AI vs public sovereignty)', 'Inférer avec justesse la thèse implicite face à des arbitrages économiques ou écologiques complexes'),
      b('Master C1 synthesis linking technological automation, planetary limits, and workplace governance', 'Synthétiser un essai final croisant automatisation, limites planétaires et démocratie au travail'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C1 Essays & High-Level Inference (NCLC 9-10)', 'Devoir noté type TEF : essais C1 et inférences fines (NCLC 9-10)'),
        b(
          '**TEF C1 Exam Rules**: You are now in the **Q33-40 zone** of the modernized 2026 TEF CE (40 Q / 60 min, free nav, zero penalty). Distractors reuse authentic essay vocabulary while twisting **causal direction**, **scope limits**, or **what the author treats as a precondition** (`encore faut-il`, `à défaut de`). Read for **argument structure**!',
          '**Règles du devoir TEF C1** : ces textes reproduisent la zone **Q33-40** du TEF CE 2026 (40 Q en 60 min, navigation libre, zéro point négatif). Les distracteurs reprennent le vocabulaire exact du texte en faussant **sens causal**, **portée** ou **condition préalable** (`encore faut-il`, `à défaut de`). Lisez la **structure logique** !',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('IA générative et création culturelle : le défi d’une rémunération traçable', 'IA générative et création culturelle : le défi d’une rémunération traçable'),
          text: 'Plutôt que d’opposer de façon stérile progrès algorithmique et défense du droit d’auteur, certains juristes proposent d’instaurer une redevance mutualisée sur les modèles commerciaux entraînés à partir d’œuvres protégées.\n\nEncore faut-il éviter qu’un forfait global ne profite qu’aux grands éditeurs déjà dominants : sans critères transparents de répartition pondérés vers les auteurs indépendants et traducteurs, l’outil juridique censé protéger la diversité culturelle risquerait d’accélérer sa concentration.',
        },
        b('What risk does the essay identify inside the proposed pooled copyright fee on commercial AI models?', 'Quel risque interne l’essai signale-t-il dans l’instauration d’une redevance mutualisée sur les modèles commerciaux ?'),
        [
          b('Without transparent distribution rules weighted toward independent authors and translators, a flat fee could enrich major publishers and worsen cultural concentration.', 'Sans critères transparents favorisant auteurs indépendants et traducteurs, un forfait global risque d’enrichir surtout les grands éditeurs et d’accentuer la concentration.'),
          b('Jurists reject any dialogue between algorithmic innovation and copyright law.', 'Les juristes rejettent toute conciliation entre progrès algorithmique et droit d’auteur.'),
          b('A pooled fee automatically guarantees higher income for every independent translator.', 'Une redevance mutualisée garantit automatiquement des revenus accrus à tous les traducteurs.'),
          b('Commercial AI models never use protected cultural works during training.', 'Les modèles commerciaux n’utilisent jamais d’œuvres protégées lors de leur entraînement.'),
        ],
        {
          timer: 55,
          explain: b('"Encore faut-il éviter que..." flags an internal flaw: without transparent weighting toward independents/translators, a blanket fee enriches dominant publishers and speeds up concentration.', '« Encore faut-il éviter que… » avertit qu’un forfait sans clé de répartition transparente profiterait aux grands éditeurs au détriment de la diversité.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Retrait des assureurs en zones inondables : vers une rupture de solidarité ?', 'Retrait des assureurs en zones inondables : vers une rupture de solidarité ?'),
          text: 'Face à la multiplication d’épisodes pluvieux extrêmes, plusieurs assureurs privés révisent leurs grilles actuarielles, majorant fortement les primes voire refusant de couvrir les rez-de-chaussée de vallées vulnérables.\n\nOr, laisser la seule logique marchande trier les territoires risque de vider des centres-bourgs modestes incapables d’emprunter pour rénover. Maintenir une mutualisation nationale n’a cependant de sens durable que si elle s’accompagne d’interdictions fermes de construire en zone rouge et de subventions ciblées de relocalisation.',
        },
        b('Which balanced policy conclusion does this climate-insurance essay defend?', 'Quelle conclusion équilibrée cet essai sur l’assurance climatique défend-il ?'),
        [
          b('Preserving national risk pooling is vital to avoid hollowing out modest towns, provided strict building bans in high-risk zones and relocation grants accompany it.', 'Maintenir une mutualisation nationale évite l’abandon de bourgs modestes, à condition d’y associer des interdictions strictes en zone rouge et des aides à la relocalisation.'),
          b('Purely market-based actuarial pricing strengthens solidarity in modest valley towns.', 'La seule tarification privée selon le risque renforce la solidarité dans les vallées modestes.'),
          b('National insurance pooling should subsidize new residential building inside red flood zones.', 'La mutualisation nationale doit subventionner de nouvelles constructions en zone rouge.'),
          b('Private insurers have lowered premiums across all flood-prone valley neighborhoods.', 'Les assureurs privés ont réduit leurs tarifs dans toutes les zones inondables.'),
        ],
        {
          timer: 60,
          explain: b('Rejects pure market triage (empties modest towns), YET makes national pooling conditional ("n’a cependant de sens durable que si") on strict no-build zones + relocation subsidies.', 'Refuse le tri purement marchand, mais lie la mutualisation nationale (« n’a de sens durable que si ») aux interdictions de bâtir en zone rouge et aux aides au déplacement.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Réindustrialisation décarbonée : le goulet d’étranglement des compétences', 'Réindustrialisation décarbonée : le goulet d’étranglement des compétences'),
          text: 'Attirer des usines de pompes à chaleur ou de matériaux bas carbone au Québec comme en France ne se décrète pas à coups de seuls crédits d’impôt immobiliers.\n\nPlusieurs projets pourtant financés butent aujourd’hui sur une pénurie aiguë de soudeurs qualifiés, d’automaticiens de maintenance et d’ingénieurs thermiciens. À moins d’articuler investissement productif, revalorisation des filières techniques et reconnaissance rapide des diplômes étrangers, les subventions publiques risquent d’alimenter une simple surenchère salariale entre sites voisins sans élargir l’offre industrielle.',
        },
        b('What danger arises when subsidies attract green factories without expanding technical training and credential recognition?', 'Quel écueil menace les subventions industrielles si formation technique et reconnaissance des diplômes ne suivent pas ?'),
        [
          b('Funded plants poach scarce workers from neighboring sites through wage bidding without actually increasing overall industrial capacity.', 'Les sites financés risquent de se disputer les mêmes spécialistes par surenchère salariale sans accroître la capacité industrielle globale.'),
          b('Tax credits automatically train enough welding and thermal-engineering specialists.', 'Les crédits d’impôt immobiliers forment automatiquement assez de soudeurs et d’ingénieurs.'),
          b('Foreign credential recognition reduces the number of maintenance technicians available.', 'La reconnaissance des diplômes étrangers diminue le nombre d’automaticiens disponibles.'),
          b('Low-carbon factories no longer rely on skilled manual or thermal engineering trades.', 'Les usines bas carbone n’ont plus besoin de soudeurs ni de techniciens de maintenance.'),
        ],
        {
          timer: 60,
          explain: b('"À moins d’articuler..." warns subsidies alone cause wage poaching ("simple surenchère salariale entre sites voisins") rather than expanding total production.', 'Faute d’élargir le vivier de compétences (formation + reconnaissance des diplômes), les aides déclenchent une surenchère salariale stérile entre sites voisins.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Universités et modèles de langage : dépendance locative ou infrastructure publique ?', 'Universités et modèles de langage : dépendance locative ou infrastructure publique ?'),
          text: 'Éblouies par la fluidité de plateformes propriétaires clés en main, plusieurs universités souscrivent des licences annuelles onéreuses pour équiper laboratoires et services pédagogiques.\n\nCertains chercheurs mettent toutefois en garde contre cette captivité technique : confier l’archivage des corpus et l’évaluation étudiante à des systèmes fermés dont la tarification et les paramètres évoluent unilatéralement affaiblit l’indépendance scientifique à long terme comparé à un investissement mutualisé dans des modèles ouverts hébergés sur serveurs académiques.',
        },
        b('Why do researchers favor pooled investment in open university-hosted models over turnkey proprietary licenses?', 'Pourquoi certains chercheurs préfèrent-ils investir ensemble dans des modèles ouverts hébergés sur serveurs universitaires ?'),
        [
          b('To avoid unilateral pricing/parameter changes and vendor lock-in that threaten long-term scientific independence on closed platforms.', 'Pour éviter la captivité technique et des changements unilatéraux de tarifs ou de paramètres qui fragilisent l’indépendance scientifique.'),
          b('Because turnkey proprietary licenses cost nothing and grant permanent user control over code.', 'Parce que les licences propriétaires sont gratuites et laissent un contrôle total aux chercheurs.'),
          b('Because open academic servers reject archiving research corpora or aiding students.', 'Parce que les serveurs académiques refusent d’archiver les corpus scientifiques.'),
          b('Because closed platforms run less smoothly than early academic prototypes.', 'Parce que les plateformes propriétaires manquent totalement de fluidité d’usage.'),
        ],
        {
          timer: 60,
          explain: b('"Captivité technique" (vendor lock-in) + unilateral changes in pricing and parameters threaten long-term academic autonomy compared with shared open infrastructure.', 'La critique porte sur la dépendance locative (« captivité technique ») et les modifications unilatérales de tarifs ou de paramètres.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Vieillissement actif et ergonomie : retenir l’expérience sans user les corps', 'Vieillissement actif et ergonomie : retenir l’expérience sans user les corps'),
          text: 'Alors que les départs massifs à la retraite menacent la continuité des réseaux ferroviaires et hospitaliers, allonger légalement la durée de cotisation ne suffit pas à maintenir les seniors en poste si les postes restent conçus pour des corps de vingt-cinq ans.\n\nLes expériences réussies montrent qu’associer assistance mécanique au port de charges, réduction du travail de nuit après cinquante-cinq ans et rôle rémunéré de tutorat transforme la fin de carrière d’un compte à rebours d’usure en véritable levier de transmission.',
        },
        b('What does this essay argue is required to keep experienced senior workers in rail and hospital networks?', 'Selon cet essai, qu’est-ce qui est indispensable pour maintenir efficacement les seniors expérimentés dans les réseaux ferroviaires et hospitaliers ?'),
        [
          b('Adapting physical demands via load-lifting assistance, less night work after 55, and paid mentoring roles rather than merely raising pension thresholds.', 'Adapter concrètement les postes (aide au port de charges, allégement du travail de nuit après 55 ans et tutorat rémunéré) plutôt que d’allonger seulement la durée légale.'),
          b('Simply extending mandatory legal contribution years without altering demanding shift work.', 'Allonger uniquement la durée légale de cotisation sans modifier les postes pénibles.'),
          b('Assigning workers over 55 strictly to unpaid night mentoring shifts.', 'Confier aux plus de 55 ans uniquement des gardes de nuit bénévoles.'),
          b('Replacing all senior railway and hospital technicians with twenty-five-year-old recruits.', 'Remplacer tous les techniciens âgés par des recrues de vingt-cinq ans.'),
        ],
        {
          timer: 60,
          explain: b('Legal pension extension fails alone ("ne suffit pas") when workstations assume 25-year-old bodies; mechanical aid + less night shifts + paid mentoring turn burnout into knowledge transfer.', 'Allonger la durée légale ne suffit pas sans aménagement concret des postes (ergonomie, moins de nuits après 55 ans, tutorat valorisé).'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Centres de calcul et stress hydrique : l’équation oubliée des bassins tempérés', 'Centres de calcul et stress hydrique : l’équation oubliée des bassins tempérés'),
          text: 'Longtemps évaluée au seul prisme des émissions électriques, l’implantation de vastes centres de données dans des régions jadis tempérées révèle aujourd’hui une tension aiguë sur l’eau douce de refroidissement durant les étiages estivaux.\n\nPuiser massivement dans des nappes déjà sollicitées par l’irrigation agricole et l’eau potable locale appelle un arbitrage démocratique préalable : sans boucle fermée de récupération thermique ni transparence sur les prélèvements estivaux, le progrès numérique risque d’entrer en conflit direct avec les usages vitaux du territoire.',
        },
        b('What overlooked resource conflict does the brief highlight when locating data centers in historically temperate basins?', 'Quel conflit d’usage méconnu cette note met-elle en évidence lors de l’implantation de centres de calcul en bassin tempéré ?'),
        [
          b('Summer cooling water withdrawals compete with agriculture and local drinking-water supplies unless closed-loop recovery and transparent governance are enforced.', 'Les prélèvements estivaux d’eau de refroidissement entrent en concurrence avec l’agriculture et l’eau potable faute de boucle fermée et de transparence.'),
          b('Data centers consume zero water whenever regional electricity grids rely on renewables.', 'Les centres de calcul ne consomment aucune eau dès que l’électricité est décarbonée.'),
          b('Temperate basins never experience summer low-water shortages.', 'Les régions tempérées ne connaissent jamais de baisse des nappes en été.'),
          b('Closing loops for heat recovery makes agricultural irrigation impossible.', 'Les boucles fermées de récupération thermique empêchent l’irrigation agricole.'),
        ],
        {
          timer: 60,
          explain: b('Beyond electricity carbon ("évaluée au seul prisme des émissions électriques"), summer low-water periods pit data-center cooling against farms and drinking water ("étiages estivaux").', 'Au-delà de l’électricité, la note pointe la concurrence estivale sur l’eau douce avec l’agriculture et l’eau potable en période d’étiage.'),
        },
      ),
      gap(
        P.completeText,
        'Sans reconnaissance des qualifications, les aides industrielles alimentent une ___ salariale stérile. Parallèlement, la ___ technique menace l’indépendance scientifique, ___ qu’un partage équitable des eaux appelle un ___ démocratique préalable.',
        [['surenchère'], ['captivité'], ['tandis'], ['arbitrage']],
        {
          choices: [
            ['surenchère', 'pénurie', 'fermeté'],
            ['captivité', 'gratuité', 'vitesse'],
            ['tandis', 'nonobstant', 'or'],
            ['arbitrage', 'étiage', 'forfait'],
          ],
          explain: b('Surenchère salariale (wage bidding war), captivité technique (vendor lock-in), tandis que (whereas), arbitrage démocratique (democratic tradeoff/choice).', 'Surenchère salariale, captivité technique, tandis que, arbitrage démocratique.'),
        },
      ),
      ord(
        P.order,
        'À défaut d’une régulation transparente, la transition technologique risque d’accentuer les inégalités.',
        {
          tr: b('Lacking transparent regulation, technological transition risks deepening inequalities.', 'À défaut d’une régulation transparente, la transition technologique risque d’accentuer les inégalités.'),
          extra: ['toujours'],
          explain: b('Negative condition (À défaut d’une régulation transparente,) + subject (la transition technologique) + verb (risque d’accentuer les inégalités.).', 'Structure C1 idéale : « À défaut de + condition, X risque d’accentuer Y ».'),
        },
      ),
      conj(
        'contraindre',
        b('Present tense (compelling or constraining social/economic actors)', 'Présent (contraindre un acteur ou un système)'),
        [
          ['je', 'contrains'],
          ['tu', 'contrains'],
          ['il / elle', 'contraint'],
          ['nous', 'contraignons'],
          ['vous', 'contraignez'],
          ['ils / elles', 'contraignent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like craindre: singular -ns/-ns/-nt, plural replaces -nd- with -gn- (nous contraignons, ils contraignent).', 'Modèle de craindre : -ns / -ns / -nt au singulier, puis -gn- au pluriel (nous contraignons, ils contraignent).'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Synthèse finale : Gouverner la double transition numérique et écologique sans fractures', 'Synthèse finale : Gouverner la double transition numérique et écologique sans fractures'),
          text: 'Nombre de discours officiels présentent la convergence entre intelligence artificielle et décarbonation comme une synergie spontanée : des algorithmes plus sobres piloteraient sans heurts des réseaux électriques dépollués tout en libérant les travailleurs des tâches pénibles.\n\nCette vision irénique omet pourtant trois arbitrages politiques irréductibles. D’abord, sans sobriété imposée sur la multiplication des usages numériques, l’efficacité unitaire des puces continue d’alimenter la demande totale d’électricité et d’eau. Ensuite, l’automatisation des fonctions intermédiaires menace autant le renouvellement des savoirs tacites que la solidarité salariale si les gains de productivité ne sont pas redistribués vers la formation et les métiers humains du soin. Enfin, quand bien même les technologies vertes atteindraient leur maturité, leur acceptation durable requiert d’associer directement salariés et collectivités locales aux choix d’implantation et de reconversion, faute de quoi la double transition se heurtera à une défiance sociale rédhibitoire.',
        },
        b('Capstone synthesis (65s): Which statement accurately integrates ALL THREE political tradeoffs identified against the "spontaneous synergy" thesis?', 'Synthèse finale (65 s) : quelle option intègre exactement les TROIS arbitrages opposés à la thèse d’une synergie spontanée ?'),
        [
          b('Demand restraint is needed to prevent efficiency gains from raising energy/water use; productivity gains must fund tacit-skill training and care work; and local/worker participation is essential to prevent fatal public distrust.', 'La sobriété des usages doit éviter que le gain unitaire n’accroisse demande électrique et eau ; la richesse produite doit financer formation et métiers du soin ; et l’association des salariés et collectivités est indispensable contre le rejet social.'),
          b('Green technology maturity alone guarantees automatic workplace democracy and zero electricity demand growth.', 'La maturité technologique garantit à elle seule démocratie au travail et baisse de la demande électrique.'),
          b('Automating intermediate jobs automatically upgrades care-sector salaries without any public redistribution.', 'L’automatisation des postes intermédiaires revalorise automatiquement les métiers du soin sans redistribution.'),
          b('Local communities should be excluded from siting decisions so the twin transition moves faster.', 'Les collectivités locales doivent être écartées des choix d’implantation pour accélérer la transition.'),
        ],
        {
          timer: 65,
          explain: b('All three C1 pillars in exact alignment: (1) sobriety against Jevons energy/water rebound; (2) redistributing gains toward tacit training and care jobs; (3) democratic involvement of workers and local communities ("faute de quoi... défiance sociale rédhibitoire").', 'Les trois piliers de l’essai s’enchaînent : sobriété sur les usages (eau/électricité), redistribution vers savoir tacite et soin, gouvernance associant salariés et collectivités contre la défiance sociale.'),
        },
      ),
    ],
    [
      b('In C1 policy essays, spot "Encore faut-il…" and "n’a de sens que si…": they identify the exact safeguard separating success from perverse outcomes.', 'Repérez « Encore faut-il… » et « n’a de sens que si… » : ces tournures posent le verrou indispensable à la réussite.'),
      b('Watch negative purpose phrases ("faute de quoi…", "à moins de…") outlining what breaks when a single pillar is ignored.', 'Surveillez « faute de quoi… » et « à moins de… » qui décrivent le scénario d’échec si un élément manque.'),
      b('Reject simplistic "spontaneous synergy" choices: C1 essays systematically emphasize concrete political, social, and resource tradeoffs.', 'Écartez toute option promettant une synergie spontanée sans arbitrage politique, social ou écologique.'),
      b('Translate dense terms ("captivité technique", "surenchère salariale", "étiage") into plain stakeholder conflicts to answer fast.', 'Traduisez les notions denses (« captivité technique », « surenchère salariale », « étiage ») en conflits concrets entre acteurs.'),
    ],
    [
      ['une surenchère salariale', b('wage-bidding war / poaching race', 'hausse stérile des salaires pour débaucher un personnel rare')],
      ['la captivité technique', b('vendor lock-in / platform dependency', 'dépendance prolongée envers un fournisseur unique fermé')],
      ['un étiage', b('seasonal lowest water level', 'niveau le plus bas d’un cours d’eau ou d’une nappe en été')],
      ['irénique', b('overly rosy / conflict-free naive view', 'qui suppose une harmonie idéale sans conflits ni coûts')],
      ['rédhibitoire', b('disqualifying / fatal deal-breaker', 'qui constitue un obstacle insurmontable rendant un projet inacceptable')],
    ],
  ),
];

export default lessons;
