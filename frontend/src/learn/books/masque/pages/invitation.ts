// 1. L’invitation: the twelve false friends that everybody falls for.
import { back, by, chapter, clue, ex, fin, h, letter, nb, open, p, s, scene, signs, steps, text, unmask, w, words } from './make';

export const invitation = chapter('invitation',
  open('Olive a lu l’invitation deux fois, et elle a tout compris de travers.', 'Olive has read the invitation twice, and has got it all wrong.', [
    'Twelve words that everybody falls for: *actuellement, assister, attendre*…',
    'How to unmask a word: three signs, three questions',
    'What French says instead: *en fait, aider, l’argent*',
  ]),
  letter('lettre', {
    top: 'Bal masqué', name: 'Barnabé Vraisemblable',
    lines: [
      'vous prie de lui faire l’honneur d’[assister à son bal|assist with his ball|attend his ball|smile],',
      'samedi, à vingt heures, en son [hôtel particulier|own private hotel|private mansion: nobody sleeps there but the family|calm].',
      '[Un car|A car|A coach|calm] [vous attendra|will attend you|will be waiting for you|calm] devant la [librairie|library|bookshop|doubt].',
      '[Restez donc|Do rest|Do stay|laugh] jusqu’à minuit !',
    ],
    ps: 'P.-S. Mon cuisinier est [actuellement|actually|at the moment|oh] très [sensible|sensible|sensitive|oh]. Soyez gentils avec lui.',
    listen: s('Barnabé Vraisemblable vous prie de lui faire l’honneur d’assister à son bal.', 'Barnabé Vraisemblable requests the honour of your company at his ball.', 'm2'),
    ask: 'Touch the words in pink, and you will see why Olive has packed a suitcase, an apron and a pillow.',
  }),
  ex('lettre', 'unpack', { kind: 'match', title: 'What does the letter say?', how: 'Tie the French of the invitation to what it really means.', en: true, start: 'Start on the left. Olive is reading over your shoulder.', pairs: [
    { left: 'assister au bal', right: 'to go to the ball', why: '*Assister **à***: to be there. Nobody asks her to work.' },
    { left: 'un hôtel particulier', right: 'a private mansion', why: 'A large town house. The suitcase can go home.' },
    { left: 'un car', right: 'a coach', why: '*Un car*, short for *autocar*. A car is *une voiture*.' },
    { left: 'attendre quelqu’un', right: 'to wait for someone', why: 'The coach waits: *il attend les invités*.' },
    { left: 'la librairie', right: 'the bookshop', why: 'Books are sold there. One borrows them from *la bibliothèque*.' },
    { left: 'rester jusqu’à minuit', right: 'to stay until midnight', why: '*Rester*: not to leave. No pillow needed.' },
  ] }),
  words('mots-1',
    w('actuellement', 'actuellement', 'actually', 'at the moment, these days', s('Elle habite **actuellement** à Lyon.', 'She’s living in Lyon at the moment.'), 'actually', 'en fait', s('**En fait**, je ne suis pas invitée.', 'Actually, I’m not invited.'), 'The family is about today: *le prix actuel*, the present price; *l’actualité*, what is in the news.', { v: 'm' }),
    w('librairie', 'une librairie', 'a library', 'a bookshop', s('J’ai acheté ce roman à la **librairie**.', 'I bought this novel at the bookshop.', 'm'), 'a library', 'une bibliothèque', s('Je l’ai emprunté à la **bibliothèque**.', 'I borrowed it from the library.', 'm'), '*Une bibliothèque* is also the bookcase in your living room.')),
  words('mots-2',
    w('assister', 'assister à', 'to assist', 'to attend, to be present', s('Nous avons **assisté à** un très beau concert.', 'We went to a very fine concert.'), 'to assist', 'aider', s('Je peux vous **aider** ?', 'Can I help you?', 'f2'), 'The little *à* does it all. Without it, in formal French, *assister quelqu’un* does mean to assist someone.', { v: 'm', kind: 'half' }),
    w('attendre', 'attendre', 'to attend', 'to wait, to wait for', s('J’**attends** le bus depuis vingt minutes.', 'I’ve been waiting for the bus for twenty minutes.'), 'to attend', 'assister à', s('Elle **assiste à** toutes les réunions.', 'She attends all the meetings.', 'm'), '*For* is already in the verb: *j’attends Paul*, I’m waiting for Paul.')),
  ex('verbes', 'bus', { kind: 'choose', title: 'Three verbs in a chain', how: 'Waiting, being there, helping: which verb is it?', items: [
    { q: 'Chut ! Nous ___ à une répétition.', fr: true, options: [
      { text: 'attendons', why: 'One waits **for** something, and *attendre* takes no *à* here.' }, { text: 'assistons', ok: true, why: '*Assister à* : they are in the room, and they watch.' }, { text: 'aidons', why: 'They say *chut !* and keep still: nobody has asked them to help.' }] },
    { q: 'Tu peux m’___ à porter la valise ?', fr: true, options: [
      { text: 'aider', ok: true, why: 'To give a hand: *aider quelqu’un à* + verb.' }, { text: 'attendre', why: '*M’attendre* : to wait for me. The suitcase would stay on the floor.' }, { text: 'assister', why: 'Much too formal for a suitcase, and one does not say it with *à* + verb.' }] },
    { q: 'Olive ___ le car devant la librairie.', fr: true, options: [
      { text: 'assiste', why: 'It would need *à*, and a show: a coach is not one.' }, { text: 'aide', why: 'She does not help the coach, which is bigger than she is.' }, { text: 'attend', ok: true, why: '*Attendre le car* : to wait for the coach.' }] },
    { q: 'Deux cents personnes ont ___ au mariage.', fr: true, options: [
      { text: 'assisté', ok: true, why: '*Assister au mariage* : to be at the wedding.' }, { text: 'attendu', why: '*Attendre le mariage*, without *à*, is to wait for it.' }, { text: 'aidé', why: 'Two hundred helpers would be in the way. They were the guests.' }] },
    { q: 'Ne m’___ pas, je rentrerai tard.', fr: true, options: [
      { text: 'assistez', why: 'Nobody is being assisted here.' }, { text: 'attendez', ok: true, why: '*Ne m’attendez pas* : don’t wait up for me.' }, { text: 'aidez', why: 'Coming home late, one needs no help. Usually.' }] },
  ] }),
  text('methode', undefined, h('How to unmask a word'),
    p('English took thousands of words from French, and then the two languages went their own ways. Most are still true friends. The others wear a mask, and this book has three signs for them.'),
    signs,
    p('Three questions to ask before you trust a word:'),
    steps('**Does the sentence still make sense?** *J’attends le bus*: nobody attends a bus.', '**What is around it?** An article, an *à*, an *-e* can change everything.', '**And the other way round?** Learn both halves: *une librairie*, and how to say library.'),
    nb('A false friend is learned in pairs, like shoes.')),
  scene('porte', { fr: 'À la porte', en: 'Eight o’clock. Olive has come to work, Fatou keeps the door.', pic: 'porte', lines: [
    by('fatou', 'Bonsoir, madame ! Vous êtes invitée ?', 'Good evening, madam! Are you invited?', 'smile'),
    by('olive', 'Oui, je viens assister monsieur Vraisemblable. J’ai apporté mon tablier.', 'Yes, I’ve come to assist Mr Vraisemblable. I’ve brought my apron.', 'smile'),
    by('fatou', 'Votre tablier ? Mais vous assistez **au** bal ! Il vous attend pour danser.', 'Your apron? But you’re attending the ball! He’s waiting to dance with you.', 'doubt'),
    by('olive', 'Ah… Et ma valise ? C’est bien un hôtel, ici ?', 'Oh… And my suitcase? This is a hotel, isn’t it?', 'oh'),
    by('fatou', 'Un hôtel **particulier**. Personne n’y dort, à part le chat.', 'A private mansion. Nobody sleeps here, except the cat.', 'laugh'),
    by('olive', 'Quelle journée ! Je peux rester quand même ?', 'What a day! Can I stay all the same?', 'doubt'),
    by('fatou', 'Bien sûr. Vous avez de la chance : il me reste un masque.', 'Of course. You’re in luck: I have one mask left.', 'smile'),
  ] }),
  words('mots-3',
    w('rester', 'rester', 'to rest', 'to stay', s('Je suis **resté** deux jours à Nice.', 'I stayed in Nice for two days.', 'm'), 'to rest', 'se reposer', s('**Repose-toi** un peu !', 'Have a little rest!'), 'With *être* in the past: *elle est restée*. And *il reste du café*: there is some coffee left.'),
    w('demander', 'demander', 'to demand', 'to ask, to ask for', s('Je peux te **demander** un service ?', 'Can I ask you a favour?'), 'to demand', 'exiger', s('Elle **exige** une réponse.', 'She demands an answer.', 'm'), 'Things do demand: *demander du temps*, to demand time. For a question: *poser une question*.', { v: 'm', kind: 'half' })),
  words('mots-4',
    w('blesser', 'blesser', 'to bless', 'to injure, to hurt', s('Il s’est **blessé** au pied.', 'He has injured his foot.'), 'to bless', 'bénir', s('Le prêtre **bénit** les mariés.', 'The priest blesses the bride and groom.', 'm'), 'Words can do it too: *sa remarque m’a blessée*. And to someone who sneezes, one says *À vos souhaits !*', { v: 'm' }),
    w('journee', 'une journée', 'a journey', 'a day, from morning to evening', s('Quelle belle **journée** !', 'What a lovely day!'), 'a journey', 'un voyage, un trajet', s('Le **trajet** dure deux heures.', 'The journey takes two hours.', 'm'), '*Un voyage* is the whole adventure, *un trajet* only the way from A to B.')),
  ex('journee', 'goal', { kind: 'pick', title: 'What has happened to them?', how: 'Read the French, not the English behind it.', enOptions: true, cards: [
    { front: 'Le gardien de but s’est blessé.', options: ['The goalkeeper crossed himself.', 'The goalkeeper is injured.', 'The goalkeeper was lucky.'], ok: 1, why: '*Se blesser*: to injure oneself. Off he goes on a stretcher.' },
    { front: 'Nous sommes restés à la maison.', options: ['We had a rest at home.', 'We went home.', 'We stayed at home.'], ok: 2, why: '*Rester*: to stay. Did they rest? Nobody knows.' },
    { front: 'Il m’a demandé l’heure.', options: ['He asked me the time.', 'He insisted that I should be on time.', 'He kept me for an hour.'], ok: 0, why: '*Demander l’heure*: to ask what time it is. A very polite man.' },
    { front: 'J’ai passé la journée dans le train.', options: ['I spent the day on the train.', 'I enjoyed the journey by train.', 'I missed the train that day.'], ok: 0, why: '*La journée*: the whole day. The journey was *le trajet*.' },
    { front: 'Ses mots m’ont blessée.', options: ['She gave me her blessing.', 'Her words made me laugh.', 'Her words hurt me.'], ok: 2, why: '*Blesser* is also for the heart.' },
    { front: 'Reste avec moi !', options: ['Have a rest, like me!', 'Stay with me!', 'Leave me the rest!'], ok: 1, why: '*Reste !* : stay! For a rest, one says *repose-toi !*' },
  ] }),
  words('mots-5',
    w('monnaie', 'la monnaie', 'money', 'change, coins', s('Vous avez la **monnaie** de vingt euros ?', 'Have you got change for twenty euros?', 'm'), 'money', 'l’argent', s('Je n’ai pas d’**argent** sur moi.', 'I have no money on me.'), 'It is also a currency: *la monnaie du Japon est le yen*.'),
    w('chance', 'la chance', 'a chance', 'luck', s('Tu as vraiment de la **chance** !', 'You’re really lucky!'), 'a chance, an opportunity', 'une occasion', s('C’est l’**occasion** ou jamais !', 'It’s now or never!', 'm'), 'In the plural, the two languages meet: *ses chances de gagner*, his chances of winning.', { v: 'm', kind: 'half' })),
  words('mots-6',
    w('sensible', 'sensible', 'sensible', 'sensitive', s('Elle est très **sensible** au bruit.', 'She’s very sensitive to noise.', 'm'), 'sensible', 'raisonnable', s('Sois **raisonnable** !', 'Be sensible!'), '*Un sujet sensible* needs care, as a sensitive subject does. *Une différence sensible* is one that can be felt.'),
    w('deception', 'une déception', 'a deception', 'a disappointment', s('Ce restaurant est une vraie **déception**.', 'This restaurant is a real disappointment.', 'm'), 'a deception', 'une tromperie', s('La **tromperie** a duré dix ans.', 'The deception lasted ten years.'), 'The verb is *décevoir*, to disappoint: *je suis déçue*, says Olive; *je suis déçu*, says Barnabé.')),
  ex('caractere', 'faces', { kind: 'choose', title: 'Look behind the English', how: 'What does the French sentence say?', items: [
    { q: '« Tu n’as pas eu de chance. »', options: [
      { text: 'You never had the opportunity.', why: 'That would be *tu n’en as pas eu l’occasion*.' }, { text: 'You were unlucky.', ok: true, why: '*Avoir de la chance*: to be lucky. Here, the contrary.' }, { text: 'You didn’t take the risk.', why: 'To risk is *prendre le risque*.' }] },
    { q: '« Gardez la monnaie. »', options: [
      { text: 'Keep the change.', ok: true, why: 'Said to a taxi driver, or to a waiter.' }, { text: 'Look after your money.', why: 'Money is *l’argent*: *surveillez votre argent*.' }, { text: 'Save up for later.', why: 'To save money is *faire des économies*.' }] },
    { q: '« Mon frère est quelqu’un de sensible. »', options: [
      { text: 'My brother has his feet on the ground.', why: 'That brother is *raisonnable*.' }, { text: 'My brother is somebody important.', why: 'That would be *quelqu’un d’important*.' }, { text: 'My brother is easily moved.', ok: true, why: '*Sensible*: he feels things strongly, he cries at weddings.' }] },
    { q: '« Quelle déception ! »', options: [
      { text: 'What a dirty trick!', why: 'A trick, a deception, is *une tromperie*.' }, { text: 'How disappointing!', ok: true, why: '*Une déception*: one expected something better.' }, { text: 'What a surprise!', why: '*Quelle surprise !* That one is a true friend.' }] },
  ] }),
  back('retour', { fr: 'L’autre moitié', en: 'You wanted to say library, to rest, money? Here is the French that you need. Draw the curtains, and find it again.', rows: [
    ['actually', 'en fait'], ['a library', 'une bibliothèque'], ['to assist, to help', 'aider'], ['to attend a meeting', 'assister à une réunion'], ['to rest', 'se reposer'],
    ['to demand', 'exiger'], ['a journey', 'un voyage, un trajet'], ['money', 'l’argent'], ['a chance, an opportunity', 'une occasion'], ['sensible', 'raisonnable'],
  ] }),
  ex('retour', 'pig', { kind: 'type', title: 'Say it in French', how: 'The English word is in brackets. Mind the mask.', items: [
    { q: 'J’ai rendu les livres à la ___.', verb: 'library', answers: ['bibliothèque', 'médiathèque'], why: 'One gives books back to *la bibliothèque*. *La librairie* sells them.' },
    { q: 'Je suis fatigué, je vais me ___.', verb: 'to rest', answers: ['reposer'], why: '*Se reposer*. *Rester* would be to stay.' },
    { q: 'Il n’a plus d’___ à la banque.', verb: 'money', answers: ['argent'], why: '*L’argent*. *La monnaie* jingles in your pocket.' },
    { q: 'Sois ___, prends un parapluie !', verb: 'sensible', answers: ['raisonnable', 'sensé', 'sensée'], why: '*Raisonnable*: one who listens to reason.' },
    { q: 'En ___, le bal commence à huit heures.', verb: 'actually', answers: ['fait', 'réalité', 'vérité'], why: '*En fait* corrects what has just been said. *En réalité* does too.' },
    { q: 'Le ___ en train dure trois heures.', verb: 'journey', answers: ['trajet', 'voyage'], why: '*Le trajet*, or *le voyage*. *La journée* is the day itself, from morning to evening.' },
  ] }),
  ex('brouillon', 'draft', { kind: 'spot', title: 'Olive’s first draft', how: 'Four words are wearing a mask. Touch them.', mistakes: 4, miss: 'Four words say what English says, not what Olive means.', text: [
    'Cher Barnabé,',
    'J’ai passé une très belle (soirée|*Une soirée*, like *une journée*, is a length of time: the whole evening. Quite right.) chez vous. On m’a prise pour une danseuse. [Actuellement=>En fait|To put things right, French says *en fait*. *Actuellement* is only about now.], je suis journaliste.',
    'Je suis une personne très [sensible=>raisonnable|She keeps an eye on what she spends: *raisonnable*. *Sensible*, she would cry over the bill.] : je ne dépense jamais trop. Mais ce mois-ci, je n’ai plus [de monnaie=>d’argent|In a bank there is *de l’argent*. *La monnaie* is the coins in her pocket.] à la banque. Votre bal, lui, était gratuit : quelle (chance|*La chance* is luck, and she was lucky.) !',
    'J’ai emprunté un roman sur les masques à la [librairie=>bibliothèque|One borrows from *la bibliothèque*, and one buys at *la librairie*.]. J’(attends|*Attendre une réponse*: to wait for an answer. Quite right.) votre réponse.',
  ] }),
  unmask('Bas les masques !', 'The mask says one thing, the sentence another. Which meaning is the true one?', [
    { id: 'attendre', like: 'to attend', q: 'Attendez-moi, j’arrive !', options: ['Attend to me!', 'Wait for me!', 'Come with me!'], ok: 1, why: '*Attendre quelqu’un*: to wait for someone.', say: s('Attendez-moi, j’arrive !', 'Wait for me, I’m coming!', 'm') },
    { id: 'chance', like: 'a chance', q: 'Bonne chance !', options: ['Good luck!', 'A fine opportunity!', 'Take a chance!'], ok: 0, why: '*La chance*: luck.', say: s('Bonne chance !', 'Good luck!') },
    { id: 'librairie', like: 'a library', q: 'La librairie ferme à dix-neuf heures.', options: ['The library closes at seven.', 'The reading room closes at seven.', 'The bookshop closes at seven.'], ok: 2, why: '*Une librairie* sells books.', say: s('La librairie ferme à dix-neuf heures.', 'The bookshop closes at seven.', 'm') },
    { id: 'blesser', like: 'to bless', q: 'Personne n’a été blessé.', options: ['Nobody was hurt.', 'Nobody was blessed.', 'Nobody was to blame.'], ok: 0, why: '*Blesser*: to injure. It is good news.', say: s('Personne n’a été blessé.', 'Nobody was hurt.') },
    { id: 'demander', like: 'to demand', q: 'Demande à ta mère.', options: ['Order your mother about.', 'Thank your mother.', 'Ask your mother.'], ok: 2, why: '*Demander **à** quelqu’un*: to ask someone.', say: s('Demande à ta mère.', 'Ask your mother.', 'm') },
    { id: 'monnaie', like: 'money', q: 'Je n’ai pas de monnaie.', options: ['I’m penniless.', 'I have no change.', 'I have no bank account.'], ok: 1, why: 'There may be a big banknote in that pocket: only the coins are missing.', say: s('Je n’ai pas de monnaie.', 'I have no change.') },
    { id: 'rester', like: 'to rest', q: 'Il ne reste plus rien.', options: ['Nobody is resting.', 'There is nothing left.', 'He is staying for nothing.'], ok: 1, why: '*Il reste*: there is… left. The buffet is empty.', say: s('Il ne reste plus rien.', 'There’s nothing left.', 'm') },
    { id: 'sensible', like: 'sensible', q: 'J’ai la peau sensible.', options: ['My skin is sensitive.', 'I’m a practical person.', 'My skin looks healthy.'], ok: 0, why: '*Sensible*: sensitive. A practical person is *raisonnable*.', say: s('J’ai la peau sensible.', 'My skin is sensitive.') },
    { id: 'journee', like: 'a journey', q: 'Bonne journée !', options: ['Have a good trip!', 'Have a good holiday!', 'Have a nice day!'], ok: 2, why: 'For a trip: *bon voyage !*', say: s('Bonne journée !', 'Have a nice day!', 'f2') },
    { id: 'actuellement', like: 'actually', q: 'Il est actuellement au Québec.', options: ['He is in Québec right now.', 'He is actually from Québec.', 'In fact he lives in Québec.'], ok: 0, why: '*Actuellement*: at this moment.', say: s('Il est actuellement au Québec.', 'He’s in Québec right now.', 'm') },
  ]),
  ex('ordre', 'post', { kind: 'order', title: 'Olive writes home', how: 'Touch the words in the right order.', items: [
    { words: ['J’ai', 'assisté', 'à', 'un', 'grand', 'bal'], en: 'I went to a grand ball', why: '*Assister* takes *à*, and its past is made with *avoir*.' },
    { words: ['Je', 'suis', 'restée', 'jusqu’à', 'minuit'], en: 'I stayed until midnight', why: '*Rester* goes with *être*. Olive is a woman: *restée*.' },
    { words: ['On', 'm’a', 'demandé', 'mon', 'nom'], en: 'They asked me my name', why: '*Demander* asks, and asks politely. Nobody demanded anything.' },
    { words: ['Il', 'cherchait', 'de', 'la', 'monnaie'], en: 'He was looking for some change', why: '*De la monnaie*: one does not count it.' },
  ] }),
  clue('First clue', 'Somebody is moving the labels of the house. Fatou has seen a shadow, by the door.', {
    who: 'fatou', line: s('Le voleur est resté debout, près de la porte.', '', 'f2'),
    options: ['The thief rested for a moment by the door.', 'The thief remained standing by the door.', 'The thief stayed until the end, by the door.'], ok: 1,
    why: '*Rester debout*: to remain standing. *Debout* is on your feet; a debut is *un début*.',
    out: 'theiere', gone: [], ask: 'So one of the eight guests is not the thief. Touch the one who can go.',
    proof: 'Mme Théière has not left her chair: she cannot be the thief. Seven are left.',
  }),
  fin,
);
