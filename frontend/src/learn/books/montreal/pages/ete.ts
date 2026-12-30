// July, August, September.
import { hear, l, mission, month, phrases, s, tiles, w } from './make';

export const JUILLET = month('juillet', {
  line: 'Attention, tu vas tomber !',
  story: 'The first of July is moving day in Québec: lorries in every street, sofas on every staircase. This year, Emma is moving in just above Nadia.',
  scene: {
    fr: 'Au deuxième étage', en: 'Boxes everywhere. Emma has too many books, and Karim is standing on a chair.', back: 'juillet', cast: ['nadia', 'emma', 'karim'],
    lines: [
      l('emma', 'Merci de ton aide !', 'Thanks for your help!'),
      l('nadia', 'Avec plaisir !', 'My pleasure!'),
      l('karim', 'C’est un grand appartement.', 'It’s a big flat.'),
      l('emma', 'J’aime beaucoup ce quartier !', 'I love this neighbourhood!'),
      l('emma', 'Et où est-ce que je mets le linge propre ?', 'And where do I put the clean laundry?'),
      l('karim', 'Dans l’armoire de la chambre.', 'In the wardrobe, in the bedroom.'),
      l('nadia', 'Attention, tu vas tomber !', 'Careful, you’re going to fall!'),
      l('emma', 'Ne t’inquiète pas !', 'Don’t worry!'),
    ],
  },
  words: {
    fr: 'Dans l’appartement', en: 'In the flat. Learn each piece of furniture with its *le* or its *la*.',
    words: [
      w('le lit', 'the bed', 'lit'), w('l’armoire', 'the wardrobe', 'armoire'), w('la lampe', 'the lamp', 'lampe'),
      w('le canapé', 'the sofa', 'canape'), w('un fauteuil', 'an armchair', 'fauteuil'), w('le tapis', 'the rug', 'tapis'),
      w('la table', 'the table', 'table'), w('le frigo', 'the fridge', 'frigo'), w('la fenêtre', 'the window', 'fenetre'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'There is, there are' },
    { k: 'p', text: '*Il y a* says that something is there. One chair or ten, it never changes.' },
    phrases(s('**Il y a** trois chaises dans la cuisine.', 'There are three chairs in the kitchen.'), s('Dans ma chambre, **il y a** un lit et une armoire.', 'In my bedroom, there is a bed and a wardrobe.')),
    { k: 'p', text: 'When there is nothing, it becomes *il n’y a pas de*. After *pas*, the words *un*, *une* and *des* all turn into *de*: *Il n’y a pas de lampe.*' },
    { k: 'p', text: 'To say **where** a thing is, use *est* or *sont*: *Le lit est dans la chambre.*' },
    { k: 'sub', text: 'The rooms' },
    tiles(3, [['', 'la cuisine', 'the kitchen'], ['', 'le salon', 'the living room'], ['', 'la chambre', 'the bedroom'], ['', 'la salle de bains', 'the bathroom'], ['', 'le balcon', 'the balcony'], ['', 'la porte', 'the door']]),
    { k: 'note', text: 'A flat with four rooms is called un quatre et demie here. The half is the bathroom!' },
  ],
  ex1: {
    kind: 'cross', title: 'Il y a, ou est ?', how: 'One of the two is wrong. Cross it out.',
    items: [
      'Dans la cuisine, [il y a|est|To say that something is there: il y a.] une table.', 'Le lit [est|il y a|To say where the bed is: est.] dans la chambre.', 'Dans le salon, [il y a|sont|Il y a never changes, even for two armchairs.] deux fauteuils.', 'Il n’y a pas [de|une|After pas, une becomes de.] lampe.',
      'Les livres [sont|il y a|Where the books are: sont.] sur la table.', 'Il n’y a pas [de|des|After pas, des becomes de.] chaises.', '[Il y a|Il est|Il est would be “he is”.] un balcon ?', 'Le frigo [est|il y a|Where the fridge is: est.] à côté de la porte.',
    ],
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'On, under, behind' },
    { k: 'p', text: 'Eight little words, and you can find anything in a flat, even a pair of keys.' },
    { k: 'view', id: 'where', arg: 'juillet' },
    { k: 'p', text: 'After *à côté de* and *au milieu de*, watch the *de*. With *le* it gives *du*, with *les* it gives *des*: *à côté du lit*, *à côté des livres*. With *la* and *l’*, nothing moves: *au milieu de la cuisine*.' },
    phrases(s('Le livre est **sur** l’étagère.', 'The book is on the shelf.'), s('La lampe est **à côté du** canapé.', 'The lamp is beside the sofa.')),
  ],
  ex2: {
    kind: 'pick', title: 'Où est la clé ?', how: 'Read the English, then choose the missing word.',
    cards: [
      { front: 'La clé est ___ la table.', hint: 'on', options: ['sur', 'sous', 'dans'], ok: 0, why: '*Sur*: on. *Sous*: under. The two look alike, so listen for the vowel.' },
      { front: 'Le tapis est ___ le lit.', hint: 'under', options: ['sur', 'devant', 'sous'], ok: 2, why: '*Sous*: under.' },
      { front: 'Les livres sont ___ la boîte.', hint: 'in', options: ['derrière', 'dans', 'entre'], ok: 1, why: '*Dans*: in, inside.' },
      { front: 'Le fauteuil est ___ la fenêtre.', hint: 'in front of', options: ['devant', 'derrière', 'sous'], ok: 0, why: '*Devant*: in front of. *Derrière* is the opposite.' },
      { front: 'La lampe est à côté ___ lit.', hint: 'beside the', options: ['de le', 'de la', 'du'], ok: 2, why: '*De* and *le* always become *du*.' },
      { front: 'La table est à côté ___ fenêtre.', hint: 'beside the', options: ['du', 'de la', 'des'], ok: 1, why: '*La fenêtre*: *de la* does not change.' },
      { front: 'Le frigo est ___ la porte et la table.', hint: 'between', options: ['entre', 'devant', 'sur'], ok: 0, why: '*Entre*: between two things.' },
      { front: 'Karim est ___ l’armoire.', hint: 'behind', options: ['devant', 'derrière', 'dans'], ok: 1, why: '*Derrière*: behind. He is pushing.' },
    ],
  },
  ear: [
    hear(s('Le livre est sur la table.', 'The book is on the table.'), 'On the table', 'Under the table', 'Beside the table'),
    hear(s('La poubelle est sous la table.', 'The bin is under the table.'), 'Under the table', 'On the table', 'Behind the table'),
    hear(s('Il y a trois chaises dans la cuisine.', 'There are three chairs in the kitchen.'), '3', '13', '6'),
    hear(s('La famille est dans la cuisine.', 'The family is in the kitchen.', 'm'), 'In the kitchen', 'In the bedroom', 'In the living room'),
    hear(s('Dans l’armoire de la chambre.', 'In the wardrobe, in the bedroom.', 'm'), '#armoire', '#frigo', '#canape'),
    hear(s('La voiture est devant la maison.', 'The car is in front of the house.'), 'In front of the house', 'Behind the house', 'In the house'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'A flat to let' },
    { k: 'text', look: 'doc', label: 'À louer', paras: [
      [['Grand appartement, 12, rue des Érables, deuxième étage.', 'Big flat, 12, rue des Érables, second floor.'], ['Une chambre, un salon, une cuisine avec frigo, une salle de bains.', 'One bedroom, a living room, a kitchen with a fridge, a bathroom.'], ['Il y a un balcon et trois grandes fenêtres.', 'There is a balcony and three big windows.'], ['Il n’y a pas d’ascenseur.', 'There is no lift.'], ['Libre le 1er juillet.', 'Available on the 1st of July.'], ['Demandez madame Gagnon.', 'Ask for Madame Gagnon.']],
    ] },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia, juillet', paras: [
      [['Aujourd’hui, il y a des lits et des frigos dans toutes les rues !', 'Today, there are beds and fridges in every street!'], ['Emma habite maintenant dans mon immeuble.', 'Emma lives in my building now.'], ['Il fait trente degrés, et elle a vingt boîtes de livres.', 'It’s thirty degrees, and she has twenty boxes of books.']],
      [['Le soir, nous mangeons une pizza par terre.', 'In the evening, we eat a pizza on the floor.'], ['La table est encore dans la rue.', 'The table is still in the street.']],
    ] },
  ],
  ex3: {
    kind: 'spot', title: 'Le message d’Emma', how: 'Emma is learning to type without looking. Five words are wrong: touch them.', mistakes: 5, miss: 'Nothing wrong with this word. Look at the little words: *il y a*, *de*, *sur*, *le* and *la*.',
    text: [
      'Salut maman !',
      'J’ai un nouvel appartement. Dans la cuisine, il y [as=>a|*Il y a* never changes.] une grande table et trois chaises. Le frigo est à côté [de=>de la|*La fenêtre*: beside it is *à côté de la fenêtre*.] fenêtre.',
      'Dans [le=>la|*La chambre*.] chambre, il y a un lit et une armoire. Il n’y a pas [une=>de|After *pas*, *une* becomes *de*.] lampe, mais j’ai des bougies !',
      'Mes livres sont encore dans les boîtes. Et ma voisine [et=>est|*Et* is “and”. *Est* is “is”.] super : elle s’appelle Nadia.',
      'Bisous, Emma',
    ],
  },
  mission: mission('room', 'Chaque chose à sa place', 'Listen to Emma, or read her, then touch the place where the thing goes.', {
    rounds: [
      { ...s('La lampe est à côté du canapé.', 'The lamp is beside the sofa.'), pic: 'lampe', to: 'cote' },
      { ...s('Le livre est sur l’étagère.', 'The book is on the shelf.'), pic: 'livre', to: 'sur' },
      { ...s('La table est au milieu de la cuisine.', 'The table is in the middle of the kitchen.'), pic: 'table', to: 'milieu' },
      { ...s('La valise est sous le lit.', 'The suitcase is under the bed.'), pic: 'valise', to: 'sous' },
      { ...s('Le tapis est devant le canapé.', 'The rug is in front of the sofa.'), pic: 'tapis', to: 'devant' },
      { ...s('L’armoire est entre le lit et la fenêtre.', 'The wardrobe is between the bed and the window.'), pic: 'armoire', to: 'entre' },
    ],
  }),
  letter: ['Dans la cuisine, il y a une grande table. Elle est pour vous.', 'In the kitchen, there is a big table. It is for you.'],
});

export const AOUT = month('aout', {
  line: 'Un kilo de pommes, s’il vous plaît.',
  story: 'Saturday at the market. Everything is ripe, everybody is loud, and Paulo wants people to taste before they buy.',
  scene: {
    fr: 'Chez Paulo', en: 'Nadia has a list. Paulo has other ideas.', back: 'aout', cast: ['nadia', 'paulo'],
    lines: [
      l('paulo', 'Bonjour ! Qu’est-ce que je vous mets aujourd’hui ?', 'Hello! What can I get you today?'),
      l('nadia', 'Un kilo de pommes, s’il vous plaît.', 'A kilo of apples, please.'),
      l('paulo', 'Voilà. Et avec ça ?', 'Here you are. Anything else?'),
      l('nadia', 'Je voudrais aussi des tomates.', 'I’d like some tomatoes too.'),
      l('paulo', 'Elles sont très belles aujourd’hui.', 'They’re lovely today.'),
      l('nadia', 'Un demi-kilo de tomates bien mûres, s’il vous plaît.', 'Half a kilo of nice ripe tomatoes, please.'),
      l('nadia', 'C’est tout, merci. Ça fait combien ?', 'That’s all, thank you. How much is that?'),
      l('paulo', 'C’est onze dollars. Vous avez besoin d’un sac ?', 'It’s eleven dollars. Do you need a bag?'),
      l('nadia', 'Non merci !', 'No, thank you!'),
    ],
  },
  words: {
    fr: 'Au marché', en: 'At the market. *Des* is for several: you hear it before you see the *s*.',
    words: [
      w('la pomme', 'the apple', 'pomme'), w('des fraises', 'strawberries', 'fraise'), w('des carottes', 'carrots', 'carottes'),
      w('le pain', 'the bread', 'pain'), w('le lait', 'the milk', 'lait'), w('le fromage', 'the cheese', 'fromage'),
      w('des œufs', 'eggs', 'oeufs'), w('le beurre', 'the butter', 'beurre'), w('le panier', 'the basket', 'panier'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'Some bread, some water, some eggs' },
    { k: 'p', text: 'English can say “I eat bread”. French needs a little word in front: some of it. That word follows the noun.' },
    { k: 'table', ink: 'm3', cols: ['the thing', 'some of it', ''], rows: [
      ['le pain', '|du| pain', 'some bread|'], ['la farine', '|de la| farine', 'some flour|'], ['l’eau', '|de l’|eau', 'some water|'], ['les œufs', '|des| œufs', 'some eggs|'],
    ] },
    phrases(s('Je mange **du** pain.', 'I’m eating bread.'), s('On achète aussi **de la** salade ?', 'Shall we buy some salad too?'), s('Tu veux **de l’**eau ?', 'Do you want some water?'), s('J’achète **des** pommes.', 'I’m buying apples.')),
    { k: 'p', text: 'After *pas*, all four become *de*: *Je ne mange pas de pain*. And when you say what you like, take *le*, *la*, *les*: *J’aime le fromage*.' },
  ],
  ex1: {
    kind: 'pick', title: 'Du, de la, de l’, des', how: 'What is Nadia buying? Choose the right little word.', same: true,
    cards: ([
      ['J’achète ___ pain.', 0, '*Le pain*: *du pain*.'], ['J’achète ___ salade.', 1, '*La salade*: *de la salade*.'], ['J’achète ___ œufs.', 3, 'Several: *des œufs*. The *f* is silent here.'], ['J’achète ___ eau.', 2, 'A vowel: *de l’eau*.'],
      ['J’achète ___ beurre.', 0, '*Le beurre*: *du beurre*.'], ['J’achète ___ farine.', 1, '*La farine*: *de la farine*.'], ['J’achète ___ huile.', 2, 'The *h* is silent: *de l’huile*.'], ['J’achète ___ fraises.', 3, 'Several: *des fraises*.'],
    ] as const).map(([front, ok, why]) => ({ front, options: ['du', 'de la', 'de l’', 'des'], ok, why })),
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'How much of it?' },
    { k: 'p', text: 'As soon as there is a quantity, everything becomes simple: always *de*, or *d’* in front of a vowel. No *du*, no *des*.' },
    phrases(
      s('Un kilo **de** tomates, s’il vous plaît.', 'A kilo of tomatoes, please.'), s('un demi-litre **de** lait', 'half a litre of milk'), s('une bouteille **d’**eau', 'a bottle of water'),
      s('une douzaine **d’**œufs', 'a dozen eggs'), s('Ajoute un peu **de** sel.', 'Add a little salt.'), s('Il y a beaucoup **de** monde au marché.', 'There are a lot of people at the market.'),
    ),
    { k: 'p', text: '*Un peu de* is a little, *beaucoup de* is a lot of, *assez de* is enough. All three work the same way.' },
    { k: 'note', text: 'At the market you may hear « une livre ». It’s a pound, a little less than half a kilo.' },
  ],
  ex2: {
    kind: 'cross', title: 'De, du ou des ?', how: 'Is there a quantity? Cross out the wrong word.',
    items: [
      'Un kilo [de|des|A quantity: always de.] pommes, s’il vous plaît.', 'Je voudrais [du|de|No quantity here: some bread, du pain.] pain.', 'Une bouteille [d’|de l’|A quantity in front of a vowel: d’.]huile.', 'Il y a beaucoup [de|des|Beaucoup is a quantity: de.] fraises.',
      'Karim achète [des|de|Some eggs, and we do not know how many: des.] œufs.', 'Un peu [de|du|Un peu is a quantity: de.] beurre.', 'Emma ne mange pas [de|du|After pas, du becomes de.] fromage.', 'Tu veux [de la|de|No quantity: some salad, de la salade.] salade ?',
    ],
  },
  ear: [
    hear(s('une douzaine d’œufs', 'a dozen eggs'), '#oeufs', '#fraise', '#pomme'),
    hear(s('Tu veux du pain ?', 'Do you want some bread?', 'm'), '#pain', '#vin', '#panier'),
    hear(s('Trois kilos.', 'Three kilos.', 'f2'), '3 kg', '13 kg', '2 kg'),
    hear(s('un demi-litre de lait', 'half a litre of milk'), 'Half a litre', 'Two litres', 'A litre and a half'),
    hear(s('J’achète des pommes.', 'I’m buying apples.'), '#pomme', '#tomate', '#carottes'),
    hear(s('Je prends la soupe sans fromage.', 'I’ll have the soup without cheese.'), 'Soup without cheese', 'Soup with cheese', 'Cheese without soup'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'On the back of Rose’s letter' },
    { k: 'p', text: 'Nadia turns the page over. There is a recipe on the back, with a stain of butter on it.' },
    { k: 'text', look: 'model', label: 'La tarte aux pommes de Rose', paras: [
      [['Il faut : une pâte à tarte, un kilo de pommes, cent grammes de beurre et un peu de sucre.', 'You need: pastry for a tart, a kilo of apples, a hundred grams of butter and a little sugar.']],
      [['Mettez la pâte dans un moule.', 'Put the pastry in a tin.'], ['Lavez les pommes et coupez-les en tranches.', 'Wash the apples and cut them into slices.'], ['Posez les tranches sur la pâte.', 'Lay the slices on the pastry.'], ['Ajoutez le beurre, puis le sucre.', 'Add the butter, then the sugar.'], ['Mettez la tarte au four pendant quarante minutes.', 'Put the tart in the oven for forty minutes.']],
      [['Mangez la tarte tiède, avec des amis.', 'Eat the tart warm, with friends.']],
    ] },
    { k: 'note', text: 'Il faut: you need. It stays the same for one egg or for a hundred.' },
  ],
  ex3: {
    kind: 'steps', title: 'La recette', how: 'Put Rose’s recipe back in order.',
    lines: [
      { text: 'Mettez la pâte dans un moule.', why: 'The pastry goes in first.' }, { text: 'Lavez les pommes.', why: 'Wash them before you cut them.' }, { text: 'Coupez-les en tranches.', why: '*Les*: them, the apples.' },
      { text: 'Posez les tranches sur la pâte.', why: '*Sur*: on the pastry.' }, { text: 'Ajoutez le beurre, puis le sucre.', why: '*Puis*: then.' }, { text: 'Mettez la tarte au four.', why: 'Forty minutes, and the whole street knows.' },
    ],
  },
  mission: mission('basket', 'La liste de courses', 'Listen, then put the right thing in the basket. Look at the quantity.', {
    rounds: [
      { ...s('Un kilo de pommes, s’il vous plaît.', 'A kilo of apples, please.'), options: [['pomme', '1 kg'], ['pomme', '500 g'], ['tomate', '1 kg']], ok: 0 },
      { ...s('Un demi-kilo de tomates bien mûres, s’il vous plaît.', 'Half a kilo of nice ripe tomatoes, please.'), options: [['tomate', '500 g'], ['tomate', '1 kg'], ['fraise', '500 g']], ok: 0 },
      { ...s('une douzaine d’œufs', 'a dozen eggs'), options: [['oeufs', '12'], ['oeufs', '6'], ['oeufs', '10']], ok: 0 },
      { ...s('un demi-litre de lait', 'half a litre of milk'), options: [['lait', '0,5 L'], ['lait', '2 L'], ['eau', '0,5 L']], ok: 0 },
      { ...s('Vous avez aussi du fromage ?', 'Do you have cheese too?'), options: [['fromage', ''], ['beurre', ''], ['lait', '']], ok: 0 },
      { ...s('Je voudrais du pain, s’il vous plaît.', 'I’d like some bread, please.'), options: [['pain', ''], ['vin', ''], ['poisson', '']], ok: 0 },
    ],
  }),
  letter: ['Et pour ma tarte, j’achète un kilo de pommes, du beurre et un peu de sucre.', 'And for my tart, I buy a kilo of apples, some butter and a little sugar.'],
});

export const SEPTEMBRE = month('septembre', {
  line: 'Oui, chef !',
  story: 'A restaurant two streets away needs someone in the kitchen. Nadia starts on Monday, in an apron that is too big for her.',
  scene: {
    fr: 'Le premier jour', en: 'Eleven o’clock, the first day. The chef does everything fast, talking included.', back: 'septembre', cast: ['nadia', 'chef'],
    lines: [
      l('chef', 'Bonjour ! C’est toi, la nouvelle ?', 'Hello! Are you the new one?'),
      l('nadia', 'Oui, chef.', 'Yes, chef.'),
      l('chef', 'Bienvenue ! Tu connais le travail ?', 'Welcome! Do you know the job?'),
      l('nadia', 'Un peu.', 'A little.'),
      l('chef', 'Mets une veste et attache tes cheveux.', 'Put on a jacket and tie your hair back.'),
      l('nadia', 'Pardon, je n’ai pas compris. Vous pouvez répéter plus lentement, s’il vous plaît ?', 'Sorry, I didn’t understand. Can you say it again more slowly, please?'),
      l('chef', 'Mets une veste et attache tes cheveux.', 'Put on a jacket and tie your hair back.'),
      l('nadia', 'D’accord, chef. J’y vais.', 'All right, chef. I’m on my way.'),
      l('chef', 'Très bien !', 'Very good!'),
    ],
  },
  words: {
    fr: 'Dans la cuisine du chef', en: 'In the chef’s kitchen. Be quick: he will ask for them.',
    words: [
      w('le chef', 'the chef', 'chef'), w('le tablier', 'the apron', 'tablier'), w('le couteau', 'the knife', 'couteau'),
      w('une planche', 'a chopping board', 'planche'), w('la casserole', 'the saucepan', 'casserole'), w('la poêle', 'the frying pan', 'poele'),
      w('la fourchette', 'the fork', 'fourchette'), w('une éponge', 'a sponge', 'eponge'), w('la serveuse', 'the waitress', 'serveuse'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'Can, want, must' },
    { k: 'p', text: 'Three verbs that need a second one behind them. The second never changes: *je peux entrer*, *je veux entrer*, *je dois entrer*.' },
    { k: 'table', ink: 'm3', cols: ['', 'pouvoir', 'vouloir', 'devoir'], rows: [
      ['je', '|peux|', '|veux|', '|dois|'], ['tu', '|peux|', '|veux|', '|dois|'], ['il, elle, on', '|peut|', '|veut|', '|doit|'], ['nous', '|pouvons|', '|voulons|', '|devons|'], ['vous', '|pouvez|', '|voulez|', '|devez|'], ['ils, elles', '|peuvent|', '|veulent|', '|doivent|'],
    ] },
    phrases(s('Je **peux** vous aider ?', 'Can I help you?'), s('Tu **veux** goûter ?', 'Do you want to taste it?'), s('Je **dois** y aller.', 'I have to go.')),
    { k: 'note', text: 'With people you don’t know, je voudrais is softer than je veux. Children say je veux.' },
  ],
  ex1: {
    kind: 'type', title: 'Pouvoir, vouloir, devoir', how: 'Write the right form of the verb.',
    items: [
      { q: 'Je ___ commencer lundi.', verb: 'pouvoir', answers: ['peux'], why: '*Je peux*: I can.' }, { q: 'Tu ___ un café ?', verb: 'vouloir', answers: ['veux'], why: '*Tu veux*: with *x*, like *je veux*.' },
      { q: 'Nadia ___ laver les casseroles.', verb: 'devoir', answers: ['doit'], why: '*Elle doit*: she must.' }, { q: 'Vous ___ répéter ?', verb: 'pouvoir', answers: ['pouvez'], why: '*Vous pouvez*: can you?' },
      { q: 'Nous ___ partir à minuit.', verb: 'devoir', answers: ['devons'], why: '*Nous devons*: we have to.' }, { q: 'Ils ___ une pause.', verb: 'vouloir', answers: ['veulent'], why: '*Ils veulent*: they want.' },
      { q: 'On ___ entrer ?', verb: 'pouvoir', answers: ['peut'], why: '*On* takes the same form as *il*: *on peut*.' }, { q: 'Je ___ apprendre le français.', verb: 'vouloir', answers: ['veux'], why: '*Je veux*: I want to. And you are doing it.' },
    ],
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'Two words to say no' },
    { k: 'p', text: 'French says no twice: *ne* in front of the verb, *pas* behind it. In front of a vowel, *ne* becomes *n’*.' },
    { k: 'versus', heads: ['Yes', 'No'], inks: ['m2', 'm3'], rows: [
      { a: ['Je comprends.', 'I understand.'], b: ['Je **ne** comprends **pas**.', 'I don’t understand.'] },
      { a: ['C’est grave.', 'It’s serious.'], b: ['Ce **n’**est **pas** grave.', 'It’s not serious.'] },
      { a: ['Je peux venir.', 'I can come.'], b: ['Je **ne** peux **pas** venir.', 'I can’t come.'] },
      { a: ['Il y a du pain.', 'There is bread.'], b: ['Il **n’**y a **pas de** pain.', 'There is no bread.'] },
    ] },
    { k: 'p', text: 'Three to know by heart before the first day anywhere:' },
    phrases(s('Je **ne** sais **pas**.', 'I don’t know.'), s('Je **ne** comprends **pas**.', 'I don’t understand.'), s('Je **n’ai pas** compris.', 'I didn’t understand.')),
    { k: 'note', text: 'When people talk fast, the ne disappears: « Je sais pas. » You may hear it; go on writing it.' },
  ],
  ex2: {
    kind: 'order', title: 'Dire non', how: 'Touch the words in the right order.',
    items: [
      { words: ['Je', 'ne', 'comprends', 'pas.'], en: 'I don’t understand.', why: '*Ne* before the verb, *pas* after it.' },
      { words: ['Nadia', 'ne', 'travaille', 'pas', 'le', 'dimanche.'], en: 'Nadia doesn’t work on Sundays.', why: 'The day comes after *pas*.' },
      { words: ['Il', 'n’y a', 'pas', 'de', 'soupe.'], en: 'There is no soup.', why: 'After *pas*, *de*.' },
      { words: ['Je', 'ne', 'peux', 'pas', 'venir.'], en: 'I can’t come.', why: 'With two verbs, *ne* and *pas* go around the first.' },
      { words: ['Vous', 'ne', 'devez', 'pas', 'entrer.'], en: 'You must not go in.', why: 'Around the first verb again.' },
    ],
  },
  ear: [
    hear(s('Je ne sais pas.', 'I don’t know.'), 'I don’t know', 'I don’t want to', 'I can’t'),
    hear(s('Et la soupe ?', 'And the soup?', 'm2'), '#soupe', '#poisson', '#tasse'),
    hear(s('Je travaille jusqu’à seize heures.', 'I work until four in the afternoon.', 'm'), '16 h', '6 h', '13 h'),
    hear(s('Il manque une assiette.', 'There’s a plate missing.'), '#assiette', '#fourchette', '#tasse'),
    hear(s('Je n’ai pas compris.', 'I didn’t understand.'), 'I didn’t understand', 'I’ve understood', 'I haven’t eaten'),
    hear(s('On peut commencer !', 'We can start!'), 'We can start', 'We must stop', 'We want to eat'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'On the kitchen door' },
    { k: 'text', look: 'doc', label: 'L’horaire de Nadia', paras: [
      [['Lundi, mardi, jeudi : 11 h à 19 h.', 'Monday, Tuesday, Thursday: 11 a.m. to 7 p.m.'], ['Vendredi et samedi : 15 h à 23 h.', 'Friday and Saturday: 3 p.m. to 11 p.m.'], ['Mercredi et dimanche : congé.', 'Wednesday and Sunday: day off.']],
    ] },
    { k: 'text', look: 'doc', label: 'Dans ma cuisine', paras: [
      [['Vous devez mettre un tablier et attacher vos cheveux.', 'You must wear an apron and tie your hair back.'], ['Vous devez laver les couteaux à la main.', 'You must wash the knives by hand.'], ['Vous ne pouvez pas téléphoner ici.', 'You can’t make phone calls here.'], ['Vous pouvez goûter la soupe. C’est même obligatoire !', 'You can taste the soup. In fact, you have to!'], ['Le chef', 'The chef']],
    ] },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia, septembre', paras: [
      [['Le chef parle très vite, mais il répète toujours.', 'The chef speaks very fast, but he always repeats.'], ['Je ne comprends pas tout.', 'I don’t understand everything.'], ['Ce n’est pas grave !', 'It doesn’t matter!']],
    ] },
  ],
  ex3: {
    kind: 'choose', title: 'Avez-vous bien lu ?', how: 'Read the kitchen door again, then choose.',
    items: [
      { q: 'When does Nadia finish on Fridays?', options: [{ text: 'At 11 at night', why: '*15 h à 23 h*: twenty-three hours is eleven at night.', ok: true }, { text: 'At 7 in the evening', why: '*19 h* is for Monday, Tuesday and Thursday.' }, { text: 'At 3 in the afternoon', why: '*15 h* is when she starts.' }] },
      { q: '*Congé.* What is it?', options: [{ text: 'A meeting', why: 'No: look at the two days with no hours.' }, { text: 'A day off', why: '*Un jour de congé*: a day without work.', ok: true }, { text: 'A late shift', why: 'There are no hours beside it.' }] },
      { q: 'What must be washed by hand?', options: [{ text: 'The plates', why: 'The plates are not on the list.' }, { text: 'The aprons', why: 'Aprons are to be worn: *mettre un tablier*.' }, { text: 'The knives', why: '*Laver les couteaux à la main.*', ok: true }] },
      { q: 'What can’t you do in the kitchen?', options: [{ text: 'Taste the soup', why: 'You can: *vous pouvez goûter*. You even have to!' }, { text: 'Phone', why: '*Vous ne pouvez pas téléphoner ici.*', ok: true }, { text: 'Talk', why: 'Nothing is said about that.' }] },
      { q: 'How does Nadia feel about what she misses?', options: [{ text: 'It doesn’t matter.', why: '*Ce n’est pas grave !*', ok: true }, { text: 'She is angry.', why: 'Angry would be *en colère*.' }, { text: 'She wants to leave.', why: 'Nothing says so.' }] },
    ],
  },
  mission: mission('kitchen', 'Chaud devant !', 'Orders are flying. Listen, or read, and touch what is needed.', {
    rounds: [
      { ...w('Prends la planche verte.', 'Take the green board.', 'planche'), v: 'f2' }, { ...w('D’accord. Et la soupe ?', 'All right. And the soup?', 'soupe'), v: 'm2' }, w('Il manque une assiette.', 'There’s a plate missing.', 'assiette'),
      { ...w('Samir, apporte du pain !', 'Samir, bring some bread!', 'pain'), v: 'm2' }, w('Faites chauffer la poêle.', 'Heat the frying pan.', 'poele'), w('Je dois laver le couteau.', 'I have to wash the knife.', 'couteau'),
    ],
    more: ['casserole', 'fourchette', 'eponge', 'tasse', 'tablier', 'carottes'],
  }),
  letter: ['Vous ne parlez pas encore bien français ? Ce n’est pas grave. Vous pouvez apprendre.', 'You don’t speak French well yet? It doesn’t matter. You can learn.'],
});
