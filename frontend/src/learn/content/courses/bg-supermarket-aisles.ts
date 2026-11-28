import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Shop French supermarkets smoothly from entrance to exit. Find every aisle, weigh fruit, ask for packs, bottles, and jars with the right de structure, and sail through loyalty cards and self-checkout prompts.',
    'Faites vos courses au supermarché en toute autonomie. Repérez les rayons, pesez vos produits, exprimez poids et emballages sans faute de « de » et passez sereinement à la caisse.',
  ),
  outcomes: [
    b('Locate key supermarket aisles: fresh, dairy, frozen, bakery, and beverages', 'Repérer les rayons clés : frais, produits laitiers, surgelés, boulangerie, boissons'),
    b('Use packaging and weights cleanly: un paquet de, une boîte de, cinq cents grammes de', 'Exprimer contenants et poids sans erreur : un paquet de, une boîte de, 500 g de'),
    b('Avoid the du/des trap after quantity expressions', 'Éviter le piège du / des après une expression de quantité'),
    b('Handle loyalty cards, reusable bags, and self-checkout screen prompts', 'Gérer carte de fidélité, sacs réutilisables et messages de caisse automatique'),
  ],
};

const C = 'bg-supermarket-aisles';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['navigating-supermarket-aisles', 'rayons-du-supermarche'],
    b('Aisles, baskets & store signs', 'Les rayons, le panier et le chariot'),
    b('Find fresh produce, dairy, frozen foods, and bargains across French supermarket aisles.', 'Trouver fruits, produits laitiers, surgelés et promotions dans les rayons du supermarché.'),
    [
      b('Ask where an aisle (le rayon) is located', 'Demander où se trouve un rayon précis'),
      b('Distinguish fresh (le rayon frais), frozen (les surgelés), and groceries (l’épicerie)', 'Distinguer rayon frais, surgelés et épicerie'),
      b('Pick between le panier (basket) and le chariot (trolley) and spot promos', 'Choisir entre panier et chariot et repérer les promotions'),
    ],
    13,
    [
      card(
        b('Finding your way through the aisles', 'Se repérer dans les rayons'),
        b(
          'When you walk in, grab **un panier** (a basket) for a few items or **un chariot** (often called **un caddie**) for the weekly shop. Overhead signs guide you to each **rayon** (aisle/department): **les fruits et légumes**, **le rayon frais** (chilled food), **les produits laitiers** (dairy), **les surgelés** (frozen food), and **les boissons** (drinks).',
          'À l’entrée, prenez **un panier** pour quelques achats ou **un chariot** (souvent appelé **un caddie**) pour les grosses courses. Les panneaux indiquent chaque **rayon** : **les fruits et légumes**, **le rayon frais**, **les produits laitiers**, **les surgelés** et **les boissons**.',
        ),
        {
          table: {
            head: [b('Aisle', 'Rayon'), b('What you find there', 'Ce qu’on y trouve')],
            rows: [
              ['les fruits et légumes', b('apples, tomatoes, carrots', 'pommes, tomates, carottes')],
              ['les produits laitiers', b('milk, yoghurt, butter, cheese', 'lait, yaourts, beurre, fromage')],
              ['les surgelés', b('frozen peas, ice cream, pizzas', 'petits pois, glaces, plats surgelés')],
              ['l’épicerie sucrée / salée', b('pasta, rice, biscuits, jam', 'pâtes, riz, biscuits, confiture')],
              ['en promotion (en promo)', b('on sale / special offer', 'à prix réduit')],
            ],
          },
          ex: [
            ['Excusez-moi, où se trouve le rayon des produits laitiers ?', 'Excuse me, where is the dairy aisle?'],
            ['Prends un grand chariot, nous achetons de l’eau et des légumes.', 'Take a big trolley, we’re buying water and vegetables.'],
          ],
        },
      ),
      tip(
        b('Frais vs. surgelés', 'Frais ou surgelés ?'),
        b(
          'Chilled foods like fresh pasta, hummus, or yoghurt are in **le rayon frais**. Rock-hard frozen items are in **les surgelés** (not *froid*!). And *un rayon* can mean both a whole store section and one shelf.',
          'Les aliments réfrigérés (yaourts, pâtes fraîches) sont au **rayon frais**. Les aliments glacés sont aux **surgelés** (jamais *au rayon froid* !).',
        ),
      ),
      flash(
        b('Supermarket aisles & gear', 'Rayons et équipement'),
        [
          ['le rayon', b('the aisle / department', 'secteur d’un magasin')],
          ['le chariot / le caddie', b('the shopping trolley / cart', 'grand panier à roulettes')],
          ['le panier', b('the hand basket', 'panier porté à la main')],
          ['les produits laitiers', b('dairy products', 'lait, beurre, fromage, yaourt')],
          ['les surgelés', b('frozen foods', 'aliments conservés au congélateur')],
        ],
      ),
      sort(
        b('Sort items into Dairy & fresh or Frozen & pantry.', 'Classez : Produits laitiers / frais ou Surgelés / épicerie.'),
        [b('Dairy & fresh', 'Laitiers et frais'), b('Frozen & pantry', 'Surgelés et épicerie')],
        [
          ['du fromage', 0],
          ['une glace surgelée', 1],
          ['un yaourt nature', 0],
          ['un paquet de pâtes', 1],
          ['du beurre', 0],
          ['du riz basmati', 1],
        ],
      ),
      mc(
        P.best,
        [
          'aux surgelés',
          'à la boulangerie',
          'aux boissons',
          'à l’entrée sans sac',
        ],
        {
          fr: 'Vous cherchez des glaces à la vanille et des frites congelées. Où allez-vous ?',
          explain: b('Frozen foods like ice cream and frozen fries are in les surgelés.', 'Les glaces et produits congelés se trouvent au rayon des surgelés.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le rayon frais', b('chilled / fresh section', 'produits réfrigérés')],
          ['les surgelés', b('frozen foods', 'produits congelés')],
          ['le panier', b('shopping basket', 'petit panier à main')],
          ['en promotion', b('on sale / special offer', 'en réduction de prix')],
          ['les boissons', b('beverages / drinks', 'eaux, jus, sodas')],
        ],
      ),
      gap(
        P.complete,
        'Excusez-moi, je cherche ___ produits laitiers. — C’est tout droit, au ___ frais, juste en face des ___.',
        [['les'], ['rayon'], ['surgelés']],
        {
          choices: [
            ['les', 'du', 'un'],
            ['rayon', 'panier', 'chariot'],
            ['surgelés', 'caddies', 'promotions'],
          ],
          tr: 'Excuse me, I’m looking for the dairy products. — Straight ahead, in the fresh aisle, right across from frozen foods.',
          explain: b('les produits laitiers (plural), au rayon frais (aisle), en face des surgelés (frozen aisle).', 'les produits laitiers (pluriel), au rayon frais, en face des surgelés.'),
        },
      ),
      ord(
        P.order,
        'Les produits laitiers sont au fond du rayon frais.',
        {
          tr: 'The dairy products are at the back of the fresh aisle.',
          extra: ['surgelés'],
          explain: b('Les produits laitiers + sont + au fond du rayon frais.', 'Les produits laitiers + sont + au fond du rayon frais.'),
        },
      ),
    ],
    [
      b('Grab un panier (basket) or un chariot / caddie (trolley) at the entrance.', 'À l’entrée : un panier pour peu d’articles, un chariot / caddie pour les grandes courses.'),
      b('Key aisles: les fruits et légumes, le rayon frais, les produits laitiers, les surgelés, l’épicerie.', 'Rayons clés : fruits et légumes, rayon frais, produits laitiers, surgelés, épicerie.'),
      b('Ask politely: Excusez-moi, où se trouve le rayon… ?', 'Pour demander votre chemin : Excusez-moi, où se trouve le rayon… ?'),
    ],
    [
      ['le rayon', b('aisle / section', 'zone thématique du magasin')],
      ['le panier', b('shopping basket', 'panier porté à la main')],
      ['le chariot', b('shopping trolley', 'chariot à roulettes')],
      ['les produits laitiers', b('dairy products', 'lait, yaourt, beurre, fromage')],
      ['les surgelés', b('frozen foods', 'aliments congelés')],
    ],
  ),

  lesson(
    C,
    2,
    ['packaging-weights-and-bags', 'emballages-poids-et-sacs'],
    b('Packaging, weights & bare de', 'Emballages, poids et quantités'),
    b('Name packets, bottles, cans, jars, and weights using the invariable de rule.', 'Nommer paquets, bouteilles, boîtes, pots et poids en utilisant correctement « de / d’ ».'),
    [
      b('Choose the right container: paquet, bouteille, boîte, pot, tablette', 'Choisir le bon contenant : paquet, bouteille, boîte, pot, tablette'),
      b('Always use de or d’ (never du/de la/des) after quantities and containers', 'Utiliser toujours de ou d’ (jamais du/de la/des) après une quantité'),
      b('Weigh fruit and vegetables with peser, grammes, and kilos', 'Peser fruits et légumes en grammes et en kilos'),
    ],
    13,
    [
      card(
        b('Containers & weights take bare de', 'Contenants et poids prennent toujours de'),
        b(
          'In French, every container or weight links to the food with **de** (or **d’** before a vowel)—**never du, de la, or des**! Say **un paquet de pâtes**, **une bouteille d’eau**, **une boîte de tomates**, **un pot de yaourt**, and **cinq cents grammes de fraises**.',
          'En français, tout contenant ou poids est suivi de **de** (ou **d’** devant voyelle) — **jamais du, de la ni des** ! Dites **un paquet de pâtes**, **une bouteille d’eau**, **une boîte de tomates**, **un pot de yaourt** et **cinq cents grammes de fraises**.',
        ),
        {
          table: {
            head: [b('Container / weight', 'Contenant / poids'), b('Example', 'Exemple')],
            rows: [
              ['un paquet de', 'un paquet de riz / de biscuits'],
              ['une bouteille de / d’', 'une bouteille d’eau / de lait'],
              ['une boîte de', 'une boîte de thon / d’œufs'],
              ['un pot de', 'un pot de confiture / de yaourt'],
              ['un kilo de / grammes de', 'un kilo de pommes / 200 g de fromage'],
            ],
          },
          ex: [
            ['Il faut peser les pommes avant d’aller à la caisse.', 'You need to weigh the apples before going to checkout.'],
            ['Je prends deux tablettes de chocolat noir et un pot de miel.', 'I’m taking two bars of dark chocolate and a jar of honey.'],
          ],
        },
      ),
      trap(
        b('Never say « un kilo des pommes »!', 'Jamais « un kilo des pommes » !'),
        b(
          'Even when the food is plural (*des fraises*, *des œufs*) or uncountable (*du lait*, *de l’eau*), the quantity or container forces **de / d’**: **un litre de lait**, **une boîte d’œufs**, **un kilo de pommes**.',
          'Même si l’aliment est pluriel (*des fraises*, *des œufs*) ou indénombrable (*du lait*), le contenant impose **de / d’** : **un litre de lait**, **une boîte d’œufs**, **un kilo de pommes**.',
        ),
      ),
      flash(
        b('Containers & quantities', 'Emballages et poids'),
        [
          ['un paquet de', b('a packet / bag of', 'emballage pour pâtes, riz, gâteaux')],
          ['une bouteille de', b('a bottle of', 'récipient pour eau, lait, jus')],
          ['une boîte de', b('a tin / box / carton of', 'conserve ou boîte d’œufs')],
          ['un pot de', b('a jar / tub of', 'petit pot de yaourt ou confiture')],
          ['peser', b('to weigh', 'mesurer le poids sur la balance')],
        ],
      ),
      mc(
        P.form,
        [
          'une boîte d’œufs',
          'une boîte des œufs',
          'une boîte de œufs',
          'un boîte d’œufs',
        ],
        {
          fr: 'Vous voulez acheter six œufs au rayon frais. Que mettez-vous sur la liste ?',
          explain: b('boîte is feminine (une boîte) and de contracts to d’ before œufs: une boîte d’œufs.', 'boîte est féminin et de s’élide devant œufs : une boîte d’œufs.'),
        },
      ),
      mc(
        P.best,
        [
          'de fromage',
          'du fromage',
          'des fromage',
          'le fromage',
        ],
        {
          fr: 'Donnez-moi trois cents grammes ___, s’il vous plaît.',
          explain: b('After a weight like trois cents grammes, always use bare de.', 'Après un poids comme trois cents grammes, on met toujours de seul.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une tablette de chocolat', b('a chocolate bar', 'plaque de chocolat')],
          ['un pot de confiture', b('a jar of jam', 'bocal de confiture')],
          ['une bouteille d’huile', b('a bottle of oil', 'flacon d’huile')],
          ['un paquet de café', b('a bag / pack of coffee', 'sachet de café')],
          ['cinq cents grammes', b('500 grams (half a kilo)', 'un demi-kilo')],
        ],
      ),
      gap(
        P.complete,
        'J’achète une bouteille ___ eau, un ___ de pâtes et je vais ___ les tomates sur la balance.',
        [['d’'], ['paquet'], ['peser']],
        {
          choices: [
            ['d’', 'de la', 'des'],
            ['paquet', 'bouteille', 'litre'],
            ['peser', 'payer', 'boire'],
          ],
          tr: 'I buy a bottle of water, a pack of pasta, and I go weigh the tomatoes on the scale.',
          explain: b('d’ before vowel eau; un paquet de pâtes; peser = to weigh on the scale (la balance).', 'd’ devant eau ; un paquet de pâtes ; peser = mesurer sur la balance.'),
        },
      ),
      ord(
        P.order,
        'Je voudrais cinq cents grammes de tomates bien mûres.',
        {
          tr: 'I would like five hundred grams of ripe tomatoes.',
          extra: ['litres'],
          explain: b('Notice de tomates (not des tomates) right after grammes.', 'Notez bien de tomates (et non des) après grammes.'),
        },
      ),
    ],
    [
      b('All containers and weights take bare de / d’: un paquet de, une bouteille d’, une boîte de, un kilo de.', 'Tout contenant ou poids prend de / d’ : un paquet de, une bouteille d’, une boîte de, un kilo de.'),
      b('Match the container to the item: pot (yoghurt/jam), tablette (chocolate), bouteille (water/oil), boîte (eggs/tuna).', 'Associez bien le contenant : pot (yaourt/confiture), tablette (chocolat), bouteille (eau), boîte (œufs/thon).'),
      b('In some stores you weigh produce yourself (peser sur la balance) before checkout.', 'Dans certains magasins, il faut peser les fruits et légumes avant de passer en caisse.'),
    ],
    [
      ['un paquet de', b('a packet / bag of', 'paquet de pâtes, riz, biscuits')],
      ['une bouteille de', b('a bottle of', 'bouteille d’eau, jus, lait')],
      ['une boîte de', b('a box / tin of', 'boîte d’œufs ou de conserve')],
      ['un pot de', b('a jar / tub of', 'pot de yaourt, miel, confiture')],
      ['peser', b('to weigh', 'vérifier le poids sur la balance')],
    ],
  ),

  lesson(
    C,
    3,
    ['loyalty-cards-and-self-checkout', 'carte-fidelite-et-caisse-automatique'],
    b('Checkout, bags & loyalty cards', 'Caisse, sacs et carte de fidélité'),
    b('Understand the cashier or self-checkout screen prompts for bags, loyalty cards, and receipts.', 'Comprendre les questions en caisse ou à la borne automatique : sac, carte de fidélité et ticket.'),
    [
      b('Recognise self-checkout verbs: scanner, poser dans la zone, sélectionner, payer', 'Comprendre les instructions d’une caisse automatique : scanner, poser, sélectionner, payer'),
      b('Answer clearly about reusable bags and loyalty cards', 'Répondre simplement au sujet du sac et de la carte de fidélité'),
      b('Write a practical grocery list with quantities and checkout notes', 'Rédiger une liste de courses claire avec quantités et notes de passage en caisse'),
    ],
    13,
    [
      card(
        b('At the checkout or self-checkout', 'À la caisse ou à la caisse automatique'),
        b(
          'Whether you go to **la caisse** (cashier) or **la caisse automatique** (self-checkout), you hear or read the same four questions: **Vous avez la carte de fidélité ?** (loyalty card), **Vous voulez un sac ?** (a bag), **Comment réglez-vous ?** (how are you paying), and **Vous voulez le ticket ?** (receipt). On screen, tap **Scanner le code-barres** and **Payer par carte**!',
          'À **la caisse** comme à **la caisse automatique**, on retrouve quatre étapes : **la carte de fidélité**, **le sac**, **le paiement** et **le ticket de caisse**. Sur l’écran, on lit souvent **Scannez le code-barres** puis **Payez par carte** !',
        ),
        {
          ex: [
            ['Non merci, j’ai mon sac réutilisable.', 'No thanks, I have my reusable bag.'],
            ['Oui, j’ai la carte du magasin sur mon téléphone.', 'Yes, I have the store loyalty card on my phone.'],
          ],
        },
      ),
      culture(
        b('Bring your bag — and ask if you need the receipt', 'Sac réutilisable et ticket sur demande'),
        b(
          'In France, single-use plastic checkout bags are gone: shoppers bring **un sac réutilisable** or buy one for a few cents. Also, paper receipts (**le ticket de caisse**) are no longer printed automatically unless you say **Oui, je veux bien le ticket**.',
          'En France, les sacs jetables ont disparu : chacun apporte **son sac réutilisable** ou en achète un en caisse. De plus, **le ticket de caisse** n’est plus imprimé automatiquement sauf si vous le demandez.',
        ),
      ),
      mc(
        b('The screen says: « Veuillez poser l’article dans la zone d’emballage. » What should you do?', 'L’écran affiche : « Veuillez poser l’article dans la zone d’emballage. » Que devez-vous faire ?'),
        [
          b('Put the scanned item in the bagging area.', 'Poser le produit scanné dans l’espace prévu à côté.'),
          b('Leave the store without paying.', 'Quitter le magasin sans payer.'),
          b('Go back to the dairy aisle.', 'Retourner au rayon frais.'),
          b('Weigh the loyalty card.', 'Peser la carte de fidélité.'),
        ],
        {
          explain: b('zone d’emballage = bagging area where the scale checks scanned items.', 'La zone d’emballage correspond à l’espace où l’on dépose ses articles scannés.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la caisse automatique', b('self-checkout', 'borne pour scanner soi-même')],
          ['le code-barres', b('barcode', 'code rayé à scanner')],
          ['la carte de fidélité', b('loyalty card', 'carte à points du magasin')],
          ['un sac réutilisable', b('reusable bag', 'sac solide à réutiliser')],
          ['le ticket de caisse', b('store receipt', 'justificatif papier des achats')],
        ],
      ),
      dlg(
        b('At the supermarket checkout', 'Passage en caisse au supermarché'),
        b('You finish scanning your groceries and talk with the cashier.', 'Vous passez vos courses à la caisse et échangez avec le caissier.'),
        [['Caissier', 'm'], ['Vous', 'f']],
        [
          [0, 'Bonjour ! Vous avez la carte de fidélité du magasin ?', 'Hello! Do you have the store loyalty card?'],
          [1, {
            options: [
              'Oui, la voici sur mon téléphone.',
              'Non, je suis au rayon surgelés.',
              'Oui, trois cents grammes de fromage.',
            ],
            explain: b('Hand over or show your loyalty card with Oui, la voici !', 'Montrez la carte avec Oui, la voici (sur mon téléphone).'),
          }],
          [0, 'Parfait. Vous avez besoin d’un sac ?', 'Great. Do you need a bag?'],
          [1, {
            options: [
              'Non merci, j’ai déjà mon sac réutilisable.',
              'Oui, je pèse le code-barres.',
              'Non, je scanne la carte en espèces.',
            ],
            explain: b('Polite refusal when you brought your own bag: Non merci, j’ai déjà mon sac réutilisable.', 'Pour refuser poliment un sac : Non merci, j’ai déjà mon sac réutilisable.'),
          }],
          [0, 'Très bien, ça fait dix-huit euros quarante. Vous voulez le ticket ?', 'Very well, that is 18.40 euros. Would you like the receipt?'],
          [1, 'Oui, je veux bien le ticket, s’il vous plaît. Je paie sans contact.', 'Yes, I’d like the receipt, please. I’m paying contactless.'],
        ],
      ),
      gap(
        P.complete,
        'À la ___ automatique, je scanne le ___ de chaque produit, puis je paie par ___ et je prends mon ticket.',
        [['caisse'], ['code-barres'], ['carte']],
        {
          choices: [
            ['caisse', 'boîte', 'balance'],
            ['code-barres', 'chariot', 'rayon'],
            ['carte', 'panier', 'promo'],
          ],
          tr: 'At self-checkout, I scan the barcode of each item, then I pay by card and take my receipt.',
          explain: b('caisse automatique (self-checkout), code-barres (barcode), payer par carte (pay by card).', 'caisse automatique, code-barres, payer par carte.'),
        },
      ),
      ord(
        P.order,
        'Vous avez votre carte de fidélité et un sac ?',
        {
          tr: 'Do you have your loyalty card and a bag?',
          extra: ['mon'],
          explain: b('Start with Vous avez + votre carte de fidélité + et un sac ?', 'Commencez par Vous avez + votre carte de fidélité + et un sac ?'),
        },
      ),
      write(
        b('Plan your supermarket run', 'Préparez votre passage au supermarché'),
        b('Write 3 sentences (20–45 words) about what you are buying today: name an aisle, two quantities/containers with de, and how you will check out.', 'Écrivez 3 phrases (20–45 mots) sur vos courses du jour : citez un rayon, deux quantités ou emballages avec « de » et votre passage en caisse.'),
        20,
        45,
        [
          b('Mention a supermarket aisle (rayon frais, surgelés, produits laitiers…)', 'Citer un rayon du supermarché'),
          b('Use two containers or weights with bare de / d’', 'Employer deux contenants ou poids avec de / d’'),
          b('Mention your bag, loyalty card, or checkout method', 'Mentionner votre sac, votre carte de fidélité ou la caisse'),
        ],
        'Aujourd’hui, je vais au rayon frais pour prendre un pot de yaourt et deux cents grammes de fromage. J’achète aussi une bouteille d’eau et un paquet de pâtes. À la caisse, j’ai mon sac réutilisable et ma carte de fidélité.',
        { phrases: ['au rayon frais', 'un pot de', 'grammes de', 'une bouteille d’', 'sac réutilisable', 'carte de fidélité'] },
      ),
    ],
    [
      b('Checkout words: la caisse automatique (self-checkout), le code-barres (barcode), le ticket de caisse (receipt).', 'Mots de caisse : caisse automatique, code-barres, ticket de caisse.'),
      b('Bring un sac réutilisable and show la carte de fidélité when asked.', 'Apportez un sac réutilisable et présentez votre carte de fidélité.'),
      b('Say Oui, je veux bien le ticket or Non, pas besoin de ticket, merci.', 'Pour le reçu : Oui, je veux bien le ticket ou Non, pas besoin, merci.'),
    ],
    [
      ['la caisse automatique', b('self-checkout', 'caisse sans caissier')],
      ['le code-barres', b('barcode', 'étiquette à scanner')],
      ['la carte de fidélité', b('loyalty card', 'carte d’avantages du magasin')],
      ['un sac réutilisable', b('reusable bag', 'sac solide pour les courses')],
      ['le ticket de caisse', b('receipt', 'reçu de paiement')],
    ],
  ),
];

export default lessons;
