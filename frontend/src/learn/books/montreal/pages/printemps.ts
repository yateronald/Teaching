// April, May, June.
import { hear, l, mission, month, phrases, s, tiles, w } from './make';

export const AVRIL = month('avril', {
  line: 'Est-ce que c’est loin ?',
  story: 'The snow is melting at last. Nadia wants to see the museum, and her phone has just died.',
  scene: {
    fr: 'Au coin de la rue', en: 'On a street corner, Nadia stops the first person who does not look busy.', back: 'avril', cast: ['nadia', 'passant'],
    lines: [
      l('nadia', 'Excusez-moi, monsieur, je cherche le musée des Beaux-Arts.', 'Excuse me, sir, I’m looking for the Museum of Fine Arts.'),
      l('passant', 'Allez tout droit, puis prenez la première rue à gauche.', 'Go straight on, then take the first street on the left.'),
      l('nadia', 'Est-ce que c’est loin ?', 'Is it far?'),
      l('passant', 'En fait, c’est à cinq minutes.', 'Actually, it’s five minutes away.'),
      l('nadia', 'Merci, monsieur. Au revoir.', 'Thank you, sir. Goodbye.'),
      l('passant', 'Je vous en prie, madame.', 'You’re welcome, madam.'),
    ],
  },
  words: {
    fr: 'Dans le quartier', en: 'In the neighbourhood. Which of these do you have in your street?',
    words: [
      w('le bus', 'the bus', 'bus'), w('le métro', 'the metro', 'metro'), w('un arrêt', 'a stop', 'arret'),
      w('la banque', 'the bank', 'banque'), w('la pharmacie', 'the pharmacy', 'pharmacie'), w('la poste', 'the post office', 'poste'),
      w('le musée', 'the museum', 'musee'), w('le marché', 'the market', 'marche'), w('le pont', 'the bridge', 'pont'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'I am going to the…' },
    { k: 'p', text: '*Aller* is to go. It is irregular, and you will need it every day.' },
    { k: 'table', ink: 'm2', cols: ['', 'aller', 'to go'], rows: [
      ['je', '|vais|', 'I go|'], ['tu', '|vas|', 'you go|'], ['il, elle', '|va|', 'he goes, she goes|'], ['nous', '|allons|', 'we go|'], ['vous', '|allez|', 'you go|'], ['ils, elles', '|vont|', 'they go|'],
    ] },
    { k: 'p', text: 'Then comes *à*, to. In front of *le* and *les*, the two words melt into one.' },
    { k: 'table', ink: 'm2', cols: ['the place', 'I’m going to it', ''], rows: [
      ['le marché', 'je vais |au| marché', 'à + le|'], ['la poste', 'je vais |à la| poste', 'no change|'], ['l’hôpital', 'je vais |à l’|hôpital', 'no change|'], ['les toilettes', 'je vais |aux| toilettes', 'à + les|'],
    ] },
    phrases(s('Je vais **au** bureau.', 'I’m going to the office.'), s('Je vais **à la** poste.', 'I’m going to the post office.')),
  ],
  ex1: {
    kind: 'pick', title: 'Au, à la, à l’, aux', how: 'Where is everyone going? Choose the right little word.', same: true,
    cards: ([
      ['Je vais ___ musée.', 0, '*Le musée*: à + le gives *au*.'], ['Tu vas ___ pharmacie ?', 1, '*La pharmacie*: *à la* does not change.'], ['Karim va ___ marché.', 0, '*Le marché*: *au marché*.'], ['Nous allons ___ école.', 2, '*École* begins with a vowel: *à l’école*.'],
      ['Vous allez ___ gare ?', 1, '*La gare*: *à la gare*.'], ['Je vais ___ toilettes.', 3, '*Les toilettes*: à + les gives *aux*.'], ['Elle va ___ hôpital.', 2, 'The *h* is silent, so it counts as a vowel: *à l’hôpital*.'], ['Emma va ___ travail.', 0, '*Le travail*: *au travail*.'],
    ] as const).map(([front, ok, why]) => ({ front, options: ['au', 'à la', 'à l’', 'aux'], ok, why })),
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'Six words to cross a town' },
    { k: 'p', text: 'Directions are always the same few pieces. When you hear them, do not try to catch every word: catch these.' },
    phrases(
      s('Continuez **tout droit**.', 'Go straight on.'), s('Tournez **à gauche**.', 'Turn left.'), s('Prenez la première rue **à droite**.', 'Take the first street on the right.', 'm'),
      s('Allez tout droit **jusqu’au** pont.', 'Go straight on as far as the bridge.'), s('C’est **à côté de** la banque.', 'It’s next to the bank.', 'f2'), s('C’est **à dix minutes** à pied.', 'It’s ten minutes away on foot.'),
    ),
    { k: 'p', text: 'Streets are counted: *la première*, *la deuxième*, *la troisième*. To ask, two sentences are enough: *Je cherche la gare* and *Où est la gare ?* Say *excusez-moi* first, always.' },
    { k: 'note', text: 'Tout droit: straight on. À droite: to the right. One T changes the whole walk.' },
  ],
  ex2: {
    kind: 'match', title: 'Dans quelle direction ?', how: 'Touch a sentence, then what it means.', start: 'Start with the French on the left, then its meaning on the right.', en: true, wide: true,
    pairs: [
      { left: 'Allez tout droit.', right: 'Go straight on.', why: '*Tout droit*, with a *t* that you hear: straight on.' },
      { left: 'Tournez à droite.', right: 'Turn right.', why: '*À droite*: to the right.' },
      { left: 'Prenez la deuxième rue à gauche.', right: 'Take the second street on the left.', why: '*Deuxième*: second. *À gauche*: on the left.' },
      { left: 'C’est à côté de la poste.', right: 'It’s next to the post office.', why: '*À côté de*: next to.' },
      { left: 'Est-ce que c’est loin ?', right: 'Is it far?', why: '*Loin*: far. *Est-ce que* only says that a question is coming.' },
      { left: 'C’est à cinq minutes à pied.', right: 'It’s five minutes away on foot.', why: '*À pied*: on foot.' },
    ],
  },
  ear: [
    hear(s('Tournez à gauche.', 'Turn left.'), 'To the left', 'To the right', 'Straight on'),
    hear(s('Je prends le métro.', 'I take the metro.'), '#metro', '#bus', '#pont'),
    hear(s('Continuez tout droit.', 'Go straight on.'), 'Straight on', 'To the right', 'To the left'),
    hear(s('C’est à côté de la banque.', 'It’s next to the bank.', 'f2'), '#banque', '#poste', '#pharmacie'),
    hear(s('C’est à dix minutes à pied.', 'It’s ten minutes away on foot.'), 'Ten minutes on foot', 'Six minutes on foot', 'Ten minutes by bus'),
    hear(s('Je vais à la poste.', 'I’m going to the post office.'), '#poste', '#musee', '#marche'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'Lost, then found' },
    { k: 'text', look: 'doc', label: 'Un message de Karim', paras: [
      [['Salut Nadia !', 'Hi Nadia!'], ['Pour aller au musée, prends le métro.', 'To get to the museum, take the metro.'], ['Après, va tout droit et prends la deuxième rue à gauche.', 'Then go straight on and take the second street on the left.'], ['Le musée est à côté du parc.', 'The museum is next to the park.'], ['Bonne visite !', 'Enjoy your visit!']],
    ] },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia, avril', paras: [
      [['Je suis au coin de la rue, et mon téléphone est mort.', 'I’m on the street corner, and my phone is dead.'], ['Je demande à un monsieur.', 'I ask a gentleman.'], ['Il parle vite !', 'He speaks fast!'], ['Je dis : « Vous pouvez répéter, s’il vous plaît ? »', 'I say: “Can you repeat that, please?”'], ['Il répète.', 'He repeats it.']],
      [['Je vais tout droit, je tourne à gauche…', 'I go straight on, I turn left…'], ['Et voilà : le musée !', 'And there it is: the museum!'], ['Je suis très contente.', 'I’m very happy.']],
    ] },
  ],
  ex3: {
    kind: 'choose', title: 'Avez-vous bien lu ?', how: 'Read the two texts again, then choose.',
    items: [
      { q: 'How should Nadia go to the museum?', options: [{ text: 'By bus', why: 'Karim writes *prends le métro*.' }, { text: 'By metro, then on foot', why: '*Prends le métro. Après, va tout droit…*', ok: true }, { text: 'In Karim’s car', why: 'There is no car in the message.' }] },
      { q: 'Which street should she take?', options: [{ text: 'The first on the left', why: 'That is what the gentleman of the scene said. Karim writes *la deuxième*.' }, { text: 'The second on the right', why: '*À gauche* is on the left.' }, { text: 'The second on the left', why: '*La deuxième rue à gauche*.', ok: true }] },
      { q: 'What is beside the museum?', options: [{ text: 'A park', why: '*À côté du parc*.', ok: true }, { text: 'A bank', why: 'The bank was on another page.' }, { text: 'A bridge', why: 'No *pont* here.' }] },
      { q: 'What does Nadia ask the gentleman?', options: [{ text: 'To come with her', why: 'She only asks for his words again.' }, { text: 'To say it again', why: '*Vous pouvez répéter ?* Keep this sentence: it works everywhere.', ok: true }, { text: 'To speak English', why: 'Not this time!' }] },
      { q: '*Mon téléphone est mort.* What has happened?', options: [{ text: 'The battery is empty.', why: 'People say that a phone is dead in French too.', ok: true }, { text: 'She has lost it.', why: 'Lost would be *perdu*.' }, { text: 'Someone has called her.', why: 'Nobody can: it is *mort*, dead.' }] },
    ],
  },
  mission: mission('map', 'Trouvez le chemin', 'Listen to the directions, start from the metro, and touch the right place.', {
    rounds: [
      { ...s('Prenez la première rue à droite.', 'Take the first street on the right.', 'm'), to: 'poste', place: 'la poste' },
      { ...s('Tout droit, puis la première à gauche.', 'Straight on, then the first on the left.'), to: 'pharmacie', place: 'la pharmacie' },
      { ...s('Allez tout droit jusqu’au pont.', 'Go straight on as far as the bridge.'), to: 'pont', place: 'le pont' },
      { ...s('Prenez la deuxième rue à droite.', 'Take the second street on the right.'), to: 'marche', place: 'le marché' },
      { ...s('C’est à côté de la banque.', 'It’s next to the bank.', 'f2'), to: 'cafe', place: 'le café' },
      { ...s('Tournez à gauche juste après la banque.', 'Turn left just after the bank.'), to: 'musee', place: 'le musée' },
    ],
  }),
  letter: ['Pour aller au marché, c’est tout droit, puis à gauche.', 'To go to the market, it’s straight on, then left.'],
});

export const MAI = month('mai', {
  line: 'Je suis en retard.',
  story: 'Spring has come, the balconies have flowers again. The alarm clock did its work, and Nadia went back to sleep.',
  scene: {
    fr: 'Dans l’escalier', en: 'Eight in the morning. Nadia is running down the stairs, a shoe in her hand.', back: 'mai', cast: ['nadia', 'karim'],
    lines: [
      l('karim', 'Bonjour Nadia ! Ça va ?', 'Good morning, Nadia! How are you?'),
      l('nadia', 'Je suis en retard.', 'I’m late.'),
      l('karim', 'Il est huit heures.', 'It’s eight o’clock.'),
      l('karim', 'Tu viens samedi soir ?', 'Are you coming on Saturday evening?'),
      l('nadia', 'Samedi ? C’est à quelle heure ?', 'Saturday? What time is it?'),
      l('karim', 'Vingt heures, ça te va ?', 'Eight in the evening, is that all right?'),
      l('nadia', 'Samedi, parfait !', 'Saturday, perfect!'),
      l('karim', 'Super ! À samedi !', 'Great! See you on Saturday!'),
      l('nadia', 'Bonne journée ! À samedi !', 'Have a nice day! See you on Saturday!'),
    ],
  },
  words: {
    fr: 'Une journée', en: 'A day, from the alarm clock to the night.',
    words: [
      w('le réveil', 'the alarm clock', 'reveil'), w('la douche', 'the shower', 'douche'), w('le petit-déjeuner', 'breakfast', 'dejeuner'),
      w('le travail', 'work', 'travail'), w('la montre', 'the watch', 'montre'), w('le matin', 'the morning', 'matin'),
      w('l’après-midi', 'the afternoon', 'apresmidi'), w('le soir', 'the evening', 'soir'), w('la nuit', 'the night', 'nuit'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'What time is it?' },
    { k: 'p', text: 'The hour comes first, then the word *heures*, then what is left. After the half, French counts down to the next hour.' },
    { k: 'grid', cols: ['', 'how it is said'], widths: '5em 1fr', rows: [
      ['8 h', ['Il est huit heures.', 'eight o’clock']], ['8 h 15', ['Il est huit heures **et quart**.', 'and a quarter']], ['8 h 30', ['Il est huit heures **et demie**.', 'and a half']], ['8 h 45', ['Il est neuf heures **moins le quart**.', 'nine, less a quarter']], ['8 h 50', ['Il est neuf heures **moins dix**.', 'nine, less ten']],
    ], inks: ['m2', 'm2', 'm2', 'm2', 'm2'] },
    { k: 'p', text: 'Noon is *midi* and midnight *minuit*, with no number at all. To say when something happens, add *à*:' },
    phrases(s('Il est **midi et demi**.', 'It’s half past twelve.'), s('Le train part **à dix heures**.', 'The train leaves at ten.')),
    { k: 'note', text: 'Trains, doctors and Karim use twenty-four hours: vingt heures is eight in the evening.' },
  ],
  ex1: {
    kind: 'pick', title: 'Quelle heure est-il ?', how: 'Read the time, then choose how it is said.',
    cards: [
      { front: '7 h 30', options: ['sept heures et demie', 'sept heures et quart', 'huit heures et demie'], ok: 0, why: '*Et demie*: and a half.' },
      { front: '9 h 15', options: ['neuf heures moins le quart', 'neuf heures et demie', 'neuf heures et quart'], ok: 2, why: '*Et quart*: a quarter past.' },
      { front: '8 h 45', options: ['huit heures et quart', 'neuf heures moins le quart', 'neuf heures et quart'], ok: 1, why: 'Nine, less a quarter.' },
      { front: '12 h', options: ['midi', 'minuit', 'deux heures'], ok: 0, why: '*Midi* in the day, *minuit* at night.' },
      { front: '10 h 50', options: ['dix heures moins dix', 'onze heures dix', 'onze heures moins dix'], ok: 2, why: 'Ten minutes before eleven: *onze heures moins dix*.' },
      { front: '3 h 20', options: ['treize heures vingt', 'trois heures vingt', 'trois heures et quart'], ok: 1, why: 'The minutes simply follow: *trois heures vingt*.' },
      { front: '20 h', options: ['deux heures', 'dix heures du soir', 'huit heures du soir'], ok: 2, why: '*Vingt heures*, or *huit heures du soir*.' },
      { front: '11 h 55', options: ['midi moins cinq', 'midi cinq', 'onze heures moins cinq'], ok: 0, why: 'Five minutes before noon: *midi moins cinq*.' },
    ],
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'One verb, a thousand verbs' },
    { k: 'p', text: 'Most French verbs end in *-er*, and nearly all of them work like this one. Take *-er* away, and add:' },
    { k: 'table', ink: 'm2', cols: ['', 'travailler', 'to work'], rows: [
      ['je', 'travaill|e|', 'I work|'], ['tu', 'travaill|es|', 'you work|'], ['il, elle', 'travaill|e|', 'he works, she works|'], ['nous', 'travaill|ons|', 'we work|'], ['vous', 'travaill|ez|', 'you work|'], ['ils, elles', 'travaill|ent|', 'they work|'],
    ] },
    { k: 'p', text: 'You do not hear *-e*, *-es* and *-ent*. So *je*, *tu*, *il* and *ils* sound just the same.' },
    phrases(s('Je **travaille** le jeudi.', 'I work on Thursdays.'), s('Nous **commençons** à huit heures.', 'We start at eight.')),
    { k: 'p', text: '*Le jeudi* is every Thursday. The days take no capital letter:' },
    tiles(7, [['L', 'lundi', 'Monday'], ['M', 'mardi', 'Tuesday'], ['M', 'mercredi', 'Wednesday'], ['J', 'jeudi', 'Thursday'], ['V', 'vendredi', 'Friday'], ['S', 'samedi', 'Saturday'], ['D', 'dimanche', 'Sunday']]),
  ],
  ex2: {
    kind: 'type', title: 'Le bon verbe', how: 'Write the verb with its ending.',
    items: [
      { q: 'Je ___ à huit heures.', verb: 'commencer', answers: ['commence'], why: 'With *je*: *-e*.' }, { q: 'Tu ___ le samedi ?', verb: 'travailler', answers: ['travailles'], why: 'With *tu*, there is always an *s*, even if nobody hears it.' },
      { q: 'Nadia ___ français avec Karim.', verb: 'parler', answers: ['parle'], why: 'Nadia is *elle*: *-e*.' }, { q: 'Vous ___ la radio ?', verb: 'écouter', answers: ['écoutez'], why: 'With *vous*: *-ez*.' },
      { q: 'Nous ___ à midi.', verb: 'manger', answers: ['mangeons'], why: '*Mangeons* keeps its *e*, so that the *g* stays soft.' }, { q: 'Les voisins ___ au premier étage.', verb: 'habiter', answers: ['habitent'], why: 'Several neighbours: *-ent*, which is silent.' },
      { q: 'Karim ___ le café d’Emma.', verb: 'aimer', answers: ['aime'], why: 'Karim is *il*: *-e*.' }, { q: 'Elles ___ un film.', verb: 'regarder', answers: ['regardent'], why: '*Elles* is plural: *-ent*.' },
    ],
  },
  ear: [
    hear(s('Il est huit heures et demie.', 'It’s half past eight.'), '8 h 30', '8 h 15', '9 h 30'),
    hear(s('Je travaille le jeudi.', 'I work on Thursdays.'), 'On Thursdays', 'On Mondays', 'On Saturdays'),
    hear(s('Le train part à dix heures.', 'The train leaves at ten.'), '10 h', '6 h', '2 h'),
    hear(s('Il est neuf heures moins cinq.', 'It’s five to nine.', 'm'), '8 h 55', '9 h 05', '8 h 45'),
    hear(s('Je mange à midi.', 'I eat at noon.', 'm'), 'At noon', 'At midnight', 'At ten o’clock'),
    hear(s('À dix-huit heures.', 'At six in the evening.'), '18 h', '8 h', '10 h'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'A day in May' },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia, mai', paras: [
      [['Je me lève à sept heures.', 'I get up at seven.'], ['Je prends une douche, puis je mange un croissant.', 'I have a shower, then I eat a croissant.'], ['À huit heures, je prends le métro.', 'At eight, I take the metro.']],
      [['De neuf heures à midi, j’ai un cours de français.', 'From nine to noon, I have a French class.'], ['Nous sommes douze : trois Ukrainiens, deux Chinoises, un Brésilien…', 'There are twelve of us: three Ukrainians, two Chinese women, a Brazilian…'], ['Nous parlons beaucoup !', 'We talk a lot!']],
      [['L’après-midi, je cherche du travail.', 'In the afternoon, I look for work.'], ['À dix-huit heures, je téléphone à ma mère.', 'At six in the evening, I phone my mother.'], ['À Lagos, il est vingt-trois heures.', 'In Lagos, it is eleven at night.'], ['Elle est au lit, mais elle répond toujours.', 'She is in bed, but she always answers.']],
    ] },
    { k: 'note', text: 'Je me lève: I get up. This little me will come back later. Learn it whole for now.' },
  ],
  ex3: {
    kind: 'match', title: 'La journée de Nadia', how: 'Touch a time, then what Nadia does.', start: 'Start with a time on the left, then what happens on the right.',
    pairs: [
      { left: '7 h', right: 'Elle se lève.', why: '*Je me lève à sept heures.*' }, { left: '8 h', right: 'Elle prend le métro.', why: '*À huit heures, je prends le métro.*' }, { left: '9 h', right: 'Le cours commence.', why: '*De neuf heures à midi, j’ai un cours.*' },
      { left: '12 h', right: 'Le cours finit.', why: '*…à midi*: twelve o’clock.' }, { left: '15 h', right: 'Elle cherche du travail.', why: 'Three in the afternoon: *l’après-midi, je cherche du travail*.' }, { left: '18 h', right: 'Elle téléphone à sa mère.', why: '*À dix-huit heures*: six in the evening.' },
    ],
  },
  mission: mission('clock', 'Mettez-la à l’heure', 'Nadia’s old clock has stopped. Listen to the time, and set the hands.', {
    rounds: [
      { ...s('Il est huit heures et quart.', 'It’s a quarter past eight.'), h: 8, m: 15 }, { ...s('Il est sept heures et demie.', 'It’s half past seven.'), h: 7, m: 30 }, { ...s('Il est onze heures moins dix.', 'It’s ten to eleven.'), h: 10, m: 50 },
      { ...s('Il est midi et demi.', 'It’s half past twelve.'), h: 12, m: 30 }, { ...s('Il est neuf heures moins cinq.', 'It’s five to nine.', 'm'), h: 8, m: 55 },
    ],
  }),
  letter: ['Le samedi, à huit heures, j’achète des fleurs et je parle avec tout le monde.', 'On Saturdays, at eight o’clock, I buy flowers and I talk with everyone.'],
});

export const JUIN = month('juin', {
  line: 'J’ai une sœur et deux frères.',
  story: 'The evening before the 24th of June, Québec’s national holiday. The whole street is outside, and so are the family photos.',
  scene: {
    fr: 'Sur le balcon', en: 'On the balcony, between two songs. Karim has made mint tea.', back: 'juin', cast: ['nadia', 'karim'],
    lines: [
      l('karim', 'Tu as des frères ? J’en ai deux.', 'Do you have any brothers? I have two.'),
      l('nadia', 'J’ai une sœur et deux frères.', 'I have a sister and two brothers.'),
      l('nadia', 'Regarde, c’est ma famille pendant les vacances.', 'Look, it’s my family on holiday.'),
      l('karim', 'C’est qui, ce monsieur ? C’est ton mari, à côté de toi ?', 'Who’s this gentleman? Is it your husband, next to you?'),
      l('nadia', 'Non ! Je te présente mon frère.', 'No! Meet my brother.', 'non|Je te présente mon frère.'),
      l('karim', 'Quel âge a-t-il ?', 'How old is he?'),
      l('nadia', 'Mon frère est marié et il a trente-quatre ans.', 'My brother is married, and he’s thirty-four.'),
      l('karim', 'Ils sont adorables !', 'They’re adorable!'),
    ],
  },
  words: {
    fr: 'La famille', en: 'The family. One little trap: *la fille* is the daughter, and *une fille* is also a girl.',
    words: [
      w('les parents', 'the parents', 'parents'), w('la mère', 'the mother', 'mere'), w('le mari', 'the husband', 'mari'),
      w('le frère', 'the brother', 'frere'), w('la sœur', 'the sister', 'soeur'), w('le grand-père', 'the grandfather', 'grandpere'),
      w('les enfants', 'the children', 'enfants'), w('le fils', 'the son', 'fils'), w('la fille', 'the daughter', 'fille'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'My, your, his, her' },
    { k: 'p', text: 'The little word agrees with the person or the thing, not with its owner. *Sa sœur* is his sister, or her sister: only the story will tell.' },
    { k: 'table', ink: 'm2', cols: ['', 'le frère', 'la sœur', 'les parents'], rows: [
      ['my', '|mon| frère', '|ma| sœur', '|mes| parents'], ['your (tu)', '|ton| frère', '|ta| sœur', '|tes| parents'], ['his, her', '|son| frère', '|sa| sœur', '|ses| parents'],
      ['our', '|notre| frère', '|notre| sœur', '|nos| parents'], ['your (vous)', '|votre| frère', '|votre| sœur', '|vos| parents'], ['their', '|leur| frère', '|leur| sœur', '|leurs| parents'],
    ] },
    phrases(s('**Mon** père a soixante ans.', 'My father is sixty.'), s('**Ma** sœur s’appelle Inès.', 'My sister’s name is Inès.'), s('**Mes** parents parlent trop vite.', 'My parents talk too fast.')),
    { k: 'p', text: 'In front of a vowel, *ma* becomes *mon*, because it is easier to say: *mon amie Emma*, *mon adresse*.' },
  ],
  ex1: {
    kind: 'pick', title: 'Mon, ma ou mes ?', how: 'Nadia is talking about her own. Choose the right word.', same: true,
    cards: ([
      ['___ mère', 1, '*La mère*: *ma mère*.'], ['___ frères', 2, 'Two brothers: *mes frères*.'], ['___ père', 0, '*Le père*: *mon père*.'], ['___ enfants', 2, 'Several: *mes enfants*.'],
      ['___ amie Emma', 0, 'Emma is a woman, but *amie* begins with a vowel: *mon amie*.'], ['___ sœur', 1, '*La sœur*: *ma sœur*.'], ['___ parents', 2, 'Two parents: *mes parents*.'], ['___ adresse', 0, '*Une adresse*, with a vowel: *mon adresse*.'],
    ] as const).map(([front, ok, why]) => ({ front, options: ['mon', 'ma', 'mes'], ok, why })),
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'He is tall, she is tall' },
    { k: 'p', text: 'The word that describes also agrees. For a woman, add an *e*, and the last consonant wakes up: you do not hear the *d* of *grand*, you hear the one of *grande*.' },
    { k: 'table', ink: 'm2', cols: ['', 'il est…', 'elle est…'], rows: [
      ['tall', 'grand|', 'grand|e|'], ['short', 'petit|', 'petit|e|'], ['happy', 'content|', 'content|e|'], ['married', 'marié|', 'marié|e|'], ['kind', 'gentil|', 'gentil|le|'], ['young', 'jeune|', 'jeune|'],
    ] },
    phrases(s('Il est **grand**.', 'He is tall.'), s('Elle est **petite**.', 'She is short.'), s('Mon frère est très **gentil**.', 'My brother is very kind.')),
    { k: 'p', text: 'For several people, add an *s* that nobody hears: *mes frères sont grands*, *mes sœurs sont grandes*.' },
    { k: 'note', text: 'Marié and mariée sound exactly the same. Only the eye sees the E.' },
  ],
  ex2: {
    kind: 'type', title: 'Grand, grande, grands', how: 'Write the word with the right ending.',
    items: [
      { q: 'Ma sœur est ___.', verb: 'grand', answers: ['grande'], why: 'A woman: add *e*.' }, { q: 'Mon père est ___.', verb: 'gentil', answers: ['gentil'], why: 'A man: nothing to add.' },
      { q: 'Emma est ___.', verb: 'content', answers: ['contente'], why: 'Emma is a woman: *contente*, and the *t* is heard.' }, { q: 'Mes frères sont ___.', verb: 'grand', answers: ['grands'], why: 'Two brothers: add *s*.' },
      { q: 'Ma mère est ___.', verb: 'petit', answers: ['petite'], why: 'A woman: *petite*.' }, { q: 'Madame Gagnon est ___.', verb: 'gentil', answers: ['gentille'], why: 'Two *l* and an *e*: *gentille*.' },
      { q: 'Les filles sont ___.', verb: 'content', answers: ['contentes'], why: 'Women, and several of them: *e*, then *s*.' }, { q: 'Ma tante est ___.', verb: 'jeune', answers: ['jeune'], why: '*Jeune* has its *e* already: it does not change.' },
    ],
  },
  ear: [
    hear(s('Ma fille a six ans.', 'My daughter is six.'), '6', '10', '16'),
    hear(s('Son père est médecin.', 'His father is a doctor.'), '#medecin', '#chef', '#serveuse'),
    hear(s('Elle est petite.', 'She is short.', 'm'), 'A woman, and she is short', 'A man, and he is short', 'A woman, and she is tall'),
    hear(s('Mon père a soixante ans.', 'My father is sixty.'), '60', '70', '16'),
    hear(s('Ils ont deux enfants.', 'They have two children.'), 'They have two children', 'They have twelve children', 'They have two sisters'),
    hear(s('Il est blond.', 'He has fair hair.', 'm'), 'He has fair hair', 'He is tall', 'He is late'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'The photo on the fridge' },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia, juin', paras: [
      [['Sur la photo, il y a mes parents : Samuel et Grace.', 'In the photo, there are my parents: Samuel and Grace.'], ['Mon père a soixante ans.', 'My father is sixty.'], ['Ma mère travaille à la mairie.', 'My mother works at the town hall.']],
      [['Mon grand frère s’appelle David.', 'My big brother is called David.'], ['Il est marié.', 'He is married.'], ['Sa femme s’appelle Sarah, et leur fils, Tobi, a six ans.', 'His wife is called Sarah, and their son, Tobi, is six.']],
      [['Mon petit frère s’appelle Daniel.', 'My little brother is called Daniel.'], ['Il a des lunettes et il est très gentil.', 'He has glasses, and he is very kind.'], ['Ma sœur Inès est infirmière.', 'My sister Inès is a nurse.']],
      [['Le 24 juin, toute ma rue chante.', 'On the 24th of June, my whole street sings.'], ['J’envoie la musique à ma mère.', 'I send the music to my mother.'], ['Elle danse !', 'She dances!']],
    ] },
  ],
  ex3: {
    kind: 'choose', title: 'Qui est qui ?', how: 'Read about the photo again, then choose.',
    items: [
      { q: 'Who is Grace?', options: [{ text: 'Nadia’s sister', why: 'The sister is called Inès.' }, { text: 'Nadia’s mother', why: '*Mes parents : Samuel et Grace.*', ok: true }, { text: 'David’s wife', why: 'David’s wife is called Sarah.' }] },
      { q: '*Leur fils, Tobi.* Whose son is he?', options: [{ text: 'David and Sarah’s', why: '*Leur*: their. The two of them are David and Sarah.', ok: true }, { text: 'Nadia’s', why: 'Nadia would say *mon fils*.' }, { text: 'Daniel’s', why: 'Daniel would be one person: *son fils*.' }] },
      { q: 'What is Inès’s job?', options: [{ text: 'She works at the town hall.', why: 'That is her mother: *à la mairie*.' }, { text: 'She is a nurse.', why: '*Infirmière*. French says *elle est infirmière*, without *une*.', ok: true }, { text: 'She is a singer.', why: 'It is the street that sings.' }] },
      { q: 'Which brother wears glasses?', options: [{ text: 'David', why: 'David is the married one.' }, { text: 'Daniel', why: '*Il a des lunettes.*', ok: true }, { text: 'Neither', why: 'Look for *des lunettes*.' }] },
      { q: 'How old is Tobi?', options: [{ text: '6', why: '*Tobi a six ans*: he has six years.', ok: true }, { text: '10', why: '*Dix* is ten, *six* is six.' }, { text: '60', why: 'Sixty is his grandfather’s age.' }] },
    ],
  },
  mission: mission('tree', 'L’arbre de Nadia', 'Who is who? Read or listen to Nadia, and touch the right person.', {
    rounds: [
      { ...s('Mon père a soixante ans.', 'My father is sixty.'), to: 'pere', name: 'Samuel' }, { ...s('Ma mère travaille à la mairie.', 'My mother works at the town hall.'), to: 'mere', name: 'Grace' }, { ...s('Ma sœur s’appelle Inès.', 'My sister’s name is Inès.'), to: 'soeur', name: 'Inès' },
      { ...s('Mon frère est marié et il a trente-quatre ans.', 'My brother is married, and he’s thirty-four.'), to: 'frere', name: 'David' }, { ...s('Sa femme s’appelle Sarah.', 'His wife’s name is Sarah.'), to: 'belle', name: 'Sarah' },
      { ...s('Leur fils a six ans.', 'Their son is six.'), to: 'neveu', name: 'Tobi' }, { ...s('Mon petit frère a des lunettes.', 'My little brother has glasses.'), to: 'mari', name: 'Daniel' },
    ],
  }),
  letter: ['Mes enfants sont grands : mon fils habite à Vancouver, et ma fille à Québec.', 'My children are grown up: my son lives in Vancouver, and my daughter in Québec City.'],
});
