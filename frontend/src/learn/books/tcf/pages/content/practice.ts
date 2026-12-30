// One exercise written for each topic, on a new text: nothing here comes from
// the model answer, which has its own exercise (chapters/topics.ts).
import type { Exercise } from '../../../inside/types';

type Pick = Extract<Exercise, { kind: 'pick' }>;
/** « Who says it? »: [what is said, 0 the first author, 1 the second, 2 both, 3 neither, why]. */
const whoSays = (id: string, a: string, b: string, cards: [string, 0 | 1 | 2 | 3, string][], neither = 'Ni l’un ni l’autre'): Pick => ({
  id: `${id}-who`, kind: 'pick', same: true, title: 'Who says it?', how: 'The ideas of the two documents, in other words. Give each one back to its author.',
  cards: cards.map(([front, ok, why]) => ({ front, ok, why, options: [a, b, 'Les deux', neither] })),
});

export const PRACTICE: Record<string, Exercise> = {
  /* ── Task 1 ─────────────────────────────────────────────────────────────── */
  't1-1': {
    id: 't1-1-steps', kind: 'steps', title: 'A lunch for a birthday', how: 'Malika invites her colleagues. Touch the lines of her message in the right order.',
    lines: [
      { text: 'Bonjour à tous,', why: 'The greeting. It always comes first.' },
      { text: 'J’ai trente ans vendredi !', why: 'The news: why Malika is writing.' },
      { text: 'Pour fêter ça, je vous invite à déjeuner au restaurant Chez Ali.', why: 'The invitation itself, with the place.' },
      { text: 'Rendez-vous à midi et quart devant l’entrée.', why: 'The time, and where to meet.' },
      { text: 'Au menu : couscous, thé à la menthe et gâteau au chocolat.', why: 'The programme.' },
      { text: 'Surtout, pas de cadeau : votre présence me suffit.', why: 'What to bring. Here, nothing.' },
      { text: 'Dites-moi avant mercredi si vous venez.', why: 'What she expects from them: an answer, with a date.' },
      { text: 'À vendredi !', why: 'The closing formula.' },
      { text: 'Malika', why: 'The signature.' },
    ],
  },
  't1-2': {
    id: 't1-2-no', kind: 'choose', title: 'Say no, and stay friends', how: 'You cannot go to Thomas’s party. What do you write?',
    items: [
      { q: 'You start.', fr: true, options: [
        { text: 'J’ai bien reçu ton message.', why: 'Cold: this is what a company writes. Between friends, thank first.' },
        { text: 'Merci beaucoup pour ton invitation !', ok: true, why: 'Thank first, even when the answer is no.' },
        { text: 'Je ne peux pas venir.', why: 'Too fast. Thank first, then say no.' },
      ] },
      { q: 'You say no.', fr: true, options: [
        { text: 'Malheureusement, je ne pourrai pas venir.', ok: true, why: '*Malheureusement* and the future make the no softer.' },
        { text: 'Je ne viens pas.', why: 'It is correct, but it sounds like a door that closes.' },
        { text: 'Je n’ai pas envie de venir.', why: 'It may be true, but it hurts. Give a reason that has nothing to do with Thomas.' },
      ] },
      { q: 'You say why.', fr: true, options: [
        { text: 'J’ai des choses à faire.', why: 'Too vague: it sounds like an excuse.' },
        { text: 'Je suis occupé, c’est la vie.', why: '*C’est la vie* means that you do not really mind.' },
        { text: 'Ce soir-là, je travaille jusqu’à 22 heures.', ok: true, why: 'One precise reason is enough.' },
      ] },
      { q: 'You are sorry.', fr: true, options: [
        { text: 'Tant pis !', why: '*Tant pis* means “too bad”: you do not mind.' },
        { text: 'Je le regrette, car j’adore tes soirées.', ok: true, why: 'You are sorry, and you say why.' },
        { text: 'Veuillez m’excuser pour mon absence.', why: 'This is *vous*, for a manager. Thomas is a friend.' },
      ] },
      { q: 'You suggest another day.', fr: true, options: [
        { text: 'Et si on dînait ensemble dimanche ?', ok: true, why: '*Et si on* + imparfait: the friendliest way to suggest something.' },
        { text: 'Et si on dînera ensemble dimanche ?', why: 'After *et si on*, the verb is in the imparfait: *dînait*.' },
        { text: 'Il faut dîner ensemble dimanche.', why: '*Il faut* gives an order. To suggest, use *et si on* and the imparfait.' },
      ] },
    ],
  },
  't1-3': {
    id: 't1-3-thanks', kind: 'type', title: 'Thank you for…', how: 'After “merci de”, write the past infinitive: avoir or être, then the past participle.',
    items: [
      { q: 'Merci d’___ mon chat.', verb: 'garder', answers: ['avoir gardé'], why: '*Garder* takes *avoir*: *avoir gardé*.' },
      { q: 'Merci d’___ mes plantes.', verb: 'arroser', answers: ['avoir arrosé'], why: '*Arroser* takes *avoir*: *avoir arrosé*.' },
      { q: 'Merci d’___ mon courrier.', verb: 'prendre', answers: ['avoir pris'], why: 'The participle of *prendre* is *pris*.' },
      { q: 'Merci d’___ si vite, Madame.', verb: 'venir', answers: ['être venue'], why: '*Venir* takes *être*, and the participle agrees with the person you thank: *venue*.' },
      { q: 'Merci d’___ ma porte.', verb: 'ouvrir', answers: ['avoir ouvert'], why: 'The participle of *ouvrir* is *ouvert*.' },
      { q: 'Et merci de ne pas ___ mes clés !', verb: 'perdre', answers: ['avoir perdu'], why: 'Before an infinitive, *ne pas* stays in one piece: *ne pas avoir perdu*.' },
    ],
  },
  't1-4': {
    id: 't1-4-spot', kind: 'spot', title: 'Vous, from start to finish', how: 'Marc writes to Mme Roy, whom he does not know well. Five times he forgets it. Touch the mistakes.', mistakes: 5,
    miss: 'That part is right. Look for the words that one says to a friend.',
    text: [
      'Bonjour Madame Roy,',
      'Je vous prie de m’excuser pour mon retard de ce matin. Mon train est resté bloqué une heure et je n’ai pas pu [te=>vous|Mme Roy is *vous* from the first line to the last.] prévenir.',
      '[Peux-tu=>Pourriez-vous|*Pourriez-vous* is the polite question.] m’envoyer les documents de la réunion ? Je les lirai ce soir. Si [ton=>votre|With *vous*, the possessive is *votre*.] emploi du temps le permet, (je vous propose|This one is right: *vous*, as in the greeting.) de faire le point demain à 9 heures.',
      'Merci de [ta=>votre|*Ta* goes with *tu*, *votre* goes with *vous*.] compréhension.',
      '[Bises=>Cordialement|*Bises* means “kisses”: for friends and family only.],',
      'Marc Dubois',
    ],
  },
  't1-5': {
    id: 't1-5-order', kind: 'order', title: 'Ask politely', how: 'Put each question back in order.',
    items: [
      { words: ['Pourriez-vous', 'm’indiquer', 'le prix', 'd’une session ?'], en: 'Could you tell me the price of a term?', why: '*Pourriez-vous* + infinitive: the most useful polite question.' },
      { words: ['Je souhaiterais', 'savoir', 's’il reste', 'des places.'], en: 'I would like to know whether there are any places left.', why: '*Savoir si* + a normal sentence. It is not a direct question, so it ends with a full stop.' },
      { words: ['Est-il possible', 'de payer', 'en plusieurs', 'fois ?'], en: 'Is it possible to pay in instalments?', why: '*Est-il possible de* + infinitive.' },
      { words: ['J’aimerais', 'savoir', 'à quelle heure', 'commencent', 'les cours.'], en: 'I would like to know what time the classes start.', why: 'After *savoir*, there is no *est-ce que*: *à quelle heure commencent les cours*.' },
      { words: ['Faut-il', 'passer un test', 'avant de', 's’inscrire ?'], en: 'Do I have to take a test before enrolling?', why: '*Avant de* + infinitive.' },
    ],
  },
  't1-6': {
    id: 't1-6-owner', kind: 'pick', enFront: true, title: 'What would you write?', how: 'You answer an advert. Choose the sentence that says it, politely.',
    cards: [
      { front: 'The advert does not say whether the heating is included.', ok: 1, options: ['Est-ce que le chauffage fonctionne ?', 'J’aimerais savoir si le loyer comprend le chauffage.', 'Je veux savoir le chauffage.'], why: '*Le loyer comprend…*: the rent includes. And *j’aimerais savoir si* is polite, *je veux* is not.' },
      { front: 'You would like to see the studio this week.', ok: 0, options: ['Serait-il possible de visiter le studio cette semaine ?', 'Je visiterai le studio cette semaine.', 'Est-ce que vous visitez le studio cette semaine ?'], why: '*Serait-il possible de* asks. *Je visiterai* decides for the owner.' },
      { front: 'You need to know when it is free.', ok: 2, options: ['Quand est-ce que vous partez ?', 'Depuis quand le studio est-il disponible ?', 'À partir de quelle date le studio est-il disponible ?'], why: '*À partir de*: from that day on. *Depuis* looks back: “since when”.' },
      { front: 'Say when you can come.', ok: 1, options: ['Je suis disponible depuis 18 heures.', 'Je suis disponible tous les soirs après 18 heures.', 'Je suis toujours libre, comme vous voulez.'], why: 'Days and hours: the owner only has to choose. *Depuis 18 heures* would mean “since 6 p.m.”.' },
      { front: 'Say who you are, in one useful sentence.', ok: 2, options: ['C’est moi, Lina !', 'Je m’appelle Lina et j’aime la musique, le sport et les voyages.', 'Je suis infirmière et je cherche un logement près de l’hôpital.'], why: 'Your job, and why this flat: that is what an owner wants to read. The rest is your life story.' },
    ],
  },
  't1-7': {
    id: 't1-7-time', kind: 'cross', title: 'Since, for, ago', how: 'Kevin tells Yao about his new life. Cross out the wrong word.',
    items: [
      'Je suis arrivé à Québec [il y a|depuis|*Il y a* says how long ago something happened.] un mois.',
      'J’habite près de l’université [depuis|il y a|*Depuis* + present: it started before, and it is still true.] trois semaines.',
      '[Ça fait|C’est|*Ça fait* + a length of time + *que*.] un mois que je suis ici.',
      'J’ai vécu chez un ami [pendant|depuis|*Pendant*: a period that is over.] dix jours, puis j’ai déménagé.',
      'J’ai trouvé du travail [en|pendant|*En*: the time it took.] deux semaines.',
      'Mes cours commencent [dans|en|*Dans*: how long from now.] trois jours.',
    ],
  },
  't1-8': {
    id: 't1-8-advice', kind: 'match', wide: true, title: 'Six ways to give advice', how: 'Each beginning wants its own ending. Tie them together.', start: 'Start on the left: touch the beginning of a sentence.',
    pairs: [
      { left: 'Je te conseille', right: 'de goûter la poutine.', why: '*Conseiller* **de** + infinitive.' },
      { left: 'Tu devrais', right: 'prendre le métro.', why: '*Tu devrais* + infinitive, with nothing in between.' },
      { left: 'Ne manque surtout pas', right: 'le Vieux-Montréal !', why: '*Manquer* + the thing itself: do not miss Old Montreal.' },
      { left: 'À ta place,', right: 'je réserverais une chambre.', why: '*À ta place* + conditionnel: what I would do if I were you.' },
      { left: 'Et si on', right: 'se retrouvait samedi ?', why: '*Et si on* + imparfait: a suggestion.' },
      { left: 'Si tu veux,', right: 'je te prête mon vélo.', why: '*Si* + present, then the present: an offer.' },
    ],
  },
  't1-9': {
    id: 't1-9-picnic', kind: 'fill', title: 'A picnic on Thursday', how: 'Samir writes to his team. Put the phrases back. One of them is not his.',
    items: [{
      text: [
        'Bonjour à tous,',
        '[J’ai une petite proposition à vous faire] : [que diriez-vous d’]un pique-nique au parc jeudi midi ?',
        '[Ce serait l’occasion de] profiter du soleil avant l’hiver. [Le rendez-vous est fixé] à midi, devant la fontaine. Chacun apporte un plat à partager.',
        '[Merci de me répondre] avant mercredi pour que je puisse prévoir les boissons.',
        '[Au plaisir de] vous y retrouver !',
        'Samir',
      ],
      en: [
        'I have a little suggestion to make: what would you say to a picnic in the park on Thursday at noon?',
        'I have a little suggestion to make: what would you say to a picnic in the park on Thursday at noon?',
        'It would be a chance to enjoy the sun before winter.',
        'We are meeting at noon, in front of the fountain.',
        'Please answer me before Wednesday, so that I can plan the drinks.',
        'Looking forward to seeing you there!',
      ],
      extra: ['je vous prie de m’excuser'],
    }],
  },
  't1-10': {
    id: 't1-10-steps', kind: 'steps', title: 'Water under the sink', how: 'Pedro writes to his landlady. What comes first?',
    lines: [
      { text: 'Objet : Fuite d’eau, appartement 7', why: 'The subject line: the problem, and where it is.' },
      { text: 'Bonjour Madame Tremblay,', why: 'The greeting.' },
      { text: 'Je me permets de vous contacter au sujet d’une fuite d’eau dans ma cuisine.', why: 'Why he is writing, in one sentence.' },
      { text: 'Depuis mardi, l’eau coule sous l’évier, malgré mes efforts pour réparer le tuyau.', why: 'Since when, and what he has already tried.' },
      { text: 'Cette situation devient difficile, car le sol est toujours mouillé.', why: 'What the problem causes.' },
      { text: 'Je vous serais reconnaissant d’envoyer un plombier cette semaine.', why: 'What he is asking for.' },
      { text: 'Je suis chez moi tous les soirs à partir de 18 heures.', why: 'When someone can come.' },
      { text: 'Je vous remercie de votre compréhension.', why: 'A word of thanks, just before the closing.' },
      { text: 'Cordialement,', why: 'The closing formula.' },
      { text: 'Pedro Alves', why: 'The signature.' },
    ],
  },
  't1-11': {
    id: 't1-11-future', kind: 'type', title: 'Everything will change', how: 'You have the job! Tell your cousin what comes next, in the future.',
    items: [
      { q: 'Je ___ le 3 mars.', verb: 'commencer', answers: ['commencerai'], why: 'The infinitive, then *-ai*: *je commencerai*.' },
      { q: 'Je ___ à six heures tous les matins !', verb: 'se lever', answers: ['me lèverai'], why: 'The *è* of *je me lève* stays in the future: *je me lèverai*.' },
      { q: 'Je ___ louer un appartement plus grand.', verb: 'pouvoir', answers: ['pourrai'], why: 'Two *r*: *je pourrai*.' },
      { q: 'Je ___ prendre le train tous les jours.', verb: 'devoir', answers: ['devrai'], why: '*Devoir*: *je devrai*.' },
      { q: 'Nous ___ enfin le temps de nous voir.', verb: 'avoir', answers: ['aurons'], why: '*Avoir*: *nous aurons*.' },
      { q: 'Tu ___ visiter mon bureau ?', verb: 'venir', answers: ['viendras'], why: '*Venir*: *tu viendras*.' },
    ],
  },
  't1-12': {
    id: 't1-12-sort', kind: 'sort', fr: true, en: true, title: 'Keep it, or leave it out', how: 'Claire has too many sentences for her message about Pierre’s party. Which ones have a place in it?', trays: ['Keep it', 'Leave it out'],
    cards: [
      { front: 'Rendez-vous le vendredi 28, à 16 heures, dans la salle de réunion.', back: 'la date et le lieu', tray: 0, why: 'The date and the place: two points of the prompt in one sentence.' },
      { front: 'Moi aussi, j’aimerais prendre ma retraite, mais j’ai encore vingt ans à attendre.', back: 'hors sujet', tray: 1, why: 'She is telling her own life. The message is about Pierre’s party.' },
      { front: 'Chacun pourrait participer à hauteur de 20 dollars.', back: 'la participation', tray: 0, why: 'What everyone gives: a point of the prompt.' },
      { front: 'Pierre, qu’est-ce que tu en penses ?', back: 'c’est une surprise !', tray: 1, why: 'Pierre must know nothing. He is not one of the readers.' },
      { front: 'Pour le cadeau, j’ai pensé à un vélo.', back: 'le cadeau', tray: 0, why: 'The present: a point of the prompt.' },
      { front: 'slt tt le monde, jspr que vs allez bien', back: 'le style SMS', tray: 1, why: 'Text-message style: never in the test, even between friends.' },
      { front: 'Qui peut apporter les boissons ?', back: 'une question précise', tray: 0, why: 'A question that asks for an answer: the action she expects.' },
      { front: 'J’écris aux autres collègues, sans que Pierre le sache.', back: 'la consigne recopiée', tray: 1, why: 'This is the prompt, copied. Her colleagues do not need it.' },
    ],
  },

  /* ── Task 2 ─────────────────────────────────────────────────────────────── */
  't2-1': {
    id: 't2-1-ice', kind: 'cross', story: true, title: 'On the ice', how: 'Another first winter. What happened, and what was it like? Cross out the wrong tense.',
    items: [
      'Le premier matin, je [suis sorti|sortais|One action, at one moment: passé composé.] sans bonnet. Il [faisait|a fait|The weather is the scenery: imparfait.] très froid, mais la neige [brillait|a brillé|A description: imparfait.] au soleil. ',
      'Soudain, [j’ai glissé|je glissais|*Soudain*: something happens. Passé composé.] sur la glace. Une voisine, qui [promenait|a promené|She was already doing it when he fell: imparfait.] son chien, m’[a aidé|aidait|The next event of the story: passé composé.] à me relever. ',
      '[J’avais|J’ai eu|A state, in the background: imparfait.] mal au genou, mais nous [avons bu|buvions|And then? They had a coffee: passé composé.] un café ensemble, et le lendemain, [j’ai acheté|j’achetais|*Le lendemain*: the story moves on.] des bottes.',
    ],
  },
  't2-2': {
    id: 't2-2-carnival', kind: 'fill', title: 'A night at the Carnival', how: 'Another celebration, in winter this time. Put the words of the story back.',
    items: [{
      text: [
        '[L’hiver dernier], j’ai découvert le Carnaval de Québec avec deux amis. [Dès le matin], des familles attendaient devant la grande glissade.',
        '[L’après-midi], nous avons regardé une course de canots sur le fleuve gelé, [pendant que] des musiciens jouaient malgré le froid. [Le soir], un grand défilé a traversé la ville.',
        '[Ce qui m’a le plus touché, c’est] la joie des enfants. [Je n’oublierai jamais] leurs visages.',
      ],
      en: [
        'Last winter, I discovered the Quebec Carnival with two friends.',
        'From early morning, families were waiting in front of the big slide.',
        'In the afternoon, we watched a canoe race on the frozen river, while musicians played in spite of the cold.',
        'In the afternoon, we watched a canoe race on the frozen river, while musicians played in spite of the cold.',
        'In the evening, a big parade went through the city.',
        'What touched me most was the joy of the children.',
        'I will never forget their faces.',
      ],
    }],
  },
  't2-3': {
    id: 't2-3-first-day', kind: 'type', title: 'Ana’s first day', how: 'Ana tells her colleagues how it went. Write the verbs in the passé composé, and mind the agreement.',
    items: [
      { q: 'Je ___ à 8 h 45.', verb: 'arriver', answers: ['suis arrivée'], why: '*Arriver* takes *être*, and Ana is a woman: *arrivée*.' },
      { q: 'On m’___ un badge.', verb: 'donner', answers: ['a donné'], why: '*Donner* takes *avoir*: *on m’a donné*.' },
      { q: 'Deux collègues ___ me chercher.', verb: 'venir', answers: ['sont venus', 'sont venues'], why: '*Venir* takes *être*: *sont venus*, or *sont venues* for two women.' },
      { q: 'À midi, nous ___ ensemble.', verb: 'déjeuner', answers: ['avons déjeuné'], why: 'With *avoir*, the participle does not agree with *nous*.' },
      { q: 'J’___ à mes premiers courriels.', verb: 'répondre', answers: ['ai répondu'], why: '*Répondre*, *répondu*, like *vendu* and *attendu*.' },
      { q: 'Ma sœur ___ m’attendre à la sortie.', verb: 'venir', answers: ['est venue'], why: '*Elle est venue*: *être*, and an *e*.' },
    ],
  },
  't2-4': {
    id: 't2-4-sort', kind: 'sort', title: 'What happened, what it was like', how: 'You tell your day at the food bank. Which tense will each sentence take?', trays: ['Passé composé', 'Imparfait'],
    cards: [
      { front: 'It was cold that morning.', back: 'Il **faisait** froid ce matin-là.', tray: 1, why: 'The weather is the scenery. Nothing happens yet.' },
      { front: 'We sorted the donations.', back: 'Nous **avons trié** les dons.', tray: 0, why: 'What happened? We sorted: the story moves on.' },
      { front: 'I was a little shy.', back: '**J’étais** un peu timide.', tray: 1, why: 'A feeling, in the background.' },
      { front: 'At noon, the doors opened.', back: 'À midi, les portes **se sont ouvertes**.', tray: 0, why: 'One event, at one moment.' },
      { front: 'The volunteers came from every part of the city.', back: 'Les bénévoles **venaient** de toute la ville.', tray: 1, why: 'A description: who they were, not what they did that day.' },
      { front: 'A little girl chose an apple.', back: 'Une petite fille **a choisi** une pomme.', tray: 0, why: 'She chose: one action, and it is done.' },
      { front: 'Her mother was smiling.', back: 'Sa mère **souriait**.', tray: 1, why: 'It was already going on when the girl chose her apple.' },
      { front: 'We prepared a hundred baskets.', back: 'Nous **avons préparé** cent paniers.', tray: 0, why: 'The result of the day, counted: passé composé.' },
    ],
  },
  't2-5': {
    id: 't2-5-steps', kind: 'steps', title: 'Around the lake', how: 'A blog post in pieces. Touch the sentences in the right order.',
    lines: [
      { text: 'Trois jours autour du lac Saint-Jean', why: 'The title: a few words, with no verb.' },
      { text: 'Il y a deux ans, j’ai réalisé un rêve : faire le tour du lac à vélo avec mon frère.', why: 'The context: when, what, with whom.' },
      { text: 'Le premier jour, nous avons roulé sous la pluie, mais nous étions trop contents pour nous plaindre.', why: 'The first day: an event, and how it felt.' },
      { text: 'Le lendemain, le soleil est revenu et nous avons mangé des bleuets au bord du chemin.', why: 'The next day.' },
      { text: 'Le dernier soir, un fermier nous a invités à dîner avec sa famille.', why: 'The last event of the story.' },
      { text: 'Ce voyage m’a changé : je n’ai plus peur de l’imprévu.', why: 'What the trip taught the traveller.' },
      { text: 'Si vous en avez l’occasion, partez en août : c’est la saison des bleuets !', why: 'A word to the readers, to finish.' },
    ],
  },
  't2-6': {
    id: 't2-6-feelings', kind: 'pick', title: 'How was it?', how: 'A concert, six feelings. Choose the words that are missing.',
    cards: [
      { front: 'J’attendais dix personnes. Il y en avait mille : ___ !', hint: 'I expected ten people. There were a thousand: what a surprise!', ok: 0, options: ['quelle surprise', 'quel dommage', 'quelle déception'], why: '*Quelle surprise !* *Surprise* is feminine: *quelle*.' },
      { front: 'Le groupe a joué ma chanson préférée. J’étais ___ !', hint: 'The band played my favourite song. I was over the moon!', ok: 1, options: ['en retard', 'aux anges', 'déçu'], why: '*Être aux anges*: to be with the angels, so very happy.' },
      { front: 'Le concert a duré vingt minutes. Je ___ mieux.', hint: 'The concert lasted twenty minutes. I was expecting better.', ok: 2, options: ['voulais bien', 'attendais', 'm’attendais à'], why: '*S’attendre à*: to expect. *Attendre* alone means to wait.' },
      { front: 'Dommage que la soirée ___ si courte !', hint: 'It is a pity that the evening was so short!', ok: 0, options: ['ait été', 'a été', 'était'], why: '*Dommage que* + subjonctif: *ait été*.' },
      { front: 'Avant de monter sur scène, j’avais ___.', hint: 'Before going on stage, I was nervous.', ok: 1, options: ['hâte', 'le trac', 'de la chance'], why: '*Avoir le trac*: the fear one has before going on stage.' },
      { front: 'Je garde ___ de cette soirée.', hint: 'I have very fond memories of that evening.', ok: 2, options: ['une très bonne mémoire', 'un très bon rappel', 'un très bon souvenir'], why: 'What one remembers is *un souvenir*. *La mémoire* is the ability to remember.' },
    ],
  },
  't2-7': {
    id: 't2-7-before', kind: 'cross', title: 'Before that', how: 'An earlier action takes the plus-que-parfait: avait fait, était parti. Cross out the wrong tense.',
    items: [
      'Quand je l’ai rencontrée, elle [avait déjà pris|a déjà pris|First she retired, then we met: the earlier action is in the plus-que-parfait.] sa retraite.',
      'J’ai perdu le livre qu’elle m’[avait prêté|a prêté|She lent it before I lost it: plus-que-parfait.] la veille.',
      'À cette époque, je [ne connaissais|n’ai connu|*À cette époque*: a situation that lasts. Imparfait.] personne.',
      'Puis, un jour, elle m’[a présenté|avait présenté|*Puis, un jour*: the story moves on. Passé composé.] à un ami.',
      'Je n’[avais jamais écrit|ai jamais écrit|It is about the time before that lesson: plus-que-parfait.] de CV en français avant ce cours.',
      'Grâce à elle, j’[ai trouvé|avais trouvé|It comes after, not before: passé composé.] un emploi deux mois plus tard.',
    ],
  },
  't2-8': {
    id: 't2-8-spot', kind: 'spot', title: 'Midnight in Lisbon', how: 'Léa tells her story on a forum. Five mistakes were left in. Touch them.', mistakes: 5,
    miss: 'That part is right. Look at the past participles, at the weather, and after *beaucoup*.',
    text: [
      'Deux sœurs, zéro clé',
      'L’été dernier, ma sœur et moi, nous sommes [parti=>parties|Two women, and the verb takes *être*: *parties*.] à Lisbonne. Quand nous [avons=>sommes|*Arriver* takes *être*: *nous sommes arrivées*.] arrivées à l’hôtel, la porte (était fermée|This one is right: a state, so the imparfait.). Il était minuit et il [a fait=>faisait|The weather is the scenery: imparfait.] froid.',
      'Heureusement, un voisin nous a [entendu=>entendues|*Nous* is the object, and it stands before *avoir*: the participle agrees.] et il a téléphoné au propriétaire. Une heure plus tard, nous dormions !',
      'Mon conseil : notez toujours le numéro de votre hôtel. Beaucoup [des=>de|*Beaucoup de* + noun, never *des*.] voyageurs oublient ce détail.',
      'Léa',
    ],
  },
  't2-9': {
    id: 't2-9-order', kind: 'order', title: 'Before, after, while running', how: 'Put the sentences back in order.',
    items: [
      { words: ['Je me suis préparé', 'en courant', 'trois fois', 'par semaine.'], en: 'I got ready by running three times a week.', why: '*En* + participe présent: how you did it.' },
      { words: ['Avant', 'de partir,', 'j’ai bu', 'un grand verre d’eau.'], en: 'Before leaving, I drank a big glass of water.', why: '*Avant de* + infinitive.' },
      { words: ['Après', 'avoir franchi', 'la ligne d’arrivée,', 'j’ai pleuré.'], en: 'After crossing the finish line, I cried.', why: '*Après* + past infinitive: *avoir franchi*.' },
      { words: ['J’ai continué', 'à courir', 'malgré', 'la fatigue.'], en: 'I kept on running in spite of the tiredness.', why: '*Malgré* + noun. Never *malgré que*.' },
      { words: ['Sans', 'mes amis,', 'j’aurais', 'abandonné.'], en: 'Without my friends, I would have given up.', why: '*Sans* + conditionnel passé: what did not happen.' },
    ],
  },
  't2-10': {
    id: 't2-10-titles', kind: 'match', wide: true, title: 'A title and its first line', how: 'Five people tell the story of a class they took. Tie each title to its first sentence.', start: 'Start on the left: touch a title.',
    pairs: [
      { left: 'Mon pain, enfin !', right: 'Samedi, j’ai passé trois heures les mains dans la farine.', why: '*La farine*, flour: a bread workshop. The title announces, the hook shows.' },
      { left: 'Un vélo comme neuf', right: 'Avant l’atelier, je ne savais même pas réparer un pneu.', why: '*Un pneu*, a tyre: a bicycle repair class.' },
      { left: 'Oser parler en public', right: 'Devant les autres, je perdais toujours mes mots.', why: '*Perdre ses mots*: not to know what to say any more.' },
      { left: 'Trois accords et un sourire', right: 'Mes doigts me font mal, mais je joue une chanson !', why: '*Un accord* is a chord: a guitar class.' },
      { left: 'Un potager sur mon balcon', right: 'Cet été, j’ai mangé mes propres tomates.', why: '*Un potager*: a vegetable garden.' },
    ],
  },

  /* ── Task 3 ─────────────────────────────────────────────────────────────── */
  't3-0': whoSays('t3-0', 'Sophie', 'Marc', [
    ['Ce rythme rend les équipes plus efficaces.', 0, 'Sophie: *nous faisons le même travail en moins de temps*.'],
    ['Les journées deviennent trop longues.', 1, 'Marc: almost ten hours a day.'],
    ['Certains métiers ne peuvent pas s’arrêter trois jours.', 1, 'Marc talks about hospitals and shops.'],
    ['On a plus de temps pour ses proches.', 0, 'Sophie has a real weekend for her family.'],
    ['Les salaires devraient augmenter.', 3, 'Neither of them asks for that. In Part 1, never add an idea of your own.'],
  ]),
  't3-1': whoSays('t3-1', 'Julien', 'Nadia', [
    ['Travailler chez soi fait gagner du temps.', 0, 'Julien saves two hours of travel a day.'],
    ['On finit par travailler trop tard.', 1, 'Nadia worked until 9 p.m.'],
    ['On se concentre mieux loin du bureau.', 0, 'Julien is no longer disturbed every five minutes.'],
    ['La présence des collègues est précieuse.', 1, 'Nadia missed them so much that she asked to go back.'],
    ['Le télétravail coûte cher aux entreprises.', 3, 'Nobody says so. In Part 1, never add an idea of your own.'],
  ]),
  't3-2': whoSays('t3-2', 'Hélène', 'Thomas', [
    ['L’école doit rester une pause loin des écrans.', 0, 'Hélène: *un lieu protégé des écrans*.'],
    ['Le téléphone peut servir à apprendre.', 1, 'Thomas: a definition, an experiment, an app to revise.'],
    ['Les élèves discutent davantage à la récréation.', 0, 'Hélène: *les élèves se parlent de nouveau*.'],
    ['Mieux vaut apprendre à s’en servir que l’interdire.', 1, 'Thomas: *il faut éduquer, pas interdire*.'],
    ['Les professeurs devraient aussi éteindre le leur.', 3, 'An idea, but neither of them has it.'],
    ['Les familles veulent pouvoir appeler leur enfant.', 1, 'Thomas talks about the parents.'],
  ]),
  't3-3': whoSays('t3-3', 'Claire', 'Patrick', [
    ['Sans voitures, l’air est plus sain.', 0, 'Claire: *on respire mieux*.'],
    ['Certains métiers ont besoin d’un véhicule.', 1, 'Patrick cannot carry his tools without his van.'],
    ['Les rues sont plus sûres pour les plus jeunes.', 0, 'Claire: the children play without danger.'],
    ['Le métro devrait être gratuit.', 3, 'Neither of them talks about it. Keep it for Part 2, if it is your idea.'],
    ['Cette mesure oublie ceux qui marchent difficilement.', 1, 'Patrick thinks of his mother.'],
  ]),
  't3-4': whoSays('t3-4', 'Émilie', 'Marcel', [
    ['On reçoit ses achats sans sortir de chez soi.', 0, 'Émilie has things delivered, even on Sundays.'],
    ['Rien ne remplace un vendeur qui connaît ses clients.', 1, 'Marcel knows his customers by their first names.'],
    ['Les livraisons abîment l’environnement.', 1, 'Marcel: the lorries and the packaging.'],
    ['Les avis des autres acheteurs aident à choisir.', 0, 'Émilie reads them before she buys.'],
    ['Les magasins devraient ouvrir plus tard le soir.', 3, 'Neither of them says so.'],
  ]),
  't3-5': whoSays('t3-5', 'Isabelle', 'Samuel', [
    ['Se loger loin des villes coûte moins cher.', 0, 'Isabelle’s house costs half as much as her old flat.'],
    ['À la campagne, on ne peut rien faire sans voiture.', 1, 'Samuel: *on dépend de sa voiture pour tout*.'],
    ['Entre voisins, on se connaît mieux.', 0, 'Isabelle knows all of them.'],
    ['Les trajets pour aller travailler comptent dans ce choix.', 2, 'Isabelle works from home, Samuel walks to work: both of them mention it.'],
    ['En ville, tout est à deux pas.', 1, 'Samuel: a hospital ten minutes away, dozens of cinemas.'],
    ['La campagne attire surtout les retraités.', 3, 'Nobody says that.'],
  ]),
  't3-6': whoSays('t3-6', 'Sarah', 'Karim', [
    ['Ces produits sont meilleurs au goût.', 0, 'Sarah: *ils ont plus de goût*.'],
    ['Tout le monde n’a pas les moyens d’acheter bio.', 1, 'Karim: three children and one salary.'],
    ['Acheter local fait vivre les agriculteurs de la région.', 0, 'Sarah: her money helps a farmer nearby.'],
    ['On juge trop vite les familles modestes.', 1, 'Karim: *on culpabilise les familles modestes*.'],
    ['Il faudrait manger moins de viande.', 3, 'Neither of them talks about meat.'],
  ]),
  't3-7': whoSays('t3-7', 'Andrés', 'Mei', [
    ['Sans la langue, on risque de se retrouver seul.', 0, 'Andrés: *se condamner à l’isolement*.'],
    ['C’est en vivant dans le pays qu’on progresse le plus vite.', 1, 'Mei: *on apprend beaucoup plus vite sur place*.'],
    ['Suivre des cours aide à apprendre.', 2, 'Andrés studied for two years before leaving, Mei took free classes when she arrived.'],
    ['Exiger un trop bon niveau fait fuir des personnes compétentes.', 1, 'Mei: it discourages many talented people.'],
    ['Parler français permet de se débrouiller dès le premier jour.', 0, 'Andrés did all his paperwork alone.'],
    ['Les cours de langue coûtent trop cher.', 3, 'Neither of them. Mei’s classes were even free.'],
  ]),
  't3-8': whoSays('t3-8', 'Lucia', 'Ahmed', [
    ['Les habitants n’arrivent plus à se loger.', 0, 'Lucia: the rents have doubled and people are leaving.'],
    ['Sans touristes, des villages entiers se videraient.', 1, 'Ahmed: *beaucoup de villages seraient déjà vides*.'],
    ['Il faudrait accueillir moins de monde.', 0, 'Lucia: *il faut limiter le nombre de visiteurs*.'],
    ['Mieux vaut étaler les visites sur toute l’année.', 1, 'Ahmed: *répartir les touristes sur toute l’année*.'],
    ['Quelque chose doit changer.', 2, 'Lucia wants limits, Ahmed wants a better organisation: both want a change.'],
    ['Les avions polluent trop.', 3, 'A good argument for Part 2, but neither author gives it.'],
  ]),
  't3-9': whoSays('t3-9', 'Valérie', 'Bernard', [
    ['Tous les enfants n’ont pas les mêmes conditions de travail chez eux.', 0, 'Valérie: some are helped, others are alone in a noisy home.'],
    ['On retient mieux ce qu’on refait seul.', 1, 'Bernard: *la meilleure façon de vérifier qu’on a compris*.'],
    ['Après la classe, un enfant a besoin de bouger.', 0, 'Valérie: to play, to do sport, to rest.'],
    ['Les devoirs préparent à la suite des études.', 1, 'Bernard thinks of university and work.'],
    ['Les parents n’ont plus le temps de jouer avec leurs enfants.', 3, 'Neither of them says so.'],
  ]),
  't3-10': whoSays('t3-10', 'Léo', 'Françoise', [
    ['Cet outil explique ce qu’on n’a pas compris.', 0, 'Léo: it explains the notions he did not understand.'],
    ['Certains rendent des textes qu’ils n’ont même pas lus.', 1, 'Françoise: *sans même les relire*.'],
    ['Des étudiants s’en servent déjà.', 2, 'Léo uses it, and Françoise says that many students do.'],
    ['Savoir l’utiliser sera utile dans la vie professionnelle.', 0, 'Léo: *ils s’en serviront au travail*.'],
    ['Les examens doivent se faire en classe.', 1, 'Françoise: written by hand, in class.'],
    ['Cette technologie donne parfois des réponses fausses.', 3, 'It is true, and useful for Part 2, but neither author says it.'],
  ]),
};
