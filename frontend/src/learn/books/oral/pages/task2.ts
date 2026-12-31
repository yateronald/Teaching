// Chapter 2: how to lead the conversation (Task 2).
import type { Block, Cell, Pair, Sheet } from '../../inside/types';
import { OPENINGS } from './content/templates';
import { STAGES } from './words';

const chapter = 'ask';
const opening = (i: number): Block => ({ k: 'view', id: 'template', arg: `open-${i}`, data: OPENINGS[i] });
const FORMS: [Pair, string, Pair][] = [
  [['Intonation montante', 'a rising voice'], 'A2', ['Vous avez des places pour samedi ?', 'Do you have seats for Saturday?']],
  [['Est-ce que', 'est-ce que + a normal sentence'], 'A2', ['Est-ce que le loyer comprend les charges ?', 'Does the rent include the bills?']],
  [['Mot interrogatif', 'a question word'], 'A2–B1', ['Combien coûte l’abonnement mensuel ?', 'How much is the monthly membership?']],
  [['Inversion', 'the verb before its subject'], 'B1–B2', ['Faut-il apporter une pièce d’identité ?', 'Does one have to bring an identity document?']],
  [['Question indirecte', 'an indirect question'], 'B2', ['Je voudrais savoir si les animaux sont acceptés.', 'I would like to know if animals are accepted.']],
  [['Conditionnel de politesse', 'the polite conditional'], 'B2', ['Pourriez-vous m’expliquer comment fonctionne l’inscription ?', 'Could you explain to me how registration works?']],
  [['Demande de conseil', 'asking for advice'], 'B2–C1', ['À ma place, qu’est-ce que vous choisiriez ?', 'If you were me, what would you choose?']],
  [['Hypothèse', 'a hypothesis'], 'C1', ['Si jamais je devais annuler, est-ce que je serais remboursé(e) ?', 'If I ever had to cancel, would I be refunded?']],
];
const SEVEN: [Pair, Pair, Pair][] = [
  [['Quoi ?', 'what?'], ['Le contenu, le programme', 'the content, the programme'], ['En quoi consiste… ?', 'What does… consist of?']],
  [['Qui ?', 'who?'], ['Les personnes, le public', 'the people, the public'], ['À qui s’adresse… ? Qui s’occupe de… ?', 'Who is… for? Who takes care of…?']],
  [['Où ?', 'where?'], ['Le lieu, l’accès', 'the place, how to get there'], ['Où se trouve… ? Comment peut-on s’y rendre ?', 'Where is…? How can one get there?']],
  [['Quand ?', 'when?'], ['Horaires, dates, durée', 'times, dates, length'], ['À quelle heure… ? Combien de temps dure… ?', 'At what time…? How long does… last?']],
  [['Comment ?', 'how?'], ['Démarches, fonctionnement', 'steps to take, how it works'], ['Comment se passe l’inscription ?', 'How does registration work?']],
  [['Combien ?', 'how much?'], ['Prix, quantités', 'prices, quantities'], ['Quel est le tarif ? Y a-t-il des réductions ?', 'What is the price? Are there any discounts?']],
  [['Pourquoi ?', 'why?'], ['Avantages, conseils', 'advantages, advice'], ['Pourquoi me conseillez-vous cette option ?', 'Why do you recommend this option to me?']],
];
const REACT: [Pair, Pair][] = [
  [['Montrer que vous écoutez', 'to show that you are listening'], ['D’accord, je vois. · Ah, c’est intéressant ! · Très bien, c’est noté. · Parfait.', 'All right, I see. · Oh, that is interesting! · Very good, noted. · Perfect.']],
  [['Demander une précision', 'to ask for a detail'], ['Qu’entendez-vous par… ? · Vous pourriez préciser ? · C’est-à-dire ?', 'What do you mean by…? · Could you be more precise? · Meaning?']],
  [['Rebondir', 'to build on the answer'], ['Justement, à ce propos… · Et dans ce cas… ? · Ça veut dire que… ?', 'As a matter of fact, about that… · And in that case…? · Does that mean that…?']],
  [['Faire répéter', 'to have something repeated'], ['Pardon, pourriez-vous répéter le prix, s’il vous plaît ?', 'Sorry, could you repeat the price, please?']],
  [['Exprimer une contrainte', 'to mention a constraint'], ['Mon budget est assez limité : est-ce qu’il existe une formule moins chère ?', 'My budget is rather tight: is there a cheaper option?']],
  [['Demander un avis', 'to ask for an opinion'], ['Qu’est-ce que vous me conseilleriez ? · Selon vous, quelle est la meilleure option ?', 'What would you advise me to do? · In your view, what is the best option?']],
];

export const TASK2: Sheet[] = [
  { id: 'ask', chapter, opens: true, full: true, plate: { line: 'C’est vous qui posez les questions.', en: 'You are the one who asks the questions.' }, blocks: [] },
  {
    id: 'ask-lead', chapter, blocks: [
      { k: 'head', kicker: 'Tâche 2, la méthode', text: 'You lead the conversation' },
      { k: 'p', text: 'You play a role, and you ask the examiner questions to get information. A strong candidate asks **10 to 15 varied questions**, listens to the answers and builds on them. The scene has four stages.' },
      { k: 'view', id: 'stages', arg: 'ask', data: STAGES.ask },
    ],
  },
  {
    id: 'ask-stages', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-stages', kind: 'pick', same: true, title: 'Which stage is it?', how: 'You hear this sentence in the middle of a scene. Where are you?',
        cards: [
          { front: '« Bonjour Madame, je viens d’arriver dans le quartier… »', why: 'A greeting and the situation: the opening.', ok: 0 },
          { front: '« En quoi consiste exactement cette formation ? »', why: '*En quoi consiste*: you want to understand the whole thing first.', ok: 1 },
          { front: '« Ah d’accord. Et dans ce cas, est-ce qu’il faut réserver ? »', why: 'A reaction, then a detail that builds on the answer.', ok: 2 },
          { front: '« Merci infiniment, c’est très clair. »', why: 'You thank and you sum up: the closing.', ok: 3 },
          { front: '« Est-ce que je peux vous poser quelques questions ? »', why: 'You ask for permission: still the opening.', ok: 0 },
          { front: '« Où se trouve le centre, et à qui s’adresse-t-il ? »', why: 'Where, and for whom: the general frame.', ok: 1 },
          { front: '« Mon budget est limité : existe-t-il un tarif étudiant ? »', why: 'A constraint and a price: the precise questions.', ok: 2 },
          { front: '« Je vais y réfléchir. Bonne journée ! »', why: 'You take your leave.', ok: 3 },
        ].map(c => ({ ...c, options: ['Ouverture', 'Questions générales', 'Questions précises', 'Clôture'] })),
      } },
    ],
  },
  {
    id: 'ask-prepare', chapter, blocks: [
      { k: 'head', kicker: 'Pendant les 2 minutes de préparation', text: 'The two minutes before' },
      { k: 'points', mark: 'number', items: [
        { t: '**Find the roles.** *Identifiez les rôles.*', d: 'Who is the examiner: a friend, a teacher, a neighbour, an official? This decides *tu* or *vous*.' },
        { t: '**Write three blocks of keywords**, not full sentences. *Notez 3 blocs de mots-clés.*', d: 'The general side, the practical side, the conditions (*prix, délais, documents*: price, time, papers).' },
        { t: '**Use the hints in brackets.** *Utilisez les pistes entre parenthèses.*', d: 'In *(horaires, programme, animations, etc.)*, each hint is worth 2 questions.' },
        { t: '**Keep three questions in reserve.** *Gardez 3 questions de réserve.*', d: 'Personal advice, another possibility, an opinion: you will never run dry.' },
      ] },
      { k: 'note', text: 'Your notes are for your eyes, not for reading aloud. Look at the examiner.' },
    ],
  },
  {
    id: 'ask-hints', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-hints', kind: 'match', wide: true, title: 'From the hint to the question', how: 'A festival. Touch a hint, then the question that it gives you.', start: 'Start with a hint from the prompt, on the left.',
        pairs: [
          { left: 'horaires', right: 'Jusqu’à quelle heure peut-on arriver ?', why: '*Horaires*: opening times. The other question could be: *Et le dimanche ?*' },
          { left: 'programme', right: 'Quels artistes seront présents ?', why: '*Programme*: what will happen, and with whom.' },
          { left: 'animations', right: 'Qu’est-ce qui est prévu pour les enfants ?', why: '*Animations*: activities, games, workshops.' },
          { left: 'accès', right: 'Y a-t-il un bus pour rentrer le soir ?', why: '*Accès*: how to get there, and how to come back.' },
          { left: 'tarifs', right: 'Les étudiants paient-ils moins cher ?', why: '*Tarifs*: prices and discounts.' },
          { left: 'conseils', right: 'Quel jour me recommandez-vous ?', why: '*Conseils*: advice. This one also makes a good reserve question.' },
        ],
      } },
    ],
  },
  {
    id: 'ask-tu', chapter, blocks: [
      { k: 'head', kicker: 'La règle simple', text: '*Tu* ou *vous* ?' },
      { k: 'p', text: '*Tu* with a friend. *Vous* with a teacher, a neighbour, a colleague, an employee, or anyone you do not know well.' },
      { k: 'grid', cols: ['The prompt says…', 'Register', 'You open with…'], widths: '1.05fr 3.9em 1.25fr', rows: [
        [['« Je suis votre ami(e) », « un(e) ami(e) francophone »', 'your friend, a French-speaking friend'], '**Tu**', ['« Salut ! Ça va ? Dis, j’ai besoin de tes conseils… »', 'Hi! How are you? Say, I need your advice…']],
        [['« Je suis votre professeur(e), voisin(e), collègue, parent d’élève »', 'your teacher, neighbour, colleague, a parent at school'], '**Vous**', ['« Bonjour Madame / Monsieur, excusez-moi de vous déranger… »', 'Hello, I am sorry to disturb you…']],
        [['« Je suis employé(e), agent, responsable, vendeur, réceptionniste »', 'an employee, an official, a manager, a salesperson, a receptionist'], '**Vous**, formal', ['« Bonjour Monsieur, je me permets de vous contacter au sujet de… »', 'Hello, I am contacting you about…']],
        [['Doute', 'when in doubt'], '**Vous**', ['Le vouvoiement n’est jamais une faute ; le mélange tu/vous en est une.', 'Saying vous is never a mistake. Mixing the two is one.']],
      ] },
    ],
  },
  {
    id: 'ask-tu-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-tu', kind: 'pick', same: true, title: '“Tu” or “vous”?', how: 'Read the beginning of the prompt, and decide at once.',
        cards: [
          { front: '« Je suis votre ami. Je reviens du Québec. »', why: 'A friend: *tu*, even though the examiner says *votre*.', ok: 0 },
          { front: '« Je suis votre voisine. Vous venez d’arriver. »', why: 'A neighbour you do not know yet: *vous*.', ok: 1 },
          { front: '« Je suis vendeur dans un magasin de vélos. »', why: 'A salesperson: *vous*, and rather formal.', ok: 1 },
          { front: '« Je suis une amie francophone. Vous cherchez un cadeau. »', why: '*Une amie*: *tu*.', ok: 0 },
          { front: '« Je suis votre collègue. C’est votre premier jour. »', why: 'A colleague on the first day: *vous*. It is never a mistake.', ok: 1 },
          { front: '« Je suis le père d’un élève de la classe de votre fille. »', why: 'A parent you meet at school: *vous*.', ok: 1 },
          { front: '« Je suis votre meilleur ami. J’organise une fête. »', why: 'A close friend: *tu*.', ok: 0 },
          { front: '« Je suis agent dans une gare. »', why: 'An official: *vous*.', ok: 1 },
        ].map(c => ({ ...c, options: ['Tu', 'Vous'] })),
      } },
    ],
  },
  {
    id: 'ask-open', chapter, blocks: [
      { k: 'head', kicker: 'Deux introductions modèles', text: 'Two openings to know by heart' },
      { k: 'p', text: 'Greet, introduce yourself, give your situation in one sentence, ask for permission. Put your own situation in the box.' },
      opening(0), opening(1),
    ],
  },
  {
    id: 'ask-open-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-open', kind: 'steps', title: 'The first twenty seconds', how: 'Karim calls a language school. Touch his sentences in the right order.',
        lines: [
          { text: 'Bonjour Madame,', why: 'The greeting comes first.' },
          { text: 'excusez-moi de vous déranger.', why: 'One polite sentence, and you already have the right register.' },
          { text: 'Je m’appelle Karim Diallo,', why: 'He introduces himself.' },
          { text: 'je viens d’arriver au Canada.', why: 'One detail about him, and one only.' },
          { text: 'Je cherche un cours de français le soir.', why: 'The situation, in one sentence.' },
          { text: 'On m’a dit que vous pourriez me renseigner.', why: 'The reason why he asks her, with a polite conditional.' },
          { text: 'Est-ce que je peux vous poser quelques questions ?', why: 'He asks for permission. She will say yes, and the scene begins.' },
        ],
      } },
    ],
  },
  {
    id: 'ask-forms', chapter, blocks: [
      { k: 'head', kicker: 'Varier la forme des questions', text: 'Eight ways to ask' },
      { k: 'p', text: 'The examiner rewards variety. Never start three questions in a row with *est-ce que*.' },
      { k: 'grid', cols: ['Form', 'Level', 'Example'], widths: '1fr 3.9em 1.55fr', rows: FORMS.map(([a, level, b]): Cell[] => [a, level, b]) },
    ],
  },
  {
    id: 'ask-forms-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-forms', kind: 'pick', same: true, title: 'Name the form', how: 'Which way of asking is it?',
        cards: [
          { front: 'Peut-on payer par carte ?', why: 'The verb comes before its subject: *peut-on*.', ok: 1 },
          { front: 'J’aimerais savoir où se trouve l’accueil.', why: '*J’aimerais savoir où*… No question mark: it is an indirect question.', ok: 2 },
          { front: 'C’est ouvert le lundi ?', why: 'A normal sentence. Only the voice goes up.', ok: 0 },
          { front: 'Auriez-vous une brochure ?', why: 'The conditional, *auriez*, for politeness.', ok: 3 },
          { front: 'Et si je perdais ma carte, que se passerait-il ?', why: '*Si* + imparfait, then the conditional: a hypothesis, level C1.', ok: 4 },
          { front: 'Je me demande s’il reste des places.', why: '*Je me demande si*: an indirect question.', ok: 2 },
          { front: 'Le cours commence-t-il à l’heure ?', why: '*Commence-t-il*: an inversion, with a *t* between two vowels.', ok: 1 },
          { front: 'Vous pourriez me montrer la salle ?', why: '*Pourriez*: a polite conditional, even without an inversion.', ok: 3 },
        ].map(c => ({ ...c, options: ['Intonation', 'Inversion', 'Question indirecte', 'Conditionnel de politesse', 'Hypothèse'] })),
      } },
    ],
  },
  {
    id: 'ask-turn', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-turn', kind: 'type', title: 'Away with “est-ce que”', how: 'Ask the same question with an inversion. Write the verb and its subject.',
        items: [
          { q: 'Est-ce que vous acceptez les chiens ? · ___ les chiens ?', verb: 'vous acceptez', answers: ['Acceptez-vous'], why: 'Verb, hyphen, *vous*.' },
          { q: 'Est-ce qu’il y a un ascenseur ? · ___ un ascenseur ?', verb: 'il y a', answers: ['Y a-t-il'], why: '*Il y a* becomes *y a-t-il*, with a *t* between the vowels.' },
          { q: 'Est-ce qu’il faut s’inscrire ? · ___ s’inscrire ?', verb: 'il faut', answers: ['Faut-il'], why: '*Faut-il* + infinitive. No extra *t*: *faut* has one already.' },
          { q: 'Est-ce qu’on peut visiter ? · ___ visiter ?', verb: 'on peut', answers: ['Peut-on'], why: '*Peut-on*: the most useful inversion of all.' },
          { q: 'Est-ce que c’est loin ? · ___ loin ?', verb: 'c’est', answers: ['Est-ce'], why: '*C’est* turns into *est-ce*.' },
          { q: 'Est-ce que vous avez une adresse ? · ___ une adresse ?', verb: 'vous avez', answers: ['Avez-vous'], why: '*Avez-vous*. More polite still: *auriez-vous*.' },
        ],
      } },
    ],
  },
  {
    id: 'ask-subj', chapter, blocks: [
      { k: 'head', kicker: 'Le subjonctif', text: 'One or two questions are enough' },
      { k: 'p', text: 'One or two questions in the subjunctive show a B2 level. Learn five openings: the verb that follows is always in the subjunctive.' },
      { k: 'grid', cols: ['The question starts with…', 'Example'], widths: '1fr 1.2fr', rows: [
        [['Faut-il que… ? (avec *tu* : Il faut que… ?)', 'is it necessary that…?'], ['Faut-il que je **prenne** rendez-vous ?', 'Do I have to make an appointment?']],
        [['Est-il nécessaire que… ?', 'is it necessary that…?'], ['Est-il nécessaire que je **sois** présent(e) ?', 'Do I need to be there?']],
        [['Est-il possible que… ?', 'is it possible that…?'], ['Est-il possible que je **paie** en deux fois ?', 'Can I pay in two instalments?']],
        [['Voulez-vous que… ? · Préférez-vous que… ?', 'do you want… to? · do you prefer… to?'], ['Voulez-vous que je vous **envoie** mes documents ?', 'Do you want me to send you my documents?']],
        [['Il vaut mieux que… ?', 'is it better that…?'], ['Il vaut mieux que je **vienne** le matin ou l’après-midi ?', 'Is it better if I come in the morning or in the afternoon?']],
      ] },
    ],
  },
  {
    id: 'ask-verbs', chapter, blocks: [
      { k: 'head', text: 'The ten most useful verbs' },
      { k: 'table', cols: ['Infinitif', 'Subjonctif', 'Infinitif', 'Subjonctif'], ink: 't2', rows: [
        ['être', 'que je |sois', 'venir', 'que je |vienne'], ['avoir', 'que |j’aie', 'prendre', 'que je |prenne'], ['faire', 'que je |fasse', 'payer', 'que je |paie'],
        ['aller', 'que |j’aille', 'fournir', 'que je |fournisse'], ['pouvoir', 'que je |puisse', 'envoyer', 'que |j’envoie'],
      ] },
      { k: 'p', text: 'The first five are irregular: learn them. For most of the others, start from *ils* in the present, and take the ending off.' },
      { k: 'lines', rows: [['Ils prennent → que je **prenne**', 'they take'], ['Ils envoient → que j’**envoie**', 'they send'], ['Ils choisissent → que je **choisisse**', 'they choose']] },
    ],
  },
  {
    id: 'ask-subj-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-subj', kind: 'type', title: 'Ask in the subjunctive', how: 'Write the verb in the subjunctive.',
        items: [
          { q: 'Faut-il que je ___ une demande écrite ?', verb: 'faire', answers: ['fasse'], why: '*Faire* is irregular: *que je fasse*.' },
          { q: 'Est-il possible que je ___ avec un ami ?', verb: 'venir', answers: ['vienne'], why: '*Ils viennent*, so *que je vienne*.' },
          { q: 'Voulez-vous que je ___ tout de suite ?', verb: 'payer', answers: ['paie', 'paye'], why: '*Que je paie*, or *que je paye*: both are correct.' },
          { q: 'Est-il nécessaire que j’___ un permis ?', verb: 'avoir', answers: ['aie'], why: '*Avoir* is irregular: *que j’aie*.' },
          { q: 'Il vaut mieux que j’y ___ le matin ?', verb: 'aller', answers: ['aille'], why: '*Aller* is irregular: *que j’aille*.' },
          { q: 'Préférez-vous que je ___ une photo ?', verb: 'fournir', answers: ['fournisse'], why: '*Ils fournissent*, so *que je fournisse*.' },
          { q: 'Faut-il que je ___ à l’heure exacte ?', verb: 'être', answers: ['sois'], why: '*Être* is irregular: *que je sois*.' },
          { q: 'Est-il possible que je ___ la place d’un ami ?', verb: 'prendre', answers: ['prenne'], why: '*Ils prennent*, so *que je prenne*.' },
        ],
      } },
    ],
  },
  {
    id: 'ask-seven', chapter, blocks: [
      { k: 'head', kicker: 'La grille QQOQCCP', text: 'Seven words, dozens of questions' },
      { k: 'p', text: 'While you prepare, run through these seven words. You will never be short of questions.' },
      { k: 'grid', cols: ['Keyword', 'What you are looking for', 'The question'], widths: '5.4em 1fr 1.35fr', rows: SEVEN.map((r): Cell[] => [[`**${r[0][0]}**`, r[0][1]], r[1], r[2]]) },
    ],
  },
  {
    id: 'ask-seven-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-seven', kind: 'pick', same: true, title: 'Which question was it?', how: 'Here is the answer. Which of the seven words was in the question?',
        cards: [
          { front: '« Le samedi, de dix heures à midi. »', why: 'A day and times: *quand*. *Le cours a lieu quand ?*', ok: 3 },
          { front: '« Quarante dollars par mois. »', why: 'A price: *combien*.', ok: 5 },
          { front: '« Juste derrière la bibliothèque. »', why: 'A place: *où*.', ok: 2 },
          { front: '« Vous remplissez le formulaire, puis on vous appelle. »', why: 'The steps to take: *comment*. *Comment se passe l’inscription ?*', ok: 4 },
          { front: '« Une infirmière et deux bénévoles. »', why: 'People: *qui*. *Qui s’occupe des malades ?*', ok: 1 },
          { front: '« Parce qu’elle est plus calme en hiver. »', why: '*Parce que* answers *pourquoi*.', ok: 6 },
          { front: '« Des jeux, un goûter et un petit concert. »', why: 'The programme: *quoi*. *En quoi consiste la fête ?*', ok: 0 },
        ].map(c => ({ ...c, options: ['Quoi', 'Qui', 'Où', 'Quand', 'Comment', 'Combien', 'Pourquoi'] })),
      } },
    ],
  },
  {
    id: 'ask-react', chapter, blocks: [
      { k: 'head', kicker: 'Réagir et relancer', text: 'What makes the difference' },
      { k: 'p', text: 'Aim for a real conversation, not a questionnaire: a word on the answer, then your next question.' },
      { k: 'grid', cols: ['To…', 'Say…'], widths: '1fr 1.9fr', rows: REACT.map((r): Cell[] => [r[0], r[1]]) },
      { k: 'sub', text: 'And to end well', note: 'Clôturer avec élégance' },
      { k: 'lines', rows: [
        ['Merci beaucoup pour toutes ces informations, c’est très clair. Je vais y réfléchir et je reviendrai vers vous. Bonne journée !', 'Formal. Thank you very much for all this information, it is very clear. I will think about it and get back to you. Have a nice day!'],
        ['Merci, tu m’aides vraiment ! Je te tiens au courant. On s’appelle ce week-end ?', 'Informal. Thanks, you are really helping me! I will keep you posted. Shall we call each other this weekend?'],
      ] },
    ],
  },
  {
    id: 'ask-react-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-react', kind: 'match', wide: true, en: true, title: 'What is it for?', how: 'Touch a sentence, then what it does in the conversation.', start: 'Start with a French sentence, on the left.',
        pairs: [
          { left: 'Très bien, c’est noté.', right: 'You show that you are listening.', why: 'Short, polite, and it gives you time to find the next question.' },
          { left: 'Qu’entendez-vous par « dépôt » ?', right: 'You ask what a word means.', why: '*Qu’entendez-vous par*: what do you mean by.' },
          { left: 'Justement, à ce propos…', right: 'You build on the answer.', why: '*À ce propos*: about that. Your question will follow from what was said.' },
          { left: 'Pardon, pourriez-vous répéter ?', right: 'You did not hear.', why: 'It costs you no points: guessing wrong would.' },
          { left: 'Je ne suis libre que le soir : est-ce possible ?', right: 'You mention a constraint.', why: 'Your situation, then a question. The scene becomes real.' },
          { left: 'Selon vous, laquelle est la meilleure ?', right: 'You ask for an opinion.', why: 'An open question: the examiner has to explain.' },
        ],
      } },
    ],
  },
  {
    id: 'ask-traps', chapter, blocks: [
      { k: 'head', kicker: 'Les 7 pièges à éviter', text: 'Seven traps' },
      { k: 'points', mark: 'cross', items: [
        { t: '*Parler de soi au lieu de poser des questions.*', d: 'Talking about yourself instead of asking questions.' },
        { t: '*Poser toutes les questions d’un coup sans écouter les réponses.*', d: 'Firing off all your questions without listening to the answers.' },
        { t: '*Mélanger tu et vous.*', d: 'Mixing *tu* and *vous*.' },
        { t: '*N’utiliser que des questions fermées (réponse oui/non).*', d: 'Asking only yes or no questions.' },
        { t: '*Répéter la même structure (« Est-ce que… » en boucle).*', d: 'Repeating the same structure.' },
        { t: '*S’arrêter avant la fin : l’examinateur coupe, pas vous.*', d: 'Stopping too early: the examiner ends the scene, not you.' },
        { t: '*Sortir du rôle (« C’est bon ? », « J’ai fini ? »).*', d: 'Stepping out of your role.' },
      ] },
    ],
  },
  {
    id: 'ask-traps-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'ask-traps', kind: 'pick', same: true, title: 'Caught in a trap', how: 'What went wrong?',
        cards: [
          { front: '« C’est cher ? C’est loin ? C’est ouvert ? C’est grand ? »', why: 'Every answer is *oui* or *non*. Try *combien, où, quand, comment*.', ok: 3 },
          { front: '« Bonjour Monsieur. Tu peux m’aider ? »', why: '*Monsieur* goes with *vous*: *Pourriez-vous m’aider ?*', ok: 2 },
          { front: '« Moi, dans mon pays, j’étais professeur, et j’adorais ça… »', why: 'One sentence about you is enough. You are there to ask.', ok: 0 },
          { front: '« J’ai fini. C’était bien ? »', why: 'You are no longer a customer or a neighbour. End with *Merci, bonne journée !*', ok: 6 },
          { front: '« Est-ce que c’est loin ? Est-ce que ça coûte cher ? Est-ce que… »', why: 'Three times the same opening. *Combien ça coûte ? Faut-il réserver ?*', ok: 4 },
          { front: '« La carte coûte 97 dollars. » « Et combien coûte la carte ? »', why: 'The examiner has just said it. Listen, react, then ask.', ok: 1 },
          { front: '« Merci, au revoir », after one minute and a half.', why: 'There are two minutes left, and as many points. Take a question from your reserve.', ok: 5 },
        ].map(c => ({ ...c, options: ['Parler de soi', 'Ne pas écouter', 'Mélanger tu et vous', 'Questions fermées', 'Même structure', 'S’arrêter trop tôt', 'Sortir du rôle'] })),
      } },
    ],
  },
  {
    id: 'ask-done', chapter, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'To remember' },
      { k: 'keep', items: [
        'Four stages: open, general, precise, close.',
        'Ten to fifteen questions, and never the same form three times in a row.',
        'React to every answer before the next question.',
        'One or two questions in the subjunctive.',
        '*Tu* or *vous*: choose, and keep it to the end.',
      ] },
      { k: 'done', chapter },
    ],
  },
];
