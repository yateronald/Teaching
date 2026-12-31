// 7. Faire, mettre, avoir: orange.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, scale, scene, sh, side, tip } from './make';

export default chapter('faire',
  plate('On perce, on cloue, on peint, on répare. « Ils font des choses », dit Basile.', 'They drill, hammer, paint and mend. “They’re doing things,” says Basile.'),
  scene('scene', {
    fr: 'Un trou dans le mur', en: 'Rachid repaints a house, and Basile helps him for the day.', art: 'chantier',
    lines: [
      l('rachid', 'Qu’est-ce que tu fais, Basile ?', 'What are you doing, Basile?', 'talk'),
      l('basile', 'Je fais… des choses.', 'I’m doing… things.', 'calm'),
      l('rachid', 'Quelles choses, Basile ?', 'What things, Basile?', 'cross'),
      l('basile', 'J’ai fait un trou. Et peut-être une erreur.', 'I’ve made a hole. And perhaps a mistake.', 'worry'),
      l('rachid', 'Tu as percé le mur de la banque !', 'You’ve drilled through the wall of the bank!', 'shout'),
    ],
  }),
  scale('mains', { grey: 'Il fait quelque chose.', fr: 'Faire de ses mains', en: 'Each verb has its own tools, and its own things.', even: true }, [
    sh('préparer', 'to prepare', 1, 'c', 'So that it is ready: a meal, a suitcase, a speech.', 'Elle **prépare** un gâteau au citron.', 'She’s making a lemon cake.', 'f'),
    sh('coudre', 'to sew', 2, 'c', 'With a needle: *je couds, elle coud, nous cousons*.', 'Elle **coud** ses robes elle-même.', 'She makes her own dresses.', 'f2'),
    sh('réparer', 'to mend, to repair', 3, 'c', 'What is broken: a bicycle, a roof, and even a mistake.', 'Rachid **répare** le toit.', 'Rachid is repairing the roof.', 'm2'),
    sh('fabriquer', 'to make, to manufacture', 5, 'c', 'An object, by hand or in a factory.', 'Il **fabrique** des jouets en bois.', 'He makes wooden toys.', 'm'),
    sh('construire', 'to build', 6, 'c', 'A house, a bridge, a sentence. Its twin is *bâtir*.', 'Ils **construisent** une école.', 'They’re building a school.', 'f'),
    sh('créer', 'to create', 7, 'c', 'What did not exist before: a game, a firm, a dance.', 'Elle a **créé** son entreprise.', 'She set up her own business.', 'm2'),
  ]),
  ex('mains', {
    kind: 'pick', title: 'Le verbe exact', how: 'Everybody is “making” something. Choose the exact verb.', cards: [
      { front: 'La chaîne de mon vélo est cassée. Tu peux le ___ ?', hint: 'The chain is broken.', options: ['réparer', 'fabriquer', 'créer'], ok: 0, why: 'It is broken: one mends it.' },
      { front: 'Il me manque un bouton. Je prends une aiguille et je le ___.', hint: 'A button and a needle.', options: ['construis', 'couds', 'prépare'], ok: 1, why: 'With a needle: *coudre*, *je couds*.' },
      { front: 'La ville va ___ un pont sur le fleuve.', hint: 'A bridge over the river.', options: ['préparer', 'coudre', 'construire'], ok: 2, why: 'A house, a school, a bridge: *construire*, or *bâtir*.' },
      { front: 'Cette usine ___ dix mille stylos par jour.', hint: 'A factory, ten thousand pens.', options: ['fabrique', 'répare', 'prépare'], ok: 0, why: 'Objects that come out of a factory: *fabriquer*.' },
      { front: 'Deux sœurs ont ___ ce jeu. Avant elles, il n’existait pas.', hint: 'Before them, it did not exist.', options: ['réparé', 'créé', 'cousu'], ok: 1, why: 'Something new in the world: *créer*.' },
    ],
  }),
  duel('duel', {
    fr: 'Mettre ou porter ?', en: 'A coat: before the mirror, and in the street.',
    sides: [
      side('d-mettre', 'mettre', 'to put on', 2, 'The **gesture**: it takes ten seconds.', 'Je **mets** mon manteau et j’arrive !', 'I’ll put my coat on and I’ll be there!', 'f2'),
      side('d-porter', 'porter', 'to wear', 6, 'The **result**: it lasts all day.', 'Elle **porte** toujours un manteau rouge.', 'She always wears a red coat.', 'm'),
    ],
    note: 'To put on fast, without thinking, is *enfiler*: *enfiler un pull*. And *s’habiller* is to get dressed from top to toe.',
  }),
  ex('duel', {
    kind: 'cross', title: 'Devant l’armoire', how: 'Cross out the wrong verb.', items: [
      'Une minute ! Je [mets|porte|The gesture, now: *mettre*.] mes chaussures.',
      'Elle [porte|met|It has lasted for years: *porter*.] des lunettes depuis l’enfance.',
      'Il neige : [mets|porte|You ask for the gesture: *mets ton écharpe*.] ton écharpe avant de sortir.',
      'Sur cette vieille photo, tout le monde [porte|met|One sees the result: *porter un chapeau*.] un chapeau.',
      'Mon grand-père [portait|mettait|A beard, a moustache: one wears them, *porter la moustache*.] la moustache.',
    ],
  }),
  scale('soin', { grey: 'C’est fait.', fr: 'Du travail bâclé au travail fignolé', en: 'One may do a thing with more or less love.' }, [
    sh('bâcler', 'to botch, to rush', 1, 'f', 'Fast and badly, so as to be rid of it.', 'Il a **bâclé** ses devoirs.', 'He rushed his homework.', 'f2'),
    sh('bricoler', 'to do odd jobs', 3, 'c', 'At home, with some tools and a little luck.', 'Le dimanche, je **bricole**.', 'On Sundays, I do odd jobs around the house.', 'm2'),
    sh('soigner', 'to take care over', 5, 'c', 'A letter, a garden, and also a sick person.', 'Elle **soigne** tous ses dessins.', 'She takes great care over all her drawings.', 'f'),
    sh('fignoler', 'to polish, to perfect', 7, 'f', 'To the last detail, and perhaps a little too long.', 'Je **fignole**, c’est presque fini !', 'I’m adding the finishing touches, it’s nearly done!', 'm'),
  ], pic('b-soin')),
  pairs('travail', 'Faire, avec ce nom ?', 'A mistake, a speech, a film: each noun has its own “to make”.', [
    pr('Il a fait une erreur.', 'Il a **commis** une erreur.', 'He made a mistake.', 'commettre', 'to commit, to make', 'f', 4, 's'),
    pr('Elle fait un métier difficile.', 'Elle **exerce** un métier difficile.', 'She does a difficult job.', 'exercer', 'to practise (a trade)', 'm2', 3),
    pr('Vous faites un sport ?', 'Vous **pratiquez** un sport ?', 'Do you play a sport?', 'pratiquer', 'to practise (a sport)', 'f2', 3),
    pr('La maire a fait un discours.', 'La maire a **prononcé** un discours.', 'The mayor gave a speech.', 'prononcer', 'to give (a speech)', 'm', 5, 's'),
    pr('Ils font un film dans ma rue !', 'Ils **tournent** un film dans ma rue !', 'They’re shooting a film in my street!', 'tourner', 'to shoot (a film)', 'f2', 6),
  ]),
  scale('mettre', { grey: 'Je mets ça là.', fr: 'Mettre, avec quel geste ?', en: 'From the lightest gesture to the least careful.' }, [
    sh('poser', 'to put down', 2, 'c', 'On something flat, and gently.', '**Pose** ton sac sur la chaise.', 'Put your bag down on the chair.', 'f'),
    sh('ranger', 'to put away', 3, 'c', 'Where it belongs: in the cupboard, on the shelf.', '**Range** tes chaussures, s’il te plaît !', 'Put your shoes away, please!', 'm2'),
    sh('accrocher', 'to hang up', 4, 'c', 'On a nail, on a hook, on the wall.', 'On **accroche** le tableau ici ?', 'Shall we hang the picture here?', 'f2'),
    sh('enfoncer', 'to drive in', 6, 'c', 'With force: a nail in a wall, a hat on one’s head.', 'Il **enfonce** le clou d’un seul coup.', 'He drives the nail in with one blow.', 'f'),
    sh('fourrer', 'to stuff, to shove', 7, 'f', 'Without looking: in a bag, or in a pocket.', 'Il **fourre** tout dans son sac.', 'He stuffs everything into his bag.', 'm'),
  ], pic('b-mettre')),
  ex('mettre', {
    kind: 'fill', title: 'Cacher un trou', how: 'Put the verbs back where they belong.', items: [
      { text: ['Pour cacher le trou, Basile a une idée. D’abord, il [enfonce] un clou dans le mur. Puis il [accroche] un tableau au clou. Il [pose] le marteau sur la table, recule et admire. Enfin, il [range] les outils à leur place.'],
        en: ['With force, a nail in a wall: *enfoncer*.', 'On a nail: *accrocher*.', 'On something flat: *poser*.', 'Where they belong: *ranger*.'], extra: ['fourre'] },
    ],
  }),
  ex('travail', {
    kind: 'match', title: 'Un verbe pour chaque nom', how: 'Tie each verb to the noun that it likes.', start: 'Touch a verb on the left first.', pairs: [
      { left: 'commettre', right: 'une erreur', why: '*Commettre une erreur*, and also *commettre un crime*.' },
      { left: 'exercer', right: 'un métier', why: '*Exercer un métier*: it is one’s trade.' },
      { left: 'prononcer', right: 'un discours', why: '*Prononcer un discours*, or a word, or a name.' },
      { left: 'tourner', right: 'un film', why: 'In the old days, one turned the handle of the camera.' },
      { left: 'coudre', right: 'une robe', why: 'With a needle and thread: *coudre*.' },
    ],
  }),
  scale('avoir', { grey: 'J’ai…', fr: 'Avoir, mais comment ?', en: 'From what falls into your letterbox to what is yours for life.' }, [
    sh('recevoir', 'to receive', 2, 'c', 'One has done nothing for it: a letter, a prize, a blow.', 'J’ai **reçu** ta carte ce matin.', 'I got your card this morning.', 'f2'),
    sh('obtenir', 'to obtain', 3, 'c', 'One has asked for it, or worked for it: a visa, an answer.', 'J’ai **obtenu** mon visa !', 'I’ve got my visa!', 'm'),
    sh('disposer de', 'to have at one’s disposal', 4, 's', 'One may use it: some time, a room, a car.', 'Vous **disposez de** vingt minutes.', 'You have twenty minutes.', 'f2'),
    sh('bénéficier de', 'to be entitled to', 5, 's', 'It is a right or an advantage. The word of offices.', 'Vous **bénéficiez d’**une réduction.', 'You are entitled to a discount.', 'm2'),
    sh('posséder', 'to own', 7, 's', 'It is yours, and it counts: land, a house, a talent.', 'Elle **possède** trois maisons.', 'She owns three houses.', 'f'),
  ], pic('b-avoir')),
  ex('avoir', {
    kind: 'choose', title: 'Une lettre de la mairie', how: 'You read a letter from the town hall. What does it really say?', items: [
      { q: '« Vous disposez de quinze jours pour répondre. »', fr: true, options: [
        { text: 'You must wait two weeks.', why: 'Nothing says that you must wait: you may answer today.' },
        { text: 'You may use up to two weeks.', why: '*Disposer de*: the time is there for you to use.', ok: true },
        { text: 'You own two weeks.', why: '“To own” is *posséder*, and nobody owns time.' }] },
      { q: '« Les familles bénéficient d’un tarif réduit. »', fr: true, options: [
        { text: 'Families have a right to a lower price.', why: '*Bénéficier de*: a right or an advantage.', ok: true },
        { text: 'Families have lost their lower price.', why: 'It is the opposite.' },
        { text: 'Families must ask for a price.', why: '“To get by asking” would be *obtenir*.' }] },
      { q: '« Vous avez obtenu une réponse favorable. »', fr: true, options: [
        { text: 'You have written an answer.', why: 'The answer comes from them.' },
        { text: 'You must answer quickly.', why: 'There is nothing more to do.' },
        { text: 'You asked, and they say yes.', why: '*Obtenir*: one has asked for it, and one gets it.', ok: true }] },
    ],
  }),
  pairs('mesures', 'Il fait deux mètres', '*Faire* is right everywhere here. The other verb is more exact: it is the one that one writes.', [
    pr('Mon frère fait deux mètres.', 'Mon frère **mesure** deux mètres.', 'My brother is two metres tall.', 'mesurer', 'to measure', 'f', 2),
    pr('Le colis fait trois kilos.', 'Le colis **pèse** trois kilos.', 'The parcel weighs three kilos.', 'peser', 'to weigh', 'm', 3),
    pr('Ça fait dix euros.', 'Le billet **coûte** dix euros.', 'The ticket costs ten euros.', 'coûter', 'to cost', 'f2', 5),
    pr('Le trajet fait deux heures.', 'Le trajet **dure** deux heures.', 'The journey takes two hours.', 'durer', 'to last', 'm2', 6),
  ], tip('In a shop, *Ça fait combien ?* is what everybody says. Keep it.')),
  ex('mesures', {
    kind: 'type', title: 'Kilos, mètres, euros', how: 'Write the verb in brackets, in the present.', items: [
      { q: 'La tour ___ cent mètres.', verb: 'mesurer', answers: ['mesure'], why: '*La tour mesure*: an *e*, no *s*.' },
      { q: 'Mes valises ___ vingt kilos.', verb: 'peser', answers: ['pèsent'], why: 'The first *e* takes an accent: *je pèse, elles pèsent*. But *nous pesons*.' },
      { q: 'Le film ___ trois heures.', verb: 'durer', answers: ['dure'], why: '*Le film dure*: that is the exact verb for time.' },
      { q: 'Ces deux places ___ trente euros.', verb: 'coûter', answers: ['coûtent', 'coutent'], why: '*Elles coûtent*. The accent on the *u* is no longer compulsory.' },
      { q: 'Nous ___ la même chose : soixante kilos !', verb: 'peser', answers: ['pesons'], why: 'With *nous*, no accent: *nous pesons*.' },
    ],
  }),
  game('numeros', 'La peinture à numéros', 'Find the pot whose verb goes with the sentence: its number is painted. What is hiding in the picture?', 6, {
    name: 'un renard !', nameEn: 'a fox!',
    rounds: [
      { ask: 'Tu as ___ le mur de la banque !', grey: 'fait', verb: 'percer', verbEn: 'to drill', ...s('Tu as percé le mur de la banque !', 'You’ve drilled through the wall of the bank!', 'm2'), why: 'A hole in a wall: *percer*.' },
      { ask: 'Ils ___ un film dans ma rue !', grey: 'font', verb: 'tourner', verbEn: 'to shoot', ...s('Ils **tournent** un film dans ma rue !', 'They’re shooting a film in my street!', 'f2'), why: 'A film: *tourner*.' },
      { ask: 'La maire a ___ un discours.', grey: 'fait', verb: 'prononcer', verbEn: 'to give', ...s('La maire a **prononcé** un discours.', 'The mayor gave a speech.', 'm'), why: 'A speech: *prononcer*.' },
      { ask: 'Elle ___ ses robes elle-même.', grey: 'fait', verb: 'coudre', verbEn: 'to sew', ...s('Elle **coud** ses robes elle-même.', 'She makes her own dresses.', 'f2'), why: 'With a needle: *coudre*.' },
      { ask: 'Le colis ___ trois kilos.', grey: 'fait', verb: 'peser', verbEn: 'to weigh', ...s('Le colis **pèse** trois kilos.', 'The parcel weighs three kilos.', 'm'), why: 'Kilos: *peser*.' },
      { ask: 'Il ___ des jouets en bois.', grey: 'fait', verb: 'fabriquer', verbEn: 'to make', ...s('Il **fabrique** des jouets en bois.', 'He makes wooden toys.', 'm'), why: 'Objects made by hand: *fabriquer*.' },
    ],
  }),
  repaint('rapport', {
    fr: 'Le rapport de Basile', en: 'Rachid wants a report, in writing. Repaint every *faire*.', who: 'basile',
    text: [
      rp('Lundi, j’ai [fait|percé|goes with a hole or a wall.] un trou au mauvais endroit. J’ai [fait|commis|is what one does with a mistake.] une erreur.', 'On Monday, I drilled a hole in the wrong place. I made a mistake.', 'm'),
      rp('Mardi, j’ai [mis|accroché|: on a nail, on a hook.] un tableau devant.', 'On Tuesday, I hung a picture in front of it.', 'm'),
      rp('Mercredi, la banque a [fait|construit|: a wall is built.] un nouveau mur. Il [fait|mesure|is the exact verb for a height.] trois mètres.', 'On Wednesday, the bank built a new wall. It is three metres high.', 'm'),
    ],
  }),
  end,
);
