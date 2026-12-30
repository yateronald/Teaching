// Chapter 4: how to write the story of Task 2.
import type { Sheet } from '../../inside/types';
import { EVENING } from './words';

const chapter = 'task-2';

export const TASK2: Sheet[] = [
  { id: 'task-2', chapter, opens: true, full: true, plate: { line: 'Racontez, et dites ce que vous avez ressenti.', en: 'Tell it, and say how it felt.' }, blocks: [] },
  {
    id: 't2m-plan', chapter, blocks: [
      { k: 'head', kicker: 'Tâche 2', text: 'A plan in four paragraphs' },
      { k: 'p', text: 'In Task 2 you write 120 to 150 words for readers: a blog post, a story for a website, an article for the newspaper of your company or your neighbourhood. You are almost always asked to tell an experience, and to say what you thought of it. Two keys: a story in good order, and past tenses that are used well.' },
      { k: 'grid', cols: ['Paragraph', 'What goes in it', 'Words'], widths: '6.4em 1fr 3.6em', rows: [
        ['**Title and hook**', ['Mon premier hiver canadien : quelle aventure !', 'A short title, and one sentence that makes people want to read on. *My first Canadian winter: what an adventure!*'], '10 to 15'],
        ['**1. The context**', ['Le mois dernier, je suis allé(e)…', 'When, where, with whom, why. *Last month, I went…*'], '25 to 35'],
        ['**2. The story**', ['D’abord… Ensuite… Soudain…', 'The events in order, with details. *First… Then… Suddenly…*'], '50 to 60'],
        ['**3. The outcome**', ['Finalement, cette expérience m’a appris que…', 'Your impressions, what you learned, some advice for the readers. *In the end, this experience taught me that…*'], '30 to 40'],
      ] },
    ],
  },
  {
    id: 't2m-tenses', chapter, blocks: [
      { k: 'head', text: 'What happened, what it was like' },
      { k: 'versus', heads: ['Passé composé', 'Imparfait'], inks: ['t1', 't3'], rows: [
        { a: ['Les actions, les événements', 'Actions and events: the story moves on.'], b: ['Le décor, les sentiments, les habitudes', 'Scenery, descriptions, feelings, habits.'] },
        { a: ['Que s’est-il passé ?', 'What happened?'], b: ['Comment c’était ?', 'What was it like?'] },
        { a: ['Nous **sommes partis** à 8 h.', 'We left at 8.'], b: ['Il **faisait** beau. J’**étais** nerveux.', 'The weather was fine. I was nervous.'] },
        { a: ['Soudain, il **a commencé** à pleuvoir.', 'Suddenly, it started to rain.'], b: ['Les rues **étaient** pleines de monde.', 'The streets were full of people.'] },
        { a: ['soudain · tout à coup · un jour · ce jour-là · d’abord · ensuite', 'suddenly · all at once · one day · that day · first · then'], b: ['d’habitude · chaque jour · souvent · pendant que · à cette époque', 'usually · every day · often · while · in those days'] },
      ] },
      { k: 'p', text: 'And for what had happened **before** another past action, the *plus-que-parfait*:' },
      { k: 'lines', rows: [['Quand je suis arrivé(e), le spectacle **avait** déjà **commencé**.', 'When I arrived, the show had already started.']] },
    ],
  },
  {
    id: 't2m-scene', chapter, blocks: [
      { k: 'head', kicker: 'Try it', text: 'Take the scenery away' },
      { k: 'p', text: 'The same evening, told with both tenses. Look at what each one brings.' },
      { k: 'view', id: 'scene', data: EVENING },
      { k: 'note', text: 'Events without scenery: a police report. Scenery without events: a postcard. A story needs both.' },
    ],
  },
  {
    id: 't2m-taxi', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't2m-taxi', kind: 'cross', story: true, title: 'A taxi for the airport', how: 'Cross out the wrong tense.',
        items: [
          'Ce matin-là, il [pleuvait|a plu|The weather, in the background: imparfait.] et je [dormais|ai dormi|He was asleep when something happened: imparfait.] encore quand le téléphone [a sonné|sonnait|One event that breaks in: passé composé.]. ',
          'C’[était|a été|Who it was: a description, imparfait.] le chauffeur du taxi : il m’[attendait|a attendu|He was already waiting: imparfait.] devant la porte. ',
          '[J’ai attrapé|J’attrapais|What happened next? Passé composé.] ma valise, [j’ai descendu|je descendais|And then? The story runs: passé composé.] l’escalier en courant et [je suis monté|je montais|The next action: passé composé.] dans la voiture. ',
          '[J’étais|J’ai été|How he was dressed: a description, imparfait.] encore en pantoufles !',
        ],
      } },
    ],
  },
  {
    id: 't2m-links', chapter, blocks: [
      { k: 'head', text: 'The words that carry a story' },
      { k: 'points', mark: 'dash', items: [
        { t: 'To begin', fr: [['Tout a commencé… · Il y a deux ans, …', 'It all began… · Two years ago, …'], ['Le mois dernier, … · Ce jour-là, …', 'Last month, … · That day, …']] },
        { t: 'To go from one event to the next', fr: [['D’abord · Ensuite · Puis · Après', 'First · Then · Next · Afterwards'], ['Une heure plus tard · Le lendemain', 'An hour later · The next day']] },
        { t: 'When something unexpected happens', fr: [['Soudain · Tout à coup', 'Suddenly · All of a sudden'], ['À ce moment-là · C’est alors que…', 'At that moment · That is when…']] },
        { t: 'Two actions at the same time', fr: [['Pendant que · Au même moment · Tandis que', 'While · At the same moment · Whereas, while']] },
        { t: 'To finish', fr: [['Enfin · Finalement', 'At last · In the end'], ['Au bout du compte · À la fin de la journée', 'When all is said and done · At the end of the day']] },
      ] },
    ],
  },
  {
    id: 't2m-links-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't2m-links', kind: 'pick', title: 'The missing link', how: 'Choose the word that carries the story on.',
        cards: [
          { front: 'Nous dînions tranquillement. ___, la lumière s’est éteinte.', hint: 'We were having a quiet dinner. Suddenly, the light went out.', options: ['Soudain', 'D’abord', 'Enfin'], ok: 0, why: '*Soudain*: something unexpected breaks in.' },
          { front: '___, j’ai préparé mon sac. Ensuite, j’ai fermé la porte.', hint: 'First, I packed my bag. Then, I closed the door.', options: ['Le lendemain', 'D’abord', 'Tout à coup'], ok: 1, why: '*D’abord… Ensuite…*: the first action, then the second.' },
          { front: 'Je lisais la carte ___ ma sœur conduisait.', hint: 'I was reading the map while my sister was driving.', options: ['puis', 'soudain', 'pendant que'], ok: 2, why: '*Pendant que*: two actions at the same time, both in the imparfait.' },
          { front: 'Nous sommes arrivés tard. ___, nous avons visité la ville.', hint: 'We arrived late. The next day, we visited the city.', options: ['Le lendemain', 'Demain', 'Il y a deux ans'], ok: 0, why: '*Le lendemain*: the day after, in a story. *Demain* is tomorrow, seen from today.' },
          { front: 'J’avais peur, j’avais froid, mais ___, tout s’est bien passé.', hint: 'I was afraid, I was cold, but in the end everything went well.', options: ['au même moment', 'au bout du compte', 'd’abord'], ok: 1, why: '*Au bout du compte*: when all is said and done.' },
          { front: '___, j’ai quitté mon pays.', hint: 'Two years ago, I left my country.', options: ['Depuis deux ans', 'Dans deux ans', 'Il y a deux ans'], ok: 2, why: '*Il y a* + time + passé composé: how long ago it happened.' },
        ],
      } },
    ],
  },
  {
    id: 't2m-feelings', chapter, blocks: [
      { k: 'head', text: 'Say how it felt' },
      { k: 'p', text: 'The marker expects more than a list of events. Say what you felt, and what stays with you.' },
      { k: 'points', mark: 'dash', items: [
        { t: 'Pleasure', fr: [['J’ai adoré… · C’était inoubliable.', 'I loved… · It was unforgettable.'], ['J’ai passé un moment merveilleux. · Quel bonheur de… !', 'I had a wonderful time. · What a joy to…!']] },
        { t: 'Surprise', fr: [['J’ai été très surpris(e) de… · Quelle surprise !', 'I was very surprised to… · What a surprise!'], ['Je ne m’attendais pas à…', 'I was not expecting…']] },
        { t: 'Disappointment', fr: [['J’ai été déçu(e) par… · Je m’attendais à mieux.', 'I was disappointed by… · I was expecting better.'], ['Dommage que + subjonctif', 'It is a pity that…']] },
        { t: 'Fear and stress', fr: [['J’avais peur de… · J’étais très stressé(e).', 'I was afraid of… · I was very stressed.'], ['Mon cœur battait à toute vitesse.', 'My heart was racing.']] },
        { t: 'What stays', fr: [['Cette expérience m’a appris à…', 'This experience taught me to…'], ['Je ne regrette pas du tout… · Je vous conseille vivement de…', 'I do not regret… at all · I strongly advise you to…']] },
      ] },
    ],
  },
  {
    id: 't2m-feelings-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't2m-feelings', kind: 'match', en: true, title: 'Name the feeling', how: 'Tie each sentence to what it says.', start: 'Start on the left: touch a sentence.',
        pairs: [
          { left: 'Mon cœur battait à toute vitesse.', right: 'fear', why: 'The heart races: stress, or fear. In the imparfait, because it lasts.' },
          { left: 'Je m’attendais à mieux.', right: 'disappointment', why: '*S’attendre à*: to expect. It was less good than that.' },
          { left: 'Quel bonheur de revoir la mer !', right: 'pleasure', why: '*Quel bonheur de* + infinitive: what a joy to.' },
          { left: 'Je ne m’attendais pas à ça.', right: 'surprise', why: 'The same verb with *ne… pas*: nobody could have guessed.' },
          { left: 'Je vous conseille vivement d’y aller.', right: 'advice', why: '*Vivement*: strongly. A good last sentence for your readers.' },
        ],
      } },
    ],
  },
  {
    id: 't2m-readers', chapter, blocks: [
      { k: 'head', text: 'Somebody is reading you' },
      { k: 'p', text: 'A blog or a newspaper has an audience. Give your text a title that catches the eye, and end by speaking to your readers: a question, an invitation to comment, a piece of advice.' },
      { k: 'lines', long: true, label: 'A title that catches the eye', rows: [
        ['Mon premier hiver au Canada : mode d’emploi', 'My first winter in Canada: instructions for use'],
        ['Bénévole d’un jour, heureux pour toujours', 'Volunteer for a day, happy for ever'],
        ['Trois jours en Gaspésie : ce que je retiens', 'Three days in Gaspésie: what stays with me'],
      ] },
      { k: 'lines', long: true, label: 'Speaking to them at the start', rows: [
        ['Chers lecteurs, …', 'Dear readers, …'],
        ['Vous hésitez à… ? Lisez la suite !', 'Not sure whether to…? Read on!'],
      ] },
      { k: 'lines', long: true, label: 'Ending with them', rows: [
        ['Et vous, avez-vous déjà vécu… ?', 'And you, have you ever experienced…?'],
        ['Racontez-moi votre expérience en commentaire !', 'Tell me about your experience in the comments!'],
        ['N’hésitez pas à essayer !', 'Do not hesitate to try!'],
      ] },
    ],
  },
  {
    id: 't2m-readers-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't2m-readers', kind: 'choose', title: 'The first line and the last', how: 'Which one would make you read on?',
        items: [
          { q: 'The title of an article about a cooking class.', fr: true, options: [
            { text: 'Texte sur mon atelier de cuisine', why: 'It says what the text is, not why one would read it.' },
            { text: 'J’ai raté ma première pizza, et j’en suis fier', ok: true, why: 'Short, and surprising: we want to know what happened.' },
            { text: 'L’atelier de cuisine auquel j’ai participé samedi dernier au centre communautaire', why: 'Far too long. Keep those details for the first paragraph.' },
          ] },
          { q: 'The first sentence of a post about winter.', fr: true, options: [
            { text: 'Vous avez peur du froid ? Moi aussi, avant.', ok: true, why: 'It speaks to the readers, and it promises a story.' },
            { text: 'Je vais vous parler de mon premier hiver.', why: 'Do not announce it: start telling it.' },
            { text: 'Madame, Monsieur,', why: 'That is how a formal letter starts. A blog has readers, not a recipient.' },
          ] },
          { q: 'The last line of the same post.', fr: true, options: [
            { text: 'Cordialement, Yacine', why: 'A closing for a letter, not for a blog.' },
            { text: 'Voilà, c’est fini.', why: 'It closes the door on the readers.' },
            { text: 'Et vous, quel a été votre premier hiver ?', ok: true, why: 'A question to the readers: the simplest way to end well.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 't2m-traps', chapter, blocks: [
      { k: 'head', text: 'The seven traps' },
      { k: 'points', mark: 'cross', items: [
        { t: 'Forgetting the title, or your impressions: telling is not enough.' },
        { t: 'Mixing passé composé and imparfait at random.' },
        { t: 'Forgetting the agreement of the participle with *être*: *elle est partie, nous sommes arrivés*.' },
        { t: 'Lining up events with no details and no feelings.' },
        { t: 'Going over 150 words: a text that is too long loses points too.' },
        { t: 'Going from *je* to *on*, then to *nous*, for no reason.' },
        { t: 'Jumping from the past to the present in the middle of the story.' },
      ] },
    ],
  },
  {
    id: 't2m-traps-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't2m-traps', kind: 'cross', title: 'Stay out of the traps', how: 'Cross out the form that does not fit.',
        items: [
          'Ma mère est [arrivée|arrivé|With *être*, the participle agrees: *elle est arrivée*.] à midi.',
          'Nous avons marché deux heures, puis nous [avons mangé|mangeons|The story is in the past: stay there.].',
          'J’ai pris le bus et [je suis rentré|on est rentré|It starts with *je*: go on with *je*.] chez moi.',
          'Il [faisait|a fait|The night is the scenery: imparfait.] nuit quand le train est parti.',
          'Mes deux amies sont [venues|venu|Two women: *elles sont venues*.] me chercher.',
          'Le concert [a commencé|commence|Everything else is in the past.] à 20 heures et nous avons dansé jusqu’à minuit.',
        ],
      } },
    ],
  },
  {
    id: 't2m-done', chapter, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'To remember' },
      { k: 'keep', items: [
        'A title, a context, a story, an outcome.',
        'What happened: passé composé. What it was like: imparfait.',
        'Say what you felt. Events alone are not enough.',
        'End with your readers.',
      ] },
      { k: 'done', chapter },
    ],
  },
];
