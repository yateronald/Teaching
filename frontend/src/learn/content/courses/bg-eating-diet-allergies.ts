import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Eating well in French starts with feeling safe and understood at the table. Whether you follow a vegetarian diet, avoid dairy or gluten, have a nut allergy, or simply dislike spicy dishes, this A2 course gives you natural phrases to ask about ingredients and customize any meal.',
    'Bien manger en français commence par se sentir en confiance à table. Que vous soyez végétarien, intolérant au lactose ou au gluten, allergique aux arachides ou sensible aux plats épicés, ce cours A2 vous aide à vérifier les ingrédients et à adapter chaque repas poliment.',
  ),
  outcomes: [
    b('Ask clearly what ingredients or hidden fats are in a dish', 'Demander quels ingrédients ou matières grasses composent un plat'),
    b('Explain food allergies, intolerances, and vegetarian or vegan diets', 'Expliquer une allergie, une intolérance ou un régime végétarien ou végan'),
    b('Specify spice levels, meat doneness, and sauce requests comfortably', 'Préciser le niveau d’épices, la cuisson ou demander la sauce à part'),
    b('Read restaurant allergen notices and interact calmly with servers or hosts', 'Comprendre les mentions d’allergènes et échanger avec un serveur ou un hôte'),
  ],
};

const C = 'bg-eating-diet-allergies';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['asking-about-ingredients', 'demander-les-ingredients-d-un-plat'],
    b('Asking about ingredients', 'Demander les ingrédients d’un plat'),
    b('Check what is inside a dish, ask about cooking butter or oil, and spot hidden ingredients.', 'Vérifier ce qu’il y a dans un plat, demander s’il est cuisiné au beurre ou à l’huile, et repérer les ingrédients cachés.'),
    [
      b('Ask politely what a dish contains using Il y a… ? and Est-ce que ça contient… ?', 'Demander ce que contient un plat avec Il y a… ? et Est-ce que ça contient… ?'),
      b('Use sans + noun without an article (sans gluten, sans porc, sans lait)', 'Employer sans + nom sans article (sans gluten, sans porc, sans lait)'),
      b('Check cooking methods: butter, oil, cream, or alcohol in sauces', 'Vérifier la préparation : beurre, huile, crème ou alcool dans la sauce'),
    ],
    13,
    [
      card(
        b('Checking what is in a dish', 'Vérifier la composition d’un plat'),
        b(
          'In French restaurants, sauces and pastries often contain butter, cream, or wine even when not listed on the menu. Ask politely: **« Excusez-moi, qu’est-ce qu’il y a dans ce plat ? »** or **« C’est cuisiné au beurre ou à l’huile d’olive ? »** Use **sans** directly before the noun: **sans gluten, sans lactose, sans porc**.',
          'Dans les restaurants francophones, les sauces et pâtisseries contiennent souvent du beurre, de la crème ou du vin sans que la carte le précise. Demandez poliment : **« Excusez-moi, qu’est-ce qu’il y a dans ce plat ? »** ou **« C’est cuisiné au beurre ou à l’huile d’olive ? »** Utilisez **sans** directement devant le nom : **sans gluten, sans lactose, sans porc**.',
        ),
        {
          table: {
            head: [b('Phrase', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['Qu’est-ce qu’il y a dans… ?', b('What is in…?', 'Que contient ce plat ?')],
              ['Est-ce que ce plat contient… ?', b('Does this dish contain…?', 'Y a-t-il… dedans ?')],
              ['C’est cuisiné au beurre ou à l’huile ?', b('Is it cooked in butter or oil?', 'Quel corps gras utilise-t-on ?')],
              ['sans produits laitiers', b('dairy-free', 'sans lait, beurre ni crème')],
              ['à base de plantes', b('plant-based', 'préparé avec des végétaux')],
            ],
          },
          ex: [
            ['Excusez-moi, est-ce que la soupe contient de la crème fraîche ?', 'Excuse me, does the soup contain fresh cream?'],
            ['La sauce est au vin blanc ou juste aux herbes ?', 'Is the sauce made with white wine or just herbs?'],
          ],
        },
      ),
      tip(
        b('Never add an article after sans!', 'Jamais d’article après sans !'),
        b(
          'After **sans**, drop **du / de la / des**: say **un plat sans gluten**, **un café sans sucre**, **une salade sans noix**, never *sans du gluten* or *sans des noix*!',
          'Après **sans**, supprimez **du / de la / des** : dites **un plat sans gluten**, **un café sans sucre**, **une salade sans noix**, jamais *sans du gluten* ni *sans des noix* !',
        ),
      ),
      flash(
        b('Common ingredients', 'Ingrédients fréquents'),
        [
          ['les produits laitiers', b('dairy products', 'lait, crème, beurre, fromage')],
          ['les fruits à coque', b('tree nuts', 'noix, noisettes, amandes')],
          ['les arachides', b('peanuts', 'cacahuètes')],
          ['la farine de blé', b('wheat flour', 'farine contenant du gluten')],
          ['les fruits de mer', b('seafood / shellfish', 'crevettes, moules, huîtres')],
        ],
      ),
      mc(
        P.best,
        [
          'Excusez-moi, est-ce que ce gâteau est sans noix ?',
          'Excusez-moi, est-ce que ce gâteau est sans des noix ?',
          'Excusez-moi, est-ce que ce gâteau contient sans les noix ?',
          'Excusez-moi, est-ce que les noix cuisinent ce gâteau ?',
        ],
        {
          fr: 'Vous voulez savoir s’il y a des noix dans un dessert :',
          explain: b('After sans, drop the article: sans noix.', 'Après sans, on supprime l’article : sans noix.'),
        },
      ),
      gap(
        P.complete,
        'Qu’est-ce qu’il y a ___ cette sauce ? Elle est préparée au ___ ou à l’huile d’olive ?',
        [['dans'], ['beurre']],
        {
          choices: [
            ['dans', 'sans', 'sur'],
            ['beurre', 'farine', 'gluten'],
          ],
          explain: b('dans cette sauce = in this sauce; préparée au beurre = cooked with butter.', 'dans cette sauce = à l’intérieur ; au beurre = avec du beurre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['sans gluten', b('gluten-free', 'sans blé ni seigle ni orge')],
          ['au beurre', b('cooked in butter', 'cuisiné avec du beurre')],
          ['les arachides', b('peanuts', 'cacahuètes')],
          ['contenir', b('to contain', 'avoir à l’intérieur')],
        ],
      ),
      ord(
        P.order,
        'Est-ce que ce plat contient des produits laitiers ?',
        {
          tr: b('Does this dish contain dairy products?', 'Est-ce que ce plat contient des produits laitiers ?'),
          extra: ['sans'],
          explain: b('Est-ce que + ce plat + contient + des produits laitiers ?', 'Est-ce que + ce plat + contient + des produits laitiers ?'),
        },
      ),
      dlg(
        b('Checking the soup and salad', 'Vérifier la soupe et la salade'),
        b('You are ordering lunch at a bistro and checking for dairy and nuts.', 'Vous déjeunez au bistrot et vous vérifiez s’il y a des produits laitiers ou des noix.'),
        [['Vous', 'f'], ['Serveur', 'm']],
        [
          [0, 'Bonjour ! La soupe du jour aux légumes, qu’est-ce qu’il y a dedans exactement ?', b('Hello! What exactly is inside today’s vegetable soup?', 'Bonjour ! La soupe du jour aux légumes, qu’est-ce qu’il y a dedans exactement ?')],
          [1, 'Il y a des carottes, des poireaux, des pommes de terre et un peu de crème à la fin.', b('There are carrots, leeks, potatoes, and a little cream at the end.', 'Il y a des carottes, des poireaux, des pommes de terre et un peu de crème à la fin.')],
          [0, {
            options: [
              'Ah, je ne mange pas de produits laitiers. Est-ce que vous pouvez la servir sans crème ?',
              'Ah, je ne mange pas de légumes sans lait.',
              'D’accord, mettez beaucoup de crème sans beurre.',
            ],
            explain: b('Use je ne mange pas de… and ask politely to serve it sans crème.', 'Dites je ne mange pas de… puis demandez poliment sans crème.'),
          }],
          [1, 'Bien sûr ! Nous gardons la base nature, donc c’est tout à fait possible sans crème.', b('Of course! We keep the base plain, so it is completely possible without cream.', 'Bien sûr ! Nous gardons la base nature, donc c’est possible sans crème.')],
        ],
      ),
      mc(
        b('How do you ask if a dish is cooked in oil or butter?', 'Comment demander si un plat est cuit à l’huile ou au beurre ?'),
        [
          'C’est cuisiné au beurre ou à l’huile ?',
          'C’est cuisiné sans beurre et avec sans huile ?',
          'Il contient une huile du beurre ?',
          'Vous mettez le beurre dans le serveur ?',
        ],
        {
          explain: b('C’est cuisiné au beurre ou à l’huile ? is natural and idiomatic.', 'C’est cuisiné au beurre ou à l’huile ? est la formule naturelle.'),
        },
      ),
    ],
    [
      b('Ask about ingredients: Qu’est-ce qu’il y a dans… ? / Est-ce que ça contient… ?', 'Demandez la composition : Qu’est-ce qu’il y a dans… ? / Est-ce que ça contient… ?'),
      b('Never use an article after sans: sans gluten, sans sucre, sans noix.', 'Jamais d’article après sans : sans gluten, sans sucre, sans noix.'),
      b('Check cooking fat with C’est cuisiné au beurre ou à l’huile ?', 'Vérifiez la matière grasse avec C’est cuisiné au beurre ou à l’huile ?'),
    ],
    [
      ['contenir', b('to contain', 'avoir dedans')],
      ['les produits laitiers', b('dairy products', 'lait, crème, beurre, fromage')],
      ['les arachides', b('peanuts', 'cacahuètes')],
      ['le beurre', b('butter', 'matière grasse issue du lait')],
      ['sans gluten', b('gluten-free', 'sans protéines de blé')],
    ],
  ),

  lesson(
    C,
    2,
    ['allergies-and-vegetarian-options', 'allergies-et-options-vegetariennes'],
    b('Allergies & vegetarian options', 'Allergies et options végétariennes'),
    b('State a food allergy clearly, explain vegetarian or vegan diets, and ask to adapt a dish.', 'Signaler clairement une allergie alimentaire, expliquer un régime végétarien ou végan et demander d’adapter un plat.'),
    [
      b('Distinguish allergie vs intolérance and végétarien vs végétalien / végan', 'Distinguer allergie et intolérance, végétarien et végétalien / végan'),
      b('Warn kitchen staff politely using Je suis allergique à…', 'Prévenir le personnel avec Je suis allergique à…'),
      b('Conjugate pouvoir in the present tense for polite menu requests', 'Conjuguer pouvoir au présent pour demander une adaptation'),
    ],
    13,
    [
      card(
        b('Explaining allergies & diets', 'Expliquer allergies et régimes'),
        b(
          'Be clear and calm when explaining dietary needs: **Je suis allergique aux arachides** (I am allergic to peanuts), **Je suis intolérant(e) au lactose** (I am lactose intolerant), **Je suis végétarien / végétarienne** (no meat or fish), or **Je suis végétalien(ne) / végan(e)** (no animal products at all). To avoid cross-contamination, ask: **Pouvez-vous vérifier en cuisine ?**',
          'Soyez clair pour vos besoins : **Je suis allergique aux arachides**, **Je suis intolérant(e) au lactose**, **Je suis végétarien / végétarienne** (ni viande ni poisson), ou **Je suis végétalien(ne) / végan(e)** (aucun produit d’origine animale). En cas d’allergie grave, demandez : **Pouvez-vous vérifier en cuisine ?**',
        ),
        {
          ex: [
            ['Je suis allergique aux fruits à coque, même en petite quantité.', 'I am allergic to tree nuts, even in small amounts.'],
            ['Avez-vous une option végétarienne ce soir ?', 'Do you have a vegetarian option tonight?'],
          ],
        },
      ),
      culture(
        b('Allergen lists in France', 'La liste des allergènes en France'),
        b(
          'By law, French restaurants, bakeries, and caterers must know which of the **14 major allergens** (**les allergènes**) are present in every item—even unpackaged bread and pastries. Asking **« Avez-vous la fiche des allergènes ? »** is completely normal and respected.',
          'En France, les restaurants, boulangeries et traiteurs doivent connaître la présence des **14 allergènes majeurs** dans chaque plat ou pâtisserie. Demander **« Avez-vous la fiche des allergènes ? »** est tout à fait normal.',
        ),
      ),
      flash(
        b('Diets & allergies', 'Régimes et allergies'),
        [
          ['Je suis allergique à…', b('I am allergic to…', 'réaction médicale grave à un aliment')],
          ['intolérant(e) au lactose', b('lactose-intolerant', 'difficulté à digérer le lait')],
          ['végétarien(ne)', b('vegetarian (no meat/fish)', 'sans viande ni poisson')],
          ['végétalien(ne) / végan(e)', b('vegan (no animal products)', 'sans viande, poisson, lait, œufs, miel')],
          ['vérifier en cuisine', b('to check with the kitchen', 'demander au chef')],
        ],
      ),
      conj(
        'pouvoir',
        b('present tense', 'présent'),
        [
          ['je', 'peux'],
          ['tu', 'peux'],
          ['il / elle', 'peut'],
          ['nous', 'pouvons'],
          ['vous', 'pouvez'],
          ['ils / elles', 'peuvent'],
        ],
        {
          given: [0, 3],
          explain: b('Note the irregular stem in the singular and third-person plural: je peux, vous pouvez, ils peuvent.', 'Notez le radical irrégulier au singulier et à la 3e du pluriel : je peux, vous pouvez, ils peuvent.'),
        },
      ),
      mc(
        P.best,
        [
          'Je suis végétarienne : je ne mange ni viande ni poisson, mais je mange du fromage.',
          'Je suis végétarienne : je mange du poulet sans viande.',
          'Je suis végane : j’adore les œufs et le fromage le matin.',
          'Je suis allergique au menu végétarien.',
        ],
        {
          fr: 'Vous expliquez votre régime alimentaire à un ami qui prépare le dîner :',
          explain: b('Végétarien(ne) excludes meat and fish; végétalien(ne) / végan(e) excludes all animal products including eggs and cheese.', 'Le régime végétarien exclut viande et poisson ; le régime végan exclut aussi lait et œufs.'),
        },
      ),
      sort(
        b('Sort into Allowed for a vegetarian or Not vegetarian.', 'Classez : compatible végétarien ou non végétarien.'),
        [b('Vegetarian-friendly', 'Végétarien'), b('Not vegetarian', 'Non végétarien')],
        [
          ['une tarte aux légumes', 0],
          ['une salade de lentilles', 0],
          ['des pâtes au fromage', 0],
          ['un sandwich au thon', 1],
          ['une soupe au bouillon de poulet', 1],
          ['une quiche aux lardons', 1],
        ],
      ),
      gap(
        P.complete,
        'Je suis ___ aux œufs. Est-ce que vous ___ remplacer la mayonnaise par de l’huile d’olive ?',
        [['allergique'], ['pouvez']],
        {
          choices: [
            ['allergique', 'végétarien', 'cuisiné'],
            ['pouvez', 'mangez', 'contenez'],
          ],
          explain: b('allergique à/aux + noun; Est-ce que vous pouvez + infinitive ?', 'allergique à/aux + nom ; Est-ce que vous pouvez + infinitif ?'),
        },
      ),
      dlg(
        b('Ordering with a nut allergy', 'Commander avec une allergie'),
        b('You have a severe peanut allergy and ask the server to adapt the salad.', 'Vous avez une allergie aux arachides et vous demandez au serveur d’adapter la salade.'),
        [['Vous', 'm'], ['Serveuse', 'f2']],
        [
          [0, 'Excusez-moi, je suis très allergique aux arachides. Y a-t-il des cacahuètes dans la salade thaï ?', b('Excuse me, I am very allergic to peanuts. Are there peanuts in the Thai salad?', 'Excusez-moi, je suis très allergique aux arachides. Y a-t-il des cacahuètes dans la salade thaï ?')],
          [1, 'Oui, normalement on met des cacahuètes grillées par-dessus, mais on peut les enlever.', b('Yes, we normally put roasted peanuts on top, but we can remove them.', 'Oui, on met des cacahuètes grillées dessus, mais on peut les enlever.')],
          [0, {
            options: [
              'Merci, et pouvez-vous vérifier en cuisine que la sauce n’en contient pas non plus ?',
              'Merci, mettez les cacahuètes à part dans la même assiette.',
              'D’accord, je suis végétarien aux cacahuètes.',
            ],
            explain: b('Checking the sauce in the kitchen prevents hidden peanut oil or paste.', 'Vérifier la sauce en cuisine évite tout ingrédient caché.'),
          }],
          [1, 'Bien sûr, je demande tout de suite au chef et je vous confirme.', b('Of course, I will ask the chef right away and confirm with you.', 'Bien sûr, je demande tout de suite au chef et je vous confirme.')],
        ],
      ),
      ord(
        P.order,
        'Est-ce que vous avez un plat végétalien ce soir ?',
        {
          tr: b('Do you have a vegan dish tonight?', 'Avez-vous un plat végétalien ce soir ?'),
          extra: ['pouvez'],
          explain: b('Est-ce que vous avez + un plat végétalien + ce soir ?', 'Est-ce que vous avez + un plat végétalien + ce soir ?'),
        },
      ),
    ],
    [
      b('Use Je suis allergique à / au / aux… for allergies and Je suis intolérant(e) à… for intolerances.', 'Employez Je suis allergique à / au / aux… et Je suis intolérant(e) à…'),
      b('végétarien (no meat/fish) ≠ végétalien / végan (no animal products at all).', 'végétarien (sans viande ni poisson) ≠ végétalien / végan (sans aucun produit animal).'),
      b('Ask Pouvez-vous vérifier en cuisine ? when cross-contamination matters.', 'Demandez Pouvez-vous vérifier en cuisine ? en cas d’allergie.'),
    ],
    [
      ['allergique à', b('allergic to', 'qui déclenche une allergie')],
      ['végétarien(ne)', b('vegetarian', 'sans viande ni poisson')],
      ['végétalien(ne)', b('vegan', 'sans produit d’origine animale')],
      ['enlever', b('to remove / leave out', 'retirer un ingrédient')],
      ['remplacer par', b('to replace with', 'mettre autre chose à la place')],
    ],
  ),

  lesson(
    C,
    3,
    ['spice-levels-cooking-preferences', 'niveau-d-epices-et-cuisson'],
    b('Spice levels & cooking preferences', 'Niveau d’épices et préférences de cuisson'),
    b('Ask how spicy a dish is, request mild or extra chili, and choose meat doneness or sauce on the side.', 'Demander si un plat est pimenté, choisir une version douce ou relevée, et préciser la cuisson ou la sauce à part.'),
    [
      b('Distinguish épicé (aromatic spices) from pimenté / fort (hot chili)', 'Distinguer épicé (parfumé) et pimenté / fort (qui brûle)'),
      b('Order steak or burger doneness: bleu, saignant, à point, bien cuit', 'Choisir la cuisson : bleu, saignant, à point, bien cuit'),
      b('Customize a dish nicely with à part and pas trop…', 'Adapter son assiette poliment avec à part et pas trop…'),
    ],
    13,
    [
      card(
        b('Spices, heat & doneness', 'Épices, piment et cuisson'),
        b(
          'In French, **épicé** can mean aromatic (cinnamon, cumin, curry), while **pimenté** or **fort** means hot chili! If you prefer mild food, ask: **« C’est très pimenté ? »** and **« Vous pouvez le faire doux / peu pimenté ? »** For beef or duck, choose your doneness: **bleu** (very rare), **saignant** (rare), **à point** (medium), or **bien cuit** (well done).',
          'En français, **épicé** veut souvent dire parfumé (cannelle, cumin, curry), tandis que **pimenté** ou **fort** veut dire piquant ! Demandez **« C’est très pimenté ? »** ou **« Vous pouvez le faire doux / peu pimenté ? »** Pour la viande rouge, choisissez la cuisson : **bleu**, **saignant**, **à point** ou **bien cuit**.',
        ),
        {
          table: {
            head: [b('Term', 'Terme'), b('Meaning', 'Sens')],
            rows: [
              ['doux / peu pimenté', b('mild / not very hot', 'qui ne pique pas')],
              ['très relevé / pimenté', b('very spicy / hot', 'avec beaucoup de piment')],
              ['la sauce à part', b('sauce on the side', 'servie dans un petit pot')],
              ['saignant', b('rare (pink/red inside)', 'peu cuit à l’intérieur')],
              ['à point', b('medium', 'juste cuit au centre')],
              ['bien cuit', b('well done', 'complètement cuit')],
            ],
          },
          ex: [
            ['Je voudrais le steak à point, et la sauce au poivre à part, s’il vous plaît.', 'I would like the steak medium, and the pepper sauce on the side, please.'],
            ['Est-ce que le curry est plutôt doux ou très pimenté ?', 'Is the curry mild or very spicy?'],
          ],
        },
      ),
      trap(
        b('Chaud vs pimenté / épicé', 'Chaud ou pimenté ?'),
        b(
          'In English, *hot* means both high temperature and spicy. In French, never say *« Ce plat est trop chaud »* when you mean spicy! **Chaud** only means hot in temperature; use **pimenté**, **piquant**, or **fort** for chili heat.',
          'En anglais, *hot* désigne à la fois la température et le piment. En français, **chaud** concerne uniquement la température ! Pour le piquant, dites **pimenté**, **piquant** ou **fort**.',
        ),
      ),
      flash(
        b('Heat & preferences', 'Épices et préférences'),
        [
          ['pimenté / fort', b('spicy / hot (chili)', 'qui pique la bouche')],
          ['doux', b('mild', 'sans piment fort')],
          ['à part', b('on the side', 'séparé dans un petit bol')],
          ['à point', b('medium (meat)', 'cuisson équilibrée au cœur')],
          ['peu salé', b('lightly salted', 'avec peu de sel')],
        ],
      ),
      mc(
        P.best,
        [
          'Excusez-moi, est-ce que ce plat est très pimenté ? Je préfère quand c’est doux.',
          'Excusez-moi, est-ce que ce plat est très chaud de piment ?',
          'Excusez-moi, est-ce que ce plat est saignant de température ?',
          'Excusez-moi, je voudrais la sauce bien cuite.',
        ],
        {
          fr: 'Vous voulez savoir si un plat indien ou thaï pique beaucoup :',
          explain: b('Use pimenté (or fort) for spicy heat, and doux for mild.', 'On emploie pimenté (ou fort) pour le piquant, et doux pour un plat non piquant.'),
        },
      ),
      gap(
        P.complete,
        'Pour moi, un steak ___ et, si possible, la sauce ___ pour ne pas en mettre partout.',
        [['à point'], ['à part']],
        {
          choices: [
            ['à point', 'pimenté', 'végétarien'],
            ['à part', 'chaud', 'doux'],
          ],
          explain: b('à point = medium doneness; la sauce à part = sauce on the side.', 'à point = cuisson moyenne ; la sauce à part = servie séparément.'),
        },
      ),
      pairs(
        P.match,
        [
          ['chaud', b('hot (temperature)', 'température élevée')],
          ['pimenté', b('hot (spicy)', 'avec du piment fort')],
          ['saignant', b('rare', 'viande rouge peu cuite')],
          ['bien cuit', b('well done', 'viande cuite entièrement')],
        ],
      ),
      dlg(
        b('Customising dinner at a restaurant', 'Adapter sa commande au restaurant'),
        b('You are ordering a spicy stir-fry and checking if the spice and sauce can be adjusted.', 'Vous commandez un plat sauté et demandez d’adapter le piment et la sauce.'),
        [['Serveuse', 'f'], ['Vous', 'm']],
        [
          [0, 'Vous avez choisi ? Le bœuf sauté au basilic est notre spécialité ce soir.', b('Have you decided? The basil stir-fried beef is our special tonight.', 'Vous avez choisi ? Le bœuf sauté au basilic est notre spécialité ce soir.')],
          [1, {
            options: [
              'Ça a l’air délicieux ! Est-ce qu’il est très pimenté ?',
              'Ça a l’air délicieux ! Est-ce qu’il est très chaud de froid ?',
              'Non merci, je suis très bien cuit.',
            ],
            explain: b('Ask Est-ce qu’il est très pimenté ? to check the chili level.', 'Est-ce qu’il est très pimenté ? vérifie le niveau de piment.'),
          }],
          [0, 'Il est moyennement fort, mais le chef peut le préparer plus doux si vous préférez.', b('It is medium spicy, but the chef can make it milder if you prefer.', 'Il est moyennement fort, mais le chef peut le faire plus doux si vous voulez.')],
          [1, {
            options: [
              'Oui, peu pimenté s’il vous plaît, et le piment à part si possible !',
              'Oui, sans légumes et très chaud de glace !',
              'Parfait, je voudrais un allergène à point.',
            ],
            explain: b('Peu pimenté + à part is a polite, easy request for any kitchen.', 'Peu pimenté et à part est une demande claire et polie.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Je voudrais la viande à point avec la sauce à part.',
        {
          tr: b('I would like the meat medium with the sauce on the side.', 'Je voudrais la viande à point avec la sauce à part.'),
          extra: ['chaud'],
          explain: b('Je voudrais + la viande à point + avec la sauce à part.', 'Je voudrais + la viande à point + avec la sauce à part.'),
        },
      ),
      write(
        b('Write a dinner note to your host', 'Écrire un mot sur vos préférences alimentaires'),
        b('Your French friend invites you to dinner and asks if you have any dietary restrictions or preferences. Write a warm reply (30–60 words) mentioning one ingredient you avoid or allergy, one preference (like mild spice or no dairy), and thanking them.', 'Un ami français vous invite à dîner et demande vos préférences alimentaires. Écrivez une réponse chaleureuse (30–60 mots) en mentionnant un aliment à éviter ou une allergie, une préférence (peu pimenté, sans crème, etc.) et un remerciement.'),
        30,
        60,
        [
          b('Warm thanks for the invitation', 'Remerciement chaleureux pour l’invitation'),
          b('One restriction or allergy clearly stated', 'Une allergie ou un aliment évité clairement indiqué'),
          b('One spice or cooking preference mentioned', 'Une préférence de goût ou de cuisson mentionnée'),
        ],
        'Merci beaucoup pour ton invitation, j’ai vraiment hâte de venir dîner ! Pour répondre à ta question, je suis végétarien, donc je ne mange ni viande ni poisson, et je préfère les plats peu pimentés. Je peux apporter le dessert si tu veux ! À samedi !',
        { phrases: ['je suis', 'je ne mange', 'peu pimenté'] },
      ),
    ],
    [
      b('chaud = hot temperature; pimenté / fort = spicy hot.', 'chaud = température élevée ; pimenté / fort = qui pique.'),
      b('Meat doneness: bleu, saignant, à point, bien cuit.', 'Cuisson de la viande : bleu, saignant, à point, bien cuit.'),
      b('Use à part to ask for sauce, dressing, or chili on the side.', 'Demandez à part pour avoir la sauce ou le piment séparément.'),
    ],
    [
      ['pimenté', b('spicy hot', 'avec du piment')],
      ['doux', b('mild', 'peu ou pas pimenté')],
      ['à part', b('on the side', 'servi séparément')],
      ['saignant', b('rare', 'viande rouge peu cuite')],
      ['à point', b('medium', 'cuisson ni rouge ni sèche')],
    ],
  ),
];

export default lessons;
