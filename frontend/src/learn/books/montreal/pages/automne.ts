// October, November, December.
import { hear, l, mission, month, phrases, s, w } from './make';

export const OCTOBRE = month('octobre', {
  line: 'J’ai mal à la gorge.',
  story: 'Three long evenings at the restaurant, then a walk home in the rain. This morning, everything hurts.',
  scene: {
    fr: 'Chez le médecin', en: 'At the doctor’s, ten thirty. Nadia is wearing two scarves.', back: 'octobre', cast: ['nadia', 'docteur'],
    lines: [
      l('docteur', 'Bonjour madame. Qu’est-ce qui ne va pas ?', 'Good morning. What’s the matter?'),
      l('nadia', 'J’ai mal à la gorge et je tousse un peu depuis deux jours.', 'I have a sore throat and I’ve been coughing a little for two days.'),
      l('docteur', 'Vous avez de la fièvre ?', 'Do you have a temperature?'),
      l('nadia', 'Oui ! J’ai de la fièvre.', 'Yes! I have a temperature.'),
      l('docteur', 'Ouvrez la bouche. Oui, c’est une angine.', 'Open your mouth. Yes, it’s a throat infection.', 'Ouvrez la bouche Oui, c’est une angine.'),
      l('docteur', 'Prenez ce médicament trois fois par jour, et reposez-vous.', 'Take this medicine three times a day, and get some rest.'),
      l('nadia', 'Merci beaucoup, bonne journée !', 'Thank you very much, have a nice day!'),
      l('docteur', 'Bonne journée !', 'Have a nice day!'),
    ],
  },
  words: {
    fr: 'De la tête aux pieds', en: 'From head to foot. Touch the word, then touch the same place on yourself.',
    words: [
      w('la tête', 'the head', 'tete'), w('les yeux', 'the eyes', 'yeux'), w('la gorge', 'the throat', 'gorge'),
      w('le bras', 'the arm', 'bras'), w('la main', 'the hand', 'main'), w('le ventre', 'the stomach', 'ventre'),
      w('le dos', 'the back', 'dos'), w('la jambe', 'the leg', 'jambe'), w('le pied', 'the foot', 'pied'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'Where does it hurt?' },
    { k: 'p', text: 'You *have* pain, *at* a place: *avoir mal à*. The little words are the ones of April: *au*, *à la*, *à l’*, *aux*.' },
    { k: 'table', ink: 'm4', cols: ['the place', 'where it hurts', ''], rows: [
      ['la tête', 'j’ai mal |à la| tête', 'my head hurts|'], ['le ventre', 'j’ai mal |au| ventre', 'my stomach hurts|'], ['l’oreille', 'j’ai mal |à l’|oreille', 'my ear hurts|'], ['les pieds', 'j’ai mal |aux| pieds', 'my feet hurt|'],
    ] },
    { k: 'p', text: 'English says *my* head. French says *the* head: everybody knows whose it is.' },
    phrases(s('J’ai mal **à la** tête.', 'I have a headache.'), s('J’ai mal **au** dos depuis ce matin.', 'My back has been hurting since this morning.'), s('Elle a mal **aux** dents.', 'She has toothache.'), s('J’ai **de la fièvre**.', 'I have a temperature.')),
    { k: 'p', text: '*Depuis* says since when, or for how long: *depuis lundi*, *depuis deux jours*. The verb stays in the present.' },
  ],
  ex1: {
    kind: 'pick', title: 'J’ai mal…', how: 'Choose the right little word.', same: true,
    cards: ([
      ['J’ai mal ___ gorge.', 1, '*La gorge*: *à la gorge*.'], ['Karim a mal ___ dos.', 0, '*Le dos*: *au dos*.'], ['Tu as mal ___ yeux ?', 3, '*Les yeux*: *aux yeux*.'], ['Elle a mal ___ oreille.', 2, '*Oreille* begins with a vowel: *à l’oreille*.'],
      ['J’ai mal ___ jambe.', 1, '*La jambe*: *à la jambe*.'], ['Vous avez mal ___ ventre ?', 0, '*Le ventre*: *au ventre*.'], ['Il a mal ___ dents.', 3, '*Les dents*: *aux dents*.'], ['Emma a mal ___ pied.', 0, 'One foot, *le pied*: *au pied*.'],
    ] as const).map(([front, ok, why]) => ({ front, options: ['au', 'à la', 'à l’', 'aux'], ok, why })),
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'Doctor’s orders' },
    { k: 'p', text: 'To tell someone what to do, take the verb and leave out *tu* or *vous*. With *-er* verbs, *tu* also loses its *s*: *tu restes*, but *Reste !*' },
    { k: 'versus', heads: ['To a friend', 'To a patient'], inks: ['m2', 'm4'], rows: [
      { a: ['**Reste** au lit.', 'Stay in bed.'], b: ['**Restez** au lit.', 'Stay in bed.'] },
      { a: ['**Prends** ce médicament.', 'Take this medicine.'], b: ['**Prenez** ce médicament.', 'Take this medicine.'] },
      { a: ['**Bois** de l’eau.', 'Drink water.'], b: ['**Buvez** de l’eau.', 'Drink water.'] },
      { a: ['**Appelle** Emma.', 'Call Emma.'], b: ['**Appelez** le médecin.', 'Call the doctor.'] },
    ] },
    { k: 'p', text: 'To say *don’t*, put *ne… pas* around it: *Ne travaille pas !* And to see a doctor, one sentence opens the door:' },
    phrases(s('Je voudrais **prendre rendez-vous**.', 'I’d like to make an appointment.'), s('Le rendez-vous est à dix heures et demie.', 'The appointment is at half past ten.')),
    { k: 'note', text: 'In Québec, for advice on the phone, day or night: 811.' },
  ],
  ex2: {
    kind: 'type', title: 'Restez au lit !', how: 'Give the order. Look at who is listening.',
    items: [
      { q: 'Madame, ___ au lit.', verb: 'rester', answers: ['restez'], why: '*Madame* is *vous*: *restez*.' }, { q: 'Karim, ___ au lit !', verb: 'rester', answers: ['reste'], why: 'Karim is *tu*, and the *s* goes: *reste*.' },
      { q: 'Monsieur, ___ ce médicament.', verb: 'prendre', answers: ['prenez'], why: '*Vous prenez*: *prenez*.' }, { q: 'Emma, ___ de l’eau.', verb: 'boire', answers: ['bois'], why: '*Tu bois*: *bois*. Only *-er* verbs lose their *s*.' },
      { q: 'Madame, ___ la bouche.', verb: 'ouvrir', answers: ['ouvrez'], why: '*Vous ouvrez*: *ouvrez*. The doctor said it in the scene.' }, { q: 'Nadia, ne ___ pas aujourd’hui !', verb: 'travailler', answers: ['travaille'], why: '*Tu travailles* loses its *s*: *ne travaille pas*.' },
      { q: 'Karim, ___ le médecin !', verb: 'appeler', answers: ['appelle'], why: '*Tu appelles* loses its *s*: *appelle*, with two *l*.' }, { q: 'Les enfants, ___ vos mains !', verb: 'laver', answers: ['lavez'], why: 'Several children: *vous*, so *lavez*.' },
    ],
  },
  ear: [
    hear(s('J’ai mal à la tête.', 'I have a headache.'), '#tete', '#gorge', '#dos'),
    hear(s('Vous avez de la fièvre ?', 'Do you have a temperature?', 'm2'), 'Do you have a temperature?', 'Do you have a cough?', 'Are you hungry?'),
    hear(s('J’ai mal au dos depuis une semaine.', 'My back has been hurting for a week.', 'm'), 'For a week', 'For a month', 'Since this morning'),
    hear(s('Levez la main.', 'Raise your hand.'), '#main', '#pied', '#tete'),
    hear(s('Le rendez-vous est à dix heures et demie.', 'The appointment is at half past ten.'), '10 h 30', '2 h 30', '10 h 15'),
    hear(s('Non, pas de fièvre.', 'No, no temperature.', 'm'), 'He has no temperature', 'He has a temperature', 'He has a cough'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'Get well soon' },
    { k: 'text', look: 'doc', label: 'Ordonnance', paras: [
      [['Madame Nadia Bello', 'Madame Nadia Bello'], ['Un comprimé trois fois par jour, après les repas, pendant sept jours.', 'One tablet three times a day, after meals, for seven days.'], ['Buvez beaucoup d’eau.', 'Drink a lot of water.'], ['Restez à la maison jusqu’à lundi.', 'Stay at home until Monday.']],
    ] },
    { k: 'text', look: 'doc', label: 'Un message d’Emma', paras: [
      [['Ma pauvre Nadia !', 'Poor Nadia!'], ['Reste au lit et ne travaille pas.', 'Stay in bed and don’t work.'], ['À midi, je t’apporte une soupe.', 'At noon, I’ll bring you some soup.'], ['Tu veux un livre aussi ?', 'Do you want a book too?']],
    ] },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia, octobre', paras: [
      [['J’ai mal partout, mais j’ai de la chance.', 'I ache all over, but I’m lucky.'], ['Emma fait la soupe, Karim fait le thé, et madame Gagnon téléphone toutes les heures.', 'Emma makes the soup, Karim makes the tea, and Madame Gagnon phones every hour.']],
    ] },
  ],
  ex3: {
    kind: 'fill', title: 'Prendre rendez-vous', how: 'Nadia calls the doctor. Choose a gap, then the words that go in it.',
    items: [
      { text: ['— Bonjour, je voudrais [prendre rendez-vous], s’il vous plaît.', '— Bien sûr. [Qu’est-ce qui] ne va pas ?', '— J’ai mal [à la gorge].', '— Vous avez de la fièvre ?', '— Oui, [depuis hier].'], en: ['Hello, I’d like to make an appointment, please.', 'Of course. What’s the matter?', 'I have a sore throat.', 'Do you have a temperature?', 'Yes, since yesterday.'] },
      { text: ['— Demain matin, [c’est possible] ?', '— Oui, à dix heures [et demie].', '— Très bien. [Merci beaucoup] !', '— Votre nom, s’il vous plaît ?', '— [Je m’appelle] Nadia Bello.'], en: ['Tomorrow morning, is that possible?', 'Yes, at half past ten.', 'Very good. Thank you very much!', 'Your name, please?', 'My name is Nadia Bello.'] },
    ],
  },
  mission: mission('body', 'Au suivant !', 'The waiting room is full. Listen to each patient, and touch the place that hurts.', {
    rounds: [
      { ...s('J’ai mal à la gorge.', 'I have a sore throat.'), who: 'nadia', to: 'gorge' }, { ...s('Bonjour. J’ai mal à la tête depuis ce matin.', 'Good morning. I’ve had a headache since this morning.', 'm'), who: 'karim', to: 'tete' },
      { ...s('Elle parle, mais elle a très mal à la jambe.', 'She can talk, but her leg hurts a lot.'), who: 'gagnon', to: 'jambe' }, { ...s('Elle dit qu’elle a mal au ventre.', 'She says her stomach hurts.'), who: 'emma', to: 'ventre' },
      { ...s('Je me suis brûlé la main.', 'I’ve burnt my hand.'), who: 'soeur', to: 'main' }, { ...s('J’ai mal aux pieds !', 'My feet hurt!'), who: 'paulo', to: 'pied' },
    ],
  }),
  letter: ['Quand ça ne va pas, buvez une soupe chaude et appelez une amie.', 'When things go wrong, drink some hot soup and call a friend.'],
});

export const NOVEMBRE = month('novembre', {
  line: 'Mince, j’ai oublié mes clés.',
  story: 'Rain, eleven at night, and no keys. At least there is somebody to talk to on the stairs.',
  scene: {
    fr: 'Devant la porte', en: 'The light on the landing goes out every two minutes. They have time.', back: 'novembre', cast: ['nadia', 'karim'],
    lines: [
      l('nadia', 'Mince, j’ai oublié mes clés.', 'Oh no, I’ve forgotten my keys.'),
      l('karim', 'Qu’est-ce que tu as fait ce week-end ?', 'What did you do at the weekend?'),
      l('nadia', 'Samedi, je suis allée au marché, ensuite j’ai fait un gâteau. Et toi ?', 'On Saturday I went to the market, then I made a cake. And you?'),
      l('karim', 'Moi, j’ai aidé un pote à déménager.', 'I helped a friend to move.'),
      l('karim', 'Je suis arrivé il y a un an, en novembre.', 'I arrived a year ago, in November.'),
      l('nadia', 'C’est vrai ?', 'Really?'),
      l('karim', 'J’ai trouvé tes clés dans un pot, près de la porte.', 'I’ve found your keys in a pot, near the door.'),
      l('nadia', 'Oh, c’est gentil, merci !', 'Oh, that’s kind, thank you!'),
    ],
  },
  words: {
    fr: 'Un soir de novembre', en: 'A November evening. Some of these things were in Nadia’s bag. The keys were not.',
    words: [
      w('les clés', 'the keys', 'cles'), w('la pluie', 'the rain', 'pluie'), w('le parapluie', 'the umbrella', 'parapluie'),
      w('la feuille', 'the leaf', 'feuille'), w('le livre', 'the book', 'livre'), w('la lettre', 'the letter', 'lettre'),
      w('le téléphone', 'the telephone', 'telephone'), w('le train', 'the train', 'train'), w('le cinéma', 'the cinema', 'cinema'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'What you did yesterday' },
    { k: 'p', text: 'To tell what happened, take *avoir* in the present, and add the past form of the verb. All *-er* verbs end in *-é*.' },
    { k: 'table', ink: 'm4', cols: ['', 'today', 'yesterday'], rows: [
      ['manger', 'je mange|', 'j’ai |mangé|'], ['finir', 'je finis|', 'j’ai |fini|'], ['prendre', 'je prends|', 'j’ai |pris|'], ['faire', 'je fais|', 'j’ai |fait|'], ['voir', 'je vois|', 'j’ai |vu|'], ['boire', 'je bois|', 'j’ai |bu|'],
    ] },
    { k: 'p', text: 'Only *avoir* moves: *tu as mangé*, *elle a mangé*, *nous avons mangé*. The second word stays as it is.' },
    phrases(s('Hier, j’**ai mangé** au restaurant.', 'Yesterday, I ate at a restaurant.'), s('Ce matin, j’**ai pris** le métro.', 'This morning, I took the metro.'), s('J’**ai fait** les courses.', 'I’ve done the shopping.')),
    { k: 'note', text: 'And with no: je n’ai pas mangé. The ne and the pas go around avoir.' },
  ],
  ex1: {
    kind: 'type', title: 'Hier', how: 'Write the past form of the verb: one word.',
    items: [
      { q: 'Hier, j’ai ___ un film.', verb: 'regarder', answers: ['regardé'], why: 'An *-er* verb: *-é*.' }, { q: 'Elle a ___ le métro.', verb: 'prendre', answers: ['pris'], why: '*Prendre*, *pris*.' },
      { q: 'Nous avons ___ les courses.', verb: 'faire', answers: ['fait'], why: '*Faire*, *fait*.' }, { q: 'Tu as ___ Karim ?', verb: 'voir', answers: ['vu'], why: '*Voir*, *vu*.' },
      { q: 'Ils ont ___ à sept heures.', verb: 'finir', answers: ['fini'], why: '*Finir*, *fini*.' }, { q: 'J’ai ___ mes clés.', verb: 'oublier', answers: ['oublié'], why: 'An *-er* verb: *oublié*. It happens to everyone.' },
      { q: 'Vous avez ___ Emma ?', verb: 'appeler', answers: ['appelé'], why: 'One *l* here: *appelé*.' }, { q: 'Il a ___ un café.', verb: 'boire', answers: ['bu'], why: '*Boire*, *bu*.' },
    ],
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'I went, I arrived, I left' },
    { k: 'p', text: 'A few verbs do not take *avoir* but *être*. They are verbs of coming and going: *aller*, *venir*, *arriver*, *partir*, *entrer*, *sortir*, *rester*.' },
    { k: 'table', ink: 'm4', cols: ['', 'a man', 'a woman'], rows: [
      ['aller', 'je suis allé|', 'je suis allé|e|'], ['arriver', 'il est arrivé|', 'elle est arrivé|e|'], ['partir', 'tu es parti|', 'tu es parti|e|'], ['venir', 'ils sont venu|s|', 'elles sont venu|es|'],
    ] },
    { k: 'p', text: 'With *être*, the past form agrees: an *e* for a woman, an *s* for several people. You write them, you do not hear them.' },
    phrases(s('Je suis **arrivé** il y a trois mois.', 'I arrived three months ago. (A man is speaking.)', 'm'), s('Je suis **arrivée** ce matin.', 'I arrived this morning. (A woman is speaking.)'), s('Elle est **partie** sans son manteau.', 'She left without her coat.')),
    { k: 'p', text: '*Il y a* you know already: there is. In front of a time, it means ago: *il y a un an*, a year ago.' },
  ],
  ex2: {
    kind: 'cross', title: 'J’ai ou je suis ?', how: 'Avoir or être? Cross out the wrong one.',
    items: [
      '[J’ai|Je suis|Manger takes avoir.] mangé avec Emma.', '[Je suis|J’ai|Aller takes être.] allée au marché.', 'Karim [est|a|Arriver takes être.] arrivé en novembre.', 'Nous [avons|sommes|Voir takes avoir.] vu un film.',
      'Emma [est|a|Partir takes être.] partie à midi.', 'Elle est [arrivée|arrivé|A woman, with être: add an e.] ce matin.', 'Tu [as|es|Faire takes avoir.] fait un gâteau ?', 'Mes parents sont [venus|venu|Two people, with être: add an s.] en juillet.',
    ],
  },
  ear: [
    hear(s('Hier, j’ai pris le train.', 'Yesterday, I took the train.', 'm'), '#train', '#bus', '#velo'),
    hear(s('Elle est partie.', 'She has left.'), 'She has left', 'She has arrived', 'She is leaving tomorrow'),
    hear(s('Il a perdu ses clés.', 'He has lost his keys.', 'm'), '#cles', '#telephone', '#parapluie'),
    hear(s('Je suis arrivé il y a trois mois.', 'I arrived three months ago.', 'm'), 'Three months ago', 'Thirteen months ago', 'In three months'),
    hear(s('J’ai mangé à midi.', 'I ate at noon.'), 'It has been done', 'It is being done', 'It will be done'),
    hear(s('J’ai lu un article.', 'I’ve read an article.'), 'I’ve read an article', 'I’m reading an article', 'I’ve written an article'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'A Saturday in the past' },
    { k: 'text', look: 'model', label: 'Le carnet de Nadia, novembre', paras: [
      [['Samedi matin, je suis allée au marché.', 'On Saturday morning, I went to the market.'], ['J’ai acheté des pommes et du beurre.', 'I bought apples and butter.'], ['L’après-midi, il a plu.', 'In the afternoon, it rained.'], ['J’ai fait la tarte de Rose pour la première fois.', 'I made Rose’s tart for the first time.'], ['Karim a mangé trois parts !', 'Karim ate three slices!']],
      [['Le soir, je suis sortie avec Emma.', 'In the evening, I went out with Emma.'], ['Nous avons vu un film en français, sans sous-titres.', 'We saw a film in French, without subtitles.'], ['J’ai compris presque tout.', 'I understood nearly everything.']],
      [['En janvier, je n’ai pas compris « Bienvenue chez vous ».', 'In January, I didn’t understand “Welcome home”.'], ['J’ai pensé à ça dans le bus, et j’ai ri toute seule.', 'I thought of that on the bus, and I laughed to myself.']],
    ] },
  ],
  ex3: {
    kind: 'sort', title: 'Maintenant ou hier ?', how: 'Is it happening now, or is it over? Put each sentence in its tray.', trays: ['maintenant', 'hier'], fr: true,
    cards: [
      { front: 'Je mange une soupe.', back: 'I’m eating some soup.', tray: 0, why: 'One verb only: the present.' }, { front: 'J’ai mangé une soupe.', back: 'I ate some soup.', tray: 1, why: '*Ai* and *mangé*: it is over.' },
      { front: 'Nous sommes en retard.', back: 'We are late.', tray: 0, why: '*Sommes* is alone here, with no past form after it: the present.' }, { front: 'Nous sommes partis.', back: 'We left.', tray: 1, why: '*Sommes* and *partis*: the past.' },
      { front: 'Il pleut.', back: 'It’s raining.', tray: 0, why: 'The present of *pleuvoir*.' }, { front: 'Il a plu.', back: 'It rained.', tray: 1, why: '*A* and *plu*: the past of *pleuvoir*.' },
      { front: 'Elle a un parapluie.', back: 'She has an umbrella.', tray: 0, why: '*A* is alone: she has it now.' }, { front: 'Elle a pris un parapluie.', back: 'She took an umbrella.', tray: 1, why: '*A* and *pris*: she took it.' },
    ],
  },
  mission: mission('album', 'Hier, en photos', 'Nadia’s photos are out of order. Read her day, then touch them from the first to the last.', {
    story: [
      ['Hier matin, j’ai bu un café.', 'Yesterday morning, I had a coffee.'], ['Ensuite, j’ai pris le métro et je suis allée au marché.', 'Then I took the metro and went to the market.'], ['À midi, j’ai mangé une soupe avec Emma.', 'At noon, I had some soup with Emma.'],
      ['L’après-midi, j’ai lu un livre.', 'In the afternoon, I read a book.'], ['Le soir, nous sommes allées au cinéma.', 'In the evening, we went to the cinema.'],
    ],
    rounds: [w('J’ai bu un café.', 'I had a coffee.', 'cafe'), w('J’ai pris le métro.', 'I took the metro.', 'metro'), w('Je suis allée au marché.', 'I went to the market.', 'marche'), w('J’ai mangé une soupe.', 'I had some soup.', 'soupe'), w('J’ai lu un livre.', 'I read a book.', 'livre'), w('Nous sommes allées au cinéma.', 'We went to the cinema.', 'cinema')],
  }),
  letter: ['J’ai habité ici pendant trente ans, et j’ai été heureuse.', 'I lived here for thirty years, and I was happy.'],
});

export const DECEMBRE = month('decembre', {
  line: 'Regarde, il va neiger !',
  story: 'A year has gone by. Tonight there are five plates on the big table, and one of the chairs is for somebody Nadia has never met.',
  scene: {
    fr: 'Le grand dîner', en: 'Seven o’clock. The bell rings, and there is a red coat on the landing.', back: 'decembre', cast: ['nadia', 'rose', 'karim'],
    lines: [
      l('nadia', 'Entrez, entrez ! Je suis très contente de vous voir.', 'Come in, come in! I’m very happy to see you.'),
      l('rose', 'Merci, c’est gentil.', 'Thank you, that’s kind.'),
      l('karim', 'Mmm, ça sent bon ! Merci de m’avoir invité.', 'Mmm, it smells good! Thank you for inviting me.'),
      l('nadia', 'Regarde, il va neiger !', 'Look, it’s going to snow!'),
      l('rose', 'Cette tarte aux pommes maison est incroyable, je me régale !', 'This home-made apple tart is incredible, I’m loving it!'),
      l('nadia', 'Oui, faite maison !', 'Yes, home-made!'),
      l('karim', 'Santé à tous !', 'Cheers, everyone!'),
      l('nadia', 'Santé !', 'Cheers!'),
    ],
  },
  words: {
    fr: 'Un soir de fête', en: 'An evening to celebrate.',
    words: [
      w('le sapin', 'the fir tree', 'sapin'), w('le cadeau', 'the present', 'cadeau'), w('une bougie', 'a candle', 'bougie'),
      w('un invité', 'a guest', 'invite'), w('la soupe', 'the soup', 'soupe'), w('le dessert', 'the dessert', 'dessert'),
      w('le vin', 'the wine', 'vin'), w('la musique', 'the music', 'musique'), w('une étoile', 'a star', 'etoile'),
    ],
  },
  first: [
    { k: 'head', kicker: 'How it works', text: 'What is going to happen' },
    { k: 'p', text: 'For your plans, you already have everything: *aller*, from April, and a verb that does not change. It is the same idea as the English “I’m going to”.' },
    { k: 'table', ink: 'm4', cols: ['', 'aller', '+ inviter', ''], rows: [
      ['je', '|vais|', 'inviter|', 'I’m going to invite|'], ['tu', '|vas|', 'inviter|', 'you’re going to…|'], ['il, elle, on', '|va|', 'inviter|', 'he, she, we…|'], ['nous', '|allons|', 'inviter|', 'we…|'], ['vous', '|allez|', 'inviter|', 'you…|'], ['ils, elles', '|vont|', 'inviter|', 'they…|'],
    ] },
    phrases(s('Je **vais appeler** ma mère.', 'I’m going to call my mother.'), s('Il **va pleuvoir** cet après-midi.', 'It’s going to rain this afternoon.'), s('Nous **allons déménager** en juillet.', 'We’re going to move in July.')),
    { k: 'p', text: 'To say no, *ne* and *pas* go around *aller*: *Je ne vais pas travailler demain.*' },
  ],
  ex1: {
    kind: 'type', title: 'Le menu et les invités', how: 'Write the right form of *aller*.',
    items: [
      { q: 'Je ___ inviter Rose.', verb: 'aller', answers: ['vais'], why: '*Je vais*, then the infinitive.' }, { q: 'Karim ___ apporter la musique.', verb: 'aller', answers: ['va'], why: 'Karim is *il*: *va*.' },
      { q: 'Nous ___ manger à huit heures.', verb: 'aller', answers: ['allons'], why: '*Nous allons*.' }, { q: 'Tu ___ faire une soupe ?', verb: 'aller', answers: ['vas'], why: '*Tu vas*, with an *s*.' },
      { q: 'Emma et madame Gagnon ___ venir.', verb: 'aller', answers: ['vont'], why: 'Two people: *elles vont*.' }, { q: 'Vous ___ aimer la tarte.', verb: 'aller', answers: ['allez'], why: '*Vous allez*.' },
      { q: 'Regarde, il ___ neiger !', verb: 'aller', answers: ['va'], why: 'The weather is always *il*: *il va neiger*.' }, { q: 'On ___ danser ?', verb: 'aller', answers: ['va'], why: '*On* takes the same form as *il*: *va*.' },
    ],
  },
  second: [
    { k: 'head', kicker: 'How it works', text: 'Yesterday, today, tomorrow' },
    { k: 'p', text: 'You now have three times, and that is enough for most conversations. Here they are, side by side.' },
    { k: 'table', ink: 'm4', cols: ['', 'hier', 'aujourd’hui', 'demain'], rows: [
      ['manger', 'j’ai |mangé|', 'je |mange|', 'je vais |manger|'], ['faire', 'j’ai |fait|', 'je |fais|', 'je vais |faire|'], ['prendre', 'j’ai |pris|', 'je |prends|', 'je vais |prendre|'],
      ['voir', 'j’ai |vu|', 'je |vois|', 'je vais |voir|'], ['venir', 'je suis |venu(e)|', 'je |viens|', 'je vais |venir|'], ['aller', 'je suis |allé(e)|', 'je |vais|', 'je vais |aller|'],
    ] },
    phrases(s('J’**ai fait** les courses.', 'I’ve done the shopping.'), s('Je **travaille** le jeudi.', 'I work on Thursdays.'), s('Je **vais finir** à six heures.', 'I’m going to finish at six.')),
    { k: 'p', text: 'Two words are enough to hear the difference: *ai* or *suis* in front, it is over; *vais* in front, it has not happened yet.' },
  ],
  ex2: {
    kind: 'dial', title: 'Hier, aujourd’hui, demain', how: 'When is it? Look at the verb, and set the hand.',
    items: [
      { q: 'Je vais faire la tarte de Rose.', at: 2, why: '*Vais faire*: tomorrow.' }, { q: 'J’ai acheté des bougies.', at: 0, why: '*Ai acheté*: it is done.' }, { q: 'Il neige.', at: 1, why: 'One verb, in the present.' },
      { q: 'Karim va apporter la musique.', at: 2, why: '*Va apporter*: not yet.' }, { q: 'Nous avons mis la table.', at: 0, why: '*Avons mis*: the table is ready.' }, { q: 'Rose est à la porte !', at: 1, why: '*Est*, alone: now!' },
      { q: 'Elle est venue en taxi.', at: 0, why: '*Est venue*: *être* and a past form.' }, { q: 'Nous allons danser.', at: 2, why: '*Allons danser*: in a moment.' },
    ],
  },
  ear: [
    hear(s('Je vais appeler ma mère.', 'I’m going to call my mother.'), 'She is going to call', 'She has called', 'She is calling now'),
    hear(s('J’ai fait les courses.', 'I’ve done the shopping.', 'm'), 'It’s done', 'He is doing it now', 'He is going to do it'),
    hear(s('Il va pleuvoir cet après-midi.', 'It’s going to rain this afternoon.'), '#pluie', '#neige', '#feuille'),
    hear(s('Ce gâteau est fait maison.', 'This cake is home-made.'), 'It’s home-made', 'It comes from the shop', 'It’s in the oven'),
    hear(s('Bon appétit à tous !', 'Enjoy your meal, everyone!', 'f2'), 'Enjoy your meal', 'Good night', 'Happy birthday'),
    hear(s('C’était délicieux, merci !', 'It was delicious, thank you!'), 'It was delicious', 'It was too hot', 'It was expensive'),
  ],
  read: [
    { k: 'head', kicker: 'To read', text: 'Nadia’s answer to Rose' },
    { k: 'text', look: 'model', label: 'Montréal, le 4 décembre', paras: [
      [['Chère Rose,', 'Dear Rose,']],
      [['Je m’appelle Nadia et j’habite dans votre appartement depuis onze mois.', 'My name is Nadia, and I have been living in your flat for eleven months.'], ['J’ai lu votre lettre.', 'I have read your letter.'], ['En janvier, j’ai compris un mot : « Bonjour ».', 'In January, I understood one word: “Bonjour”.'], ['Aujourd’hui, je comprends tout !', 'Today, I understand everything!']],
      [['J’ai fait votre tarte, et la table est toujours dans la cuisine.', 'I have made your tart, and the table is still in the kitchen.'], ['Le samedi 18 décembre, nous allons faire un grand dîner.', 'On Saturday the 18th of December, we are going to have a big dinner.'], ['Karim, Emma et madame Gagnon vont venir.', 'Karim, Emma and Madame Gagnon are going to come.'], ['Voulez-vous venir aussi ?', 'Would you like to come too?']],
      [['À bientôt, j’espère,', 'See you soon, I hope,'], ['Nadia', 'Nadia']],
    ] },
    { k: 'note', text: 'You have just read a whole letter in French. Look back at January.' },
  ],
  ex3: {
    kind: 'fill', title: 'La réponse de Rose', how: 'Snow has fallen on the ink. Choose a gap, then the words that go in it.',
    items: [
      { text: ['Chère Nadia,', '[J’ai lu] votre lettre hier soir, dans ma cuisine. Oui, [je vais venir] samedi ! Je [n’ai pas oublié] l’adresse…', 'Aujourd’hui, [j’ai quatre-vingt-deux ans], mais je marche encore bien, et l’arrêt de bus [est à côté].'], en: ['Dear Nadia,', 'I read your letter last night, in my kitchen. Yes, I’m going to come on Saturday! I haven’t forgotten the address…', 'I’m eighty-two now, but I still walk well, and the bus stop is close by.'] },
      { text: ['Vous avez fait [ma tarte] ? Alors, je vais apporter [des fleurs].', 'Et maintenant, [une question] : la table est-elle encore [entre la porte] et la fenêtre ?', '[À samedi],', 'Rose'], en: ['You made my tart? Then I’m going to bring flowers.', 'And now, a question: is the table still between the door and the window?', 'See you on Saturday,', 'Rose'] },
    ],
  },
  mission: mission('dinner', 'À table avec Rose', 'Rose has decided to say *tu*. Listen, and give the right answer: the whole year is in it.', {
    rounds: [
      { ...s('Est-ce que je peux entrer ?', 'May I come in?', 'f2'), options: [s('Bien sûr, entrez !', 'Of course, come in!'), s('Oui, c’est loin.', 'Yes, it’s far.'), s('Non, je suis Nadia.', 'No, I’m Nadia.')], ok: 0 },
      { ...s('Je viens de Montréal, et toi ?', 'I’m from Montréal, and you?', 'f2'), options: [s('Je viens du Nigeria.', 'I come from Nigeria.'), s('Je vais au bureau.', 'I’m going to the office.'), s('J’habite au premier étage.', 'I live on the first floor.')], ok: 0 },
      { ...s('Tu as quel âge ?', 'How old are you?', 'f2'), options: [s('J’ai vingt-neuf ans.', 'I’m twenty-nine.'), s('Il est neuf heures.', 'It’s nine o’clock.'), s('Neuf dollars.', 'Nine dollars.')], ok: 0 },
      { ...s('Et hier soir ?', 'And last night?', 'f2'), options: [s('J’ai fait la tarte.', 'I made the tart.'), s('Je vais faire la tarte.', 'I’m going to make the tart.'), s('Je fais la tarte.', 'I’m making the tart.')], ok: 0 },
      { ...s('Il fait froid.', 'It’s cold.', 'f2'), options: [s('Je vous donne une écharpe ?', 'Shall I give you a scarf?'), s('Un kilo, s’il vous plaît.', 'One kilo, please.'), s('C’est tout droit.', 'It’s straight on.')], ok: 0 },
      { ...s('Cette tarte aux pommes maison est incroyable, je me régale !', 'This home-made apple tart is incredible, I’m loving it!', 'f2'), options: [s('Merci ! C’est votre recette.', 'Thank you! It’s your recipe.'), s('Désolée, je suis malade.', 'Sorry, I’m ill.'), s('Non, il n’y a pas de tarte.', 'No, there is no tart.')], ok: 0 },
    ],
  }),
  letter: ['Un jour, vous allez lire cette page sans dictionnaire. Ce jour-là, venez me voir : 48, rue des Tilleuls.', 'One day, you are going to read this page without a dictionary. On that day, come and see me: 48, rue des Tilleuls.'],
});
