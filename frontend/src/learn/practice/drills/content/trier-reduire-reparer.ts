// B1 vocabulary, a workshop: waste, energy, climate, and the art of mending things.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'trier-reduire-reparer',
  memo: {
    title: b('Three verbs, and the words that go with them', 'Trois verbes, et les mots qui vont avec'),
    body: b(
      '**Trier**: put each thing in the right bin (le bac, la poubelle). **Réduire**: buy less, waste less. **Réparer**: give an object a second life.\n\n**Learn the pairs**: trier ses déchets, jeter à la poubelle, gaspiller la nourriture, éteindre la lumière, économiser l’énergie, polluer l’air.\n\n**-able** says what can be done: recyclable, réparable, réutilisable. Two traps: **jetable** is made to be thrown away, **durable** means made to last.',
      '**Trier** : mettre chaque chose dans le bon bac. **Réduire** : acheter moins, gaspiller moins. **Réparer** : donner une deuxième vie à un objet.\n\n**Apprenez les mots par deux** : trier ses déchets, jeter à la poubelle, gaspiller la nourriture, éteindre la lumière, économiser l’énergie, polluer l’air.\n\n**-able** dit ce qu’on peut faire : recyclable, réparable, réutilisable. Deux pièges : **jetable**, c’est fait pour être jeté ; **durable**, c’est fait pour durer.',
    ),
    table: {
      head: [b('Theme', 'Thème'), b('Words you need', 'Mots utiles')],
      rows: [
        [b('waste', 'les déchets'), 'le verre, le carton, les épluchures, un emballage, le compost'],
        [b('places', 'les lieux'), 'la déchetterie, la ressourcerie, le bac de tri'],
        [b('energy', 'l’énergie'), 'le chauffage, un panneau solaire, une éolienne'],
        [b('climate', 'le climat'), 'le réchauffement, la canicule, la sécheresse, une inondation'],
      ],
    },
    examples: [
      { fr: 'J’ai acheté un vélo **d’occasion**.', note: b('Second-hand. Québec also says usagé.', 'Il a déjà servi. Au Québec, on dit aussi usagé.') },
      { fr: '**Éteins** la lumière en sortant !', note: b('Standard French: éteindre. Fermer la lumière is everyday usage in Québec.', 'En français standard : éteindre. Fermer la lumière est courant au Québec.') },
      { fr: 'Mon aspirateur est **tombé en panne**.', note: b('It no longer works. You can jeter it, or faire réparer it.', 'Il ne marche plus. On peut le jeter, ou le faire réparer.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('A building in Lausanne starts a challenge: waste less for a month. First, its vocabulary.', 'Un immeuble de Lausanne se lance un défi : jeter moins pendant un mois. D’abord, le vocabulaire.'),
      pairs: [
        ['une ressourcerie', b('a shop selling donated, mended objects', 'on y répare et on y revend des objets donnés')],
        ['une déchetterie', b('a recycling centre', 'on y apporte les déchets trop gros pour la poubelle')],
        ['le gaspillage', b('using more than you need', 'le fait d’utiliser plus que nécessaire')],
        ['le compost', b('compost', 'des restes de légumes qui nourrissent la terre')],
        ['un emballage', b('packaging', 'le carton ou le plastique autour d’un produit')],
        ['le covoiturage', b('sharing a car for a trip', 'plusieurs personnes, un seul trajet, une seule voiture')],
        ['une éolienne', b('a wind turbine', 'elle transforme le vent en électricité')],
      ],
      learn: b('Big waste goes to **la déchetterie** in France and in Switzerland, to **l’écocentre** in Québec, to **le recyparc** in Belgium.', 'Les gros déchets vont à **la déchetterie** en France et en Suisse, à **l’écocentre** au Québec, au **recyparc** en Belgique.'),
    },
    {
      kind: 'categorize', prompt: b('Saturday morning, everybody sorts in the yard. Where does each thing go?', 'Samedi matin, tout le monde trie dans la cour. Où va chaque chose ?'),
      buckets: [b('glass', 'le verre'), b('paper and cardboard', 'le papier et le carton'), b('compost', 'le compost'), b('the ressourcerie', 'la ressourcerie')],
      items: [
        { text: 'une bouteille de vin vide', bucket: 0 }, { text: 'un pot de confiture vide', bucket: 0 },
        { text: 'un vieux journal', bucket: 1 }, { text: 'une enveloppe', bucket: 1 }, { text: 'une boîte à chaussures', bucket: 1 },
        { text: 'des épluchures de pommes', bucket: 2 }, { text: 'du marc de café', bucket: 2 }, { text: 'une fleur fanée', bucket: 2 },
        { text: 'un vélo qui roule encore', bucket: 3 }, { text: 'une lampe qui marche', bucket: 3 }, { text: 'une chaise en bon état', bucket: 3 },
      ],
      explain: b('**Les épluchures**: the skin of fruit and vegetables. **Le marc de café**: what is left when the coffee is made. What still works can be given.', '**Les épluchures** : la peau des fruits et des légumes. **Le marc de café** : ce qui reste quand le café est fait. Ce qui marche encore se donne.'),
      learn: b('**Du verre** is the material, **un verre** is for drinking. A trap: **un verre** cassé does not go with the bottles, it is not the same glass.', '**Du verre**, c’est la matière ; **un verre**, c’est pour boire. Un piège : **un verre** cassé ne va pas avec les bouteilles, sa matière est différente.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('Mme Genoud, on the third floor, has put up the rules. Choose the right words.', 'Mme Genoud, du troisième étage, a affiché les règles. Choisissez les bons mots.'),
      text: 'LE DÉFI DE L’IMMEUBLE\n\nEn mars, un seul sac-poubelle par semaine et par appartement !\n\n1. Pensez à ___ vos déchets : le verre, le papier et le reste.\n\n2. Gardez vos ___ de légumes : le compost est au fond de la cour.\n\n3. Achetez les pâtes et le riz en vrac, sans ___.\n\n4. Dites non aux couverts ___ : une fourchette en métal se lave en dix secondes.\n\n5. ___ la lumière quand vous sortez de la cave.\n\n6. Votre bouilloire est en panne ? Faites-la ___ !',
      gaps: [
        { a: 'trier', o: ['trier', 'tirer', 'tricher'], why: b('**Trier**: to sort. Tirer is to pull, tricher is to cheat.', '**Trier** : séparer selon la matière. Tirer une porte, c’est l’ouvrir vers soi. Tricher, c’est ne pas respecter les règles.') },
        { a: 'épluchures', o: ['épluchures', 'écorces', 'miettes'], why: b('**Les épluchures** come from vegetables and fruit. A tree has une écorce, and so does an orange. Les miettes come from bread.', '**Les épluchures** viennent des légumes et des fruits. L’arbre a une écorce, l’orange aussi. Les miettes viennent du pain.') },
        { a: 'emballage', o: ['emballage', 'embarquement', 'embouteillage'], why: b('**En vrac**, sans **emballage**: you bring your own jar. Un embouteillage is a traffic jam.', '**En vrac**, sans **emballage** : on apporte son bocal. Un embouteillage, ce sont des voitures arrêtées.') },
        { a: 'jetables', o: ['jetables', 'durables', 'lavables'], why: b('The metal fork is washed and used again. The others are thrown away: **jetables**.', 'La fourchette en métal se lave et sert encore. Les autres se jettent : elles sont **jetables**.') },
        { a: 'Éteignez', o: ['Éteignez', 'Étendez', 'Atteignez'], why: b('**Éteindre** la lumière: to switch it off. You étend the washing, you atteint a goal.', '**Éteindre** la lumière, le contraire d’allumer. On étend le linge, on atteint un but.') },
        { a: 'réparer', o: ['réparer', 'séparer', 'repérer'], why: b('It is broken: have it mended, **faites-la réparer**. Repérer is to spot.', 'Elle ne marche plus : **faites-la réparer**. Repérer, c’est remarquer.') },
      ],
      learn: b('**En vrac**: sold loose, with no packaging: du riz **en vrac**. It also means in a mess: mes papiers sont **en vrac** sur la table.', '**En vrac** : sans emballage. J’achète le riz **en vrac**. Cela veut dire aussi « en désordre » : mes papiers sont **en vrac** sur la table.'),
    },
    {
      kind: 'odd', prompt: b('Three words go together. Which one does not?', 'Trois mots vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['le charbon', 'le vent', 'le soleil', 'l’eau des rivières'], why: b('The other three give renewable energy: **une énergie renouvelable**. Coal pollutes and will run out.', 'Les trois autres donnent une **énergie renouvelable**. Le charbon pollue, et un jour il n’y en aura plus.') },
        { words: ['jetable', 'réparable', 'réutilisable', 'lavable'], why: b('The other three help you keep an object. **Jetable**: you use it once.', 'Avec les trois autres, on garde l’objet. **Jetable** : on l’utilise une seule fois.') },
        { words: ['le covoiturage', 'la sécheresse', 'la canicule', 'l’inondation'], why: b('Drought, heatwave, flood: three disasters. **Le covoiturage** is a solution.', 'Pas assez d’eau, trop de chaleur, trop d’eau : trois catastrophes. **Le covoiturage** est une solution.') },
        { words: ['gaspiller', 'économiser', 'réduire', 'réutiliser'], why: b('**Gaspiller** is to waste. The other three help you waste less.', '**Gaspiller**, c’est utiliser pour rien. Les trois autres font le contraire.') },
      ],
      learn: b('**La canicule**, a heatwave, comes from the Latin for little dog: a name of Sirius, the star of the hottest weeks of summer.', '**La canicule** vient du latin « petite chienne » : c’était un nom de Sirius, l’étoile des semaines les plus chaudes de l’été.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Mme Genoud watches the neighbours. Do they save or waste?', 'Mme Genoud observe les voisins. Économie ou gaspillage ?'), choices: [b('they save', 'on économise'), b('they waste', 'on gaspille')],
      items: [
        { fr: 'Il chauffe son salon, fenêtre ouverte.', a: 1 },
        { fr: 'Elle éteint son ordinateur tous les soirs.', a: 0, why: b('**Éteindre**: to switch off. The opposite is **allumer**.', '**Éteindre** est le contraire d’**allumer**.') },
        { fr: 'Ils finissent les restes le lendemain midi.', a: 0, why: b('**Les restes**: what is left of a meal.', '**Les restes** : ce qu’on n’a pas mangé au repas d’avant.') },
        { fr: 'Elle change de téléphone tous les six mois.', a: 1 },
        { fr: 'Il laisse couler l’eau pendant qu’il se rase.', a: 1, why: b('**Laisser couler**: to leave the tap running.', '**Laisser couler** l’eau : ne pas fermer le robinet.') },
        { fr: 'Elle fait réparer ses bottes chez le cordonnier.', a: 0, why: b('**Le cordonnier** mends shoes.', '**Le cordonnier** répare les chaussures.') },
        { fr: 'Ils jettent la moitié du pain chaque dimanche.', a: 1 },
        { fr: 'Il prend une douche rapide au lieu d’un bain.', a: 0 },
        { fr: 'La lampe du couloir reste allumée jour et nuit.', a: 1 },
        { fr: 'Elle partage sa voiture avec trois collègues.', a: 0, why: b('This is **le covoiturage**.', 'C’est **le covoiturage**.') },
        { fr: 'Ils baissent le chauffage avant de partir en vacances.', a: 0, why: b('**Baisser** le chauffage: to turn it down.', '**Baisser** le chauffage : le mettre moins fort.') },
      ],
      learn: b('**Gaspiller** is not only for food: on **gaspille** son argent, son temps, et même son talent.', '**Gaspiller** ne se dit pas seulement de la nourriture : on **gaspille** son argent, son temps, et même son talent.'),
    },
    {
      kind: 'talk', who: 'Gérald', prompt: b('Rokia takes her toaster to the Repair Café. Answer for her.', 'Rokia apporte son grille-pain au Repair Café. Répondez à sa place.'),
      scene: b('Gérald, a volunteer, mends things for free on Saturdays. Rokia hates throwing things away.', 'Gérald, bénévole, répare gratuitement les objets le samedi. Rokia déteste jeter.'),
      turns: [
        { them: 'Bonjour ! Alors, qu’est-ce qui ne va pas ?' },
        { say: ['C’est mon grille-pain : il est en panne.', 'C’est mon grille-pain : il est en peine.', 'C’est mon grille-pain : il est en pente.'], why: b('A machine that no longer works is **en panne**. La peine is sorrow, une pente is a slope.', 'Une machine qui ne marche plus est **en panne**. La peine, c’est la tristesse. Une route qui monte ou descend est en pente.') },
        { them: 'Vous ne l’avez pas jeté, bravo ! Il a quel âge ?' },
        { say: ['Vingt ans. À l’époque, on faisait des appareils durables.', 'Vingt ans. À l’époque, on faisait des appareils jetables.', 'Vingt ans. À l’époque, on faisait des appareils gaspillés.'], why: b('It has lasted twenty years: it is **durable**.', 'Il a duré vingt ans : il est **durable**.') },
        { them: 'C’est vrai ! Regardez : ce fil a brûlé. Je le change ?' },
        { say: ['Oui ! Je préfère réparer mon grille-pain plutôt que d’en acheter un neuf.', 'Oui ! Je préfère repérer mon grille-pain plutôt que d’en acheter un neuf.', 'Oui ! Je préfère séparer mon grille-pain plutôt que d’en acheter un neuf.'], why: b('**Réparer**: to mend. **Neuf**: just made, never used.', '**Réparer** : remettre en état. **Neuf** : qui n’a jamais servi.') },
        { them: 'Et voilà, il chauffe ! Vous cherchez autre chose ?' },
        { say: ['Oui, une lampe d’occasion, pour mon salon.', 'Oui, une lampe de deux mains, pour mon salon.', 'Oui, une lampe d’opportunité, pour mon salon.'], why: b('Second-hand: **d’occasion**, or **de seconde main**.', 'Qui a déjà servi : **d’occasion**, ou **de seconde main**.') },
        { them: 'Il y en a une là-bas, à cinq francs. Vous voulez un sac ?' },
        { say: ['Non merci, j’ai toujours un sac réutilisable sur moi.', 'Non merci, j’ai toujours un sac jetable sur moi.', 'Non merci, j’ai toujours un sac polluant sur moi.'], why: b('Rokia hates waste: her bag can be used again, it is **réutilisable**.', 'Rokia déteste le gaspillage : son sac peut servir encore, il est **réutilisable**.') },
      ],
      learn: b('**En panne** is for machines: l’ascenseur est **en panne**. People can use it too: je suis **en panne d’idées**, I have run out of ideas.', '**En panne** se dit des machines : l’ascenseur est **en panne**. Et parfois des gens : je suis **en panne d’idées**, je n’en trouve plus.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with the exact word. Its first letters are given.', 'Dites-le avec le mot précis. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Elle **met** ses déchets **dans des bacs différents**. (tr…)', start: 'Elle', answers: ['trie ses déchets'], why: b('**Trier**: je trie, tu tries, elle **trie**.', '**Trier** : je trie, tu tries, elle **trie**.') },
        { from: 'Ils **jettent** beaucoup de nourriture **pour rien**. (gasp…)', start: 'Ils', answers: ['gaspillent beaucoup de nourriture'], why: b('**Gaspiller**: to waste. The noun is **le gaspillage**.', '**Gaspiller** : utiliser ou jeter pour rien. Le nom est **le gaspillage**.') },
        { from: 'J’ai trouvé un canapé **qui n’est pas neuf**. (d’occ…)', start: 'J’ai trouvé un canapé', answers: ['d’occasion'], why: b('**D’occasion** never changes: des meubles **d’occasion**.', '**D’occasion** ne change jamais : des meubles **d’occasion**.') },
        { from: 'Cette usine **salit** la rivière. (poll…)', start: 'Cette usine', answers: ['pollue la rivière'], why: b('**Polluer**: the noun is **la pollution**.', '**Polluer** : le nom est **la pollution**.') },
      ],
      learn: b('**Neuf** is what has just been made, **nouveau** is what is new for you: ma **nouvelle** voiture n’est pas **neuve**, je l’ai achetée d’occasion.', '**Neuf** : qui n’a jamais servi. **Nouveau** : qui est nouveau pour moi. Ma **nouvelle** voiture n’est pas **neuve**, je l’ai achetée d’occasion.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('The month is over: Mme Genoud gives the results. Complete her email. Two words are not needed.', 'Le mois est terminé : Mme Genoud annonce les résultats. Complétez son mail. Deux mots sont en trop.'),
      text: 'Objet : notre défi de mars\n\nChères voisines, chers voisins,\n\nVoici le ___ de notre défi : 61 sacs au lieu de 140 !\n\nBravo à Rokia, qui a sauvé un grille-pain de vingt ans et meublé son salon à la ___.\n\nBravo à la famille Rossier. Le ___ marche très bien : quatre voisins, une seule voiture !\n\nUn mot pour Emil, du quatrième. Zéro sac en un mois : quelle surprise ! Nous avons compris hier. Il apportait tous ses ___ au bureau.\n\nEt après ? J’ai demandé à la régie des ___ solaires pour le toit, car le ___ climatique ne va pas nous attendre.\n\nEnfin, stop au ___ : il reste du gâteau de la fête dans le frigo de la buanderie. Servez-vous !\n\nÉdith Genoud',
      bank: ['chauffage', 'embouteillage'],
      gaps: [
        { a: 'bilan', why: b('**Le bilan**: the results, once everything is over.', '**Le bilan** : les résultats, quand tout est terminé.') },
        { a: 'ressourcerie', why: b('She found second-hand furniture at **la ressourcerie**.', 'On trouve des meubles d’occasion à **la ressourcerie**.') },
        { a: 'covoiturage', why: b('Four people in one car: **le covoiturage**.', 'Quatre personnes dans une seule voiture : **le covoiturage**.') },
        { a: 'déchets', why: b('No bag at home: **ses déchets** were at the office.', 'Pas de sac à la maison : **ses déchets** étaient au bureau.') },
        { a: 'panneaux', why: b('**Des panneaux solaires** turn the sun into electricity.', '**Des panneaux solaires** transforment le soleil en électricité.') },
        { a: 'réchauffement', why: b('**Le réchauffement climatique**: the climate is getting warmer. Le chauffage heats the house.', '**Le réchauffement climatique** : la planète devient plus chaude. Le chauffage, lui, chauffe la maison.') },
        { a: 'gaspillage', why: b('There is cake left: to throw it away would be **du gaspillage**.', 'Il reste du gâteau : le jeter, ce serait **du gaspillage**.') },
      ],
      learn: b('In French-speaking Switzerland, **la régie** manages the building. In France, tenants write to **l’agence**, or to the owner.', 'En Suisse romande, c’est **la régie** qui gère l’immeuble. En France, le locataire écrit à **l’agence** ou au propriétaire.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Il n’a pas plu depuis trois mois : à cause de la ___, la rivière est presque vide.', options: ['sécheresse', 'tempête', 'inondation', 'neige'], point: b('Climate words', 'Les mots du climat'), why: b('A long time without rain: **la sécheresse**.', 'Une longue période sans pluie : **la sécheresse**.') },
      { task: 'same', level: 'B1', fr: 'En été, la commune demande aux habitants **de ne pas gaspiller** l’eau.', options: ['d’économiser', 'de verser', 'de polluer', 'de vendre'], point: b('Save and waste', 'Économiser et gaspiller'), why: b('Not to waste is to save: **économiser**.', 'Ne pas gaspiller, c’est **économiser**.') },
      { task: 'gap', level: 'B1', fr: 'Ce rasoir est ___ : après deux ou trois jours, on le met à la poubelle.', options: ['jetable', 'réparable', 'durable', 'rentable'], point: b('Adjectives in -able', 'Les adjectifs en -able'), why: b('**Jetable**: made to be thrown away. Durable means that it lasts.', '**Jetable** : fait pour être jeté. Durable veut dire qui dure.') },
      { task: 'situation', level: 'B1', fr: 'Votre machine à café ne marche plus, mais vous voulez la garder. Vous demandez au vendeur :', options: ['Est-ce qu’elle est réparable ?', 'Est-ce qu’elle est jetable ?', 'Est-ce qu’elle est renouvelable ?', 'Est-ce qu’elle est consommable ?'], point: b('Adjectives in -able', 'Les adjectifs en -able'), why: b('You want to know if someone can mend it: **réparable**.', 'Vous voulez savoir si on peut la réparer : **réparable**.') },
      { task: 'same', level: 'B1', fr: 'Pour l’anniversaire de sa fille, il a trouvé une poussette de poupée **de seconde main**.', options: ['d’occasion', 'faite à la main', 'à deux places', 'en promotion'], point: b('New or used', 'Le neuf et l’occasion'), why: b('**De seconde main** and **d’occasion**: which has already been used.', '**De seconde main** et **d’occasion** : qui a déjà servi.') },
    ],
  },
};

export default drill;
