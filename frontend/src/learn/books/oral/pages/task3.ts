// Chapter 4: how to defend an opinion (Task 3).
import type { Block, Cell, Pair, Sheet } from '../../inside/types';
import { gapsOf } from '../../tcf/pages/gaps';
import { DETAILED, PHONE, STRUCTURES } from './content/templates';
import { CHOICE, STAGES } from './words';

const chapter = 'argue';
const structure = (id: string): Block => ({ k: 'view', id: 'template', arg: `plan-${id}`, data: STRUCTURES.find(s => s.id === id) });
const LINKS: [Pair, Pair, Pair][] = [
  [['Donner son opinion', 'to give your opinion'], ['À mon avis · Selon moi · Je pense que', 'in my opinion · in my view · I think that'], ['Il me semble que · Je suis convaincu(e) que · Je ne pense pas que + subjonctif', 'it seems to me that · I am convinced that · I do not think that']],
  [['Commencer', 'to begin'], ['D’abord · Tout d’abord', 'first · first of all'], ['En premier lieu · Pour commencer', 'in the first place · to begin with']],
  [['Ajouter', 'to add'], ['Ensuite · De plus · Aussi', 'next · what is more · also'], ['Par ailleurs · En outre · Non seulement… mais aussi', 'besides · moreover · not only… but also']],
  [['Illustrer', 'to illustrate'], ['Par exemple · Comme', 'for example · like'], ['Prenons l’exemple de · C’est notamment le cas de', 'let us take the example of · this is particularly true of']],
  [['Expliquer (cause)', 'to explain a cause'], ['Parce que · Car', 'because · for'], ['En effet · Puisque · Étant donné que · Grâce à / À cause de', 'indeed · since · given that · thanks to / because of']],
  [['Conséquence', 'consequence'], ['Donc · Alors', 'therefore · so'], ['C’est pourquoi · Par conséquent · Ainsi · Si bien que', 'that is why · consequently · thus · so much so that']],
  [['Opposer', 'to contrast'], ['Mais · Par contre', 'but · on the other hand'], ['Cependant · Toutefois · En revanche · Alors que', 'however · nonetheless · on the other hand · whereas']],
  [['Concéder (nuancer)', 'to concede a point'], ['Même si', 'even if'], ['Certes… mais · Il est vrai que… néanmoins · Bien que + subjonctif', 'admittedly… but · it is true that… nevertheless · although']],
  [['Condition', 'condition'], ['Si', 'if'], ['À condition que + subjonctif · À moins que · Dans la mesure où', 'provided that · unless · insofar as']],
  [['But', 'purpose'], ['Pour', 'in order to'], ['Afin de · Afin que + subjonctif · Dans le but de', 'in order to · so that · with the aim of']],
  [['Reformuler', 'to say it again differently'], ['C’est-à-dire', 'that is to say'], ['Autrement dit · En d’autres termes', 'in other words · in other terms']],
  [['Conclure', 'to conclude'], ['Pour finir · Enfin', 'to finish · finally'], ['En somme · En définitive · Pour conclure · Bref', 'in short · ultimately · to conclude · in brief']],
];
const links = (from: number, to: number): Block => ({ k: 'grid', cols: ['Function', 'Level B1', 'Levels B2 to C1'], widths: '1fr 1.05fr 1.75fr', rows: LINKS.slice(from, to).map((r): Cell[] => [r[0], r[1], r[2]]) });
const BACK: [Pair, Pair][] = [
  [['Gagner quelques secondes', 'to gain a few seconds'], ['C’est une bonne question… · Laissez-moi réfléchir un instant…', 'That is a good question… · Let me think for a moment…']],
  [['L’examinateur vous contredit', 'the examiner contradicts you'], ['Vous avez raison sur ce point, mais… · Je comprends votre point de vue ; néanmoins…', 'You are right on that point, but… · I understand your point of view; nevertheless…']],
  [['Maintenir votre avis', 'to keep your opinion'], ['Je maintiens que… car… · Je reste persuadé(e) que…', 'I maintain that… because… · I am still convinced that…']],
  [['Changer légèrement d’avis', 'to change your mind a little'], ['Je n’y avais pas pensé, c’est vrai que… · Dans ce cas précis, je nuancerais mon propos.', 'I had not thought of that, it is true that… · In this particular case, I would qualify what I said.']],
  [['On vous demande un exemple', 'you are asked for an example'], ['Oui, bien sûr. Dans mon pays, par exemple… · Je pense notamment à…', 'Yes, of course. In my country, for example… · I am thinking in particular of…']],
];

export const TASK3: Sheet[] = [
  { id: 'argue', chapter, opens: true, full: true, plate: { line: 'Une idée, une raison, un exemple.', en: 'An idea, a reason, an example.' }, blocks: [] },
  {
    id: 'argue-plan', chapter, blocks: [
      { k: 'head', kicker: 'Tâche 3, la méthode', text: 'Three parts, two arguments, one nuance' },
      { k: 'p', text: 'You speak for about 3 minutes without stopping to defend an opinion, then the examiner asks more. Give **one example for each argument**. Do not announce your plan: after your position, go straight into the first argument.' },
      { k: 'view', id: 'stages', arg: 'argue', data: STAGES.argue },
    ],
  },
  {
    id: 'argue-plan-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-plan', kind: 'pick', same: true, title: 'Where does it go?', how: 'Cooking at home: a good idea? Put each sentence in its part.',
        cards: [
          { front: 'De nos jours, on peut commander un repas en deux minutes.', why: 'A fact that everybody can see: the hook.', ok: 0 },
          { front: 'Tout d’abord, cuisiner coûte moins cher.', why: '*Tout d’abord*: the first argument.', ok: 1 },
          { front: 'En somme, cuisiner chez soi, c’est se faire du bien.', why: '*En somme*: you sum up.', ok: 2 },
          { front: 'Vous avez raison sur ce point, mais on peut cuisiner simplement.', why: 'You answer the examiner.', ok: 3 },
          { front: 'La question est de savoir si l’on a encore envie de cuisiner.', why: 'The question again, in your own words.', ok: 0 },
          { front: 'Certes, cela demande du temps.', why: '*Certes*: you admit something. The nuance belongs in the development.', ok: 1 },
          { front: 'On peut d’ailleurs se demander si l’école ne devrait pas l’enseigner.', why: 'A new question to finish on: the opening of the conclusion.', ok: 2 },
          { front: 'C’est une bonne question. Laissez-moi réfléchir un instant.', why: 'You gain a few seconds before answering.', ok: 3 },
        ].map(c => ({ ...c, options: ['Introduction', 'Développement', 'Conclusion', 'Relances'] })),
      } },
    ],
  },
  {
    id: 'argue-iee', chapter, blocks: [
      { k: 'head', kicker: 'Chaque argument = I.E.E.', text: 'Idea, explanation, example' },
      { k: 'p', text: 'An argument is not a word: it is three sentences. State the idea, say why it is true, show it with a concrete case, a personal one if you can.' },
      { k: 'points', mark: 'dash', items: [
        { t: '**Idée** : *une phrase claire.* One clear sentence.', fr: [['Tout d’abord, le télétravail fait gagner du temps.', 'First of all, remote work saves time.']] },
        { t: '**Explication** : *pourquoi c’est vrai.* Why it is true.', fr: [['En effet, on évite les trajets quotidiens, qui peuvent durer plus d’une heure dans les grandes villes.', 'Indeed, you avoid the daily journeys, which can last more than an hour in big cities.']] },
        { t: '**Exemple** : *un cas concret, personnel si possible.* A concrete case.', fr: [['Par exemple, mon frère économise deux heures par jour depuis qu’il travaille de chez lui.', 'For example, my brother has been saving two hours a day since he started working from home.']] },
      ] },
      { k: 'note', text: 'Read the three sentences aloud: about twenty seconds. Two arguments like this one, and your development is half done.' },
    ],
  },
  {
    id: 'argue-iee-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-iee', kind: 'pick', same: true, title: 'I, E or E?', how: 'Three arguments, cut into pieces. What is each piece?',
        cards: [
          { front: 'Ensuite, apprendre une langue rend plus ouvert.', why: 'It states something, and does not prove it yet: the idea.', ok: 0 },
          { front: 'En effet, on découvre une autre façon de penser.', why: '*En effet*: the reason why the idea is true.', ok: 1 },
          { front: 'Mon voisin, par exemple, a changé d’avis sur bien des choses en étudiant l’arabe.', why: 'One person, one case: the example.', ok: 2 },
          { front: 'De plus, le vélo est bon pour la santé.', why: 'A new idea, added with *de plus*.', ok: 0 },
          { front: 'Prenons ma sœur : elle pédale chaque matin et n’est plus jamais malade.', why: '*Prenons*: let us take. An example is coming.', ok: 2 },
          { front: 'Car une demi-heure d’effort par jour protège le cœur.', why: '*Car* introduces the reason.', ok: 1 },
          { front: 'Tout d’abord, les livres coûtent trop cher.', why: 'The idea. Now one wants to know why, and for whom.', ok: 0 },
          { front: 'C’est notamment le cas des manuels de médecine.', why: '*C’est notamment le cas de*: a precise example.', ok: 2 },
        ].map(c => ({ ...c, options: ['Idée', 'Explication', 'Exemple'] })),
      } },
    ],
  },
  {
    id: 'argue-choose', chapter, blocks: [
      { k: 'head', kicker: 'Les 7 structures simples', text: 'Listen to the question' },
      { k: 'p', text: 'Choose your structure according to the form of the question. Each one holds in a few key sentences: learn them by heart, then fill in the boxes. In doubt? *Vous hésitez ?* Take **A**: it works almost every time.' },
      { k: 'view', id: 'choice', data: CHOICE },
    ],
  },
  {
    id: 'argue-choose-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-choose', kind: 'pick', same: true, title: 'Which structure?', how: 'Look at the form of the question, and choose.',
        cards: [
          { front: 'Doit-on apprendre à nager à l’école ?', why: '*Doit-on*… ? Yes, but on certain conditions: A.', ok: 0 },
          { front: 'Quels sont les avantages et les inconvénients de la vie en colocation ?', why: 'The question names the plan: advantages, drawbacks, verdict. B.', ok: 1 },
          { front: 'Pour quelles raisons les gens adoptent-ils un animal ?', why: '*Pour quelles raisons*: three reasons. C.', ok: 2 },
          { front: 'Comment lutter contre le bruit en ville ?', why: 'A problem to solve: causes, then solutions. D.', ok: 3 },
          { front: 'Et vous, personnellement, aimeriez-vous vivre à la campagne ?', why: 'It is about you: me, my circle, society. E.', ok: 4 },
          { front: 'Les repas de famille sont-ils importants dans votre pays ?', why: '*Dans votre pays*: compare with Canada. F.', ok: 5 },
          { front: 'La lettre a-t-elle disparu avec le courriel ?', why: 'Something has changed over time: before, today, tomorrow. G.', ok: 6 },
          { front: 'Êtes-vous d’accord : l’argent fait-il le bonheur ?', why: '*Êtes-vous d’accord*: yes, but… A.', ok: 0 },
        ].map(c => ({ ...c, options: ['A. Oui, mais…', 'B. Avantages, inconvénients', 'C. Trois raisons', 'D. Problème, solutions', 'E. Moi, mes proches, la société', 'F. Ici et ailleurs', 'G. Avant, aujourd’hui, demain'] })),
      } },
    ],
  },
  {
    id: 'argue-a', chapter, blocks: [
      { k: 'head', kicker: 'Mode d’emploi', text: 'Ink and boxes' },
      { k: 'p', text: '**In ink**, the linking words, to say as they are. In the boxes, what you fill in with your own ideas. See the example, then empty the boxes and say it aloud with another subject.' },
      structure('A'),
    ],
  },
  ...['B', 'C', 'D', 'E', 'F', 'G'].map((id): Sheet => ({ id: `argue-${id.toLowerCase()}`, chapter, blocks: [structure(id)] })),
  {
    id: 'argue-frames', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-frames', kind: 'match', wide: true, title: 'Which structure do you hear?', how: 'One sentence is enough to recognise a structure. Tie them together.', start: 'Start with a structure, on the left.',
        pairs: [
          { left: 'Oui, mais…', right: '« Je suis pour, à condition que ce soit gratuit. »', why: 'Structure A ends with a condition: *à condition que* + subjunctive.' },
          { left: 'Avantages, inconvénients', right: '« En revanche, le principal inconvénient, c’est que… »', why: 'Structure B: two advantages, then *en revanche*, and the drawback.' },
          { left: 'Les 3 raisons', right: '« Bref, ce succès s’explique surtout par le prix. »', why: 'Structure C explains why, and keeps the main reason for the end.' },
          { left: 'Problème, solutions', right: '« Alors, que faire ? D’une part, chacun peut… »', why: 'Structure D: after the causes, *que faire ?*, then what each person can do.' },
          { left: 'Moi, mes proches, la société', right: '« Autour de moi, beaucoup de gens font la même chose. »', why: 'Structure E goes from your own life to the people around you.' },
          { left: 'Ici et ailleurs', right: '« Ce que je retiens de cette comparaison, c’est que… »', why: 'Structure F compares two countries, and draws a lesson.' },
          { left: 'Avant, aujourd’hui, demain', right: '« Autrefois, on s’écrivait des lettres. »', why: 'Structure G begins with *autrefois* and the imparfait.' },
        ],
      } },
    ],
  },
  {
    id: 'argue-more', chapter, blocks: [
      { k: 'head', kicker: 'Niveau B2', text: 'When you know the seven' },
      { k: 'view', id: 'template', arg: 'plan-B2', data: DETAILED },
    ],
  },
  {
    id: 'argue-links', chapter, blocks: [
      { k: 'head', kicker: 'Les connecteurs logiques par fonction', text: 'The words that tie' },
      { k: 'p', text: 'The B1 words are enough to pass. The others help you reach a higher score. Aim for at least **8 different ones** in every answer.' },
      links(0, 6),
    ],
  },
  { id: 'argue-links-2', chapter, blocks: [links(6, 12), { k: 'note', text: 'With *bien que*, *à condition que*, *afin que* and *à moins que*, the verb is in the subjunctive.' }] },
  {
    id: 'argue-links-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-links', kind: 'pick', title: 'One level up', how: 'The same sentence, at level B2. Choose the word that says the same thing.',
        cards: [
          { front: 'Il pleut, **donc** nous restons. → Il pleut ; ___, nous restons.', options: ['par conséquent', 'en outre', 'toutefois'], ok: 0, why: '*Par conséquent*: consequently, like *donc*.' },
          { front: '**Mais** le prix reste élevé. → ___, le prix reste élevé.', options: ['Ainsi', 'En effet', 'Cependant'], ok: 2, why: '*Cependant*: however. It opens the sentence, with a comma.' },
          { front: '**De plus**, c’est gratuit. → ___, c’est gratuit.', options: ['Autrement dit', 'En outre', 'En somme'], ok: 1, why: '*En outre*: moreover. You add something.' },
          { front: 'On part tôt **pour** éviter la foule. → On part tôt ___ éviter la foule.', options: ['afin d’', 'à cause d’', 'si bien qu’'], ok: 0, why: '*Afin de* + infinitive: in order to.' },
          { front: '**Enfin**, je suis pour. → ___, je suis pour.', options: ['Par ailleurs', 'Puisque', 'En définitive'], ok: 2, why: '*En définitive*: ultimately. You conclude.' },
          { front: '**Comme** les vélos, par exemple. → ___ des vélos.', options: ['C’est notamment le cas', 'Étant donné', 'En premier lieu'], ok: 0, why: '*C’est notamment le cas de*: a precise example.' },
          { front: '**C’est-à-dire** qu’il refuse. → ___, il refuse.', options: ['Néanmoins', 'Autrement dit', 'En revanche'], ok: 1, why: '*Autrement dit*: in other words.' },
          { front: '**Parce que** tu insistes, je viens. → ___ tu insistes, je viens.', options: ['Alors que', 'Bien que', 'Puisque'], ok: 2, why: '*Puisque*: since, for a reason that both of you know.' },
        ],
      } },
    ],
  },
  {
    id: 'argue-that', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-that', kind: 'type', title: 'After these words, the subjunctive', how: 'Write the verb in the subjunctive.',
        items: [
          { q: 'Je suis pour, à condition que ce ___ gratuit.', verb: 'être', answers: ['soit'], why: '*À condition que* + subjunctive: *que ce soit*.' },
          { q: 'Bien qu’il ___ froid, les gens sortent.', verb: 'faire', answers: ['fasse'], why: '*Bien que* + subjunctive: *qu’il fasse*.' },
          { q: 'Il faut des bus, afin que chacun ___ se déplacer.', verb: 'pouvoir', answers: ['puisse'], why: '*Afin que* + subjunctive: *que chacun puisse*.' },
          { q: 'Rien ne changera, à moins que nous ___ des efforts.', verb: 'faire', answers: ['fassions'], why: '*À moins que* + subjunctive: *que nous fassions*.' },
          { q: 'Je ne pense pas que cela ___ suffisant.', verb: 'être', answers: ['soit'], why: '*Je ne pense pas que* + subjunctive. But *je pense que c’est*.' },
          { q: 'Bien que nous ___ peu de temps, cuisinons.', verb: 'avoir', answers: ['ayons'], why: '*Bien que nous ayons*: *avoir* is irregular.' },
        ],
      } },
    ],
  },
  {
    id: 'argue-model', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'Exemple complet', text: 'Three minutes, from beginning to end' },
      { k: 'text', look: 'prompt', label: 'Sujet', paras: [PHONE.prompt] },
      { k: 'text', look: 'model', label: 'Introduction', paras: [PHONE.intro] },
      { k: 'text', look: 'model', label: 'Développement', paras: PHONE.body.slice(0, 1) },
    ],
  },
  {
    id: 'argue-model-2', chapter, blocks: [
      { k: 'text', look: 'model', label: 'Développement (suite)', paras: PHONE.body.slice(1) },
      { k: 'text', look: 'model', label: 'Conclusion', paras: [PHONE.end] },
      { k: 'note', text: 'Each argument is introduced, explained, then illustrated. The last sentence opens up a wider question.' },
    ],
  },
  {
    id: 'argue-model-gaps', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-model', kind: 'fill', title: 'Tie it together again', how: 'The linking words have gone. Choose a gap, then the words that go in it.',
        items: [gapsOf([PHONE.intro, PHONE.body[0]])],
      } },
    ],
  },
  {
    id: 'argue-model-gaps-2', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-model-2', kind: 'fill', title: 'The nuance and the end', how: 'The same answer, second half. When it is complete, read it aloud: about two minutes.',
        items: [gapsOf([PHONE.body[1]]), gapsOf([PHONE.body[2], PHONE.end])],
      } },
    ],
  },
  {
    id: 'argue-back', chapter, blocks: [
      { k: 'head', kicker: 'Répondre aux relances', text: 'When the examiner asks more' },
      { k: 'p', text: 'Buy yourself a few seconds, acknowledge the point, then keep your opinion or adjust it, always with a reason or an example.' },
      { k: 'grid', cols: ['Situation', 'Say…'], widths: '1fr 1.8fr', rows: BACK.map((r): Cell[] => [r[0], r[1]]) },
    ],
  },
  {
    id: 'argue-back-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-back', kind: 'pick', title: 'Your answer?', how: 'You have said that cities should be closed to cars. The examiner goes on.',
        cards: [
          { front: '« Et les personnes âgées, alors ? »', options: ['Je n’y avais pas pensé, c’est vrai qu’il faudrait leur garder un accès.', 'Je ne suis pas une personne âgée.', 'Oui.'], ok: 0, why: 'You change your mind a little, and you give a solution.' },
          { front: '« Avez-vous un exemple ? »', options: ['Non, pas vraiment.', 'Oui, bien sûr. Dans mon pays, par exemple, on ferme la vieille ville le dimanche.', 'Tout le monde le sait.'], ok: 1, why: '*Oui, bien sûr*, then a precise case.' },
          { front: '« Pour moi, la voiture, c’est la liberté. »', options: ['C’est faux.', 'D’accord, vous avez raison, alors je suis contre.', 'Je comprends votre point de vue ; néanmoins, on est plus libre dans une ville sans bouchons.'], ok: 2, why: 'You accept the person, not the idea, and you defend yours.' },
          { front: '« Qui devrait payer les bus supplémentaires ? »', options: ['C’est une bonne question… Laissez-moi réfléchir un instant.', 'Je ne sais pas.', 'Quels bus ?'], ok: 0, why: 'A few seconds gained, and no silence.' },
          { front: '« Les commerçants vont perdre des clients. »', options: ['Tant pis pour eux.', 'Je maintiens que non, car les gens à pied s’arrêtent plus souvent devant les vitrines.', 'Peut-être. Autre question ?'], ok: 1, why: '*Je maintiens que… car…*: your opinion, and a reason.' },
          { front: '« Vous feriez cela même en hiver ? »', options: ['Oui, oui.', 'Il ne fait jamais froid.', 'Dans ce cas précis, je nuancerais mon propos : quand il fait moins vingt, il faut des exceptions.'], ok: 2, why: '*Je nuancerais*: a conditional that shows a real level.' },
        ],
      } },
    ],
  },
  {
    id: 'argue-replies', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'argue-replies', kind: 'sort', fr: true, en: true, title: 'Firm, or flexible?', how: 'The examiner insists. Does the candidate keep their opinion, or adjust it?', trays: ['They keep it', 'They adjust it'],
        cards: [
          { front: 'Je maintiens que le vélo est plus rapide, car on évite les bouchons.', back: 'maintenir', tray: 0, why: '*Je maintiens que… car…*: the opinion stays, with its reason.' },
          { front: 'Je n’y avais pas pensé, c’est vrai que tout le monde ne peut pas pédaler.', back: 'nuancer', tray: 1, why: '*Je n’y avais pas pensé*: you accept a point that you had forgotten.' },
          { front: 'Vous avez raison sur ce point, mais cela ne change pas l’essentiel.', back: 'maintenir', tray: 0, why: 'You give a little with *vous avez raison*, and *mais* brings you back to your opinion.' },
          { front: 'Dans ce cas précis, je nuancerais mon propos.', back: 'nuancer', tray: 1, why: '*Je nuancerais*: I would qualify what I said.' },
          { front: 'Je comprends votre point de vue ; néanmoins, le prix n’est pas tout.', back: 'maintenir', tray: 0, why: '*Néanmoins*: nevertheless. The opinion has not moved.' },
          { front: 'C’est vrai que, pour un enfant de trois ans, il vaut mieux attendre.', back: 'nuancer', tray: 1, why: 'You admit an exception.' },
          { front: 'Je reste persuadée que rien ne remplace un livre.', back: 'maintenir', tray: 0, why: '*Je reste persuadé(e) que*: I am still convinced that.' },
          { front: 'Finalement, je dirais plutôt que cela dépend de l’âge.', back: 'nuancer', tray: 1, why: '*Je dirais plutôt*: I would rather say. The opinion has moved.' },
        ],
      } },
    ],
  },
  {
    id: 'argue-done', chapter, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'To remember' },
      { k: 'keep', items: [
        'Your position comes in the introduction, never the plan.',
        'Two arguments and one nuance, each with an example.',
        'Idea, explanation, example: three sentences for one argument.',
        'In doubt, structure A: *oui, mais…*',
        'Eight different linking words in every answer.',
      ] },
      { k: 'done', chapter },
    ],
  },
];
