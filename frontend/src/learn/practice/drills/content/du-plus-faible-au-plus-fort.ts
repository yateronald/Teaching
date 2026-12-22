// B2 vocabulary, a workshop: degrees, from cool to icy, and the adjectives that refuse « très ».
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'du-plus-faible-au-plus-fort',
  memo: {
    title: b('How strong is your adjective?', 'Quelle est la force de votre adjectif ?'),
    body: b(
      'Many adjectives have a stronger partner: froid, **glacial**; content, **ravi**; fatigué, **épuisé**.\n\nThe strong ones already contain the idea of très. In careful French, you do not say « très délicieux » or « assez minuscule ». To insist, use **absolument**, **vraiment**, **tout à fait**: absolument délicieux. In relaxed conversation you will hear très with some of them; avoid it in writing.\n\n**Meilleur** and **pire** already compare: never plus in front, but **bien** meilleur, **bien** pire.\n\nTo tone down: **un peu**, **plutôt**, **assez**, with ordinary adjectives.',
      'Beaucoup d’adjectifs ont un partenaire plus fort : froid, **glacial** ; content, **ravi** ; fatigué, **épuisé**.\n\nCes adjectifs forts contiennent déjà l’idée de très. Dans une langue soignée, on ne dit pas « très délicieux » ni « assez minuscule ». Pour insister : **absolument**, **vraiment**, **tout à fait**. Absolument délicieux. En conversation, on entend parfois très devant certains d’entre eux ; évitez-le à l’écrit.\n\n**Meilleur** et **pire** comparent déjà : jamais plus devant, mais **bien** meilleur, **bien** pire.\n\nPour adoucir : **un peu**, **plutôt**, **assez**, avec les adjectifs ordinaires.',
    ),
    table: {
      head: [b('Ordinary: très is fine', 'Ordinaire : très est possible'), b('Strong: no très', 'Fort : sans très')],
      rows: [
        ['froid', 'glacial, glacé'],
        ['bon', 'délicieux, exquis'],
        ['beau', 'magnifique, sublime'],
        ['petit, grand', 'minuscule, gigantesque'],
        ['content', 'ravi, fou de joie'],
        ['étonné', 'stupéfait'],
        ['fâché', 'furieux, hors de soi'],
        ['mauvais', 'infect, exécrable'],
      ],
    },
    examples: [
      { fr: 'Ce gâteau est **absolument délicieux**.', note: b('Délicieux is strong: absolument, not très.', 'Délicieux est fort : absolument, et non très.') },
      { fr: 'Il est **fou de joie**.', note: b('One degree above ravi.', 'Un degré au-dessus de ravi.') },
      { fr: 'Votre projet est **bien meilleur**.', note: b('Meilleur is already a comparison: better.', 'Meilleur veut déjà dire « plus bon ».') },
    ],
  },
  steps: [
    {
      kind: 'rank', prompt: b('Above Grenoble, a mountain lake. Edgar puts one foot in the water… Put the sentences in order.', 'Au-dessus de Grenoble, un lac de montagne. Edgar met un pied dans l’eau… Classez les phrases.'),
      ends: [b('The coldest', 'Le plus froid'), b('The hottest', 'Le plus chaud')],
      items: [
        { fr: 'L’eau est glacée.', tr: 'The water is icy.' },
        { fr: 'L’eau est froide.', tr: 'The water is cold.' },
        { fr: 'L’eau est fraîche.', tr: 'The water is cool.' },
        { fr: 'L’eau est tiède.', tr: 'The water is lukewarm.' },
        { fr: 'L’eau est chaude.', tr: 'The water is hot.' },
        { fr: 'L’eau est brûlante.', tr: 'The water is burning hot.' },
      ],
      why: b('**Frais** is a little cold, often pleasantly so. **Tiède** is neither hot nor cold. **Glacé** and **brûlant** are the two ends of the scale.', '**Frais** : un peu froid, souvent agréable. **Tiède** : ni chaud ni froid. **Glacé** et **brûlant** sont les deux bouts de l’échelle.'),
      learn: b('Human contact has its temperatures too: un accueil **glacial** (hostile), une réaction **tiède** (without enthusiasm), une ambiance **chaleureuse**.', 'Les relations aussi ont une température : un accueil **glacial** (hostile), une réaction **tiède** (sans enthousiasme), une ambiance **chaleureuse**.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Back at the mountain refuge. In careful French: très or absolument?', 'De retour au refuge. Dans une langue soignée : très ou absolument ?'), choices: ['très', 'absolument'],
      items: [
        { fr: 'Ce sentier est ___ long.', a: 0 },
        { fr: 'La fenêtre du dortoir est ___ minuscule.', a: 1, why: b('**Minuscule** is already very, very small.', '**Minuscule** veut déjà dire très, très petit.') },
        { fr: 'Cette vue est ___ magnifique.', a: 1, why: b('**Magnifique**: beautiful, to the highest degree.', '**Magnifique** : beau, au plus haut degré.') },
        { fr: 'La soupe est ___ bonne.', a: 0, why: b('**Bon** is an ordinary adjective: très bon.', '**Bon** est un adjectif ordinaire : très bon.') },
        { fr: 'Raphaëlle est ___ ravie de sa journée.', a: 1, why: b('**Ravi** already means very pleased.', '**Ravi** veut déjà dire très content.') },
        { fr: 'Le gardien est ___ grand.', a: 0 },
        { fr: 'Mon matelas est ___ dur.', a: 0 },
        { fr: 'Le lever du soleil était ___ sublime.', a: 1 },
        { fr: 'Les autres marcheurs sont ___ jeunes.', a: 0 },
        { fr: 'Ce fromage est ___ délicieux.', a: 1, why: b('**Délicieux** already means very good.', '**Délicieux** veut déjà dire très bon.') },
        { fr: 'Les montagnes d’en face sont ___ gigantesques.', a: 1 },
        { fr: 'Le petit déjeuner est ___ copieux.', a: 0, why: b('**Copieux**: with a lot to eat. It is an ordinary adjective.', '**Copieux** : où il y a beaucoup à manger. C’est un adjectif ordinaire.') },
      ],
      learn: b('« C’est **trop** beau ! » In familiar speech, trop often means very. In careful writing, prefer **très beau** or **magnifique**.', '« C’est **trop** beau ! » En langue familière, trop veut souvent dire très. Dans un texte soigné, écrivez plutôt **très beau** ou **magnifique**.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Raphaëlle weighs her words. Her brother Edgar always takes the stronger one. Match them.', 'Raphaëlle pèse ses mots. Son frère Edgar choisit toujours le plus fort. Associez-les.'),
      pairs: [
        ['drôle', 'hilarant'],
        ['mouillé', 'trempé'],
        ['plein', 'bondé'],
        ['sale', 'crasseux'],
        ['laid', 'hideux'],
        ['bruyant', 'assourdissant'],
        ['effrayé', 'terrorisé'],
      ],
      learn: b('Very full has its partners too: un train **bondé**, une valise **pleine à craquer**, un verre **plein à ras bord**.', 'Très plein se dit de plusieurs façons : un train **bondé**, une valise **pleine à craquer**, un verre **plein à ras bord**.'),
    },
    {
      kind: 'cloze', look: 'page', title: b('Refuge des Trois Sapins: Edgar’s review', 'Refuge des Trois Sapins : l’avis d’Edgar'),
      prompt: b('Edgar never does things by halves. Choose the words of his review.', 'Edgar ne fait rien à moitié. Choisissez les mots de son avis.'),
      text: 'Une aventure ___ ! Après sept heures de marche sous la pluie, nous sommes arrivés ___ et trempés jusqu’aux os.\n\nLe dortoir était ___ : trente personnes pour vingt lits ! Toute la nuit, un homme a ronflé comme un avion au décollage : un vacarme ___.\n\nMa sœur claquait des dents : elle était ___ de froid.\n\nMais au lever du soleil, le panorama était ___ : plus personne ne parlait.\n\nQuant à la tarte aux myrtilles, un pur ___ !',
      gaps: [
        { a: 'inoubliable', o: ['inoubliable', 'oubliée', 'négligeable'], why: b('**Inoubliable**: that you will never forget. Négligeable means of no importance.', '**Inoubliable** : dont on se souviendra toujours. Négligeable veut dire sans importance.') },
        { a: 'épuisés', o: ['épuisés', 'épuisants', 'fatigants'], why: b('The walk is **épuisante**, the walkers are **épuisés**.', 'La marche est **épuisante**, les marcheurs sont **épuisés**.') },
        { a: 'bondé', o: ['bondé', 'bombé', 'bordé'], why: b('**Bondé**: more people than there is room for. Bombé means rounded.', '**Bondé** : avec plus de monde que de places. Bombé veut dire arrondi.') },
        { a: 'assourdissant', o: ['assourdissant', 'étourdi', 'malentendant'], why: b('**Assourdissant**: so loud that it makes you deaf (sourd).', '**Assourdissant** : si fort qu’il rend sourd.') },
        { a: 'morte', o: ['morte', 'folle', 'ivre'], why: b('**Mort de froid**, de faim, de fatigue. You are **fou de joie** or **ivre de bonheur**.', '**Mort de froid**, de faim, de fatigue. On est **fou de joie** ou **ivre de bonheur**.') },
        { a: 'époustouflant', o: ['époustouflant', 'essoufflé', 'étouffant'], why: b('**Époustouflant**: breathtaking. Essoufflé: out of breath. Étouffant: stifling.', '**Époustouflant** : si beau qu’on en a le souffle coupé. Essoufflé : qui respire mal après un effort. Étouffant : trop chaud.') },
        { a: 'délice', o: ['délice', 'délit', 'dédain'], why: b('**Un pur délice**: something exquisite. Un délit is an offence.', '**Un pur délice** : une chose exquise. Un délit est une faute punie par la loi.') },
      ],
      learn: b('Strong states take **de**: **mort de** faim, **fou de** joie, **rouge de** honte, **vert de** jalousie, **ivre de** bonheur.', 'Les états extrêmes se construisent avec **de** : **mort de** faim, **fou de** joie, **rouge de** honte, **vert de** jalousie.'),
    },
    {
      kind: 'odd', prompt: b('Three words are very strong. Which one is milder?', 'Trois mots sont très forts. Lequel est plus modéré ?'),
      rounds: [
        { words: ['agréable', 'splendide', 'sublime', 'éblouissant'], why: b('**Agréable** is a quiet compliment: pleasant. You can say très agréable.', '**Agréable** est un compliment discret. On peut dire très agréable.') },
        { words: ['inquiet', 'terrifié', 'épouvanté', 'horrifié'], why: b('**Inquiet** is worried, the others are terrified.', '**Inquiet** : on craint un problème. Les autres ont une peur extrême.') },
        { words: ['mécontent', 'furieux', 'enragé', 'hors de lui'], why: b('**Mécontent** is only displeased. The others are mad with anger.', '**Mécontent** : seulement pas content. Les autres sont dans une colère extrême.') },
        { words: ['fade', 'infect', 'immangeable', 'répugnant'], why: b('**Fade**: without much taste. Nobody would eat the others.', '**Fade** : qui manque de goût. Les autres, personne n’en voudrait.') },
      ],
      learn: b('**Formidable** once meant frightening; today it is praise. But « ce n’est **pas terrible** » means that it is rather bad.', '**Formidable** voulait dire « effrayant » ; aujourd’hui, c’est un éloge. Mais « ce n’est **pas terrible** » veut dire : c’est assez mauvais.'),
    },
    {
      kind: 'hunt', look: 'page', title: b('Auberge du Renard: Edgar’s second review', 'Auberge du Renard : deuxième avis d’Edgar'),
      prompt: b('In the valley, Edgar reviews the inn, and overdoes it. Find and correct his seven mistakes of degree.', 'Dans la vallée, Edgar note aussi l’auberge, et il en fait trop. Trouvez et corrigez ses sept erreurs de degré.'),
      text: 'Nous avons dîné à l’auberge du village, et c’était [[très délicieux]].\n\nLa salle est [[assez minuscule]], six tables seulement, mais l’ambiance est [[plus meilleure]] qu’au refuge. Le patron est [[si tellement]] gentil qu’il nous a offert le dessert.\n\nAttention : c’est [[le plus pire]] endroit pour commencer un régime ! Les portions sont énormes. À la fin du repas, j’étais [[beaucoup fatigué]] et ma sœur a dû porter mon sac.\n\nConclusion : un accueil [[très parfait]]. Nous reviendrons !',
      errors: [
        { o: ['absolument délicieux', 'beaucoup délicieux', 'un peu délicieux'], why: b('**Délicieux** already means very good: insist with **absolument** or **vraiment**.', '**Délicieux** veut déjà dire très bon : on insiste avec **absolument** ou **vraiment**.') },
        { o: ['vraiment minuscule', 'très minuscule', 'un peu minuscule'], why: b('**Minuscule** is the end of the scale: not assez, not très, not un peu.', '**Minuscule** est au bout de l’échelle : ni assez, ni très, ni un peu.') },
        { o: ['bien meilleure', 'très meilleure', 'plus bonne'], why: b('**Meilleur** is already the comparative of bon. To insist: **bien** meilleur.', '**Meilleur** est déjà le comparatif de bon. Pour insister : **bien** meilleur.') },
        { o: ['si', 'tellement si', 'autant'], why: b('**Si** gentil que, or **tellement** gentil que: one of the two, not both.', '**Si** gentil que, ou **tellement** gentil que : l’un des deux, pas les deux.') },
        { o: ['le pire', 'le plus mal', 'le pis'], why: b('**Le pire** already means the worst: no plus.', '**Le pire** veut déjà dire « le plus mauvais » : pas de plus.') },
        { o: ['très fatigué', 'plein fatigué', 'autant fatigué'], why: b('**Beaucoup** goes with a verb (je marche beaucoup), **très** with an adjective.', '**Beaucoup** va avec un verbe (je marche beaucoup), **très** avec un adjectif.') },
        { o: ['parfait', 'plus parfait', 'beaucoup parfait'], why: b('**Parfait**: there is nothing above it, so no très.', '**Parfait** : il n’y a rien au-dessus, donc pas de très.') },
      ],
      learn: b('**Très** goes with a simple adjective: **très** bon. To insist on a comparison, use **bien** or **beaucoup**: **bien** meilleur, **beaucoup** plus grand.', '**Très** va avec un adjectif simple : **très** bon. Pour insister sur une comparaison : **bien** ou **beaucoup**. **Bien** meilleur, **beaucoup** plus grand.'),
    },
    {
      kind: 'rewrite', prompt: b('One strong adjective can replace the words in bold. Its first letters are given. Mind the agreement.', 'Un seul adjectif fort peut remplacer les mots en gras. Ses premières lettres sont données. Attention à l’accord.'),
      rounds: [
        { from: 'Nous sommes rentrés **très mouillés**. (trem…)', start: 'Nous sommes rentrés', answers: ['trempés'], why: b('**Trempé**: wet through. Also **trempé jusqu’aux os**.', '**Trempé** : mouillé de la tête aux pieds. On dit aussi **trempé jusqu’aux os**.') },
        { from: 'Raphaëlle était **très étonnée**. (stup…)', start: 'Raphaëlle était', answers: ['stupéfaite', 'stupéfiée'], why: b('**Stupéfait**, in the feminine **stupéfaite**.', '**Stupéfait**, au féminin **stupéfaite**.') },
        { from: 'Le récit du gardien était **très intéressant**. (pass…)', start: 'Le récit du gardien était', answers: ['passionnant'], why: b('**Passionnant**: so interesting that you cannot stop listening.', '**Passionnant** : si intéressant qu’on ne peut plus s’arrêter d’écouter.') },
        { from: 'Tes histoires sont **très drôles**. (hil…)', start: 'Tes histoires sont', answers: ['hilarantes'], why: b('**Hilarant** makes you roar with laughter. Des histoires: **hilarantes**.', '**Hilarant** : qui fait rire aux éclats. Des histoires : **hilarantes**.') },
      ],
      learn: b('**Passionnant**: that fascinates you. **Passionné**: who loves something. Un livre **passionnant**, une lectrice **passionnée**. A good guide can be both.', '**Passionnant** : qui intéresse beaucoup. **Passionné** : qui aime beaucoup. Un livre **passionnant**, une lectrice **passionnée**. Un bon guide est souvent les deux.'),
    },
    {
      kind: 'talk', who: 'Edgar', prompt: b('Edgar reads his first review again before he publishes it. Answer for Raphaëlle.', 'Edgar relit son premier avis avant de le publier. Répondez à la place de Raphaëlle.'),
      scene: b('Raphaëlle wants the exact word: neither too strong, nor too weak.', 'Raphaëlle veut le mot exact : ni trop fort, ni trop faible.'),
      turns: [
        { them: 'J’ajoute une phrase : « Le dortoir était immonde. » C’est bien, non ?' },
        { say: ['Tu exagères : il était un peu vieux, mais propre.', 'Tu exagères : il était franchement crasseux.', 'Tu exagères : il était très impeccable.'], why: b('After tu exagères, you need a milder word. Crasseux is as strong as immonde, and **impeccable** refuses très.', 'Après tu exagères, il faut un mot plus doux. Crasseux est aussi fort qu’immonde, et **impeccable** refuse très.') },
        { them: 'Et le ronfleur ? Une nuit d’enfer !' },
        { say: ['C’était pénible, d’accord, mais pas insupportable.', 'C’était insupportable, d’accord, mais pas pénible.', 'C’était pénible, d’accord, mais pas très insupportable.'], why: b('First the weaker word, then the stronger one that you reject: **pénible**, mais pas **insupportable**.', 'D’abord le mot faible, puis le mot fort qu’on refuse : **pénible**, mais pas **insupportable**.') },
        { them: 'Il faisait un froid polaire dans le dortoir, quand même !' },
        { say: ['Avec quinze degrés ? Il faisait frais, tout au plus.', 'Avec quinze degrés ? Il faisait glacial, tout au plus.', 'Avec quinze degrés ? Il faisait très glacial, c’est vrai.'], why: b('**Tout au plus**: at the very most. It goes with a weak word: **frais**.', '**Tout au plus** : au maximum. Il accompagne un mot faible : **frais**.') },
        { them: 'Et la tarte ? Je supprime mon « pur délice » ?' },
        { say: ['Non, garde-le : elle était absolument exquise.', 'Non, garde-le : elle était un peu exquise.', 'Non, garde-le : elle était très exquise.'], why: b('**Exquis** is as strong as délicieux: **absolument** exquise, with neither très nor un peu.', '**Exquis** est aussi fort que délicieux : **absolument** exquise, sans très et sans un peu.') },
        { them: 'Bon, j’ai tout adouci. Pour finir, j’écris : « Un refuge pas terrible » ?' },
        { say: ['Surtout pas ! « Pas terrible » veut dire plutôt mauvais.', 'Bonne idée ! « Pas terrible » veut dire presque parfait.', 'Bonne idée ! « Pas terrible » veut dire sans danger.'], why: b('**Pas terrible** is a familiar way to say mediocre. For a small compliment, say **pas mal du tout**.', '**Pas terrible** veut dire médiocre, en langue familière. Pour un petit compliment : **pas mal du tout**.') },
      ],
      learn: b('French often says less to mean more: ce n’est **pas donné** (it is expensive), il n’est **pas bête** (he is clever).', 'Le français aime dire moins pour dire plus : ce n’est **pas donné** (c’est cher), il n’est **pas bête** (il est intelligent).'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Impossible de refermer ce roman avant la fin : le suspense est ___.', options: ['haletant', 'modéré', 'lassant', 'essoufflé'], point: b('Strong adjectives', 'Les adjectifs forts'), why: b('**Un suspense haletant**: that keeps you breathless. Essoufflé is said of a person.', '**Un suspense haletant** : qui tient le lecteur en haleine. Essoufflé se dit d’une personne.') },
      { task: 'same', level: 'B2', fr: 'Après trois jours de tempête, la mer était encore **déchaînée**.', options: ['extrêmement agitée', 'plutôt calme', 'à peine fraîche', 'légèrement salée'], point: b('Degrees of strength', 'Les degrés d’intensité'), why: b('**Déchaîné**: as if freed from its chains, wild.', '**Déchaîné** : d’une violence extrême, comme libéré de ses chaînes.') },
      { task: 'error', level: 'B2', fr: '[[Le guide,]] [[un homme passionnant,]] [[nous a montré]] [[une grotte très gigantesque]].', answer: 3, fix: 'une grotte gigantesque', point: b('Adjectives without très', 'Les adjectifs sans très'), why: b('**Gigantesque** already means extremely big: no très.', '**Gigantesque** veut déjà dire extrêmement grand : pas de très.') },
      { task: 'same', level: 'B2', fr: 'La proposition du syndicat a reçu un accueil **tiède**.', options: ['peu enthousiaste', 'très chaleureux', 'franchement hostile', 'tout à fait inattendu'], point: b('Degrees of strength', 'Les degrés d’intensité'), why: b('Neither hot nor cold: **tiède** shows a lack of enthusiasm. Hostile would be glacial.', 'Ni chaud ni froid : **tiède** marque un manque d’enthousiasme. Un accueil hostile serait glacial.') },
      { task: 'situation', level: 'B2', fr: 'Vous sortez d’un concert, bouleversé par la chanteuse. Vous choisissez le compliment le plus fort :', options: ['Sa voix est tout simplement sublime.', 'Sa voix est plutôt agréable.', 'Sa voix n’est pas désagréable.', 'Sa voix est assez jolie.'], point: b('Toning up, toning down', 'Renforcer, adoucir'), why: b('**Sublime** is at the top of the scale. Plutôt and assez make the praise weaker.', '**Sublime** est en haut de l’échelle. Plutôt et assez affaiblissent le compliment.') },
    ],
  },
};

export default drill;
