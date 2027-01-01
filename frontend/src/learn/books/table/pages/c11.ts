// 11. La fondue. Fribourg, January: il faut, il ne faut pas, on a le droit; the law of the pot, and the forfeits.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, phrases, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));

export const C11 = chapter('fondue',
  open('Un seul plat, cinq fourchettes, et beaucoup de règles.', 'One dish, five forks, and a great many rules.',
    s('Blaise Aebischer, de Fribourg, garde les vaches en été et le caquelon en hiver.', 'Blaise Aebischer, from Fribourg, looks after the cows in summer and the fondue pot in winter.', 'f'),
    ['*il faut, on doit*: you must', '*il ne faut pas*: you must not', '*on a le droit de*: you may', 'what happens to the person who loses their bread']),

  stock({
    fr: 'Pour la fondue, il faut…', en: 'You need… Set the number of guests.', pic: 'fondue',
    foot: 'And a clove of garlic, some pepper. Children, or no alcohol? Apple juice with a little lemon instead of the wine, and no kirsch. Milk and wheat in it, sulphites in the wine.',
    steps: [
      { n: 2, who: mute('Pour deux personnes', 'for two people') }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people', 'm2'), say: 'Pour quatre personnes : quatre cents grammes de gruyère, quatre cents grammes de vacherin, huit cents grammes de pain, trois décilitres de vin blanc, et deux centilitres de kirsch.' } }, { n: 8, who: mute('Pour huit personnes', 'for eight people') },
    ],
    items: [
      { pic: 'fd-gruyere', amounts: amounts(['200 g **de gruyère**', 'grated, 7 oz'], ['400 g **de gruyère**', 'grated, 14 oz'], ['800 g **de gruyère**', 'grated, 1¾ lb']) }, { pic: 'fd-vacherin', amounts: amounts(['200 g **de vacherin**', 'from Fribourg, 7 oz'], ['400 g **de vacherin**', 'from Fribourg, 14 oz'], ['800 g **de vacherin**', 'from Fribourg, 1¾ lb']) },
      { pic: 'fd-pain', amounts: amounts(['400 g **de pain**', 'yesterday’s bread, 14 oz'], ['800 g **de pain**', 'yesterday’s bread, 1¾ lb'], ['1,6 kg **de pain**', 'yesterday’s bread, 3½ lb']) }, { pic: 'fd-vin', amounts: amounts(['1,5 dl **de vin blanc**', 'dry white wine, ⅔ cup'], ['3 dl **de vin blanc**', 'dry white wine, 1¼ cups'], ['6 dl **de vin blanc**', 'dry white wine, 2½ cups']) },
      { pic: 'fd-fecule', amounts: amounts(['2 c. à café **de fécule**', 'teaspoons of cornflour'], ['4 c. à café **de fécule**', 'teaspoons of cornflour'], ['8 c. à café **de fécule**', 'teaspoons of cornflour']) }, { pic: 'fd-kirsch', amounts: amounts(['1 cl **de kirsch**', 'cherry brandy'], ['2 cl **de kirsch**', 'cherry brandy'], ['4 cl **de kirsch**', 'cherry brandy']) },
    ],
  }),

  text('regles',
    h('You must, you must not'),
    p('Every table has its laws. French writes them in three colours: green, red, and no colour at all.'),
    grid(['', '', 'at Blaise’s table'], '.9fr 1.3fr 1.5fr',
      ['you must', '*il faut, on doit*', '**Il faut** remuer.'], ['you must not', '*il ne faut pas, on ne doit pas*', '**Il ne faut pas** arrêter.'], ['you may', '*on peut, on a le droit de*', '**On a le droit de** chanter.'], ['it is forbidden', '*il est interdit de*', '**Il est interdit de** bouder.'], ['no need to', '*on n’est pas obligé de*', '**On n’est pas obligé de** finir.']),
    p('The trap: *il ne faut pas* never means *you don’t need to*. It is a real no.'),
    nb('In speech, *ne* often falls: *faut pas !* Say it if you like, never write it.')),

  ex('droit', { kind: 'sort', fr: true, title: 'The law of the pot', how: 'Blaise reads the rules. Is it allowed, or is it forbidden?', trays: ['Permis', 'Interdit'], cards: [
    { front: 'On a le droit de chanter.', back: 'You’re allowed to sing.', tray: 0, why: '*Avoir le droit de*: to be allowed to.' },
    { front: 'Il ne faut pas laisser bouillir.', back: 'You mustn’t let it boil.', tray: 1, why: '*Il ne faut pas*: you must not.' },
    { front: 'On peut reprendre du pain.', back: 'You can have more bread.', tray: 0, why: '*On peut*: go ahead.' },
    { front: 'Défense de voler le pain du voisin.', back: 'No stealing your neighbour’s bread.', tray: 1, why: '*Défense de*, on signs: do not. Lou cannot read it, she says.' },
    { front: 'On n’est pas obligé de boire du vin.', back: 'You don’t have to drink wine.', tray: 0, why: 'You may, and you may not: nobody forces you. Tea is very good with it.' },
    { front: 'On ne doit pas mettre sa fourchette dans la bouche.', back: 'You mustn’t put your fork in your mouth.', tray: 1, why: '*On ne doit pas*: it goes back into the pot, for everybody.' },
    { front: 'Rien n’empêche de gratter le fond.', back: 'Nothing stops you from scraping the bottom.', tray: 0, why: '*Rien n’empêche de*: nothing prevents you from doing it.' },
    { front: 'Pas question de quitter la table !', back: 'No question of leaving the table!', tray: 1, why: '*Pas question de*: out of the question.' },
  ] }, ['band', 'fd-oui', 'fd-non', 'fd-oui', 'fd-non']),

  talk('gage', { fr: 'Perdu !', en: 'At Blaise’s table. Outside, one metre of snow. Inside, one fork for each.', where: 'Blaise, Lou and Gabin round a red pot of fondue, in a wooden room with the snowy mountains in the window', lines: [
    { who: 'Blaise', ...s('Chez nous, celui qui perd son pain a un gage.', 'In our house, whoever loses their bread has to pay a forfeit.', 'm2') },
    { who: 'Gabin', ...s('Un gage ? Quel genre de gage ?', 'A forfeit? What sort of forfeit?', 'm') },
    { who: 'Blaise', ...s('Chanter, faire la vaisselle… ou embrasser le chien.', 'Singing, doing the dishes… or kissing the dog.', 'm2') },
    { who: 'Lou', ...s('Oh ! J’ai perdu mon pain !', 'Oh! I’ve lost my bread!', 'f') },
    { who: 'Gabin', ...s('Lou ! Tu l’as fait exprès.', 'Lou! You did it on purpose.', 'm') },
    { who: 'Lou', ...s('Pas du tout. Il est où, le chien ?', 'Not at all. Where’s the dog?', 'f') },
  ] }),

  custom('mots', {
    fr: 'trois mots', en: 'Three words that you need before you sit down.', text: 'The rest can be learned with your mouth full.',
    items: [
      { pic: 'fd-caquelon', name: s('le caquelon', 'the pot', 'm2'), fr: '', en: 'Thick, heavy, with one handle. The whole table eats from it, and nobody may own it.' },
      { pic: 'fd-gage', name: s('un gage', 'a forfeit', 'm2'), fr: '', en: 'What you have to do when you have lost. The dog of the house knows this word very well.' },
      { pic: 'fd-religieuse', name: s('la religieuse', 'the crust at the bottom', 'm2'), fr: '', en: 'Word for word, the nun. Golden, crisp, stuck to the pot: the last pleasure, to be shared.' },
    ],
  }),

  ex('sens', { kind: 'choose', title: 'What did he mean?', how: 'Blaise gives a rule. Choose what it means for you.', items: [
    { q: 'Il ne faut pas que ça bouille.', options: [{ text: 'It must not boil.', ok: true, why: '*Il ne faut pas que*: it must not. And *bouille* is the subjunctive of *bouillir*.' }, { text: 'It need not boil.', why: 'That would be *ce n’est pas la peine que ça bouille*.' }, { text: 'It must boil.', why: 'There is a *ne… pas*, and Blaise is watching you.' }] },
    { q: 'Tu n’es pas obligé de finir.', options: [{ text: 'You must not finish.', why: 'That would be *il ne faut pas finir*.' }, { text: 'You must finish.', why: '*Obligé*, yes, but *n’… pas* takes it away.' }, { text: 'You may leave some.', ok: true, why: '*Ne pas être obligé de*: you choose.' }] },
    { q: 'Tu as le droit de reprendre du pain.', options: [{ text: 'Take the bread on the right.', why: '*À droite* is on the right. *Le droit* is a right, or the law.' }, { text: 'You may have more bread.', ok: true, why: '*Avoir le droit de*: to be allowed to. *Reprendre*: to take again.' }, { text: 'You have to give it back.', why: 'To give back is *rendre*.' }] },
    { q: 'Défense de toucher.', options: [{ text: 'Do not touch.', ok: true, why: '*Défense de* + a verb: the way signs say no.' }, { text: 'Touch to open.', why: 'Open what? It is a hot pot.' }, { text: 'No need to touch.', why: 'It is stronger than that: it is forbidden.' }] },
  ] }, ['corner', 'fd-perdu']),

  scene('fromagerie', { fr: 'La cave et la cuve', en: 'Forty wheels sleep on their wooden shelves. Somebody turns them, one by one, all year long.', low: true, items: [
    { x: 47, y: 31, ...s('la cave', 'the cellar', 'm2') }, { x: 72, y: 10, ...s('une meule de gruyère', 'a wheel of gruyère', 'm2') },
  ] }, { en: 'Blaise is cutting the curd. The cat is waiting for a mistake.', items: [
    { x: 40, y: 32, ...s('une cuve en cuivre', 'a copper vat', 'm2') },
  ] }),

  recipe('recette', { fr: 'la recette', en: 'Half gruyère, half vacherin: in Fribourg it is called *moitié-moitié*.', from: 1, time: [['Préparation', '20 min'], ['Cuisson', '15 min'], ['Repos', 'aucun']], steps: [
    { pic: 'fd-1', ...s('Coupez le pain en cubes, avec un peu de croûte à chaque morceau.', 'Cut the bread into cubes, with a little crust on each piece.', 'm2') },
    { pic: 'fd-2', ...s('Frottez le caquelon avec l’ail. Mélangez la fécule et le vin froid dedans.', 'Rub the pot with the garlic. Mix the cornflour and the cold wine in it.', 'm2') },
    { pic: 'fd-3', ...s('Ajoutez le gruyère, et faites fondre à feu doux, sans cesser de remuer.', 'Add the gruyère, and let it melt on a low heat, stirring all the time.', 'm2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'fd-4', ...s('Ajoutez le vacherin en petits morceaux. À partir de là, il ne faut plus que ça bouille.', 'Add the vacherin in small pieces. From then on, it must not boil.', 'm2') },
    { pic: 'fd-5', ...s('Versez le kirsch, poivrez, et remuez encore une minute.', 'Pour in the kirsch, add pepper, and stir for one more minute.', 'm2') },
    { pic: 'fd-6', ...s('Posez le caquelon sur un réchaud, à petite flamme, et mangez aussitôt.', 'Put the pot on a table burner, on a small flame, and eat at once.', 'm2') },
  ], tip: mute('On ne remplit jamais un réchaud allumé, ni un réchaud encore chaud.', 'Never fill a burner that is lit, or still hot. Let it cool first.') }),

  ex('ordre', { kind: 'order', title: 'Rules in pieces', how: 'The sheet on the wall has been torn. Put the words back in order.', items: [
    { words: ['Il ne faut', 'jamais', 'arrêter', 'de', 'remuer.'], en: 'You must never stop stirring.', why: '*Jamais* takes the place of *pas*; then *arrêter de* and a verb.' },
    { words: ['On n’a pas', 'le droit', 'de', 'bouder', 'à table.'], en: 'You’re not allowed to sulk at the table.', why: '*Avoir le droit **de*** + a verb.' },
    { words: ['Il est', 'interdit', 'de', 'voler', 'mon pain.'], en: 'It is forbidden to steal my bread.', why: '*Il est interdit **de*** + a verb. Signed: Blaise.' },
  ] }, ['corner', 'fd-panier']),

  cook('Surtout, ne t’arrête pas', 'Blaise holds the spoon with you. If you stop, the cheese stops too.', {
    end: 'fd-servi', served: s('C’est prêt ! Et attention à ton pain…', 'It’s ready! And watch your bread…', 'm2'),
    rounds: [
      { say: s('Il faut du pain de la veille, surtout pas du pain frais.', 'We need yesterday’s bread, certainly not fresh bread.', 'm2'), stage: 'fd-s-pain', after: 'fd-s-cubes', opts: [
        { pic: 'fd-frais', name: 'A hot loaf from the baker’s', why: 'This one is *frais*: so soft that it falls off the fork.' }, { pic: 'fd-veille', name: 'Yesterday’s bread, in cubes', ok: true, why: '*La veille*, the day before: a little hard, it holds on to the fork.' }, { pic: 'fd-grille', name: 'Toasted bread', why: 'This is *du pain grillé*. It would break.' }] },
      { say: s('Verse trois décilitres de vin blanc. Froid !', 'Pour in three decilitres of white wine. Cold!', 'm2'), stage: 'fd-s-vide', after: 'fd-s-vin', opts: [
        { pic: 'fd-rouge', name: 'Red wine', why: 'This is *du vin rouge*. The fondue would be mauve.' }, { pic: 'fd-lait', name: 'Milk', why: 'White, yes, but it is *du lait*.' }, { pic: 'fd-blanc', name: 'White wine', ok: true, why: '*Du vin blanc*, or apple juice. In Switzerland, people count in *décilitres*.' }] },
      { say: s('Ajoute le gruyère, une poignée à la fois.', 'Add the gruyère, one handful at a time.', 'm2'), stage: 'fd-s-vin', after: 'fd-c0', opts: [
        { pic: 'fd-poignee', name: 'A handful of grated cheese', ok: true, why: '*Une poignée à la fois*: a handful, then another one. *Le poing* is the fist.' }, { pic: 'fd-tas', name: 'All the cheese at once', why: 'This is *tout à la fois*: one big lump, and a very long evening.' }, { pic: 'fd-meule', name: 'A whole wheel', why: 'This is *une meule*: thirty-five kilos.' }] },
      { say: s('Maintenant, remue en formant un huit.', 'Now stir in a figure of eight.', 'm2'), stage: 'fd-c0', after: 'fd-c1', opts: [
        { pic: 'fd-rond', name: 'Stirring in a circle', why: 'This is *en rond*: the middle would burn.' }, { pic: 'fd-huit', name: 'Stirring in a figure of eight', ok: true, why: '*Un huit*, 8: the spoon goes everywhere, even through the middle.' }, { pic: 'fd-zig', name: 'Stirring in a zigzag', why: 'This is *en zigzag*. The tablecloth has got some too.' }] },
      { say: s('Le vacherin, et tout doux ! Il ne faut pas que ça bouille.', 'Now the vacherin, and gently! It mustn’t boil.', 'm2'), stage: 'fd-c1', after: 'fd-c2', clock: { stages: ['fd-c0', 'fd-c1', 'fd-c2', 'fd-c3'], right: 2, says: ['There are still lumps.', 'It is melting: *ça fond*.', 'Smooth and shiny: *bien lisse*.', 'It is boiling: *ça bout !*'], early: '*Ça fond*, but it is not smooth yet. Keep stirring.', late: '*Ça bout !* The fat leaves the cheese. Blaise has put his hat on, and gone out.', good: '*Bien lisse*, nice and smooth: take it off now.', act: ['Retirer du feu', 'Take it off the heat'] } },
    ],
  }),

  ex('verbes', { kind: 'type', title: 'Say it to somebody', how: '*Il faut* speaks to everybody. Now speak to one person, or to several: write the verb.', items: [
    { q: 'Il faut remuer. → Tu ___ remuer.', verb: 'devoir', answers: ['dois'], why: '*Devoir*: *je dois, tu dois, on doit*.' },
    { q: 'On a le droit de chanter. → Vous ___ chanter.', verb: 'pouvoir', answers: ['pouvez'], why: '*Pouvoir*: *je peux, on peut, vous pouvez*.' },
    { q: 'Il ne faut pas crier. → Les enfants ne ___ pas crier.', verb: 'devoir', answers: ['doivent'], why: '*Ils doivent*, with a *v* that you can hear.' },
    { q: 'C’est permis ! → Tu ___ le droit !', verb: 'avoir', answers: ['as'], why: '*Avoir le droit*: *tu as le droit*.' },
  ] }, ['side', 'fd-fourchette>fd-nue', 'fd-fourchette>fd-nue', 'fd-fourchette>fd-nue', 'fd-fourchette>fd-nue', 'fd-caquelon>fd-vide']),

  phrases('poli', { fr: 'chez les autres', en: 'You are in somebody else’s house. Ask first, sing later.', groups: [
    { pic: 'fd-fourchette', title: 'You ask if you may', lines: [s('On a le droit de prendre avec les doigts ?', 'Are we allowed to use our fingers?', 'f')] },
    { pic: 'fd-assiette', title: 'You offer to help', lines: [s('Je peux faire quelque chose ?', 'Can I do anything?', 'm')] },
    { pic: 'fd-vide', title: 'They will not let you', lines: [s('Laisse, tu n’es pas là pour travailler !', 'Leave it, you’re not here to work!', 'm2')] },
  ], foot: 'Many people say that cold water with a fondue makes a ball in your stomach. Nobody has ever proved it, and everybody drinks tea.' }),

  ex('panneaux', { kind: 'match', wide: true, title: 'On the door', how: 'Tie each sign to what you do next.', start: 'Begin with the signs, on the left.', pairs: [
    { left: 'Prière de frapper', right: 'Vous tapez à la porte.', why: '*Prière de*: please. *Frapper*: to knock.' },
    { left: 'Interdit aux chiens', right: 'Votre chien reste dehors.', why: '*Interdit à*: no dogs. This dog is the owner’s.' },
    { left: 'Essuyez vos pieds', right: 'Vous frottez vos chaussures.', why: '*Essuyer*, to wipe: snow is only water that has waited.' },
    { left: 'Servez-vous', right: 'Vous en prenez.', why: '*Se servir*: to help yourself.' },
    { left: 'Ne pas déranger', right: 'Vous revenez plus tard.', why: '*Déranger*, to disturb. On a sign, the bare verb is an order.' },
  ] }, ['desk', 'fd-non', 'fd-gruyere', 'fd-gage', 'fd-oui']),

  ex('affiche', { kind: 'spot', title: 'Lou’s own rules', how: 'She has hung them on the wall. Touch the five mistakes: a small word is missing or wrong, and one verb has a letter too many.', mistakes: 5, miss: 'This is right. Look for a missing *ne*, and at the small word after *droit*, *interdit* and *obligé*.', text: [
    '1. [Il faut pas=>Il ne faut pas|In writing, *ne* comes back: *il ne faut pas*.] réveiller le chien.',
    '2. On a (le droit de|This is right: *avoir le droit de*.) manger avec les doigts. On n’a pas le droit [à=>de|*Avoir le droit **de*** + a verb.] crier.',
    '3. Il est interdit [à=>de|*Il est interdit **de*** + a verb. Before a person, it is *à*: *interdit aux chiens*.] prendre mon pain.',
    '4. Les grands (ne doivent pas|This is right.) rire quand je chante, et je ne suis pas obligée [à=>de|*Être obligé **de*** + a verb.] chanter.',
    '5. Celui qui [perds=>perd|*Celui qui* works like *il*: *il perd*, without *s*.] son pain embrasse le chien.',
  ] }, ['corner', 'fd-gage']),

  seat('Cinq fourchettes', 'Five forks in one pot. The green one is yours. Keep to the rules, and keep your eyes open.', { end: 'vxfg', bravo: 'Tu as gardé ton pain !', rounds: [
    { who: 'Blaise', say: s('Prends la fourchette verte, c’est la tienne.', 'Take the green fork, it’s yours.', 'm2'), stage: '', after: 'v', spots: [
      { x: 84, y: 25, name: 'The blue fork', why: 'This is *la bleue*, and it is Blaise’s: *la sienne*.' }, { x: 55, y: 91, name: 'The green fork', ok: true, why: '*La tienne*, yours: *la* because of *la fourchette*.' }, { x: 21, y: 82, name: 'The yellow fork', why: 'This is *la jaune*, and it is Lou’s. She has noticed.' }] },
    { who: 'Lou', say: s('J’ai le droit de prendre ton pain ?', 'Am I allowed to take your bread?', 'f'), want: 'Say no, kindly but firmly.', stage: 'v', after: 'v', says: [
      { fr: 'Non, tu n’es pas obligée.', en: 'No, you don’t have to.', why: 'She will take it all the same: you have only said that nobody forces her.' }, { fr: 'Non, tu n’as pas le droit !', en: 'No, you’re not allowed to!', ok: true, why: '*Ne pas avoir le droit*: it is forbidden, and that is that.' }, { fr: 'Non, tu n’as pas tort.', en: 'No, you’re not wrong.', why: '*Avoir tort* is to be wrong. She thanks you, and takes the bread.' }] },
    { who: 'Blaise', say: s('Aïe ! Un morceau de pain est tombé dedans. Qui l’a perdu ?', 'Ouch! A piece of bread has fallen in. Who lost it?', 'm2'), stage: 'vx', after: 'vx', spots: [
      { x: 16, y: 30, name: 'The red fork', why: 'This is Gabin’s: his bread is still on it.' }, { x: 21, y: 82, name: 'The yellow fork', why: 'For once, it is not Lou.' }, { x: 84, y: 85, name: 'The violet fork', ok: true, why: '*La violette*: there is nothing left on it. Somebody will have to sing.' }] },
    { who: 'Blaise', say: s('Et voilà la religieuse ! On est cinq : coupe-la en parts égales.', 'And here’s the crust! There are five of us: cut it into equal parts.', 'm2'), stage: 'vxf', after: 'vxfg', count: { pic: 'fd-part', n: 5, unit: 'parts', less: 'There are five people round the pot. Somebody will sulk, and it is forbidden.', more: 'Too many: Lou will take the ones that are left.', good: '*Cinq parts égales*, one each. Nobody speaks for a whole minute.' } },
  ] }),
  fin);
