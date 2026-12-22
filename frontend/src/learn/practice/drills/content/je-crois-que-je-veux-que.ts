// B1 grammar, a workshop: indicative or subjunctive after que.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'je-crois-que-je-veux-que',
  memo: {
    title: b('Do you say it is true, or do you want it?', 'Vous le dites, ou vous le voulez ?'),
    body: b(
      '**Indicative**: you present the idea as true, or nearly. Je crois qu’il **est** là.\n\n**Subjunctive**: you want it, you fear it, or it is only possible. Je veux qu’il **soit** là.\n\nThree surprises:\n**Espérer que** takes the indicative, often in the future.\n**Il est probable que** takes the indicative, **il est possible que** the subjunctive.\n**Avant que** takes the subjunctive, **après que** the indicative.\n\nIn the negative, **je ne crois pas que** usually takes the subjunctive, because there is a doubt.',
      '**Indicatif** : vous présentez l’idée comme vraie, ou presque. Je crois qu’il **est** là.\n\n**Subjonctif** : vous la voulez, vous en avez peur, ou elle est seulement possible. Je veux qu’il **soit** là.\n\nTrois surprises :\n**Espérer que** demande l’indicatif, souvent au futur.\n**Il est probable que** demande l’indicatif, **il est possible que** le subjonctif.\n**Avant que** demande le subjonctif, **après que** l’indicatif.\n\nÀ la forme négative, **je ne crois pas que** est en général suivi du subjonctif, parce qu’il y a un doute.',
    ),
    table: {
      head: [b('Indicative', 'Indicatif'), b('Subjunctive', 'Subjonctif')],
      rows: [
        ['je crois que, je pense que', 'je veux que, je voudrais que'],
        ['je sais que, je suis sûr que', 'il faut que, j’ai peur que'],
        ['j’espère que', 'je souhaite que'],
        ['il est probable que', 'il est possible que'],
        ['après que', 'avant que'],
      ],
    },
    examples: [
      { fr: 'J’espère qu’il **viendra**.', note: b('Espérer: indicative, here the future.', 'Espérer : indicatif, ici le futur.') },
      { fr: 'Je souhaite qu’il **vienne**.', note: b('Souhaiter: subjunctive. Yet the idea is very close.', 'Souhaiter : subjonctif. Pourtant, l’idée est très proche.') },
      { fr: 'Partons avant qu’il **soit** trop tard.', note: b('It is not too late yet: subjunctive.', 'Il n’est pas encore trop tard : subjonctif.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('What comes after these words?', 'Que met-on après ces expressions ?'),
      buckets: [b('The indicative', 'L’indicatif'), b('The subjunctive', 'Le subjonctif')],
      items: [
        { text: 'je crois que', bucket: 0 }, { text: 'je veux que', bucket: 1 }, { text: 'je suis sûr que', bucket: 0 }, { text: 'il est possible que', bucket: 1 },
        { text: 'j’espère que', bucket: 0 }, { text: 'avant que', bucket: 1 }, { text: 'il est probable que', bucket: 0 }, { text: 'j’ai peur que', bucket: 1 },
        { text: 'après que', bucket: 0 }, { text: 'je souhaite que', bucket: 1 },
      ],
      explain: b('Three to watch: **j’espère que**, **il est probable que** and **après que** take the indicative. After the last two, you will also hear the subjunctive: learn the rule.', 'Trois expressions à surveiller : **j’espère que**, **il est probable que** et **après que** demandent l’indicatif. Après les deux dernières, on entend aussi le subjonctif : retenez la règle.'),
      learn: b('Head or heart? What you think or know takes the indicative. What you want or fear takes the subjunctive.', 'La tête ou le cœur ? Ce qu’on pense ou qu’on sait : indicatif. Ce qu’on veut ou qu’on craint : subjonctif.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Marseille, a quiet building. Édith, on the third floor, watches her new neighbour. Complete her notebook.', 'Marseille, un immeuble tranquille. Édith, au troisième étage, observe son nouveau voisin. Complétez son carnet.'),
      text: 'Lundi. Le voisin du cinquième est arrivé avec une longue valise noire. Je crois qu’il ___ musicien.\n\nMardi. Il est rentré à deux heures du matin ! Il est possible qu’il ___ un métier bizarre.\n\nMercredi. J’ai entendu une scie dans son appartement. J’espère que ses intentions ___ honnêtes.\n\nJeudi. Un lapin blanc à sa fenêtre ! Je voudrais que mon mari ___ lui parler, mais il préfère regarder le football.\n\nVendredi. Quatre lapins ! Je suis sûre qu’il ___ un élevage dans sa salle de bain.\n\nSamedi. Cela suffit ! Il faut agir avant que tout l’immeuble ___ peur de lui.',
      gaps: [
        { a: 'est', o: ['est', 'soit', 'ait'], why: b('**Je crois que** + indicative: she presents it as true.', '**Je crois que** + indicatif : elle le présente comme vrai.') },
        { a: 'fasse', o: ['fasse', 'fait', 'fera'], why: b('**Il est possible que** + subjunctive: qu’il **fasse**.', '**Il est possible que** + subjonctif : qu’il **fasse**.') },
        { a: 'sont', o: ['sont', 'soient', 'soit'], why: b('**Espérer que** + indicative, even if it is a wish.', '**Espérer que** + indicatif, même si c’est un souhait.') },
        { a: 'aille', o: ['aille', 'va', 'ira'], why: b('**Je voudrais que**: she wants it, so subjunctive. Aller: qu’il **aille**.', '**Je voudrais que** : elle le veut, donc le subjonctif. Aller : qu’il **aille**.') },
        { a: 'a', o: ['a', 'ait', 'aie'], why: b('**Je suis sûre que**: she has no doubt any more, so indicative: il **a**.', '**Je suis sûre que** : elle n’a plus de doute, donc l’indicatif : il **a**.') },
        { a: 'ait', o: ['ait', 'a', 'aura'], why: b('**Avant que** + subjunctive. Avoir: que l’immeuble **ait**.', '**Avant que** + subjonctif. Avoir : que l’immeuble **ait**.') },
      ],
      learn: b('Same wish, two moods: j’espère que tu **viendras** (indicative), je souhaite que tu **viennes** (subjunctive).', 'Le même souhait, deux modes : j’espère que tu **viendras** (indicatif), je souhaite que tu **viennes** (subjonctif).'),
    },
    {
      kind: 'rank', prompt: b('Édith tells her sister everything. How sure is she? Put her sentences in order.', 'Édith raconte tout à sa sœur. En est-elle sûre ? Mettez ses phrases dans l’ordre.'),
      ends: [b('She does not believe it at all', 'Elle n’y croit pas du tout'), b('She is certain of it', 'Elle en est certaine')],
      items: [
        { fr: 'Il est impossible qu’il soit espion.', tr: 'It is impossible that he is a spy.' },
        { fr: 'Il est peu probable qu’il soit espion.', tr: 'It is unlikely that he is a spy.' },
        { fr: 'Il est possible qu’il soit espion.', tr: 'It is possible that he is a spy.' },
        { fr: 'Il est probable qu’il est espion.', tr: 'He is probably a spy.' },
        { fr: 'Il est certain qu’il est espion.', tr: 'It is certain that he is a spy.' },
      ],
      why: b('From impossible to possible: **qu’il soit**. From probable to certain: **qu’il est**.', 'D’impossible à possible : **qu’il soit**. De probable à certain : **qu’il est**.'),
      learn: b('The border lies between possible and probable: il est **possible** qu’il **soit** là, il est **probable** qu’il **est** là.', 'La frontière passe entre possible et probable : il est **possible** qu’il **soit** là, il est **probable** qu’il **est** là.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Il vient or il vienne?', 'Il vient ou il vienne ?'), choices: ['il vient', 'il vienne'],
      items: [
        { fr: 'Je crois qu’___ ce soir.', a: 0, why: b('Croire que: indicative.', 'Croire que : indicatif.') },
        { fr: 'J’aimerais qu’___ ce soir.', a: 1, why: b('A wish: subjunctive.', 'Un souhait : subjonctif.') },
        { fr: 'Il est possible qu’___ à pied.', a: 1, why: b('Only possible: subjunctive.', 'Seulement possible : subjonctif.') },
        { fr: 'Je sais qu’___ souvent ici.', a: 0, why: b('A fact: indicative.', 'Un fait : indicatif.') },
        { fr: 'J’espère qu’___ avec son lapin.', a: 0, why: b('Espérer que: indicative.', 'Espérer que : indicatif.') },
        { fr: 'Rangeons le salon avant qu’___ !', a: 1, why: b('Avant que: subjunctive.', 'Avant que : subjonctif.') },
        { fr: 'Je pense qu’___ en train.', a: 0, why: b('Penser que: indicative.', 'Penser que : indicatif.') },
        { fr: 'J’ai peur qu’___ trop tard.', a: 1, why: b('A fear: subjunctive.', 'Une peur : subjonctif.') },
        { fr: 'Il faut qu’___ à la réunion.', a: 1, why: b('A necessity: subjunctive.', 'Une nécessité : subjonctif.') },
        { fr: 'Tout le monde dit qu’___ de Corse.', a: 0, why: b('Dire que, to report a fact: indicative.', 'Dire que, pour rapporter un fait : indicatif.') },
        { fr: 'Je suis sûre qu’___ demain.', a: 0, why: b('Certain: indicative.', 'C’est certain : indicatif.') },
        { fr: 'Nous voulons qu’___ s’expliquer.', a: 1, why: b('Vouloir que: subjunctive.', 'Vouloir que : subjonctif.') },
      ],
      learn: b('**Dire que** has two uses. Il dit qu’elle **vient**: he reports a fact. Il dit qu’elle **vienne**: he gives an order.', '**Dire que** a deux emplois. Il dit qu’elle **vient** : il donne une information. Il dit qu’elle **vienne** : il donne un ordre.'),
    },
    {
      kind: 'hunt', look: 'notice', prompt: b('Édith puts up a notice in the hall. Find and correct her six mistakes.', 'Édith met une affiche dans l’entrée. Trouvez et corrigez ses six erreurs.'),
      text: 'AVIS AUX VOISINS\n\nChers amis,\n\nJe pense que Monsieur Orsini, du cinquième étage, [[soit]] un homme dangereux. Je voudrais que nous [[parlons]] de lui ce soir, chez moi, à dix-neuf heures.\n\nDans l’escalier, ne faites pas de bruit : il est possible qu’il nous [[entend]].\n\nIl faut que tout le monde [[vient]], et j’espère que vous [[soyez]] à l’heure. Nous devons finir avant qu’il [[sort]] : il quitte toujours son appartement à vingt et une heures.\n\nÉdith Fabre, troisième étage',
      errors: [
        { o: ['est', 'sois', 'soient'], why: b('**Je pense que**, in the affirmative: indicative, il **est**.', '**Je pense que**, à la forme affirmative : indicatif, il **est**.') },
        { o: ['parlions', 'parlerons', 'parler'], why: b('**Je voudrais que** + subjunctive: que nous parl**i**ons.', '**Je voudrais que** + subjonctif : que nous parl**i**ons.') },
        { o: ['entende', 'entendra', 'entendre'], why: b('**Il est possible que** + subjunctive: qu’il **entende**.', '**Il est possible que** + subjonctif : qu’il **entende**.') },
        { o: ['vienne', 'viendra', 'viennent'], why: b('**Il faut que** + subjunctive. Tout le monde is singular: **vienne**.', '**Il faut que** + subjonctif. Tout le monde est un singulier : **vienne**.') },
        { o: ['serez', 'seriez', 'étiez'], why: b('**Espérer que** + indicative. The meeting is tonight, in the future: vous **serez**.', '**Espérer que** + indicatif. La réunion est ce soir, dans le futur : vous **serez**.') },
        { o: ['sorte', 'sortira', 'sortait'], why: b('**Avant que** + subjunctive: avant qu’il **sorte**.', '**Avant que** + subjonctif : avant qu’il **sorte**.') },
      ],
      learn: b('**Je pense qu’il est** dangereux, but **je ne pense pas qu’il soit** dangereux: the negative brings a doubt, and often the subjunctive.', '**Je pense qu’il est** dangereux, mais **je ne pense pas qu’il soit** dangereux : la négation apporte un doute, et souvent le subjonctif.'),
    },
    {
      kind: 'order', prompt: b('The meeting is over. What does Édith do? Build the sentence. One word is not needed.', 'La réunion est finie. Que fait Édith ? Construisez la phrase. Un mot est en trop.'),
      words: ['Elle', 'range', 'le salon', 'après', 'que', 'les voisins', 'sont', 'partis'], extra: ['avant'], tr: 'She tidies the living room after the neighbours have left.',
      explain: b('The neighbours have really left: **après que** + indicative, **sont partis**. With avant que, you would need the subjunctive.', 'Les voisins sont vraiment partis : **après que** + indicatif, **sont partis**. Avec avant que, il faudrait le subjonctif.'),
      learn: b('Many French people use the subjunctive after **après que**. The rule, in writing and in exams, is the indicative: après qu’il **est** parti.', 'Beaucoup de Français emploient le subjonctif après **après que**. La règle, à l’écrit et aux examens, est l’indicatif : après qu’il **est** parti.'),
    },
    {
      kind: 'rewrite', prompt: b('Start as shown. Sometimes the verb changes, sometimes it does not.', 'Commencez comme indiqué. Parfois le verbe change, parfois il ne change pas.'),
      rounds: [
        { from: 'Elle est en retard. (c’est ce que je crois)', start: 'Je crois qu’elle', answers: ['est en retard'], why: b('**Je crois que** + indicative: nothing changes.', '**Je crois que** + indicatif : rien ne change.') },
        { from: 'Il est malade. (c’est possible)', start: 'Il est possible qu’il', answers: ['soit malade'], why: b('**Il est possible que** + subjunctive: qu’il **soit**.', '**Il est possible que** + subjonctif : qu’il **soit**.') },
        { from: 'Vous faites une pause. (c’est ce que je veux)', start: 'Je veux que vous', answers: ['fassiez une pause'], why: b('**Je veux que** + subjunctive. Faire: que vous **fassiez**.', '**Je veux que** + subjonctif. Faire : que vous **fassiez**.') },
        { from: 'Vous allez bien. (c’est ce que j’espère)', start: 'J’espère que vous', answers: ['allez bien'], why: b('**Espérer que** + indicative: vous **allez**.', '**Espérer que** + indicatif : vous **allez**.') },
        { from: 'Le magasin va fermer. Dépêchons-nous !', start: 'Dépêchons-nous avant que le magasin', answers: ['ferme', 'ne ferme', 'soit fermé', 'ne soit fermé'], why: b('**Avant que** + subjunctive: que le magasin **ferme**. With an -er verb, you do not hear the difference.', '**Avant que** + subjonctif : que le magasin **ferme**. Avec un verbe en -er, on n’entend pas la différence.') },
      ],
      learn: b('**Je crois que je rêve** is correct. But with vouloir and avant, one subject calls for the infinitive: **je veux partir**, mange **avant de partir**.', '**Je crois que je rêve** est correct. Mais avec vouloir et avant, un seul sujet demande l’infinitif : **je veux partir**, mange **avant de partir**.'),
    },
    {
      kind: 'talk', who: 'M. Orsini', prompt: b('Sunday evening. Somebody knocks at Édith’s door: it is him! Answer for her.', 'Dimanche soir. On frappe à la porte d’Édith : c’est lui ! Répondez à sa place.'),
      scene: b('Édith opens the door, but only a little.', 'Édith ouvre la porte, mais juste un peu.'),
      turns: [
        { them: 'Bonsoir, Madame. Orsini, du cinquième. Vous n’avez pas vu un lapin blanc ?' },
        { say: ['Un lapin ? Il est possible qu’il soit dans ma cuisine.', 'Un lapin ? Il est possible qu’il est dans ma cuisine.', 'Un lapin ? Il est possible qu’il sera dans ma cuisine.'], why: b('**Il est possible que** + subjunctive: qu’il **soit**.', '**Il est possible que** + subjonctif : qu’il **soit**.') },
        { them: 'Ah, merci ! Dites-moi, les voisins me regardent bizarrement. Vous savez pourquoi ?' },
        { say: ['Eh bien… Ils croient que vous êtes dangereux.', 'Eh bien… Ils croient que vous soyez dangereux.', 'Eh bien… Ils croient vous êtes dangereux.'], why: b('**Croire que** + indicative. In French, you cannot leave out **que**.', '**Croire que** + indicatif, et **que** est obligatoire.') },
        { them: 'Moi, dangereux ? Mais je ne ferais pas de mal à une mouche !' },
        { say: ['Alors, j’aimerais que vous m’expliquiez le bruit de la scie.', 'Alors, j’aimerais que vous m’expliquez le bruit de la scie.', 'Alors, j’aimerais que vous m’expliquerez le bruit de la scie.'], why: b('**J’aimerais que** + subjunctive: que vous expliqu**i**ez.', '**J’aimerais que** + subjonctif : que vous expliqu**i**ez.') },
        { them: 'La scie ? Je suis magicien, Madame ! Tous les soirs, je coupe ma femme en deux.' },
        { say: ['Oh ! J’espère qu’elle va bien !', 'Oh ! J’espère qu’elle aille bien !', 'Oh ! J’espère qu’elle soit bien !'], why: b('**Espérer que** + indicative: elle **va** bien.', '**Espérer que** + indicatif : elle **va** bien.') },
        { them: 'Très bien, merci. Elle fait du café. Vous montez cinq minutes ?' },
        { say: ['Volontiers ! Mais il faut que je prévienne les voisins.', 'Volontiers ! Mais il faut que je préviens les voisins.', 'Volontiers ! Mais il faut que je préviendrai les voisins.'], why: b('**Il faut que** + subjunctive: que je **prévienne**, like que je vienne.', '**Il faut que** + subjonctif : que je **prévienne**, comme que je vienne.') },
      ],
      learn: b('**Je veux que** sounds like an order. To ask politely, say **je voudrais que** or **j’aimerais que**, always with the subjunctive.', '**Je veux que** ressemble à un ordre. Pour demander poliment : **je voudrais que** ou **j’aimerais que**, toujours avec le subjonctif.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Je crois que la pharmacie ___ encore ouverte à cette heure-ci.', options: ['est', 'soit', 'ait', 'a'], point: b('Croire que + indicative', 'Croire que + indicatif'), why: b('**Croire que**, in the affirmative: indicative, elle **est**.', '**Croire que**, à la forme affirmative : indicatif, elle **est**.') },
      { task: 'gap', level: 'B1', fr: 'Il est possible que le musée ___ fermé le lundi : vérifiez avant de partir.', options: ['soit', 'est', 'sera', 'était'], point: b('Possible or probable', 'Possible ou probable'), why: b('**Il est possible que** + subjunctive: qu’il **soit**.', '**Il est possible que** + subjonctif : qu’il **soit**.') },
      { task: 'gap', level: 'B1', fr: 'Le jury veut lire votre dossier avant que vous ___ votre projet.', options: ['défendiez', 'défendez', 'défendrez', 'avez défendu'], point: b('Avant que + subjunctive', 'Avant que + subjonctif'), why: b('**Avant que** + subjunctive: que vous défend**i**ez.', '**Avant que** + subjonctif : que vous défend**i**ez.') },
      { task: 'situation', level: 'B1', fr: 'Votre collègue est malade. Vous lui écrivez un message gentil :', options: ['J’espère que tu iras mieux demain.', 'J’espère que tu ailles mieux demain.', 'Je voudrais que tu iras mieux demain.', 'Je voudrais que tu vas mieux demain.'], point: b('Espérer or vouloir', 'Espérer ou vouloir'), why: b('**Espérer que** + indicative, here the future: tu **iras**.', '**Espérer que** + indicatif, ici le futur : tu **iras**.') },
      { task: 'error', level: 'B1', fr: '[[J’espère que]] [[vous ayez fait]] [[un bon voyage]] [[jusqu’à Abidjan]].', answer: 1, fix: 'vous avez fait', point: b('Espérer que + indicative', 'Espérer que + indicatif'), why: b('**Espérer que** + indicative: vous **avez fait**.', '**Espérer que** + indicatif : vous **avez fait**.') },
    ],
  },
};

export default drill;
