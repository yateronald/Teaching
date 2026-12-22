// A2 vocabulary, a story: Yacine cooks his grandmother's chakchouka, from the recipe card to the table.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'la-recette',
  memo: {
    title: b('Reading a recipe', 'Lire une recette'),
    body: b(
      'After a quantity, use **de**: 200 grammes **de** farine, un litre **de** lait, une gousse **d’**ail (a clove of garlic), une pincée **de** sel (a pinch).\n\n**Une cuillère à café** is a teaspoon. **Une cuillère à soupe** is a tablespoon: three times more!\n\nA person **cuisine**, but food **cuit**. To cook something: **faire cuire** des légumes, **à feu doux** (on a low heat) or **à feu vif** (on a high heat).',
      'Après une quantité, on met **de** : 200 grammes **de** farine, un litre **de** lait, une gousse **d’**ail, une pincée **de** sel (entre deux doigts).\n\n**Une cuillère à café** est petite. **Une cuillère à soupe** est trois fois plus grande !\n\nUne personne **cuisine**, mais un aliment **cuit**. On dit donc : **faire cuire** des légumes, **à feu doux** (la chaleur est faible) ou **à feu vif** (la chaleur est forte).',
    ),
    table: {
      head: [b('In the recipe', 'Dans la recette'), b('What you do', 'Ce que vous faites')],
      rows: [
        ['éplucher', b('to peel', 'enlever la peau')],
        ['couper', b('to cut, with a knife', 'faire des morceaux, avec un couteau')],
        ['ajouter', b('to add', 'mettre une chose en plus')],
        ['mélanger', b('to mix', 'mettre ensemble et tourner')],
        ['goûter', b('to taste', 'manger un tout petit peu, pour essayer')],
        ['faire bouillir', b('to boil', 'faire chauffer l’eau à 100 degrés')],
      ],
    },
    examples: [
      { fr: 'Ajoutez **une pincée de** sel.', note: b('A quantity + de.', 'Une quantité + de.') },
      { fr: '**Faites cuire** le riz dix minutes.', note: b('You make it cook: faire + cuire.', 'Faire + cuire : le riz cuit, et vous, vous attendez.') },
      { fr: 'C’est **piquant** !', note: b('It is hot, because of the chilli. Chaud is for the temperature.', 'C’est à cause du piment. Chaud, c’est pour la température.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'page', title: b('Grandmother Baya’s chakchouka', 'La chakchouka de mamie Baya'),
      prompt: b('In Paris, Yacine is cooking for his boss tonight. He takes out his grandmother’s card, but some words are gone. Find them.', 'À Paris, Yacine cuisine ce soir pour sa directrice. Il sort la fiche de sa grand-mère, mais des mots sont effacés. Retrouvez-les.'),
      text: 'Pour quatre personnes\n\n600 ___ de tomates\n\nDeux poivrons rouges, un oignon et trois ___ d’ail\n\nDeux cuillères à soupe d’___ d’olive\n\nUne ___ à café de harissa\n\nUne ___ de sel\n\nQuatre œufs\n\nPréparation : vingt minutes. ___ : vingt-cinq minutes.',
      gaps: [
        { a: 'grammes', o: ['grammes', 'litres', 'kilos'], why: b('Tomatoes are weighed, and 600 kilos is a lot for four people!', 'On pèse les tomates, et 600 kilos, c’est beaucoup pour quatre personnes !') },
        { a: 'gousses', o: ['gousses', 'clous', 'bouteilles'], why: b('**Une gousse** d’ail: one clove of garlic. The spice called clove is **un clou** de girofle.', '**Une gousse** d’ail est une petite partie de la tête d’ail. **Un clou** de girofle est une épice.') },
        { a: 'huile', o: ['huile', 'eau', 'œuf'], why: b('It is made from olives: **l’huile** d’olive.', 'On la fait avec des olives : **l’huile** d’olive.') },
        { a: 'cuillère', o: ['cuillère', 'fourchette', 'assiette'], why: b('**Une cuillère à café**: a teaspoon. Remember this one, the evening depends on it.', '**Une cuillère à café** : une petite cuillère. Retenez bien ce mot, la soirée en dépend.') },
        { a: 'pincée', o: ['pincée', 'gousse', 'tranche'], why: b('**Une pincée** de sel: what you take between two fingers.', '**Une pincée** de sel : ce qu’on prend entre deux doigts.') },
        { a: 'Cuisson', o: ['Cuisson', 'Cuisine', 'Cuisinière'], why: b('**La cuisson**: the time on the heat. La cuisine is the room, la cuisinière is the stove.', '**La cuisson** : le temps sur le feu. La cuisine est la pièce, la cuisinière est l’appareil.') },
      ],
      learn: b('In a recipe, **c. à s.** is short for cuillère à soupe and **c. à c.** for cuillère à café.', 'Dans une recette, **c. à s.** veut dire cuillère à soupe et **c. à c.** veut dire cuillère à café.'),
    },
    {
      kind: 'match', prompt: b('Yacine opens the cupboards. What is each thing for?', 'Yacine ouvre les placards. À quoi sert chaque objet ?'),
      pairs: [
        ['la poêle', b('the frying pan', 'on y fait cuire une omelette')],
        ['la casserole', b('the saucepan', 'on y fait bouillir de l’eau')],
        ['la planche', b('the chopping board', 'on coupe les légumes dessus')],
        ['le saladier', b('the salad bowl', 'on y mélange la salade')],
        ['la passoire', b('the colander', 'on y verse les pâtes et l’eau s’en va')],
        ['le four', b('the oven', 'on y fait cuire un gâteau')],
      ],
      learn: b('**La poêle** is for cooking, **le poêle** heats the house. Same sound, « pwal », but the article changes everything.', '**La poêle** sert à cuisiner, **le poêle** chauffe la maison. Le son est le même, mais l’article change tout.'),
    },
    {
      kind: 'rank', prompt: b('The back of the card is wet too! Put the steps in order.', 'Le dos de la fiche est mouillé aussi ! Remettez les étapes dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Épluchez l’oignon et l’ail.', tr: 'Peel the onion and the garlic.' },
        { fr: 'Coupez-les en petits morceaux.', tr: 'Cut them into small pieces.' },
        { fr: 'Faites-les revenir dans l’huile chaude.', tr: 'Brown them gently in the hot oil.' },
        { fr: 'Ajoutez les tomates et les poivrons, et laissez cuire vingt minutes.', tr: 'Add the tomatoes and the peppers, and leave to cook for twenty minutes.' },
        { fr: 'Cassez les œufs dans la sauce et attendez cinq minutes.', tr: 'Break the eggs into the sauce and wait five minutes.' },
        { fr: 'Servez tout de suite, avec du pain.', tr: 'Serve at once, with bread.' },
      ],
      why: b('You peel before you cut, and the eggs need a sauce that is already hot.', 'On épluche avant de couper, et les œufs ont besoin d’une sauce déjà chaude.'),
      learn: b('**Faire revenir** un oignon: to brown it a little in hot oil or butter. Nobody is coming back!', '**Faire revenir** un oignon : le faire dorer un peu dans l’huile ou le beurre chaud, avant d’ajouter le reste. Il n’est pas parti !'),
    },
    {
      kind: 'order', prompt: b('Yacine asks his sister for advice. Build her answer. One word is not needed.', 'Yacine demande un conseil à sa sœur. Construisez sa réponse. Un mot est en trop.'),
      words: ['Fais', 'cuire', 'les', 'légumes', 'à', 'feu', 'doux'], extra: ['cuisine'], alt: [['Fais', 'cuire', 'à', 'feu', 'doux', 'les', 'légumes'], ['à', 'feu', 'doux', 'Fais', 'cuire', 'les', 'légumes']], tr: 'Cook the vegetables on a low heat.',
      explain: b('A person **cuisine**, but vegetables **cuisent**. After « fais », you need the infinitive: fais **cuire** les légumes.', 'Une personne **cuisine**, mais les légumes **cuisent**. Après « fais », il faut l’infinitif : fais **cuire** les légumes.'),
      learn: b('**Cuit** is cooked, **cru** is raw. In a restaurant, your steak can be **saignant**, **à point** or **bien cuit**.', '**Cuit** est le contraire de **cru**. Au restaurant, on demande un steak **saignant**, **à point** ou **bien cuit**.'),
    },
    {
      kind: 'talk', who: 'Mamie Baya', prompt: b('His grandmother calls from Tunis to check. Answer for Yacine.', 'Sa grand-mère appelle de Tunis pour vérifier. Répondez à la place de Yacine.'),
      scene: b('The sauce is on the heat. Everything is under control, or almost.', 'La sauce est sur le feu. Tout va bien, ou presque.'),
      turns: [
        { them: 'Alors, mon petit ! Tu as bien épluché l’oignon ?' },
        { say: ['Oui, et je l’ai coupé en petits morceaux.', 'Oui, et je l’ai cassé en petits morceaux.', 'Oui, et je l’ai mélangé en petits morceaux.'], why: b('With a knife, the verb is **couper**. Casser is for an egg or a glass.', 'Avec un couteau, on **coupe**. On casse un œuf ou un verre.') },
        { them: 'Très bien. Et la sauce, elle cuit dans quoi ?' },
        { say: ['Dans une grande poêle.', 'Dans une grande passoire.', 'Dans une grande planche.'], why: b('**La poêle** goes on the heat. La passoire has holes!', '**La poêle** va sur le feu. La passoire a des trous !') },
        { them: 'Le feu n’est pas trop fort ?' },
        { say: ['Non, ça cuit à feu doux.', 'Non, ça cuit à feu calme.', 'Non, ça cuit à feu mou.'], why: b('A low heat is **un feu doux**. A high heat is un feu vif.', 'Quand le feu est faible, on dit **à feu doux**. Le contraire est à feu vif.') },
        { them: 'Parfait. Et ma harissa ? Une cuillère à café, pas plus !' },
        { say: ['Aïe ! J’ai mis une cuillère à soupe.', 'Aïe ! J’ai mis une petite cuillère.', 'Aïe ! J’ai mis une pincée.'], why: b('« Aïe ! »: he has put too much in. **Une cuillère à soupe** is three times bigger than une cuillère à café.', '« Aïe ! » : il en a mis trop. **Une cuillère à soupe** est trois fois plus grande qu’une cuillère à café.') },
        { them: 'Oh là là ! Vite, ajoute des tomates, et goûte !' },
        { say: ['Je goûte… C’est encore très épicé !', 'Je goûte… C’est encore très sucré !', 'Je goûte… C’est encore très fade !'], why: b('Harissa is made with chilli: the sauce is **épicée**. Fade means without any taste.', 'Baya fait sa harissa avec du piment : la sauce est **épicée**. Fade veut dire sans goût.') },
      ],
      learn: b('In Québec, a teaspoon is **une cuillère à thé**. In France, it is **une cuillère à café**. The size is the same.', 'Au Québec, on dit **une cuillère à thé**. En France, on dit **une cuillère à café**. La taille est la même.'),
    },
    {
      kind: 'rewrite', prompt: b('Grandmother Baya speaks fast. Write each piece of advice with one exact verb. Its first letters are given.', 'Mamie Baya parle vite. Écrivez chaque conseil avec un seul verbe précis. Ses premières lettres sont données.'),
      rounds: [
        { from: '**Enlève la peau de** l’ail. (épl…)', answers: ['Épluche l’ail'], why: b('**Éplucher**: to take the skin off.', '**Éplucher** : enlever la peau.') },
        { from: '**Mets** un peu de sucre **en plus**. (aj…)', answers: ['Ajoute un peu de sucre', 'Ajoute un peu de sucre en plus'], why: b('**Ajouter**: to put something in as well.', '**Ajouter** : mettre une chose en plus.') },
        { from: '**Mets ensemble** la sauce et les légumes, **et tourne**. (mél…)', answers: ['Mélange la sauce et les légumes', 'Mélange la sauce avec les légumes'], why: b('**Mélanger**: to mix.', '**Mélanger** : mettre ensemble et tourner.') },
        { from: '**Mange un tout petit peu de** sauce, pour voir. (goû…)', answers: ['Goûte la sauce', 'Goûte la sauce, pour voir', 'Goûte un peu de sauce', 'Goûte un peu de sauce, pour voir', 'Goûte un peu la sauce', 'Goûte un peu la sauce, pour voir', 'Goûte un tout petit peu de sauce', 'Goûte un tout petit peu de sauce, pour voir', 'Goûte à la sauce', 'Goûte à la sauce, pour voir'], why: b('**Goûter**: to taste.', '**Goûter** : manger ou boire un peu, pour connaître le goût.') },
      ],
      learn: b('A written recipe says **coupez** or **couper**: both are orders. A friend says **coupe**.', 'Une recette écrite dit **coupez** ou **couper** : les deux donnent un ordre. Un ami vous dira **coupe**.'),
    },
    {
      kind: 'odd', prompt: b('While the sauce gets milder, Yacine tidies the kitchen. Which word is not in its place?', 'Pendant que la sauce s’adoucit, Yacine range la cuisine. Quel mot n’est pas à sa place ?'),
      rounds: [
        { words: ['le dessert', 'le couteau', 'la cuillère', 'la fourchette'], why: b('The other three are **les couverts**, the cutlery. You eat le dessert.', 'Les trois autres sont **les couverts**. Le dessert, on le mange.') },
        { words: ['cru', 'sucré', 'salé', 'amer'], why: b('The other three are tastes. **Cru**: not cooked.', 'Les trois autres sont des goûts. **Cru** : qui n’est pas cuit.') },
        { words: ['bouillir', 'éplucher', 'couper', 'râper'], why: b('The other three are done by hand, without heat. **Râper**: to grate, for example cheese.', 'Les trois autres se font à la main, sans feu. On **râpe** le fromage ou les carottes.') },
      ],
      learn: b('English « hot » is two words in French: **chaud** for the temperature, **épicé** or **piquant** for the chilli.', '**Chaud**, c’est la température. **Épicé** ou **piquant**, c’est le piment. Un plat froid peut donc être très piquant !'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('And the dinner? Complete Yacine’s email to his grandmother. Two words are not needed.', 'Et le dîner ? Complétez le mail de Yacine à sa grand-mère. Deux mots sont en trop.'),
      text: 'Objet : ma directrice et ta chakchouka\n\nChère mamie,\n\nHier soir, mes trois invités ont mangé, puis ils ont bu, bu et encore bu : ta sauce était très, très ___ ! J’ai coupé des ___ de pain et j’ai apporté un grand bol de yaourt.\n\nEt après, silence… Ma directrice a demandé la ___ ! Elle voudrait aussi un petit ___ de ta harissa.\n\nEn ___, j’ai servi des oranges avec quelques ___ d’eau de fleur d’oranger, comme toi.\n\nMaintenant, je te laisse : je dois faire la ___, et il y a beaucoup d’assiettes !\n\nTon petit Yacine',
      bank: ['ordonnance', 'couteau'],
      gaps: [
        { a: 'piquante', why: b('The guests drink a lot: the sauce is **piquante**.', 'Les invités boivent beaucoup : la sauce est **piquante**.') },
        { a: 'tranches', why: b('Bread is cut into **tranches**: slices.', 'On coupe le pain en **tranches**.') },
        { a: 'recette', why: b('She wants to cook it at home: she needs **la recette**. Une ordonnance comes from a doctor.', 'Elle veut faire ce plat chez elle : il lui faut **la recette**. Une ordonnance vient du médecin.') },
        { a: 'pot', why: b('**Un pot** de confiture, de miel, de yaourt: a jar or a small container.', '**Un pot** : on y garde aussi la confiture, le miel ou le yaourt.') },
        { a: 'dessert', why: b('At the end of the meal: **en dessert**.', 'À la fin du repas : **en dessert**.') },
        { a: 'gouttes', why: b('A very small quantity of liquid: **quelques gouttes**.', 'Une toute petite quantité de liquide : **quelques gouttes**.') },
        { a: 'vaisselle', why: b('**Faire la vaisselle**: to wash the dishes.', '**Faire la vaisselle** : laver les assiettes et les verres.') },
      ],
      learn: b('In French, **l’entrée** is the starter, not the main dish. Then come **le plat principal** and **le dessert**.', 'Un repas complet : **l’entrée**, puis **le plat principal**, puis **le dessert**. Avec l’entrée, on « entre » dans le repas.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Je voudrais quatre ___ de jambon, s’il vous plaît.', options: ['tranches', 'gouttes', 'litres', 'gousses'], point: b('Quantities', 'Les quantités'), why: b('Ham is cut into **tranches**: slices.', 'Le jambon se coupe en **tranches**.') },
      { task: 'gap', level: 'A2', fr: 'Quand l’eau commence à ___, mettez les pâtes dans la casserole.', options: ['bouillir', 'éplucher', 'goûter', 'cuisiner'], point: b('Cooking verbs', 'Les verbes de la cuisine'), why: b('Water **bout** at 100 degrees: bouillir.', 'À 100 degrés, l’eau **bout** : c’est le verbe bouillir.') },
      { task: 'same', level: 'A2', fr: 'Attention, cette soupe est très **piquante** !', options: ['épicée', 'chaude', 'salée', 'sucrée'], point: b('Words for taste', 'Les mots du goût'), why: b('**Piquant** and **épicé**: with chilli. Chaud is for the temperature.', '**Piquant** et **épicé** : avec du piment. Chaud, c’est pour la température.') },
      { task: 'situation', level: 'A2', fr: 'Chez des amis, vous mangez un gâteau délicieux. Vous voulez faire le même chez vous. Vous dites :', options: ['Tu peux me donner la recette ?', 'Tu peux me donner l’ordonnance ?', 'Tu peux me donner la cuisine ?', 'Tu peux me donner la commande ?'], point: b('Asking for a recipe', 'Demander une recette'), why: b('**La recette** tells you how to make a dish.', '**La recette** explique comment faire un plat.') },
      { task: 'error', level: 'A2', fr: '[[Pour ce gâteau,]] [[il faut]] [[trois œufs]] [[et 200 grammes du beurre]].', answer: 3, fix: 'et 200 grammes de beurre', point: b('Quantity + de', 'Quantité + de'), why: b('After a quantity: **de**. 200 grammes **de** beurre.', 'Après une quantité : **de**. 200 grammes **de** beurre.') },
    ],
  },
};

export default drill;
