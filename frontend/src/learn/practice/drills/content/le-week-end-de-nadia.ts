// A2 grammar, a story: passé composé or imparfait.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'le-week-end-de-nadia',
  memo: {
    title: b('The scene, or what happens?', 'Le décor ou l’action ?'),
    body: b(
      'Think of a film.\n\nThe **imparfait** is the scene: what was going on, how things were, what used to happen. Il pleuvait. J’étais fatiguée.\n\nThe **passé composé** is what happens: one event that moves the story on. Le téléphone a sonné.\n\nA limited time (pendant une heure, de 9 h à 10 h) takes the passé composé.',
      'Pensez à un film.\n\nL’**imparfait**, c’est le décor : ce qui était en cours, comment c’était, les habitudes. Il pleuvait. J’étais fatiguée.\n\nLe **passé composé**, c’est l’action : un événement qui fait avancer l’histoire. Le téléphone a sonné.\n\nUne durée limitée (pendant une heure, de 9 h à 10 h) demande le passé composé.',
    ),
    table: {
      head: ['', 'Imparfait', 'Passé composé'],
      rows: [
        [b('The question', 'La question'), 'Comment c’était ?', 'Qu’est-ce qui s’est passé ?'],
        [b('Useful words', 'Mots utiles'), 'd’habitude, souvent, pendant que', 'soudain, un jour, puis'],
        [b('Form', 'Forme'), 'je marchais, il faisait', 'j’ai marché, je suis allée'],
      ],
    },
    examples: [
      { fr: 'Il **pleuvait** quand je **suis sortie**.', note: b('The rain is the scene, going out is the event.', 'La pluie est le décor, la sortie est l’événement.') },
      { fr: 'Le dimanche, je **courais** au parc.', note: b('A habit: every Sunday.', 'Une habitude : tous les dimanches.') },
      { fr: 'Dimanche dernier, j’**ai couru** dix kilomètres.', note: b('One event, last Sunday.', 'Un événement, dimanche dernier.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'page', prompt: b('The story begins. Set the scene, then tell what happens.', 'L’histoire commence. Plantez le décor, puis racontez l’action.'),
      text: 'Samedi matin, il ___ toujours très fort. Nadia ___ seule chez elle. Elle ___ un café à la fenêtre quand, tout à coup, elle ___ un petit chien sous un arbre. Il ___ froid et il ___.\n\nAlors, Nadia ___ son manteau jaune, puis elle ___ dans la rue.',
      gaps: [
        { a: 'pleuvait', o: ['pleuvait', 'a plu', 'pleut'], why: b('It was still raining: the weather is the scene, imparfait.', 'La pluie continuait : le temps qu’il fait, c’est le décor, à l’imparfait.') },
        { a: 'était', o: ['était', 'a été', 'est'], why: b('How things were at that moment: imparfait.', 'La situation à ce moment-là : imparfait.') },
        { a: 'buvait', o: ['buvait', 'a bu', 'boit'], why: b('She was in the middle of drinking it: imparfait.', 'L’action était en cours : imparfait.') },
        { a: 'a vu', o: ['a vu', 'voyait', 'voit'], why: b('**Tout à coup** announces an event: passé composé.', '**Tout à coup** annonce un événement : passé composé.') },
        { a: 'avait', o: ['avait', 'a eu', 'a'], why: b('It describes the dog: imparfait.', 'On décrit le chien : imparfait.') },
        { a: 'tremblait', o: ['tremblait', 'a tremblé', 'tremble'], why: b('The dog is still being described: imparfait.', 'On décrit encore le chien : imparfait.') },
        { a: 'a pris', o: ['a pris', 'prenait', 'prend'], why: b('First action: passé composé.', 'Première action : passé composé.') },
        { a: 'est descendue', o: ['est descendue', 'descendait', 'descend'], why: b('Second action. Descendre takes **être** here, and Nadia is a woman: descendue.', 'Deuxième action. Descendre se conjugue ici avec **être**, et Nadia est une femme : descendue.') },
      ],
      learn: b('Ask yourself: does this verb move the story forward? Yes: **passé composé**. No, it paints the picture: **imparfait**.', 'Demandez-vous : ce verbe fait-il avancer l’histoire ? Oui : **passé composé**. Non, il peint le tableau : **imparfait**.'),
    },
    {
      kind: 'categorize', prompt: b('In the street: scene or action?', 'Dans la rue : décor ou action ?'),
      buckets: [b('The scene', 'Le décor'), b('The action', 'L’action')],
      items: [
        { text: 'il faisait froid', bucket: 0 }, { text: 'elle a ouvert la porte', bucket: 1 },
        { text: 'la rue était vide', bucket: 0 }, { text: 'le chien s’est approché', bucket: 1 },
        { text: 'elle portait un manteau', bucket: 0 }, { text: 'un voisin est arrivé', bucket: 1 },
        { text: 'l’eau coulait partout', bucket: 0 }, { text: 'ils ont commencé à parler', bucket: 1 },
      ],
      explain: b('Imparfait for the scene, passé composé for the action.', 'L’imparfait pour le décor, le passé composé pour l’action.'),
      learn: b('Weather, place, clothes, feelings: the scene of a story is nearly always in the **imparfait**. Il **faisait** froid, elle **était** seule.', 'Le temps, le lieu, les vêtements, les sentiments : le décor d’une histoire est presque toujours à l’**imparfait**. Il **faisait** froid, elle **était** seule.'),
    },
    {
      kind: 'rank', prompt: b('What happened next? Put the events in order.', 'Que s’est-il passé ensuite ? Remettez les événements dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Nadia a vu un chien sous la pluie.', tr: 'Nadia saw a dog in the rain.' },
        { fr: 'Elle est descendue dans la rue.', tr: 'She went down to the street.' },
        { fr: 'Elle a lu le numéro sur son collier.', tr: 'She read the number on its collar.' },
        { fr: 'Elle a appelé le propriétaire.', tr: 'She called the owner.' },
        { fr: 'Il est venu chercher son chien.', tr: 'He came to pick up his dog.' },
      ],
      why: b('Each **passé composé** takes the story one step further.', 'Chaque **passé composé** fait avancer l’histoire d’un pas.'),
      learn: b('To link the steps of a story: **d’abord**, **ensuite**, **puis**, **enfin**. Four small words, and your story is easy to follow.', 'Pour relier les étapes d’une histoire : **d’abord**, **ensuite**, **puis**, **enfin**. Quatre petits mots, et on vous suit facilement.'),
    },
    {
      kind: 'talk', who: 'Karim', prompt: b('Nadia calls the owner. Answer for her.', 'Nadia appelle le propriétaire. Répondez à sa place.'),
      scene: b('Karim has been looking for his dog since this morning.', 'Karim cherche son chien depuis ce matin.'),
      turns: [
        { them: 'Allô ?' },
        { say: ['Bonjour, j’ai trouvé un petit chien près de chez moi. C’est le vôtre ?', 'Bonjour, je trouvais un petit chien près de chez moi. C’est le vôtre ?', 'Bonjour, je suis trouvé un petit chien près de chez moi. C’est le vôtre ?'], why: b('One event: passé composé. Trouver takes **avoir**.', 'Un événement : passé composé. Trouver se conjugue avec **avoir**.') },
        { them: 'Oui, c’est Gaston ! Comment était-il ?' },
        { say: ['Il avait froid, mais il n’était pas blessé.', 'Il a eu froid, mais il n’a pas été blessé.', 'Il aura froid, mais il ne sera pas blessé.'], why: b('Karim asks for a description: imparfait.', 'Karim demande une description : imparfait.') },
        { them: 'Merci mille fois ! Et qu’est-ce que vous avez fait ?' },
        { say: ['Je l’ai séché et je lui ai donné de l’eau.', 'Je le séchais et je lui donnais de l’eau.', 'Je l’ai séché et je lui donnais de l’eau.'], why: b('Two finished actions, one after the other: two passés composés.', 'Deux actions terminées, l’une après l’autre : deux passés composés.') },
      ],
      learn: b('The question often gives you the tense. **Comment était-il ?** asks for a description, **Qu’est-ce que vous avez fait ?** asks for actions.', 'La question donne souvent le temps. **Comment était-il ?** demande une description, **Qu’est-ce que vous avez fait ?** demande des actions.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Which tense does the verb need?', 'Quel temps faut-il ?'), choices: ['imparfait', 'passé composé'],
      items: [
        { fr: 'D’habitude, je ___ (aller) au travail à pied.', a: 0, why: b('**D’habitude**: a habit.', '**D’habitude** : une habitude.') },
        { fr: 'Hier, je ___ (aller) au travail à vélo.', a: 1, why: b('One day only: yesterday.', 'Une seule fois : hier.') },
        { fr: 'Quand j’étais petite, je ___ (jouer) dans ce parc.', a: 0, why: b('A habit in childhood.', 'Une habitude d’enfance.') },
        { fr: 'Un jour, je ___ (trouver) une clé.', a: 1, why: b('**Un jour** announces an event.', '**Un jour** annonce un événement.') },
        { fr: 'Soudain, la lumière ___ (s’éteindre).', a: 1, why: b('**Soudain** announces an event.', '**Soudain** annonce un événement.') },
        { fr: 'Il ___ (faire) nuit et il n’y avait personne.', a: 0, why: b('The scene.', 'Le décor.') },
        { fr: 'Pendant que je ___ (cuisiner), il lisait.', a: 0, why: b('Two actions going on at the same time.', 'Deux actions en cours en même temps.') },
        { fr: 'Chaque été, nous ___ (louer) la même maison.', a: 0, why: b('**Chaque été**: a habit.', '**Chaque été** : une habitude.') },
        { fr: 'Nous ___ (attendre) pendant deux heures.', a: 1, why: b('The time is limited: two hours, and it is over.', 'La durée est limitée : deux heures, et c’est fini.') },
        { fr: 'Elle ___ (naître) en 1995.', a: 1, why: b('A birth is one event: elle est née.', 'Une naissance est un événement : elle est née.') },
      ],
      learn: b('Clues: **d’habitude** and **tous les jours** usually lead to the imparfait; **soudain** and **un jour** to the passé composé.', 'Des indices : **d’habitude** et **tous les jours** amènent le plus souvent l’imparfait ; **soudain** et **un jour**, le passé composé.'),
    },
    {
      kind: 'rewrite', prompt: b('Not a habit any more: tell what happened yesterday.', 'Ce n’est plus une habitude : racontez ce qui s’est passé hier.'),
      rounds: [
        { from: 'D’habitude, je **prenais** le bus.', start: 'Hier, j’', answers: ['ai pris le bus'], why: b('Prendre: j’ai **pris**.', 'Prendre : j’ai **pris**.') },
        { from: 'D’habitude, elle **rentrait** à midi.', start: 'Hier, elle', answers: ['est rentrée à midi'], why: b('Rentrer takes **être**: elle est rentré**e**.', 'Rentrer se conjugue avec **être** : elle est rentré**e**.') },
        { from: 'D’habitude, nous **mangions** à la maison.', start: 'Hier, nous', answers: ['avons mangé à la maison'], why: b('Manger takes **avoir**: nous avons mangé.', 'Manger se conjugue avec **avoir** : nous avons mangé.') },
        { from: 'D’habitude, ils **se levaient** tôt.', start: 'Hier, ils', answers: ['se sont levés tôt'], why: b('Reflexive verbs take **être**: ils se sont levé**s**.', 'Les verbes pronominaux prennent **être** : ils se sont levé**s**.') },
      ],
      learn: b('Most verbs take **avoir**. **Être** is for about fifteen verbs (aller, venir, rentrer, naître…) and for all reflexive verbs: ils **se sont** levés.', 'La plupart des verbes prennent **avoir**. **Être** sert à une quinzaine de verbes (aller, venir, rentrer, naître…) et à tous les verbes pronominaux : ils **se sont** levés.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('That evening, Nadia writes to her sister. Finish her message.', 'Le soir, Nadia écrit à sa sœur. Terminez son message.'),
      text: 'Samedi soir\n\nCoucou Samira,\n\nQuelle journée ! Je ___ mon café quand j’ai vu un chien dehors. Il ___ peur et il tremblait.\n\nJ’ai appelé le numéro sur son collier et son propriétaire ___ en dix minutes. Il s’appelle Karim. Ses yeux ___ de joie !\n\nNous ___ pendant une heure, et demain, nous allons nous promener ensemble, avec Gaston.\n\nBises,\nNadia',
      bank: ['ai bu', 'a arrivé', 'parlions'],
      gaps: [
        { a: 'buvais', why: b('She was drinking when the event happened: imparfait.', 'L’action était en cours quand l’événement est arrivé : imparfait.') },
        { a: 'avait', why: b('Avoir peur, in a description: imparfait.', 'Avoir peur, dans une description : imparfait.') },
        { a: 'est arrivé', why: b('One event. Arriver takes **être**: il est arrivé.', 'Un événement. Arriver se conjugue avec **être** : il est arrivé.') },
        { a: 'brillaient', why: b('It describes his eyes: imparfait, in the plural.', 'On décrit ses yeux : imparfait, au pluriel.') },
        { a: 'avons parlé', why: b('**Pendant une heure** limits the time: passé composé.', '**Pendant une heure** limite la durée : passé composé.') },
      ],
      learn: b('A classic pair: a long action in the imparfait, cut by a short one in the passé composé. Je **dormais** quand le téléphone **a sonné**.', 'Un duo classique : une action longue à l’imparfait, coupée par une action courte au passé composé. Je **dormais** quand le téléphone **a sonné**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Quand je suis rentré, les enfants ___.', options: ['dormaient', 'ont dormi', 'dorment', 'dormiront'], point: b('Action going on: imparfait', 'Action en cours : imparfait'), why: b('They were already asleep when I came in: imparfait.', 'Ils dormaient déjà à mon arrivée : imparfait.') },
      { task: 'gap', level: 'A2', fr: 'Avant, il y ___ un cinéma dans cette rue.', options: ['avait', 'a eu', 'a', 'aura'], point: b('How things used to be: imparfait', 'Une situation du passé : imparfait'), why: b('**Avant** describes how things used to be: imparfait.', '**Avant** décrit une situation du passé : imparfait.') },
      { task: 'gap', level: 'A2', fr: 'Nous ___ à Québec pendant trois ans, puis nous avons déménagé.', options: ['avons habité', 'habitions', 'habitons', 'habiterons'], point: b('Limited time: passé composé', 'Durée limitée : passé composé'), why: b('**Pendant trois ans** limits the time: passé composé.', '**Pendant trois ans** limite la durée : passé composé.') },
      { task: 'situation', level: 'A2', fr: 'Vous arrivez en retard au travail et vous vous excusez. Vous dites :', options: ['Je suis désolé, j’ai raté mon bus.', 'Je suis désolé, je ratais mon bus.', 'Je suis désolé, je suis raté mon bus.', 'Je suis désolé, je vais rater mon bus.'], point: b('One event: passé composé', 'Un événement : passé composé'), why: b('One event this morning: passé composé, with **avoir**.', 'Un événement ce matin : passé composé, avec **avoir**.') },
      { task: 'error', level: 'A2', fr: '[[Hier soir,]] [[je regardais]] un film [[quand le téléphone]] [[sonnait]].', answer: 3, fix: 'a sonné', point: b('One event: passé composé', 'Un événement : passé composé'), why: b('The film is the scene, the call is the event: le téléphone **a sonné**.', 'Le film est le décor, l’appel est l’événement : le téléphone **a sonné**.') },
    ],
  },
};

export default drill;
