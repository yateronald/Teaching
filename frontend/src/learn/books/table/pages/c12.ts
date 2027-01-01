// 12. La tarte Tatin. Le Havre, one year later: to invite, to accept, to toast, to thank. Everybody comes.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, phrases, recipe, s, scene, seat, stock, talk, text, torn } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));

export const C12 = chapter('tatin',
  open('Des pommes, du sucre, du beurre… et la pâte, mais plus tard.', 'Apples, sugar, butter… and the pastry, but later.',
    s('Solange Moreau, de Lamotte-Beuvron, conduisait un car. Elle avait toujours dix minutes de retard, et une tarte.', 'Solange Moreau, from Lamotte-Beuvron, used to drive a coach. She was always ten minutes late, and she always had a tart.', 'f'),
    ['*tu viens dîner ?* To invite', '*avec plaisir*; *c’est gentil, mais…*: yes, and no', '*à la tienne !* To lift your glass', '*merci pour, merci de*: to thank']),

  stock({
    fr: 'Pour la tarte Tatin, il faut…', en: 'You need… Set the number of guests.', pic: 'tatin',
    foot: 'Firm apples that keep their shape, and a pan that can go on the hob and into the oven. For twelve, make two tarts. Wheat and butter in it: ask about allergies.',
    steps: [
      { n: 3, who: mute('Pour trois personnes', 'for three people') }, { n: 6, who: { ...s('Pour six personnes', 'for six people', 'f2'), say: 'Pour six personnes : un kilo trois cents de pommes, cent cinquante grammes de sucre, cent grammes de beurre, et une pâte brisée.' } }, { n: 12, who: mute('Pour douze personnes', 'for twelve people') },
    ],
    items: [
      { pic: 'ta-pommes', amounts: amounts(['650 g **de pommes**', '4 apples'], ['1,3 kg **de pommes**', '8 apples'], ['2,6 kg **de pommes**', '16 apples']) }, { pic: 'ta-sucre', amounts: amounts(['75 g **de sucre**', '6 tablespoons'], ['150 g **de sucre**', '¾ cup'], ['300 g **de sucre**', '1½ cups']) },
      { pic: 'ta-beurre', amounts: amounts(['50 g **de beurre**', '3½ tablespoons'], ['100 g **de beurre**', '7 tablespoons'], ['200 g **de beurre**', '14 tablespoons']) }, { pic: 'ta-pate', amounts: amounts(['125 g **de pâte**', 'shortcrust pastry, 4½ oz'], ['250 g **de pâte**', 'shortcrust pastry, 9 oz'], ['500 g **de pâte**', 'shortcrust pastry, 18 oz']) },
    ],
  }),

  text('inviter',
    h('Come and eat!'),
    p('Two ways to invite somebody: the plain question, and a softer one, with *ça te dirait de* and a verb.'),
    grid(['', 'tu', 'vous'], '.8fr 1.3fr 1.4fr',
      ['plain', '**Tu viens** dîner samedi ?', '**Vous venez** dîner samedi ?'], ['softer', '**Ça te dirait de** venir ?', '**Ça vous dirait de** venir ?']),
    p('The answer is never a bare *oui*, and even less a bare *non*.'),
    grid(['', 'you can say'], '.8fr 2.7fr',
      ['yes', '**Avec plaisir !**'], ['yes, and…', '**Qu’est-ce que j’apporte ?**'], ['perhaps', '**Je te redis ça** demain.'], ['no, kindly', '**C’est gentil, mais** je ne peux pas.']),
    nb('*Il faut qu’on dîne ensemble un de ces jours !* It is warm, it is sincere, and it is not an invitation: there is no date.')),

  ex('reponses', { kind: 'sort', fr: true, title: 'Will they come?', how: 'Gabin has invited his street too. Yes, or no?', trays: ['Oui', 'Non'], cards: [
    { front: 'Avec grand plaisir ! À quelle heure ?', back: 'With great pleasure! What time?', tray: 0, why: '*Avec plaisir* is the warmest yes.' },
    { front: 'C’est gentil, mais je travaille samedi.', back: 'That’s kind, but I’m working on Saturday.', tray: 1, why: '*C’est gentil, mais…*: when you hear *mais*, it is a no.' },
    { front: 'Compte sur moi, j’apporte le pain.', back: 'Count on me, I’ll bring the bread.', tray: 0, why: '*Compter sur*: to count on.' },
    { front: 'Ce sera pour une autre fois.', back: 'It’ll have to be another time.', tray: 1, why: '*Une autre fois*, another time: so not this time.' },
    { front: 'Je ne manquerais ça pour rien au monde.', back: 'I wouldn’t miss it for anything in the world.', tray: 0, why: '*Manquer*, to miss. There is a *ne*, and it is still a yes.' },
    { front: 'Samedi ? Ah, je suis déjà pris.', back: 'Saturday? Ah, I’m already busy.', tray: 1, why: '*Être pris*: to have something else to do. A woman says *je suis prise*.' },
    { front: 'Pourquoi pas ? Je finis à huit heures.', back: 'Why not? I finish at eight.', tray: 0, why: '*Pourquoi pas ?* is a yes that takes its time.' },
    { front: 'Malheureusement, je ne suis pas libre.', back: 'Unfortunately, I’m not free.', tray: 1, why: '*Libre*, free: the opposite of *pris*.' },
  ] }, ['band', 'ta-lettre>ta-ouverte', 'ta-lettre>ta-ouverte', 'ta-lettre>ta-ouverte', 'ta-lettre>ta-ouverte']),

  talk('invitation', { look: 'letter', fr: 'Chers tous,', en: 'Twelve envelopes, and one pen between two.', where: 'Gabin writes his invitations and Lou sticks the stamps, under a string of photographs of the guests; the port of Le Havre is in the window', lines: [
    { who: 'Gabin', ...s('Il y a un an, je ne savais faire que des pâtes.', 'A year ago, pasta was the only thing I could make.', 'm') },
    { who: 'Gabin', ...s('Grâce à vous, je sais faire onze plats, et je n’ai brûlé qu’une casserole.', 'Thanks to you, I can make eleven dishes, and I have burnt only one saucepan.', 'm') },
    { who: 'Gabin', ...s('Alors, venez dîner au Havre, le premier samedi de février.', 'So come to dinner in Le Havre, on the first Saturday in February.', 'm') },
    { who: 'Gabin', ...s('Apportez votre plat. Vos nappes, je les ai cousues ensemble.', 'Bring your dish. As for your tablecloths, I’ve sewn them together.', 'm') },
    { who: 'Gabin', ...s('Odile aura quatre-vingt-trois ans ce soir-là. Elle ne se doute de rien : chut !', 'Odile will be eighty-three that evening. She doesn’t suspect a thing: shh!', 'm') },
    { who: 'Gabin', ...s('Qui peut faire le dessert ? Je vous embrasse, Gabin.', 'Who can make the dessert? With love, Gabin.', 'm') },
  ] }),

  ex('lettre', { kind: 'cross', title: 'Read between the lines', how: 'What does Gabin say in his letter? Cross out the wrong words.', items: [
    'Il y a un an, il [savait seulement|ne savait pas|*Ne… que* is not a no: it means *only*.] faire des pâtes.',
    'Cette année, il a brûlé [une casserole|toutes les casseroles|*Je n’ai brûlé qu’une casserole*: one, and only one.].',
    'Le dîner est un [samedi|dimanche|*Le premier samedi de février*.].',
    'Les invités doivent apporter [un plat|une nappe|The cloths are already there, sewn into one.].',
    'Pour Odile, c’est une [surprise|habitude|*Elle ne se doute de rien*: she doesn’t suspect anything.].',
  ] }, ['corner', 'ta-ouverte']),

  custom('usages', {
    fr: 'savoir-vivre', en: 'What nobody explains, because everybody thinks that you know.', text: 'You have been invited to dinner. Three things, before you ring the bell.',
    items: [
      { pic: 'ta-mains', name: s('les mains vides', 'empty hands', 'f2'), fr: '', en: 'People do not like to arrive with them. Flowers, chocolates, a dessert. For the wine, ask first.' },
      { pic: 'ta-quart', name: s('un quart d’heure', 'a quarter of an hour', 'f2'), fr: '', en: 'At a friend’s home, many people come ten or fifteen minutes late, out of kindness. Never early!' },
      { pic: 'ta-verres', name: s('dans les yeux', 'in the eyes', 'f2'), fr: '', en: 'That is where you look when two glasses meet. Then the next person, and the next.' },
    ],
  }),

  recipe('recette', { fr: 'la recette', en: 'Solange’s tart, for six. Caramel burns much more than boiling water: a dry cloth round the handle, and children at a distance.', from: 1, time: [['Préparation', '30 min'], ['Cuisson', '50 min'], ['Repos', '10 min']], steps: [
    { pic: 'ta-1', ...s('Épluchez les pommes, coupez-les en quatre et retirez le cœur.', 'Peel the apples, cut them into quarters and take out the core.', 'f2') },
    { pic: 'ta-2', ...s('Faites fondre le sucre à feu moyen. Quand il est ambré, ajoutez le beurre, hors du feu.', 'Melt the sugar on a medium heat. When it is amber, add the butter, off the heat.', 'f2') },
    { pic: 'ta-3', ...s('Rangez les quartiers debout, bien serrés. Laissez cuire vingt minutes à feu doux.', 'Stand the quarters up, packed tight. Leave to cook for twenty minutes on a low heat.', 'f2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'ta-4', ...s('Posez la pâte dessus, rentrez les bords et piquez-la avec une fourchette.', 'Lay the pastry on top, tuck in the edges and prick it with a fork.', 'f2') },
    { pic: 'ta-5', ...s('Enfournez pour trente minutes, à deux cents degrés.', 'Put in the oven for thirty minutes, at 200 °C (390 °F).', 'f2') },
    { pic: 'ta-6', ...s('Attendez dix minutes, posez une assiette sur le moule, et retournez d’un seul coup.', 'Wait for ten minutes, put a plate over the pan, and turn it over in one go.', 'f2') },
  ], tip: mute('Une pomme est restée collée ? Remettez-la à sa place, et ne dites rien.', 'Has one apple stayed behind? Put it back in its place, and say nothing.') }),

  ex('legende', { kind: 'steps', title: 'The story goes that…', how: 'Is it true? Nobody knows. Touch the lines in order.', lines: [
    { text: 'Un dimanche, l’hôtel est plein, et Stéphanie est en retard.', why: 'The story begins with a day. The hotel is real: two sisters, Stéphanie and Caroline Tatin, kept it in Lamotte-Beuvron.' },
    { text: 'Vite, elle met les pommes et le sucre à cuire.', why: 'She is late, so *vite*, quickly.' },
    { text: 'Soudain, elle s’arrête : elle a oublié la pâte !', why: '*Soudain*, suddenly: something happens.' },
    { text: 'Tant pis ! Elle la pose sur les pommes.', why: '*La*, it: the pastry of the line before.' },
    { text: 'Une fois la tarte cuite, elle la retourne.', why: '*Une fois cuite*: once it is baked. Now it can be turned over.' },
    { text: 'En salle, on goûte… et on en redemande.', why: '*En redemander*: to ask for more. The end, and the beginning.' },
  ] }, ['corner', 'ta-plat>ta-mange']),

  cook('La pâte, plus tard !', 'Solange has driven all morning with her own pan on the seat beside her. She will not let you out of her sight.', {
    end: 'ta-servi', served: s('Magnifique ! Qui veut la première part ?', 'Magnificent! Who wants the first slice?', 'f2'),
    rounds: [
      { say: s('Épluche les pommes, et coupe-les en quatre.', 'Peel the apples, and cut them into quarters.', 'f2'), stage: 'ta-s-pommes', after: 'ta-s-coupees', opts: [
        { pic: 'ta-lamelles', name: 'Thin slices', why: 'These are *des lamelles*. In an hour they would be a purée.' }, { pic: 'ta-entieres', name: 'Whole peeled apples', why: 'Peeled, yes, but still *entières*.' }, { pic: 'ta-quartiers', name: 'Quarters of apple', ok: true, why: '*En quatre*: four big pieces, *des quartiers*.' }] },
      { say: s('Le sucre, tout seul. Arrête-toi quand il est ambré.', 'The sugar, all alone. Stop when it is amber.', 'f2'), stage: 'ta-s-coupees', after: 'ta-c2', clock: { stages: ['ta-c0', 'ta-c1', 'ta-c2', 'ta-c3'], right: 2, says: ['It is only beginning to melt.', 'Light gold: *blond*.', 'Like dark honey: *ambré*.', 'Black, and it smokes: *brûlé*.'], early: 'Still too pale: it is sweet, and nothing else. Wait for *ambré*.', late: '*Brûlé* : black and bitter. Solange opens the window, and takes out another bag of sugar.', good: '*Ambré*, like dark honey. Off the heat, and the butter goes in.', act: ['Ajouter le beurre', 'Add the butter'] } },
      { say: s('Range les quartiers debout, bien serrés.', 'Stand the quarters up, packed tight.', 'f2'), stage: 'ta-c2', after: 'ta-s-rang', opts: [
        { pic: 'ta-serres', name: 'Quarters packed tight, in circles', ok: true, why: '*Serrés*: no room between them. They shrink as they cook.' }, { pic: 'ta-vrac', name: 'Quarters in a heap', why: 'This is *en vrac*, thrown in: the tart would have a hill.' }, { pic: 'ta-espaces', name: 'Quarters far apart', why: 'These are *espacés*, the opposite.' }] },
      { say: s('La pâte par-dessus, et rentre bien les bords.', 'The pastry on top, and tuck the edges well in.', 'f2'), stage: 'ta-s-rang', after: 'ta-s-pate', opts: [
        { pic: 'ta-croix', name: 'Strips of pastry, crossed', why: 'This is *en croisillons*, for a jam tart.' }, { pic: 'ta-dessus', name: 'A disc of pastry over the apples', ok: true, why: '*Par-dessus*, on top; *les bords*, the edges, go down inside the pan.' }, { pic: 'ta-dessous', name: 'Pastry under the apples', why: 'This is *en dessous*, as in every other tart.' }] },
      { say: s('Et maintenant, une assiette plus grande que le moule… et hop !', 'And now, a plate that is bigger than the pan… and over it goes!', 'f2'), stage: 'ta-s-four', after: 'ta-servi', opts: [
        { pic: 'ta-petite', name: 'A small plate', why: 'It is *plus petite que le moule*: the caramel would run down your sleeve.' }, { pic: 'ta-grande', name: 'A large plate over the pan', ok: true, why: '*Plus grande que le moule*: nothing can escape. Hold tight, and turn.' }, { pic: 'ta-bol', name: 'A bowl', why: 'This is *un bol*, and it would become an apple compote.' }] },
    ],
  }),

  text('merci',
    h('A thank you, and what for'),
    p('One word is enough for politeness. To say what you are thanking for, you need a small word, and it changes.'),
    grid(['', 'after merci', 'for example'], '1.1fr 1fr 1.8fr',
      ['a thing', '*pour*', 'Merci **pour** le dîner.'], ['what somebody did', '*de, d’* + verb', 'Merci **d’**être venus.'], ['a person', '*à*', 'Merci **à** Solange.']),
    p('For what somebody *did*, the verb is in two parts: *merci d’**avoir gardé** une part*, *merci d’**être venu***.'),
    p('And on a sign, *merci de* with a plain verb is an order, with a smile: *Merci de fermer la porte.*'),
    nb('Before a word that you cannot touch, *de* is possible too: *merci de votre aide*, *merci de votre patience*.')),

  ex('merci', { kind: 'type', title: 'Small words of thanks', how: 'Everybody is leaving, and everybody is talking at the same time. Write *pour*, *de*, *d’* or *à*.', items: [
    { q: 'Merci ___ les fleurs, elles sont superbes !', verb: 'the flowers', answers: ['pour'], why: 'A thing: *merci pour*.' },
    { q: 'Merci ___ avoir gardé une part pour moi.', verb: 'you kept it', answers: ['d’', 'd\''], why: 'Something that somebody did: *merci d’avoir gardé*. *De* loses its *e* before a vowel.' },
    { q: 'Merci ___ tous ceux qui ont fait la vaisselle.', verb: 'to them', answers: ['à'], why: 'People: *merci à*.' },
    { q: 'Merci ___ ne pas nourrir le chien.', verb: 'please', answers: ['de'], why: '*Merci de* and a verb: please do not. The dog cannot read.' },
  ] }, ['side', 'ta-plein>ta-vide', 'ta-plein>ta-vide', 'ta-pomme>ta-trognon', 'ta-part>ta-fini', 'ta-bouquet']),

  phrases('sante', { fr: 'santé !', en: 'Wine, cider, tea or water: the words are the same.', groups: [
    { pic: 'ta-verres', title: 'You lift your glass', lines: [s('À la tienne ! À la vôtre !', 'Your health! (to one friend, to everybody)', 'f2')] },
    { pic: 'ta-bouquet', title: 'You arrive', lines: [s('Tiens, c’est pour toi. Ce n’est pas grand-chose.', 'Here, this is for you. It’s nothing much.', 'f2')] },
    { pic: 'ta-part', title: 'You leave', lines: [s('Merci pour tout. La prochaine fois, c’est chez nous !', 'Thank you for everything. Next time, it’s at our place!', 'f2')] },
  ], foot: 'And before the first mouthful, *bon appétit !* You answer *merci, vous aussi*, or *bon appétit* again.' }),

  ex('repliques', { kind: 'match', wide: true, title: 'Across the table', how: 'Seventeen people, one table: some answers have got lost. Tie them back.', start: 'Begin with what is said, on the left.', pairs: [
    { left: 'À ta santé !', right: 'À la tienne !', why: '*Santé* is feminine: *à la tienne*.' },
    { left: 'Tu reprends de la tarte ?', right: 'Volontiers, un petit bout.', why: '*Volontiers*, gladly. *Un bout*: a piece.' },
    { left: 'J’apporte quelque chose ?', right: 'Rien du tout, viens !', why: '*Rien du tout*: nothing at all. Bring flowers all the same.' },
    { left: 'Merci pour tout.', right: 'Je t’en prie.', why: '*Je t’en prie*: you’re welcome. To *vous*: *je vous en prie*.' },
    { left: 'Je peux débarrasser ?', right: 'Non, reste assis !', why: '*Débarrasser*, to clear the table: people offer it, and it is refused, twice.' },
  ] }, ['desk', 'ta-verres', 'ta-moitie', 'ta-part', 'ta-bouquet']),

  scene('festin', { fr: 'La grande table', en: 'Twelve cloths sewn into one, and four glasses that meet: *à Odile !* One plate is still empty. Read the card.', low: true, items: [
    { x: 78, y: 49, ...s('trinquer', 'to clink glasses', 'f2') },
  ] }, { en: 'Twelve dishes. Nobody is counting.', items: [
    { x: 78, y: 41, ...s('se resservir', 'to help yourself again', 'f2') },
  ] }),

  seat('Le plan de table', 'Gabin has drawn the table, with the window on the left and the door on the right. Seat the guests.', { end: 'osglf', bravo: 'À Odile !', rounds: [
    { who: 'Gabin', say: s('Odile, au bout de la table, près de la fenêtre.', 'Odile, at the end of the table, near the window.', 'm'), stage: '', after: 'o', spots: [
      { x: 45.7, y: 23, name: 'In the middle of the long side', why: 'This is *au milieu*, not *au bout*.' }, { x: 89.3, y: 50, name: 'At the end, near the door', why: '*Au bout*, yes, but this is *près de la porte*. There is a draught.' }, { x: 10.7, y: 50, name: 'At the end, near the window', ok: true, why: '*Au bout*, at the end; *près de la fenêtre*. From there, she can see the boats.' }] },
    { who: 'Gabin', say: s('Samia, à côté de Lucien. Pas en face : à côté !', 'Samia, next to Lucien. Not opposite: next to!', 'm'), want: 'Lucien is the one with the glasses, in the photograph.', stage: 'o', after: 'os', spots: [
      { x: 78, y: 22, name: 'The chair next to Lucien', ok: true, why: '*À côté de*, next to. They will talk about the price of cabbages.' }, { x: 59.3, y: 78, name: 'The chair opposite Lucien', why: 'This is *en face de Lucien*, on the other side of the table.' }, { x: 31.3, y: 78, name: 'A chair a long way from Lucien', why: 'This is *loin de Lucien*.' }] },
    { who: 'Gabin', say: s('On est dix-sept, et j’ai douze verres. Apporte ceux qui manquent !', 'There are seventeen of us, and I’ve got twelve glasses. Bring the ones that are missing!', 'm'), stage: 'os', after: 'osg', count: { pic: 'ta-vide', n: 5, unit: 'verres', less: '*Dix-sept* moins *douze*… Somebody would have to drink from the salad bowl.', more: 'That is too many: seventeen less twelve.', good: '*Il manquait cinq verres* : twelve and five, seventeen. Sixteen guests, and you.' } },
    { who: 'Gabin', say: s('Et Lou, le plus loin possible de la tarte !', 'And Lou, as far as possible from the tart!', 'm'), stage: 'osg', after: 'osgl', spots: [
      { x: 78, y: 78, name: 'The chair beside the tart', why: '*À côté de la tarte*: that is exactly what she has asked for.' }, { x: 22, y: 78, name: 'The chair at the other end of the table', ok: true, why: '*Le plus loin possible*: as far as possible. Her arm is longer than you think.' }, { x: 59.3, y: 78, name: 'A chair near the tart', why: 'Too near. *Le plus loin possible!*' }] },
    { who: 'Gabin', say: s('Tout le monde est là ? Alors, levons nos verres !', 'Is everybody here? Then let’s raise our glasses!', 'm'), want: 'It is her birthday. Say it for everybody.', stage: 'osgl', after: 'osglf', says: [
      { fr: 'À table !', en: 'Come and eat!', why: 'You say this to call people who are not sitting down yet.' }, { fr: 'À Odile !', en: 'To Odile!', ok: true, why: '*À* and a name: you drink to somebody.' }, { fr: 'À demain !', en: 'See you tomorrow!', why: 'You are leaving already? The tart has not been cut.' }] },
  ] }),

  ex('cahier', { kind: 'pick', title: 'The whole notebook', how: 'Eleven recipes: one missing word for each.', cards: [
    { front: 'Zut, il n’y a plus ___ œufs !', hint: 'Les crêpes', options: ['des', 'd’', 'les'], ok: 1, why: 'After *ne… plus*, as after *pas*, *des* becomes *d’* before a vowel.' },
    { front: '___ les oignons en tranches très fines.', hint: 'La soupe à l’oignon', options: ['Émince', 'Épluche', 'Verse'], ok: 0, why: '*Émincer*: to slice very thin.' },
    { front: 'Pour l’alloco, elle est ___ verte : attends !', hint: 'L’alloco', options: ['assez', 'pas assez', 'trop'], ok: 2, why: '*Trop verte*: too green. It must be nearly black.' },
    { front: 'La marinade ? On la prépare la ___.', hint: 'Le poulet yassa', options: ['veille', 'fois', 'suite'], ok: 0, why: '*La veille*: the day before.' },
    { front: 'Neuf assiettes pour dix : il en ___ une.', hint: 'Le couscous', options: ['reste', 'manque', 'mange'], ok: 1, why: '*Il manque*: it is not there. *Il reste*: it is left.' },
    { front: 'Des tomates ? Oui, j’___ voudrais un kilo.', hint: 'La ratatouille', options: ['en', 'y', 'les'], ok: 0, why: '*Un kilo **de tomates*** → *j’**en** voudrais un kilo*.' },
    { front: 'Aïe, ça ___ ! Qui a ouvert le piment ?', hint: 'Le colombo', options: ['sent', 'goûte', 'pique'], ok: 2, why: '*Ça pique*: it is hot, it stings.' },
    { front: 'Attends jusqu’à ce que le dessus ___ doré.', hint: 'Le gratin dauphinois', options: ['est', 'soit', 'être'], ok: 1, why: 'After *jusqu’à ce que*, the subjunctive: *soit*.' },
    { front: 'Une gaufre ___ : mon tram arrive !', hint: 'Les gaufres de Liège', options: ['à emporter', 'sur place', 'à table'], ok: 0, why: '*À emporter*: to take away.' },
    { front: 'À Québec, chez Réjean, on ___ à midi.', hint: 'La tourtière', options: ['soupe', 'veille', 'dîne'], ok: 2, why: 'In Québec, *le dîner* is at noon, and *le souper* in the evening.' },
    { front: 'Doucement ! Il ne faut pas ___ ça bouille.', hint: 'La fondue', options: ['de', 'que', 'à'], ok: 1, why: '*Il ne faut pas que* + the subjunctive.' },
  ] }, ['band', 'al-6', 'gf-6', 'fd-6', 'ta-6']),

  torn('page-dechiree', {
    fr: 'Les coquillettes au beurre', en: 'It has fallen out of the red notebook. Somebody had torn it out, and Odile had kept it.', by: mute('de Gabin, six ans', 'by Gabin, aged six'),
    say: s('Les coquillettes au beurre, de Gabin, six ans. Je mets du beurre. Et puis je remets du beurre.', 'Little macaroni with butter, by Gabin, aged six. I put some butter. And then I put some more butter.', 'f'),
    lines: [
      ['Je demande la {permition>permission} à Odile.', 'I ask Odile if I may.'], ['Odile fait bouillir l’eau. Moi, je n’ai pas le droit.', 'Odile boils the water. I’m not allowed to.'], ['On met les {cociyettes>coquillettes}. Je compte jusqu’à 500.', 'We put the pasta in. I count to 500.'], ['Je mets du beurre.', 'I put some butter.'], ['Je {remai>remets} du beurre.', 'I put some more butter.'],
    ],
    note: mute('C’était la dernière page du cahier. Et c’est la meilleure. O.', 'It was the last page of the notebook. And it is the best one. O.'),
  }),
  fin);
