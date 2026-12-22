// A1 grammar, a workshop: the negative with ne… pas, jamais, plus, rien, and pas de.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'non-merci',
  memo: {
    title: b('Two words around the verb', 'Deux mots autour du verbe'),
    body: b(
      'A negative has two parts, and the verb stands between them: Je **ne** fume **pas**. Before a vowel, ne becomes **n’**: Je **n’**aime **pas** ce livre. With plus, jamais or rien, there is no pas: Je **ne** dis **rien**.\n\nWith two verbs, they go around the first one: Je **ne** veux **pas** acheter ce livre.\n\nAfter a negative, un, une, du, de la, des become **de** or **d’**: J’ai un vélo, je n’ai pas **de** vélo.\n\nTwo cases with no change: after **être** (Ce n’est pas **un** problème) and with **le, la, les** (Je n’aime pas **le** café).',
      'Une négation a deux parties, et le verbe est au milieu : Je **ne** fume **pas**. Devant une voyelle, ne devient **n’** : Je **n’**aime **pas** ce livre. Avec plus, jamais ou rien, le mot pas disparaît : Je **ne** dis **rien**.\n\nAvec deux verbes, la négation entoure le premier : Je **ne** veux **pas** acheter ce livre.\n\nAprès une négation, un, une, du, de la, des deviennent **de** ou **d’** : J’ai un vélo, je n’ai pas **de** vélo.\n\nDeux cas sans changement : après **être** (Ce n’est pas **un** problème) et avec **le, la, les** (Je n’aime pas **le** café).',
    ),
    table: {
      head: [b('The words', 'Les mots'), b('What they say', 'Ce qu’ils disent'), b('Example', 'Exemple')],
      rows: [
        ['ne… pas', b('no', 'non'), 'Je ne travaille pas.'],
        ['ne… jamais', b('zero times', 'zéro fois'), 'Je ne travaille jamais le dimanche.'],
        ['ne… plus', b('before yes, now no', 'avant oui, maintenant non'), 'Je ne travaille plus ici.'],
        ['ne… rien', b('not one thing', 'pas une seule chose'), 'Je ne fais rien.'],
      ],
    },
    examples: [
      { fr: 'Il **n’**y a **plus de** pain.', note: b('There was some, now it is finished.', 'Avant, il y avait du pain. Maintenant, c’est fini.') },
      { fr: 'Elle **ne** mange **jamais de** viande.', note: b('De la viande becomes **de** viande.', 'De la viande devient **de** viande.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('It is January in Québec City. For one month, Bastien buys nothing except food. His friends have something to say too. Match each sentence with its meaning.', 'C’est le mois de janvier, à Québec. Pendant un mois, Bastien achète seulement à manger. Ses amis aussi ont quelque chose à dire. Associez chaque phrase à son sens.'),
      pairs: [
        ['Je n’achète rien.', b('My shopping this month: zero.', 'Mes achats ce mois-ci : zéro.')],
        ['Je n’achète plus de livres.', b('Books? Before, yes. Now, no.', 'Les livres ? Avant, oui. Maintenant, non.')],
        ['Je n’achète jamais de livres.', b('Books? Not once in my life.', 'Les livres ? Zéro fois dans ma vie.')],
        ['Je n’achète pas ce livre.', b('This one book: no, thank you.', 'Ce livre-là : non, merci.')],
        ['Je ne sais pas.', b('I have no answer.', 'Je n’ai pas la réponse.')],
        ['Je n’ai plus faim.', b('I was hungry, but I have eaten.', 'J’ai bien mangé, merci.')],
      ],
      learn: b('**Ne… plus** looks at the past: je ne fume **plus** (I used to). **Ne… jamais** means zero times, past and future: je ne fume **jamais**.', '**Ne… plus** parle d’un changement : je ne fume **plus** (avant, oui). **Ne… jamais**, c’est zéro fois, hier comme demain : je ne fume **jamais**.'),
    },
    {
      kind: 'place', prompt: b('Say no: put the two words in their place.', 'Dites non : mettez les deux mots à leur place.'),
      rounds: [
        { from: 'Je regarde les vitrines.', words: ['Je', 'regarde', 'les vitrines'], tiles: [{ w: 'ne', at: 1 }, { w: 'pas', at: 2 }], full: 'Je ne regarde pas les vitrines.', why: b('**Ne** before the verb, **pas** after it.', '**Ne** devant le verbe, **pas** après le verbe.') },
        { from: 'Il aime encore les magasins.', words: ['Il', 'aime', 'les magasins'], tiles: [{ w: 'n’', at: 1 }, { w: 'plus', at: 2 }], full: 'Il n’aime plus les magasins.', why: b('**Encore** means still. Its opposite is **ne… plus**.', 'Le contraire de **encore**, c’est **ne… plus**.') },
        { from: 'Elle paie toujours par carte.', words: ['Elle', 'paie', 'par carte'], tiles: [{ w: 'ne', at: 1 }, { w: 'jamais', at: 2 }], full: 'Elle ne paie jamais par carte.', why: b('**Toujours** means always. Its opposite is **ne… jamais**, right after the verb.', 'Le contraire de **toujours**, c’est **ne… jamais**, juste après le verbe.') },
        { from: 'Il y a encore du café.', words: ['Il', 'y', 'a', 'de café'], tiles: [{ w: 'n’', at: 1 }, { w: 'plus', at: 3 }], full: 'Il n’y a plus de café.', why: b('**N’** comes before y, and **plus** after the verb a.', '**N’** est devant y, et **plus** est après le verbe a.') },
        { from: 'Bastien dit tout à sa mère.', words: ['Bastien', 'dit', 'à sa mère'], tiles: [{ w: 'ne', at: 1 }, { w: 'rien', at: 2 }], full: 'Bastien ne dit rien à sa mère.', why: b('**Tout** means everything. Its opposite is **ne… rien**.', 'Le contraire de **tout**, c’est **ne… rien**.') },
      ],
      learn: b('Learn them as pairs of opposites: **encore** and **ne… plus**, **toujours** and **ne… jamais**, **tout** and **ne… rien**.', 'Apprenez-les par contraires : **encore** et **ne… plus**, **toujours** et **ne… jamais**, **tout** et **ne… rien**.'),
    },
    {
      kind: 'cloze', look: 'page', title: 'Mon mois sans achats', prompt: b('Bastien keeps a diary. Choose the right words.', 'Bastien écrit son journal. Choisissez les bons mots.'),
      text: 'Jour 1. C’est décidé : en janvier, je n’achète ___, seulement à manger.\n\nJour 4. Au bureau, je ne prends pas ___ biscuits à la machine. J’ai une pomme dans mon sac.\n\nJour 9. Je n’ai plus ___ savon ! Je cherche dans toute la maison… Il y a un petit savon d’hôtel dans un sac. Merci, l’hôtel !\n\nJour 13. Je n’aime pas ___ samedis de janvier : mes amis vont au cinéma, et moi, je lis.\n\nJour 18. Mes vieilles bottes ont un trou. Je ___ ai pas de colle, mais mon voisin, monsieur Zimmer, a tout dans son garage. Ce n’est donc pas ___ problème.',
      gaps: [
        { a: 'rien', o: ['rien', 'pas de', 'quelque chose'], why: b('Not one thing: n’… **rien**. After a negative, quelque chose becomes rien.', 'Pas une seule chose : n’… **rien**. Après ne, quelque chose devient rien.') },
        { a: 'de', o: ['de', 'des', 'du'], why: b('After a negative, des becomes **de**: pas de biscuits.', 'Après une négation, des devient **de** : pas de biscuits.') },
        { a: 'de', o: ['de', 'du', 'des'], why: b('**Plus de**, like pas de: du savon becomes plus de savon.', '**Plus de**, comme pas de : du savon devient plus de savon.') },
        { a: 'les', o: ['les', 'des', 'de'], why: b('After aimer, **les** stays, even in the negative.', 'Après aimer, **les** reste, même avec une négation.') },
        { a: 'n’', o: ['n’', 'ne', 'non'], why: b('Before a vowel, ne becomes **n’**: je n’ai pas.', 'Devant une voyelle, ne devient **n’** : je n’ai pas.') },
        { a: 'un', o: ['un', 'de', 'des'], why: b('After **être**, un stays: ce n’est pas un problème.', 'Après **être**, un reste : ce n’est pas un problème.') },
      ],
      learn: b('Test: does the sentence have être? Then un, une, des stay. C’est **un** jeu, ce n’est pas **un** jeu. J’ai **un** jeu, je n’ai pas **de** jeu.', 'Un test : le verbe est être ? Alors un, une, des restent. C’est **un** jeu, ce n’est pas **un** jeu. Mais : j’ai **un** jeu, je n’ai pas **de** jeu.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Plus, jamais or rien?', 'Plus, jamais ou rien ?'), choices: ['plus', 'jamais', 'rien'],
      items: [
        { fr: 'Le frigo est vide : il n’y a ___ dedans.', a: 2 },
        { fr: 'Il n’habite ___ à Lyon : il habite à Québec maintenant.', a: 0, why: b('Before, yes. Now, no: **ne… plus**.', 'Avant, oui. Maintenant, non : **ne… plus**.') },
        { fr: 'Mon grand-père ne prend ___ l’avion : zéro voyage en 80 ans.', a: 1, why: b('Zero times: **ne… jamais**.', 'Zéro fois : **ne… jamais**.') },
        { fr: 'Je ne comprends ___ à ce film.', a: 2, why: b('The film is too difficult, not one thing is clear: **ne… rien**.', 'Le film est trop difficile, pas une seule chose n’est claire : **ne… rien**.') },
        { fr: 'En juillet, à Dakar, il ne neige ___.', a: 1, why: b('Snow in Dakar, in July: zero times, **jamais**.', 'De la neige à Dakar, en juillet : zéro fois, **jamais**.') },
        { fr: 'Enfin ! Il ne pleut ___, on peut sortir.', a: 0, why: b('**Enfin** (at last): it was raining, it has stopped, **ne… plus**.', '**Enfin** : la pluie est finie, **ne… plus**.') },
        { fr: 'Vous désirez quelque chose ? Non, merci, je ne veux ___.', a: 2, why: b('The opposite of quelque chose is **rien**.', 'Le contraire de quelque chose, c’est **rien**.') },
        { fr: 'Ces bottes ne vont ___ à mon fils : il est grand maintenant.', a: 0, why: b('They fitted him before. Now, no: **ne… plus**.', 'Avant, oui. Maintenant, non : **ne… plus**.') },
        { fr: 'Ma fille a quatre ans : elle ne sort ___ seule.', a: 1, why: b('At four, not once: **ne… jamais**.', 'À quatre ans, zéro fois : **ne… jamais**.') },
        { fr: 'Chut ! Papa dort, ne dites ___ !', a: 2, why: b('Do not say one word: **ne dites rien**.', 'Ne parlez pas : **ne dites rien**.') },
      ],
      learn: b('In **je n’en veux plus** (no more, thanks), the s of plus is silent. In **j’en veux plus** (I want more), many people say the s.', 'Dans **je n’en veux plus** (c’est assez), le s de plus est muet. Dans **j’en veux plus** (encore !), on prononce souvent le s.'),
    },
    {
      kind: 'order', prompt: b('Day 22: Bastien opens his wallet. Build the sentence. One word is not needed.', 'Jour 22 : Bastien ouvre son portefeuille. Construisez la phrase. Un mot est en trop.'),
      words: ['Il', 'n’y', 'a', 'plus', 'rien', 'dans', 'mon', 'portefeuille'], extra: ['pas'], alt: [['dans', 'mon', 'portefeuille', 'Il', 'n’y', 'a', 'plus', 'rien']], tr: 'There is nothing left in my wallet.',
      explain: b('**Plus rien**: nothing left. With plus or rien, there is no **pas**.', '**Plus rien** : tout est fini. Avec plus ou rien, **pas** disparaît.'),
      learn: b('Two useful pairs: **plus rien** (nothing left) and **plus jamais** (never again). Je n’ai **plus rien**. **Plus jamais** ça !', 'Deux mots peuvent aller ensemble : **plus rien** et **plus jamais**. Je n’ai **plus rien** à manger. **Plus jamais** ça !'),
    },
    {
      kind: 'rewrite', prompt: b('Everybody asks Bastien questions. Answer no in a full sentence, with the words in brackets.', 'Tout le monde pose des questions à Bastien. Répondez non par une phrase complète, avec les mots entre parenthèses.'),
      rounds: [
        { from: 'Tu as un vélo ? (ne… pas)', start: 'Non, je', answers: ['n’ai pas de vélo', 'n’en ai pas'], why: b('Un vélo becomes pas **de** vélo.', 'Un vélo devient pas **de** vélo.') },
        { from: 'Tu achètes quelque chose ? (ne… rien)', start: 'Non, je', answers: ['n’achète rien'], why: b('Quelque chose becomes **rien**, and ne becomes **n’** before a vowel.', 'Quelque chose devient **rien**, et ne devient **n’** devant une voyelle.') },
        { from: 'Tu aimes le thé ? (ne… pas)', start: 'Non, je', answers: ['n’aime pas le thé', 'n’aime pas ça'], why: b('**Le** does not change: je n’aime pas **le** thé.', '**Le** ne change pas : je n’aime pas **le** thé.') },
        { from: 'Il y a encore des biscuits ? (ne… plus)', start: 'Non, il', answers: ['n’y a plus de biscuits', 'n’y en a plus'], why: b('Des biscuits becomes plus **de** biscuits. **N’** stands before y.', 'Des biscuits devient plus **de** biscuits. **N’** est devant y.') },
        { from: 'Tu manges des frites ? (ne… jamais)', start: 'Non, je', answers: ['ne mange jamais de frites', 'n’en mange jamais'], why: b('Des frites becomes jamais **de** frites.', 'Des frites devient jamais **de** frites.') },
      ],
      learn: b('In conversation, many people drop **ne**: « J’ai pas faim. » Understand it, but keep **ne** when you write and in an exam.', 'À l’oral, beaucoup de gens ne disent pas **ne** : « J’ai pas faim. » Il faut le comprendre, mais gardez **ne** à l’écrit et à l’examen.'),
    },
    {
      kind: 'talk', who: 'Anaïs', prompt: b('At the office, Anaïs does not know about the project. Answer for Bastien.', 'Au bureau, Anaïs ne connaît pas le projet de Bastien. Répondez à sa place.'),
      scene: b('It is noon, and Anaïs always has good ideas for spending money.', 'Il est midi, et Anaïs a toujours de bonnes idées pour dépenser de l’argent.'),
      turns: [
        { them: 'Salut Bastien ! On mange au restaurant ce midi ?' },
        { say: ['Non, merci. En janvier, je ne vais pas au restaurant.', 'Non, merci. En janvier, je ne pas vais au restaurant.', 'Non, merci. En janvier, je vais ne pas au restaurant.'], why: b('**Ne** and **pas** stand on each side of the verb: je **ne** vais **pas**.', '**Ne** et **pas** sont de chaque côté du verbe : je **ne** vais **pas**.') },
        { them: 'Alors un café, en bas ?' },
        { say: ['Non, merci. Ce mois-ci, je n’achète plus de café.', 'Non, merci. Ce mois-ci, je n’achète plus du café.', 'Non, merci. Ce mois-ci, je ne plus achète de café.'], why: b('**Plus** comes after the verb, and du becomes **de**.', '**Plus** est après le verbe, et du devient **de**.') },
        { them: 'Et ce livre, à trois dollars ? Tu adores les livres !' },
        { say: ['C’est gentil, mais je n’achète rien.', 'C’est gentil, mais je n’achète pas rien.', 'C’est gentil, mais je rien n’achète.'], why: b('**Rien** is already negative: no pas with it.', '**Rien** est déjà une négation : **pas** disparaît.') },
        { them: 'Rien du tout ? Oh là là, c’est triste !' },
        { say: ['Mais non, ce n’est pas une catastrophe, c’est un jeu !', 'Mais non, ce n’est pas de catastrophe, c’est un jeu !', 'Mais non, ce est pas une catastrophe, c’est un jeu !'], why: b('After **être**, une stays: ce n’est pas **une** catastrophe.', 'Après **être**, une reste : ce n’est pas **une** catastrophe.') },
        { them: 'Bon. Et un gâteau de ma mère ? C’est gratuit !' },
        { say: ['Gratuit ? Alors là, je ne dis jamais non !', 'Gratuit ? Alors là, je ne jamais dis non !', 'Gratuit ? Alors là, je ne dis pas jamais non !'], why: b('**Jamais** comes right after the verb, without pas.', '**Jamais** est juste après le verbe, sans pas.') },
      ],
      learn: b('When somebody offers you something, **merci** alone often means no. To accept, say **oui, merci** or **avec plaisir**.', 'Quand on vous propose quelque chose, **merci** tout seul veut souvent dire non. Pour accepter, dites **oui, merci** ou **avec plaisir**.'),
    },
    {
      kind: 'cloze', look: 'page', title: 'Jour 31', prompt: b('Last day! Complete the diary with the words below. Two are not needed.', 'Dernier jour ! Complétez le journal avec les mots proposés. Deux sont en trop.'),
      text: 'C’est le 31 janvier, et mon mois sans achats finit ce soir.\n\nAnaïs demande : « Qu’est-ce que tu achètes demain ? » Je réponds : « ___ ! »\n\nMa mère demande : « Tu es triste ? » Je réponds : « ___, pas du tout ! »\n\nJe n’ai pas ___ bottes neuves, et ce n’est pas grave : j’ai 640 dollars à la banque.\n\nEt puis, je n’aime plus ___ magasins : il y a trop de bruit.\n\nMonsieur Zimmer m’invite souvent, et il ne dit ___ non quand j’ai besoin d’aide. Demain, je fais un gâteau pour lui. Quel gâteau ? Je ne ___ pas encore !',
      bank: ['des', 'n’'],
      gaps: [
        { a: 'Rien', why: b('The question asks for a thing, and there is none. **Rien** can answer alone.', 'La question demande une chose, et il n’y en a pas. **Rien** peut répondre tout seul.') },
        { a: 'Non', why: b('The answer to a yes or no question: **non**.', 'La réponse à une question avec oui ou non : **non**.') },
        { a: 'de', why: b('After je n’ai pas, des becomes **de**.', 'Après je n’ai pas, des devient **de**.') },
        { a: 'les', why: b('After aimer, **les** stays in the negative.', 'Après aimer, **les** reste avec la négation.') },
        { a: 'jamais', why: b('He always helps, so he **never** says no.', 'Il aide toujours : il ne dit **jamais** non.') },
        { a: 'sais', why: b('Between ne and pas, there is a verb: je ne **sais** pas.', 'Entre ne et pas, il y a un verbe : je ne **sais** pas.') },
      ],
      learn: b('**Rien !** or **Jamais !** can be a full answer. There is no verb, so there is no **ne**.', '**Rien !** ou **Jamais !** peut être une réponse complète. Il n’y a pas de verbe, donc pas de **ne**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Désolé, il n’y a ___ de pain. Revenez demain matin !', options: ['plus', 'rien', 'jamais', 'encore'], point: b('Ne… plus', 'Ne… plus'), why: b('There is none left today, but come back tomorrow: il n’y a **plus** de pain.', 'Le pain est fini pour aujourd’hui, mais demain, il y en a : il n’y a **plus** de pain.') },
      { task: 'gap', level: 'A1', fr: 'Le soir, nous ne mangeons pas ___ viande.', options: ['de', 'de la', 'du', 'des'], point: b('Pas de', 'Pas de'), why: b('After a negative, de la becomes **de**.', 'Après une négation, de la devient **de**.') },
      { task: 'same', level: 'A1', fr: 'Le dimanche, **ce café n’est jamais ouvert**.', options: ['ce café est toujours fermé', 'ce café est parfois ouvert', 'ce café est encore ouvert', 'ce café est souvent fermé'], point: b('Ne… jamais', 'Ne… jamais'), why: b('**Jamais** ouvert, zero Sundays: **toujours** fermé.', '**Jamais** ouvert, zéro dimanche : **toujours** fermé.') },
      { task: 'situation', level: 'A1', fr: 'Au restaurant, le serveur propose un dessert. Vous n’avez plus faim. Vous dites :', options: ['Non, merci, je ne prends rien.', 'Non, merci, je ne prends pas rien.', 'Non, merci, je ne rien prends.', 'Non, merci, je prends ne rien.'], point: b('Ne… rien', 'Ne… rien'), why: b('**Ne** before the verb, **rien** after it, and no pas.', '**Ne** devant le verbe, **rien** après, et sans pas.') },
      { task: 'error', level: 'A1', fr: '[[Ma collègue]] [[est végétarienne :]] [[elle mange jamais]] [[de poisson]].', answer: 2, fix: 'elle ne mange jamais', point: b('The two parts of the negative', 'Les deux parties de la négation'), why: b('In writing, **jamais** needs **ne** before the verb.', 'À l’écrit, **jamais** demande **ne** devant le verbe.') },
    ],
  },
};

export default drill;
