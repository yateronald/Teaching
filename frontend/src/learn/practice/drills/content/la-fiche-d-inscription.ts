// A1 grammar, a workshop: être and avoir in the present, j’ai faim, j’ai 20 ans, j’ai besoin de.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'la-fiche-d-inscription',
  memo: {
    title: b('Être or avoir?', 'Être ou avoir ?'),
    body: b(
      '**Être** says who you are, what you are like, where you are: Je **suis** musicienne. Elle **est** fatiguée. Nous **sommes** à la piscine.\n\n**Avoir** says what you have: J’**ai** un sac bleu.\n\nIn French, you also **have** an age, hunger, thirst, cold, heat, fear and sleepiness: J’**ai** vingt ans, j’**ai** faim, soif, froid, chaud, peur, sommeil.\n\n**Avoir besoin de** means to need. It goes before a noun or a verb: J’ai besoin **de** dormir.',
      '**Être** dit qui on est, comment on est, où on est : Je **suis** musicienne. Elle **est** fatiguée. Nous **sommes** à la piscine.\n\n**Avoir** dit ce qu’on possède : J’**ai** un sac bleu.\n\nEn français, on **a** aussi un âge, faim, soif, froid, chaud, peur et sommeil : J’**ai** vingt ans, j’**ai** faim.\n\n**Avoir besoin de** s’emploie devant un nom ou devant un verbe : J’ai besoin **de** dormir.',
    ),
    table: {
      head: ['', 'être', 'avoir'],
      rows: [
        ['je, j’', 'suis', 'ai'],
        ['tu', 'es', 'as'],
        ['il, elle, on', 'est', 'a'],
        ['nous', 'sommes', 'avons'],
        ['vous', 'êtes', 'avez'],
        ['ils, elles', 'sont', 'ont'],
      ],
    },
    examples: [
      { fr: 'Ma fille **a** six ans.', note: b('An age: avoir, and the word ans.', 'Un âge : avoir, avec le mot ans.') },
      { fr: 'Paul **a** froid. La maison **est** froide.', note: b('What Paul feels: avoir. What the house is like: être.', 'Ce que Paul ressent : avoir. Comment est la maison : être.') },
      { fr: 'Nous **avons besoin d’**un stylo.', note: b('De becomes d’ before a vowel.', 'De devient d’ devant une voyelle.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('In Lyon, the members of a swimming club talk about themselves. Match the sentences that go together.', 'À Lyon, les membres d’un club de natation parlent d’eux. Associez les phrases qui vont ensemble.'),
      pairs: [
        ['Je voudrais un sandwich.', 'J’ai faim.'],
        ['Je voudrais un verre d’eau.', 'J’ai soif.'],
        ['Je mets un gros pull.', 'J’ai froid.'],
        ['J’ouvre la fenêtre.', 'J’ai chaud.'],
        ['Je vais au lit.', 'J’ai sommeil.'],
        ['Il y a un serpent !', 'J’ai peur !'],
      ],
      learn: b('English says I am hungry, French says I **have** hunger: j’ai **faim**, j’ai **soif**, j’ai **peur**. These words are nouns: they never change.', '**Faim, soif, froid, peur** sont ici des noms : on les « a », et ils ne changent pas. Elle a **froid**, ils ont **froid**.'),
    },
    {
      kind: 'cloze', look: 'page', title: 'Club de natation Les Dauphins', prompt: b('Bintou joins the swimming club. Complete her form.', 'Bintou s’inscrit au club de natation. Complétez sa fiche.'),
      text: 'Nom | Barry\nPrénom | Bintou\nVille | Lyon\n\nParlez-nous de vous !\n\n___ guinéenne. ___ 62 ans et ___ professeure de musique.\n\n___ deux grands enfants. Ils ___ médecins à Dakar, et ils ___ peur pour moi, parce que je ne sais pas nager !\n\n___ débutante, mais très motivée.',
      gaps: [
        { a: 'Je suis', o: ['Je suis', 'J’ai', 'Je es'], why: b('A nationality says who you are: **être**.', 'La nationalité dit qui on est : **être**.') },
        { a: 'J’ai', o: ['J’ai', 'Je suis', 'J’as'], why: b('In French, you **have** an age: j’**ai** 62 ans.', 'En français, on **a** un âge : j’**ai** 62 ans.') },
        { a: 'je suis', o: ['je suis', 'j’ai', 'je est'], why: b('A job, without un or une: je **suis** professeure.', 'Un métier, sans un ni une : je **suis** professeure.') },
        { a: 'J’ai', o: ['J’ai', 'Je suis', 'J’a'], why: b('Family is something you **have**: j’**ai** deux enfants.', 'On **a** une famille : j’**ai** deux enfants.') },
        { a: 'sont', o: ['sont', 'ont', 'est'], why: b('A job: être. And with ils: **sont**.', 'Un métier : être. Et avec ils : **sont**.') },
        { a: 'ont', o: ['ont', 'sont', 'a'], why: b('**Avoir** peur. And with ils: **ont**.', '**Avoir** peur. Et avec ils : **ont**.') },
        { a: 'Je suis', o: ['Je suis', 'J’ai', 'J’est'], why: b('Débutante says what she is like: **être**.', 'Débutante dit comment elle est : **être**.') },
      ],
      learn: b('Your job comes right after être, without un or une: je suis **infirmier**, elle est **professeure**. After c’est, un or une comes back: c’est **un** infirmier.', 'Le métier vient juste après être, sans un ni une : je suis **infirmier**, elle est **professeure**. Mais avec c’est, on dit : c’est **un** infirmier.'),
    },
    {
      kind: 'table', prompt: b('Write the missing forms.', 'Écrivez les formes qui manquent.'),
      cols: ['', 'être', 'avoir'],
      rows: [
        ['je, j’', { a: ['suis', 'je suis'] }, 'ai'],
        ['tu', 'es', { a: ['as', 'tu as'] }],
        ['il, elle, on', { a: ['est', 'il est', 'elle est', 'on est'] }, 'a'],
        ['nous', 'sommes', { a: ['avons', 'nous avons'] }],
        ['vous', { a: ['êtes', 'vous êtes'] }, 'avez'],
        ['ils, elles', { a: ['sont', 'ils sont', 'elles sont'] }, { a: ['ont', 'ils ont', 'elles ont'] }],
      ],
      why: b('These two verbs follow no model: learn them by heart, a little every day.', 'Ces deux verbes ne suivent aucun modèle : apprenez-les par cœur, un peu chaque jour.'),
      learn: b('Listen to the middle: **ils ont** has a z sound (they have), **ils sont** has an s sound (they are).', 'Écoutez bien : dans **ils ont**, on entend un son z. Dans **ils sont**, on entend un son s.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Est or a? Trust your first idea.', 'Est ou a ? Suivez votre première idée.'), choices: ['est', 'a'],
      items: [
        { fr: 'Mon fils ___ huit ans.', a: 1, why: b('An age: il **a** huit ans.', 'Un âge : il **a** huit ans.') },
        { fr: 'L’eau ___ froide ce matin.', a: 0, why: b('Froide describes the water: elle **est** froide.', 'Froide décrit l’eau : elle **est** froide.') },
        { fr: 'Bintou ___ froid dans l’eau.', a: 1, why: b('This is what she feels: elle **a** froid.', 'C’est ce qu’elle ressent : elle **a** froid.') },
        { fr: 'La douche ___ à gauche.', a: 0, why: b('A place: elle **est** à gauche.', 'Un lieu : elle **est** à gauche.') },
        { fr: 'Alba ___ un bonnet rouge.', a: 1 },
        { fr: 'Le professeur ___ très grand.', a: 0 },
        { fr: 'Il ___ faim après le cours.', a: 1, why: b('Avoir faim: il **a** faim.', 'Avoir faim : il **a** faim.') },
        { fr: 'Le club ___ près de la gare.', a: 0 },
        { fr: 'Zoltan ___ étudiant.', a: 0, why: b('What he does in life: il **est** étudiant.', 'Ce qu’il fait dans la vie : il **est** étudiant.') },
        { fr: 'On ___ besoin d’une serviette.', a: 1, why: b('Avoir besoin de: on **a** besoin.', 'Avoir besoin de : on **a** besoin.') },
        { fr: 'Ma fille ___ peur de l’eau.', a: 1, why: b('Avoir peur: elle **a** peur.', 'Avoir peur : elle **a** peur.') },
      ],
      learn: b('Say **j’ai chaud**. « Je suis chaud » exists in familiar French, but it means something else: I am ready, I am keen.', 'Dites **j’ai chaud**. « Je suis chaud » existe en français familier, mais avec un autre sens : je suis prêt, j’ai très envie.'),
    },
    {
      kind: 'talk', who: 'Amaury', prompt: b('At the club, answer for Bintou.', 'Au club, répondez à la place de Bintou.'),
      scene: b('Amaury teaches swimming. He wears a big jumper, even in summer.', 'Amaury est professeur de natation. Il porte un gros pull, même en été.'),
      turns: [
        { them: 'Bonjour ! C’est pour une inscription ?' },
        { say: ['Oui, bonjour. Je suis Bintou Barry.', 'Oui, bonjour. J’ai Bintou Barry.', 'Oui, bonjour. Je es Bintou Barry.'], why: b('You say who you are: je **suis** + your name.', 'Vous dites qui vous êtes : je **suis** + votre nom.') },
        { them: 'Enchanté ! Vous avez quel âge ?' },
        { say: ['J’ai soixante-deux ans.', 'Je suis soixante-deux ans.', 'J’as soixante-deux ans.'], why: b('The question has avoir, the answer too: j’**ai** soixante-deux ans.', 'La question est avec avoir, la réponse aussi : j’**ai** soixante-deux ans.') },
        { them: 'Très bien. Et vous nagez un peu ?' },
        { say: ['Non, je suis débutante, mais je n’ai pas peur.', 'Non, j’ai débutante, mais je n’ai pas peur.', 'Non, je suis débutante, mais je ne suis pas peur.'], why: b('What you are like: je **suis** débutante. Avoir peur: je n’**ai** pas peur.', 'Comment vous êtes : je **suis** débutante. Avoir peur : je n’**ai** pas peur.') },
        { them: 'Parfait ! Attention, l’eau est à 26 degrés seulement.' },
        { say: ['Pas de problème, je n’ai jamais froid !', 'Pas de problème, je ne suis jamais froid !', 'Pas de problème, je n’a jamais froid !'], why: b('Avoir froid, and with je: je n’**ai** jamais froid.', 'Avoir froid, et avec je : je n’**ai** jamais froid.') },
        { them: 'Moi, si ! Pour le premier cours, il faut un bonnet.' },
        { say: ['J’ai un bonnet. J’ai besoin de lunettes aussi ?', 'J’ai un bonnet. Je suis besoin de lunettes aussi ?', 'J’ai un bonnet. J’ai besoin lunettes aussi ?'], why: b('The whole phrase is **avoir besoin de**: j’**ai** besoin **de** lunettes.', 'L’expression complète est **avoir besoin de** : j’**ai** besoin **de** lunettes.') },
      ],
      learn: b('To ask somebody’s age: **Tu as quel âge ?** to a child or a friend, **Quel âge avez-vous ?** in a more formal talk.', 'Pour demander un âge : **Tu as quel âge ?** à un enfant ou à un ami, **Quel âge avez-vous ?** dans une situation plus formelle.'),
    },
    {
      kind: 'order', prompt: b('The club writes to Bintou. Build the sentence. One word is not needed.', 'Le club écrit à Bintou. Construisez la phrase. Un mot est en trop.'),
      words: ['Nous', 'avons', 'besoin', 'd’une', 'photo', 'de', 'vous'], extra: ['sommes'], tr: 'We need a photo of you.',
      explain: b('To need is **avoir besoin de**: nous **avons** besoin d’une photo.', 'On dit **avoir besoin de** : nous **avons** besoin d’une photo.'),
      learn: b('Des lunettes, de l’eau: with **avoir besoin de**, only **de** stays. J’ai besoin **de** lunettes, j’ai besoin **d’**eau.', 'Des lunettes, de l’eau : avec **avoir besoin de**, il reste seulement **de**. J’ai besoin **de** lunettes, j’ai besoin **d’**eau.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it again with the new person.', 'Dites la même chose avec la nouvelle personne.'),
      rounds: [
        { from: 'Je suis étudiant et j’ai 23 ans.', start: 'Zoltan', answers: ['est étudiant et il a 23 ans', 'est étudiant et a 23 ans', 'est étudiant et il a vingt-trois ans', 'est étudiant et a vingt-trois ans'], why: b('Zoltan is il: il **est**, il **a**.', 'Zoltan, c’est il : il **est**, il **a**.') },
        { from: 'Tu es en retard et tu as chaud.', start: 'Vous', answers: ['êtes en retard et vous avez chaud', 'êtes en retard et avez chaud'], why: b('Vous **êtes**, vous **avez**.', 'Vous **êtes**, vous **avez**.') },
        { from: 'Mon frère a soif. Il est au café.', start: 'Mes frères', answers: ['ont soif. Ils sont au café', 'ont soif et ils sont au café', 'ont soif et sont au café'], why: b('Mes frères is ils: ils **ont**, ils **sont**.', 'Mes frères, c’est ils : ils **ont**, ils **sont**.') },
        { from: 'J’ai besoin d’un café.', start: 'Nous', answers: ['avons besoin d’un café'], why: b('Nous **avons** besoin de.', 'Nous **avons** besoin de.') },
      ],
      learn: b('In conversation, **on** often means we, and its verb stays singular: **on a** faim = **nous avons** faim.', 'À l’oral, **on** veut souvent dire nous, et son verbe reste au singulier : **on a** faim = **nous avons** faim.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('After the first lesson, Bintou’s daughter wants to know everything. Complete the messages with the words below. Two are not needed.', 'Après le premier cours, la fille de Bintou veut tout savoir. Complétez les messages avec les mots proposés. Deux sont en trop.'),
      text: 'Alors, maman, tu ___ contente ?\n\nTrès contente ! Le cours est fini, mais je ___ encore à la piscine. J’ai ___ : je cherche un sandwich.\n\nEt les autres élèves ?\n\nIls ___ très gentils. Demain, nous ___ rendez-vous au café du club.\n\nTu n’as pas peur dans l’eau ?\n\nMoi, non. Mais Amaury, le professeur, reste au bord avec son gros pull : il a toujours ___ !',
      bank: ['ont', 'soif'],
      gaps: [
        { a: 'es', why: b('Contente says how she feels, with an adjective: tu **es** contente.', 'Contente est un adjectif : tu **es** contente.') },
        { a: 'suis', why: b('She says where she is: je **suis** à la piscine.', 'Elle dit où elle est : je **suis** à la piscine.') },
        { a: 'faim', why: b('She wants a sandwich, not a drink: j’ai **faim**.', 'Elle veut un sandwich, pas une boisson : j’ai **faim**.') },
        { a: 'sont', why: b('Gentils says what they are like: ils **sont** gentils.', 'Gentils dit comment ils sont : ils **sont** gentils.') },
        { a: 'avons', why: b('You **have** an appointment: nous **avons** rendez-vous.', 'On **a** rendez-vous : nous **avons** rendez-vous.') },
        { a: 'froid', why: b('A big jumper by the pool: il a **froid**.', 'Un gros pull au bord de la piscine : il a **froid**.') },
      ],
      learn: b('**Avoir rendez-vous** is any fixed meeting, not only a romantic one: j’ai **rendez-vous** chez le dentiste.', '**Avoir rendez-vous**, c’est voir quelqu’un à une heure fixée : un ami, un médecin… J’ai **rendez-vous** chez le dentiste.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Mes parents ne travaillent plus : ils ___ soixante-dix ans.', options: ['ont', 'sont', 'a', 'êtes'], point: b('Saying your age', 'Dire son âge'), why: b('An age: avoir. And with ils: **ont**.', 'Un âge : avoir. Et avec ils : **ont**.') },
      { task: 'gap', level: 'A1', fr: 'Vous ___ français ou canadien ?', options: ['êtes', 'avez', 'sont', 'est'], point: b('Être in the present', 'Être au présent'), why: b('A nationality: être. And with vous: **êtes**.', 'Une nationalité : être. Et avec vous : **êtes**.') },
      { task: 'same', level: 'A1', fr: 'Il est minuit, **je voudrais dormir**.', options: ['j’ai sommeil', 'j’ai soif', 'j’ai chaud', 'j’ai peur'], point: b('Avoir faim, soif, sommeil', 'Avoir faim, soif, sommeil'), why: b('**Avoir sommeil** means to feel like sleeping.', '**Avoir sommeil** veut dire avoir envie de dormir.') },
      { task: 'situation', level: 'A1', fr: 'Dans le bus, une dame vous demande l’âge de votre fils. Vous répondez :', options: ['Il a quatre ans.', 'Il est quatre ans.', 'Il ai quatre ans.', 'Il est à quatre ans.'], point: b('Saying your age', 'Dire son âge'), why: b('Avoir + a number + ans: il **a** quatre ans.', 'Avoir + un nombre + ans : il **a** quatre ans.') },
      { task: 'error', level: 'A1', fr: '[[Ma voisine]] [[est très gentille,]] [[mais elle est]] [[peur des chiens]].', answer: 2, fix: 'mais elle a', point: b('Avoir peur, avoir besoin de', 'Avoir peur, avoir besoin de'), why: b('Peur goes with **avoir**: elle **a** peur des chiens.', 'Peur se construit avec **avoir** : elle **a** peur des chiens.') },
    ],
  },
};

export default drill;
