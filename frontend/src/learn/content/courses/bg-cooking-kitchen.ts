import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Take your everyday French into the kitchen at A2 level. Name essential utensils and prep verbs, follow cooking instructions cleanly in the imperative, and describe textures, seasoning, and flavours like a natural cook.',
    'Passez en cuisine en français au niveau A2. Nommez ustensiles et gestes de préparation, suivez des consignes de cuisson à l’impératif et décrivez textures, assaisonnement et saveurs avec précision.',
  ),
  outcomes: [
    b('Name key kitchen tools (poêle, casserole, planche à découper, fouet) and prep verbs', 'Nommer les ustensiles clés (poêle, casserole, planche, fouet) et les verbes de préparation'),
    b('Use cooking methods accurately: faire chauffer, mijoter, bouillir, rôtir, cuire au four', 'Maîtriser les modes de cuisson : faire chauffer, mijoter, bouillir, rôtir, cuire au four'),
    b('Follow and give recipe steps in the imperative (coupez, ajoutez, mélangez)', 'Comprendre et donner des consignes de recette à l’impératif (coupez, ajoutez, mélangez)'),
    b('Describe flavours and textures cleanly: fondant, croustillant, moelleux, relevé, fade', 'Décrire goûts et textures : fondant, croustillant, moelleux, relevé, fade'),
  ],
};

const C = 'bg-cooking-kitchen';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['kitchen-tools-and-prep', 'ustensiles-et-preparation'],
    b('Kitchen tools & prep steps', 'Ustensiles et gestes de préparation'),
    b('Name pans, boards, knives, and bowls, and distinguish peeling, slicing, dicing, and whisking.', 'Nommer poêles, casseroles, planches et couteaux, et distinguer éplucher, couper, hacher et fouetter.'),
    [
      b('Identify everyday utensils: poêle, casserole, saladier, planche à découper, fouet', 'Reconnaître les ustensiles courants : poêle, casserole, saladier, planche, fouet'),
      b('Use exact prep verbs: éplucher, couper en dés, hacher, râper, fouetter, mélanger', 'Employer les gestes précis : éplucher, couper en dés, hacher, râper, fouetter, mélanger'),
      b('Avoid false friends like la casserole vs. un plat à gratin', 'Éviter les faux amis comme la casserole vs un plat à gratin'),
    ],
    13,
    [
      card(
        b('Setting up your kitchen bench', 'Les outils et gestes de base'),
        b(
          'Before turning on the stove, gather **une planche à découper** (cutting board), **un couteau**, **un saladier** (mixing bowl), and **un fouet** (whisk). Then prep your ingredients: **éplucher** (peel), **couper en dés / en rondelles** (dice / slice), **hacher** (finely chop herbs or garlic), **râper** (grate cheese/carrots), and **mélanger** (mix).',
          'Avant d’allumer le feu, sortez **une planche à découper**, **un couteau**, **un saladier** et **un fouet**. Préparez ensuite les ingrédients : **éplucher**, **couper en dés / en rondelles**, **hacher** (ail, persil), **râper** (fromage, carottes) et **mélanger**.',
        ),
        {
          table: {
            head: [b('Tool / Verb', 'Outil / Verbe'), b('Meaning', 'Sens')],
            rows: [
              ['une poêle', b('a frying pan / skillet', 'ustensile plat pour saisir ou frire')],
              ['une casserole', b('a saucepan / pot', 'récipient à bords hauts pour sauces, pâtes')],
              ['un saladier', b('a large mixing/salad bowl', 'grand bol de préparation')],
              ['éplucher', b('to peel (potatoes, apples)', 'enlever la peau')],
              ['hacher / fouetter', b('to mince / to whisk', 'couper très fin / battre au fouet')],
            ],
          },
          ex: [
            ['Je coupe les tomates en dés sur la planche à découper.', 'I dice the tomatoes on the cutting board.'],
            ['Fouettez les œufs avec le sucre dans un grand saladier.', 'Whisk the eggs with the sugar in a large mixing bowl.'],
          ],
        },
      ),
      trap(
        b('La poêle and la casserole: two classic traps', 'La poêle et la casserole : deux faux amis'),
        b(
          '1) **Une casserole** is a **saucepan/pot** (not an oven casserole dish, which is **un plat à gratin** or **une cocotte**!). 2) **Une poêle** (frying pan, pronounced like *poil* [pwɑl]) is feminine, unlike *le poil* (hair) or *le poêle* (wood stove)!',
          '1) **Une casserole** désigne le récipient avec manche pour la cuisinière (un plat pour le four s’appelle **un plat à gratin** ou **une cocotte** !). 2) **Une poêle** (pour cuire à plat) est féminine.',
        ),
      ),
      flash(
        b('Kitchen tools & prep verbs', 'Ustensiles et préparation'),
        [
          ['une poêle', b('frying pan', 'pour saisir viandes, œufs, crêpes')],
          ['une casserole', b('saucepan / pot', 'pour chauffer soupes, pâtes, sauces')],
          ['une planche à découper', b('cutting board', 'support pour couper avec un couteau')],
          ['éplucher', b('to peel', 'retirer la peau d’un légume ou fruit')],
          ['fouetter', b('to whisk', 'battre énergiquement au fouet')],
        ],
      ),
      sort(
        b('Sort into Utensils (Tools) or Prep actions (Verbs).', 'Classez : Ustensiles ou Verbes de préparation.'),
        [b('Kitchen tools', 'Ustensiles'), b('Prep actions', 'Gestes de préparation')],
        [
          ['une poêle', 0],
          ['éplucher', 1],
          ['un saladier', 0],
          ['hacher', 1],
          ['un fouet', 0],
          ['râper', 1],
        ],
      ),
      mc(
        P.best,
        [
          'une casserole',
          'un fouet',
          'une planche à découper',
          'une râpe',
        ],
        {
          fr: 'Vous voulez faire cuire des pâtes dans beaucoup d’eau chaude. Que prenez-vous ?',
          explain: b('Deep pots for boiling water and pasta are une casserole (or une marmite).', 'Pour faire bouillir de l’eau et cuire des pâtes, on utilise une casserole.'),
        },
      ),
      pairs(
        P.match,
        [
          ['éplucher les pommes de terre', b('to peel the potatoes', 'enlever la peau')],
          ['couper en dés', b('to dice / cut into cubes', 'couper en petits cubes')],
          ['hacher l’ail', b('to mince the garlic', 'couper en tout petits morceaux')],
          ['râper du fromage', b('to grate cheese', 'réduire en fins filaments')],
          ['verser dans le saladier', b('to pour into the mixing bowl', 'transvaser dans le grand bol')],
        ],
      ),
      gap(
        P.complete,
        'D’abord, j’___ les carottes, puis je les ___ en fines rondelles sur la ___ à découper.',
        [['épluche'], ['coupe'], ['planche']],
        {
          choices: [
            ['épluche', 'fouette', 'verse'],
            ['coupe', 'râpe', 'casse'],
            ['planche', 'poêle', 'casserole'],
          ],
          tr: 'First, I peel the carrots, then I slice them into thin rounds on the cutting board.',
          explain: b('éplucher = peel; couper en rondelles = slice; planche à découper = cutting board.', 'éplucher (peau), couper en rondelles (tranches), planche à découper.'),
        },
      ),
      ord(
        P.order,
        'Coupez les oignons avec un couteau sur la planche.',
        {
          tr: 'Cut the onions with a knife on the board.',
          extra: ['fouet'],
          explain: b('Coupez les oignons + avec un couteau + sur la planche.', 'Coupez les oignons + avec un couteau + sur la planche.'),
        },
      ),
    ],
    [
      b('Tools: une poêle (frying pan), une casserole (saucepan), un saladier (bowl), une planche à découper, un fouet.', 'Ustensiles : une poêle, une casserole, un saladier, une planche à découper, un fouet.'),
      b('Prep verbs: éplucher (peel), couper en dés/rondelles (dice/slice), hacher (mince), râper (grate), fouetter (whisk).', 'Gestes : éplucher, couper en dés/rondelles, hacher, râper, fouetter.'),
      b('Watch genders: une poêle, une casserole, une passoire (colander) vs un couteau, un saladier, un fouet.', 'Genres : une poêle, une casserole, une passoire mais un couteau, un saladier, un fouet.'),
    ],
    [
      ['une poêle', b('frying pan', 'poêle plate pour saisir')],
      ['une casserole', b('saucepan', 'récipient à bords hauts')],
      ['éplucher', b('to peel', 'enlever la peau')],
      ['hacher', b('to chop finely / mince', 'couper très finement')],
      ['fouetter', b('to whisk', 'mélanger vivement au fouet')],
    ],
  ),

  lesson(
    C,
    2,
    ['heat-cooking-methods-imperative', 'cuisson-et-imperatif-recette'],
    b('Heat, cooking steps & recipe imperatives', 'Cuissons, feux et impératif des recettes'),
    b('Control heat levels, conjugate mettre, and follow or give recipe steps with the imperative.', 'Régler le feu, conjuguer mettre et suivre ou rédiger les étapes d’une recette à l’impératif.'),
    [
      b('Use faire chauffer, mijoter, bouillir, saisir, rôtir, and cuire au four', 'Employer faire chauffer, mijoter, bouillir, saisir, rôtir et cuire au four'),
      b('Specify heat levels: à feu doux (low), à feu moyen (medium), à feu vif (high)', 'Préciser l’intensité du feu : à feu doux, à feu moyen, à feu vif'),
      b('Form tu and vous recipe imperatives cleanly (coupe vs coupez, fais vs faites)', 'Former l’impératif de recette à tu et à vous sans faute d’orthographe'),
    ],
    13,
    [
      card(
        b('From simmering to roasting', 'Maîtriser la cuisson et les consignes'),
        b(
          'French recipes combine **faire + infinitive** with heat levels: **faire chauffer** (heat up), **faire bouillir** (boil), **faire revenir** (sauté gently), **laisser mijoter à feu doux** (let simmer on low heat), and **rôtir / cuire au four** (roast/bake in the oven). Recipes give commands either in the **infinitive** (*Couper*) or the **vous / tu imperative** (**Coupez / Coupe**).',
          'Les recettes combinent **faire + infinitif** et l’intensité du feu : **faire chauffer**, **faire bouillir**, **faire revenir** (dorer doucement), **laisser mijoter à feu doux** et **rôtir / cuire au four**. Les consignes sont à l’**infinitif** (*Couper*) ou à l’**impératif** (**Coupez / Coupe**).',
        ),
        {
          table: {
            head: [b('Cooking phrase', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['faire revenir', b('to sauté / brown lightly', 'faire dorer dans un peu d’huile ou beurre')],
              ['laisser mijoter', b('to let simmer', 'cuire lentement à petit bouillon')],
              ['porter à ébullition / bouillir', b('to bring to a boil', 'chauffer jusqu’aux grosses bulles')],
              ['à feu doux / vif', b('on low / high heat', 'à petite flamme / à feu fort')],
              ['préchauffer le four à 180 °C', b('to preheat the oven to 180 °C', 'allumer le four avant d’enfourner')],
            ],
          },
          ex: [
            ['Faites revenir les oignons à feu moyen pendant cinq minutes.', 'Sauté the onions on medium heat for five minutes.'],
            ['Versez la pâte et mettez au four vingt-cinq minutes.', 'Pour the batter and bake for twenty-five minutes.'],
          ],
        },
      ),
      tip(
        b('Drop the -s in tu imperatives of -er verbs!', 'Pas de -s à l’impératif avec tu pour les verbes en -er !'),
        b(
          'In casual recipes written with **tu**, -er verbs drop their final *-s*: **Ajoute** du sel, **Mélange** bien, **Coupe** les légumes (never *Ajoutes*!). With **vous**, keep **-ez**: **Ajoutez, Mélangez**, and remember irregular **Faites** (from *faire*) and **Mettez** (from *mettre*).',
          'Dans une recette tutoyée, les verbes en -er perdent leur *-s* final : **Ajoute** du sel, **Mélange** bien, **Coupe** les légumes (jamais *Ajoutes* !). Avec **vous**, gardez **-ez**, et retenez **Faites** (faire) et **Mettez** (mettre).',
        ),
      ),
      conj(
        'mettre',
        b('present', 'présent'),
        [
          ['je', 'mets'],
          ['tu', 'mets'],
          ['il / elle', 'met'],
          ['nous', 'mettons'],
          ['vous', 'mettez'],
          ['ils / elles', 'mettent'],
        ],
        {
          given: [0],
          explain: b('You’ll use mettre constantly in recipes: Je mets du beurre, Mettez au four.', 'Très fréquent en cuisine : Je mets du beurre, Mettez au four.'),
        },
      ),
      flash(
        b('Cooking & heat verbs', 'Cuissons et températures'),
        [
          ['faire revenir', b('to sauté gently', 'dorer dans un peu de matière grasse')],
          ['mijoter', b('to simmer slowly', 'cuire longtemps à feu doux')],
          ['bouillir', b('to boil', 'cuire dans un liquide à 100 °C')],
          ['rôtir', b('to roast', 'cuire au four avec coloration')],
          ['à feu doux', b('on low heat', 'à chaleur modérée')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Ajoute une pincée de sel et mélange bien.',
          'Ajoutes une pincée de sel et mélanges bien.',
          'Ajouter une pincée de sel et mélange bien.',
          'Ajoutez une pincée de sel et mélange bien.',
        ],
        {
          fr: 'Vous écrivez une recette pour un ami en utilisant « tu ». Quelle forme est juste ?',
          explain: b('In the tu imperative, -er verbs never take -s: Ajoute, mélange.', 'À l’impératif (tu), les verbes en -er ne prennent jamais de -s : Ajoute, mélange.'),
        },
      ),
      pairs(
        P.match,
        [
          ['préchauffer le four', b('to preheat the oven', 'chauffer le four à l’avance')],
          ['à feu vif', b('on high heat', 'à forte puissance')],
          ['à feu doux', b('on low heat', 'à petite puissance')],
          ['laisser refroidir', b('to let cool', 'attendre que cela tiédisse')],
          ['égoutter les pâtes', b('to drain the pasta', 'retirer l’eau avec une passoire')],
        ],
      ),
      gap(
        P.complete,
        '___ chauffer l’huile dans la poêle, ___ revenir l’ail deux minutes, puis laissez ___ la sauce à feu ___.',
        [['Faites'], ['faites'], ['mijoter'], ['doux']],
        {
          choices: [
            ['Faites', 'Faisez', 'Mettez'],
            ['faites', 'mettez', 'laissez'],
            ['mijoter', 'fouetter', 'éplucher'],
            ['doux', 'vif', 'froid'],
          ],
          tr: 'Heat the oil in the pan, sauté the garlic for two minutes, then let the sauce simmer on low heat.',
          explain: b('Imperative of faire is Faites; simmering slowly always uses à feu doux.', 'L’impératif de faire est Faites ; mijoter se fait toujours à feu doux.'),
        },
      ),
      ord(
        P.order,
        'Faites mijoter la sauce à feu doux pendant vingt minutes.',
        {
          tr: 'Simmer the sauce on low heat for twenty minutes.',
          extra: ['rôtir'],
          explain: b('Faites mijoter + la sauce + à feu doux + pendant vingt minutes.', 'Faites mijoter + la sauce + à feu doux + pendant vingt minutes.'),
        },
      ),
    ],
    [
      b('Cooking methods: faire chauffer, faire revenir (sauté), mijoter (simmer), bouillir (boil), rôtir (roast).', 'Cuissons : faire chauffer, faire revenir, mijoter, bouillir, rôtir.'),
      b('Heat levels: à feu doux (low), à feu moyen (medium), à feu vif (high).', 'Intensité : à feu doux, à feu moyen, à feu vif.'),
      b('Imperative: tu coupe/ajoute (no -s on -er verbs!), vous coupez/ajoutez/faites/mettez.', 'Impératif : pas de -s à tu pour les verbes en -er (ajoute, coupe) ; vous faites / mettez.'),
    ],
    [
      ['faire revenir', b('to sauté lightly', 'faire dorer doucement')],
      ['mijoter', b('to simmer', 'cuire lentement à feu doux')],
      ['à feu doux / vif', b('on low / high heat', 'puissance faible / forte')],
      ['préchauffer le four', b('to preheat the oven', 'monter le four en température')],
      ['égoutter', b('to drain', 'retirer l’eau de cuisson')],
    ],
  ),

  lesson(
    C,
    3,
    ['textures-and-flavours', 'textures-et-saveurs'],
    b('Textures, flavours & adjusting seasoning', 'Textures, saveurs et assaisonnement'),
    b('Describe crisp, creamy, or spicy dishes, adjust salt and pepper, and write a clean mini-recipe.', 'Décrire un plat croustillant, fondant ou relevé, rectifier l’assaisonnement et rédiger une recette.'),
    [
      b('Describe key tastes: salé, sucré, acide, amer, épicé / relevé, fade', 'Décrire les saveurs : salé, sucré, acide, amer, épicé / relevé, fade'),
      b('Describe food textures: croustillant, moelleux, fondant, onctueux, croquant', 'Décrire les textures : croustillant, moelleux, fondant, onctueux, croquant'),
      b('Write a 3-step recipe or food description with accurate cooking verbs and textures', 'Rédiger une courte recette en 3 étapes en précisant saveurs et textures'),
    ],
    13,
    [
      card(
        b('Talking about taste & texture', 'Saveurs et textures dans l’assiette'),
        b(
          'To describe flavour, combine **salé** (salty), **sucré** (sweet), **acide** (sour/tangy), **amer** (bitter), and **épicé** or **relevé** (nicely spiced). If something lacks taste, it is **fade** (bland) or **manque de sel** (needs salt). For texture, contrast **croustillant** (crispy crust), **croquant** (crunchy fresh veg), **moelleux** (soft/fluffy cake), **fondant** (melt-in-the-mouth), and **onctueux** (creamy/velvety).',
          'Pour décrire un plat : **salé**, **sucré**, **acide**, **amer**, **épicé** ou **relevé** (bien parfumé), ou au contraire **fade** / **manque de sel**. Côté texture : **croustillant** (doré), **croquant** (légume frais), **moelleux** (gâteau souple), **fondant** et **onctueux** (velouté).',
        ),
        {
          ex: [
            ['La croûte est bien croustillante et l’intérieur reste très moelleux.', 'The crust is nice and crispy and the inside stays very soft.'],
            ['Cette sauce est onctueuse, mais elle manque un peu de sel et de poivre.', 'This sauce is creamy, but it needs a bit more salt and pepper.'],
          ],
        },
      ),
      culture(
        b('Warm French compliments at the table', 'Complimenter le cuisinier avec naturel'),
        b(
          'At a French dinner table, go beyond *C’est bon*! Locals love specific texture compliments like **C’est super fondant**, **C’est bien relevé**, **La sauce est très onctueuse**, or **C’est un délice !** And **sucré-salé** describes classic pairings like duck with honey or figs with cheese.',
          'À table, allez plus loin que *C’est bon* ! On apprécie les compliments précis : **C’est super fondant**, **C’est bien relevé**, **La sauce est très onctueuse** ou **C’est un délice !** Et le mélange **sucré-salé** (figues et fromage, miel et canard) est très courant.',
        ),
      ),
      flash(
        b('Textures & flavours', 'Textures et saveurs'),
        [
          ['croustillant', b('crispy (crust, pastry)', 'qui craque sous la dent, doré')],
          ['moelleux', b('soft and fluffy', 'tendre et léger comme un gâteau')],
          ['onctueux', b('creamy and smooth', 'lisse et velouté comme une sauce')],
          ['relevé / épicé', b('well-spiced / zesty', 'parfumé aux épices ou piment')],
          ['fade', b('bland / tasteless', 'qui manque d’assaisonnement')],
        ],
      ),
      mc(
        P.best,
        [
          'manque un peu de sel',
          'est trop croustillante',
          'est très acide et sucrée',
          'brûle à feu vif',
        ],
        {
          fr: 'Vous goûtez votre soupe et vous la trouvez un peu fade. Que dites-vous ?',
          explain: b('Bland food lacks seasoning: elle manque un peu de sel (it needs a little salt).', 'Un plat fade n’a pas assez d’assaisonnement : il manque un peu de sel.'),
        },
      ),
      dlg(
        b('Tasting the sauce together', 'Goûter la sauce en cuisine'),
        b('Nadia and Sam are cooking dinner and checking the pasta sauce.', 'Nadia et Sam préparent le dîner et goûtent la sauce avant de servir.'),
        [['Nadia', 'f'], ['Sam', 'm']],
        [
          [0, 'Sam, tu peux goûter la sauce tomate ? Je l’ai laissée mijoter vingt minutes.', 'Sam, can you taste the tomato sauce? I let it simmer for twenty minutes.'],
          [1, {
            options: [
              'Mmm, la texture est super onctueuse, mais elle manque un peu de sel.',
              'Oui, la sauce est très croustillante et pas assez épluchée.',
              'Non, j’ai haché le four à feu vif.',
            ],
            explain: b('A smooth sauce is onctueuse, and seasoning feedback uses manque un peu de sel.', 'Une sauce réussie est onctueuse ; pour l’assaisonnement, on dit elle manque un peu de sel.'),
          }],
          [0, 'D’accord, j’ajoute une pincée de sel et un peu de piment pour qu’elle soit plus relevée.', 'Okay, I’ll add a pinch of salt and a bit of chilli so it’s more flavourful.'],
          [1, {
            options: [
              'Parfait ! Pendant ce temps, j’égoutte les pâtes dans la passoire.',
              'Super, je préchauffe les pâtes sur la planche.',
              'D’accord, je râpe la casserole.',
            ],
            explain: b('Draining cooked pasta uses égoutter + dans la passoire.', 'Pour retirer l’eau des pâtes, on utilise égoutter dans la passoire.'),
          }],
          [0, 'Top ! On passe à table dans deux minutes, c’est prêt !', 'Great! We’ll sit down to eat in two minutes, it’s ready!'],
        ],
      ),
      gap(
        P.complete,
        'Ce gratin est doré et ___ dessus, très ___ dedans, et juste assez ___ grâce au poivre.',
        [['croustillant'], ['fondant'], ['relevé']],
        {
          choices: [
            ['croustillant', 'amer', 'fade'],
            ['fondant', 'acide', 'croquant'],
            ['relevé', 'sucré', 'froid'],
          ],
          tr: 'This gratin is golden and crispy on top, very melt-in-the-mouth inside, and just spicy enough thanks to the pepper.',
          explain: b('Crispy top = croustillant; tender inside = fondant; nicely seasoned with pepper = relevé.', 'Dessus doré = croustillant ; intérieur tendre = fondant ; bien poivré = relevé.'),
        },
      ),
      ord(
        P.order,
        'Ce gâteau au chocolat est très moelleux et pas trop sucré.',
        {
          tr: 'This chocolate cake is very soft and not too sweet.',
          extra: ['salé'],
          explain: b('Ce gâteau au chocolat est + très moelleux + et pas trop sucré.', 'Ce gâteau au chocolat est + très moelleux + et pas trop sucré.'),
        },
      ),
      write(
        b('Write a short recipe & taste note', 'Rédigez une mini-recette et décrivez son goût'),
        b('Write 3–4 sentences (25–55 words) explaining how to prepare a simple dish (soup, omelette, pasta, or tart): include two utensils, two cooking/prep imperatives, and describe its final texture and flavour.', 'Écrivez 3 à 4 phrases (25–55 mots) pour expliquer une recette simple (soupe, omelette, pâtes ou tarte) : citez deux ustensiles, deux verbes à l’impératif et décrivez texture et saveur finales.'),
        25,
        55,
        [
          b('Name at least two kitchen utensils (casserole, poêle, planche, saladier, fouet…)', 'Mentionner au moins deux ustensiles de cuisine'),
          b('Give at least two steps in the imperative (coupez, faites chauffer, ajoutez, laissez mijoter…)', 'Donner au moins deux consignes à l’impératif'),
          b('Describe the texture and flavour of the finished dish', 'Décrire la texture et la saveur du plat fini'),
        ],
        'Pour préparer ma soupe préférée, coupez les carottes et les oignons sur une planche à découper. Faites chauffer un peu d’huile dans une casserole, ajoutez les légumes et laissez mijoter vingt minutes à feu doux. Mixez bien : la texture est très onctueuse et légèrement épicée !',
        { phrases: ['planche à découper', 'Faites chauffer', 'dans une casserole', 'laissez mijoter', 'à feu doux', 'onctueuse'] },
      ),
    ],
    [
      b('Key tastes: salé, sucré, acide, amer, épicé / relevé (well-seasoned), fade (bland).', 'Saveurs : salé, sucré, acide, amer, épicé / relevé, fade.'),
      b('Key textures: croustillant (crispy), croquant (crunchy), moelleux (fluffy/soft), fondant (melty), onctueux (creamy).', 'Textures : croustillant, croquant, moelleux, fondant, onctueux.'),
      b('Adjusting taste: manquer de sel / de poivre (to lack salt/pepper), une pincée de sel (a pinch of salt).', 'Assaisonnement : manquer de sel / de poivre, une pincée de sel.'),
    ],
    [
      ['croustillant', b('crispy / crunchy crust', 'doré et craquant en surface')],
      ['moelleux', b('soft and tender', 'souple et agréable sous la dent')],
      ['onctueux', b('creamy / smooth', 'velouté et fluide')],
      ['relevé', b('well-seasoned / zesty', 'parfumé avec du caractère')],
      ['fade', b('bland', 'sans goût ni assaisonnement')],
    ],
  ),
];

export default lessons;
