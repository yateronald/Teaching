// B1 grammar, a workshop: dont, ce qui, ce que, ce dont.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'ce-dont-j-ai-besoin',
  memo: {
    title: b('Find the hidden de', 'Trouvez le « de » caché'),
    body: b(
      '**Dont** replaces **de** + something. Je parle **de** ce livre: le livre **dont** je parle.\n\nYou find it with verbs (avoir besoin **de**, se souvenir **de**), with adjectives (être fier **de**), and with nouns, where it means whose: un ami **dont** le frère est pilote (le frère **de** cet ami).\n\nNo noun before the pronoun? Put **ce**: ce qui, ce que, ce dont mean the thing that. After **tout**, ce is compulsory: tout **ce que** je sais.\n\n**Que** becomes **qu’** before a vowel. **Qui** and **dont** never change.',
      '**Dont** remplace **de** + quelque chose. Je parle **de** ce livre : le livre **dont** je parle.\n\nOn le trouve avec des verbes (avoir besoin **de**, se souvenir **de**), avec des adjectifs (être fier **de**) et avec des noms : un ami **dont** le frère est pilote (le frère **de** cet ami).\n\nPas de nom devant le pronom ? Mettez **ce** : ce qui, ce que, ce dont veulent dire la chose qui, que ou dont. Après **tout**, ce est obligatoire : tout **ce que** je sais.\n\n**Que** devient **qu’** devant une voyelle. **Qui** et **dont** ne changent jamais.',
    ),
    table: {
      head: ['', b('After a noun', 'Après un nom'), b('Without a noun', 'Sans nom')],
      rows: [
        [b('Subject of the verb', 'Sujet du verbe'), 'le livre **qui** me plaît', '**ce qui** me plaît'],
        [b('Direct object', 'Complément direct'), 'le livre **que** je lis', '**ce que** je lis'],
        [b('Complement with de', 'Complément avec de'), 'le livre **dont** je parle', '**ce dont** je parle'],
      ],
    },
    examples: [
      { fr: 'C’est la clé **dont** j’ai besoin.', note: b('Avoir besoin **de** la clé.', 'Avoir besoin **de** la clé.') },
      { fr: '**Ce que** j’aime, c’est le silence.', note: b('Aimer quelque chose: no de, so ce que.', 'Aimer quelque chose : pas de « de », donc ce que.') },
      { fr: 'Dis-moi **ce qui** te fait rire.', note: b('Something makes you laugh: it is the subject.', 'Quelque chose te fait rire : c’est le sujet.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Before a noun, do these words need de? If they do, think of dont.', 'Devant un nom, ces mots demandent-ils « de » ? Si oui, pensez à dont.'),
      buckets: [b('With de: dont', 'Avec de : dont'), b('Without de: que', 'Sans de : que')],
      items: [
        { text: 'avoir besoin', bucket: 0 }, { text: 'chercher', bucket: 1 }, { text: 'se souvenir', bucket: 0 }, { text: 'attendre', bucket: 1 },
        { text: 'avoir envie', bucket: 0 }, { text: 'écouter', bucket: 1 }, { text: 'être fier', bucket: 0 }, { text: 'regarder', bucket: 1 },
        { text: 'avoir peur', bucket: 0 }, { text: 'acheter', bucket: 1 }, { text: 's’occuper', bucket: 0 }, { text: 'aimer', bucket: 1 },
      ],
      explain: b('J’ai besoin **de** calme: ce **dont** j’ai besoin. J’attends le bus: le bus **que** j’attends.', 'J’ai besoin **de** calme : ce **dont** j’ai besoin. J’attends le bus : le bus **que** j’attends.'),
      learn: b('Learn the little word with the verb: avoir besoin **de**, avoir envie **de**, se souvenir **de**. The de comes back in **dont**.', 'Apprenez le verbe avec son petit mot : avoir besoin **de**, avoir envie **de**, se souvenir **de**. Ce « de » se retrouve dans **dont**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Ce qui, ce que or ce dont?', 'Ce qui, ce que ou ce dont ?'), choices: ['ce qui', 'ce que', 'ce dont'],
      items: [
        { fr: 'Dis-moi ___ tu veux boire.', a: 1, why: b('Boire quelque chose: direct object, **ce que**.', 'Boire quelque chose : complément direct, **ce que**.') },
        { fr: 'Dis-moi ___ ne va pas.', a: 0, why: b('It is the subject of ne va pas: **ce qui**.', 'C’est le sujet de ne va pas : **ce qui**.') },
        { fr: 'C’est exactement ___ j’ai envie.', a: 2, why: b('Avoir envie **de** quelque chose: **ce dont**.', 'Avoir envie **de** quelque chose : **ce dont**.') },
        { fr: 'Je ne comprends pas ___ se passe.', a: 0, why: b('It is the subject of se passe: **ce qui**.', 'C’est le sujet de se passe : **ce qui**.') },
        { fr: 'Prends seulement ___ tu as besoin.', a: 2, why: b('Avoir besoin **de** quelque chose: **ce dont**.', 'Avoir besoin **de** quelque chose : **ce dont**.') },
        { fr: 'Montre-moi ___ tu as acheté.', a: 1, why: b('Acheter quelque chose: direct object, **ce que**.', 'Acheter quelque chose : complément direct, **ce que**.') },
        { fr: 'Voilà ___ je suis le plus fier.', a: 2, why: b('Être fier **de** quelque chose: **ce dont**.', 'Être fier **de** quelque chose : **ce dont**.') },
        { fr: 'Fais ___ te plaît.', a: 0, why: b('It is the subject of te plaît: **ce qui**.', 'C’est le sujet de te plaît : **ce qui**.') },
        { fr: 'Tu ne sais pas ___ tu perds !', a: 1, why: b('Perdre quelque chose: direct object, **ce que**.', 'Perdre quelque chose : complément direct, **ce que**.') },
        { fr: 'N’oublie pas ___ nous avons parlé hier.', a: 2, why: b('Parler **de** quelque chose: **ce dont**.', 'Parler **de** quelque chose : **ce dont**.') },
        { fr: 'Voilà ___ me surprend le plus.', a: 0, why: b('It is the subject of me surprend: **ce qui**.', 'C’est le sujet de me surprend : **ce qui**.') },
        { fr: 'Écoute bien ___ je vais te dire.', a: 1, why: b('Dire quelque chose: direct object, **ce que**.', 'Dire quelque chose : complément direct, **ce que**.') },
      ],
      learn: b('Is there already a subject (je, tu, nous…)? Then it is **ce que** or **ce dont**. No subject? **Ce qui** does the job.', 'Il y a déjà un sujet (je, tu, nous…) ? C’est **ce que** ou **ce dont**. Pas de sujet ? **Ce qui** prend sa place.'),
    },
    {
      kind: 'order', prompt: b('A hospital in Marseille. The team is preparing a farewell party: a cake, glasses, a microphone. Build Franck’s sentence. One word is not needed.', 'Un hôpital, à Marseille. L’équipe prépare une fête de départ : un gâteau, des verres, un micro. Construisez la phrase de Franck. Un mot est en trop.'),
      words: ['Voilà', 'tout', 'ce', 'dont', 'nous', 'avons', 'besoin'], extra: ['que'], tr: 'That is all we need.',
      explain: b('Avoir besoin **de**: dont. No noun before it, so **ce dont**.', 'Avoir besoin **de** : dont. Pas de nom devant, donc **ce dont**.'),
      learn: b('Never tout que or tout dont: **tout ce qui** brille, **tout ce que** je veux, **tout ce dont** j’ai besoin.', 'Jamais « tout que » ni « tout dont » : **tout ce qui** brille, **tout ce que** je veux, **tout ce dont** j’ai besoin.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Octavie, a nurse, is retiring. She writes her speech. Complete it.', 'Octavie, infirmière, prend sa retraite. Elle écrit son discours. Complétez-le.'),
      text: 'Chers collègues,\n\nVoilà, c’est mon dernier jour. Après trente ans dans cet hôpital, ___ va me manquer, c’est vous. Pas les réveils à cinq heures !\n\nVous êtes une équipe ___ toutes les infirmières rêvent. Merci à Franck, ___ les blagues sont mauvaises, mais très utiles à trois heures du matin. Merci à Estelle, ___ cache du chocolat dans l’armoire à pharmacie. Oui, Estelle, tout le monde le sait.\n\nJe n’oublierai jamais ___ vous avez fait pour moi l’hiver où j’étais malade.\n\nEt maintenant ? J’ouvre une petite maison d’hôtes à Grand-Bassam, près d’Abidjan. C’est le projet ___ je vous parle depuis dix ans.\n\n___ je suis vraiment fière, c’est de partir avec tous vos numéros de téléphone. Préparez vos valises !',
      gaps: [
        { a: 'ce qui', o: ['ce qui', 'ce que', 'ce dont'], why: b('It is the subject of va me manquer, and there is no noun before it: **ce qui**.', 'C’est le sujet de va me manquer, et il n’y a pas de nom devant : **ce qui**.') },
        { a: 'dont', o: ['dont', 'que', 'qui'], why: b('Rêver **d’**une équipe: une équipe **dont** elles rêvent.', 'Rêver **d’**une équipe : une équipe **dont** elles rêvent.') },
        { a: 'dont', o: ['dont', 'que', 'qui'], why: b('Les blagues **de** Franck: Franck, **dont** les blagues.', 'Les blagues **de** Franck : Franck, **dont** les blagues.') },
        { a: 'qui', o: ['qui', 'que', 'dont'], why: b('Estelle hides the chocolate, she is the subject of cache: **qui**.', 'C’est Estelle qui cache le chocolat, elle est le sujet du verbe : **qui**.') },
        { a: 'ce que', o: ['ce que', 'ce qui', 'ce dont'], why: b('Faire quelque chose: direct object, with no noun before it: **ce que**.', 'Faire quelque chose : complément direct, sans nom devant : **ce que**.') },
        { a: 'dont', o: ['dont', 'que', 'qui'], why: b('Parler **d’**un projet: le projet **dont** je parle.', 'Parler **d’**un projet : le projet **dont** je parle.') },
        { a: 'Ce dont', o: ['Ce dont', 'Ce que', 'Ce qui'], why: b('Être fière **de** quelque chose, with no noun before it: **ce dont**.', 'Être fière **de** quelque chose, sans nom devant : **ce dont**.') },
      ],
      learn: b('After **dont**, keep le, la, les: un ami **dont la** sœur vit à Dakar. Never « dont sa sœur »: dont already says whose.', 'Après **dont**, gardez le, la, les : un ami **dont la** sœur vit à Dakar. Jamais « dont sa sœur » : dont dit déjà de qui il s’agit.'),
    },
    {
      kind: 'odd', prompt: b('Three gaps need the same word. Which one needs another?', 'Trois trous demandent le même mot. Lequel en demande un autre ?'),
      rounds: [
        { words: ['le livre … j’ai acheté', 'le livre … j’ai besoin', 'le livre … je me souviens', 'le livre … tout le monde parle'], why: b('Acheter un livre: **que**. The other three have de: **dont**.', 'Acheter un livre : **que**. Les trois autres ont un « de » : **dont**.') },
        { words: ['ce … tu racontes', 'ce … me plaît', 'ce … est important', 'ce … se passe ici'], why: b('Tu is the subject: ce **que** tu racontes. The other three have no subject: ce **qui**.', 'Le sujet est tu : ce **que** tu racontes. Les trois autres n’ont pas de sujet : ce **qui**.') },
        { words: ['la photo … je suis fière', 'la photo … j’ai prise', 'la photo … tu regardes', 'la photo … nous cherchons'], why: b('Être fière **de** la photo: **dont**. The other three verbs have no de: **que**.', 'Être fière **de** la photo : **dont**. Les trois autres verbes n’ont pas de « de » : **que**.') },
        { words: ['une amie … la fille est pilote', 'une amie … habite à Genève', 'une amie … parle trois langues', 'une amie … m’aide beaucoup'], why: b('La fille **de** cette amie: **dont**. In the other three, the friend is the subject: **qui**.', 'La fille **de** cette amie : **dont**. Dans les trois autres, l’amie est le sujet : **qui**.') },
      ],
      learn: b('A classic trap: je **me souviens de** ce jour (le jour **dont** je me souviens), but je **me rappelle** ce jour (**que** je me rappelle).', 'Un piège classique : on se souvient **de** quelque chose (**dont**), mais on se rappelle quelque chose, sans de (**que**).'),
    },
    {
      kind: 'rewrite', prompt: b('Say it again, starting as shown. Use dont, ce qui, ce que or ce dont.', 'Dites-le autrement, avec le début proposé. Employez dont, ce qui, ce que ou ce dont.'),
      rounds: [
        { from: 'Je rêve **de ce voyage**.', start: 'C’est un voyage', answers: ['dont je rêve'], why: b('Rêver **de**: un voyage **dont** je rêve.', 'Rêver **de** : un voyage **dont** je rêve.') },
        { from: '**Le bruit** me gêne.', start: 'Le bruit, c’est', answers: ['ce qui me gêne'], why: b('Le bruit is the subject of gêne: **ce qui**.', 'Le bruit est le sujet de gêne : **ce qui**.') },
        { from: 'Je préfère **le calme**.', start: 'Le calme, c’est', answers: ['ce que je préfère'], why: b('Préférer quelque chose, no de: **ce que**.', 'Préférer quelque chose, sans de : **ce que**.') },
        { from: 'J’ai envie **de soleil**.', start: 'Le soleil, c’est', answers: ['ce dont j’ai envie'], why: b('Avoir envie **de**: **ce dont**.', 'Avoir envie **de** : **ce dont**.') },
        { from: 'Le mari **de cette femme** est célèbre.', start: 'C’est une femme', answers: ['dont le mari est célèbre'], why: b('Le mari **de** cette femme: **dont** le mari.', 'Le mari **de** cette femme : **dont** le mari.') },
      ],
      learn: b('To stress an idea, start with it: **Ce que j’aime, c’est** ton humour. **Ce qui compte, c’est** la santé.', 'Pour insister sur une idée, commencez ainsi : **Ce que j’aime, c’est** ton humour. **Ce qui compte, c’est** la santé.'),
    },
    {
      kind: 'talk', who: 'Franck', prompt: b('Five minutes before the party, Octavie looks in all her pockets. Answer for her.', 'Cinq minutes avant la fête, Octavie cherche dans toutes ses poches. Répondez à sa place.'),
      scene: b('Behind the door, forty people are waiting for the speech.', 'Derrière la porte, quarante personnes attendent le discours.'),
      turns: [
        { them: 'Octavie, tout le monde t’attend ! Qu’est-ce qui se passe ?' },
        { say: ['J’ai perdu le discours dont je t’ai parlé !', 'J’ai perdu le discours que je t’ai parlé !', 'J’ai perdu le discours de quoi je t’ai parlé !'], why: b('Parler **de**: le discours **dont** je t’ai parlé.', 'Parler **de** : le discours **dont** je t’ai parlé.') },
        { them: 'Oh non ! Tu te souviens du début, au moins ?' },
        { say: ['Non, c’est justement ce dont je ne me souviens pas !', 'Non, c’est justement ce que je ne me souviens pas !', 'Non, c’est justement ce qui je ne me souviens pas !'], why: b('Se souvenir **de**: **ce dont** je ne me souviens pas.', 'Se souvenir **de** : **ce dont** je ne me souviens pas.') },
        { them: 'Bon, respire. Qu’est-ce que tu veux leur dire, au fond ?' },
        { say: ['Ce que je veux leur dire, c’est merci.', 'Ce qui je veux leur dire, c’est merci.', 'Ce dont je veux leur dire, c’est merci.'], why: b('Dire quelque chose: direct object, **ce que**.', 'Dire quelque chose : complément direct, **ce que**.') },
        { them: 'Alors, dis-leur merci, et ce sera parfait. Tu as besoin de quelque chose ?' },
        { say: ['Tout ce dont j’ai besoin, c’est d’un verre d’eau.', 'Tout ce que j’ai besoin, c’est d’un verre d’eau.', 'Tout dont j’ai besoin, c’est d’un verre d’eau.'], why: b('Avoir besoin **de**, and ce after tout: tout **ce dont**.', 'Avoir besoin **de**, et ce après tout : tout **ce dont**.') },
        { them: 'Tiens. Et surtout, ne regarde pas Estelle : elle pleure déjà.' },
        { say: ['C’est exactement ce qui me fait peur !', 'C’est exactement ce que me fait peur !', 'C’est exactement ce dont me fait peur !'], why: b('It is the subject of me fait peur: **ce qui**.', 'C’est le sujet de me fait peur : **ce qui**.') },
      ],
      learn: b('« Ce que j’ai besoin » is often heard, even from French people. In writing, and to be safe, say **ce dont j’ai besoin**.', '« Ce que j’ai besoin » s’entend souvent, même en France. À l’écrit, et pour parler avec soin, dites **ce dont j’ai besoin**.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Three weeks later, Octavie writes from Grand-Bassam, too fast. Find and correct her six mistakes.', 'Trois semaines plus tard, Octavie écrit de Grand-Bassam, un peu trop vite. Trouvez et corrigez ses six erreurs.'),
      text: 'Objet : merci !\n\nMes chers amis,\n\nMerci pour cette soirée [[que]] je me souviendrai toute ma vie. Le hamac [[dont]] vous m’avez offert est déjà sur la terrasse : c’est exactement [[ce que]] j’avais besoin après trente ans debout.\n\n[[Ce que]] m’a le plus touchée, c’est votre chanson. Je n’ai pas compris tout [[ce qui]] vous chantiez, parce que Franck chantait plus fort que les autres.\n\nLa maison est presque prête. La chambre [[qui]] je vous garde donne sur l’océan.\n\nVenez vite !\n\nOctavie',
      errors: [
        { o: ['dont', 'qui', 'ce que'], why: b('Se souvenir **de** cette soirée: **dont** je me souviendrai.', 'Se souvenir **de** cette soirée : **dont** je me souviendrai.') },
        { o: ['que', 'qui', 'ce que'], why: b('Offrir un hamac, no de: le hamac **que** vous m’avez offert.', 'Offrir un hamac, sans de : le hamac **que** vous m’avez offert.') },
        { o: ['ce dont', 'ce qui', 'dont'], why: b('Avoir besoin **de**, with no noun before it: **ce dont** j’avais besoin.', 'Avoir besoin **de**, sans nom devant : **ce dont** j’avais besoin.') },
        { o: ['Ce qui', 'Ce dont', 'Qui'], why: b('It is the subject of m’a touchée: **ce qui**.', 'C’est le sujet de m’a touchée : **ce qui**.') },
        { o: ['ce que', 'ce dont', 'que'], why: b('Chanter quelque chose: direct object, and ce after tout: tout **ce que**.', 'Chanter quelque chose : complément direct, et ce après tout : tout **ce que**.') },
        { o: ['que', 'dont', 'laquelle'], why: b('Je is the subject, and garder une chambre has no de: la chambre **que** je vous garde.', 'Le sujet est je, et garder une chambre n’a pas de « de » : la chambre **que** je vous garde.') },
      ],
      learn: b('To reread your own text, stop at each **que** and ask: does the verb after it need **de**? If it does, write **dont**.', 'Pour vous relire, arrêtez-vous à chaque **que** : le verbe qui suit demande-t-il **de** ? Si oui, écrivez **dont**.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Le film ___ tu m’as parlé passe ce soir à la télévision.', options: ['dont', 'que', 'qui', 'lequel'], point: b('Dont', 'Dont'), why: b('Parler **d’**un film: le film **dont** tu m’as parlé.', 'Parler **d’**un film : le film **dont** tu m’as parlé.') },
      { task: 'gap', level: 'B1', fr: 'À la cantine, chacun choisit ___ lui plaît.', options: ['ce qui', 'ce que', 'ce dont', 'dont'], point: b('Ce qui, ce que, ce dont', 'Ce qui, ce que, ce dont'), why: b('It is the subject of lui plaît: **ce qui**.', 'C’est le sujet de lui plaît : **ce qui**.') },
      { task: 'gap', level: 'B1', fr: 'J’ai une voisine ___ le fils joue de la trompette la nuit.', options: ['dont', 'que', 'qui', 'laquelle'], point: b('Dont', 'Dont'), why: b('Le fils **de** ma voisine: une voisine **dont** le fils joue.', 'Le fils **de** ma voisine : une voisine **dont** le fils joue.') },
      { task: 'same', level: 'B1', fr: 'Prends **ce qu’il te faut** dans le placard.', options: ['ce dont tu as besoin', 'ce que tu as besoin', 'ce qui tu as besoin', 'tout dont tu as besoin'], point: b('Ce qui, ce que, ce dont', 'Ce qui, ce que, ce dont'), why: b('Il te faut quelque chose = tu as besoin **de** quelque chose: **ce dont** tu as besoin.', 'Il te faut quelque chose = tu as besoin **de** quelque chose : **ce dont** tu as besoin.') },
      { task: 'error', level: 'B1', fr: '[[Ce que m’inquiète,]] [[c’est le prix]] [[des billets d’avion]] [[pour Abidjan]].', answer: 0, fix: 'Ce qui m’inquiète,', point: b('Ce qui, ce que, ce dont', 'Ce qui, ce que, ce dont'), why: b('It is the subject of inquiète: **ce qui** m’inquiète.', 'C’est le sujet du verbe inquiéter : **ce qui** m’inquiète.') },
    ],
  },
};

export default drill;
