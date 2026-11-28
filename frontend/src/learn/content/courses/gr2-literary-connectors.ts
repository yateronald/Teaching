import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At the C2 level, elegance lives in rhythm, symmetry, and restraint. Learn to balance parallel clauses with autant… autant and d’autant plus… que, rectify assumptions cleanly with non pas que… mais parce que and loin de, and close arguments with literary poise using tant s’en faut.',
    'Au niveau C2, l’élégance tient à la cadence, à la symétrie et à la retenue. Apprenez à équilibrer deux propositions avec autant… autant et d’autant plus… que, à rectifier un motif avec non pas que… mais parce que et loin de, et à conclure avec justesse grâce à tant s’en faut.',
  ),
  outcomes: [
    b('Build symmetric comparative periods with autant… autant, plus… plus, and d’autant plus… que without pleonasms', 'Construire des périodes symétriques avec autant… autant, plus… plus et d’autant plus… que sans pléonasme'),
    b('Control mood shifts in rectifications: non pas que + subjunctive … mais parce que + indicative', 'Maîtriser les modes dans la rectification : non pas que + subjonctif … mais parce que + indicatif'),
    b('Contrast actions and stances concisely using loin de + infinitive and bien loin que + subjunctive', 'Opposer deux attitudes avec élégance grâce à loin de + infinitif et bien loin que + subjonctif'),
    b('Deploy high-register restriction and litotes (tant s’en faut, il s’en faut de beaucoup, à ceci près que, encore faut-il que)', 'Manier litote et restriction soutenue : tant s’en faut, il s’en faut de beaucoup, à ceci près que, encore faut-il que'),
  ],
};

const C = 'gr2-literary-connectors';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['correlative-symmetry-autant-plus', 'symetrie-correlative-autant-plus'],
    b('Correlative symmetry: autant… autant & d’autant plus', 'Symétrie corrélative : autant… autant et d’autant plus'),
    b('Balance contrasting or proportional ideas in a single rhythmic period without clumsy conjunctions.', 'Équilibrer concession ou proportion dans une même phrase sans conjonction parasite.'),
    [
      b('Contrast two equally valid truths with autant… autant (both indicative)', 'Opposer deux réalités complémentaires avec autant… autant (suivis de l’indicatif)'),
      b('Express proportional correlation cleanly with plus… plus / moins… moins (never *et plus)', 'Exprimer une proportion sans faute avec plus… plus / moins… moins (jamais *et plus)'),
      b('Justify intensity with d’autant plus / d’autant mieux… que', 'Motiver une intensité avec d’autant plus / d’autant mieux… que'),
    ],
    13,
    [
      card(
        b('Balancing two halves like scales: autant… autant & d’autant plus… que', 'Équilibrer deux plateaux : autant… autant et d’autant plus… que'),
        b(
          'High-style French loves **paired symmetries** that unite two clauses without heavy *mais* or *parce que*:\n- **Autant… autant…** (meaning *just as much as… so too…* or *while X is true, Y is equally true*): `Autant ses premiers essais séduisent par leur fougue, autant ce dernier roman déconcerte par sa froideur.` Both verbs take the **indicative**.\n- **Plus… plus… / Moins… moins…**: `Plus l’analyse s’affine, plus les certitudes s’estompent.` (**NEVER** insert *et* or *que* between the two clauses!)\n- **D’autant plus (+ adj/adv/verbe) que…**: intensifies a reason (*all the more so because*): `Ce silence est d’autant plus éloquent qu’il succède à de longs débats.`',
          'La prose C2 affectionne les **corrélations binaires** qui soudent deux mouvements sans lourdeur :\n- **Autant… autant…** oppose ou met en miroir deux constats réels (tous deux à l’**indicatif**) : `Autant le diagnostic paraît lucide, autant le remède laisse sceptique.`\n- **Plus… plus… / Moins… moins…** (sans jamais intercaler *et* ni *que* !) : `Plus le lexique se précise, plus la pensée gagne en relief.`\n- **D’autant plus / d’autant moins… que…** justifie un degré d’intensité : `Ce revers est d’autant plus amer qu’il était prévisible.`',
        ),
        {
          table: {
            head: [b('Correlative pair', 'Corrélation'), b('Function', 'Valeur'), b('Key constraint', 'Contrainte clé')],
            rows: [
              ['Autant P1, autant P2', b('Balanced contrast / parallel', 'Parallèle concessif'), b('No mais; both indicative', 'Pas de mais ; deux indicatifs')],
              ['Plus P1, plus P2', b('Proportional rise', 'Proportion directe'), b('Never insert et or que', 'Jamais et ni que avant le 2e membre')],
              ['d’autant plus (+ adj.) que', b('Reinforced motive', 'Causalité intensifiée'), b('Adverb/adj agrees only if predicative', 'd’autant reste invariable')],
              ['tant… que…', b('Cumulative scope', 'Extension / double cause'), 'Tant par son style que par sa rigueur…'],
            ],
          },
          ex: [
            ['Autant il excelle dans l’improvisation, autant l’exercice écrit lui coûte.', 'As much as he excels at improvisation, the written exercise is a struggle for him.'],
            ['L’hommage fut d’autant mieux accueilli qu’il demeura sobre.', 'The tribute was all the better received because it remained understated.'],
          ],
        },
      ),
      trap(
        b('Avoid three classic C2 symmetry slips', 'Trois fautes à proscrire dans les corrélations'),
        b(
          '1) Never write « *Autant… mais autant…* »: the second **autant** already carries the contrast!\n2) Never write « *Plus on lit, et plus on doute* » in formal prose: use a crisp comma only (**Plus on lit, plus on doute**).\n3) Never confuse **d’autant plus que** (*all the more so since*) with **d’autant que** (*especially as*, introducing a secondary reason after a comma: `Je m’en réjouis, d’autant que l’enjeu était majeur`).',
          '1) N’ajoutez jamais *mais* dans **Autant…, autant…** : la reprise suffit à marquer l’opposition.\n2) Bannissez *et* devant le second terme de **Plus…, plus…** en style soutenu.\n3) Distinguez **d’autant plus (+ adj./adv./verbe) que** (intensité) et **, d’autant que** (raison supplémentaire ajoutée après virgule).',
        ),
      ),
      flash(
        b('Symmetric correlatives', 'Corrélations symétriques C2'),
        [
          ['Autant…, autant…', b('While on the one hand…, on the other…', 'Opposition équilibrée entre deux faits')],
          ['d’autant plus (+ adj.) que', b('all the more (adj.) because', 'Intensité renforcée par une cause')],
          ['d’autant mieux que', b('all the more effectively since', 'Renforce la qualité d’une action')],
          [', d’autant que', b('especially since, all the more so as', 'Ajoute un motif supplémentaire après virgule')],
          ['tant… que…', b('both… and… / as much… as…', 'Réunit deux causes ou deux aspects')],
        ],
      ),
      mc(
        P.best,
        [
          'autant la mise en œuvre déçoit par son amateurisme',
          'mais autant la mise en œuvre déçoit par son amateurisme',
          'autant la mise en œuvre déçoive par son amateurisme',
          'cependant la mise en œuvre déçoit par son amateurisme',
        ],
        {
          fr: 'Autant l’architecture théorique de cet essai force l’admiration, ___.',
          explain: b('Autant… autant pairs two indicative clauses separated only by a comma (no mais, no subjunctive).', 'Autant… autant unit deux indicatifs séparés par une simple virgule, sans mais ni subjonctif.'),
        },
      ),
      gap(
        P.complete,
        'Cette victoire est ___ (d’autant plus / d’autant) remarquable ___ (que / qu’elle) fut acquise dans l’adversité ; ___ (plus / et plus) les obstacles s’accumulaient, ___ (plus / et plus) l’équipe gagnait en cohésion.',
        [['d’autant plus'], ['que'], ['plus'], ['plus']],
        {
          choices: [
            ['d’autant plus', 'd’autant'],
            ['que', 'parce que'],
            ['plus', 'et plus'],
            ['plus', 'que plus'],
          ],
          explain: b('d’autant plus + adj. + que; and pure proportional symmetry plus…, plus… without et or que.', 'd’autant plus + adjectif + que ; puis corrélation pure plus…, plus… sans et ni que.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Autant je souscris à son diagnostic, autant je rejette ses conclusions.', b('While I endorse his diagnosis, I reject his conclusions.', 'Adhésion au constat mais rejet des conclusions.')],
          ['Ce choix s’impose, d’autant que le temps presse.', b('This choice is compelling, especially as time is short.', 'Motif supplémentaire introduit après virgule.')],
          ['La mesure est d’autant moins viable qu’elle coûte cher.', b('The measure is all the less viable as it is costly.', 'Intensité décroissante justifiée par que.')],
          ['Il convainc tant par sa retenue que par sa clarté.', b('He persuades as much through his restraint as through his clarity.', 'Double cause équilibrée par tant… que…')],
        ],
      ),
      ord(
        P.order,
        'Plus le style s’épure, plus la nuance affleure.',
        {
          tr: 'The more the style is pared back, the more nuance comes to the surface.',
          extra: ['et'],
          explain: b('Two parallel clauses with a comma only—never et.', 'Deux membres symétriques séparés par une virgule, sans et.'),
        },
      ),
      mc(
        P.best,
        [
          'Je comprends d’autant mieux votre réserve que j’ai éprouvé les mêmes doutes.',
          'Je comprends mieux d’autant votre réserve parce que j’ai éprouvé les mêmes doutes.',
          'Je comprends d’autant bien votre réserve que j’ai éprouvé les mêmes doutes.',
          'Je comprends autant mieux votre réserve qu’éprouver les mêmes doutes.',
        ],
        {
          fr: 'Choisissez la corrélation comparative grammaticalement exacte avec le verbe « comprendre ».',
          explain: b('Bien → mieux gives d’autant mieux + object + que (never *d’autant bien or *parce que).', 'Le comparatif de bien est mieux : d’autant mieux + COD + que.'),
        },
      ),
      dlg(
        b('Reviewing a literary essay', 'Critiquer un essai littéraire'),
        b('Two literary critics compare impressions of a much-discussed biography.', 'Deux critiques littéraires commentent une biographie très discutée.'),
        [['Hélène', 'f'], ['Baptiste', 'm']],
        [
          [0, 'Tu as achevé la biographie dont tout Paris parle ? Qu’en retiens-tu ?', 'Have you finished the biography everyone in Paris is talking about? What’s your takeaway?'],
          [1, {
            options: [
              'Autant la documentation d’archives est prodigieuse, autant le style, parfois pesant, freine la lecture.',
              'Autant la documentation est prodigieuse, mais autant le style freine la lecture.',
              'Autant la documentation soit prodigieuse, autant le style freine la lecture.',
            ],
            explain: b('Autant… autant links two real facts in the indicative with no mais.', 'Autant… autant juxtapose deux constats à l’indicatif sans ajouter mais.'),
          }],
          [0, 'Je te rejoins tout à fait ; c’est d’ailleurs frappant dans les trois derniers chapitres.', 'I completely agree; it’s especially striking in the last three chapters.'],
          [1, {
            options: [
              'Cette faiblesse est d’autant plus regrettable que le portrait central renouvelait vraiment le sujet.',
              'Cette faiblesse est d’autant regrettable parce que le portrait renouvelait le sujet.',
              'Plus l’ouvrage avance, et plus il s’essouffle.',
            ],
            explain: b('d’autant plus + adjective + que properly frames the heightened regret.', 'd’autant plus + adjectif + que justifie parfaitement le regret exprimé.'),
          }],
        ],
      ),
    ],
    [
      b('Autant… autant balances two contrasting facts in the indicative—never add mais or the subjunctive.', 'Autant… autant oppose deux faits à l’indicatif sans jamais ajouter mais ni subjonctif.'),
      b('Plus… plus and moins… moins link two clauses by a simple comma without et or que.', 'Plus… plus et moins… moins s’enchaînent par une simple virgule, sans et ni que.'),
      b('Use d’autant plus / mieux / moins + word + que for heightened cause, and , d’autant que after a comma to add a secondary reason.', 'Employez d’autant plus / mieux / moins… que pour motiver une intensité, et , d’autant que pour ajouter une raison annexe.'),
    ],
    [
      ['s’estomper', b('to fade, blur, dim', 'devenir moins net, disparaître peu à peu')],
      ['affleurer', b('to surface subtly, emerge', 'apparaître à fleur de texte ou de surface')],
      ['s’épurer', b('to become streamlined, refined', 'se dépouiller de tout excès')],
      ['un revers', b('a setback, reverse', 'un échec ou contretemps')],
    ],
  ),

  lesson(
    C,
    2,
    ['rectification-antithesis-non-pas-que', 'rectification-et-antithese-non-pas-que'],
    b('Rectification & antithesis: non pas que & loin de', 'Rectification et antithèse : non pas que et loin de'),
    b('Reject a false explanation and replace it with the true cause using exact mood control.', 'Écarter un faux motif pour y substituer la vraie raison en maîtrisant l’alternance des modes.'),
    [
      b('Contrast rejected cause (subjunctive) with real cause (indicative) via non pas que… mais parce que…', 'Opposer cause écartée (subjonctif) et cause réelle (indicatif) avec non pas que… mais parce que…'),
      b('Use the sleek literary variant non que + subjunctive (and its negative non qu’il ne + subjunctive)', 'Manier la variante soutenue non que + subjonctif (y compris à la forme négative)'),
      b('Invert expectations cleanly with loin de + infinitive and bien loin que + subjunctive', 'Renverser une attente avec loin de + infinitif et bien loin que + subjonctif'),
    ],
    13,
    [
      card(
        b('Dismissing the false reason, affirming the real one', 'Écarter le motif apparent, poser le motif véritable'),
        b(
          'To rectify a misinterpretation with surgical precision, C2 French shifts moods between the two halves:\n- **Rejected cause → Subjunctive**: **non pas que** / **non que** (*not that…*) denies reality, so the verb MUST be in the **subjunctive** (`Non pas qu’il manque de talent`, `Non qu’elle soit hostile au projet`).\n- **Actual cause → Indicative**: **mais parce que** (*but because…*) states the real motive, so the verb switches back to the **indicative** (`… mais parce qu’il redoute la précipitation`).\n\nFor contrasting attitudes, **loin de + infinitive** (same subject) or **bien loin que + subjunctive** (different subjects) emphasizes that the reality goes in the exact opposite direction: `Loin d’apaiser la querelle, ce discours l’a ravivée.`',
          'Pour corriger une interprétation fausse, le français C2 fait basculer le mode au cœur même de la phrase :\n- **Cause écartée → Subjonctif** après **non pas que** ou **non que** (`Non pas qu’il manque de rigueur`, `Non qu’elle ignore les risques`).\n- **Cause véritable → Indicatif** après **mais parce que** (`… mais parce qu’elle privilégie le long terme`).\n\nPour renverser une idée reçue, employez **loin de + infinitif** (même sujet) ou **bien loin que + subjonctif** (sujets distincts) : `Loin de clore le débat, cette publication l’a relancé.`',
        ),
        {
          table: {
            head: [b('Connector', 'Connecteur'), b('Mood / Form', 'Mode / Forme'), b('Example', 'Exemple')],
            rows: [
              ['non (pas) que…', b('Subjunctive', 'Subjonctif'), 'Non pas que la règle soit injuste…'],
              ['… mais parce que…', b('Indicative', 'Indicatif'), '… mais parce qu’elle reste inapplicable.'],
              ['loin de… (same subject)', b('Infinitive', 'Infinitif'), 'Loin de se décourager, il redoubla d’efforts.'],
              ['bien loin que… (diff. subjects)', b('Subjunctive', 'Subjonctif'), 'Bien loin que l’écart se réduise, il s’accentue.'],
            ],
          },
          ex: [
            ['Il s’est tu, non qu’il approuvât l’accord, mais parce que sa parole eût été vaine.', 'He kept silent, not that he approved of the agreement, but because speaking would have been futile.'],
            ['Loin de s’effriter, sa détermination s’est trouvée renforcée par l’obstacle.', 'Far from crumbling, her determination was strengthened by the obstacle.'],
          ],
        },
      ),
      tip(
        b('Subject rule for loin de vs bien loin que', 'Même sujet ou sujets différents : loin de ou bien loin que'),
        b(
          'Always check whether the subject of **loin de** matches the subject of the main verb! Write **Loin d’apaiser les tensions, cette mesure les attise** (subject of both = *cette mesure*). If the subjects differ, switch to **bien loin que + subjunctive**: **Bien loin que les esprits s’apaisent, la réplique attisa la controverse**.',
          'Vérifiez toujours l’identité de sujet devant **loin de + infinitif** ! On écrit **Loin de céder, il tint bon** (même sujet *il*), mais dès que les sujets diffèrent, on passe à **bien loin que + subjonctif** : **Bien loin que le calme revienne, les critiques redoublèrent**.',
        ),
      ),
      flash(
        b('Antithesis & rectification toolkit', 'Outils de rectification et d’antithèse'),
        [
          ['non pas que + subj.', b('not that… (rejected motive)', 'non pas pour la raison que… (+ subjonctif)')],
          ['non que + subj.', b('not that… (tighter literary variant)', 'variante soutenue de non pas que')],
          ['loin de + inf.', b('far from doing X (same subject)', 'bien au contraire de (+ infinitif)')],
          ['bien loin que + subj.', b('far from X happening (different subjects)', 'au lieu que (+ subjonctif)')],
          ['plutôt que de + inf.', b('rather than doing X', 'de préférence à (+ infinitif)')],
        ],
      ),
      mc(
        P.form,
        [
          'soit',
          'est',
          'sera',
          'serait',
        ],
        {
          fr: 'J’émets une réserve, non pas que la démarche ___ illégitime, mais parce que son coût demeure flou.',
          explain: b('Non pas que introduces a dismissed motive and requires the subjunctive (soit); mais parce que returns to the indicative (demeure).', 'Non pas que commande le subjonctif (soit), tandis que mais parce que rétablit l’indicatif (demeure).'),
        },
      ),
      sort(
        b('Sort by mood/verb form required after each connector.', 'Classez chaque amorce selon le mode ou la forme verbale qu’elle exige.'),
        [b('Subjunctive', 'Subjonctif'), b('Indicative', 'Indicatif'), b('Infinitive', 'Infinitif')],
        [
          ['non pas que…', 0],
          ['mais parce que…', 1],
          ['loin de…', 2],
          ['bien loin que…', 0],
          ['d’autant plus que…', 1],
          ['plutôt que de…', 2],
        ],
      ),
      gap(
        P.complete,
        'L’auteure nuance son propos, non qu’elle ___ (douter, subjonctif) de l’urgence, mais parce qu’elle ___ (refuser, indicatif) les solutions hâtives ; loin de ___ (esquiver, infinitif) la difficulté, elle en éclaire les ressorts.',
        [['doute'], ['refuse'], ['esquiver']],
        {
          choices: [
            ['doute', 'doutait'],
            ['refuse', 'refusât'],
            ['esquiver', 'esquivant'],
          ],
          explain: b('non qu’elle doute (subjunctive), mais parce qu’elle refuse (indicative), loin de + infinitive (esquiver).', 'non qu’elle doute (subjonctif), mais parce qu’elle refuse (indicatif), loin de + infinitif (esquiver).'),
        },
      ),
      ord(
        P.order,
        'Loin de résoudre la crise, cet expédient n’a fait que la différer.',
        {
          tr: 'Far from resolving the crisis, this stopgap merely postponed it.',
          extra: ['résolvant'],
          explain: b('Loin de + infinitive (résoudre) matches the subject cet expédient.', 'Loin de + infinitif (résoudre) partage le sujet cet expédient.'),
        },
      ),
      mc(
        P.best,
        [
          'Bien loin que ce compromis satisfasse les deux camps, il suscite un rejet unanime.',
          'Loin de satisfaire les deux camps, les critiques rejettent ce compromis.',
          'Bien loin que ce compromis satisfait les deux camps, il suscite un rejet unanime.',
          'Non pas que ce compromis satisfait les deux camps, mais parce qu’il échoue.',
        ],
        {
          fr: 'Choisissez la phrase correcte où les deux propositions ont des sujets différents ou exigent la bonne concordance.',
          explain: b('Option 1 uses bien loin que + subjunctive (satisfasse); Option 2 commits an anacoluthon (mismatching subject of satisfaire and les critiques).', 'La première phrase emploie correctement bien loin que + subjonctif (satisfasse), alors que la deuxième rompt l’identité de sujet.'),
        },
      ),
      dlg(
        b('Clarifying a strategic choice', 'Clarifier un choix stratégique'),
        b('During an editorial board meeting, Claire corrects a colleague’s assumption.', 'En comité de rédaction, Claire rectifie l’interprétation d’un collègue.'),
        [['Antoine', 'm2'], ['Claire', 'f2']],
        [
          [0, 'Si tu as repoussé le dossier sur la transition agricole, j’imagine que tu le trouves trop technique pour notre lectorat ?', 'Since you postponed the farming transition feature, I assume you find it too technical for our readers?'],
          [1, {
            options: [
              'Pas exactement : non pas que le sujet manque d’intérêt ou soit aride, mais parce que nos sources doivent encore être recoupées.',
              'Pas exactement : non pas que le sujet manque d’intérêt ou est aride, mais parce qu’il faille recouper.',
              'Pas exactement : loin de manquer d’intérêt, nos sources doivent encore être recoupées.',
            ],
            explain: b('Non pas que + subjunctives (manque, soit) followed by mais parce que + indicative (doivent) gives crystal-clear C2 logic.', 'Non pas que + subjonctif (manque, soit) suivi de mais parce que + indicatif (doivent) articule parfaitement la rectification.'),
          }],
          [0, 'C’est plus clair ! On pourrait craindre que ce report démobilise l’équipe d’enquête.', 'That’s clearer! One might worry that this delay will demotivate the investigative team.'],
          [1, {
            options: [
              'Loin de les décourager, ce délai supplémentaire leur permettra d’approfondir les entretiens sur le terrain.',
              'Bien loin qu’il les décourage, ils approfondissent sur le terrain.',
              'Loin de décourager, les journalistes approfondiront.',
            ],
            explain: b('Subject of décourager and permettra is ce délai supplémentaire: loin de + infinitive fits cleanly.', 'Le sujet de décourager et de permettra est identique (ce délai supplémentaire) : loin de + infinitif est irréprochable.'),
          }],
        ],
      ),
    ],
    [
      b('Pair non (pas) que + subjunctive (dismissed reason) with mais parce que + indicative (real reason).', 'Associez non (pas) que + subjonctif (motif écarté) à mais parce que + indicatif (motif véritable).'),
      b('Use loin de + infinitive only when both verbs share the same subject; switch to bien loin que + subjunctive when subjects differ.', 'Employez loin de + infinitif uniquement avec un sujet identique ; passez à bien loin que + subjonctif si les sujets diffèrent.'),
      b('Plutôt que de + infinitive cleanly avoids repeating heavy comparative clauses.', 'Plutôt que de + infinitif allège la phrase en évitant la répétition d’une subordonnée.'),
    ],
    [
      ['un expédient', b('a stopgap, makeshift expedient', 'un moyen provisoire ou peu satisfaisant')],
      ['attiser', b('to stoke, fan (flames, tensions)', 'rendre plus vif un conflit ou une émotion')],
      ['aride', b('dry, arid (of a subject)', 'austère, difficile d’accès')],
      ['recouper', b('to cross-check, corroborate', 'vérifier une information par plusieurs sources')],
    ],
  ),

  lesson(
    C,
    3,
    ['litotes-closure-tant-sen-faut', 'litote-cadence-et-tant-sen-faut'],
    b('Litotes, restriction & periodic closure', 'Litote, restriction et chute de la phrase'),
    b('Sharpen prose with tant s’en faut, il s’en faut de beaucoup, à ceci près que, and encore faut-il que.', 'Affûter sa prose avec tant s’en faut, il s’en faut de beaucoup, à ceci près que et encore faut-il que.'),
    [
      b('Reject exaggerations with understated poise using tant s’en faut and il s’en faut de beaucoup / de peu', 'Démentir avec mesure grâce à tant s’en faut et il s’en faut de beaucoup / de peu'),
      b('Add a pinpoint exception without breaking momentum using à ceci près que + indicative', 'Introduire une réserve précise avec à ceci près que + indicatif'),
      b('Pose an indispensable condition cleanly with encore faut-il que + subjunctive and quitte à + infinitive', 'Poser une condition décisive avec encore faut-il que + subjonctif et quitte à + infinitif'),
    ],
    13,
    [
      card(
        b('High-style understatement and surgical caveats', 'Litote élégante et réserves de précision'),
        b(
          'Great C2 writing rarely screams; it corrects, qualifies, and closes with memorable cadence:\n- **Tant s’en faut !** (*far from it!*): placed after a negative or doubtful statement, optionally as a parenthetical (`La partie n’est pas gagnée, tant s’en faut`) or followed by `que + subjunctive` via **il s’en faut de beaucoup que…** (*it falls far short of…*).\n- **Il s’en faut de peu que + (ne) + subjonctif**: *it nearly happened / fell just short of* (`Il s’en est fallu de peu qu’il ne manquât le train`).\n- **À ceci près que + indicatif**: *except for the fact that / save that* (`Les deux projets se valent, à ceci près que le second reste réversible`).\n- **Encore faut-il que + subjonctif**: *even then, it is still necessary that…* (`L’intention est louable ; encore faut-il qu’elle se traduise en actes`).',
          'L’écriture C2 convainc par la mesure et la justesse de la chute :\n- **Tant s’en faut** (*loin s’en faut !*) clôture élégamment une négation (`L’accord ne règle pas tout, tant s’en faut`) ; son cousin **il s’en faut de beaucoup que + subjonctif** signifie *il manque beaucoup pour que…*\n- **Il s’en faut de peu que (+ ne explétif) + subjonctif** : *à un cheveu près* (`Il s’en est fallu de peu qu’il n’échoue`).\n- **À ceci près que + indicatif** (*à cette nuance près que*) isole l’unique différence (`Les deux bilans concordent, à ceci près que l’un exclut l’inflation`).\n- **Encore faut-il que + subjonctif** pose l’exigence décisive (`Le principe séduit ; encore faut-il qu’on le finance`).',
        ),
        {
          table: {
            head: [b('Expression', 'Locution'), b('Mood / Syntax', 'Syntaxe et mode'), b('Meaning', 'Valeur')],
            rows: [
              ['…, tant s’en faut.', b('Clause-final / standalone', 'Fin de phrase ou incise'), 'far from it!'],
              ['il s’en faut de beaucoup que…', b('Subjunctive', 'Subjonctif'), 'it falls far short of…'],
              ['à ceci près que…', b('Indicative', 'Indicatif'), 'save for the fact that…'],
              ['encore faut-il que…', b('Subjunctive', 'Subjonctif'), 'still, one must ensure that…'],
              ['quitte à + infinitive', b('Infinitive (same subj.)', 'Infinitif'), 'even if it means…'],
            ],
          },
          ex: [
            ['Le texte ne fait pas l’unanimité, tant s’en faut ; encore faut-il qu’il soit débattu sereinement.', 'The text does not command unanimity, far from it; even so, it still needs to be debated calmly.'],
            ['Ce scénario rappelle le précédent, à ceci près que les marges de manœuvre ont fondu.', 'This scenario recalls the previous one, except that the room for manoeuvre has shrunk.'],
          ],
        },
      ),
      culture(
        b('Le « ne » explétif après il s’en faut de peu que', 'The expletive ne after il s’en faut de peu que'),
        b(
          'In polished prose, **il s’en faut de peu que** (or **peu s’en faut que**) frequently attracts a non-negative **ne explétif** before the subjunctive: `Il s’en fallut de peu qu’elle n’acceptât` means *she almost accepted* (NOT that she refused!). Leaving *ne* out is acceptable in modern usage, but recognizing it prevents fatal misreadings in C2 literature and press.',
          'Dans la langue soutenue, **il s’en faut de peu que** (ou **peu s’en faut que**) s’accompagne volontiers d’un **ne explétif** sans valeur négative : `Il s’en est fallu de peu qu’il ne perde son avance` signifie qu’il a *failli* perdre. Savoir le reconnaître évite tout contresens en lecture C2.',
        ),
      ),
      mc(
        P.best,
        [
          'tant s’en faut',
          'tant s’en faut de',
          'autrefois s’en faut',
          'autant s’en faut',
        ],
        {
          fr: 'Le dossier n’est pas près d’être clos, ___ : trois expertises complémentaires restent attendues.',
          explain: b('Tant s’en faut stands invariable as a crisp clause-final understatement meaning "far from it".', 'Tant s’en faut s’emploie tel quel en incise ou fin de proposition pour dire « loin de là ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['…, tant s’en faut.', b('… far from it.', '… loin de là.')],
          ['à ceci près que…', b('except for the fact that…', 'sauf sur ce point précis que…')],
          ['encore faut-il que…', b('yet it still remains necessary that…', 'encore est-il indispensable que…')],
          ['quitte à décevoir…', b('even at the risk of disappointing…', 'même si cela risque de décevoir…')],
        ],
      ),
      gap(
        P.complete,
        'Les deux versions se ressemblent, ___ (à ceci près que / tant s’en faut) la seconde ___ (intègre, indicatif) les annexes. Quant à la validation finale, il s’en faut de beaucoup qu’elle ___ (être, subjonctif) acquise ; aussi défendrai-je cette révision, ___ (quitte à / encore faut-il) déplaire à quelques-uns.',
        [['à ceci près que'], ['intègre'], ['soit'], ['quitte à']],
        {
          choices: [
            ['à ceci près que', 'tant s’en faut'],
            ['intègre', 'intègrât'],
            ['soit', 'est'],
            ['quitte à', 'encore faut-il'],
          ],
          explain: b('à ceci près que + indicative (intègre); il s’en faut de beaucoup que + subjunctive (soit); quitte à + infinitive (déplaire).', 'à ceci près que + indicatif (intègre) ; il s’en faut de beaucoup que + subjonctif (soit) ; quitte à + infinitif.'),
        },
      ),
      ord(
        P.order,
        'L’ambition est louable ; encore faut-il que les moyens suivent.',
        {
          tr: 'The ambition is praiseworthy; still, the means must follow.',
          extra: ['suivent-ils'],
          explain: b('Encore faut-il que introduces a subjunctive clause with standard subject-verb order (les moyens suivent).', 'Encore faut-il que appelle le subjonctif dans l’ordre sujet-verbe (que les moyens suivent).'),
        },
      ),
      mc(
        P.meaning,
        [
          'The plan was almost abandoned in mid-course.',
          'The plan was never close to being abandoned.',
          'Nothing could stop the plan from being abandoned.',
          'Only a minor detail of the plan was abandoned.',
        ],
        {
          fr: 'Peu s’en est fallu que le projet ne soit abandonné à mi-parcours.',
          explain: b('Peu s’en est fallu que + ne explétif means "it came very close to happening" (the ne is not negative).', 'Peu s’en est fallu que + ne explétif signifie « il a manqué très peu pour que cela arrive ».'),
        },
      ),
      write(
        b('Compose a C2 closing paragraph (55–85 words)', 'Rédigez une conclusion C2 ciselée (55–85 mots)'),
        b('Write a 55–85 word C2 conclusion evaluating a promising cultural or civic initiative. Use: 1) a symmetric correlative (autant… autant or d’autant plus… que) OR non pas que… mais parce que, 2) à ceci près que or tant s’en faut, and 3) encore faut-il que + subjunctive.', 'Rédigez une conclusion de niveau C2 (55–85 mots) évaluant un projet culturel ou citoyen en employant : 1) une corrélation symétrique ou une rectification (non pas que… mais parce que), 2) à ceci près que ou tant s’en faut, et 3) encore faut-il que + subjonctif.'),
        55,
        85,
        [
          b('Include autant… autant, d’autant plus… que, or non pas que… mais parce que cleanly', 'Employer sans faute autant… autant, d’autant plus… que ou non pas que… mais parce que'),
          b('Include tant s’en faut or à ceci près que with exact syntax', 'Insérer tant s’en faut ou à ceci près que avec la bonne syntaxe'),
          b('Close with encore faut-il que + subjunctive', 'Conclure avec encore faut-il que + subjonctif'),
        ],
        'Autant l’ambition de cette charte mérite d’être saluée, autant son efficacité immédiate demeure incertaine. L’adhésion des collectivités ne garantit pas le succès, tant s’en faut, non pas qu’elles manquent de bonne volonté, mais parce que l’ingénierie locale fait encore défaut. Le texte ressemble aux engagements passés, à ceci près qu’il fixe un calendrier précis ; encore faut-il que chacun s’y tienne durablement.',
        { phrases: ['Autant', 'tant s’en faut', 'non pas que', 'à ceci près que', 'encore faut-il que'] },
      ),
    ],
    [
      b('Tant s’en faut closes or punctuates a negative statement ("far from it"); il s’en faut de beaucoup que requires the subjunctive.', 'Tant s’en faut ponctue avec retenue une négation ; il s’en faut de beaucoup que exige le subjonctif.'),
      b('À ceci près que introduces an exact exception in the indicative; encore faut-il que imposes a condition in the subjunctive.', 'À ceci près que introduit une exception précise à l’indicatif ; encore faut-il que pose une exigence au subjonctif.'),
      b('Remember that ne after il s’en faut de peu que is expletive, not negative.', 'Ne confondez pas le ne explétif après il s’en faut de peu que avec une négation.'),
    ],
    [
      ['tant s’en faut', b('far from it', 'loin s’en faut, pas du tout')],
      ['à ceci près que', b('save for the fact that, except that', 'à cette seule réserve près que')],
      ['encore faut-il que', b('even so, it is still necessary that', 'condition indispensable pour que…')],
      ['quitte à', b('even if it means, at the risk of', 'même au prix de')],
    ],
  ),
];

export default lessons;
