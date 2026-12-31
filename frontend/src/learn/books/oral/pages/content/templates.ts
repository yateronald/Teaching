// The texts with boxes: two openings for Task 2, seven structures and the detailed
// template for Task 3. **bold**: the linking words, to say as they are.
import type { Pair } from '../../../inside/types';
import type { Template } from '../../../tcf/types';

const INTRO: Pair = ['Introduction', 'introduction'], DEV: Pair = ['Développement', 'development'], END: Pair = ['Conclusion', 'conclusion'];
const box = (fr: string, en: string, fill: string) => ({ name: [fr, en] as Pair, fill });

export const OPENINGS: Template[] = [
  {
    id: '1', name: ['Registre formel, vous', 'formal'], use: 'With anyone you do not know well.',
    parts: [{ text: 'Bonjour Madame, excusez-moi de vous déranger. Je m’appelle Awa, je viens d’arriver au Canada. Je {0}. On m’a dit que vous pourriez me renseigner. Est-ce que je peux vous poser quelques questions ?' }],
    boxes: [box('décrire la situation en une phrase', 'your situation in one sentence', 'cherche une école pour mes deux enfants')],
    en: 'Hello, I am sorry to disturb you. My name is Awa, I have just arrived in Canada. I am looking for a school for my two children. I was told that you could help me. May I ask you a few questions?',
  },
  {
    id: '2', name: ['Registre informel, tu', 'informal'], use: 'With a friend.',
    parts: [{ text: 'Salut Marc ! Ça va ? Écoute, j’ai besoin de tes lumières. Tu sais que je {0}, et comme tu connais bien le sujet, j’aimerais te poser quelques questions. Tu as deux minutes ?' }],
    boxes: [box('situation', 'your situation', 'cherche un appartement')],
    en: 'Hi Marc! How are you? Listen, I need your expert advice. You know that I am looking for a flat, and since you know the subject well, I would like to ask you a few questions. Do you have two minutes?',
  },
];

export const STRUCTURES: Template[] = [
  {
    id: 'A', name: ['« Oui, mais… »', 'Yes, but…'], use: 'For *Faut-il… ?* and *Êtes-vous d’accord ?*: agree, then add a condition or a limit.',
    parts: [
      { label: INTRO, text: '**Aujourd’hui**, {0}. Faut-il vraiment {1} ? À mon avis, oui, mais pas à n’importe quelle condition.' },
      { label: DEV, text: '**D’un côté**, {2}. **En effet**, {3}. **Par exemple**, {4}. **De plus**, {5}. **D’un autre côté**, {6}. **C’est pourquoi** {7}.' },
      { label: END, text: '**Pour conclure**, je pense que {8}, **à condition que** {9}.' },
    ],
    boxes: [
      box('constat', 'a fact', 'les voitures sont partout dans nos villes'), box('reformulation', 'the question again', 'les interdire au centre-ville'),
      box('argument pour 1', 'first argument for', 'l’air serait plus pur'), box('explication', 'explanation', 'les moteurs sont la première source de pollution en ville'),
      box('exemple', 'example', 'dans ma rue, on ferme les fenêtres le matin'), box('argument pour 2', 'second argument for', 'on pourrait marcher et discuter sans bruit'),
      box('argument contre', 'argument against', 'certaines personnes âgées ont besoin de leur voiture'), box('condition ou limite', 'condition or limit', 'il faudrait leur garder un accès'),
      box('position', 'your position', 'c’est une bonne mesure'), box('condition au subjonctif', 'condition in the subjunctive', 'les bus soient plus nombreux'),
    ],
    en: 'Today, cars are everywhere in our cities. Should they really be banned from the centre? In my opinion, yes, but not under just any conditions. On the one hand, the air would be cleaner. Indeed, engines are the main source of pollution in town. For example, in my street, people close their windows in the morning. What is more, we could walk and talk without noise. On the other hand, some elderly people need their car. That is why they should keep some access. To conclude, I think that it is a good measure, provided that there are more buses.',
  },
  {
    id: 'B', name: ['Avantages / inconvénients / bilan', 'Advantages, drawbacks, verdict'], use: 'For “pros and cons” questions: two advantages, one drawback, then your verdict.',
    parts: [
      { label: INTRO, text: '{0} fait désormais partie de notre quotidien. Comme toute chose, cela a du bon et du moins bon. Pour ma part, je trouve que les avantages l’emportent.' },
      { label: DEV, text: '**Le premier avantage, c’est que** {1}. **Le deuxième avantage, c’est que** {2}. **Par exemple**, {3}. **En revanche, le principal inconvénient, c’est que** {4}. **Cela dit**, {5}.' },
      { label: END, text: '**En somme, malgré** {6}, {7} reste selon moi une bonne chose.' },
    ],
    boxes: [
      box('Thème', 'the theme', 'La colocation'), box('avantage 1', 'first advantage', 'l’on paie un loyer moins élevé'), box('avantage 2', 'second advantage', 'l’on n’est jamais seul'),
      box('exemple', 'example', 'mes colocataires m’ont aidé à trouver un emploi'), box('inconvénient', 'drawback', 'l’on a moins d’intimité'), box('comment le limiter', 'how to limit it', 'quelques règles claires suffisent'),
      box('inconvénient', 'the drawback', 'ce manque d’intimité'), box('thème', 'the theme', 'la colocation'),
    ],
    en: 'Flat-sharing is now part of our daily life. Like everything, it has good and less good sides. For my part, I find that the advantages win. The first advantage is that you pay a lower rent. The second advantage is that you are never alone. For example, my flatmates helped me find a job. On the other hand, the main drawback is that you have less privacy. That said, a few clear rules are enough. In short, in spite of this lack of privacy, flat-sharing is still a good thing in my view.',
  },
  {
    id: 'C', name: ['Les 3 raisons', 'The 3 reasons'], use: 'For *Pourquoi… ?* and *Quel est l’intérêt… ?*: a personal reason, a social or economic one, a third one, then a limit.',
    parts: [
      { label: INTRO, text: '{0}. On peut se demander pourquoi {1}. Selon moi, il y a plusieurs raisons.' },
      { label: DEV, text: '**La première raison est** personnelle : {2}. **La deuxième raison est** sociale ou économique : {3}. **Enfin**, {4}. **Cela dit**, {5}.' },
      { label: END, text: '**Bref**, {6} s’explique surtout par {7}.' },
    ],
    boxes: [
      box('Constat', 'a fact', 'Chaque année, des milliers de jeunes partent travailler à l’étranger'), box('reformulation', 'the question again', 'ils quittent leur pays'), box('raison', 'a reason', 'on a envie de découvrir autre chose'),
      box('raison', 'a reason', 'on apprend une langue, et les salaires sont parfois meilleurs'), box('troisième raison', 'the third reason', 'on devient plus autonome'), box('limite ou danger', 'a limit or a danger', 'la famille manque, surtout les premiers mois'),
      box('phénomène', 'the phenomenon', 'ce choix'), box('raison principale', 'the main reason', 'l’envie de grandir'),
    ],
    en: 'Every year, thousands of young people go to work abroad. One may wonder why they leave their country. In my view, there are several reasons. The first reason is personal: people want to discover something else. The second reason is social or economic: you learn a language, and wages are sometimes better. Finally, you become more independent. That said, you miss your family, especially in the first months. In short, this choice is explained above all by the wish to grow.',
  },
  {
    id: 'D', name: ['Problème / causes / solutions', 'Problem, causes, solutions'], use: 'For *Que pensez-vous de…* and a problem: explain the causes, then suggest individual and collective solutions.',
    parts: [
      { label: INTRO, text: '{0} est devenu un vrai problème dans notre société. À mon avis, il est urgent d’agir.' },
      { label: DEV, text: '**D’abord, pourquoi ce problème existe-t-il ? Parce que** {1}, **et aussi parce que** {2}. **Alors, que faire ? D’une part**, chacun peut {3}. **D’autre part**, l’État ou les entreprises devraient {4}.' },
      { label: END, text: '**En conclusion, si** chacun fait un effort, {5}.' },
    ],
    boxes: [
      box('Problème', 'the problem', 'Le gaspillage alimentaire'), box('cause 1', 'first cause', 'nous achetons trop'), box('cause 2', 'second cause', 'nous lisons mal les dates'),
      box('solution individuelle', 'individual solution', 'faire une liste avant ses courses'), box('solution collective', 'collective solution', 'donner les produits non vendus aux associations'), box('résultat positif', 'a good result', 'nous jetterons beaucoup moins'),
    ],
    en: 'Food waste has become a real problem in our society. In my opinion, we must act urgently. First of all, why does this problem exist? Because we buy too much, and also because we misread the dates. So, what can be done? On the one hand, everyone can make a list before shopping. On the other hand, the government or companies should give unsold products to associations. In conclusion, if everyone makes an effort, we will throw away much less.',
  },
  {
    id: 'E', name: ['Moi / mes proches / la société', 'Me, my circle, society'], use: 'For personal questions: from your own life to the people around you, then to society as a whole.',
    parts: [
      { label: INTRO, text: 'C’est une question qui me concerne directement. Personnellement, je suis plutôt {0}.' },
      { label: DEV, text: '**Dans ma propre vie**, {1}. **Autour de moi**, {2}. **À l’échelle de la société**, {3}. **Bien sûr**, {4}.' },
      { label: END, text: '**Donc, que ce soit** pour moi, pour mes proches ou pour la société, {5}.' },
    ],
    boxes: [
      box('pour / contre', 'for or against', 'pour les voyages en solitaire'), box('expérience personnelle', 'your own experience', 'j’ai fait mon premier voyage seule à vingt ans'), box('famille, amis, collègues', 'family, friends, colleagues', 'deux amies ont suivi mon exemple'),
      box('effet général', 'the general effect', 'les gens qui voyagent sont souvent plus tolérants'), box('ce que pensent ceux qui ne sont pas d’accord', 'what those who disagree think', 'certains préfèrent le groupe, pour la sécurité'), box('position', 'your position', 'voyager seul est une belle école'),
    ],
    en: 'It is a question that concerns me directly. Personally, I am rather in favour of travelling alone. In my own life, I made my first journey alone at twenty. Around me, two friends have followed my example. For society as a whole, people who travel are often more tolerant. Of course, some prefer a group, for safety. So, whether for me, for the people around me or for society, travelling alone is a great school.',
  },
  {
    id: 'F', name: ['Ici et ailleurs', 'Here and elsewhere'], use: 'For immigration, cultures or habits: compare your home country with Canada, and draw a lesson.',
    parts: [
      { label: INTRO, text: 'Cette question est intéressante, car la réponse change d’un pays à l’autre. Pour ma part, je pense que {0}.' },
      { label: DEV, text: '**Dans mon pays**, {1}. **Par exemple**, {2}. **Au Canada, en revanche**, {3}. **Ce que je retiens de cette comparaison, c’est que** {4}.' },
      { label: END, text: '**En définitive**, chaque pays a ses points forts, **mais** {5}.' },
    ],
    boxes: [
      box('position', 'your position', 'nos aînés doivent rester entourés'), box('situation', 'the situation', 'ils vivent le plus souvent en famille'), box('exemple', 'example', 'mon grand-père habite avec nous depuis dix ans'),
      box('situation', 'the situation', 'beaucoup d’entre eux vivent en résidence, avec des soins sur place'), box('leçon', 'the lesson', 'les visites comptent plus que le lieu'), box('position', 'your position', 'personne ne devrait vieillir seul'),
    ],
    en: 'This question is interesting, because the answer changes from one country to another. For my part, I think that our elderly must have people around them. In my country, they most often live with their family. For example, my grandfather has been living with us for ten years. In Canada, on the other hand, many of them live in a home, with care on the spot. What I take from this comparison is that visits matter more than the place. Ultimately, every country has its strong points, but nobody should grow old alone.',
  },
  {
    id: 'G', name: ['Avant / aujourd’hui / demain', 'Before, today, tomorrow'], use: 'For a change over time: the past in the imparfait, the present, the consequences, the future. A bad change: *à cause de cela*.',
    parts: [
      { label: INTRO, text: '{0} a beaucoup changé en quelques années. Selon moi, ce changement est plutôt {1}.' },
      { label: DEV, text: '**Autrefois**, {2}. **Aujourd’hui, au contraire**, {3}. **Grâce à cela** (ou **à cause de cela**), {4}. **À l’avenir**, je pense que {5}.' },
      { label: END, text: '**Bref**, on ne peut pas revenir en arrière, **mais** on peut {6}.' },
    ],
    boxes: [
      box('Thème', 'the theme', 'Notre façon de lire'), box('positif / négatif', 'good or bad', 'positif'), box('situation passée, à l’imparfait', 'the past, in the imparfait', 'on empruntait des romans à la bibliothèque'),
      box('situation actuelle', 'the situation today', 'on les écoute sur son téléphone'), box('conséquence', 'the consequence', 'les livres voyagent avec nous'), box('prévision au futur', 'what will happen, in the future', 'le papier gardera ses amoureux'), box('solution', 'a solution', 'garder un livre près de son lit'),
    ],
    en: 'The way we read has changed a lot in a few years. In my view, this change is rather good. In the past, people borrowed novels from the library. Today, on the contrary, they listen to them on their phone. Thanks to this (or because of this), books travel with us. In the future, I think that paper will keep its lovers. In short, we cannot go back, but we can keep a book near our bed.',
  },
];

export const DETAILED: Template = {
  id: 'B2', name: ['Le gabarit détaillé', 'The detailed template'], use: 'The same three parts, with richer linking words and a concession: *Certes… mais… Néanmoins…*',
  parts: [
    { label: INTRO, text: '**De nos jours**, {0}. **On se demande souvent si** {1}. **Personnellement, je pense que** {2}.' },
    { label: DEV, text: '**Tout d’abord**, {3}. **En effet**, {4}. **Par exemple**, {5}. **Ensuite**, {6}. **De plus**, {7}. **C’est notamment le cas de** {8}. **Certes**, {9}, **mais** {10}. **Néanmoins**, {11}.' },
    { label: END, text: '**En somme**, {12}. **C’est pourquoi je reste convaincu(e) que** {13}. **On peut d’ailleurs se demander si** {14}.' },
  ],
  boxes: [
    box('constat sur le thème', 'a fact on the theme', 'la publicité est partout, même dans les jeux'), box('reformulation de la question', 'the question again', 'la loi doit interdire celle qui vise les enfants'), box('position', 'your position', 'ce serait une bonne décision'),
    box('argument 1', 'first argument', 'un enfant ne reconnaît pas une publicité'), box('explication', 'explanation', 'il croit ce qu’il voit'), box('exemple', 'example', 'mon neveu réclame chaque jouet qu’il voit à l’écran'),
    box('argument 2', 'second argument', 'cela crée des conflits en famille'), box('explication', 'explanation', 'les parents doivent dire non sans arrêt'), box('exemple', 'example', 'mes voisins, avant Noël'),
    box('argument opposé', 'opposite argument', 'les entreprises ont le droit de vendre'), box('réponse', 'your answer', 'elles peuvent s’adresser aux parents'), box('nuance ou condition', 'a nuance or a condition', 'une interdiction totale serait difficile à contrôler'),
    box('résumé en une phrase', 'a summary in one sentence', 'un enfant n’est pas un client comme les autres'), box('position', 'your position', 'cette mesure est nécessaire'), box('ouverture', 'an opening', 'l’école ne devrait pas leur apprendre à lire une publicité'),
  ],
  en: 'Nowadays, advertising is everywhere, even in games. People often wonder whether the law should ban advertising aimed at children. Personally, I think that it would be a good decision. First of all, a child does not recognise an advert. Indeed, they believe what they see. For example, my nephew demands every toy he sees on a screen. Next, it creates conflicts in the family. What is more, parents have to say no all the time. This is the case for my neighbours, before Christmas. Admittedly, companies have the right to sell, but they can speak to the parents. Nevertheless, a total ban would be difficult to control. In short, a child is not a customer like any other. That is why I remain convinced that this measure is necessary. One may wonder, in fact, whether school should not teach them to read an advert.',
};

/** The complete model answer: « Beaucoup de consommateurs changent très souvent de téléphone portable. » */
export const PHONE: { prompt: Pair[]; intro: Pair[]; body: Pair[][]; end: Pair[] } = {
  prompt: [['Beaucoup de consommateurs changent très souvent de téléphone portable.', 'Many consumers change their mobile phone very often.'], ['Que pensez-vous de cette pratique ?', 'What do you think of this habit?']],
  intro: [
    ['**Aujourd’hui**, le téléphone portable fait partie de notre quotidien : on l’utilise pour travailler, s’informer, payer et communiquer.', 'Today, the mobile phone is part of our daily life: we use it to work, to get information, to pay and to communicate.'],
    ['Et chaque année, les fabricants sortent de nouveaux modèles.', 'And every year, manufacturers bring out new models.'],
    ['**La question est donc de savoir si** changer souvent de téléphone est un vrai besoin ou un simple effet de mode.', 'So the question is whether changing phones often is a real need or a mere fashion.'],
    ['**Personnellement, je pense que** cette pratique est rarement justifiée.', 'Personally, I think that this habit is rarely justified.'],
  ],
  body: [
    [
      ['**Tout d’abord**, il faut reconnaître que certaines raisons sont compréhensibles.', 'First of all, one must admit that some reasons are understandable.'],
      ['**Par exemple**, les nouveaux modèles offrent un meilleur appareil photo, une batterie plus durable et davantage de sécurité.', 'For example, the new models have a better camera, a longer-lasting battery and more security.'],
      ['Pour un photographe ou un développeur, c’est même un outil de travail.', 'For a photographer or a developer, it is even a working tool.'],
      ['**De plus**, les opérateurs proposent souvent des offres qui encouragent à renouveler son appareil.', 'What is more, operators often have offers that encourage people to renew their phone.'],
    ],
    [
      ['**Cependant**, cette pratique a des inconvénients importants.', 'However, this habit has serious drawbacks.'],
      ['**En premier lieu**, elle coûte cher : un smartphone haut de gamme peut dépasser mille dollars.', 'In the first place, it is expensive: a high-end smartphone can cost more than a thousand dollars.'],
      ['**Ensuite**, et c’est **à mon avis** le point le plus grave, elle pollue.', 'Next, and this is in my opinion the most serious point, it pollutes.'],
      ['**En effet**, la fabrication d’un téléphone exige des métaux rares dont l’extraction abîme les sols et les rivières.', 'Indeed, making a phone requires rare metals, whose extraction damages the soil and the rivers.'],
      ['**Par ailleurs**, les anciens appareils finissent souvent dans un tiroir ou une décharge.', 'Besides, old phones often end up in a drawer or a landfill.'],
      ['**Enfin**, il y a souvent une pression sociale : on veut montrer qu’on possède le dernier modèle.', 'Finally, there is often social pressure: people want to show that they own the latest model.'],
    ],
    [
      ['**Certes**, chacun a ses besoins, et je ne critique pas ceux qui remplacent un téléphone cassé.', 'Admittedly, everyone has their own needs, and I do not criticise those who replace a broken phone.'],
      ['**Néanmoins**, il existe des alternatives : faire réparer son appareil, acheter un modèle reconditionné ou revendre l’ancien.', 'Nevertheless, there are alternatives: having your phone repaired, buying a refurbished model or selling the old one.'],
    ],
  ],
  end: [
    ['**En somme, même si** changer de téléphone peut parfois se justifier, le faire trop souvent est **selon moi** un gaspillage d’argent et de ressources.', 'In short, even if changing phones can sometimes be justified, doing it too often is in my view a waste of money and resources.'],
    ['**C’est pourquoi je reste convaincu(e) qu’**il faut consommer de façon plus responsable.', 'That is why I remain convinced that we must consume more responsibly.'],
    ['**On peut d’ailleurs se demander si** les fabricants ne devraient pas concevoir des téléphones plus faciles à réparer.', 'One may wonder, in fact, whether manufacturers should not design phones that are easier to repair.'],
  ],
};
