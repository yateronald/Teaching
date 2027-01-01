// 13. L’office. All the year round: what is measured, what is held, how things are cut, the twelve recipes on cards,
// and a table at the restaurant.
import { cards, chapter, ex, fin, grid, h, menu, mine, mute, nb, open, oven, p, phrases, pics, s, scene, seat, text } from './make';

export const C13 = chapter('office',
  open('Des bocaux, des tiroirs, douze recettes, et un chat.', 'Jars, drawers, twelve recipes, and a cat.',
    s('Dans l’office d’Odile, chaque chose a sa place. Mais personne n’a jamais su laquelle.', 'In Odile’s pantry, everything has its place. But nobody has ever known which one.', 'f'),
    ['*une cuillère à soupe*: 15 ml, and the button of the oven', '*la passoire, le fouet*; *en dés, en rondelles*', '*verse, versez, verser*: three ways to write a recipe', '*je vais prendre…*: to order at the restaurant']),

  text('mesures',
    h('Cups, grams, spoons'),
    p('French recipes weigh what is dry. No scales? Count in cups.'),
    grid(['on the page', 'it is', 'in English'], '1.45fr .7fr 1.15fr', ['*une cuillère à café*', '5 ml', '1 teaspoon'], ['*une cuillère à soupe*', '15 ml', '1 tablespoon'], ['*un verre*', '20 cl', '¾ cup and a bit'], ['*un quart de litre*', '25 cl', '1 cup']),
    grid(['one cup of…', '', 'is'], '1fr 1.2fr .8fr', ['flour', '*de la farine*', '125 g'], ['sugar', '*du sucre*', '200 g'], ['rice', '*du riz*', '200 g'], ['butter', '*du beurre*', '225 g']),
    nb('On a packet, *c. à s.* and *c. à c.* are the two spoons. In Québec, one *tasse* is 250 ml.')),

  oven('four', {
    fr: 'le four', en: 'Four dishes of the book, four places of the button. Turn it.',
    stops: [
      { c: 160, f: 320, th: '5–6', pic: 'gr-6', dish: 'Le gratin dauphinois', who: 'Bertrand', say: s('Au four, à cent soixante degrés.', 'Into the oven, at a hundred and sixty degrees.', 'm2') },
      { c: 190, f: 375, th: '6–7', pic: 'tt-tourtiere', dish: 'La tourtière', who: 'Réjean', say: s('Dorez au jaune d’œuf, puis enfournez pour quarante-cinq minutes, à cent quatre-vingt-dix degrés.', 'Brush with egg yolk, then bake for forty-five minutes at 190 °C.', 'm2') },
      { c: 200, f: 390, th: '6–7', pic: 'ta-6', dish: 'La tarte Tatin', who: 'Solange', say: s('Enfournez pour trente minutes, à deux cents degrés.', 'Put in the oven for thirty minutes, at 200 °C.', 'f2') },
      { c: 300, pic: 'so-6', dish: 'La soupe à l’oignon', who: 'Lucien', say: s('Couvre de fromage, et cinq minutes sous le gril !', 'Cover it with cheese, and five minutes under the grill!', 'm2') },
    ],
    rules: ['Old French ovens count in *thermostats*. Multiply by thirty: *thermostat 6* is 180 °C.', 'With a fan, *en chaleur tournante*, take away 20 °C.', 'From °C to °F: double it, take away a tenth, add 32.'],
  }),

  scene('etageres', { fr: 'Les étagères', en: 'Twelve guests came, and each left something here. The cat was here before.', low: true, items: [
    { x: 42, y: 25, ...s('l’étagère', 'the shelf') }, { x: 13, y: 43, ...s('la farine', 'flour') }, { x: 52, y: 43, ...s('le riz', 'rice') }, { x: 62, y: 65, ...s('un chat', 'a cat') },
  ] }, { en: 'One jar of jam is missing. Nobody knows why.', low: true, items: [
    { x: 24, y: 43, ...s('la confiture', 'jam') }, { x: 20, y: 63, ...s('le sirop d’érable', 'maple syrup') }, { x: 51, y: 50, ...s('le miel', 'honey') }, { x: 79, y: 74, ...s('une échelle', 'a ladder') },
  ] }),

  pics('ustensiles', { fr: 'les ustensiles', en: 'Nine things to hold. With these, you can cook the whole book.', items: [
    { pic: 'of-casserole', ...s('la casserole', 'the saucepan') }, { pic: 'of-poele', ...s('la poêle', 'the frying pan') }, { pic: 'of-passoire', ...s('une passoire', 'a colander, a sieve') },
    { pic: 'of-louche', ...s('la louche', 'the ladle') }, { pic: 'of-planche', ...s('une planche à découper', 'a chopping board') }, { pic: 'of-couteau', ...s('le couteau', 'the knife') },
    { pic: 'of-saladier', ...s('le saladier', 'the mixing bowl') }, { pic: 'of-fouet', ...s('le fouet', 'the whisk') }, { pic: 'of-rape', ...s('la râpe', 'the grater') },
  ], foot: '*Le poêle* heats the room. *La poêle* cooks the egg.' }),
  ex('outils', { kind: 'match', title: 'What do you need?', how: 'Tie each job to the thing that does it.', start: '', pairs: [
    { left: 'égoutter les pâtes', right: 'une passoire', why: '*Égoutter* is to let the water run out, through the holes: *une passoire*.' },
    { left: 'servir la soupe', right: 'une louche', why: '*Une louche*: the big deep spoon that serves soup, or crêpe batter.' },
    { left: 'battre les œufs', right: 'un fouet', why: '*Battre*, to beat: *un fouet*, a whisk, puts air into the eggs.' },
    { left: 'couper le pain', right: 'un couteau', why: '*Un couteau*, a knife. Lou would say: your hands.' },
    { left: 'râper du comté', right: 'une râpe', why: '*Râper* and *une râpe*: the verb is inside the thing.' },
  ] }, ['desk', 'of-passoire', 'of-louche', 'of-fouet', 'of-rape']),

  pics('carotte', { fr: 'une carotte', en: 'One carrot, nine ways: *Coupez-la en dés…*', items: [
    { pic: 'of-carotte', ...s('une carotte entière', 'a whole carrot') }, { pic: 'of-morceaux', ...s('en gros morceaux', 'in big pieces') }, { pic: 'of-rondelles', ...s('en rondelles', 'in round slices') },
    { pic: 'of-batonnets', ...s('en bâtonnets', 'in sticks') }, { pic: 'of-des', ...s('en petits dés', 'in small dice') }, { pic: 'of-lamelles', ...s('en lamelles', 'in thin strips') },
    { pic: 'of-rapee', ...s('râpée', 'grated') }, { pic: 'of-puree', ...s('en purée', 'mashed') }, { pic: 'of-croquee', ...s('croquée par Lou', 'crunched by Lou') },
  ], foot: '*En dés* never changes. *Râpée* agrees: *du fromage râpé*.' }),
  ex('coupe', { kind: 'pick', title: 'How do you want it?', how: 'Which word is missing on the recipe?', cards: [
    { front: 'Pour le bébé, écrase la carotte ___.', hint: 'mashed', options: ['en bâtonnets', 'en purée', 'en rondelles'], ok: 1, why: '*Écraser* is to crush. What you get is *une purée*.' },
    { front: 'Pour la tremper dans la sauce, coupe-la ___.', hint: 'in sticks', options: ['en bâtonnets', 'en purée', 'en petits dés'], ok: 0, why: '*Un bâton* is a stick, *un bâtonnet* a small one.' },
    { front: 'J’ai mis du fromage ___ sur les pâtes.', hint: 'grated', options: ['râpée', 'râpés', 'râpé'], ok: 2, why: '*Du fromage* is masculine, and singular: *râpé*.' },
    { front: 'Coupe la banane ___, bien épaisses.', hint: 'in round slices', options: ['en rondelles', 'en gros morceaux', 'en lamelles'], ok: 0, why: 'Round slices, *des rondelles épaisses*: this is Aya’s alloco.' },
    { front: 'Une carotte ___, avec du citron : c’est une entrée.', hint: 'grated', options: ['râpé', 'râpée', 'en râpe'], ok: 1, why: '*Une carotte* is feminine: *râpée*. *Une râpe* is the grater itself.' },
    { front: 'Pour le couscous, laisse les légumes en ___.', hint: 'big pieces', options: ['gros morceaux', 'petits dés', 'purée'], ok: 0, why: '*De gros morceaux*: small ones melt into the broth after an hour.' },
  ] }, ['band', 'of-carotte', 'of-rondelles', 'of-des', 'of-rapee']),

  text('trois-facons',
    h('Three ways to write a recipe'),
    p('Your friend says *verse*. The book says *versez*. The card on the fridge says *verser*. The dish is the same.'),
    grid(['', 'to a friend', 'in a book', 'on a card'], '.85fr 1fr 1.05fr 1fr', ['pour', '**verse**', '**versez**', '**verser**'], ['put', '**mets**', '**mettez**', '**mettre**'], ['make', '**fais**', '**faites**', '**faire**'], ['serve', '**sers**', '**servez**', '**servir**'], ['wait', '**attends**', '**attendez**', '**attendre**']),
    p('When something must not be done, *ne… pas* goes round the order, but *ne pas* stands together before the infinitive:'),
    grid(['in a book', 'on a card'], '1fr 1fr', ['*N’ouvrez pas le four.*', '*Ne pas ouvrir le four.*'], ['*Ne la rincez pas.*', '*Ne pas la rincer.*']),
    nb('The same words are on doors and in trains: *Pousser. Tirer. Ne pas fumer.*')),
  ex('fiche', { kind: 'type', title: 'On the card', how: 'Gabin copies the book on a card. Write the verb the way a card does.', items: [
    { q: '___ le saladier au frais.', verb: 'mettez', answers: ['Mettre'], why: '*Mettez* in the book, *mettre* on the card.' },
    { q: '___ fondre le beurre.', verb: 'faites', answers: ['Faire'], why: '*Faites* is the *vous* of *faire*. *Faire fondre*, to melt: two verbs, and both as in the dictionary.' },
    { q: '___ avec du riz.', verb: 'servez', answers: ['Servir'], why: '*Servez* comes from *servir*.' },
    { q: 'Ne pas ___ les pommes de terre.', verb: 'rincez', answers: ['rincer'], why: '*Ne pas rincer*: *ne* and *pas* together, then the verb. The gratin needs the starch.' },
    { q: '___ dix minutes avant de couper.', verb: 'attendez', answers: ['Attendre'], why: '*Attendez*, *attendre*. It is the hardest line of every recipe.' },
  ] }, ['side', 'of-saladier', 'gr-beurre', 'cl-riz', 'gr-pdt', 'ta-6']),

  cards('fiches-1', [
    { id: 'crepes', time: '4 personnes · 1 h 40', needs: '250 g de farine, 4 œufs, 50 cl de lait, 2 cuillerées de sucre, 1 pincée de sel, 50 g de beurre.', steps: ['Mélanger la farine, le sucre, le sel, les œufs, puis le lait.', 'Ajouter le beurre fondu.', 'Laisser reposer une heure.', 'Cuire des deux côtés.'] },
    { id: 'soupe', time: '4 personnes · 1 h 30', needs: '800 g d’oignons, 50 g de beurre, 1 cuillerée d’huile, 1 cuillerée de farine, 15 cl de vin blanc, 1,2 l de bouillon, 8 tranches de pain, 150 g de comté.', steps: ['Émincer les oignons.', 'Faire brunir 45 min.', 'Ajouter la farine, le vin, le bouillon. Mijoter 20 min.', 'Couvrir de pain et de fromage, gratiner.'] },
    { id: 'alloco', time: '4 personnes · 50 min', needs: '4 bananes plantains très mûres, 50 cl d’huile, 4 tomates, 1 oignon, 1 piment, du sel.', steps: ['Préparer la sauce : 15 min à feu doux.', 'Couper les bananes en rondelles épaisses.', 'Faire frire 5 min.', 'Égoutter, servir tout de suite.'] },
  ]),
  cards('fiches-2', [
    { id: 'yassa', time: '4 personnes · 1 nuit, puis 1 h 45', needs: '1,3 kg de poulet, 1 kg d’oignons, 4 citrons verts, 2 cuillerées de moutarde, 3 gousses d’ail, 1 piment, 400 g de riz.', steps: ['Mariner toute la nuit.', 'Dorer le poulet.', 'Faire revenir les oignons 20 min.', 'Mijoter 40 min avec la marinade.'] },
    { id: 'couscous', time: '4 personnes · 1 nuit, puis 2 h 45', needs: '500 g de semoule, 800 g d’agneau, 100 g de pois chiches, 2 oignons, 2 tomates, et cinq légumes.', steps: ['Tremper les pois chiches.', 'Dorer la viande, ajouter 2 l d’eau, cuire 1 h.', 'Ajouter les légumes : 50 min.', 'Cuire la semoule à la vapeur, trois fois.'] },
    { id: 'ratatouille', time: '4 personnes · 1 h 50', needs: '2 aubergines, 3 courgettes, 2 poivrons, 800 g de tomates, 2 oignons, 3 gousses d’ail, 10 cl d’huile d’olive.', steps: ['Couper en gros cubes.', 'Dorer chaque légume à part.', 'Cuire les oignons, l’ail, les tomates.', 'Tout réunir et mijoter 30 min.'] },
  ]),
  cards('fiches-3', [
    { id: 'colombo', time: '4 personnes · 1 h 20', needs: '2 cuillerées de poudre à colombo, 1 aubergine, 400 g de giraumon, 1 christophine, 3 pommes de terre, 1 oignon, 2 cives, 1 piment entier, 1 citron vert, 20 cl de lait de coco.', steps: ['Faire revenir l’oignon et les cives, puis la poudre, une minute.', 'Ajouter les légumes et 50 cl d’eau.', 'Mijoter 35 min.', 'Retirer le piment, ajouter le lait de coco et le citron vert.'] },
    { id: 'gratin', time: '4 personnes · 1 h 55', needs: '1 kg de pommes de terre, 40 cl de lait, 40 cl de crème, 1 gousse d’ail, 30 g de beurre, de la muscade.', steps: ['Frotter le plat d’ail et de beurre.', 'Couper en tranches fines, ne pas rincer.', 'Verser le lait et la crème chauds.', 'Cuire 1 h 15 à 160 °C.'] },
    { id: 'gaufres', time: '10 gaufres · 2 h', needs: '500 g de farine, 15 cl de lait, 25 g de levure, 2 œufs, 200 g de beurre, 250 g de sucre perlé, du sel.', steps: ['Pétrir la pâte 10 min.', 'Laisser lever une heure.', 'Ajouter le sucre, faire dix boules, attendre 15 min.', 'Cuire 3 à 4 min.'] },
  ]),
  cards('fiches-4', [
    { id: 'tourtiere', time: '6 personnes · environ 3 h', needs: '500 g de pâte brisée, 500 g de porc et 250 g de bœuf hachés, 1 oignon, 1 pomme de terre, 1 jaune d’œuf, des épices.', steps: ['Cuire la viande et les épices 40 min.', 'Laisser refroidir.', 'Remplir, couvrir, faire un trou.', 'Cuire 45 min à 190 °C.'] },
    { id: 'fondue', time: '4 personnes · 35 min', needs: '400 g de gruyère, 400 g de vacherin fribourgeois, 3 dl de vin blanc, 4 c. à café de fécule, 800 g de pain, 1 gousse d’ail, 2 cl de kirsch.', steps: ['Couper le pain en cubes.', 'Faire fondre le gruyère dans le vin, avec la fécule.', 'Ajouter le vacherin : ne plus laisser bouillir.', 'Verser le kirsch, manger aussitôt.'] },
    { id: 'tatin', time: '6 personnes · 1 h 30', needs: '1,3 kg de pommes, 150 g de sucre, 100 g de beurre, 250 g de pâte brisée.', steps: ['Faire un caramel ambré, ajouter le beurre.', 'Serrer les pommes, cuire 20 min.', 'Couvrir de pâte : 30 min à 200 °C.', 'Attendre 10 min, retourner.'] },
  ]),

  menu('carte', {
    fr: 'Chez Odile', en: 'If the red notebook were a restaurant, this would be its menu.',
    deals: [['Entrée + plat, ou plat + dessert', '19 €'], ['Entrée + plat + dessert', '24 €']],
    parts: [
      ['Les entrées', 'starters', ['Soupe à l’oignon gratinée', '8 €'], ['Alloco, sauce tomate pimentée', '7 €']],
      ['Les plats', 'main courses', ['Poulet yassa, riz blanc', '15 €'], ['Tourtière au porc et au bœuf', '16 €'], ['Colombo de légumes, riz blanc', '14 €'], ['Fondue moitié-moitié, dès deux personnes', '21 € par personne']],
      ['Les desserts', 'desserts', ['Crêpe au beurre et au sucre', '5 €'], ['Tarte Tatin', '8 €']],
      ['Les boissons', 'drinks', ['Carafe d’eau', 'offerte'], ['Bolée de cidre', '4 €']],
    ],
    foot: mute('La fondue n’est pas dans les formules. Service compris. Allergies ? Demandez-nous !', 'In France, *une entrée* is the starter, and *la carte* is the whole list. *Une formule* is a set meal.'),
  }),
  ex('carte', { kind: 'choose', title: 'Before you order', how: 'The menu is on the other page. Choose the right answer.', items: [
    { q: '*Poulet yassa* and *tarte Tatin*: how much?', options: [{ text: '23 €', why: '15 and 8 make 23. But look at the green box: main course and dessert, together, cost less.' }, { text: '19 €', ok: true, why: '*Plat + dessert*: 19 €. That is 4 € less than one by one.' }, { text: '24 €', why: 'This *formule* is for three dishes, with *une entrée*.' }] },
    { q: 'Your friend eats no meat. What is for them?', options: [{ text: 'La tourtière', why: '*Au porc et au bœuf*: there are two meats in it.' }, { text: 'Le poulet yassa', why: '*Du poulet* is chicken.' }, { text: 'Le colombo', ok: true, why: '*Colombo de légumes*: vegetables and spices.' }] },
    { q: 'You are alone tonight. What can’t you order?', options: [{ text: 'La fondue', ok: true, why: '*Dès deux personnes*: from two people. Come back with a friend.' }, { text: 'La carafe d’eau', why: 'It is for everybody, and it is free: *offerte*.' }, { text: 'La soupe à l’oignon', why: 'A bowl of soup is for one person.' }] },
    { q: '*Service compris*. What do you leave on the table?', options: [{ text: '15 %, it is the rule', why: 'There is no such rule: the service is in the price already, *compris*.' }, { text: 'A coin or two, if you like', ok: true, why: 'Service is in the price. Many people leave a little, *un pourboire*, when they were happy.' }, { text: 'Nothing: a tip is an insult', why: 'Nobody is offended by a tip. It is free: you decide.' }] },
  ] }, ['corner', 'of-menu']),

  phrases('restaurant', { fr: 'au restaurant', en: 'Six sentences, from the door to the bill.', groups: [
    { pic: 'of-deux', title: 'You arrive', lines: [s('Une table pour deux, s’il vous plaît.', 'A table for two, please.')] },
    { pic: 'of-menu', title: 'You hesitate', lines: [s('Qu’est-ce que vous nous conseillez ?', 'What do you recommend?')] },
    { pic: 'of-carafe', title: 'You are thirsty', lines: [s('Une carafe d’eau, s’il vous plaît.', 'A jug of tap water, please. It is free.')] },
    { pic: 'of-noix', title: 'You are careful', lines: [s('Je suis allergique aux noix.', 'I’m allergic to nuts.')] },
    { pic: 'of-addition', title: 'You leave', lines: [s('L’addition, s’il vous plaît.', 'The bill, please.'), s('Je peux payer par carte ?', 'Can I pay by card?')] },
  ] }),
  seat('Chez Odile', 'For one evening, Gabin is the waiter. You have come with Lou. Answer him.', {
    end: 'twp', bravo: 'Bonne soirée !', served: s('Merci, et à très bientôt chez Odile !', 'Thank you, and see you very soon at Odile’s!', 'm'),
    rounds: [
      { who: 'Gabin', say: s('Vous avez réservé ?', 'Have you booked?', 'm'), want: 'You have: for two people.', stage: 'r', after: 'm', says: [
        { fr: 'Non, je suis en retard.', en: 'No, I’m late.', why: 'You did book, and he is asking about the table, not about the time.' }, { fr: 'Oui, une table pour deux.', en: 'Yes, a table for two.', ok: true, why: 'He takes the small card away, and brings the menus.' }, { fr: 'Oui, deux tables, merci.', en: 'Yes, two tables, thank you.', why: 'You would each eat alone! *Une table pour deux*: one table.' }] },
      { who: 'Gabin', say: s('Vous avez choisi ?', 'Have you chosen?', 'm'), want: 'Order the yassa for you, and the colombo for Lou.', stage: 'm', after: 's', says: [
        { fr: 'Je vais prendre le poulet yassa, et le colombo pour elle.', en: 'I’ll have the yassa, and the colombo for her.', ok: true, why: '*Je vais prendre…* is what people say, everywhere.' }, { fr: 'Je vais apporter le poulet yassa et le colombo.', en: 'I’ll bring the yassa and the colombo.', why: '*Apporter* is to bring: this is what the waiter does.' }, { fr: 'J’ai fini le poulet yassa, et elle, le colombo.', en: 'I’ve finished the yassa, and she the colombo.', why: 'You have not started yet! *Fini* is for later.' }] },
      { who: 'Gabin', say: s('Et comme boisson ?', 'And to drink?', 'm'), want: 'Ask for water that you do not pay for.', stage: 's', after: 'sw', says: [
        { fr: 'Une bouteille d’eau, s’il vous plaît.', en: 'A bottle of water, please.', why: 'A bottle is on the bill. Tap water, which is free, comes in *une carafe*.' }, { fr: 'Un verre à eau, s’il vous plaît.', en: 'A water glass, please.', why: '*Un verre à eau* is the glass, and it is empty. And you have two already.' }, { fr: 'Une carafe d’eau, s’il vous plaît.', en: 'A jug of tap water, please.', ok: true, why: 'Free, cold, and always correct.' }] },
      { who: 'Gabin', say: s('Et pour finir, une petite tarte Tatin ?', 'And to finish, a little tarte Tatin?', 'm'), want: 'Say yes, for you and for Lou. Ask about nuts: Lou is allergic.', stage: 'sw', after: 'tw', says: [
        { fr: 'Deux, s’il vous plaît, avec beaucoup de noix !', en: 'Two, please, with lots of nuts!', why: 'That is the opposite: *avec*, with. Poor Lou.' }, { fr: 'Avec plaisir. Est-ce qu’il y a des noix dedans ?', en: 'With pleasure. Are there nuts in it?', ok: true, why: 'There are none: apples, sugar, butter, flour. But he went to check, and he was right.' }, { fr: 'Non merci, sans façon. L’addition !', en: 'No thank you. The bill!', why: 'Lou is looking at you. She has already picked up her spoon.' }] },
      { who: 'Gabin', say: s('Deux formules à dix-neuf euros : ça fait trente-huit euros.', 'Two set meals at nineteen euros: that’s thirty-eight euros.', 'm'), want: 'Main course and dessert, twice. Pay the exact money.', stage: 'twa', after: 'twp', pay: { sum: 3800, coins: [2000, 1000, 500, 200, 100], less: 'Not enough yet. *Trente-huit*: thirty-eight.', more: 'Too much. *Trente-huit*, not *quarante-huit*. Take it back.', good: '*Trente-huit euros*. Lou adds a coin for the waiter, *un pourboire*. It is chocolate.' } },
    ],
  }),

  mine('ma-recette', {
    fr: 'ma recette', en: 'Number thirteen is yours. Write in French: *verse*, *versez* or *verser*. It stays in the notebook.',
    title: mute('Le nom du plat', 'the name of the dish'), needs: mute('Il faut…', 'what you need'), steps: mute('On fait…', 'what you do'),
    tip: mute('Et maintenant, qui invitez-vous ?', 'And now, who will you invite?'),
  }),
  fin,
);
