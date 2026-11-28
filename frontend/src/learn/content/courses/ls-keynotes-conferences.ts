import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French keynotes, university lectures, and policy conferences rarely follow simple outlines—speakers build up a common view only to dismantle it mid-talk, bury crucial caveats inside parenthetical remarks, and sidestep hostile questions during Q&A. This C1 course trains you to track thesis shifts, numerical caveats, and diplomatic deflections.',
    'Conférences, colloques et grandes interventions suivent rarement un plan scolaire : l’orateur expose souvent une idée reçue avant de la renverser, glisse une réserve décisive dans une parenthèse et contourne habilement une question gênante. Ce cours C1 vous apprend à repérer pivots de thèse, précautions chiffrées et esquives de séance de questions.',
  ),
  outcomes: [
    b('Catch the exact signpost phrase where a speaker abandons a myth to reveal their thesis', 'Saisir la balise oratoire exacte où l’orateur quitte le consensus pour poser sa thèse'),
    b('Decode denominator traps, baseline caveats, and rhetorical emphasis (c’est… qui, loin de)', 'Décoder les pièges de chiffres, réserves de périmètre et mises en relief rhétoriques'),
    b('Identify Q&A deflections, polite reframing, and non-answers in panel discussions', 'Repérer esquives diplomatiques, recadrages et non-réponses lors des questions-réponses'),
    b('Produce an executive C1 briefing distilling core claims and unanswered questions', 'Rédiger une note de synthèse C1 distinguant thèses acquises et zones d’ombre'),
  ],
};

const C = 'ls-keynotes-conferences';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['signpost-phrases-thesis-shifts', 'balises-oratoires-et-pivots-de-these'],
    b('Signpost phrases & thesis shifts', 'Balises oratoires et pivots de thèse'),
    b('Spot when a keynote speaker pivots from background myths to their central argument.', 'Repérer le moment précis où l’orateur quitte le décor pour dévoiler sa véritable thèse.'),
    [
      b('Recognise French rhetorical framing: on aurait tort de croire, c’est là que le bât blesse', 'Reconnaître le cadrage oratoire : on aurait tort de croire, c’est là que le bât blesse'),
      b('Separate introductory concession from the speaker’s actual claim', 'Distinguer la concession d’ouverture de la thèse centrale'),
      b('Track transitions cleanly: j’en viens à, autrement dit, ce qui m’amène à', 'Suivre les transitions : j’en viens à, autrement dit, ce qui m’amène à'),
    ],
    13,
    [
      card(
        b('The two-minute false start in French keynotes', 'Le faux départ des deux premières minutes'),
        b(
          'In French academic and business keynotes, speakers often spend the opening minute **summarising the prevailing consensus** smoothly—almost sounding as if they endorse it—before dropping a sharp **thesis pivot**. Listen for **on aurait tort d’y voir…** (it would be a mistake to see that as…), **c’est précisément là que le bât blesse** (that is precisely where the shoe pinches), **or, tout l’enjeu consiste à…**, or **j’en viens maintenant au cœur de mon propos** (I now come to the core of my point). Never note down the opening consensus as the speaker’s thesis!',
          'Dans une conférence française, l’orateur résume souvent pendant une minute **l’opinion dominante**, presque comme s’il y adhérait, avant de déclencher un **pivot de thèse**. Guettez **on aurait tort d’y voir…**, **c’est précisément là que le bât blesse**, **or, tout l’enjeu consiste à…** ou **j’en viens maintenant au cœur de mon propos**. Ne prenez jamais le consensus initial pour la thèse personnelle de l’intervenant !',
        ),
        {
          table: {
            head: [b('Signpost', 'Balise'), b('Function', 'Fonction'), b('What comes next', 'Suite attendue')],
            rows: [
              ['On aurait tort de croire que…', b('Myth-busting opener', 'Réfutation d’idée reçue'), b('The speaker’s contrasting thesis', 'La thèse inverse de l’orateur')],
              ['C’est là que le bât blesse.', b('Diagnoses the hidden flaw', 'Pointe la faille centrale'), b('The root problem behind surface symptoms', 'Le blocage profond derrière l’apparence')],
              ['Autrement dit…', b('Plain-spoken reformulation', 'Reformulation nette'), b('The simplest takeaway sentence', 'La phrase clé la plus claire à noter')],
              ['J’en viens maintenant à…', b('Section transition', 'Changement de partie'), b('A new pillar or policy proposal', 'Un nouvel axe ou une proposition')],
            ],
          },
        },
      ),
      tip(
        b('When you hear « Autrement dit », sharpen your pencil', 'À « Autrement dit », notez la phrase suivante'),
        b(
          'Complex C1 clauses often end with **« Autrement dit… »** or **« En d’autres termes… »**. Speakers use them deliberately to translate a dense abstract point into one punchy takeaway for the audience.',
          'Après un développement dense, **« Autrement dit… »** ou **« En d’autres termes… »** annonce une reformulation directe : c’est presque toujours la formule la plus utile pour vos notes.',
        ),
      ),
      flash(
        b('Keynote signpost expressions', 'Balises oratoires de conférence'),
        [
          ['entrer dans le vif du sujet', b('to get straight to the heart of the matter', 'aborder directement le cœur du thème')],
          ['c’est là que le bât blesse', b('that’s where the real problem lies', 'c’est précisément là que ça coince')],
          ['on aurait tort de croire', b('one would be wrong to assume', 'ce serait une erreur de penser')],
          ['j’en viens maintenant à', b('I now turn to / come to', 'j’aborde à présent')],
          ['ce qui m’amène à', b('which brings me to', 'ce qui me conduit logiquement à')],
        ],
      ),
      mc(
        b('Read this opening of an AI-and-education keynote. What is the speaker’s REAL thesis?', 'Lisez cette ouverture de conférence sur l’IA à l’université. Quelle est la VRAIE thèse de l’orateur ?'),
        [
          b('Evaluating student reasoning—not banning tools—is the real missing challenge', 'Repenser l’évaluation du raisonnement — et non interdire les outils — est le véritable défi'),
          b('Universities have already solved plagiarism thanks to detection software', 'Les universités ont déjà réglé la question grâce aux logiciels détecteurs'),
          b('Technology alone automatically guarantees faster learning', 'La technologie garantit mécaniquement un apprentissage plus rapide'),
          b('Written exams should be abolished entirely next semester', 'Il faut supprimer tous les examens écrits dès le prochain semestre'),
        ],
        {
          fr: '« À en croire les communiqués de la rentrée, l’enjeu se résumerait à déployer des logiciels anti-triche toujours plus fins. On aurait pourtant tort d’y voir une réponse durable, et c’est précisément là que le bât blesse : tant que nos examens ne noteront que le produit fini et non le cheminement critique, l’outil restera plus rapide que l’élève. Autrement dit, la réforme doit porter sur nos critères d’évaluation, pas sur l’interdiction. »',
          explain: b('Anti-cheat software is the opening strawman (« On aurait pourtant tort d’y voir… »); « Autrement dit » states the real thesis clearly.', 'Les logiciels anti-triche sont le faux départ réfuté par « On aurait pourtant tort d’y voir… » ; « Autrement dit » livre la thèse.'),
        },
      ),
      sort(
        b('Sort each signpost phrase by its rhetorical move.', 'Classez chaque balise selon sa fonction dans l’exposé.'),
        [b('Rejects common myth', 'Écarte une idée reçue'), b('Introduces new section', 'Ouvre un nouvel axe'), b('Summarises / clarifies', 'Reformule / conclut')],
        [
          ['On aurait tort de penser que…', 0],
          ['J’en viens maintenant au second volet.', 1],
          ['Autrement dit, le modèle s’essouffle.', 2],
          ['Loin de confirmer cette intuition…', 0],
          ['Ce qui m’amène à la gouvernance.', 1],
          ['En somme, deux leviers priment.', 2],
        ],
      ),
      pairs(
        b('Match each conference phrase with its crisp meaning.', 'Associez chaque formule oratoire à son sens.'),
        [
          ['entrer dans le vif du sujet', b('dive straight into the core issue', 'aborder l’essentiel sans préambule')],
          ['c’est là que le bât blesse', b('that is where the system breaks down', 'c’est là que se situe la faille')],
          ['le fil conducteur', b('the central thread linking the talk', 'l’idée directrice de l’intervention')],
          ['à l’aune de', b('measured against / in light of', 'mesuré selon tel critère')],
        ],
      ),
      gap(
        P.complete,
        'Sans plus attendre, entrons dans le ___ du sujet : on aurait ___ de réduire cette crise énergétique à un simple problème de prix.',
        [['vif'], ['tort']],
        {
          choices: [
            ['vif', 'bât', 'fil'],
            ['tort', 'raison', 'gré'],
          ],
          tr: b('Without further ado, let’s get to the heart of the matter: one would be wrong to reduce this energy crisis to a mere pricing issue.', 'Sans plus attendre, entrons dans le vif du sujet : on aurait tort de réduire cette crise à une simple question de prix.'),
          explain: b('Fixed expressions: « entrer dans le vif du sujet » and « avoir tort de ».', 'Locutions figées : « entrer dans le vif du sujet » et « avoir tort de ».'),
        },
      ),
      ord(
        P.order,
        'C’est précisément là que le bât blesse dans ce modèle.',
        {
          tr: b('That is precisely where the flaw lies in this model.', 'C’est précisément là que le bât blesse dans ce modèle.'),
          extra: ['vif'],
          explain: b('Keep « C’est précisément là que » + « le bât blesse » + « dans ce modèle. »', 'Enchaînez « C’est précisément là que » + « le bât blesse » + « dans ce modèle. »'),
        },
      ),
      dlg(
        b('Keynote backstage check-in', 'Ajustement avant une conférence'),
        b('A conference moderator helps an economist tighten her keynote opening.', 'Un modérateur aide une économiste à resserrer l’ouverture de sa conférence.'),
        [['Modérateur', 'm2'], ['Économiste', 'f']],
        [
          [0, 'Vous avez vingt minutes chrono ; le public attend surtout votre thèse sur le télétravail et les loyers commerciaux.', 'You have twenty minutes sharp; the audience is waiting mostly for your thesis on remote work and commercial rents.'],
          [1, {
            options: [
              'D’accord : j’écarte en une phrase le mythe de la désertion totale des bureaux, puis j’entre dans le vif du sujet avec mes chiffres sur les villes moyennes.',
              'Je vais plutôt passer quinze minutes à lire l’ordre du jour sans jamais formuler de thèse.',
              'Alors je commence par « En somme » avant même de présenter le thème.',
            ],
            explain: b('Dismissing a myth concisely and moving straight « dans le vif du sujet » fits a 20-minute keynote.', 'Écarter vite un mythe puis entrer dans le vif du sujet convient parfaitement à un format de 20 minutes.'),
          }],
          [0, 'Parfait ! Pensez aussi à glisser un « autrement dit » après le graphique sur les baux : la salle suivra tout de suite.', 'Perfect! Also think of slipping in an “in other words” after the lease chart: the room will follow immediately.'],
          [1, 'Excellente idée, ce sera le fil conducteur de toute la deuxième partie.', 'Great idea, that will be the central thread of the whole second part.'],
        ],
      ),
    ],
    [
      b('Distinguish the opening consensus/strawman from the speaker’s thesis pivot.', 'Distinguez le consensus de départ du véritable pivot de thèse.'),
      b('Listen closely right after « On aurait tort de… », « C’est là que le bât blesse », and « Autrement dit ».', 'Redoublez d’attention après « On aurait tort de… », « C’est là que le bât blesse » et « Autrement dit ».'),
      b('Track section shifts via « J’en viens à » and « Ce qui m’amène à ».', 'Repérez les changements d’axe avec « J’en viens à » et « Ce qui m’amène à ».'),
    ],
    [
      ['entrer dans le vif du sujet', b('get to the heart of the matter', 'aborder l’essentiel directement')],
      ['c’est là que le bât blesse', b('that is where the flaw lies', 'c’est là que ça coince')],
      ['on aurait tort de', b('one would be wrong to', 'ce serait une erreur de')],
      ['le fil conducteur', b('central thread / theme', 'idée directrice')],
    ],
  ),

  lesson(
    C,
    2,
    ['data-caveats-and-rhetorical-emphasis', 'precautions-chiffrees-et-mises-en-relief'],
    b('Data caveats & rhetorical emphasis', 'Précautions chiffrées et mises en relief'),
    b('Spot denominator traps, ceteris paribus caveats, and c’est… qui emphasis in talks.', 'Déjouer les effets de base, repérer les réserves chiffrées et suivre les mises en relief.'),
    [
      b('Understand toutes choses égales par ailleurs, à périmètre constant, and valeur absolue vs proportion', 'Comprendre toutes choses égales par ailleurs, à périmètre constant et valeur absolue vs proportion'),
      b('Follow French cleft emphasis (ce qui… c’est, loin de…) to catch what the speaker weights most', 'Suivre les mises en relief (ce qui… c’est, loin de…) pour saisir la priorité de l’orateur'),
      b('Separate impressive headline percentages from baseline realities', 'Distinguer pourcentages spectaculaires et réalités de base'),
    ],
    13,
    [
      card(
        b('How speakers qualify statistics live on stage', 'Comment un conférencier relativise ses propres chiffres'),
        b(
          'Strong keynote speakers defend their credibility by inserting crisp numerical qualifiers: **toutes choses égales par ailleurs** (all else being equal), **à périmètre constant** (on a like-for-like basis, excluding new mergers/sites), **en valeur absolue** (raw count) vs **en part relative** (share/rate), and **un effet de base** (a jump that looks huge only because the starting number was tiny). Pair these with cleft emphasis—**Ce qui explique ce bond, c’est…** or **Loin de traduire un déclin, ce chiffre révèle…**—and you never misread a slide’s headline.',
          'Un bon conférencier protège sa crédibilité par des précautions précises : **toutes choses égales par ailleurs** (à contexte identique), **à périmètre constant** (sans ajout ni retrait d’unités), **en valeur absolue** contre **en proportion**, ou **un effet de base** (hausse spectaculaire partie de presque zéro). Avec les mises en relief — **Ce qui explique ce bond, c’est…**, **Loin de traduire…** —, vous saisissez aussitôt ce que le chiffre prouve vraiment.',
        ),
        {
          ex: [
            ['La fréquentation a doublé : un effet de base, puisque la ligne n’avait ouvert que trois mois l’an passé.', 'Ridership doubled: a base effect, since the line had only opened for three months last year.'],
            ['Loin de marquer un recul, ce tassement à périmètre constant témoigne d’une stabilisation saine.', 'Far from signalling a decline, this plateau on a like-for-like basis shows healthy stabilisation.'],
          ],
        },
      ),
      trap(
        b('Don’t mistake « loin de + infinitive » for agreement', 'Ne prenez pas « loin de + infinitif » pour une approbation'),
        b(
          'When a speaker says **« Loin de réduire les coûts, cette automatisation déplace simplement la facture »**, **loin de** completely **negates** the first action! Whatever follows *loin de* is what the speaker is rejecting before stating the real effect.',
          'Dans **« Loin de réduire les coûts, cette automatisation déplace la facture »**, **loin de** nie fermement le premier verbe : l’orateur réfute ce qu’on attendait avant d’énoncer l’effet réel.',
        ),
      ),
      flash(
        b('Statistical caveats & emphasis', 'Précautions chiffrées et relief oratoire'),
        [
          ['à périmètre constant', b('on a like-for-like / constant-scope basis', 'à champ comparable, sans nouvelles entités')],
          ['toutes choses égales par ailleurs', b('all other things being equal (ceteris paribus)', 'sans changement des autres facteurs')],
          ['un effet de base', b('base effect (tiny denominator inflates % growth)', 'hausse en % gonflée par un départ très bas')],
          ['il convient de relativiser', b('one must put this figure in perspective', 'il faut nuancer la portée de ce chiffre')],
          ['loin de (+ inf.)', b('far from doing X (rejects the expected claim)', 'bien loin de (+ inf.) — réfute l’idée attendue')],
        ],
      ),
      mc(
        b('Read this corporate sustainability keynote excerpt. Why is the “+140 % increase” misleading without context?', 'Lisez cet extrait de conférence RSE. Pourquoi la hausse de « +140 % » trompe-t-elle sans contexte ?'),
        [
          b('It reflects a tiny starting base plus two newly acquired factories rather than constant-scope progress', 'Elle résulte d’un point de départ minuscule et de l’intégration de deux usines rachetées'),
          b('Because the company lost 140 % of its clients last winter', 'Parce que l’entreprise a perdu 140 % de ses clients'),
          b('Because recycling stopped completely in all existing sites', 'Parce que le recyclage a cessé dans tous les sites anciens'),
          b('Because the speaker refuses to share raw figures', 'Parce que l’orateur refuse de donner des chiffres bruts'),
        ],
        {
          fr: '« Vous avez vu ce titre : plus cent quarante pour cent de matériaux recyclés en un an. Il convient toutefois de relativiser ce bond : d’une part, l’effet de base joue à plein, car nous partions de trois tonnes à peine ; d’autre part, à périmètre constant — en excluant les deux usines rachetées en mars —, la progression réelle plafonne à douze pour cent. »',
          explain: b('Both « effet de base » (starting from barely 3 tonnes) and « à périmètre constant » (excluding two newly acquired plants) deflate +140 % to +12 %.', 'L’effet de base et l’analyse à périmètre constant ramènent la hausse réelle à 12 %.'),
        },
      ),
      sort(
        b('Sort each phrase into Data Caveat or Rhetorical Emphasis.', 'Classez chaque tournure : précaution statistique ou mise en relief.'),
        [b('Statistical caveat', 'Précaution statistique'), b('Rhetorical emphasis', 'Mise en relief')],
        [
          ['à périmètre constant', 0],
          ['Ce qui importe ici, c’est la tendance.', 1],
          ['un simple effet de base', 0],
          ['Loin de résoudre le goulet, cela l’aggrave.', 1],
          ['toutes choses égales par ailleurs', 0],
          ['C’est précisément ce facteur qui pèse.', 1],
        ],
      ),
      pairs(
        b('Match each statistical caveat with its concrete explanation.', 'Associez chaque précaution chiffrée à son explication claire.'),
        [
          ['en valeur absolue', 'le nombre brut d’unités, sans division'],
          ['en part relative', 'un pourcentage rapporté à un ensemble'],
          ['à périmètre constant', 'en comparant exactement les mêmes sites'],
          ['un effet de base', 'un fort pourcentage dû à un départ minuscule'],
        ],
        true,
      ),
      gap(
        P.complete,
        '___ de traduire une baisse de qualité, ce recul en valeur ___ s’explique, toutes ___ égales par ailleurs, par une météo exceptionnelle.',
        [['Loin'], ['absolue'], ['choses']],
        {
          choices: [
            ['Loin', 'Près', 'Faute'],
            ['absolue', 'constante', 'relativisée'],
            ['choses', 'bases', 'parts'],
          ],
          tr: b('Far from reflecting a drop in quality, this decline in absolute value is explained, all else being equal, by exceptional weather.', 'Loin de traduire une baisse de qualité, ce recul en valeur absolue s’explique, toutes choses égales par ailleurs, par une météo exceptionnelle.'),
          explain: b('« Loin de », « en valeur absolue », and « toutes choses égales par ailleurs » are core C1 data idioms.', '« Loin de », « en valeur absolue » et « toutes choses égales par ailleurs » structurent l’analyse.'),
        },
      ),
      ord(
        P.order,
        'Ce qui fausse la comparaison est un effet de base.',
        {
          tr: b('What distorts the comparison is a base effect.', 'Ce qui fausse la comparaison est un effet de base.'),
          extra: ['loin'],
          explain: b('Use the pseudo-cleft subject « Ce qui fausse la comparaison » + « est un effet de base. »', 'Placez la mise en relief « Ce qui fausse la comparaison » avant « est un effet de base. »'),
        },
      ),
    ],
    [
      b('Qualifiers like à périmètre constant and effet de base prevent misreading raw vs percentage claims.', 'À périmètre constant et effet de base évitent les pièges entre chiffres bruts et pourcentages.'),
      b('Loin de + infinitive firmly rejects the expectation introduced first.', 'Loin de + infinitif rejette nettement l’attente posée en début de phrase.'),
      b('Pseudo-clefts (Ce qui… c’est / C’est… qui) spotlight the exact causal link the speaker endorses.', 'Les mises en relief (Ce qui… c’est / C’est… qui) désignent le facteur décisif.'),
    ],
    [
      ['à périmètre constant', b('on a like-for-like basis', 'à champ comparable')],
      ['un effet de base', b('base effect', 'effet d’un point de départ très bas')],
      ['toutes choses égales par ailleurs', b('all else being equal', 'sans variation des autres facteurs')],
      ['loin de (+ inf.)', b('far from…', 'bien loin de…')],
    ],
  ),

  lesson(
    C,
    3,
    ['qa-deflections-and-diplomatic-pivots', 'esquives-et-recadrages-en-questions-reponses'],
    b('Q&A deflections & diplomatic reframing', 'Esquives et recadrages en questions-réponses'),
    b('Decode polite non-answers, scope pivots, and strategic concessions in live conference Q&As.', 'Décoder non-réponses polies, recentrages et concessions tactiques lors des questions du public.'),
    [
      b('Distinguish a genuine direct answer from a polite diplomatic deflection', 'Distinguer une vraie réponse directe d’une esquive polie'),
      b('Decode Q&A pivots: la véritable question est ailleurs, je ne m’avancerai pas sur ce terrain', 'Décoder les recadrages : la véritable question est ailleurs, je ne m’avancerai pas sur ce terrain'),
      b('Summarise a keynote and its unresolved Q&A tension in a tight C1 briefing', 'Résumer une intervention et une tension irrésolue en note C1'),
    ],
    13,
    [
      exam(
        b('Listening to the Q&A: where unscripted truth leaks out', 'La séance de questions-réponses : le moment de vérité'),
        b(
          'Keynotes are rehearsed; the Q&A is improvised. When a question hits a sore spot, French speakers rarely say “No comment.” Instead they wrap a deflection in extreme courtesy: **« Je vous remercie vivement de soulever ce point… »** followed immediately by a pivot (**« …mais la véritable question se situe ailleurs »**, **« …nous sortons là du cadre de notre étude »**, or **« …je ne m’avancerai pas sur ce terrain sans chiffres consolidés »**). Your C1 task is noticing **whether the original question was actually answered** or silently swapped for an easier one.',
          'Le discours d’ouverture est écrit d’avance ; les questions-réponses restent imprévues. Face à une question gênante, un intervenant francophone dit rarement « sans commentaire ». Il enveloppe le refus d’une courtoisie exquise (**« Je vous remercie de soulever ce point… »**) puis déplace le terrain (**« …mais la véritable question est ailleurs »**, **« …nous sortons du périmètre »**, **« …je ne m’avancerai pas sans données consolidées »**). Demandez-vous toujours si la question initiale a reçu une vraie réponse.',
        ),
      ),
      culture(
        b('Polite French Q&A diplomacy', 'La diplomatie feutrée des colloques'),
        b(
          'Notice subtle registers in French moderation: **« Si je puis me permettre de nuancer votre postulat… »** politely challenges the premise of a question; **« Vous avez raison sur le principe, néanmoins… »** concedes nothing concrete; and **« On touche là à un arbitrage politique qui dépasse mon rôle »** hands the hot potato back to decision-makers.',
          'Repérez les nuances courtoises : **« Permettez-moi de nuancer votre postulat… »** conteste le point de départ d’une question ; **« Vous avez raison sur le principe, néanmoins… »** n’accorde rien de concret ; **« Cela relève d’un choix politique qui dépasse mon mandat »** renvoie la responsabilité aux décideurs.',
        ),
      ),
      flash(
        b('Q&A deflection & reframing cues', 'Indices d’esquive et de recadrage'),
        [
          ['nuancer un postulat', b('to challenge / qualify someone’s underlying assumption', 'contester poliment l’hypothèse d’une question')],
          ['ne pas s’avancer sur un terrain', b('to decline to speculate / commit on an area', 'refuser de prendre position sur un sujet')],
          ['sortir du cadre / du périmètre', b('to go beyond the scope of the mandate or study', 'dépasser le sujet ou le champ d’étude')],
          ['botter en touche', b('to sidestep / duck the question (idiom)', 'éviter de répondre, détourner la balle')],
          ['avoir raison sur le principe', b('to be right in theory (while dismissing it in practice)', 'approuver en théorie avant d’écarter en pratique')],
        ],
      ),
      mc(
        b('Read this Q&A exchange after a transit conference. Did the director answer the journalist’s question?', 'Lisez cet échange après une conférence sur les transports. Le directeur a-t-il répondu à la question du journaliste ?'),
        [
          b('No—he praised the question then deflected onto regional funding rules outside his scope', 'Non : il a salué la question puis déplacé le sujet vers des règles budgétaires hors de son mandat'),
          b('Yes—he promised to reopen the night line next month', 'Oui : il a promis la réouverture de la ligne de nuit le mois prochain'),
          b('Yes—he gave the exact euro loss per ticket', 'Oui : il a chiffré exactement le déficit par billet'),
          b('No—he walked off stage without speaking', 'Non : il a quitté la salle sans prononcer un mot'),
        ],
        {
          fr: 'Journaliste : « Allez-vous maintenir le tarif social sur la ligne de nuit malgré le déficit de deux millions ? »\nDirecteur : « Je vous sais gré de rappeler l’importance de l’accessibilité nocturne — vous avez tout à fait raison sur le principe. Néanmoins, l’équilibre tarifaire relève d’un arbitrage régional qui dépasse notre seule direction technique, et je ne m’avancerai pas sur un montant avant le vote d’automne. La véritable priorité reste d’abord la ponctualité en journée. »',
          explain: b('He gives a textbook polite deflection (« vous avez raison sur le principe… dépasse notre direction… la véritable priorité reste… ») without answering whether the discount stays.', 'Il coche toutes les cases de l’esquive polie sans jamais dire si le tarif social sera maintenu.'),
        },
      ),
      pairs(
        b('Match each polite Q&A line with its unvarnished subtext.', 'Associez chaque formule polie à son sous-texte réel.'),
        [
          ['Je ne m’avancerai pas sur ce terrain.', b('I refuse to speculate or commit on that topic.', 'Je refuse de me prononcer là-dessus.')],
          ['Permettez-moi de recadrer votre postulat.', b('Your question starts from a flawed premise.', 'Votre question part d’une hypothèse fausse.')],
          ['Nous sortons quelque peu du périmètre.', b('That question isn’t what I’m willing to discuss here.', 'Ce point dépasse ce que je souhaite traiter ici.')],
          ['Vous avez raison sur le principe, mais…', b('Sounds nice in theory, yet we won’t do it.', 'Belle idée théorique, mais inapplicable ici.')],
        ],
      ),
      gap(
        P.complete,
        'Je vous remercie de ___ ce point sensible, mais permettez-moi de ___ votre postulat : la hausse vient des fournisseurs, pas de nos marges.',
        [['soulever'], ['nuancer']],
        {
          choices: [
            ['soulever', 'botter', 'saluer'],
            ['nuancer', 's’avancer', 'relativiser'],
          ],
          tr: b('Thank you for raising this sensitive point, but allow me to qualify your assumption: the increase comes from suppliers, not our margins.', 'Je vous remercie de soulever ce point sensible, mais permettez-moi de nuancer votre postulat : la hausse vient des fournisseurs.'),
          explain: b('« soulever un point » = raise an issue; « nuancer un postulat » = politely push back on the question’s premise.', '« soulever un point » = poser une question ; « nuancer un postulat » = contester son point de départ.'),
        },
      ),
      dlg(
        b('Post-panel corridor debrief', 'Débriefing dans les couloirs du colloque'),
        b('Two analysts evaluate how the keynote speaker handled tough audience questions.', 'Deux analystes commentent la séance de questions-réponses qui vient de s’achever.'),
        [['Claire', 'f2'], ['Julien', 'm']],
        [
          [0, 'Tu as vu comment il a réagi quand la chercheuse a interrogé l’échantillon de son étude sur les PME ?', 'Did you see how he reacted when the researcher questioned the sample of his SME study?'],
          [1, {
            options: [
              'Complètement : il l’a félicitée pour sa rigueur, puis il a habilement botté en touche en disant que la véritable question était l’adoption numérique.',
              'Oui, il a lu tout le tableau brut ligne par ligne sans esquiver une seule seconde.',
              'Non, il a affirmé que son échantillon ne comptait que trois effets de base.',
            ],
            explain: b('Flattering the questioner and swapping the topic (« la véritable question était… ») is classic « botter en touche ».', 'Flatter l’interlocutrice puis déplacer le sujet correspond exactement à « botter en touche ».'),
          }],
          [0, 'Et quand on lui a demandé les coûts de transition ? Encore un « je ne m’avancerai pas sur ce terrain » !', 'And when asked about transition costs? Another “I won’t speculate on that area”!'],
          [1, 'Au moins, dans notre compte rendu, on saura séparer sa thèse centrale sur l’automatisation des points laissés sans réponse.', 'At least in our briefing note we’ll separate his central thesis on automation from the unanswered points.'],
        ],
      ),
      write(
        b('Write an executive C1 keynote summary', 'Rédigez une note de synthèse C1 sur une conférence'),
        b(
          'In 60–100 words, draft a concise executive debrief of a conference talk (e.g., on AI grading or transit pricing). State the speaker’s main thesis pivot, one data caveat they raised, and one question they politely deflected in Q&A.',
          'En 60 à 100 mots, rédigez le compte rendu synthétique d’une intervention (par exemple sur l’évaluation par l’IA ou la tarification des transports). Indiquez le pivot de thèse, une réserve chiffrée et une question esquivée lors des échanges.',
        ),
        60,
        100,
        [
          b('Identify the thesis pivot clearly (loin de / on aurait tort de / autrement dit)', 'Dégager nettement le pivot de thèse'),
          b('Include a data caveat (à périmètre constant, effet de base…)', 'Mentionner une précaution chiffrée ou méthodologique'),
          b('Flag one Q&A deflection accurately (botter en touche, ne pas s’avancer)', 'Signaler une esquive ou un recadrage en questions-réponses'),
        ],
        'Loin de défendre l’interdiction des outils d’IA, l’intervenante a montré que le nœud du problème réside dans nos critères d’évaluation : autrement dit, il faut noter la démarche critique plutôt que le seul rendu final. Elle a toutefois appelé à relativiser les gains de temps annoncés, simples effets de base à périmètre constant. Enfin, interrogée sur le financement des formations enseignantes, elle a poliment botté en touche en renvoyant l’arbitrage aux ministères.',
        {
          phrases: ['Loin de', 'autrement dit', 'à périmètre constant', 'botté en touche'],
        },
      ),
    ],
    [
      b('Q&A answers often sound warmer than they are—check whether the actual question was answered.', 'En Q&R, la courtoisie masque souvent l’esquive : vérifiez si la question de fond a eu une réponse.'),
      b('Key cues: nuancer votre postulat, ne pas s’avancer, sortir du cadre, botter en touche.', 'Indices clés : nuancer un postulat, ne pas s’avancer, sortir du cadre, botter en touche.'),
      b('An effective C1 debrief separates confirmed claims from deflected grey areas.', 'Une bonne note C1 distingue thèses étayées et questions restées sans réponse.'),
    ],
    [
      ['botter en touche', b('to sidestep / duck a question', 'esquiver adroitement une question')],
      ['nuancer un postulat', b('to qualify an underlying premise', 'contester poliment l’hypothèse de départ')],
      ['ne pas s’avancer', b('to decline to commit/speculate', 'refuser de se prononcer')],
      ['sortir du cadre', b('to go beyond the scope', 'dépasser le périmètre')],
    ],
  ),
];

export default lessons;
