// 8. Comment ça marche: a lamp, a curve, and thirty people who are waiting for the light.
import { chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau, write } from './make';

export const C08 = chapter('expliquer',
  plate('Octobre, 15 heures. Mille degrés, et une question : « Comment ça marche ? »', 'October, 3 p.m. A thousand degrees, and one question: “How does it work?”'),

  scene('four', {
    art: 'four', fr: 'Au troisième étage', en: 'On the third floor',
    story: [
      ['Il fait chaud. Karim souffle, et une boule de feu devient une lampe.', 'It is hot. Karim blows, and a ball of fire turns into a lamp.'],
    ],
    lines: [
      l('priya', 'C’est magnifique. Comment ça marche ?', 'It’s beautiful. How does it work?', 'oh'),
      l('karim', 'C’est très simple. Tu souffles.', 'It’s very simple. You blow.', 'smirk'),
      l('priya', 'Et si je souffle trop ?', 'And if I blow too much?', 'worry'),
      l('karim', 'Tu recommences.', 'You start again.', 'smile'),
      l('karim', 'Moi, j’ai recommencé pendant six ans.', 'I kept starting again for six years.', 'calm'),
    ],
  }),

  lesson('objet', 'C’est fait en quoi ?',
    strip('pieces'),
    p('Seven pieces, and four sentences to describe any object.'),
    said(
      m('**C’est en** verre et en laiton.', 'It’s made of glass and brass.', { d: '*En* + the material, without an article: *en verre*, *en bois*, *en métal*.' }),
      f('**Ça sert à** éclairer une table.', 'It’s used to light a table.', { d: '*Servir à* + infinitive. The question: *À quoi ça sert ?*' }),
      m('L’abat-jour **se démonte** d’une main.', 'The shade comes off with one hand.', { d: '*Se démonter*: it can be taken off. *Ça se plie, ça se lave, ça se vend.*' }),
      mute('**Il suffit d’**appuyer ici.', 'You just have to press here.', { d: '*Il suffit de* + infinitive. Said by people who have done it a hundred times.' }),
    ),
  ),

  ex('objet', {
    kind: 'match', title: 'Une lampe en pièces', how: 'Karim has taken a lamp apart. What is each piece for?', start: 'Begin on the left, with a piece.', wide: true,
    pairs: [
      { left: 'le pied', right: 'Ça sert à tenir debout.', why: 'A lamp has one foot, *un pied*, and never falls in love.' },
      { left: 'l’interrupteur', right: 'Il suffit d’appuyer dessus.', why: 'From *interrompre*: it interrupts the light.' },
      { left: 'l’ampoule', right: 'Ça se change quand ça ne marche plus.', why: '*Une ampoule*: also a blister, on the foot of somebody who walks a lot.' },
      { left: 'l’abat-jour', right: 'C’est en verre soufflé.', why: '*Abat-jour*: “that beats the daylight down”. The plural does not change: *des abat-jour*.' },
      { left: 'le câble', right: 'Ça se branche au mur.', why: '*Brancher*: to plug in. On the wall there is *une prise*.' },
    ],
  }),

  fresque('etapes', 'etapes', { fr: 'Du feu à la lampe', en: 'Six people for one lamp. Follow it from left to right, and touch the lights.' }, {
    hint: 'And it goes on this way',
    left: [
      sp(138, 176, m('D’abord, on cueille le verre dans le four.', 'First, we gather the glass in the furnace.', { d: 'Glassblowers really say *cueillir*, “to pick”, as one picks an apple.' })),
      sp(188, 172, m('Ensuite, on souffle, sans s’arrêter.', 'Then we blow, without stopping.', { d: '***Sans** s’arrêter*: *sans* + infinitive.' })),
      sp(270, 182, f2('Puis on coupe, et on polit le bord.', 'Then we cut, and we polish the edge.', { d: '*Polir* goes like *finir*: *on polit*. From it comes *poli*, polite: somebody without rough edges.' })),
    ],
    right: [
      sp(21, 206, m2('Attention, la scie est sous tension.', 'Careful, the saw is live.', { d: '*Sous tension*: the current is on. People too can be *sous tension*.' })),
      sp(76, 190, f('Une fois le verre froid, on monte la lampe.', 'Once the glass is cold, we assemble the lamp.', { d: '***Une fois** le verre froid*: when that is done, and not before.' })),
      sp(114, 180, m2('Je vérifie qu’elle s’allume. Une par une.', 'I check that it lights up. One by one.', { d: '*Une **par** une*: one at a time. *S’allumer*: to come on.' })),
      sp(194, 184, m('Enfin, je l’emballe comme un œuf.', 'Finally, I wrap it like an egg.', { d: '*Emballer*: to wrap. In slang, *ça m’emballe*: I love the idea.' })),
      sp(224, 256, mute('Haut. Bas. Fragile.', 'Top. Bottom. Fragile.', { d: 'On every box in France. And yet.' })),
    ],
  }),

  ex('etapes', {
    kind: 'order', title: 'D’abord, ensuite, enfin', how: 'Somebody has dropped Karim’s instructions. Put each sentence together again.',
    items: [
      { words: ['D’abord,', 'on chauffe', 'le verre.'], en: 'First, we heat the glass.', why: '*D’abord* opens the list. *Premièrement* does it too, with a tie on.' },
      { words: ['Avant de souffler,', 'il faut', 'respirer.'], en: 'Before blowing, one must breathe in.', why: '***Avant de** souffler*: before + infinitive.' },
      { words: ['Après avoir', 'soufflé,', 'on tourne.'], en: 'After blowing, we turn.', why: '***Après avoir** soufflé*: after, one needs the past infinitive.' },
      { words: ['Une fois finie,', 'elle refroidit', 'une nuit.'], en: 'Once finished, it cools for one night.', why: '*Une fois finie*: feminine, because it is *la lampe*.' },
    ],
  }),

  lesson('procede', 'Expliquer sans perdre personne',
    strip('ampoule'),
    said(
      m('**Vous voyez ce que je veux dire ?**', 'Do you see what I mean?', { d: 'Every two minutes, and look at the faces.' }),
      f('**Autrement dit**, ça chauffe moins.', 'In other words, it heats up less.', { d: 'And one says it again, more simply. *C’est-à-dire*: that is to say.' }),
      f2('Vous pouvez **reprendre depuis le début** ?', 'Could you go over it again from the start?', { d: 'Never ashamed: three other people wanted to ask.' }),
      m2('**Si on oublie** cette étape, tout s’arrête.', 'If you forget this step, everything stops.', { d: '*Une étape*: a step. In the Tour de France, a stage.' }),
      mute('**C’est comme** un robinet, mais pour la lumière.', 'It’s like a tap, but for light.', { d: 'A comparison is worth ten technical words.' }),
    ),
  ),

  paper('notice', {
    look: 'notes', head: 'The instructions of the lamp « Odile », 1974. Hélène’s father wrote them.', hint: 'Touch a line of the instructions.',
    parts: [
      { h: 'Lampe Odile. Mode d’emploi', items: [
        { fr: '1. Dévissez la bague', en: 'Unscrew the ring.', means: '*Dévisser*: *dé-* undoes. *Visser, dévisser*; *monter, démonter*; *brancher, débrancher*.' },
        { fr: '2. Posez l’abat-jour sans forcer', en: 'Fit the shade without forcing it.', means: '*Sans forcer*: glass has a good memory, and no patience.' },
        { fr: '3. Revissez, mais pas trop', en: 'Screw it back on, but not too tight.', means: '*Re-* begins again: *revisser, remonter, rebrancher*.' },
        { fr: '4. Branchez, puis allumez', en: 'Plug it in, then switch it on.', means: 'The imperative with *vous*: the language of instructions. The infinitive is common too: *brancher, puis allumer*.' },
        { fr: '5. Ne regardez pas l’ampoule', en: 'Do not look at the bulb.', means: 'Now everybody has looked at it.' },
        { fr: '6. Regardez ce qu’elle éclaire', en: 'Look at what it lights.', means: 'Hélène had this sentence painted over the door of the workshop.' },
      ] },
    ],
  }),

  ex('notice', {
    kind: 'steps', title: 'Théo change une ampoule', how: 'He has done it, and he is alive. Put his six steps back in order: touch them one after the other.',
    lines: [
      { text: 'J’éteins la lampe, et je la débranche.', why: '*Débrancher*: to unplug. Always the first thing.' },
      { text: 'J’attends que l’ampoule refroidisse.', why: '*Attendre **que*** + subjunctive: *qu’elle refroidisse*.' },
      { text: 'Une fois froide, je la dévisse.', why: '*Une fois froide*: feminine, *l’ampoule*.' },
      { text: 'Je visse la neuve à sa place.', why: '*Une ampoule neuve*: that has never been used.' },
      { text: 'Je rebranche la lampe.', why: '*Re-*: once again.' },
      { text: 'Et j’appuie sur l’interrupteur.', why: '*Appuyer **sur***. And it was the switch that was broken.' },
    ],
  }),

  lesson('chiffres', 'Faire parler les chiffres',
    strip('barres'),
    said(
      f('Les ventes ont augmenté **de** 10 %.', 'Sales have gone up by 10%.', { read: 'Les ventes ont augmenté de dix pour cent.', d: '*De*: the difference. *Augmenter, progresser*: up.' }),
      m('On est passés **de** 150 **à** 250 lampes.', 'We’ve gone from 150 to 250 lamps.', { read: 'On est passés de cent cinquante à deux cent cinquante lampes.', d: '*De… à…*: where one was, where one is.' }),
      f2('**La moitié** des clients revient.', 'Half of the customers come back.', { d: '*La moitié* ½, *un tiers* ⅓, *un quart* ¼, *le double* ×2.' }),
      mute('**Un client sur trois** achète deux lampes.', 'One customer in three buys two lamps.', { d: '*Un **sur** trois*. In English, one *in* three.' }),
      mute('Les prix sont **en baisse**, les ventes **en hausse**.', 'Prices are falling, sales are rising.', { d: '*La hausse* goes up, *la baisse* goes down.' }),
    ),
  ),

  ex('chiffres', {
    kind: 'type', title: 'De, à, sur', how: 'Little words, great differences.',
    items: [
      { q: 'Le prix a baissé ___ 5 %.', verb: 'by', answers: ['de'], why: '*Baisser **de** 5 %*: by how much.' },
      { q: 'On est passés de 90 ___ 120 lampes.', verb: 'to', answers: ['à'], why: '*De 90 **à** 120*: from… to…' },
      { q: 'Un client ___ deux revient.', verb: 'in', answers: ['sur'], why: '*Un **sur** deux*, that is to say half of them.' },
      { q: 'Cent, c’est la ___ de deux cents.', verb: 'half', answers: ['moitié'], why: '*La moitié*, with a *t* that is said *t*.' },
      { q: 'Les ventes sont ___ hausse.', verb: 'rising', answers: ['en'], why: '***En** hausse, **en** baisse*.' },
      { q: 'Vingt pour ___ des ventes, c’est Noël.', verb: '%', answers: ['cent'], why: '*Pour cent*: in two words.' },
    ],
  }),

  tableau('courbe', 'courbe', { fr: 'En montagne', en: 'The sales of the lamp Odile, month by month. Six people have gone out for a walk on the curve. (Invented figures, like all those of this book.)' }, [
    sp(34, 178, f2('En janvier, les ventes stagnent.', 'In January, sales are flat.', { d: '*Stagner*: like water that does not move. Solène has sat down.' })),
    sp(80, 152, f('Au printemps, ça remonte doucement.', 'In spring, it slowly picks up.', { d: '*Remonter*: to go up again, after going down.' })),
    sp(146, 162, m('En juin, c’est la chute !', 'In June, it plummets!', { d: '*Une chute*: a fall. *Chuter*. One also says *ça dégringole*.' })),
    sp(180, 198, f2('En août, on touche le fond. Tout est fermé.', 'In August, we hit rock bottom. Everything’s closed.', { d: '*Toucher le fond*: as a swimmer does. After that, one can only go up.' })),
    sp(220, 128, f('Dès septembre, ça repart à la hausse.', 'From September, it’s on the rise again.', { d: '*Dès*: as early as. The evenings are getting dark, and the French buy lamps.' })),
    sp(267, 62, m2('Et en décembre, on atteint un sommet !', 'And in December, we reach a peak!', { d: '*Atteindre un sommet*: exactly as in the mountains. *On atteint*.' })),
  ]),

  ex('courbe', {
    kind: 'sort', title: 'Ça monte ou ça descend ?', how: 'Listen to the word, and put the curve in its place.', trays: ['It goes up', 'It goes down'], fr: true,
    cards: [
      { front: 'Les commandes explosent.', back: 'Orders are booming.', tray: 0, why: '*Exploser*, said of figures: excellent news.' },
      { front: 'Le chiffre d’affaires recule.', back: 'Turnover is falling back.', tray: 1, why: '*Reculer*: to step back. *Le chiffre d’affaires*, or *le CA*: turnover.' },
      { front: 'Les prix flambent.', back: 'Prices are soaring.', tray: 0, why: '*Flamber*: to blaze. A fire goes up.' },
      { front: 'On est dans le creux de la vague.', back: 'We’re in the trough.', tray: 1, why: '“In the hollow of the wave”: low, but waves have a habit.' },
      { front: 'Ça a doublé en un an.', back: 'It’s doubled in a year.', tray: 0, why: '*Doubler*: ×2. *Tripler*: ×3.' },
      { front: 'La demande s’essouffle.', back: 'Demand is running out of steam.', tray: 1, why: '*S’essouffler*: to be out of breath. Karim knows the feeling.' },
    ],
  }),

  lesson('presenter', 'Trente personnes vous regardent',
    strip('estrade'),
    said(
      f('Merci d’être venus. **J’ai dix minutes.**', 'Thank you for coming. I have ten minutes.', { d: 'And the whole room falls in love with you.' }),
      f('**Je commencerai par** une histoire.', 'I’ll begin with a story.', { d: '*Commencer **par***; *finir **par***: the first thing, the last thing.' }),
      m('**Comme vous pouvez le voir** sur ce graphique…', 'As you can see on this chart…', { d: 'Point at it. Otherwise nobody knows where to look.' }),
      mute('**Ce qu’il faut retenir**, c’est la lumière.', 'What you should remember is the light.', { d: '*Retenir*: to keep in one’s head. One idea, not nine.' }),
      f2('**Avez-vous des questions ?**', 'Do you have any questions?', { d: 'Then count to seven in silence. It is long. It works.' }),
    ),
  ),

  scene('salon', {
    art: 'salon', fr: 'Le Salon de la lumière', en: 'The lighting fair',
    story: [
      ['Trente personnes. Au premier rang, M. Vasseur, deux hôtels, et pas un sourire.', 'Thirty people. In the front row, Mr Vasseur, two hotels, and not one smile.'],
    ],
    lines: [
      l('priya', 'Il suffit d’appuyer ici. Et voilà !', 'You just press here. And there you are!', 'smile'),
      l('vasseur', 'Voilà quoi, exactement ?', 'There we are what, exactly?', 'stern'),
      l('karim', 'Priya. Le câble est dans ma main.', 'Priya. The cable is in my hand.', 'smirk'),
      l('priya', 'Vous venez de voir une lampe éteinte.', 'You have just seen a lamp that is off.', 'talk'),
      l('priya', 'Et maintenant… la même, avec Karim.', 'And now… the same one, with Karim.', 'laugh'),
    ],
  }),

  ex('presenter', {
    kind: 'choose', title: 'Le micro est ouvert', how: 'Something happens in every presentation. What do you say?',
    items: [
      { q: 'The screen stays black.', options: [{ text: 'C’est toujours pareil, ici !', why: 'Now they are thinking about the firm, and not about the lamp.' }, { text: 'En attendant, je vous raconte.', ok: true, why: '*En attendant*: in the meantime. The best presentations have no screen.' }, { text: 'Bon, c’est fini.', why: 'After forty seconds?' }] },
      { q: 'A question, and you do not know the answer.', options: [{ text: 'Je vérifie, et je vous réponds demain.', ok: true, why: 'Honest, and there is a date.' }, { text: 'Ce n’est pas la question.', why: 'It was, though: it has just been asked.' }, { text: 'Demandez à Karim.', why: 'Karim has just gone behind the curtain.' }] },
      { q: 'You go on to the next part.', options: [{ text: 'Passons maintenant au prix.', ok: true, why: '*Passer **à***: to go on to. The whole room wakes up.' }, { text: 'Bref, le prix.', why: '*Bref* says that all the rest was too long.' }, { text: 'Et après, y a le prix.', why: 'Between friends. Not at the microphone.' }] },
      { q: 'The last sentence.', options: [{ text: 'Voilà, voilà…', why: 'Everybody has done it. It is the noise of a balloon going down.' }, { text: 'Je n’ai plus rien.', why: 'One feels sorry for you.' }, { text: 'Merci. Je reste là pour vos questions.', ok: true, why: 'Short, and you do not run away.' }] },
    ],
  }),

  write('ecrire', 'Expliquez-moi ça', 'Choose something that you know how to do: a coffee, a knot, a curry, a free kick. Explain it in four sentences to somebody who has never seen it.', {
    key: 'expliquer-objet',
    lines: [{ ask: 'À quoi ça sert ?', ph: 'Ça sert à…' }, { ask: 'D’abord', ph: 'D’abord, il faut…' }, { ask: 'Ensuite', ph: 'Ensuite, on…' }, { ask: 'Enfin', ph: 'Il suffit de…' }],
    model: [
      ['Ça sert à rester éveillé pendant une réunion.', 'It’s for staying awake during a meeting.'],
      ['D’abord, il faut faire chauffer de l’eau.', 'First, you have to heat some water.'],
      ['Ensuite, on verse l’eau sur le café, doucement.', 'Then you pour the water on the coffee, slowly.'],
      ['Enfin, il suffit d’attendre. C’est le plus dur.', 'Finally, you just have to wait. That’s the hardest part.'],
    ],
    tip: 'Read yours to somebody. If they can do it, it is good French.',
  }),

  game('monter', 'Monter la lampe', 'Karim has his hands full. Touch the piece that he asks for: after the sixth one, the lamp comes on.', 6, {
    rounds: [
      { need: 'pied', ...m('Donne-moi ce qui la fait tenir debout.', 'Pass me the thing that makes it stand up.'), q: '', ok: 'pied', why: '*Le pied*. *Ce qui* + verb: the thing that…' },
      { need: 'tige', ...m('Visse la longue pièce en laiton dessus.', 'Screw the long brass piece on it.'), q: '', ok: 'tige', why: '*La tige*: also the stem of a flower. *Dessus*: on it.' },
      { need: 'cable', ...m('Passe ce qui se branche au mur.', 'Put through the thing that plugs into the wall.'), q: '', ok: 'cable', why: '*Le câble*. *Ça se branche*: one can plug it in.' },
      { need: 'douille', ...m('Il me faut la pièce où l’on visse l’ampoule.', 'I need the piece you screw the bulb into.'), q: '', ok: 'douille', why: '*La douille*. *La pièce **où** l’on visse*: *où* for a place, even a very small one.' },
      { need: 'ampoule', ...m('Et maintenant, ce qui éclaire. Doucement !', 'And now, the thing that gives light. Gently!'), q: '', ok: 'ampoule', why: '*L’ampoule*. *Éclairer*: to give light.' },
      { need: 'abat', ...m('Enfin, ce qui empêche d’être ébloui.', 'Finally, the thing that keeps you from being dazzled.'), q: '', ok: 'abat', why: '*L’abat-jour*. *Empêcher **de***: to prevent. *Ébloui*: dazzled.' },
    ],
  }),
  end,
);
