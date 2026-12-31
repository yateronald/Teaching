// One exercise written for each scene of Task 2: a way of asking, on the words
// of its theme. (The other exercise ties the questions to their answers: scenes.ts.)
import type { Exercise } from '../../../inside/types';

type Pick = Extract<Exercise, { kind: 'pick' }>;
/** [front, the three answers, the right one, why]. */
const picks = (cards: [string, string[], number, string][]): Pick['cards'] => cards.map(([front, options, ok, why]) => ({ front, options, ok, why }));

export const PRACTICE: Record<string, Exercise> = {
  's-1': {
    id: 's-1-tu', kind: 'cross', title: 'Stay with “tu”', how: 'Julie is a friend. Cross out what does not belong.',
    items: [
      'Dans quel quartier [tu me conseilles|vous me conseillez|A friend: *tu*, from beginning to end.] de chercher ?',
      '[Tu penses|Vous pensez|*Tu penses que*… The voice goes up, and it is a question.] qu’il vaut mieux louer un meublé ?',
      'Si tu devais me donner un conseil, [ce serait|c’est|*Si* + imparfait, then the conditional: *ce serait*.] lequel ?',
      'Où est-ce que je peux faire [mes|tes|*Je*… *mes courses*: my own shopping.] courses ?',
      'Il faut que je [fasse|fais|*Il faut que* + subjunctive: *que je fasse*.] ma demande tout de suite ?',
      'Merci mille fois ! Je [t’invite|vous invite|The last sentence too: one *vous* here, and the register is broken.] à dîner.',
    ],
  },
  's-2': {
    id: 's-2-subj', kind: 'type', title: 'The papers for the flat', how: 'Write the verb in the subjunctive.',
    items: [
      { q: 'Faut-il que je ___ mes fiches de paie ?', verb: 'fournir', answers: ['fournisse'], why: '*Ils fournissent*, so *que je fournisse*.' },
      { q: 'Voulez-vous que je vous ___ mon dossier ?', verb: 'envoyer', answers: ['envoie'], why: '*Ils envoient*, so *que j’envoie*, with an *i*.' },
      { q: 'Est-il nécessaire que ma femme ___ présente à la visite ?', verb: 'être', answers: ['soit'], why: '*Être* is irregular: *que je sois, qu’elle soit*.' },
      { q: 'Est-il possible que nous ___ en deux fois ?', verb: 'payer', answers: ['payions'], why: 'With *nous*, the *y* stays, and an *i* follows it: *que nous payions*.' },
      { q: 'Il vaut mieux que je ___ jeudi ou vendredi ?', verb: 'venir', answers: ['vienne'], why: '*Ils viennent*, so *que je vienne*.' },
      { q: 'Préférez-vous que nous ___ un garant ?', verb: 'avoir', answers: ['ayons'], why: '*Avoir* is irregular: *que j’aie*, but *que nous ayons*.' },
    ],
  },
  's-3': {
    id: 's-3-polite', kind: 'pick', title: 'The same thing, politely', how: 'You are speaking to your teacher. Which question would you ask instead?',
    cards: picks([
      ['Combien on gagne ?', ['Pourriez-vous me dire combien on peut espérer gagner ?', 'Tu sais combien on gagne ?', 'Je veux savoir le salaire.'], 0, '*Pourriez-vous me dire*: the conditional of politeness, then *combien* and a normal sentence.'],
      ['Il faut un permis ?', ['Je veux savoir pour le permis.', 'Savez-vous s’il faut un permis particulier ?', 'T’as besoin d’un permis ?'], 1, '*Savez-vous si*: an inversion, and an indirect question.'],
      ['Une photo sur le CV ?', ['Faut-il mettre une photo sur le CV ?', 'Le CV, photo ou pas ?', 'Tu mets une photo, toi ?'], 0, '*Faut-il* + infinitive: short, correct and polite.'],
      ['Donnez-moi un conseil.', ['Il me faut un conseil.', 'Vous avez un conseil, ou quoi ?', 'À ma place, qu’est-ce que vous feriez ?'], 2, '*À ma place* + conditional: the best way to ask for advice.'],
      ['Où sont les offres ?', ['Les offres, c’est où ?', 'J’aimerais savoir où l’on trouve les offres.', 'Dis-moi où sont les offres.'], 1, '*J’aimerais savoir où*: an indirect question, with no question mark.'],
      ['Mon français, ça suffit ?', ['Pensez-vous que mon français soit suffisant ?', 'Je parle bien, non ?', 'Tu trouves que je parle bien ?'], 0, 'After *pensez-vous que*, the subjunctive (*soit*) is possible, and it is heard as a B2 level.'],
    ]),
  },
  's-4': {
    id: 's-4-turn', kind: 'order', title: 'Turn the verb round', how: 'Six questions with an inversion. Put them in order.',
    items: [
      { words: ['Combien', 'd’élèves', 'y a-t-il', 'par groupe ?'], en: 'How many students are there in each group?', why: '*Il y a* turns round, with a *t* between the two vowels: *y a-t-il*.' },
      { words: ['À quelle heure', 'le cours', 'commence-t-il ?'], en: 'What time does the class start?', why: 'The noun first, then the verb and *il*. The *t* stands between two vowels.' },
      { words: ['Proposez-vous', 'un cours', 'd’essai', 'gratuit ?'], en: 'Do you offer a free trial class?', why: 'Verb, hyphen, *vous*. Then the sentence goes on as usual.' },
      { words: ['Que', 'se passe-t-il', 'si', 'je manque', 'un cours ?'], en: 'What happens if I miss a class?', why: '*Que se passe-t-il si* + present: a very useful question in any situation.' },
      { words: ['Faut-il', 'acheter', 'le manuel', 'avant', 'le premier cours ?'], en: 'Does one have to buy the textbook before the first class?', why: '*Faut-il* + infinitive.' },
      { words: ['Quand', 'la prochaine session', 'aura-t-elle', 'lieu ?'], en: 'When will the next session take place?', why: '*La session… elle*: the pronoun agrees with the noun. *Avoir lieu*: to take place.' },
    ],
  },
  's-5': {
    id: 's-5-follow', kind: 'pick', title: 'Listen, then go on', how: 'This is what the employee answers. What do you say next?',
    cards: picks([
      ['« La carte mensuelle coûte 97 dollars. »', ['D’accord. Et est-ce qu’il existe un tarif réduit ?', 'Quel est le prix de la carte mensuelle ?', 'Bonjour, je m’appelle Karim.'], 0, 'You react, then you build on the price. The second question has just been answered.'],
      ['« Le dernier métro passe vers minuit et demi. »', ['Ah bon.', 'Justement, y a-t-il un service de nuit ?', 'À quelle heure est le dernier métro ?'], 1, '*Justement* ties your question to what you have just heard.'],
      ['« Vous pouvez recharger la carte dans les stations. »', ['Je n’aime pas les stations.', 'Et l’aéroport ?', 'C’est noté. Et si je perds ma carte, que faut-il faire ?'], 2, 'You show that you have listened, then you stay on the same subject, the card.'],
      ['« Il faut une photo pour le tarif réduit. »', ['C’est-à-dire ? Une photo d’identité ?', 'D’accord, merci, au revoir.', 'J’ai vingt-six ans.'], 0, '*C’est-à-dire ?* asks for a detail.'],
      ['« Une application vous prévient en cas de retard. »', ['Vous avez une application ?', 'Parfait. Et elle est gratuite ?', 'Oui.'], 1, '*Elle* takes up *une application*: this is what “building on the answer” means.'],
      ['« La navette part de la gare toutes les dix minutes. »', ['Quand part la navette ?', 'C’est loin, la gare.', 'Très bien. Et combien de temps dure le trajet ?'], 2, 'A reaction, then a new detail.'],
    ]),
  },
  's-6': {
    id: 's-6-form', kind: 'cross', title: 'Six questions to repair', how: 'One of the two forms is wrong. Cross it out.',
    items: [
      'Est-ce que [les cours sont|sont les cours|After *est-ce que*, nothing turns round: subject, then verb.] adaptés aux débutants ?',
      '[Quelles|Quels|*Une activité* is feminine: *quelles activités*.] activités proposez-vous ?',
      'Combien [coûte-t-elle|coûte-elle|Between two vowels, a *t*: *coûte-t-elle*.], cette formule ?',
      'Je voudrais savoir [si|est-ce que|After *savoir*, *est-ce que* becomes *si*.] le club est ouvert en août.',
      '[Y a-t-il|Il y a-t-il|*Il y a* turns round: *y a-t-il*. *Il* is said once.] des vestiaires ?',
      'Qu’est-ce qu’[il faut|faut-il|*Est-ce que*, or the inversion, but never both.] apporter ?',
    ],
  },
  's-7': {
    id: 's-7-subj', kind: 'type', title: 'Before the trip', how: 'You are talking to Sam. Write the verb in the subjunctive.',
    items: [
      { q: 'Il vaut mieux que je ___ en juillet ou en août ?', verb: 'partir', answers: ['parte'], why: '*Ils partent*, so *que je parte*.' },
      { q: 'Il faut que je ___ la voiture tout de suite ?', verb: 'réserver', answers: ['réserve'], why: 'With *je*, the verbs in *-er* look the same as in the present.' },
      { q: 'Il faut qu’on ___ des vêtements chauds ?', verb: 'prendre', answers: ['prenne'], why: '*Ils prennent*, so *qu’on prenne*.' },
      { q: 'Tu veux qu’on y ___ ensemble l’année prochaine ?', verb: 'aller', answers: ['aille'], why: '*Aller* is irregular: *que j’aille, qu’on aille*.' },
      { q: 'Tu préfères que je t’___ mes photos ce soir ?', verb: 'envoyer', answers: ['envoie'], why: '*Ils envoient*, so *que j’envoie*.' },
      { q: 'Il vaut mieux que nous ___ la route le matin ?', verb: 'faire', answers: ['fassions'], why: '*Faire* is irregular: *que je fasse, que nous fassions*.' },
    ],
  },
  's-8': {
    id: 's-8-open', kind: 'pick', title: 'Open the question', how: 'The answer to these is *oui*, and the talk stops. Choose the question that makes your teacher speak.',
    cards: picks([
      ['C’est une fête de famille ?', ['Avec qui fête-t-on Noël, en général ?', 'C’est une fête d’amis ?', 'Vous êtes d’accord ?'], 0, '*Avec qui*: a question word opens the question.'],
      ['Il y a un repas ?', ['Le repas est bon ?', 'Comment se passe le repas, exactement ?', 'On mange beaucoup ?'], 1, '*Comment se passe*: the answer has to be a story.'],
      ['On apporte un cadeau ?', ['Un cadeau, c’est obligatoire ?', 'Les gens aiment les cadeaux ?', 'Qu’est-ce qui ferait plaisir à mes hôtes ?'], 2, '*Qu’est-ce qui* is the subject of the verb: *what would please them*.'],
      ['On s’habille bien ?', ['Comment s’habille-t-on pour ce genre de soirée ?', 'Une robe, ça va ?', 'Il faut une cravate ?'], 0, '*Comment*, and an inversion with *on*: *s’habille-t-on*.'],
      ['On peut faire du ski ?', ['Il y a de la neige ?', 'Quelles activités peut-on faire en hiver ?', 'Le ski est cher ?'], 1, '*Quelles activités*: the teacher now has several things to say.'],
      ['Il y a des erreurs à éviter ?', ['C’est grave, une erreur ?', 'On peut arriver en retard ?', 'Que vaut-il mieux éviter, selon vous ?'], 2, '*Que vaut-il mieux* + infinitive, and *selon vous* to ask for an opinion.'],
    ]),
  },
  's-9': {
    id: 's-9-spoken', kind: 'order', title: 'Between friends', how: 'With a friend, questions are simpler. Put them in order.',
    items: [
      { words: ['Comment', 'on fait', 'pour voir', 'un spécialiste ?'], en: 'How do you get to see a specialist?', why: 'Spoken French: the question word, then a normal sentence.' },
      { words: ['C’est vrai', 'que', 'les lunettes', 'coûtent cher ?'], en: 'Is it true that glasses are expensive?', why: '*C’est vrai que*… ? The voice goes up at the end.' },
      { words: ['Et si', 'je tombe malade', 'la nuit,', 'j’appelle qui ?'], en: 'And if I fall ill at night, who do I call?', why: '*Et si* + present: a natural way to follow up. With a friend, *qui* can stay at the end.' },
      { words: ['Tu sais', 's’il y a', 'une pharmacie', 'près de chez toi ?'], en: 'Do you know if there is a pharmacy near your place?', why: '*Savoir si*. Before *il*, *si* becomes *s’*.' },
      { words: ['Tu as attendu', 'combien de temps', 'la dernière fois ?'], en: 'How long did you wait last time?', why: 'With a friend, the question word may stay in the place of the answer.' },
      { words: ['Qu’est-ce que', 'tu ferais', 'à ma place ?'], en: 'What would you do if you were me?', why: '*À ma place* + conditional. It is as good with *tu* as with *vous*.' },
    ],
  },
  's-10': {
    id: 's-10-call', kind: 'steps', title: 'The whole call', how: 'Nora calls the shop. Touch what she says in the right order.',
    lines: [
      { text: 'Bonjour, ici Nora Diallo. Je vous appelle au sujet d’un lave-linge.', why: 'The opening: hello, her name, her reason.' },
      { text: 'Je l’ai acheté il y a deux semaines, et il ne démarre plus.', why: 'The situation, in one sentence.' },
      { text: 'Est-ce que je peux vous poser quelques questions ?', why: 'She asks for permission. The questions can begin.' },
      { text: 'Tout d’abord, est-il encore sous garantie ?', why: 'A general question first.' },
      { text: 'Parfait. Et que couvre-t-elle exactement, cette garantie ?', why: 'She reacts, then she goes into detail.' },
      { text: 'Très bien. Quand le technicien pourrait-il passer ?', why: 'The practical side, with a polite conditional.' },
      { text: 'Faut-il que je sois là toute la journée ?', why: 'The precise question, in the subjunctive.' },
      { text: 'C’est noté. Merci infiniment pour votre aide.', why: 'She sums up and thanks.' },
      { text: 'Bonne journée, au revoir.', why: 'She takes her leave.' },
    ],
  },
  's-11': {
    id: 's-11-words', kind: 'pick', title: 'The missing word', how: 'Choose the question word.',
    cards: picks([
      ['___ coûte un repas, à peu près ?', ['Combien', 'Quel', 'Comment'], 0, 'A price: *combien*. You can also say *Quel est le prix d’un repas ?*'],
      ['À ___ heure ferme le marché ?', ['quel', 'quelle', 'combien'], 1, '*Une heure* is feminine: *quelle heure*.'],
      ['___ est-ce qu’on trouve des produits végétaliens ?', ['Qui', 'Que', 'Où'], 2, 'A place: *où*.'],
      ['___ plat lui conseilleriez-vous ?', ['Quel', 'Quelle', 'Qu’est-ce que'], 0, '*Un plat* is masculine: *quel plat*.'],
      ['Avec ___ sont faites ces crêpes ?', ['que', 'qui', 'quoi'], 2, 'After a preposition, *que* becomes *quoi*.'],
      ['___ faut-il réserver : la veille, ou une semaine avant ?', ['Quoi', 'Quand', 'Qui'], 1, 'A moment: *quand*.'],
    ]),
  },
  's-12': {
    id: 's-12-cond', kind: 'type', title: 'The polite conditional', how: 'Between parents, one stays polite. Write the verb in the conditional.',
    items: [
      { q: '___-vous m’expliquer le programme ?', verb: 'pouvoir', answers: ['Pourriez'], why: 'Two *r*: *pourriez-vous*. The most useful of all.' },
      { q: 'J’___ savoir s’il faut payer.', verb: 'aimer', answers: ['aimerais'], why: '*J’aimerais savoir si*: I would like to know whether.' },
      { q: 'Je ___ aider à l’organisation.', verb: 'vouloir', answers: ['voudrais'], why: '*Je voudrais*, and never *je veux* in a polite request.' },
      { q: '___-il possible de venir avec mon fils aîné ?', verb: 'être', answers: ['Serait'], why: '*Serait-il possible de* + infinitive.' },
      { q: '___-vous une liste des jeux ?', verb: 'avoir', answers: ['Auriez'], why: '*Auriez-vous*: softer than *avez-vous*.' },
      { q: 'Qu’est-ce que vous ___, à ma place ?', verb: 'apporter', answers: ['apporteriez'], why: 'The infinitive, then the ending *-iez*: *vous apporteriez*.' },
    ],
  },
  's-13': {
    id: 's-13-cross', kind: 'cross', title: 'With Tom, at the festival', how: 'Agreement, register, verb: cross out the wrong form.',
    items: [
      '[Quels|Quelles|*Un artiste*: *quels artistes*.] artistes tu as aimés ?',
      '[Tu me conseilles|Vous me conseillez|Tom is a friend: *tu*.] d’y aller en semaine ?',
      'Les concerts [sont-ils|sont-elles|*Un concert* is masculine: *ils*.] gratuits ?',
      'Ça [te dirait|te dira|*Ça te dirait de*… ? Would you like to? Always in the conditional.] de venir avec nous ?',
      'Tu préfères qu’on y [aille|va|*Préférer que* + subjunctive: *qu’on y aille*.] samedi ?',
      'On peut [y manger|manger y|*Y* stands before the verb it goes with.] ?',
    ],
  },
  's-14': {
    id: 's-14-react', kind: 'pick', title: 'React, then ask', how: 'The head of the association has just spoken. Choose the best way to go on.',
    cards: picks([
      ['« Il faut donner deux heures par semaine. »', ['Justement, je ne suis libre que le week-end : est-ce possible ?', 'Deux heures, c’est deux heures.', 'Combien d’heures faut-il donner ?'], 0, 'You mention a constraint, and you turn it into a question.'],
      ['« Nous organisons aussi des sorties. »', ['Moi, j’adore sortir.', 'Ah, c’est intéressant ! Quel genre de sorties, par exemple ?', 'D’accord, au revoir.'], 1, 'A reaction and a detail. Talking about yourself is one of the seven traps.'],
      ['« La formation dure une journée. »', ['La formation dure longtemps ?', 'Une journée…', 'Très bien. Et elle a lieu ici ?'], 2, '*Elle* takes up *la formation*. The first question has been answered already.'],
      ['« Il nous faut une vérification d’antécédents. »', ['Excusez-moi, qu’entendez-vous par là ?', 'Oui, oui.', 'Vous n’avez pas confiance en moi ?'], 0, 'You do not know the word: ask. *Qu’entendez-vous par*…: what do you mean by…'],
      ['« Nos bénévoles sont une quarantaine. »', ['Quarante, c’est beaucoup.', 'D’accord, je vois. Et ils travaillent seuls ou en équipe ?', 'Combien êtes-vous ?'], 1, 'You show that you are listening, then you build on it.'],
      ['« Vous pourriez commencer la semaine prochaine. »', ['Non.', 'Quand est-ce que je commence ?', 'Parfait ! Que dois-je apporter le premier jour ?'], 2, '*Parfait !*, then a practical question.'],
    ]),
  },
  's-15': {
    id: 's-15-steps', kind: 'steps', title: 'Meeting Filou', how: 'Put the visit to the shelter in order.',
    lines: [
      { text: 'Bonjour Madame, excusez-moi de vous déranger.', why: 'The greeting.' },
      { text: 'Ma famille et moi aimerions adopter un chien.', why: 'The situation, in one sentence.' },
      { text: 'Auriez-vous quelques minutes ?', why: 'She asks for permission, in the conditional.' },
      { text: 'Pour commencer, comment se passe une adoption ?', why: 'The first question, the most general.' },
      { text: 'D’accord. Et quels documents faut-il fournir ?', why: 'A reaction, then a detail.' },
      { text: 'C’est noté. Est-il possible que les enfants viennent le voir avant ?', why: 'A question in the subjunctive.' },
      { text: 'Et si jamais cela ne se passait pas bien, que ferait-on ?', why: 'The hypothesis: *si* + imparfait, then the conditional. That is C1.' },
      { text: 'Merci infiniment, c’est très clair. Nous reviendrons samedi.', why: 'The closing: she thanks, and says what comes next.' },
    ],
  },
};
