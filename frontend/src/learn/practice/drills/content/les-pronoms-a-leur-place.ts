// B1 grammar, a workshop: two pronouns in the same sentence.
import { b } from '../../../types';
import type { Drill } from '../types';

const ORDER = b('Order before the verb: me, te, nous, vous, then le, la, les, then lui, leur, then y, then en.', 'Ordre devant le verbe : me, te, nous, vous, puis le, la, les, puis lui, leur, puis y, puis en.');

const drill: Drill = {
  id: 'les-pronoms-a-leur-place',
  memo: {
    title: b('Two pronouns, one order', 'Deux pronoms, un seul ordre'),
    body: b(
      'Two pronouns stand **before the verb**, always in the order of the table: read it from left to right.\n\nWith two verbs, they stand before the **infinitive**: Je vais **le lui** dire.\n\nIn an order (affirmative imperative), they come **after** the verb, with hyphens: Donne-**le-moi** ! In the negative, they go back before it: Ne **me le** donne pas !',
      'Deux pronoms se placent **devant le verbe**, toujours dans l’ordre du tableau : lisez-le de gauche à droite.\n\nAvec deux verbes, ils se placent devant l’**infinitif** : Je vais **le lui** dire.\n\nPour donner un ordre (impératif affirmatif), ils passent **après** le verbe, avec des traits d’union : Donne-**le-moi** ! À la forme négative, ils reviennent devant : Ne **me le** donne pas !',
    ),
    table: {
      head: ['1', '2', '3', '4', '5'],
      rows: [['me, te, se, nous, vous', 'le, la, les', 'lui, leur', 'y', 'en']],
    },
    examples: [
      { fr: 'Je **le lui** donne.', note: b('Le livre (2), à Paul (3).', 'Le livre (2), à Paul (3).') },
      { fr: 'Elle **m’en** parle souvent.', note: b('À moi (1), de son travail (5).', 'À moi (1), de son travail (5).') },
      { fr: 'Je vais **leur en** offrir.', note: b('À mes parents (3), des fleurs (5).', 'À mes parents (3), des fleurs (5).') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('First, choose the right pronoun. What replaces the words after the verb?', 'D’abord, choisissez le bon pronom. Qu’est-ce qui remplace les mots après le verbe ?'),
      buckets: ['y', 'en', 'lui, leur'],
      items: [
        { text: 'penser à ses vacances', bucket: 0 }, { text: 'aller à Montréal', bucket: 0 }, { text: 'répondre à une lettre', bucket: 0 },
        { text: 'parler de son travail', bucket: 1 }, { text: 'acheter du pain', bucket: 1 }, { text: 'avoir besoin d’aide', bucket: 1 },
        { text: 'téléphoner à sa mère', bucket: 2 }, { text: 'répondre à un client', bucket: 2 }, { text: 'plaire à ses collègues', bucket: 2 },
      ],
      explain: b('À + a thing or a place: **y**. De + a thing, or a quantity: **en**. À + a person: **lui, leur**.', 'À + une chose ou un lieu : **y**. De + une chose, ou une quantité : **en**. À + une personne : **lui, leur**.'),
      learn: b('**Penser à** is an exception. Ses vacances ? Il **y** pense. But with a person: sa mère ? Il pense **à elle**.', '**Penser à** est une exception. Ses vacances ? Il **y** pense. Mais avec une personne : sa mère ? Il pense **à elle**.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Match each sentence with its short version.', 'Associez chaque phrase à sa version courte.'),
      pairs: [
        ['Je donne les clés à Paul.', 'Je les lui donne.'],
        ['Je donne la clé aux voisins.', 'Je la leur donne.'],
        ['Je parle du projet à Paul.', 'Je lui en parle.'],
        ['Je vous donne la clé.', 'Je vous la donne.'],
        ['J’emmène Paul à la gare.', 'Je l’y emmène.'],
        ['Je donne des conseils aux voisins.', 'Je leur en donne.'],
      ],
      learn: b('Say them aloud as one block: **je te le**, **je te la**, **je le lui**, **je la leur**. Your ear will find the order before the rule does.', 'Répétez-les à voix haute, en un seul bloc : **je te le**, **je te la**, **je le lui**, **je la leur**. L’oreille trouve l’ordre avant la règle.'),
    },
    {
      kind: 'place', prompt: b('Put the two pronouns in their place.', 'Mettez les deux pronoms à leur place.'),
      rounds: [
        { from: 'Je prête souvent **ma voiture à Léa**.', words: ['Je', 'prête', 'souvent'], tiles: [{ w: 'la', at: 1 }, { w: 'lui', at: 1 }], full: 'Je la lui prête souvent.', why: ORDER },
        { from: 'Il **me** parle **de son voyage** tout le temps.', words: ['Il', 'parle', 'tout le temps'], tiles: [{ w: 'm’', at: 1 }, { w: 'en', at: 1 }], full: 'Il m’en parle tout le temps.', why: b('**En** always comes last. Me becomes m’ before a vowel.', '**En** est toujours le dernier. Me devient m’ devant une voyelle.') },
        { from: 'Nous allons montrer **les photos à nos amis**.', words: ['Nous', 'allons', 'montrer'], tiles: [{ w: 'les', at: 2 }, { w: 'leur', at: 2 }], full: 'Nous allons les leur montrer.', why: b('Two verbs: the pronouns stand before the infinitive.', 'Deux verbes : les pronoms se placent devant l’infinitif.') },
        { from: 'Je n’ai pas envoyé **le dossier à la directrice**.', words: ['Je', 'ne', 'ai', 'pas', 'envoyé'], tiles: [{ w: 'le', at: 2 }, { w: 'lui', at: 2 }], full: 'Je ne le lui ai pas envoyé.', why: b('In the passé composé, they stand before **avoir**, and after **ne**.', 'Au passé composé, ils se placent devant **avoir**, et après **ne**.') },
        { from: 'Donne **ce livre à ton frère** !', words: ['Donne'], tiles: [{ w: '-le', at: 1 }, { w: '-lui', at: 1 }], full: 'Donne-le-lui !', why: b('An order: after the verb, **le** first, with hyphens.', 'Un ordre : après le verbe, **le** d’abord, avec des traits d’union.') },
      ],
      learn: b('A shortcut: **me, te, nous, vous** come before **le, la, les**, but **lui, leur** come after. Je **te le** donne, je **le lui** donne.', 'Un raccourci : **me, te, nous, vous** passent avant **le, la, les**, mais **lui, leur** passent après. Je **te le** donne, je **le lui** donne.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Is the sentence right?', 'La phrase est-elle correcte ?'), choices: [b('Right', 'Correcte'), b('Wrong', 'Incorrecte')],
      items: [
        { fr: 'Je le te donne.', a: 1, why: b('Je **te le** donne.', 'Je **te le** donne.') },
        { fr: 'Je te le donne.', a: 0 },
        { fr: 'Il lui en parle.', a: 0 },
        { fr: 'Il en lui parle.', a: 1, why: b('En comes last: il **lui en** parle.', 'En est le dernier : il **lui en** parle.') },
        { fr: 'Je vais vous l’expliquer.', a: 0 },
        { fr: 'Donne-moi-le !', a: 1, why: b('Donne-**le-moi** !', 'Donne-**le-moi** !') },
        { fr: 'Tu leur la montres.', a: 1, why: b('Tu **la leur** montres.', 'Tu **la leur** montres.') },
        { fr: 'Tu la leur montres.', a: 0 },
        { fr: 'Ne me le dis pas !', a: 0, why: b('In the negative, the pronouns stand before the verb.', 'À la forme négative, les pronoms se placent devant le verbe.') },
        { fr: 'Je l’ai lui dit.', a: 1, why: b('Je **le lui** ai dit.', 'Je **le lui** ai dit.') },
        { fr: 'Je vous y emmène.', a: 0 },
        { fr: 'Nous nous y intéressons.', a: 0, why: b('S’intéresser **à** quelque chose: y.', 'S’intéresser **à** quelque chose : y.') },
      ],
      learn: b('When you hesitate, look for **en**: it is always the last pronoun, in a statement as in an order. Il **lui en** parle. Parle-**lui-en** !', 'Si vous hésitez, cherchez **en** : c’est toujours le dernier pronom, dans une phrase comme dans un ordre. Il **lui en** parle. Parle-**lui-en** !'),
    },
    {
      kind: 'talk', who: 'Inès', prompt: b('At the office, answer your colleague.', 'Au bureau, répondez à votre collègue.'),
      scene: b('Inès comes back from holiday and wants to know everything.', 'Inès revient de vacances et veut tout savoir.'),
      turns: [
        { them: 'Tu as envoyé le devis au client ?' },
        { say: ['Oui, je le lui ai envoyé ce matin.', 'Oui, je lui l’ai envoyé ce matin.', 'Oui, je l’ai envoyé lui ce matin.'], why: b('Le devis (le), au client (lui): je **le lui** ai envoyé.', 'Le devis (le), au client (lui) : je **le lui** ai envoyé.') },
        { them: 'Et les photos ? Les collègues les ont vues ?' },
        { say: ['Pas encore, je vais les leur montrer à midi.', 'Pas encore, je les vais leur montrer à midi.', 'Pas encore, je vais leur les montrer à midi.'], why: b('Both pronouns stand before the infinitive, **les** before **leur**.', 'Les deux pronoms sont devant l’infinitif, **les** avant **leur**.') },
        { them: 'On parle de la réunion à Marc ?' },
        { say: ['Oui, parlons-lui-en tout de suite.', 'Oui, parlons-en-lui tout de suite.', 'Oui, lui en parlons tout de suite.'], why: b('An order or a proposal: after the verb, and **en** last.', 'Un ordre ou une proposition : après le verbe, et **en** à la fin.') },
        { them: 'Il reste du café ?' },
        { say: ['Oui, sers-t’en une tasse !', 'Oui, sers-en-toi une tasse !', 'Oui, t’en sers une tasse !'], why: b('Toi becomes **t’** before en: sers-**t’en**.', 'Toi devient **t’** devant en : sers-**t’en**.') },
      ],
      learn: b('An order puts the pronouns after the verb, but the negative brings them back in front: **parlons-lui-en**, **ne lui en parlons pas**.', 'Un ordre place les pronoms après le verbe, mais la négation les ramène devant : **parlons-lui-en**, **ne lui en parlons pas**.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Two friends, one bike. Complete the messages.', 'Deux amis, un vélo. Complétez les messages.'),
      text: 'Tu peux me prêter ton vélo demain ?\n\nBien sûr, je ___ prête ! Il est dans la cave.\n\nMerci ! Et la clé de la cave ?\n\nJe ___ai déjà donnée la semaine dernière, non ?\n\nAh oui ! Et le casque de ta sœur ? Je peux ___ demander ?\n\nElle est au travail. Je vais ___ parler ce soir. Elle a deux casques, d’ailleurs.\n\nParfait. Dis-___ que je ferai attention !\n\nPromis. Et des vélos, il y ___ a trois : prends le bleu.',
      gaps: [
        { a: 'te le', o: ['te le', 'le te', 'te lui'], why: b('À toi (te), le vélo (le): **te le**.', 'À toi (te), le vélo (le) : **te le**.') },
        { a: 'te l’', o: ['te l’', 'la t’', 'te la'], why: b('À toi (te), la clé (l’): je **te l’**ai donnée.', 'À toi (te), la clé (l’) : je **te l’**ai donnée.') },
        { a: 'le lui', o: ['le lui', 'lui le', 'l’y'], why: b('Demander le casque (le) à ta sœur (lui): **le lui**.', 'Demander le casque (le) à ta sœur (lui) : **le lui**.') },
        { a: 'lui en', o: ['lui en', 'en lui', 'la lui'], why: b('Parler à elle (lui) de cela (en): **lui en**.', 'Parler à elle (lui) de cela (en) : **lui en**.') },
        { a: 'lui', o: ['lui', 'la', 'elle'], why: b('Dire **à** quelqu’un: dis-**lui**.', 'Dire **à** quelqu’un : dis-**lui**.') },
        { a: 'en', o: ['en', 'les', 'leur'], why: b('A number of things: il y **en** a trois.', 'Un nombre de choses : il y **en** a trois.') },
      ],
      learn: b('When they speak fast, French people often drop **le** before **lui**: « Je lui ai dit » for « Je **le lui** ai dit ». In writing, keep both.', 'À l’oral, on oublie souvent **le** devant **lui** : « Je lui ai dit » pour « Je **le lui** ai dit ». À l’écrit, gardez les deux.'),
    },
    {
      kind: 'order', prompt: b('Build the sentence. One word is not needed.', 'Construisez la phrase. Un mot est en trop.'),
      words: ['Ne', 'me', 'le', 'dis', 'pas', 'tout de suite'], extra: ['moi'], tr: 'Do not tell me right away.',
      explain: b('Negative order: the pronouns stand before the verb, **me le**.', 'Ordre négatif : les pronoms sont devant le verbe, **me le**.'),
      learn: b('Friends will say « Me le dis pas ! »: in everyday speech, **ne** often disappears. In writing and in an exam, keep it.', 'Entre amis, on entend « Me le dis pas ! » : à l’oral, **ne** disparaît souvent. À l’écrit et à l’examen, gardez-le.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with two pronouns.', 'Dites-le avec deux pronoms.'),
      rounds: [
        { from: 'Elle donne **son adresse à Karim**.', answers: ['Elle la lui donne.'], why: b('Son adresse (la), à Karim (lui).', 'Son adresse (la), à Karim (lui).') },
        { from: 'Je vais acheter **des fleurs à ma mère**.', answers: ['Je vais lui en acheter.'], why: b('À ma mère (lui), des fleurs (en), before the infinitive.', 'À ma mère (lui), des fleurs (en), devant l’infinitif.') },
        { from: 'Tu as parlé **de ce problème à tes parents** ?', answers: ['Tu leur en as parlé ?'], why: b('À tes parents (leur), de ce problème (en), before **as**.', 'À tes parents (leur), de ce problème (en), devant **as**.') },
      ],
      learn: b('**Les** makes the past participle agree, **en** usually does not: ces fleurs, je **les** ai achet**ées**; des fleurs, j’**en** ai achet**é**.', 'Avec **les**, le participe passé s’accorde ; avec **en**, en général, non : ces fleurs, je **les** ai achet**ées** ; des fleurs, j’**en** ai achet**é**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Des pommes ? Il y ___ a encore dans la cuisine.', options: ['en', 'les', 'le', 'leur'], point: b('En for a quantity', 'En pour une quantité'), why: b('Des pommes is a quantity: il y **en** a.', 'Des pommes est une quantité : il y **en** a.') },
      { task: 'gap', level: 'B1', fr: 'Ce livre est à Julie. Rends-___ !', options: ['le-lui', 'lui-le', 'la-lui', 'le-la'], point: b('Pronouns in an order', 'Les pronoms à l’impératif'), why: b('Le livre (le), à Julie (lui): rends-**le-lui**.', 'Le livre (le), à Julie (lui) : rends-**le-lui**.') },
      { task: 'same', level: 'B1', fr: '**Nous avons parlé de ce projet à la directrice.**', options: ['Nous lui en avons parlé.', 'Nous le lui avons parlé.', 'Nous en lui avons parlé.', 'Nous l’y avons parlé.'], point: b('Lui en, leur en', 'Lui en, leur en'), why: b('À la directrice (lui), de ce projet (en). **En** comes last.', 'À la directrice (lui), de ce projet (en). **En** est le dernier.') },
      { task: 'gap', level: 'B1', fr: 'Tes parents ne connaissent pas ton secret : je ne ___ ai jamais dit.', options: ['le leur', 'leur le', 'les leur', 'le les'], point: b('Le lui, le leur', 'Le lui, le leur'), why: b('Ton secret (le), à tes parents (leur): je ne **le leur** ai jamais dit.', 'Ton secret (le), à tes parents (leur) : je ne **le leur** ai jamais dit.') },
      { task: 'error', level: 'B1', fr: '[[Si tu vois Paul,]] [[dis-lui-le]] [[avant la réunion]] [[de demain]].', answer: 1, fix: 'dis-le-lui', point: b('Pronouns in an order', 'Les pronoms à l’impératif'), why: b('In an order, **le** comes before **lui**: dis-le-lui.', 'À l’impératif, **le** vient avant **lui** : dis-le-lui.') },
    ],
  },
};

export default drill;
