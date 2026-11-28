import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C1, careless slips hide behind complex sentences: collective nouns, ci-joint / étant donné, paronyms like pallier (no à!), conjoncture vs conjecture, pleonasms and tangled relative pronouns. Train an editorial eye to audit academic and executive prose in three disciplined passes.',
    'Au niveau C1, les fautes fines se dissimulent dans la phrase complexe : accords collectifs, ci-joint / étant donné, paronymes (pallier sans à !, conjoncture vs conjecture), pléonasmes et relatives fautives. Entraînez votre œil d’éditeur à relire des textes exigeants en trois passes méthodiques.',
  ),
  outcomes: [
    b('Resolve subtle agreement traps (la plupart, plus d’un, ci-joint, étant donné, demi, nu)', 'Maîtriser les accords délicats (la plupart, plus d’un, ci-joint, étant donné, demi, nu)'),
    b('Eliminate C1 paronym slips and wrong prepositions (pallier un manque, conjoncture vs conjecture)', 'Éviter paronymes et fautes de construction (pallier sans à, conjoncture vs conjecture)'),
    b('Strip out hidden pleonasms and syntactic errors (s’avérer vrai, malgré que, ce que je me souviens)', 'Supprimer pléonasmes et solécismes (s’avérer vrai, malgré que, ce dont je me souviens)'),
    b('Apply a fast 3-pass proofing routine to audit C1 essays and reports cleanly', 'Appliquer une méthode de relecture en trois passes pour sécuriser tout écrit C1'),
  ],
};

const C = 'sp2-academic-editing';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['hidden-agreement-traps-in-c1-prose', 'accords-discrets-en-prose-soutenu'],
    b('Subtle agreement traps in C1 prose', 'Accords discrets en prose soutenue'),
    b('Master agreement with collective expressions, plus d’un, ci-joint, étant donné and demi/nu.', 'Maîtriser l’accord après la plupart, plus d’un, ci-joint, étant donné, demi et nu.'),
    [
      b('Agree verbs cleanly after la plupart des, plus d’un (singular) and moins de deux (plural)', 'Accorder correctement le verbe après la plupart, plus d’un (singulier) et moins de deux (pluriel)'),
      b('Apply the position rule for étant donné, vu, excepté, ci-joint and ci-inclus', 'Appliquer la règle de position pour étant donné, vu, excepté, ci-joint et ci-inclus'),
      b('Write demi-heure vs une heure et demie and nu-pieds vs pieds nus accurately', 'Distinguer demi-heure / une heure et demie et nu-pieds / pieds nus'),
    ],
    13,
    [
      card(
        b('Quantity subjects & position-sensitive participles', 'Sujets quantitatifs et participes sensibles à la position'),
        b(
          '1) **Quantity subjects**:\n• **`la plupart` / `une foule de` / `nombre de`** + plural noun → **plural verb** (*La plupart des experts **estiment**…*; bare *La plupart **ont** accepté*).\n• **`plus d’un`** → **singular** (*Plus d’un lecteur **s’est** trompé*), EXCEPT when reciprocal (*Plus d’un collègue **se sont** entraidés*).\n• **`moins de deux`** → **plural** (*Moins de deux heures **suffisent***).\n2) **Position rule (`étant donné`, `vu`, `excepté`, `y compris`, `ci-joint`, `ci-inclus`)**:\n• **Placed BEFORE** the noun (like a preposition) → **invariable**: ***Étant donné** les circonstances*, *Vous trouverez **ci-joint** la facture*.\n• **Placed AFTER** the noun (or after *être*) → **agrees**: *Les circonstances **étant données***, *La facture **ci-jointe***, *Cette pièce est **ci-incluse***.',
          '1) **Sujets de quantité** :\n• **`la plupart` / `nombre de` / `quantité de`** + pluriel → **accord au pluriel** (*La plupart des experts **estiment**…* ; *La plupart **ont** voté*).\n• **`plus d’un`** → **singulier** (*Plus d’un lecteur **s’est** trompé*), sauf réciprocité.\n• **`moins de deux`** → **pluriel** (*Moins de deux heures **suffisent***).\n2) **Règle de position (`étant donné`, `vu`, `excepté`, `y compris`, `ci-joint`, `ci-inclus`)** :\n• **Placés DEVANT** le nom → **invariables** : ***Étant donné** les circonstances*, *Vous trouverez **ci-joint** la facture*.\n• **Placés APRÈS** le nom (ou attributs) → **accord** : *Les circonstances **étant données***, *La facture **ci-jointe**.*',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Before noun', 'Devant le nom'), b('After noun', 'Après le nom')],
            rows: [
              ['ci-joint / ci-inclus', 'ci-joint les pièces (inv.)', 'les pièces ci-jointes'],
              ['étant donné / vu', 'étant donné ses progrès (inv.)', 'ses progrès étant donnés'],
              ['excepté / y compris', 'excepté les samedis (inv.)', 'les samedis exceptés'],
              ['demi / nu', 'une demi-heure / nu-pieds', 'une heure et demie / pieds nus'],
            ],
          },
        },
      ),
      trap(
        b('Watch « aucun / nul » and « demi »!', 'Pièges : « aucun / nul » et « demi » !'),
        b(
          '• **`demi`** BEFORE a noun is invariable with a hyphen (**une demi-heure**, **deux demi-journées**); AFTER a noun with *et*, it takes **-e** only (never *-s*!): **deux heures et demie**.\n• **`aucun` / `nul`** stay **singular** (*Aucun de ces résultats n’est fiable*)—EXCEPT before nouns that exist only in the plural: **aucuns frais**, **nulles funérailles**, **aucunes archives**!',
          '• **`demi`** devant un nom est invariable avec trait d’union (**une demi-heure**, **deux demi-journées**) ; après le nom avec *et*, il ne prend que **-e** (jamais *-s* !) : **deux heures et demie**.\n• **`aucun` / `nul`** restent **singuliers**, SAUF devant un nom toujours pluriel : **aucuns frais**, **aucunes archives**.',
        ),
      ),
      flash(
        b('C1 subtle agreement rules', 'Accords subtils au C1'),
        [
          ['La plupart des données confirment…', b('la plupart -> plural verb', 'la plupart + pluriel -> verbe pluriel')],
          ['Plus d’un candidat a échoué.', b('plus d’un -> singular verb!', 'plus d’un -> verbe singulier !')],
          ['Moins de deux semaines restent.', b('moins de deux -> plural verb', 'moins de deux -> verbe pluriel')],
          ['Étant donné les preuves / Les preuves étant données', b('before = inv.; after = agreed', 'devant = inv. ; après = accord')],
          ['trois heures et demie / deux demi-heures', b('demie after (+ fem.), demi- before (inv.)', 'demie après, demi- avant')],
        ],
      ),
      sort(
        b('Sort into Invariable or Agreed.', 'Classez : Invariable ou Accordé.'),
        [b('Invariable', 'Invariable'), b('Agreed (-e / -s / -es)', 'Accordé')],
        [
          ['ci-joint les lettres (before noun)', 0],
          ['les lettres ci-jointes (after noun)', 1],
          ['une demi-douzaine', 0],
          ['deux heures et demie', 1],
          ['vu les difficultés actuelles', 0],
          ['toutes dépenses y comprises', 1],
        ],
      ),
      mc(
        P.form,
        [
          'Étant donné les contraintes budgétaires, plus d’un projet a été reporté, la plupart des équipes l’ayant compris.',
          'Étant données les contraintes budgétaires, plus d’un projet ont été reportés, la plupart des équipes l’ayant comprise.',
          'Étant donné les contraintes budgétaires, plus d’un projet ont été reportés, la plupart des équipes l’ayant compris.',
          'Étant données les contraintes budgétaires, plus d’un projet a été reporté, la plupart des équipes l’ayant compris.',
        ],
        {
          explain: b('Étant donné before noun -> invariable; plus d’un -> singular a été reporté; l’ (= neutre) -> compris.', 'Étant donné devant le nom -> invariable ; plus d’un -> singulier ; l’ neutre -> compris.'),
        },
      ),
      gap(
        P.complete,
        'Vous trouverez ___ la note explicative ; ___ de deux jours ___ pour l’étudier, ___ les annexes finales.',
        [['ci-joint'], ['moins'], ['suffisent'], ['y compris']],
        {
          strict: true,
          choices: [
            ['ci-joint', 'ci-jointe'],
            ['moins', 'plus'],
            ['suffisent', 'suffit'],
            ['y compris', 'y comprises'],
          ],
          explain: b('ci-joint before noun (inv.), moins de deux -> plural suffisent, y compris before noun (inv.).', 'ci-joint devant nom (inv.), moins de deux -> pluriel suffisent, y compris devant nom (inv.).'),
        },
      ),
      ord(
        P.order,
        'La plupart des chercheurs ont remis leurs rapports sans aucuns frais supplémentaires.',
        {
          tr: b('Most researchers submitted their reports with no extra fees.', 'La plupart des chercheurs ont remis leurs rapports sans aucuns frais supplémentaires.'),
          extra: ['aucun'],
          explain: b('La plupart des -> plural ont remis; frais is always plural -> aucuns frais.', 'La plupart des -> pluriel ont remis ; frais n’existe qu’au pluriel -> aucuns frais.'),
        },
      ),
      mc(
        P.form,
        [
          'Après deux heures et demie de marche nu-pieds sur la plage, aucune des randonneuses n’était fatiguée.',
          'Après deux heures et demies de marche nus-pieds sur la plage, aucunes des randonneuses n’étaient fatiguées.',
          'Après deux heures et demie de marche nus-pieds sur la plage, aucune des randonneuses n’était fatiguée.',
          'Après deux heures et demi de marche nu-pieds sur la plage, aucune des randonneuses n’était fatiguée.',
        ],
        {
          explain: b('et demie (fem. sg., never -s!), nu-pieds (nu before noun -> inv.), aucune n’était (singular).', 'et demie (sans s !), nu-pieds (nu devant nom -> invariable), aucune (singulier).'),
        },
      ),
    ],
    [
      b('plus d’un takes a singular verb; moins de deux and la plupart des take a plural verb.', 'plus d’un appelle le singulier ; moins de deux et la plupart des appellent le pluriel.'),
      b('ci-joint, étant donné, vu, excepté, y compris stay invariable BEFORE the noun and agree AFTER.', 'ci-joint, étant donné, vu, excepté, y compris sont invariables DEVANT le nom et s’accordent APRÈS.'),
      b('Write deux demi-heures (inv. + hyphen) vs deux heures et demie (fem. sg. only, no -s).', 'Écrivez deux demi-heures (invariable) mais deux heures et demie (sans -s).'),
    ],
    [
      ['une annexe', b('an appendix / attachment', 'document joint à la fin')],
      ['la plupart', b('most / the majority', 'la majorité des personnes ou choses')],
      ['une contrainte budgétaire', b('a budget constraint', 'limite financière')],
      ['supplémentaire', b('additional / extra', 'en plus')],
    ],
  ),

  lesson(
    C,
    2,
    ['paronyms-and-register-slips', 'paronymes-et-glissements-de-registre'],
    b('C1 paronyms & construction traps', 'Paronymes C1 et erreurs de construction'),
    b('Eliminate look-alike mix-ups (conjoncture/conjecture, allocation/allocution) and preposition slips like pallier à.', 'Éviter les paronymes trompeurs (conjoncture/conjecture, allocation/allocution) et les fautes de construction comme pallier à.'),
    [
      b('Construct pallier directly without à (pallier un manque) vs remédier à / obvier à', 'Construire pallier directement (pallier un manque) face à remédier à / obvier à'),
      b('Distinguish high-frequency C1 paronyms cleanly in context', 'Distinguer avec précision les paronymes C1 fréquents dans les textes officiels'),
      b('Separate negative risquer de from positive avoir de bonnes chances de and amener from apporter', 'Séparer risquer de (négatif) de avoir des chances de, et amener d’apporter'),
    ],
    13,
    [
      card(
        b('Look-alike C1 pairs that reverse your meaning', 'Paronymes proches qui trahissent la pensée'),
        b(
          'In C1 reports and DALF/TCF essays, one wrong syllable alters the meaning completely:\n• **conjoncture** (economic/political climate) ≠ **conjecture** (speculation, hypothesis).\n• **allocation** (financial allowance/grant) ≠ **allocution** (short formal speech).\n• **collision** (physical crash) ≠ **collusion** (secret unlawful agreement).\n• **effraction** (break-in, forced entry) ≠ **infraction** (legal violation/offence).\n• **prolongation** (extension in **time**) ≠ **prolongement** (extension in **space** or logical continuation).\n• **notable** (significant, prominent) ≠ **notoire** (widely known, often infamous).',
          'En prose C1, une syllabe mal choisie change totalement le sens :\n• **conjoncture** (situation économique/politique) ≠ **conjecture** (hypothèse, supposition).\n• **allocation** (aide financière, attribution) ≠ **allocution** (bref discours officiel).\n• **collision** (choc matériel) ≠ **collusion** (entente secrète répréhensible).\n• **effraction** (entrée par force) ≠ **infraction** (violation de la loi).\n• **prolongation** (durée allongée) ≠ **prolongement** (suite dans l’espace ou logique).\n• **notable** (important, sensible) ≠ **notoire** (connu de tous, souvent péjoratif).',
        ),
        {
          table: {
            head: [b('Word A', 'Mot A'), b('Word B', 'Mot B')],
            rows: [
              ['conjoncture (situation)', 'conjecture (guess / theory)'],
              ['allocation (grant / benefit)', 'allocution (brief speech)'],
              ['collision (impact)', 'collusion (secret scheming)'],
              ['prolongation (extra time)', 'prolongement (extension / follow-up)'],
              ['compréhensif (empathetic)', 'compréhensible (understandable)'],
            ],
          },
        },
      ),
      trap(
        b('Never say « pallier à » or « risquer de réussir »!', 'Ne dites jamais « pallier à » ni « risquer de réussir » !'),
        b(
          '1) **pallier** is strictly **direct transitive** (NO **à**!): write **pallier une carence**, **pallier un retard** — whereas **remédier** and **obvier** take **à** (*remédier à une erreur*).\n2) **risquer de** introduces a **negative** danger only (*risquer d’échouer*). For a positive outcome, say **avoir de fortes chances de** (*Il a de bonnes chances de réussir*).\n3) **amener** = walk/lead someone (on foot/autonomous); **apporter** = carry an object; **emmener** = take someone away with you.',
          '1) **pallier** est toujours **transitif direct** (SANS **à** !) : **pallier une carence**, **pallier un retard** — contrairement à **remédier à** et **obvier à**.\n2) **risquer de** annonce un **danger** négatif (*risquer d’échouer*) ; pour un succès, dites **avoir de fortes chances de**.\n3) **amener** (conduire quelqu’un) vs **apporter** (porter un objet).',
        ),
      ),
      flash(
        b('C1 precision checklist', 'Repères de précision lexicale C1'),
        [
          ['pallier un manque', b('to make up for a shortage (NO à!)', 'transitif direct : jamais « pallier à »')],
          ['une allocution', b('a short formal speech', 'court discours officiel')],
          ['une conjoncture difficile', b('a tough economic climate', 'situation actuelle d’un secteur')],
          ['la prolongation d’un contrat', b('contract time extension', 'allongement de durée')],
          ['dans le prolongement de', b('as a continuation / follow-on of', 'dans la continuité spatiale ou logique')],
        ],
      ),
      pairs(
        P.match,
        [
          ['une conjecture', b('a hypothesis / speculation', 'supposition sans certitude')],
          ['une collusion', b('secret connivance', 'entente secrète illicite')],
          ['une effraction', b('forced break-in', 'ouverture par la force')],
          ['notoire', b('well-known / notorious', 'connu de tous')],
          ['compréhensible', b('understandable / clear', 'aisé à comprendre')],
        ],
      ),
      mc(
        P.best,
        [
          'Pour pallier ce manque d’effectifs, la direction a accordé une prolongation de six mois aux contrats.',
          'Pour pallier à ce manque d’effectifs, la direction a accordé un prolongement de six mois aux contrats.',
          'Pour pallier à ce manque d’effectifs, la direction a accordé une prolongation de six mois aux contrats.',
          'Pour remédier ce manque d’effectifs, la direction a accordé une prolongation de six mois aux contrats.',
        ],
        {
          explain: b('pallier takes NO à (pallier ce manque); time extension of a contract is prolongation.', 'pallier est transitif direct (sans à) ; l’extension de durée d’un contrat est une prolongation.'),
        },
      ),
      gap(
        P.complete,
        'Dans cette ___ tendue, le maire a prononcé une brève ___ pour annoncer une ___ destinée aux familles modestes.',
        [['conjoncture'], ['allocution'], ['allocation']],
        {
          strict: true,
          choices: [
            ['conjoncture', 'conjecture'],
            ['allocution', 'allocation'],
            ['allocation', 'allocution'],
          ],
          explain: b('conjoncture = climate/situation; allocution = speech; allocation = financial grant.', 'conjoncture = contexte actuel ; allocution = discours ; allocation = aide financière.'),
        },
      ),
      sort(
        b('Sort each verb/phrase into Direct (no à) or Needs à.', 'Classez : Construction directe (sans à) ou Avec à.'),
        [b('Direct (no à)', 'Direct (sans à)'), b('Requires à', 'Avec à')],
        [
          ['pallier ___ manque', 0],
          ['remédier ___ défaut', 1],
          ['obvier ___ difficulté', 1],
          ['compenser ___ perte', 0],
          ['subvenir ___ besoins', 1],
          ['résoudre ___ crise', 0],
        ],
      ),
      ord(
        P.order,
        'Ce projet sérieux a de fortes chances de réussir malgré une conjoncture incertaine.',
        {
          tr: b('This solid project has strong chances of succeeding despite an uncertain climate.', 'Ce projet sérieux a de fortes chances de réussir malgré une conjoncture incertaine.'),
          extra: ['risque'],
          explain: b('Use avoir de fortes chances de (never risquer de) for a positive outcome, and conjoncture for the context.', 'Employez avoir de fortes chances de (pas risquer de) pour une réussite, et conjoncture pour le contexte.'),
        },
      ),
    ],
    [
      b('pallier takes a direct object (pallier un manque); remédier and obvier take à.', 'pallier est transitif direct (pallier un manque) ; remédier et obvier prennent à.'),
      b('Keep conjoncture/conjecture, allocation/allocution, prolongation/prolongement and collision/collusion cleanly apart.', 'Ne confondez plus conjoncture/conjecture, allocation/allocution, prolongation/prolongement ni collision/collusion.'),
      b('Reserve risquer de for negative outcomes; use avoir de bonnes chances de for positive ones.', 'Réservez risquer de aux issues défavorables ; employez avoir de bonnes chances de pour une réussite.'),
    ],
    [
      ['pallier', b('to mitigate / compensate for (no à)', 'compenser provisoirement (transitif direct)')],
      ['une carence', b('a deficiency / shortage', 'manque grave')],
      ['notoire', b('notorious / universally known', 'connu publiquement')],
      ['compréhensif', b('empathetic / understanding (person)', 'indulgent envers autrui')],
    ],
  ),

  lesson(
    C,
    3,
    ['syntax-pleonasms-and-final-audit', 'syntaxe-pleonasmes-et-relecture-finale'],
    b('Pleonasms, syntax tangles & 3-pass proofing', 'Pléonasmes, syntaxe et relecture en 3 passes'),
    b('Spot redundant pleonasms, broken relatives and false conjunctions in C1 texts.', 'Traquer pléonasmes, relatives fautives et conjonctions erronées lors d’une relecture C1.'),
    [
      b('Cut standard pleonasms (s’avérer vrai, prévoir à l’avance, au jour d’aujourd’hui, monopole exclusif)', 'Supprimer les pléonasmes courants (s’avérer vrai, prévoir d’avance, au jour d’aujourd’hui)'),
      b('Repair syntax slips: malgré que -> bien que, ce dont je me souviens, de manière à', 'Corriger les glissements syntaxiques : bien que, ce dont je me souviens, de sorte que'),
      b('Execute a disciplined 3-pass audit on real C1 prose', 'Appliquer une relecture structurée en trois passes sur un texte C1'),
    ],
    13,
    [
      card(
        b('Cut hidden pleonasms & repair broken syntax', 'Traquez les pléonasmes cachés et les solécismes'),
        b(
          'Even polished writers slip on two fronts:\n1) **Redundant pleonasms** (one word already contains the other):\n• *s’avérer **vrai** / exact* → **s’avérer** (= prove true!) → *Cette piste s’est avérée féconde.*\n• *prévoir **d’avance*** → **prévoir** alone.\n• ***au jour d’aujourd’hui*** → simply **aujourd’hui** or **à ce jour**.\n• *panacée **universelle***, *monopole **exclusif***, *collaborer **ensemble*** → drop the redundant adjective/adverb!\n2) **Classic C1 syntax slips**:\n• *malgré que + subjunctive* → use **bien que** or **quoique** + subjunctive (or **malgré + noun**).\n• *ce **que** je me souviens / ce **que** j’ai besoin* → **ce dont** je me souviens / **ce dont** j’ai besoin (*se souvenir **de***, *avoir besoin **de***!).',
          'Même des plumes aguerries commettent deux types de glissements :\n1) **Pléonasmes dissimulés** :\n• *s’avérer **vrai** / exact* → **s’avérer** seul (qui contient déjà *vrai* !) → *Cette piste s’est avérée féconde.*\n• *prévoir **d’avance*** → **prévoir** seul.\n• ***au jour d’aujourd’hui*** → **aujourd’hui** ou **à ce jour**.\n• *panacée **universelle***, *monopole **exclusif***, *collaborer **ensemble*** → supprimez la redondance !\n2) **Solécismes fréquents** :\n• *malgré que* → préférez **bien que** / **quoique** + subjonctif (ou **malgré + nom**).\n• *ce **que** je me souviens / ce **que** j’ai besoin* → **ce dont** je me souviens / **ce dont** j’ai besoin.',
        ),
      ),
      tip(
        b('The C1 3-Pass Proofing Routine', 'La relecture C1 en 3 passes rapides'),
        b(
          'Never proofread for everything at once! Run three focused sweeps:\n• **Pass 1 (Skeleton & Verbs)**: locate every subject → verify verb ending (`-er/-é/-ez/-aient`), mood (subjunctive after *bien que*), and tense.\n• **Pass 2 (Agreements & Pronouns)**: trace preposed CODs, `ci-joint / tout / quelque / leur`, and relative pronouns (`dont` for *de* verbs).\n• **Pass 3 (Precision & Typography)**: hunt pleonasms, paronyms (`pallier` without *à*), accents on capitals, and French spaces before `; : ! ?`.',
          'Ne relisez jamais tout en même temps ! Effectuez trois balayages ciblés :\n• **Passe 1 (Verbes et sujets)** : reliez chaque verbe à son sujet réel et vérifiez mode/temps.\n• **Passe 2 (Accords et pronoms)** : contrôlez participes, `ci-joint / tout / quelque / leur` et pronoms relatifs (`dont`).\n• **Passe 3 (Lexique et typographie)** : supprimez pléonasmes, paronymes fautifs (`pallier` sans *à*), majuscules fautives et espaces avant `; : ! ?`.',
        ),
      ),
      flash(
        b('Zero-slip C1 repairs', 'Corrections C1 immédiates'),
        [
          ['s’avérer utile (NOT s’avérer vrai)', b('to prove useful (no redundant vrai)', 's’avérer signifie déjà « se révéler vrai »')],
          ['ce dont je me souviens', b('what I remember (se souvenir de -> dont)', 'se souvenir de -> ce dont')],
          ['bien que ce soit difficile (NOT malgré que)', b('although it is hard', 'bien que + subjonctif (éviter malgré que)')],
          ['à ce jour / aujourd’hui', b('to date / today (never au jour d’aujourd’hui)', 'éviter la redondance au jour d’aujourd’hui')],
          ['de manière à / afin de', b('so as to (preferred over de sorte à)', 'locution recommandée devant infinitif')],
        ],
      ),
      doc(
        {
          look: 'article',
          title: b('Draft excerpt to audit', 'Extrait de brouillon à corriger'),
          text: 'Au jour d’aujourd’hui, malgré que la situation reste fragile, les mesures que nous avons prévues d’avance se sont avérées vraies et efficaces. Néanmoins, la réforme n’est pas une panacée universelle pour pallier à tous les défis.',
        },
        b('How many distinct C1 style/grammar errors appear in this 2-sentence excerpt?', 'Combien d’erreurs distinctes de style ou de grammaire contient cet extrait ?'),
        [
          b('Five: au jour d’aujourd’hui, malgré que, prévues d’avance, avérées vraies, panacée universelle + pallier à (6 items)', 'Six : au jour d’aujourd’hui, malgré que, prévues d’avance, avérées vraies, panacée universelle, pallier à'),
          b('Only two: malgré que and pallier à', 'Seulement deux : malgré que et pallier à'),
          b('Only one: au jour d’aujourd’hui', 'Une seule : au jour d’aujourd’hui'),
          b('None: the paragraph is already at C1 standard', 'Aucune : le paragraphe est déjà conforme au niveau C1'),
        ],
        {
          explain: b('Notice: au jour d’aujourd’hui (redundancy), malgré que (use bien que), prévues d’avance (pleonasm), avérées vraies (pleonasm), panacée universelle (pleonasm), pallier à (drop à!).', 'On relève six fautes : au jour d’aujourd’hui, malgré que, prévues d’avance, avérées vraies, panacée universelle et pallier à.'),
        },
      ),
      mc(
        P.best,
        [
          'Bien que cette piste se soit avérée fructueuse, voici exactement ce dont nous aurons besoin demain.',
          'Malgré que cette piste se soit avérée vraie et fructueuse, voici exactement ce que nous aurons besoin demain.',
          'Bien que cette piste se soit avérée vraie, voici exactement ce qu’il faut pallier à demain.',
          'Malgré que cette piste soit fructueuse, voici exactement ce dont nous aurons besoin demain.',
        ],
        {
          explain: b('Bien que + subjunctive, s’avérer without vrai, and ce dont (avoir besoin de).', 'Bien que + subjonctif, s’avérer sans pléonasme et ce dont (avoir besoin de).'),
        },
      ),
      gap(
        P.complete,
        '___ cet imprévu reste mineur, je vous rappelle ___ il s’agit et je vous prie d’éviter de ___ cette urgence ___ .',
        [['Bien que'], ['ce dont'], ['prévoir'], ['à nouveau']],
        {
          strict: true,
          choices: [
            ['Bien que', 'Malgré que'],
            ['ce dont', 'ce que'],
            ['prévoir', 'prévoir d’avance'],
            ['à nouveau', 'derechef d’avance'],
          ],
          explain: b('Bien que (not malgré que), ce dont (il s’agit de), prévoir (without d’avance).', 'Bien que (pas malgré que), ce dont (il s’agit de), prévoir sans pléonasme.'),
        },
      ),
      dlg(
        b('Editorial desk final check', 'Dernier contrôle avant publication'),
        b('A senior editor quizzes you on three subtle edits in an opinion column.', 'Une rédactrice en chef teste vos réflexes sur trois retouches d’éditorial.'),
        [['Rédactrice', 'f'], ['Éditeur', 'm']],
        [
          [0, 'Dans l’introduction, j’ai barré « collaborer ensemble » et « s’avérer exact ». Tu comprends pourquoi ?', 'In the introduction, I crossed out "collaborer ensemble" and "s’avérer exact". Do you see why?'],
          [1, {
            options: [
              'Oui, ce sont deux pléonasmes : collaborer implique déjà « ensemble », et s’avérer signifie « se révéler vrai ».',
              'Oui, parce que collaborer s’écrit avec un seul l et s’avérer demande toujours « vrai ».',
              'Non, « collaborer ensemble » est obligatoire pour insister.',
            ],
            explain: b('Both are classic pleonasms that weaken C1 prose.', 'Les deux expressions forment des pléonasmes inutiles en prose C1.'),
          }],
          [0, 'Parfait ! Et je remplace « ce que nous avons hâte » par quoi ?', 'Great! And what should replace "ce que nous avons hâte"?'],
          [1, {
            options: [
              'Par « ce dont nous avons hâte » ou plutôt « ce que nous attendons avec impatience », puisque avoir hâte se construit avec de.',
              'Par « ce que nous nous hâtons ».',
              'Par « ce où nous avons hâte ».',
            ],
            explain: b('avoir hâte de -> ce dont (or rephrase with attendre qch).', 'avoir hâte de -> ce dont (ou reformulation directe avec attendre).'),
          }],
        ],
      ),
      write(
        b('Polished C1 synthesis paragraph', 'Paragraphe de synthèse C1 sans faute'),
        b('Write 4–6 sentences (60–95 words) evaluating a public policy or workplace reform using: bien que + subjunctive, ce dont, pallier (with NO à!), one quantity/position agreement (la plupart, étant donné or ci-joint), and zero pleonasms.', 'Écrivez 4 à 6 phrases (60–95 mots) pour analyser une politique publique ou réforme en utilisant : bien que + subjonctif, ce dont, pallier (sans à !), un accord délicat (la plupart, étant donné ou ci-joint) et aucun pléonasme.'),
        60,
        95,
        [
          b('Correct bien que + subjunctive and ce dont relative construction', 'Emploi exact de bien que + subjonctif et de ce dont'),
          b('Direct transitive pallier + clean paronym precision', 'Emploi correct de pallier (sans à) et lexique précis'),
          b('Accurate subtle agreement (la plupart, étant donné or ci-joint) with zero pleonasms', 'Accord subtil maîtrisé sans aucun pléonasme'),
        ],
        'Étant donné la conjoncture actuelle, la plupart des économistes estiment que cette réforme ambitieuse s’est avérée indispensable pour moderniser nos filières. Bien qu’elle ne constitue pas une panacée pour pallier le déficit de formation technique, elle répond précisément à ce dont les entreprises régionales ont besoin aujourd’hui. Les mesures ci-jointes, saluées dès leur présentation, offrent ainsi un prolongement logique et concret aux engagements pris l’an dernier.',
      ),
    ],
    [
      b('Avoid pleonasms: cut vrai after s’avérer, d’avance after prévoir, universelle after panacée, and au jour d’aujourd’hui.', 'Éliminez les pléonasmes : s’avérer (sans vrai), prévoir (sans d’avance), panacée (sans universelle), aujourd’hui.'),
      b('Use bien que + subjunctive (not malgré que) and ce dont after de-verbs (se souvenir de, avoir besoin de).', 'Employez bien que + subjonctif (pas malgré que) et ce dont après les verbes construits avec de.'),
      b('Always run 3 distinct proofing passes: 1. verbs/subjects, 2. agreements/pronouns, 3. vocabulary/typography.', 'Relisez en 3 passes ciblées : 1. verbes/sujets, 2. accords/pronoms, 3. lexique/typographie.'),
    ],
    [
      ['un solécisme', b('a syntactic/grammar construction error', 'faute contre la syntaxe')],
      ['un pléonasme', b('a redundant expression', 'répétition inutile d’une idée')],
      ['s’avérer', b('to turn out / prove to be (already means true)', 'se révéler vrai à l’épreuve')],
      ['fructueux / fécond', b('fruitful / productive', 'qui porte de bons résultats')],
    ],
  ),
];

export default lessons;
