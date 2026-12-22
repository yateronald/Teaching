// A2 grammar, a workshop: the relative pronouns qui, que and où.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'une-phrase-au-lieu-de-deux',
  memo: {
    title: b('Three little links: qui, que, où', 'Trois petits liens : qui, que, où'),
    body: b(
      'These words join two sentences without repeating the noun.\n\n**Qui** is the subject: the verb follows. J’ai un ami. Il habite ici. J’ai un ami **qui** habite ici.\n\n**Que** is the object: another subject follows. C’est un film. J’aime ce film. C’est un film **que** j’aime. Before a vowel: **qu’**.\n\n**Où** is for a place (dans cette ville, à cet endroit) or a moment: la ville **où** je vis, le jour **où** tu es né.\n\nTo choose, look at the words after the gap.',
      'Ces mots relient deux phrases sans répéter le nom.\n\n**Qui** est le sujet : le verbe suit. J’ai un ami. Il habite ici. J’ai un ami **qui** habite ici.\n\n**Que** est le complément : un autre sujet suit. C’est un film. J’aime ce film. C’est un film **que** j’aime. Devant une voyelle : **qu’**.\n\n**Où** s’emploie pour un lieu (dans cette ville, à cet endroit) ou un moment : la ville **où** je vis, le jour **où** tu es né.\n\nPour choisir, regardez les mots qui suivent.',
    ),
    table: {
      head: ['', b('It replaces', 'Il remplace'), b('Example', 'Exemple')],
      rows: [
        ['qui', b('the subject', 'le sujet'), 'le train **qui** part à midi (le train part)'],
        ['que, qu’', b('the object', 'le complément'), 'le train **que** je prends (je prends le train)'],
        ['où', b('a place, a moment', 'un lieu, un moment'), 'la gare **où** j’attends (j’attends à la gare)'],
      ],
    },
    examples: [
      { fr: 'C’est une amie **qui** m’aide beaucoup.', note: b('She helps: subject. The little word m’ belongs to the verb.', 'Elle aide : sujet. Le petit mot m’ va avec le verbe.') },
      { fr: 'C’est une amie **que** j’aide beaucoup.', note: b('I help her: object.', 'J’aide cette amie : complément.') },
      { fr: 'Le soir **où** il a neigé, nous étions dehors.', note: b('A moment: où.', 'Un moment : où.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('It is quiz night in Moncton. Match each word with its definition.', 'C’est soirée quiz à Moncton. Associez chaque mot à sa définition.'),
      pairs: [
        ['un boulanger', 'quelqu’un qui fait du pain'],
        ['un facteur', 'quelqu’un qui apporte le courrier'],
        ['un parapluie', 'un objet qu’on ouvre quand il pleut'],
        ['un passeport', 'un document qu’on montre à la frontière'],
        ['une bibliothèque', 'un endroit où on emprunte des livres'],
        ['une gare', 'un endroit où on prend le train'],
      ],
      learn: b('You have forgotten a word? Describe it: **c’est un objet qui**…, **c’est quelqu’un qui**…, **c’est un endroit où**…', 'Vous avez oublié un mot ? Décrivez-le : **c’est un objet qui**…, **c’est quelqu’un qui**…, **c’est un endroit où**…'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('To win, you must know the town. Complete the article.', 'Pour gagner, il faut connaître la ville. Complétez l’article.'),
      text: 'Moncton en trois surprises\n\nMoncton est une ville du Nouveau-Brunswick ___ on entend le français et l’anglais dans la même rue.\n\nPremière surprise : sa rivière a la couleur du chocolat. Deux fois par jour, une vague ___ vient de la mer remonte cette rivière. C’est le mascaret, un spectacle ___ les touristes adorent.\n\nDeuxième surprise : la côte Magnétique, un endroit ___ les voitures semblent monter toutes seules. En réalité, c’est une illusion ___ trompe les yeux.\n\nTroisième surprise : le chiac, une façon de parler ___ mélange le français et l’anglais, et ___ beaucoup de jeunes utilisent entre amis.',
      gaps: [
        { a: 'où', o: ['où', 'que', 'qui'], why: b('People speak French and English **in** this town: a place, **où**.', 'On entend le français et l’anglais **dans** cette ville : un lieu, **où**.') },
        { a: 'qui', o: ['qui', 'que', 'où'], why: b('The wave comes from the sea: subject. The verb vient follows: **qui**.', 'La vague vient de la mer : sujet. Le verbe vient suit : **qui**.') },
        { a: 'que', o: ['que', 'qui', 'où'], why: b('Tourists love this show: object. A subject follows, les touristes: **que**.', 'Les touristes adorent ce spectacle : complément. Un sujet suit, les touristes : **que**.') },
        { a: 'où', o: ['où', 'que', 'qui'], why: b('The cars go up **at** this place: **où**.', 'Les voitures montent **à** cet endroit : **où**.') },
        { a: 'qui', o: ['qui', 'que', 'où'], why: b('The illusion tricks the eyes: subject, **qui**.', 'L’illusion trompe les yeux : sujet, **qui**.') },
        { a: 'qui', o: ['qui', 'que', 'où'], why: b('This way of speaking mixes two languages: subject, **qui**.', 'Cette façon de parler mélange deux langues : sujet, **qui**.') },
        { a: 'que', o: ['que', 'qui', 'où'], why: b('Young people use it: object. The subject is beaucoup de jeunes: **que**.', 'Les jeunes utilisent cette façon de parler : complément. Le sujet est beaucoup de jeunes : **que**.') },
      ],
      learn: b('**Qui** never loses its i: l’ami **qui** arrive. **Que** becomes qu’ before a vowel: l’ami **qu’**elle attend.', '**Qui** garde toujours son i : l’ami **qui** arrive. **Que** devient qu’ devant une voyelle : l’ami **qu’**elle attend.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Qui, que or où?', 'Qui, que ou où ?'), choices: ['qui', 'que', 'où'],
      items: [
        { fr: 'Voici l’homme ___ habite en face.', a: 0 },
        { fr: 'Le film ___ tu regardes est belge ?', a: 1 },
        { fr: 'Le jour ___ je suis arrivé, il neigeait.', a: 2, why: b('A moment: le jour **où**.', 'Un moment : le jour **où**.') },
        { fr: 'Le café ___ nous déjeunons ferme à 15 heures.', a: 2, why: b('Nous déjeunons **dans** ce café: a place.', 'Nous déjeunons **dans** ce café : un lieu.') },
        { fr: 'Le café ___ je bois est trop fort.', a: 1, why: b('Je bois **ce café**: the object.', 'Je bois **ce café** : le complément.') },
        { fr: 'C’est une application ___ m’aide beaucoup.', a: 0, why: b('The application helps me: it is the subject.', 'L’application m’aide : elle est le sujet.') },
        { fr: 'Les amis ___ nous invitent habitent à Nantes.', a: 0, why: b('Invit**ent**: the friends invite, they are the subject.', 'Invit**ent** : les amis invitent, ils sont le sujet.') },
        { fr: 'Les amis ___ nous invitons habitent à Nantes.', a: 1, why: b('Invit**ons**: nous is the subject, the friends are the object.', 'Invit**ons** : nous est le sujet, les amis sont le complément.') },
        { fr: 'La maison ___ a des volets bleus est à vendre.', a: 0 },
        { fr: 'Bruxelles est une ville ___ j’adore.', a: 1, why: b('J’adore **cette ville**: the object.', 'J’adore **cette ville** : le complément.') },
        { fr: 'Bruxelles est une ville ___ je travaille souvent.', a: 2, why: b('Je travaille **dans** cette ville: a place.', 'Je travaille **dans** cette ville : un lieu.') },
      ],
      learn: b('A place does not always take où: la ville **où** j’habite (j’habite dans cette ville), but la ville **que** j’aime (j’aime cette ville).', 'Un lieu ne prend pas toujours où : la ville **où** j’habite (j’habite dans cette ville), mais la ville **que** j’aime (j’aime cette ville).'),
    },
    {
      kind: 'place', prompt: b('Make one sentence: put the little words in their place.', 'Faites une seule phrase : mettez les petits mots à leur place.'),
      rounds: [
        { from: 'Le train est complet. **Il** part à 8 heures.', words: ['Le train', 'part à 8 heures', 'est complet'], tiles: [{ w: 'qui', at: 1 }], full: 'Le train qui part à 8 heures est complet.', why: b('**Qui** stands right after le train, and it is the subject of part.', '**Qui** se place juste après le train, et il est le sujet de part.') },
        { from: 'La soupe est délicieuse. Tu prépares **cette soupe**.', words: ['La soupe', 'tu', 'prépares', 'est', 'délicieuse'], tiles: [{ w: 'que', at: 1 }], full: 'La soupe que tu prépares est délicieuse.', why: b('**Que** stands right after la soupe, before the subject tu.', '**Que** se place juste après la soupe, devant le sujet tu.') },
        { from: 'Le village est au bord de la mer. Je suis né **dans ce village**.', words: ['Le village', 'je', 'suis né', 'est', 'au bord de la mer'], tiles: [{ w: 'où', at: 1 }], full: 'Le village où je suis né est au bord de la mer.', why: b('Dans ce village: a place, **où**, right after le village.', 'Dans ce village : un lieu, **où**, juste après le village.') },
        { from: 'Cet homme est un acteur. **Il** porte un chapeau. Tu connais **cet acteur**.', words: ['Cet homme', 'porte un chapeau', 'est', 'un acteur', 'tu', 'connais'], tiles: [{ w: 'qui', at: 1 }, { w: 'que', at: 4 }], full: 'Cet homme qui porte un chapeau est un acteur que tu connais.', why: b('**Qui** before the verb porte, **que** before the subject tu.', '**Qui** devant le verbe porte, **que** devant le sujet tu.') },
      ],
      learn: b('The explanation comes right after the noun, even in the middle of the sentence: **le train qui part à 8 heures** est complet.', 'L’explication se place juste après le nom, même au milieu de la phrase : **le train qui part à 8 heures** est complet.'),
    },
    {
      kind: 'talk', who: 'Céleste', prompt: b('Céleste runs the quiz. Make your team guess each word without saying it.', 'Céleste anime le quiz. Faites deviner chaque mot à votre équipe, sans le dire.'),
      scene: b('Your team has never won. Tonight, five words are left.', 'Votre équipe n’a jamais gagné. Ce soir, il reste cinq mots.'),
      turns: [
        { them: 'Premier mot : « dentiste ». C’est à vous !' },
        { say: ['C’est quelqu’un qui soigne les dents.', 'C’est quelqu’un que soigne les dents.', 'C’est quelqu’un il soigne les dents.'], why: b('This person looks after teeth: subject, **qui**.', 'Cette personne soigne les dents : sujet, **qui**.') },
        { them: 'Trouvé ! Deuxième mot : « clé ».' },
        { say: ['C’est un objet qu’on perd tout le temps.', 'C’est un objet qui on perd tout le temps.', 'C’est un objet où on perd tout le temps.'], why: b('On perd cet objet: object. Que becomes **qu’** before on.', 'On perd cet objet : complément. Que devient **qu’** devant on.') },
        { them: 'C’est bien vrai ! Troisième mot : « piscine ».' },
        { say: ['C’est un endroit où on nage.', 'C’est un endroit qu’on nage.', 'C’est un endroit qui on nage.'], why: b('On nage **dans** cet endroit: **où**.', 'On nage **dans** cet endroit : **où**.') },
        { them: 'Oui ! Quatrième mot : « anniversaire ».' },
        { say: ['C’est le jour où on reçoit des cadeaux.', 'C’est le jour quand on reçoit des cadeaux.', 'C’est le jour qui on reçoit des cadeaux.'], why: b('A moment: le jour **où**, not le jour quand.', 'Un moment : le jour **où**, et non le jour quand.') },
        { them: 'Attention, dernier mot, pour la victoire : « professeur de français » !' },
        { say: ['C’est quelqu’un que nous adorons !', 'C’est quelqu’un qui nous adorons !', 'C’est quelqu’un où nous adorons !'], why: b('Nous adorons cette personne: object, **que**.', 'Nous adorons cette personne : complément, **que**.') },
      ],
      learn: b('One trap: **le jour où** je suis arrivé, but **la première fois que** je t’ai vu. After **la première fois** and **chaque fois**, use que.', 'Un piège : **le jour où** je suis arrivé, mais **la première fois que** je t’ai vu. Après **la première fois** et **chaque fois**, on emploie que.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('You won! Cheikh, from your team, writes to a friend. Find and correct his six mistakes.', 'Vous avez gagné ! Cheikh, de votre équipe, écrit à un ami. Trouvez et corrigez ses six erreurs.'),
      text: 'Objet : Victoire !\n\nSalut Tiago,\n\nTu te souviens du café [[que]] nous jouons au quiz le jeudi ? Hier soir, nous avons enfin gagné !\n\nIl y avait en face une équipe [[que]] gagne toujours. Mais à la fin, Céleste a demandé : « Comment s’appelle la ville [[qui]] Jules Verne est né ? » J’ai habité trois ans à Nantes : c’est une histoire [[où]] je connais très bien !\n\nLe prix ? Un saumon [[qu’il]] pèse quatre kilos. Heureusement, j’ai une voisine [[qu’adore]] cuisiner.\n\nTu viens dîner ?\n\nCheikh',
      errors: [
        { o: ['où', 'qui', 'quand'], why: b('Nous jouons **dans** ce café: a place, **où**.', 'Nous jouons **dans** ce café : un lieu, **où**.') },
        { o: ['qui', 'où', 'qu’elle'], why: b('This team always wins: subject, **qui**.', 'Cette équipe gagne toujours : sujet, **qui**.') },
        { o: ['où', 'que', 'quand'], why: b('Jules Verne was born **in** this town, Nantes: **où**.', 'Jules Verne est né **dans** cette ville, Nantes : **où**.') },
        { o: ['que', 'qui', 'quand'], why: b('Je connais **cette histoire**: object, **que**.', 'Je connais **cette histoire** : complément, **que**.') },
        { o: ['qui', 'que', 'où'], why: b('The salmon weighs four kilos: subject. **Qui** is enough, without il.', 'Le saumon pèse quatre kilos : sujet. **Qui** suffit, sans il.') },
        { o: ['qui adore', 'que adore', 'où adore'], why: b('My neighbour loves cooking: subject. **Qui** keeps its i before a vowel.', 'Ma voisine adore cuisiner : sujet. **Qui** garde son i devant une voyelle.') },
      ],
      learn: b('In fast speech, **qui** and **qu’il** sound alike. Try elle: « je crois **qu’elle** vient » works, so you write « je crois **qu’il** vient ».', 'Quand on parle vite, **qui** et **qu’il** se ressemblent. Essayez elle : « je crois **qu’elle** vient » est correct, donc on écrit « je crois **qu’il** vient ».'),
    },
    {
      kind: 'order', prompt: b('Céleste looks for one more player for your team. You have an idea. Build the sentence. One word is not needed.', 'Céleste cherche une personne de plus pour votre équipe. Vous avez une idée. Construisez la phrase. Un mot est en trop.'),
      words: ['Je', 'connais', 'quelqu’un', 'qui', 'parle', 'sept', 'langues'], extra: ['il'], tr: 'I know someone who speaks seven languages.',
      explain: b('**Qui** is the subject of parle: no il after it.', '**Qui** est le sujet de parle : pas de il après.'),
      learn: b('After **qui**, the verb agrees with the word that qui replaces: les amis **qui viennent**, c’est moi **qui ai** gagné.', 'Après **qui**, le verbe s’accorde avec le mot remplacé : les amis **qui viennent**, c’est moi **qui ai** gagné.'),
    },
    {
      kind: 'rewrite', prompt: b('One sentence instead of two. Use qui, que or où.', 'Une phrase au lieu de deux. Utilisez qui, que ou où.'),
      rounds: [
        { from: 'J’ai une amie. **Elle** répare des pianos.', start: 'J’ai une amie', answers: ['qui répare des pianos'], why: b('Elle is the subject: **qui**.', 'Elle est le sujet : **qui**.') },
        { from: 'C’est une chanson. J’adore **cette chanson**.', start: 'C’est une chanson', answers: ['que j’adore'], why: b('Cette chanson is the object: **que**.', 'Cette chanson est le complément : **que**.') },
        { from: 'Voici le parc. Je cours **dans ce parc** le matin.', start: 'Voici le parc', answers: ['où je cours le matin', 'où le matin je cours'], why: b('Dans ce parc, a place: **où**.', 'Dans ce parc, un lieu : **où**.') },
        { from: 'Le gâteau est au chocolat. Tessa prépare **ce gâteau**.', start: 'Le gâteau', answers: ['que Tessa prépare est au chocolat', 'que prépare Tessa est au chocolat'], why: b('Tessa prépare **ce gâteau**: object, **que**, right after le gâteau.', 'Tessa prépare **ce gâteau** : complément, **que**, juste après le gâteau.') },
      ],
      learn: b('English can say the song I love, without that. French always keeps the link: la chanson **que** j’aime.', 'On ne supprime pas **que**, même à l’oral : la chanson **que** j’aime, le film **que** tu regardes.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Nous avons trouvé un appartement ___ a deux chambres.', options: ['qui', 'que', 'où', 'qu’il'], point: b('Qui, the subject', 'Qui, le sujet'), why: b('L’appartement a deux chambres: subject, **qui**.', 'L’appartement a deux chambres : sujet, **qui**.') },
      { task: 'gap', level: 'A2', fr: 'Le restaurant ___ nous mangeons le dimanche ferme en août.', options: ['où', 'que', 'qui', 'quand'], point: b('Où, a place or a moment', 'Où, un lieu ou un moment'), why: b('Nous mangeons **dans** ce restaurant: **où**.', 'Nous mangeons **dans** ce restaurant : **où**.') },
      { task: 'gap', level: 'A2', fr: 'Comment s’appelle la chanteuse ___ tu écoutes ?', options: ['que', 'qui', 'où', 'quelle'], point: b('Que, the object', 'Que, le complément'), why: b('Tu écoutes **cette chanteuse**: object, **que**, even for a person.', 'Tu écoutes **cette chanteuse** : complément, **que**, même pour une personne.') },
      { task: 'same', level: 'A2', fr: '**J’ai un voisin. Il joue de l’accordéon.**', options: ['J’ai un voisin qui joue de l’accordéon.', 'J’ai un voisin que joue de l’accordéon.', 'J’ai un voisin qu’il joue de l’accordéon.', 'J’ai un voisin où joue de l’accordéon.'], point: b('Qui, the subject', 'Qui, le sujet'), why: b('Il is the subject of joue: **qui**, without il.', 'Il est le sujet de joue : **qui**, sans il.') },
      { task: 'error', level: 'A2', fr: '[[Les photos]] [[qui j’ai prises]] [[à la plage]] [[sont très belles]].', answer: 1, fix: 'que j’ai prises', point: b('Que, the object', 'Que, le complément'), why: b('J’ai pris **ces photos**: object. A subject follows, je: **que**.', 'J’ai pris **ces photos** : complément. Un sujet suit, je : **que**.') },
    ],
  },
};

export default drill;
