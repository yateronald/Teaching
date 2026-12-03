import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Ultimate C2 / NCLC 10+ complete 4-skill TEF 2026 benchmark. Master the finest edge of Francophone comprehension and expression: decoding deadpan listening antiphrasis, polite committee refusals, and philosophical presuppositions; wielding C2 syntax inversions, idioms (battre en brèche, obérer, ressortir à, à l’envi), and literary precision in Section A & B writing; and commanding spontaneous Section A legal/institutional probing plus witty, measured Section B persuasion before a double jury.',
    'Banc d’essai complet niveau C2 / NCLC 10+ couvrant les quatre épreuves du TEF 2026. Maîtrisez l’extrême finesse de la compréhension et de l’expression : décoder antiphrases sèches en CO, refus diplomatiques et présupposés philosophiques en CE ; manier inversions C2 et locutions soutenues (battre en brèche, obérer, ressortir à, à l’envi) en Expression écrite ; et convaincre devant le double jury en Expression orale par la justesse juridique, la répartie souriante et la sobriété rhétorique.',
  ),
  outcomes: [
    b('Decode C2 irony, faint praise, unstated presuppositions, and subtle statistical fallacies in CE and single-play CO', 'Décoder ironie froide, éloges tièdes, présupposés et sophismes statistiques en CE et CO unique'),
    b('Conduct spontaneous Section A legal/ethical probes and witty, zero-pushiness Section B C2 debates', 'Mener l’EO Section A sur des clauses complexes et convaincre en Section B C2 par l’humour fin et l’écoute'),
    b('Craft compressed journalistic Section A prose (85-130 w) and restrained philosophical Section B letters (205-260 w)', 'Rédiger un fait divers vif (85-130 mots) et une lettre philosophique sobre (205-260 mots) dignes du C2'),
    b('Command high-register idioms (battre en brèche, ressortir à, infirmer, à rebours de) with zero syntactic slips', 'Maîtriser tournures et verbes C2 (battre en brèche, ressortir à, infirmer, convaincre) sans aucune faille'),
  ],
};

const DOC_CRITIQUE_ARCHI_C2: Doc = {
  look: 'article',
  title: b('Critique culturelle : Une élégance d’épure sans hospitalité', 'Critique culturelle : Une élégance d’épure sans hospitalité'),
  text: 'En privilégiant une géométrie d’une sobriété irréprochable, la nouvelle médiathèque municipale bat en brèche la surenchère décorative des années précédentes. Force est toutefois de constater que cette perfection formelle, qui ressortit davantage au manifeste sculptural qu’à l’usage ordinaire, laisse peu de prise à l’appropriation spontanée des lecteurs du quartier.',
};

const DOC_LETTRE_REFUS_C2: Doc = {
  look: 'letter',
  title: b('Comité de rédaction : Avis sur votre essai soumis', 'Comité de rédaction : Avis sur votre essai soumis'),
  text: 'Chère Madame,\nLe comité a examiné avec beaucoup d’estime votre manuscrit consacré aux sociabilités numériques rurales et salue la finesse de votre enquête de terrain.\n\nNéanmoins, la ligne éditoriale actuelle de notre collection privilégie des synthèses brèves destinées au grand public, si bien que votre approche résolument érudite ne saurait rencontrer chez nous l’écho qu’elle mérite. Nous vous encourageons vivement à solliciter des presses universitaires spécialisées.',
};

const DOC_CHARTE_BUDGET_CITOYEN: Doc = {
  look: 'notice',
  title: b('Ville de Genève - Charte du budget participatif citoyen', 'Ville de Genève - Charte du budget participatif citoyen'),
  text: 'DISPOSITIF PILOTE DE GOUVERNANCE PARTAGÉE\nLes résidents peuvent proposer et soumettre au vote des projets d’aménagement local dotés d’une enveloppe annuelle dédiée.\n• Tout dossier retenu fait l’objet d’un examen de faisabilité juridique et financière avant le scrutin public\n• Les porteurs de projet doivent signer une déclaration stricte d’absence d’intérêt personnel\n• Contactez le greffe citoyen pour connaître les seuils d’éligibilité et voies de recours.',
};

const DOC_LEAD_MUSEE_TABOURET: Doc = {
  look: 'article',
  title: b('Faits divers insolite - Musée d’art contemporain à Lyon', 'Faits divers insolite - Musée d’art contemporain à Lyon'),
  text: 'Hier à Lyon, un musée d’art contemporain a découvert avec stupeur qu’une pièce exposée depuis trois ans sous le titre « Silence géométrique » n’était en réalité qu’un tabouret en plastique oublié par des déménageurs. Poursuivez ce fait divers avec mordant et sobriété journalistique (85 à 130 mots).',
};

const DOC_SUJET_ALGORITHMES_C2: Doc = {
  look: 'article',
  title: b('Débat C2 : Algorithmes de recommandation et médiation critique', 'Débat C2 : Algorithmes de recommandation et médiation critique'),
  text: '« L’efficacité des algorithmes de recommandation rend désormais superflue la médiation critique des journalistes et des libraires. »\nRédigez une lettre argumentée au journal (205 à 260 mots) au niveau C2 / NCLC 10+.',
};

const DOC_EXAM_PHILO_VITESSE: Doc = {
  look: 'page',
  title: b('Essai politique : Réactivité immédiate contre délibération', 'Essai politique : Réactivité immédiate contre délibération'),
  text: 'Célébrée au nom de la proximité démocratique, la consultation instantanée à un clic obère souvent ce qu’elle prétend servir. Privée du temps long nécessaire à l’écoute des objections adverses, l’opinion immédiate cristallise des réflexes impulsifs là où la délibération exigeait précisément la confrontation patiente des raisons et le mûrissement d’un compromis éclairé.',
};

const DOC_EXAM_ETHIQUE_INDICATEURS: Doc = {
  look: 'notice',
  title: b('Note de synthèse : Limites des indicateurs chiffrés', 'Note de synthèse : Limites des indicateurs chiffrés'),
  text: 'S’il demeure légitime d’évaluer l’usage des ressources publiques par des données vérifiables, toute confusion entre l’indicateur mesurable et la finalité réelle du service fausse le jugement. Ce qui ressortit au suivi comptable ne saurait ni se substituer à l’appréciation singulière des équipes de terrain ni prévaloir sur la qualité relationnelle offerte aux usagers.',
};

const C = 'tef26-tr-10';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-10-l1-c2-nclc10-mastery-code', 'tef26-tr-10-l1-criteres-excellence-c2-nclc10'],
    b('C2 / NCLC 10+ Benchmark: Irony, Subtext & Elegance', 'Palier C2 / NCLC 10+ : ironie, implicite et élégance'),
    b('Cross the final threshold from strong C1 to C2 / NCLC 10+ by reading faint praise, decoding deadpan CO antiphrasis, and refining syntax.', 'Franchir le dernier palier du C1 vers le C2 / NCLC 10+ : lire les éloges ambigus, capter l’antiphrase orale et polir la syntaxe.'),
    [
      b('Contrast C1 fluency against C2 / NCLC 10+ effortless idiomatic restraint across all four papers', 'Distinguer l’aisance C1 de la maîtrise C2 / NCLC 10+ dans les quatre épreuves du TEF'),
      b('Decode faint architectural/cultural praise and deadpan spoken antiphrasis without literal misreading', 'Décoder critiques feutrées et antiphrases froides à l’oral sans contresens littéral'),
      b('Wield high-register C2 idioms (battre en brèche, ressortir à, obérer, à rebours de) seamlessly', 'Employer avec naturel les locutions C2 (battre en brèche, ressortir à, obérer, à rebours de)'),
    ],
    12,
    [
      exam(
        b('What Defines NCLC 10+ / C2 on TEF 2026', 'Ce qui distingue le NCLC 10+ / C2 au TEF 2026'),
        b(
          'Reaching **C2 (NCLC 10-12)** demands more than clean grammar or strong vocabulary: it requires **zero visible scaffolding** and **instant recognition of implicit subtext**.\n• **CE & CO**: You catch faint praise (*« sobriété irréprochable… qui laisse peu de prise à l’usage »*), unstated presuppositions, and deadpan irony.\n• **EE & EO**: You replace formulaic transitions with conceptual mastery, handle cynical pushback with wit and restraint, and match register to nuance effortlessly.',
          'Atteindre **C2 (NCLC 10-12)** exige bien plus qu’une grammaire juste : cela suppose **zéro échafaudage visible** et une **lecture instantanée de l’implicite**.\n• **CE & CO** : vous captez l’éloge empoisonné, les présupposés et l’antiphrase sans marque appuyée.\n• **EE & EO** : vous remplacez les formules scolaires par une prose fluide, désarmez le cynisme avec humour fin et ajustez chaque registre avec justesse.',
        ),
      ),
      card(
        b('Four Hallmarks of C2 / NCLC 10+ Performance', 'Quatre signatures du niveau C2 / NCLC 10+'),
        b(
          'Measure your readiness against these exact C2 indicators across the full battery:',
          'Évaluez votre précision sur ces quatre indicateurs C2 sur l’ensemble du TEF :',
        ),
        {
          table: {
            head: [b('Paper', 'Épreuve'), b('C2 / NCLC 10+ Hallmark', 'Signature C2 / NCLC 10+')],
            rows: [
              ['CE (40 Q)', b('Spotting presuppositions, faint praise, and quotation-mark irony instantaneously', 'Repérer d’emblée présupposés, éloges tièdes et ironie typographique')],
              ['CO (40 Q)', b('Tracking deadpan sarcasm, degree qualifiers (tout au plus), and rapid panel disagreements', 'Saisir l’antiphrase sèche, l’atténuation (« tout au plus ») et les débats vifs')],
              ['EE (60 min)', b('Concise journalistic flair (Sec A) + restrained philosophical prose without clichés (Sec B)', 'Brio journalistique (Sec A) + sobriété philosophique sans clichés (Sec B)')],
              ['EO (15 min)', b('Probing legal/institutional limits (Sec A) + witty, empathetic répartie under pushback (Sec B)', 'Précision juridique (Sec A) + répartie souriante et élégante (Sec B)')],
            ],
          },
        },
      ),
      flash(
        b('High-precision C2 idioms & verbs', 'Locutions et verbes de précision C2'),
        [
          ['battre en brèche', b('to thoroughly challenge / shatter a prevailing notion', 'contester de front et invalider une idée ou pratique')],
          ['obérer', b('to heavily burden / compromise future prospects', 'compromettre gravement en imposant une lourde charge')],
          ['ressortir à (+ COI)', b('to belong to the domain/jurisdiction of (NOT sortir!)', 'relever de tel domaine ou juridiction (conjug. : ressortit)')],
          ['à l’envi', b('eagerly / repeatedly / vying with one another', 'à qui mieux mieux, abondamment')],
          ['à rebours de', b('contrary to / against the grain of', 'à l’opposé exact d’une tendance ou croyance')],
          ['sous couvert de', b('under the pretext / guise of', 'sous l’apparence trompeuse de')],
        ],
      ),
      doc(
        DOC_CRITIQUE_ARCHI_C2,
        b('What ultimate reserve does this architectural review express despite praising the building’s formal perfection?', 'Quelle réserve finale cette critique formule-t-elle malgré l’éloge de la perfection formelle du bâtiment ?'),
        [
          b('The library functions more as a sculptural statement than an inviting space that local readers can easily make their own.', 'La médiathèque relève davantage de l’exercice sculptural que d’un lieu accueillant propice à l’usage spontané du public.'),
          b('The building repeats the excessive ornamental decoration of the previous decade.', 'L’édifice reproduit la surenchère décorative de la décennie précédente.'),
          b('Neighborhood residents already gather spontaneously in its formal spaces every afternoon.', 'Les habitants du quartier s’approprient déjà spontanément ses espaces tous les jours.'),
          b('Its structural geometry suffers from sloppy craftsmanship and visible flaws.', 'Sa géométrie souffre d’une exécution négligée et de défauts visibles.'),
        ],
        {
          timer: 45,
          explain: b('« Bat en brèche » praises breaking with past ornament, then « Force est toutefois de constater… laisse peu de prise à l’appropriation spontanée » delivers the core critique.', 'L’éloge initial de la sobriété précède le bémol principal : œuvre sculpturale froide qui freine l’usage spontané des lecteurs.'),
        },
      ),
      hear(
        'Quelle merveilleuse inspiration que de réduire de moitié les horaires de la bibliothèque municipale tout en lançant une campagne d’affichage célébrant l’accès universel à la lecture : on ne saurait illustrer avec plus de panache l’art de l’économie créative.',
        b('What attitude conveys the speaker’s true point in this deadpan radio remark?', 'Quelle attitude réelle exprime cette remarque radiophonique ?'),
        [
          b('Biting sarcasm mocking the contradiction between cutting library hours and praising universal reading access', 'Une ironie mordante dénonçant la contradiction entre la baisse des horaires et les slogans sur la lecture pour tous'),
          b('Sincere praise for combining budget savings with innovative library schedules', 'Un éloge sincère de l’alliance entre économies et nouveaux horaires'),
          b('Optimism that poster campaigns compensate completely for shorter opening hours', 'La conviction que l’affichage compense largement les heures d’ouverture réduites'),
          b('Neutral reporting on an uncontroversial municipal budget update', 'Un compte rendu neutre d’une réorganisation budgétaire consensuelle'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Deadpan antiphrasis: « Quelle merveilleuse inspiration… on ne saurait illustrer avec plus de panache l’art de l’économie créative » exposes hypocrisy.', 'Antiphrase sèche soulignant le décalage entre réduction des horaires et campagne d’affichage grandiloquente.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('La conviction implicite que toute innovation numérique garantit automatiquement un progrès humain sans examen critique.', 'La conviction implicite que toute innovation numérique garantit automatiquement un progrès humain sans examen critique.'),
          b('La preuve statistique que la tradition l’emporte systématiquement sur les outils modernes.', 'La preuve statistique que la tradition l’emporte systématiquement sur les outils modernes.'),
          b('L’affirmation explicite que les ingénieurs devraient diriger toutes les bibliothèques publiques.', 'L’affirmation explicite que les ingénieurs devraient diriger toutes les bibliothèques publiques.'),
          b('Le rejet total de toute forme de technique ou d’outil informatisé dans la société.', 'Le rejet total de toute forme de technique ou d’outil informatisé dans la société.'),
        ],
        {
          fr: 'Dans « Célébrer sans nuance la moindre nouveauté technique comme un progrès moral présuppose que le changement vaut amélioration », quel présupposé l’auteur dénonce-t-il ?',
          timer: 45,
          explain: b('« Présuppose que le changement vaut amélioration » directly exposes the unexamined assumption equating mere novelty with human progress.', 'Le verbe « présuppose » révèle la prémisse cachée qui assimile toute nouveauté technique à un progrès moral.'),
        },
      ),
      pairs(
        P.match,
        [
          ['battre en brèche', b('to shatter / forcefully refute an accepted idea', 'remettre vigoureusement en cause une norme établie')],
          ['obérer l’avenir', b('to saddle / compromise future capacity', 'hypothéquer les marges d’action futures par une charge lourde')],
          ['ressortir à', b('to fall within the scope or domain of', 'relever juridiquement ou logiquement d’un domaine')],
          ['à rebours de', b('contrary to / running counter to', 'à l’opposé d’une opinion dominante ou d’un courant')],
          ['à l’envi', b('ceaselessly / in competitive abundance', 'à qui mieux mieux, de façon répétée et zélée')],
        ],
      ),
      gap(
        P.completeText,
        '___ d’une vision simpliste qui assimile vitesse et justesse, cet essai montre que la précipitation ___ la qualité du débat ; une telle dérive ___ dès lors à l’éthique démocratique plutôt qu’à un simple choix technique.',
        [['À rebours'], ['obère'], ['ressortit']],
        {
          choices: [
            ['À rebours', 'À l’envi', 'Sous couvert'],
            ['obère', 'salue', 'élucide'],
            ['ressortit', 'infirme', 'convainc'],
          ],
          explain: b('« À rebours d’une vision » (contrary to), « obère » (compromises/weighs down), and « ressortit à » (falls under the domain of).', '« À rebours de », « obère la qualité » et « ressortit à l’éthique » (du verbe ressortir à = relever de).'),
        },
      ),
      ord(
        P.order,
        'Loin de servir la clarté du débat, cette surenchère verbale en dissout le sens.',
        {
          tr: b('Far from serving the clarity of the debate, this verbal escalation dissolves its meaning.', 'Loin de servir la clarté du débat, cette surenchère verbale en dissout le sens.'),
          extra: ['toujours'],
          explain: b('Concise C2 clause « Loin de servir X, cette surenchère… en dissout le sens » using pronoun « en » cleanly.', 'Reprise pronominale élégante par « en » (= du débat) après « Loin de servir… ».'),
        },
      ),
      say(
        'À rebours de toute précipitation, le discernement exige le temps long de l’écoute et de la nuance.',
        b('Contrary to all haste, discernment requires the slow, patient time of listening and nuance.', 'À rebours de toute précipitation, le discernement exige le temps long de l’écoute et de la nuance.'),
        { tip: b('Deliver « À rebours de toute précipitation » with poised calm and clear rhythmic stress on « temps long ».', 'Posez « À rebours de toute précipitation » avec maîtrise avant de souligner « le temps long ». ') },
      ),
    ],
    [
      b('Read praise sentences slowly in C2 CE/CO: qualifying turns (« Force est toutefois de constater… ») carry the real judgment.', 'En CE et CO C2, méfiez-vous des éloges d’ouverture qui préparent une réserve décisive après « toutefois » ou « encore que ».'),
      b('Know the crucial difference: ressortir à (3rd grp. takes -it: ressortit à = falls under domain) vs ressortir de (went out again).', 'Distinguez « ressortit à » (relève de, 2e/3e groupe sans s intercalé : ressortit) de « ressortir de ».'),
      b('Drop overt rhetorical signals and let precise verbs (obérer, élucider, dissoudre) carry C2 emphasis.', 'Laissez la précision du verbe (obérer, dissoudre, infirmer) porter la nuance plutôt que des adverbes excessifs.'),
    ],
    [
      ['ressortir à', b('to fall under the jurisdiction/domain of', 'relever de tel ordre ou domaine (il ressortit à)')],
      ['obérer', b('to burden heavily / jeopardize', 'grever lourdement ou compromettre l’avenir')],
      ['à rebours de', b('against the grain / contrary to', 'en sens inverse d’une idée reçue')],
      ['une épure', b('a stripped-down / austere pure design', 'dessin ou forme d’une extrême sobriété linéaire')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-10-l2-c2-listening-irony-clinic', 'tef26-tr-10-l2-clinique-ecoute-ironie-c2'],
    b('C2 Listening Inference & Editorial Irony Clinic', 'Clinique C2 : inférence orale, refus feutrés et nuances'),
    b('Spot damning with faint praise, distinguish conjunctural vs structural claims, and catch polite rejections on a single listen.', 'Démasquer les éloges tièdes, distinguer conjoncturel et structurel et lire les refus courtois dès la première prise.'),
    [
      b('Identify when literary or academic praise masks sharp criticism (faint praise + missing daring)', 'Repérer quand un compliment littéraire ou académique masque une critique nette'),
      b('Distinguish infirmer vs confirmer and conjoncturel vs structurel in rapid economic panel audio', 'Distinguer infirmer/confirmer et conjoncturel/structurel dans un débat économique rapide'),
      b('Decode polite institutional refusal letters hiding clear rejection behind warm opening praise', 'Décoder les lettres de refus courtois dissimulant l’exclusion sous des formules élogieuses'),
    ],
    12,
    [
      trap(
        b('Three C2 Traps: Faint Praise, Paronym Swap & Polite Rejection', 'Trois pièges C2 : éloge tiède, paronyme et refus feutré'),
        b(
          'C2 distractors exploit surface politeness:\n1. **Damning with faint praise**: *« D’une facture académique irréprochable, ce récit s’abstient de toute audace »* = **predictable and unoriginal**, NOT glowing endorsement!\n2. **Paronym reversal**: **infirmer** means to **disprove/invalidate** (opposite of *confirmer*!), and **conjoncturel** means **temporary/contextual** (NOT *conjectural*!).\n3. **Velvet refusal**: Letters starting *« avec beaucoup d’estime… »* often conclude *« ne saurait rencontrer chez nous l’écho qu’elle mérite »* = **rejected**.',
          'Les distracteurs C2 exploitent la politesse de surface :\n1. **Éloge empoisonné** : *« D’une facture académique irréprochable, ce récit s’abstient de toute audace »* = **académique et convenu**, pas un triomphe !\n2. **Inversion paronymique** : **infirmer** signifie **invalider** (contraire de *confirmer*), et **conjoncturel** veut dire **lié au contexte passager** (à ne pas confondre avec *conjectural*).\n3. **Refus feutré** : *« avec beaucoup d’estime… ne saurait rencontrer l’écho qu’elle mérite »* = **refus poli mais ferme**.',
        ),
      ),
      tip(
        b('Watch Minimizing Degree Words in C2 Listening', 'Guettez les réducteurs d’intensité à l’oral C2'),
        b(
          'Listen closely for quiet limiters such as **tout au plus** (*at most*), **guère** (*scarcely*), **faute de mieux** (*for want of anything better*), and **un vernis de** (*a mere veneer of*). One tiny limiter shifts an option from "clear success" to "superficial patch".',
          'À l’écoute C2, repérez les atténuateurs discrets : **tout au plus**, **guère**, **faute de mieux**, **un simple vernis de**. Un seul de ces mots fait passer un bilan du « succès net » au « rafistolage superficiel ».',
        ),
      ),
      flash(
        b('C2 degree qualifiers & scholarly contrasts', 'Nuances d’intensité et oppositions savantes C2'),
        [
          ['tout au plus', b('at the very most (limiting scope)', 'au maximum, sans rien accorder de plus')],
          ['infirmer une hypothèse', b('to disprove / refute a hypothesis', 'démontrer qu’une hypothèse est fausse (≠ confirmer)')],
          ['conjoncturel / structurel', b('temporary cyclical / deep systemic', 'passager et circonstanciel / profond et durable')],
          ['un vernis de', b('a superficial veneer / coating of', 'apparence trompeuse de sérieux ou de culture')],
          ['faute de mieux', b('for want of anything better', 'par défaut, sans enthousiasme réel')],
          ['sans coup férir', b('without striking a blow / unopposed', 'facilement, sans rencontrer d’opposition')],
        ],
      ),
      hear(
        'À n’en pas douter, le dernier roman de Marc Valois témoigne d’une érudition historique scrupuleuse et d’une prose d’une correction irréprochable. On regrettera tout au plus que, soucieux de ne dérouter aucun lecteur, l’auteur s’abstienne avec constance du moindre risque stylistique, livrant une fresque aussi lisse qu’attendue.',
        b('How does this literary critic ultimately judge Marc Valois’s new novel?', 'Quel jugement global la critique littéraire porte-t-elle finalement sur ce roman ?'),
        [
          b('Technically well-researched and grammatically polished, yet overly safe, predictable, and devoid of stylistic boldness.', 'Documenté et grammaticalement soigné, mais trop sage, prévisible et dépourvu d’audace stylistique.'),
          b('Revolutionary in its daring narrative experiments despite numerous historical mistakes.', 'Révolutionnaire par son audace narrative malgré de nombreuses erreurs historiques.'),
          b('Completely unreadable due to chaotic grammar and confusing syntax.', 'Illisible en raison d’une prose confuse et mal maîtrisée.'),
          b('An unqualified masterpiece destined to shock conservative literary tastes.', 'Un chef-d’œuvre audacieux qui bouscule toutes les conventions littéraires.'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('Faint praise (« correction irréprochable ») pivots at « On regrettera tout au plus que… s’abstienne… du moindre risque stylistique, livrant une fresque aussi lisse qu’attendue ».', 'L’éloge académique cède devant « s’abstient du moindre risque stylistique, livrant une fresque aussi lisse qu’attendue ».'),
        },
      ),
      hear(
        'Contrairement aux chroniques alarmistes qui annonçaient dès janvier un effondrement durable du commerce de proximité, les relevés du dernier trimestre tendent plutôt à infirmer ce diagnostic catastrophiste. La baisse hivernale apparaît essentiellement conjoncturelle, imputable au calendrier des travaux de voirie, ce qui interdit d’y voir un déclin structurel.',
        b('What does the economist conclude from the latest quarterly retail figures?', 'Que conclut l’économiste au vu des derniers relevés trimestriels ?'),
        [
          b('The winter dip contradicts alarmist predictions because it reflects temporary roadwork disruptions rather than permanent decline.', 'La baisse hivernale infirme les discours alarmistes car elle tient à des travaux passagers plutôt qu’à un déclin durable.'),
          b('The quarterly data confirm an irreversible collapse of local neighborhood shops.', 'Les relevés confirment un effondrement irréversible des commerces de proximité.'),
          b('Roadwork schedules played no role whatsoever in winter retail turnover.', 'Les travaux de voirie n’ont joué aucun rôle dans le recul hivernal.'),
          b('Economists can now reliably predict permanent bankruptcy for downtown stores.', 'Les économistes prévoient désormais la disparition définitive des boutiques locales.'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Key verbs: « tendent à infirmer » (disprove alarmism) + « essentiellement conjoncturelle » (temporary due to street works, NOT structural).', '« Infirmer » signifie invalider le scénario catastrophe ; « conjoncturelle » l’oppose à « déclin structurel ».'),
        },
      ),
      doc(
        DOC_LETTRE_REFUS_C2,
        b('Despite praising the manuscript’s fieldwork, what exact decision does the editorial board communicate in this letter?', 'Malgré l’éloge de l’enquête de terrain, quelle décision exacte ce comité de rédaction communique-t-il ?'),
        [
          b('A polite refusal: the manuscript does not fit their current short general-audience editorial line and should be sent to university presses instead.', 'Un refus poli : l’ouvrage trop érudit ne correspond pas à la ligne actuelle grand public et est réorienté vers des presses universitaires.'),
          b('Conditional acceptance once the author lengthens the academic footnotes.', 'Une acceptation conditionnelle après allongement des notes académiques.'),
          b('An invitation to publish an abridged chapter inside their next general anthology.', 'Une invitation à publier un chapitre abrégé dans leur prochaine collection.'),
          b('A criticism claiming the rural fieldwork lacks seriousness and intellectual depth.', 'Un rejet motivé par le manque de sérieux de l’enquête rurale.'),
        ],
        {
          timer: 50,
          explain: b('« Ne saurait rencontrer chez nous l’écho qu’elle mérite » + redirecting to « presses universitaires spécialisées » = unambiguous polite rejection.', '« Ne saurait rencontrer l’écho » suivi du renvoi vers d’autres éditeurs constitue un refus diplomatique sans ambiguïté.'),
        },
      ),
      sort(
        b('Sort each critical sentence: Genuine High Praise vs Damning with Faint Praise / Irony.', 'Classez chaque phrase critique : Éloge authentique ou Critique feutrée / ironie.'),
        [b('Genuine high praise', 'Éloge authentique'), b('Faint praise / masked critique', 'Critique feutrée / ironique')],
        [
          ['Ce premier essai renouvelle en profondeur le regard porté sur les archives urbaines.', 0],
          ['Ce volume témoigne d’une sagesse scolaire irreprochable qui ne risque guère de troubler le lecteur.', 1],
          ['Sous un vernis d’audace méthodologique, l’étude reconduit tout au plus des lieux communs anciens.', 1],
          ['L’auteure allie une rigueur documentaire sans faille à une réelle originalité théorique.', 0],
          ['Voilà un bilan d’une sobriété fort économe en résultats vérifiables.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Les données récentes tendent à ___ l’hypothèse d’un déclin définitif : cet épisode demeure purement ___ et ne ___ nullement à une mutation durable des usages.',
        [['infirmer'], ['conjoncturel'], ['ressortit']],
        {
          choices: [
            ['infirmer', 'confirmer', 'proclamer'],
            ['conjoncturel', 'conjectural', 'structurel'],
            ['ressortit', 'obère', 'présuppose'],
          ],
          explain: b('« Infirmer » (disprove), « conjoncturel » (temporary circumstantial, NOT conjectural), and « ressortit à » (falls under / stems from).', '« Infirmer » (réfuter), « conjoncturel » (passager) et « ressortit à » (relève de).'),
        },
      ),
      ord(
        P.order,
        'Aucun indicateur comptable ne saurait ni expliquer ni remplacer le jugement humain.',
        {
          tr: b('No accounting indicator could either explain or replace human judgment.', 'Aucun indicateur comptable ne saurait ni expliquer ni remplacer le jugement humain.'),
          extra: ['pas'],
          explain: b('Formal modal negation « ne saurait ni X ni Y » (NEVER add « pas » with « aucun… ni »!).', 'Négation littéraire soutenue « Aucun… ne saurait ni… ni… » sans « pas ».'),
        },
      ),
      conj(
        'convaincre',
        b('Present tense (convincing skeptics: watch c -> qu in plural and no -t in 3sg!)', 'Présent (convaincre un interlocuteur exigeant)'),
        [
          ['je', 'convaincs'],
          ['tu', 'convaincs'],
          ['il / elle', 'convainc'],
          ['nous', 'convainquons'],
          ['vous', 'convainquez'],
          ['ils / elles', 'convainquent'],
        ],
        {
          given: [0, 3],
          explain: b('« Il convainc » takes zero -t; plural forms insert -qu- before vowels (« nous convainquons, ils convainquent »).', 'Singulier « il convainc » sans t final et pluriel en -qu- (« nous convainquons, ils convainquent »).'),
        },
      ),
    ],
    [
      b('Distinguish infirmer (disprove) vs confirmer (confirm) and conjoncturel (temporary context) vs structurel/conjectural.', 'Ne confondez jamais infirmer (invalider) et confirmer, ni conjoncturel (passager) et structurel.'),
      b('Decode polite rejection letters by jumping past initial compliments straight to « Néanmoins… ne saurait rencontrer l’écho ».', 'Dans les lettres de refus poli, dépassez l’éloge initial pour lire la clause après « Néanmoins… ».'),
      b('Track faint-praise limiters (tout au plus, guère, vernis de) on a single listen.', 'Repérez dès la première écoute les réducteurs (« tout au plus », « un vernis de », « guère »).'),
    ],
    [
      ['infirmer une thèse', b('to invalidate / disprove a thesis', 'prouver la fausseté ou fragilité d’une hypothèse')],
      ['conjoncturel', b('cyclical / temporary situational', 'lié à des circonstances passagères (≠ structurel)')],
      ['un vernis de', b('a thin superficial veneer of', 'apparence extérieure trompeuse sans profondeur')],
      ['un lieu commun', b('a commonplace / worn cliché', 'idée banale et rebattue dépourvue d’originalité')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-10-l3-c2-spontaneous-eo-benchmark', 'tef26-tr-10-l3-eo-spontanee-c2-double-jury'],
    b('C2 Spontaneous EO: Edge-Case Probing & Witty Debate', 'EO spontanée C2 : cas limites et répartie fine'),
    b('Command recorded C2 Speaking: probe legal safeguards in Section A and disarm friend-level cynicism with wit and nuance in Section B.', 'Exceller en EO C2 devant le double jury : explorer les garde-fous juridiques en Section A et désamorcer le cynisme en Section B avec esprit.'),
    [
      b('Probe legal liability, veto thresholds, and conflict-of-interest rules smoothly in Section A using polite formal French', 'Interroger responsabilité juridique, seuils de veto et conflits d’intérêts en Section A avec aisance formelle'),
      b('Disarm cynical friend resistance in Section B through light humor, honest steel-manning, and reversible action', 'Désamorcer le cynisme d’un ami en Section B par l’humour léger, l’empathie et un geste concret sans pression'),
      b('Use high-level oral concessions (quand bien même, encore faudrait-il que) without sounding stiff or scripted', 'Manier naturellement les concessions C2 (quand bien même, encore faudrait-il que) à l’oral spontané'),
    ],
    13,
    [
      card(
        b('The C2 / NCLC 10+ Expression Orale Standard', 'Ce que récompense le niveau C2 à l’Expression orale'),
        b(
          'At **C2**, double-raters expect **effortless social adaptability**:\n• **Section A (5 min)**: You sound like a sharp, courteous citizen/journalist probing **conflicts of interest, appeal mechanisms, data privacy, and legal vetoes** (*Sous quelle juridiction… ?*, *Quel mécanisme de recours existe-t-il… ?*).\n• **Section B (10 min)**: Faced with a cynical or disillusioned friend (*"Tout ça n’est que de la com !"*, *"À quoi bon ?"*), you **never preach or lecture**. You smile through **light teasing**, validate their skepticism honestly, and invite them into a **small, reversible real-world experiment**.',
          'Au palier **C2**, le double jury note la **souplesse relationnelle naturelle** :\n• **Section A (5 min)** : vous interrogez avec courtoisie et acuité **conflits d’intérêts, voies de recours, protection des données et seuils de validation**.\n• **Section B (10 min)** : face à un ami cynique (*« Ce n’est que de l’affichage ! »*), vous **ne faites jamais la morale**. Vous utilisez un **humour léger**, validez sa lucidité et l’invitez à un **test concret sans engagement**.',
        ),
      ),
      doc(
        DOC_CHARTE_BUDGET_CITOYEN,
        b('Before calling the Geneva citizen-registry office in EO Section A, which question targets a subtle C2 governance edge case?', 'Avant d’appeler le greffe citoyen de Genève en EO Section A, quelle question vise un véritable enjeu juridique et de gouvernance C2 ?'),
        [
          b('What quorum or turnout threshold validates the public vote, and what appeal mechanism applies if an approved project stalls?', 'Quel seuil de participation valide le scrutin public, et quelle voie de recours s’applique si un projet adopté reste bloqué ?'),
          b('Whether Geneva residents can submit local improvement proposals for the annual budget.', 'Si les résidents de Genève peuvent soumettre des projets d’aménagement local.'),
          b('Whether projects undergo a legal and financial feasibility review before voting.', 'Si les projets font l’objet d’un examen de faisabilité avant le vote.'),
          b('Whether project sponsors must sign a conflict-of-interest declaration.', 'Si les porteurs de projet doivent signer une déclaration d’absence d’intérêt personnel.'),
        ],
        {
          timer: 40,
          explain: b('Proposal right, feasibility review, and conflict declaration are printed; quorum thresholds and stalled-project remedies are vital missing governance details!', 'Dépôt, examen préalable et déclaration d’intérêt sont déjà écrits ; seuils de validité et voies de recours restent à élucider.'),
        },
      ),
      dlg(
        b('C2 EO Section A Audio Call: Geneva Participatory Budget Governance', 'Appel audio EO Section A C2 : Budget participatif de Genève'),
        b('Conduct a crisp C2 call with municipal officer Maître Delacroix probing quorum rules, conflict verification, appeal rights, and execution accountability.', 'Menez l’appel C2 avec Maître Delacroix en explorant quorum, contrôle des conflits d’intérêts, recours et suivi des réalisations.'),
        [['Vous', 'm'], ['Maître Delacroix (Greffe)', 'f']],
        [
          [0, { options: ['Bonjour Madame, je vous appelle au sujet de la charte du budget participatif citoyen. Auriez-vous quelques minutes pour éclaircir certains garde-fous juridiques du dispositif ?', 'Bonjour ! Est-ce que les résidents de Genève peuvent proposer des projets locaux dans votre dispositif ?', 'Allô, faut-il signer une déclaration d’absence d’intérêt personnel avant de soumettre un dossier ?'], explain: b('Poised formal opener targeting specific legal safeguards without repeating printed charter terms.', 'Ouverture formelle assurée ciblant d’emblée les garde-fous juridiques non précisés dans la charte.') }],
          [1, 'Bonjour Monsieur ! Oui, volontiers. Sur quels aspects juridiques ou procéduraux souhaitez-vous des précisions exactement ?', 'Hello Sir! Yes, gladly. On which legal or procedural aspects would you like details exactly?'],
          [0, { options: ['En premier lieu, comment s’assure-t-on qu’un projet retenu ne dissimule pas un intérêt commercial indirect, et quel quorum de votants confère une véritable légitimité au scrutin ?', 'Tout d’abord, combien d’argent total est prévu dans l’enveloppe annuelle de votre ville ?', 'Est-ce que le scrutin public est organisé chaque année pour les habitants du quartier ?'], explain: b('Probes substantive verification of indirect commercial conflicts AND democratic quorum legitimacy in one fluent turn.', 'Interroge à la fois le contrôle réel des conflits indirects et la légitimité démocratique du quorum.') }],
          [1, 'Une commission indépendante vérifie les liens associatifs et financiers des porteurs avant publication, et un projet doit recueillir au moins deux pour cent des électeurs inscrits du secteur pour être validé.', 'An independent commission verifies associative and financial links of sponsors prior to publication, and a project must gather at least two percent of registered district voters to be validated.'],
          [0, { options: ['C’est très rigoureux ! En revanche, si les services techniques jugent un dossier irréalisable ou si un chantier adopté prend un an de retard, de quelles voies de recours motivées les citoyens disposent-ils ?', 'Deux pour cent des inscrits, c’est vraiment très peu, vous ne trouvez pas que cela manque de démocratie ?', 'Merci beaucoup pour cette précision sur la commission indépendante, au revoir Madame et belle journée !'], explain: b('Maintains respectful neutrality while probing formal reasoned-appeal remedies for rejected or stalled projects.', 'Garde une neutralité polie tout en vérifiant les voies de recours motivées en cas de rejet ou de retard.') }],
          [1, 'Tout rejet technique fait l’objet d’une motivation écrite contestable sous quinze jours devant le médiateur municipal, et un tableau trimestriel public suit l’avancement des chantiers votés.', 'Any technical rejection receives written reasons appealable within fifteen days before the municipal ombudsman, and a public quarterly dashboard tracks progress of voted works.'],
          [0, { options: ['Parfait, ce niveau de transparence répond pleinement à mes attentes ! Je vous remercie vivement pour votre clarté et vous souhaite une excellente journée Madame.', 'Très bien, merci pour le médiateur municipal, salut et à la prochaine fois peut-être !', 'Quel est le délai exact pour contester une décision devant le médiateur municipal de Genève ?'], explain: b('Synthesizes appreciation smoothly without repeating facts just given by Maître Delacroix.', 'Remerciement chaleureux et synthèse fluide sans répéter ce qui vient d’être expliqué.') }],
        ],
        true,
      ),
      dlg(
        b('C2 EO Section B Debate: Disarming Cynicism with Sabine (tu)', 'Débat EO Section B C2 : désamorcer le cynisme avec Sabine (tu)'),
        b('Your sharp, skeptical friend Sabine dismisses participatory civic projects as empty window-dressing. Persuade her using C2 wit, empathy, and zero preaching.', 'Votre amie Sabine juge les démarches citoyennes locales purement cosmétiques. Convainquez-la au niveau C2 par humour fin, empathie et lucidité.'),
        [['Sabine (Amie)', 'f2'], ['Vous', 'm']],
        [
          [0, 'Franchement, voter pour trois bancs et deux arbres pendant que les vraies décisions se prennent ailleurs ? Ce budget participatif n’est qu’un vernis démocratique pour amuser la galerie.', 'Honestly, voting for three benches and two trees while real decisions happen elsewhere? This participatory budget is just a democratic veneer to entertain the crowd.'],
          [1, { options: ['Je reconnais qu’à force de grands discours municipaux, on finit vite allergique aux jolies vitrines ! Ceci dit, justement parce que le budget reste modeste, les travaux votés se concrétisent en six mois sous nos fenêtres au lieu d’attendre dix ans en commission.', 'Tu as totalement tort d’être aussi cynique, la démocratie locale exige que tout le monde participe avec enthousiasme !', 'Chère Madame Sabine, je vous assure que ce vernis démocratique n’est absolument pas cosmétique dans notre ville.'], explain: b('Matches her sharp wit affectionately (« allergique aux jolies vitrines ») before reframing small local scale as fast tangible execution.', 'Répond avec un humour complice (« allergique aux jolies vitrines ») puis retourne l’argument : la petite échelle garantit une réalisation rapide et visible.') }],
          [0, 'Admettons pour les bancs, mais quand bien même j’aurais une idée utile pour la piste cyclable, je ne vais pas passer mes soirées à remplir des formulaires bureaucratiques.', 'Fair enough about the benches, yet even if I had a useful idea for the bike lane, I am not spending my evenings filling out bureaucratic forms.'],
          [1, { options: ['Là-dessus je te suis à cent pour cent, la paperasse décourage les meilleures volontés ! Cela tombe bien : on ne dépose pas de dossier ce soir, je te propose simplement de voter en trois minutes vendredi autour d’un café pour un projet d’éclairage déjà prêt. Tu me suis sur ce coup-là ?', 'Si personne ne remplit jamais de formulaires bureaucratiques, il ne faut pas se plaindre que rien ne change dans le quartier.', 'D’accord, alors oublions complètement ce projet et parlons plutôt d’autre chose ce soir.'], explain: b('Steel-mans her anti-bureaucracy point warmly and pivots to a 3-minute zero-paperwork concrete action over coffee!', 'Valide à 100 % sa critique de la paperasse puis réduit l’effort demandé à trois minutes de vote autour d’un café.') }],
        ],
        false,
      ),
      mc(
        P.best,
        [
          b('Je conçois tout à fait que cette formule paraisse cosmétique de loin ; encore faudrait-il voir qu’à l’échelle de notre rue, trois voix suffisent parfois à obtenir un vrai passage sécurisé.', 'Je conçois tout à fait que cette formule paraisse cosmétique de loin ; encore faudrait-il voir qu’à l’échelle de notre rue, trois voix suffisent parfois à obtenir un vrai passage sécurisé.'),
          b('Ton cynisme permanent empêche littéralement notre quartier de progresser depuis plusieurs années.', 'Ton cynisme permanent empêche littéralement notre quartier de progresser depuis plusieurs années.'),
          b('C’est faux, les élus écoutent absolument chaque citoyen à cent pour cent dans notre commune.', 'C’est faux, les élus écoutent absolument chaque citoyen à cent pour cent dans notre commune.'),
          b('Madame, vous devriez surveiller votre ton sceptique lorsque vous parlez des institutions.', 'Madame, vous devriez surveiller votre ton sceptique lorsque vous parlez des institutions.'),
        ],
        {
          fr: 'En Section B C2, quelle réplique désamorce le scepticisme d’un ami sans ton moralisateur ni naïveté ?',
          explain: b('Empathy + subtle concessive pivot (« encore faudrait-il voir que… ») + concrete street-level leverage beats lecturing or naive denial.', 'Empathie, pivot subtil (« encore faudrait-il voir que… ») et échelle concrète convainquent sans leçon de morale.'),
        },
      ),
      dict(
        'Quand bien même cette réforme susciterait des réserves, elle mérite un examen serein.',
        {
          voice: 'f',
          hint: b('Watch conditional mood « susciterait » after « Quand bien même », and silent final s in « réserves ».', 'Attention au conditionnel « susciterait » après « Quand bien même » et au pluriel « des réserves ».'),
        },
      ),
      gap(
        P.completeText,
        'Quand bien même cette initiative ___ un effet limité, elle ___ au moins le mérite d’ouvrir un espace concret de dialogue, ___ que les habitants restent vigilants sur le suivi.',
        [['produirait'], ['aurait'], ['pourvu']],
        {
          choices: [
            ['produirait', 'produit', 'produise'],
            ['aurait', 'a', 'aura'],
            ['pourvu', 'encore', 'malgré'],
          ],
          explain: b('« Quand bien même » pairs elegantly with conditional (« produirait… aurait »), and « pourvu que » triggers subjunctive (« restent »).', '« Quand bien même » appelle le conditionnel (« produirait… aurait ») et « pourvu que » le subjonctif (« restent »).'),
        },
      ),
      ord(
        P.order,
        'Tout au plus peut-on y voir une étape modeste mais concrète sur le terrain.',
        {
          tr: b('At the very most one can see in it a modest yet concrete step on the ground.', 'Tout au plus peut-on y voir une étape modeste mais concrète sur le terrain.'),
          extra: ['jamais'],
          explain: b('Formal opener « Tout au plus » triggers inversion « peut-on y voir ».', '« Tout au plus » en tête de phrase entraîne élégamment l’inversion « peut-on y voir ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['Tu as tort d’être pessimiste !', 'Ton scepticisme ne manque pas de sel, mais regarde l’effet concret ici'],
          ['Il faut remplir des papiers le soir', 'On ne dépose rien ce soir : on vote en trois minutes autour d’un café'],
          ['Quel est le budget du quartier ?', 'Quel quorum valide le vote et quelle voie de recours existe-t-il ?'],
          ['C’est de l’affichage politique !', 'Justement parce que l’échelle reste locale, le chantier démarre sous six mois'],
        ],
        true,
      ),
      say(
        'Quand bien même le budget demeurerait modeste, ce levier concret vaut mieux qu’une résignation confortable.',
        b('Even though the budget might remain modest, this concrete lever is worth more than comfortable resignation.', 'Quand bien même le budget demeurerait modeste, ce levier concret vaut mieux qu’une résignation confortable.'),
        { tip: b('Deliver « Quand bien même… demeurerait » fluently with wry warmth rather than preachiness.', 'Prononcez « Quand bien même… demeurerait » d’un ton complice et souriant, jamais moralisateur.') },
      ),
    ],
    [
      b('In C2 Section A, test real institutional accountability: quorum thresholds, conflict verification, and written appeal timelines.', 'En Section A C2, vérifiez la solidité réelle d’un dispositif : quorum, contrôle des conflits et voies de recours écrites.'),
      b('In C2 Section B, disarm cynicism by conceding its partial truth with humor rather than lecturing your friend.', 'En Section B C2, désarmez le cynisme en validant sa part de lucidité avec légèreté plutôt qu’en sermonnant.'),
      b('Pair « Quand bien même » fluently with the conditional mood for poised spontaneous concessions.', 'Associez naturellement « Quand bien même » au conditionnel pour nuancer à l’oral spontané.'),
    ],
    [
      ['une voie de recours', b('a formal legal appeal avenue', 'procédure permettant de contester officiellement une décision')],
      ['un garde-fou', b('an institutional safeguard / check', 'mesure protectrice contre les abus ou dérives')],
      ['le quorum', b('minimum turnout threshold required for validity', 'seuil minimal de participation rendant un vote valide')],
      ['amuser la galerie', b('to put on a show to impress onlookers', 'faire du spectacle superficiel sans portée réelle')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-10-l4-c2-writing-concision-elegance', 'tef26-tr-10-l4-ecrit-c2-concision-et-elegance'],
    b('C2 Writing: Journalistic Bite & Philosophical Poise', 'Écrit C2 : mordant journalistique et élégance critique'),
    b('Write at C2 / NCLC 10+: a witty 85-130 word Section A museum twist and a 205-260 word philosophical letter on algorithmic curation.', 'Écrire au niveau C2 / NCLC 10+ : un fait divers piquant (85-130 mots) sur un musée et une lettre philosophique sobre (205-260 mots) sur les algorithmes.'),
    [
      b('Deliver Section A in 85-130 words combining wry press irony, exact indirect speech, and crisp ending', 'Rédiger une Section A de 85 à 130 mots alliant ironie journalistique, discours rapporté juste et chute piquante'),
      b('Reframe a technological-efficiency prompt into a philosophical question about surprise and aesthetic judgment', 'Recadrer un sujet sur l’efficacité algorithmique vers la question du jugement critique et de l’imprévu'),
      b('Compose a 205-260 word NCLC 10+ opinion letter with zero clichés, sharp vocabulary, and smooth rhythm', 'Produire une lettre NCLC 10+ de 205 à 260 mots sans aucun cliché, à la langue sobre et incisive'),
    ],
    13,
    [
      tip(
        b('How C2 Writing Shines Inside Standard TEF Word Limits', 'Comment l’écrit C2 se distingue dans les mêmes limites de mots'),
        b(
          'C2 examiners do not reward 450-word ramblings! Stay crisp inside **85-130 words (Sec A)** and **205-260 words (Sec B)** while elevating **lexical density** and **conceptual framing**:\n• **Sec A**: Use wry press precision (*avec stupeur, œuvre fantôme, pied de nez involontaire*) and crisp witness irony.\n• **Sec B**: Never open with *"De nos jours avec Internet…"*; reframe the premise immediately (*procède d’une confusion tenace entre pertinence statistique et jugement esthétique*).',
          'Le jury C2 ne récompense pas les textes interminables ! Restez sobre entre **85-130 mots (Sec A)** et **205-260 mots (Sec B)** tout en élevant la **densité lexicale** et le **recadrage initial** :\n• **Sec A** : ironie journalistique légère (*œuvre fantôme, pied de nez involontaire*) et citation mordante.\n• **Sec B** : évitez tout cliché (*« De nos jours… »*) et posez d’emblée la distinction conceptuelle clé.',
        ),
      ),
      doc(
        DOC_LEAD_MUSEE_TABOURET,
        b('Which opening line sets the sharpest C2 journalistic tone for this Lyon museum story?', 'Quelle phrase lance avec le plus de mordant et d’élégance la suite de ce fait divers insolite à Lyon ?'),
        [
          b('Dès l’ouverture de l’inventaire annuel, le conservateur a remarqué que la mention figurant sur le socle ne correspondait à aucune archive d’acquisition.', 'Dès l’ouverture de l’inventaire annuel, le conservateur a remarqué que la mention figurant sur le socle ne correspondait à aucune archive d’acquisition.'),
          b('Un jour le directeur a vu une chaise bizarre dans une salle et a appelé tout de suite la police.', 'Un jour le directeur a vu une chaise bizarre dans une salle et a appelé tout de suite la police.'),
          b('Tout d’abord, cet incident prouve vraiment que l’art contemporain n’a plus aucun sens aujourd’hui.', 'Tout d’abord, cet incident prouve vraiment que l’art contemporain n’a plus aucun sens aujourd’hui.'),
          b('Le conservateur a déclaré que « ce tabouret en plastique restait ici depuis trois ans sans autorisation ».', 'Le conservateur a déclaré que « ce tabouret en plastique restait ici depuis trois ans sans autorisation ».'),
        ],
        {
          timer: 35,
          explain: b('Concrete museum precision (« inventaire annuel », « socle », « archive d’acquisition ») launches the story crisply without preaching about modern art.', 'Vocabulaire muséal exact et narration sobre sans jugement simpliste sur l’art contemporain.'),
        },
      ),
      write(
        b('C2 Section A: The Unintended Plastic Stool Masterpiece (85-130 words)', 'Section A C2 : Le tabouret exposé au musée (85-130 mots)'),
        b('Continue the Lyon museum lead in 85-130 words: a contemporary art museum discovers that an artwork exhibited for three years as "Silence géométrique" was a plastic stool left behind by movers. Combine museum vocabulary, exact past indirect speech, a playful visitor quote, and a wry closing.', 'Poursuivez ce fait divers en 85 à 130 mots : à Lyon, un musée découvre qu’une œuvre exposée trois ans était un tabouret oublié par des déménageurs. Alliez lexique précis, discours rapporté concordant, citation malicieuse et chute souriante.'),
        85,
        130,
        [
          b('Consistent with Lyon, 3-year exhibition, plastic stool, and movers’ oversight', 'Fidèle à Lyon, aux trois ans d’exposition, au tabouret plastique et aux déménageurs'),
          b('1 exact indirect statement + 1 witty punctuated quote', '1 discours rapporté concordant + 1 citation spirituelle bien ponctuée'),
          b('85-130 word range with clever concrete press closing', 'Entre 85 et 130 mots avec chute journalistique sobre et fine'),
        ],
        'Dès l’ouverture de l’inventaire annuel, le conservateur a remarqué que la mention figurant sur le socle ne correspondait à aucune archive d’acquisition. Il a alors reconnu devant la presse que l’erreur remontait à l’installation d’une rétrospective précédente et que personne n’avait osé déplacer cet objet jugé minimaliste. Loin de s’en offusquer, les visiteurs venus photographier l’œuvre fantôme ont aussitôt salué un pied de nez involontaire aux codes muséaux. « Je l’avais trouvée particulièrement audacieuse dans sa sobriété », a avoué une étudiante hilare. Par prudence, la direction exposera désormais le tabouret dans le hall comme clin d’œil permanent.',
        {
          phrases: ['archive d’acquisition', 'avait osé déplacer', 'un pied de nez involontaire', 'comme clin d’œil permanent'],
          modelNote: b('96 words: razor-sharp museum vocabulary, exact backshift (« remontait », « avait osé »), playful visitor confession, and an understated witty closing.', '96 mots : vocabulaire muséal juste, concordance maîtrisée, citation spirituelle et chute fine sans moralisme.'),
        },
      ),
      doc(
        DOC_SUJET_ALGORITHMES_C2,
        b('Which thesis framing lifts this debate on algorithmic recommendations directly to C2 / NCLC 10+?', 'Quel recadrage d’introduction élève directement ce sujet sur les algorithmes au niveau C2 / NCLC 10+ ?'),
        [
          b('Equating algorithmic recommendation efficiency with critical mediation confuses statistical prediction of past tastes with the aesthetic risk of unexpected discovery.', 'Célébrer le triomphe des algorithmes au point de juger obsolète la médiation critique confond pertinence statistique des goûts passés et rencontre imprévue d’une œuvre exigeante.'),
          b('Computers are cold machines whereas booksellers love reading books and talking gently to customers.', 'Les ordinateurs restent froids alors que les libraires aiment lire des livres et parler aux clients.'),
          b('De nos jours, tout le monde utilise Internet pour choisir ses livres et ses films le week-end.', 'De nos jours, tout le monde utilise Internet pour choisir ses livres et ses films le week-end.'),
          b('Algorithms should be banned immediately because they ruin culture and close down local bookshops.', 'Il faut interdire tous les algorithmes dès aujourd’hui parce qu’ils détruisent les librairies.'),
        ],
        {
          timer: 40,
          explain: b('Contrasts « pertinence statistique » vs « jugement esthétique / rencontre imprévue » in one razor-sharp C2 distinction.', 'Pose d’entrée la distinction conceptuelle exacte entre prédiction statistique et risque esthétique de la découverte.'),
        },
      ),
      gap(
        P.completeText,
        'En réduisant la découverte culturelle au ___ mécanique de choix passés, la recommandation calculée enferme souvent le lecteur dans un miroir flatteur ; ___ , le critique assume le risque fécond de ___ nos attentes.',
        [['prolongement'], ['à l’inverse'], ['déplacer']],
        {
          choices: [
            ['prolongement', 'refus', 'vernis'],
            ['à l’inverse', 'tout d’abord', 'en résumé'],
            ['déplacer', 'figer', 'obérer'],
          ],
          explain: b('« Prolongement mécanique » (mechanical extension), pivot « à l’inverse », and « déplacer nos attentes » (shift/challenge our expectations).', '« Prolongement mécanique », pivot « à l’inverse » et verbe juste « déplacer nos attentes ».'),
        },
      ),
      ord(
        P.order,
        'Aucun calcul de corrélation ne saurait rendre compte d’un discernement humain exigeant.',
        {
          tr: b('No correlation calculation can account for demanding human discernment.', 'Aucun calcul de corrélation ne saurait rendre compte d’un discernement humain exigeant.'),
          extra: ['jamais'],
          explain: b('« Aucun… ne saurait rendre compte de » (never add « jamais » or « pas » with « aucun »!).', 'Négation C2 « Aucun… ne saurait rendre compte de… » parfaitement structurée.'),
        },
      ),
      write(
        b('C2 Section B Letter: Algorithms vs Critical Mediation (205-260 words)', 'Section B C2 : Algorithmes contre médiation critique (205-260 mots)'),
        b('Write a complete 205-260 word NCLC 10+ letter to the newspaper reacting to the prompt above (« L’efficacité des algorithmes de recommandation rend désormais superflue la médiation critique des journalistes et des libraires »). Contrast statistical echo chambers against human critical risk-taking without templates or hyperbole.', 'Rédigez une lettre C2 / NCLC 10+ de 205 à 260 mots sur l’efficacité des algorithmes face à la médiation critique des journalistes et libraires. Opposer chambre d’écho statistique et prise de risque critique sans moules ni emphase.'),
        205,
        260,
        [
          b('Sharp conceptual framing from sentence one (statistical echo vs aesthetic judgment)', 'Recadrage conceptuel immédiat dès la première phrase'),
          b('Zero mechanical list markers or cliché openers (« De nos jours »)', 'Zéro connecteur mécanique ni lieu commun d’ouverture'),
          b('205-260 words with formal poise and exact C2 collocations', 'Entre 205 et 260 mots avec sobriété C2 et collocations exactes'),
        ],
        'Madame, Monsieur,\n\nCélébrer le triomphe des algorithmes de recommandation au point de juger obsolète la médiation des libraires et des critiques procède d’une confusion tenace entre pertinence statistique et jugement esthétique. Si les outils automatisés facilitent le repérage de goûts déjà établis, ils tendent à appauvrir la rencontre imprévue qui fonde toute curiosité intellectuelle.\n\nForce est d’admettre que ces moteurs prédictifs excellent à identifier des similitudes immédiates au sein d’un catalogue pléthorique. En réduisant toutefois la découverte culturelle au prolongement mécanique de choix passés, la recommandation calculée enferme souvent le lecteur dans un miroir flatteur mais étroit.\n\nÀ cet enfermement discret s’ajoute une divergence profonde de finalité. Là où la machine optimise l’engagement immédiat ou le volume commercial, le libraire indépendant ou le journaliste critique assume le risque fécond de défendre une œuvre exigeante, déroutante ou encore confidentielle, susceptible précisément de déplacer les attentes de son public.\n\nAu demeurant, la vitalité démocratique du goût suppose la confrontation argumentée plutôt que la seule fluidité technique. Lire une critique argumentée ou dialoguer devant une table thématique engage un discernement humain irremplaçable dont aucun calcul de corrélation ne saurait rendre compte.\n\nDès lors, plutôt que d’opposer recommandation numérique et conseil humain, veillons à préserver les lieux vivants où s’exerce encore la surprise culturelle.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nHenri Delmas',
        {
          phrases: [
            'procède d’une confusion tenace',
            'un catalogue pléthorique',
            'Là où la machine optimise',
            'dont aucun calcul de corrélation ne saurait',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('NCLC 10+ editorial poise: seamless conceptual progression, striking contrast ("miroir flatteur mais étroit" vs "risque fécond"), rich yet natural lexicon, and restrained closure.', 'Prose C2 accomplie : progression conceptuelle sans couture, métaphore sobre (« miroir flatteur mais étroit »), contraste net des finalités et chute élégante.'),
        },
      ),
      conj(
        'résoudre',
        b('Present tense (watch singular d loss and plural -lv- restoration!)', 'Présent (résoudre : chute du d au singulier, retour de -lv- au pluriel)'),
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
          explain: b('Irregular singular « je résous / il résout »; plural « nous résolvons / ils résolvent ».', 'Singulier en -s/-t sans d (« je résous, il résout ») ; pluriel en -lv- (« nous résolvons, ils résolvent »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['C’est très mauvais pour le futur', 'Cette dérive risque d’obérer l’avenir culturel'],
          ['Les gens pensent tout le temps le contraire', 'À rebours d’une idée communément admise'],
          ['Le choix est vraiment très grand', 'Un catalogue pléthorique'],
          ['C’est un mélange entre deux choses très différentes', 'Cela procède d’une confusion tenace entre X et Y'],
        ],
        true,
      ),
      mc(
        P.best,
        [
          b('Lire une critique exigeante engage un discernement humain dont aucun calcul de corrélation ne saurait rendre compte.', 'Lire une critique exigeante engage un discernement humain dont aucun calcul de corrélation ne saurait rendre compte.'),
          b('Lire une critique exigeante engage un discernement humain lequel aucun calcul de corrélation ne peut comprendre.', 'Lire une critique exigeante engage un discernement humain lequel aucun calcul de corrélation ne peut comprendre.'),
          b('Lire une critique exigeante engage un discernement humain dont les ordinateurs en sont incapables.', 'Lire une critique exigeante engage un discernement humain dont les ordinateurs en sont incapables.'),
          b('Lire une critique exigeante engage un discernement humain que rien ne rend compte.', 'Lire une critique exigeante engage un discernement humain que rien ne rend compte.'),
        ],
        {
          fr: 'Audit grammatical C2 : quelle proposition emploie correctement « rendre compte de » dans une relative ?',
          explain: b('« Rendre compte de quelque chose » governs « dont » cleanly without duplicating « en ».', '« Rendre compte de » exige « dont » sans jamais ajouter le pronom redondant « en ».'),
        },
      ),
    ],
    [
      b('In C2 Section A, elevate simple comedy into crisp journalistic irony without preaching.', 'En Section A C2, privilégiez l’ironie journalistique sobre et factuelle aux morales appuyées.'),
      b('In C2 Section B, define the conceptual confusion in your opening two sentences (« procède d’une confusion tenace entre… »).', 'En Section B C2, nommez dès l’ouverture la confusion conceptuelle au cœur du débat.'),
      b('Keep relative pronouns exact around formal phrases (« dont… ne saurait rendre compte »).', 'Soignez les pronoms relatifs exigés par les locutions soutenues (« rendre compte de » -> « dont »).'),
    ],
    [
      ['procéder de', b('to stem from / arise out of', 'provenir intellectuellement ou logiquement de')],
      ['pléthorique', b('overabundant / excessively large', 'surabondant, d’une ampleur excessive')],
      ['un pied de nez', b('a cheeky thumbing of one’s nose / playful snub', 'geste malicieux tournant une règle en dérision')],
      ['le discernement', b('discerning judgment / critical discrimination', 'capacité fine d’apprécier et de juger avec justesse')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-10-l5-graded-c2-nclc10-benchmark', 'tef26-tr-10-l5-devoir-note-c2-nclc10'],
    b('Graded TEF Assignment: C2 / NCLC 10+ Capstone', 'Devoir noté type TEF : banc d’essai intégral C2 / NCLC 10+'),
    b('Pass the ultimate 4-skill C2 benchmark across philosophical reading, ironic listening inference, spontaneous debate poise, dictation, and a capstone letter.', 'Réussir le banc d’essai C2 final sur prose philosophique, ironie orale, répartie spontanée, dictée exigeante et lettre finale sur la mesure statistique.'),
    [
      b('Master philosophical reading distinctions (instant reactivity vs deliberation; countable metric vs real care)', 'Maîtriser les distinctions philosophiques fines (réactivité/délibération, indicateur/finalité)'),
      b('Catch C2 ironic panel mockery and statistical correlation limits in single-play listening clips', 'Saisir dérision radiophonique et limites de la corrélation statistique dès la première écoute'),
      b('Deliver a 205-260 word NCLC 10+ letter on statistical oversight in public services plus spoken closing reflection', 'Rédiger une lettre NCLC 10+ de 205 à 260 mots sur la quantification des services publics suivie d’une synthèse orale'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C2 / NCLC 10+ Four-Skill Benchmark', 'Devoir noté type TEF : Banc d’essai intégral C2 / NCLC 10+'),
        b(
          '**Ultimate Benchmark Protocol**: Complete every timed C2 Reading, single-play Listening, Speaking-judgment, Grammar, and Dictation item without blanks (**0 negative marking**), then compose your **205-260 word NCLC 10+ letter** on permanent statistical measurement in public services before delivering your final spoken synthesis.',
          '**Protocole ultime** : complétez sans aucun vide (**zéro pénalité**) tous les contrôles chronométrés C2 (CE, CO unique, jugement EO, syntaxe et dictée), rédigez votre **lettre NCLC 10+ de 205 à 260 mots** sur la mesure statistique des services publics et prononcez votre synthèse orale finale.',
        ),
      ),
      doc(
        DOC_EXAM_PHILO_VITESSE,
        b('What central paradox does this political philosophy excerpt expose about one-click instant polling?', 'Quel paradoxe central cet essai politique relève-t-il au sujet de la consultation instantanée en un clic ?'),
        [
          b('By skipping the slow work of weighing opposing reasons, instant expression harms the very democratic deliberation it claims to serve.', 'En privant l’échange du temps nécessaire à l’écoute adverse, l’expression immédiate compromet la délibération démocratique qu’elle prétend servir.'),
          b('Instant digital voting guarantees mature compromise by capturing impulsive first reactions.', 'Le vote instantané assure un compromis éclairé grâce aux réflexes impulsifs.'),
          b('Democratic deliberation works faster when opposing viewpoints are excluded beforehand.', 'La délibération gagne en qualité lorsque les objections adverses sont écartées d’emblée.'),
          b('Instant polling slows down civic life without offering quick citizen feedback.', 'La consultation en un clic ralentit la vie publique sans permettre de réponse rapide.'),
        ],
        {
          timer: 55,
          explain: b('« Obère souvent ce qu’elle prétend servir » + opposition between impulsive one-click reflexes and patient deliberation.', '« Obère ce qu’elle prétend servir » dénonce l’appauvrissement démocratique causé par l’immédiateté.'),
        },
      ),
      doc(
        DOC_EXAM_ETHIQUE_INDICATEURS,
        b('According to this synthesis note, what error corrupts judgment when evaluating public services?', 'Selon cette note de synthèse, quelle erreur fausse le jugement lors de l’évaluation des services publics ?'),
        [
          b('Mistaking easily measurable accounting indicators for the true relational quality and ultimate purpose of the service.', 'Confondre l’indicateur comptable aisément mesurable avec la finalité réelle et la qualité relationnelle du service.'),
          b('Verifying how public resources are spent through transparent empirical data.', 'Vérifier l’emploi des ressources publiques au moyen de données chiffrées transparentes.'),
          b('Listening to field teams’ case-by-case judgment alongside statistical reviews.', 'Associer l’appréciation singulière des équipes de terrain aux bilans statistiques.'),
          b('Measuring public spending transparently in annual budget reports.', 'Publier des relevés transparents sur l’utilisation des crédits publics.'),
        ],
        {
          timer: 50,
          explain: b('Sentence 1 opposes legitimate resource tracking against « toute confusion entre l’indicateur mesurable et la finalité réelle du service ».', 'La note admet le suivi des ressources mais dénonce la confusion entre indicateur chiffré et finalité humaine.'),
        },
      ),
      hear(
        'Bravo vraiment aux consultants qui ont conçu ce nouveau slogan « zéro friction, cent pour cent agilité » : on sent tout de suite qu’à défaut d’augmenter les effectifs des urgences, rebaptiser les couloirs encombrés « zones de flux dynamique » devrait considérablement réconforter les patients qui attendent six heures.',
        b('What exact criticism hides behind the radio panelist’s sarcastic praise?', 'Quelle critique précise se cache sous les félicitations ironiques du chroniqueur ?'),
        [
          b('Empty managerial jargon disguises chronic understaffing and long ER waits without solving real resource shortages.', 'Le jargon managérial creux masque le manque d’effectifs et les longues attentes sans résoudre les problèmes concrets.'),
          b('Renovating hospital hallways into dynamic flow zones cut emergency waiting times to zero.', 'Le réaménagement des couloirs a réduit à néant le temps d’attente aux urgences.'),
          b('Management consultants deserve praise for recruiting large numbers of new hospital nurses.', 'Les consultants méritent d’être félicités pour avoir renforcé les effectifs soignants.'),
          b('Patients genuinely feel comforted by modern agile terminology while waiting six hours.', 'Les patients se sentent réellement rassurés par les slogans modernes durant leur attente.'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('« Bravo vraiment… à défaut d’augmenter les effectifs… rebaptiser les couloirs encombrés » exposes cosmetic slogans masking concrete shortages.', 'Antiphrase caustique (« Bravo vraiment… à défaut d’augmenter les effectifs ») dénonçant les mots-écrans managériaux.'),
        },
      ),
      hear(
        'Prenons garde à ne pas confondre la justesse statistique d’une corrélation comportementale avec une connaissance authentique du sujet humain : anticiper avec précision un choix probable demeure entièrement muet sur les raisons intimes qui poussent une personne à agir ainsi.',
        b('What philosophical boundary does the speaker draw between behavioral prediction and human understanding?', 'Quelle frontière philosophique l’intervenant trace-t-il entre prédiction comportementale et compréhension humaine ?'),
        [
          b('Forecasting what a person is likely to do reveals nothing about the inner intentions or reasons giving that act meaning.', 'Prévoir avec exactitude un choix probable ne révèle rien des intentions profondes ni des raisons intimes qui motivent l’acte.'),
          b('Accurate behavioral correlations automatically explain every human motive.', 'Une corrélation juste élucide automatiquement l’ensemble des intentions humaines.'),
          b('Statistical forecasting can never anticipate probable consumer or voter behaviors.', 'La statistique demeure absolument incapable d’anticiper des comportements probables.'),
          b('Human intentions matter less than predictive percentages in understanding society.', 'Les raisons intimes comptent moins que les pourcentages prédictifs pour comprendre le sujet.'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('Listen closely to « anticiper… demeure entièrement muet sur les raisons intimes »: correlation predicts surface choice, never inner intent.', 'La prédiction statistique reste muette sur les raisons intimes et le sens subjectif de l’action.'),
        },
      ),
      mc(
        P.best,
        [
          b('J’entends bien que ton scepticisme ne manque pas de sel ; cela dit, sans un minimum d’essai concret sur le terrain, on risque de confondre lucidité et confortable résignation.', 'J’entends bien que ton scepticisme ne manque pas de sel ; cela dit, sans un minimum d’essai concret sur le terrain, on risque de confondre lucidité et confortable résignation.'),
          b('Tu confonds tout par paresse intellectuelle et ton pessimisme agace tout notre groupe d’amis.', 'Tu confonds tout par paresse intellectuelle et ton pessimisme agace tout notre groupe d’amis.'),
          b('Personne ne devrait jamais douter des beaux discours officiels, car tout finit toujours bien.', 'Personne ne devrait jamais douter des beaux discours officiels, car tout finit toujours bien.'),
          b('Madame, vous avez parfaitement le droit de bouder dans votre coin sans participer à quoi que ce soit.', 'Madame, vous avez parfaitement le droit de bouder dans votre coin sans participer à quoi que ce soit.'),
        ],
        {
          fr: 'En EO Section B C2, quelle réplique désarçonne un ami brillant mais fataliste avec humour, respect et élégance ?',
          timer: 40,
          explain: b('Witty affectionate acknowledgment (« ne manque pas de sel ») + C2 distinction between genuine lucidity and comfortable resignation in tu!', 'Humour complice (« ne manque pas de sel ») suivi d’une distinction fine entre lucidité et résignation confortable.'),
        },
      ),
      gap(
        P.completeText,
        '___ de transparence budgétaire, la multiplication de cibles chiffrées ___ parfois les missions d’écoute humaine ; or, cet accompagnement singulier ___ directement au cœur du service public plutôt qu’à la comptabilité.',
        [['Sous couvert'], ['obère'], ['ressortit']],
        {
          choices: [
            ['Sous couvert', 'À rebours', 'À l’envi'],
            ['obère', 'infirme', 'salue'],
            ['ressortit', 'supplante', 'présuppose'],
          ],
          explain: b('« Sous couvert de » (under the guise of), « obère » (compromises/burdens), and « ressortit à » (belongs fundamentally to).', '« Sous couvert de transparence », « obère » et « ressortit au cœur du service ».'),
        },
      ),
      ord(
        P.order,
        'À rebours de toute illusion chiffrée, préservons l’écoute singulière sur le terrain.',
        {
          tr: b('Contrary to any numerical illusion, let us preserve individualized listening in the field.', 'À rebours de toute illusion chiffrée, préservons l’écoute singulière sur le terrain.'),
          extra: ['jamais'],
          explain: b('C2 prepositional frame « À rebours de toute illusion chiffrée » + constructive imperative synthesis.', 'Tournure C2 « À rebours de… » suivie d’une conclusion active à l’impératif.'),
        },
      ),
      conj(
        'convaincre',
        b('Present tense (persuading even the sharpest C2 jury: verify every stem!)', 'Présent (convaincre sans faute d’orthographe : c / qu)'),
        [
          ['je', 'convaincs'],
          ['tu', 'convaincs'],
          ['il / elle', 'convainc'],
          ['nous', 'convainquons'],
          ['vous', 'convainquez'],
          ['ils / elles', 'convainquent'],
        ],
        {
          given: [0, 3],
          explain: b('Zero -t in 3rd singular « il convainc »; -qu- in all plural persons « nous convainquons, ils convainquent ».', '« Il convainc » sans t ; « nous convainquons, vous convainquez, ils convainquent » avec qu.'),
        },
      ),
      dict(
        'Les commentateurs répètent à l’envi que cette réforme obère durablement la cohésion des équipes.',
        {
          voice: 'm',
          hint: b('Watch idiom « à l’envi » (NO final e!), verb « obère » (grave accent), and plural « équipes ».', 'Attention à la locution invariable « à l’envi » (sans e final) et à l’accent grave de « obère ».'),
        },
      ),
      write(
        b('Capstone C2 / NCLC 10+ Letter: Statistics vs Public Service Quality (205-260 words)', 'Devoir final C2 / NCLC 10+ : Mesure statistique et services publics (205-260 mots)'),
        b('Write a complete 205-260 word NCLC 10+ reader letter reacting to: « La mesure statistique permanente garantit à elle seule la qualité des services publics. » Expose the confusion between counting and caring, concede legitimate transparency, show metric distortion and professional erosion, and propose a balanced hybrid governance.', 'Rédigez une lettre C2 / NCLC 10+ de 205 à 260 mots en réaction au sujet : « La mesure statistique permanente garantit à elle seule la qualité des services publics. » Dénoncez la confusion entre compter et soigner/enseigner, concédez le besoin de transparence, montrez les biais d’indicateurs et proposez un pilotage équilibré.'),
        205,
        260,
        [
          b('Immediate conceptual reframing (ease of counting vs human quality)', 'Recadrage conceptuel immédiat (facilité de compter contre réalité humaine)'),
          b('Zero mechanical signposts; high lexical accuracy (obérer, érosion, discernement)', 'Zéro marqueur scolaire ; lexique précis (obérer, érosion, discernement)'),
          b('205-260 word range with balanced governance solution and formal etiquette', 'Entre 205 et 260 mots avec solution nuancée et politesse épistolaire'),
        ],
        'Madame, Monsieur,\n\nTenir l’évaluation chiffrée en continu pour garante suffisante de la qualité des services publics relève d’une illusion gestionnaire séduisante mais trompeuse. S’il demeure indispensable de mesurer l’emploi des crédits collectifs, confondre la facilité de compter avec la réalité du soin ou de l’enseignement risque d’obérer silencieusement ce qu’aucun tableau ne saisit.\n\nLes défenseurs de la quantification intégrale rappellent avec raison que des indicateurs publics préviennent certains arbitrages opaques. Encore faut-il observer que toute cible chiffrée érigée en objectif absolu finit par orienter les pratiques vers les actes rapidement comptabilisables au détriment des situations humaines complexes.\n\nÀ cette dérive statistique s’ajoute une érosion subtile du discernement professionnel. Contraints de justifier chaque heure par des formulaires normalisés, soignants, enseignants ou travailleurs sociaux voient se réduire le temps d’écoute singulière qui confère pourtant toute sa valeur à leur mission quotidienne.\n\nLoin de récuser la transparence budgétaire, la rigueur exige dès lors d’articuler indicateurs sobres et confiance accordée aux équipes de terrain. Croiser données quantitatives limitées et retours qualitatifs des usagers protège bien plus sûrement l’efficacité réelle qu’une surveillance algorithmique minutieuse mais aveugle au contexte.\n\nDès lors, plutôt que de multiplier les mesures mécaniques, remettons le jugement humain éclairé au cœur du pilotage des institutions publiques.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nÉlisabeth Vasseur',
        {
          phrases: [
            'relève d’une illusion gestionnaire',
            'risque d’obérer silencieusement',
            'À cette dérive statistique s’ajoute',
            'Loin de récuser la transparence',
            'Dès lors, plutôt que de multiplier',
          ],
          modelNote: b('Complete C2 capstone model: reframes managerial illusion on line 1, concedes fiscal transparency fairly, shows target distortion + erosion of clinical/teaching listening, and concludes with hybrid human-centered governance.', 'Modèle intégral C2 : démasque d’emblée l’illusion gestionnaire, reconnaît la transparence budgétaire, analyse distorsion des cibles et perte d’écoute humaine, et propose un pilotage humain équilibré.'),
        },
      ),
      say(
        'Croiser des indicateurs sobres avec la confiance accordée au jugement humain protège bien mieux le service public qu’un contrôle aveugle.',
        b('Combining restrained indicators with trust in human judgment protects public service far better than blind oversight.', 'Croiser des indicateurs sobres avec la confiance accordée au jugement humain protège bien mieux le service public qu’un contrôle aveugle.'),
        { tip: b('Deliver this final C2 synthesis with measured authority, crisp rhythm, and effortless natural poise.', 'Prononcez cette conclusion C2 d’une voix calme, nuancée et souverainement naturelle.') },
      ),
    ],
    [
      b('At C2 across CE, CO, EE, and EO, restraint and exact conceptual distinctions beat grandiose rhetoric every time.', 'Au palier C2 dans les quatre épreuves, sobriété et distinctions conceptuelles nettes surpassent toujours l’emphase.'),
      b('Guard against metric-confusion fallacies, sarcastic antiphrasis, and paronyms (infirmer/confirmer, conjoncturel/structurel).', 'Restez vigilant face aux pièges de corrélation, à l’antiphrase froide et aux paronymes savants.'),
      b('Trust your refined French instincts: read subtext early, write cleanly within limits, and converse with genuine human warmth.', 'Faites confiance à votre maîtrise : captez l’implicite tôt, écrivez avec sobriété et débattez avec chaleur humaine.'),
    ],
    [
      ['une illusion gestionnaire', b('a managerial / technocratic illusion', 'croyance excessive dans les outils chiffrés pour tout piloter')],
      ['un arbitrage opaque', b('an unaccountable / opaque trade-off', 'décision de répartition prise sans critères publics clairs')],
      ['l’érosion (f.)', b('gradual erosion / wearing away', 'affaiblissement progressif et discret d’une capacité')],
      ['le pilotage', b('steering / strategic governance', 'direction et suivi d’ensemble d’une institution ou politique')],
    ],
  ),
];

export default lessons;
