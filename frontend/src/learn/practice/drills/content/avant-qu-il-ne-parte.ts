// C2 grammar, a workshop: ne explétif, ne without pas, and the imperfect subjunctive to recognise.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'avant-qu-il-ne-parte',
  memo: {
    title: b('A ne that denies, a ne that does not', 'Le ne qui nie et celui qui ne nie pas'),
    body: b(
      '**Ne alone = ne… pas**, in careful French, with pouvoir, savoir, oser and cesser: je n’ose sortir. **Je ne saurais** + infinitive means I cannot.\n\n**Ne explétif** has no negative meaning and is optional. It comes after avant que, à moins que, de peur que, craindre que, éviter que (+ subjunctive), and after plus… que, moins… que (+ indicative).\n\n**Imperfect subjunctive**: to recognise in books. With il, it ends in **-ât**, **-ît**, **-ût** or **-înt**: il fallait qu’il **vînt** = qu’il vienne. **Fût-il** riche = même s’il était riche. **Ne fût-ce que** = even if only.',
      '**Ne seul = ne… pas**, dans la langue soignée, avec pouvoir, savoir, oser et cesser : je n’ose sortir. **Je ne saurais** + infinitif veut dire je ne peux pas.\n\n**Le ne explétif** n’a aucun sens négatif, et il est facultatif. On le trouve après avant que, à moins que, de peur que, craindre que, éviter que (+ subjonctif), et après plus… que, moins… que (+ indicatif).\n\n**L’imparfait du subjonctif** : à reconnaître dans les livres. Avec il, il finit par **-ât**, **-ît**, **-ût** ou **-înt** : il fallait qu’il **vînt** = qu’il vienne. **Fût-il** riche = même s’il était riche. **Ne fût-ce que** = même si ce n’est que.',
    ),
    table: {
      head: [b('Sentence', 'Phrase'), b('Does ne deny?', 'Ne est-il négatif ?'), b('Meaning', 'Sens')],
      rows: [
        ['Rentrons avant qu’il ne neige.', b('no', 'non'), 'Rentrons avant la neige.'],
        ['Je crains qu’il ne neige.', b('no', 'non'), 'J’ai peur de la neige.'],
        ['Je crains qu’il ne neige pas.', b('yes', 'oui'), 'J’ai peur d’un hiver sans neige.'],
        ['Il ne cesse de neiger.', b('yes', 'oui'), 'Il neige sans arrêt.'],
        ['Je ne saurais skier.', b('yes', 'oui'), 'Je ne peux pas skier.'],
      ],
    },
    examples: [
      { fr: 'Il fait plus froid que je **ne** pensais.', note: b('A comparison: ne is optional, and the verb is in the indicative.', 'Une comparaison : ne est facultatif, et le verbe est à l’indicatif.') },
      { fr: '**Qu’à cela ne tienne**, nous irons à pied.', note: b('A set phrase: that is no obstacle.', 'Une expression figée : ce n’est pas un obstacle.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('One small word changes everything. Match each sentence with its meaning.', 'Un petit mot change tout. Associez chaque phrase à son sens.'),
      pairs: [
        ['Je crains qu’il ne vienne.', 'J’ai peur de sa visite.'],
        ['Je crains qu’il ne vienne pas.', 'J’ai peur de son absence.'],
        ['Je n’ose l’inviter.', 'Le courage me manque pour l’inviter.'],
        ['Je ne saurais l’inviter.', 'Il m’est impossible de l’inviter.'],
        ['Je ne cesse de l’inviter.', 'Je l’invite sans arrêt.'],
        ['Je n’ai que faire de ses invitations.', 'Ses invitations ne m’intéressent pas.'],
      ],
      learn: b('**Je crains qu’il ne vienne** and **je crains qu’il vienne** say the same thing. To deny, you need **ne… pas** here.', '**Je crains qu’il ne vienne** et **je crains qu’il vienne** disent la même chose. Pour nier, il faut ici **ne… pas**.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Does this ne really deny something?', 'Ce ne exprime-t-il une vraie négation ?'), choices: [b('Yes, a real negative', 'Oui, une négation'), b('No, it can go', 'Non, on peut l’enlever')],
      items: [
        { fr: 'Montez avant que le train ne parte.', a: 1, why: b('Avant que le train parte: the same meaning without ne.', 'Avant que le train parte : le même sens sans ne.') },
        { fr: 'Elle n’ose l’avouer.', a: 0, why: b('Ne alone with **oser**: elle n’ose pas l’avouer.', 'Ne seul avec **oser** : elle n’ose pas l’avouer.') },
        { fr: 'Je crains que le café ne soit froid.', a: 1, why: b('**Craindre que**: I think that the coffee is cold.', '**Craindre que** : je pense que le café est froid.') },
        { fr: 'Je crains que ce café ne soit pas chaud.', a: 0, why: b('**Ne… pas**: a real negative, even after craindre que.', '**Ne… pas** : une vraie négation, même après craindre que.') },
        { fr: 'Il est plus rusé que vous ne le croyez.', a: 1, why: b('After **plus… que**: ne is optional.', 'Après **plus… que** : ne est facultatif.') },
        { fr: 'Je ne saurais vous répondre.', a: 0 },
        { fr: 'Il parle bas, de peur qu’on ne l’entende.', a: 1, why: b('**De peur que**: he does not want to be heard, and ne adds nothing.', '**De peur que** : il ne veut pas être entendu, et ne n’ajoute rien.') },
        { fr: 'Sa montre ne cesse de retarder.', a: 0, why: b('Ne alone with **cesser**: the watch does not stop losing time.', 'Ne seul avec **cesser** : la montre retarde sans arrêt.') },
        { fr: 'À moins qu’il ne neige, nous partirons.', a: 1 },
        { fr: 'Je ne puis accepter ce cadeau.', a: 0, why: b('Ne alone with **pouvoir**: je ne peux pas accepter.', 'Ne seul avec **pouvoir** : je ne peux pas accepter.') },
        { fr: 'Tenez votre fils par la main, pour éviter qu’il ne tombe.', a: 1 },
      ],
      learn: b('Test: take **ne** away. « Avant qu’il **ne** parte » keeps its meaning: ne is explétif. « Il **ne** cesse de parler » would say the opposite: a real negative.', 'Test : enlevez **ne**. « Avant qu’il **ne** parte » garde son sens : ne est explétif. « Il **ne** cesse de parler » dirait le contraire : c’est une vraie négation.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Kléber Lacombe runs the station. He has found a glove, and picked up his best pen. Complete his letter.', 'Kléber Lacombe dirige la gare. Il a trouvé un gant et pris sa plus belle plume. Complétez sa lettre.'),
      text: 'Bordeaux, gare Saint-Jean, le 4 mars 1926\n\nMademoiselle,\n\nVous avez oublié un gant sur un banc, juste avant que votre train ne ___. J’ai couru, mais une locomotive va plus vite qu’un chef de gare ne le ___.\n\nJe ne ___ vous dire à quel point ce gant est jaune : il éclaire tout mon bureau. Je l’ai mis sous clé, de peur qu’on ne le ___. Mes collègues ne ___ de m’interroger à son sujet.\n\nPeut-être ne repasserez-vous pas avant l’été ? Qu’à cela ne ___ : je le garderai jusqu’à votre retour, à moins que vous n’y ___.\n\nVotre dévoué,\nKléber Lacombe, chef de gare',
      gaps: [
        { a: 'partît', o: ['partît', 'partit', 'partait'], why: b('**Avant que** + subjunctive. **Partît**, with its circumflex, is the imperfect subjunctive. Today: ne parte.', '**Avant que** + subjonctif. **Partît**, avec son accent circonflexe, est l’imparfait du subjonctif. Aujourd’hui : ne parte.') },
        { a: 'voudrait', o: ['voudrait', 'veuille', 'voulût'], why: b('After **plus… que**, no subjunctive: the indicative or the conditional, ne le **voudrait**.', 'Après **plus… que**, pas de subjonctif : l’indicatif ou le conditionnel, ne le **voudrait**.') },
        { a: 'saurais', o: ['saurais', 'serais', 'sache'], why: b('**Je ne saurais** + infinitive: I cannot, in careful French.', '**Je ne saurais** + infinitif : je ne peux pas, dans la langue soignée.') },
        { a: 'vole', o: ['vole', 'volera', 'vola'], why: b('**De peur que** + subjunctive: qu’on ne le **vole**. This ne has no negative meaning.', '**De peur que** + subjonctif : qu’on ne le **vole**. Ce ne n’a pas de sens négatif.') },
        { a: 'cessent', o: ['cessent', 'osent', 'peuvent'], why: b('**Ne cesser de** + infinitive. Oser and pouvoir are not followed by de.', '**Ne cesser de** + infinitif. Oser et pouvoir ne sont pas suivis de de.') },
        { a: 'tienne', o: ['tienne', 'tient', 'tiendra'], why: b('**Qu’à cela ne tienne**: a set phrase, in the subjunctive. That is no obstacle.', '**Qu’à cela ne tienne** : une expression figée, au subjonctif. Ce n’est pas un obstacle.') },
        { a: 'renonciez', o: ['renonciez', 'renoncez', 'renoncerez'], why: b('**À moins que** + subjunctive: que vous n’y **renonciez**.', '**À moins que** + subjonctif : que vous n’y **renonciez**.') },
      ],
      learn: b('Ne often follows avant que, but the Académie française advises against it after **sans que**: Il est parti sans qu’on le **sache**.', 'Ne accompagne souvent avant que, mais l’Académie française le déconseille après **sans que** : Il est parti sans qu’on le **sache**.'),
    },
    {
      kind: 'table', prompt: b('Kléber has read too many novels. Beside each literary form, write its infinitive or the form used today.', 'Kléber a lu trop de romans. À côté de chaque forme littéraire, écrivez l’infinitif ou la forme d’aujourd’hui.'),
      cols: [b('Il fallait… (in a novel)', 'Il fallait… (dans un roman)'), b('Infinitive', 'Infinitif'), b('Il fallait… (today)', 'Il fallait… (aujourd’hui)')],
      rows: [
        ['qu’il fût', 'être', { a: ['qu’il soit', 'soit'] }],
        ['qu’il eût', 'avoir', { a: ['qu’il ait', 'ait'] }],
        ['qu’il vînt', 'venir', { a: ['qu’il vienne', 'vienne'] }],
        ['qu’il pût', { a: ['pouvoir'] }, 'qu’il puisse'],
        ['qu’il allât', 'aller', { a: ['qu’il aille', 'aille'] }],
        ['qu’il sût', { a: ['savoir'] }, 'qu’il sache'],
        ['qu’il fît', 'faire', { a: ['qu’il fasse', 'fasse'] }],
        ['qu’il prît', 'prendre', { a: ['qu’il prenne', 'prenne'] }],
      ],
      why: b('The literary form is built on the passé simple: il fut, qu’il **fût**; il alla, qu’il **allât**. Today, the present subjunctive does the job.', 'La forme littéraire vient du passé simple : il fut, qu’il **fût** ; il alla, qu’il **allât**. Aujourd’hui, le subjonctif présent la remplace.'),
      learn: b('In a novel, **il eût aimé** partir often means **il aurait aimé** partir. The circumflex tells it from il eut aimé, a passé antérieur.', 'Dans un roman, **il eût aimé** partir signifie souvent **il aurait aimé** partir. L’accent le distingue de il eut aimé, un passé antérieur.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it in careful French, with the start shown.', 'Dites-le dans une langue soignée, avec le début proposé.'),
      rounds: [
        { from: 'Partons : il va pleuvoir.', start: 'Partons avant qu’il', answers: ['ne pleuve', 'pleuve'], why: b('**Avant que** + subjunctive: qu’il ne **pleuve**. The ne is optional.', '**Avant que** + subjonctif : qu’il ne **pleuve**. Le ne est facultatif.') },
        { from: 'Fermez la porte : le chat pourrait sortir.', start: 'Fermez la porte, de peur que le chat', answers: ['ne sorte', 'sorte', 'ne puisse sortir', 'puisse sortir'], why: b('**De peur que** + subjunctive: que le chat ne **sorte**. The ne is optional.', '**De peur que** + subjonctif : que le chat ne **sorte**. Le ne est facultatif.') },
        { from: 'Je ne peux pas vous le promettre.', start: 'Je ne saurais', answers: ['vous le promettre'], why: b('**Je ne saurais** + infinitive, without pas.', '**Je ne saurais** + infinitif, sans pas.') },
        { from: 'Je croyais Sidonie moins têtue.', start: 'Sidonie est plus têtue que je', answers: ['ne le croyais', 'le croyais', 'ne croyais', 'croyais', 'ne la croyais', 'la croyais'], why: b('**Plus… que** + indicative: que je ne le **croyais**. Ne and le are optional.', '**Plus… que** + indicatif : que je ne le **croyais**. Ne et le sont facultatifs.') },
      ],
      learn: b('After **plus… que**, **moins… que**, **autre… que**, the verb is in the indicative or the conditional: Il est plus tard que je ne **pensais**.', 'Après **plus… que**, **moins… que**, **autre… que**, le verbe est à l’indicatif ou au conditionnel : Il est plus tard que je ne **pensais**.'),
    },
    {
      kind: 'odd', prompt: b('Three forms follow the same rule. Which one does not?', 'Trois formes suivent la même règle. Laquelle s’en écarte ?'),
      rounds: [
        { words: ['il n’ose parler', 'avant qu’il ne parle', 'de peur qu’il ne parle', 'à moins qu’il ne parle'], why: b('**Il n’ose parler** is a real negative: he does not dare. In the other three, ne can be left out.', '**Il n’ose parler** est une vraie négation : il n’en a pas le courage. Dans les trois autres, on peut supprimer ne.') },
        { words: ['il fut', 'il fût', 'il eût', 'il vînt'], why: b('**Il fut** has no circumflex: passé simple, an indicative. The others are imperfect subjunctives.', '**Il fut** n’a pas d’accent circonflexe : c’est un passé simple, à l’indicatif. Les autres sont des imparfaits du subjonctif.') },
        { words: ['parce que', 'avant que', 'à moins que', 'de crainte que'], why: b('**Parce que** takes the indicative, and never this ne. The other three take the subjunctive, often with ne.', '**Parce que** demande l’indicatif, sans ne explétif. Les trois autres demandent le subjonctif, souvent avec ne.') },
        { words: ['que je sache', 'que je susse', 'que je vinsse', 'que je fusse'], why: b('**Que je sache** is a present subjunctive. The other three are imperfect: savoir, venir, être.', '**Que je sache** est un subjonctif présent. Les trois autres sont à l’imparfait : savoir, venir, être.') },
      ],
      learn: b('**Que je sache**, at the end of a sentence, means as far as I know: Il n’est pas marié, **que je sache**.', '**Que je sache**, en fin de phrase, veut dire d’après ce que je sais : Il n’est pas marié, **que je sache**.'),
    },
    {
      kind: 'talk', who: 'Kléber Lacombe', prompt: b('Three months later, Sidonie steps off a train in Bordeaux. Answer for her.', 'Trois mois plus tard, Sidonie descend d’un train à Bordeaux. Répondez à sa place.'),
      scene: b('She changes trains here. She is wearing one yellow glove, in the middle of June.', 'Elle change de train ici. Elle porte un seul gant jaune, en plein mois de juin.'),
      turns: [
        { them: 'Mademoiselle ! Votre correspondance part dans deux minutes.' },
        { say: ['Rendez-moi vite mon gant avant qu’elle ne parte !', 'Rendez-moi vite mon gant avant qu’elle ne part !', 'Rendez-moi vite mon gant avant qu’elle ne partira !'], why: b('**Avant que** + subjunctive: qu’elle ne **parte**.', '**Avant que** + subjonctif : qu’elle ne **parte**.') },
        { them: 'Comment savez-vous que je l’ai encore ?' },
        { say: ['Vous êtes plus sentimental que vous ne le dites.', 'Vous êtes plus sentimental que vous ne le dites pas.', 'Vous êtes plus sentimental que vous ne le dissiez.'], why: b('After plus… que: ne alone, with no pas, and the indicative, **dites**.', 'Après plus… que : ne seul, sans pas, et l’indicatif, **dites**.') },
        { them: 'Je l’avoue : je craignais que vous ne revinssiez pas.' },
        { say: ['Vous aviez donc peur de mon absence ?', 'Vous aviez donc peur de mon retour ?', 'Vous étiez donc certain de mon retour ?'], why: b('**Ne revinssiez pas**: a real negative, with pas. He was afraid that she would not come back.', '**Ne revinssiez pas** : une vraie négation, avec pas. Il avait peur qu’elle ne revienne pas.') },
        { them: 'Que voulez-vous d’abord : le gant, ou un café avec moi ?' },
        { say: ['Je ne saurais choisir : les deux !', 'Je ne serais choisir : les deux !', 'Je ne saurais de choisir : les deux !'], why: b('**Je ne saurais** + infinitive, with no preposition: savoir, not être.', '**Je ne saurais** + infinitif, sans préposition : c’est savoir, et non être.') },
        { them: 'Mais alors, votre train ?' },
        { say: ['Qu’à cela ne tienne : je prendrai le suivant.', 'Qu’à cela ne tient : je prendrai le suivant.', 'Qu’à cela ne tiendra : je prendrai le suivant.'], why: b('A set phrase, always in the subjunctive: **qu’à cela ne tienne**.', 'Une expression figée, toujours au subjonctif : **qu’à cela ne tienne**.') },
      ],
      learn: b('**Qu’à cela ne tienne** answers an objection: that will not stop us. Il pleut ? **Qu’à cela ne tienne**, j’ai un parapluie.', '**Qu’à cela ne tienne** répond à une objection : ce n’est pas cela qui nous arrêtera. Il pleut ? **Qu’à cela ne tienne**, j’ai un parapluie.'),
    },
    {
      kind: 'order', prompt: b('Sidonie says goodbye. Build her sentence. One word is not needed.', 'Sidonie prend congé. Construisez sa phrase. Un mot est en trop.'),
      words: ['Je', 'reviendrais', 'ne', 'fût-ce', 'que', 'pour', 'ce gant'], extra: ['soit'],
      alt: [['ne', 'fût-ce', 'que', 'pour', 'ce gant', 'Je', 'reviendrais']],
      tr: { en: 'I would come back, if only for this glove.', fr: 'Ce gant me suffirait comme raison de revenir.' },
      explain: b('**Ne fût-ce que** + a reason: if only. Fût is the imperfect subjunctive of être.', '**Ne fût-ce que** + une raison : même pour cette seule raison. Fût est l’imparfait du subjonctif d’être.'),
      learn: b('In everyday French, **ne fût-ce que** becomes **ne serait-ce que**: Viens, **ne serait-ce que** cinq minutes.', 'Dans la langue courante, **ne fût-ce que** devient **ne serait-ce que** : Viens, **ne serait-ce que** cinq minutes.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'C2', fr: 'Rangez un peu le salon avant qu’elle ne ___.', options: ['vienne', 'vient', 'viendra', 'venait'], point: b('Mood after avant que', 'Le mode après avant que'), why: b('**Avant que** + subjunctive, with or without ne: qu’elle ne **vienne**.', '**Avant que** + subjonctif, avec ou sans ne : qu’elle ne **vienne**.') },
      { task: 'same', level: 'C2', fr: 'La chanteuse redoute **qu’on ne la reconnaisse**.', options: ['d’être reconnue', 'de ne pas être reconnue', 'de reconnaître quelqu’un', 'de n’avoir reconnu personne'], point: b('Meaning of the ne explétif', 'Le sens du ne explétif'), why: b('After **redouter que**, ne alone does not deny: she would rather go unnoticed.', 'Après **redouter que**, ne seul ne nie rien : elle préfère passer inaperçue.') },
      { task: 'gap', level: 'C2', fr: 'Le général exigea que chacun ___ présent à l’aube.', options: ['fût', 'fut', 'était', 'serait'], point: b('Imperfect subjunctive', 'L’imparfait du subjonctif'), why: b('**Exiger que** + subjunctive. In this literary sentence, the imperfect: **fût**, with a circumflex.', '**Exiger que** + subjonctif. Dans cette phrase littéraire, l’imparfait : **fût**, avec un accent circonflexe.') },
      { task: 'same', level: 'C2', fr: 'Je **ne saurais** vous donner tort.', options: ['ne peux', 'n’ose', 'ne veux plus', 'ne sais plus'], point: b('Je ne saurais', 'Je ne saurais'), why: b('**Je ne saurais** + infinitive: I cannot. It is not about knowing.', '**Je ne saurais** + infinitif : je ne peux pas. Il ne s’agit pas de connaissance.') },
      { task: 'error', level: 'C2', fr: '[[Il est moins naïf]] [[que tu ne le crois pas]], [[malgré]] [[son air distrait]].', answer: 1, fix: 'que tu ne le crois', point: b('Ne in a comparison', 'Ne dans une comparaison'), why: b('In a comparison, **ne** stands alone, without pas: que tu ne le crois.', 'Dans une comparaison, **ne** est seul, sans pas : que tu ne le crois.') },
      { task: 'same', level: 'C2', fr: '**Fût-il** ministre, il ferait la queue comme tout le monde.', options: ['Même s’il était', 'Puisqu’il est', 'Dès qu’il fut', 'Avant d’être'], point: b('Fût-il, eût-il', 'Fût-il, eût-il'), why: b('**Fût-il** + noun: even if he were, with the main verb in the conditional.', '**Fût-il** + nom : même s’il était, avec un verbe principal au conditionnel.') },
    ],
  },
};

export default drill;
