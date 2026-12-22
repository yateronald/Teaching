// A1 grammar, a workshop: masculine, feminine and plural of nouns and adjectives.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'la-valise-de-zoe',
  memo: {
    title: b('Masculine, feminine, plural', 'Masculin, féminin, pluriel'),
    body: b(
      'The adjective agrees with its noun: **un** sac noir, **une** valise noir**e**, des sac**s** noir**s**, des valise**s** noir**es**.\n\n**Feminine**: add **-e**. If there is already an e, nothing changes: rouge, jaune, facile. Some adjectives have their own form: see the table.\n\n**Plural**: add **-s**. After s or x, nothing changes: un manteau gris, deux manteaux gris.\n\n**-eau** becomes **-eaux**: un cadeau, des cadeaux. **-al** usually becomes **-aux**: un journal, des journaux.',
      'L’adjectif s’accorde avec son nom : **un** sac noir, **une** valise noir**e**, des sac**s** noir**s**, des valise**s** noir**es**.\n\n**Féminin** : ajoutez **-e**. S’il y a déjà un e, rien ne change : rouge, jaune, facile. Certains adjectifs ont une forme spéciale : regardez le tableau.\n\n**Pluriel** : ajoutez **-s**. Après s ou x, rien ne change : un manteau gris, deux manteaux gris.\n\n**-eau** devient **-eaux** : un cadeau, des cadeaux. **-al** devient presque toujours **-aux** : un journal, des journaux.',
    ),
    table: {
      head: [b('masculine', 'masculin'), b('feminine', 'féminin'), b('masculine plural', 'masculin pluriel'), b('feminine plural', 'féminin pluriel')],
      rows: [
        ['petit', 'petite', 'petits', 'petites'],
        ['blanc', 'blanche', 'blancs', 'blanches'],
        ['neuf', 'neuve', 'neufs', 'neuves'],
        ['gros', 'grosse', 'gros', 'grosses'],
        ['léger', 'légère', 'légers', 'légères'],
        ['beau', 'belle', 'beaux', 'belles'],
        ['vieux', 'vieille', 'vieux', 'vieilles'],
      ],
    },
    examples: [
      { fr: 'Une **belle** robe **blanche**.', note: b('Robe is feminine: both adjectives are feminine too.', 'Robe est féminin : les deux adjectifs aussi.') },
      { fr: 'Mes chaussures sont **neuves**.', note: b('After être, the adjective agrees in the same way.', 'Après être, l’adjectif s’accorde aussi.') },
      { fr: 'Deux **gros** manteaux.', note: b('Gros ends in s: no change in the plural.', 'Gros finit par s : pas de changement au pluriel.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Zoé leaves Lyon for Dakar. Everything goes in the suitcase: un, une or des?', 'Zoé part de Lyon pour Dakar. Tout va dans la valise : un, une ou des ?'),
      buckets: ['un', 'une', 'des'],
      items: [
        { text: 'chapeau blanc', bucket: 0 }, { text: 'pull léger', bucket: 0 }, { text: 'gros livre', bucket: 0 },
        { text: 'robe blanche', bucket: 1 }, { text: 'chemise verte', bucket: 1 }, { text: 'vieille photo', bucket: 1 },
        { text: 'sandales noires', bucket: 2 }, { text: 'cadeaux', bucket: 2 }, { text: 'journaux français', bucket: 2 },
      ],
      explain: b('Look at both words. **Blanche, verte, vieille** are feminine. **-s** and **-aux** show the plural.', 'Regardez les deux mots. **Blanche, verte, vieille** sont au féminin. **-s** et **-aux** montrent le pluriel.'),
      learn: b('The end of a noun often tells you its gender: words in **-age** and **-eau** are mostly masculine (un voyage), words in **-tion** mostly feminine (une station).', 'La fin du mot aide souvent : les noms en **-age** et en **-eau** sont le plus souvent masculins (un voyage), les noms en **-tion** presque toujours féminins (une station).'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Match each masculine with its feminine.', 'Associez chaque masculin à son féminin.'),
      pairs: [
        ['un long voyage', 'une longue route'],
        ['un nouveau sac', 'une nouvelle valise'],
        ['un homme heureux', 'une femme heureuse'],
        ['un garçon sportif', 'une fille sportive'],
        ['un manteau cher', 'une montre chère'],
        ['un gentil voisin', 'une gentille voisine'],
        ['un pull sec', 'une serviette sèche'],
      ],
      learn: b('Two patterns that work for hundreds of words: **-eux, -euse** (heureux, heureuse) and **-if, -ive** (sportif, sportive).', 'Deux modèles utiles pour des centaines de mots : **-eux, -euse** (heureux, heureuse) et **-if, -ive** (sportif, sportive).'),
    },
    {
      kind: 'cloze', look: 'page', title: 'Ma valise pour Dakar', prompt: b('Zoé checks her list. Choose the right form.', 'Zoé vérifie sa liste. Choisissez la bonne forme.'),
      text: 'une robe ___\nun ___ chapeau pour le soleil\nmes sandales ___\ndeux ___ livres pour l’avion\nune ___ photo de mes parents, en 1985\ndes ___ pour mes amis\ntrois ___ de Lyon\n\nVoilà ! Maintenant, ma valise est ___.',
      gaps: [
        { a: 'blanche', o: ['blanche', 'blanc', 'blanches'], why: b('One dress, feminine: blanc becomes **blanche**.', 'Une seule robe, au féminin : blanc devient **blanche**.') },
        { a: 'beau', o: ['beau', 'belle', 'beaux'], why: b('**Un** chapeau: masculine singular, **beau**.', '**Un** chapeau : masculin singulier, **beau**.') },
        { a: 'noires', o: ['noires', 'noirs', 'noire'], why: b('Sandales is feminine plural: noir + **-es**.', 'Sandales est féminin pluriel : noir + **-es**.') },
        { a: 'gros', o: ['gros', 'grosses', 'grosse'], why: b('Livre is masculine, and gros already ends in s: no change.', 'Livre est masculin, et gros finit déjà par s : rien ne change.') },
        { a: 'vieille', o: ['vieille', 'vieux', 'vieilles'], why: b('**Une** photo: feminine singular, **vieille**.', '**Une** photo : féminin singulier, **vieille**.') },
        { a: 'cadeaux', o: ['cadeaux', 'cadeau', 'cadeaus'], why: b('Un cadeau, des cadeau**x**: an x after -eau.', 'Un cadeau, des cadeau**x** : un x après -eau.') },
        { a: 'journaux', o: ['journaux', 'journals', 'journal'], why: b('Un journ**al**, trois journ**aux**.', 'Un journ**al**, trois journ**aux**.') },
        { a: 'lourde', o: ['lourde', 'lourd', 'lourdes'], why: b('After être too, the adjective agrees: ma valise est lourd**e**.', 'Après être aussi, l’adjectif s’accorde : ma valise est lourd**e**.') },
      ],
      learn: b('A word that ends in **-s** or **-x** does not change in the plural: un prix, des **prix**, un bras, deux **bras**.', 'Un mot qui finit par **-s** ou **-x** ne change pas au pluriel : un prix, des **prix**, un bras, deux **bras**.'),
    },
    {
      kind: 'table', prompt: b('In the plane, Zoé plays a word game. Write the missing forms.', 'Dans l’avion, Zoé fait un jeu de lettres. Écrivez les formes qui manquent.'),
      cols: ['un sac…', 'une valise…', 'des sacs…'],
      rows: [
        ['vert', { a: ['verte'] }, { a: ['verts'] }],
        ['blanc', { a: ['blanche'] }, 'blancs'],
        ['gris', { a: ['grise'] }, { a: ['gris'] }],
        ['neuf', { a: ['neuve'] }, 'neufs'],
        ['original', 'originale', { a: ['originaux'] }],
        ['rouge', { a: ['rouge'] }, { a: ['rouges'] }],
      ],
      why: b('Most of the time: -e for the feminine, -s for the plural. **Blanche, neuve, originaux** have a form of their own.', 'Le plus souvent : -e au féminin, -s au pluriel. **Blanche, neuve, originaux** ont une forme spéciale.'),
      learn: b('Before a masculine singular noun that starts with a vowel sound, beau, vieux and nouveau change: un **bel** hôtel, un **vieil** ami, un **nouvel** ordinateur.', 'Devant un nom masculin singulier qui commence par un son de voyelle, beau, vieux et nouveau changent : un **bel** hôtel, un **vieil** ami, un **nouvel** ordinateur.'),
    },
    {
      kind: 'talk', who: 'La réception', prompt: b('In Dakar, Zoé opens the suitcase: this is not hers! She calls her hotel in Lyon. Answer for her.', 'À Dakar, Zoé ouvre la valise : ce n’est pas sa valise ! Elle appelle son hôtel, à Lyon. Répondez à sa place.'),
      scene: b('Yesterday, there were two black suitcases in the hall of the hotel.', 'Hier, il y avait deux valises noires à l’entrée de l’hôtel.'),
      turns: [
        { them: 'Hôtel des Alpes, bonjour !' },
        { say: ['Bonjour ! J’ai un gros problème avec ma valise.', 'Bonjour ! J’ai un grosse problème avec ma valise.', 'Bonjour ! J’ai une gros problème avec ma valise.'], why: b('Problème ends in e, but it is masculine: **un gros** problème.', 'Problème finit par e, mais il est masculin : **un gros** problème.') },
        { them: 'Oh ! Comment est votre valise ?' },
        { say: ['Elle est petite, noire et presque neuve.', 'Elle est petit, noir et presque neuf.', 'Elle est petite, noire et presque neuf.'], why: b('Valise is feminine: petit**e**, noir**e**, neu**ve**.', 'Valise est féminin : petit**e**, noir**e**, neu**ve**.') },
        { them: 'Et dans la valise devant vous, qu’est-ce qu’il y a ?' },
        { say: ['Un manteau gris, une écharpe blanche et des bottes énormes !', 'Un manteau gris, une écharpe blanc et des bottes énormes !', 'Un manteau grise, une écharpe blanche et des bottes énorme !'], why: b('Un manteau **gris**, une écharpe **blanche**, des bottes **énormes**.', 'Un manteau **gris**, une écharpe **blanche**, des bottes **énormes**.') },
        { them: 'Des bottes ? À Dakar ? Ah, je comprends : c’est la valise de monsieur Balan. Il est à Québec !' },
        { say: ['À Québec ? Avec ma belle robe et mes sandales neuves ?', 'À Québec ? Avec ma beau robe et mes sandales neuves ?', 'À Québec ? Avec ma belle robe et mes sandales neufs ?'], why: b('Ma **belle** robe, mes sandales **neuves**: both are feminine.', 'Ma **belle** robe, mes sandales **neuves** : les deux sont au féminin.') },
      ],
      learn: b('In speech, the feminine often wakes up the last consonant: petit, peti**te**, gris, gri**se**, vert, ver**te**. If you hear it, write the e.', 'À l’oral, le féminin fait souvent entendre la dernière consonne : petit, peti**te**, gris, gri**se**, vert, ver**te**. Vous l’entendez ? Écrivez le e.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Two suitcases, many things. Is the agreement right?', 'Deux valises, beaucoup d’objets. L’accord est-il correct ?'), choices: [b('Right', 'Correct'), b('Wrong', 'Incorrect')],
      items: [
        { fr: 'des chaussures noirs', a: 1, why: b('Chaussure is feminine: des chaussures noir**es**.', 'Chaussure est féminin : des chaussures noir**es**.') },
        { fr: 'un beau manteau', a: 0 },
        { fr: 'une chemise neuf', a: 1, why: b('Neuf, neuve: une chemise **neuve**.', 'Neuf, neuve : une chemise **neuve**.') },
        { fr: 'deux chapeaux gris', a: 0, why: b('Gris ends in s: no change in the plural.', 'Gris finit par s : pas de changement au pluriel.') },
        { fr: 'une grosse écharpe', a: 0 },
        { fr: 'trois animals en bois', a: 1, why: b('Un animal, trois **animaux**.', 'Un animal, trois **animaux**.') },
        { fr: 'une veste rouge', a: 0, why: b('Rouge already ends in e: no change in the feminine.', 'Rouge finit déjà par e : pas de changement au féminin.') },
        { fr: 'deux grosses manteaux', a: 1, why: b('Manteau is masculine: deux **gros** manteaux.', 'Manteau est masculin : deux **gros** manteaux.') },
        { fr: 'une vieux carte de Dakar', a: 1, why: b('Une carte: feminine, **vieille**.', 'Une carte : féminin, **vieille**.') },
        { fr: 'trois petits cadeaux', a: 0 },
        { fr: 'une robe blanc', a: 1, why: b('Blanc, blanche: une robe **blanche**.', 'Blanc, blanche : une robe **blanche**.') },
        { fr: 'deux belles photos', a: 0 },
      ],
      learn: b('**Marron** and **orange** never take -e or -s as colours: des bottes **marron**, une veste **orange**. They are the names of a nut and a fruit.', 'Les couleurs **marron** et **orange** ne prennent ni -e ni -s : des bottes **marron**, des vestes **orange**. Ce sont des noms de fruits.'),
    },
    {
      kind: 'rewrite', prompt: b('The noun changes, so the adjective changes. Finish the sentence.', 'Le nom change, alors l’adjectif change. Terminez la phrase.'),
      rounds: [
        { from: 'Le chapeau de Zoé est **blanc**.', start: 'La robe de Zoé est', answers: ['blanche'], why: b('Robe is feminine: **blanche**.', 'Robe est féminin : **blanche**.') },
        { from: 'Mon sac est **vieux**.', start: 'Ma veste est', answers: ['vieille'], why: b('Veste is feminine: **vieille**.', 'Veste est féminin : **vieille**.') },
        { from: 'L’hôtel est **beau**.', start: 'Les jardins sont', answers: ['beaux'], why: b('Jardins is masculine plural: **beaux**, with an x.', 'Jardins est masculin pluriel : **beaux**, avec un x.') },
        { from: 'Je lis **un journal original**.', start: 'Je lis des', answers: ['journaux originaux'], why: b('Both words in -al become **-aux**.', 'Les deux mots en -al deviennent **-aux**.') },
      ],
      learn: b('Not every word in -al becomes -aux: un festival, des **festivals**, un bal, des **bals**, un carnaval, des **carnavals**.', 'Quelques noms en -al prennent un simple -s : un festival, des **festivals**, un bal, des **bals**, un carnaval, des **carnavals**.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Boris writes to Zoé from Québec. He is learning French: find and correct his six mistakes.', 'Boris est à Québec, et il écrit à Zoé. Il apprend le français : trouvez et corrigez ses six erreurs.'),
      text: 'Bonjour Zoé,\n\nJe m’appelle Boris Balan et j’ai votre valise. Ici, il fait moins quinze et la ville est toute [[blanc]].\n\nDans la valise, il y a une [[beau]] robe, un chapeau, trois [[journals]] de Lyon et une [[vieux]] photo. Ce sont vos parents ? Ils sont très [[élégant]] !\n\nVos sandales sont [[jolis]], mais trop petites pour moi. Alors, je porte votre chapeau à la maison. Mes enfants rient beaucoup.\n\nJe rentre à Lyon samedi, avec votre valise. Et vous ? Avez-vous chaud avec mon gros manteau ?\n\nÀ bientôt,\nBoris',
      errors: [
        { o: ['blanche', 'blanches', 'blancs'], why: b('La ville: feminine singular, **blanche**.', 'La ville : féminin singulier, **blanche**.') },
        { o: ['belle', 'belles', 'beaux'], why: b('**Une** robe: feminine singular, **belle**.', '**Une** robe : féminin singulier, **belle**.') },
        { o: ['journaux', 'journal', 'journeaux'], why: b('Un journal, trois **journaux**, without e.', 'Un journal, trois **journaux**, sans e.') },
        { o: ['vieille', 'vieilles', 'vielle'], why: b('**Une** photo: feminine singular, **vieille**.', '**Une** photo : féminin singulier, **vieille**.') },
        { o: ['élégants', 'élégante', 'élégantes'], why: b('Ils: masculine plural, élégant**s**.', 'Ils : masculin pluriel, élégant**s**.') },
        { o: ['jolies', 'jolie', 'joli'], why: b('Sandales: feminine plural, joli**es**.', 'Sandales : féminin pluriel, joli**es**.') },
      ],
      learn: b('A man and a woman together: the adjective is masculine plural. Zoé et Boris sont **contents**.', 'Un homme et une femme ensemble : l’adjectif est au masculin pluriel. Zoé et Boris sont **contents**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Ils habitent dans une ___ maison, à la campagne.', options: ['vieille', 'vieux', 'vieil', 'vieilles'], point: b('Special feminines: vieille, belle, blanche', 'Les féminins spéciaux : vieille, belle, blanche'), why: b('**Une** maison: feminine singular, **vieille**.', '**Une** maison : féminin singulier, **vieille**.') },
      { task: 'gap', level: 'A1', fr: 'Mes deux chats sont des ___ très calmes.', options: ['animaux', 'animal', 'animals', 'animales'], point: b('Plurals in -aux', 'Les pluriels en -aux'), why: b('Un anim**al**, des anim**aux**.', 'Un anim**al**, des anim**aux**.') },
      { task: 'gap', level: 'A1', fr: 'Ces fleurs sont ___ !', options: ['belles', 'beaux', 'belle', 'beau'], point: b('Agreement after être', 'L’accord après être'), why: b('Fleurs is feminine plural: **belles**.', 'Fleurs est féminin pluriel : **belles**.') },
      { task: 'situation', level: 'A1', fr: 'Vous perdez votre sac dans un magasin. Vous décrivez le sac à un vendeur :', options: ['Il est petit et vert.', 'Il est petite et verte.', 'Elle est petit et vert.', 'Il est petit et verte.'], point: b('Agreement after être', 'L’accord après être'), why: b('**Un** sac: il est peti**t** et ver**t**, without e.', '**Un** sac : il est peti**t** et ver**t**, sans e.') },
      { task: 'error', level: 'A1', fr: '[[Ma sœur achète]] [[une jupe gris]] [[et des chaussures]] [[très chères]].', answer: 1, fix: 'une jupe grise', point: b('The feminine of adjectives', 'Le féminin des adjectifs'), why: b('**Une** jupe: gris takes an e, gris**e**.', '**Une** jupe : gris prend un e, gris**e**.') },
    ],
  },
};

export default drill;
