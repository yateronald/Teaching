// Chapter 2: how to write the message of Task 1.
import type { Sheet } from '../../inside/types';
import { LETTER } from './words';

const chapter = 'task-1';
const TRAPS = ['A point is missing', 'Mixing tu and vous', 'Too short', 'Telling one’s life', 'A sentence that never ends', 'Copying the prompt', 'Text-message style'];

export const TASK1: Sheet[] = [
  { id: 'task-1', chapter, opens: true, full: true, plate: { line: 'Un message, une raison, une réponse.', en: 'One message, one reason, one answer.' }, blocks: [] },
  {
    id: 't1m-five', chapter, blocks: [
      { k: 'head', kicker: 'Tâche 1', text: 'A message in five blocks' },
      { k: 'p', text: 'In Task 1 you write a short message to one or more people: a friend, a colleague, a neighbour, a company. The marker checks two things above all: have you answered every point of the prompt, and does your tone suit the reader?' },
      { k: 'view', id: 'letter', data: LETTER },
    ],
  },
  {
    id: 't1m-tu', chapter, blocks: [
      { k: 'head', text: '*Tu* or *vous*?' },
      { k: 'p', text: '*Tu* for one friend or someone in the family. *Vous* for several people, for anyone you do not know well, for companies. The greeting and the closing must match, and the register never changes.' },
      { k: 'grid', cols: ['Reader', 'Register', 'To start', 'To finish'], widths: '4.5em 3.3em 1fr 1.32fr', rows: [
        ['A friend, someone in the family', '*tu*', ['Salut Marc,\nCoucou Léa !\nCher Paul,', 'Hi Marc, / Hey Léa! / Dear Paul,'], ['Bises,\nÀ bientôt !\nJe t’embrasse,', 'Kisses, / See you soon! / Love,']],
        ['Several friends', '*vous*, plural and friendly', ['Salut tout le monde !\nChers amis,', 'Hi everyone! / Dear friends,'], ['À très vite !\nAmitiés,', 'See you very soon! / Best wishes,']],
        ['Colleagues', '*vous*, plural', ['Bonjour à tous,\nChers collègues,', 'Hello all, / Dear colleagues,'], ['Bonne journée,\nAu plaisir,', 'Have a good day, / Looking forward to it,']],
        ['A neighbour, a teacher, a colleague you hardly know', '*vous*', ['Bonjour Madame Roy,\nChère Madame,', 'Hello Mrs Roy, / Dear Madam,'], ['Bien cordialement,\nMerci d’avance,', 'Kind regards, / Thank you in advance,']],
        ['A company, an office, a stranger', '*vous*, formal', ['Madame, Monsieur,', 'Dear Sir or Madam,'], ['Cordialement,\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.', 'Regards, / Yours faithfully,']],
      ] },
    ],
  },
  {
    id: 't1m-tu-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't1m-tu', kind: 'pick', same: true, title: 'Who are you writing to?', how: 'Tu or vous?',
        cards: [
          { front: 'À votre sœur', why: 'One person, in the family: *tu*.', ok: 0 },
          { front: 'À trois amis', why: 'Several people: *vous*, even between friends. The tone stays friendly.', ok: 1 },
          { front: 'À une école de langues', why: 'A school you do not know: *vous*, and formal.', ok: 1 },
          { front: 'À un ami d’enfance', why: 'One friend: *tu*.', ok: 0 },
          { front: 'À la voisine du troisième étage', why: 'A neighbour you hardly know: *vous*.', ok: 1 },
          { front: 'À vos collègues', why: 'Several people: *vous*.', ok: 1 },
          { front: 'À votre cousine', why: 'Someone in the family: *tu*.', ok: 0 },
          { front: 'Au propriétaire de votre appartement', why: 'You pay him rent, he is not a friend: *vous*.', ok: 1 },
        ].map(c => ({ ...c, options: ['tu', 'vous'] })),
      } },
    ],
  },
  {
    id: 't1m-types', chapter, blocks: [
      { k: 'head', text: 'Eight types of message' },
      { k: 'p', text: 'These are the ones that come up most often, each with its key phrases. Learn at least one phrase for each.' },
      { k: 'points', mark: 'dash', items: [
        { t: '*Inviter*, to invite', fr: [['Je t’invite à…', 'I am inviting you to…'], ['Ça te dirait de… ?', 'Would you like to…?'], ['J’organise… et j’aimerais beaucoup que tu viennes.', 'I am organising… and I would love you to come.']] },
        { t: '*Accepter*, to accept', fr: [['Avec plaisir !', 'With pleasure!'], ['C’est avec joie que j’accepte ton invitation.', 'I am delighted to accept your invitation.'], ['Je serai ravi(e) de venir.', 'I will be delighted to come.']] },
        { t: '*Refuser poliment*, to decline politely', fr: [['Je suis vraiment désolé(e), mais…', 'I am really sorry, but…'], ['Malheureusement, je ne pourrai pas…', 'Unfortunately, I will not be able to…'], ['Ce sera pour une prochaine fois !', 'Maybe next time!']] },
        { t: '*Remercier*, to thank', fr: [['Merci mille fois pour…', 'A thousand thanks for…'], ['Je tenais à vous remercier pour…', 'I wanted to thank you for…'], ['Grâce à toi, …', 'Thanks to you, …']] },
        { t: '*S’excuser*, to apologise', fr: [['Je suis désolé(e) de…', 'I am sorry for…'], ['Excuse-moi pour…', 'Sorry about…'], ['Je vous prie de m’excuser pour ce retard.', 'Please accept my apologies for this delay.']] },
        { t: '*Demander une information*, to ask for information', fr: [['Pourrais-tu me dire… ?', 'Could you tell me…? (*tu*)'], ['Je souhaiterais savoir si…', 'I would like to know whether…'], ['Pourriez-vous m’indiquer… ?', 'Could you tell me…? (*vous*)']] },
        { t: '*Informer, donner des nouvelles*, to give news', fr: [['Je voulais te dire que…', 'I wanted to tell you that…'], ['J’ai une grande nouvelle : …', 'I have big news: …'], ['Je vous informe que…', 'I am writing to let you know that…']] },
        { t: '*Conseiller, proposer*, to advise, to suggest', fr: [['Je te conseille de…', 'I advise you to…'], ['À ta place, je…', 'If I were you, I…'], ['Et si on… ?', 'What if we…?'], ['Je vous propose de…', 'I suggest that you…']] },
      ] },
    ],
  },
  {
    id: 't1m-types-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't1m-types', kind: 'pick', enOptions: true, title: 'What is this sentence for?', how: 'Read it, and say what kind of message it belongs to.',
        cards: [
          { front: 'Ça te dirait de venir dîner samedi ?', options: ['Inviting', 'Thanking', 'Giving news'], ok: 0, why: '*Ça te dirait de* + infinitive: would you like to? With *tu*, to a friend.' },
          { front: 'Je tenais à vous remercier pour votre aide.', options: ['Apologising', 'Asking for information', 'Thanking'], ok: 2, why: '*Je tenais à* + infinitive: I really wanted to. Polite and warm.' },
          { front: 'Ce sera pour une prochaine fois !', options: ['Accepting', 'Declining politely', 'Inviting'], ok: 1, why: 'It says no, and leaves the door open.' },
          { front: 'Je souhaiterais savoir s’il reste des places.', options: ['Asking for information', 'Advising', 'Declining politely'], ok: 0, why: '*Je souhaiterais savoir si*: the polite question, with the conditional.' },
          { front: 'À ta place, je prendrais le train.', options: ['Giving news', 'Advising', 'Accepting'], ok: 1, why: '*À ta place* + conditional: if I were you, I would.' },
          { front: 'Je serai ravie de venir.', options: ['Thanking', 'Apologising', 'Accepting'], ok: 2, why: '*Ravie*: delighted. It is a yes.' },
          { front: 'Je vous prie de m’excuser pour ce malentendu.', options: ['Apologising', 'Asking for information', 'Inviting'], ok: 0, why: 'The formal way to say sorry. *Un malentendu*: a misunderstanding.' },
          { front: 'Je vous informe que le bureau sera fermé lundi.', options: ['Advising', 'Declining politely', 'Giving news'], ok: 2, why: '*Je vous informe que*: to let several people, or a company, know something.' },
        ],
      } },
    ],
  },
  {
    id: 't1m-points', chapter, blocks: [
      { k: 'head', text: 'Answer every point' },
      { k: 'p', text: 'The words in brackets in the prompt (*date, lieu, programme*…) are a checklist. Each of them deserves at least one sentence. Forgetting one costs points.' },
      { k: 'sub', text: 'Two minutes to plan, in four steps' },
      { k: 'points', mark: 'number', items: [
        { t: '**Find the reader**, and choose the register: *tu* or *vous*.' },
        { t: '**Number the points** of the prompt: 1, 2, 3…' },
        { t: '**Write down one concrete detail for each**: a day, a time, a place, a price, an example.' },
        { t: '**Write your text straight away**, then keep 2 minutes to read it again and count your words.' },
      ] },
    ],
  },
  {
    id: 't1m-points-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't1m-points', kind: 'pick', same: true, title: 'How many points?', how: 'Read the prompt. How many things must be in the message?',
        cards: [
          { front: 'Vous remerciez votre voisin, vous racontez vos vacances et vous l’invitez à prendre un café.', why: 'To thank, to tell, to invite: three.', ok: 1 },
          { front: 'Vous écrivez à une école pour demander des informations (niveaux, horaires, prix, inscription).', why: 'The four words in brackets: four questions to ask.', ok: 2 },
          { front: 'Vous ne pouvez pas aller à un rendez-vous. Vous vous excusez et vous proposez une autre date.', why: 'To apologise, to suggest another date: two.', ok: 0 },
          { front: 'Vous annoncez la nouvelle, vous dites ce qui va changer et vous proposez de fêter ça.', why: 'To announce, to say what changes, to suggest: three.', ok: 1 },
          { front: 'Vous proposez une sortie : activité, date, lieu, prix.', why: 'Four words after the colon, four details to give.', ok: 2 },
        ].map(c => ({ ...c, options: ['2', '3', '4'] })),
      } },
    ],
  },
  {
    id: 't1m-details', chapter, blocks: [
      { k: 'head', text: 'One detail is worth ten words' },
      { k: 'p', text: 'A date, a time, a place, a reason: a precise detail makes your message natural, and it shows your vocabulary. A vague sentence makes it sound empty.' },
      { k: 'versus', heads: ['Too vague', 'Precise and natural'], inks: ['t3', 't1'], rows: [
        { a: ['Viens chez moi.', 'Come to my place.'], b: ['Rendez-vous samedi 12 octobre à 19 h, au 45, rue Principale, 3e étage.', 'See you on Saturday 12 October at 7 p.m., 45 rue Principale, 3rd floor.'] },
        { a: ['Il y aura à manger.', 'There will be food.'], b: ['Je prépare un grand plat de lasagnes : apporte seulement une boisson !', 'I am making a big dish of lasagne: just bring something to drink!'] },
        { a: ['C’était bien.', 'It was good.'], b: ['Le repas était délicieux et l’ambiance vraiment chaleureuse.', 'The meal was delicious and the atmosphere really warm.'] },
        { a: ['J’ai un problème.', 'I have a problem.'], b: ['Depuis lundi, le chauffage de mon appartement ne fonctionne plus.', 'The heating in my flat has not been working since Monday.'] },
      ] },
    ],
  },
  {
    id: 't1m-details-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't1m-details', kind: 'choose', title: 'Which one can you picture?', how: 'Choose the sentence that says the most.',
        items: [
          { q: 'You arrange to meet.', fr: true, options: [
            { text: 'On se retrouve bientôt en ville.', why: 'When, and where in town? The reader has to ask.' },
            { text: 'On se retrouve mardi à 18 h devant la gare.', ok: true, why: 'A day, a time, a place: nothing left to ask.' },
            { text: 'On se voit un de ces jours.', why: '*Un de ces jours* means “some day”.' },
          ] },
          { q: 'You liked the film.', fr: true, options: [
            { text: 'Le film était bien.', why: '*Bien* says very little. What was good about it?' },
            { text: 'J’ai aimé, c’était un bon film.', why: 'Twice the same idea, and still no detail.' },
            { text: 'Le film m’a fait rire du début à la fin.', ok: true, why: 'We know what it did to you: that is an impression.' },
          ] },
          { q: 'Something is broken.', fr: true, options: [
            { text: 'Depuis hier soir, le four ne chauffe plus.', ok: true, why: 'Since when, what, and how: the owner can send someone.' },
            { text: 'Il y a un souci dans la cuisine.', why: 'Which one? *Un souci* can be anything.' },
            { text: 'La cuisine, ça ne va pas.', why: 'Vague, and too close to speech.' },
          ] },
          { q: 'You say what to bring.', fr: true, options: [
            { text: 'Apporte quelque chose.', why: 'What? Everyone will bring bread.' },
            { text: 'Apporte ce que tu veux.', why: 'Kind, but it does not help.' },
            { text: 'Apporte une salade pour six personnes.', ok: true, why: 'What, and how much.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 't1m-traps', chapter, blocks: [
      { k: 'head', text: 'The seven traps' },
      { k: 'points', mark: 'cross', items: [
        { t: 'Leaving out one point of the prompt.' },
        { t: 'Mixing *tu* and *vous*, or forgetting the greeting and the signature.' },
        { t: 'Writing fewer than 60 words, or more than 120.' },
        { t: 'Telling your life story instead of answering the situation.' },
        { t: 'Writing sentences that are too long.', d: 'Aim for 10 to 15 words in a sentence.' },
        { t: 'Copying the prompt word for word.' },
        { t: 'Using text-message style: *slt, stp, bcp*.', d: 'Write *salut*, *s’il te plaît*, *beaucoup*.' },
      ] },
    ],
  },
  {
    id: 't1m-traps-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't1m-traps', kind: 'pick', same: true, enOptions: true, title: 'Name the trap', how: 'Each writer has fallen into one. Which one?',
        cards: [
          { front: '« Chère Madame, tu peux me répondre vite ? »', why: '*Chère Madame* is *vous*: *pourriez-vous me répondre rapidement ?*', ok: 1 },
          { front: '« slt, tu vi1 2m1 ? »', why: 'In the test: *Salut, tu viens demain ?*', ok: 6 },
          { front: '« Je suis né à Dakar, puis j’ai étudié à Lyon, puis j’ai travaillé à Paris, et je vous écris pour le studio. »', why: 'The owner wants to know who will live in the studio, not where you were born.', ok: 3 },
          { front: '« Salut Hugo, je viens samedi. À bientôt ! »', why: 'Seven words. Task 1 starts at 60.', ok: 2 },
          { front: '« Vous précisez la date, le lieu et le programme. » → « Je précise la date, le lieu et le programme. »', why: 'The prompt says what to do. Do it: give the date, the place, the programme.', ok: 5 },
          { front: '« Je ne peux pas venir parce que je travaille et que mon chef est malade et qu’il m’a demandé de le remplacer et que… »', why: 'Cut it: *Je ne peux pas venir : je travaille. Mon chef est malade et je le remplace.*', ok: 4 },
          { front: 'Consigne : date, lieu, prix. « Rendez-vous vendredi à 18 h au bowling ! »', why: 'And the price? The third point has no answer.', ok: 0 },
        ].map(c => ({ ...c, options: TRAPS })),
      } },
    ],
  },
  {
    id: 't1m-done', chapter, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'To remember' },
      { k: 'keep', items: [
        'Five blocks: greeting, reason, points, action, closing.',
        '*Tu* or *vous*: choose once, and never change.',
        'One sentence at least for each point of the prompt.',
        'A date, a time, a place: be precise.',
      ] },
      { k: 'done', chapter },
    ],
  },
];
