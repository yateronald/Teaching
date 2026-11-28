import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Stop guessing between de, du, de la, and des. Separate possession, partitive quantities, negative pas de, and plural adjectives before nouns so every French sentence sounds natural.',
    'Ne devinez plus entre de, du, de la et des. Distinguez clairement la possession, le partitif, la négation avec pas de et les adjectifs placés avant un nom pluriel pour parler avec assurance.',
  ),
  outcomes: [
    b('Separate possession (de, du, des) from partitive quantities (some)', 'Distinguer la possession (de, du, des) des articles partitifs'),
    b('Drop du, de la, and des to bare de / d’ after negations and quantity words', 'Passer correctement à de / d’ après la négation et les expressions de quantité'),
    b('Keep the full article after être in the negative (Ce n’est pas du…)', 'Conserver l’article complet après être à la forme négative (Ce n’est pas du…)'),
    b('Use de instead of des before plural adjectives (de beaux livres)', 'Employer de au lieu de des devant un adjectif au pluriel (de beaux livres)'),
  ],
};

const C = 'gr2-de-du-des-clinic';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['de-du-des-possession-partitive', 'de-du-des-possession-et-partitif'],
    b('Possession vs partitives: de, du, de la, des', 'Possession ou partitif : de, du, de la, des'),
    b('Separate “of the” (possession) from “some” (partitive quantities) and master contractions with le and les.', 'Distinguer « de + le/la/les » (possession) des articles partitifs et maîtriser les contractions du et des.'),
    [
      b('Contrast possession with partitive quantities', 'Différencier la possession de l’article partitif'),
      b('Form mandatory contractions: de + le = du, de + les = des', 'Appliquer les contractions obligatoires : de + le = du, de + les = des'),
      b('Choose between du, de la, de l’ and des by gender and vowel', 'Choisir entre du, de la, de l’ et des selon le genre et l’initiale'),
    ],
    13,
    [
      card(
        b('Two jobs for the same forms', 'Deux emplois pour les mêmes formes'),
        b(
          'French uses **de**, **du**, **de la**, **de l’**, and **des** for two very different ideas:\n\n1. **Possession / link (“of” / “’s”)**: *le vélo **de** Lucas*, *la porte **du** garage*, *les clés **des** voisins*.\n2. **Partitive (“some” / unspecified amount)**: *Je mange **du** fromage*, *Je bois **de l’**eau*, *J’achète **des** tomates*.',
          'Le français utilise **de**, **du**, **de la**, **de l’** et **des** pour deux rôles bien distincts :\n\n1. **Possession / lien** : *le vélo **de** Lucas*, *la porte **du** garage*, *les clés **des** voisins*.\n2. **Partitif (quantité non comptée)** : *Je mange **du** fromage*, *Je bois **de l’**eau*, *J’achète **des** tomates*.',
        ),
        {
          table: {
            head: [b('Noun type', 'Type de nom'), b('Possession (“of the”)', 'Possession (« du / de la »)'), b('Partitive (“some”)', 'Partitif (quantité)')],
            rows: [
              [b('Proper name', 'Nom propre'), 'le sac **de** Léa', '—'],
              [b('Masc. singular', 'Masc. singulier'), 'le toit **du** musée', 'Je prends **du** pain.'],
              [b('Fem. singular', 'Fém. singulier'), 'la clé **de la** maison', 'Elle boit **de la** soupe.'],
              [b('Vowel / silent h', 'Voyelle / h muet'), 'le mur **de l’**école', 'Tu veux **de l’**huile ?'],
              [b('Plural', 'Pluriel'), 'le jeu **des** enfants', 'Il achète **des** fruits.'],
            ],
          },
          ex: [
            ['C’est le manteau de mon collègue.', 'That is my colleague’s coat.'],
            ['Nous préparons du riz avec des légumes.', 'We are making some rice with vegetables.'],
            ['Le bureau du directeur est au premier étage.', 'The director’s office is on the first floor.'],
          ],
        },
      ),
      trap(
        b('Never say *de le or *de les!', 'Ne dites jamais *de le ni *de les !'),
        b(
          'Whether you mean possession or “some”, **de + le** ALWAYS fuses into **du**, and **de + les** ALWAYS fuses into **des**. Only **de la** and **de l’** stay in two words. Before a person’s first name, use bare **de** (or **d’** before a vowel): *la voiture **d’**Élodie*.',
          'Qu’il s’agisse de possession ou de partitif, **de + le** devient TOUJOURS **du**, et **de + les** devient TOUJOURS **des**. Seuls **de la** et **de l’** restent en deux mots. Devant un prénom, utilisez **de** (ou **d’** devant voyelle) : *la voiture **d’**Élodie*.',
        ),
      ),
      flash(
        b('Possession & partitives', 'Possession et partitif'),
        [
          ['du pain', b('some bread (masc. partitive)', 'quantité indéterminée (masculin)')],
          ['de la confiture', b('some jam (fem. partitive)', 'quantité indéterminée (féminin)')],
          ['de l’eau', b('some water (vowel partitive)', 'quantité indéterminée (voyelle)')],
          ['des fraises', b('some strawberries (plural)', 'quantité plurielle')],
          ['le cahier du professeur', b('the teacher’s notebook (de + le)', 'possession avec contraction (de + le)')],
        ],
      ),
      mc(
        P.word,
        ['de', 'du', 'des', 'de la'],
        {
          fr: 'C’est le parapluie ___ Camille ?',
          explain: b('Before a person’s name, possession always uses bare de: de Camille.', 'Devant un prénom, on utilise toujours de seul : de Camille.'),
        },
      ),
      mc(
        P.word,
        ['de la', 'du', 'des', 'de l’'],
        {
          fr: 'Tu veux ___ salade verte avec ton plat ?',
          explain: b('Salade is feminine singular starting with a consonant, so the partitive is de la.', 'Salade est féminin singulier avec consonne : on utilise de la.'),
        },
      ),
      sort(
        b('Sort into Possession (“of”) or Partitive (“some”).', 'Classez chaque groupe : possession ou partitif.'),
        [b('Possession / link', 'Possession / lien'), b('Partitive (“some”)', 'Partitif (quantité)')],
        [
          ['le vélo de Lucas', 0],
          ['du riz basmati', 1],
          ['de l’eau fraîche', 1],
          ['la voiture des voisins', 0],
          ['des pommes rouges', 1],
          ['la porte du jardin', 0],
        ],
      ),
      gap(
        P.complete,
        'Pour le petit-déjeuner, je mange ___ pain avec ___ confiture et je bois ___ jus d’orange.',
        [['du'], ['de la'], ['du']],
        {
          choices: [
            ['du', 'de', 'des'],
            ['de la', 'du', 'de l’'],
            ['du', 'de la', 'des'],
          ],
          explain: b('Pain and jus are masculine (du); confiture is feminine (de la).', 'Pain et jus sont masculins (du) ; confiture est féminin (de la).'),
        },
      ),
      ord(
        P.order,
        'La porte du garage est ouverte.',
        {
          tr: 'The garage door is open.',
          extra: ['de', 'des'],
          explain: b('de + le garage contracts to du garage.', 'de + le garage se contracte en du garage.'),
        },
      ),
      pairs(
        P.match,
        [
          ['du fromage', b('some cheese', 'une portion de fromage')],
          ['de l’huile', b('some oil', 'une quantité d’huile')],
          ['des carottes', b('some carrots', 'plusieurs carottes')],
          ['le bureau du directeur', b('the director’s office', 'le bureau appartenant au directeur')],
          ['les clés d’Alice', b('Alice’s keys', 'les clés appartenant à Alice')],
        ],
      ),
    ],
    [
      b('de + le always becomes du, and de + les always becomes des.', 'de + le devient toujours du, et de + les devient toujours des.'),
      b('Use du / de la / de l’ / des for unspecified amounts (“some”).', 'Utilisez du / de la / de l’ / des pour une quantité non précisée.'),
      b('Use bare de (or d’) before proper names: le livre de Paul, le sac d’Emma.', 'Utilisez de (ou d’) seul devant un prénom : le livre de Paul, le sac d’Emma.'),
    ],
    [
      ['du', b('of the / some (masc.)', 'contraction de + le ou partitif masculin')],
      ['de la', b('of the / some (fem.)', 'possession ou partitif féminin')],
      ['de l’', b('of the / some (before vowel)', 'possession ou partitif devant voyelle')],
      ['des', b('of the / some (plural)', 'contraction de + les ou partitif pluriel')],
    ],
  ),

  lesson(
    C,
    2,
    ['de-negation-and-quantities', 'de-negation-et-quantites'],
    b('Negation (pas de) & quantity words', 'Négation (pas de) et quantités'),
    b('Learn when du, de la, and des collapse to bare de / d’—and the one verb that breaks that rule.', 'Savoir quand du, de la et des deviennent de / d’, et reconnaître le verbe qui fait exception.'),
    [
      b('Replace partitive and indefinite articles with de / d’ in negative sentences', 'Remplacer les articles partitifs et indéfinis par de / d’ à la négation'),
      b('Use bare de / d’ after quantity expressions (beaucoup de, un verre de)', 'Employer de / d’ seul après les expressions de quantité'),
      b('Keep du, de la, and des after être in the negative (Ce n’est pas du…)', 'Conserver du, de la et des après être à la forme négative'),
    ],
    13,
    [
      card(
        b('When everything becomes de / d’', 'Quand tout devient de / d’'),
        b(
          'Two situations turn **un, une, du, de la, de l’, des** into bare **de** (or **d’** before a vowel or silent h):\n\n1. **Negation**: *ne … pas de*, *ne … plus de*, *ne … jamais de* (*Je n’ai pas **de** temps*, *Il n’y a plus **d’**eau*).\n2. **Quantity words**: *beaucoup **de***, *un peu **de***, *assez **de***, *trop **de***, *un kilo **de***, *une tasse **de*** (*beaucoup **de** bruit*, *un verre **d’**eau*).',
          'Deux cas transforment **un, une, du, de la, de l’, des** en **de** (ou **d’** devant voyelle ou h muet) :\n\n1. **La négation** : *ne … pas de*, *ne … plus de*, *ne … jamais de* (*Je n’ai pas **de** temps*, *Il n’y a plus **d’**eau*).\n2. **Les quantités** : *beaucoup **de***, *un peu **de***, *assez **de***, *trop **de***, *un kilo **de***, *une tasse **de*** (*beaucoup **de** bruit*, *un verre **d’**eau*).',
        ),
        {
          table: {
            head: [b('Affirmative', 'Affirmatif'), b('Negative (pas de)', 'Négatif (pas de)'), b('Quantity (+ de)', 'Quantité (+ de)')],
            rows: [
              ['J’ai **du** temps.', 'Je n’ai **pas de** temps.', 'J’ai **beaucoup de** temps.'],
              ['Elle boit **de l’**eau.', 'Elle ne boit **pas d’**eau.', 'Elle boit **un verre d’**eau.'],
              ['Il achète **des** pommes.', 'Il n’achète **pas de** pommes.', 'Il achète **un kilo de** pommes.'],
            ],
          },
          ex: [
            ['Nous n’avons plus de sucre pour le gâteau.', 'We do not have any sugar left for the cake.'],
            ['Tu mets trop de sel dans la soupe.', 'You put too much salt in the soup.'],
            ['Il y a beaucoup d’étudiants dans la salle.', 'There are many students in the room.'],
          ],
        },
      ),
      tip(
        b('Watch out for être: Ce n’est pas du…!', 'Attention au verbe être : Ce n’est pas du… !'),
        b(
          'When you identify what something **is not** with **être**, do **NOT** drop the article! Keep **un, une, du, de la, de l’, des**: *Ce n’est pas **du** beurre, c’est **de la** margarine.* / *Ce ne sont pas **des** citrons, ce sont **des** oranges.*',
          'Avec **être**, quand on identifie ce que quelque chose **n’est pas**, on **garde** l’article complet (**un, une, du, de la, de l’, des**) : *Ce n’est pas **du** beurre, c’est **de la** margarine.* / *Ce ne sont pas **des** citrons, ce sont **des** oranges.*',
        ),
      ),
      flash(
        b('Negation & quantities', 'Négation et quantités'),
        [
          ['pas de sucre', b('no sugar (negation)', 'négation : pas de')],
          ['plus d’eau', b('no more water (before vowel)', 'plus de + voyelle')],
          ['beaucoup de patience', b('a lot of patience', 'expression de quantité')],
          ['un verre de lait', b('a glass of milk', 'contenant + de')],
          ['Ce n’est pas du sel.', b('It isn’t salt (être keeps du).', 'Exception : être garde du.')],
        ],
      ),
      mc(
        P.word,
        ['pas de', 'pas du', 'pas de la', 'pas des'],
        {
          fr: 'Il n’y a ___ lait dans le réfrigérateur.',
          explain: b('After il n’y a pas, du drops to bare de: pas de lait.', 'Après il n’y a pas, l’article partitif devient de : pas de lait.'),
        },
      ),
      mc(
        P.word,
        ['du', 'de', 'd’', 'de la'],
        {
          fr: 'Goûte cette boisson : ce n’est pas ___ jus d’orange, c’est du sirop !',
          explain: b('With être (ce n’est pas), keep the full partitive article du.', 'Avec être (ce n’est pas), on conserve l’article complet du.'),
        },
      ),
      gap(
        P.complete,
        'Je voudrais un kilo ___ pommes et une bouteille ___ eau, s’il vous plaît.',
        [['de'], ['d’']],
        {
          choices: [
            ['de', 'des', 'du'],
            ['d’', 'de l’', 'de la'],
          ],
          explain: b('Quantity nouns (un kilo, une bouteille) take bare de / d’.', 'Les noms de quantité (un kilo, une bouteille) sont suivis de de / d’.'),
        },
      ),
      sort(
        b('Sort by rule: bare de / d’ or full article?', 'Classez : de / d’ seul ou article complet ?'),
        [b('Bare de / d’', 'de / d’ seul'), b('Keep du / de la / des', 'Garder du / de la / des')],
        [
          ['Il n’achète pas de pain.', 0],
          ['Il achète du pain.', 1],
          ['Elle boit beaucoup d’eau.', 0],
          ['Ce n’est pas du beurre.', 1],
          ['Nous avons assez de chaises.', 0],
          ['Ils mangent des frites.', 1],
        ],
      ),
      ord(
        P.order,
        'Je ne bois jamais de café le soir.',
        {
          tr: 'I never drink coffee in the evening.',
          extra: ['du', 'des'],
          explain: b('ne … jamais is negative, so du café becomes de café.', 'Avec la négation ne … jamais, du café devient de café.'),
        },
      ),
      pairs(
        P.match,
        [
          ['pas de problème', b('no problem', 'aucun problème')],
          ['trop de bruit', b('too much noise', 'excès de bruit')],
          ['un morceau de fromage', b('a piece of cheese', 'une part de fromage')],
          ['plus d’argent', b('no money left', 'manque d’argent désormais')],
          ['ce n’est pas de la glace', b('it is not ice cream', 'identification négative avec être')],
        ],
      ),
    ],
    [
      b('In negative sentences (except with être), un/une/du/de la/des become de / d’.', 'À la négation (sauf après être), un/une/du/de la/des deviennent de / d’.'),
      b('Quantity words (beaucoup, peu, trop, assez, un verre, un kilo) take bare de / d’.', 'Les mots de quantité (beaucoup, peu, trop, assez, un verre, un kilo) prennent de / d’.'),
      b('After être in the negative (Ce n’est pas…), keep the full article.', 'Après être à la négation (Ce n’est pas…), gardez l’article complet.'),
    ],
    [
      ['beaucoup de', b('a lot of / many', 'grande quantité de')],
      ['un peu de', b('a little / a bit of', 'petite quantité de')],
      ['assez de', b('enough', 'quantité suffisante de')],
      ['trop de', b('too much / too many', 'quantité excessive de')],
    ],
  ),

  lesson(
    C,
    3,
    ['de-plural-adjectives-clinic', 'de-adjectifs-au-pluriel'],
    b('Plural adjectives: des vs de beaux…', 'Adjectifs au pluriel : des ou de beaux…'),
    b('Know when plural des turns into de before an adjective, and use every de / du / des rule in daily life.', 'Savoir quand des devient de devant un adjectif au pluriel et combiner toutes les règles au quotidien.'),
    [
      b('Switch des to de / d’ when an adjective stands before a plural noun', 'Remplacer des par de / d’ quand un adjectif précède un nom pluriel'),
      b('Keep des when the adjective comes after the noun', 'Garder des quand l’adjectif est placé après le nom'),
      b('Apply all de / du / de la / des rules smoothly at a market', 'Appliquer toutes les règles de de / du / de la / des au marché'),
    ],
    13,
    [
      card(
        b('Adjective before vs after a plural noun', 'Adjectif avant ou après le nom pluriel'),
        b(
          'Normally, a plural indefinite noun takes **des**: *des livres*, *des maisons*. However, when an adjective comes **before** the noun (like *beau, bon, grand, petit, joli, nouveau, vieux, autre*), **des** usually becomes **de** (or **d’** before a vowel).\n\nIf the adjective sits **after** the noun, keep **des**!',
          'D’habitude, un nom pluriel indéfini prend **des** : *des livres*, *des maisons*. Mais lorsqu’un adjectif est placé **avant** le nom (*beau, bon, grand, petit, joli, nouveau, vieux, autre*), **des** devient normalement **de** (ou **d’** devant une voyelle).\n\nSi l’adjectif est placé **après** le nom, on garde **des** !',
        ),
        {
          table: {
            head: [b('Position', 'Place de l’adjectif'), b('Rule', 'Règle'), b('Example', 'Exemple')],
            rows: [
              [b('No adjective', 'Sans adjectif'), 'des + nom', 'J’ai acheté **des** pommes.'],
              [b('Adjective BEFORE', 'Adjectif AVANT'), 'de / d’ + adj. + nom', 'J’ai acheté **de** belles pommes.'],
              [b('Adjective AFTER', 'Adjectif APRÈS'), 'des + nom + adj.', 'J’ai acheté **des** pommes sucrées.'],
            ],
          },
          ex: [
            ['Nous avons vu de grands châteaux en France.', 'We saw great castles in France.'],
            ['Elle a écrit d’autres articles cette semaine.', 'She wrote other articles this week.'],
            ['Il lit des romans passionnants.', 'He reads exciting novels.'],
          ],
        },
      ),
      culture(
        b('Everyday speech vs careful French', 'Français familier vs français soigné'),
        b(
          'In rapid casual conversation, some native speakers say *des bons films*, and fixed compound nouns like **des petits pois** (green peas) or **des jeunes gens** (young people) ALWAYS keep **des**. Still, writing and saying **de bons films** and **de belles vacances** is the clear mark of solid French.',
          'À l’oral familier, on entend parfois *des bons films*, et certains noms composés figés comme **des petits pois** ou **des jeunes gens** gardent toujours **des**. Cependant, écrire et dire **de bons films** et **de belles vacances** reste la norme soignée.',
        ),
      ),
      mc(
        P.word,
        ['de magnifiques', 'des magnifiques', 'du magnifiques', 'de la magnifiques'],
        {
          fr: 'Nous avons visité ___ musées à Paris.',
          explain: b('Magnifiques precedes the plural noun musées, so des becomes de: de magnifiques musées.', 'Magnifiques est placé avant le nom pluriel musées : des devient de.'),
        },
      ),
      mc(
        P.word,
        ['des', 'de', 'du', 'd’'],
        {
          fr: 'Elle écoute souvent ___ chansons françaises.',
          explain: b('The adjective françaises comes AFTER chansons, so keep des.', 'L’adjectif françaises est placé APRÈS chansons : on garde des.'),
        },
      ),
      gap(
        P.complete,
        'Dans cette rue, il y a ___ jolies maisons et ___ restaurants modernes.',
        [['de'], ['des']],
        {
          choices: [
            ['de', 'des', 'du'],
            ['des', 'de', 'les'],
          ],
          explain: b('Jolies precedes maisons (de), whereas modernes follows restaurants (des).', 'Jolies précède maisons (de) ; modernes suit restaurants (des).'),
        },
      ),
      ord(
        P.order,
        'Nous avons acheté de beaux fruits au marché.',
        {
          tr: 'We bought lovely fruit at the market.',
          extra: ['des', 'du'],
          explain: b('Beaux stands before fruits, so des changes to de.', 'Beaux est avant fruits, donc des devient de.'),
        },
      ),
      dlg(
        b('At the Saturday market', 'Au marché du samedi'),
        b('Inès and Marc shop for tonight’s dinner.', 'Inès et Marc font les courses pour le dîner de ce soir.'),
        [['Inès', 'f'], ['Marc', 'm']],
        [
          [0, 'Regarde ce stand ! Ils ont de belles tomates et du fromage de chèvre.', 'Look at that stall! They have lovely tomatoes and goat cheese.'],
          [1, {
            options: [
              'Super ! Prenons un kilo de tomates et un peu de pain frais.',
              'Super ! Prenons un kilo des tomates et un peu du pain frais.',
              'Super ! Prenons un kilo de la tomates et beaucoup du pain.',
            ],
            explain: b('Quantity expressions (un kilo, un peu) always take bare de.', 'Les expressions de quantité (un kilo, un peu) prennent toujours de seul.'),
          }],
          [0, 'On achète aussi de la salade ? Ou tu n’as pas envie de salade ce soir ?', 'Shall we buy some salad too? Or do you not feel like salad tonight?'],
          [1, {
            options: [
              'Si, bonne idée ! Mais attention, je n’ai pas de sac sur moi.',
              'Si, bonne idée ! Mais attention, je n’ai pas du sac sur moi.',
              'Si, bonne idée ! Mais attention, je n’ai pas des sacs sur moi.',
            ],
            explain: b('In a negative sentence (pas), the indefinite article becomes de: pas de sac.', 'À la négation (pas), l’article indéfini devient de : pas de sac.'),
          }],
          [0, 'Pas de souci, j’ai deux grands sacs en toile !', 'No problem, I have two big canvas bags!'],
        ],
      ),
      write(
        b('Write your market & dinner note', 'Écrivez votre note de marché et de dîner'),
        b('Write 3 sentences (20–45 words): name 2 foods with partitives (du, de la, des), 1 thing you do not need (pas de), and 1 plural item with an adjective before the noun (de beaux/bonnes…).', 'Écrivez 3 phrases (20 à 45 mots) : citez 2 aliments avec partitif (du, de la, des), 1 chose inutile (pas de) et 1 élément pluriel avec adjectif avant le nom (de beaux/bonnes…).'),
        20,
        45,
        [
          b('Use du, de la, or des for ingredients', 'Employer du, de la ou des pour les ingrédients'),
          b('Use pas de (or plus de) in a negative sentence', 'Employer pas de (ou plus de) dans une phrase négative'),
          b('Use de + adjective + plural noun', 'Utiliser de + adjectif + nom pluriel'),
        ],
        'Aujourd’hui, j’achète du fromage, de la salade et de belles tomates au marché. Je n’ai pas besoin de pain. Ce soir, nous allons préparer de bons sandwichs !',
        { phrases: ['du fromage', 'de la salade', 'pas de', 'de belles'] },
      ),
    ],
    [
      b('Before a plural adjective + noun, des changes to de / d’: de beaux films, d’autres livres.', 'Devant adjectif + nom pluriel, des devient de / d’ : de beaux films, d’autres livres.'),
      b('When the adjective follows the noun, keep des: des livres anciens.', 'Quand l’adjectif suit le nom, gardez des : des livres anciens.'),
      b('Combine possession (de), partitives (du/de la/des), and negatives (pas de) naturally.', 'Combinez naturellement possession (de), partitifs (du/de la/des) et négation (pas de).'),
    ],
    [
      ['de belles fleurs', b('lovely flowers (adj. before noun)', 'adjectif placé avant le nom')],
      ['d’autres idées', b('other ideas (before vowel)', 'd’ devant voyelle au pluriel')],
      ['des petits pois', b('green peas (fixed compound)', 'nom composé figé avec des')],
    ],
  ),
];

export default lessons;
