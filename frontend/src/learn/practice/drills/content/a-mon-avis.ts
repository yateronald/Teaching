// B1 vocabulary, a workshop: give an opinion, agree, disagree, find a compromise.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'a-mon-avis',
  memo: {
    title: b('Say what you think, and keep your friends', 'Dire ce qu’on pense sans se fâcher'),
    body: b(
      '**Two ways to begin.** With a verb, you need **que**: je trouve **que**, je pense **que**, il me semble **que**. With à mon avis, selon moi, d’après moi, pour moi, there is no que: **À mon avis**, c’est trop cher.\n\n**Avoir, not être**: j’**ai raison**, tu **as tort**. But: je **suis d’accord avec** toi.\n\n**To answer politely**, accept one point first, then give yours: C’est vrai, **mais**… Vous avez raison sur ce point. **En revanche**…',
      '**Deux façons de commencer.** Avec un verbe, il faut **que** : je trouve **que**, je pense **que**, il me semble **que**. Avec à mon avis, selon moi, d’après moi, pour moi, il n’y a pas de que : **À mon avis**, c’est trop cher.\n\n**Avoir, et non être** : j’**ai raison**, tu **as tort**. Mais : je **suis d’accord avec** toi.\n\n**Pour répondre poliment**, acceptez d’abord un point, puis donnez le vôtre : C’est vrai, **mais**… Vous avez raison sur ce point. **En revanche**…',
    ),
    table: {
      head: [b('You want to', 'Vous voulez'), b('You say', 'Vous dites')],
      rows: [
        [b('agree', 'être d’accord'), 'Tout à fait. Vous avez raison. Je partage votre avis.'],
        [b('disagree', 'ne pas être d’accord'), 'Je ne suis pas de votre avis. Vous avez tort. Au contraire !'],
        [b('show a doubt', 'montrer un doute'), 'Ça dépend. Je suis partagé. Je n’en suis pas sûr.'],
        [b('compare two sides', 'comparer deux côtés'), 'D’un côté…, de l’autre… Certes…, mais…'],
        [b('change your mind', 'penser autrement'), 'J’ai changé d’avis. Vous m’avez convaincu.'],
      ],
    },
    examples: [
      { fr: '**Selon moi**, il faut attendre.', note: b('No que after selon moi.', 'Pas de que après selon moi.') },
      { fr: '**Je trouve que** c’est une bonne idée.', note: b('Trouver que: to think, to give your opinion.', 'Trouver que : donner son opinion.') },
      { fr: 'La salle est petite. **En revanche**, elle est lumineuse.', note: b('En revanche, or par contre: a point on the other side.', 'En revanche, ou par contre : un point qui va dans l’autre sens.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'page', title: b('Trois-Rivières: have your say', 'Trois-Rivières : donnez votre avis'),
      prompt: b('Should the library keep its piano, open to everybody? Complete the comments.', 'Faut-il garder le piano de la bibliothèque, ouvert à tous ? Complétez les commentaires.'),
      text: 'Élise : ___ mon avis, c’est une idée magnifique. Un lieu sans musique est un lieu triste.\n\nRégis : Je ne suis pas du tout ___ avec Élise. Une bibliothèque, c’est fait pour lire !\n\nGhislaine : Régis a ___ sur un point : le matin, on a besoin de calme. ___, l’après-midi, la musique ne me dérange pas.\n\nRobert : Moi, je n’ai pas d’___. Je n’y vais jamais.\n\nRose : Je suis ___ le piano, j’adore la musique ! Mais pas à huit heures du matin, s’il vous plaît.',
      gaps: [
        { a: 'À', o: ['À', 'Dans', 'En'], why: b('**À mon avis**: always à. In English: in my opinion.', 'On dit toujours **à mon avis**.') },
        { a: 'd’accord', o: ['d’accord', 'accord', 'accordé'], why: b('**Être d’accord avec** quelqu’un: to agree with someone.', '**Être d’accord avec** quelqu’un : penser comme lui.') },
        { a: 'raison', o: ['raison', 'vrai', 'droit'], why: b('A person **a raison**, with avoir. A thing est vraie.', 'Une personne **a raison**, avec avoir. Une chose est vraie.') },
        { a: 'En revanche', o: ['En revanche', 'En effet', 'Par conséquent'], why: b('The second idea goes the other way: **en revanche**. En effet confirms, par conséquent gives a result.', 'La deuxième idée va dans l’autre sens : **en revanche**. En effet confirme, par conséquent donne un résultat.') },
        { a: 'avis', o: ['avis', 'accord', 'avenir'], why: b('Robert never goes there, so he has no opinion: **pas d’avis**.', 'Robert n’y va jamais : il n’a **pas d’avis**, pas d’opinion.') },
        { a: 'pour', o: ['pour', 'contre', 'avec'], why: b('She loves music, so she wants to keep the piano: **être pour**. The opposite is **être contre**.', 'Elle adore la musique, elle veut donc garder le piano : **être pour**. Le contraire : **être contre**.') },
      ],
      learn: b('A person **a raison** or **a tort**. A sentence is **vraie** or **fausse**, a calculation is **juste**. Never « je suis raison ».', 'Une personne **a raison** ou **a tort**. Une phrase est **vraie** ou **fausse**, un calcul est **juste**. Jamais « je suis raison ».'),
    },
    {
      kind: 'categorize', prompt: b('The neighbours answer. Who agrees, who does not, who cannot decide?', 'Les voisins répondent. Qui est d’accord, qui ne l’est pas, qui hésite ?'),
      buckets: [b('agrees', 'd’accord'), b('disagrees', 'pas d’accord'), b('hesitates', 'hésite')],
      items: [
        { text: 'Tout à fait !', bucket: 0 }, { text: 'Je partage votre avis.', bucket: 0 }, { text: 'Vous avez raison.', bucket: 0 }, { text: 'Je pense comme vous.', bucket: 0 },
        { text: 'Vous avez tort.', bucket: 1 }, { text: 'Je ne suis pas de votre avis.', bucket: 1 }, { text: 'Absolument pas !', bucket: 1 },
        { text: 'Je suis partagé.', bucket: 2 }, { text: 'Ça dépend.', bucket: 2 }, { text: 'Je ne sais pas quoi en penser.', bucket: 2 },
      ],
      explain: b('**Absolument** on its own means yes. **Absolument pas** means no, not at all.', '**Absolument**, tout seul, veut dire oui. **Absolument pas** veut dire non, pas du tout.'),
      learn: b('Same verb, two situations: **je partage** votre avis (I think like you), **je suis partagé** (I cannot decide).', 'Un verbe, deux situations : **je partage** votre avis (je pense comme vous), **je suis partagé** (je n’arrive pas à choisir).'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('With « que », or with nothing?', 'Avec « que », ou sans rien ?'), choices: ['que', b('nothing', 'rien')],
      items: [
        { fr: 'Je trouve ___ ce piano sonne très bien.', a: 0 },
        { fr: 'À mon avis ___ le problème est simple.', a: 1, why: b('**À mon avis** is followed by the sentence itself.', 'Après **à mon avis**, la phrase commence tout de suite.') },
        { fr: 'Il me semble ___ tu exagères un peu.', a: 0, why: b('**Il me semble que**: a verb, so que.', '**Il me semble que** : il y a un verbe, donc que.') },
        { fr: 'Pour moi ___ c’est une question de respect.', a: 1 },
        { fr: 'Selon Régis ___ les gens parlent trop fort.', a: 1, why: b('**Selon** + a person: no que.', '**Selon** + une personne : pas de que.') },
        { fr: 'J’ai l’impression ___ personne ne m’écoute.', a: 0, why: b('**Avoir l’impression que**: it feels as if.', '**Avoir l’impression que** : penser, sans être sûr.') },
        { fr: 'Je suis sûre ___ les enfants vont adorer.', a: 0 },
        { fr: 'D’après le gardien ___ quelqu’un joue la nuit.', a: 1, why: b('**D’après** works like selon: no que.', '**D’après** fonctionne comme selon : pas de que.') },
        { fr: 'Elle est convaincue ___ vous avez tort.', a: 0 },
        { fr: 'En ce qui me concerne ___ je préfère le silence.', a: 1, why: b('**En ce qui me concerne**: as for me. Then the sentence starts.', '**En ce qui me concerne** : pour moi. Ensuite, la phrase commence.') },
        { fr: 'Je crois ___ nous sommes d’accord.', a: 0 },
      ],
      learn: b('Once is enough: **à mon avis**, c’est trop cher, or **je pense que** c’est trop cher. « À mon avis, je pense que » says it twice.', 'Une fois suffit : **à mon avis**, c’est trop cher, ou **je pense que** c’est trop cher. « À mon avis, je pense que » dit deux fois la même chose.'),
    },
    {
      kind: 'rank', prompt: b('Five neighbours, five answers. Put them in order.', 'Cinq voisins, cinq réponses. Mettez-les dans l’ordre.'),
      ends: [b('Against', 'Contre'), b('For', 'Pour')],
      items: [
        { fr: 'Je suis totalement contre.', tr: 'I am totally against it.' },
        { fr: 'Je ne suis pas très favorable à ce projet.', tr: 'I am not very much in favour of this project.' },
        { fr: 'Je n’ai pas d’opinion.', tr: 'I have no opinion.' },
        { fr: 'Je suis plutôt pour.', tr: 'I am rather in favour.' },
        { fr: 'Je suis entièrement d’accord.', tr: 'I agree completely.' },
      ],
      why: b('**Plutôt** and **pas très** soften, **totalement** and **entièrement** strengthen. **Être favorable à**: to be in favour of.', '**Plutôt** et **pas très** adoucissent, **totalement** et **entièrement** renforcent. **Être favorable à** un projet : être pour.'),
      learn: b('Do not mix them up: je ne suis **pas tout à fait** d’accord (nearly), je ne suis **pas du tout** d’accord (really not).', 'Ne confondez pas : je ne suis **pas tout à fait** d’accord (presque), je ne suis **pas du tout** d’accord (non, vraiment non).'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Erin moved to Trois-Rivières last year. She writes to the library, but English shows through. Find and correct her six mistakes.', 'Erin vit à Trois-Rivières depuis un an. Elle écrit à la bibliothèque, mais son français garde des traces d’anglais. Trouvez et corrigez ses six erreurs.'),
      text: 'Objet : pour le piano\n\nBonjour,\n\nJe viens à la bibliothèque tous les samedis avec mon fils. [[Dans]] mon avis, il faut garder le piano.\n\nJe comprends Régis : il [[est raison]] quand il dit que le bruit fatigue. Mais je ne suis pas [[accord]] avec lui quand il veut tout interdire. [[Selon moi que]] la musique attire de nouveaux lecteurs.\n\nJe dois dire qu’au début, j’étais contre. Puis j’ai [[changé mon avis]] : un jour, mon fils a entendu une dame jouer, et il a pris un livre sur Mozart.\n\nVoilà pourquoi je suis [[favorable pour]] ce projet.\n\nBonne journée,\nErin Gallagher',
      errors: [
        { o: ['À', 'Par', 'Sur'], why: b('French says **à mon avis**, not dans.', 'On dit **à mon avis**, et non dans mon avis.') },
        { o: ['a raison', 'a droit', 'fait raison'], why: b('To be right is **avoir raison**.', 'On **a** raison, on n’est pas raison.') },
        { o: ['d’accord', 'accordée', 'en accorde'], why: b('**Être d’accord avec** quelqu’un: d’ is part of the expression.', '**Être d’accord avec** quelqu’un : le d’ fait partie de l’expression.') },
        { o: ['Selon moi,', 'Selon je,', 'Selon mon,'], why: b('After **selon moi**, no que: the sentence begins.', 'Après **selon moi**, pas de que : la phrase commence.') },
        { o: ['changé d’avis', 'changé l’avis', 'échangé mon avis'], why: b('To change one’s mind: **changer d’avis**, with d’ and no mon.', '**Changer d’avis** : avec d’, et sans mon.') },
        { o: ['favorable à', 'favorable de', 'favorable avec'], why: b('**Être favorable à** un projet, but **être pour** un projet: one or the other, never both together.', '**Être favorable à** un projet, ou **être pour** un projet : l’un ou l’autre, jamais les deux à la fois.') },
      ],
      learn: b('**Changer de** + noun, without an article: changer **d’avis**, changer **de sujet**, changer **de chaussures**. You leave one for another.', '**Changer de** + nom, sans article : changer **d’avis**, changer **de sujet**, changer **de chaussures**. On quitte l’un pour l’autre.'),
    },
    {
      kind: 'rewrite', prompt: b('Keep the meaning and use the words given.', 'Gardez le sens et utilisez les mots donnés.'),
      rounds: [
        { from: '**Je pense que** la salle est trop petite. (avis)', start: 'À mon', answers: ['avis, la salle est trop petite'], why: b('**À mon avis**, then the sentence, with no que.', '**À mon avis**, puis la phrase, sans que.') },
        { from: 'Tu **te trompes**. (tort)', start: 'Tu', answers: ['as tort'], why: b('To be wrong: **avoir tort**, the opposite of avoir raison.', '**Avoir tort** : se tromper, le contraire d’avoir raison.') },
        { from: 'Ma sœur **pense comme moi**. (accord)', start: 'Ma sœur est', answers: ['d’accord avec moi'], why: b('**Être d’accord avec** + a person.', '**Être d’accord avec** + une personne.') },
        { from: '**D’après moi**, ce livre est trop long. (trouve)', start: 'Je', answers: ['trouve que ce livre est trop long', 'trouve ce livre trop long'], why: b('**Je trouve que** ce livre est trop long, or shorter: je trouve ce livre trop long.', '**Je trouve que** ce livre est trop long, ou plus court : je trouve ce livre trop long.') },
      ],
      learn: b('Tired of je pense que? **J’ai l’impression que** and **il me semble que** are softer, **je suis convaincu que** is stronger.', 'Pour varier : **j’ai l’impression que** et **il me semble que** sont plus prudents, **je suis convaincu que** est plus fort.'),
    },
    {
      kind: 'talk', who: 'Régis', prompt: b('Public meeting at the library. Answer Régis for Élise.', 'Réunion publique à la bibliothèque. Répondez à Régis à la place d’Élise.'),
      scene: b('Élise wants to keep the piano, and the peace. Be firm and polite.', 'Élise veut garder le piano, et la paix. Soyez ferme et polie.'),
      turns: [
        { them: 'Un piano au milieu des livres, c’est ridicule. Vous n’êtes pas de mon avis ?' },
        { say: ['Je comprends votre point de vue, mais je ne le partage pas.', 'Je comprends votre point de vente, mais je ne le partage pas.', 'Je comprends votre point de vue, mais je ne le divise pas.'], why: b('**Un point de vue**: an opinion. You **partage** it, or you do not. Un point de vente is a shop.', '**Un point de vue** : une opinion. On la **partage**, ou non. Un point de vente est un magasin.') },
        { them: 'Les gens viennent ici pour lire, pas pour danser !' },
        { say: ['Vous avez raison. En revanche, ils ne lisent pas toute la journée.', 'Vous êtes raison. En revanche, ils ne lisent pas toute la journée.', 'Vous avez raison. Par revanche, ils ne lisent pas toute la journée.'], why: b('**Avoir raison**, then a point on the other side: **en revanche**, or **par contre**. Do not mix the two.', '**Avoir raison**, puis un point qui va dans l’autre sens : **en revanche**, ou **par contre**. Ne mélangez pas les deux.') },
        { them: 'Et le bruit ? Vous aimez le bruit, vous ?' },
        { say: ['Non, mais pour moi, la musique n’est pas du bruit.', 'Non, mais à moi, la musique n’est pas du bruit.', 'Non, mais selon je, la musique n’est pas du bruit.'], why: b('To give your view: **pour moi**, **selon moi**. After selon: moi, toi, lui, never je.', 'Pour donner son opinion : **pour moi**, **selon moi**. Après selon : moi, toi, lui, jamais je.') },
        { them: 'Vous n’allez pas me faire changer d’avis !' },
        { say: ['Je ne veux pas vous convaincre, je cherche un compromis.', 'Je ne veux pas vous convaincre, je cherche un comprimé.', 'Je ne veux pas vous convaincre, je cherche un compliment.'], why: b('**Un compromis**: each side gives a little. Un comprimé is a tablet you swallow.', '**Un compromis** : chacun accepte de perdre un peu. Un comprimé est un médicament.') },
        { them: 'Un compromis… Et si quelqu’un veut jouer le soir, après la fermeture ?' },
        { say: ['Ça dépend. Il joue bien ?', 'Je dépends. Il joue bien ?', 'C’est dépendant. Il joue bien ?'], why: b('It depends: **ça dépend**. The subject is ça, not je.', '**Ça dépend** : la réponse peut changer. Le sujet est ça, et non je.') },
      ],
      learn: b('To disagree without a quarrel, give something first: **C’est vrai, mais**… **Je comprends, mais**… Then your idea is heard.', 'Pour ne pas être d’accord sans se fâcher, donnez d’abord un peu : **C’est vrai, mais**… **Je comprends, mais**…'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('A week later, the head of the library opens a surprising letter. Complete it. Two words are not needed.', 'Une semaine plus tard, la directrice ouvre une lettre étonnante. Complétez-la. Deux mots sont en trop.'),
      text: 'Madame la Directrice,\n\nJ’ai écrit partout que ce piano était une mauvaise idée. Aujourd’hui, je reconnais que j’avais ___.\n\nD’un ___, le bruit me gêne le matin, quand je lis mon journal. De l’___, je dois vous avouer une chose : le soir, après la fermeture, le gardien me laisse entrer, et je joue.\n\n___, un piano prend de la place. Mais sans lui, la bibliothèque serait bien vide.\n\nC’est ___ je vous propose un compromis : le silence jusqu’à midi, la musique ensuite.\n\nJ’espère vous avoir ___.\n\nRégis Gagnon, nouveau ___ du piano',
      bank: ['avis', 'contraire'],
      gaps: [
        { a: 'tort', why: b('He thought it was a bad idea, and he was wrong: **avoir tort**.', 'Il pensait que c’était une mauvaise idée, et il se trompait : **avoir tort**.') },
        { a: 'côté', why: b('**D’un côté… de l’autre**: on the one hand, on the other hand.', '**D’un côté… de l’autre** : on regarde les deux parties du problème.') },
        { a: 'autre', why: b('**De l’autre** (côté): the second half of the pair.', '**De l’autre** (côté) : la deuxième partie du couple.') },
        { a: 'Certes', why: b('**Certes… mais**: I accept this point, but it does not decide.', '**Certes… mais** : j’accepte ce point, mais il ne change pas mon opinion.') },
        { a: 'pourquoi', why: b('**C’est pourquoi**: that is why. It introduces the consequence.', '**C’est pourquoi** annonce la conséquence.') },
        { a: 'convaincue', why: b('**Convaincre**: to make someone think as you do. The head of the library is a woman: **convaincue**.', '**Convaincre** quelqu’un : l’amener à penser comme vous. La directrice est une femme : **convaincue**.') },
        { a: 'partisan', why: b('**Un partisan** is in favour, un adversaire is against.', '**Un partisan** est pour, un adversaire est contre.') },
      ],
      learn: b('**Certes** is for writing: **Certes**, c’est cher, **mais** c’est solide. When you speak, say **c’est vrai que**… **mais**…', '**Certes** s’emploie surtout à l’écrit : **Certes**, c’est cher, **mais** c’est solide. À l’oral, on dit **c’est vrai que**… **mais**…'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Je n’ai pas encore décidé : je pèse le ___ et le contre.', options: ['pour', 'oui', 'bon', 'plus'], point: b('For and against', 'Le pour et le contre'), why: b('**Peser le pour et le contre**: to weigh the pros and cons.', '**Peser le pour et le contre** : regarder les bons et les mauvais côtés.') },
      { task: 'same', level: 'B1', fr: 'Sur cette question, je **partage votre point de vue**.', options: ['pense comme vous', 'change d’avis', 'vous donne tort', 'n’ai pas d’opinion'], point: b('Agree and disagree', 'Être d’accord ou non'), why: b('**Partager un point de vue**: to have the same opinion.', '**Partager un point de vue** : avoir la même opinion.') },
      { task: 'gap', level: 'B1', fr: 'Cet hôtel est loin de tout. ___, le petit déjeuner est excellent.', options: ['En revanche', 'En effet', 'Par conséquent', 'C’est pourquoi'], point: b('Linking two opinions', 'Relier deux opinions'), why: b('A bad point, then a good one: **en revanche**.', 'Un mauvais point, puis un bon : **en revanche**.') },
      { task: 'situation', level: 'B1', fr: 'En réunion, votre directrice défend un projet. Il ne vous plaît pas, mais vous voulez rester poli. Vous dites :', options: ['Je ne suis pas tout à fait de votre avis.', 'Vous dites n’importe quoi.', 'Je suis tout à fait de votre avis.', 'Je ne vous demande pas votre avis.'], point: b('Agree and disagree', 'Être d’accord ou non'), why: b('**Pas tout à fait** makes the no softer. The third sentence means that you agree.', '**Pas tout à fait** rend le non plus doux. La troisième phrase veut dire que vous êtes d’accord.') },
      { task: 'error', level: 'B1', fr: '[[D’après les habitants,]] [[que le quartier]] [[est devenu]] [[beaucoup plus calme]].', answer: 1, fix: 'le quartier', point: b('With or without que', 'Avec ou sans que'), why: b('After **d’après** + a person, there is no que: D’après les habitants, **le quartier** est devenu plus calme.', 'Après **d’après** + une personne, il n’y a pas de que : D’après les habitants, **le quartier** est devenu plus calme.') },
    ],
  },
};

export default drill;
