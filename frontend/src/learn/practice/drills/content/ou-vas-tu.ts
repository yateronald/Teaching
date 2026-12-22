// A1 grammar, a workshop: à, au, en, aux, chez, dans, with cities, countries, people and shops.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'ou-vas-tu',
  memo: {
    title: b('Which little word before a place?', 'Quel petit mot devant un lieu ?'),
    body: b(
      'The same words answer **où es-tu ?** and **où vas-tu ?** Je suis **à** Lyon, je vais **à** Lyon.\n\n**Countries**: most countries in -e are feminine, with **en**. The others are almost all masculine, with **au**. A singular country that starts with a vowel takes **en**: en Iran. Trap: **au Mexique**.\n\n**Shops and places**: à + le becomes **au**, à + les becomes **aux**. À la gare, à l’hôtel, au marché, aux toilettes.\n\n**Chez** goes with a person: chez Paul, chez le dentiste, chez moi. **Dans** means inside: dans le sac.',
      'Les mêmes mots répondent à **où es-tu ?** et à **où vas-tu ?** Je suis **à** Lyon, je vais **à** Lyon.\n\n**Les pays** : les pays en -e sont presque tous féminins, avec **en**. Les autres sont presque tous masculins, avec **au**. Un pays au singulier qui commence par une voyelle prend **en** : en Iran. Attention : **au Mexique**.\n\n**Les magasins et les lieux** : à + le devient **au**, à + les devient **aux**. À la gare, à l’hôtel, au marché, aux toilettes.\n\n**Chez** va avec une personne : chez Paul, chez le dentiste, chez moi. **Dans** veut dire à l’intérieur : dans le sac.',
    ),
    table: {
      head: [b('Where?', 'Où ?'), b('The word', 'Le mot'), b('Examples', 'Exemples')],
      rows: [
        [b('a city', 'une ville'), 'à', 'à Dakar, à Québec'],
        [b('a feminine country', 'un pays féminin'), 'en', 'en France, en Suisse'],
        [b('a masculine country', 'un pays masculin'), 'au', 'au Sénégal, au Canada'],
        [b('a plural country', 'un pays pluriel'), 'aux', 'aux États-Unis, aux Pays-Bas'],
        [b('a shop, a place', 'un magasin, un lieu'), 'à la, à l’, au', 'à la poste, à l’école, au café'],
        [b('a person', 'une personne'), 'chez', 'chez ma sœur, chez le médecin'],
        [b('inside', 'à l’intérieur'), 'dans', 'dans la rue, dans l’avion'],
      ],
    },
    examples: [
      { fr: 'Je vais **à la** boulangerie, puis **chez le** coiffeur.', note: b('First a shop, then a person.', 'D’abord un magasin, puis une personne.') },
      { fr: 'Elle travaille **à** Lisbonne, **au** Portugal.', note: b('A city, then a masculine country.', 'Une ville, puis un pays masculin.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Bérénice is a pilot: she works all over the world. En, au or aux?', 'Bérénice est pilote d’avion : elle travaille dans le monde entier. En, au ou aux ?'),
      buckets: ['en', 'au', 'aux'],
      items: [
        { text: 'France', bucket: 0 }, { text: 'Belgique', bucket: 0 }, { text: 'Suisse', bucket: 0 }, { text: 'Italie', bucket: 0 },
        { text: 'Sénégal', bucket: 1 }, { text: 'Canada', bucket: 1 }, { text: 'Maroc', bucket: 1 }, { text: 'Liban', bucket: 1 },
        { text: 'États-Unis', bucket: 2 }, { text: 'Pays-Bas', bucket: 2 },
      ],
      explain: b('France, Belgique, Suisse, Italie end in **-e**: en. États-Unis and Pays-Bas end in **-s**, for the plural: aux.', 'France, Belgique, Suisse, Italie finissent par **-e** : en. États-Unis et Pays-Bas sont au pluriel : aux.'),
      learn: b('One question tells you the word: does the country end in **-e**? Then **en**. The best known exceptions are **au Mexique** and **au Cambodge**.', 'Une question suffit souvent : le pays finit par **-e** ? Alors **en**. Les exceptions les plus connues : **au Mexique** et **au Cambodge**.'),
    },
    {
      kind: 'cloze', look: 'page', title: 'La semaine de Bérénice', prompt: b('Complete the pilot’s diary.', 'Complétez l’agenda de la pilote.'),
      text: 'Lundi : réunion ___ Lyon, avec toute l’équipe.\n\nMardi : départ de Lyon. À midi, je mange un sandwich ___ l’avion.\n\nMercredi : bonjour Montréal ! Je reste deux jours ___ Canada.\n\nVendredi : je travaille encore, je vais ___ États-Unis.\n\nSamedi : retour ___ France.\n\nDimanche : je ne bouge pas. Je dors ___ moi, ___ mon lit !',
      gaps: [
        { a: 'à', o: ['à', 'en', 'au'], why: b('A city: **à** Lyon.', 'Une ville : **à** Lyon.') },
        { a: 'dans', o: ['dans', 'en', 'chez'], why: b('Inside the plane: **dans** l’avion. En avion has no article.', 'À l’intérieur de l’avion : **dans** l’avion. On dit en avion, sans article.') },
        { a: 'au', o: ['au', 'en', 'à'], why: b('Le Canada: à + le = **au**.', 'Le Canada : à + le = **au**.') },
        { a: 'aux', o: ['aux', 'en', 'au'], why: b('Les États-Unis: à + les = **aux**.', 'Les États-Unis : à + les = **aux**.') },
        { a: 'en', o: ['en', 'à', 'au'], why: b('La France is feminine: **en** France.', 'La France est un nom féminin : **en** France.') },
        { a: 'chez', o: ['chez', 'à', 'dans'], why: b('With a person, here moi: **chez** moi, at home.', 'Avec une personne, ici moi : **chez** moi.') },
        { a: 'dans', o: ['dans', 'à', 'chez'], why: b('She is inside her bed: **dans** mon lit.', 'Elle est à l’intérieur du lit : **dans** mon lit.') },
      ],
      learn: b('**À Québec** is the city, **au Québec** is the province. The same with **à Luxembourg** (the city) and **au Luxembourg** (the country).', '**À Québec**, c’est la ville. **Au Québec**, c’est la province. De même : **à Luxembourg** (la ville), **au Luxembourg** (le pays).'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Her brother Zacharie never leaves his neighbourhood, but he is very busy. À la, au or chez?', 'Son frère Zacharie ne quitte jamais son quartier, mais il est très occupé. À la, au ou chez ?'), choices: ['à la', 'au', 'chez'],
      items: [
        { fr: 'Il achète du pain ___ boulangerie.', a: 0 },
        { fr: 'Il va ___ le coiffeur.', a: 2, why: b('Le coiffeur is a person: **chez** le coiffeur.', 'Le coiffeur est une personne : **chez** le coiffeur.') },
        { fr: 'À midi, il mange ___ restaurant.', a: 1 },
        { fr: 'Le mardi, il nage ___ piscine.', a: 0 },
        { fr: 'Il fait les courses ___ marché.', a: 1, why: b('Le marché: à + le = **au**.', 'Le marché : à + le = **au**.') },
        { fr: 'Le soir, il joue aux cartes ___ un ami.', a: 2, why: b('Un ami is a person: **chez** un ami.', 'Un ami est une personne : **chez** un ami.') },
        { fr: 'Il achète des timbres ___ poste.', a: 0, why: b('La poste is a place, feminine: **à la** poste.', 'La poste est un lieu, au féminin : **à la** poste.') },
        { fr: 'Le jeudi, il va ___ cinéma.', a: 1 },
        { fr: 'Il répare un vélo ___ ses voisins.', a: 2, why: b('Ses voisins are people: **chez** ses voisins.', 'Ses voisins sont des personnes : **chez** ses voisins.') },
        { fr: 'Il attend sa sœur ___ gare.', a: 0 },
        { fr: 'Il boit un thé ___ café du coin.', a: 1 },
        { fr: 'À minuit, il rentre enfin ___ lui.', a: 2 },
      ],
      learn: b('The shop or the person? **À la** boulangerie, but **chez le** boulanger. **À la** pharmacie, but **chez le** pharmacien.', 'Le magasin ou la personne ? **À la** boulangerie, mais **chez le** boulanger. **À la** pharmacie, mais **chez le** pharmacien.'),
    },
    {
      kind: 'odd', prompt: b('Where are you going? Three words take the same little word. Which one does not?', 'Où allez-vous ? Trois mots prennent le même petit mot. Lequel est différent ?'),
      rounds: [
        { words: ['Portugal', 'Espagne', 'Italie', 'Grèce'], why: b('En Espagne, en Italie, en Grèce, but **au** Portugal.', 'En Espagne, en Italie, en Grèce, mais **au** Portugal.') },
        { words: ['Dakar', 'Mali', 'Bénin', 'Togo'], why: b('Dakar is a city: **à** Dakar. The others are countries: au Mali, au Bénin, au Togo.', 'Dakar est une ville : **à** Dakar. Les autres sont des pays : au Mali, au Bénin, au Togo.') },
        { words: ['bibliothèque', 'marché', 'cinéma', 'musée'], why: b('Au marché, au cinéma, au musée, but **à la** bibliothèque.', 'Au marché, au cinéma, au musée, mais **à la** bibliothèque.') },
        { words: ['Mexique', 'Belgique', 'France', 'Suisse'], why: b('All four end in -e, but le Mexique is masculine: **au** Mexique.', 'Les quatre finissent par -e, mais le Mexique est masculin : **au** Mexique.') },
      ],
      learn: b('In French, Cuba, Madagascar and Malta have no article, like cities. So they take **à**: **à** Cuba, **à** Madagascar, **à** Malte.', 'Cuba, Madagascar et Malte n’ont pas d’article, comme les villes. Alors, on dit **à** Cuba, **à** Madagascar, **à** Malte.'),
    },
    {
      kind: 'rewrite', prompt: b('Bérénice asks questions. Answer for Zacharie, with the place in brackets.', 'Bérénice pose des questions. Répondez à la place de Zacharie, avec le lieu entre parenthèses.'),
      rounds: [
        { from: 'Où vas-tu ce matin ? (la pharmacie)', start: 'Je vais', answers: ['à la pharmacie', 'à la pharmacie ce matin'], why: b('A place, feminine: **à la** pharmacie.', 'Un lieu, au féminin : **à la** pharmacie.') },
        { from: 'Et où vas-tu à midi ? (le dentiste)', start: 'Je vais', answers: ['chez le dentiste', 'chez le dentiste à midi'], why: b('A person: **chez** le dentiste.', 'Une personne : **chez** le dentiste.') },
        { from: 'Où est ton ami Ali ? (l’hôpital)', start: 'Il est', answers: ['à l’hôpital'], why: b('Before a vowel sound: **à l’**hôpital.', 'Devant un son de voyelle : **à l’**hôpital.') },
        { from: 'Où habite ta voisine, maintenant ? (le Maroc)', start: 'Elle habite', answers: ['au Maroc', 'au Maroc maintenant', 'maintenant au Maroc'], why: b('Le Maroc: à + le = **au**.', 'Le Maroc : à + le = **au**.') },
        { from: 'Où travaille son fils ? (la Suisse)', start: 'Il travaille', answers: ['en Suisse'], why: b('La Suisse is a feminine country: **en** Suisse.', 'La Suisse est un pays féminin : **en** Suisse.') },
      ],
      learn: b('In France, ask for **les toilettes**, in the plural: Où sont les toilettes ? In Québec and in Belgium, many people say **la toilette**.', 'En France, on dit **les toilettes**, au pluriel : Où sont les toilettes ? Au Québec et en Belgique, on entend souvent **la toilette**.'),
    },
    {
      kind: 'order', prompt: b('Zacharie explains his Friday. Build the sentence. One word is not needed.', 'Zacharie raconte son vendredi. Construisez la phrase. Un mot est en trop.'),
      words: ['Je', 'vais', 'à', 'pied', 'chez', 'le', 'médecin'], extra: ['au'], alt: [['Je', 'vais', 'chez', 'le', 'médecin', 'à', 'pied']], tr: 'I am walking to the doctor’s.',
      explain: b('Le médecin is a person: **chez le** médecin. On foot is **à pied**.', 'Le médecin est une personne : **chez le** médecin. Sans voiture ni bus, on va **à pied**.'),
      learn: b('How do you go there? You sit inside: **en** voiture, **en** bus, **en** train, **en** avion. Your legs do the work: **à** pied, **à** vélo.', 'Comment y aller ? On est à l’intérieur : **en** voiture, **en** bus, **en** train, **en** avion. Les jambes travaillent : **à** pied, **à** vélo.'),
    },
    {
      kind: 'talk', who: 'Bérénice', prompt: b('Two weeks later, Bérénice calls her brother. Answer for Zacharie.', 'Deux semaines après, Bérénice appelle son frère. Répondez à la place de Zacharie.'),
      scene: b('She has seen three countries this week. He has seen three shops, and he is exhausted.', 'Cette semaine, elle visite trois pays. Lui, il visite trois magasins, et il est très fatigué.'),
      turns: [
        { them: 'Salut Zacharie ! Moi, je suis à l’aéroport de Dakar. Et toi, où es-tu ?' },
        { say: ['Je suis à la boulangerie. Il y a dix personnes devant moi !', 'Je suis au boulangerie. Il y a dix personnes devant moi !', 'Je suis chez la boulangerie. Il y a dix personnes devant moi !'], why: b('A shop, feminine: **à la** boulangerie.', 'Un magasin, au féminin : **à la** boulangerie.') },
        { them: 'Et après, où vas-tu ?' },
        { say: ['Après, je vais chez monsieur Aziz, le coiffeur.', 'Après, je vais à monsieur Aziz, le coiffeur.', 'Après, je vais au monsieur Aziz, le coiffeur.'], why: b('A person: **chez** monsieur Aziz.', 'Une personne : **chez** monsieur Aziz.') },
        { them: 'Quelle vie ! Tu es libre dimanche ? J’ai deux billets de train pour Bruxelles.' },
        { say: ['Bruxelles ? En Belgique ? Mais c’est très loin !', 'Bruxelles ? Au Belgique ? Mais c’est très loin !', 'Bruxelles ? À Belgique ? Mais c’est très loin !'], why: b('La Belgique is a feminine country: **en** Belgique.', 'La Belgique est un pays féminin : **en** Belgique.') },
        { them: 'Mais non ! On part de la gare à 7 heures.' },
        { say: ['À 7 heures ? Mais à 7 heures, je suis dans mon lit !', 'À 7 heures ? Mais à 7 heures, je suis à mon lit !', 'À 7 heures ? Mais à 7 heures, je suis chez mon lit !'], why: b('He is inside his bed: **dans** mon lit.', 'Il est à l’intérieur du lit : **dans** mon lit.') },
        { them: 'Zacharie… Il y a des frites et du chocolat.' },
        { say: ['Bon, d’accord. Et le soir, je rentre chez moi !', 'Bon, d’accord. Et le soir, je rentre à chez moi !', 'Bon, d’accord. Et le soir, je rentre à moi !'], why: b('**Chez moi**, without à: at home.', '**Chez moi**, sans à : dans ma maison.') },
      ],
      learn: b('You never say « à chez moi »: je rentre **chez moi**. But de is possible: je viens **de chez moi**, elle habite **près de chez moi**.', 'On ne dit pas « à chez moi » : je rentre **chez moi**. Mais on peut mettre de : je viens **de chez moi**, elle habite **près de chez moi**.'),
    },
    {
      kind: 'hunt', look: 'letter', prompt: b('Surprise: Zacharie loves the trip! Find and correct the six mistakes in his postcard.', 'Surprise : Zacharie adore le voyage ! Trouvez et corrigez les six erreurs de sa carte postale.'),
      text: 'Chers parents,\n\nJe suis [[en]] Bruxelles avec Bérénice, et j’aime ça ! C’est ma première fois [[au]] Belgique.\n\nÀ midi, nous mangeons des frites [[à]] la rue, sous la pluie. L’après-midi, nous allons [[à la]] musée. Ce soir, nous dînons [[à]] Baudouin, un ami de Bérénice.\n\nLe mois prochain, elle travaille [[en]] États-Unis. Et vous savez quoi ? Je veux partir avec elle !\n\nBises,\nZacharie',
      errors: [
        { o: ['à', 'au', 'chez'], why: b('Bruxelles is a city: **à** Bruxelles.', 'Bruxelles est une ville : **à** Bruxelles.') },
        { o: ['en', 'à', 'aux'], why: b('La Belgique: a feminine country, **en** Belgique.', 'La Belgique : un pays féminin, **en** Belgique.') },
        { o: ['dans', 'en', 'chez'], why: b('In the street is **dans** la rue. « Être à la rue » means to be homeless.', 'On dit **dans** la rue. « Être à la rue », c’est ne pas avoir de maison.') },
        { o: ['au', 'en', 'à l’'], why: b('Le musée: à + le = **au** musée.', 'Le musée : à + le = **au** musée.') },
        { o: ['chez', 'au', 'en'], why: b('Baudouin is a person: **chez** Baudouin.', 'Baudouin est une personne : **chez** Baudouin.') },
        { o: ['aux', 'au', 'à'], why: b('Les États-Unis: à + les = **aux** États-Unis.', 'Les États-Unis : à + les = **aux** États-Unis.') },
      ],
      learn: b('In French, you are **dans** la rue, with houses on both sides, but **sur** la place and **sur** la route.', 'On marche **dans** la rue, entre les maisons, mais **sur** la place et **sur** la route.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Mes grands-parents habitent ___ Portugal.', options: ['au', 'en', 'à', 'aux'], point: b('Countries: en, au, aux', 'Les pays : en, au, aux'), why: b('Le Portugal is masculine: à + le = **au**.', 'Le Portugal est masculin : à + le = **au**.') },
      { task: 'gap', level: 'A1', fr: 'Ma fille apprend la musique ___ Genève.', options: ['à', 'en', 'au', 'chez'], point: b('Cities: à', 'Les villes : à'), why: b('Genève is a city: **à** Genève.', 'Genève est une ville : **à** Genève.') },
      { task: 'situation', level: 'A1', fr: 'Vous êtes dans un taxi. Vous allez prendre un train. Vous dites au chauffeur :', options: ['À la gare, s’il vous plaît.', 'Au gare, s’il vous plaît.', 'Chez la gare, s’il vous plaît.', 'À gare, s’il vous plaît.'], point: b('À la, à l’, au, aux', 'À la, à l’, au, aux'), why: b('La gare is feminine: **à la** gare.', 'La gare est un nom féminin : **à la** gare.') },
      { task: 'gap', level: 'A1', fr: 'J’ai mal aux dents. Demain, je vais ___ dentiste.', options: ['chez le', 'à la', 'en', 'dans le'], point: b('Chez + a person', 'Chez + une personne'), why: b('Le dentiste is a person: **chez le** dentiste.', 'Le dentiste est une personne : **chez le** dentiste.') },
      { task: 'error', level: 'A1', fr: '[[Le dimanche,]] [[Adèle déjeune]] [[à ses parents]] [[avec ses enfants]].', answer: 2, fix: 'chez ses parents', point: b('Chez + a person', 'Chez + une personne'), why: b('Ses parents are people: **chez** ses parents.', 'Ses parents sont des personnes : **chez** ses parents.') },
    ],
  },
};

export default drill;
