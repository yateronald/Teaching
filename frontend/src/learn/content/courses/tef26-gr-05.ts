import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Lock in essential A2 modals (pouvoir, vouloir, devoir, il faut), comparisons (plus / moins / aussi / autant que, meilleur vs mieux), and partitive or exact quantities (du, beaucoup de, assez de, trop de, pas de). These structures drive TEF public rules, consumer ads, surveys, and Section B persuasion arguments.',
    'Maîtrisez les verbes modaux (pouvoir, vouloir, devoir, il faut), les comparatifs (plus / moins / aussi / autant que, meilleur contre mieux) et les quantités (du, beaucoup de, assez de, trop de, pas de). Ces structures reviennent dans les règlements, publicités, enquêtes et arguments de section B du TEF.',
  ),
  outcomes: [
    b('Use pouvoir, vouloir, devoir, and il faut accurately in rules and requests', 'Employer pouvoir, vouloir, devoir et il faut dans les consignes et demandes'),
    b('Compare qualities, actions, and nouns without confusing meilleur and mieux', 'Comparer adjectifs, verbes et noms sans confondre meilleur et mieux'),
    b('Select du / de la / des vs de / d’ after quantity expressions', 'Choisir entre du / de la / des et de / d’ après les expressions de quantité'),
    b('Combine modals, comparisons, and quantities to persuade a friend (EO-B)', 'Combiner modaux, comparaisons et quantités pour convaincre en EO section B'),
  ],
};

const C = 'tef26-gr-05';

const lessons: Lesson[] = [
  lesson(
    C, 1,
    ['tef26-gr-05-l1-modals-pouvoir-devoir-falloir', 'tef26-gr-05-l1-modaux-pouvoir-devoir-falloir'],
    b('Modals: pouvoir, devoir, il faut', 'Modaux : pouvoir, devoir, il faut'),
    b('Express permission, obligation, and necessity accurately in TEF notices, announcements, and polite requests.', 'Exprimer permission, obligation et nécessité avec précision dans les règlements et annonces du TEF.'),
    [
      b('Separate ability/permission (pouvoir) from obligation (devoir / il faut)', 'Distinguer permission (pouvoir) et obligation (devoir / il faut)'),
      b('Understand impersonal il faut + infinitive or noun in public rules', 'Comprendre la tournure impersonnelle il faut + infinitif ou nom'),
      b('Recognise negative prohibition (il ne faut pas / vous ne pouvez pas)', 'Repérer l’interdiction négative (il ne faut pas / vous ne pouvez pas)'),
    ],
    12,
    [
      exam(
        b('Why modals drive TEF rules and workplace items', 'Pourquoi les modaux dominent les règlements au TEF'),
        b('Across TEF **Compréhension écrite** (40 Q, 60 min) and **Compréhension orale** (40 Q, 40 min, single play, 0 penalty), safety announcements, pool rules, and administrative emails rely heavily on **devoir**, **pouvoir**, **vouloir**, and **il faut**. Confusing *pouvez* (allowed) with *devez* (mandatory) reverses the right answer.', 'En **CE** (40 Q, 60 min) et en **CO** (40 Q, 40 min, écoute unique, 0 pénalité), règlements, consignes de sécurité et courriels professionnels utilisent constamment **devoir**, **pouvoir**, **vouloir** et **il faut**. Confondre *pouvez* (permis) et *devez* (obligatoire) inverse le sens de la question.'),
      ),
      card(
        b('Four essential modals + infinitive', 'Quatre modaux essentiels + infinitif'),
        b('**pouvoir** (*je peux, vous pouvez*) = ability or permission. **vouloir** (*je veux, je voudrais*) = desire or polite request. **devoir** (*je dois, vous devez*) = personal duty or requirement. **il faut** (impersonal, only *il*) = general rule (*il faut réserver*, *il faut un passeport*). Negative prohibition: **il ne faut pas** (must not).', '**pouvoir** (*je peux, vous pouvez*) = capacité ou permission. **vouloir** (*je veux, je voudrais*) = volonté ou demande polie. **devoir** (*je dois, vous devez*) = obligation personnelle. **il faut** (impersonnel, toujours *il*) = règle générale (*il faut réserver*, *il faut un passeport*). Interdiction : **il ne faut pas**.'),
        {
          table: {
            head: [b('Modal', 'Modal'), b('Meaning', 'Sens'), b('Example', 'Exemple')],
            rows: [
              ['pouvoir + inf.', b('can / may', 'capacité / permission'), 'On peut payer par carte.'],
              ['vouloir + inf.', b('want / would like', 'souhait / demande'), 'Je voudrais changer d’horaire.'],
              ['devoir + inf.', b('must / have to', 'obligation personnelle'), 'Vous devez signer ici.'],
              ['il faut + inf. / noun', b('it is necessary to', 'nécessité générale'), 'Il faut arriver à 9 h.'],
            ],
          },
        },
      ),
      flash(
        b('Modal signs & rule vocabulary', 'Vocabulaire des consignes et règles'),
        [
          ['il faut', b('it is necessary to / one must', 'exprime une règle générale')],
          ['il ne faut pas', b('one must not (prohibition)', 'interdiction formelle')],
          ['je dois', b('I must / I have to', 'obligation personnelle')],
          ['vous pouvez', b('you may / you can', 'autorisation ou possibilité')],
          ['je voudrais', b('I would like (polite)', 'demande polie')],
          ['il est interdit de', b('it is forbidden to', 'interdiction stricte affichée')],
        ],
      ),
      doc(
        {
          look: 'notice',
          title: b('Municipal Pool Rules', 'Règlement de la piscine municipale'),
          text: 'RÈGLEMENT DU BASSIN\nPour entrer dans l’eau, il faut porter un bonnet de bain. Avant de nager, vous devez prendre une douche savonnée.\nIl est interdit de manger au bord du bassin.',
        },
        b('What is mandatory before entering the water?', 'Qu’est-ce qui est obligatoire avant d’entrer dans l’eau ?'),
        [
          b('Wearing a swim cap and taking a soapy shower', 'Porter un bonnet de bain et prendre une douche savonnée'),
          b('Eating a light snack beside the pool', 'Manger un goûter au bord du bassin'),
          b('Bringing your own towel from home', 'Apporter sa propre serviette de maison'),
          b('Booking a lane twenty minutes early', 'Réserver un couloir vingt minutes avant'),
        ],
        { timer: 40 },
      ),
      hear(
        'Attention mesdames et messieurs, avant le contrôle de sécurité, vous devez sortir vos ordinateurs de votre sac. Vous ne pouvez pas garder de bouteille d’eau de plus de cent millilitres.',
        b('What must passengers remove from their bags?', 'Que doivent sortir les passagers de leur sac ?'),
        [
          b('Their laptops', 'Leurs ordinateurs'),
          b('All books and notebooks', 'Tous les livres et cahiers'),
          b('Small bottles under 100 ml', 'Les petites bouteilles de moins de 100 ml'),
          b('Their boarding passes', 'Leurs cartes d’embarquement'),
        ],
        { voice: 'm', timer: 35 },
      ),
      mc(P.form, ['il faut', 'vous faut', 'on faut', 'il doit'], {
        fr: 'Pour obtenir ce certificat de résidence, ___ remplir le formulaire en ligne avant vendredi.',
        explain: b('Impersonal rule without a named subject uses il faut.', 'Une règle impersonnelle sans sujet précis utilise il faut.'),
      }),
      mc(P.form, ['pouvons', 'pouvez', 'devons', 'voulons'], {
        fr: 'Excusez-moi, est-ce que nous ___ payer par carte sans contact à ce guichet ?',
      }),
      sort(
        b('Sort each sentence by its modal meaning.', 'Classez chaque phrase selon le sens du modal.'),
        [b('Obligation (devoir / il faut)', 'Obligation (devoir / il faut)'), b('Permission / Possibility (pouvoir)', 'Permission / Possibilité (pouvoir)'), b('Wish / Request (vouloir)', 'Souhait / Demande (vouloir)')],
        [
          ['Vous devez présenter une pièce d’identité.', 0],
          ['Il faut arriver dix minutes avant.', 0],
          ['Vous pouvez réserver en ligne.', 1],
          ['On peut payer en espèces.', 1],
          ['Je voudrais changer ma date de rendez-vous.', 2],
          ['Elle veut apprendre le français.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Demain, je ___ arriver tôt au travail, mais je ne ___ pas prendre ma voiture : il ___ prendre le métro.',
        [['dois'], ['peux'], ['faut']],
        {
          choices: [
            ['dois', 'peut', 'faut'],
            ['peux', 'dois', 'veux'],
            ['faut', 'doit', 'peut'],
          ],
          explain: b('Personal duty = je dois; impossibility = je ne peux pas; general necessity = il faut.', 'Obligation = je dois ; impossibilité = je ne peux pas ; nécessité générale = il faut.'),
        },
      ),
      ord(P.order, 'Vous devez signer ce document avant de partir.', {
        extra: ['faut', 'pouvez'],
        tr: 'You must sign this document before leaving.',
      }),
      conj(
        'devoir',
        b('present', 'présent'),
        [['je', 'dois'], ['tu', 'dois'], ['il / elle', 'doit'], ['nous', 'devons'], ['vous', 'devez'], ['ils / elles', 'doivent']],
        { given: [0], explain: b('Watch stem shift: dois/doit -> devons/devez -> doivent.', 'Attention aux changements de radical : dois -> devons -> doivent.') },
      ),
    ],
    [
      b('pouvoir = can/may; vouloir = want (polite: je voudrais); devoir = must; il faut = general rule.', 'pouvoir = capacité/permission ; vouloir = désir ; devoir = obligation ; il faut = règle générale.'),
      b('il faut is strictly impersonal (never *vous faut* or *on faut*).', 'il faut est toujours impersonnel (jamais *vous faut* ni *on faut*).'),
      b('il ne faut pas expresses strict prohibition (must not).', 'il ne faut pas exprime une interdiction.'),
    ],
    [
      ['le bonnet de bain', b('swim cap', 'bonnet obligatoire à la piscine')],
      ['le contrôle de sécurité', b('security screening', 'vérification des bagages à l’aéroport')],
      ['en espèces', b('in cash', 'avec des billets ou des pièces')],
      ['la pièce d’identité', b('ID card / passport', 'document officiel d’identité')],
      ['savonné / savonnée', b('with soap', 'avec du savon')],
    ],
  ),

  lesson(
    C, 2,
    ['tef26-gr-05-l2-comparisons-and-superlatives', 'tef26-gr-05-l2-comparaisons-et-superlatifs'],
    b('Comparisons, meilleur and mieux', 'Comparaisons, meilleur et mieux'),
    b('Compare prices, apartments, and habits accurately and master the meilleur vs mieux distinction.', 'Comparer prix, logements et habitudes sans erreur et maîtriser la différence entre meilleur et mieux.'),
    [
      b('Use plus/moins/aussi… que with adjectives and plus/moins/autant de… que with nouns', 'Employer plus/moins/aussi… que (adjectifs) et plus/moins/autant de… que (noms)'),
      b('Avoid *plus bon* by choosing meilleur(e) for nouns and mieux for verbs', 'Éviter *plus bon* grâce à meilleur(e) pour le nom et mieux pour le verbe'),
      b('Understand comparative advantages in TEF housing and service ads', 'Saisir les avantages comparatifs dans les annonces du TEF'),
    ],
    12,
    [
      card(
        b('Three comparison formulas: adjectives, verbs, nouns', 'Trois structures de comparaison : adjectifs, verbes, noms'),
        b('**1. Adjectives / adverbs:** **plus / moins / aussi + adj. + que** (*Le train est **plus rapide que** le bus*). **2. Verbs:** **verb + plus / moins / autant + que** (*Il travaille **autant que** moi*). **3. Nouns:** **plus de / moins de / autant de + noun + que** (*Il y a **autant de** cafés **que** dans le centre*).', '**1. Adjectifs / adverbes :** **plus / moins / aussi + adj. + que** (*Le train est **plus rapide que** le bus*). **2. Verbes :** **verbe + plus / moins / autant + que** (*Il travaille **autant que** moi*). **3. Noms :** **plus de / moins de / autant de + nom + que** (*Il y a **autant de** cafés **que** dans le centre*).'),
        {
          table: {
            head: [b('What you compare', 'Ce qu’on compare'), b('More / Less / Equal', 'Plus / Moins / Égalité'), b('Example', 'Exemple')],
            rows: [
              [b('Adjective / adverb', 'Adjectif / adverbe'), 'plus / moins / aussi … que', 'Ce studio est aussi grand que l’autre.'],
              [b('Verb (action)', 'Verbe (action)'), 'plus / moins / autant … que', 'Elle sort moins que toi.'],
              [b('Noun (quantity)', 'Nom (quantité)'), 'plus de / moins de / autant de … que', 'J’ai autant de temps que lui.'],
            ],
          },
        },
      ),
      trap(
        b('Never say *plus bon*! Meilleur vs Mieux', 'Ne dites jamais *plus bon* ! Meilleur contre Mieux'),
        b('French forbids *plus bon* and *plus bien*. Use **meilleur / meilleure / meilleurs / meilleures** (adjective modifying a noun or after *être*: *Ce café est **meilleur**; c’est la **meilleure** offre*). Use **mieux** (invariable adverb modifying a verb: *Il dort **mieux**; elle parle **mieux** français*).', 'Les formes *plus bon* et *plus bien* n’existent pas. Utilisez **meilleur(e)(s)** avec un nom ou après *être* (*Ce café est **meilleur** ; la **meilleure** offre*). Utilisez **mieux** (invariable) pour modifier un verbe (*Il dort **mieux** ; elle parle **mieux** français*).'),
      ),
      flash(
        b('Core comparative frames', 'Structures comparatives clés'),
        [
          ['plus… que', b('more… than (adj./adv.)', 'supériorité sur une qualité')],
          ['moins… que', b('less… than (adj./adv.)', 'infériorité sur une qualité')],
          ['aussi… que', b('as… as (adj./adv.)', 'égalité sur une qualité')],
          ['autant de… que', b('as much / many… as (nouns)', 'égalité sur une quantité de nom')],
          ['meilleur(e)', b('better (adjective + noun)', 'comparatif de bon')],
          ['mieux', b('better (adverb + verb)', 'comparatif de bien')],
        ],
      ),
      hear(
        'Le quartier Saint-Roch est plus animé que Limoilou, mais les loyers y sont aussi plus élevés. En revanche, on trouve autant de cafés et de jolis parcs dans les deux secteurs.',
        b('How does Saint-Roch compare to Limoilou?', 'Comment Saint-Roch se compare-t-il à Limoilou ?'),
        [
          b('More lively, with higher rents and equally many cafés and parks', 'Plus animé, avec des loyers plus élevés et autant de cafés et de parcs'),
          b('Quieter and much cheaper than Limoilou', 'Plus calme et beaucoup moins cher que Limoilou'),
          b('It has fewer parks but lower rents', 'Il compte moins de parcs mais des loyers plus bas'),
          b('It has no cafés compared with Limoilou', 'Il n’a aucun café comparé à Limoilou'),
        ],
        { voice: 'f2', timer: 40 },
      ),
      mc(P.word, ['moins … que', 'moins de … que', 'aussi … de', 'plus … de'], {
        fr: 'Sur ce trajet, le train coûte ___ cher ___ l’avion.',
      }),
      mc(P.word, ['mieux', 'meilleur', 'plus bien', 'meilleure'], {
        fr: 'Depuis qu’il dort huit heures par nuit, il travaille beaucoup ___.',
        explain: b('Modifies the verb travaille -> adverb mieux (invariable).', 'Modifie le verbe travaille -> adverbe mieux (invariable).'),
      }),
      mc(P.word, ['autant d’ … que', 'aussi … que', 'autant … de', 'aussi d’ … que'], {
        fr: 'Dans cette entreprise, il y a ___ employés ___ l’an dernier.',
        explain: b('Comparing a plural noun (employés) requires autant d’ … que.', 'Pour comparer un nom (employés), on utilise autant de / d’ … que.'),
      }),
      pairs(
        P.match,
        [
          ['plus rapide que', b('faster than', 'supériorité en vitesse')],
          ['moins cher que', b('less expensive than', 'prix inférieur')],
          ['aussi grand que', b('as large as', 'taille égale')],
          ['autant de temps que', b('as much time as', 'quantité de temps égale')],
          ['la meilleure offre', b('the best offer', 'superlatif de bon (féminin)')],
        ],
      ),
      gap(
        P.completeText,
        'Cette nouvelle bibliothèque est ___ grande ___ l’ancienne, et la connexion internet est ___ !',
        [['plus'], ['que'], ['meilleure']],
        {
          choices: [
            ['plus', 'autant', 'mieux'],
            ['que', 'de', 'qu’'],
            ['meilleure', 'mieux', 'plus bonne'],
          ],
          explain: b('plus grande que, and féminine adjective connexion -> meilleure.', 'plus grande que, et nom féminin connexion -> meilleure.'),
        },
      ),
      ord(P.order, 'Le métro est plus rapide que le bus aux heures de pointe.', {
        extra: ['mieux', 'autant'],
        tr: 'The metro is faster than the bus at rush hour.',
      }),
      say(
        'C’est la meilleure boulangerie du quartier et les prix sont moins chers.',
        'It is the best bakery in the neighbourhood and the prices are cheaper.',
        { tip: b('Match feminine agreement on meilleure before boulangerie.', 'Prononcez bien le son féminin de meilleure devant boulangerie.') },
      ),
    ],
    [
      b('Adjectives/adverbs take aussi… que; verbs take autant que; nouns take autant de… que.', 'Adjectifs : aussi… que ; verbes : autant que ; noms : autant de… que.'),
      b('Never use *plus bon* or *plus bien*: use meilleur(e)(s) with nouns and mieux with verbs.', 'Jamais *plus bon* ni *plus bien* : meilleur(e)(s) pour le nom, mieux pour le verbe.'),
      b('Superlatives follow noun gender: le meilleur tarif, la meilleure solution.', 'Le superlatif s’accorde avec le nom : le meilleur tarif, la meilleure solution.'),
    ],
    [
      ['animé / animée', b('lively, bustling', 'plein de vie et d’activités')],
      ['élevé / élevée', b('high (price, rent)', 'cher, important en montant')],
      ['les heures de pointe (f.)', b('rush hour', 'moments où le trafic est le plus dense')],
      ['en revanche', b('on the other hand', 'par opposition')],
      ['le loyer', b('monthly rent', 'somme payée chaque mois pour un logement')],
    ],
  ),

  lesson(
    C, 3,
    ['tef26-gr-05-l3-quantities-and-partitives', 'tef26-gr-05-l3-quantites-et-partitifs'],
    b('Partitives and quantity expressions', 'Partitifs et expressions de quantité'),
    b('Master du / de la / des vs de / d’ after quantity adverbs, weights, and negative verbs.', 'Maîtriser du / de la / des contre de / d’ après les adverbes de quantité, poids et négations.'),
    [
      b('Distinguish unspecified amounts (du, de la, des) from fixed quantities (de / d’)', 'Séparer les quantités indéterminées (du, de la, des) des quantités précises (de / d’)'),
      b('Separate un peu de (a little, positive) from peu de (too little, negative)', 'Distinguer un peu de (suffisant) de peu de (insuffisant)'),
      b('Handle shopping receipts, recipes, and catering dialogues naturally', 'Comprendre tickets de caisse, recettes et commandes courantes'),
    ],
    13,
    [
      card(
        b('Partitives vs quantity expressions + de', 'Articles partitifs contre expressions de quantité + de'),
        b('For an unspecified amount, use **du** (*du pain*), **de la** (*de la farine*), **de l’** (*de l’eau*), or **des** (*des œufs*). The moment you specify a quantity with **beaucoup, trop, assez, peu, un peu, un kilo, un litre, une boîte**, or a **negative** (**pas**), the article collapses to **de / d’**: *beaucoup **de** fruits*, *un litre **de** lait*, *pas **de** beurre*.', 'Pour une quantité indéterminée, employez **du** (*du pain*), **de la** (*de la farine*), **de l’** (*de l’eau*) ou **des** (*des œufs*). Dès qu’une quantité est précisée avec **beaucoup, trop, assez, peu, un peu, un kilo, un litre, une boîte** ou une **négation** (**pas**), tout devient simplement **de / d’** : *beaucoup **de** fruits*, *un litre **de** lait*, *pas **de** beurre*.'),
        {
          ex: [
            ['J’achète des pommes, mais je prends seulement un kilo de poires.', 'I buy some apples, but I only take one kilo of pears.'],
            ['Il faut beaucoup d’eau et très peu de sel.', 'You need lots of water and very little salt.'],
          ],
        },
      ),
      trap(
        b('Un peu de (positive) vs Peu de (insufficient), and never *beaucoup des*!', 'Un peu de (positif) contre Peu de (insuffisant), et jamais *beaucoup des* !'),
        b('**un peu de** = a small helpful amount (*Il reste un peu de café* = good!). **peu de** = not enough, scarce (*Il a peu de temps* = almost none). Also remember: **beaucoup de**, **trop de**, and **assez de** take **de / d’**, almost never *des* in general statements!', '**un peu de** exprime une petite quantité suffisante (*Il reste un peu de café*). **peu de** signifie une quantité insuffisante (*Il a peu de temps*). De plus, **beaucoup de**, **trop de** et **assez de** prennent toujours **de / d’** dans les énoncés généraux (jamais *beaucoup des* !).'),
      ),
      doc(
        {
          look: 'receipt',
          title: b('Épicerie des Halles - Receipt', 'Épicerie des Halles - Ticket'),
          text: 'ÉPICERIE DES HALLES\n2 kg de pommes : 5,40 EUR\n1 litre de lait : 1,35 EUR\n500 g de fromage : 8,90 EUR\nPas de sac plastique (sac réutilisable : +0,50 EUR)',
        },
        b('What adds an extra 0.50 EUR to the bill?', 'Qu’est-ce qui coûte 0,50 EUR en supplément ?'),
        [
          b('A reusable shopping bag', 'Un sac réutilisable'),
          b('Two kilos of apples', 'Deux kilos de pommes'),
          b('Plastic bags at the register', 'Les sacs en plastique à la caisse'),
          b('Half a kilo of cheese', 'Cinq cents grammes de fromage'),
        ],
        { timer: 40 },
      ),
      hear(
        'Pour rester en bonne forme cet hiver, il faut boire assez d’eau pendant la journée, manger beaucoup de légumes frais et ne pas mettre trop de sel dans vos plats.',
        b('What should listeners avoid putting too much of in their food?', 'Que faut-il éviter de mettre en trop grande quantité ?'),
        [
          b('Salt', 'Du sel'),
          b('Fresh vegetables', 'Des légumes frais'),
          b('Drinking water', 'De l’eau'),
          b('Winter fruit', 'Des fruits d’hiver'),
        ],
        { voice: 'f', timer: 35 },
      ),
      dlg(
        b('Ordering catering for an office workshop', 'Commander le goûter pour un atelier'),
        b('Sam calls a local caterer to confirm fruit, juice, and bread quantities.', 'Sam téléphone à un traiteur pour ajuster les quantités d’une commande.'),
        [['Sam', 'm2'], ['Traiteur', 'f']],
        [
          [1, 'Bonjour, Traiteur Soleil ! C’est pour la commande de vendredi matin ?', 'Hello, Soleil Catering! Is this for Friday morning’s order?'],
          [0, {
            options: [
              'Oui, exactement ! Il nous faut trois kilos de pommes et deux litres de jus d’orange.',
              'Oui, exactement ! Il nous faut trois kilos des pommes et deux litres du jus.',
              'Oui, exactement ! Il nous faut trois kilos les pommes et deux litres jus.',
              'Oui, exactement ! Nous faut trois kilos de pommes et deux litres de le jus.',
            ],
            explain: b('After weights and measures (kilos, litres), always use de / d’.', 'Après les poids et mesures (kilos, litres), employez toujours de / d’.'),
          }],
          [1, 'C’est noté. Avez-vous aussi besoin de baguettes supplémentaires ?', 'Noted. Do you also need extra baguettes?'],
          [0, {
            options: [
              'Non merci, nous avons déjà assez de pain, il ne faut pas ajouter d’autres baguettes.',
              'Non merci, nous avons déjà assez du pain, il faut pas des autres baguettes.',
              'Non merci, nous avons beaucoup du pain et pas du beurre.',
              'Non merci, il reste peu de pain mais on veut trop de baguettes.',
            ],
            explain: b('assez de pain (no du!) + il ne faut pas ajouter d’autres baguettes.', 'assez de pain (sans du !) et pas d’autres baguettes.'),
          }],
          [1, 'Parfait, tout sera livré à neuf heures pile !', 'Perfect, everything will be delivered at 9 a.m. sharp!'],
        ],
      ),
      sort(
        b('Sort by whether the phrase takes a partitive (du / de la / des) or de / d’.', 'Classez selon le choix : partitif (du/de la/des) ou de / d’.'),
        [b('Partitive (du / de la / des)', 'Partitif (du / de la / des)'), b('Fixed de / d’', 'Toujours de / d’')],
        [
          ['Je bois ___ café.', 0],
          ['Il achète ___ légumes.', 0],
          ['Nous buvons ___ eau minérale.', 0],
          ['Il y a beaucoup ___ monde.', 1],
          ['Elle met trop ___ sucre.', 1],
          ['Il ne reste pas ___ farine.', 1],
        ],
      ),
      mc(P.word, ['trop de', 'trop du', 'beaucoup des', 'assez des'], {
        fr: 'Dans ce bureau ouvert, il y a ___ bruit pour se concentrer.',
      }),
      gap(
        P.completeText,
        'Pour ce gâteau, il faut ___ farine, ___ œufs, mais pas ___ beurre. Ajoutez seulement un peu ___ sucre.',
        [['de la'], ['des'], ['de'], ['de']],
        {
          choices: [
            ['de la', 'de', 'du'],
            ['des', 'de', 'les'],
            ['de', 'du', 'des'],
            ['de', 'du', 'de le'],
          ],
          explain: b('Positive partitives: de la farine, des œufs; negative & un peu: pas de beurre, un peu de sucre.', 'Partitifs positifs : de la farine, des œufs ; négation et quantité : pas de beurre, un peu de sucre.'),
        },
      ),
      ord(P.order, 'Nous avons assez de temps pour finir l’exercice.', {
        extra: ['du', 'des'],
        tr: 'We have enough time to finish the exercise.',
      }),
      conj(
        'pouvoir',
        b('present', 'présent'),
        [['je', 'peux'], ['tu', 'peux'], ['il / elle', 'peut'], ['nous', 'pouvons'], ['vous', 'pouvez'], ['ils / elles', 'peuvent']],
        { given: [0], explain: b('Watch stem changes: peux/peut -> pouvons/pouvez -> peuvent.', 'Attention aux radicaux : peux -> pouvons -> peuvent.') },
      ),
      dict('Il faut acheter un kilo de pommes et un peu de fromage.', {
        voice: 'm',
        hint: b('Both un kilo de and un peu de take plain de.', 'Un kilo de et un peu de prennent tous les deux simple de.'),
      }),
    ],
    [
      b('Unspecified amount -> du, de la, de l’, des; quantity or negation -> de / d’.', 'Quantité indéfinie -> du, de la, de l’, des ; quantité précise ou négation -> de / d’.'),
      b('un peu de = a small positive amount; peu de = insufficient / scarce.', 'un peu de = un peu (positif) ; peu de = pas assez (négatif).'),
      b('Never write *beaucoup des* or *trop du* in general quantity phrases.', 'N’écrivez jamais *beaucoup des* ni *trop du* dans les quantités générales.'),
    ],
    [
      ['le sac réutilisable', b('reusable bag', 'sac solide qu’on utilise plusieurs fois')],
      ['le sel', b('salt', 'condiment blanc utilisé en cuisine')],
      ['la farine', b('flour', 'poudre blanche pour faire le pain ou les gâteaux')],
      ['le traiteur', b('caterer', 'professionnel qui prépare des repas sur commande')],
      ['en bonne forme', b('in good shape, healthy', 'en bonne santé')],
    ],
  ),

  lesson(
    C, 4,
    ['tef26-gr-05-l4-persuasion-and-precision', 'tef26-gr-05-l4-convaincre-avec-precision'],
    b('Persuading with modals & comparisons', 'Convaincre avec modaux et comparatifs'),
    b('Combine comparisons, quantities, and modals seamlessly to build convincing TEF EO Section B and EE Section B arguments.', 'Associer comparaisons, quantités et modaux pour construire des arguments solides en EO et EE section B.'),
    [
      b('Weigh pros and cons between two options in ads and discussions', 'Comparer les avantages et inconvénients de deux options'),
      b('Use modals and comparatives together to persuade a friend (TEF EO-B)', 'Combiner modaux et comparatifs pour convaincre un ami (TEF EO-B)'),
      b('Upgrade basic phrases into clearer A2-B1 structures', 'Remplacer des tournures familières par des phrases précises A2-B1'),
    ],
    13,
    [
      tip(
        b('The TEF Section B persuasion toolkit', 'La boîte à outils persuasion pour la section B du TEF'),
        b('In **TEF Expression orale Section B** (10-min friend persuasion) and **Expression écrite Section B** (200+ words reader letter), strong answers blend three moves: **1. Compare options** (*Le train est moins fatigant que la voiture*), **2. Quantify impact** (*Il y a beaucoup moins de stress et plus de temps*), and **3. Suggest a practical action** (*Il faut juste réserver aujourd’hui*).', 'En **EO section B** (convaincre un ami en 10 min) et en **EE section B** (lettre de 200+ mots), les arguments efficaces combinent : **1. Comparer** (*Le train est moins fatigant que la voiture*), **2. Quantifier** (*Il y a moins de stress et plus de temps*), et **3. Proposer l’action** (*Il faut juste réserver ce soir*).'),
      ),
      doc(
        {
          look: 'ad',
          title: b('Sports Club Comparison', 'Comparatif de deux clubs de sport'),
          text: 'CLUB ÉNERGIE : 39 EUR/mois | Ouvert 24 h/24 | Pas de piscine.\nCLUB OLYMPIA : 52 EUR/mois | Ouvert de 7 h à 22 h | Piscine et sauna inclus.',
        },
        b('Which advantage belongs to Club Énergie?', 'Quel avantage correspond au Club Énergie ?'),
        [
          b('It is cheaper and open 24 hours a day', 'Il est moins cher et ouvert 24 h/24'),
          b('It has better swimming facilities than Olympia', 'Il propose une meilleure piscine qu’Olympia'),
          b('It offers a sauna for the same monthly price', 'Il inclut un sauna pour le même tarif'),
          b('It opens only between 7 a.m. and 10 p.m.', 'Il est ouvert uniquement de 7 h à 22 h'),
        ],
        { timer: 45 },
      ),
      hear(
        'Écoute, je sais que l’appartement du centre-ville est plus grand, mais il coûte beaucoup trop cher et il y a plus de bruit le soir. Dans l’autre quartier, le loyer est moins élevé et on peut aller au bureau à pied !',
        b('Why does the speaker prefer the second neighbourhood?', 'Pourquoi le locuteur préfère-t-il l’autre quartier ?'),
        [
          b('Rent is lower and they can walk to work', 'Le loyer est moins élevé et ils peuvent marcher jusqu’au bureau'),
          b('The apartment there is much larger', 'L’appartement y est beaucoup plus grand'),
          b('There is more nightlife noise in the evening', 'Il y a plus d’animation sonore le soir'),
          b('It is farther from the office than downtown', 'Il est plus loin du bureau que le centre'),
        ],
        { voice: 'm', timer: 40 },
      ),
      dlg(
        b('TEF EO-B mini-simulation: train vs car for a weekend trip', 'Mini-simulation TEF EO-B : train contre voiture'),
        b('Inès convinces her friend Tom to take the train for their weekend trip.', 'Inès convainc son ami Tom de prendre le train plutôt que la voiture pour le week-end.'),
        [['Inès', 'f'], ['Tom', 'm2']],
        [
          [1, 'Franchement, en voiture c’est plus flexible, non ? On part quand on veut !', 'Honestly, by car it’s more flexible, right? We leave whenever we want!'],
          [0, {
            options: [
              'C’est vrai, mais le vendredi soir il y a beaucoup de bouchons, et le train est moins fatigant que la voiture.',
              'C’est vrai, mais le train est plus bien que la voiture et il y a trop des gens sur l’autoroute.',
              'C’est vrai, mais nous faut prendre le train parce qu’il est aussi rapide de la voiture.',
              'C’est vrai, mais la voiture coûte moins chère que rien du tout.',
            ],
            explain: b('Acknowledge the friend’s point (C’est vrai, mais…), quantify traffic (beaucoup de bouchons), and compare (moins fatigant que).', 'Reconnaissez l’argument (C’est vrai, mais…), puis comparez avec beaucoup de bouchons et moins fatigant que.'),
          }],
          [1, 'Peut-être, mais les billets de train sont souvent trop chers à la dernière minute.', 'Maybe, but train tickets are often too expensive at the last minute.'],
          [0, {
            options: [
              'Tu as raison, c’est pourquoi il faut réserver nos places dès ce soir pour obtenir le meilleur tarif.',
              'Tu as raison, alors nous devons payer plus cher demain matin sans chercher.',
              'Tu as raison, mais on ne peut jamais avoir des meilleurs billets ce soir.',
              'Tu as raison, il ne faut pas comparer les prix avant de partir.',
            ],
            explain: b('Use il faut + infinitive and meilleur tarif to propose an immediate solution.', 'Utilisez il faut + infinitif et meilleur tarif pour proposer une solution concrète.'),
          }],
          [1, 'D’accord, regardons les horaires ensemble ce soir !', 'Okay, let’s check the timetable together tonight!'],
        ],
      ),
      mc(P.word, ['plus d’', 'plus des', 'aussi', 'meilleur'], {
        fr: 'Entre ces deux offres d’emploi, celle de Québec propose ___ avantages sociaux.',
      }),
      mc(P.word, ['doit', 'faut', 'peut', 'veut'], {
        fr: 'Pour signer le bail, chaque nouveau locataire ___ obligatoirement fournir une attestation d’assurance.',
        explain: b('Obligatoirement + named subject (chaque locataire) -> doit.', 'Avec un sujet nommé (chaque locataire) et obligatoirement -> doit.'),
      }),
      gap(
        P.completeText,
        'Cette maison est ___ chère ___ l’appartement, et elle a ___ de lumière, mais il ___ faire quelques travaux de peinture.',
        [['moins'], ['que'], ['plus'], ['faut']],
        {
          choices: [
            ['moins', 'peu', 'mieux'],
            ['que', 'de', 'qu’'],
            ['plus', 'aussi', 'très'],
            ['faut', 'doit', 'peut'],
          ],
          explain: b('moins chère que, plus de lumière, and impersonal il faut faire.', 'moins chère que, plus de lumière et tournure impersonnelle il faut faire.'),
        },
      ),
      ord(P.order, 'Il y a beaucoup moins de circulation le dimanche matin.', {
        extra: ['des', 'aussi'],
        tr: 'There is much less traffic on Sunday morning.',
      }),
      pairs(
        P.match,
        [
          ['On est obligé de réserver.', 'Il faut réserver à l’avance.'],
          ['C’est permis d’entrer ici.', 'Vous pouvez entrer ici.'],
          ['Le prix est plus bas.', 'C’est moins cher qu’avant.'],
          ['La qualité est supérieure.', 'C’est de meilleure qualité.'],
          ['La quantité est excessive.', 'Il y en a beaucoup trop.'],
        ],
        true,
      ),
      say(
        'Cet appartement est plus calme et il a autant de rangements que l’autre.',
        'This apartment is quieter and it has as much storage as the other one.',
        { tip: b('Keep clear liaison in autant de rangements without adding des.', 'Prononcez nettement autant de rangements sans ajouter des.') },
      ),
      dict('Nous devons travailler plus vite pour finir à l’heure.', {
        voice: 'f2',
        hint: b('Watch the verb devons and the expression à l’heure.', 'Vérifiez la forme devons et l’expression à l’heure.'),
      }),
    ],
    [
      b('In TEF Section B persuasion: acknowledge first (C’est vrai, mais…), compare, then propose action (il faut).', 'En section B : validez brièvement (C’est vrai, mais…), comparez, puis proposez avec il faut.'),
      b('Use plus de / moins de / autant de before nouns when weighing options.', 'Utilisez plus de / moins de / autant de devant les noms pour peser le pour et le contre.'),
      b('Reserve devoir for named subjects (vous devez) and il faut for impersonal rules.', 'Réservez devoir à un sujet précis (vous devez) et il faut à la règle impersonnelle.'),
    ],
    [
      ['les bouchons (m.)', b('traffic jams', 'embouteillages sur la route')],
      ['les avantages sociaux (m.)', b('employee benefits', 'avantages en plus du salaire')],
      ['l’attestation d’assurance (f.)', b('insurance certificate', 'preuve écrite d’assurance')],
      ['les rangements (m.)', b('storage space, closets', 'placards et armoires')],
      ['à la dernière minute', b('at the last minute', 'juste avant l’échéance')],
    ],
  ),

  lesson(
    C, 5,
    ['tef26-gr-05-l5-graded-assignment', 'tef26-gr-05-l5-devoir-note'],
    b('Graded TEF Assignment: Modals & Comparisons', 'Devoir noté type TEF : modaux et comparaisons'),
    b('Complete a timed A2 synthesis check covering rules, consumer comparisons, partitives, modals, and strict dictation.', 'Passez une évaluation chronométrée sur les règlements, comparatifs, partitifs, modaux et une dictée finale.'),
    [
      b('Evaluate rules, prices, and quantities in timed TEF reading and listening items', 'Analyser règles, tarifs et quantités en temps limité'),
      b('Combine modals, comparisons, and quantity structures accurately', 'Combiner modaux, comparatifs et quantités sans faute'),
      b('Transcribe a comparative synthesis sentence with strict accent accuracy', 'Réussir une dictée comparative exigeante sur les accents'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Modals, Comparisons & Quantities', 'Devoir noté type TEF : modaux, comparaisons et quantités'),
        b('Finish these **10 timed exam items** aligned with TEF **Compréhension écrite** (40 Q, 60 min, free nav) and **Compréhension orale** (40 Q, 40 min, single play, 0 penalty). Clean control of **devoir / il faut**, **meilleur / mieux**, and **de / du** directly boosts A2 -> B1 accuracy toward **NCLC 7** and **TEF IRN 2026**.', 'Complétez ces **10 exercices chronométrés** dans le format **CE** et **CO** du TEF (**0 pénalité**, écoute unique en CO). Maîtriser **devoir / il faut**, **meilleur / mieux** et **de / du** consolide le passage A2 -> B1 vers le **NCLC 7** et le **TEF IRN 2026**.'),
      ),
      doc(
        {
          look: 'notice',
          title: b('Library Computer Room', 'Salle informatique - Règlement'),
          text: 'SALLE INFORMATIQUE\nLes étudiants peuvent utiliser les ordinateurs pendant deux heures maximum par jour. Il faut réserver sa place à l’accueil et il ne faut pas boire près des écrans.',
        },
        b('What rule applies in the library computer room?', 'Quelle règle s’applique dans la salle informatique ?'),
        [
          b('Students must book a seat and may use computers for up to two hours', 'Il faut réserver sa place et on peut utiliser les postes deux heures maximum'),
          b('Drinking water next to screens is allowed for two hours', 'On peut boire près des écrans pendant deux heures'),
          b('Students do not need a reservation on weekdays', 'Aucune réservation n’est demandée en semaine'),
          b('Computers are reserved strictly for staff members', 'Les ordinateurs sont réservés uniquement au personnel'),
        ],
        { timer: 45 },
      ),
      doc(
        {
          look: 'article',
          title: b('Consumer Guide - Electric Bikes', 'Guide conso - Vélo électrique'),
          text: 'LE CHOIX DES CYCLISTES\nLe vélo électrique coûte plus cher à l’achat que le vélo classique, mais il demande beaucoup moins d’effort dans les montées et permet de faire autant de kilomètres sans fatigue.',
        },
        b('According to the article, what is one advantage of the electric bike?', 'Selon l’article, quel est un avantage du vélo électrique ?'),
        [
          b('It requires far less effort uphill while covering just as many kilometres', 'Il demande moins d’effort en montée pour faire autant de kilomètres'),
          b('It costs less to buy than a traditional bicycle', 'Il coûte moins cher à l’achat qu’un vélo classique'),
          b('It can only travel short distances in flat areas', 'Il permet de faire moins de kilomètres sur terrain plat'),
          b('It requires more physical effort from the cyclist', 'Il demande davantage d’effort physique au cycliste'),
        ],
        { timer: 45 },
      ),
      hear(
        'En raison des travaux sur la voie quatre, les voyageurs doivent emprunter le passage souterrain pour rejoindre le quai. Il faut compter cinq minutes de plus qu’à l’habitude.',
        b('What must passengers do because of the track work?', 'Que doivent faire les voyageurs en raison des travaux ?'),
        [
          b('Use the underground walkway and allow five extra minutes', 'Passer par le passage souterrain et prévoir cinq minutes de plus'),
          b('Wait on track four for an extra five minutes', 'Attendre cinq minutes de plus sur la voie quatre'),
          b('Take the replacement bus outside the station', 'Prendre un bus de remplacement devant la gare'),
          b('Cancel their ticket at the main counter', 'Annuler leur billet au guichet principal'),
        ],
        { voice: 'f', timer: 40 },
      ),
      hear(
        'Beaucoup de gens ne boivent pas assez d’eau au bureau pendant la journée. Il vaut mieux garder une gourde près de soi plutôt que de prendre trop de café.',
        b('What does the speaker advise office workers to do?', 'Que conseille l’intervenant aux employés de bureau ?'),
        [
          b('Keep a water bottle nearby instead of drinking too much coffee', 'Garder une gourde d’eau près de soi plutôt que de boire trop de café'),
          b('Drink several cups of coffee for better energy', 'Boire plusieurs tasses de café pour rester en forme'),
          b('Avoid drinking water during working hours', 'Éviter de boire de l’eau pendant les heures de travail'),
          b('Buy bottled coffee every afternoon', 'Acheter du café en bouteille chaque après-midi'),
        ],
        { voice: 'm2', timer: 40 },
      ),
      mc(P.word, ['un peu de … du', 'un peu du … de', 'peu des … du', 'trop du … de la'], {
        fr: 'Pour cette recette rapide, tu dois ajouter ___ sucre et ___ lait tiède.',
      }),
      mc(P.word, ['meilleur que', 'mieux que', 'plus bon que', 'meilleure que'], {
        fr: 'Selon l’enquête de satisfaction, le service de cette année est bien ___ celui de l’an passé.',
      }),
      gap(
        P.completeText,
        'Dans le nouveau bureau, il y a ___ d’espace ___ avant, mais nous ___ arriver plus tôt parce qu’il ___ prendre deux bus.',
        [['plus'], ['qu’'], ['devons'], ['faut']],
        {
          choices: [
            ['plus', 'aussi', 'très'],
            ['qu’', 'que', 'de'],
            ['devons', 'faut', 'peu'],
            ['faut', 'doit', 'veut'],
          ],
          explain: b('plus d’espace qu’avant (elision before avant), nous devons (subject nous), il faut (impersonal).', 'plus d’espace qu’avant (élision), nous devons (sujet nous), il faut (impersonnel).'),
        },
      ),
      ord(P.order, 'Il ne faut pas mettre trop de sel dans la soupe.', {
        extra: ['du', 'des'],
        tr: 'You must not put too much salt in the soup.',
      }),
      conj(
        'vouloir',
        b('present', 'présent'),
        [['je', 'veux'], ['tu', 'veux'], ['il / elle', 'veut'], ['nous', 'voulons'], ['vous', 'voulez'], ['ils / elles', 'veulent']],
        { given: [0], explain: b('Vouloir follows the same stem pattern as pouvoir (veux/veut -> voulons -> veulent).', 'Vouloir suit le même modèle que pouvoir (veux -> voulons -> veulent).') },
      ),
      dict('Cette ville est aussi agréable que l’autre, mais il y a moins de bruit.', {
        voice: 'f',
        strict: true,
        prompt: b('Capstone dictation: listen carefully and transcribe the full comparison sentence.', 'Dictée finale : écoutez attentivement et transcrivez toute la phrase comparative.'),
      }),
    ],
    [
      b('devoir (conjugated) vs il faut (impersonal) express rules; pouvoir expresses permission.', 'devoir (conjugué) et il faut (impersonnel) marquent la règle ; pouvoir exprime la permission.'),
      b('meilleur(e)(s) compares nouns; mieux compares verbs; plus/moins/autant de… que compares nouns.', 'meilleur(e)(s) compare des noms ; mieux compare des verbes ; plus/moins/autant de… que compare des noms.'),
      b('Use plain de / d’ after all quantity expressions (trop de, assez de, un peu de, beaucoup de, pas de).', 'Employez simplement de / d’ après toute expression de quantité ou négation.'),
    ],
    [
      ['emprunter', b('to take / go through (a route)', 'suivre un chemin ou passage')],
      ['le passage souterrain', b('underground walkway', 'tunnel pour piétons sous les voies')],
      ['la gourde', b('reusable water bottle', 'bouteille réutilisable')],
      ['l’enquête de satisfaction (f.)', b('customer satisfaction survey', 'questionnaire sur la qualité d’un service')],
      ['la montée', b('uphill slope, climb', 'route qui monte')],
    ],
  ),
];

export default lessons;
