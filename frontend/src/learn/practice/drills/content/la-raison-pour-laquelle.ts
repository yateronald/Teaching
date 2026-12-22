// B2 grammar, a workshop: lequel, auquel, duquel after a preposition, dont or duquel.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'la-raison-pour-laquelle',
  memo: {
    title: b('After a preposition: lequel', 'Après une préposition : lequel'),
    body: b(
      'After **avec, sans, pour, dans, sur, grâce à, près de**…, a thing becomes **lequel**, which agrees with it: la clé avec **laquelle** j’ouvre.\n\nThe preposition comes **before** the pronoun, never at the end of the sentence.\n\n**À** and **de** merge with it, as in the table.\n\nFor a person, **qui** is more common: l’ami **avec qui** je voyage.\n\n**Dont** replaces de + noun when de stands alone: parler **de**. After a group that ends in de (près de, au milieu de, à cause de), use **duquel**.',
      'Après **avec, sans, pour, dans, sur, grâce à, près de**…, une chose est reprise par **lequel**, qui s’accorde avec elle : la clé avec **laquelle** j’ouvre.\n\nLa préposition se place **devant** le pronom, jamais à la fin de la phrase.\n\n**À** et **de** se soudent à lui, comme dans le tableau.\n\nPour une personne, **qui** est plus courant : l’ami **avec qui** je voyage.\n\n**Dont** remplace de + nom quand de est seul : parler **de**. Après un groupe qui finit par de (près de, au milieu de, à cause de), on emploie **duquel**.',
    ),
    table: {
      head: ['', b('masc.', 'masc.'), b('fem.', 'fém.'), b('masc. plural', 'masc. pluriel'), b('fem. plural', 'fém. pluriel')],
      rows: [
        ['avec', 'avec lequel', 'avec laquelle', 'avec lesquels', 'avec lesquelles'],
        ['à', '**auquel**', 'à laquelle', '**auxquels**', '**auxquelles**'],
        ['de', '**duquel**', 'de laquelle', '**desquels**', '**desquelles**'],
      ],
    },
    examples: [
      { fr: 'Un détail **auquel** je n’avais pas pensé.', note: b('Penser **à** un détail: à + lequel = auquel.', 'Penser **à** un détail : à + lequel = auquel.') },
      { fr: 'La gare **près de laquelle** j’habite.', note: b('Près de + a feminine noun. Dont is impossible here.', 'Près de + un nom féminin. Dont est ici impossible.') },
      { fr: 'Le livre **dont** tout le monde parle.', note: b('Parler **de**: de stands alone, so dont.', 'Parler **de** : de est seul, donc dont.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Ismaël has bought an old desk at the Lille flea market. Match each beginning with its end.', 'Ismaël a acheté un vieux bureau à la braderie de Lille. Associez chaque début à sa fin.'),
      pairs: [
        ['le tiroir', 'dans lequel dormait une lettre'],
        ['la clé', 'avec laquelle je l’ai ouvert'],
        ['les photos', 'sur lesquelles elle sourit'],
        ['les papiers', 'parmi lesquels il y avait une enveloppe'],
        ['l’homme', 'à qui j’ai acheté le bureau'],
        ['ce n’est pas ce', 'à quoi je m’attendais'],
      ],
      learn: b('After **ce, rien, quelque chose**, the pronoun is **quoi**, not lequel: **ce à quoi** je pense, **rien sur quoi** compter.', 'Après **ce, rien, quelque chose**, le pronom est **quoi**, et non lequel : **ce à quoi** je pense, **rien sur quoi** compter.'),
    },
    {
      kind: 'table', prompt: b('Write the preposition and the pronoun that join the two parts.', 'Écrivez la préposition et le pronom qui relient les deux parties.'),
      cols: [b('Verb', 'Verbe'), b('Phrase', 'Groupe de mots'), b('To write', 'À écrire')],
      rows: [
        ['tenir à', 'un meuble … je tiens', { a: ['auquel'] }],
        ['participer à', 'la fête … j’ai participé', { a: ['à laquelle'] }],
        ['obéir à', 'des règles … il faut obéir', { a: ['auxquelles'] }],
        ['compter sur', 'une aide … je compte', { a: ['sur laquelle'] }],
        ['travailler sans', 'des outils … je ne peux pas travailler', { a: ['sans lesquels'] }],
        ['habiter près de', 'le canal … j’habite', { a: ['près duquel'] }],
        ['passer à côté de', 'la tour … je passe', { a: ['à côté de laquelle'] }],
      ],
      why: b('Keep the preposition of the verb, then make **lequel** agree with the noun. À + lequel = auquel, de + lequel = duquel.', 'Gardez la préposition du verbe, puis accordez **lequel** avec le nom. À + lequel = auquel, de + lequel = duquel.'),
      learn: b('Only **le** and **les** merge with à and de, as in au and des. The feminine singular stays in two words: **à laquelle**, **de laquelle**.', 'À et de se soudent seulement à **le** et à **les**, comme dans au et des. Le féminin singulier reste en deux mots : **à laquelle**, **de laquelle**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Dont, or duquel? Choose the usual form today.', 'Dont ou duquel ? Choisissez la forme courante aujourd’hui.'), choices: ['dont', 'duquel, de laquelle'],
      items: [
        { fr: 'Le film ___ tout le monde parle.', a: 0, why: b('Parler **de**: de stands alone, so **dont**. Le film duquel on parle exists, but only in very formal writing.', 'Parler **de** : de est seul, donc **dont**. Le film duquel on parle ne se lit que dans une langue très soutenue.') },
        { fr: 'Le parc au milieu ___ il y a un kiosque.', a: 1, why: b('**Au milieu de**: au milieu **duquel**.', '**Au milieu de** : au milieu **duquel**.') },
        { fr: 'Le lac au bord ___ nous campons.', a: 1, why: b('**Au bord de**: au bord **duquel**.', '**Au bord de** : au bord **duquel**.') },
        { fr: 'Les outils ___ j’ai besoin.', a: 0, why: b('Avoir besoin **de**: **dont**.', 'Avoir besoin **de** : **dont**.') },
        { fr: 'Une ville ___ je connais chaque rue.', a: 0, why: b('Chaque rue **de** cette ville: **dont**.', 'Chaque rue **de** cette ville : **dont**.') },
        { fr: 'La table autour ___ nous dînons.', a: 1, why: b('**Autour de** + la table: autour **de laquelle**.', '**Autour de** + la table : autour **de laquelle**.') },
        { fr: 'Le bruit à cause ___ il dort mal.', a: 1, why: b('**À cause de**: à cause **duquel**.', '**À cause de** : à cause **duquel**.') },
        { fr: 'La photo ___ elle est si fière.', a: 0, why: b('Être fier **de**: **dont**.', 'Être fier **de** : **dont**.') },
        { fr: 'Le pont près ___ ils se sont connus.', a: 1, why: b('**Près de**: près **duquel**.', '**Près de** : près **duquel**.') },
        { fr: 'Un voisin ___ le chien aboie la nuit.', a: 0, why: b('Le chien **de** ce voisin: **dont** le chien.', 'Le chien **de** ce voisin : **dont** le chien.') },
      ],
      learn: b('Look at what stands just before the pronoun. A noun: le film **dont** on parle. A group such as au bord, à côté: le lac au bord **duquel** on marche.', 'Regardez ce qui précède le pronom. Un nom : le film **dont** on parle. Un groupe comme au bord, à côté : le lac au bord **duquel** on marche.'),
    },
    {
      kind: 'cloze', look: 'ad', prompt: b('Ismaël has found something in the desk. Complete his notice.', 'Ismaël a trouvé quelque chose dans le bureau. Complétez son annonce.'),
      text: 'Avis de recherche\n\nÀ la braderie de Lille, j’ai acheté un vieux bureau ___ il manquait un pied. En le réparant, j’ai découvert un tiroir secret ___ se trouvaient une photo et une lettre.\n\nLa photo date de 1962. On y voit une jeune femme à côté ___ se tient un grand chien noir. Au dos, ces mots : « Voici Victoire, sans ___ je ne serais rien. »\n\nLa lettre évoque un voyage ___ les deux amoureux parlaient sans cesse. Sont-ils partis ? J’aimerais tant le savoir : voilà la raison ___ je publie cette annonce.\n\nIsmaël, Lille',
      gaps: [
        { a: 'auquel', o: ['auquel', 'lequel', 'à laquelle'], why: b('Il manque un pied **au** bureau: à + lequel = **auquel**.', 'Il manque un pied **au** bureau : à + lequel = **auquel**.') },
        { a: 'dans lequel', o: ['dans lequel', 'dans laquelle', 'lequel'], why: b('The photo was **in** the drawer. Un tiroir is masculine: **dans lequel**.', 'La photo se trouvait **dans** le tiroir. Un tiroir est masculin : **dans lequel**.') },
        { a: 'de laquelle', o: ['de laquelle', 'duquel', 'dont'], why: b('**À côté de** + une jeune femme: à côté **de laquelle**. Dont cannot follow à côté.', '**À côté de** + une jeune femme : à côté **de laquelle**. Dont ne peut pas suivre à côté.') },
        { a: 'qui', o: ['qui', 'que', 'dont'], why: b('After a preposition, for a person: sans **qui**.', 'Après une préposition, pour une personne : sans **qui**.') },
        { a: 'dont', o: ['dont', 'que', 'auquel'], why: b('Parler **de** ce voyage: **dont**.', 'Parler **de** ce voyage : **dont**.') },
        { a: 'pour laquelle', o: ['pour laquelle', 'pour lequel', 'de laquelle'], why: b('He publishes it **pour** cette raison, and raison is feminine: **pour laquelle**.', 'Il la publie **pour** cette raison, et raison est féminin : **pour laquelle**.') },
      ],
      learn: b('The reason why: **la raison pour laquelle**. In speech, **voilà pourquoi** says the same thing in two words.', 'La formule à retenir : **la raison pour laquelle**. À l’oral, **voilà pourquoi** dit la même chose en deux mots.'),
    },
    {
      kind: 'order', prompt: b('A reader of the notice knew Victoire’s family. Build the sentence. One word is not needed.', 'Une lectrice de l’annonce a connu la famille de Victoire. Construisez la phrase. Un mot est en trop.'),
      words: ['Les gens', 'parmi', 'lesquels', 'elle', 'a grandi', 'parlaient', 'picard'], extra: ['dont'], tr: 'The people she grew up among spoke Picard.',
      explain: b('Grandir **parmi** des gens: les gens **parmi lesquels** elle a grandi.', 'Grandir **parmi** des gens : les gens **parmi lesquels** elle a grandi.'),
      learn: b('After **parmi** and **entre**, choose **lesquels, lesquelles** even for people: les deux amis **entre lesquels** j’étais assis.', 'Après **parmi** et **entre**, on choisit **lesquels, lesquelles**, même pour des personnes : les deux amis **entre lesquels** j’étais assis.'),
    },
    {
      kind: 'rewrite', prompt: b('Join the two sentences: a relative pronoun replaces the words in bold.', 'Réunissez les deux phrases : un pronom relatif remplace les mots en gras.'),
      rounds: [
        { from: 'Voici la loupe. J’ai lu la lettre **avec cette loupe**.', start: 'Voici la loupe', answers: ['avec laquelle j’ai lu la lettre'], why: b('**Avec** + la loupe: avec **laquelle**.', '**Avec** + la loupe : avec **laquelle**.') },
        { from: 'C’est un projet. Elle n’a pas renoncé **à ce projet**.', start: 'C’est un projet', answers: ['auquel elle n’a pas renoncé'], why: b('Renoncer **à** + un projet: **auquel**.', 'Renoncer **à** + un projet : **auquel**.') },
        { from: 'Je cherche le café. Ils dansaient **en face de ce café**.', start: 'Je cherche le café', answers: ['en face duquel ils dansaient'], why: b('**En face de** + le café: en face **duquel**.', '**En face de** + le café : en face **duquel**.') },
        { from: 'Ce sont des souvenirs. Elle n’a jamais parlé **de ces souvenirs**.', start: 'Ce sont des souvenirs', answers: ['dont elle n’a jamais parlé', 'desquels elle n’a jamais parlé'], why: b('Parler **de**, and de stands alone: **dont**.', 'Parler **de**, et de est seul : **dont**.') },
      ],
      learn: b('Start from the verb: renoncer **à**, compter **sur**, jouer **avec**. Its preposition moves in front of the pronoun: le projet **sur lequel** je compte.', 'Partez du verbe : renoncer **à**, compter **sur**, jouer **avec**. Sa préposition passe devant le pronom : le projet **sur lequel** je compte.'),
    },
    {
      kind: 'talk', who: 'Victoire', prompt: b('Someone calls from Sherbrooke, in Québec. Answer for Ismaël.', 'On vous appelle de Sherbrooke, au Québec. Répondez à la place d’Ismaël.'),
      scene: b('Victoire is 84. Her grandson has shown her the notice.', 'Victoire a 84 ans. Son petit-fils lui a montré l’annonce.'),
      turns: [
        { them: 'Bonjour, je suis Victoire. Vous avez une photo de moi ?' },
        { say: ['Oui, une photo sur laquelle vous posez avec un chien.', 'Oui, une photo sur lequel vous posez avec un chien.', 'Oui, une photo que vous posez dessus avec un chien.'], why: b('**Sur** + une photo (feminine): **sur laquelle**.', '**Sur** + une photo (féminin) : **sur laquelle**.') },
        { them: 'C’était Vagabond ! Et où l’avez-vous trouvée ?' },
        { say: ['Dans un bureau au fond duquel il y avait un tiroir secret.', 'Dans un bureau au fond dont il y avait un tiroir secret.', 'Dans un bureau au fond de laquelle il y avait un tiroir secret.'], why: b('**Au fond de** + un bureau: au fond **duquel**.', '**Au fond de** + un bureau : au fond **duquel**.') },
        { them: 'Le bureau de Jean, mon fiancé… Vous avez lu sa lettre ?' },
        { say: ['Un peu. Elle parle d’un voyage auquel il tenait beaucoup.', 'Un peu. Elle parle d’un voyage dont il tenait beaucoup.', 'Un peu. Elle parle d’un voyage qu’il tenait beaucoup.'], why: b('Tenir **à** quelque chose, to care about it: **auquel**.', 'Tenir **à** quelque chose, y être attaché : **auquel**.') },
        { them: 'Le Québec ! Il est tombé malade, alors je suis partie sans lui. Et le bureau, vous le gardez ?' },
        { say: ['Bien sûr : c’est le bureau grâce auquel je vous ai trouvée.', 'Bien sûr : c’est le bureau grâce à lequel je vous ai trouvée.', 'Bien sûr : c’est le bureau grâce duquel je vous ai trouvée.'], why: b('**Grâce à** + le bureau: grâce **auquel**.', '**Grâce à** + le bureau : grâce **auquel**.') },
      ],
      learn: b('**Tenir à** quelque chose: to be attached to it. **Un objet auquel je tiens** is the usual way to speak of a thing you would hate to lose.', '**Tenir à** une chose, c’est y être attaché. **Un objet auquel je tiens** : c’est ainsi qu’on parle de ce qu’on ne veut pas perdre.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('A month later, Victoire writes to Ismaël. Two words are not needed.', 'Un mois plus tard, Victoire écrit à Ismaël. Deux mots sont en trop.'),
      text: 'Sherbrooke, le 3 novembre\n\nCher Ismaël,\n\nLa photo est arrivée. Le chien à côté ___ je pose avait mangé mon chapeau ce matin-là : je souris, mais je suis furieuse !\n\nJean, avec ___ j’étais fiancée, ne m’avait jamais montré ce tiroir. La lettre ___ vous m’avez envoyé une copie, je la relis chaque soir. L’usine dans ___ il travaillait est aujourd’hui un musée, me dites-vous. J’ai aussi reçu vos photos de Lille, au bas ___ vous avez noté le nom des rues. J’ai reconnu la nôtre.\n\nC’est un cadeau ___ je ne m’attendais plus. Venez au Québec : je vous présenterai Vagabond, sixième du nom.\n\nVictoire',
      bank: ['que', 'auxquels'],
      gaps: [
        { a: 'duquel', why: b('**À côté de** + le chien: à côté **duquel**.', '**À côté de** + le chien : à côté **duquel**.') },
        { a: 'qui', why: b('For a person, after a preposition: avec **qui**.', 'Pour une personne, après une préposition : avec **qui**.') },
        { a: 'dont', why: b('Une copie **de** la lettre: **dont**.', 'Une copie **de** la lettre : **dont**.') },
        { a: 'laquelle', why: b('**Dans** + une usine: dans **laquelle**.', '**Dans** + une usine : dans **laquelle**.') },
        { a: 'desquelles', why: b('**Au bas de** + vos photos: au bas **desquelles**.', '**Au bas de** + vos photos : au bas **desquelles**.') },
        { a: 'auquel', why: b('S’attendre **à** un cadeau: **auquel**.', 'S’attendre **à** un cadeau : **auquel**.') },
      ],
      learn: b('For a person, both are right: l’amie **avec qui** or **avec laquelle** je voyage. For a thing, use **lequel, laquelle**.', 'Pour une personne, les deux sont justes : l’amie **avec qui** ou **avec laquelle** je voyage. Pour une chose, on emploie **lequel, laquelle**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Le logiciel ___ nous travaillons est en panne depuis ce matin.', options: ['avec lequel', 'avec qui', 'avec laquelle', 'lequel'], point: b('Preposition + lequel', 'Préposition + lequel'), why: b('Travailler **avec** un logiciel, a masculine thing: **avec lequel**.', 'Travailler **avec** un logiciel, une chose au masculin : **avec lequel**.') },
      { task: 'gap', level: 'B2', fr: 'C’est une proposition ___ vous devriez réfléchir avant vendredi.', options: ['à laquelle', 'auquel', 'dont', 'sur lequel'], point: b('Auquel, à laquelle', 'Auquel, à laquelle'), why: b('Réfléchir **à** une proposition, feminine: **à laquelle**.', 'Réfléchir **à** une proposition, au féminin : **à laquelle**.') },
      { task: 'same', level: 'B2', fr: 'Le village **où** il a passé son enfance compte trois cents habitants.', options: ['dans lequel', 'duquel', 'auquel', 'par lequel'], point: b('Preposition + lequel', 'Préposition + lequel'), why: b('Passer son enfance **dans** un village: où = **dans lequel**.', 'Passer son enfance **dans** un village : où = **dans lequel**.') },
      { task: 'error', level: 'B2', fr: '[[La place]] au centre [[dont]] [[se dresse]] une statue [[est fermée aux voitures]].', answer: 1, fix: 'de laquelle', point: b('Dont or duquel', 'Dont ou duquel'), why: b('**Au centre de** + la place: au centre **de laquelle**. Dont cannot follow au centre.', '**Au centre de** + la place : au centre **de laquelle**. Dont ne peut pas suivre au centre.') },
      { task: 'situation', level: 'B2', fr: 'Dans un mail professionnel, vous annoncez le motif de votre message. Vous écrivez :', options: ['Voici la raison pour laquelle je vous contacte.', 'Voici la raison que je vous contacte.', 'Voici la raison dont je vous contacte.', 'Voici la raison à laquelle je vous contacte.'], point: b('La raison pour laquelle', 'La raison pour laquelle'), why: b('You write **pour** cette raison: la raison **pour laquelle**. In French, the preposition cannot be left out.', 'On contacte quelqu’un **pour** une raison : la raison **pour laquelle**. La préposition est obligatoire.') },
    ],
  },
};

export default drill;
