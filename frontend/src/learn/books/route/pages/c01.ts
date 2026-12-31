// Point 1. C’est ou il est: 7 h 05, the street of the driving school.
import { art, article, bis, brief, cafe, chapter, danger, ex, f, f2, fork, game, info, l, lane, lanes, m, m2, must, mute, p, park, plate, point, scene, signs } from './make';

export const C01 = chapter('cest-il-est',
  plate('« Il est sept heures. C’est l’heure. »', 'Seven o’clock in the street of the driving school. Two small words are waiting at the first corner, and in English they are the same one.'),
  brief({
    time: '7 h 05.', text: 'The test centre in town is closed. The nearest one is by the sea, 620 kilometres away, tonight at half past nine: the examiner also keeps the lighthouse. Solange, who has taught driving for thirty years, sees twelve lessons there. Nils translates from English. Inès, seventeen, talks as she texts. Farid was a baker, and never needed a licence.',
    skids: [
      { bad: 'Elle est une infirmière.', good: f('Elle est infirmière.', 'She is a nurse.') },
      { bad: 'Il est mon père.', good: f('C’est mon père.', 'He is my father.') },
      { bad: 'C’est huit heures.', good: m('Il est huit heures.', 'It is eight o’clock.') },
      { bad: 'C’est moi qui a raison.', good: m2('C’est moi qui **ai** raison.', 'I am the one who is right.') },
    ],
    stops: [['1-1', 'Who is it?', 'qui'], ['1-2', 'What is it like?', 'beau'], ['1-3', 'Time, weather, dates', 'heure'], ['1-4', '*C’est facile à dire*', 'facile'], ['1-5', '*C’est moi qui conduis*', 'moi'], ['', 'Game: the right lane', 'jeu-voies']],
  }),
  article('qui', '1-1', 'Qui est-ce ?',
    p('Somebody gets into the car. English says “he is” every time. French looks at the next word first.'),
    fork({ trunk: 'What comes after?', ways: [
      { to: 'Il est, elle est', t: 'A job or a nationality **alone**. No article: it works like an adjective.', ex: [m2('Il est boulanger.', 'He is a baker.'), mute('Elle est suédoise.', 'She is Swedish.')] },
      { to: 'C’est, ce sont', t: '**Un, le, mon, ce**… and a noun. Or a name.', ex: [f2('C’est un boulanger.', 'He is a baker.'), mute('C’est ma voisine.', 'She is my neighbour.')] },
    ] }),
    signs(
      danger('Add an adjective, and the article comes back. So does *c’est*.', undefined, f2('C’est un **bon** boulanger.', 'He is a good baker.')),
      info('A small letter for the adjective, a capital for the person: *Il est suédois. C’est un Suédois.*'),
    )),
  ex('monter', {
    kind: 'cross', title: 'Qui monte dans la voiture ?', how: 'Look at the word after the gap. Cross out what does not go with it.',
    items: [
      'Voici Solange. [Elle est|C’est|A job alone, with no article: *elle est*.] monitrice.',
      'Le monsieur à la casquette ? [C’est|Il est|*Un* comes next: *c’est un ancien boulanger*.] un ancien boulanger.',
      'Et Nils ? [Il est|C’est|A nationality alone, like an adjective: *il est*.] suédois.',
      '[C’est|Elle est|*Une* comes next: *c’est*, for a woman too.] une lycéenne très bavarde.',
      'Les voisins ? [Ils sont|Ce sont|*Retraités* alone, with no article: *ils sont*.] retraités.',
      '[Ce sont|Ils sont|*Mes* comes next: *ce sont mes élèves*.] mes élèves, monsieur l’agent.',
      'Allô ? [C’est|Elle est|A name comes next. One points at her: *c’est Inès*.] Inès, la fille du deuxième étage.',
    ],
  }),
  article('beau', '1-2', 'La mer, c’est beau',
    art('mur'),
    signs(
      must('Something in general, an idea, a whole situation: *c’est*. The adjective never changes.', undefined, f('La mer, c’est **beau**.', 'The sea is beautiful.'), mute('Attendre, c’est **long**.', 'Waiting takes a long time.')),
      must('This one, the one you can point at: *il est*, *elle est*. The adjective agrees.', undefined, m('Cette plage, elle est **belle**.', 'This beach is beautiful.')),
      danger('A person is never *c’est* + adjective: *Solange ? Elle est patiente.*', '*C’est patient* would be about the whole situation, and it means nothing here.'),
    )),
  ex('general', {
    kind: 'sort', title: 'La neige ou cette neige-là ?', how: 'Look at the last word: has the adjective agreed or not? Then choose the tray.', trays: ['C’est', 'Il est, elle est…'], fr: true,
    cards: [
      { front: 'La neige, … beau.', back: 'La neige, **c’est** beau.', tray: 0, why: '*Beau* has not agreed with *la neige*: this is snow in general.' },
      { front: 'Ta veste, … très belle.', back: 'Ta veste, **elle est** très belle.', tray: 1, why: '*Belle* agrees with *ta veste*: this one, and no other.' },
      { front: 'Les frites, … bon.', back: 'Les frites, **c’est** bon.', tray: 0, why: 'Chips in general. After *c’est*, *bon* stays as it is, even for *les frites*.' },
      { front: 'Ces frites, … froides.', back: 'Ces frites, **elles sont** froides.', tray: 1, why: '*Ces frites*, on this plate: *elles sont froides*.' },
      { front: 'Marcher, … bon pour le dos.', back: 'Marcher, **c’est** bon pour le dos.', tray: 0, why: 'A verb is an idea: always *c’est*.' },
      { front: 'Ma voisine, … patiente.', back: 'Ma voisine, **elle est** patiente.', tray: 1, why: 'A person: *elle est*, and *patiente* agrees.' },
      { front: 'Cette route, … trop longue.', back: 'Cette route, **elle est** trop longue.', tray: 1, why: 'This road, the one we are on: *elle est longue*.' },
      { front: 'Conduire de nuit, … fatigant.', back: 'Conduire de nuit, **c’est** fatigant.', tray: 0, why: 'A whole situation: *c’est*, and *fatigant* in the masculine.' },
    ],
  }),
  scene('depart-scene', {
    art: 'trottoir', fr: 'Clémentine', en: 'On the pavement, rue des Quatre-Vents.',
    lines: [
      l('solange', 'Voilà la voiture. C’est Clémentine.', 'Here is the car. This is Clémentine.'),
      l('nils', 'Elle est… petite.', 'She is… small.', 'worry'),
      l('ines', 'C’est trop mignon ! Elle a quel âge ?', 'So cute! How old is she?', 'smile'),
      l('solange', 'Elle est plus vieille que toi, et plus patiente.', 'She is older than you, and more patient.', 'stern'),
      l('nils', 'Et c’est qui, le conducteur ?', 'And who is the driver?'),
      l('solange', 'C’est vous qui conduisez, Nils.', 'You are the one driving, Nils.', 'smile'),
      l('farid', 'Alors, c’est moi qui prie.', 'Then I am the one who prays.', 'worry'),
    ],
  }),
  ex('message', {
    kind: 'fill', title: 'Le message d’Inès', how: 'Inès writes to her mother, and the small words are gone. Choose a gap, then the word that goes in it.',
    items: [{
      text: ['Coucou maman ! On est partis. La voiture, [c’est] Clémentine. [Elle est] toute petite et elle fait un bruit bizarre.', 'Au volant, il y a Nils. [Il est] suédois et [c’est] un garçon très sérieux. Derrière, il y a Farid et moi. Lui, [c’est] un ancien boulanger.', 'Dormir ici, [c’est] impossible. Bisous !'],
      en: ['A name comes next: *c’est Clémentine*. “The car is Clémentine.”', '*Petite* agrees with *la voiture*: “She is tiny.”', 'A nationality alone: “He is Swedish.”', '*Un garçon* comes next: “He is a very serious boy.”', '*Un ancien boulanger* comes next: “He used to be a baker.”', '*Dormir* is an idea: “Sleeping here is impossible.”'],
    }],
  }),
  article('heure', '1-3', 'Il est tard, il fait froid',
    p('With the clock and the sky, *il* is nobody. It only holds the door open for the verb.'),
    park({ bays: [
      { head: 'Il est', en: 'the clock', items: [['midi', 'noon'], ['tard, tôt', 'late, early'], ['temps de partir', 'time to go']] },
      { head: 'Il fait', en: 'the sky', items: [['froid, beau', 'cold, fine'], ['nuit, jour', 'dark, light'], ['trente degrés', '30 degrees']] },
      { head: 'Il y a', en: 'what is there', items: [['du vent', 'wind'], ['du brouillard', 'fog'], ['du monde', 'a crowd']] },
      { head: 'C’est', en: 'the calendar', items: [['lundi', 'Monday'], ['le 3 mai', 'the 3rd of May'], ['l’été', 'summer']] },
    ] }),
    signs(
      danger('The hour is *il est*. But with an article, *c’est* is back: **c’est l’heure !**', undefined, f2('Il est temps de partir. C’est l’heure !', 'It is time to leave. It is time!')),
      bis('For the day, people say **on est**. In a letter: *nous sommes le 3 mai*.', undefined, f('On est quel jour ?', 'What day is it?')),
    )),
  ex('ciel', {
    kind: 'type', title: 'L’heure et le ciel', how: 'Write the two or three small words that are missing. The hint says what the sentence is about.',
    items: [
      { q: 'Vite, ___ neuf heures !', verb: 'the clock', answers: ['il est'], why: 'The hour: always *il est*.' },
      { q: 'Prends ton manteau, ___ froid.', verb: 'the weather', answers: ['il fait'], why: '*Faire* for the weather: *il fait froid, il fait beau*.' },
      { q: 'Tiens ton chapeau, ___ du vent.', verb: 'what is there', answers: ['il y a', 'y a', 'il fait'], why: '*Du vent* is a noun with its article: *il y a*. *Il fait du vent* is right too.' },
      { q: 'Allez, au lit ! ___ tard.', verb: 'the clock', answers: ['il est', 'il se fait'], why: '*Tard* and *tôt* go with the clock: *il est tard*.' },
      { q: 'En hiver, à cinq heures, ___ nuit.', verb: 'the sky', answers: ['il fait'], why: '*Il fait nuit*, *il fait jour*: the light of the sky, so *faire*.' },
      { q: 'À table ! ___ l’heure de manger.', verb: 'with an article', answers: ['c’est', 'il est'], why: '*L’heure* has its article: *c’est l’heure*. But *il est midi*.' },
    ],
  }),
  article('facile', '1-4', 'C’est facile à dire',
    p('With an adjective and a verb, two small words can come between them, and they do not lead to the same place.'),
    signs(
      must('What is easy comes **after**: **de**.', undefined, f2('C’est dangereux **de** téléphoner au volant.', 'It is dangerous to phone at the wheel.')),
      must('What is easy came **before**: **à**.', undefined, m('Le créneau, c’est difficile **à** faire.', 'Parallel parking is hard to do.')),
      info('On a notice, in a letter, *il est* takes the place of *c’est*. It means the same.', 'Always with *de* or *que*: something must follow.', mute('Il est interdit de stationner.', 'No parking.')),
      bis('What you hear: *C’est interdit de stationner ici, madame.*'),
    ),
    lanes(
      lane('C’est | facile | **à** | dire.', m2('C’est facile à dire !', 'Easier said than done! (It is easy to say.)')),
    )),
  ex('panneaux', {
    kind: 'order', title: 'Les mots en panne', how: 'Touch the pieces in the right order. The one with a capital goes first.',
    items: [
      { words: ['Il est interdit', 'de', 'doubler', 'ici.'], en: 'No overtaking here.', why: 'A notice: *il est interdit*, then *de* and the verb that comes after.' },
      { words: ['Cette rue', 'est', 'difficile', 'à', 'trouver.'], en: 'This street is hard to find.', why: '*Cette rue* came before: *difficile à trouver*.' },
      { words: ['C’est', 'agréable', 'de', 'rouler', 'tôt.'], en: 'It is nice to drive early.', why: 'What is nice comes after: *de rouler*.' },
      { words: ['Ce café', 'n’est pas', 'facile', 'à', 'boire.'], en: 'This coffee is not easy to drink.', why: '*Ce café* came first: *facile à boire*.' },
    ],
  }),
  article('moi', '1-5', 'C’est moi qui conduis',
    p('To put a light on one word, French does not raise its voice. It drives the word to the front, between *c’est* and *qui* or *que*.'),
    lanes(
      lane('**C’est** | Nils | **qui** | conduit.', f2('C’est Nils qui conduit.', 'Nils is the one driving.')),
      lane('**C’est** | moi | **qui** | **ai** | la carte.', m2('C’est moi qui ai la carte.', 'I am the one with the map.')),
      lane('**C’est** | ici | **que** | je descends.', f('C’est ici que je descends.', 'This is where I get off.')),
    ),
    signs(
      must('**Qui** when the word does the action. **Que** for all the rest: an object, a place, a time, a reason.'),
      danger('After *qui*, the verb looks at the person: *moi qui **suis**, toi qui **as**, nous qui **avons***.', '~C’est moi qui est~ is heard, and marked wrong.'),
      bis('*Ce sont mes clés* on paper. At the counter, everybody says *c’est mes clés*.'),
    )),
  ex('lumiere', {
    kind: 'type', title: 'Qui fait quoi ?', how: 'Write the verb in the present. Look at the person before *qui*.',
    items: [
      { q: 'C’est moi qui ___ les clés.', verb: 'avoir', answers: ['ai'], why: '*Moi* is *je*: *j’ai*, so *moi qui ai*.' },
      { q: 'C’est toi qui ___ trop de bruit.', verb: 'faire', answers: ['fais'], why: '*Toi* is *tu*: *tu fais*.' },
      { q: 'C’est nous qui ___ en retard.', verb: 'être', answers: ['sommes'], why: '*Nous sommes*, so *nous qui sommes*. And *c’est nous*, never ~ce sont nous~.' },
      { q: 'C’est vous qui ___ la musique ?', verb: 'choisir', answers: ['choisissez'], why: '*Vous choisissez*: the verb follows *vous*.' },
      { q: 'C’est Inès et Farid qui ___ faim.', verb: 'avoir', answers: ['ont'], why: 'Two people: *ils ont*.' },
      { q: 'C’est la voiture qui ___ ce bruit ?', verb: 'faire', answers: ['fait'], why: '*La voiture* is *elle*: *elle fait*.' },
    ],
  }),
  cafe({
    en: 'First stop, first coffee, at Mado’s. On the left, what one says. On the right, what one writes.',
    rows: [
      { say: f('C’est pas grave !', 'No harm done!'), full: 'Ce n’est pas grave.', reg: 'careful, written', d: '*Ne* falls all day long. *Pas* does the work alone.' },
      { say: f('C’est qui, lui ?', 'Who is that?'), full: 'Qui est-ce ?', reg: 'careful, written' },
      { say: m('T’es où ?', 'Where are you?'), full: 'Où es-tu ?', reg: 'careful', d: '*Tu es* becomes *t’es* with friends. Never in writing, except in a text message.' },
      { say: f('Il est trop bien, ce film !', 'This film is so good!'), full: 'Ce film est très bien.', reg: 'everywhere', d: '*Trop* for *très*: among friends only. For everybody else, *trop* is too much.' },
    ],
    note: 'Lost between the two? Say **c’est** with an article. *C’est un ami, c’est une infirmière, c’est un beau village*: it is never far from right.',
  }),
  ex('carte', {
    kind: 'spot', title: 'Nils écrit à son professeur', how: 'Six mistakes are hiding in his card. Touch them.', mistakes: 6, miss: 'This is right. Look for *il est* and *c’est*, and at what comes after them.',
    text: [
      'Chère Claire, [c’est=>il est|The hour always takes *il est*.] midi et tout va bien. Notre monitrice s’appelle Solange. (Elle est|Right: a job alone, with no article.) monitrice depuis trente ans, et [elle est=>c’est|*Une* comes next: *c’est une femme*.] une femme très calme.',
      'Farid [est un=>est|A job, so no article: *Farid est boulanger*.] boulanger. [Il est=>C’est|*Mon* comes next: *c’est mon voisin*.] mon voisin dans la voiture. Le voyage, [c’est longue=>c’est long|After *c’est*, the adjective does not change.], mais je suis content.',
      'Et c’est moi qui [conduit=>conduis|*Moi* is *je*: *je conduis*.]. Amitiés, Nils',
    ],
  }),
  game('voies', 'La bonne voie', 'The board gives the sentence. Take the lane that finishes it.', 10, {
    lanes: ['C’est', 'Il est', 'Elle est'],
    rounds: [
      { q: '___ quoi, ce bruit ?', ok: 0, ...f('C’est quoi, ce bruit ?', 'What is that noise?'), why: 'A question about a thing: *c’est quoi*.' },
      { q: 'Ma sœur ? ___ dentiste.', ok: 2, ...f('Ma sœur ? Elle est dentiste.', 'My sister? She is a dentist.'), why: 'A job alone: no article, so *elle est*.' },
      { q: '___ un dentiste formidable.', ok: 0, ...m('C’est un dentiste formidable.', 'He is a wonderful dentist.'), why: '*Un* comes next: *c’est*.' },
      { q: '___ minuit, tout le monde dort.', ok: 1, ...f2('Il est minuit, tout le monde dort.', 'It is midnight, everybody is asleep.'), why: 'The clock: *il est*.' },
      { q: 'Rouler trop vite, ___ dangereux.', ok: 0, ...f2('Rouler trop vite, c’est dangereux.', 'Driving too fast is dangerous.'), why: 'A verb is an idea: *c’est*.' },
      { q: 'Votre valise ? ___ trop lourde.', ok: 2, ...m2('Votre valise ? Elle est trop lourde.', 'Your suitcase? It is too heavy.'), why: '*Lourde* agrees with *la valise*: *elle est*.' },
      { q: 'Pardon, ___ ma place.', ok: 0, ...m('Pardon, c’est ma place.', 'Sorry, that is my seat.'), why: '*Ma* comes next: *c’est*.' },
      { q: '___ temps de faire une pause.', ok: 1, ...f2('Il est temps de faire une pause.', 'It is time for a break.'), why: '*Il est temps de*, with no article. But *c’est l’heure*.' },
      { q: 'Mon grand-père ? ___ portugais.', ok: 1, ...f('Mon grand-père ? Il est portugais.', 'My grandfather? He is Portuguese.'), why: 'A nationality alone, with a small letter: *il est*.' },
      { q: '___ là que vous tournez.', ok: 0, ...f2('C’est là que vous tournez.', 'This is where you turn.'), why: '*C’est… que* puts the light on the place.' },
    ],
  }),
  point,
);
