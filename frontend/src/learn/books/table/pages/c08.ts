// 8. Le gratin dauphinois. Grenoble, October: d'abord, puis, pendant ce temps, jusqu'à ce que; a family quarrel.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, phrases, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));

export const C08 = chapter('gratin',
  open('Des pommes de terre, de la crème, une heure et quart… et une dispute.', 'Potatoes, cream, an hour and a quarter… and a quarrel.',
    s('Bertrand et Josette Faure, de Grenoble, mariés depuis quarante ans. Ils sont d’accord sur tout, sauf sur le fromage.', 'Bertrand and Josette Faure, from Grenoble, married for forty years. They agree about everything, except the cheese.', 'f'),
    ['*d’abord, puis, enfin*: to put things in order', '*pendant ce temps*: two things at once', '*jusqu’à ce que*: until', 'to disagree, and stay married']),

  stock({
    fr: 'Pour le gratin, il faut…', en: 'You need… Set the number of guests.', pic: 'gratin',
    foot: 'And salt, pepper, a pinch of nutmeg, and no cheese. There is a lot of milk in it: not for a guest who cannot take lactose.',
    steps: [
      { n: 2, who: mute('Pour deux personnes', 'for two people') }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people', 'm2'), say: 'Pour quatre personnes : un kilo de pommes de terre, quarante centilitres de crème, quarante centilitres de lait, une gousse d’ail et trente grammes de beurre.' } }, { n: 8, who: mute('Pour huit personnes', 'for eight people') },
    ],
    items: [
      { pic: 'gr-pdt', amounts: amounts(['500 g **de pommes de terre**', 'rather firm potatoes, 1 lb'], ['1 kg **de pommes de terre**', 'rather firm potatoes, 2¼ lb'], ['2 kg **de pommes de terre**', 'rather firm potatoes, 4½ lb']) }, { pic: 'gr-creme', amounts: amounts(['20 cl **de crème**', 'whole cream, ¾ cup'], ['40 cl **de crème**', 'whole cream, 1⅔ cups'], ['80 cl **de crème**', 'whole cream, 3⅓ cups']) },
      { pic: 'gr-lait', amounts: amounts(['20 cl **de lait**', 'whole milk, ¾ cup'], ['40 cl **de lait**', 'whole milk, 1⅔ cups'], ['80 cl **de lait**', 'whole milk, 3⅓ cups']) }, { pic: 'gr-ail', amounts: amounts(['1 gousse **d’ail**', 'clove of garlic'], ['1 gousse **d’ail**', 'clove of garlic'], ['2 gousses **d’ail**', 'cloves of garlic']) },
      { pic: 'gr-noix', amounts: amounts(['1 pincée **de muscade**', 'nutmeg'], ['1 pincée **de muscade**', 'nutmeg'], ['2 pincées **de muscade**', 'nutmeg']) }, { pic: 'gr-beurre', amounts: amounts(['15 g **de beurre**', 'butter, 1 tablespoon'], ['30 g **de beurre**', 'butter, 2 tablespoons'], ['60 g **de beurre**', 'butter, 4 tablespoons']) },
    ],
  }),

  talk('dispute', { fr: 'Quel fromage ?', en: 'Gabin has asked the wrong question.', where: 'Bertrand, Gabin and Josette around a gratin, in a wooden kitchen with the mountains in the window', lines: [
    { who: 'Gabin', ...s('Et le fromage, je le mets quand ?', 'And the cheese, when do I put it in?', 'm') },
    { who: 'Bertrand', ...s('Quel fromage ? Il n’y a pas de fromage dans un gratin dauphinois !', 'What cheese? There’s no cheese in a gratin dauphinois!', 'm2') },
    { who: 'Josette', ...s('Ma mère en mettait une poignée, juste à la fin.', 'My mother used to put a handful in, right at the end.', 'f2') },
    { who: 'Bertrand', ...s('Ta mère était savoyarde, Josette.', 'Your mother was from Savoy, Josette.', 'm2') },
    { who: 'Josette', ...s('Et toi, tu en manges depuis quarante ans, et tu en reprends.', 'And you’ve been eating it for forty years, and asking for more.', 'f2') },
    { who: 'Bertrand', ...s('Depuis quarante ans ? Tu veux dire que…', 'For forty years? You mean that…', 'm2') },
    { who: 'Josette', ...s('Voilà comment on divise une famille. Frotte ton ail, Gabin.', 'And that’s how you divide a family. Rub your garlic, Gabin.', 'f2') },
  ] }),

  ex('camp', { kind: 'sort', fr: true, title: 'The great cheese war', how: 'Whose side are they on? Listen to what they mean.', trays: ['Pour le fromage', 'Contre le fromage'], cards: [
    { front: 'Une poignée, ça ne fait de mal à personne.', back: 'A handful never hurt anybody.', tray: 0, why: '*Ça ne fait de mal à personne*: it hurts nobody. So, yes.' },
    { front: 'Du fromage ? Et puis quoi encore !', back: 'Cheese? Whatever next!', tray: 1, why: '*Et puis quoi encore !* is a very firm no.' },
    { front: 'Sans fromage, c’est bien triste.', back: 'Without cheese, it’s rather sad.', tray: 0, why: '*Sans*, without: it is sad without, so she wants some.' },
    { front: 'La crème suffit largement.', back: 'Cream is more than enough.', tray: 1, why: '*Ça suffit*, it is enough: nothing else is needed.' },
    { front: 'Je préfère quand ça fait des fils.', back: 'I like it better when it makes strings.', tray: 0, why: '*Les fils*, the threads, are made by melted cheese.' },
    { front: 'Surtout pas, malheureux !', back: 'Certainly not, you poor thing!', tray: 1, why: '*Surtout pas !*, above all not that!' },
    { front: 'Avec, c’est un gratin savoyard.', back: 'With it, it’s a gratin savoyard.', tray: 1, why: 'He is polite, but he means: then it is another dish.' },
    { front: 'Il en reste un morceau, ce serait dommage…', back: 'There’s a piece left, it would be a pity…', tray: 0, why: '*Ce serait dommage* not to use it: that is a yes.' },
  ] }, ['band', 'gr-fromage', 'gr-dauphinois>gr-vide', 'gr-fromage', 'gr-creme']),

  text('ordre',
    h('First, then, meanwhile'),
    p('A recipe is a story. These small words say what comes first, what comes next, and what happens at the same time.'),
    grid(['', '', 'for example'], '.9fr 1fr 1.7fr',
      ['first', '*d’abord*', '**D’abord**, frottez le plat.'], ['then', '*puis, ensuite*', '**Puis** coupez les pommes de terre.'], ['meanwhile', '*pendant ce temps*', '**Pendant ce temps**, le lait chauffe.'], ['at last', '*enfin*', '**Enfin**, mettez au four.']),
    p('*Puis* comes before the verb and stays there. *Ensuite* is freer: *ensuite, coupez…*, *coupez ensuite…*'),
    nb('*Enfin !* alone, with a sigh, means: at last, you are here!'), ['foot', 'gr-ail', 'gr-pdt', 'gr-lait', 'gr-noix']),

  ex('recit', { kind: 'fill', title: 'Sunday, by Bertrand', how: 'He tells his Sunday, minute by minute. Put the small words back.', items: [
    { text: ['[D’abord], je me lève. Et là, je vois la neige sur la montagne. [Puis] je mets mes chaussures et je vais au jardin.', '[Pendant] ce temps, Josette dort encore.'], en: ['First, I get up.', 'And then I see the snow on the mountain.', 'Then I put my shoes on and go to the garden.', 'Meanwhile, Josette is still asleep.'], extra: ['Jusqu’à'] },
    { text: ['À dix heures, j’épluche les pommes de terre. [Ensuite], on discute du fromage, comme tous les dimanches.', 'À une heure et demie, le gratin est [enfin] sur la table !'], en: ['At ten, I peel the potatoes.', 'After that, we argue about the cheese, like every Sunday.', 'At half past one, the gratin is on the table at last!'], extra: ['d’abord'] },
  ] }, ['corner', 'gr-panier']),

  text('jusque',
    h('Until it is golden'),
    p('*Until* has two faces. Before a time or a thing, *jusqu’à*: *jusqu’à midi*. Before a whole sentence, *jusqu’à ce que*, and the verb goes into the subjunctive.'),
    grid(['', 'now', 'until'], '.9fr 1fr 1.9fr',
      ['to be', 'il **est** doré', 'jusqu’à ce qu’il **soit** doré'], ['to have', 'il n’y **a** plus de lait', 'jusqu’à ce qu’il n’y **ait** plus de lait'], ['to melt', 'le beurre **fond**', 'jusqu’à ce que le beurre **fonde**'], ['to boil', 'l’eau **bout**', 'jusqu’à ce que l’eau **bouille**']),
    p('*Quand* is easier, and never needs it: *quand il **est** doré, sortez-le*.'),
    nb('Too long? Say *jusqu’à* and a noun: *jusqu’à la fin*, *jusqu’au bord*, *jusqu’à demain*.'), ['foot', 'gr-ranges', 'gr-5', 'gr-6']),

  scene('jardin', { fr: 'Octobre au jardin', en: 'Above Grenoble. Bertrand peels, Josette digs. She has always been the stronger one.', items: [
    { x: 72, y: 38, ...s('le champ de pommes de terre', 'the potato patch', 'm2') }, { x: 60, y: 96, ...s('la brouette', 'the wheelbarrow', 'm2') }, { x: 77, y: 25, ...s('un tabouret', 'a stool', 'm2') },
  ] }, { en: 'Somebody has just found out what a heap of leaves is for.', items: [
    { x: 40, y: 47, ...s('les ruches', 'the beehives', 'm2') }, { x: 78, y: 58, ...s('un pommier', 'an apple tree', 'm2') }, { x: 54, y: 95, ...s('un tas de feuilles', 'a heap of leaves', 'm2') },
  ] }),

  recipe('recette', { fr: 'la recette', en: 'Bertrand’s gratin dauphinois, for four people.', from: 1, time: [['Préparation', '30 min'], ['Cuisson', '1 h 15'], ['Repos', '10 min']], steps: [
    { pic: 'gr-1', ...s('D’abord, frottez le plat avec la gousse d’ail, puis avec le beurre.', 'First, rub the dish with the clove of garlic, then with the butter.', 'm2') },
    { pic: 'gr-2', ...s('Épluchez les pommes de terre, puis coupez-les en tranches de trois millimètres. Ne les rincez pas.', 'Peel the potatoes, then cut them into slices three millimetres thick. Do not rinse them.', 'm2') },
    { pic: 'gr-3', ...s('Pendant ce temps, faites chauffer le lait et la crème, avec du sel, du poivre et la muscade.', 'Meanwhile, heat the milk and the cream, with salt, pepper and the nutmeg.', 'm2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'gr-4', ...s('Rangez les tranches dans le plat. Versez le lait jusqu’à ce qu’elles soient presque couvertes.', 'Arrange the slices in the dish. Pour in the milk until they are almost covered.', 'm2') },
    { pic: 'gr-5', ...s('Mettez au four une heure et quart, à cent soixante degrés.', 'Bake for an hour and a quarter, at 160 °C (320 °F).', 'm2') },
    { pic: 'gr-6', ...s('Laissez cuire jusqu’à ce qu’il soit bien doré. Attendez dix minutes, puis servez.', 'Let it cook until it is nicely golden and a knife goes in easily. Wait ten minutes, then serve.', 'm2') },
  ], tip: mute('Une pomme de terre rincée perd son amidon, et le gratin reste liquide.', 'A rinsed potato loses its starch, and the gratin stays runny.') }),

  ex('moities', { kind: 'match', wide: true, title: 'Until when?', how: 'Tie the two halves of each sentence.', start: 'Begin on the left.', pairs: [
    { left: 'Laisse cuire jusqu’à ce que', right: 'le dessus soit doré.', why: '*Jusqu’à ce que*, then the subjunctive: *soit*.' },
    { left: 'Quand le dessus', right: 'est doré, sors le plat.', why: '*Quand*, then the ordinary present: *est*.' },
    { left: 'Remplis le verre', right: 'jusqu’au bord.', why: '*Jusqu’à* + *le bord*: *jusqu’au bord*, up to the edge.' },
    { left: 'Attends, on ne mange pas', right: 'avant midi !', why: '*Pas avant midi*: not before noon.' },
    { left: 'Pendant que je râpe,', right: 'épluche donc l’ail.', why: '*Pendant que*, while: two things at the same time.' },
  ] }, ['desk', 'gr-creme', 'gr-ail', 'gr-horloge', 'gr-panier']),

  cook('Une heure et quart', 'Bertrand speaks, you cook. Josette is watching both of you.', {
    end: 'gr-servi', served: s('Regardez-moi ça ! Et sans fromage, hein, Josette ?', 'Just look at that! And without cheese, eh, Josette?', 'm2'),
    rounds: [
      { say: s('D’abord, frotte le plat avec une gousse d’ail.', 'First, rub the dish with a clove of garlic.', 'm2'), stage: 'gr-s-vide', after: 'gr-s-ail', opts: [
        { pic: 'gr-ail', name: 'Garlic', ok: true, why: '*Frotter*, to rub. *L’ail*: the dish will remember it.' }, { pic: 'gr-oignon', name: 'An onion', why: 'This is *un oignon*. There is none in this gratin.' }, { pic: 'gr-fromage', name: 'Cheese', why: 'Bertrand has seen you. So has Josette, and she is smiling.' }] },
      { say: s('Ensuite, coupe des tranches de trois millimètres.', 'Next, cut slices three millimetres thick.', 'm2'), stage: 'gr-s-entieres', after: 'gr-s-tranches', opts: [
        { pic: 'gr-3cm', name: 'Slices of 3 centimetres', why: '*Trois centimètres*: ten times too thick. *Millimètres !*' }, { pic: 'gr-1cm', name: 'Slices of 1 centimetre', why: '*Un centimètre* would still be hard after an hour.' }, { pic: 'gr-3mm', name: 'Slices of 3 millimetres', ok: true, why: '*Trois millimètres*: thin, all the same, so that they cook together.' }] },
      { say: s('Ne les rince pas ! Range-les bien, l’une sur l’autre.', 'Don’t rinse them! Lay them neatly, one overlapping the other.', 'm2'), stage: 'gr-s-tranches', after: 'gr-s-ranges', opts: [
        { pic: 'gr-eau', name: 'Slices in a bowl of water', why: 'That is *rincer*, to rinse. The starch is swimming away.' }, { pic: 'gr-ranges', name: 'Slices in neat rows', ok: true, why: '*Ranger*, to put in order: slices, books, or your bedroom.' }, { pic: 'gr-vrac', name: 'Slices thrown in a heap', why: 'This is *en vrac*, anyhow. He said *range-les bien*.' }] },
      { say: s('Pendant ce temps, le lait chauffe. Ajoute une pincée de muscade.', 'Meanwhile, the milk is heating. Add a pinch of nutmeg.', 'm2'), stage: 'gr-s-lait', after: 'gr-s-lait', opts: [
        { pic: 'gr-poignee', name: 'A heap of nutmeg', why: 'This is *une poignée*, a handful: too much nutmeg makes people ill.' }, { pic: 'gr-pincee', name: 'A pinch of nutmeg', ok: true, why: '*Une pincée*: what two fingers can hold.' }, { pic: 'gr-cuillere', name: 'A spoonful of nutmeg', why: 'This is *une cuillerée*. You would taste nothing else.' }] },
      { say: s('Verse le lait jusqu’à ce qu’elles soient presque couvertes.', 'Pour the milk in until they are almost covered.', 'm2'), stage: 'gr-v0', after: 'gr-f0', clock: { stages: ['gr-v0', 'gr-v1', 'gr-v2', 'gr-v3'], right: 2, says: ['The dish is dry.', 'Half of them are covered: *la moitié*.', '*Presque couvertes*: almost.', 'It has gone over the edge: *ça déborde !*'], early: '*Encore un peu !* The top ones are dry.', late: '*Ça déborde !* It will all burn on the floor of the oven.', good: '*Presque couvertes*, almost covered: the top must brown.', act: ['Arrêter de verser', 'Stop pouring'] } },
      { say: s('Au four, à cent soixante degrés.', 'Into the oven, at a hundred and sixty degrees.', 'm2'), stage: 'gr-f0', after: 'gr-f0', opts: [
        { pic: 'gr-160', name: 'The oven at 160 degrees', ok: true, why: '*Cent soixante*, 160 °C, or 320 °F: slow and gentle.' }, { pic: 'gr-260', name: 'The oven at 260 degrees', why: 'This is *deux cent soixante*: black on top, raw below.' }, { pic: 'gr-60', name: 'The oven at 60 degrees', why: 'This is *soixante*. It would be ready on Tuesday.' }] },
      { say: s('Et maintenant, attends jusqu’à ce qu’il soit bien doré.', 'And now, wait until it is nicely golden.', 'm2'), stage: 'gr-f0', after: 'gr-f2', clock: { stages: ['gr-f0', 'gr-f1', 'gr-f2', 'gr-f3'], right: 2, says: ['It is raw: *cru*.', 'It is pale: *encore pâle*.', 'It is golden: *bien doré*.', 'It is burnt: *brûlé*.'], early: '*Pas encore !* It is still white. Close the door.', late: '*Trop tard !* Open the window, and do not tell Josette.', good: '*Jusqu’à ce qu’il soit doré*: and now, ten minutes of patience.', act: ['Sortir le gratin', 'Take the gratin out'] } },
    ],
  }),

  custom('cousins', {
    fr: 'et le fromage ?', en: 'What about the cheese?', text: 'The first gratin dauphinois that we know of was served on 12 July 1788, at an official dinner in Gap. Nobody wrote anything about cheese. People have been talking about it ever since.',
    items: [
      { pic: 'gr-dauphinois', name: s('le gratin dauphinois', 'potatoes, cream, milk, garlic', 'm2'), fr: '', en: 'From the Dauphiné, the old name of the country around Grenoble. The cream and the starch do everything.' },
      { pic: 'gr-savoyard', name: s('le gratin savoyard', 'potatoes, broth, cheese', 'f2'), fr: '', en: 'From Savoy, next door: beaufort cheese, and broth instead of cream. Josette’s mother was right, in her valley.' },
      { pic: 'gr-coin', name: s('le coin du plat', 'the corner of the dish', 'f2'), fr: '', en: 'The most golden part. There are only four, and that is why families are difficult.' },
    ],
  }),

  ex('page', { kind: 'steps', title: 'The page in the milk', how: 'Josette’s page fell into the milk, and the lines came off. Touch them in order: the small words help you.', lines: [
    { text: 'D’abord, j’épluche un kilo de pommes de terre.', why: '*D’abord* opens the story.' },
    { text: 'Puis je les coupe en tranches, sans les rincer.', why: '*Les*: the potatoes. They must be there before the word that replaces them.' },
    { text: 'Je range les tranches dans le plat.', why: 'Now there are *tranches*, so she can arrange them.' },
    { text: 'Je verse le lait dessus.', why: '*Dessus*, on top of them: the slices are already in the dish.' },
    { text: 'J’attends une heure et quart, devant le four.', why: 'Everything is in the oven. She reads the paper.' },
    { text: 'Enfin, je pose le plat sur la table, et je ne dis rien du fromage.', why: '*Enfin*, at last. And she smiles.' },
  ] }, ['corner', 'gr-lait']),

  phrases('desaccord', { fr: 'pas d’accord !', en: 'To disagree, at table, and still get some dessert.', groups: [
    { pic: 'gr-fromage', title: 'You do not agree', lines: [s('Ah non, là, je ne suis pas d’accord !', 'Oh no, I don’t agree with you there!', 'm2'), s('Chacun fait comme il veut.', 'Everyone does it their own way.', 'f2')] },
    { pic: 'gr-assiette', title: 'You make peace', lines: [s('Bon, tu as peut-être raison.', 'Well, maybe you’re right.', 'm2')] },
    { pic: 'gr-plat-vide', title: 'What everybody agrees about', lines: [s('Il est encore meilleur réchauffé.', 'It’s even better warmed up.', 'f2')] },
  ], foot: '*Des goûts et des couleurs, on ne discute pas*: there is no arguing about taste. The French say it, and then they argue.' }),

  ex('subj', { kind: 'type', title: 'Wait until…', how: 'Write the verb. With *jusqu’à ce que*, subjunctive; with *quand*, the ordinary present.', items: [
    { q: 'Remue jusqu’à ce que le beurre ___ .', verb: 'fondre', answers: ['fonde', 'ait fondu'], why: '*Le beurre fond*, but *jusqu’à ce que le beurre fonde*.' },
    { q: 'Quand il ___ prêt, appelle-nous !', verb: 'être', answers: ['est', 'sera'], why: '*Quand il est prêt*, or *quand il sera prêt*: never the subjunctive after *quand*.' },
    { q: 'Garde-le au chaud jusqu’à ce que tout le monde ___ là.', verb: 'être', answers: ['soit'], why: '*Tout le monde est là*, but *jusqu’à ce que tout le monde soit là*.' },
    { q: 'On en mange jusqu’à ce qu’il n’y en ___ plus.', verb: 'avoir', answers: ['ait'], why: '*Il n’y en a plus*, but *jusqu’à ce qu’il n’y en ait plus*.' },
  ] }, ['side', 'gr-beurre', 'gr-lait', 'gr-assiette>gr-vide', 'gr-assiette>gr-vide', 'gr-coin>gr-plat-vide']),

  seat('Qui veut le coin ?', 'You hold the spoon. Listen, and touch the part that they want.', { end: '1536', bravo: 'Personne n’est fâché !', rounds: [
    { who: 'Josette', say: s('Pour moi, le coin en haut à gauche, le plus doré !', 'For me, the top left corner, the most golden one!', 'f2'), stage: '', after: '1', spots: [
      { x: 50, y: 37, name: 'The top, in the middle', why: 'This is *en haut, au milieu*. She said *le coin*, the corner.' }, { x: 35, y: 37, name: 'The top left corner', ok: true, why: '*En haut à gauche*, top left: *haut* and *gauche*, both.' }, { x: 65, y: 64, name: 'The bottom right corner', why: 'This is *en bas à droite*, exactly opposite.' }] },
    { who: 'Bertrand', say: s('Moi, je préfère le milieu, en bas : c’est plus crémeux.', 'I prefer the middle, at the bottom: it’s creamier.', 'm2'), stage: '1', after: '15', spots: [
      { x: 50, y: 64, name: 'The bottom, in the middle', ok: true, why: '*Au milieu*, in the middle; *en bas*, at the bottom.' }, { x: 50, y: 37, name: 'The top, in the middle', why: 'The middle, yes, but *en haut*. He said *en bas*.' }, { x: 35, y: 64, name: 'The bottom left corner', why: 'This is *en bas à gauche*, a corner. He leaves the corners to her.' }] },
    { who: 'Lou', say: s('Moi, je veux en bas à droite !', 'I want the bottom right!', 'f'), stage: '15', after: '156', spots: [
      { x: 65, y: 37, name: 'The top right corner', why: 'On the right, but at the top: *en haut à droite*.' }, { x: 35, y: 64, name: 'The bottom left corner', why: 'At the bottom, but on the left: *à gauche*.' }, { x: 65, y: 64, name: 'The bottom right corner', ok: true, why: '*En bas à droite*. *À droite*, on the right; *tout droit*, straight on.' }] },
    { who: 'Bertrand', say: s('Dites donc… Qui a mis du fromage là-dedans ?', 'I say… Who put cheese in this?', 'm2'), want: 'Josette is looking at you. Save her.', stage: '156', after: '156', says: [
      { fr: 'C’est elle, là, à gauche.', en: 'It was her, there, on the left.', why: 'You have just lost a friend, and your next forty Sundays.' }, { fr: 'Du fromage ? Quel fromage ?', en: 'Cheese? What cheese?', ok: true, why: '*Quel fromage ?* His own words. Josette will keep a corner for you.' }, { fr: 'Oui, et il en faut plus.', en: 'Yes, and it needs more.', why: 'Brave. He has put his fork down.' }] },
    { who: 'Bertrand', say: s('Tu en reprends ?', 'Will you have some more?', 'm2'), want: 'Yes, until there is none left!', stage: '156', after: '1536', says: [
      { fr: 'Oui, jusqu’à ce qu’il n’y en a plus !', en: 'Yes, until there is none left! (wrong verb)', why: 'After *jusqu’à ce que*, the subjunctive: *qu’il n’y en ait plus*.' }, { fr: 'Oui, depuis qu’il n’y en a plus !', en: 'Yes, since there’s been none left!', why: '*Depuis que* is *since*. There is some left: look.' }, { fr: 'Oui, jusqu’à ce qu’il n’y en ait plus !', en: 'Yes, until there is none left!', ok: true, why: '*Jusqu’à ce qu’il n’y en ait plus*: a perfect subjunctive, with your mouth full.' }] },
  ] }),
  fin);
