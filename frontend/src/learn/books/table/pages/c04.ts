// 4. Le poulet yassa. Dakar: la veille, le jour même, le lendemain; avant de, après avoir; one dish for everybody.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, phrases, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));

export const C04 = chapter('yassa',
  open('Un poulet, un kilo d’oignons, quatre citrons verts, et toute une nuit.', 'One chicken, a kilo of onions, four limes, and a whole night.',
    s('Ousmane Diop, de Dakar, ancien marin. Chez lui, on garde toujours une part pour celui qui arrive sans prévenir.', 'Ousmane Diop, from Dakar, once a sailor. At his home, there is always a share for whoever turns up without warning.', 'f'),
    ['*la veille, le jour même, le lendemain*', '*avant de* and *après avoir*: what comes first', 'to invite people, and to arrive late', 'to eat from one big dish, all together']),

  stock({
    fr: 'Pour le yassa, il faut…', en: 'You need… Set the number of guests.', pic: 'yassa',
    foot: 'And, for four: three cloves of garlic, four tablespoons of oil, salt and pepper; then, with the water, a bay leaf and a few olives if you like them. There is mustard in it: ask your guests about allergies.',
    steps: [
      { n: 2, who: mute('Pour deux personnes', 'for two people') }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people', 'm2'), say: 'Pour quatre personnes : un poulet en morceaux, un kilo d’oignons, quatre citrons verts, deux cuillerées de moutarde, un piment et quatre cents grammes de riz.' } },
      { n: 6, who: mute('Pour six personnes', 'for six people') }, { n: 8, who: mute('Pour huit personnes', 'for eight people') },
    ],
    items: [
      { pic: 'ya-poulet', amounts: amounts(['650 g **de poulet**', 'chicken in pieces, 1½ lb'], ['1,3 kg **de poulet**', 'chicken in pieces, 3 lb'], ['2 kg **de poulet**', 'chicken in pieces, 4½ lb'], ['2,6 kg **de poulet**', 'chicken in pieces, 6 lb']) },
      { pic: 'ya-oignons', amounts: amounts(['500 g **d’oignons**', 'onions, 1 lb'], ['1 kg **d’oignons**', 'onions, 2¼ lb'], ['1,5 kg **d’oignons**', 'onions, 3⅓ lb'], ['2 kg **d’oignons**', 'onions, 4½ lb']) },
      { pic: 'ya-citrons', amounts: amounts(['2 **citrons verts**', 'limes'], ['4 **citrons verts**', 'limes'], ['6 **citrons verts**', 'limes'], ['8 **citrons verts**', 'limes']) },
      { pic: 'ya-moutarde', amounts: amounts(['1 cuillerée **de moutarde**', 'mustard, 1 tablespoon'], ['2 cuillerées **de moutarde**', 'mustard, 2 tablespoons'], ['3 cuillerées **de moutarde**', 'mustard, 3 tablespoons'], ['4 cuillerées **de moutarde**', 'mustard, 4 tablespoons']) },
      { pic: 'ya-piment', amounts: amounts(['½ **piment**', 'chilli, or none at all'], ['1 **piment**', 'chilli, or none at all'], ['1 **piment**', 'chilli, or none at all'], ['2 **piments**', 'chillies, or none at all']) },
      { pic: 'ya-riz', amounts: amounts(['200 g **de riz**', 'rice, 1 cup'], ['400 g **de riz**', 'rice, 2 cups'], ['600 g **de riz**', 'rice, 3 cups'], ['800 g **de riz**', 'rice, 4 cups']) },
    ],
  }),

  talk('messages', { look: 'days', fr: 'Deux jours, un poulet', en: 'Ousmane and Gabin leave each other messages.', where: 'Ousmane on his terrace by the sea, and Gabin in tears on the telephone', lines: [
    { day: 'Samedi, 18 h', who: 'Ousmane', ...s('Ce soir, on prépare la marinade. Demain, on mange.', 'The marinade tonight. We eat tomorrow.', 'm2') },
    { who: 'Gabin', ...s('Demain ? Mais j’ai faim maintenant !', 'Tomorrow? But I’m hungry now!', 'm') },
    { who: 'Ousmane', ...s('Un yassa, ça se prépare la veille. Ce soir, tu manges des pâtes.', 'You make a yassa the day before. Tonight, it’s pasta.', 'm2') },
    { day: 'Samedi, 19 h 30', who: 'Gabin', ...s('J’ai coupé un kilo d’oignons. Je pleure depuis une heure.', 'I’ve cut a kilo of onions, and cried for an hour.', 'm') },
    { who: 'Ousmane', ...s('Chez moi, on dit que c’est de joie.', 'In my house, we say they’re tears of joy.', 'm2') },
    { day: 'Dimanche, midi', who: 'Gabin', ...s('C’est cuit ! Je sors combien d’assiettes ?', 'It’s cooked! How many plates shall I take out?', 'm') },
    { who: 'Ousmane', ...s('Aucune. Un grand plat et des cuillères.', 'None. One big dish and some spoons.', 'm2') },
  ] }),

  ex('messages', { kind: 'choose', title: 'Saturday, Sunday', how: 'What happens, and when? Read the messages again if you need to.', items: [
    { q: 'Samedi soir, Gabin mange…', fr: true, options: [{ text: 'du poulet yassa.', why: 'Not yet: the chicken spends the night in the fridge.' }, { text: 'des pâtes.', ok: true, why: '*Ce soir, tu manges des pâtes*: one last time.' }, { text: 'des oignons crus.', why: 'He cuts them, he does not eat them.' }] },
    { q: 'Le yassa se prépare…', fr: true, options: [{ text: 'la veille.', ok: true, why: '*La veille*: the day before the meal.' }, { text: 'en dix minutes.', why: 'The marinade alone takes a whole night.' }, { text: 'une semaine avant.', why: 'One night is enough: *la veille*.' }] },
    { q: 'Gabin pleure parce qu’il…', fr: true, options: [{ text: 'a trop faim.', why: 'He is hungry, but that is not why he cries.' }, { text: 'est triste.', why: 'Ousmane speaks of joy, and it is a joke.' }, { text: 'a coupé des oignons.', ok: true, why: 'A kilo of onions: anybody would cry.' }] },
    { q: 'Dimanche, il faut sortir…', fr: true, options: [{ text: 'une assiette par personne.', why: 'No plates at all: *aucune*.' }, { text: 'un seul grand plat.', ok: true, why: '*Un grand plat* for everybody, and spoons.' }, { text: 'les restes de samedi.', why: 'There are no leftovers: on Saturday, it was pasta.' }] },
  ] }, ['corner', 'ya-plat']),

  text('veille',
    h('The day before, the day after'),
    p('*Hier, aujourd’hui, demain* are counted from today. A recipe, or a story, counts from the day of the meal. The words change.'),
    grid(['From today', 'From the day of the meal', ''], '1fr 1.2fr 1.2fr',
      ['*hier*', '*la veille*', 'the day before'], ['*aujourd’hui*', '*le jour même*', 'the very same day'], ['*demain*', '*le lendemain*', 'the next day']),
    p('So the same Saturday has two names. On that day, Gabin says: *On mange demain.* A week later, he tells the story: *On a mangé le lendemain.*'),
    nb('*La veille de Noël*, the day before Christmas, is Christmas Eve.'), ['foot', 'ya-ail', 'ya-citrons', 'ya-pilon', 'ya-piment']),

  ex('jours', { kind: 'sort', fr: true, title: 'Which day?', how: 'The meal is on Sunday. What does Gabin do on Saturday, and what does he do on Sunday?', trays: ['La veille', 'Le jour même'], cards: [
    { front: 'Presser les citrons verts.', back: 'To squeeze the limes.', tray: 0, why: 'For the marinade, so *la veille*.' },
    { front: 'Faire cuire le riz.', back: 'To cook the rice.', tray: 1, why: 'Rice does not wait: *le jour même*.' },
    { front: 'Émincer les oignons.', back: 'To slice the onions.', tray: 0, why: 'They spend the night in the marinade: *la veille*.' },
    { front: 'Faire dorer le poulet.', back: 'To brown the chicken.', tray: 1, why: 'First the night in the marinade, then the pot: *le jour même*.' },
    { front: 'Mettre le poulet au frais.', back: 'To put the chicken in the fridge.', tray: 0, why: 'All night in the fridge: *la veille*.' },
    { front: 'Appeler tout le monde à table.', back: 'To call everybody to eat.', tray: 1, why: '*À table !* It is Sunday: *le jour même*.' },
    { front: 'Manger des pâtes.', back: 'To eat pasta.', tray: 0, why: 'On Saturday evening, there is nothing else: *la veille*.' },
    { front: 'Poser le grand plat sur la natte.', back: 'To put the big dish on the mat.', tray: 1, why: 'It is ready: *le jour même*.' },
  ] }, ['side', 'ya-citrons', 'ya-oignons', 'ya-poulet', 'ya-riz', 'ya-plat>ya-plat-fini']),

  ex('hier', { kind: 'cross', title: 'Today, or that day?', how: 'Cross out the word that is counted from the wrong day.', items: [
    'Le mariage était en mars. [La veille|Hier|The day before the wedding, not the day before today: *la veille*.], on a épluché vingt kilos d’oignons.',
    'Dépêche-toi, on mange [demain|le lendemain|Counted from today: *demain*.] midi chez Ousmane !',
    'Dimanche, il y avait du yassa. [Le lendemain|Demain|The day after that Sunday: *le lendemain*.], il ne restait que les olives.',
    'J’ai mal au ventre : [hier|la veille|The day before today: *hier*.] soir, j’ai trop mangé.',
    'L’an dernier, il a tout cuisiné [le jour même|aujourd’hui|On the day of that party, which is over: *le jour même*.], une heure avant l’arrivée des invités.',
  ] }, ['corner', 'ya-saladier']),

  scene('natte', { fr: 'Un seul plat', en: 'Sunday, one o’clock. Everybody eats what is in front of them, and nobody reaches across.', low: true, items: [
    { x: 62, y: 28, ...s('le grand plat', 'the big dish', 'm2') }, { x: 66, y: 70, ...s('une poignée de riz', 'a handful of rice', 'm2') }, { x: 20, y: 37, ...s('la natte', 'the mat', 'm2') },
  ] }, { en: 'One place is free. In this family, it is always like that.', items: [
    { x: 40, y: 78, ...s('la place de l’invité', 'the guest’s place', 'm2') }, { x: 78, y: 70, ...s('la théière', 'the teapot', 'm2') }, { x: 80, y: 25, ...s('des sandales', 'sandals', 'm2') },
  ] }),

  text('avant',
    h('Before eating, after eating'),
    p('Before a thing, two short words: *avant*, *après*. Before an action, they need help.'),
    grid(['', 'a thing', 'an action'], '.7fr 1fr 1.4fr',
      ['before', ['**avant** le repas', 'before the meal'], ['**avant de** manger', 'before eating']], ['after', ['**après** le repas', 'after the meal'], ['**après avoir** mangé', 'after eating']]),
    p('*Avant de*, then the plain verb: *avant de servir*. *Après avoir*, then the past participle: *après avoir servi*. English says *after serving*; French thinks *after having served*.'),
    p('With *partir*, *rentrer*, *arriver*, it is *être*: *après être rentré*.'), ['foot', 'ya-moutarde', 'ya-oignons', 'ya-piment', 'ya-the']),

  ex('actions', { kind: 'type', title: 'First this, then that', how: 'Write what is missing: *de* and the verb, or *avoir* and its participle.', items: [
    { q: 'Avant ___ le poulet dans la cocotte, sèche-le bien.', verb: 'mettre', answers: ['de mettre'], why: '*Avant de*, then the plain verb: *avant de mettre*.' },
    { q: 'Après ___ les oignons, Gabin a pleuré une heure.', verb: 'couper', answers: ['avoir coupé'], why: '*Après avoir*, then the participle: *après avoir coupé*.' },
    { q: 'Goûte la sauce avant ___ du sel.', verb: 'ajouter', answers: ['d’ajouter'], why: '*De* becomes *d’* before a vowel: *avant d’ajouter*.' },
    { q: 'Après ___ , on boit le thé.', verb: 'manger', answers: ['avoir mangé'], why: 'After having eaten: *après avoir mangé*.' },
    { q: 'Lave la planche après ___ du poulet cru.', verb: 'toucher', answers: ['avoir touché'], why: '*Après avoir touché*. And wash your hands too.' },
  ] }, ['side', 'ya-pilon', 'ya-oignons', 'ya-moutarde', 'ya-the', 'ya-ail']),

  recipe('recette', { fr: 'la recette', en: 'Ousmane’s yassa, for four people. Begin the day before.', from: 1, time: [['Préparation', '30 min'], ['Repos', '1 nuit'], ['Cuisson', '1 h 15']], steps: [
    { pic: 'ya-1', ...s('La veille, mélangez le jus des citrons, la moutarde, l’ail et le piment. Ajoutez les oignons émincés.', 'The day before, mix the lime juice, the mustard, the garlic and the chilli. Add the sliced onions.', 'm2') },
    { pic: 'ya-2', ...s('Mettez le poulet dans cette marinade, couvrez, et laissez toute la nuit au frais.', 'Put the chicken into this marinade, cover it, and leave it in the fridge all night.', 'm2') },
    { pic: 'ya-3', ...s('Le jour même, sortez le poulet de la marinade et faites-le dorer dix minutes dans l’huile.', 'On the day, take the chicken out of the marinade and brown it in the oil for ten minutes.', 'm2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'ya-4', ...s('Retirez le poulet. À sa place, faites revenir les oignons vingt minutes à feu doux.', 'Take the chicken out. In its place, fry the drained onions gently for twenty minutes on a low heat.', 'm2') },
    { pic: 'ya-5', ...s('Versez la marinade et un verre d’eau : ça doit bouillir. Remettez le poulet, couvrez, et laissez mijoter quarante minutes.', 'Pour in the marinade and a glass of water: it must boil. Put the chicken back, cover, and simmer for forty minutes.', 'm2') },
    { pic: 'ya-6', ...s('Pendant ce temps, faites cuire le riz. Le poulet est cuit quand son jus est clair. Servez dans un seul grand plat.', 'Meanwhile, cook the rice. The chicken is done when its juice runs clear (74 °C, 165 °F inside). Serve in one big dish.', 'm2') },
  ], tip: mute('Après le poulet cru, lavez tout : la planche, le couteau, vos mains.', 'After raw chicken, wash everything: the board, the knife, your hands.') }),

  cook('La veille et le jour même', 'Ousmane speaks, you cook. There is a night in the middle.', {
    end: 'ya-servi', served: s('Bravo ! Et il y a une part pour celui qui arrive ?', 'Well done! And is there a share for whoever turns up?', 'm2'),
    rounds: [
      { say: s('La veille au soir, presse quatre citrons verts.', 'The evening before, squeeze four limes.', 'm2'), stage: 'ya-bol0', after: 'ya-bol1', count: { pic: 'ya-citron', n: 4, unit: 'limes', less: 'Not enough: he said *quatre*. A yassa must bite a little.', more: 'Too many: with more than four, it bites too much.', good: '*Quatre citrons verts*: *un citron vert* is a lime.' } },
      { say: s('Émince un kilo d’oignons. J’ai bien dit un kilo !', 'Slice a kilo of onions. Yes, I did say a kilo!', 'm2'), stage: 'ya-bol1', after: 'ya-bol2', opts: [
        { pic: 'k-500', name: 'Scales: 500 grams', why: '500 grams is *une livre*, or half a kilo. He said it twice: *un kilo*.' }, { pic: 'k-1', name: 'Scales: one kilo', ok: true, why: '*Un kilo*: the onions are not a garnish, they are half of the dish.' }, { pic: 'k-100', name: 'Scales: 100 grams', why: 'One onion? Ousmane is laughing.' }] },
      { say: s('Ajoute deux cuillerées de moutarde et le piment.', 'Add two spoonfuls of mustard and the chilli.', 'm2'), stage: 'ya-bol2', after: 'ya-bol3', count: { pic: 'ya-cuiller', n: 2, unit: 'spoonfuls', less: 'He said *deux cuillerées*: one more.', more: 'Too much mustard: he said *deux*.', good: '*Deux cuillerées*: what two spoons can hold.' } },
      { say: s('Mets le poulet dedans, et au frais toute la nuit.', 'Put the chicken in, and into the fridge all night.', 'm2'), stage: 'ya-bol4', after: 'ya-frigo', opts: [
        { pic: 'ya-heure', name: 'Timer: one hour', why: 'One hour is *une heure*. He said *toute la nuit*.' }, { pic: 'ya-minutes', name: 'Timer: twelve minutes', why: 'Twelve minutes, *douze minutes*: the chicken has not even noticed.' }, { pic: 'ya-nuit', name: 'Timer: twelve hours', ok: true, why: '*Toute la nuit*, all night: about twelve hours, always in the fridge.' }] },
      { say: s('Le lendemain, fais dorer le poulet dans l’huile.', 'The next day, brown the chicken in the oil.', 'm2'), stage: 'ya-p-raw', after: 'ya-p-chicken', clock: { stages: ['ya-p-raw', 'ya-p-pale', 'ya-p-chicken'], right: 2, says: ['It is raw: *il est cru*.', 'It is pale: *il est encore pâle*.', 'Golden on all sides: *bien doré*.'], early: '*Trop tôt !* The skin is still pale. Turn the pieces, and wait.', late: '*Trop tard !* It is burnt outside, and still raw inside.', good: '*Doré*, golden. It is not cooked inside yet: it goes back later.', act: ['Retirer le poulet', 'Take the chicken out'] } },
      { say: s('Verse la marinade, couvre, et laisse mijoter quarante minutes.', 'Pour in the marinade, cover, and leave to simmer for forty minutes.', 'm2'), stage: 'ya-p-onions', after: 'ya-p-lid', opts: [
        { pic: 'ya-court', name: 'Lid on, four minutes', why: 'Four minutes is *quatre*. He said *quarante*: 40.' }, { pic: 'ya-ouvert', name: 'No lid, forty minutes', why: 'The time is right, but where is the lid? *Couvre !*' }, { pic: 'ya-couvert', name: 'Lid on, forty minutes', ok: true, why: '*Couvrir*, to cover, with *un couvercle*, a lid. And *quarante* is 40.' }] },
      { say: s('Coupe un morceau : le jus doit être clair.', 'Cut one piece: the juice must be clear.', 'm2'), stage: 'ya-p-stew', after: 'ya-p-stew', opts: [
        { pic: 'jus-clair', name: 'Chicken with clear juice', ok: true, why: '*Clair*, clear: the chicken is cooked through, and safe to eat.' }, { pic: 'jus-rose', name: 'Chicken with pink juice', why: 'Pink, *rose*: ten more minutes. Never eat pink chicken.' }, { pic: 'jus-rouge', name: 'Chicken with red juice', why: 'Red, *rouge*: it is raw inside. Put it back.' }] },
    ],
  }),

  custom('teranga', {
    fr: 'autour du plat', en: 'Around the dish', text: 'The yassa comes from Casamance, in the south of Senegal; now the whole country cooks it, with chicken or with fish. At home, it often arrives in one dish. You wash your hands, you sit down around it, and you eat with a spoon or with your right hand, on your own side.',
    items: [
      { pic: 'ya-plat', name: s('la teranga', 'hospitality', 'm2'), fr: '', en: 'A Wolof word that everybody knows in Senegal: to welcome, to share, to keep a place. Ousmane says that it is not a word, it is a plate.' },
      { pic: 'ya-thieb', name: s('le thiéboudiène', 'rice and fish', 'm2'), fr: '', en: 'Rice, fish, tomato and vegetables: the national dish. *Ceebu jën*, its name in Wolof, has been on the UNESCO list of living heritage since 2021.' },
      { pic: 'ya-the', name: s('l’attaya', 'tea', 'm2'), fr: '', en: 'Green tea, mint and sugar, served three times, and the three glasses take an hour or two. It is made for talking.' },
    ],
  }),

  ex('plat', { kind: 'fill', title: 'Gabin tells Lou about it', how: 'Put the words back into his story.', items: [
    { text: ['On pose un grand [plat] au milieu de la natte. Chacun mange ce qui est [devant] lui.', 'On ne prend pas le morceau de son [voisin], même s’il est plus gros.'], en: ['They put a big dish in the middle of the mat.', 'Everybody eats what is in front of them.', 'You don’t take your neighbour’s piece, even if it’s bigger.'], extra: ['derrière'] },
    { text: ['[Avant] de commencer, on se lave les mains. Une place reste [vide] : elle est pour celui qui arrive en retard.', 'Moi, je suis arrivé le [premier]. J’avais trop faim.'], en: ['Before starting, you wash your hands.', 'One place stays empty: it’s for whoever comes late.', 'I was the first to arrive.', 'I was too hungry.'], extra: ['Après'] },
  ] }, ['band', 'ya-plat>ya-plat-fini', 'ya-sandales', 'ya-the', 'ya-plat>ya-plat-fini']),

  phrases('venir', { fr: 'viens manger !', en: 'You are invited, you are late, you are forgiven.', groups: [
    { pic: 'ya-plat', title: 'To call people to the table', lines: [s('Viens manger, on t’attend !', 'Come and eat, we’re waiting for you!', 'm2'), s('Il y en a pour tout le monde.', 'There’s enough for everybody.', 'm2')] },
    { pic: 'ya-sandales', title: 'You are late', lines: [s('Excusez-moi, je suis en retard.', 'Sorry, I’m late.', 'm'), s('Assieds-toi, on t’a gardé une place.', 'Sit down, we’ve kept you a place.', 'm2')] },
    { pic: 'ya-plat-fini', title: 'It is over', lines: [s('C’était un régal !', 'That was a treat!', 'm')] },
  ], foot: 'In Wolof, thank you is *jërëjëf*. Say it once, and everybody at the dish will smile.' }),

  seat('Autour du plat', 'You are Ousmane’s guest. He tells you where: touch the right place.', { end: '5', bravo: 'Tu es de la famille !', rounds: [
    { who: 'Ousmane', say: s('Assieds-toi là, en face de moi.', 'Sit down there, opposite me.', 'm2'), stage: '0', after: '1', spots: [
      { x: 87, y: 62, name: 'On the right', why: 'This place is on his left. *En face de moi*: opposite me.' }, { x: 50, y: 88, name: 'Opposite Ousmane', ok: true, why: '*En face de*, opposite. He is in blue, at the top, and he is looking at you.' }, { x: 17, y: 86, name: 'Next to the woman in yellow', why: 'This is *à côté de ma sœur*, next to his sister, in yellow.' }] },
    { who: 'Ousmane', say: s('Ici, chacun mange devant soi.', 'Here, everybody eats what is in front of them.', 'm2'), stage: '1', after: '2', spots: [
      { x: 50, y: 34, name: 'The part in front of Ousmane', why: 'That is his part: *devant lui*.' }, { x: 37, y: 52, name: 'The part in front of his sister', why: 'That is his sister’s part: *devant elle*.' }, { x: 50, y: 71, name: 'The part in front of you', ok: true, why: '*Devant soi*: in front of oneself. The best pieces will come to you, wait.' }] },
    { who: 'Ousmane', say: s('Prends le citron vert, à côté du plat.', 'Take the lime, next to the dish.', 'm2'), stage: '2', after: '3', spots: [
      { x: 76, y: 27, name: 'The lime', ok: true, why: '*À côté du plat*: next to the dish. Squeeze it over your rice.' }, { x: 76, y: 72, name: 'The glass', why: 'This is *le verre*, the glass.' }, { x: 94, y: 87, name: 'The sandals', why: 'These are *les sandales*. They stay at the edge of the mat.' }] },
    { who: 'Ousmane', say: s('Mon neveu arrive ! Fais-lui une place entre ma sœur et toi.', 'My nephew’s here! Make room for him between my sister and you.', 'm2'), stage: '3', after: '4', spots: [
      { x: 24, y: 18, name: 'Between Ousmane and his sister', why: 'This is *entre ma sœur et moi*, between his sister and him.' }, { x: 75, y: 90, name: 'On your other side', why: 'Here he is next to you, but far from the sister.' }, { x: 25, y: 85, name: 'Between his sister and you', ok: true, why: '*Entre*, between: his sister on one side, you on the other.' }] },
    { who: 'Ousmane', say: s('Alors, tu as bien mangé ?', 'So, did you eat well?', 'm2'), want: 'Say how good it was.', stage: '4', after: '4', says: [
      { fr: 'Oui, j’ai bien cuisiné !', en: 'Yes, I cooked well!', why: '*J’ai cuisiné*: I cooked. But it was he who cooked.' }, { fr: 'Oui, c’était un régal !', en: 'Yes, it was a treat!', ok: true, why: '*Un régal*, a treat. The verb is *se régaler*: *je me suis régalé*.' }, { fr: 'Non merci.', en: 'No thank you.', why: 'He is not offering anything: he is asking whether you liked it.' }] },
    { who: 'Ousmane', say: s('Et maintenant, le thé. Tu as le temps ?', 'And now, tea. Have you got time?', 'm2'), want: 'Three glasses: it will be long. Stay.', stage: '4', after: '5', says: [
      { fr: 'Oui, j’ai tout mon temps.', en: 'Yes, I’ve got all the time in the world.', ok: true, why: '*Tout mon temps*: that is how long three glasses of tea take.' }, { fr: 'Oui, je suis pressé.', en: 'Yes, I’m in a hurry.', why: '*Pressé*, in a hurry. Then there will be one glass, and three jokes about you.' }, { fr: 'Oui, il fait beau temps.', en: 'Yes, the weather is nice.', why: 'This *temps* is the weather. He speaks of time: *avoir le temps*.' }] },
  ] }),
  fin);
