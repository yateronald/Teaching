import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C1 level (NCLC 9 to 10+), TEF Listening moves beyond everyday schedules into dense radio interviews with economists, climatologists, physicians, and tech researchers. Speakers weave multi-clause arguments, concede marginal exceptions mid-sentence (fût-ce à la marge, loin s’en faut), separate correlation from causation, and hold back their main thesis until the final clause. This course trains your ear to parse long C1 answers on science, economy, and public policy at natural speed on a single listen.',
    'Au niveau C1 (NCLC 9 à 10+), le TEF CO dépasse les annonces du quotidien pour faire entendre des entretiens approfondis avec économistes, climatologues, médecins et chercheurs. Les invités déroulent des phrases à tiroirs, concèdent une limite à la marge, distinguent corrélation et causalité, et réservent leur thèse centrale à la proposition finale. Ce cours entraîne votre oreille à saisir instantanément l’essentiel en une seule écoute.',
  ),
  outcomes: [
    b('Distill the core thesis inside multi-clause C1 expert answers despite nested concessions and detours', 'Dégager la thèse centrale d’une réponse C1 à tiroirs malgré concessions et incises'),
    b('Separate scientific correlation or confounding factors from direct causation claims', 'Distinguer corrélation, facteur confondant et causalité directe dans les extraits scientifiques'),
    b('Track economic trade-offs (short-term cost vs structural gain, rebound effect, level vs growth rate)', 'Suivre les arbitrages économiques (effet rebond, niveau contre taux, coût à court terme contre gain durable)'),
    b('Hold subject-verb syntax across 20-word parentheticals in C1 biotech, AI, and monetary-policy clips', 'Maintenir le lien sujet-verbe à travers les longues incises des entretiens sur la tech et l’économie'),
  ],
};

const C = 'tef26-co-15';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-15-l1-distilling-core-thesis', 'tef26-co-15-l1-degager-la-these-centrale'],
    b('Distilling the core thesis in multi-clause expert answers', 'Dégager la thèse centrale d’une réponse à tiroirs'),
    b('Cut through introductory caveats and frame-setting clauses to isolate what an economist or scientist actually claims.', 'Traverser préambules et concessions initiales pour isoler immédiatement la thèse centrale de l’expert.'),
    [
      b('Understand how C1 TEF interviews test macro-level synthesis rather than isolated nouns', 'Comprendre comment le TEF CO C1 évalue la synthèse de thèse plutôt qu’un mot isolé'),
      b('Track classic C1 thesis markers (force est de constater que, loin s’en faut, en dernière analyse)', 'Repérer les charnières C1 de thèse (force est de constater, loin s’en faut, en dernière analyse)'),
      b('Separate level vs rate of change and short-term noise vs structural deficit', 'Distinguer niveau absolu et rythme d’évolution en économie comme en climatologie'),
    ],
    12,
    [
      exam(
        b('Inside C1 TEF radio interviews (NCLC 9 to 10+)', 'Les entretiens experts C1 au TEF CO (NCLC 9 à 10+)'),
        b(
          'In the upper band of the **40-question TEF Listening tunnel**, guests speak in **structured multi-clause paragraphs**: first acknowledging a common observation (*Certes, l’indice ralentit…*), then discarding a naive conclusion (*loin s’en faut*), and finally landing their **core thesis** after **force est de constater que** or **en dernière analyse**. Never confuse the conceded premise with the thesis!',
          'Dans le haut du **tunnel de 40 questions du TEF CO**, les experts répondent par **paragraphes construits** : ils rappellent d’abord un fait admis (*Certes, l’indice ralentit…*), écartent une lecture simpliste (*loin s’en faut*), puis livrent leur **thèse centrale** après **force est de constater que** ou **en dernière analyse**. Ne confondez jamais prémisse concédée et thèse !',
        ),
      ),
      card(
        b('Three-part architecture of a C1 expert answer', 'Architecture en trois temps d’une réponse C1'),
        b(
          'When an interviewer asks a complex question, listen for three beats:\n1. **Premise / Concession**: *Bien que…*, *Il est exact que…*\n2. **Counter-signal**: *pour autant*, *loin de…*, *à ceci près que*\n3. **Core Thesis**: **Force est de constater que…**, **En dernière analyse…**, **Ce qui importe ici, c’est que…**.',
          'Face à une question complexe, repérez trois temps :\n1. **Prémisse ou concession** : *Bien que…*, *Il est exact que…*\n2. **Mise à distance** : *pour autant*, *loin de…*, *à ceci près que*\n3. **Thèse centrale** : **Force est de constater que…**, **En dernière analyse…**, **L’essentiel tient au fait que…**.',
        ),
        {
          ex: [
            ['Bien que l’inflation ralentisse, les prix en rayon ne baissent pas pour autant.', b('Slowing inflation means slower price growth, NOT falling shelf prices.', 'Le ralentissement de l’inflation ne signifie nullement une baisse des prix.')],
            ['Loin de régler la sécheresse, ces pluies printanières masquent un déficit profond.', b('Spring rains merely mask an underlying multi-year deficit.', 'Les pluies printanières cachent un déficit structurel profond.')],
          ],
        },
      ),
      flash(
        b('C1 thesis-framing connectors', 'Connecteurs C1 structurant la thèse'),
        [
          ['force est de constater que', b('one cannot but observe that / the fact remains', 'il faut bien admettre que')],
          ['loin s’en faut', b('far from it (strongly rejecting prior idea)', 'il s’en manque de beaucoup, pas du tout')],
          ['pour autant', b('for all that / even so (with negation)', 'malgré cela, néanmoins')],
          ['à ceci près que', b('with the notable difference / caveat that', 'sauf sur un point précis qui change tout')],
          ['en dernière analyse', b('in the final analysis / fundamentally', 'tout bien pesé, sur le fond')],
          ['à rebours de', b('contrary to / running counter to', 'à l’inverse de l’idée dominante')],
        ],
      ),
      hear(
        'Économiste : On entend souvent que le ralentissement de l’inflation annonce enfin le retour aux prix d’avant-crise. Loin s’en faut : une désinflation signifie seulement que les étiquettes augmentent moins vite que l’an dernier, et non qu’elles reculent. Force est de constater que le niveau général des dépenses contraintes continue de peser sur les ménages modestes.',
        b('What central distinction does the economist establish regarding disinflation?', 'Quelle distinction centrale l’économiste établit-il à propos de la désinflation ?'),
        [
          b('Prices are rising more slowly than last year rather than dropping back down, so household pressure persists', 'Les prix augmentent moins vite sans reculer pour autant, maintenant la pression sur les ménages'),
          b('Slowing inflation automatically returns retail prices to pre-crisis levels', 'La désinflation ramène automatiquement les prix en rayon à leur niveau d’avant-crise'),
          b('Mandatory household expenses have fallen faster than consumer goods', 'Les dépenses contraintes des ménages ont chuté plus vite que l’indice général'),
          b('Consumer prices dropped sharply compared to the previous year', 'Les étiquettes en magasin ont fortement baissé sur un an'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Loin s’en faut" rejects falling prices; "augmentent moins vite… et non qu’elles reculent" + "Force est de constater" states the thesis clearly.', '« Loin s’en faut » écarte la baisse des prix ; l’économiste distingue hausse ralentie et recul réel des tarifs.'),
        },
      ),
      hear(
        'Hydrologue : Ces trois semaines de pluies abondantes ont certes verdi les prairies en surface et rassuré bien des observateurs. Pour autant, à rebours d’un optimisme hâtif, les nappes phréatiques profondes restent nettement déficitaires après quatre étés secs : une pluie intense ruisselle vite sans recharger durablement les réserves souterraines.',
        b('Why does the hydrologist caution against quick optimism after three rainy weeks?', 'Pourquoi l’hydrologue tempère-t-elle l’optimisme après trois semaines de pluie ?'),
        [
          b('Heavy surface rain runs off quickly and fails to replenish deep depleted aquifers', 'Les pluies intenses ruissellent en surface sans recharger les nappes profondes déficitaires'),
          b('Three weeks of rain dried out the meadows before summer began', 'Trois semaines de pluie ont asséché les prairies avant l’été'),
          b('Deep underground reserves fully recovered after four dry summers', 'Les réserves souterraines ont retrouvé tout leur niveau normal'),
          b('Grasslands remain brown in spite of steady surface rainfall', 'Les prairies en surface n’ont absolument pas reverdi malgré les averses'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Certes" grants surface greening; "Pour autant, à rebours d’un optimisme hâtif" introduces the core thesis: intense rain runs off without refilling deep aquifers.', '« Pour autant, à rebours d’un optimisme hâtif » livre la thèse : l’eau ruisselle sans recharger les nappes profondes.'),
        },
      ),
      sort(
        b('Sort each spoken element into Conceded Premise / Background or Expert’s Core Thesis.', 'Classez chaque segment : Prémisse concédée ou Thèse centrale de l’expert.'),
        [b('Conceded Premise / Background', 'Prémisse concédée ou contexte'), b('Expert’s Core Thesis', 'Thèse centrale de l’expert')],
        [
          ['Ces pluies ont certes verdi les prairies en surface', 0],
          ['Les nappes profondes demeurent nettement déficitaires', 1],
          ['On entend souvent que les prix reviennent au niveau d’avant', 0],
          ['Les étiquettes augmentent moins vite sans jamais reculer', 1],
          ['Bien que l’indice global recule ce trimestre', 0],
          ['Force est de constater que la contrainte budgétaire demeure', 1],
        ],
      ),
      pairs(
        b('Match each C1 discourse marker with its exact logical role in an interview.', 'Associez chaque connecteur C1 à son rôle logique exact dans un entretien.'),
        [
          ['loin s’en faut', b('sharply dismisses a common misconception', 'écarte catégoriquement une idée reçue')],
          ['force est de constater', b('introduces an undeniable empirical reality', 'introduit un constat objectif incontestable')],
          ['à rebours de', b('contrasts with prevailing consensus or mood', 's’oppose au courant ou à l’opinion dominante')],
          ['en dernière analyse', b('sums up the fundamental underlying truth', 'dégage le sens profond après examen')],
          ['à ceci près que', b('signals a decisive exception changing the conclusion', 'ajoute une réserve décisive qui nuance tout')],
        ],
      ),
      gap(
        P.completeText,
        '___ d’annoncer une baisse des prix, ce ralentissement montre simplement une hausse moindre ; ___ est de constater que le pouvoir d’achat reste tendu en ___ analyse.',
        [['Loin'], ['force'], ['dernière']],
        {
          choices: [
            ['Loin', 'Proche', 'Faute'],
            ['force', 'peine', 'doute'],
            ['dernière', 'première', 'vaine'],
          ],
          explain: b('Loin de + infinitive, fixed phrase force est de constater, fixed closing en dernière analyse.', 'Locutions C1 : Loin de…, force est de constater, en dernière analyse.'),
        },
      ),
      ord(
        P.order,
        'Force est de constater que ces mesures restent insuffisantes pour autant.',
        {
          tr: b('One must acknowledge that these measures remain insufficient all the same.', 'Force est de constater que ces mesures restent insuffisantes pour autant.'),
          extra: ['jamais'],
          explain: b('Formal opener Force est de constater que + clause ending with pour autant.', 'Ouverture soutenue Force est de constater que + nuance finale pour autant.'),
        },
      ),
      conj(
        'infirmer',
        b('Present tense (disproving or invalidating a hypothesis in research)', 'Présent (contredire ou invalider une hypothèse scientifique)'),
        [
          ['j’', 'infirme'],
          ['tu', 'infirmes'],
          ['il / elle', 'infirme'],
          ['nous', 'infirmons'],
          ['vous', 'infirmez'],
          ['ils / elles', 'infirment'],
        ],
        {
          given: [0, 3],
          explain: b('Opposite of confirmer: regular -er conjugation with elided j’infirme.', 'Contraire de confirmer : conjugaison régulière en -er avec élision j’infirme.'),
        },
      ),
      dict(
        'À rebours d’un optimisme hâtif, les nappes profondes demeurent déficitaires.',
        {
          voice: 'm2',
          hint: b('Watch circumflex on hâtif, acute accent on déficitaires, and -ent on demeurent.', 'Accent circonflexe à hâtif, pluriel nappes profondes demeurent déficitaires.'),
        },
      ),
    ],
    [
      b('Do not mistake a conceded surface fact ("certes, les prairies verdissent") for the speaker’s final conclusion.', 'Ne confondez jamais une prémisse concédée en début de réponse avec la conclusion de l’expert.'),
      b('Watch "loin s’en faut", "à rebours de", and "force est de constater" as beacons pointing directly to the thesis.', 'Guettez « loin s’en faut », « à rebours de » et « force est de constater » qui balisent la thèse réelle.'),
      b('In economic clips, separate slower growth rate (désinflation) from an actual drop in absolute price level.', 'En économie, ne confondez pas ralentissement de la hausse et baisse réelle des prix.'),
      b('When two timeframes clash (three rainy weeks vs four dry summers), TEF tests the structural reality.', 'Quand court terme et tendance lourde s’opposent, la thèse porte presque toujours sur le constat de fond.'),
    ],
    [
      ['la désinflation', b('slowing rate of price increases', 'ralentissement de la hausse des prix, sans baisse')],
      ['les dépenses contraintes', b('unavoidable fixed household bills (rent, energy)', 'frais fixes incontournables du budget')],
      ['une nappe phréatique', b('underground water table / aquifer', 'réserve d’eau souterraine')],
      ['ruisseler', b('to run off over hard ground without soaking in', 'couler en surface sans pénétrer le sol')],
      ['à rebours de', b('running counter to / contrary to', 'à l’opposé d’une idée ou tendance')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-15-l2-correlation-causation-science', 'tef26-co-15-l2-correlation-causalite-et-science'],
    b('Correlation vs. causation & research nuance', 'Corrélation, causalité et nuance scientifique'),
    b('Catch how researchers reject simplistic single-cause headlines by pointing to confounding factors and scale constraints.', 'Repérer comment les chercheurs écartent les titres simplistes en signalant biais, facteurs confondants et effets d’échelle.'),
    [
      b('Spot when C1 distractors turn a careful correlation into an unproven direct cause', 'Repérer les pièges qui transforment une simple corrélation en causalité mécanique'),
      b('Track confounding variables and technical prerequisites in epidemiology and energy clips', 'Suivre variables cachées et conditions techniques en santé publique et énergie'),
      b('Master high-frequency C1 scientific caveat expressions (à périmètre constant, effet de seuil)', 'Maîtriser le lexique scientifique de nuance (à périmètre constant, facteur confondant)'),
    ],
    12,
    [
      trap(
        b('The "Correlation = Single Cause" trap in C1 science items', 'Le piège « corrélation transformée en cause unique »'),
        b(
          'In TEF C1 science clips, journalists often propose a dramatic headline (*« Donc les écrans causent directement l’insomnie ! »*). The researcher carefully pushes back: **« Gardons-nous d’extrapoler hâtivement »**, **« Il s’agit d’une corrélation statistique, sans lien mécanique direct »**, **« Un facteur confondant explique… »**. Any option saying *provoque directement* or *est l’unique cause* is a guaranteed trap!',
          'En C1 scientifique, le journaliste résume souvent de façon sensationnelle (*« Donc les écrans causent directement l’insomnie ! »*). Le chercheur rectifie aussitôt : **« Gardons-nous d’extrapoler hâtivement »**, **« Simple corrélation sans lien mécanique »**, **« Un facteur confondant intervient… »**. Toute option affirmant *provoque directement* ou *unique responsable* est un piège !',
        ),
      ),
      tip(
        b('Scientific caveat decoder for C1 listening', 'Décodeur des réserves scientifiques en écoute C1'),
        b(
          'Listen closely when researchers qualify findings:\n• **Confounding factor**: *un facteur tiers / confondant*, *le décalage horaire du coucher*\n• **Scope restriction**: *à périmètre constant*, *sur un échantillon limité*\n• **Threshold / scale condition**: *sous réserve d’atteindre un effet de seuil*, *selon l’intensité carbone du réseau*.',
          'Repérez comment les scientifiques précisent leurs résultats :\n• **Variable cachée** : *un facteur confondant*, *le déplacement de l’heure du coucher*\n• **Périmètre d’étude** : *à périmètre constant*, *sur un échantillon restreint*\n• **Seuil critique** : *un effet de seuil industriel*, *selon la décarbonation du réseau*.',
        ),
      ),
      hear(
        'Épidémiologiste : On observe effectivement une corrélation nette entre usage nocturne du téléphone et fatigue scolaire chez les adolescents. Gardons-nous toutefois d’attribuer ce déficit uniquement à la lumière bleue : le véritable facteur déterminant réside surtout dans le décalage progressif de l’endormissement et le fractionnement du sommeil profond par les notifications.',
        b('What nuance does the epidemiologist bring to the link between screens and teen fatigue?', 'Quelle nuance l’épidémiologiste apporte-t-elle au lien entre écrans et fatigue adolescente ?'),
        [
          b('Later bedtimes and disrupted deep sleep from notifications matter more than blue light alone', 'Le coucher tardif et les réveils dus aux notifications pèsent davantage que la seule lumière bleue'),
          b('Blue light emitted by daytime phone use is the sole direct cause of school fatigue', 'La lumière bleue de journée est l’unique cause directe de la fatigue scolaire'),
          b('No statistical correlation exists between nighttime phone use and sleep quality', 'Aucune corrélation statistique n’existe entre usage nocturne et sommeil'),
          b('Teenagers sleep deeper whenever notifications arrive during the night', 'Les notifications nocturnes améliorent la continuité du sommeil profond'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Gardons-nous toutefois d’attribuer ce déficit uniquement à la lumière bleue" rejects the single-cause simplification and highlights delayed sleep + notification interruptions.', 'Elle refuse d’imputer la fatigue à la seule lumière bleue et pointe le coucher décalé et les notifications.'),
        },
      ),
      hear(
        'Physicien : Recycler les batteries usagées devient techniquement performant en laboratoire, certes. Néanmoins, extrapoler dès aujourd’hui sa rentabilité économique à grande échelle serait prématuré : tant que les volumes collectés n’atteignent pas un seuil critique et que le coût du lithium brut fluctue fortement, l’équilibre financier des usines reste fragile.',
        b('Why does the physicist view large-scale battery-recycling profitability as premature today?', 'Pourquoi le physicien juge-t-il prématurée la rentabilité actuelle du recyclage à grande échelle ?'),
        [
          b('Collection volumes have not hit critical scale and raw lithium price swings weaken margins', 'Les volumes restent sous le seuil critique et la volatilité du lithium brut fragilise l’équilibre'),
          b('Laboratory recycling methods still fail technically to recover battery metals', 'Les procédés de laboratoire échouent encore techniquement à extraire les métaux'),
          b('Raw lithium prices stay fixed forever, guaranteeing immediate plant profits', 'Le cours du lithium brut reste fixe, garantissant déjà la rentabilité des usines'),
          b('Too many spent batteries are already overwhelming industrial collection centers', 'Un excès massif de batteries usagées sature déjà toutes les usines européennes'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('Notice laboratory success ("techniquement performant") vs industrial economics ("tant que… seuil critique" + fluctuating raw lithium prices).', 'La réussite en laboratoire ne suffit pas : il manque un seuil critique de volumes et de la stabilité sur le prix du lithium.'),
        },
      ),
      sort(
        b('Sort each expression into Unsupported Single-Cause Trap or Qualified Scientific Nuance.', 'Classez chaque tournure : Piège causal simpliste ou Nuance scientifique rigoureuse.'),
        [b('Unsupported Single-Cause Trap', 'Piège causal simpliste'), b('Qualified Scientific Nuance', 'Nuance scientifique rigoureuse')],
        [
          ['provoque mécaniquement sans autre facteur', 0],
          ['relève d’une corrélation sans lien automatique', 1],
          ['est l’unique responsable démontré', 0],
          ['dépend d’un effet de seuil critique', 1],
          ['résulte d’un facteur confondant sous-jacent', 1],
          ['garantit dès aujourd’hui une rentabilité totale', 0],
        ],
      ),
      gap(
        P.completeText,
        'Une simple ___ statistique ne prouve pas un lien direct : il convient d’écarter tout ___ confondant avant d’___ une conclusion à l’ensemble de la population.',
        [['corrélation'], ['facteur'], ['extrapoler']],
        {
          choices: [
            ['corrélation', 'certitude', 'promesse'],
            ['facteur', 'tarif', 'horaire'],
            ['extrapoler', 'annuler', 'rectifier'],
          ],
          explain: b('Statistical correlation (corrélation), confounding factor (facteur confondant), avoid generalizing too fast (extrapoler).', 'Distinguer corrélation, facteur confondant et prudence avant d’extrapoler.'),
        },
      ),
      pairs(
        b('Match each C1 research term with its precise methodological meaning.', 'Associez chaque terme scientifique C1 à sa définition méthodologique exacte.'),
        [
          ['un facteur confondant', b('hidden variable distorting an apparent link', 'variable cachée faussant l’interprétation d’un lien')],
          ['extrapoler hâtivement', b('to overgeneralize beyond observed sample bounds', 'étendre trop vite un résultat à grande échelle')],
          ['un seuil critique', b('minimum volume needed for viability or impact', 'volume minimal requis pour rendre un système viable')],
          ['à périmètre constant', b('under identical scope / comparing like with like', 'sans modifier le champ observé entre deux périodes')],
          ['le fractionnement', b('breaking up / fragmentation (e.g. of sleep)', 'découpage répété en courts fragments')],
        ],
      ),
      ord(
        P.order,
        'Gardons-nous d’extrapoler ces résultats obtenus sur un échantillon trop restreint.',
        {
          tr: b('Let us refrain from extrapolating these results obtained from too narrow a sample.', 'Gardons-nous d’extrapoler ces résultats obtenus sur un échantillon trop restreint.'),
          extra: ['toujours'],
          explain: b('Prudential scientific phrasing: Gardons-nous de + infinitive + noun phrase.', 'Prudence méthodologique : Gardons-nous d’extrapoler ces résultats…'),
        },
      ),
      say(
        'Une corrélation nette ne prouve jamais à elle seule une relation de cause à effet.',
        b('A clear correlation never proves a cause-and-effect relationship on its own.', 'Une corrélation nette ne prouve jamais à elle seule une relation de cause à effet.'),
      ),
      mc(
        P.choose,
        [
          b('Early promising results cannot yet be generalized because the study excluded rural patients over seventy', 'Les résultats encourageants ne peuvent être généralisés car l’étude excluait les ruraux de plus de 70 ans'),
          b('The researcher proves the clinical protocol works identically across all rural senior populations', 'Le chercheur prouve que le protocole réussit pareillement chez tous les seniors ruraux'),
          b('Selection bias forced the medical team to cancel the clinical trial mid-way', 'Un biais de sélection a contraint l’équipe à interrompre l’essai clinique'),
          b('Urban participants over seventy achieved worse outcomes than rural participants', 'Les urbains de plus de 70 ans ont obtenu de moins bons résultats que les ruraux'),
        ],
        {
          fr: 'Dans une chronique santé, une chercheuse déclare : « Ce protocole affiche certes des taux encourageants en hôpital universitaire, à ceci près que le biais d’échantillonnage écartait de fait les patients ruraux âgés de plus de soixante-dix ans. » Que déduire avec exactitude ?',
          explain: b('"À ceci près que le biais d’échantillonnage écartait…" pinpoints a sample limitation blocking broad generalization, without cancelling the trial.', 'Le biais d’échantillonnage limite la portée générale des résultats aux patients ruraux de plus de 70 ans.'),
        },
      ),
    ],
    [
      b('In C1 science audio, suspect any option asserting direct sole causation when the expert says "corrélation" or "facteur".', 'En C1 scientifique, méfiez-vous des choix affirmant une cause unique là où l’expert parle de corrélation.'),
      b('Distinguish laboratory technical feasibility from industrial or economic viability at scale.', 'Séparez toujours faisabilité technique en laboratoire et rentabilité industrielle à grande échelle.'),
      b('Watch sample-scope limits ("échantillon restreint", "biais d’échantillonnage", "à périmètre constant").', 'Repérez les limites de périmètre ou d’échantillon qui interdisent toute généralisation hâtive.'),
      b('Track compounding hidden variables ("facteur confondant") rather than flashy media keywords like blue light.', 'Identifiez les variables cachées (« facteur confondant ») plutôt que le mot médiatique facile.'),
    ],
    [
      ['un biais d’échantillonnage', b('sampling bias skewing study representativeness', 'sélection non représentative faussant une étude')],
      ['un seuil critique', b('critical threshold / minimum scale', 'niveau minimal déclenchant un changement ou équilibre')],
      ['fluctuer', b('to fluctuate / swing unpredictably', 'varier irrégulièrement à la hausse ou à la baisse')],
      ['extrapoler', b('to extrapolate / generalize beyond data', 'étendre une conclusion au-delà des cas observés')],
      ['à périmètre constant', b('on a like-for-like / unchanged basis', 'en conservant exactement le même champ de comparaison')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-15-l3-economy-productivity-demographics', 'tef26-co-15-l3-economie-productivite-et-demographie'],
    b('Economic policy, productivity & demographic trade-offs', 'Économie, productivité et arbitrages démographiques'),
    b('Follow fast C1 economic reasoning on four-day workweeks, office conversions, sovereign R&D budgets, and aging populations.', 'Suivre l’analyse économique C1 sur semaine de quatre jours, reconversion de bureaux, dette publique et vieillissement.'),
    [
      b('Distinguish short-term fiscal costs from long-term structural gains in policy interviews', 'Distinguer coût budgétaire immédiat et rendement structurel à long terme'),
      b('Track concrete operational limits inside urban and labor-market policy clips', 'Repérer les limites pratiques et financières d’une réforme économique ou urbaine'),
      b('Participate in a multi-turn C1 economic interview choosing precise follow-up syntheses', 'Intervenir dans un entretien économique C1 en sélectionnant la synthèse exacte'),
    ],
    13,
    [
      card(
        b('How economists frame trade-offs (les arbitrages) in radio interviews', 'Comment les économistes formulent les arbitrages à la radio'),
        b(
          'Economists rarely label a reform simply "good" or "bad." Instead they weigh **trade-offs (arbitrages)** across sectors and time horizons:\n• **Sector condition**: works in *services / bureaux*, fails or adds shifts in *industrie / hôpitaux*\n• **Technical constraint**: converting empty offices into apartments sounds green, **sauf que** deep floorplates lack windows and plumbing shafts\n• **Intertemporal clash**: cutting R&D trims today’s deficit while eroding tomorrow’s productivity.',
          'Les économistes parlent rarement en noir et blanc. Ils analysent des **arbitrages** selon les secteurs et les horizons :\n• **Spécificité sectorielle** : efficace dans les *services*, plus complexe en *industrie continue* ou à l’*hôpital*\n• **Contrainte technique** : transformer des bureaux vides séduit sur le papier, **à ceci près que** les plateaux profonds manquent de lumière et de conduites d’eau\n• **Arbitrage temporel** : couper la recherche réduit le déficit immédiat mais affaiblit la croissance future.',
        ),
        {
          ex: [
            ['La semaine de quatre jours accroît l’efficacité seulement si l’on réorganise les réunions inutiles.', b('Productivity requires workflow redesign, not simply cramming hours.', 'La productivité suppose de repenser l’organisation, non de comprimer les mêmes tâches.')],
            ['À défaut d’une subvention ciblée, seul un immeuble tertiaire sur cinq se prête au logement.', b('Without targeted subsidies, only 20% of office blocks convert viably.', 'Sans aide ciblée, quatre immeubles de bureaux sur cinq restent non convertibles à coût normal.')],
          ],
        },
      ),
      hear(
        'Économiste : La semaine de quatre jours sans perte de salaire réussit dans le conseil ou le numérique en supprimant des réunions inutiles. En revanche, dans la logistique ou les soins continus, garder le même service exige d’embaucher, faute de quoi l’épuisement annule vite le gain.',
        b('What structural limitation does the labor economist highlight regarding the 4-day week?', 'Quelle limite structurelle l’économiste souligne-t-il pour la semaine de quatre jours ?'),
        [
          b('Continuous-service sectors like hospitals or logistics need extra hires, or fatigue erases gains', 'Les secteurs à service continu exigent des embauches supplémentaires, sinon l’épuisement annule les gains'),
          b('Digital and consulting firms saw productivity collapse because redundant meetings remained', 'Le numérique a chuté faute de pouvoir supprimer des réunions inutiles'),
          b('All sectors automatically achieve identical gains without modifying staffing or schedules', 'Tous les secteurs obtiennent les mêmes gains sans recruter ni réorganiser'),
          b('Workers must accept a proportional twenty-percent pay cut across every industry', 'Tous les salariés doivent accepter une baisse proportionnelle de salaire'),
        ],
        {
          voice: 'm',
          timer: 50,
          explain: b('Contrast "sociétés de conseil ou numérique" (where trimming meetings works) with "logistique ou soins hospitaliers continus" (requiring added staff to prevent burnout).', 'Opposition claire entre conseil/numérique et logistique/soins continus exigeant des embauches.'),
        },
      ),
      hear(
        'Urbaniste économiste : Reconvertir les tours de bureaux vacantes en logements paraît séduisant. Pourtant, nos simulations montrent que sur cinq immeubles étudiés, un seul offre des étages étroits et des gaines compatibles ; pour les quatre autres, la transformation coûte plus cher que du neuf sans subvention dédiée.',
        b('Why are most vacant office towers difficult to convert into apartments?', 'Pourquoi la majorité des tours de bureaux vacantes restent-elles difficiles à convertir en logements ?'),
        [
          b('Deep floorplates and utility shafts make four out of five costlier to rebuild than new construction without subsidy', 'Architecture profonde et gaines techniques rendent quatre immeubles sur cinq plus chers que le neuf sans subvention'),
          b('All five examined office buildings proved structurally impossible to renovate even with subsidies', 'Les cinq immeubles étudiés se sont révélés techniquement impossibles à transformer'),
          b('Converting empty towers is always far cheaper than building new housing', 'La transformation coûte systématiquement beaucoup moins cher que la construction neuve'),
          b('Cities already solved the housing shortage entirely through office conversions', 'Les villes ont déjà résorbé la pénurie grâce à la reconversion de bureaux'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('"Sur cinq immeubles… un seul… pour les quatre autres, la restructuration coûte plus cher que du neuf sans subvention" gives the exact 1-in-5 technical and financial barrier.', 'Seul un immeuble sur cinq s’y prête aisément ; les quatre autres coûtent plus cher que du neuf sans aide publique.'),
        },
      ),
      dlg(
        b('C1 Economic Radio: Sovereign Debt, R&D & Long-Term Growth', 'Émission économique C1 : dette publique, recherche et croissance'),
        b('Follow Professor Delorme’s argument on public spending cuts and choose the accurate synthesis.', 'Suivez le raisonnement du professeur Delorme sur les coupes budgétaires et validez la synthèse exacte.'),
        [['Animatrice', 'f'], ['Professeur Delorme', 'm2']],
        [
          [0, 'Professeur, pour réduire le déficit dès l’an prochain, certains ministères proposent de geler deux ans les crédits de recherche universitaire et la rénovation thermique. Est-ce rationnel ?', 'Professor, to trim next year’s deficit, some ministries propose freezing university research grants and thermal retrofits for two years. Is that rational?'],
          [1, 'À très court terme, l’écriture comptable flatte le bilan annuel. Mais en dernière analyse, sacrifier l’investissement productif au nom d’une rigueur indifférenciée condamne la productivité future et alourdit mécaniquement la facture énergétique importée.', 'In the very short term, the accounting entry flatters the annual balance. But in the final analysis, sacrificing productive investment to indiscriminate austerity dooms future productivity and mechanically swells imported energy bills.'],
          [0, {
            options: [
              'Vous distinguez donc les dépenses courantes de l’investissement productif, dont le gel coûte plus cher à long terme.',
              'Vous confirmez que geler la recherche universitaire améliore durablement la productivité nationale.',
              'Selon vous, la facture énergétique importée baisse automatiquement lorsqu’on arrête l’isolation.',
            ],
            explain: b('Delorme contrasts short-term accounting cosmetics against long-term productivity loss and higher energy imports caused by indiscriminate cuts.', 'Il oppose effet comptable immédiat et coût durable sur productivité et importations d’énergie.'),
          }],
          [1, 'Précisément : un arbitrage budgétaire lucide protège toujours les dépenses qui créent de la valeur ou réduisent une dépendance stratégique.', 'Precisely: a clear-eyed budget trade-off always shields spending that builds value or cuts strategic dependence.'],
          [0, {
            options: [
              'C’est donc la nature stratégique de la dépense, et non son montant brut seul, qui doit guider la décision.',
              'Autrement dit, aucun ministère ne devrait jamais examiner le moindre budget annuel.',
              'Vous recommandez donc d’augmenter exclusivement les importations énergétiques.',
            ],
            explain: b('Budget prioritization focuses on value creation and strategic autonomy rather than blanket freezes.', 'L’arbitrage repose sur la valeur créée et l’autonomie stratégique plutôt que sur un gel aveugle.'),
          }],
        ],
        false,
      ),
      hear(
        'Démographe : Le vieillissement rapide des cantons ruraux crée certes des besoins massifs en services à la personne et en soins de proximité. Toutefois, espérer que cette économie dite argentée revitalise automatiquement les villages suppose une condition préalable rarement remplie : maintenir des logements adaptés de plain-pied et des transports à la demande accessibles.',
        b('Under what condition can the silver economy truly revitalize aging rural towns?', 'À quelle condition l’économie argentée peut-elle réellement revitaliser les bourgs ruraux ?'),
        [
          b('Accessible single-level housing and on-demand transit must already be maintained locally', 'À condition de maintenir sur place logements de plain-pied adaptés et transports à la demande'),
          b('Rural populations must reverse aging trends before any care services open', 'Les villages doivent d’abord rajeunir avant d’ouvrir des services de soins'),
          b('Aging demographics automatically revive every village without housing or transit policy', 'Le vieillissement suffit automatiquement à dynamiser les villages sans aucune aide'),
          b('Seniors prefer moving exclusively into multi-story urban towers without elevators', 'Les aînés préfèrent les immeubles urbains à étages sans ascenseur'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Suppose une condition préalable rarement remplie" introduces two essential prerequisites: accessible single-level homes + on-demand transit.', '« Condition préalable » pose deux prérequis précis : logements adaptés de plain-pied et transport à la demande.'),
        },
      ),
      dict(
        'Loin d’alléger la facture future, un gel aveugle des investissements fragilise la croissance.',
        {
          voice: 'm',
          hint: b('Watch double l in alléger and silent -s in investissements.', 'Attention aux deux l de alléger et au pluriel investissements.'),
        },
      ),
      gap(
        P.completeText,
        'Un ___ budgétaire rigoureux distingue les dépenses courantes de l’___ productif, car une économie immédiate peut entraîner un surcoût ___ à moyen terme.',
        [['arbitrage'], ['investissement'], ['structurel']],
        {
          choices: [
            ['arbitrage', 'lapsus', 'échantillon'],
            ['investissement', 'épuisement', 'stationnement'],
            ['structurel', 'littéral', 'téléphonique'],
          ],
          explain: b('Budget trade-off (arbitrage), productive investment (investissement), structural extra cost (surcoût structurel).', 'Arbitrage budgétaire, investissement productif et surcoût structurel.'),
        },
      ),
      sort(
        b('Sort each policy impact into Short-Term Accounting Appeal or Structural Long-Term Constraint.', 'Classez chaque élément : Attrait comptable immédiat ou Contrainte structurelle de fond.'),
        [b('Short-Term Accounting Appeal', 'Attrait comptable immédiat'), b('Structural Long-Term Constraint', 'Contrainte structurelle durable')],
        [
          ['Réduire le déficit annuel par un gel des crédits', 0],
          ['Gaines techniques incompatibles dans quatre tours sur cinq', 1],
          ['Alourdir durablement la facture énergétique importée', 1],
          ['Afficher une baisse de temps de travail sur le papier', 0],
          ['Manque de logements de plain-pied et de navettes rurales', 1],
          ['Présenter une économie budgétaire immédiate sur un exercice', 0],
        ],
      ),
      ord(
        P.order,
        'À défaut d’une aide ciblée, cette reconversion coûte plus cher que du neuf.',
        {
          tr: b('Failing targeted support, this conversion costs more than new construction.', 'À défaut d’une aide ciblée, cette reconversion coûte plus cher que du neuf.'),
          extra: ['jamais'],
          explain: b('Condition (À défaut d’une aide ciblée,) + comparative cost clause (coûte plus cher que du neuf).', 'Condition préalable puis comparaison précise de coût.'),
        },
      ),
      say(
        'Sacrifier l’investissement productif flatte le bilan immédiat mais pénalise la productivité future.',
        b('Sacrificing productive investment flatters the immediate balance sheet yet hurts future productivity.', 'Sacrifier l’investissement productif flatte le bilan immédiat mais pénalise la productivité future.'),
      ),
      conj(
        'atténuer',
        b('Present tense (softening or mitigating an economic shock)', 'Présent (atténuer un choc économique ou social)'),
        [
          ['j’', 'atténue'],
          ['tu', 'atténues'],
          ['il / elle', 'atténue'],
          ['nous', 'atténuons'],
          ['vous', 'atténuez'],
          ['ils / elles', 'atténuent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep acute accent é across all persons (j’atténue, nous atténuons) and double tt.', 'Deux t et accent aigu constant sur é à toutes les personnes.'),
        },
      ),
    ],
    [
      b('In economic policy interviews, separate immediate budget optics from long-term productivity and import bills.', 'En économie, séparez l’effet comptable à court terme des conséquences structurelles sur la productivité.'),
      b('Watch sector splits: reforms viable in digital offices often require hiring in continuous logistics or healthcare.', 'Repérez les distinctions sectorielles entre bureaux et métiers à continuité de service.'),
      b('Notice numerical fractions in C1 audio ("un sur cinq" = 20%, "les quatre autres" = 80%) that define viability limits.', 'Captez les proportions orales (« un sur cinq », « les quatre autres ») qui chiffrent les limites concrètes.'),
      b('Spot prerequisite clauses ("suppose une condition préalable") before trusting optimistic growth slogans.', 'Guettez les prérequis concrets cachés derrière les formules optimistes comme l’économie argentée.'),
    ],
    [
      ['un arbitrage', b('policy trade-off / balancing choice', 'choix stratégique entre priorités concurrentes')],
      ['une gaine technique', b('building utility shaft (plumbing, wiring)', 'conduit vertical regroupant réseaux d’eau et câbles')],
      ['indifférencié', b('blanket / across-the-board without targeting', 'appliqué uniformément sans distinction')],
      ['la productivité', b('output per unit of work / efficiency', 'rendement économique par heure ou travailleur')],
      ['l’économie argentée', b('silver economy (goods & services for seniors)', 'activités économiques liées au vieillissement')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-15-l4-biotech-ai-parenthetical-traps', 'tef26-co-15-l4-ia-biotech-et-incises'],
    b('Biotech, AI governance & parenthetical trap clinic', 'IA, biotechnologies et pièges des longues incises'),
    b('Keep hold of the main subject across 20-word embedded clauses (incises) in dense tech and bioethics interviews.', 'Garder le fil entre sujet et verbe principal à travers les longues incises dans les entretiens tech et bioéthiques.'),
    [
      b('Parse long French parenthetical clauses (incises) without losing the main verb’s verdict', 'Traverser les incises longues sans perdre le verbe principal ni la négation'),
      b('Decode C1 science-governance terms (fût-ce, sous couvert de, biais algorithmique, déploiement)', 'Décoder le lexique C1 de gouvernance scientifique et technologique'),
      b('Distinguish empirical performance limits from blanket legal bans in AI and CRISPR clips', 'Distinguer limite empirique d’un outil et interdiction réglementaire totale'),
    ],
    13,
    [
      trap(
        b('The "Parenthetical Amnesia" trap (les longues incises)', 'Le piège de l’amnésie au bout d’une longue incise'),
        b(
          'At C1, speakers pack qualifications right between subject and verb: *« Cet algorithme médical, pourtant salué lors des essais initiaux sur des cas simples, montre, dès lors qu’on l’expose à des pathologies rares, une baisse brutale de fiabilité. »* If you lose the subject (**Cet algorithme**) inside the 16-word detour, you miss the main verb (**montre une baisse**)! Anchor the **subject**, breeze over the **incise**, and lock onto the **main verb**.',
          'Au niveau C1, le locuteur glisse souvent des précisions entre le sujet et son verbe : *« Cet algorithme, pourtant salué sur des cas simples, révèle, dès qu’il traite des cas rares, une baisse de fiabilité. »* Si l’incise vous fait oublier le sujet (**Cet algorithme**), vous ratez l’idée maîtresse (**révèle une baisse**) ! Accrochez le **sujet** et attendez le **verbe principal**.',
        ),
      ),
      flash(
        b('C1 science & governance vocabulary', 'Vocabulaire C1 : gouvernance, IA et bioéthique'),
        [
          ['fût-ce à la marge', b('even marginally / if only slightly', 'même de façon très limitée')],
          ['sous couvert de', b('under the guise of / claiming to', 'en prenant pour prétexte apparent')],
          ['un biais algorithmique', b('systematic distortion in AI outputs', 'erreur systématique induite par les données d’entraînement')],
          ['un garde-fou réglementaire', b('binding legal safeguard / regulation', 'règle juridique encadrant les risques')],
          ['un déploiement à grande échelle', b('full-scale real-world rollout', 'mise en service généralisée hors laboratoire')],
          ['un brevet verrouillé', b('tightly held / restrictive patent', 'droit exclusif bloquant la diffusion libre')],
        ],
      ),
      hear(
        'Bioéthicien : Les ciseaux génétiques appliqués aux céréales promettent certes une meilleure tolérance aux sécheresses prolongées. Ce qui inquiète en revanche nos laboratoires publics, ce n’est pas tant la sécurité biologique des variétés testées que la concentration croissante des brevets entre trois multinationales semencières, risquant de placer les agriculteurs sous dépendance contractuelle.',
        b('What is the primary concern raised by the bioethicist about gene-edited crops?', 'Quelle inquiétude principale le bioéthicien exprime-t-il sur ces semences modifiées ?'),
        [
          b('Patent concentration in three seed giants creating contractual dependence for farmers', 'La concentration des brevets chez trois géants semenciers créant une dépendance des agriculteurs'),
          b('Severe biological toxicity found in every drought-tolerant cereal tested', 'Une grave toxicité biologique observée sur chaque céréale testée'),
          b('Total failure of gene editing to improve crop tolerance during droughts', 'L’échec total de la méthode face aux sécheresses prolongées'),
          b('Public laboratories hoarding patents to keep seeds out of farmer hands', 'Le blocage des brevets par les laboratoires publics contre les agriculteurs'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('"Ce n’est pas tant la sécurité biologique… que la concentration croissante des brevets" cleanly shifts the worry from biological safety to corporate seed monopolies.', '« Ce n’est pas tant la sécurité biologique… que la concentration des brevets » isole l’enjeu économique et contractuel.'),
        },
      ),
      hear(
        'Chercheuse en imagerie : L’algorithme de triage radiologique que notre centre évalue depuis dix-huit mois accélère indiscutablement l’analyse des fractures courantes aux urgences. Toutefois, dès lors qu’on lui soumet des lésions atypiques combinant plusieurs affections, son taux d’omission grimpe nettement, rendant impérative une relecture systématique par un radiologue confirmé.',
        b('What operational conclusion does the imaging researcher draw from the 18-month trial?', 'Quelle conclusion opérationnelle la chercheuse tire-t-elle de cet essai de dix-huit mois ?'),
        [
          b('It speeds up routine fracture screening, yet misses complex cases requiring senior radiologist review', 'Il accélère les fractures courantes mais omet des cas complexes, imposant une relecture par un radiologue'),
          b('It outperforms senior radiologists on combined atypical lesions across the board', 'Il surpasse les radiologues expérimentés sur les lésions atypiques complexes'),
          b('The hospital decided to ban radiological triage tools completely after eighteen months', 'L’hôpital a décidé d’interdire tout outil de triage radiologique'),
          b('Routine fractures took far longer to analyze with the triage algorithm', 'L’analyse des fractures courantes a pris beaucoup plus de temps'),
        ],
        {
          voice: 'f',
          timer: 50,
          explain: b('Note the split performance: faster on routine fractures ("fractures courantes") vs high miss rate on atypical combined lesions ("taux d’omission grimpe"), requiring human review.', 'Gain de temps sur cas courants contre taux d’omission élevé sur cas atypiques : la relecture humaine reste indispensable.'),
        },
      ),
      dlg(
        b('C1 Science Podcast: Clinical Trial Publication Bias', 'Entretien scientifique C1 : biais de publication clinique'),
        b('Journalist and Dr Moreau discuss why failed studies vanish from medical journals.', 'Le journaliste et la docteure Moreau analysent la sous-publication des essais négatifs.'),
        [['Journaliste', 'm'], ['Docteure Moreau', 'f2']],
        [
          [0, 'Docteure, pourquoi les revues médicales publient-elles si rarement les essais cliniques dont les résultats restent neutres ou négatifs ?', 'Doctor, why do medical journals so rarely publish clinical trials whose results come out neutral or negative?'],
          [1, 'Parce que ni les éditeurs avides de percées spectaculaires ni les promoteurs industriels n’ont d’intérêt immédiat à diffuser un échec, fût-ce un enseignement précieux pour éviter de refaire dix fois la même erreur.', 'Because neither editors eager for spectacular breakthroughs nor industrial sponsors have an immediate interest in sharing a failure, even if it teaches a vital lesson to avoid repeating the same mistake ten times.'],
          [0, {
            options: [
              'Ce biais fausse donc l’évaluation réelle d’un traitement en cachant les pistes infructueuses.',
              'Vous voulez donc dire que les essais négatifs n’apportent aucune information utile à la recherche.',
              'Les éditeurs préfèrent publier uniquement des essais neutres plutôt que des percées.',
            ],
            explain: b('Hiding null/negative outcomes creates publication bias that wastes research effort and skews drug evaluation.', 'Taire les échecs produit un biais de publication qui fausse l’évaluation des traitements.'),
          }],
          [1, 'Tout à fait : exiger le dépôt préalable du protocole avant le lancement oblige désormais à rendre compte de chaque issue, positive ou nulle.', 'Quite right: requiring pre-registration of the protocol before launch now forces disclosure of every outcome, positive or null.'],
        ],
        false,
      ),
      sort(
        b('Sort each sentence fragment into Parenthetical Detour (Incise) or Core Subject-Verb Spine.', 'Classez chaque fragment : Incise parenthétique ou Colonne vertébrale sujet-verbe.'),
        [b('Parenthetical Detour (Incise)', 'Incise parenthétique'), b('Core Subject-Verb Spine', 'Lien principal sujet-verbe')],
        [
          ['pourtant salué lors des essais initiaux', 0],
          ['cet algorithme montre une baisse de fiabilité', 1],
          ['dès lors qu’on lui soumet des cas rares', 0],
          ['les brevets placent les fermes sous dépendance', 1],
          ['fût-ce pour éviter de répéter une erreur', 0],
          ['le dépôt préalable oblige à tout publier', 1],
        ],
      ),
      gap(
        P.completeText,
        'Même salué pour sa rapidité, cet outil présente, dès qu’il traite des cas atypiques, un ___ d’omission qui rend impératif un ___ réglementaire et humain.',
        [['taux'], ['garde-fou']],
        {
          choices: [
            ['taux', 'brevet', 'loyer'],
            ['garde-fou', 'biais', 'séjour'],
          ],
          explain: b('Miss rate (taux d’omission) + mandatory legal/human safeguard (garde-fou).', 'Taux d’omission sur cas atypiques imposant un garde-fou.'),
        },
      ),
      ord(
        P.order,
        'Ce dispositif exige un contrôle humain malgré ses résultats rapides.',
        {
          tr: b('This system requires human oversight despite its fast results.', 'Ce dispositif exige un contrôle humain malgré ses résultats rapides.'),
          extra: ['jamais'],
          explain: b('Subject (Ce dispositif) + main verb (exige) + object (un contrôle humain) + concession (malgré…).', 'Structure claire sujet-verbe puis concession avec malgré.'),
        },
      ),
      dict(
        'Bien que l’outil reste rapide, une relecture humaine demeure indispensable.',
        {
          voice: 'f',
          hint: b('Watch silent e on relecture and double i/s contrast in demeure indispensable.', 'Attention à l’orthographe de relecture et demeure indispensable.'),
        },
      ),
      mc(
        P.choose,
        [
          b('It supports open data transparency while warning against removing independent privacy audits', 'Il soutient l’ouverture des données tout en refusant de supprimer les audits indépendants de confidentialité'),
          b('It rejects all open data portals under every circumstance', 'Il rejette toute ouverture des données publiques en toutes circonstances'),
          b('It recommends dropping independent audits whenever speed matters', 'Il recommande de supprimer les audits dès que la rapidité prime'),
          b('It claims privacy safeguards already block all scientific progress', 'Il affirme que la protection des données bloque déjà toute recherche'),
        ],
        {
          fr: 'Extrait d’un colloque : « L’ouverture des bases de données sanitaires publiques, bien qu’elle accélère la détection des épidémies, ne saurait pour autant, sous couvert de réactivité, dispenser les plateformes d’un audit indépendant de confidentialité. » Quelle est la position exacte ?',
          explain: b('Strip out both incises ("bien qu’elle accélère…", "sous couvert de réactivité"): the core spine says open health data "ne saurait dispenser… d’un audit indépendant".', 'En reliant sujet et verbe par-delà les deux incises : l’ouverture des données ne dispense pas d’audit indépendant.'),
        },
      ),
    ],
    [
      b('Anchor the grammatical subject first when listening to a C1 sentence, wait patiently through any incise, and catch the main verb.', 'Accrochez le sujet dès le début de phrase, traversez l’incise avec calme et saisissez le verbe principal.'),
      b('Watch "ce n’est pas tant X que Y" in bioethics and policy clips where economic/IP issues replace safety worries.', 'En bioéthique, guettez « ce n’est pas tant X que Y » quand l’enjeu porte sur les brevets plus que sur la biologie.'),
      b('Separate partial acceleration ("cas courants") from critical failure ("cas atypiques") in AI diagnostic evaluations.', 'Sur l’IA, séparez toujours gains sur tâches routinières et limites sur cas rares nécessitant un humain.'),
      b('Notice phrases like "fût-ce" and "sous couvert de" that expose hidden excuses or subtle counter-arguments.', 'Repérez « fût-ce » et « sous couvert de » qui démasquent faux prétextes et enjeux oubliés.'),
    ],
    [
      ['une incise', b('parenthetical clause inserted mid-sentence', 'proposition intercalée entre sujet et verbe')],
      ['un taux d’omission', b('false-negative / miss rate', 'proportion de cas réels non détectés')],
      ['sous couvert de', b('under the pretext / guise of', 'en invoquant officiellement comme prétexte')],
      ['infructueux', b('fruitless / unsuccessful (research path)', 'qui n’aboutit à aucun résultat probant')],
      ['préalable', b('prior / mandatory upfront', 'exigé en amont avant de démarrer')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-15-l5-graded-tef-c1-interviews', 'tef26-co-15-l5-devoir-note-tef-entretiens-c1'],
    b('Graded TEF Assignment: C1 Science & Economy Interviews', 'Devoir noté type TEF : entretiens C1 science et économie'),
    b('Complete a 6-clip single-play C1 listening assignment testing macro-economics, marine biology, monetary policy, irrigation rebound, quantum timelines, and grid investment.', 'Réussir un devoir noté C1 à écoute unique sur semi-conducteurs, grands fonds, monnaie numérique, irrigation, quantique et réseau électrique.'),
    [
      b('Solve 6 single-play timed C1 expert clips (45s to 50s) across four voices', 'Réussir 6 écoutes chronométrées C1 (45 s à 50 s) sur des entretiens spécialisés'),
      b('Track thesis vs concession, confounding variables, rebound paradoxes, and long incises', 'Maîtriser thèse contre concession, facteurs confondants, effet rebond et incises'),
      b('Pass the C1 synthesis dictation and irregular verb check (prévaloir)', 'Réussir synthèse, mise en ordre et conjugaison C1 (prévaloir)'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C1 Science & Economy Interviews', 'Devoir noté type TEF C1 : entretiens experts'),
        b(
          '**2026 TEF C1 Assignment Rules**: Each recording plays **once** under a **45s to 50s timer** with **zero penalty**. Track **core thesis after pivots**, guard against **correlation-to-causation exaggerations**, and maintain the **subject-verb link** across long parenthetical clauses!',
          '**Règles du devoir TEF C1** : chaque extrait passe **une seule fois** sous **chrono de 45 s à 50 s** avec **zéro point négatif**. Dégagez la **thèse finale**, écartez les **raccourcis causaux abusifs**, et gardez le fil **sujet-verbe** à travers les incises !',
        ),
      ),
      hear(
        'Économiste industriel : Les plans publics destinés à relocaliser l’assemblage des semi-conducteurs réduisent certes la vulnérabilité sur certains composants automobiles simples. Pour autant, croire qu’une usine nationale garantit à elle seule l’autonomie stratégique serait illusoire, tant les produits chimiques ultra-purs et les machines de gravure restent concentrés chez trois fournisseurs étrangers irremplaçables à moyen terme.',
        b('Why does the industrial economist question full autonomy from domestic chip plants?', 'Pourquoi l’économiste nuance-t-il l’autonomie promise par les usines nationales de puces ?'),
        [
          b('Ultra-pure chemicals and lithography machines remain concentrated among three foreign suppliers', 'Les produits chimiques ultra-purs et machines de gravure restent concentrés chez trois fournisseurs étrangers'),
          b('Domestic plants failed completely to reduce automotive component shortages', 'Les usines nationales n’ont réduit aucune vulnérabilité sur les composants auto'),
          b('Only three domestic suppliers now control all global chemical production', 'Trois fournisseurs nationaux contrôlent désormais toute la chimie mondiale'),
          b('Automakers stopped using basic semiconductors inside modern vehicles', 'Les constructeurs automobiles n’utilisent plus aucun composant simple'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Pour autant, croire que… serait illusoire" rejects total autonomy because upstream inputs (chemicals + lithography machines) stay concentrated abroad.', '« Pour autant… serait illusoire » montre que chimie ultra-pure et machines restent dépendantes de trois acteurs étrangers.'),
        },
      ),
      hear(
        'Biologiste marin : Avant même d’autoriser le moindre prélèvement de nodules métalliques dans les grands fonds, force est de rappeler notre ignorance fondamentale : près de quatre-vingts pour cent des espèces abyssales remontées lors de nos dernières campagnes demeurent inconnues de la science, ce qui rend toute étude d’impact sérieuse impossible à ce stade.',
        b('On what factual ground does the marine biologist oppose deep-sea mining permits right now?', 'Sur quel constat factuel la biologiste s’appuie-t-elle pour écarter l’extraction en grands fonds ?'),
        [
          b('Most abyssal species sampled remain scientifically unknown, preventing any reliable impact assessment', 'La grande majorité des espèces abyssales prélevées reste inconnue, empêchant toute étude d’impact fiable'),
          b('Over eighty percent of metal nodules have already been exhausted commercially', 'Plus de quatre-vingts pour cent des nodules métalliques ont déjà été extraits'),
          b('Recent expeditions proved deep-sea mining leaves abyssal ecosystems undamaged', 'Les dernières campagnes ont prouvé l’innocuité totale de l’extraction abyssale'),
          b('Deep-sea biodiversity consists exclusively of well-catalogued coastal species', 'La biodiversité abyssale se compose uniquement d’espèces côtières déjà connues'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('80% unknown abyssal species ("quatre-vingts pour cent… inconnues") makes serious environmental impact assessment currently impossible.', 'L’ignorance sur près de quatre-vingts pour cent des espèces empêche toute évaluation d’impact sérieuse.'),
        },
      ),
      hear(
        'Spécialiste monétaire : L’introduction d’une monnaie numérique de banque centrale offrirait aux citoyens un moyen de paiement public gratuit et résilient en cas de panne des réseaux privés. Néanmoins, en période de crise bancaire, la tentation de transférer massivement ses dépôts commerciaux vers ce portefeuille public sûr risquerait d’assécher brutalement le crédit accordé aux entreprises locales.',
        b('What systemic risk worries the monetary specialist during a banking crisis?', 'Quel risque systémique inquiète le spécialiste monétaire en période de crise bancaire ?'),
        [
          b('Mass deposit flight into public digital wallets could starve commercial banks of funds for business loans', 'Un transfert massif des dépôts vers le portefeuille public pourrait assécher le crédit aux entreprises'),
          b('Central bank digital currency would fail during private payment network outages', 'La monnaie numérique publique tomberait toujours en panne avec les réseaux privés'),
          b('Local businesses would receive excessive credit while commercial deposits doubled', 'Les entreprises recevraient trop de crédits grâce à un doublement des dépôts'),
          b('Citizens would pay higher transaction fees than on private commercial cards', 'Les citoyens paieraient des frais plus élevés que sur les cartes privées'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('Contrast peacetime benefit (free resilient backup) with crisis risk ("assécher brutalement le crédit" via mass deposit flight from commercial banks).', 'Avantage technique hors crise contre risque d’assèchement du crédit aux entreprises en cas de fuite des dépôts.'),
        },
      ),
      hear(
        'Agronome : Subventionner le goutte-à-goutte devait mécaniquement économiser un tiers de l’eau agricole dans la vallée. Paradoxalement, les prélèvements totaux n’ont pas baissé : rassurés par l’efficacité par hectare, de nombreux exploitants ont remplacé le blé sec par du maïs irrigué ou agrandi leurs surfaces cultivées, illustrant un classique effet rebond.',
        b('Why did total valley water extraction fail to drop after drip-irrigation subsidies?', 'Pourquoi les prélèvements d’eau n’ont-ils pas diminué malgré les subventions au goutte-à-goutte ?'),
        [
          b('Farmers shifted to thirstier irrigated crops and expanded planted acreage (rebound effect)', 'Les exploitants ont planté des cultures plus gourmandes et étendu leurs surfaces (effet rebond)'),
          b('Drip irrigation wasted thirty percent more water per hectare than open sprinklers', 'Le goutte-à-goutte a gaspillé un tiers d’eau supplémentaire par hectare'),
          b('Most valley farmers refused the subsidy and kept growing dryland wheat only', 'La majorité des fermes a refusé la subvention et gardé uniquement le blé sec'),
          b('Total planted farmland shrank sharply after subsidies took effect', 'Les surfaces cultivées totales ont fortement reculé après les aides'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('"Paradoxalement" + "effet rebond": higher per-hectare efficiency encouraged thirstier corn and expanded acreage, cancelling net savings.', 'Paradoxe de l’effet rebond : efficacité à l’hectare mais bascule vers le maïs irrigué et hausse des surfaces.'),
        },
      ),
      hear(
        'Physicien quantique : Promettre tous les six mois un ordinateur quantique universel confond prototypes de laboratoire et machines industrielles. Sans progrès décisif sur la correction d’erreurs à grande échelle, exigeant des milliers de qubits physiques pour un seul qubit logique fiable, les applications pharmaceutiques générales attendront au moins une décennie.',
        b('What critical bottleneck currently delays practical industrial quantum computing?', 'Quel verrou technique retarde aujourd’hui les applications industrielles du calcul quantique ?'),
        [
          b('Scaling error correction, which still needs thousands of physical qubits per reliable logical qubit', 'La correction d’erreurs à grande échelle exigeant des milliers de qubits physiques par qubit logique fiable'),
          b('Lack of press announcements about upcoming universal quantum breakthroughs', 'Le manque d’annonces médiatiques sur l’arrivée imminente d’ordinateurs universels'),
          b('Pharmaceutical labs refusing to test reliable logical qubits over the past decade', 'Le refus des laboratoires pharmaceutiques d’utiliser des qubits logiques fiables'),
          b('Physical qubits requiring zero error correction inside industrial data centers', 'L’absence de tout besoin de corriger les erreurs sur les machines industrielles'),
        ],
        {
          voice: 'm',
          timer: 50,
          explain: b('"Sans progrès décisif sur la correction d’erreurs à grande échelle" isolates the exact engineering barrier holding back pharma apps for 10+ years.', 'Le verrou réside dans la correction d’erreurs à grande échelle (milliers de qubits physiques pour un logique).'),
        },
      ),
      hear(
        'Analyste énergie : Selon certains discours, la fusion nucléaire rendrait vite superflue la modernisation du réseau électrique actuel. Or, même si les prototypes franchissent les verrous physiques d’ici vingt ans, cette filière, déployée plus tard encore à grande échelle, ne saurait nous dispenser ni des batteries ni des lignes à haute tension immédiates.',
        b('Capstone check: what strategic error does the energy analyst warn against?', 'Synthèse : contre quelle erreur stratégique l’analyste énergétique met-elle en garde ?'),
        [
          b('Delaying immediate grid upgrades and battery storage while waiting decades for commercial fusion', 'Retarder le stockage et le renforcement immédiat du réseau en misant sur la fusion lointaine'),
          b('Upgrading high-voltage transmission lines before commercial nuclear fusion arrives', 'Moderniser dès aujourd’hui les lignes à haute tension avant l’arrivée de la fusion'),
          b('Assuming nuclear fusion prototypes have already solved every physical barrier', 'Croire que les prototypes de fusion ont déjà résolu tous les verrous physiques'),
          b('Deploying battery storage alongside high-voltage grid reinforcements immediately', 'Déployer ensemble batteries de stockage et renforcement du réseau électrique'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('Through the incise ("même en supposant… commerciale"), the main spine ("ne saurait nous dispenser ni du stockage ni du renforcement immédiat") warns against postponing urgent grid work.', 'Par-delà l’incise temporelle, la thèse refuse de reporter stockage et lignes haute tension en attendant la fusion.'),
        },
      ),
      gap(
        P.completeText,
        'En écoute C1, suivez le verrou technique après « ___ », identifiez l’___ rebond lorsque l’efficacité accroît la demande, et maintenez la phrase principale par-delà l’___ .',
        [['sans'], ['effet'], ['incise']],
        {
          choices: [
            ['sans', 'grâce', 'malgré'],
            ['effet', 'devis', 'lapsus'],
            ['incise', 'erreur', 'prime'],
          ],
          explain: b('Prerequisite negation (sans), Jevons rebound effect (effet rebond), and parenthetical clause (incise).', 'Condition bloquante (« sans »), « effet rebond » et « incise ».'),
        },
      ),
      ord(
        P.order,
        'Ce progrès technique ne saurait dispenser le réseau d’une modernisation immédiate.',
        {
          tr: b('This technical progress cannot spare the grid an immediate upgrade.', 'Ce progrès technique ne saurait dispenser le réseau d’une modernisation immédiate.'),
          extra: ['jamais'],
          explain: b('Formal C1 negation ne saurait + infinitive (dispenser A de B).', 'Tournure soutenue C1 : ne saurait dispenser… de…'),
        },
      ),
      conj(
        'prévaloir',
        b('Present tense (prevailing over rival arguments or forces)', 'Présent (l’emporter sur une autre considération)'),
        [
          ['je', 'prévaux'],
          ['tu', 'prévaux'],
          ['il / elle', 'prévaut'],
          ['nous', 'prévalons'],
          ['vous', 'prévalez'],
          ['ils / elles', 'prévalent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like valoir: -x, -x, -t in singular (prévaux, prévaut), regular -ons / -ez / -ent in plural (ils prévalent).', 'Comme valoir : je prévaux, il prévaut, puis nous prévalons, ils prévalent.'),
        },
      ),
      dict(
        'Paradoxalement, l’efficacité technique accrue n’a réduit ni les surfaces ni les prélèvements.',
        {
          voice: 'm2',
          hint: b('Watch acute and grave accents in prélèvements, plus feminine accrue matching efficacité.', 'Accents de prélèvements et accord féminin accrue avec efficacité.'),
        },
      ),
    ],
    [
      b('Trace causal mechanisms closely in C1 clips: rebound effects occur when higher efficiency lowers unit cost and drives total usage up.', 'Repérez l’effet rebond quand un gain d’efficacité unitaire pousse à consommer ou produire davantage au total.'),
      b('Spot upstream dependencies ("produits chimiques", "machines de gravure") that limit headlines claiming instant self-sufficiency.', 'Distinguez assemblage final et maillons amont irremplaçables pour éviter les illusions d’autonomie.'),
      b('When an answer mixes a 20-year technological horizon with urgent immediate needs, preserve both time scales accurately.', 'Ne confondez jamais promesse technologique à vingt ans et impératif d’investissement immédiat.'),
      b('On 2026 TEF CO, zero negative marking rewards disciplined elimination across all 40 tunnel items.', 'Zéro pénalité au TEF CO 2026 : gardez calme et méthode du premier au dernier extrait.'),
    ],
    [
      ['un effet rebond', b('rebound effect offsetting efficiency gains', 'hausse d’usage annulant l’économie unitaire attendue')],
      ['un verrou technique', b('engineering bottleneck / unresolved barrier', 'obstacle technologique bloquant l’étape suivante')],
      ['assécher le crédit', b('to dry up / choke off lending', 'priver banques et entreprises de financements')],
      ['ne saurait dispenser de', b('cannot relieve / exempt from doing', 'ne peut en aucun cas éviter d’accomplir')],
      ['superflu', b('unnecessary / redundant', 'devenu inutile dont on peut se passer')],
    ],
  ),
];

export default lessons;
