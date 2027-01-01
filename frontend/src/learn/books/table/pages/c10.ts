// 10. La tourtière. Québec, 24 December: déjeuner, dîner, souper, réveillonner; the same words, not the same hours.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, phrases, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));
const WHERE = ['À Québec', 'À Paris'];

export const C10 = chapter('tourtiere',
  open('Une tourte dorée, de la neige jusqu’aux fenêtres, et deux soupers.', 'A golden pie, snow up to the windows, and two suppers.',
    { ...s('Réjean Tremblay, de Québec, plombier. Le 24 décembre, il reçoit vingt-six personnes.', 'Réjean Tremblay, from Québec, a plumber. On 24 December, he has twenty-six people at home.', 'f'), read: 'Réjean Tremblay, de Québec, plombier. Le vingt-quatre décembre, il reçoit vingt-six personnes.' },
    ['the names of the meals, on two sides of the ocean', '*déjeuner, dîner, souper*: they are verbs too', '*le réveillon*, and what is eaten at midnight', 'to come at the right time']),

  talk('porte', { fr: 'Il est sept heures !', en: 'Gabin has walked through the snow, with flowers.', where: 'Réjean laughing at his open door, in a blue woollen hat; Gabin outside, covered with snow', lines: [
    { who: 'Réjean', ...s('Te voilà ! On t’a attendu pour dîner, mon Gabin.', 'There you are! We waited for you for lunch, Gabin.', 'm2') },
    { who: 'Gabin', ...s('Mais… il est sept heures. C’est l’heure du dîner !', 'But… it’s seven o’clock. It’s dinner time!', 'm') },
    { who: 'Réjean', ...s('Ici, on dîne à midi. Le soir, on soupe.', 'Here, we have dinner at noon. In the evening, we have supper.', 'm2') },
    { who: 'Gabin', ...s('Et le déjeuner, alors ?', 'What about “déjeuner”, then?', 'm') },
    { who: 'Réjean', ...s('Le déjeuner ? C’est le matin, avec des œufs et du café.', '“Déjeuner”? That’s in the morning, with eggs and coffee.', 'm2') },
    { who: 'Gabin', ...s('Donc, j’ai raté deux repas.', 'So I’ve missed two meals.', 'm') },
    { who: 'Réjean', ...s('Et il en reste deux : le souper, et le réveillon. Entre donc !', 'And there are two left: supper, and the réveillon. Come on in!', 'm2') },
  ] }),

  text('repas',
    h('Same words, other hours'),
    p('The words are the same on the two sides of the ocean. The hours are not.'),
    grid(['', 'in France', 'in Québec'], '.7fr 1.5fr 1.2fr',
      ['8 a.m.', 'le petit déjeuner', '**le déjeuner**'], ['noon', '**le déjeuner**', '**le dîner**'], ['4 p.m.', 'le goûter', 'la collation'], ['7 p.m.', '**le dîner**', '**le souper**']),
    p('Québec has kept the old use. In Paris, over the years, people began to eat later and later, and the names moved with them.'),
    p('Belgium and Switzerland are with Québec: there too, *on dîne à midi* and *on soupe le soir*.'),
    nb('Not sure? Ask *à quelle heure ?*, and nobody waits.'), ['foot', 'tt-matin', 'tt-midi', 'tt-part', 'tt-cafe']),

  ex('ou', { kind: 'pick', same: true, title: 'Québec or Paris?', how: 'You do not see the person who speaks. The meal and the hour tell you where the table is.', cards: [
    { front: 'On dîne à midi, dépêche-toi !', hint: 'We have it at noon, hurry up!', options: WHERE, ok: 0, why: '*Dîner* at noon: Québec.' },
    { front: 'On déjeune vers une heure, au bureau.', hint: 'We have it at about one, at the office.', options: WHERE, ok: 1, why: '*Déjeuner* in the middle of the day: Paris.' },
    { front: 'Le petit déjeuner est servi à partir de sept heures.', hint: 'It is served from seven.', options: WHERE, ok: 1, why: '*Petit déjeuner*: in France, the first meal needs *petit*.' },
    { front: 'Venez souper, on mange à six heures.', hint: 'Come, we eat at six.', options: WHERE, ok: 0, why: '*Souper* for the ordinary evening meal: Québec.' },
    { front: 'Ce soir, on dîne à neuf heures.', hint: 'Tonight, we eat at nine.', options: WHERE, ok: 1, why: '*Dîner* in the evening: Paris. In Québec, half of the guests would be asleep.' },
    { front: 'J’ai déjeuné à six heures : des œufs et des rôties.', hint: 'I had it at six: eggs and toast.', options: WHERE, ok: 0, why: '*Déjeuner* at dawn: Québec. *Des rôties* are slices of toast.' },
  ] }, ['band', 'tt-8h', 'tt-12h', 'tt-19h', 'tt-23h']),

  custom('cousines', {
    fr: 'trois tourtières', en: 'One word, three dishes.', text: 'Every region of Québec has its own, and will tell you that the others are mistaken.',
    items: [
      { pic: 'tt-tourtiere', name: s('la tourtière', 'minced meat, flat, for six', 'm2'), fr: '', en: 'Réjean’s own: a thin pie of minced pork and beef, with cinnamon and clove. It is on nearly every table at Christmas.' },
      { pic: 'tt-lac', name: s('la tourtière du Lac-Saint-Jean', 'cubes of meat, deep, for fifteen', 'm2'), fr: '', en: 'Cubes of several meats and of potatoes, in a very deep dish. It spends the night in the oven.' },
      { pic: 'tt-cipaille', name: s('le cipaille', 'meat and dough, in layers', 'm2'), fr: '', en: 'From the lower Saint Lawrence and Gaspésie: a layer of meat, a layer of dough, and again.' },
    ],
  }),

  text('verbes',
    h('Meals that are verbs'),
    p('*Le dîner* is a meal, *dîner* is what you do with it. All of them are easy verbs, in *-er*, and they take *avoir*.'),
    grid(['', 'today', 'yesterday'], '.9fr 1.2fr 1.4fr',
      ['déjeuner', 'je déjeune', 'j’ai déjeuné'], ['dîner', 'on dîne', 'on a dîné'], ['souper', 'nous soupons', 'nous avons soupé'], ['réveillonner', 'vous réveillonnez', 'vous avez réveillonné']),
    p('*Le réveillon* is the long night meal of 24 December, and the one of 31 December too. It comes from *réveiller*, to wake: nobody sleeps.'),
    p('You can put them after another verb: *tu restes **dîner** ?*, *venez **souper** !*'),
    nb('*Tu as soupé ?* In Québec, it often means: sit down, there is some left.')),

  ex('temps', { kind: 'type', title: 'Did you eat?', how: 'Write the verb. The small word of time tells you if it is today or yesterday.', items: [
    { q: 'Hier, nous ___ vers minuit.', verb: 'souper', answers: ['avons soupé'], why: '*Hier*, yesterday: *nous avons soupé*, with *avoir*.' },
    { q: 'D’habitude, je ___ à sept heures.', verb: 'déjeuner', answers: ['déjeune'], why: '*D’habitude*, usually: the present, *je déjeune*.' },
    { q: 'Tu restes ___ avec nous ?', verb: 'dîner', answers: ['dîner'], why: 'After *rester*, the verb stays as it is: *tu restes dîner ?*' },
    { q: 'L’an dernier, vous ___ chez qui ?', verb: 'réveillonner', answers: ['avez réveillonné'], why: '*L’an dernier*, last year: *vous avez réveillonné*.' },
  ] }, ['side', 'tt-matin>tt-vide', 'tt-midi>tt-vide', 'tt-part>tt-vide', 'tt-cafe', 'tt-tourtiere>tt-finie']),

  scene('maison', { fr: 'La maison sans toit', en: 'Seven in the evening, twelve degrees below zero. The meat is cooling outside, and the children too.', low: true, items: [
    { x: 66, y: 13, ...s('un bonhomme de neige', 'a snowman', 'm2') }, { x: 60, y: 63, ...s('une tuque', 'a woollen hat', 'm2') },
  ] }, { en: 'With the roof off, one sees everything: even the cat.', items: [
    { x: 62, y: 21, ...s('la cuisinière', 'the cooker', 'm2') }, { x: 70, y: 91, ...s('le sapin', 'the Christmas tree', 'm2') },
  ] }),

  stock({
    fr: 'Pour la tourtière, il faut…', en: 'You need… Set the number of guests.', pic: 'tourtiere',
    foot: 'And, for six: a clove of garlic, a little oil, 15 cl of water, salt, half a teaspoon of cinnamon, a pinch of clove, some savory. Wheat, eggs, butter in the pastry: ask about allergies.',
    steps: [
      { n: 3, who: mute('Pour trois personnes', 'for three people') }, { n: 6, who: { ...s('Pour six personnes', 'for six people', 'm2'), say: 'Pour six personnes : cinq cents grammes de pâte brisée, cinq cents grammes de porc haché, deux cent cinquante grammes de bœuf haché, un oignon, une pomme de terre et un jaune d’œuf.' } }, { n: 12, who: mute('Pour douze personnes', 'for twelve people') },
    ],
    items: [
      { pic: 'tt-pate', amounts: amounts(['250 g **de pâte brisée**', 'shortcrust pastry, 9 oz'], ['500 g **de pâte brisée**', 'shortcrust pastry, 18 oz'], ['1 kg **de pâte brisée**', 'shortcrust pastry, 2¼ lb']) }, { pic: 'tt-porc', amounts: amounts(['250 g **de porc haché**', 'minced pork, 9 oz'], ['500 g **de porc haché**', 'minced pork, 18 oz'], ['1 kg **de porc haché**', 'minced pork, 2¼ lb']) },
      { pic: 'tt-boeuf', amounts: amounts(['125 g **de bœuf haché**', 'minced beef, 4½ oz'], ['250 g **de bœuf haché**', 'minced beef, 9 oz'], ['500 g **de bœuf haché**', 'minced beef, 18 oz']) }, { pic: 'tt-oignon', amounts: amounts(['1 petit **oignon**', 'a small onion'], ['1 **oignon**', 'onion'], ['2 **oignons**', 'onions']) },
      { pic: 'tt-pdt', amounts: amounts(['1 petite **pomme de terre**', 'a small potato'], ['1 **pomme de terre**', 'potato'], ['2 **pommes de terre**', 'potatoes']) }, { pic: 'tt-jaune', amounts: amounts(['1 **jaune d’œuf**', 'egg yolk'], ['1 **jaune d’œuf**', 'egg yolk'], ['2 **jaunes d’œufs**', 'egg yolks']) },
    ],
  }),

  recipe('recette', { fr: 'la recette', en: 'Réjean’s tourtière, for six people.', from: 1, time: [['Préparation', '40 min'], ['Cuisson', '1 h 25'], ['Pause', '1 h']], steps: [
    { pic: 'tt-1', ...s('Faites revenir l’oignon et l’ail, puis ajoutez la viande hachée, l’eau et les épices.', 'Soften the onion and the garlic, then add the minced meat, the water and the spices.', 'm2') },
    { pic: 'tt-2', ...s('Laissez mijoter dix minutes. Ajoutez la pomme de terre râpée, et encore trente minutes de patience.', 'Let it simmer for ten minutes. Add the grated potato, and thirty more minutes of patience.', 'm2') },
    { pic: 'tt-3', ...s('Laissez refroidir : une viande chaude ramollit la pâte.', 'Let it cool: hot meat makes the pastry soft.', 'm2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'tt-4', ...s('Étalez la moitié de la pâte dans le moule, et versez la viande dessus.', 'Roll out half of the pastry into the tin (23 cm, 9 inches), and put the meat on it.', 'm2') },
    { pic: 'tt-5', ...s('Couvrez avec le reste de la pâte, pincez le bord et faites un trou au milieu.', 'Cover with the rest of the pastry, pinch the edge and make a hole in the middle.', 'm2') },
    { pic: 'tt-6', ...s('Dorez au jaune d’œuf, puis enfournez pour quarante-cinq minutes, à cent quatre-vingt-dix degrés.', 'Brush with egg yolk, then bake for forty-five minutes at 190 °C (375 °F).', 'm2') },
  ], tip: mute('Pas de rose dans la viande : 71 °C au cœur.', 'No pink in the meat: 71 °C (160 °F) in the middle.') }),

  cook('Vingt-six à table', 'Réjean has flour up to his elbows. Your turn.', {
    end: 'tt-servi', served: s('Oh, qu’elle est belle ! On dirait celle de ma mère.', 'Oh, isn’t she lovely! She looks like my mother’s.', 'm2'),
    rounds: [
      { say: s('Hache l’oignon bien fin, puis fais-le revenir.', 'Chop the onion very finely, then soften it.', 'm2'), stage: 'tt-s-vide', after: 'tt-s-oignon', opts: [
        { pic: 'tt-entier', name: 'Half an onion', why: 'It is cut in two, no more: *coupé en deux*.' }, { pic: 'tt-fin', name: 'An onion in tiny cubes', ok: true, why: '*Haché fin*, finely chopped. *Une hache* is an axe: use a knife.' }, { pic: 'tt-rondelles', name: 'An onion in rings', why: 'These are *des rondelles*: good for the soup in Paris.' }] },
      { say: s('Un peu de cannelle : une demi-cuillerée, pas plus.', 'A little cinnamon: half a spoonful, no more.', 'm2'), stage: 'tt-s-viande', after: 'tt-m0', opts: [
        { pic: 'tt-demi', name: 'A small spoon of cinnamon', ok: true, why: '*Une demi-cuillerée*: *demi* does not change before the noun.' }, { pic: 'tt-tas', name: 'A heap of cinnamon', why: 'This is *un tas*, a heap. We are not making a cake.' }, { pic: 'tt-batons', name: 'Cinnamon sticks', why: 'These are *des bâtons*. Somebody will bite into one.' }] },
      { say: s('Laisse mijoter, jusqu’à ce qu’il ne reste presque plus d’eau.', 'Let it simmer until there’s almost no water left.', 'm2'), stage: 'tt-m0', after: 'tt-m2', clock: { stages: ['tt-m0', 'tt-m1', 'tt-m2', 'tt-m3'], right: 2, says: ['It is a soup.', 'There is still some water.', 'Hardly any water left: *presque plus d’eau*.', 'It sticks, it smokes: *ça colle*.'], early: 'Too wet: the pastry would swim.', late: '*Ça colle !* Open the door, quick.', good: '*Presque plus*: hardly any left. The potato has done its work.', act: ['Éteindre', 'Turn it off'] } },
      { say: s('C’est encore chaud. Mets-la dehors, dans la neige !', 'It’s still hot. Put it outside, in the snow!', 'm2'), stage: 'tt-s-chaude', after: 'tt-m2', opts: [
        { pic: 'tt-four', name: 'The meat in the oven', why: 'This is *au four*. He wants it cold.' }, { pic: 'tt-table', name: 'The meat on the table', why: 'This is *sur la table*, and the cat is looking at it.' }, { pic: 'tt-dehors', name: 'The meat outside, in the snow', ok: true, why: '*Dehors*, outside; *dedans*, inside. The largest fridge in the world.' }] },
      { say: s('Couvre avec la pâte, et n’oublie pas le trou, au milieu, pour la vapeur.', 'Cover it with the pastry, and don’t forget the hole, in the middle, for the steam.', 'm2'), stage: 'tt-s-fond', after: 'tt-s-couverte', opts: [
        { pic: 'tt-cote', name: 'A lid with a hole at the edge', why: 'There is a hole, but *au bord*, not *au milieu*.' }, { pic: 'tt-sans', name: 'A lid without a hole', why: 'No hole: the steam will make its own, and not a pretty one.' }, { pic: 'tt-trou', name: 'A lid with a hole in the middle', ok: true, why: '*Un trou au milieu*: the steam goes out, the pastry stays crisp.' }] },
      { say: s('Et maintenant, au four ! Je la veux bien dorée.', 'And now, into the oven! I want it nicely golden.', 'm2'), stage: 'tt-b0', after: 'tt-b2', clock: { stages: ['tt-b0', 'tt-b1', 'tt-b2', 'tt-b3'], right: 2, says: ['It is white.', 'It is pale: *blonde*.', 'It is golden: *dorée*.', 'It is black.'], early: 'A little patience: it is still *blonde*.', late: 'Twenty-six people, and nothing to eat. *Trop tard !*', good: '*Bien dorée*: and the whole street can smell it.', act: ['Sortir la tourtière', 'Take it out'] } },
    ],
  }),

  ex('carte', { kind: 'fill', title: 'A card from the snow', how: 'Gabin writes to his great-aunt Odile, in France. Give him back his words.', items: [
    { text: ['Chère Odile, ici, on [dîne] à midi et on soupe à six heures. Le premier jour, je suis arrivé en [retard] !', 'Le 24, après le [souper], on a attendu minuit pour manger encore : c’est le [réveillon].'], en: ['Dear Odile, here people have lunch at noon and supper at six.', 'On the first day, I arrived late!', 'On the 24th, after supper, we waited until midnight to eat again: it’s the réveillon.'], extra: ['goûter'] },
    { text: ['Il fait moins douze. Lou voudrait une [tuque], comme les enfants d’ici. Je n’aurai plus faim avant le mois de [mars]. Je t’embrasse, Gabin'], en: ['It’s twelve below zero.', 'Lou would like a woolly hat like the children here.', 'I won’t be hungry again until March.', 'Love, Gabin'], extra: ['neige'] },
  ] }, ['corner', 'tt-ketchup']),

  phrases('soir', { fr: 'la nuit du 24', en: 'To be a good guest at a table of twenty-six.', groups: [
    { pic: 'tt-entamee', title: 'You are full', lines: [s('C’était délicieux, mais je n’en peux plus !', 'It was delicious, but I can’t eat another thing!', 'm'), s('Bon, une toute petite pointe, alors.', 'Well, just a tiny slice, then.', 'm')] },
    { pic: 'tt-dehors', title: 'It is snowing hard', lines: [s('Attache ta tuque !', 'Hold on tight! (tie your woolly hat)', 'm2')] },
    { pic: 'tt-23h', title: 'At midnight', lines: [s('Joyeux Noël, tout le monde !', 'Merry Christmas, everybody!', 'm2')] },
  ], foot: '*Attache ta tuque !* You can say it before a storm, a fast drive, or a family dinner. *Une pointe*, in Québec, is a slice of pie: it has a point.' }),

  ex('nuit', { kind: 'steps', title: 'The longest day', how: 'It is 24 December at Réjean’s. Somebody has mixed up the photographs. Touch the moments in order.', lines: [
    { text: 'On déjeune : des œufs, des rôties, du café.', why: 'In Québec, the day begins with *le déjeuner*.' },
    { text: 'On dîne debout, une soupe à la main.', why: '*Dîner* is at noon, and there is no time to sit down.' },
    { text: 'On pellette la neige devant la porte, avant la nuit.', why: '*Une pelle*, a shovel; *pelleter*, to shovel. In December, night falls at about four.' },
    { text: 'On soupe légèrement, pour garder de la place.', why: 'The evening meal, but a small one: the night will be long.' },
    { text: 'On réveillonne : la tourtière arrive, et les chansons.', why: '*Le réveillon*, at last, around midnight.' },
    { text: 'On cherche ses bottes, et on dort debout.', why: 'Three in the morning. *Dormir debout*: to be asleep on your feet.' },
  ] }, ['corner', 'tt-23h']),

  ex('jour', { kind: 'cross', title: 'A day in Québec', how: 'Réjean tells you about his day, in Québec. Cross out the wrong word.', items: [
    'Le matin, je [déjeune|soupe|In Québec, *déjeuner* is the first meal of the day.] à six heures, avant le travail.',
    'À midi, je [dîne|soupe|At noon, in Québec, *on dîne*.] avec les gars, dans le camion.',
    'Vers trois heures, je prends une petite [collation|réveillon|*Une collation*, a snack. *Le réveillon* is at Christmas, at midnight.].',
    'Le soir, on [soupe|déjeune|In the evening, in Québec, *on soupe*.] tôt, avec les enfants.',
    'Et le 24 décembre, on [réveillonne|dîne|The great night meal: *on réveillonne*.] jusqu’à trois heures du matin !',
  ] }, ['corner', 'tt-19h']),

  seat('À quelle heure ?', 'Réjean speaks as in Québec, Odile as in France. Turn the hands to the hour when they expect you.', { end: 'd', bravo: 'Vous êtes à l’heure !', rounds: [
    { who: 'Réjean', say: s('Demain, viens déjeuner à la maison !', 'Come and have “déjeuner” with us tomorrow!', 'm2'), stage: 'a', after: 'a', clock: { stages: ['c', 'a', 'b', 'd'], right: 1, says: ['Seven in the evening.', 'Eight in the morning.', 'Noon.', 'Half past eleven at night.'], early: 'In Québec, *déjeuner* is in the morning. Move the hands.', late: 'Too late: the eggs are cold. In Québec, *déjeuner* is in the morning.', good: 'In Québec, *le déjeuner* is the first meal: eight o’clock, eggs and coffee.', act: ['J’arrive !', 'I’m coming!'] } },
    { who: 'Odile', say: s('Demain, viens déjeuner à la maison !', 'Come and have “déjeuner” with us tomorrow!', 'f'), stage: 'a', after: 'b', clock: { stages: ['a', 'b', 'c', 'd'], right: 1, says: ['Eight in the morning.', 'Noon.', 'Seven in the evening.', 'Half past eleven at night.'], early: 'Odile is in France, and in her dressing gown. Later.', late: 'She waited for you all afternoon. In France, *déjeuner* is at noon.', good: 'The same sentence, but Odile is in France: *le déjeuner* is at noon, or at one.', act: ['J’arrive !', 'I’m coming!'] } },
    { who: 'Réjean', say: s('Dimanche, on t’attend pour souper.', 'On Sunday, we’re expecting you for supper.', 'm2'), stage: 'b', after: 'c', clock: { stages: ['a', 'b', 'c', 'd'], right: 2, says: ['Eight in the morning.', 'Noon.', 'Seven in the evening.', 'Half past eleven at night.'], early: 'Too early: at noon, in Québec, *on dîne*.', late: 'They are in bed. *Souper* is the ordinary evening meal.', good: '*Le souper*: the evening meal, in Québec, in Belgium and in Switzerland.', act: ['J’arrive !', 'I’m coming!'] } },
    { who: 'Odile', say: s('Dimanche, tu restes dîner avec nous ?', 'Will you stay for dinner with us on Sunday?', 'f'), stage: 'b', after: 'c', clock: { stages: ['d', 'a', 'b', 'c'], right: 3, says: ['Half past eleven at night.', 'Eight in the morning.', 'Noon.', 'Seven in the evening.'], early: 'In France, *dîner* is in the evening. Turn a little more.', late: 'Dinner is over, and Odile is asleep. Turn the hands again.', good: 'Odile is in France: *dîner* is in the evening, from seven or eight.', act: ['Je reste !', 'I’m staying!'] } },
    { who: 'Réjean', say: { ...s('Et le 24, on réveillonne. Apporte ton appétit !', 'And on the 24th, we have the réveillon. Bring your appetite!', 'm2'), read: 'Et le vingt-quatre, on réveillonne. Apporte ton appétit !' }, stage: 'c', after: 'd', clock: { stages: ['a', 'b', 'c', 'd'], right: 3, says: ['Eight in the morning.', 'Noon.', 'Seven in the evening.', 'Half past eleven at night.'], early: 'Not yet: *réveillonner* is a night word.', late: 'The last song has been sung. Turn the hands again.', good: '*Le réveillon*: around midnight, with twenty-six people and three *tourtières*.', act: ['J’arrive !', 'I’m coming!'] } },
  ] }),
  fin);
