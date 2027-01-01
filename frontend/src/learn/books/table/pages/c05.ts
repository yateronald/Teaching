// 5. Le couscous. Casablanca, a Friday: il faut, il manque, il reste; to be a good guest.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, phrases, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));
const THREE = ['Il faut', 'Il manque', 'Il reste'];

export const C05 = chapter('couscous',
  open('Sept légumes, trois passages à la vapeur, et toute la famille.', 'Seven vegetables, three turns over the steam, and the whole family.',
    s('Samia Benali, de Casablanca, institutrice. Le vendredi, chez elle, on mange le couscous, et personne n’est jamais invité : on vient, c’est tout.', 'Samia Benali, from Casablanca, a primary school teacher. On Fridays they eat couscous at her home, and nobody is ever invited: you just come.', 'f'),
    ['*il faut*: what a dish needs', '*il manque*, *il reste*: what is not there, and what is left', 'the names of seven vegetables', 'to say yes, and to say no thank you']),

  stock({
    fr: 'Pour le couscous, il faut…', en: 'You need… Set the number of guests.', pic: 'couscous',
    foot: 'And, for four: two onions, coriander, oil, 30 g of butter, salt, ginger, turmeric, and *ras el hanout*, the mixture of the spice shop. Semolina is wheat: not for a guest who cannot eat gluten.',
    steps: [
      { n: 2, who: mute('Pour deux personnes', 'for two people') }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people', 'f2'), say: 'Pour quatre personnes : cinq cents grammes de semoule, huit cents grammes d’agneau, des pois chiches, et sept légumes.' } }, { n: 8, who: mute('Pour huit personnes', 'for eight people') },
    ],
    items: [
      { pic: 'co-semoule', amounts: amounts(['250 g **de semoule**', 'semolina, 1½ cups'], ['500 g **de semoule**', 'semolina, 3 cups'], ['1 kg **de semoule**', 'semolina, 6 cups']) },
      { pic: 'co-viande', amounts: amounts(['400 g **d’agneau**', 'lamb shoulder, 14 oz'], ['800 g **d’agneau**', 'lamb shoulder, 1¾ lb'], ['1,6 kg **d’agneau**', 'lamb shoulder, 3½ lb']) },
      { pic: 'co-pois', amounts: amounts(['50 g **de pois chiches**', 'dry chickpeas, ¼ cup'], ['100 g **de pois chiches**', 'dry chickpeas, ½ cup'], ['200 g **de pois chiches**', 'dry chickpeas, 1 cup']) },
      { pic: 'co-carottes', amounts: amounts(['2 **carottes**', 'carrots'], ['4 **carottes**', 'carrots'], ['8 **carottes**', 'carrots']) },
      { pic: 'co-navets', amounts: amounts(['2 **navets**', 'turnips'], ['4 **navets**', 'turnips'], ['8 **navets**', 'turnips']) },
      { pic: 'co-chou', amounts: amounts(['¼ **de chou**', 'cabbage'], ['½ **chou**', 'cabbage'], ['1 **chou**', 'cabbage']) },
      { pic: 'co-courgettes', amounts: amounts(['1 **courgette**', 'courgette'], ['2 **courgettes**', 'courgettes'], ['4 **courgettes**', 'courgettes']) },
      { pic: 'co-citrouille', amounts: amounts(['200 g **de citrouille**', 'pumpkin, 7 oz'], ['400 g **de citrouille**', 'pumpkin, 14 oz'], ['800 g **de citrouille**', 'pumpkin, 1¾ lb']) },
      { pic: 'co-tomates', amounts: amounts(['1 **tomate**', 'tomato'], ['2 **tomates**', 'tomatoes'], ['4 **tomates**', 'tomatoes']) },
    ],
  }),

  talk('appel', { fr: 'Et si je triche ?', en: 'Friday morning. Gabin has a plan, and he calls Samia.', where: 'Samia in her kitchen, and Gabin on the telephone', lines: [
    { who: 'Gabin', ...s('Samia, j’ai des carottes et une courgette. C’est bon pour un couscous ?', 'Samia, I’ve got some carrots and a courgette. Is that all right for a couscous?', 'm') },
    { who: 'Samia', ...s('Pour une soupe, oui. Pour un couscous, il te manque cinq légumes !', 'For a soup, yes. For a couscous, you’re five vegetables short!', 'f2') },
    { who: 'Gabin', ...s('Moi, la semoule, je la fais en cinq minutes, avec de l’eau bouillante.', 'I make my semolina in five minutes, with boiling water.', 'm') },
    { who: 'Samia', ...s('Je n’ai rien entendu. Il faut la cuire à la vapeur, trois fois.', 'I didn’t hear that. It has to be steamed, three times.', 'f2') },
    { who: 'Gabin', ...s('Trois fois ? Et si je triche ?', 'Three times? And what if I cheat?', 'm') },
    { who: 'Samia', ...s('C’est vendredi, je suis gentille : je ne dirai rien à ma mère.', 'It’s Friday, I’m being kind: I won’t tell my mother.', 'f2') },
  ] }),

  text('manque',
    h('What it takes, what is missing'),
    p('In these three verbs, *il* is nobody. There is no *je*, no *nous*: only *il*, and then the thing.'),
    grid(['', 'for example', ''], '.8fr 1.5fr 1.3fr',
      ['*il faut*', ['Il **faut** sept légumes.', 'You need seven vegetables.'], 'necessary'],
      ['*il manque*', ['Il **manque** le chou.', 'The cabbage is missing.'], 'not there, or not enough'],
      ['*il reste*', ['Il **reste** un navet.', 'There is one turnip left.'], 'still there']),
    p('For whom? Put a small pronoun in the middle: *il **me** faut du beurre*, *il **te** manque cinq légumes*, *il **nous** reste une heure*.'),
    nb('*Tu me manques* is the same verb, with somebody in it: you are missing to me. I miss you.')),

  ex('trois', { kind: 'pick', same: true, title: 'Friday, eleven o’clock', how: 'Samia looks at the table, the pot and the clock. Choose the right verb.', cards: [
    { front: '___ trois tours de vapeur, pas deux !', hint: 'three are necessary', options: THREE, ok: 0, why: 'It is necessary: *il faut*.' },
    { front: '___ du sel dans ce bouillon.', hint: 'there is not enough', options: THREE, ok: 1, why: 'Not enough salt: *il manque du sel*.' },
    { front: 'Sept chaises, huit cousins : ___ une chaise.', hint: 'one chair short', options: THREE, ok: 1, why: 'One chair is not there: *il manque une chaise*.' },
    { front: 'On a presque tout mangé. ___ deux carottes.', hint: 'they are still there', options: THREE, ok: 2, why: 'Still in the dish: *il reste deux carottes*.' },
    { front: '___ deux heures pour cuire la viande et les légumes.', hint: 'that is how long it takes', options: THREE, ok: 0, why: 'The time that a thing takes: *il faut deux heures*.' },
    { front: '___ du couscous ? Alors on en mange demain !', hint: 'some is left over', options: THREE, ok: 2, why: 'Left over: *il reste du couscous*. *Les restes* are the leftovers.' },
  ] }, ['band', 'co-courgettes', 'co-tomates', 'co-chou', 'co-navets']),

  ex('pronoms', { kind: 'type', title: 'For whom?', how: 'Write the small pronoun that is missing: *me, te, nous, vous* or *lui*.', items: [
    { q: 'Je suis sous la douche, et il ___ manque une serviette !', verb: 'to me', answers: ['me'], why: '*Il me manque*: I am one towel short.' },
    { q: 'On a le temps : il ___ reste une heure avant les invités.', verb: 'to us', answers: ['nous'], why: '*On*, *nous*: *il nous reste une heure*, we have an hour left.' },
    { q: 'Gabin veut faire un couscous. Il ___ faut une grande marmite.', verb: 'to him', answers: ['lui'], why: 'To him, to her: *lui*, both times. *Il lui faut une marmite.*' },
    { q: 'Tu es sûr ? Il ne ___ manque rien ?', verb: 'to you, a friend', answers: ['te'], why: 'After *tu*: *il ne te manque rien ?* Have you got everything?' },
    { q: 'Combien de kilos ___ faut-il, madame ?', verb: 'to you, politely', answers: ['vous'], why: 'The polite *vous* of the shop: *combien vous faut-il ?*' },
  ] }, ['side', 'co-aromates', 'co-citrouille', 'co-the', 'co-semoule', 'co-chou']),

  text('invite',
    h('How to be a good guest'),
    p('In Morocco, the lady of the house puts the best pieces in front of you. And when you stop, she says: *But you have eaten nothing!*'),
    grid(['', 'you say', ''], '.9fr 1.5fr 1.2fr',
      ['you want some', ['Oui, **je veux bien**.', 'Yes, please.'], 'the everyday yes'],
      ['a little more', ['Avec plaisir, **juste un peu**.', 'With pleasure, just a little.'], ''],
      ['no more', ['**C’était délicieux**, mais je n’en peux plus.', 'It was delicious, but I can’t eat any more.'], 'praise first']),
    p('Careful: *merci* alone, with a small movement of the hand, means *no thank you*. To say yes, say *oui*.'),
    nb('In France, avoid *je suis plein*: it can mean that you have drunk too much. In Québec, you will hear it at table.')),

  scene('terrasses', { fr: 'Vendredi, 13 h', en: 'The roofs of Casablanca. One round table, one big dish, on every terrace.', low: true, items: [
    { x: 42, y: 60, ...s('la terrasse', 'the roof terrace', 'f2') }, { x: 64, y: 43, ...s('le linge', 'the washing', 'f2') }, { x: 64, y: 95, ...s('un oranger', 'an orange tree', 'f2') },
  ] }, { en: 'Down in the street, somebody is running: it will be served in five minutes.', items: [
    { x: 62, y: 86, ...s('toute la famille', 'the whole family', 'f2') }, { x: 30, y: 65, ...s('un petit taxi', 'a “petit taxi”: red, in Casablanca', 'f2') }, { x: 80, y: 59, ...s('en retard !', 'late!', 'f2') },
  ] }),

  recipe('recette', { fr: 'la recette', en: 'Samia’s couscous, for four people.', from: 1, time: [['Trempage', '1 nuit'], ['Préparation', '45 min'], ['Cuisson', '2 h']], steps: [
    { pic: 'co-1', ...s('La veille, faites tremper les pois chiches. Le jour même, faites dorer l’agneau, les oignons et les épices.', 'The day before, soak the chickpeas. On the day, brown the lamb, the onions and the spices in a little oil.', 'f2') },
    { pic: 'co-2', ...s('Ajoutez les tomates, les pois chiches, la coriandre, du sel et deux litres d’eau. Couvrez, et laissez cuire une heure.', 'Add the tomatoes, the chickpeas, the coriander, some salt and two litres of water. Cover, and cook for an hour.', 'f2') },
    { pic: 'co-3', ...s('Ajoutez les carottes, les navets et le chou. Après vingt-cinq minutes, ajoutez les courgettes et la citrouille, pour vingt-cinq minutes encore.', 'Add the carrots, the turnips and the cabbage. After twenty-five minutes, add the courgettes and the pumpkin, for twenty-five minutes more.', 'f2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'co-4', ...s('Pendant ce temps, mouillez la semoule avec un verre d’eau salée et un peu d’huile. Roulez-la entre vos mains.', 'Meanwhile, wet the semolina with a glass of salted water and a little oil. Roll it between your hands.', 'f2') },
    { pic: 'co-5', ...s('Faites-la cuire à la vapeur quinze minutes. Mouillez-la encore, roulez-la, et recommencez deux fois.', 'Steam it for fifteen minutes. Wet it again, roll it, and do it twice more.', 'f2') },
    { pic: 'co-6', ...s('Ajoutez le beurre. Faites une montagne : la viande au sommet, les légumes autour, et le bouillon par-dessus.', 'Add the butter. Make a mountain: the meat at the top, the vegetables around it, and the broth over everything.', 'f2') },
  ], tip: mute('Sans viande ? Doublez les pois chiches : c’est très bon aussi.', 'No meat? Twice the chickpeas: it is very good too.') }),

  cook('Un couscous, un vrai', 'Samia speaks, you cook. The order of the vegetables matters.', {
    end: 'co-servi', served: s('Magnifique ! Je vais le dire à ma mère.', 'Magnificent! I’m going to tell my mother.', 'f2'),
    rounds: [
      { say: s('Fais dorer l’agneau avec le curcuma, la poudre jaune.', 'Brown the lamb with the turmeric, the yellow powder.', 'f2'), stage: 'co-m-cru', after: 'co-m-dore', opts: [
        { pic: 'co-paprika', name: 'A bowl of red powder', why: 'This is *rouge*: paprika. She said *jaune*.' }, { pic: 'co-cannelle', name: 'A bowl of brown powder', why: 'This is *marron*: cinnamon, *la cannelle*. She said *jaune*.' }, { pic: 'co-curcuma', name: 'A bowl of yellow powder', ok: true, why: '*Le curcuma*, turmeric. Mind your clothes: it never washes out.' }] },
      { say: s('Verse deux litres d’eau, et couvre.', 'Pour in two litres of water, and cover.', 'f2'), stage: 'co-m-dore', after: 'co-m-eau', count: { pic: 'co-litre', n: 2, unit: 'litres', less: 'One litre will not be enough broth: she said *deux*.', more: 'That is a soup now. She said *deux litres*.', good: '*Deux litres*: this water becomes *le bouillon*, the broth.' } },
      { say: s('Une heure après, mets les légumes durs : ils cuisent longtemps.', 'An hour later, put in the hard vegetables: they take a long time.', 'f2'), stage: 'co-m-eau', after: 'co-m-durs', opts: [
        { pic: 'co-durs', name: 'Carrot, turnip and cabbage', ok: true, why: '*Dur*, hard: *la carotte, le navet, le chou* go in first.' }, { pic: 'co-tendres', name: 'Courgette and pumpkin', why: 'These are *tendres*, soft: after an hour they would be a purée.' }, { pic: 'co-aromates', name: 'Onion, tomato and coriander', why: 'The onion and the tomatoes are in the pot already.' }] },
      { say: s('Attends vingt-cinq minutes, puis ajoute les courgettes et la citrouille.', 'Wait twenty-five minutes, then add the courgettes and the pumpkin.', 'f2'), stage: 'co-m-h0', after: 'co-m-tout', clock: { stages: ['co-m-h0', 'co-m-h1', 'co-m-h2'], right: 2, says: ['It has only just begun.', '*Dix minutes* have gone.', '*Vingt-cinq minutes* have gone.'], early: '*Trop tôt !* She said *vingt-cinq minutes*. The carrots are still hard.', late: '*Trop tard !* The carrots will fall to pieces.', good: '*Vingt-cinq*: now everything will be ready at the same moment.', act: ['Ajouter les courgettes', 'Add the courgettes'] } },
      { say: s('Roule la semoule entre tes mains. Je ne veux pas de grumeaux !', 'Roll the semolina between your hands. I don’t want any lumps!', 'f2'), stage: 'co-g-sec', after: 'co-g-fin', opts: [
        { pic: 'co-noye', name: 'Semolina in a lot of water', why: 'Too much water: it is swimming. A glass is enough.' }, { pic: 'co-fin', name: 'Fine, separate grains', ok: true, why: 'Each grain alone. *Un grumeau* is a lump, in semolina, in batter and in sauces.' }, { pic: 'co-grumeaux', name: 'Semolina with lumps', why: 'Here they are, *les grumeaux*. Roll again.' }] },
      { say: s('Et maintenant, à la vapeur. Combien de fois ? Trois !', 'And now, over the steam. How many times? Three!', 'f2'), stage: 'co-g-fin', after: 'co-g-vapeur', count: { pic: 'co-vapeur', n: 3, unit: 'times', less: 'She can see you. *Trois fois !*', more: 'Three is enough: people are hungry.', good: '*Trois fois*: *une fois, deux fois, trois fois*, once, twice, three times.' } },
      { say: s('Sers tout dans le plat : la viande au milieu, les légumes autour.', 'Serve everything in the dish: the meat in the middle, the vegetables around it.', 'f2'), stage: 'co-g-vapeur', after: 'co-servi', opts: [
        { pic: 'co-bols', name: 'Three separate bowls', why: 'She said *dans le plat*: one dish, not three bowls.' }, { pic: 'co-melange', name: 'Everything mixed together', why: 'Good, but mixed. *Au milieu*, in the middle; *autour*, all around.' }, { pic: 'co-plat', name: 'Meat in the middle, vegetables around', ok: true, why: '*Au milieu*, in the middle; *autour*, all around: a mountain.' }] },
    ],
  }),

  ex('ordre', { kind: 'steps', title: 'The pot upstairs', how: 'A neighbour smells the couscous and guesses where Samia is. Touch the moments in order.', lines: [
    { text: 'Elle fait tremper les pois chiches.', why: 'It is still Thursday: they need a whole night.' },
    { text: 'Elle fait dorer la viande et les oignons.', why: 'Friday morning begins with this smell.' },
    { text: 'Elle verse deux litres d’eau.', why: 'Once the meat is brown, the water makes the broth.' },
    { text: 'Elle ajoute les carottes et les navets.', why: 'An hour later, the hard vegetables.' },
    { text: 'Elle ajoute les courgettes.', why: 'The soft vegetables go in last.' },
    { text: 'Elle pose la viande au sommet du plat.', why: 'The mountain is ready: *à table !*' },
  ] }, ['corner', 'co-pois']),

  custom('pays', {
    fr: 'le grain de tous', en: 'A grain that belongs to everybody', text: 'Couscous is the grain, and also the dish. It is made with fish by the sea, with milk in the mountains, with a hundred sauces. In 2020, Algeria, Mauritania, Morocco and Tunisia went to UNESCO together, with one file for four countries.',
    items: [
      { pic: 'co-plat', name: s('le couscous aux sept légumes', 'couscous with seven vegetables', 'f2'), fr: '', en: 'The one from Casablanca. Which seven? Ask three families, and you will have three lists.' },
      { pic: 'co-lait', name: s('un verre de lait fermenté', 'a glass of fermented milk', 'f2'), fr: '', en: 'In Morocco it is called *lben*, and it is drunk cold, with the couscous.' },
      { pic: 'co-seffa', name: s('la seffa', 'sweet couscous', 'f2'), fr: '', en: 'The same grain, with butter, sugar, cinnamon and almonds. It is made for parties.' },
    ],
  }),

  phrases('manieres', { fr: 'encore un peu ?', en: 'What Samia says, and what you can answer.', groups: [
    { pic: 'co-gateaux', title: 'At the door', lines: [s('Entre, fais comme chez toi !', 'Come in, make yourself at home!', 'f2'), s('Tiens, c’est pour toi. Ce sont des gâteaux.', 'Here, this is for you. They’re pastries.', 'm')] },
    { pic: 'co-bouillon', title: 'She serves you again', lines: [s('Tu en reprends un peu ?', 'Will you have a little more?', 'f2'), s('Avec plaisir, juste un peu.', 'With pleasure, just a little.', 'm')] },
    { pic: 'co-fini', title: 'You cannot go on', lines: [s('C’était délicieux, mais je n’en peux plus.', 'It was delicious, but I can’t eat any more.', 'm')] },
  ], foot: 'Never arrive with empty hands, *les mains vides*: pastries, fruit or flowers are always right.' }),

  ex('oui', { kind: 'sort', fr: true, title: 'Is that a yes?', how: 'Samia offers more couscous. Who wants some?', trays: ['Oui', 'Non'], cards: [
    { front: 'Volontiers !', back: 'Gladly!', tray: 0, why: '*Volontiers*, gladly: a polite yes, a little old and very pretty.' },
    { front: 'Merci, ça ira.', back: 'No thanks, I’m fine.', tray: 1, why: '*Ça ira*: it will be all right without it. That is a no.' },
    { front: 'Ce n’est pas de refus !', back: 'I wouldn’t say no!', tray: 0, why: 'It sounds like a refusal, and it is a very happy yes.' },
    { front: 'Sans façon, merci.', back: 'No, thank you, really.', tray: 1, why: '*Sans façon*: I say it simply, without ceremony. It is a no.' },
    { front: 'Je veux bien, oui.', back: 'Yes, please.', tray: 0, why: '*Je veux bien*: the everyday yes.' },
    { front: 'J’ai déjà bien mangé.', back: 'I’ve already eaten well.', tray: 1, why: '*Déjà*, already: a kind way to say no.' },
    { front: 'Juste une cuillerée.', back: 'Just a spoonful.', tray: 0, why: 'It is a small yes. Samia hears a big one.' },
    { front: 'Je n’en peux plus !', back: 'I can’t eat any more!', tray: 1, why: '*Ne… plus*, no more: it is a no, after a very good meal.' },
  ] }, ['band', 'co-plat>co-fini', 'co-bouillon', 'co-gateaux', 'co-plat>co-fini']),

  ex('message', { kind: 'spot', title: 'Gabin writes to thank her', how: 'He wrote on the bus. Touch the four mistakes.', mistakes: 4, miss: 'This is right. Look at the three verbs with *il*, and at the words between *il* and the verb.', text: [
    'Chère Samia, merci pour la recette ! C’était délicieux. [Je reste=>Il reste|What is left over: *il reste du couscous*. Gabin is not staying in the fridge.] du couscous dans mon frigo, et Lou a déjà mangé (toutes les|*Les carottes*, feminine: *toutes les carottes*.) carottes.',
    'Dimanche, j’essaie tout seul. J’ai la semoule et les légumes, mais il [moi=>me|Before the verb, the small form: *il me manque*.] manque une grande marmite. Tu crois qu’il [faux=>faut|*Il faut*, with a t: it is necessary. *Faux* means false.] vraiment trois tours de vapeur ?',
    'Il me [restent=>reste|*Il* is nobody, and it is always singular: *il me reste six merguez*.] aussi six merguez. Je peux (les mettre|*Les*, for *les merguez*, before the verb *mettre*.) dedans, ou tu te fâches ?',
  ] }, ['corner', 'co-seffa']),

  seat('Chez Samia', 'You are the guest. She is very generous: answer her well.', { end: 'gblt', bravo: 'Reviens quand tu veux !', rounds: [
    { who: 'Samia', say: s('Bienvenue ! Entre, entre !', 'Welcome! Come in, come in!', 'f2'), want: 'You have brought a box of pastries. Give it to her.', stage: '', after: 'g', says: [
      { fr: 'Tiens, c’est pour toi.', en: 'Here, this is for you.', ok: true, why: '*Tiens*, here you are, to a friend. With *vous*, say *tenez*.' }, { fr: 'Tiens, c’est à toi.', en: 'Here, this is yours.', why: '*C’est à toi*: it belonged to her already. A gift is *pour toi*.' }, { fr: 'Tu n’as rien pour moi ?', en: 'Haven’t you got anything for me?', why: 'That is the opposite. The hands of a guest are not empty.' }] },
    { who: 'Samia', say: s('Tu veux du bouillon ?', 'Would you like some broth?', 'f2'), want: 'Yes, please!', stage: 'g', after: 'gb', says: [
      { fr: 'Merci !', en: 'No, thank you!', why: 'Alone, after an offer, *merci* means no. Your plate stays dry.' }, { fr: 'Oui, je sais bien.', en: 'Yes, I know that well.', why: '*Je sais*: I know. The verb is *vouloir*: *je veux bien*.' }, { fr: 'Oui, je veux bien.', en: 'Yes, please.', ok: true, why: '*Je veux bien*: a warm, everyday yes.' }] },
    { who: 'Samia', say: s('Il te manque quelque chose ?', 'Are you missing anything?', 'f2'), want: 'You have nothing to drink. She has cold milk.', stage: 'gb', after: 'gbl', says: [
      { fr: 'Il reste un verre de lait.', en: 'There’s one glass of milk left.', why: 'True perhaps, but you are not asking for it.' }, { fr: 'Oui, je peux avoir un verre de lait ?', en: 'Yes, could I have a glass of milk?', ok: true, why: '*Je peux avoir… ?* is simple and polite, everywhere.' }, { fr: 'Oui, tu me manques.', en: 'Yes, I miss you.', why: 'Very sweet, but she is standing in front of you.' }] },
    { who: 'Samia', say: s('Encore un peu de couscous ?', 'A little more couscous?', 'f2'), want: 'You want some, but not a mountain.', stage: 'gbl', after: 'gbl', says: [
      { fr: 'Avec plaisir, juste un peu.', en: 'With pleasure, just a little.', ok: true, why: '*Juste un peu*. She will give you a lot: that is the rule of the game.' }, { fr: 'Avec plaisir, juste à l’heure.', en: 'With pleasure, right on time.', why: '*Juste à l’heure* is about the clock.' }, { fr: 'Avec plaisir, il en faut beaucoup.', en: 'With pleasure, it takes a lot.', why: 'Then you will really have a mountain.' }] },
    { who: 'Samia', say: s('Mais tu n’as rien mangé !', 'But you’ve eaten nothing!', 'f2'), want: 'You cannot eat any more. Say it nicely.', stage: 'gbl', after: 'gbl', says: [
      { fr: 'Je suis plein.', en: 'I’m full (of drink).', why: 'Of a glass, yes. Of a person, in France, it can say that you have drunk too much.' }, { fr: 'Je n’aime pas ça.', en: 'I don’t like it.', why: 'After three plates, nobody will believe you.' }, { fr: 'C’était délicieux, mais je n’en peux plus.', en: 'It was delicious, but I can’t eat any more.', ok: true, why: 'Praise first, then *je n’en peux plus*. Now she is happy, and tea is coming.' }] },
    { who: 'Samia', say: s('Tu reviens quand ?', 'When are you coming back?', 'f2'), want: 'Friday, of course.', stage: 'gbl', after: 'gblt', says: [
      { fr: 'Depuis vendredi !', en: 'Since Friday!', why: '*Depuis* looks back. She asks about the next time.' }, { fr: 'Vendredi prochain !', en: 'Next Friday!', ok: true, why: '*Prochain*, next. And no invitation is needed.' }, { fr: 'Vendredi dernier !', en: 'Last Friday!', why: '*Dernier* is last Friday. For the next one: *prochain*.' }] },
  ] }),
  fin);
