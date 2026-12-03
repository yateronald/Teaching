import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Concession and contrast questions appear across all four TEF papers and dominate the 40-question Lexique & Structure section. Master the syntax split between noun prepositions (malgré, en dépit de), subjunctive conjunctions (bien que, quoique), and indicative pivots (même si, tandis que, certes, or, en revanche, avoir beau) to build watertight B2 Section B reader letters and calm oral rebuttals.',
    'La concession et l’opposition traversent toutes les épreuves du TEF et nourrissent les textes lacunaires de Lexique et Structure. Maîtrisez la distinction syntaxique entre prépositions nominales (malgré, en dépit de), conjonctions au subjonctif (bien que, quoique) et pivots à l’indicatif (même si, tandis que, certes, or, en revanche, avoir beau) pour convaincre à l’écrit et à l’oral B2.',
  ),
  outcomes: [
    b('Eliminate malgré que and bien que + noun errors permanently across EE, EO, and CE gap-fills', 'Éradiquer définitivement les fautes malgré que et bien que + nom en rédaction, oral et textes lacunaires'),
    b('Deploy editorial pivots (or, certes... toutefois, néanmoins, avoir beau) with native-level nuance', 'Employer les pivots journalistiques (or, certes... toutefois, néanmoins, avoir beau) avec précision'),
    b('Separate balanced comparison (tandis que, en revanche) from direct contradiction (au contraire)', 'Distinguer comparaison équilibrée (tandis que, en revanche) et contradiction directe (au contraire)'),
    b('Write a complete 205-255 word TEF Section B reader letter structured around concession and rebuttal', 'Rédiger une lettre au lecteur complète de 205 à 255 mots articulée autour de la concession et de la réfutation'),
  ],
};

const DOC_L1_EDITORIAL: Doc = {
  look: 'article',
  title: b('Le Devoir citoyen - Cap sur le zéro déchet', 'Le Devoir citoyen - Cap sur le zéro déchet'),
  text: 'En dépit d’une mise en place progressive, la collecte sélective des biodéchets se heurte encore à des habitudes tenaces. Bien que les bacs de tri soient désormais gratuits pour chaque immeuble, certains quartiers affichent un taux d’erreur élevé. Même si la pédagogie prend du temps, les villes pionnières montrent qu’un accompagnement de proximité porte ses fruits.',
  source: b('Le Devoir citoyen - Chronique Environnement', 'Le Devoir citoyen - Chronique Environnement'),
};

const DOC_L3_PRESS: Doc = {
  look: 'article',
  title: b('Économie & Société - La semaine de quatre jours à l’essai', 'Économie & Société - La semaine de quatre jours à l’essai'),
  text: 'Quoiqu’elle suscite l’enthousiasme de nombreux salariés, la semaine de quatre jours sans baisse de salaire divise le patronat. Certes, les entreprises pilotes constatent une chute de l’absentéisme ; or, dans les services d’accueil ou la santé, concentrer trente-cinq heures sur quatre journées s’avère complexe. En revanche, les postes administratifs s’adaptent plus aisément, tandis que l’industrie peine à réorganiser les équipes en continu.',
  source: b('Économie & Société - Dossier Travail 2026', 'Économie & Société - Dossier Travail 2026'),
};

const DOC_L5_PRESS: Doc = {
  look: 'article',
  title: b('Revue Énergie & Territoires - Parcs éoliens en mer', 'Revue Énergie & Territoires - Parcs éoliens en mer'),
  text: 'En dépit de procédures environnementales exigeantes, le littoral atlantique accueillera deux nouveaux parcs dès 2027. Beaucoup redoutaient une chute de la fréquentation touristique ; or, les relevés menés près des sites existants révèlent une stabilité des séjours estivaux. Bien que les associations de pêcheurs demeurent vigilantes sur le tracé des câbles, l’éolien marin s’impose peu à peu comme un pilier du mix énergétique.',
  source: b('Revue Énergie & Territoires - Édition 2026', 'Revue Énergie & Territoires - Édition 2026'),
};

const C = 'tef26-gr-12';
const SUBJ_PRES = b('subjonctif présent', 'subjonctif présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-12-l1-preposition-vs-conjunction-traps', 'tef26-gr-12-l1-piege-preposition-ou-conjonction'],
    b('Preposition vs conjunction traps: malgré vs bien que', 'Piège préposition ou conjonction : malgré contre bien que'),
    b('Lock in the exact grammatical partner after malgré, en dépit de, bien que, quoique, and même si in TEF gap-fills.', 'Maîtriser le complément exact après malgré, en dépit de, bien que, quoique et même si dans les textes lacunaires du TEF.'),
    [
      b('Pair malgré and en dépit de strictly with noun phrases or pronouns', 'Associer strictement malgré et en dépit de à un groupe nominal ou un pronom'),
      b('Apply the subjunctive cleanly after bien que and quoique', 'Appliquer le subjonctif après bien que et quoique'),
      b('Contrast concessive clauses with indicative même si and tandis que', 'Distinguer les concessions au subjonctif des tournures à l’indicatif (même si, tandis que)'),
    ],
    12,
    [
      exam(
        b('2026 TEF Trap Alert: Why malgré vs bien que decides Lexique points', 'Alerte TEF 2026 : pourquoi malgré / bien que fait perdre des points faciles'),
        b(
          'In TEF Lexique & Structure (40 MCQs) and CE cloze items, examiners routinely test whether a blank precedes a **noun phrase** or a **conjugated verb**. Mixing up *malgré* + clause (*malgré qu’il soit*) or *bien que* + noun (*bien que la pluie*) immediately marks an essay below **NCLC 7** (IRCC 310+ in EE/EO) and **TEF IRN B2**.',
          'Dans les 40 QCM de Lexique et Structure et les textes lacunaires de CE, le choix dépend presque toujours de ce qui suit la lacune : **groupe nominal** ou **verbe conjugué**. Écrire *malgré qu’il soit* ou *bien que la pluie* signale immédiatement une lacune de syntaxe sous le niveau **NCLC 7 / TEF IRN B2**.',
        ),
      ),
      card(
        b('Three concession families by what follows them', 'Trois familles concessives selon leur construction'),
        b(
          'Before choosing a connector, always inspect the **very next two words** after the gap:\n1. **Noun phrase / pronoun** -> **malgré**, **en dépit de**.\n2. **Subject + Subjunctive verb** -> **bien que**, **quoique**.\n3. **Subject + Indicative verb** -> **même si**, **alors que**, **tandis que**.',
          'Avant de choisir un connecteur, vérifiez **les deux mots qui suivent la lacune** :\n1. **Nom / pronom** -> **malgré**, **en dépit de**.\n2. **Sujet + verbe au subjonctif** -> **bien que**, **quoique**.\n3. **Sujet + verbe à l’indicatif** -> **même si**, **alors que**, **tandis que**.',
        ),
        {
          table: {
            head: [b('Connector', 'Connecteur'), b('Required follower', 'Suite obligatoire'), b('B2 Example', 'Exemple B2')],
            rows: [
              ['malgré / en dépit de', b('noun phrase (no verb)', 'groupe nominal (sans verbe)'), 'Malgré les retards, le projet avance.'],
              ['bien que / quoique', b('clause + subjunctive', 'proposition au subjonctif'), 'Bien qu’il y ait des retards, le projet avance.'],
              ['même si', b('clause + indicative', 'proposition à l’indicatif'), 'Même s’il y a des retards, le projet avance.'],
              ['tandis que / alors que', b('clause + indicative (contrast)', 'proposition à l’indicatif (opposition)'), 'Le coût baisse, tandis que la qualité progresse.'],
            ],
          },
          ex: [
            ['En dépit de la hausse des coûts, l’école a maintenu les sorties culturelles.', 'Despite the rise in costs, the school maintained cultural field trips.'],
            ['Quoique ce rapport soit sévère, ses recommandations restent réalistes.', 'Although this report is stern, its recommendations remain realistic.'],
          ],
        },
      ),
      trap(
        b('Ban *malgré que* and *bien que + noun* from your TEF writing', 'Bannissez *malgré que* et *bien que + nom* de vos copies'),
        b(
          'In careful French expected at TEF B2, **malgré que** + subjunctive is considered incorrect (only fixed idiom *malgré qu’il en ait* survives in literary prose). Replace it with **bien que + subjunctive**, or nominalize the clause after **malgré + noun** (*Malgré **son manque d’expérience*** instead of *Malgré qu’il manque d’expérience*). Likewise, **quoique** ("although", one word) must not be confused with **quoi que** ("whatever", two words)!',
          'Dans le français soutenu attendu au TEF B2, **malgré que** + subjonctif est fautif (hors expression figée *malgré qu’il en ait*). Remplacez-le par **bien que + subjonctif** ou nominalisez après **malgré + nom** (*Malgré **son manque d’expérience***). Attention aussi à distinguer **quoique** (« bien que », en un mot) de **quoi que** (« quelle que soit la chose que », en deux mots).',
        ),
      ),
      flash(
        b('Core concession & contrast toolkit', 'Boîte à outils concession et opposition'),
        [
          ['malgré (+ nom)', b('despite + noun (never malgré de / malgré que)', 'en dépit de + groupe nominal')],
          ['en dépit de (+ nom)', b('in spite of + noun (formal)', 'malgré (registre soutenu / presse)')],
          ['bien que (+ subj.)', b('although + clause', 'conjonction de concession au subjonctif')],
          ['quoique (+ subj.)', b('even though / albeit + clause or adjective', 'bien que (un seul mot)')],
          ['même si (+ ind.)', b('even if / even though + indicative', 'concession hypothétique ou réelle à l’indicatif')],
          ['tandis que (+ ind.)', b('whereas / while (contrast)', 'marque un écart net entre deux faits')],
        ],
      ),
      doc(
        DOC_L1_EDITORIAL,
        b('How does the journalist construct the two opening sentences grammatically?', 'Comment le journaliste construit-il grammaticalement les deux premières phrases ?'),
        [
          b('En dépit d’ + noun phrase in sentence 1; Bien que + subjunctive verb (soient) in sentence 2.', 'En dépit d’ + groupe nominal dans la 1re phrase ; Bien que + subjonctif (soient) dans la 2e.'),
          b('Bien que + noun phrase in sentence 1; Malgré que + indicative in sentence 2.', 'Bien que + nom dans la 1re phrase ; Malgré que + indicatif dans la 2e.'),
          b('Même si + subjunctive in sentence 1; En dépit de + clause in sentence 2.', 'Même si + subjonctif dans la 1re phrase ; En dépit de + verbe dans la 2e.'),
          b('Tandis que + noun phrase in both opening sentences.', 'Tandis que + nom dans les deux phrases d’ouverture.'),
        ],
        {
          explain: b('"En dépit d’une mise en place progressive" uses a noun phrase, while "Bien que les bacs... soient" uses the subjunctive.', '« En dépit d’une mise en place progressive » introduit un nom, alors que « Bien que... soient » commande le subjonctif.'),
        },
      ),
      mc(
        P.word,
        ['Malgré', 'Bien que', 'Quoique', 'Même si'],
        {
          fr: '___ les critiques répétées de l’opposition, la mairie maintient le péage urbain.',
          explain: b('"les critiques répétées de l’opposition" is a noun phrase with no verb, so only the preposition "Malgré" fits.', '« les critiques répétées... » est un groupe nominal sans verbe : seule la préposition « Malgré » convient.'),
        },
      ),
      mc(
        P.word,
        ['Bien que', 'Malgré', 'En dépit de', 'Pourtant'],
        {
          fr: '___ ce projet coûte cher au départ, il réduira durablement la facture énergétique.',
          explain: b('Subject "ce projet" + verb "coûte" requires a conjunction; "Bien que" fits the concession cleanly.', 'La proposition complète « ce projet coûte cher » exige la conjonction « Bien que ».'),
        },
      ),
      sort(
        b('Sort each connector by what must follow it.', 'Classez chaque connecteur selon sa construction obligatoire.'),
        [b('+ Noun phrase', '+ Groupe nominal'), b('+ Subjunctive verb', '+ Subjonctif'), b('+ Indicative verb', '+ Indicatif')],
        [
          ['malgré', 0],
          ['en dépit de', 0],
          ['bien que', 1],
          ['quoique', 1],
          ['même si', 2],
          ['tandis que', 2],
        ],
      ),
      gap(
        P.completeText,
        '___ obstacles techniques, le chantier avance. ___ cette ligne soit déjà très fréquentée, elle restera gratuite le dimanche, ___ les recettes diminuent légèrement.',
        [['En dépit des'], ['Bien que'], ['même si']],
        {
          choices: [
            ['En dépit des', 'Bien que les', 'Même si les'],
            ['Bien que', 'Malgré que', 'En dépit que'],
            ['même si', 'bien que', 'malgré'],
          ],
          explain: b('1. Noun phrase "obstacles techniques" -> En dépit des. 2. Subjunctive "soit" -> Bien que. 3. Indicative "diminuent" -> même si.', '1. Groupe nominal -> En dépit des. 2. Subjonctif « soit » -> Bien que. 3. Indicatif « diminuent » -> même si.'),
        },
      ),
      ord(
        P.order,
        'En dépit des difficultés financières, le festival aura lieu cet été.',
        {
          tr: b('Despite the financial difficulties, the festival will take place this summer.', 'En dépit des difficultés financières, le festival aura lieu cet été.'),
          extra: ['malgré', 'quoique'],
          explain: b('Formal preposition "En dépit des" + noun phrase + main clause.', 'Préposition soutenue « En dépit des » + groupe nominal + proposition principale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['malgré + nom', b('despite + noun phrase', 'préposition suivie d’un groupe nominal')],
          ['bien que + subjonctif', b('although + subjunctive clause', 'conjonction suivie du subjonctif')],
          ['même si + indicatif', b('even if / even though + indicative', 'conjonction suivie de l’indicatif')],
          ['tandis que + indicatif', b('whereas / while (contrast)', 'oppose deux faits réels à l’indicatif')],
        ],
      ),
    ],
    [
      b('Check what follows the gap first: noun phrase -> malgré / en dépit de; clause -> bien que (+ subj.) / même si (+ ind.).', 'Observez toujours la suite du connecteur : nom -> malgré / en dépit de ; verbe -> bien que (+ subj.) ou même si (+ ind.).'),
      b('Never write "malgré que" or "bien que + noun" in formal TEF prose.', 'Proscrivez « malgré que » et « bien que + nom » à l’écrit soigné.'),
      b('Remember that "même si" NEVER takes the subjunctive in modern standard French.', 'Rappelez-vous que « même si » ne prend jamais le subjonctif.'),
    ],
    [
      ['en dépit de', b('in spite of', 'malgré (registre soutenu)')],
      ['quoique', b('although (one word)', 'bien que (+ subjonctif)')],
      ['un péage urbain', b('urban congestion toll', 'tarif d’entrée automobile en ville')],
      ['les recettes', b('revenue / takings', 'sommes d’argent encaissées')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-12-l2-nuance-pivots-certes-or-neanmoins', 'tef26-gr-12-l2-pivots-certes-or-neanmoins'],
    b('Editorial pivots: certes, or, en revanche, avoir beau', 'Pivots éditoriaux : certes, or, en revanche, avoir beau'),
    b('Deploy high-impact B2 contrast adverbs and idioms that make press arguments and refutations flow effortlessly.', 'Maîtriser les adverbes et tournures de contraste B2 qui structurent articles de presse et réfutations.'),
    [
      b('Use "or" accurately to introduce a decisive counter-fact in an argument', 'Employer « or » pour introduire un fait décisif qui renverse une prémisse'),
      b('Separate "en revanche" (balanced compensation) from "au contraire" (total opposite)', 'Distinguer « en revanche » (compensation) de « au contraire » (opposé strict)'),
      b('Build concessive clauses cleanly with "certes... toutefois" and "avoir beau + infinitive"', 'Construire des concessions élégantes avec « certes... toutefois » et « avoir beau + infinitif »'),
    ],
    12,
    [
      card(
        b('Four high-value B2 contrast tools', 'Quatre outils B2 pour nuancer avec élégance'),
        b(
          'Once you go beyond *mais* and *pourtant*, four structures immediately raise your Section B and CE precision:\n1. **Certes… toutefois / néanmoins**: validates a partial truth before rebalancing.\n2. **Or** ("now / yet, in reality"): links a common assumption to a **contrary fact** that weakens it.\n3. **En revanche** ("on the other hand / by contrast") vs **Au contraire** ("on the contrary" - flat opposite).\n4. **Avoir beau + infinitive** ("no matter how much X does...": *Les élus ont beau multiplier les annonces, le doute persiste*).',
          'Pour dépasser *mais* et *pourtant*, quatre structures élèvent immédiatement votre niveau en section B et en lecture :\n1. **Certes… toutefois / néanmoins** : reconnaît un point juste avant de nuancer.\n2. **Or** : relie une idée courante à un **fait réel contraire** qui la contredit.\n3. **En revanche** (contrepartie équilibrée) contre **Au contraire** (opposé radical).\n4. **Avoir beau + infinitif** (« malgré tous les efforts pour... » : *Les élus ont beau multiplier les annonces, le doute persiste*).',
        ),
        {
          table: {
            head: [b('Pivot', 'Pivot'), b('Argumentative role', 'Rôle argumentatif'), b('Example', 'Exemple')],
            rows: [
              ['certes… néanmoins', b('concede then balance', 'concéder puis rééquilibrer'), 'Certes, le coût est élevé ; néanmoins, il est rentable.'],
              ['or', b('crucial counter-fact', 'fait réel décisif en sens inverse'), 'On croit le papier fini. Or, ses ventes résistent.'],
              ['en revanche', b('offsetting contrast', 'contrepartie sur un autre point'), 'L’hôtel coûte cher ; en revanche, le quartier est central.'],
              ['au contraire', b('direct contradiction', 'négation directe de l’idée précédente'), 'Loin de reculer, ce secteur est au contraire en plein essor.'],
              ['avoir beau + inf.', b('futile effort', 'effort réel mais sans effet'), 'Il a beau insister, l’assemblée refuse le texte.'],
            ],
          },
          ex: [
            ['Beaucoup pensent que le train de nuit coûte trop cher. Or, la demande dépasse déjà l’offre.', 'Many believe night trains cost too much. Yet demand already outstrips supply.'],
            ['La commune a beau multiplier les affiches, les dépôts sauvages continuent.', 'No matter how many posters the municipality puts up, illegal dumping continues.'],
          ],
        },
      ),
      tip(
        b('Never confuse French "or" with English "or" (ou)!', 'Ne confondez jamais « or » avec « ou » !'),
        b(
          'In English, *or* expresses an alternative (`ou` in French). In French, **or** is a formal **contrastive/logical pivot** placed at the start of a clause or sentence: *« Les experts promettaient une baisse rapide. **Or**, les tarifs ont encore augmenté. »* Think of it as **"However, in fact..."** or **"Now, as it turns out..."**.',
          'En anglais, *or* marque le choix (« ou » en français). En français, **or** est un **connecteur d’opposition logique** qui annonce un fait réel venant contredire ou nuancer l’affirmation précédente : *« On promettait une baisse. **Or**, les prix ont grimpé. »*',
        ),
      ),
      flash(
        b('Editorial nuance vocabulary', 'Lexique de la nuance éditoriale'),
        [
          ['or', b('however / yet (introducing a counter-fact)', 'introduit un fait réel qui contredit l’argument précédent')],
          ['en revanche', b('on the other hand (offsetting point)', 'contrepartie positive ou neutre')],
          ['au contraire', b('on the contrary (direct opposite)', 'contredit directement l’idée qui précède')],
          ['néanmoins / toutefois', b('nevertheless / however', 'nuance soutenue après une concession')],
          ['avoir beau + infinitif', b('to do something in vain / despite trying hard', 'agir sans obtenir l’effet attendu')],
        ],
      ),
      mc(
        P.word,
        ['or', 'ou', 'donc', 'puisque'],
        {
          fr: 'On affirme souvent que le livre imprimé disparaît ; ___, les ventes de romans papier restent stables cette année.',
          explain: b('"Or" introduces the real counter-fact ("les ventes restent stables") contradicting the common claim.', '« Or » introduit le fait réel contraire (« les ventes restent stables ») qui dément l’idée reçue.'),
        },
      ),
      mc(
        P.word,
        ['en revanche', 'au contraire', 'malgré', 'or'],
        {
          fr: 'Ce nouvel atelier réduit légèrement l’espace de stockage ; ___, il double la capacité d’accueil du public.',
          explain: b('"En revanche" balances a minor drawback with a concrete compensating advantage.', '« En revanche » compense un léger inconvénient par un avantage net sur un autre plan.'),
        },
      ),
      mc(
        P.word,
        ['beau', 'bon', 'bien', 'malgré'],
        {
          fr: 'Les associations ont ___ réclamer un moratoire depuis janvier, le chantier a commencé ce matin.',
          explain: b('The fixed concessive idiom is "avoir beau + infinitive" ("beau" stays invariable).', 'La locution concessive figée est « avoir beau + infinitif » (« beau » reste invariable).'),
        },
      ),
      sort(
        b('Sort each sentence by its exact contrastive function.', 'Classez chaque phrase selon sa fonction d’opposition exacte.'),
        [b('Counter-fact / concession (or / néanmoins / beau)', 'Contre-fait / concession'), b('Offsetting balance (en revanche)', 'Contrepartie (en revanche)'), b('Direct opposite (au contraire)', 'Opposé strict (au contraire)')],
        [
          ['Tout le monde attendait un repli ; or, le marché a rebondi.', 0],
          ['Le délai est court ; néanmoins, l’équipe tiendra son engagement.', 0],
          ['Le trajet dure plus longtemps ; en revanche, le billet coûte moitié moins.', 1],
          ['Le loyer augmente un peu ; en revanche, le chauffage est inclus.', 1],
          ['Loin de nuire au commerce, la rue piétonne a au contraire boosté les ventes.', 2],
          ['Ce choix n’est pas un recul : c’est au contraire une avancée majeure.', 2],
        ],
      ),
      gap(
        P.completeText,
        '___, la réforme simplifie certaines démarches en ligne. ___, près d’un foyer rural sur cinq manque encore d’une connexion stable. Il convient ___ de conserver des guichets physiques.',
        [['Certes'], ['Or'], ['néanmoins']],
        {
          choices: [
            ['Certes', 'Malgré', 'Or'],
            ['Or', 'Ou', 'Ainsi'],
            ['néanmoins', 'puisque', 'en outre'],
          ],
          explain: b('1. Certes concedes the benefit. 2. Or introduces the factual obstacle. 3. néanmoins concludes with balanced caution.', '1. Certes concède l’avantage. 2. Or pose le fait réel contraire. 3. néanmoins conclut avec nuance.'),
        },
      ),
      ord(
        P.order,
        'La ville a beau multiplier les campagnes, les incivilités persistent.',
        {
          tr: b('No matter how many campaigns the city runs, antisocial behaviour persists.', 'La ville a beau multiplier les campagnes, les incivilités persistent.'),
          extra: ['malgré', 'certes'],
          explain: b('Idiomatic concession "avoir beau + infinitive" before the main result.', 'Concession idiomatique « avoir beau + infinitif » suivie du constat principal.'),
        },
      ),
      hear(
        'Certes, l’aménagement de voies réservées réduit la largeur disponible pour les voitures individuelles ; toutefois, les bus gagnent quinze minutes par trajet et, en revanche, la ponctualité progresse nettement.',
        b('How does the speaker judge the dedicated bus lanes?', 'Quel bilan la personne dresse-t-elle des voies réservées aux bus ?'),
        [
          b('Despite narrowing car lanes, the reform cuts bus times and improves punctuality.', 'Malgré un espace réduit pour les voitures, la réforme accélère les bus et améliore la ponctualité.'),
          b('Car drivers save fifteen minutes per trip thanks to the new lanes.', 'Les automobilistes gagnent quinze minutes par trajet grâce aux nouvelles voies.'),
          b('Bus punctuality dropped sharply after the lanes opened.', 'La ponctualité des bus a fortement baissé depuis la réforme.'),
          b('The speaker calls for cancelling the dedicated bus lanes immediately.', 'L’intervenant demande la suppression immédiate des voies de bus.'),
        ],
        {
          voice: 'm',
          explain: b('"Certes" concedes the narrower car space, while "toutefois" and "en revanche" stress faster buses and better punctuality.', '« Certes » concède la réduction pour les voitures, puis « toutefois » et « en revanche » soulignent le gain pour les bus.'),
        },
      ),
      pairs(
        P.match,
        [
          ['certes… toutefois', b('admittedly… however', 'valide un point puis le nuance')],
          ['or', b('yet / now, in reality', 'introduit un fait réel qui dément une prémisse')],
          ['en revanche', b('on the other hand (offsetting point)', 'présente un avantage compensatoire')],
          ['avoir beau + infinitif', b('despite trying hard / in vain', 'effort réel n’empêchant pas le résultat')],
        ],
      ),
    ],
    [
      b('Use "or" (not "ou") to pivot from a premise or expectation to a contradicting real fact.', 'Employez « or » (jamais « ou ») pour opposer un fait réel à une idée attendue.'),
      b('Pair "certes" with "toutefois / néanmoins / cependant" rather than letting a concession stand alone.', 'Associez toujours « certes » à un pivot (« toutefois », « néanmoins », « cependant »).'),
      b('Distinguish "en revanche" (compensating side point) from "au contraire" (direct reversal).', 'Distinguez « en revanche » (contrepartie) de « au contraire » (opposé strict).'),
    ],
    [
      ['un moratoire', b('moratorium / temporary freeze', 'suspension temporaire d’une décision')],
      ['les dépôts sauvages', b('illegal dumping', 'déchets abandonnés hors des bacs')],
      ['un guichet physique', b('in-person service counter', 'bureau d’accueil sur place')],
      ['persister', b('to persist / continue', 'durer malgré les mesures')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-12-l3-concession-reading-and-persuasion', 'tef26-gr-12-l3-lecture-et-persuasion'],
    b('Timed CE press & live EO Section B persuasion', 'Lecture CE chronométrée et persuasion orale section B'),
    b('Decode dense press extracts packed with concessive pivots under exam timers and defuse friend objections in EO Section B.', 'Décoder des extraits de presse denses sous contrainte de temps et convaincre en section B orale.'),
    [
      b('Track subtle author alignment across multi-pivot B2 editorials', 'Suivre la position réelle de l’auteur à travers plusieurs pivots B2'),
      b('Apply "en dépit des" and "quoiqu’" cleanly under timed Lexique & Structure pacing', 'Maîtriser « en dépit des » et « quoiqu’ » sous contrainte de temps'),
      b('Respond calmly to tough Section B spoken objections using B2 concession frames', 'Répondre avec calme aux objections orales grâce aux pivots concessifs'),
    ],
    13,
    [
      doc(
        DOC_L3_PRESS,
        b('According to this article, where does the four-day workweek face its biggest hurdle?', 'Selon cet article, où la semaine de quatre jours rencontre-t-elle le plus d’obstacles ?'),
        [
          b('In public-facing services, healthcare, and continuous-shift manufacturing.', 'Dans les services d’accueil, la santé et l’industrie en continu.'),
          b('In administrative roles, which refuse any schedule adaptation.', 'Dans les postes administratifs, qui refusent toute adaptation.'),
          b('Among employees, who reject keeping the same salary over four days.', 'Chez les salariés, qui refusent le maintien du salaire.'),
          b('Because absenteeism climbed sharply in pilot companies.', 'Parce que l’absentéisme a fortement augmenté dans les entreprises pilotes.'),
        ],
        {
          timer: 45,
          explain: b('"Or, dans les services d’accueil ou la santé... s’avère complexe" and "tandis que l’industrie peine à réorganiser les équipes en continu" identify the exact hurdles.', '« Or, dans les services d’accueil ou la santé... » et « tandis que l’industrie peine... » ciblent les secteurs difficiles.'),
        },
      ),
      hear(
        'Malgré les inquiétudes exprimées par plusieurs commerçants, la piétonnisation du quartier historique n’a pas fait baisser le chiffre d’affaires ; au contraire, la fréquentation familiale a progressé de douze pour cent.',
        b('What happened after the historic district was pedestrianized?', 'Que s’est-il passé après la piétonnisation du quartier historique ?'),
        [
          b('Revenue held up and family foot traffic actually rose by twelve percent.', 'Le chiffre d’affaires a tenu et la fréquentation familiale a progressé de douze pour cent.'),
          b('Shopkeepers’ fears proved justified as turnover fell twelve percent.', 'Les craintes des commerçants se sont confirmées avec une baisse de douze pour cent.'),
          b('Family visits dropped while car access remained open.', 'Les visites familiales ont chuté malgré le maintien des voitures.'),
          b('Merchants banned families from entering the historic streets.', 'Les commerçants ont interdit l’accès aux familles.'),
        ],
        {
          timer: 35,
          voice: 'f',
          explain: b('"Malgré les inquiétudes... n’a pas fait baisser... ; au contraire, la fréquentation a progressé" confirms a positive reversal.', '« Malgré les inquiétudes... n’a pas fait baisser... ; au contraire, la fréquentation a progressé » marque l’effet positif inverse.'),
        },
      ),
      mc(
        P.word,
        ['En dépit des', 'Bien que les', 'Alors que les', 'Même si les'],
        {
          fr: '___ prévisions optimistes publiées en mars, la productivité n’a guère progressé au second semestre.',
          explain: b('"prévisions optimistes publiées en mars" has no conjugated verb (only a past participle), so the noun preposition "En dépit des" is required.', '« prévisions optimistes publiées en mars » est un groupe nominal sans verbe conjugué : il faut « En dépit des ».'),
        },
      ),
      mc(
        P.word,
        ['Quoiqu’', 'Malgré qu’', 'En dépit qu’', 'Même s’'],
        {
          fr: '___ elle soit très séduisante sur le papier, cette prime soulève un vrai problème d’équité territoriale.',
          explain: b('Subjunctive "soit" after a concessive clause requires "Quoiqu’" (never *Malgré qu’*, nor *Même s’* which takes indicative).', 'Le subjonctif « soit » appelle « Quoiqu’ » (jamais *Malgré qu’*, ni *Même s’* qui exige l’indicatif).'),
        },
      ),
      conj(
        'vouloir',
        SUBJ_PRES,
        [['que je', 'veuille'], ['que tu', 'veuilles'], ['qu’il / elle', 'veuille'], ['que nous', 'voulions'], ['que vous', 'vouliez'], ['qu’ils / elles', 'veuillent']],
        { given: [0], explain: b('Two stems: veuill- (je, tu, il, ils) and voul- (nous, vous).', 'Deux radicaux : veuill- (je, tu, il, ils) et voul- (nous, vous).') },
      ),
      dlg(
        b('EO Section B: Persuading a friend to try a screen-free weekend', 'EO section B : convaincre un ami de passer un week-end sans écran'),
        b('Karim thinks a 48-hour digital detox retreat in Charlevoix sounds boring and impractical. Persuade him calmly.', 'Karim trouve l’idée d’un week-end sans écran ennuyeuse et peu pratique. Convainquez-le avec mesure.'),
        [['Lucie', 'f'], ['Karim', 'm']],
        [
          [1, 'Quarante-huit heures sans téléphone ? C’est impossible avec le boulot, et puis on va s’ennuyer ferme !', 'Forty-eight hours without a phone? Impossible with work, and we will be bored stiff!'],
          [0, {
            options: [
              'Certes, couper son téléphone demande de prévenir nos proches la veille ; toutefois, c’est justement le seul moyen de décrocher vraiment.',
              'Tu es totalement accro à ton écran et tu devrais te forcer sans discuter.',
              'Bien sûr, c’est très ennuyeux mais j’ai déjà réservé le chalet.',
            ],
            explain: b('Uses "Certes... toutefois" to validate the logistics while framing the benefit calmly.', 'Emploie « Certes... toutefois » pour reconnaître la contrainte pratique avant de valoriser le bénéfice.'),
          }],
          [1, 'Peut-être, mais quand il pleut en forêt, sans série ni réseau, on fait quoi ?', 'Maybe, but if it rains in the woods with no shows or signal, what do we do?'],
          [0, {
            options: [
              'Bien que le temps soit imprévisible, le chalet a des jeux, des livres et un poêle à bois ; en revanche, on évite enfin les notifications incessantes.',
              'Il ne pleut jamais en automne et les livres sont mieux que tout.',
              'Malgré qu’il pleuve, nous resterons dehors toute la journée.',
            ],
            explain: b('Combines "Bien que + subjunctive" and "en revanche" cleanly, avoiding the *malgré qu’* error.', 'Associe « Bien que + subjonctif » et « en revanche » avec justesse, en évitant la faute *malgré qu’*.'),
          }],
          [1, 'Vu sous cet angle, deux jours sans alertes professionnelles feraient du bien après ce mois intense.', 'Seen that way, two days without work alerts would feel good after this intense month.'],
        ],
      ),
      gap(
        P.completeText,
        'Les grandes villes attirent toujours de jeunes diplômés, ___ les villes moyennes misent sur le cadre de vie. ___, le manque de trains rapides freine encore leur essor ; les élus locaux ont ___ multiplier les vœux, l’État tarde à trancher.',
        [['tandis que'], ['Or'], ['beau']],
        {
          choices: [
            ['tandis que', 'malgré', 'en revanche'],
            ['Or', 'Ou', 'Bien que'],
            ['beau', 'bon', 'bien'],
          ],
          explain: b('1. Balanced two-clause contrast -> tandis que. 2. Real factual hurdle -> Or. 3. "ont beau + infinitive" -> beau.', '1. Comparaison de deux réalités -> tandis que. 2. Frein réel -> Or. 3. « ont beau + infinitif » -> beau.'),
        },
      ),
      dict('Certes, cette transition demande un effort collectif ; néanmoins, ses retombées dépassent largement les contraintes.'),
      say(
        'On pourrait croire que cette solution coûte cher ; or, à long terme, elle allège les dépenses publiques.',
        'One might think this solution is expensive; yet, in the long run, it reduces public spending.',
      ),
      ord(
        P.order,
        'Certes, le délai est court, mais l’équipe reste motivée.',
        {
          tr: b('Admittedly, the deadline is short, yet the team remains motivated.', 'Certes, le délai est court, mais l’équipe reste motivée.'),
          extra: ['malgré', 'pourtant'],
          explain: b('Classic two-part concession structure: Certes + clause 1, mais + clause 2.', 'Structure concessive classique : Certes + fait concédé, mais + fait maintenu.'),
        },
      ),
      pairs(
        P.match,
        [
          ['mais (courant)', 'toutefois / néanmoins (soutenu)'],
          ['pourtant (courant)', 'il n’en demeure pas moins que (soutenu)'],
          ['malgré tout', 'en dépit de ces réserves'],
          ['même si (courant)', 'quand bien même (+ conditionnel)'],
        ],
        true,
      ),
    ],
    [
      b('In timed CE editorials, track "certes", "or", "en revanche", and "tandis que" to isolate the author’s final judgment.', 'En lecture chronométrée, repérez « certes », « or », « en revanche » et « tandis que » pour suivre l’avis final de l’auteur.'),
      b('Use "Quoiqu’" + subjunctive as an elegant alternative to "Bien qu’" in essays.', 'Variez « Bien qu’ » avec « Quoiqu’ » + subjonctif dans vos productions écrites.'),
      b('In EO Section B, never dismiss your friend’s objection harshly: validate it with "Certes" before pivoting.', 'À l’oral section B, ne balayez jamais l’objection sèchement : accueillez-la avec « Certes » avant de pivoter.'),
    ],
    [
      ['le patronat', b('employers / business leadership', 'ensemble des chefs d’entreprise')],
      ['l’équité territoriale', b('regional fairness', 'justice entre territoires urbains et ruraux')],
      ['des retombées', b('spinoffs / benefits / impacts', 'effets positifs ou résultats concrets')],
      ['guère', b('hardly / scarcely', 'très peu (registre soutenu)')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-12-l4-section-b-rebuttal-workshop', 'tef26-gr-12-l4-atelier-refutation-section-b'],
    b('Section B rebuttal & self-editing workshop', 'Atelier réfutation section B et correction fine'),
    b('Eliminate double-connector errors, master quand bien même + conditional, and write a full 205-255 word TEF Section B reader letter.', 'Supprimer les doubles connecteurs fautifs, manier quand bien même + conditionnel et rédiger une lettre complète de 205 à 255 mots.'),
    [
      b('Use hypothetical "quand bien même + conditionnel" and "toujours est-il que" naturally', 'Employer « quand bien même + conditionnel » et « toujours est-il que » avec naturel'),
      b('Fix redundant double-connector errors (bien que... mais / même si... pourtant)', 'Corriger les doubles connecteurs fautifs (bien que... mais / même si... pourtant)'),
      b('Produce a complete 205-255 word Section B reader letter combining three concession styles', 'Produire une lettre de section B complète de 205 à 255 mots mêlant trois procédés concessifs'),
    ],
    13,
    [
      tip(
        b('Hypothetical concession & bottom-line closure', 'Concession hypothétique et conclusion réaliste'),
        b(
          'Two advanced B2 tools elevate your refutation paragraph immediately:\n1. **Quand bien même + conditionnel** ("even if / even though [hypothetically]"): *Quand bien même ce projet **coûterait** plus cher, il protégerait la santé des enfants.*\n2. **Toujours est-il que + indicatif** ("the fact remains that"): cuts cleanly through debate to land your strongest takeaway.',
          'Deux tournures B2 de haut niveau donnent de l’ampleur à votre réfutation :\n1. **Quand bien même + conditionnel** (« même dans l’hypothèse où ») : *Quand bien même ce projet **coûterait** plus cher, il protégerait la santé des enfants.*\n2. **Toujours est-il que + indicatif** (« quoi qu’il en soit, le fait demeure que ») : recentre net le débat sur votre point clé.',
        ),
      ),
      trap(
        b('Never stack "Bien que... mais" or "Même si... pourtant"!', 'Ne cumulez jamais « Bien que... mais » ni « Même si... pourtant » !'),
        b(
          'A very common B1-to-B2 interference error is repeating a contrast marker in both halves of one sentence: *Bien qu’il soit tard, **mais** je reste* is **ungrammatical**! Pick **either** a subordinating conjunction at the start (*Bien qu’il soit tard, je reste*) **or** a coordinating pivot in the middle (*Certes il est tard, mais je reste* / *Il est tard ; pourtant, je reste*).',
          'Une erreur fréquente consiste à doubler l’opposition dans une seule phrase : *Bien qu’il soit tard, **mais** je reste* est **incorrect** ! Choisissez **soit** la subordonnée seule (*Bien qu’il soit tard, je reste*), **soit** le pivot central (*Certes il est tard, mais je reste* / *Il est tard ; pourtant, je reste*).',
        ),
      ),
      mc(
        P.best,
        [
          'Bien que les tarifs augmentent légèrement, la fréquentation du réseau reste en hausse.',
          'Bien que les tarifs augmentent légèrement, mais la fréquentation du réseau reste en hausse.',
          'Malgré que les tarifs augmentent légèrement, la fréquentation du réseau reste en hausse.',
          'Même si les tarifs augmentent légèrement, cependant la fréquentation du réseau reste en hausse.',
        ],
        {
          fr: 'Quelle phrase est la seule grammaticalement irréprochable en français B2 ?',
          explain: b('Only option 1 avoids double connectors (bien que... mais / même si... cependant) and avoids *malgré que*.', 'Seule la 1re option évite le double connecteur fautif et la forme rejetée *malgré que*.'),
        },
      ),
      mc(
        P.word,
        ['Quand bien même', 'Bien que', 'Malgré que', 'Tandis que'],
        {
          fr: '___ vous auriez raison sur le principe théorique, l’application pratique reste impossible sans personnel formé.',
          explain: b('Conditional "auriez" pairs uniquely here with hypothetical concessive "Quand bien même".', 'Le conditionnel « auriez » appelle ici la locution concessive hypothétique « Quand bien même ».'),
        },
      ),
      sort(
        b('Sort each draft sentence into Clean B2 Syntax or Double-Connector / Mood Error.', 'Classez : syntaxe B2 irréprochable ou faute de double connecteur / mode.'),
        [b('Clean B2 syntax', 'Syntaxe B2 correcte'), b('Double connector or error', 'Double connecteur ou erreur')],
        [
          ['Quoique cette règle soit stricte, elle protège les plus fragiles.', 0],
          ['Certes, la mesure dérange ; toutefois, ses effets sont mesurables.', 0],
          ['Quand bien même les prix doubleraient, ce service resterait vital.', 0],
          ['Bien que la loi soit votée, mais son application tarde.', 1],
          ['Même si le projet coûte cher, cependant il crée des emplois.', 1],
          ['Malgré que nous soyons nombreux, la salle paraît vide.', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ le budget soit contraint cette année, l’investissement demeure nécessaire. Les experts ont beau discuter des modalités, ___ l’urgence climatique n’attend pas ; ___, certaines dépenses peuvent être étalées sur trois ans.',
        [['Quoique'], ['toujours est-il que'], ['en revanche']],
        {
          choices: [
            ['Quoique', 'Malgré', 'Même si'],
            ['toujours est-il que', 'bien que', 'or'],
            ['en revanche', 'au contraire', 'malgré'],
          ],
          explain: b('1. Subjunctive "soit" -> Quoique. 2. Bottom-line fact -> toujours est-il que. 3. Balancing flexibility -> en revanche.', '1. Subjonctif « soit » -> Quoique. 2. Constat central -> toujours est-il que. 3. Contrepartie souple -> en revanche.'),
        },
      ),
      ord(
        P.order,
        'Bien que ce bilan paraisse fragile, il ouvre la voie à un accord.',
        {
          tr: b('Although this assessment appears fragile, it paves the way to an agreement.', 'Bien que ce bilan paraisse fragile, il ouvre la voie à un accord.'),
          extra: ['mais', 'malgré'],
          explain: b('No "mais" after a "Bien que" clause; comma separates the two clauses cleanly.', 'Pas de « mais » après « Bien que » : une simple virgule relie les deux propositions.'),
        },
      ),
      dict('Quand bien même les avis divergeraient encore, il n’en reste pas moins que la décision urge.'),
      write(
        b('Write a full TEF Section B reader letter (205-255 words)', 'Rédigez une lettre complète de section B (205-255 mots)'),
        b(
          'Newspaper prompt: « Pour lutter contre le surpoids et les maladies chroniques, toute publicité pour les produits très sucrés ou ultra-transformés devrait être interdite dans l’espace public et les médias. » Write a formal reader letter (205-255 words) with 3 arguments, 1 fair concession + rebuttal, and at least 3 distinct concession/contrast structures (e.g. malgré, bien que, certes... toutefois, or).',
          'Sujet de presse : « Pour lutter contre les maladies chroniques, toute publicité pour les produits très sucrés ou ultra-transformés devrait être interdite. » Rédigez une lettre formelle au journal (205-255 mots, 3 arguments, 1 concession-réfutation, au moins 3 structures variées : malgré, bien que, certes... toutefois, or).',
        ),
        205,
        255,
        [
          b('Formal reader-letter framing (salutation + closing)', 'Appel formel et formule de politesse finale'),
          b('Three clear arguments + realistic everyday examples', 'Trois arguments distincts appuyés d’exemples concrets'),
          b('At least 3 error-free concession/contrast tools (zero double-connector slips)', 'Au moins 3 outils de concession/opposition corrects sans double connecteur'),
        ],
        'Madame, Monsieur,\n\nVotre récent article sur l’interdiction de la publicité pour les produits ultra-transformés aborde un enjeu majeur de santé publique. Bien que la liberté commerciale mérite d’être respectée, une restriction ciblée de ces annonces me paraît aujourd’hui indispensable.\n\nTout d’abord, ces campagnes visent massivement les enfants et les adolescents aux heures de grande écoute ou près des écoles. Malgré les mentions recommandant de manger équilibré, le marketing coloré influence durablement leurs préférences alimentaires.\n\nPar ailleurs, les coûts de prise en charge des maladies liées au sucre pèsent sur l’ensemble de la collectivité. En restreignant la promotion de ces aliments, la puissance publique soutiendrait la prévention au lieu de financer seulement les soins.\n\nEnfin, limiter la publicité inciterait les industriels à revoir leurs recettes vers moins d’additifs, comme on l’a observé dans plusieurs pays après la mise en place d’étiquettes nutritionnelles claires.\n\nCertes, certains acteurs agroalimentaires craignent une baisse brutale de leurs ventes et invoquent le choix individuel des consommateurs. Or, interdire la réclame ne supprime nullement les produits des rayons ; en revanche, cela rend aux familles une liberté de choix moins orientée par la pression publicitaire.\n\nPour toutes ces raisons, il est temps de privilégier la santé collective sur l’affichage commercial agressif.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nMarc-Antoine Gagnon',
        {
          phrases: [
            'Bien que + subjonctif',
            'Malgré + groupe nominal',
            'Certes... Or... en revanche',
            'toujours est-il que',
          ],
          modelNote: b('Notice the crisp alternation: Bien que + subjunctive (intro), Malgré + NP (argument 1), and Certes + Or + en revanche (rebuttal) without a single redundant "mais".', 'Remarquez l’alternance fluide : Bien que + subjonctif, Malgré + nom, puis Certes + Or + en revanche dans la réfutation, sans aucun « mais » redondant.'),
        },
      ),
      say(
        'Malgré les critiques initiales, il n’en demeure pas moins que la prévention protège la santé publique.',
        'Despite initial criticism, the fact remains that prevention protects public health.',
      ),
    ],
    [
      b('Never write "Bien que... mais" or "Même si... pourtant" inside the same sentence.', 'N’écrivez jamais « Bien que... mais » ni « Même si... pourtant » dans une même phrase.'),
      b('Use "Quand bien même + conditionnel" to test and refute extreme hypothetical objections.', 'Utilisez « Quand bien même + conditionnel » pour écarter une hypothèse extrême.'),
      b('Rotate noun prepositions (malgré, en dépit de), subjunctive clauses (bien que, quoique), and pivots (or, en revanche) across Section B letters.', 'Alternez prépositions (malgré), subordonnées (bien que) et pivots (or, en revanche) dans vos lettres.'),
    ],
    [
      ['une réclame (ici : publicité)', b('commercial advertisement', 'message publicitaire')],
      ['les heures de grande écoute', b('prime time', 'tranche horaire de forte audience')],
      ['un étiquetage nutritionnel', b('nutrition labelling', 'mentions informatives sur les emballages')],
      ['diverger', b('to differ / diverge', 'prendre des directions opposées')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-12-l5-graded-tef-assignment', 'tef26-gr-12-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Concession & Contrast', 'Devoir noté type TEF : concession et opposition'),
    b('Pass a full timed TEF simulation covering CE inference, CO single-play clips, Lexique & Structure traps, and Section B rebuttal.', 'Réussir une simulation TEF chronométrée mêlant lecture CE, écoute unique CO, Lexique et Structure et réfutation section B.'),
    [
      b('Identify nuanced concessions under 45-second CE and 35-second CO timers', 'Repérer les concessions nuancées sous contrainte de 45 s en CE et 35 s en CO'),
      b('Solve 30-second Lexique & Structure preposition, conjunction, and pivot gaps accurately', 'Résoudre en 30 s les lacunes sur prépositions, conjonctions et pivots logiques'),
      b('Write a condensed 95-135 word rebuttal integrating certes, or, malgré, and bien que', 'Rédiger une réfutation de 95 à 135 mots combinant certes, or, malgré et bien que'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Pacing & Zero-Penalty Strategy', 'Devoir noté type TEF : rythme et stratégie sans pénalité'),
        b(
          'Simulate real 2026 exam rhythm: **45 s** for CE press extract, **35 s** for single-play CO clip, **30 s** per Lexique & Structure gap, plus your final **95-135 word** rebuttal paragraph. Check **what follows each blank** (noun vs verb, indicative vs subjunctive) and remember TEF 2026 applies **zero negative marking**.',
          'Adoptez le rythme réel de l’examen 2026 : **45 s** en CE, **35 s** en écoute unique CO, **30 s** par question de Lexique et Structure, puis un paragraphe final de **95 à 135 mots**. Vérifiez toujours **ce qui suit la lacune** (nom ou verbe, mode) : aucune pénalité n’est appliquée en cas d’erreur.',
        ),
      ),
      doc(
        DOC_L5_PRESS,
        b('What do measurements near existing offshore wind sites show, contrary to initial fears?', 'Contrairement aux craintes de départ, que révèlent les relevés près des sites éoliens existants ?'),
        [
          b('Summer tourist stays remained stable.', 'Les séjours touristiques estivaux sont restés stables.'),
          b('Tourist visits dropped sharply every summer.', 'La fréquentation touristique a chuté chaque été.'),
          b('Fishermen asked to build two additional wind farms.', 'Les pêcheurs ont demandé l’ajout de deux parcs supplémentaires.'),
          b('Environmental procedures delayed construction until 2035.', 'Les procédures ont repoussé les travaux à 2035.'),
        ],
        {
          timer: 45,
          explain: b('"Beaucoup redoutaient une chute... ; or, les relevés... révèlent une stabilité des séjours estivaux" introduces the reassuring counter-fact via "or".', '« Beaucoup redoutaient... ; or, les relevés... révèlent une stabilité » introduit le constat rassurant par « or ».'),
        },
      ),
      hear(
        'En dépit d’un budget réduit cette année, la médiathèque a élargi ses horaires du soir ; or, peu d’usagers connaissent encore cette ouverture tardive, si bien que l’association de quartier lance une campagne d’affichage.',
        b('Why is the neighbourhood association launching a poster campaign?', 'Pourquoi l’association de quartier lance-t-elle une campagne d’affichage ?'),
        [
          b('Because few residents know about the library’s extended evening hours.', 'Parce que peu d’usagers connaissent encore l’ouverture tardive de la médiathèque.'),
          b('Because the library cut its evening hours due to budget cuts.', 'Parce que la médiathèque a réduit ses horaires du soir faute de budget.'),
          b('To protest against the library’s expansion.', 'Pour protester contre l’élargissement des horaires.'),
          b('Because the library closed permanently this year.', 'Parce que la médiathèque a fermé définitivement cette année.'),
        ],
        {
          timer: 35,
          voice: 'm2',
          explain: b('"Or, peu d’usagers connaissent encore cette ouverture tardive, si bien que..." explains the exact reason for the posters.', '« Or, peu d’usagers connaissent encore cette ouverture tardive, si bien que... » explique le besoin d’affichage.'),
        },
      ),
      mc(
        P.word,
        ['Malgré', 'Bien que', 'Quoique', 'En dépit'],
        {
          fr: '___ le manque de neige inhabituel cet hiver, la station de ski a maintenu l’ensemble de ses animations culturelles.',
          timer: 30,
          explain: b('"le manque de neige..." is a noun phrase. "En dépit" lacks "de" here, so only "Malgré" is grammatically complete.', '« le manque de neige... » est un groupe nominal ; « En dépit » sans « de » est incomplet : seul « Malgré » convient.'),
        },
      ),
      mc(
        P.word,
        ['toutefois', 'en effet', 'par conséquent', 'ainsi'],
        {
          fr: 'Les chiffres nationaux semblent encourageants ; ___, ils masquent de fortes disparités entre les régions.',
          timer: 30,
          explain: b('The second clause qualifies and limits the encouraging national figures -> "toutefois".', 'La seconde proposition nuance l’optimisme initial : le pivot concessif « toutefois » s’impose.'),
        },
      ),
      mc(
        P.word,
        ['alors que', 'malgré', 'de sorte que', 'faute de'],
        {
          fr: 'Ce secteur technique recrute activement dans tout le pays, ___ les candidatures qualifiées restent insuffisantes.',
          timer: 30,
          explain: b('Two contrasting facts with conjugated verbs -> "alors que" (+ indicative).', 'Deux faits contrastés avec verbes conjugués -> « alors que » (+ indicatif).'),
        },
      ),
      conj(
        'valoir',
        SUBJ_PRES,
        [['que je', 'vaille'], ['que tu', 'vailles'], ['qu’il / elle', 'vaille'], ['que nous', 'valions'], ['que vous', 'valiez'], ['qu’ils / elles', 'vaillent']],
        { given: [0], explain: b('Two stems: vaill- (je, tu, il, ils) and val- (nous, vous). Key for "quoi qu’il en vaille" and "bien qu’il vaille".', 'Deux radicaux : vaill- (je, tu, il, ils) et val- (nous, vous). Essentiel dans « bien qu’il vaille ».') },
      ),
      gap(
        P.completeText,
        '___ ce système soit perfectible, il garantit une réelle transparence. Les opposants mettent en doute son coût ; ___, les audits indépendants confirment une baisse des frais, ___ les anciens dossiers restaient souvent bloqués.',
        [['Bien que'], ['or'], ['tandis que']],
        {
          choices: [
            ['Bien que', 'Malgré', 'En dépit de'],
            ['or', 'ou', 'ainsi'],
            ['tandis que', 'malgré que', 'certes'],
          ],
          explain: b('1. Subjunctive "soit" -> Bien que. 2. Real factual rebuttal -> or. 3. Contrast with past situation -> tandis que.', '1. Subjonctif « soit » -> Bien que. 2. Fait contraire réel -> or. 3. Opposition avec le passé -> tandis que.'),
        },
      ),
      ord(
        P.order,
        'Certes, les résultats varient, mais la tendance globale demeure positive.',
        {
          tr: b('Admittedly, the results vary, yet the overall trend remains positive.', 'Certes, les résultats varient, mais la tendance globale demeure positive.'),
          extra: ['malgré', 'quoique'],
          explain: b('Concessive "Certes" answered cleanly by "mais" in the second clause.', 'Concession « Certes » équilibrée par « mais » dans la seconde proposition.'),
        },
      ),
      dict('En dépit des délais serrés, le chantier a progressé, tandis que les coûts restaient maîtrisés.'),
      write(
        b('Capstone: Section B rebuttal paragraph (95-135 words)', 'Tâche finale : paragraphe de réfutation section B (95-135 mots)'),
        b(
          'React to the claim: « Les cours en ligne devraient remplacer tous les cours magistraux à l’université. » Write a balanced 95-135 word B2 concession-rebuttal paragraph using certes, or, malgré + noun, and bien que + subjunctive without double-connector slips.',
          'Réagissez à l’affirmation : « Les cours en ligne devraient remplacer tous les cours magistraux à l’université. » Rédigez un paragraphe B2 équilibré de 95 à 135 mots intégrant certes, or, malgré + nom et bien que + subjonctif, sans double connecteur.',
        ),
        95,
        135,
        [
          b('Uses certes, or, malgré + noun, and bien que + subjunctive accurately', 'Emploie avec exactitude certes, or, malgré + nom et bien que + subjonctif'),
          b('Zero double-connector errors (no bien que... mais)', 'Zéro faute de double connecteur (pas de bien que... mais)'),
          b('Clear B2 argumentative logic between 95 and 135 words', 'Logique argumentative claire entre 95 et 135 mots'),
        ],
        'Certes, les cours en ligne offrent une souplesse horaire précieuse aux étudiants salariés, parents ou éloignés du campus principal. Or, remplacer intégralement les cours magistraux par des écrans affaiblirait profondément la dynamique intellectuelle de l’université. Malgré la qualité technique de certaines plateformes vidéo, suivre chaque enseignement seul depuis sa chambre isole souvent les plus jeunes bacheliers et réduit les échanges spontanés entre camarades. Bien que le format enregistré permette de revoir une explication difficile à son rythme, rien ne remplace la présence vivante d’un amphithéâtre où les questions circulent directement. Mieux vaut donc combiner ressources numériques et rencontres régulières sur site plutôt que de supprimer le présentiel.',
        {
          phrases: [
            'Certes, les cours en ligne offrent...',
            'Or, remplacer intégralement...',
            'Malgré la qualité technique...',
            'Bien que la vidéo permette...',
          ],
          modelNote: b('Each pivot sits in its own sentence or clean subordinate clause: Certes -> Or -> Malgré + NP -> Bien que + subjunctive.', 'Chaque pivot occupe sa place exacte : Certes -> Or -> Malgré + nom -> Bien que + subjonctif.'),
        },
      ),
    ],
    [
      b('Check the word right after any blank: noun phrase -> malgré / en dépit de; subjunctive -> bien que / quoique.', 'Vérifiez toujours le mot suivant : nom -> malgré / en dépit de ; subjonctif -> bien que / quoique.'),
      b('Use "or" to rebut assumptions with hard facts, and "en revanche" to introduce an offsetting positive point.', 'Servez-vous de « or » pour opposer un fait réel, et de « en revanche » pour une contrepartie positive.'),
      b('Avoid *malgré que* and never pair *bien que* with *mais* in the same sentence.', 'Évitez *malgré que* et ne réunissez jamais *bien que* et *mais* dans la même phrase.'),
    ],
    [
      ['des disparités régionales', b('regional disparities / gaps', 'écarts marqués entre régions')],
      ['perfectible', b('capable of improvement', 'qui peut encore être amélioré')],
      ['un cours magistral', b('university lecture', 'cours donné en amphithéâtre')],
      ['en présentiel', b('in person / on campus', 'sur place, en présence physique')],
    ],
  ),
];

export default lessons;
