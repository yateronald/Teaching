import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C1 on the TEF (NCLC 9–10), reading and listening items rarely state praise or criticism bluntly. Train your eye and ear to catch implied disappointment, dry editorial irony, subtle register mismatches, and flawed causal logic fast under strict exam timing.',
    'Au niveau C1 du TEF (NCLC 9–10), les épreuves de compréhension ne formulent presque jamais louanges ou critiques de front. Apprenez à repérer en quelques secondes la réserve implicite, l’ironie sèche, les ruptures de registre et les failles logiques sous contrainte de temps.',
  ),
  outcomes: [
    b('Decode polite French euphemisms and understated criticism in C1 press articles', 'Décoder litotes, euphémismes polis et critiques voilées dans la presse C1'),
    b('Recognise antiphrasis, dry irony, and register clashes without misreading tone', 'Identifier antiphrases, ironie et décalages de registre sans contresens'),
    b('Catch logical leaps, unstated assumptions, and false causality in fast TEF texts', 'Repérer sauts logiques, sous-entendus et fausses causalités en lecture rapide'),
    b('Respond crisply to implied traps in C1 oral exchange and analytical writing', 'Répondre avec finesse aux pièges implicites à l’oral comme à l’écrit C1'),
  ],
};

const DOC_EVAL: Doc = {
  look: 'article',
  title: b('Chronique économique – Un bilan en demi-teinte', 'Chronique économique – Un bilan pour le moins contrasté'),
  text: 'Présenté il y a deux ans comme le remède souverain contre la désertification commerciale, le plan « Cœur de Ville » suscite aujourd’hui une adhésion nettement plus mesurée. Si les façades rénovées flattent l’œil des passants, force est de constater que la fréquentation des boutiques indépendantes peine à décoller et que les baux vacants demeurent légion dès qu’on s’éloigne de l’artère principale.',
};

const DOC_IRONY: Doc = {
  look: 'article',
  title: b('Billet d’humeur – Une ponctualité toute relative', 'Billet d’humeur – Une ponctualité exemplaire'),
  text: 'Saluons comme il se doit la prouesse du consortium ferroviaire : après six ans d’études et deux reports budgétaires, la nouvelle ligne régionale ouvrira finalement ses portes avec seulement quarante-deux mois de retard et un tiers des dessertes promises. On comprend sans peine que la direction se félicite hier encore d’un « calendrier globalement maîtrisé ».',
};

const DOC_LOGIC: Doc = {
  look: 'article',
  title: b('Tribune – Travail hybride et créativité', 'Tribune – Travail hybride : corrélation hâtive'),
  text: 'Une enquête interne menée dans une agence de publicité révèle que les équipes revenues cinq jours sur cinq au bureau ont déposé davantage de brevets de campagne l’an dernier que celles restées en mode hybride. Plusieurs commentateurs en concluent aussitôt que la présence physique stimule automatiquement l’imagination — en oubliant de préciser que la direction avait justement confié tous les grands comptes clients aux équipes présentes sur place.',
};

const C = 'tef2-c1-fast-inference';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef2-c1-implied-criticism', 'tef2-c1-critique-implicite'],
    b('Decoding implied criticism & litote', 'Décoder critique implicite et litote'),
    b('Read beneath diplomatic French understatement to pinpoint an author’s true verdict.', 'Lire au-delà de l’euphémisme français pour identifier le verdict réel de l’auteur.'),
    [
      b('Translate diplomatic markers (un bilan contrasté, peine à convaincre) into clear intent', 'Traduire les formules feutrées (bilan contrasté, peine à convaincre) en avis réel'),
      b('Distinguish partial praise from overall scepticism in C1 press extracts', 'Distinguer concession esthétique de façade et scepticisme de fond'),
      b('Avoid literal-meaning distractors in TEF Compréhension Écrite C1 items', 'Déjouer les distracteurs littéraux en compréhension écrite C1'),
    ],
    13,
    [
      exam(
        b('Why TEF C1 tests understatement (la litote)', 'Pourquoi le TEF C1 teste l’art de la litote'),
        b(
          'In TEF Reading and Listening C1 items, an editorial writer rarely writes *« Ce projet est un échec complet »*. Instead, French journalism expresses severe doubt via **measured understatement**: **pour le moins contrasté**, **laisse perplexe**, **peine à convaincre**, **demeure sujet à caution**. Every word softens the blow while pointing to failure.',
          'Dans les épreuves C1 du TEF, un chroniqueur écrit rarement *« Ce projet est un échec total »*. Le français soutenu exprime une vive critique par la **litote** : **pour le moins contrasté**, **laisse perplexe**, **peine à convaincre**, **demeure sujet à caution**. La forme est courtoise, mais le jugement reste sévère.',
        ),
      ),
      card(
        b('Decoding the 5 classic French editorial euphemisms', 'Cinq euphémismes éditoriaux à décoder'),
        b(
          '• **Un bilan en demi-teinte / contrasté** = mostly disappointing despite one cosmetic positive.\n• **Accueilli avec circonspection** = received with strong scepticism.\n• **Peine à tenir ses promesses** = is failing to deliver promised results.\n• **Appelle de sérieuses réserves** = raises major objections.\n• **Flatter l’œil** = looks nice superficially without fixing the core issue.',
          '• **Un bilan en demi-teinte / contrasté** = globalement décevant malgré un aspect positif de surface.\n• **Accueilli avec circonspection** = reçu avec méfiance et doute.\n• **Peine à tenir ses promesses** = n’atteint pas les objectifs annoncés.\n• **Appelle de sérieuses réserves** = soulève de fortes critiques.\n• **Flatter l’œil** = séduire en apparence sans résoudre le fond.',
        ),
      ),
      flash(
        b('C1 understatement & judgement vocabulary', 'Lexique de la réserve et de l’implicite C1'),
        [
          ['pour le moins contrasté', b('decidedly mixed / underwhelming', 'nettement plus mitigé qu’annoncé')],
          ['accueilli avec circonspection', b('met with wariness / scepticism', 'reçu avec prudence et doute')],
          ['peiner à décoller', b('to struggle to take off', 'tarder à donner des résultats')],
          ['demeurer légion', b('to remain widespread / numerous', 'rester encore très nombreux')],
          ['sujet à caution', b('questionable / dubious', 'peu fiable, discutable')],
        ],
      ),
      doc(
        DOC_EVAL,
        b('What is the columnist’s true assessment of the « Cœur de Ville » plan?', 'Quel est le jugement véritable du chroniqueur sur le plan « Cœur de Ville » ?'),
        [
          b('It improved outward appearance on the main street, yet failed to revive independent shops overall.', 'Il a embelli la rue principale en surface, mais échoue à relancer réellement le commerce local.'),
          b('It completely solved commercial vacancy across the entire city centre.', 'Il a totalement résorbé les locaux vacants dans l’ensemble du centre-ville.'),
          b('Shopkeepers enthusiastically support extending the plan for ten more years.', 'Les commerçants applaudissent sans réserve la prolongation du plan.'),
          b('Renovated facades are ugly and discourage passers-by from walking downtown.', 'Les façades rénovées déplaisent aux passants et les font fuir.'),
        ],
        {
          explain: b('« Si les façades flattent l’œil… force est de constater que la fréquentation peine à décoller » contrasts cosmetic charm with commercial failure.', 'La concession initiale sur les façades prépare le constat critique sur les commerces et baux vacants.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The reform raises serious doubts and has not persuaded observers.', 'La réforme suscite de vifs doutes et ne parvient pas à convaincre.'),
          b('Everyone eagerly welcomed the reform with cautious gratitude.', 'Tout le monde a accueilli la réforme avec reconnaissance.'),
          b('The committee lacked enough time to read the reform closely.', 'Le comité n’a pas eu le temps de lire le texte en détail.'),
          b('The reform succeeded faster than even its authors hoped.', 'La réforme a réussi plus vite que prévu par ses auteurs.'),
        ],
        {
          fr: 'Dans un article C1, que sous-entend : « Présentée comme historique, la réforme a été accueillie avec une certaine circonspection et peine à convaincre » ?',
          explain: b('« Avec une certaine circonspection » + « peine à convaincre » signals clear rejection or disbelief behind polite phrasing.', '« Circonspection » et « peine à convaincre » traduisent une nette défiance polie.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un remède souverain', b('a cure-all / miracle solution', 'solution présentée comme infaillible')],
          ['flatter l’œil', b('to look appealing on the surface', 'plaire visuellement sans prouver le fond')],
          ['une adhésion mesurée', b('lukewarm / guarded support', 'soutien faible et réservé')],
          ['sujet à caution', b('open to doubt / unreliable', 'qui mérite d’être mis en doute')],
        ],
      ),
      sort(
        b('Sort each phrase by its implied attitude: Positive endorsement or Sceptical / Critical.', 'Classez chaque formule selon l’attitude implicite : favorable ou sceptique / critique.'),
        [b('Genuine endorsement', 'Soutien réel'), b('Implied criticism', 'Critique implicite')],
        [
          ['Ce dispositif a pleinement tenu ses promesses.', 0],
          ['Cette annonce laisse plus d’un observateur perplexe.', 1],
          ['Le projet suscite un engouement unanime.', 0],
          ['L’efficacité de la mesure reste encore à démontrer.', 1],
          ['Les résultats apparaissent pour le moins en demi-teinte.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Si l’inauguration a ___ l’œil des élus, les résultats chiffrés demeurent sujets à ___ : la fréquentation ___ encore à convaincre les commerçants.',
        [['flatté'], ['caution'], ['peine']],
        {
          choices: [
            ['flatté', 'heurté', 'oublié'],
            ['caution', 'réussite', 'certitude'],
            ['peine', 'réussit', 'court'],
          ],
          explain: b('flatter l’œil; sujet à caution; peiner à convaincre.', 'Trois collocations idiomatiques du commentaire nuancé : flatter l’œil, sujet à caution, peiner à convaincre.'),
        },
      ),
      ord(
        P.order,
        'L’efficacité réelle de ce dispositif demeure encore sujette à caution.',
        {
          tr: b('The real effectiveness of this scheme still remains open to question.', 'L’efficacité réelle de ce dispositif demeure encore sujette à caution.'),
          extra: ['unanime'],
          explain: b('L’efficacité réelle de ce dispositif + demeure encore + sujette à caution (agreement with efficacité f.).', 'Accord féminin « sujette à caution » avec « L’efficacité ».'),
        },
      ),
    ],
    [
      b('Whenever a C1 sentence starts with « Si [positive point]…, force est de constater que… », the real thesis comes in the second half.', 'Dès qu’une phrase C1 commence par « Si [aspect positif]…, force est de constater que… », la vraie critique suit dans la seconde moitié.'),
      b('Learn high-frequency litotes: en demi-teinte, sujet à caution, peine à convaincre, avec circonspection.', 'Retenez les litotes clés : en demi-teinte, sujet à caution, peine à convaincre, avec circonspection.'),
      b('Never mistake polite wording for praise in TEF C1 comprehension.', 'Ne prenez jamais la courtoisie stylistique pour une approbation en compréhension C1.'),
    ],
    [
      ['la circonspection', b('wariness / guarded caution', 'prudence mêlée de doute')],
      ['en demi-teinte', b('mixed / lukewarm', 'mitigé, ni franc succès ni franc échec')],
      ['sujet à caution', b('questionable / dubious', 'discutable, peu sûr')],
      ['légion (demeurer légion)', b('very numerous', 'en très grand nombre')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef2-c1-irony-and-register', 'tef2-c1-ironie-et-registre'],
    b('Spotting dry irony & register shifts', 'Démasquer ironie sèche et ruptures de registre'),
    b('Detect antiphrasis, mocking quotation marks, and register mismatches instantly in TEF C1 passages.', 'Repérer aussitôt antiphrases, guillemets ironiques et décalages de registre dans les textes C1 du TEF.'),
    [
      b('Spot French antiphrasis (praise words paired with damning numbers)', 'Repérer l’antiphrase (mots laudatifs associés à des chiffres accablants)'),
      b('Interpret distancing quotation marks (« calendrier maîtrisé ») accurately', 'Interpréter justement les guillemets de mise à distance'),
      b('Identify colloquial, standard, and elevated register clashes in C1 questions', 'Repérer les ruptures de registre (familier / courant / soutenu) au C1'),
    ],
    13,
    [
      trap(
        b('The literal-reading trap on ironic French columns', 'Le piège du sens littéral face à l’ironie française'),
        b(
          'In French opinion columns (*billets d’humeur*), writers often open with **mocking praise**—*« Saluons comme il se doit cette prouesse… »*—followed immediately by **absurd delays or failed numbers** (*quarante-deux mois de retard*). Look for three alarms: **overblown praise** (*prouesse, exemplaire*), **contrast markers** (*avec seulement…*), and **scare quotes** (*« maîtrisé »*).',
          'Dans les billets d’humeur français, l’auteur ouvre souvent par un **éloge feint** — *« Saluons comme il se doit cette prouesse… »* — suivi aussitôt de **chiffres accablants** (*quarante-deux mois de retard*). Guettez trois indices : **hyperbole laudative**, **adverbes restrictifs** (*avec seulement…*) et **guillemets de distance** (*« maîtrisé »*).',
        ),
      ),
      culture(
        b('Register precision in Canada, Québec & France', 'Justesse du registre au Québec, au Canada et en France'),
        b(
          'TEF C1 tests whether you recognise **register clashes**: slipping a familiar idiom (*avoir du front tout le tour de la tête*, *être dans le jus*, *se planter royalement*) inside an institutional report creates deliberate comic contrast or signals an unacceptable stylistic slip in formal writing.',
          'Le TEF C1 vérifie votre sensibilité aux **écarts de registre** : glisser une expression familière (*être dans le jus*, *se planter*, *un truc bancal*) au cœur d’un communiqué administratif crée soit un contraste humoristique voulu, soit une faute de style sanctionnée à l’écrit.',
        ),
      ),
      flash(
        b('Irony & register signal words', 'Marqueurs d’ironie et de registre C1'),
        [
          ['une prouesse (ironique)', b('a “feat” (mocking praise)', 'exploit tourné en dérision')],
          ['comme il se doit', b('as is fitting / duly (often ironic)', 'comme il convient (souvent ironique)')],
          ['on comprend sans peine que', b('one can scarcely wonder why (dry)', 'il est aisé de comprendre (ironique)')],
          ['se féliciter de', b('to congratulate oneself on', 's’attribuer un succès, parfois abusivement')],
          ['un décalage de registre', b('a register mismatch', 'rupture entre ton familier et cadre officiel')],
        ],
      ),
      doc(
        DOC_IRONY,
        b('What tone does the author adopt in DOC_IRONY?', 'Quel ton l’auteur adopte-t-il dans ce billet d’humeur ?'),
        [
          b('Caustic irony mocking a severely delayed, scaled-back rail project.', 'Une ironie mordante moquant un projet très en retard et amputé.'),
          b('Sincere admiration for engineers who completed the line on time.', 'Une admiration sincère pour la ponctualité exemplaire du chantier.'),
          b('Neutral technical reporting free of any personal judgment.', 'Un compte rendu technique neutre dépourvu de tout jugement.'),
          b('Relief that only one-third of trains were ultimately cancelled.', 'Un soulagement de voir que seulement un tiers des trains circulent.'),
        ],
        {
          explain: b('Praising a « prouesse » with 42 months’ delay and only 1/3 of services + quote-marked « maîtrisé » is pure antiphrasis.', 'L’éloge (« prouesse », « exemplaire ») opposé aux 42 mois de retard et au tiers des dessertes relève de l’antiphrase pure.'),
        },
      ),
      mc(
        P.best,
        [
          'L’auteur tourne en dérision l’autosatisfaction des dirigeants face à un fiasco manifeste.',
          'L’auteur valide la déclaration officielle selon laquelle le calendrier a été respecté.',
          'L’auteur estime que quarante-deux mois de retard restent raisonnables pour un tel projet.',
          'L’auteur conseille aux voyageurs de féliciter personnellement le consortium.',
        ],
        {
          fr: 'Pourquoi l’auteur met-il l’expression « calendrier globalement maîtrisé » entre guillemets ?',
          explain: b('Distancing quotes signal the speaker rejects the consortium’s self-congratulatory spin.', 'Les guillemets marquent la distance critique face à l’autosatisfaction de la direction.'),
        },
      ),
      sort(
        b('Sort each sentence by register: Elevated C1 / Institutional or Familiar / Casual clash.', 'Classez chaque phrase : registre soutenu C1 ou familier / décalé.'),
        [b('Sustained C1 / Institutional', 'Registre soutenu C1'), b('Familiar / Register clash', 'Familier / Décalage')],
        [
          ['Le conseil s’étonne d’un calendrier pour le moins élastique.', 0],
          ['Franchement, le chantier s’est complètement planté sur toute la ligne.', 1],
          ['Ces retards à répétition suscitent l’exaspération légitime des usagers.', 0],
          ['On dirait qu’ils ont bricolé le budget sur un coin de table.', 1],
          ['La direction maintient pourtant une communication résolument optimiste.', 0],
        ],
      ),
      gap(
        P.completeText,
        'En qualifiant un retard de trois ans de « léger contretemps », le porte-parole manie l’___ avec audace, provoquant l’___ ironique des chroniqueurs qui dénoncent ce ___ entre discours et réalité.',
        [['euphémisme'], ['hilarité'], ['décalage']],
        {
          choices: [
            ['euphémisme', 'accord', 'hommage'],
            ['hilarité', 'obéissance', 'absence'],
            ['décalage', 'calendrier', 'succès'],
          ],
          explain: b('euphémisme = understatement; hilarité = derisive amusement; décalage = gap between spin and reality.', 'Euphémisme, hilarité ironique et décalage entre discours et réalité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’antiphrase', b('saying the opposite for irony', 'dire le contraire de ce qu’on pense par ironie')],
          ['l’autosatisfaction', b('smug self-congratulation', 'contentement excessif de soi-même')],
          ['mordant(e)', b('biting / sharp (of satire)', 'vif et piquant dans la critique')],
          ['un contretemps', b('a minor hiccup / setback', 'incident imprévu (souvent minimisé)')],
        ],
      ),
    ],
    [
      b('Whenever hyperbole (« prouesse », « exemplaire ») meets bad facts or numbers, expect antiphrasis.', 'Dès qu’un éloge hyperbolique (« prouesse », « exemplaire ») côtoie des faits accablants, lisez-y une antiphrase.'),
      b('Spot distancing guillemets « … » used to mock official spin without explicit condemnation.', 'Repérez les guillemets de mise à distance utilisés pour dénoncer la langue de bois.'),
      b('Keep formal C1 writing free of sudden familiar idioms unless quoting irony intentionally.', 'Préservez l’homogénéité du registre soutenu en évitant les glissements familiers involontaires.'),
    ],
    [
      ['l’antiphrase', b('ironic inversion of meaning', 'figure consistant à dire l’inverse par ironie')],
      ['l’autosatisfaction', b('self-congratulation', 'fait de se féliciter soi-même')],
      ['mordant', b('biting / scathing', 'caustique, piquant')],
      ['un fiasco', b('a complete flop / fiasco', 'échec retentissant')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef2-c1-logique-et-synthese-c1', 'tef2-c1-logique-et-synthese-c1-fr'],
    b('Catching logical gaps & fast synthesis', 'Débusquer failles logiques et synthétiser vite'),
    b('Spot confounded variables and false causality in TEF C1 passages, parry tricky oral follow-ups, and draft a crisp rebuttal.', 'Repérer biais de sélection et fausses causalités dans les textes C1, répondre à une relance orale et rédiger une réfutation sèche.'),
    [
      b('Identify correlation-vs-causation traps and selection bias in argumentative texts', 'Détecter confusion entre corrélation et causalité et biais de sélection'),
      b('Spot the single unstated premise connecting two claims in fast C1 reading', 'Dégager rapidement le présupposé implicite d’un raisonnement C1'),
      b('Parry a loaded inference trap in oral dialogue and write a 95–130 word C1 rebuttal', 'Déjouer un piège logique à l’oral et rédiger une critique méthodologique de 95 à 130 mots'),
    ],
    13,
    [
      exam(
        b('How TEF C1 tests logical reasoning in 60 seconds', 'Comment le TEF C1 teste la logique en 60 secondes'),
        b(
          'High-band TEF Reading and Listening questions frequently present a short study or editorial claim with a **hidden flaw**: **biais de sélection** (the sample wasn’t comparable), **causalité inversée**, or **extrapolation abusive** (treating one firm as universal proof). Read the final clause (`en oubliant de préciser que…`) first—it almost always holds the key!',
          'Les questions C1 du TEF présentent souvent une étude ou une tribune marquée par une **faille logique** : **biais de sélection**, **causalité inversée** ou **généralisation abusive**. Repérez aussitôt les incises finales (`en oubliant de préciser que…`, `encore eût-il fallu comparer…`) : elles livrent la clé du piège !',
        ),
      ),
      doc(
        DOC_LOGIC,
        b('Why does DOC_LOGIC reject the commentators’ conclusion about on-site creativity?', 'Pourquoi la tribune remet-elle en cause la conclusion des commentateurs sur la créativité au bureau ?'),
        [
          b('On-site teams received all major client accounts, distorting the comparison.', 'Les équipes présentes sur place avaient justement reçu tous les grands comptes, faussant la comparaison.'),
          b('The agency prohibited hybrid workers from submitting campaign ideas.', 'L’agence interdisait aux salariés hybrides de proposer des idées de campagne.'),
          b('Patents registered in advertising are unrelated to team creativity.', 'Les brevets publicitaires n’ont aucun rapport avec la créativité des équipes.'),
          b('Hybrid workers refused to return five days a week due to commute times.', 'Les travailleurs hybrides refusaient de revenir cinq jours par semaine.'),
        ],
        {
          explain: b('Because management assigned major accounts to on-site teams, their higher output reflects project allocation, not office magic.', 'La répartition préalable des grands comptes crée un biais de sélection qui invalide le lien causal.'),
        },
      ),
      flash(
        b('C1 critical-reasoning vocabulary', 'Vocabulaire de l’analyse logique C1'),
        [
          ['un biais de sélection', b('selection bias', 'déséquilibre initial des groupes comparés')],
          ['confondre corrélation et causalité', b('to confuse correlation with causation', 'prendre une coïncidence pour une cause directe')],
          ['une extrapolation abusive', b('an unwarranted extrapolation', 'généralisation excessive d’un cas isolé')],
          ['un raccourci hâtif', b('a hasty shortcut / leap', 'conclusion tirée trop vite sans preuve')],
          ['infirmer une hypothèse', b('to refute / disprove a hypothesis', 'montrer qu’une supposition est fausse')],
        ],
      ),
      mc(
        P.best,
        [
          'L’étude compare des équipes aux portefeuilles incomparables, ce qui rend toute conclusion sur l’effet du présentiel méthodologiquement fragile.',
          'Cette enquête prouve définitivement que le travail au bureau multiplie l’imagination par deux.',
          'Il faudrait donc obliger toutes les agences du pays à interdire le télétravail dès lundi.',
          'Les commentateurs ont raison parce que les chiffres annuels d’une entreprise ne mentent jamais.',
        ],
        {
          fr: 'Quelle synthèse critique résume le mieux la faille logique de DOC_LOGIC ?',
          explain: b('Incomparable portfolios (« portefeuilles incomparables ») invalidate any causal claim about in-office creativity.', 'Comparer des portefeuilles dissemblables rend la conclusion fragile sur le plan méthodologique.'),
        },
      ),
      gap(
        P.completeText,
        'Tirer une règle universelle d’une seule agence constitue une ___ abusive ; de surcroît, négliger la répartition préalable des budgets revient à ___ corrélation et ___.',
        [['extrapolation'], ['confondre'], ['causalité']],
        {
          choices: [
            ['extrapolation', 'adhésion', 'citation'],
            ['confondre', 'prouver', 'séparer'],
            ['causalité', 'ironie', 'ponctualité'],
          ],
          explain: b('extrapolation abusive; confondre corrélation et causalité.', 'Collocations exactes de la critique scientifique et logique au niveau C1.'),
        },
      ),
      ord(
        P.order,
        'Ce raccourci hâtif passe sous silence un biais de sélection majeur.',
        {
          tr: b('This hasty shortcut overlooks a major selection bias.', 'Ce raccourci hâtif passe sous silence un biais de sélection majeur.'),
          extra: ['donc'],
          explain: b('Ce raccourci hâtif + passe sous silence + un biais de sélection majeur.', '« Passer sous silence » = omettre volontairement ou négliger un point essentiel.'),
        },
      ),
      dlg(
        b('TEF Oral Section B C1 – Dismantling a biased study', 'TEF Oral C1 – Démonter une étude biaisée'),
        b('A colleague cites the agency survey from DOC_LOGIC to demand ending hybrid work at your firm. Dismantle the claim calmly with C1 precision.', 'Un collègue s’appuie sur l’enquête de la tribune pour exiger la fin du télétravail. Démontez son argument avec calme et précision C1.'),
        [['Collègue', 'm'], ['Vous', 'f2']],
        [
          [0, 'Les chiffres parlent d’eux-mêmes : les équipes présentes cinq jours sur cinq ont créé plus de campagnes ! Le télétravail tue la créativité.', 'The numbers speak for themselves: five-day on-site teams created more campaigns! Remote work kills creativity.'],
          [1, {
            options: [
              'Attention au raccourci : ces équipes géraient déjà les plus gros clients dès le départ. On compare donc des missions incomparables plutôt que l’effet réel du bureau.',
              'Tu n’as rien compris aux statistiques, ce sondage est complètement faux !',
              'C’est vrai que le bureau est génial, mais j’aime bien rester chez moi le vendredi.',
            ],
            explain: b('Point calmly to the selection bias (« géraient déjà les plus gros clients ») and invalidate the comparison without hostility.', 'Démontez le biais de sélection avec rigueur et sang-froid.'),
          }],
          [0, 'Peut-être, mais comment nier qu’on échange mieux en personne autour d’une table ?', 'Maybe, yet how can you deny people brainstorm better face-to-face around a table?'],
          [1, {
            options: [
              'Là-dessus, je te rejoins : les séances collectives gagnent à se tenir en présentiel. Encore faut-il réserver les jours au bureau à ces temps créatifs plutôt que d’imposer cinq jours rigides pour des tâches individuelles.',
              'Justement, je pense qu’il faut aussi supprimer toutes les réunions en personne.',
              'Finalement, chacun n’a qu’à travailler comme il préfère sans aucune règle.',
            ],
            explain: b('Smart C1 synthesis: concede the real value of in-person brainstorming, then tailor presence to purpose rather than rigid attendance.', 'Synthèse C1 habile : concéder la valeur du collectif pour cibler la présence sur les temps créatifs.'),
          }],
        ],
      ),
      write(
        b('Capstone: Write a concise C1 methodological critique (95–130 words)', 'Défi final : rédiger une critique méthodologique C1 (95–130 mots)'),
        b('Write a sharp 95–130 word analytical paragraph critiquing the flawed conclusion drawn from DOC_LOGIC: name both logical traps (selection bias in client allocation + hasty generalisation from one agency), separate correlation from causation, and recommend how a fair comparison ought to be structured.', 'Rédigez un paragraphe analytique percutant (95–130 mots) démontant la conclusion hâtive tirée de l’enquête sur le travail hybride : relevez les deux failles (biais d’attribution des comptes et généralisation abusive), distinguez corrélation et causalité, et précisez les conditions d’une comparaison rigoureuse.'),
        95,
        130,
        [
          b('Explicitly identifies selection bias and unwarranted extrapolation', 'Identifie explicitement le biais de sélection et la généralisation abusive'),
          b('Uses C1 analytical vocabulary (corréler, infirmer, passer sous silence, encore faudrait-il)', 'Emploie un lexique analytique C1 exact et soutenu'),
          b('Recommends a fair test condition within 95–130 words', 'Propose un protocole de comparaison équitable entre 95 et 130 mots'),
        ],
        'Conclure de cette enquête interne que le présentiel stimule mécaniquement la créativité procède d’un raccourci hâtif. D’une part, l’échantillon souffre d’un biais de sélection manifeste : puisque les grands comptes clients ont été attribués en amont aux équipes présentes sur place, leur volume supérieur de campagnes reflète d’abord l’ampleur de leurs dossiers et de leurs budgets plutôt que l’influence stimulante du bureau. D’autre part, extrapoler à l’ensemble du secteur publicitaire à partir d’une seule agence confond corrélation ponctuelle et causalité universelle. Encore faudrait-il comparer des équipes chargées de portefeuilles équivalents sur plusieurs trimestres avant d’infirmer l’intérêt créatif du travail hybride.',
        {
          phrases: ['procède d’un raccourci hâtif', 'biais de sélection manifeste', 'confond corrélation ponctuelle et causalité', 'Encore faudrait-il…'],
        },
      ),
    ],
    [
      b('Read qualifying clauses at the end of a C1 paragraph first—they frequently expose selection bias.', 'Lisez avec attention la fin des paragraphes C1 : elle révèle souvent le biais caché.'),
      b('Separate three distinct flaws cleanly: selection bias, hasty extrapolation, and false causality.', 'Distinguez trois pièges classiques : biais de sélection, extrapolation abusive et fausse causalité.'),
      b('Use precise verbs (infirmer, procéder de, passer sous silence) to lift analytical writing to NCLC 9–10.', 'Employez des verbes analytiques précis (infirmer, procéder de, passer sous silence) pour signer un écrit NCLC 9–10.'),
    ],
    [
      ['un biais de sélection', b('selection bias', 'déséquilibre initial dans un échantillon')],
      ['passer sous silence', b('to gloss over / omit', 'taire ou négliger volontairement')],
      ['infirmer', b('to disprove / invalidate', 'démentir par des preuves')],
      ['procéder de', b('to stem from / arise from', 'résulter directement de')],
    ],
  ),
];

export default lessons;
