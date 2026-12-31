// 8. Aller, venir, partir: night blue.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, said, scale, scene, sh, side, text, tip, w } from './make';

export default chapter('aller',
  plate('Le bateau s’éloigne. Basile arrive en courant : « Je vais au bateau ! »', 'The boat moves away. Basile comes running: “I’m going to the boat!”'),
  scene('scene', {
    fr: 'Trop tard', en: 'Awa sells the tickets, at the end of the quay.', art: 'port',
    lines: [
      l('basile', 'Je vais au bateau !', 'I’m going to the boat!', 'oh'),
      l('awa', 'Il est parti, Basile.', 'It has left, Basile.', 'calm'),
      l('basile', 'Parti ? Mais il est là !', 'Left? But it’s right there!', 'oh'),
      l('awa', 'Il s’éloigne. Regarde.', 'It’s moving away. Look.', 'calm'),
      l('basile', 'Alors, je viens demain ?', 'So I come tomorrow?', 'worry'),
      l('awa', 'Reviens demain. Et cette fois, cours !', 'Come back tomorrow. And this time, run!', 'smile'),
    ],
  }),
  scale('pas', { grey: 'Il va dans la rue.', fr: 'À chacun son pas', en: 'From feet of lead to a rocket.' }, [
    sh('traîner', 'to dawdle, to hang about', 1, 'f', 'Too slowly for somebody who is waiting.', 'Ne **traîne** pas, on est en retard !', 'Don’t dawdle, we’re late!', 'f'),
    sh('flâner', 'to stroll', 2, 'c', 'For pleasure, with no aim: windows, bridges, people.', 'J’aime **flâner** au bord du fleuve.', 'I like to stroll along the river.', 'm2'),
    sh('se promener', 'to go for a walk', 3, 'c', 'Also on horseback, by boat, or with the dog.', 'On **se promène** après le dîner ?', 'Shall we go for a walk after dinner?', 'f2'),
    sh('se dépêcher', 'to hurry', 5, 'c', 'Whatever one does: walking, eating, getting dressed.', '**Dépêche-toi**, le bateau part !', 'Hurry up, the boat’s leaving!', 'm'),
    sh('courir', 'to run', 6, 'c', 'On your legs: after a train, a ball, or a thief.', 'Elle **court** pour attraper son train.', 'She’s running to catch her train.', 'f'),
    sh('foncer', 'to charge, to tear along', 7, 'f', 'Straight ahead, and too fast. On foot or in a car.', 'Il **fonce** vers la sortie.', 'He’s charging towards the exit.', 'm2'),
  ]),
  ex('pas', {
    kind: 'pick', title: 'À quelle vitesse ?', how: 'Look at how much time they have, and choose the verb.', cards: [
      { front: 'C’est dimanche. Elle ___ dans les vieilles rues, sans but.', hint: 'Sunday, no aim at all.', options: ['flâne', 'fonce', 'se dépêche'], ok: 0, why: 'For pleasure, with no aim: *flâner*.' },
      { front: 'Le film commence dans deux minutes. ___ !', hint: 'Two minutes to go.', options: ['Promène-toi', 'Dépêche-toi', 'Flâne'], ok: 1, why: 'There is no time to lose: *dépêche-toi*.' },
      { front: 'Tu as mis une heure pour rentrer de l’école ! Tu as encore ___.', hint: 'A mother who has been waiting.', options: ['couru', 'foncé', 'traîné'], ok: 2, why: 'Too slowly for the person who waits: *traîner*.' },
      { front: 'Le camion ___ droit sur nous !', hint: 'Straight at us!', options: ['fonce', 'flâne', 'traîne'], ok: 0, why: 'Straight ahead, and too fast: *foncer*.' },
      { front: 'Tous les soirs, il ___ avec son chien, une demi-heure.', hint: 'With the dog, every evening.', options: ['s’enfuit', 'se promène', 'fonce'], ok: 1, why: 'A quiet half hour with the dog: *se promener*.' },
    ],
  }),
  duel('duel', {
    fr: 'Apporter ou amener ?', en: 'You are invited to dinner. What, or whom, do you bring?',
    sides: [
      side('d-apporter', 'apporter', 'to bring (a thing)', 3, 'You **carry** it: it has no legs.', 'J’**apporte** le dessert.', 'I’ll bring the dessert.', 'f'),
      side('d-amener', 'amener', 'to bring (a person)', 6, 'He, she or it **walks beside you**: a person, an animal.', 'Je peux **amener** mon cousin ?', 'Can I bring my cousin?', 'm'),
    ],
    note: 'To take away, it is the same: *emporter* a thing, *emmener* a person. In conversation, many people say *amener* for things too.',
  }),
  ex('duel', {
    kind: 'cross', title: 'Porter ou mener ?', how: 'Can it walk by itself? Cross out the wrong verb.', items: [
      'Pour la fête, j’[apporte|amène|One carries a tart: *apporter*.] une tarte aux pommes.',
      'Tu peux [amener|apporter|A sister walks by herself: *amener*.] ta sœur, il y a de la place.',
      'Deux pizzas à [emporter|emmener|One carries the pizzas away: *à emporter*.], s’il vous plaît !',
      'Elle [emmène|emporte|The children walk beside her: *emmener*.] les enfants à l’école à pied.',
      'Il va pleuvoir, [emporte|emmène|An umbrella has no legs: *emporter*.] ton parapluie !',
    ],
  }),
  text('retour', pic('b-retour'), { k: 'head', text: 'Trois façons de faire demi-tour' },
    { k: 'p', text: 'English goes “back” everywhere. French asks: back to where?' }, said(
      s('Je reviens dans cinq minutes.', 'I’ll be back (here) in five minutes.', 'f2', w('revenir', 'to come back', 3)),
      s('Je retourne à Lisbonne cet été.', 'I’m going back (there) to Lisbon this summer.', 'm2', w('retourner', 'to go back', 4)),
      s('Il est tard, je rentre.', 'It’s late, I’m going (home).', 'f', w('rentrer', 'to go home', 5)),
    ), { k: 'p', text: '*Revenir*: back **here**, where we are speaking. *Retourner*: back **there**, once more. *Rentrer*: back **home**, or to the office.' }),
  ex('retour', {
    kind: 'choose', title: 'Ici, là-bas ou à la maison ?', how: 'Choose the verb that says “back” in the right way.', items: [
      { q: 'Tu as oublié tes clés ! ___ !', fr: true, options: [
        { text: 'Retourne ici', why: '*Retourner* goes there, not here.' },
        { text: 'Reviens', why: 'Back here, where I am speaking: *revenir*.', ok: true },
        { text: 'Rentre là-bas', why: '*Rentrer* goes home, not “there”.' }] },
      { q: 'J’ai adoré Lisbonne. J’y ___ l’année prochaine.', fr: true, options: [
        { text: 'retourne', why: 'Back there, once more: *retourner*.', ok: true },
        { text: 'rentre', why: 'It would mean that you live there.' },
        { text: 'reviens', why: 'You would have to be in Lisbon while you say it.' }] },
      { q: 'Il est minuit, la fête est finie. On ___ ?', fr: true, options: [
        { text: 'retourne', why: '*Retourner* needs a place after it: *retourner à la fête*.' },
        { text: 'revient', why: 'Back here? You are already here.' },
        { text: 'rentre', why: 'Back home, and nothing more to say: *rentrer*.', ok: true }] },
    ],
  }),
  scale('chute', { grey: 'Il est tombé.', fr: 'Tomber, avec ou sans grâce', en: 'There are many ways to reach the ground.' }, [
    sh('trébucher', 'to trip', 2, 'c', 'The foot meets something: a carpet, a step, a cat.', 'J’ai **trébuché** sur le tapis.', 'I tripped on the carpet.', 'f2'),
    sh('glisser', 'to slip', 3, 'c', 'On ice, on soap, on a banana skin.', 'Attention, ça **glisse** !', 'Careful, it’s slippery!', 'f'),
    sh('dégringoler', 'to tumble down', 5, 'f', 'Down the stairs, one step after the other. Prices do it too.', 'Il a **dégringolé** dans l’escalier.', 'He tumbled down the stairs.', 'm2'),
    sh('s’effondrer', 'to collapse', 7, 'c', 'Everything goes at once: a bridge, a price, a person.', 'Le vieux pont s’est **effondré**.', 'The old bridge collapsed.', 'm'),
  ], pic('b-chute')),
  pairs('trajet', 'Aller, mais comment ?', 'By road, by water, by air: the exact verb says how, or where to.', [
    pr('On va de l’autre côté ?', 'On **traverse** ?', 'Shall we cross?', 'traverser', 'to cross', 'f2', 2),
    pr('Elle va vers la scène.', 'Elle **se dirige** vers la scène.', 'She’s heading for the stage.', 'se diriger vers', 'to head for', 'm', 3),
    pr('Le bateau va la nuit.', 'Le bateau **navigue** la nuit.', 'The boat sails at night.', 'naviguer', 'to sail', 'f', 5),
    pr('L’avion va au-dessus des Alpes.', 'L’avion **survole** les Alpes.', 'The plane is flying over the Alps.', 'survoler', 'to fly over', 'm2', 6),
    pr('On va plus loin ?', 'On **avance** ?', 'Shall we move on?', 'avancer', 'to move forward', 'f', 7),
  ]),
  scale('partir', { grey: 'Je pars.', fr: 'S’en aller', en: 'From a kiss on the cheek to a jump from the roof.' }, [
    sh('s’en aller', 'to go away', 2, 'c', 'The *partir* of conversation: *je m’en vais, va-t’en !*', 'Je **m’en vais**, à demain !', 'I’m off, see you tomorrow!', 'f2'),
    sh('quitter', 'to leave', 3, 'c', 'A place or a person: it must be named after the verb.', 'Elle **quitte** Paris pour toujours.', 'She’s leaving Paris for ever.', 'm'),
    sh('filer', 'to dash off', 5, 'f', 'Quickly, because one is late.', 'Je **file**, j’ai un train !', 'I must dash, I’ve got a train!', 'f'),
    sh('s’échapper', 'to escape', 6, 'c', 'Out of a cage, a prison, or a boring dinner.', 'Le perroquet s’est **échappé** !', 'The parrot has escaped!', 'm2'),
    sh('s’enfuir', 'to flee, to run away', 7, 'c', 'From a danger, or from the police.', 'Les voleurs se sont **enfuis** par le toit.', 'The thieves fled over the roof.', 'f'),
  ], tip('To leave a thing somewhere is *laisser*: *J’ai laissé mon sac dans le taxi.*'), pic('b-perroquet')),
  ex('partir', {
    kind: 'pick', title: 'Partir, quitter ou laisser ?', how: 'English says “leave” every time. What does French say?', cards: [
      { front: 'Je ___ la maison à sept heures.', hint: 'I leave the house…', options: ['pars', 'quitte', 'laisse'], ok: 1, why: 'The place is named after the verb: *quitter la maison*.' },
      { front: 'Le train ___ à midi.', hint: 'The train leaves…', options: ['part', 'quitte', 'laisse'], ok: 0, why: 'Nothing is named after it: *partir*.' },
      { front: 'Zut ! J’ai ___ mon téléphone au restaurant.', hint: 'I’ve left my phone…', options: ['quitté', 'parti', 'laissé'], ok: 2, why: 'A thing that stays behind: *laisser*.' },
      { front: 'Il a ___ son travail pour faire le tour du monde.', hint: 'He left his job…', options: ['quitté', 'parti', 'enfui'], ok: 0, why: 'One *quits* a job, a place or a person: *quitter*.' },
      { front: 'Vous ___ déjà ? Il n’est que neuf heures !', hint: 'Are you leaving already?', options: ['laissez', 'quittez', 'partez'], ok: 2, why: 'No place is named: *vous partez*.' },
    ],
  }),
  ex('port', {
    kind: 'fill', title: 'Sept heures du soir, au port', how: 'Put the verbs back in the story.', items: [
      { text: ['Basile [traverse] la rue sans regarder et [se dirige] vers le port. Dans le ciel, un avion [survole] la ville. Trop tard : son bateau [navigue] déjà vers le large.'],
        en: ['To the other side: *traverser*.', 'Towards a place: *se diriger vers*.', 'Above the town, by air: *survoler*.', 'On the sea: *naviguer*.'], extra: ['trébuche'] },
    ],
  }),
  scale('arriver', { grey: 'Il est venu.', fr: 'Arriver', en: 'From a small step closer to a leap out of the fog.' }, [
    sh('s’approcher', 'to come closer', 2, 'c', 'Of somebody or something: *s’approcher de la fenêtre*.', '**Approchez-vous**, n’ayez pas peur !', 'Come closer, don’t be afraid!', 'f'),
    sh('rejoindre', 'to join, to meet up with', 3, 'c', 'People who are already there.', 'Je te **rejoins** au café.', 'I’ll meet you at the café.', 'm'),
    sh('parvenir à', 'to reach, to manage', 5, 's', 'After an effort: a summit, or the end of a book.', 'Ils sont **parvenus** au sommet.', 'They reached the summit.', 'm2'),
    sh('débarquer', 'to land, to turn up', 6, 'f', 'Off a boat; and at a friend’s, without a word of warning.', 'Il a **débarqué** chez moi à minuit !', 'He turned up at my place at midnight!', 'f2'),
    sh('surgir', 'to appear suddenly', 7, 's', 'Out of the night, the fog or the past.', 'Un chat a **surgi** de la nuit.', 'A cat leapt out of the night.', 'f'),
  ], pic('b-surgir')),
  ex('arriver', {
    kind: 'match', wide: true, title: 'Comment sont-ils arrivés ?', how: 'Tie each arrival to its verb.', start: 'Touch an arrival on the left first.', pairs: [
      { left: 'au sommet, après dix heures d’effort', right: 'Ils y sont parvenus.', why: 'After an effort: *parvenir à*.' },
      { left: 'chez un ami, à minuit, sans prévenir', right: 'Il a débarqué.', why: 'Without a word of warning: *débarquer*.' },
      { left: 'un loup, tout à coup, devant la voiture', right: 'Il a surgi.', why: 'Suddenly, out of the night: *surgir*.' },
      { left: 'au café, où ses copains l’attendaient', right: 'Elle les a rejoints.', why: 'They were already there: *rejoindre*.' },
    ],
  }),
  game('trajet', 'Le dernier bateau', 'It is tomorrow, and the boat leaves at eight. Choose each verb, and Basile goes on.', 6, {
    rounds: [
      { ask: 'Cars everywhere, and the port is on the other side of the street.', options: [['traverse', 'crosses'], ['rentre', 'goes home'], ['s’effondre', 'collapses']], ...s('Basile traverse la rue.', 'Basile crosses the street.', 'f'), why: 'To the other side: *traverser*.' },
      { ask: 'The shop windows are pretty, but it is ten to eight.', options: [['se dépêche', 'hurries'], ['flâne', 'strolls'], ['traîne', 'dawdles']], ...s('Il se dépêche.', 'He hurries.', 'm2'), why: 'Ten minutes left: no time to stroll.' },
      { ask: 'The stairs down to the quay. On the last step, a banana skin!', options: [['glisse', 'slips'], ['navigue', 'sails'], ['s’en va', 'goes away']], ...s('Il glisse sur une peau de banane !', 'He slips on a banana skin!', 'f2'), why: 'Ice, soap and banana skins: *glisser*.' },
      { ask: 'Awa is at the ticket window. He goes up to her.', options: [['s’approche', 'comes closer'], ['s’enfuit', 'runs away'], ['survole', 'flies over']], ...s('Il s’approche du guichet.', 'He goes up to the ticket window.', 'f'), why: 'One small step, then another: *s’approcher de*.' },
      { ask: 'The siren! Two hundred metres to go, straight ahead.', options: [['fonce', 'charges'], ['se promène', 'goes for a walk'], ['flâne', 'strolls']], ...s('Il fonce vers le bateau !', 'He charges towards the boat!', 'm2'), why: 'Straight ahead, as fast as possible: *foncer*.' },
      { ask: 'He is on board! Behind him, the harbour grows smaller and smaller.', options: [['s’éloigne', 'moves away'], ['débarque', 'lands'], ['trébuche', 'trips']], ...s('Le bateau s’éloigne du port.', 'The boat moves away from the harbour.', 'f2'), why: 'Farther and farther: *s’éloigner*.' },
    ],
  }),
  repaint('message', {
    fr: 'Le message de Basile', en: 'He writes to Madame Garance from the quay. Repaint the grey verbs.', who: 'basile',
    text: [
      rp('À sept heures, je [pars de|quitte|: the place is named after it.] la maison et je [vais vite|fonce|: straight ahead, and too fast.] vers le port.', 'At seven o’clock, I leave the house and charge towards the port.', 'm'),
      rp('Sur le quai, je [tombe un peu|trébuche|: the foot has met something.] sur une corde. Le bateau [va loin|s’éloigne|: farther and farther.].', 'On the quay, I trip over a rope. The boat is moving away.', 'm'),
      rp('Raté ! Je [viens|rentre|: back home, or to the shop.] à la boutique, et je [viens encore|reviens|: back here.] demain.', 'Missed it! I’m going back to the shop, and I’ll come back tomorrow.', 'm'),
    ],
  }),
  end,
);
