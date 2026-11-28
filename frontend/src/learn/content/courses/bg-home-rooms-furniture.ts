import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Make every French apartment or house feel familiar. Learn the names of all rooms, everyday furniture and kitchen appliances, and locate objects clearly using il y a and prepositions of place.',
    'Décrivez chaque logement en français sans hésiter. Apprenez les pièces de la maison, les meubles et l’électroménager du quotidien, et situez chaque objet avec il y a et les prépositions de lieu.',
  ),
  outcomes: [
    b('Name every room of a flat or house from l’entrée to le balcon', 'Nommer toutes les pièces d’un logement, de l’entrée au balcon'),
    b('Identify key furniture and appliances with accurate genders (un canapé vs une table)', 'Nommer meubles et appareils avec le bon genre (un canapé, une table)'),
    b('Locate items cleanly with sur, sous, dans, devant, derrière, and à côté de', 'Situer un objet avec sur, sous, dans, devant, derrière et à côté de'),
    b('Describe a room naturally in short spoken and written sentences', 'Décrire une pièce naturellement à l’oral comme à l’écrit'),
  ],
};

const C = 'bg-home-rooms-furniture';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['rooms-of-the-home', 'les-pieces-de-la-maison'],
    b('Every room of the house', 'Les pièces de la maison'),
    b('Tour a French apartment or house and name each room accurately with il y a.', 'Visiter un appartement ou une maison et nommer chaque pièce avec il y a.'),
    [
      b('Name living, sleeping, and utility rooms with the right article', 'Nommer pièces de vie, chambres et pièces d’eau avec le bon article'),
      b('Use il y a to say what rooms an apartment or house has', 'Utiliser il y a pour présenter les pièces d’un logement'),
      b('Understand French housing notes like T2, salle de bains vs toilettes', 'Comprendre les particularités françaises : T2, salle de bains et toilettes'),
    ],
    13,
    [
      card(
        b('Inside a French home', 'Visite des pièces'),
        b(
          'From the front door, you step into **l’entrée** (hallway), then **le salon** (living room), **la cuisine** (kitchen), and sometimes **la salle à manger** (dining room). For rest and washing, there is **la chambre** (bedroom), **la salle de bains** (bathroom), and **les toilettes** (WC). Use **il y a** (there is / there are) to list them!',
          'Dès la porte, on passe par **l’entrée**, puis **le salon**, **la cuisine** et parfois **la salle à manger**. Pour dormir et se laver, il y a **la chambre**, **la salle de bains** et **les toilettes**. Utilisez **il y a** pour décrire votre logement !',
        ),
        {
          table: {
            head: [b('Room', 'Pièce'), b('Meaning', 'Sens')],
            rows: [
              ['l’entrée (f.) / le couloir', b('entryway / hallway', 'espace d’arrivée / passage')],
              ['le salon / le séjour', b('living room', 'pièce avec canapé et télé')],
              ['la cuisine', b('kitchen', 'pièce où l’on prépare les repas')],
              ['la chambre', b('bedroom', 'pièce avec le lit')],
              ['la salle de bains / les toilettes', b('bathroom / toilet (WC)', 'douche-lavabo / WC')],
            ],
          },
          ex: [
            ['Dans mon appartement, il y a un salon lumineux et deux chambres.', 'In my apartment, there is a bright living room and two bedrooms.'],
            ['La cuisine donne sur un petit balcon.', 'The kitchen opens onto a small balcony.'],
          ],
        },
      ),
      culture(
        b('Salle de bains vs. toilettes', 'Salle de bains et toilettes séparées'),
        b(
          'In France, **la salle de bains** (with a bathtub or shower and sink) and **les toilettes** (always plural!) are often two separate rooms. Also, real estate ads count only living rooms and bedrooms: **un T2** means 1 living room + 1 bedroom!',
          'En France, **la salle de bains** (baignoire ou douche) et **les toilettes** (toujours au pluriel !) sont souvent séparées. Et dans les annonces, **un T2** signifie 1 salon + 1 chambre !',
        ),
      ),
      flash(
        b('Rooms of the home', 'Les pièces du logement'),
        [
          ['le salon', b('the living room', 'pièce de détente et canapé')],
          ['la cuisine', b('the kitchen', 'pièce pour cuisiner')],
          ['la chambre', b('the bedroom', 'pièce pour dormir')],
          ['la salle de bains', b('the bathroom', 'pièce avec douche ou baignoire')],
          ['le balcon', b('the balcony', 'petit espace extérieur en étage')],
        ],
      ),
      sort(
        b('Sort into Living & cooking or Rest & washing.', 'Classez : Vie et repas ou Repos et toilette.'),
        [b('Living & cooking', 'Vie et repas'), b('Rest & washing', 'Repos et toilette')],
        [
          ['le salon', 0],
          ['la chambre', 1],
          ['la cuisine', 0],
          ['la salle de bains', 1],
          ['la salle à manger', 0],
          ['les toilettes', 1],
        ],
      ),
      mc(
        P.best,
        [
          'dans la cuisine',
          'dans les toilettes',
          'sur le balcon',
          'dans l’entrée',
        ],
        {
          fr: 'Où prépare-t-on le dîner le soir ?',
          explain: b('Dinner is prepared in the kitchen: dans la cuisine.', 'On prépare le dîner dans la cuisine.'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’entrée', b('entryway / hall', 'espace près de la porte')],
          ['le couloir', b('corridor / hallway', 'passage entre les pièces')],
          ['la salle à manger', b('dining room', 'pièce avec la grande table')],
          ['les toilettes', b('toilet / WC', 'toujours au pluriel')],
          ['le grenier / la cave', b('attic / basement cellar', 'rangement en haut / sous-sol')],
        ],
      ),
      gap(
        P.complete,
        'Chez moi, il ___ a un grand ___, une petite cuisine et ___ chambres.',
        [['y'], ['salon'], ['deux']],
        {
          choices: [
            ['y', 'en', 'est'],
            ['salon', 'douche', 'toilettes'],
            ['deux', 'un', 'une'],
          ],
          tr: 'At my place, there is a big living room, a small kitchen, and two bedrooms.',
          explain: b('il y a = there is/are; un grand salon (masc.); deux chambres (plural).', 'il y a = existence ; un grand salon (masc.) ; deux chambres (pluriel).'),
        },
      ),
      ord(
        P.order,
        'Il y a deux chambres et un petit balcon.',
        {
          tr: 'There are two bedrooms and a small balcony.',
          extra: ['sont'],
          explain: b('Always use Il y a (singular verb a) even before plural nouns like deux chambres.', 'On dit toujours Il y a (avec a au singulier), même devant un pluriel.'),
        },
      ),
    ],
    [
      b('Use il y a + room to describe what a home contains (never ils ont or il y ont).', 'Employez toujours il y a + pièce (jamais il y ont).'),
      b('Note genders: le salon, le couloir, le balcon vs la cuisine, la chambre, la salle de bains, les toilettes (pl.).', 'Retenez les genres : le salon, le balcon, mais la cuisine, la chambre, les toilettes (pl.).'),
      b('“La salle de bains” and “les toilettes” are often separate rooms in French homes.', 'Salle de bains et toilettes sont souvent séparées en France.'),
    ],
    [
      ['le salon', b('living room', 'pièce de vie avec canapé')],
      ['la cuisine', b('kitchen', 'pièce pour cuisiner')],
      ['la chambre', b('bedroom', 'pièce avec le lit')],
      ['la salle de bains', b('bathroom', 'pièce d’eau avec douche/baignoire')],
      ['les toilettes', b('the toilet / WC', 'les WC (toujours pluriel)')],
    ],
  ),

  lesson(
    C,
    2,
    ['furniture-and-appliances', 'meubles-et-electromenager'],
    b('Furniture & everyday appliances', 'Meubles et électroménager'),
    b('Name sofas, tables, desks, fridges, and washing machines with the right masculine or feminine article.', 'Nommer canapé, table, bureau, réfrigérateur et lave-linge avec le bon genre.'),
    [
      b('Identify key furniture in the living room and bedroom', 'Nommer les meubles du salon et de la chambre'),
      b('Name essential kitchen and laundry appliances', 'Nommer les appareils d’électroménager courants'),
      b('Avoid gender traps between similar household words (le canapé vs la chaise)', 'Éviter les pièges de genre (un canapé, une chaise, un bureau)'),
    ],
    13,
    [
      card(
        b('Furnishing each room', 'Les meubles et appareils du quotidien'),
        b(
          'In the living room, sit on **le canapé** (sofa) or **le fauteuil** (armchair) near **la table basse** and **l’étagère** (shelf). In the bedroom, find **le lit**, **l’armoire** (wardrobe), and **le bureau** (desk). In the kitchen, rely on **le réfrigérateur** (or **le frigo**), **le four** (oven), **le micro-ondes**, and **le lave-linge** (washing machine).',
          'Dans le salon, on trouve **le canapé**, **le fauteuil**, **la table basse** et **l’étagère**. Dans la chambre : **le lit**, **l’armoire** et **le bureau**. Dans la cuisine : **le réfrigérateur** (**le frigo**), **le four**, **le micro-ondes** et **le lave-linge**.',
        ),
        {
          ex: [
            ['Le canapé est confortable et le frigo est très silencieux.', 'The sofa is comfortable and the fridge is very quiet.'],
            ['Mon ordinateur est posé sur le bureau.', 'My computer is sitting on the desk.'],
          ],
        },
      ),
      trap(
        b('Watch the gender of meubles!', 'Attention au genre des meubles !'),
        b(
          'Be careful: **un canapé** (sofa), **un fauteuil** (armchair), **un lit** (bed), **un tapis** (rug), and **un bureau** (desk) are **masculine**. Meanwhile, **une table**, **une chaise** (chair), **une armoire** (wardrobe), and **une étagère** (shelf) are **feminine**.',
          'Méfiez-vous du genre : **un canapé**, **un fauteuil**, **un lit**, **un tapis** et **un bureau** sont **masculins**. En revanche, **une table**, **une chaise**, **une armoire** et **une étagère** sont **féminins**.',
        ),
      ),
      flash(
        b('Furniture & appliances', 'Meubles et appareils'),
        [
          ['le canapé', b('the sofa / couch', 'grand siège du salon')],
          ['la chaise / le fauteuil', b('chair / armchair', 'siège simple / siège confortable')],
          ['l’armoire', b('the wardrobe / closet', 'grand meuble à vêtements')],
          ['le réfrigérateur (le frigo)', b('the refrigerator', 'appareil qui garde au frais')],
          ['le lave-linge', b('the washing machine', 'machine à laver le linge')],
        ],
      ),
      sort(
        b('Sort by grammatical gender: Masculine (un) or Feminine (une)?', 'Classez selon le genre : Masculin (un) ou Féminin (une) ?'),
        [b('Masculine (un)', 'Masculin (un)'), b('Feminine (une)', 'Féminin (une)')],
        [
          ['canapé', 0],
          ['chaise', 1],
          ['bureau', 0],
          ['table', 1],
          ['four', 0],
          ['armoire', 1],
        ],
      ),
      mc(
        P.best,
        [
          'le lave-linge',
          'le canapé',
          'l’étagère',
          'la table basse',
        ],
        {
          fr: 'Vous voulez laver vos tee-shirts et vos jeans. Quel appareil utilisez-vous ?',
          explain: b('lave-linge literally means “clothes-washer” (washing machine).', 'Le lave-linge (la machine à laver) sert à laver les vêtements.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le lit', b('the bed', 'meuble pour dormir')],
          ['le bureau', b('the desk', 'table pour travailler')],
          ['le four', b('the oven', 'appareil pour cuire au chaud')],
          ['le micro-ondes', b('the microwave', 'appareil pour réchauffer vite')],
          ['l’étagère', b('the shelf / bookcase', 'planche pour poser les livres')],
        ],
      ),
      gap(
        P.complete,
        'Le lait est dans le ___, mes vêtements sont dans ___ armoire et le ___ est devant la fenêtre.',
        [['frigo'], ['l’'], ['bureau']],
        {
          choices: [
            ['frigo', 'four', 'lit'],
            ['l’', 'le', 'un'],
            ['bureau', 'chaise', 'table'],
          ],
          tr: 'The milk is in the fridge, my clothes are in the wardrobe, and the desk is in front of the window.',
          explain: b('Milk goes in le frigo; armoire starts with a vowel so use l’; le bureau matches masculine le.', 'Le lait va au frigo ; armoire prend l’ ; le bureau est masculin.'),
        },
      ),
      ord(
        P.order,
        'Le réfrigérateur et le four sont dans la cuisine.',
        {
          tr: 'The refrigerator and the oven are in the kitchen.',
          extra: ['canapé'],
          explain: b('Two appliances (Le réfrigérateur et le four) take plural sont.', 'Deux sujets au singulier (Le réfrigérateur et le four) donnent sont.'),
        },
      ),
    ],
    [
      b('Masculine furniture: un canapé, un fauteuil, un lit, un bureau, un tapis.', 'Meubles masculins : un canapé, un fauteuil, un lit, un bureau, un tapis.'),
      b('Feminine furniture: une table, une chaise, une armoire, une étagère, une lampe.', 'Meubles féminins : une table, une chaise, une armoire, une étagère, une lampe.'),
      b('Appliances: le frigo (réfrigérateur), le four, le micro-ondes, le lave-linge, le lave-vaisselle.', 'Appareils : le frigo, le four, le micro-ondes, le lave-linge, le lave-vaisselle.'),
    ],
    [
      ['le canapé', b('sofa / couch', 'grand siège du salon')],
      ['le bureau', b('desk', 'table de travail')],
      ['l’armoire', b('wardrobe', 'grand meuble pour vêtements')],
      ['le frigo', b('fridge', 'réfrigérateur')],
      ['le lave-linge', b('washing machine', 'machine à laver')],
    ],
  ),

  lesson(
    C,
    3,
    ['where-things-sit-at-home', 'situer-les-objets-chez-soi'],
    b('Where things sit at home', 'Situer les objets chez soi'),
    b('Use prepositions of place to find lost keys, glasses, lamps, and everyday objects around the house.', 'Utiliser les prépositions de lieu pour situer clés, lunettes, lampes et objets de la maison.'),
    [
      b('Use sur, sous, dans, devant, derrière, entre, and à côté de accurately', 'Employer sur, sous, dans, devant, derrière, entre et à côté de'),
      b('Contract à côté de + le → à côté du and de + les → des', 'Contracter correctement à côté de + le → à côté du et de + les → des'),
      b('Write a short description of your living room or bedroom', 'Écrire une courte description de son salon ou de sa chambre'),
    ],
    13,
    [
      card(
        b('Finding everyday objects', 'Où sont mes affaires ?'),
        b(
          'To explain where an object sits, use simple prepositions: **sur** (on), **sous** (under), **dans** (in), **devant** (in front of), **derrière** (behind), **entre** (between two things), and **à côté de** (next to). Watch the contraction with **de**: **à côté du canapé** (next to the sofa), **à côté des fenêtres** (next to the windows).',
          'Pour dire où se trouve un objet, utilisez : **sur**, **sous**, **dans**, **devant**, **derrière**, **entre** (entre deux éléments) et **à côté de**. Attention à la contraction : **à côté du canapé** (de + le) et **à côté des fenêtres** (de + les).',
        ),
        {
          ex: [
            ['Tes clés sont sur la table, juste à côté du téléphone.', 'Your keys are on the table, right next to the phone.'],
            ['Le tapis est sous la table basse, devant le canapé.', 'The rug is under the coffee table, in front of the sofa.'],
          ],
        },
      ),
      tip(
        b('Entre takes two things, à côté de contracts!', 'Entre avec deux objets, contraction avec à côté de !'),
        b(
          '**Entre** never uses *de*: **La lampe est entre le canapé et la fenêtre**. By contrast, **à côté de**, **en face de**, and **au-dessus de** contract **de + le → du** and **de + les → des**.',
          '**Entre** s’emploie sans *de* : **La lampe est entre le canapé et la fenêtre**. En revanche, **à côté de**, **en face de** et **au-dessus de** contractent **de + le → du** et **de + les → des**.',
        ),
      ),
      mc(
        P.best,
        [
          'à côté du',
          'à côté de le',
          'à côté au',
          'entre le',
        ],
        {
          fr: 'La petite lampe est posée ___ fauteuil.',
          explain: b('de + le always contracts to du: à côté du fauteuil.', 'de + le se contracte toujours en du : à côté du fauteuil.'),
        },
      ),
      pairs(
        P.match,
        [
          ['sur la table', b('on the table', 'posé dessus')],
          ['sous le lit', b('under the bed', 'en dessous')],
          ['dans le tiroir', b('in the drawer', 'à l’intérieur')],
          ['devant la fenêtre', b('in front of the window', 'juste face à la vitre')],
          ['derrière la porte', b('behind the door', 'caché à l’arrière')],
        ],
      ),
      dlg(
        b('Where are my keys?', 'Où sont mes clés ?'),
        b('Paul is about to leave and cannot find his keys or his glasses.', 'Paul doit sortir mais ne retrouve ni ses clés ni ses lunettes.'),
        [['Paul', 'm'], ['Claire', 'f']],
        [
          [0, 'Claire, tu as vu mes clés ? Elles ne sont pas dans mon sac.', 'Claire, have you seen my keys? They aren’t in my bag.'],
          [1, 'Regarde sur le meuble de l’entrée, à côté de la lampe.', 'Look on the entryway cabinet, next to the lamp.'],
          [0, {
            options: [
              'Ah oui, elles sont là ! Mais maintenant je cherche mes lunettes…',
              'Oui, mon appartement a deux chambres.',
              'Non, elles sont entre la douche.',
            ],
            explain: b('Confirm you found them and ask about the next missing item.', 'Confirmez avoir trouvé les clés et demandez l’objet suivant.'),
          }],
          [1, 'Elles sont sur la table basse du salon, juste devant la télévision !', 'They are on the living room coffee table, right in front of the TV!'],
          [0, {
            options: [
              'Super, je les vois ! Merci beaucoup, à ce soir !',
              'C’est sous le réfrigérateur à cause de moi.',
              'Je vais en cuisine en métro.',
            ],
            explain: b('Wrap up warmly: Super, je les vois ! Merci beaucoup, à ce soir !', 'Terminez chaleureusement : Super, je les vois ! Merci beaucoup, à ce soir !'),
          }],
        ],
      ),
      gap(
        P.complete,
        'Le chat dort ___ le canapé, mes livres sont ___ l’étagère et le bureau est ___ la fenêtre et l’armoire.',
        [['sous'], ['sur'], ['entre']],
        {
          choices: [
            ['sous', 'dans', 'entre'],
            ['sur', 'entre', 'à côté'],
            ['entre', 'sur', 'sous'],
          ],
          tr: 'The cat is sleeping under the sofa, my books are on the shelf, and the desk is between the window and the wardrobe.',
          explain: b('sous = under, sur = on, entre X et Y = between X and Y.', 'sous = en dessous, sur = dessus, entre X et Y = au milieu des deux.'),
        },
      ),
      ord(
        P.order,
        'Mes clés sont sur la table devant la porte.',
        {
          tr: 'My keys are on the table in front of the door.',
          extra: ['sous'],
          explain: b('Mes clés sont + sur la table + devant la porte.', 'Mes clés sont + sur la table + devant la porte.'),
        },
      ),
      write(
        b('Describe a room in your home', 'Décrivez une pièce de votre logement'),
        b('Write 3 sentences (22–45 words) describing your living room or bedroom: use il y a, name at least two pieces of furniture, and place objects with sur, sous, devant, or à côté du.', 'Écrivez 3 phrases (22–45 mots) pour décrire votre salon ou votre chambre : utilisez il y a, citez au moins deux meubles et situez des objets avec sur, sous, devant ou à côté du.'),
        22,
        45,
        [
          b('Introduce the room with Dans mon salon / Dans ma chambre, il y a…', 'Présenter la pièce avec Dans mon salon / Dans ma chambre, il y a…'),
          b('Name at least two furniture pieces with accurate articles', 'Nommer au moins deux meubles avec le bon article'),
          b('Use at least two prepositions of place', 'Employer au moins deux prépositions de lieu'),
        ],
        'Dans mon appartement, il y a un grand salon avec un canapé gris et une table basse. La lampe est à côté du fauteuil. Dans la chambre, mon bureau se trouve devant la fenêtre et mes livres sont sur l’étagère.',
        { phrases: ['Dans mon', 'il y a', 'un canapé', 'à côté du', 'devant la fenêtre', 'sur l’étagère'] },
      ),
    ],
    [
      b('Core place prepositions: sur, sous, dans, devant, derrière, entre, à côté de.', 'Prépositions clés : sur, sous, dans, devant, derrière, entre, à côté de.'),
      b('Contract de before le/les: à côté du canapé, en face des fenêtres.', 'Contraction obligatoire : à côté du (de + le), à côté des (de + les).'),
      b('Everyday home objects: les clés (keys), la lampe, le tapis, le tiroir, la télévision.', 'Objets courants : les clés, la lampe, le tapis, le tiroir, la télévision.'),
    ],
    [
      ['sur / sous', b('on / under', 'au-dessus (contact) / en dessous')],
      ['dans', b('in / inside', 'à l’intérieur de')],
      ['devant / derrière', b('in front of / behind', 'à l’avant / à l’arrière')],
      ['à côté du', b('next to the (masc.)', 'juste près de')],
      ['les clés', b('the keys', 'pour ouvrir la porte')],
    ],
  ),
];

export default lessons;
