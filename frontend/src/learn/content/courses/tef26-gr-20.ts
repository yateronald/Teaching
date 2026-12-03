import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C2 on the TEF 2026 (NCLC 11-12), the toughest Reading, Listening, and Lexique & Structure questions hinge on subtle syntactic and lexical nuances: stylistic subject-verb inversion (aussi faut-il, à peine eut-il, encore convient-il), expletive ne and rare negative locutions (tant s’en faut, à ceci près que), exact high-register collocations (battre en brèche, couper court à, faire fi de), and multi-constraint cloze gap-fills (textes lacunaires).',
    'Au niveau C2 du TEF 2026 (NCLC 11-12), les dernières questions de lecture, d’écoute et de lexique reposent sur des subtilités décisives : inversion stylistique (aussi faut-il, à peine eut-il, encore convient-il), ne explétif et locutions rares (tant s’en faut, à ceci près que), collocations exactes (battre en brèche, couper court à, faire fi de) et textes lacunaires exigeants.',
  ),
  outcomes: [
    b('Decode stylistic and complex noun-subject inversions instantly (aussi, encore, à peine, peut-être, rares sont)', 'Décoder sans hésiter l’inversion stylistique simple et complexe (aussi, encore, à peine, peut-être, rares sont)'),
    b('Separate expletive ne from literary negation without pas and master rare C2 locutions', 'Distinguer ne explétif et négation soutenue sans pas tout en maniant les locutions rares C2'),
    b('Select exact verb-noun collocations and near-synonyms (abroger vs résilier, éluder vs étayer)', 'Choisir les collocations et quasi-synonymes exacts (abroger / résilier, éluder / étayer)'),
    b('Solve C2 textes lacunaires methodically under exam timing and write polished editorial prose', 'Résoudre avec méthode les textes lacunaires C2 et rédiger une chronique éditoriale aboutie'),
  ],
};

const DOC_INVERSION: Doc = {
  look: 'article',
  title: b('Éditorial - Transition énergétique : l’illusion du tout-électrique', 'Éditorial - Transition énergétique : l’illusion du tout-électrique'),
  text: 'À peine le plan de renouvellement du parc automobile eut-il été dévoilé que plusieurs ingénieurs en soulignèrent les angles morts. Rares sont les observateurs qui contestent l’urgence climatique ; encore faut-il disposer d’un réseau capable d’absorber la demande hivernale. Le rapport indépendant relève d’importants retards de raccordement : aussi convient-il de réviser le calendrier avant de promettre l’abandon complet du thermique.',
};

const DOC_COLLOC: Doc = {
  look: 'article',
  title: b('Analyse économique - La fin d’un dogme budgétaire', 'Analyse économique - La fin d’un dogme budgétaire'),
  text: 'Longtemps tenue pour indiscutable, l’hypothèse d’une reprise spontanée vient d’être battue en brèche par les derniers comptes trimestriels. Pour couper court aux spéculations des marchés, la banque centrale a pris acte du ralentissement et renoncé à relever ses taux. Loin de faire fi des avertissements répétés des PME, son gouverneur s’est porté garant d’une stabilité monétaire durable.',
};

const DOC_C2_EXAM: Doc = {
  look: 'article',
  title: b('Tribune - L’illusion de l’immédiateté institutionnelle', 'Tribune - L’illusion de l’immédiateté institutionnelle'),
  text: 'Les réformes élaborées dans l’urgence prêtent rarement à l’efficacité durable. Loin de résoudre les blocages structurels, la multiplication des annonces télévisées bat en brèche la crédibilité de l’action publique plus sûrement qu’on ne le soupçonne. Encore faudrait-il accorder aux équipes de terrain le temps de l’évaluation ; aussi les collectivités locales ont-elles réclamé une pause réglementaire.',
};

const C = 'tef26-gr-20';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-20-l1-stylistic-inversion', 'tef26-gr-20-l1-inversion-stylistique'],
    b('Stylistic & complex inversion: aussi, encore, à peine, rares sont', 'Inversion stylistique et complexe : aussi, encore, à peine, rares sont'),
    b('Master subject-verb inversion triggers and decode the crucial semantic shift of sentence-initial « aussi ».', 'Maîtriser les déclencheurs d’inversion soutenue et la valeur consécutive d’« aussi » en tête de phrase.'),
    [
      b('Interpret sentence-initial « aussi + inversion » accurately as therefore (not also)', 'Interpréter « aussi + inversion » en tête de phrase comme « par conséquent » (et non « également »)'),
      b('Apply complex inversion when the subject is a noun (Peut-être le directeur a-t-il…)', 'Construire l’inversion complexe avec sujet nominal (Peut-être le directeur a-t-il…)'),
      b('Decode attributive openings (Rares sont ceux qui, Telle est, Grande fut) in C2 editorials', 'Décoder les ouvertures attributives (Rares sont ceux qui, Telle est, Grande fut) en presse C2'),
    ],
    12,
    [
      exam(
        b('Why C2 TEF tests stylistic inversion in Reading and Lexique', 'Pourquoi l’inversion stylistique caractérise le niveau C2 au TEF'),
        b(
          'At **C2 (NCLC 11-12)**, editorial prose routinely moves key adverbs or adjectives to the front of the clause to highlight logical weight, triggering **verb-subject inversion** (**Aussi faut-il**, **Encore convient-il**, **À peine eut-il**). Misreading **Aussi** as *« also »* instead of *« therefore »* or botching noun-subject inversion immediately betrays a non-C2 reading.',
          'Au **C2 (NCLC 11-12)**, les éditoriaux placent adverbes et attributs en tête de proposition pour souligner l’articulation logique, ce qui entraîne l’**inversion du sujet** (**Aussi faut-il**, **Encore convient-il**, **À peine eut-il**). Confondre **Aussi** avec *« également »* au lieu de *« par conséquent »* fausse aussitôt la compréhension.',
        ),
      ),
      card(
        b('Six C2 inversion triggers and their exact logical meanings', 'Six déclencheurs d’inversion C2 et leur valeur logique exacte'),
        b(
          'Pay special attention to **aussi** (= therefore) and **encore** (= even so / still, one must).',
          'Retenez surtout la valeur de **aussi** (= par conséquent) et de **encore** (= néanmoins, il reste nécessaire de).',
        ),
        {
          table: {
            head: [b('Trigger', 'Déclencheur'), b('Meaning', 'Sens exact'), b('C2 Example', 'Exemple C2')],
            rows: [
              ['Aussi + V-S', b('Therefore / consequently', 'C’est pourquoi / par conséquent'), 'Le délai expire ; **aussi faut-il** trancher.'],
              ['Encore + V-S', b('Even so / still, one must…', 'Néanmoins / toutefois il faut…'), 'Le plan plaît ; **encore convient-il** de le financer.'],
              ['À peine + V-S … que', b('Scarcely / no sooner … than', 'Tout juste … que déjà'), '**À peine était-il** sorti que la crise éclata.'],
              ['Peut-être / Sans doute + V-S', b('Perhaps / doubtless (NO que!)', 'Peut-être / probablement (sans que)'), '**Peut-être a-t-elle** oublié ce détail.'],
              ['Du moins / Toujours est-il que', b('At least / still, the fact remains', 'Tout au moins / il reste vrai que'), '**Du moins aura-t-il** tenté un compromis.'],
              ['Rares sont / Telle est', b('Attributive emphasis', 'Mise en valeur de l’attribut'), '**Rares sont** ceux qui mesurent ce risque.'],
            ],
          },
        },
      ),
      trap(
        b('Complex inversion with noun subjects (NEVER *Peut-être a le directeur…)', 'L’inversion complexe avec sujet nominal'),
        b(
          'When the subject is a **pronoun**, invert directly: *Aussi **devons-nous** agir.* When the subject is a **full noun**, keep the noun **before** the verb and echo it with a matching pronoun **after** the verb: *Aussi **la mairie doit-elle** agir* (NEVER *Aussi doit la mairie agir* or *Peut-être qu’a-t-elle…*)!',
          'Avec un **pronom**, on inverse directement : *Aussi **devons-nous** agir.* Avec un **nom**, le nom reste **avant** le verbe et un pronom de reprise suit le verbe : *Aussi **la mairie doit-elle** agir* (jamais *Aussi doit la mairie agir* ni *Peut-être qu’a-t-elle…*) !',
        ),
      ),
      flash(
        b('Essential C2 inverted formulas', 'Formules inversées incontournables du C2'),
        [
          ['aussi convient-il de', b('consequently it is appropriate to', 'par conséquent, il est opportun de')],
          ['encore faut-il que (+ subj.)', b('even so, it is still necessary that', 'néanmoins, il reste indispensable que')],
          ['toujours est-il que', b('be that as it may / still', 'quoi qu’il en soit, le fait demeure que')],
          ['rares sont ceux qui', b('few are those who', 'bien peu de gens')],
          ['à peine eut-il', b('scarcely had he', 'sitôt qu’il eut')],
          ['sans doute eût-il fallu', b('no doubt one ought to have', 'il aurait probablement fallu')],
        ],
      ),
      doc(
        DOC_INVERSION,
        b('In DOC_INVERSION, what is the logical relationship between the report’s findings and the final clause (« aussi convient-il de réviser le calendrier »)?', 'Dans cet éditorial, quel lien logique exprime « aussi convient-il de réviser le calendrier » ?'),
        [
          b('Consequence: because grid upgrades are delayed, the schedule must therefore be revised.', 'Conséquence : en raison des retards de raccordement, il faut par conséquent réviser le calendrier.'),
          b('Addition: the editorialist adds one minor extra recommendation about calendars.', 'Addition : l’auteur ajoute également un point accessoire sur le calendrier.'),
          b('Opposition: despite grid delays, the calendar will remain unchanged.', 'Opposition : malgré les retards, le calendrier restera inchangé.'),
          b('Chronology: the calendar was revised before engineers analyzed the renewal plan.', 'Antériorité : le calendrier a été révisé avant l’analyse des ingénieurs.'),
        ],
        {
          explain: b('Sentence-initial « aussi » + inverted verb (« convient-il ») always means « therefore / consequently ».', 'En tête de proposition avec inversion, « aussi » signifie toujours « par conséquent / c’est pourquoi ».'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Consequently, the authorities suspended the permit.', 'Par conséquent, les autorités ont suspendu le permis.'),
          b('In addition, the authorities suspended the permit.', 'De plus, les autorités ont également suspendu le permis.'),
          b('Even though the authorities suspended the permit, work continued.', 'Bien que le permis ait été suspendu, les travaux ont continué.'),
          b('The authorities almost suspended the permit last month.', 'Les autorités ont failli suspendre le permis le mois dernier.'),
        ],
        {
          fr: 'Dans une décision administrative : « Les normes acoustiques n’étaient pas respectées ; aussi les autorités ont-elles suspendu le permis. »',
          explain: b('« Aussi les autorités ont-elles… » = complex inversion showing consequence (« therefore »).', 'Inversion complexe après « aussi » : valeur causale/consécutive (« par conséquent »).'),
        },
      ),
      mc(
        P.best,
        [
          'Sans doute le comité a-t-il sous-estimé l’ampleur des travaux.',
          'Sans doute a le comité sous-estimé l’ampleur des travaux.',
          'Sans doute que le comité a-t-il sous-estimé l’ampleur des travaux.',
          'Sans doute le comité a sous-estimé-t-il l’ampleur des travaux.',
        ],
        {
          fr: 'Choisissez l’inversion complexe grammaticalement correcte en style soutenu :',
          explain: b('Noun subject before verb + hyphenated pronoun after auxiliary: « Sans doute le comité a-t-il sous-estimé… ».', 'Sujet nominal avant le verbe + pronom de reprise après l’auxiliaire : « le comité a-t-il ».'),
        },
      ),
      ord(
        P.order,
        'Encore faudrait-il que l’ensemble des acteurs s’accorde sur ce calendrier.',
        {
          tr: b('Even so, all stakeholders would still need to agree on this timetable.', 'Encore faudrait-il que l’ensemble des acteurs s’accorde sur ce calendrier.'),
          extra: ['faut'],
          explain: b('Encore faudrait-il que + subjunctive (« s’accorde »): polite conditional reservation.', '« Encore faudrait-il que » + subjonctif exprime une condition préalable indispensable mais encore incertaine.'),
        },
      ),
      gap(
        P.completeText,
        'Les réserves financières s’amenuisent rapidement ; ___ la direction ___-elle décidé de différer l’extension du site, ___ faudrait-il préserver les emplois existants.',
        [['aussi'], ['a'], ['encore']],
        {
          choices: [
            ['aussi', 'alors', 'du coup'],
            ['a', 'at', 'as'],
            ['encore', 'mais', 'cependant'],
          ],
          explain: b('aussi + complex inversion (« la direction a-t-elle ») = therefore; encore faudrait-il = even so, we must still…', '« Aussi » + reprise pronominale « a-t-elle » (conséquence), puis « encore faudrait-il » (réserve nécessaire).'),
        },
      ),
      dict(
        'À peine la réforme fut-elle votée que de vives réserves se firent entendre.',
        {
          voice: 'm2',
          hint: b('Notice complex inversion with noun subject « la réforme fut-elle » and past agreement « votée » (feminine singular).', 'Attention à l’inversion complexe « la réforme fut-elle » et à l’accord féminin « votée ».'),
        },
      ),
    ],
    [
      b('Aussi + inversion at the start of a clause means THEREFORE (par conséquent), never "also".', 'Aussi + inversion en tête de proposition signifie PAR CONSÉQUENT, jamais « également ».'),
      b('For noun subjects, use complex inversion: noun before verb + pronoun echo after verb (la réforme fut-elle).', 'Avec un sujet nominal, utilisez l’inversion complexe : nom avant le verbe + pronom après (la réforme fut-elle).'),
      b('Encore + inversion (« Encore faut-il / faudrait-il ») introduces a critical caveat or prerequisite.', 'Encore + inversion introduit une condition préalable ou une nuance restrictive majeure.'),
    ],
    [
      ['s’amenuiser', b('to dwindle / shrink', 'diminuer progressivement')],
      ['un angle mort', b('a blind spot / oversight', 'aspect négligé ou invisible')],
      ['aussi (+ inversion)', b('therefore / consequently', 'c’est pourquoi, par conséquent')],
      ['encore (+ inversion)', b('even so / still, one must', 'néanmoins, il faut encore')],
      ['différer', b('to postpone / defer', 'reporter à plus tard')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-20-l2-expletive-ne-locutions', 'tef26-gr-20-l2-ne-expletif-locutions'],
    b('Expletive ne, literary negation & rare C2 locutions', 'Ne explétif, négation littéraire et locutions rares C2'),
    b('Never misread expletive ne as negation, and master high-yield C2 locutions like tant s’en faut, à ceci près que, and quitte à.', 'Éviter tout contresens sur le ne explétif et maîtriser tant s’en faut, à ceci près que, quitte à et n’avoir de cesse.'),
    [
      b('Distinguish expletive ne (non-negative!) after fear, avant que, à moins que, and comparisons from true negation', 'Distinguer ne explétif (non négatif) et vraie négation après crainte, avant que, à moins que et comparaisons'),
      b('Decode literary ne without pas (je ne saurais, il n’a de cesse que) accurately in C2 texts', 'Comprendre les négations littéraires sans pas (je ne saurais, n’avoir de cesse que)'),
      b('Master rare C2 connective locutions (tant s’en faut, à ceci près que, quitte à, à fortiori)', 'Employer et interpréter tant s’en faut, à ceci près que, quitte à et à fortiori'),
    ],
    12,
    [
      card(
        b('Expletive ne, literary negation without pas, and C2 locutions', 'Ne explétif, négation sans pas et locutions rares'),
        b(
          'At C2, one tiny **ne** separates two opposite meanings. Master the three families below.',
          'Au niveau C2, un seul **ne** sépare parfois deux sens contraires. Maîtrisez ces trois familles.',
        ),
        {
          table: {
            head: [b('Category', 'Catégorie'), b('Triggers / Forms', 'Déclencheurs / Formes'), b('Example & meaning', 'Exemple et sens')],
            rows: [
              [b('Expletive ne (NOT negative!)', 'Ne explétif (NON négatif)'), 'craindre que, éviter que, avant que, à moins que, plus… que', 'Je crains qu’il **ne** parte. (= I fear he WILL leave)'],
              [b('True ne without pas', 'Négation littéraire sans pas'), 'je ne saurais, il ne cesse de, il n’a de cesse qu’il ne…', 'Je **ne saurais** trancher. (= I could NOT decide)'],
              [b('Rare C2 locutions', 'Locutions rares C2'), 'tant s’en faut, à ceci près que, quitte à, à fortiori', 'Le succès est total, **tant s’en faut**. (= far from it!)'],
            ],
          },
        },
      ),
      trap(
        b('The lethal comprehension trap: « Je crains qu’il ne vienne » vs « qu’il ne vienne pas »', 'Le piège mortel : « qu’il ne vienne » ou « qu’il ne vienne pas »'),
        b(
          'In **Je crains qu’il ne vienne**, the **ne** is **expletive** (optional stylistic marker of apprehension): the speaker fears he **WILL** come! Only when **pas** appears (**Je crains qu’il ne vienne pas**) does it mean the speaker fears he **WON’T** come. Likewise, **plus grave qu’on ne le croit** means *more serious than people think*!',
          'Dans **Je crains qu’il ne vienne**, le **ne** est **explétif** (marqueur stylistique d’appréhension) : on craint qu’il **vienne** ! C’est uniquement l’ajout de **pas** (**qu’il ne vienne pas**) qui inverse le sens (craindre qu’il soit absent). De même, **plus complexe qu’on ne le croit** signifie *plus complexe qu’on le croit* !',
        ),
      ),
      flash(
        b('High-yield C2 locutions to master', 'Locutions C2 de haut niveau'),
        [
          ['tant s’en faut', b('far from it / by no means', 'il s’en faut de beaucoup (pas du tout)')],
          ['à ceci près que', b('except for the crucial point that', 'à cette nuance essentielle près que')],
          ['quitte à (+ inf.)', b('even at the risk of / even if it means', 'même au risque de')],
          ['n’avoir de cesse que (+ ne + subj.)', b('to strive relentlessly until', 'ne pas s’arrêter avant que')],
          ['il ne saurait être question de', b('it is completely out of the question to', 'il est hors de question de')],
          ['à fortiori', b('all the more so / even more so', 'à plus forte raison')],
        ],
      ),
      hear(
        'Dans cette critique culturelle : « Non, le dernier roman de l’autrice n’a pas déçu son public, tant s’en faut ! Le récit s’avère bien plus subtil qu’on ne le laisse entendre dans les résumés de presse, à ceci près que les cent dernières pages exigent une attention soutenue, quitte à dérouter les lecteurs pressés. »',
        b('What is the critic’s overall verdict on the author’s latest novel?', 'Quel est le jugement réel du critique sur le dernier roman ?'),
        [
          b('Far from disappointing readers, the novel is subtler than summaries suggest, though its final hundred pages demand close focus.', 'Loin de décevoir, le roman est plus subtil qu’on ne le dit, même si ses cent dernières pages demandent une attention soutenue.'),
          b('The novel disappointed everyone because summaries revealed its weak plot.', 'Le roman a déçu le public parce que les résumés en révélaient la faiblesse.'),
          b('The critic warns readers to skip the final hundred pages entirely.', 'Le critique conseille d’abandonner la lecture avant les cent dernières pages.'),
          b('Press summaries exaggerated how complex and demanding the book actually is.', 'Les journaux ont exagéré la difficulté réelle du roman.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('« Tant s’en faut » reinforces strong denial of disappointment; « plus subtil qu’on ne le laisse entendre » uses comparative expletive « ne »; « à ceci près que » + « quitte à » introduces one demanding caveat.', '« Tant s’en faut » (= loin de là), « plus subtil qu’on ne le laisse entendre » (ne explétif) et « à ceci près que » (nuance finale).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The minister fears this clause WILL weaken the treaty.', 'La ministre craint que cette clause affaiblisse le traité.'),
          b('The minister hopes this clause will strengthen the treaty.', 'La ministre espère que cette clause renforcera le traité.'),
          b('The minister fears this clause will NOT weaken the treaty.', 'La ministre craint que cette clause n’affaiblisse pas le traité.'),
          b('The minister denies that the treaty contains any clause.', 'La ministre nie l’existence de cette clause dans le traité.'),
        ],
        {
          fr: 'Interprétez sans erreur : « La ministre redoute que cette clause supplémentaire ne fragilise l’équilibre du traité. »',
          explain: b('« Redouter que + ne » (without « pas ») uses expletive « ne »: she fears the clause WILL undermine the treaty.', 'Après « redouter que », le « ne » sans « pas » est explétif : elle craint bel et bien une fragilisation.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The economic outcome is nowhere near catastrophic.', 'Le bilan économique est très loin d’être catastrophique.'),
          b('The economic outcome is somewhat catastrophic on the whole.', 'Le bilan économique est assez catastrophique dans l’ensemble.'),
          b('It does not take much to make the outcome catastrophic.', 'Il suffirait de peu pour que le bilan devienne catastrophique.'),
          b('Everyone agrees the economic outcome is catastrophic.', 'Tout le monde juge le bilan catastrophique.'),
        ],
        {
          fr: 'Dans un éditorial : « Le bilan de l’exercice n’est pas catastrophique, tant s’en faut. »',
          explain: b('« Tant s’en faut » (= il s’en faut de beaucoup / loin s’en faut) strongly rejects the preceding idea.', '« Tant s’en faut » signifie « il s’en faut de beaucoup / pas du tout » et écarte fermement l’adjectif précédent.'),
        },
      ),
      sort(
        b('Sort each clause: Expletive ne (NOT negative) vs Genuine negation (negative meaning).', 'Classez chaque proposition : ne explétif (non négatif) ou vraie négation (sens négatif).'),
        [b('Expletive ne (non-negative)', 'Ne explétif (sens non négatif)'), b('Genuine negation', 'Vraie négation')],
        [
          ['agissons avant qu’il ne soit trop tard', 0],
          ['je ne saurais approuver ce choix', 1],
          ['plus rapide qu’on ne l’imaginait', 0],
          ['de peur qu’elle ne s’égare', 0],
          ['il ne cesse de répéter cet avertissement', 1],
          ['je crains qu’il ne revienne pas', 1],
        ],
      ),
      gap(
        P.completeText,
        'On ne ___ affirmer que la réforme est achevée, tant s’en faut : il importe d’agir avant que la situation ___ se dégrade davantage, à ceci ___ que les budgets restent contraints.',
        [['saurait'], ['ne'], ['près']],
        {
          choices: [
            ['saurait', 'pouvait', 'saurait pas'],
            ['ne', 'pas', 'rien'],
            ['près', 'loin', 'suite'],
          ],
          explain: b('on ne saurait (+ inf., no pas); avant que… ne (expletive ne); à ceci près que (except for the fact that).', 'Négation soutenue sans « pas » (« on ne saurait »), ne explétif après « avant que » et « à ceci près que ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['tant s’en faut', b('far from it / by no means', 'il s’en faut de beaucoup')],
          ['à ceci près que', b('save for the key point that', 'à cette réserve près que')],
          ['quitte à (+ inf.)', b('even at the risk of', 'même au risque de')],
          ['je ne saurais (+ inf.)', b('I could not / would not know how to', 'je ne pourrais (soutenu)')],
          ['n’avoir de cesse que', b('to strive tirelessly until', 'ne pas s’arrêter avant de')],
        ],
      ),
      say(
        'Cette piste mérite examen, à ceci près qu’elle reste plus onéreuse qu’on ne le prétend.',
        b('This avenue deserves review, except for the fact that it remains costlier than claimed.', 'Cette piste mérite examen, à ceci près qu’elle reste plus coûteuse qu’on ne le prétend.'),
        { tip: b('Deliver « à ceci près qu’elle reste plus onéreuse qu’on ne le prétend » smoothly without pausing awkwardly around the expletive ne.', 'Enchaînez naturellement « à ceci près que… » et le ne explétif comparatif « qu’on ne le prétend ».'), },
      ),
    ],
    [
      b('Expletive ne (craindre que, avant que, à moins que, plus… que) NEVER negates the clause unless « pas » is also present.', 'Le ne explétif (crainte, avant que, à moins que, comparaison) ne nie jamais le sens sans la présence de « pas ».'),
      b('Tant s’en faut = loin s’en faut (= far from it); à ceci près que = except for the crucial caveat that.', 'Tant s’en faut = bien au contraire ; à ceci près que = à cette réserve essentielle près que.'),
      b('Formal verbs savoir, pouvoir, oser, cesser drop « pas » in elevated prose (je ne saurais dire, il ne cesse de).', 'Les verbes savoir, pouvoir, oser et cesser se passent souvent de « pas » en prose soutenue.'),
    ],
    [
      ['tant s’en faut', b('far from it / by no means', 'il s’en faut de beaucoup')],
      ['à ceci près que', b('except that / save for', 'à cette précision près que')],
      ['quitte à', b('even if it means / risking', 'au risque de')],
      ['à fortiori', b('all the more so', 'à plus forte raison')],
      ['onéreux', b('costly / burdensome', 'coûteux, lourd financièrement')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-20-l3-subtle-collocations', 'tef26-gr-20-l3-collocations-fines'],
    b('Subtle C2 collocations: verb-noun precision in formal prose', 'Collocations fines C2 : précision verbe-nom en prose soutenue'),
    b('Lock in exact C2 idioms tested in TEF cloze tasks where near-synonyms fail (battre en brèche, couper court à, faire fi de).', 'Maîtriser les collocations exactes testées au C2 là où les synonymes approximatifs échouent.'),
    [
      b('Pair exact C2 verbs with their idiomatic noun partners (battre en brèche, essuyer un revers, jeter le discrédit)', 'Associer chaque verbe C2 à son complément idiomatique exact'),
      b('Spot why grammatically valid near-synonyms fail collocation checks in TEF Reading items', 'Comprendre pourquoi des quasi-synonymes grammaticalement corrects sont fautifs en contexte'),
      b('Upgrade weak policy draft wording into crisp C2 prose in an executive review dialogue', 'Rehausser des formules approximatives lors d’une révision stratégique à l’oral'),
    ],
    13,
    [
      exam(
        b('When all four MCQ options are real French words, collocation decides C2', 'Quand les quatre choix existent en français : la collocation décide au C2'),
        b(
          'In the hardest TEF Reading gap-fills, four valid verbs sit side by side: *frapper / casser / briser / battre* before *« en brèche »*, or *couper / trancher / tailler / fermer* before *« court aux rumeurs »*. Only **one** forms an authentic French collocation (**battre en brèche**, **couper court à**). Guessing by translation alone fails; you must learn the fixed lexical bond.',
          'Dans les ultimes questions lacunaires du TEF, quatre verbes corrects se côtoient : *frapper / casser / briser / battre* devant *« en brèche »*, ou *couper / trancher / tailler / fermer* devant *« court aux rumeurs »*. Un seul forme la collocation idiomatique exacte (**battre en brèche**, **couper court à**). La traduction mot à mot ne suffit plus.',
        ),
      ),
      card(
        b('Eight ultra-high-yield C2 collocations for TEF Reading & Writing', 'Huit collocations C2 à fort rendement au TEF'),
        b(
          'Learn each verb together with its preposition and characteristic object.',
          'Mémorisez chaque verbe avec sa préposition et son complément privilégié.',
        ),
        {
          table: {
            head: [b('Collocation', 'Collocation'), b('Meaning', 'Sens précis')],
            rows: [
              ['battre en brèche (une thèse / un dogme)', b('to dismantle / demolish a claim thoroughly', 'réfuter vivement, ébranler une idée reçue')],
              ['couper court à (une rumeur / spéculation)', b('to put an abrupt end to', 'interrompre net, mettre fin immédiatement à')],
              ['essuyer un revers / un camouflet', b('to suffer a setback / sharp snub', 'subir un échec ou une humiliation')],
              ['jeter le discrédit sur', b('to cast discredit upon', 'ruiner la réputation ou la crédibilité de')],
              ['se porter garant(e) de', b('to vouch for / guarantee', 'garantir personnellement la fiabilité de')],
              ['prendre acte de', b('to take formal note of', 'constater officiellement sans forcément approuver')],
              ['faire fi de (un avertissement / une règle)', b('to disregard / flout contemptuously', 'mépriser, ne tenir aucun compte de')],
              ['être frappé de caducité / d’obsolescence', b('to become legally void / obsolete', 'perdre toute validité ou actualité')],
            ],
          },
        },
      ),
      flash(
        b('C2 fixed collocations', 'Collocations figées C2'),
        [
          ['battre en brèche', b('to demolish / refute forcefully', 'ébranler fortement une thèse')],
          ['couper court à', b('to cut short / nip in the bud', 'arrêter net une rumeur ou discussion')],
          ['faire fi de', b('to ignore / flout openly', 'ne tenir aucun compte de')],
          ['prendre acte de', b('to take formal note of', 'enregistrer officiellement un fait')],
          ['se porter garant de', b('to vouch for / stand surety for', 'assurer la garantie de')],
          ['jeter le discrédit sur', b('to bring discredit upon', 'entacher durablement la crédibilité')],
        ],
      ),
      doc(
        DOC_COLLOC,
        b('In DOC_COLLOC, what does the central bank’s reaction show?', 'Dans cette analyse économique, que révèle l’attitude de la banque centrale ?'),
        [
          b('It ended market speculation by officially acknowledging the slowdown and keeping rates steady while guaranteeing stability.', 'Elle a mis fin aux spéculations en constatant le ralentissement, en renonçant à hausser les taux et en garantissant la stabilité.'),
          b('It ignored warnings from small businesses and immediately raised interest rates.', 'Elle a méprisé les alertes des PME et relevé aussitôt ses taux.'),
          b('It proved that spontaneous economic recovery had succeeded beyond expectations.', 'Elle a confirmé que la reprise spontanée dépassait toutes les attentes.'),
          b('It refused to acknowledge the latest quarterly figures.', 'Elle a refusé de reconnaître la publication des derniers comptes trimestriels.'),
        ],
        {
          explain: b('« Couper court aux spéculations » = stop speculation; « pris acte du ralentissement » = formally acknowledged; « loin de faire fi des… » = without ignoring; « s’est porté garant de » = vouched for.', 'Chaque collocation précise la position : « couper court à », « prendre acte de », « loin de faire fi de » et « se porter garant de ».'),
        },
      ),
      mc(
        P.word,
        ['battu', 'frappé', 'brisé', 'cassé'],
        {
          fr: 'Les relevés démographiques publiés cette année ont ___ en brèche le scénario d’un déclin rapide des villes moyennes.',
          explain: b('Fixed C2 collocation: « battre en brèche » (demolish/refute an assumption).', 'Collocation figée : « battre en brèche » (et non frapper, briser ou casser).'),
        },
      ),
      mc(
        P.word,
        ['coupé', 'tranché', 'taillé', 'fermé'],
        {
          fr: 'Dès l’ouverture de la conférence de presse, la ministre a ___ court aux rumeurs de remaniement.',
          explain: b('Fixed C2 idiom: « couper court à quelque chose » = stop rumours/debate abruptly.', 'Locution exacte : « couper court à » (interrompre net).'),
        },
      ),
      pairs(
        P.match,
        [
          ['essuyer', b('un camouflet / un revers', 'subir un échec cuisant')],
          ['briguer', b('un mandat / une présidence', 'chercher à obtenir une fonction')],
          ['conjurer', b('une crise / un péril', 'écarter un danger imminent')],
          ['sceller', b('un pacte / une alliance', 'conclure solennellement')],
          ['faire fi', b('des avertissements / des normes', 'mépriser délibérément')],
          ['se porter', b('garant de l’accord', 'garantir le respect d’un engagement')],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Le conseil d’administration a pris ___ du retrait de l’investisseur ; loin de faire ___ des alertes précédentes, la direction entend éviter tout scandale susceptible de jeter le ___ sur l’ensemble de la filière.',
        [['acte'], ['fi'], ['discrédit']],
        {
          choices: [
            ['acte', 'mesure', 'bilan'],
            ['fi', 'foi', 'faute'],
            ['discrédit', 'refus', 'revers'],
          ],
          explain: b('prendre acte de; faire fi de; jeter le discrédit sur.', 'Trois collocations exactes : « prendre acte de », « faire fi de » et « jeter le discrédit sur ».'),
        },
      ),
      dlg(
        b('Polishing an executive communiqué with exact C2 collocations', 'Affiner un communiqué stratégique avec des collocations C2'),
        b('Your legal director asks you to elevate two flat draft lines before releasing a public statement.', 'Votre directrice juridique vous demande de rehausser deux formulations trop plates avant publication.'),
        [['Directrice juridique', 'f'], ['Vous (conseiller)', 'm2']],
        [
          [0, 'Dans notre brouillon, on a écrit : « La présidence veut arrêter vite les bruits qui courent et ne pas ignorer les remarques du rapport. » C’est un peu mou, non ?'],
          [1, {
            options: [
              'Effectivement. Écrivons plutôt : « La présidence entend couper court à toute spéculation et, loin de faire fi des observations du rapport, prend acte de ses recommandations. »',
              'Écrivons : « La présidence veut casser les rumeurs et faire attention au rapport. »',
              'Gardons « arrêter les bruits », ça fait plus authentique dans un communiqué juridique.',
            ],
            explain: b('« Couper court à toute spéculation », « loin de faire fi des observations », and « prend acte de » achieve immediate executive authority.', 'Trois collocations justes et naturelles en communication institutionnelle C2.'),
          }],
          [0, 'Excellent ! Et pour répondre à l’article qui accuse notre audit de partialité sans tomber dans la polémique ?'],
          [1, {
            options: [
              'Nous pourrions ajouter : « Les données vérifiées battent en brèche ces allégations infondées, et les cabinets indépendants se portent garants de notre méthodologie. »',
              'Ajoutons : « L’audit casse les critiques et dit que tout le monde se trompe. »',
              'Écrivons : « Nous essuyons un revers sur les critiques, donc oublions cet article. »',
            ],
            explain: b('« Battent en brèche ces allégations » + « se portent garants de notre méthodologie » refutes criticism with dignity.', 'Réfutation soutenue et maîtrisée grâce à « battre en brèche » et « se porter garant de ».'),
          }],
        ],
      ),
      ord(
        P.order,
        'Cette enquête rigoureuse bat en brèche bien des idées reçues.',
        {
          tr: b('This rigorous investigation demolishes many preconceived notions.', 'Cette enquête rigoureuse bat en brèche bien des idées reçues.'),
          extra: ['frappe'],
          explain: b('Cette enquête rigoureuse + bat en brèche (from battre) + bien des idées reçues.', 'Verbe exact : « bat en brèche » (et non « frappe »).'),
        },
      ),
    ],
    [
      b('Learn fixed verb-noun bonds as single units: battre en brèche, couper court à, essuyer un revers, jeter le discrédit sur.', 'Apprenez les collocations comme des blocs soudés : battre en brèche, couper court à, essuyer un revers.'),
      b('Distinguish « prendre acte de » (formally note) from « faire fi de » (blatantly disregard).', 'Distinguez « prendre acte de » (enregistrer officiellement) de « faire fi de » (mépriser, ignorer).'),
      b('Never substitute rough synonyms (*casser en brèche, *trancher court) in C2 cloze tests.', 'Ne remplacez jamais le verbe figé par un synonyme approximatif dans les textes lacunaires C2.'),
    ],
    [
      ['battre en brèche', b('to refute / demolish thoroughly', 'ébranler, ruiner une thèse')],
      ['couper court à', b('to cut short / put an end to', 'arrêter net, interrompre')],
      ['faire fi de', b('to disregard contemptuously', 'mépriser, négliger délibérément')],
      ['essuyer un camouflet', b('to suffer a sharp rebuff / snub', 'subir un affront ou un refus sec')],
      ['la caducité', b('lapse / legal invalidity', 'perte de validité juridique')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-20-l4-textes-lacunaires', 'tef26-gr-20-l4-labo-lacunaire'],
    b('Mastering C2 textes lacunaires: contextual cloze lab', 'Maîtriser les textes lacunaires C2 : laboratoire de contexte'),
    b('Apply a systematic 4-step cloze strategy to separate tight near-synonyms (abroger, abolir, résilier, éluder, étayer).', 'Appliquer une méthode en quatre étapes pour trancher entre quasi-synonymes C2 dans les textes lacunaires.'),
    [
      b('Distinguish legal and argumentative near-synonyms (abroger vs résilier; éluder vs étayer vs alléguer)', 'Distinguer des quasi-synonymes précis (abroger / résilier ; éluder / étayer / alléguer)'),
      b('Use post-blank syntax, collocation partners, and polarity clues to eliminate C2 distractors fast', 'Utiliser indices syntaxiques, collocations et polarité logique pour éliminer vite les distracteurs'),
      b('Conjugate craindre in the present subjunctive and complete a 4-blank C2 cloze passage', 'Conjuguer craindre au subjonctif présent et résoudre un texte lacunaire à quatre trous'),
    ],
    13,
    [
      tip(
        b('The 4-step C2 Cloze (Texte lacunaire) algorithm', 'La méthode en 4 étapes face au texte lacunaire C2'),
        b(
          'Never read blindly word-by-word! Run four rapid filters on every blank:\n1. **Post-blank syntax**: check the preposition or mood right after the gap (`de`, `à`, `sur`, `que + subj/ind`).\n2. **Collocation bond**: check the adjacent noun (`abroger` a *law*, `résilier` a *contract/lease*).\n3. **Logical polarity**: check concessive/causal connectors (`certes… encore faut-il`, `loin de`).\n4. **Register match**: reject conversational or mismatched options.',
          'Ne lisez jamais au hasard ! Appliquez quatre filtres rapides sur chaque trou :\n1. **Syntaxe aval** : regardez la préposition ou le mode juste après le trou (`de`, `à`, `sur`, `que + subj/ind`).\n2. **Partenaire lexical** : vérifiez le nom associé (`abroger` une *loi*, `résilier` un *contrat*).\n3. **Polarité logique** : repérez les charnières (`certes… encore faut-il`, `loin de`).\n4. **Registre exact** : écartez toute familiarité.',
        ),
      ),
      card(
        b('C2 near-synonym precision: law, contracts & debate', 'Quasi-synonymes C2 : droit, contrats et argumentation'),
        b(
          'In C2 TEF cloze questions, all options fit the broad topic - only **object domain** tells them apart.',
          'Au C2, toutes les options appartiennent au même champ : seul l’**objet exact** permet de trancher.',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Exact domain / object', 'Objet exact'), b('Contrast', 'Ne pas confondre avec')],
            rows: [
              ['abroger', b('repeal a law, decree, article', 'loi, décret, règlement'), b('résilier (a lease, contract, subscription)', 'résilier (un bail, un contrat, un abonnement)')],
              ['abolir', b('abolish an institution, slavery, privilege', 'institution, coutume, peine capitale'), b('annuler (an appointment, flight, marriage)', 'annuler (un rendez-vous, un vol, un mariage)')],
              ['résilier', b('terminate a lease, insurance, contract', 'contrat, bail, police d’assurance'), b('abroger (a statute / legislative text)', 'abroger (un texte législatif)')],
              ['éluder', b('evade / dodge a question or difficulty', 'une question, un problème, un sujet'), b('étayer (substantiate a thesis with proof)', 'étayer (une thèse par des preuves)')],
              ['étayer', b('substantiate / back up an argument', 'une hypothèse, une thèse, un argument'), b('alléguer (offer a questionable pretext)', 'alléguer (avancer un prétexte discutable)')],
              ['entériner', b('formally ratify / endorse a fait accompli', 'une décision, un accord, un choix déjà acté'), b('abroger / invalider (repeal / invalidate)', 'abroger / invalider')],
            ],
          },
        },
      ),
      flash(
        b('Domain-locked C2 verbs', 'Verbes C2 à domaine spécifique'),
        [
          ['abroger une loi', b('to repeal a statute / decree', 'supprimer officiellement un texte de loi')],
          ['résilier un bail', b('to cancel / terminate a lease', 'rompre légalement un contrat')],
          ['éluder une question', b('to dodge / evade a question', 'esquiver habilement une question gênante')],
          ['étayer une thèse', b('to substantiate a thesis', 'appuyer une démonstration sur des preuves')],
          ['alléguer un motif', b('to allege / cite as pretext', 'mettre en avant comme excuse')],
          ['entériner une décision', b('to ratify / confirm formally', 'valider officiellement un état de fait')],
        ],
      ),
      mc(
        P.word,
        ['abroger', 'résilier', 'éluder', 'étayer'],
        {
          fr: 'Après de longs débats parlementaires, l’assemblée a finalement voté pour ___ cet article de loi jugé obsolète.',
          explain: b('Statutes and legal articles are repealed with « abroger »; private contracts/leases use « résilier ».', 'On « abroge » une loi ou un article réglementaire ; on « résilie » un contrat ou un bail.'),
        },
      ),
      mc(
        P.word,
        ['éludé', 'abrogé', 'entériné', 'résilié'],
        {
          fr: 'Loin de répondre sur le financement des retraites, l’invité a habilement ___ la question en changeant de sujet.',
          explain: b('« Éluder une question » = dodge/sidestep an awkward question cleanly.', '« Éluder une question » signifie l’esquiver adroitement sans y répondre.'),
        },
      ),
      hear(
        'Dans son éditorial du matin, la commentatrice souligne que le conseil municipal s’est contenté d’entériner un projet déjà bouclé en coulisses, sans chercher à étayer ses prévisions financières ni à répondre aux études indépendantes qui battaient en brèche l’utilité de ce troisième tunnel.',
        b('According to the commentator, what did the city council fail to do?', 'D’après la chroniqueuse, qu’a négligé de faire le conseil municipal ?'),
        [
          b('It merely rubber-stamped a pre-settled plan without backing up its financial forecasts or addressing critical studies.', 'Il s’est contenté de valider un projet déjà ficelé sans justifier ses chiffres ni répondre aux études critiques.'),
          b('It repealed the third-tunnel bylaw after examining independent studies.', 'Il a abrogé le projet de tunnel après avoir lu les études indépendantes.'),
          b('It cancelled its contracts with behind-the-scenes consultants.', 'Il a résilié ses contrats avec les consultants qui travaillaient en coulisses.'),
          b('It proved conclusively that the third tunnel was financially indispensable.', 'Il a solidement prouvé la rentabilité financière du troisième tunnel.'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('« Entériner un projet déjà bouclé » = rubber-stamp; « sans chercher à étayer » = without substantiating; « battaient en brèche » = undermined/refuted.', '« Entériner » (valider un fait acquis), « sans étayer » (sans preuves) et « battre en brèche » (contredire).'),
        },
      ),
      gap(
        P.completeText,
        'Si votre démonstration reste solidement ___ par des chiffres vérifiés, nul ne pourra vous reprocher d’avoir ___ les objections ; dès lors, la commission devrait ___ votre proposition, quitte à ___ l’ancien contrat de maintenance.',
        [['étayée'], ['éludé'], ['entériner'], ['résilier']],
        {
          choices: [
            ['étayée', 'résiliée', 'abrogée'],
            ['éludé', 'étayé', 'entériné'],
            ['entériner', 'abolir', 'éluder'],
            ['résilier', 'abroger', 'alléguer'],
          ],
          explain: b('démonstration étayée (backed by data); éludé les objections (dodged); entériner une proposition (ratify); résilier un contrat (cancel contract).', 'Chiffres qui étayent, objections éludées, proposition entérinée et contrat résilié.'),
        },
      ),
      sort(
        b('Sort each C2 verb by its primary object domain: Laws & Institutions, Contracts & Services, or Debate & Evidence.', 'Classez chaque verbe C2 selon son domaine d’objet : Lois / Institutions, Contrats / Services, ou Débat / Preuves.'),
        [b('Laws & Institutions', 'Lois & Institutions'), b('Contracts & Services', 'Contrats & Services'), b('Debate & Evidence', 'Débat & Preuves')],
        [
          ['abroger', 0],
          ['résilier', 1],
          ['étayer', 2],
          ['abolir', 0],
          ['souscrire (une assurance)', 1],
          ['éluder', 2],
        ],
      ),
      conj(
        'craindre',
        b('present subjunctive', 'subjonctif présent'),
        [
          ['que je', 'craigne'],
          ['que tu', 'craignes'],
          ['qu’il / elle', 'craigne'],
          ['que nous', 'craignions'],
          ['que vous', 'craigniez'],
          ['qu’ils / elles', 'craignent'],
        ],
        {
          given: [0],
          explain: b('Notice the palatal « -gn- » stem throughout, plus « -i- » in nous/vous (« craignions », « craigniez ») - essential for C2 formal spelling!', 'Radical « craign- » à toutes les personnes, avec « -i- » après gn pour nous/vous (« craignions », « craigniez »).'),
        },
      ),
      ord(
        P.order,
        'Ces données vérifiées viennent étayer l’hypothèse avancée dès l’hiver dernier.',
        {
          tr: b('These verified data substantiate the hypothesis put forward as early as last winter.', 'Ces données vérifiées viennent étayer l’hypothèse avancée dès l’hiver dernier.'),
          extra: ['abroger'],
          explain: b('Ces données vérifiées + viennent étayer + l’hypothèse avancée dès l’hiver dernier.', '« Venir étayer une hypothèse » = apporter des preuves concrètes à l’appui d’une thèse.'),
        },
      ),
    ],
    [
      b('Match the verb to its exact domain: abroger a law, abolir an institution/custom, résilier a contract/lease.', 'Respectez le domaine de chaque verbe : abroger une loi, abolir une institution, résilier un contrat/bail.'),
      b('In argument cloze tests: étayer (back with evidence) vs éluder (dodge a question) vs alléguer (offer as pretext).', 'En argumentation : étayer (prouver), éluder (esquiver) et alléguer (invoquer comme prétexte).'),
      b('Run the 4-step C2 Cloze check (syntax, collocation, polarity, register) before locking in any answer.', 'Appliquez toujours le filtre en 4 étapes : syntaxe aval, collocation, polarité et registre.'),
    ],
    [
      ['abroger', b('to repeal (a law or decree)', 'supprimer officiellement un texte juridique')],
      ['résilier', b('to terminate / cancel (a contract)', 'rompre un contrat ou un abonnement')],
      ['éluder', b('to evade / sidestep', 'esquiver habilement')],
      ['étayer', b('to substantiate / support with evidence', 'appuyer sur des preuves')],
      ['entériner', b('to ratify / confirm officially', 'valider officiellement une décision')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-20-l5-devoir-note', 'tef26-gr-20-l5-devoir-note-fr'],
    b('Graded TEF Assignment: C2 Mastery, Inversion & Cloze Capstone', 'Devoir noté type TEF : maîtrise C2, inversion et textes lacunaires'),
    b('Conquer a full C2 assessment featuring editorial reading, single-play audio nuance, complex inversion, cloze precision, and an editorial chronicle.', 'Relevez le défi final C2 : tribune minutée, écoute unique, inversion complexe, texte lacunaire et chronique éditoriale.'),
    [
      b('Solve C2 Lexique & Structure items combining complex inversion, expletive ne, and exact collocations', 'Résoudre des items C2 croisant inversion complexe, ne explétif et collocations figées'),
      b('Select accurate C2 terms in multi-blank textes lacunaires under timed exam discipline', 'Trancher sans hésitation dans les textes lacunaires C2 sous contrainte de temps'),
      b('Write a 110-150 word C2 editorial chronicle incorporating inversion, expletive ne, ne without pas, and rare collocations', 'Rédiger une chronique éditoriale C2 de 110 à 150 mots intégrant inversion, ne explétif et collocations fines'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Ultimate C2 Standard', 'Devoir noté type TEF : exigence finale C2'),
        b(
          'Simulate the final high-band stretch of TEF 2026 (zero penalty for guessing, answer every timed question). Double-check **subject pronouns on complex inversions**, **expletive vs negative ne**, and **domain-specific collocations** before writing your **110-150 word** C2 chronicle.',
          'Conditions des dernières questions C2 du TEF 2026 (zéro point négatif : répondez à tout). Vérifiez **les pronoms de reprise en inversion complexe**, **ne explétif ou négation**, et **les collocations exactes**, puis rédigez votre chronique C2 de **110 à 150 mots**.',
        ),
      ),
      doc(
        DOC_C2_EXAM,
        b('In DOC_C2_EXAM, what do the local authorities demand and why?', 'Dans cette tribune, que réclament les collectivités locales et pour quelle raison ?'),
        [
          b('A regulatory pause, because rushed televised reforms undermine public credibility and field teams need time to evaluate impacts.', 'Une pause réglementaire, car les réformes précipitées nuisent à la crédibilité publique et les équipes manquent de temps pour évaluer.'),
          b('More televised announcements so citizens believe reforms are moving faster.', 'Davantage d’annonces télévisées afin d’accélérer le rythme des réformes.'),
          b('Immediate suspension of field evaluations so structural blocks disappear.', 'La suppression immédiate des évaluations de terrain pour lever les blocages.'),
          b('Smaller budgets for local authorities that fail to follow rushed reforms.', 'Une réduction des budgets locaux pour sanctionner les retards.'),
        ],
        {
          timer: 75,
          explain: b('« Bat en brèche la crédibilité… plus sûrement qu’on ne le soupçonne » (expletive ne) + « Encore faudrait-il accorder… le temps de l’évaluation ; aussi les collectivités… ont-elles réclamé » (therefore!).', '« Bat en brèche » + ne explétif + « Encore faudrait-il » + « aussi… ont-elles réclamé » (donc).'),
        },
      ),
      hear(
        'À l’antenne ce soir : le directeur assure que son plan social reste modéré ; tant s’en faut, répondent les syndicats, qui accusent la direction de faire fi de l’accord signé l’an dernier et exigent qu’elle coupe court dès demain aux rumeurs de délocalisation.',
        b('What do the unions demand of management in this radio summary?', 'Qu’exigent les syndicats de la direction selon ce flash du soir ?'),
        [
          b('They reject management’s claim of moderation, accuse it of flouting last year’s agreement, and demand an immediate end to offshoring rumours.', 'Ils contestent vivement la modération annoncée, lui reprochent d’ignorer l’accord passé et exigent qu’elle mette fin aux rumeurs de délocalisation.'),
          b('They agree the restructuring plan is moderate and supports last year’s agreement.', 'Ils reconnaissent la modération du plan social et valident l’accord de l’an dernier.'),
          b('They ask management to ignore last year’s agreement and move jobs abroad.', 'Ils demandent à la direction de ne pas tenir compte de l’accord pour délocaliser.'),
          b('They praise management for silencing all rumours yesterday.', 'Ils félicitent la direction d’avoir déjà coupé court à toutes les rumeurs hier.'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('« Tant s’en faut » = strongly far from moderate; « faire fi de » = flout/ignore; « couper court aux rumeurs » = put an abrupt stop to rumours.', '« Tant s’en faut » (pas du tout), « faire fi de » (mépriser) et « couper court à » (arrêter net).'),
        },
      ),
      mc(
        P.best,
        [
          'le ministère a-t-il dû',
          'doit le ministère',
          'a dû le ministère',
          'qu’a dû le ministère',
        ],
        {
          fr: 'Le budget ayant été réduit de moitié dès janvier, aussi ___ renoncer à ce chantier démesuré.',
          timer: 35,
          explain: b('Sentence-initial consequence « aussi » + noun subject « le ministère » in past tense -> complex inversion « le ministère a-t-il dû ».', 'Inversion complexe au passé après « aussi » : nom avant le verbe + pronom de reprise « a-t-il ».'),
        },
      ),
      mc(
        P.word,
        ['résilier', 'abroger', 'abolir', 'éluder'],
        {
          fr: 'Mécontente des retards répétés du prestataire, l’université a décidé de ___ le contrat de maintenance informatique avant son échéance.',
          timer: 35,
          explain: b('Contracts and leases are cancelled with « résilier » (« abroger » applies to laws/decrees, « abolir » to institutions).', 'On « résilie » un contrat ou un bail (tandis qu’on « abroge » une loi).'),
        },
      ),
      mc(
        P.form,
        ['ne', 'n’en', 'ne pas', 'rien'],
        {
          fr: 'L’impact social de cette restructuration s’avère bien plus profond qu’on ___ le pressentait il y a six mois.',
          timer: 35,
          explain: b('Comparative inequality (« plus profond que… ») uses expletive « ne » (non-negative!) without « pas ».', 'Comparaison d’inégalité (« plus profond que ») : « ne » explétif seul, sans « pas ».'),
        },
      ),
      gap(
        P.completeText,
        'Cette étude indépendante a ___ en brèche plusieurs idées reçues ; face à ces preuves, la commission devra bien ___ la réforme proposée, après avoir pris ___ des réserves locales, car on ne ___ ignorer plus longtemps l’avis des usagers.',
        [['battu'], ['entériner'], ['acte'], ['saurait']],
        {
          choices: [
            ['battu', 'cassé', 'frappé'],
            ['entériner', 'éluder', 'résilier'],
            ['acte', 'fi', 'mesure'],
            ['saurait', 'peut pas', 'va'],
          ],
          explain: b('battre en brèche; entériner la réforme; prendre acte de; on ne saurait (+ inf., no pas).', 'Quatre réflexes C2 réunis : « battre en brèche », « entériner », « prendre acte de » et « on ne saurait ».'),
        },
      ),
      ord(
        P.order,
        'Toujours est-il que cette réforme n’a pas encore porté ses fruits.',
        {
          tr: b('Be that as it may, this reform has not yet borne fruit.', 'Toujours est-il que cette réforme n’a pas encore porté ses fruits.'),
          extra: ['peu'],
          explain: b('Toujours est-il que + cette réforme n’a pas encore porté ses fruits.', 'Locution concessive C2 « toujours est-il que » (= néanmoins, le fait reste que).'),
        },
      ),
      pairs(
        P.match,
        [
          ['aussi faut-il', b('therefore one must', 'par conséquent il faut')],
          ['tant s’en faut', b('far from it / quite the contrary', 'il s’en faut de beaucoup')],
          ['couper court à', b('to cut short / halt abruptly', 'mettre fin net à')],
          ['abroger', b('to repeal (a statute or decree)', 'annuler officiellement une loi')],
          ['faire fi de', b('to disregard openly / flout', 'ne tenir aucun compte de')],
        ],
      ),
      write(
        b('Capstone C2 Chronicle: Critique a hasty transit announcement (110-150 words)', 'Tâche finale C2 : rédiger une chronique éditoriale (110-150 mots)'),
        b('Write a 110-150 word C2 editorial chronicle critiquing a municipality’s sudden decision to cut three suburban bus routes. You MUST integrate naturally: (1) at least one stylistic inversion (Aussi convient-il… / Encore faudrait-il…), (2) one expletive ne (plus… qu’on ne le… or avant que… ne…), (3) one literary ne without pas (on ne saurait), and (4) at least two exact C2 collocations (battre en brèche, couper court à, faire fi de, prendre acte de).', 'Rédigez une chronique éditoriale C2 (110 à 150 mots) critiquant la suppression soudaine de trois lignes de bus périphériques. Intégrez avec naturel : (1) au moins une inversion stylistique (Aussi convient-il… / Encore faudrait-il…), (2) un ne explétif (plus… qu’on ne le… ou avant que… ne…), (3) un ne sans pas (on ne saurait), et (4) au moins deux collocations C2 exactes (battre en brèche, couper court à, faire fi de, prendre acte de).'),
        110,
        150,
        [
          b('Includes accurate stylistic inversion (Aussi convient-il / Encore faudrait-il)', 'Intègre au moins une inversion stylistique exacte (Aussi convient-il / Encore faudrait-il)'),
          b('Uses non-negative expletive ne and literary ne without pas (on ne saurait)', 'Emploie avec justesse le ne explétif et la négation soutenue sans pas (on ne saurait)'),
          b('Deploys at least two exact C2 collocations naturally within 110-150 words', 'Mobilise au moins deux collocations C2 exactes entre 110 et 150 mots'),
        ],
        'Le communiqué municipal diffusé hier prétend couper court aux critiques concernant la suppression de trois lignes de bus périphériques. Force est de constater que cette décision fait fi des réalités quotidiennes de milliers d’actifs, tant s’en faut qu’elle réponde à leurs besoins réels. L’étude d’impact publiée en annexe bat d’ailleurs en brèche l’argument officiel d’une fréquentation marginale : les chiffres sont bien plus éloquents qu’on ne le prétend. On ne saurait dès lors prendre acte d’un tel revirement sans réclamer des garanties concrètes avant que ce calendrier ne devienne irréversible. Aussi convient-il de suspendre l’arrêté et d’ouvrir une concertation transparente avec les communes voisines. Encore faudrait-il veiller à ce que l’accessibilité territoriale demeure une priorité absolue pour la collectivité.',
        {
          phrases: ['couper court aux critiques', 'fait fi des réalités', 'tant s’en faut', 'bat… en brèche', 'qu’on ne le prétend', 'On ne saurait', 'prendre acte de', 'avant que… ne devienne', 'Aussi convient-il', 'Encore faudrait-il'],
          modelNote: b('Every C2 hallmark flows organically: four exact collocations, two stylistic inversions (« Aussi convient-il », « Encore faudrait-il »), two expletive ne (« qu’on ne le prétend », « avant que… ne devienne »), and « on ne saurait ».', 'Chaque marqueur C2 s’enchaîne avec fluidité : quatre collocations exactes, deux inversions stylistiques, deux ne explétifs et « on ne saurait ».'),
        },
      ),
    ],
    [
      b('Check subject-verb agreement and complex pronoun echo (la réforme fut-elle, les élus ont-ils) on every C2 inversion.', 'Vérifiez accord et pronom de reprise sur chaque inversion complexe (la réforme fut-elle, les élus ont-ils).'),
      b('Read expletive ne as stylistic apprehension or comparison, never as negation unless « pas » appears.', 'Lisez le ne explétif comme un marqueur stylistique non négatif en l’absence de « pas ».'),
      b('Let syntax, domain-specific objects, and collocations settle C2 textes lacunaires rapidly.', 'Appuyez vos choix de textes lacunaires sur la syntaxe aval, le domaine d’objet et les collocations figées.'),
    ],
    [
      ['un arrêté', b('a municipal / administrative decree', 'décision écrite prise par une autorité')],
      ['la fréquentation', b('ridership / attendance', 'nombre d’usagers ou de visiteurs')],
      ['éloquent', b('telling / eloquent', 'très significatif, convaincant')],
      ['irréversible', b('irreversible', 'qu’on ne peut plus annuler')],
      ['l’accessibilité territoriale', b('regional transit access', 'facilité d’accès aux services sur un territoire')],
    ],
  ),
];

export default lessons;
