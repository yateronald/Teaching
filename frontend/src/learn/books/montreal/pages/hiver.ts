// January, February, March.
import { hear, l, mission, month, phrases, s, tiles, w } from './make';

export const JANVIER = month('janvier', {
  line: 'Je m’appelle Nadia.',
  story: 'A January evening, twelve below zero. One suitcase, one key, and not a word of French.',
  scene: {
    fr: 'Dans l’entrée', en: 'In the hall of the building, a neighbour holds the door.', back: 'janvier', cast: ['nadia', 'karim'],
    lines: [
      l('karim', 'Salut ! Tu es nouvelle, non ?', 'Hi! You’re new, aren’t you?'),
      l('nadia', 'Oui ! Je viens d’arriver. Je m’appelle Nadia.', 'Yes! I’ve just arrived. My name is Nadia.'),
      l('karim', 'Enchanté, Nadia ! Moi, c’est Karim.', 'Pleased to meet you, Nadia! I’m Karim.'),
      l('nadia', 'Tu viens d’où ?', 'Where do you come from?'),
      l('karim', 'Je viens du Maroc, de Casablanca. Et toi ?', 'From Morocco, from Casablanca. And you?'),
      l('nadia', 'Je viens du Nigeria.', 'I come from Nigeria.'),
      l('karim', 'Bienvenue dans l’immeuble !', 'Welcome to the building!'),
      l('nadia', 'Merci beaucoup ! Bonne soirée !', 'Thank you very much! Have a good evening!'),
    ],
  },
  words: {
    fr: 'Le premier soir', en: 'What Nadia sees on her first evening. Touch a picture to hear its name.',
    words: [
      w('une valise', 'a suitcase', 'valise'), w('le passeport', 'the passport', 'passeport'), w('une clé', 'a key', 'cle'),
      w('un immeuble', 'a block of flats', 'immeuble'), w('la porte', 'the door', 'porte'), w('la rue', 'the street', 'rue'),
      w('un voisin', 'a neighbour', 'voisin'), w('une voisine', 'a neighbour', 'voisine'), w('une adresse', 'an address', 'adresse'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'Three sentences to say who you are' },
    { k: 'p', text: 'Your name, where you come from, where you live. With these three, you can meet a whole building.' },
    phrases(s('Je **m’appelle** Nadia.', 'My name is Nadia.'), s('Je **viens** du Nigeria.', 'I come from Nigeria.'), s('J’**habite** à Québec.', 'I live in Québec City.')),
    { k: 'p', text: 'For anything else about you, there is *être*, to be. It is the verb you will use most.' },
    { k: 'table', ink: 'm1', cols: ['', 'être', 'to be'], rows: [
      ['je', '|suis|', 'I am|'], ['tu', '|es|', 'you are|'], ['il, elle', '|est|', 'he is, she is|'], ['nous', '|sommes|', 'we are|'], ['vous', '|êtes|', 'you are|'], ['ils, elles', '|sont|', 'they are|'],
    ] },
    { k: 'note', text: 'The last letter of suis, es, est, êtes and sont stays silent.' },
  ],
  ex1: {
    kind: 'pick', title: 'Suis, es, est, êtes', how: 'Choose the right form of *être*.', same: true,
    cards: [
      ['Je ___ Nadia.', 0, 'I am Nadia: *je suis*.'], ['Tu ___ nouvelle ?', 1, 'With *tu*, always *es*.'], ['Karim ___ gentil.', 2, 'Karim is one person: *il est*.'], ['Vous ___ madame Gagnon ?', 3, 'With *vous*, *êtes*.'],
      ['Elle ___ à Montréal.', 2, 'She is in Montréal: *elle est*.'], ['Je ___ dans l’immeuble.', 0, 'I am in the building: *je suis*.'], ['Tu ___ de Casablanca ?', 1, 'Are you from Casablanca? *Tu es*.'], ['La clé ___ dans le sac.', 2, 'The key is a thing, and takes the same form as *elle*: *est*.'],
    ].map(([front, ok, why]) => ({ front: front as string, options: ['suis', 'es', 'est', 'êtes'], ok: ok as number, why: why as string })),
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'Two words for “you”' },
    { k: 'p', text: 'French has a *you* for the people you know, *tu*, and a *you* for everyone else, *vous*. A child, a friend, a colleague: *tu*. The landlady, a shop, a doctor: *vous*. Several people at once: always *vous*.' },
    { k: 'versus', heads: ['To Karim', 'To Madame Gagnon'], inks: ['m1', 'm4'], rows: [
      { a: ['**Tu viens** d’où ?', 'Where do you come from?'], b: ['**Vous venez** d’où ?', 'Where do you come from?'] },
      { a: ['**Tu habites** où ?', 'Where do you live?'], b: ['**Vous habitez** où ?', 'Where do you live?'] },
      { a: ['**Tu parles** français ?', 'Do you speak French?'], b: ['**Vous parlez** anglais ?', 'Do you speak English?'] },
      { a: ['Et **toi** ?', 'And you?'], b: ['Et **vous** ?', 'And you?'] },
    ] },
    { k: 'p', text: 'Then someone will ask: *Vous pouvez épeler ?*, can you spell it? Write your name, and read it aloud, letter by letter.' },
    { k: 'view', id: 'letters', arg: 'janvier' },
    { k: 'note', text: 'Not sure? Say vous. People will tell you when it is time for tu.' },
  ],
  ex2: {
    kind: 'sort', title: 'Tu ou vous ?', how: 'Who is Nadia talking to? Put each card in its tray.', trays: ['tu', 'vous'], en: true,
    cards: [
      { front: 'Karim, her neighbour', back: 'Tu viens d’où, Karim ?', tray: 0, why: 'They said *tu* to each other from the first minute.' },
      { front: 'Madame Gagnon, the landlady', back: 'Vous habitez ici, madame ?', tray: 1, why: 'An older person one hardly knows: *vous*.' },
      { front: 'The bus driver', back: 'Vous allez au marché ?', tray: 1, why: 'Someone at work, whom you do not know: *vous*.' },
      { front: 'A little girl on the stairs', back: 'Tu t’appelles comment ?', tray: 0, why: 'To a child, one says *tu*.' },
      { front: 'Karim and his friends', back: 'Vous venez d’où ?', tray: 1, why: 'Several people at once: always *vous*, even friends.' },
      { front: 'Her sister, on the phone', back: 'Tu vas bien ?', tray: 0, why: 'In the family, it is *tu*.' },
      { front: 'A doctor', back: 'Vous pouvez répéter, docteur ?', tray: 1, why: 'A doctor is *vous*.' },
      { front: 'Karim’s cat', back: 'Tu as faim ?', tray: 0, why: 'Animals are *tu*, however proud they look.' },
    ],
  },
  ear: [
    hear(s('Enchanté, Nadia !', 'Pleased to meet you, Nadia!', 'm'), 'Pleased to meet you', 'See you tomorrow', 'Good night'),
    hear(s('Je m’appelle Nadia.', 'My name is Nadia.'), 'Her name', 'Her address', 'Her country'),
    hear(s('Je viens du Maroc, de Casablanca.', 'I come from Morocco, from Casablanca.', 'm'), 'He comes from Morocco', 'He is going to Morocco', 'He likes Morocco'),
    hear(s('Tu habites où ?', 'Where do you live?'), 'Where do you live?', 'What’s your name?', 'Do you speak French?'),
    hear(s('Vous pouvez épeler ?', 'Can you spell it?'), 'Can you spell it?', 'Can you come in?', 'Can you help me?'),
    hear(s('Bienvenue dans l’immeuble !', 'Welcome to the building!', 'm'), 'Welcome', 'Goodbye', 'Thank you'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'Nadia’s notebook' },
    { k: 'p', text: 'Nadia writes a few lines every month. These are the first ones, with a dictionary beside her.' },
    { k: 'text', look: 'model', label: 'Montréal, le 12 janvier', paras: [
      [['Je m’appelle Nadia.', 'My name is Nadia.'], ['Je viens du Nigeria.', 'I come from Nigeria.'], ['J’habite à Montréal, au 12, rue des Érables.', 'I live in Montréal, at 12, rue des Érables.'], ['Je parle anglais.', 'I speak English.']],
      [['Mon voisin s’appelle Karim.', 'My neighbour is called Karim.'], ['Il vient du Maroc.', 'He comes from Morocco.'], ['Il est très gentil.', 'He is very kind.']],
      [['Dans la cuisine, il y a une lettre.', 'In the kitchen, there is a letter.'], ['Elle est en français !', 'It is in French!'], ['Elle commence par « Bonjour ! ».', 'It begins with “Hello!”.']],
    ] },
    { k: 'note', text: 'Karim offers to read her the letter. She says no. She will read it herself, one day.' },
  ],
  ex3: {
    kind: 'order', title: 'Les mots dans l’ordre', how: 'Touch the words in the right order.',
    items: [
      { words: ['Je', 'm’appelle', 'Nadia.'], en: 'My name is Nadia.', why: 'Word for word: I call myself Nadia.' },
      { words: ['Je', 'viens', 'du', 'Nigeria.'], en: 'I come from Nigeria.', why: '*Je viens du* for a country that is masculine: *du Maroc*, *du Canada*.' },
      { words: ['Tu', 'habites', 'où ?'], en: 'Where do you live?', why: 'When people talk, the question word often comes last.' },
      { words: ['Vous', 'parlez', 'anglais ?'], en: 'Do you speak English?', why: 'The words do not move: the voice goes up, and it is a question.' },
      { words: ['Elle', 's’appelle', 'Rose.'], en: 'Her name is Rose.', why: '*Je m’appelle*, *tu t’appelles*, *elle s’appelle*.' },
    ],
  },
  mission: mission('form', 'La fiche d’arrivée', 'The landlady needs this form tonight. Put each answer on its line.', {
    rounds: [
      { label: 'Nom', en: 'family name', value: 'Bello', why: '*Nom* on a form is the family name.' },
      { label: 'Prénom', en: 'first name', value: 'Nadia', why: '*Prénom*: the name that comes before.' },
      { label: 'Date de naissance', en: 'date of birth', value: '14 mai 1998', why: 'The day first, then the month.' },
      { label: 'Pays d’origine', en: 'home country', value: 'Nigeria', why: '*Pays*: country.' },
      { label: 'Langue parlée', en: 'language spoken', value: 'anglais', why: 'No capital letter for a language in French.' },
      { label: 'Adresse', en: 'address', value: '12, rue des Érables', why: 'The number first, then the street.' },
    ],
  }),
  letter: ['Bonjour ! Je m’appelle Rose. Bienvenue chez vous !', 'Hello! My name is Rose. Welcome home!'],
});

export const FEVRIER = month('fevrier', {
  line: 'Il fait très froid !',
  story: 'Twenty below. Nadia’s jacket comes from a country without winter, and it shows.',
  scene: {
    fr: 'Une veste pour l’hiver', en: 'Nadia pushes the door of a clothes shop.', back: 'fevrier', cast: ['nadia', 'vendeur'],
    lines: [
      l('vendeur', 'Bonjour ! Je peux vous aider ?', 'Hello! Can I help you?'),
      l('nadia', 'Bonjour, je cherche une veste pour l’hiver.', 'Hello, I’m looking for a winter jacket.'),
      l('nadia', 'Je peux l’essayer ?', 'Can I try it on?'),
      l('vendeur', 'Voulez-vous essayer la taille en dessous ?', 'Would you like to try the size below?'),
      l('nadia', 'Oui, s’il vous plaît. C’est combien ?', 'Yes, please. How much is it?'),
      l('vendeur', 'Quatre-vingt-neuf dollars. Elle est en solde aujourd’hui.', 'Eighty-nine dollars. It’s on sale today.'),
      l('nadia', 'Parfait, je la prends. Je peux payer par carte ?', 'Perfect, I’ll take it. Can I pay by card?'),
      l('vendeur', 'Bien sûr !', 'Of course!'),
    ],
  },
  words: {
    fr: 'Contre le froid', en: 'Against the cold. In Québec, a woolly hat is *une tuque*.',
    words: [
      w('un manteau', 'a coat', 'manteau'), w('une tuque', 'a woolly hat', 'tuque'), w('une écharpe', 'a scarf', 'echarpe'),
      w('des gants', 'gloves', 'gants'), w('des bottes', 'boots', 'bottes'), w('un pull', 'a jumper', 'pull'),
      w('un pantalon', 'trousers', 'pantalon'), w('les chaussettes', 'the socks', 'chaussettes'), w('la neige', 'the snow', 'neige'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'It’s cold, and I’m cold' },
    { k: 'p', text: 'For the weather, French says *il fait*. Rain and snow have their own verbs.' },
    phrases(s('Il **fait** froid.', 'It’s cold.', 'f2'), s('Il **fait** beau.', 'The weather is fine.'), s('Il **neige**.', 'It’s snowing.'), s('Il **pleut**.', 'It’s raining.')),
    { k: 'p', text: 'And what you feel, you *have*: *j’ai froid*, I am cold; *j’ai faim*, I am hungry. The verb is *avoir*. Your age works the same way.' },
    { k: 'table', ink: 'm1', cols: ['', 'avoir', 'to have'], rows: [
      ['j’', '|ai|', 'I have|'], ['tu', '|as|', 'you have|'], ['il, elle', '|a|', 'he has, she has|'], ['nous', '|avons|', 'we have|'], ['vous', '|avez|', 'you have|'], ['ils, elles', '|ont|', 'they have|'],
    ] },
    phrases(s('J’**ai** vingt-huit ans.', 'I’m twenty-eight.')),
  ],
  ex1: {
    kind: 'cross', title: 'Je suis ou j’ai ?', how: 'One of the two is wrong. Cross it out.',
    items: [
      '[J’ai|Je suis|Cold is something you have in French.] froid.', 'Nadia [a|est|Age is counted in years that you have.] vingt-huit ans.', '[Je suis|J’ai|Where you are: être.] à Montréal.', 'Tu [as|es|Hunger is something you have: avoir faim.] faim ?',
      'Karim [est|a|What someone is like: être.] gentil.', 'Nous [avons|sommes|Thirst is something you have too: avoir soif.] soif.', 'Il [fait|est|The weather takes faire: il fait beau.] beau ce matin.', 'Vous [avez|êtes|You have a coat: avoir.] un manteau ?',
    ],
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'From zero to twenty' },
    { k: 'p', text: 'Touch a number to hear it. Learn them as you would learn a phone number: three or four at a time.' },
    tiles(7, [
      ['0', 'zéro'], ['1', 'un'], ['2', 'deux'], ['3', 'trois'], ['4', 'quatre'], ['5', 'cinq'], ['6', 'six'], ['7', 'sept'], ['8', 'huit'], ['9', 'neuf'], ['10', 'dix'], ['11', 'onze'], ['12', 'douze'], ['13', 'treize'],
      ['14', 'quatorze'], ['15', 'quinze'], ['16', 'seize'], ['17', 'dix-sept'], ['18', 'dix-huit'], ['19', 'dix-neuf'], ['20', 'vingt'],
    ]),
    { k: 'p', text: 'From eleven to sixteen, each has its own name. Then French starts to add: *dix-sept* is ten-seven, *dix-huit* ten-eight, *dix-neuf* ten-nine.' },
    { k: 'p', text: 'In winter you need one more word, *moins*, for below zero: *moins vingt*. And clothes that come in pairs are plural: *des gants*, *des bottes*. But *un pantalon* is only one.' },
    { k: 'note', text: 'Every weather bulletin gives two figures: the temperature, and what it feels like with the wind. Believe the second one.' },
  ],
  ex2: {
    kind: 'type', title: 'La température', how: 'Write the number in letters.',
    items: [
      { q: 'Il fait moins ___.', verb: '5', answers: ['cinq'], why: 'Five: *cinq*. The *q* is heard, like a *k*.' }, { q: 'Il fait moins ___.', verb: '8', answers: ['huit'], why: 'Eight: *huit*.' },
      { q: 'Il fait moins ___.', verb: '12', answers: ['douze'], why: 'Twelve: *douze*, as in a dozen.' }, { q: 'Il fait moins ___.', verb: '15', answers: ['quinze'], why: 'Fifteen: *quinze*.' },
      { q: 'Il fait moins ___.', verb: '17', answers: ['dix-sept', 'dix sept'], why: 'Ten-seven: *dix-sept*.' }, { q: 'Il fait moins ___.', verb: '20', answers: ['vingt'], why: 'Twenty: *vingt*. The *g* and the *t* are silent.' },
      { q: 'Il fait ___ degrés.', verb: '4', answers: ['quatre'], why: 'Four: *quatre*. Almost spring!' }, { q: 'Il fait ___ degré.', verb: '1', answers: ['un'], why: 'One: *un*, and *degré* takes no *s*.' },
    ],
  },
  ear: [
    hear(s('Il neige.', 'It’s snowing.'), '#neige', '#pluie', '#matin'),
    hear(s('des bottes', 'boots'), '#bottes', '#gants', '#chaussettes'),
    hear(s('Oui, moins vingt !', 'Yes, minus twenty!', 'm'), '−20°', '−12°', '20°'),
    hear(s('J’ai dix ans.', 'I’m ten years old.'), '10', '6', '12'),
    hear(s('une écharpe', 'a scarf'), '#echarpe', '#tuque', '#pull'),
    hear(s('Il fait très chaud !', 'It’s very hot!', 'm'), 'It’s very hot', 'It’s very cold', 'It’s windy'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'The weather for Saturday' },
    { k: 'text', look: 'doc', label: 'Météo : samedi 6 février', paras: [
      [['Bonjour !', 'Hello!'], ['Ce matin, il neige à Montréal et il fait moins quinze.', 'This morning, it is snowing in Montréal and it is minus fifteen.'], ['Cet après-midi, il fait beau, mais il fait très froid : moins dix-huit.', 'This afternoon, it is fine, but it is very cold: minus eighteen.']],
      [['Ce soir, il fait moins vingt.', 'Tonight, it is minus twenty.'], ['Mettez un manteau, une tuque et des gants !', 'Put on a coat, a woolly hat and gloves!']],
    ] },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia', paras: [
      [['J’ai un manteau jaune.', 'I have a yellow coat.'], ['J’ai aussi une tuque, une écharpe et des gants.', 'I also have a woolly hat, a scarf and gloves.'], ['Karim a deux pulls et trois écharpes.', 'Karim has two jumpers and three scarves.'], ['Et nous avons froid !', 'And we are cold!']],
    ] },
  ],
  ex3: {
    kind: 'choose', title: 'Avez-vous bien lu ?', how: 'Read the bulletin and the notebook again, then choose.',
    items: [
      { q: 'What is the weather like on Saturday morning?', options: [{ text: 'It is snowing.', why: '*Ce matin, il neige.*', ok: true }, { text: 'It is raining.', why: 'Rain is *il pleut*. The bulletin says *il neige*.' }, { text: 'It is fine.', why: '*Il fait beau*, but only in the afternoon.' }] },
      { q: 'How cold is it in the afternoon?', options: [{ text: '−15', why: '*Moins quinze* is for the morning.' }, { text: '−18', why: '*Moins dix-huit*: ten-eight.', ok: true }, { text: '−20', why: '*Moins vingt* is for the evening.' }] },
      { q: '*Mettez une tuque !* What is it?', options: [{ text: 'It tells you what to put on.', why: '*Mettez*: put on.', ok: true }, { text: 'It asks what you are wearing.', why: 'There is no question here, but an order.' }, { text: 'It says what is on sale.', why: 'The shop was on the page before.' }] },
      { q: 'How many scarves does Karim have?', options: [{ text: 'Two', why: 'Two jumpers: *deux pulls*.' }, { text: 'Three', why: '*Trois écharpes*.', ok: true }, { text: 'One', why: 'It is Nadia who has one: *une écharpe*.' }] },
      { q: 'How do Nadia and Karim feel?', options: [{ text: 'Cold', why: '*Nous avons froid*: we have cold.', ok: true }, { text: 'Hungry', why: 'Hungry would be *nous avons faim*.' }, { text: 'Warm', why: 'Warm would be *nous avons chaud*.' }] },
    ],
  },
  mission: mission('dress', 'Habillez Nadia', 'She says where she is cold. Give her what she needs.', {
    rounds: [
      { ...w('un pull', 'a jumper', 'pull'), need: 'J’ai un peu froid.', needEn: 'I’m a little cold. (Under the coat, first.)' },
      { ...w('un manteau', 'a coat', 'manteau'), need: 'Il fait moins vingt !', needEn: 'It’s minus twenty!' },
      { ...w('des bottes', 'boots', 'bottes'), need: 'J’ai froid aux pieds.', needEn: 'My feet are cold.' },
      { ...w('des gants', 'gloves', 'gants'), need: 'J’ai froid aux mains.', needEn: 'My hands are cold.' },
      { ...w('une écharpe', 'a scarf', 'echarpe'), need: 'J’ai froid au cou.', needEn: 'My neck is cold.' },
      { ...w('une tuque', 'a woolly hat', 'tuque'), need: 'J’ai froid à la tête.', needEn: 'My head is cold.' },
    ],
  }),
  letter: ['En hiver, il fait très froid ici. Moi, j’ai un gros manteau rouge.', 'In winter, it is very cold here. I have a big red coat.'],
});

export const MARS = month('mars', {
  line: 'Je voudrais un café.',
  story: 'Emma’s café, on the corner of the street. The first order is the hardest.',
  scene: {
    fr: 'Au café d’Emma', en: 'Nadia has rehearsed her sentence all the way down the street.', back: 'mars', cast: ['nadia', 'emma'],
    lines: [
      l('emma', 'Bonjour ! Qu’est-ce que je vous sers ?', 'Hello! What can I get you?'),
      l('nadia', 'Bonjour, je voudrais un café et un croissant, s’il vous plaît.', 'Hello, I’d like a coffee and a croissant, please.'),
      l('emma', 'Voilà. Et avec ceci ?', 'Here you are. Anything else?'),
      l('nadia', 'C’est tout, merci. Ça fait combien ?', 'That’s all, thank you. How much is that?'),
      l('emma', 'Alors, ça fait sept dollars cinquante.', 'So, that’s seven dollars fifty.'),
      l('nadia', 'Je peux payer par carte ?', 'Can I pay by card?'),
      l('emma', 'Bien sûr !', 'Of course!'),
      l('nadia', 'C’est très bon !', 'It’s very good!'),
      l('emma', 'Merci, ça me fait plaisir. Bonne journée !', 'Thank you, I’m glad. Have a nice day!'),
    ],
  },
  words: {
    fr: 'Sur la table', en: 'On the table, at Emma’s. Look at the little word in front: *un* or *une*, *le* or *la*.',
    words: [
      w('un café', 'a coffee', 'cafe'), w('un thé', 'a tea', 'the'), w('un jus', 'a juice', 'jus'),
      w('un croissant', 'a croissant', 'croissant'), w('le gâteau', 'the cake', 'gateau'), w('le sucre', 'the sugar', 'sucre'),
      w('une tasse', 'a cup', 'tasse'), w('la table', 'the table', 'table'), w('l’addition', 'the bill', 'addition', 'L’addition'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'Everything is *un* or *une*' },
    { k: 'p', text: 'Every French noun belongs to one of two families, masculine or feminine. A coffee is *un café*, a cup is *une tasse*. There is no reason in the thing itself, so learn the little word together with the noun.' },
    { k: 'table', ink: 'm1', cols: ['', 'masculine', 'feminine', 'several'], rows: [['a, some', '|un| café', '|une| tasse', '|des| croissants'], ['the', '|le| café', '|la| tasse', '|les| croissants'], ['the + vowel', '|l’|hiver', '|l’|addition', '|les| oranges']] },
    { k: 'p', text: 'To ask for something, *je voudrais* is the polite way. It works in every shop.' },
    phrases(s('**Je voudrais** un café.', 'I’d like a coffee.'), s('**Je voudrais** un verre d’eau.', 'I’d like a glass of water.'), s('L’addition, **s’il vous plaît**.', 'The bill, please.')),
    { k: 'note', text: 'Pointing with a finger is allowed: « Je voudrais ça, s’il vous plaît. »' },
  ],
  ex1: {
    kind: 'sort', title: 'Un ou une ?', how: 'Put each word with its family.', trays: ['un', 'une'], fr: true,
    cards: [
      { front: 'café', back: 'un café', tray: 0, why: 'Drinks are often masculine: *un café, un thé, un jus*.' }, { front: 'tasse', back: 'une tasse', tray: 1, why: 'Many words in *-sse* are feminine.' },
      { front: 'croissant', back: 'un croissant', tray: 0, why: 'Words in *-ant* are nearly always masculine.' }, { front: 'addition', back: 'une addition', tray: 1, why: 'Words in *-tion* are feminine, nearly all of them.' },
      { front: 'gâteau', back: 'un gâteau', tray: 0, why: 'Words in *-eau* are nearly always masculine: *un gâteau, un manteau*.' }, { front: 'table', back: 'une table', tray: 1, why: '*Une table*. This one is learnt by heart.' },
      { front: 'manteau', back: 'un manteau', tray: 0, why: 'Another word in *-eau*.' }, { front: 'valise', back: 'une valise', tray: 1, why: '*Une valise*, *une chemise*: words in *-ise* are feminine.' },
      { front: 'voisine', back: 'une voisine', tray: 1, why: 'A woman: *une voisine*. A man: *un voisin*.' }, { front: 'jus', back: 'un jus', tray: 0, why: '*Un jus*, and the *s* is silent.' },
    ],
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'Prices, and three strange numbers' },
    { k: 'p', text: 'After twenty, you add: *vingt-deux*, *trente-cinq*. Touch the tens to hear them.' },
    tiles(5, [['20', 'vingt'], ['30', 'trente'], ['40', 'quarante'], ['50', 'cinquante'], ['60', 'soixante'], ['70', 'soixante-dix'], ['80', 'quatre-vingts'], ['90', 'quatre-vingt-dix'], ['100', 'cent']]),
    { k: 'p', text: 'At seventy, French begins to do sums. *Soixante-dix* is sixty-ten, *quatre-vingts* is four twenties, *quatre-vingt-dix* is four twenties and ten. So 75 is *soixante-quinze*, and 99 *quatre-vingt-dix-neuf*.' },
    { k: 'p', text: 'In a price, the word *dollars* goes in the middle: *trois dollars vingt-cinq*.' },
    phrases(s('Ça fait **combien** ?', 'How much is it?'), s('C’est **onze** dollars.', 'It’s eleven dollars.', 'm'), s('**Quatre-vingt-neuf** dollars.', 'Eighty-nine dollars.', 'm')),
    { k: 'note', text: 'In the street you will also hear « piastres » for dollars, and « cennes » for cents.' },
  ],
  ex2: {
    kind: 'pick', title: 'Combien ?', how: 'Read the price, then choose how it is said.',
    cards: [
      { front: '3,25 $', options: ['trois dollars vingt-cinq', 'treize dollars vingt-cinq', 'trois dollars cinquante'], ok: 0, why: '*Trois dollars vingt-cinq*: the cents come after the word.' },
      { front: '7,50 $', options: ['six dollars cinquante', 'sept dollars cinquante', 'sept dollars quinze'], ok: 1, why: '*Cinquante*: 50. *Quinze* is 15.' },
      { front: '16 $', options: ['six dollars', 'soixante dollars', 'seize dollars'], ok: 2, why: '*Seize* is 16, *soixante* is 60.' },
      { front: '30 $', options: ['treize dollars', 'trente dollars', 'trois dollars'], ok: 1, why: '*Trente* is 30, *treize* is 13. Listen well to the end.' },
      { front: '70 $', options: ['soixante-dix dollars', 'soixante-six dollars', 'cent dix dollars'], ok: 0, why: 'Sixty-ten: *soixante-dix*.' },
      { front: '80 $', options: ['quarante dollars', 'quatre-vingt-dix dollars', 'quatre-vingts dollars'], ok: 2, why: 'Four twenties: *quatre-vingts*.' },
      { front: '75 $', options: ['soixante-cinq dollars', 'soixante-quinze dollars', 'soixante-dix dollars'], ok: 1, why: 'Sixty and fifteen: *soixante-quinze*.' },
      { front: '92 $', options: ['quatre-vingt-douze dollars', 'quatre-vingt-deux dollars', 'soixante-douze dollars'], ok: 0, why: 'Four twenties and twelve: *quatre-vingt-douze*.' },
    ],
  },
  ear: [
    hear(s('Je voudrais un café.', 'I’d like a coffee.'), '#cafe', '#jus', '#gateau'),
    hear(s('Oui, je prends un thé.', 'Yes, I’ll have a tea.', 'f2'), '#the', '#eau', '#cafe'),
    hear(s('C’est onze dollars.', 'It’s eleven dollars.', 'm'), '11 $', '6 $', '16 $'),
    hear(s('Avec du sucre ?', 'With sugar?'), '#sucre', '#croissant', '#tasse'),
    hear(s('Quatre-vingt-neuf dollars.', 'Eighty-nine dollars.', 'm'), '89 $', '49 $', '80 $'),
    hear(s('L’addition, s’il vous plaît.', 'The bill, please.'), '#addition', '#table', '#gateau'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'Coffee, on the corner' },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia, mars', paras: [
      [['Le café d’Emma est dans ma rue.', 'Emma’s café is in my street.'], ['Le samedi, j’ai une table à la fenêtre.', 'On Saturdays, I have a table by the window.'], ['Je regarde la neige et les manteaux.', 'I watch the snow and the coats.']],
      [['Un café, c’est 3,25 $.', 'A coffee is $3.25.'], ['Un croissant, c’est 4,25 $.', 'A croissant is $4.25.'], ['Ça fait 7,50 $.', 'That makes $7.50.'], ['Le croissant est très bon !', 'The croissant is very good!']],
      [['Emma dit : « Et avec ceci ? »', 'Emma says: “Anything else?”'], ['Je dis : « C’est tout, merci. »', 'I say: “That’s all, thank you.”'], ['Et voilà, je parle français.', 'And there we are, I speak French.']],
    ] },
  ],
  ex3: {
    kind: 'steps', title: 'Un thé, s’il vous plaît', how: 'Put the conversation back in order.',
    lines: [
      { text: 'Bonjour ! Qu’est-ce que je vous sers ?', why: 'Emma greets you, and asks what you want.' }, { text: 'Bonjour, je voudrais un thé, s’il vous plaît.', why: 'A greeting first, then the order.' },
      { text: 'Voilà. Et avec ceci ?', why: 'The tea is there. Anything else?' }, { text: 'C’est tout, merci. Ça fait combien ?', why: 'Nothing else: you ask for the price.' },
      { text: 'Trois dollars cinquante, s’il vous plaît.', why: 'The price.' }, { text: 'Voilà. Bonne journée !', why: 'You pay, and say goodbye.' },
    ],
  },
  mission: mission('till', 'À la caisse', 'Listen to the price, and put the right money on the counter.', {
    rounds: [
      { ...s('Voilà, c’est trois dollars soixante-quinze.', 'Here you are, that’s three dollars seventy-five.', 'f2'), amount: 375 }, { ...s('Voilà. Ça fait six dollars vingt-cinq.', 'Here you are. That’s six dollars twenty-five.', 'f2'), amount: 625 },
      { ...s('C’est onze dollars.', 'It’s eleven dollars.', 'm'), amount: 1100 }, { ...s('Alors, ça fait sept dollars cinquante.', 'So, that’s seven dollars fifty.', 'f2'), amount: 750 },
      { ...s('Ça fait trente-sept dollars cinquante.', 'That’s thirty-seven dollars fifty.', 'f2'), amount: 3750 },
    ],
  }),
  letter: ['Le café d’Emma est bon. Un café au lait et un croissant, s’il vous plaît !', 'Emma’s café is good. A coffee with milk and a croissant, please!'],
});
