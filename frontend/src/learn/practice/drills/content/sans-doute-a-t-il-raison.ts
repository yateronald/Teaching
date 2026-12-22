// C1 grammar, a workshop: inversion after sans doute, peut-être, ainsi, aussi, à peine, and emphasis.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'sans-doute-a-t-il-raison',
  memo: {
    title: b('The adverb comes first, the subject moves', 'L’adverbe en tête, le sujet se déplace'),
    body: b(
      'When one of the words of the table opens the sentence, careful French puts the pronoun **after** the verb. Between two vowels, add **-t-**: a-**t**-il.\n\nWith a noun, keep the noun and add the pronoun: Sans doute Paul **a-t-il** raison.\n\n**Peut-être que**, **sans doute que**: no inversion. Peut-être qu’il **a** raison. None either after the verb: Il a **peut-être** raison. (Peut-être il a raison is heard in conversation: avoid it in writing.)\n\nTo stress a word: **c’est**… **qui** (subject), **c’est**… **que** (all the rest). Or **ce qui**, **ce que**, **ce dont**…, **c’est**…',
      'Quand un des mots du tableau ouvre la phrase, la langue soignée place le pronom **après** le verbe. Entre deux voyelles, ajoutez **-t-** : a-**t**-il.\n\nAvec un nom, gardez le nom et ajoutez le pronom : Sans doute Paul **a-t-il** raison.\n\n**Peut-être que**, **sans doute que** : pas d’inversion. Peut-être qu’il **a** raison. Pas d’inversion non plus après le verbe : Il a **peut-être** raison. (Peut-être il a raison s’entend à l’oral : évitez-le à l’écrit.)\n\nPour insister : **c’est**… **qui** (sujet), **c’est**… **que** (tout le reste). Ou **ce qui**, **ce que**, **ce dont**…, **c’est**…',
    ),
    table: {
      head: [b('First word', 'Mot en tête'), b('Meaning', 'Sens'), b('Example', 'Exemple')],
      rows: [
        ['sans doute', b('probably', 'probablement'), 'Sans doute **est-elle** en retard.'],
        ['peut-être', b('perhaps', 'c’est possible'), 'Peut-être **ai-je** tort.'],
        ['aussi', b('that is why', 'c’est pourquoi'), 'Il gèle ; aussi **prenons-nous** le tram.'],
        ['ainsi', b('in this way', 'de cette façon'), 'Ainsi **finit-on** par tout savoir.'],
        ['à peine… que', b('hardly… when', 'juste après'), 'À peine **était-il** au lit **qu’**il dormait.'],
      ],
    },
    examples: [
      { fr: 'C’est **demain qu’**il arrive.', note: b('Stress on demain: c’est… que.', 'On insiste sur demain : c’est… que.') },
      { fr: '**Ce dont** elle parle, **c’est** de son métier.', note: b('Parler **de**: ce dont.', 'Parler **de** : ce dont.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Match each everyday sentence with its careful version.', 'Associez chaque phrase courante à sa version soignée.'),
      pairs: [
        ['Peut-être qu’il viendra.', 'Peut-être viendra-t-il.'],
        ['Elle est peut-être malade.', 'Peut-être est-elle malade.'],
        ['Il a sans doute gagné.', 'Sans doute a-t-il gagné.'],
        ['Il pleut, donc il reste ici.', 'Il pleut, aussi reste-t-il ici.'],
        ['Comme ça, il a évité le piège.', 'Ainsi a-t-il évité le piège.'],
        ['Dès qu’elle est assise, il joue.', 'À peine est-elle assise qu’il joue.'],
      ],
      learn: b('**Sans doute** leaves room for doubt: it means probably. To be certain, say **sans aucun doute**.', '**Sans doute** laisse place au doute : il veut dire probablement. Pour une certitude, dites **sans aucun doute**.'),
    },
    {
      kind: 'place', prompt: b('The adverb has moved to the front. Put the missing words in their place.', 'L’adverbe est passé en tête. Mettez les mots qui manquent à leur place.'),
      rounds: [
        { from: 'Il a **sans doute** oublié l’heure.', words: ['Sans doute', 'a', 'oublié', 'l’heure'], tiles: [{ w: '-t-il', at: 2 }], full: 'Sans doute a-t-il oublié l’heure.', why: b('The pronoun comes after **a**, with -t- between the two vowels.', 'Le pronom passe après **a**, avec -t- entre les deux voyelles.') },
        { from: 'Il n’a **peut-être** pas vu le piège.', words: ['Peut-être', 'n’a', 'pas', 'vu', 'le piège'], tiles: [{ w: '-t-il', at: 2 }], full: 'Peut-être n’a-t-il pas vu le piège.', why: b('The pronoun stays next to the auxiliary, and **pas** comes after it.', 'Le pronom reste collé à l’auxiliaire, et **pas** vient ensuite.') },
        { from: 'Selma a **peut-être** raison.', words: ['Peut-être', 'Selma', 'a', 'raison'], tiles: [{ w: '-t-elle', at: 3 }], full: 'Peut-être Selma a-t-elle raison.', why: b('The noun stays before the verb, and the pronoun **elle** repeats it after the verb.', 'Le nom reste devant le verbe, et le pronom **elle** le reprend après.') },
        { from: 'Il joue vite, **donc** il perd souvent.', words: ['Il joue vite ;', 'aussi', 'perd', 'souvent'], tiles: [{ w: '-il', at: 3 }], full: 'Il joue vite ; aussi perd-il souvent.', why: b('Aussi means that is why. **Perd** ends in d, which is heard as t: no -t- to add.', 'Aussi veut dire c’est pourquoi. **Perd** finit par un d, qui se prononce t : pas de -t- à ajouter.') },
        { from: 'La partie avait **à peine** commencé, et la salle se taisait déjà.', words: ['À peine', 'la partie', 'avait', 'commencé', 'la salle', 'se taisait'], tiles: [{ w: '-elle', at: 3 }, { w: 'que', at: 4 }], full: 'À peine la partie avait-elle commencé que la salle se taisait.', why: b('La partie stays, **elle** repeats it, and **que** opens the second half.', 'La partie reste, **elle** la reprend, et **que** ouvre la seconde moitié.') },
      ],
      learn: b('The **-t-** only separates two vowels: **a-t-il**, **viendra-t-elle**. After a t or a d, you already hear it: **est-il**, **perd-il**.', 'Le **-t-** sert seulement à séparer deux voyelles : **a-t-il**, **viendra-t-elle**. Après un t ou un d, on l’entend déjà : **est-il**, **perd-il**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Is the sentence well written?', 'La phrase est-elle bien écrite ?'), choices: [b('Right', 'Correcte'), b('Wrong', 'Incorrecte')],
      items: [
        { fr: 'Peut-être viendra-t-elle demain.', a: 0 },
        { fr: 'Peut-être que viendra-t-elle demain.', a: 1, why: b('With **que**, no inversion: peut-être qu’elle viendra.', 'Avec **que**, pas d’inversion : peut-être qu’elle viendra.') },
        { fr: 'Sans doute ont-t-ils raison.', a: 1, why: b('Ont already ends in t: **ont-ils**.', 'Ont finit déjà par un t : **ont-ils**.') },
        { fr: 'À peine étions-nous partis qu’il a neigé.', a: 0 },
        { fr: 'Peut-être qu’elle passera ce soir.', a: 0, why: b('Peut-être **que** + normal order: right.', 'Peut-être **que** + ordre normal : c’est correct.') },
        { fr: 'Peut-être a-t’il oublié.', a: 1, why: b('Two hyphens, no apostrophe: **a-t-il**.', 'Deux traits d’union, pas d’apostrophe : **a-t-il**.') },
        { fr: 'Il pleuvait ; aussi ai-je pris le tram.', a: 0, why: b('**Aussi**, that is why, with the inversion: right.', '**Aussi**, c’est pourquoi, avec l’inversion : c’est correct.') },
        { fr: 'Sans doute Selma va-elle gagner.', a: 1, why: b('Two vowels meet: **va-t-elle**.', 'Deux voyelles se suivent : **va-t-elle**.') },
        { fr: 'Ainsi évite-t-on les mauvaises surprises.', a: 0 },
        { fr: 'Peut-être je me suis-je trompé.', a: 1, why: b('Je appears only once: **peut-être me suis-je trompé**.', 'Je ne se dit qu’une fois : **peut-être me suis-je trompé**.') },
        { fr: 'Sans doute avez-vous déjà joué ici.', a: 0 },
      ],
      learn: b('Choose one or the other, never both: **Peut-être qu’il viendra**, or **Peut-être viendra-t-il**.', 'Choisissez l’un ou l’autre, jamais les deux : **Peut-être qu’il viendra**, ou **Peut-être viendra-t-il**.'),
    },
    {
      kind: 'cloze', look: 'article', title: b('Chess: a surprise in Bordeaux', 'Échecs : la surprise de Bordeaux'), prompt: b('The newspaper tells the story of the game. Complete the article.', 'Le journal raconte la partie. Complétez l’article.'),
      text: 'Léopold Kessler, 71 ans, jouait hier contre Selma Lakhdar, 12 ans. Peut-être ___ un peu vite jugée inoffensive.\n\nÀ peine avait-il posé sa veste ___ la jeune fille avançait son premier pion.\n\nLe champion connaît mal les ouvertures modernes ; ___ a-t-il perdu un cavalier au neuvième coup. Sans doute son entraîneur ___ : il est sorti de la salle sans un mot.\n\n« Peut-être ___ dormir la veille », a reconnu M. Kessler en souriant. ___ s’est achevée, en vingt-deux coups, une partie que l’on annonçait interminable.\n\nSelma, elle, range déjà ses pièces. Dans dix ans, peut-être ___ championne du monde.',
      gaps: [
        { a: 'l’a-t-il', o: ['l’a-t-il', 'l’a-il', 'que l’a-t-il'], why: b('Peut-être first, so the inversion, with **-t-** between a and il.', 'Peut-être est en tête, donc inversion, avec **-t-** entre a et il.') },
        { a: 'que', o: ['que', 'dès que', 'donc'], why: b('**À peine… que**: the second action follows at once.', '**À peine… que** : la seconde action suit aussitôt.') },
        { a: 'aussi', o: ['aussi', 'donc', 'car'], why: b('The second fact is the result of the first, and only **aussi** (that is why) goes with the inversion a-t-il.', 'Le second fait est la conséquence du premier, et seul **aussi** (c’est pourquoi) va avec l’inversion a-t-il.') },
        { a: 's’est-il fâché', o: ['s’est-il fâché', 's’est fâché-il', 'que s’est-il fâché'], why: b('The noun stays first, and **il** comes right after the auxiliary: son entraîneur s’est**-il** fâché.', 'Le nom reste en tête, et **il** se place juste après l’auxiliaire : son entraîneur s’est**-il** fâché.') },
        { a: 'aurais-je dû', o: ['aurais-je dû', 'j’aurais-je dû', 'aurais dû-je'], why: b('Je appears once, after the auxiliary: peut-être **aurais-je** dû.', 'Je ne se dit qu’une fois, après l’auxiliaire : peut-être **aurais-je** dû.') },
        { a: 'Ainsi', o: ['Ainsi', 'À peine', 'Car'], why: b('**Ainsi** sums up what has just been told: this is how the game ended.', '**Ainsi** résume ce qui vient d’être raconté : c’est de cette façon que la partie a fini.') },
        { a: 'sera-t-elle', o: ['sera-t-elle', 'sera-elle', 'que sera-t-elle'], why: b('Sera ends in a vowel, elle begins with one: sera**-t-**elle.', 'Sera finit par une voyelle, elle commence par une autre : sera**-t-**elle.') },
      ],
      learn: b('At the start of a clause, **aussi** means that is why. To add an idea in first place, write **De plus** or **En outre**.', 'En tête de proposition, **aussi** veut dire c’est pourquoi. Pour ajouter une idée en début de phrase, écrivez **De plus** ou **En outre**.'),
    },
    {
      kind: 'rewrite', prompt: b('Put the adverb first and make the inversion.', 'Placez l’adverbe en tête et faites l’inversion.'),
      rounds: [
        { from: 'Elle va **peut-être** revenir.', start: 'Peut-être', answers: ['va-t-elle revenir'], why: b('Va ends in a vowel: va**-t-**elle.', 'Va finit par une voyelle : va**-t-**elle.') },
        { from: 'Il neigeait, **donc** nous sommes restés.', start: 'Il neigeait ; aussi', answers: ['sommes-nous restés'], why: b('Aussi in first place: **sommes-nous** restés, with a hyphen.', 'Aussi en tête : **sommes-nous** restés, avec un trait d’union.') },
        { from: 'Léopold avait **sans doute** mal dormi.', start: 'Sans doute Léopold', answers: ['avait-il mal dormi'], why: b('The noun stays, and **il** repeats it after the auxiliary: avait**-il**.', 'Le nom reste, et **il** le reprend après l’auxiliaire : avait**-il**.') },
        { from: 'Il s’était **à peine** assis que le téléphone a sonné.', start: 'À peine', answers: ['s’était-il assis que le téléphone a sonné'], why: b('**S’** stays before the verb, only **il** moves: s’était**-il** assis que…', '**S’** reste devant le verbe, seul **il** se déplace : s’était**-il** assis que…') },
      ],
      learn: b('In the present, the inversion with je suits a few verbs only: **ai-je**, **suis-je**, **puis-je**, **dois-je**… Otherwise, write **peut-être que je**…', 'Au présent, l’inversion avec je ne convient qu’à quelques verbes : **ai-je**, **suis-je**, **puis-je**, **dois-je**… Sinon, écrivez **peut-être que je**…'),
    },
    {
      kind: 'cloze', look: 'page', title: b('Two minutes with the winner', 'Deux minutes avec la gagnante'), prompt: b('Selma knows what she wants, and stresses it. Complete her answers.', 'Selma sait ce qu’elle veut, et elle insiste. Complétez ses réponses.'),
      text: 'Selma, qu’est-ce qui vous a aidée à gagner ?\n___ m’a aidée, c’est le silence.\n\nVous ne vous entraînez donc pas chez vous ?\nNon, mon frère apprend la trompette. C’est chez ma grand-mère ___ je travaille.\n\nElle joue aussi ?\nC’est à elle ___ je dois tout. Elle triche un peu, d’ailleurs.\n\nQu’aimez-vous dans ce jeu ?\nCe que j’aime, ___ voir l’adversaire enlever ses lunettes.\n\nEt la coupe ?\nCe n’est pas la coupe ___ me plaît le plus, c’est le gâteau.\n\nEt maintenant ?\n___ je rêve, c’est d’une grasse matinée.',
      gaps: [
        { a: 'Ce qui', o: ['Ce qui', 'Ce que', 'Ce dont'], why: b('Subject of m’a aidée: **ce qui**.', 'Sujet de m’a aidée : **ce qui**.') },
        { a: 'que', o: ['que', 'où', 'dont'], why: b('C’est + chez ma grand-mère + **que**. The place is already given by chez, so not où.', 'C’est + chez ma grand-mère + **que**. Le lieu est déjà indiqué par chez, donc pas de où.') },
        { a: 'que', o: ['que', 'à qui', 'dont'], why: b('The preposition à is already there, before elle: c’est **à elle que**.', 'La préposition à est déjà là, devant elle : c’est **à elle que**.') },
        { a: 'c’est', o: ['c’est', 'il est', 'cela'], why: b('**Ce que** j’aime, **c’est**…: the second half opens with c’est.', '**Ce que** j’aime, **c’est**… : la seconde moitié commence par c’est.') },
        { a: 'qui', o: ['qui', 'que', 'dont'], why: b('Subject of me plaît: c’est… **qui**.', 'Sujet de me plaît : c’est… **qui**.') },
        { a: 'Ce dont', o: ['Ce dont', 'Ce que', 'Dont'], why: b('Rêver **de** quelque chose: **ce dont** je rêve.', 'Rêver **de** quelque chose : **ce dont** je rêve.') },
      ],
      learn: b('**C’est à Bordeaux que** nous jouons, not « où »: after c’est + a preposition + a place, use **que**.', '**C’est à Bordeaux que** nous jouons, et non « où » : après c’est + une préposition + un lieu, on met **que**.'),
    },
    {
      kind: 'talk', who: 'Lise, journaliste', prompt: b('Now the loser’s turn. Answer for Léopold.', 'Au tour du perdant. Répondez à la place de Léopold.'),
      scene: b('Léopold has lost his knight, not his manners. He speaks the French of the newspapers of his youth.', 'Léopold a perdu son cavalier, pas ses bonnes manières. Il parle le français des journaux de sa jeunesse.'),
      turns: [
        { them: 'Monsieur Kessler, avez-vous sous-estimé votre adversaire ?' },
        { say: ['Peut-être l’ai-je trouvée un peu jeune.', 'Peut-être que l’ai-je trouvée un peu jeune.', 'Peut-être je l’ai-je trouvée un peu jeune.'], why: b('One je, after the auxiliary, and no que: peut-être **l’ai-je** trouvée.', 'Un seul je, après l’auxiliaire, et pas de que : peut-être **l’ai-je** trouvée.') },
        { them: 'Vous aviez pourtant l’avantage au début.' },
        { say: ['C’est au neuvième coup que tout a basculé.', 'C’est au neuvième coup où tout a basculé.', 'C’est au neuvième coup dont tout a basculé.'], why: b('To stress a moment: **c’est**… **que**. Au already introduces it.', 'Pour insister sur un moment : **c’est**… **que**. Au l’introduit déjà.') },
        { them: 'Que s’est-il passé ?' },
        { say: ['À peine avais-je avancé mon cavalier qu’elle l’a pris.', 'À peine avais-je avancé mon cavalier dès qu’elle l’a pris.', 'À peine j’avais-je avancé mon cavalier qu’elle l’a pris.'], why: b('**À peine** + inversion, then **que**: à peine avais-je… qu’elle…', '**À peine** + inversion, puis **que** : à peine avais-je… qu’elle…') },
        { them: 'Allez-vous arrêter la compétition ?' },
        { say: ['Non. Ce dont j’ai besoin, c’est d’une revanche.', 'Non. Ce que j’ai besoin, c’est d’une revanche.', 'Non. Ce qui j’ai besoin, c’est d’une revanche.'], why: b('Avoir besoin **de**: **ce dont** j’ai besoin.', 'Avoir besoin **de** : **ce dont** j’ai besoin.') },
        { them: 'Et si elle gagne encore ?' },
        { say: ['Alors sans doute me donnera-t-elle des leçons.', 'Alors sans doute me donnera-elle des leçons.', 'Alors sans doute que me donnera-t-elle des leçons.'], why: b('Donnera ends in a vowel: donnera**-t-**elle. And no que with the inversion.', 'Donnera finit par une voyelle : donnera**-t-**elle. Et pas de que avec l’inversion.') },
      ],
      learn: b('Verbs with de take **ce dont**: avoir besoin de, se souvenir de, parler de. **Ce dont** je me souviens, c’est de sa patience.', 'Les verbes construits avec de demandent **ce dont** : avoir besoin de, se souvenir de, parler de. **Ce dont** je me souviens, c’est de sa patience.'),
    },
    {
      kind: 'order', prompt: b('The last line of the article. Build it. One tile is not needed.', 'La dernière phrase de l’article. Construisez-la. Une étiquette est en trop.'),
      words: ['À peine', 'avait-elle', 'posé', 'sa coupe', 'que', 'la revanche', 'commençait'], extra: ['dès que'],
      tr: { en: 'She had hardly put down her trophy when the rematch began.', fr: 'Sa coupe était à peine sur la table, et l’on rejouait déjà.' },
      explain: b('**À peine** opens the sentence: inversion, avait**-elle**, then **que** for what follows at once.', '**À peine** ouvre la phrase : inversion, avait**-elle**, puis **que** pour l’action qui suit aussitôt.'),
      learn: b('English says hardly… when, French usually says **à peine**… **que**: À peine est-il rentré **qu’**il repart.', 'Après **à peine**, la suite commence le plus souvent par **que** : À peine est-il rentré **qu’**il repart.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'C1', fr: 'Le musée est bondé l’après-midi ; aussi ___ nos billets pour 9 heures.', options: ['avons-nous réservé', 'que nous avons réservé', 'nous avons-nous réservé', 'avons réservé nous'], point: b('Inversion after aussi', 'L’inversion après aussi'), why: b('Aussi in first place means that is why: inversion, **avons-nous** réservé.', 'Aussi en tête veut dire c’est pourquoi : inversion, **avons-nous** réservé.') },
      { task: 'same', level: 'C1', fr: '**Elle a probablement oublié** notre rendez-vous.', options: ['Sans doute a-t-elle oublié', 'À peine a-t-elle oublié', 'Aussi a-t-elle oublié', 'C’est elle qui a oublié'], point: b('Meaning of sans doute', 'Le sens de sans doute'), why: b('**Sans doute** means probably. Aussi would mean that is why.', '**Sans doute** veut dire probablement. Aussi voudrait dire c’est pourquoi.') },
      { task: 'error', level: 'C1', fr: '[[C’est à Dakar]] [[où]] [[ma grand-mère]] [[est née]].', answer: 1, fix: 'que', point: b('Emphasis: c’est… que', 'L’insistance : c’est… que'), why: b('À already introduces the place: c’est à Dakar **que**.', 'À introduit déjà le lieu : c’est à Dakar **que**.') },
      { task: 'gap', level: 'C1', fr: 'À peine ___ de la gare que l’orage a éclaté.', options: ['étions-nous sortis', 'avions-nous sortis', 'que nous étions sortis', 'nous étions-nous sortis'], point: b('À peine… que', 'À peine… que'), why: b('À peine + inversion. Sortir de takes **être**: étions-nous sortis.', 'À peine + inversion. Sortir de se conjugue avec **être** : étions-nous sortis.') },
      { task: 'gap', level: 'C1', fr: 'Ce ___ je suis fière, c’est de la patience de mon équipe.', options: ['dont', 'que', 'qui', 'duquel'], point: b('Ce qui, ce que, ce dont', 'Ce qui, ce que, ce dont'), why: b('Être fier **de** quelque chose: ce **dont** je suis fière.', 'Être fier **de** quelque chose : ce **dont** je suis fière.') },
      { task: 'situation', level: 'C1', fr: 'Dans une lettre, vous avancez une explication avec prudence. Vous écrivez :', options: ['Peut-être ce retard s’explique-t-il par les travaux.', 'Peut-être ce retard s’explique-il par les travaux.', 'Peut-être que ce retard s’explique-t-il par les travaux.', 'À coup sûr, ce retard s’explique par les travaux.'], point: b('Inversion with a noun', 'L’inversion avec un nom'), why: b('Ce retard stays, **il** repeats it, with **-t-** between two vowels. À coup sûr means for certain: no caution there.', 'Ce retard reste, **il** le reprend, avec **-t-** entre deux voyelles. À coup sûr exprime une certitude, sans aucune prudence.') },
    ],
  },
};

export default drill;
