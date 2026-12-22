// A2 grammar, a mistake hunt: place and agreement of adjectives in small ads.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'petites-annonces',
  memo: {
    title: b('Two questions for each adjective', 'Deux questions pour chaque adjectif'),
    body: b(
      '**Where?** Most adjectives come **after** the noun: colour, shape, nationality (une table **ronde**, un canapé **italien**). A few short and frequent ones come **before**: beau, joli, bon, petit, grand, gros, jeune, vieux, nouveau.\n\n**Which form?** The adjective follows the noun: masculine or feminine, singular or plural. Often + **e**, often + **s**.\n\nThree of them have a special form before a masculine noun that starts with a vowel or a silent h: un **bel** appartement, un **nouvel** ami, un **vieil** homme.\n\nWith some adjectives, the place changes the meaning: un **ancien** collègue (we no longer work together), un meuble **ancien** (old).',
      '**Où ?** La plupart des adjectifs se placent **après** le nom : couleur, forme, nationalité (une table **ronde**, un canapé **italien**). Quelques adjectifs courts et fréquents se placent **avant** : beau, joli, bon, petit, grand, gros, jeune, vieux, nouveau.\n\n**Quelle forme ?** L’adjectif suit le nom : masculin ou féminin, singulier ou pluriel. Souvent + **e**, souvent + **s**.\n\nTrois adjectifs ont une forme spéciale devant un nom masculin qui commence par une voyelle ou un h muet : un **bel** appartement, un **nouvel** ami, un **vieil** homme.\n\nAvec certains adjectifs, la place change le sens : un **ancien** collègue (nous ne travaillons plus ensemble), un meuble **ancien** (vieux).',
    ),
    table: {
      head: [b('Masculine', 'Masculin'), b('Masculine + vowel', 'Masculin + voyelle'), b('Feminine', 'Féminin'), b('Plural', 'Pluriel')],
      rows: [
        ['un beau lit', 'un **bel** hôtel', 'une **belle** lampe', 'beaux, belles'],
        ['un nouveau lit', 'un **nouvel** hôtel', 'une **nouvelle** lampe', 'nouveaux, nouvelles'],
        ['un vieux lit', 'un **vieil** hôtel', 'une **vieille** lampe', 'vieux, vieilles'],
      ],
    },
    examples: [
      { fr: 'une **belle** maison **blanche**', note: b('Belle before, blanche after, both feminine.', 'Belle avant, blanche après, les deux au féminin.') },
      { fr: 'des rideaux **bleus**, des portes **bleues**', note: b('Un rideau, une porte: the noun decides.', 'Un rideau, une porte : c’est le nom qui décide.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Farid must sell his aunt’s furniture and writes an ad. Do these adjectives go before or after the noun?', 'Farid doit vendre les meubles de sa tante et écrit une annonce. Ces adjectifs se placent-ils avant ou après le nom ?'),
      buckets: [b('Before the noun', 'Avant le nom'), b('After the noun', 'Après le nom')],
      items: [
        { text: 'petit', bucket: 0 }, { text: 'rouge', bucket: 1 }, { text: 'joli', bucket: 0 }, { text: 'italien', bucket: 1 }, { text: 'rond', bucket: 1 },
        { text: 'vieux', bucket: 0 }, { text: 'électrique', bucket: 1 }, { text: 'gros', bucket: 0 }, { text: 'cassé', bucket: 1 }, { text: 'beau', bucket: 0 },
      ],
      explain: b('Petit, joli, vieux, gros, beau are short and very frequent: before. Colour, shape, country, the way it works, its state: after.', 'Petit, joli, vieux, gros, beau sont courts et très fréquents : avant. La couleur, la forme, le pays, le fonctionnement, l’état : après.'),
      learn: b('Before the noun, think of four ideas: beauty (**joli**), age (**vieux**), good or bad (**bon**), size (**petit**).', 'Avant le nom, retenez quatre idées : la beauté (**joli**), l’âge (**vieux**), bon ou mauvais (**bon**), la taille (**petit**).'),
    },
    {
      kind: 'table', prompt: b('Farid checks his forms before he writes. Fill in the table.', 'Farid vérifie ses formes avant d’écrire. Remplissez le tableau.'),
      cols: ['un … sac', 'un … objet', 'une … valise'],
      rows: [
        ['beau', { a: ['bel'] }, { a: ['belle'] }],
        ['nouveau', { a: ['nouvel'] }, { a: ['nouvelle'] }],
        ['vieux', { a: ['vieil'] }, { a: ['vieille'] }],
        ['gros', 'gros', { a: ['grosse'] }],
        ['bon', 'bon', { a: ['bonne'] }],
      ],
      why: b('Before a masculine noun that starts with a vowel: **bel**, **nouvel**, **vieil**. In the feminine, the last letter is often doubled: bel**le**, gros**se**, bon**ne**.', 'Devant un nom masculin qui commence par une voyelle : **bel**, **nouvel**, **vieil**. Au féminin, on double souvent la dernière lettre : bel**le**, gros**se**, bon**ne**.'),
      learn: b('**Bel** and **belle**, **nouvel** and **nouvelle**, **vieil** and **vieille** sound the same. Only the spelling shows the gender.', '**Bel** et **belle**, **nouvel** et **nouvelle**, **vieil** et **vieille** se prononcent de la même façon. Seule l’orthographe change.'),
    },
    {
      kind: 'hunt', look: 'ad', prompt: b('Here is Farid’s ad. Find and correct his seven mistakes with adjectives.', 'Voici l’annonce de Farid. Trouvez et corrigez ses sept erreurs avec les adjectifs.'),
      text: 'Grande vente samedi, à Marseille !\n\nMa tante Félicie quitte la ville pour la campagne. Je vends les meubles de son [[vieux]] appartement.\n\nIl y a une [[ronde table]] avec quatre chaises, un canapé [[verte]] en bon état et une très [[beau]] armoire en bois. Je vends aussi deux lampes [[italiens]] et des assiettes [[blanc]].\n\nL’ascenseur est en panne, mais mes deux [[grand]] cousins peuvent vous aider : ils sont très forts.\n\nFarid (appelez après 18 heures)',
      errors: [
        { o: ['vieil', 'vieille', 'vieils'], why: b('Appartement is masculine and starts with a vowel: un **vieil** appartement.', 'Appartement est masculin et commence par une voyelle : un **vieil** appartement.') },
        { o: ['table ronde', 'table rond', 'rond table'], why: b('The shape comes after the noun: une table **ronde**.', 'La forme se place après le nom : une table **ronde**.') },
        { o: ['vert', 'verts', 'vertes'], why: b('Un canapé: masculine singular, **vert**.', 'Un canapé : masculin singulier, **vert**.') },
        { o: ['belle', 'bel', 'beaux'], why: b('Une armoire: feminine, **belle**. Bel is only for the masculine.', 'Une armoire : féminin, **belle**. Bel est seulement pour le masculin.') },
        { o: ['italiennes', 'italienne', 'italien'], why: b('Deux lampes: feminine plural, italie**nnes**.', 'Deux lampes : féminin pluriel, italie**nnes**.') },
        { o: ['blanches', 'blancs', 'blanche'], why: b('Des assiettes: feminine plural. Blanc becomes blan**che** in the feminine.', 'Des assiettes : féminin pluriel. Blanc devient blan**che** au féminin.') },
        { o: ['grands', 'grande', 'grandes'], why: b('Two cousins: masculine plural, grand**s**.', 'Deux cousins : masculin pluriel, grand**s**.') },
      ],
      learn: b('Learn a noun with un or une, it decides everything: **une** armoire **ancienne**, **un** escalier **étroit**, **un** immeuble **ancien**.', 'Apprenez le nom avec un ou une, il décide de tout : **une** armoire **ancienne**, **un** escalier **étroit**, **un** immeuble **ancien**.'),
    },
    {
      kind: 'match', prompt: b('Same adjective, two places, two meanings. What does Farid mean?', 'Le même adjectif, deux places, deux sens. Que veut dire Farid ?'),
      pairs: [
        ['un ancien collègue', b('We do not work together any more.', 'Nous ne travaillons plus ensemble.')],
        ['un meuble ancien', b('It is a hundred years old.', 'Il a cent ans.')],
        ['mon propre lit', b('It is mine, nobody else’s.', 'Il est à moi, pas à une autre personne.')],
        ['un lit propre', b('It is not dirty.', 'Il n’est pas sale.')],
        ['un cher ami', b('I am very fond of him.', 'Je l’aime beaucoup.')],
        ['un vélo cher', b('It costs a lot of money.', 'Il coûte beaucoup d’argent.')],
      ],
      learn: b('**Un film drôle** makes you laugh. **Un drôle de film** is strange. Before the noun, some adjectives change their meaning.', '**Un film drôle** fait rire. **Un drôle de film** est bizarre. Avant le nom, certains adjectifs changent de sens.'),
    },
    {
      kind: 'place', prompt: b('Before or after? Put each adjective in its place.', 'Avant ou après ? Mettez chaque adjectif à sa place.'),
      rounds: [
        { words: ['une', 'boîte'], tiles: [{ w: 'petite', at: 1 }, { w: 'carrée', at: 2 }], full: 'une petite boîte carrée', why: b('Size before, shape after.', 'La taille avant, la forme après.') },
        { words: ['Je cherche', 'un', 'vélo', 'pour mon fils'], tiles: [{ w: 'bon', at: 2 }, { w: 'électrique', at: 3 }], full: 'Je cherche un bon vélo électrique pour mon fils.', why: b('Bon before, the way it works after.', 'Bon avant, le fonctionnement après.') },
        { words: ['Je vends', 'un', 'sac', 'à dos'], tiles: [{ w: 'gros', at: 2 }, { w: 'noir', at: 4 }], full: 'Je vends un gros sac à dos noir.', why: b('Size before. Colour after, and **sac à dos** stays in one piece.', 'La taille avant. La couleur après, et **sac à dos** reste en un seul morceau.') },
        { from: 'Le vélo n’est pas à mon frère. Il est **à moi**.', words: ['C’est', 'mon', 'vélo'], tiles: [{ w: 'propre', at: 2 }], full: 'C’est mon propre vélo.', why: b('Before the noun, **propre** means my own. After the noun, it means clean.', 'Avant le nom, **propre** veut dire qu’il est à moi. Après le nom, il veut dire pas sale.') },
        { from: 'Omar habitait à côté de chez moi. Maintenant, il habite à Genève.', words: ['Omar', 'est', 'mon', 'voisin'], tiles: [{ w: 'ancien', at: 3 }], full: 'Omar est mon ancien voisin.', why: b('Before the noun, **ancien** means that it is over: he was my neighbour before.', 'Avant le nom, **ancien** veut dire que c’est fini : il était mon voisin avant.') },
      ],
      learn: b('**Orange** and **marron** (chestnut) are names of fruits. As colours, they never change: des murs **orange**, des chaussures **marron**.', '**Orange** et **marron** sont des noms de fruits. Comme couleurs, ils ne changent jamais : des murs **orange**, des chaussures **marron**.'),
    },
    {
      kind: 'cloze', look: 'ad', prompt: b('The furniture has gone. Now Aunt Félicie wants to let the flat. Complete her ad.', 'Les meubles sont partis. Maintenant, tante Félicie veut louer l’appartement. Complétez son annonce.'),
      text: 'À louer, à Marseille\n\nTrès ___ appartement de trois pièces, au quatrième étage. Les chambres sont petites, mais très ___. La cuisine est ___ : je n’ai jamais utilisé le four !\n\nL’ascenseur est vieux et souvent en panne, mais nous allons avoir un ___ ascenseur en juin.\n\nLes voisines sont ___. Au premier étage, une ___ dame de 90 ans fait des gâteaux pour tout le monde. Au troisième, mon ___ mari joue de l’accordéon, mais seulement l’après-midi.\n\nPas de ___ animaux, s’il vous plaît : l’escalier est étroit.',
      gaps: [
        { a: 'bel', o: ['bel', 'beau', 'belle'], why: b('Appartement is masculine and starts with a vowel: un **bel** appartement.', 'Appartement est masculin et commence par une voyelle : un **bel** appartement.') },
        { a: 'claires', o: ['claires', 'clairs', 'claire'], why: b('Les chambres: feminine plural, clair**es**.', 'Les chambres : féminin pluriel, clair**es**.') },
        { a: 'neuve', o: ['neuve', 'neuf', 'neufs'], why: b('La cuisine: feminine. Neuf becomes neu**ve**.', 'La cuisine : féminin. Neuf devient neu**ve**.') },
        { a: 'nouvel', o: ['nouvel', 'nouveau', 'nouvelle'], why: b('Ascenseur is masculine and starts with a vowel: un **nouvel** ascenseur.', 'Ascenseur est masculin et commence par une voyelle : un **nouvel** ascenseur.') },
        { a: 'gentilles', o: ['gentilles', 'gentils', 'gentille'], why: b('Les voisines: feminine plural, genti**lles**.', 'Les voisines : féminin pluriel, genti**lles**.') },
        { a: 'vieille', o: ['vieille', 'vieil', 'vieux'], why: b('Une dame: feminine, **vieille**. Vieil is only for the masculine.', 'Une dame : féminin, **vieille**. Vieil est seulement pour le masculin.') },
        { a: 'ancien', o: ['ancien', 'ancienne', 'anciens'], why: b('Un mari: masculine singular. Mon **ancien** mari: they are divorced.', 'Un mari : masculin singulier. Mon **ancien** mari : ils sont divorcés.') },
        { a: 'gros', o: ['gros', 'grosses', 'grosse'], why: b('Un animal, des animaux: masculine plural. **Gros** already ends in s.', 'Un animal, des animaux : masculin pluriel. **Gros** a déjà un s.') },
      ],
      learn: b('**Neuf**: nobody has used it before. **Nouveau**: I did not have it before. **Ma nouvelle voiture** can be ten years old, **une voiture neuve** cannot.', '**Neuf** : personne ne l’a encore utilisé. **Nouveau** : je ne l’avais pas avant. **Ma nouvelle voiture** peut avoir dix ans, **une voiture neuve**, non.'),
    },
    {
      kind: 'rewrite', prompt: b('Farid copies his ad for other objects. Keep the same adjectives and change the noun.', 'Farid copie son annonce pour d’autres objets. Gardez les mêmes adjectifs et changez le nom.'),
      rounds: [
        { from: 'un vieux fauteuil vert (chaise)', start: 'une', answers: ['vieille chaise verte'], why: b('Une chaise: **vieille** before, **verte** after, in the feminine.', 'Une chaise : **vieille** avant, **verte** après, au féminin.') },
        { from: 'un petit sac blanc (deux valises)', start: 'deux', answers: ['petites valises blanches'], why: b('Feminine plural: petit**es**, blan**ches**.', 'Féminin pluriel : petit**es**, blan**ches**.') },
        { from: 'une belle table ancienne (instrument)', start: 'un', answers: ['bel instrument ancien'], why: b('Instrument is masculine and starts with a vowel: **bel**, ancien.', 'Instrument est masculin et commence par une voyelle : **bel**, ancien.') },
        { from: 'un nouveau tapis marocain (couverture)', start: 'une', answers: ['nouvelle couverture marocaine'], why: b('Feminine: nouve**lle** before, marocain**e** after.', 'Féminin : nouve**lle** avant, marocain**e** après.') },
      ],
      learn: b('In careful French, **des** becomes **de** before an adjective in the plural: des chaises, but **de belles chaises**.', 'En français soigné, **des** devient **de** devant un adjectif au pluriel : des chaises, mais **de belles chaises**.'),
    },
    {
      kind: 'talk', who: 'Une cliente', prompt: b('The phone rings: somebody has read the ad. Answer for Farid.', 'Le téléphone sonne : quelqu’un a lu l’annonce. Répondez à la place de Farid.'),
      scene: b('Farid used to work at the post office. Today, he only wants to sell a wardrobe.', 'Avant, Farid travaillait à la poste. Aujourd’hui, il veut seulement vendre une armoire.'),
      turns: [
        { them: 'Bonjour, vous vendez encore l’armoire de l’annonce ?' },
        { say: ['Oui, c’est une belle armoire ancienne.', 'Oui, c’est une beau armoire ancienne.', 'Oui, c’est un bel armoire ancien.'], why: b('**Une** armoire is feminine: **belle**, **ancienne**.', '**Une** armoire est un nom féminin : **belle**, **ancienne**.') },
        { them: 'Et elle est comment ? Je déteste la poussière !' },
        { say: ['C’est une armoire propre : je l’ai lavée hier.', 'C’est ma propre armoire : je l’ai lavée hier.', 'C’est une propre armoire : je l’ai lavée hier.'], why: b('To say that it is not dirty, **propre** comes after the noun.', 'Pour dire qu’elle n’est pas sale, **propre** se place après le nom.') },
        { them: 'Très bien ! Vous avez aussi un lit pour ma fille ?' },
        { say: ['Oui, un grand lit blanc, en bon état.', 'Oui, un blanc grand lit, en bon état.', 'Oui, un grand lit blanche, en bon état.'], why: b('Size before, colour after. Un lit is masculine: **blanc**.', 'La taille avant, la couleur après. Un lit est masculin : **blanc**.') },
        { them: 'Attendez… Cette voix… Farid ? Farid de la poste ? C’est moi, Odette !' },
        { say: ['Odette ! Mon ancienne collègue !', 'Odette ! Ma collègue ancienne !', 'Odette ! Mon ancien collègue !'], why: b('Odette is a woman, and they no longer work together: mon **ancienne** collègue.', 'Odette est une femme, et ils ne travaillent plus ensemble : mon **ancienne** collègue.') },
        { them: 'Eh oui ! Alors, tu me fais un prix ?' },
        { say: ['Bien sûr, un très bon prix pour une vieille amie !', 'Bien sûr, un très bon prix pour une vieux amie !', 'Bien sûr, un prix très bonne pour une vieille amie !'], why: b('Un prix, masculine: **bon**. Une amie, feminine: **vieille**.', 'Un prix, au masculin : **bon**. Une amie, au féminin : **vieille**.') },
      ],
      learn: b('**Un vieil ami** is somebody you have known for a long time: he may be twenty. **Un ami âgé** is an old man.', '**Un vieil ami**, on le connaît depuis longtemps : il peut avoir vingt ans. **Un ami âgé** a peut-être quatre-vingts ans.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Pour son mariage, Esther porte des chaussures ___.', options: ['blanches', 'blancs', 'blanche', 'blanc'], point: b('Agreement of the adjective', 'L’accord de l’adjectif'), why: b('Des chaussures: feminine plural, blan**ches**.', 'Des chaussures : féminin pluriel, blan**ches**.') },
      { task: 'gap', level: 'A2', fr: 'Franck est un ___ ami : nous nous connaissons depuis trente ans.', options: ['vieil', 'vieux', 'vieille', 'vieils'], point: b('Bel, nouvel, vieil', 'Bel, nouvel, vieil'), why: b('Ami is masculine and starts with a vowel: un **vieil** ami.', 'Ami est masculin et commence par une voyelle : un **vieil** ami.') },
      { task: 'same', level: 'A2', fr: 'À la fête de l’école, j’ai rencontré **l’ancienne directrice**.', options: ['la directrice d’avant', 'la directrice la plus âgée', 'la nouvelle directrice', 'la directrice des anciens élèves'], point: b('The place changes the meaning', 'La place change le sens'), why: b('Before the noun, **ancienne** means that she is no longer the head.', 'Avant le nom, **ancienne** veut dire qu’elle n’est plus directrice.') },
      { task: 'situation', level: 'A2', fr: 'Vous cherchez un meuble pour votre balcon. Vous écrivez une annonce :', options: ['Je cherche une petite table ronde.', 'Je cherche une ronde petite table.', 'Je cherche une petit table ronde.', 'Je cherche une petite ronde table.'], point: b('Place of the adjective', 'La place de l’adjectif'), why: b('Size before the noun, shape after: une **petite** table **ronde**.', 'La taille avant le nom, la forme après : une **petite** table **ronde**.') },
      { task: 'error', level: 'A2', fr: '[[Omar a acheté]] [[une belle maison]] [[avec des fenêtres]] [[bleus]].', answer: 3, fix: 'bleues', point: b('Agreement of the adjective', 'L’accord de l’adjectif'), why: b('Une fenêtre: feminine, so des fenêtres bleu**es**.', 'Une fenêtre : féminin, donc des fenêtres bleu**es**.') },
    ],
  },
};

export default drill;
