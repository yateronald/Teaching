import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Step up to the French bakery counter with confidence. Learn the names of traditional breads, viennoiseries, and classic pastries, order politely with je voudrais, and handle slicing and payment smoothly.',
    'Passez la porte d’une boulangerie-pâtisserie avec aisance. Apprenez les pains traditionnels, les viennoiseries et les pâtisseries, commandez poliment avec je voudrais et gérez le paiement.',
  ),
  outcomes: [
    b('Identify key breads, viennoiseries, and classic French pastries', 'Reconnaître les pains, viennoiseries et pâtisseries incontournables'),
    b('Order politely at the counter using je voudrais and il me faudrait', 'Commander poliment au comptoir avec je voudrais et il me faudrait'),
    b('Specify crust preference (bien cuite, pas trop cuite) and bread slicing', 'Préciser la cuisson (bien cuite, pas trop cuite) et demander de trancher le pain'),
    b('Understand the baker’s follow-up prompts and pay by card or cash', 'Comprendre les questions du boulanger et payer par carte ou en espèces'),
  ],
};

const C = 'bg-bakery-patisserie';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['breads-and-viennoiseries', 'pains-et-viennoiseries'],
    b('Breads & viennoiseries', 'Pains et viennoiseries'),
    b('Tell apart baguettes, loaves, and flaky breakfast viennoiseries at the counter.', 'Distinguer les différents pains et viennoiseries derrière la vitrine.'),
    [
      b('Ask for une baguette, une tradition, or un pain de campagne', 'Demander une baguette, une tradition ou un pain de campagne'),
      b('Name classic viennoiseries: croissant, pain au chocolat, pain aux raisins', 'Nommer les viennoiseries : croissant, pain au chocolat, pain aux raisins'),
      b('Specify how well baked you like your baguette (bien cuite / pas trop cuite)', 'Choisir la cuisson de sa baguette (bien cuite / pas trop cuite)'),
    ],
    13,
    [
      card(
        b('At the bakery shelf', 'Devant le comptoir du boulanger'),
        b(
          'In France, **la boulangerie** makes bread and **viennoiseries** (flaky breakfast pastries), while **la pâtisserie** makes cakes and tarts. Most shops do both! Ask for **une baguette de tradition** (crusty, made with pure flour and yeast) and choose the bake: **bien cuite** (crispy and dark) or **pas trop cuite** (softer and lighter).',
          'En France, **la boulangerie** prépare le pain et les **viennoiseries**, tandis que **la pâtisserie** réalise gâteaux et tartes. La plupart font les deux ! Demandez **une baguette de tradition** et précisez la cuisson : **bien cuite** ou **pas trop cuite**.',
        ),
        {
          table: {
            head: [b('Item', 'Produit'), b('Gender', 'Genre'), b('Description', 'Description')],
            rows: [
              ['une baguette de tradition', 'f.', b('artisanal crusty baguette', 'baguette artisanale croustillante')],
              ['un pain de campagne', 'm.', b('country sourdough loaf', 'gros pain rustique au levain')],
              ['un croissant au beurre', 'm.', b('butter croissant', 'viennoiserie feuilletée au beurre')],
              ['un pain au chocolat', 'm.', b('chocolate-filled pastry', 'feuilleté avec deux barres de chocolat')],
              ['une brioche', 'f.', b('soft, sweet butter bread', 'pain doux et légèrement sucré')],
            ],
          },
          ex: [
            ['Une baguette de tradition pas trop cuite, s’il vous plaît.', 'A tradition baguette not too well done, please.'],
            ['Pour dimanche matin, nous prenons quatre croissants au beurre.', 'For Sunday morning, we are getting four butter croissants.'],
          ],
        },
      ),
      culture(
        b('Pain au chocolat or chocolatine?', 'Pain au chocolat ou chocolatine ?'),
        b(
          'In most of France, Belgium, and Switzerland, the chocolate-filled pastry is **un pain au chocolat**. In southwestern France (around Toulouse and Bordeaux) and in Québec, locals proudly call it **une chocolatine**! Both are understood everywhere.',
          'Dans la majorité de la France, en Belgique et en Suisse, on dit **un pain au chocolat**. Dans le Sud-Ouest de la France (Toulouse, Bordeaux) et au Québec, on dit **une chocolatine** ! Les deux se comprennent partout.',
        ),
      ),
      flash(
        b('Bread & breakfast pastries', 'Pains et viennoiseries'),
        [
          ['une baguette de tradition', b('an artisanal baguette', 'baguette à la mie alvéolée')],
          ['un croissant au beurre', b('a butter croissant', 'croissant pur beurre')],
          ['un pain au chocolat', b('a chocolate pastry', 'viennoiserie au chocolat')],
          ['un pain aux raisins', b('a raisin pastry swirl', 'escargot feuilleté aux raisins')],
          ['bien cuite', b('well baked / extra crusty (for a baguette)', 'dorée et très croustillante')],
        ],
      ),
      sort(
        b('Sort into Breads or Viennoiseries.', 'Classez : Pains ou Viennoiseries.'),
        [b('Breads', 'Pains'), b('Viennoiseries', 'Viennoiseries')],
        [
          ['une baguette de tradition', 0],
          ['un pain de campagne', 0],
          ['un croissant au beurre', 1],
          ['un pain au chocolat', 1],
          ['un pain complet', 0],
          ['un pain aux raisins', 1],
        ],
      ),
      mc(
        P.best,
        [
          'une baguette de tradition pas trop cuite',
          'un baguette de tradition pas trop cuit',
          'une croissant de tradition',
          'un pain au chocolat pas cuit',
        ],
        {
          fr: 'Vous aimez le pain clair et moelleux. Que demandez-vous ?',
          explain: b('Baguette is feminine: une baguette… pas trop cuite.', 'Baguette est féminin : on accorde donc pas trop cuite.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une tradition', b('an artisanal baguette', 'baguette de tradition')],
          ['un pain de campagne', b('a country loaf', 'gros pain rustique')],
          ['un pain complet', b('a wholemeal loaf', 'pain à la farine complète')],
          ['une brioche', b('a sweet butter loaf', 'pâte douce au beurre')],
          ['bien cuite', b('well baked / crusty', 'très dorée et croquante')],
        ],
      ),
      gap(
        P.complete,
        'Bonjour ! Je voudrais ___ baguette de tradition ___ cuite et deux ___ au chocolat.',
        [['une'], ['bien'], ['pains']],
        {
          choices: [
            ['une', 'un', 'des'],
            ['bien', 'bon', 'beaucoup'],
            ['pains', 'baguettes', 'tartes'],
          ],
          tr: 'Hello! I would like a well-baked tradition baguette and two pains au chocolat.',
          explain: b('une baguette (fem.), bien cuite (crusty), and deux pains au chocolat (plural).', 'une baguette (fém.), bien cuite, et deux pains au chocolat (pluriel).'),
        },
      ),
      ord(
        P.order,
        'Je voudrais une baguette de tradition et deux croissants.',
        {
          tr: 'I would like a tradition baguette and two croissants.',
          extra: ['veux'],
          explain: b('Start politely with Je voudrais, then list the items.', 'Commencez poliment par Je voudrais, puis énumérez vos choix.'),
        },
      ),
    ],
    [
      b('Baguette is feminine (une baguette bien cuite / pas trop cuite); croissant and pain are masculine.', 'Baguette est féminin (une baguette bien cuite) ; croissant et pain sont masculins.'),
      b('Order “une tradition” as short for une baguette de tradition.', 'On dit souvent simplement « une tradition » pour une baguette de tradition.'),
      b('Pain au chocolat and chocolatine refer to the same flaky chocolate pastry.', 'Pain au chocolat et chocolatine désignent la même viennoiserie.'),
    ],
    [
      ['une baguette de tradition', b('artisanal baguette', 'baguette de qualité traditionnelle')],
      ['un croissant au beurre', b('butter croissant', 'viennoiserie feuilletée au beurre')],
      ['un pain au chocolat', b('chocolate pastry', 'viennoiserie au chocolat')],
      ['bien cuite', b('well baked (crusty)', 'dorée et croustillante')],
      ['pas trop cuite', b('lightly baked (softer)', 'claire et moins cuite')],
    ],
  ),

  lesson(
    C,
    2,
    ['ordering-politely-bakery', 'commander-poliment-boulangerie'],
    b('Ordering politely at the counter', 'Commander poliment au comptoir'),
    b('Greet the baker, ask politely with je voudrais, and reply to the classic “Avec ceci ?”.', 'Saluer le boulanger, commander avec je voudrais et répondre au classique « Avec ceci ? ».'),
    [
      b('Open every bakery interaction with Bonjour madame / monsieur', 'Commencer chaque échange par Bonjour madame / monsieur'),
      b('Use je voudrais, il me faudrait, and je vais prendre naturally', 'Employer je voudrais, il me faudrait et je vais prendre'),
      b('Respond smoothly to “Et avec ceci ?” and “Ce sera tout ?”', 'Répondre naturellement à « Et avec ceci ? » et « Ce sera tout ? »'),
    ],
    13,
    [
      card(
        b('Polite bakery phrases', 'Les formules du comptoir'),
        b(
          'In France, **Bonjour** comes first—even before pointing! Then use **Je voudrais…** (I would like…), **Je vais prendre…** (I’ll take…), or **Il me faudrait…** (I’ll need…). Expect the baker to ask **Et avec ceci ?** (Anything else?). Close with **Ce sera tout, merci !** (That will be all, thank you!).',
          'En France, on commence toujours par **Bonjour**, suivi de **Je voudrais…**, **Je vais prendre…** ou **Il me faudrait…**. Le boulanger demande ensuite **Et avec ceci ?** Répondez **Ce sera tout, merci !** si vous avez terminé.',
        ),
        {
          ex: [
            ['Bonjour madame, je vais prendre une tradition et deux pains au chocolat.', 'Hello ma’am, I’ll take a tradition baguette and two pains au chocolat.'],
            ['— Et avec ceci ? — Ce sera tout, merci !', '— Anything else? — That will be all, thank you!'],
          ],
        },
      ),
      trap(
        b('Skip « Je veux » at the counter', 'Évitez « Je veux » au comptoir'),
        b(
          'Saying *Je veux une baguette* sounds abrupt or rude to French ears. Always soften your request with **Je voudrais…**, **Je vais prendre…**, or simply the item plus **s’il vous plaît**.',
          'Dire *Je veux une baguette* paraît sec ou impoli en français. Adoucissez toujours avec **Je voudrais…**, **Je vais prendre…**, ou le produit suivi de **s’il vous plaît**.',
        ),
      ),
      conj(
        'prendre',
        b('present', 'présent'),
        [
          ['je', 'prends'],
          ['tu', 'prends'],
          ['il / elle', 'prend'],
          ['nous', 'prenons'],
          ['vous', 'prenez'],
          ['ils / elles', 'prennent'],
        ],
        {
          given: [0],
          explain: b('Notice nous prenons (one n) vs ils prennent (double n).', 'Attention : nous prenons (un seul n) mais ils prennent (deux n).'),
        },
      ),
      mc(
        P.best,
        [
          'Bonjour monsieur ! Je voudrais deux croissants, s’il vous plaît.',
          'Donne deux croissants vite.',
          'Je veux prendre deux croissants.',
          'Deux croissants maintenant.',
        ],
        {
          fr: 'C’est votre tour à la boulangerie. Comment commencez-vous ?',
          explain: b('Always greet first (Bonjour) and use Je voudrais… s’il vous plaît.', 'Saluez d’abord (Bonjour) puis utilisez Je voudrais… s’il vous plaît.'),
        },
      ),
      mc(
        b('The baker asks: « Et avec ceci ? » What does she mean?', 'La boulangère demande : « Et avec ceci ? » Que veut-elle savoir ?'),
        [
          b('Would you like anything else?', 'Souhaitez-vous autre chose ?'),
          b('Would you like a bag?', 'Voulez-vous un sac ?'),
          b('Are you paying by card?', 'Payez-vous par carte ?'),
          b('Do you want your bread sliced?', 'Voulez-vous trancher le pain ?'),
        ],
        {
          explain: b('“Et avec ceci ?” (or “Ce sera tout ?”) asks if you want to add more items.', '« Et avec ceci ? » sert à vérifier si vous désirez ajouter autre chose.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour madame ! Je vais ___ un pain de campagne. — Et ___ ceci ? — Ce ___ tout, merci !',
        [['prendre'], ['avec'], ['sera']],
        {
          choices: [
            ['prendre', 'donner', 'manger'],
            ['avec', 'pour', 'sans'],
            ['sera', 'fait', 'a'],
          ],
          tr: 'Hello ma’am! I’ll take a country loaf. — Anything else? — That will be all, thank you!',
          explain: b('Je vais prendre = I’ll take; Et avec ceci ? = Anything else?; Ce sera tout = That will be all.', 'Je vais prendre, Et avec ceci ?, puis Ce sera tout sont les formules clés.'),
        },
      ),
      dlg(
        b('Morning stop at the bakery', 'Passage matinal à la boulangerie'),
        b('You are ordering breakfast for two at the neighbourhood bakery.', 'Vous commandez le petit déjeuner pour deux à la boulangerie du quartier.'),
        [['Boulangère', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! Vous désirez ?', 'Hello! What would you like?'],
          [1, {
            options: [
              'Bonjour madame ! Je voudrais une tradition bien cuite, s’il vous plaît.',
              'Je veux une baguette tout de suite.',
              'Au revoir ! Une baguette.',
            ],
            explain: b('Greet with Bonjour madame and order with Je voudrais… s’il vous plaît.', 'Saluez avec Bonjour madame et commandez avec Je voudrais… s’il vous plaît.'),
          }],
          [0, 'Voici votre tradition. Et avec ceci ?', 'Here is your tradition baguette. Anything else?'],
          [1, {
            options: [
              'Je vais aussi prendre deux pains au chocolat, s’il vous plaît.',
              'Oui, je suis en retard.',
              'Non, deux croissants aussi.',
            ],
            explain: b('Use Je vais aussi prendre… to add items smoothly.', 'Utilisez Je vais aussi prendre… pour ajouter un autre produit.'),
          }],
          [0, 'Très bien. Ce sera tout ?', 'Very well. Will that be all?'],
          [1, {
            options: [
              'Oui, ce sera tout, merci ! Combien je vous dois ?',
              'Non, merci beaucoup au revoir.',
              'Oui, combien je prends ?',
            ],
            explain: b('Confirm with Ce sera tout, merci ! and ask the total with Combien je vous dois ?', 'Confirmez avec Ce sera tout, merci ! et demandez le prix : Combien je vous dois ?'),
          }],
        ],
      ),
      ord(
        P.order,
        'Vous pouvez trancher le pain, s’il vous plaît ?',
        {
          tr: 'Can you slice the bread, please?',
          extra: ['tu'],
          explain: b('Use polite Vous pouvez + infinitive + s’il vous plaît ?', 'Formule polie : Vous pouvez + infinitif + s’il vous plaît ?'),
        },
      ),
    ],
    [
      b('Always open with Bonjour madame / monsieur before naming what you want.', 'Dites toujours Bonjour madame / monsieur avant de passer commande.'),
      b('Use Je voudrais…, Je vais prendre…, or Il me faudrait… instead of Je veux.', 'Préférez Je voudrais…, Je vais prendre… ou Il me faudrait… à Je veux.'),
      b('Close your order with Ce sera tout, merci ! and ask Combien je vous dois ?', 'Terminez par Ce sera tout, merci ! et demandez Combien je vous dois ?'),
    ],
    [
      ['je voudrais', b('I would like', 'formule polie pour commander')],
      ['je vais prendre', b('I’ll take', 'je choisis de prendre')],
      ['Et avec ceci ?', b('Anything else?', 'Souhaitez-vous autre chose ?')],
      ['Ce sera tout, merci', b('That will be all, thanks', 'c’est fini pour ma commande')],
      ['trancher le pain', b('to slice the bread', 'couper le pain en tranches')],
    ],
  ),

  lesson(
    C,
    3,
    ['pastries-and-special-requests', 'patisseries-et-demandes-speciales'],
    b('Pâtisseries, slicing & paying', 'Pâtisseries, découpe et paiement'),
    b('Choose classic tarts and éclairs, ask for a box or sliced loaf, and pay effortlessly.', 'Choisir tartes et éclairs, demander une boîte ou du pain tranché et régler l’addition.'),
    [
      b('Name popular French pastries: tarte aux fraises, éclair, mille-feuille, flan', 'Nommer les grands classiques : tarte aux fraises, éclair, mille-feuille, flan'),
      b('Ask to slice a loaf, pack items in a box, or skip the paper bag', 'Demander de trancher un pain, mettre en boîte ou ne pas prendre de sac'),
      b('Understand prices and pay par carte, sans contact, or en espèces', 'Comprendre le prix et payer par carte, sans contact ou en espèces'),
    ],
    13,
    [
      card(
        b('At the pâtisserie glass case', 'Devant la vitrine des pâtisseries'),
        b(
          'Ready for dessert? Choose **une tarte aux fraises** (strawberry tart), **un éclair au chocolat**, **un flan pâtissier**, or **un mille-feuille**. Bringing dessert to friends? Say **C’est pour offrir** (It’s a gift) or ask **pour quatre personnes**. At checkout, pay **par carte**, **sans contact**, or **en espèces** (cash).',
          'Envie d’un dessert ? Choisissez **une tarte aux fraises**, **un éclair au chocolat**, **un flan pâtissier** ou **un mille-feuille**. Pour un dîner chez des amis, précisez **C’est pour offrir** ou demandez un gâteau **pour quatre personnes**. Réglez **par carte**, **sans contact** ou **en espèces**.',
        ),
        {
          ex: [
            ['Nous avons un dîner ce soir : je voudrais une tarte aux pommes pour six personnes.', 'We have a dinner tonight: I’d like an apple tart for six people.'],
            ['Ça fait quatre euros quatre-vingts. Vous réglez par carte ?', 'That’s 4.80 euros. Are you paying by card?'],
          ],
        },
      ),
      tip(
        b('C’est à emporter — or sans sac?', 'À emporter ou sans sac ?'),
        b(
          'Pastries automatically go into a small cardboard box (**une boîte**). For a single baguette, the baker wraps only the middle in tissue paper—just say **Pas besoin de sac, merci** if you already have a tote bag (**un sac en tissu**).',
          'Les pâtisseries sont toujours placées dans **une boîte**. Pour une seule baguette, on entoure juste le milieu de papier : dites **Pas besoin de sac, merci** si vous avez déjà votre **sac en tissu**.',
        ),
      ),
      flash(
        b('Pâtisserie & payment words', 'Pâtisseries et paiement'),
        [
          ['une tarte aux fraises', b('a strawberry tart', 'tarte garnie de fraises')],
          ['un éclair au chocolat', b('a chocolate éclair', 'pâtisserie allongée au chocolat')],
          ['un flan pâtissier', b('a custard tart', 'pâtisserie crémeuse dorée au four')],
          ['par carte / sans contact', b('by card / contactless', 'paiement par carte bancaire')],
          ['en espèces', b('in cash', 'avec des pièces et billets')],
        ],
      ),
      pairs(
        P.match,
        [
          ['une tarte aux fraises', b('strawberry tart', 'tarte aux fruits rouges')],
          ['un éclair au chocolat', b('chocolate éclair', 'pâtisserie fourrée au chocolat')],
          ['c’est pour offrir', b('it’s a gift', 'pour apporter à quelqu’un')],
          ['en espèces', b('in cash', 'en pièces et billets')],
          ['sans contact', b('contactless payment', 'payer en posant sa carte')],
        ],
      ),
      mc(
        P.best,
        [
          'une tarte aux pommes pour quatre personnes',
          'une tarte aux pommes en espèces',
          'un éclair tranché sans contact',
          'une baguette pour quatre litres',
        ],
        {
          fr: 'Vous êtes invité à dîner chez trois amis. Que demandez-vous ?',
          explain: b('Say pour quatre personnes to pick the right dessert size.', 'On indique pour quatre personnes pour choisir la bonne taille de gâteau.'),
        },
      ),
      gap(
        P.complete,
        'Ça ___ cinq euros vingt. — Je paie ___ carte, sans ___, s’il vous plaît.',
        [['fait'], ['par'], ['contact']],
        {
          choices: [
            ['fait', 'prend', 'vaut'],
            ['par', 'en', 'avec'],
            ['contact', 'espèces', 'boîte'],
          ],
          tr: 'That comes to five euros twenty. — I’m paying by card, contactless, please.',
          explain: b('Prices use Ça fait…; card payment uses payer par carte / sans contact.', 'Le total se dit Ça fait… ; on paie par carte, sans contact.'),
        },
      ),
      ord(
        P.order,
        'Je vais payer par carte sans contact, merci beaucoup.',
        {
          tr: 'I’ll pay by contactless card, thank you very much.',
          extra: ['espèces'],
          explain: b('Je vais payer + par carte sans contact + merci beaucoup.', 'Je vais payer + par carte sans contact + merci beaucoup.'),
        },
      ),
      write(
        b('Order for a weekend brunch', 'Commandez pour un brunch du dimanche'),
        b('Write a short 2–3 sentence dialogue or request (20–45 words) at the bakery: greet the baker, order at least one bread/viennoiserie and one pastry, and say how you will pay.', 'Écrivez une courte commande (20–45 mots) à la boulangerie : saluez, commandez au moins un pain ou une viennoiserie et une pâtisserie, et précisez votre moyen de paiement.'),
        20,
        45,
        [
          b('Start with Bonjour and a polite request (Je voudrais / Je vais prendre)', 'Commencer par Bonjour et une formule polie (Je voudrais / Je vais prendre)'),
          b('Include both a bread/viennoiserie and a pâtisserie', 'Inclure un pain/une viennoiserie et une pâtisserie'),
          b('Mention how you pay (par carte, sans contact, en espèces)', 'Indiquer comment vous réglez (par carte, sans contact, en espèces)'),
        ],
        'Bonjour madame ! Je voudrais une baguette de tradition bien cuite et deux croissants au beurre, s’il vous plaît. Pouvez-vous aussi ajouter une tarte aux fraises ? Je vais payer par carte sans contact. Merci beaucoup !',
        { phrases: ['Bonjour madame !', 'Je voudrais', 'bien cuite', 'une tarte aux', 'Je vais payer par carte'] },
      ),
    ],
    [
      b('Classic pastries: une tarte aux fraises, un éclair au chocolat, un mille-feuille, un flan.', 'Grands classiques : une tarte aux fraises, un éclair au chocolat, un mille-feuille, un flan.'),
      b('Say pour quatre/six personnes for group desserts, and c’est pour offrir when bringing a gift.', 'Dites pour quatre/six personnes pour la taille, et c’est pour offrir pour un cadeau.'),
      b('Pay par carte (by card), sans contact (contactless), or en espèces (in cash).', 'Modes de paiement : par carte, sans contact ou en espèces.'),
    ],
    [
      ['une tarte aux fraises', b('strawberry tart', 'tarte aux fraises')],
      ['un éclair au chocolat', b('chocolate éclair', 'éclair au chocolat')],
      ['c’est pour offrir', b('it’s a gift', 'à offrir à un hôte')],
      ['par carte', b('by card', 'avec la carte bancaire')],
      ['en espèces', b('in cash', 'en billets et pièces')],
    ],
  ),
];

export default lessons;
