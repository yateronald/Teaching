// A1 vocabulary, a story: Malik waits in a café in Rennes, orders, and waits again.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'au-cafe',
  memo: {
    title: b('Order, eat, pay', 'Commander, manger, payer'),
    body: b(
      '**To order**: say hello, then **Je voudrais** un thé, s’il vous plaît. In a café, **Je vais prendre** un thé is natural too.\n\n**To drink**: in France, un café is a small, strong coffee. With hot milk, ask for **un café crème**. Water from the tap is **une carafe d’eau**.\n\n**To eat**: une tartine (bread and butter), un croque-monsieur (hot, with ham and cheese), une part de tarte.\n\n**To pay**: ask for **l’addition**. You pay **par carte** or **en espèces**. **La monnaie** is the small money you get back, **le pourboire** is the money you leave.\n\nYou say **avoir** faim, **avoir** soif.',
      '**Pour commander** : dites bonjour, puis **Je voudrais** un thé, s’il vous plaît. Au café, **Je vais prendre** un thé est naturel aussi.\n\n**À boire** : en France, un café est petit et fort. Avec du lait chaud, demandez **un café crème**. L’eau du robinet arrive dans **une carafe d’eau**.\n\n**À manger** : une tartine (du pain et du beurre), un croque-monsieur (chaud, avec du jambon et du fromage), une part de tarte.\n\n**Pour payer** : demandez **l’addition**. On paie **par carte** ou **en espèces**. **La monnaie**, ce sont les pièces qu’on vous rend. **Le pourboire**, c’est l’argent que vous laissez.\n\nOn dit **avoir** faim, **avoir** soif.',
    ),
    table: {
      head: [b('Price', 'Prix'), b('You say', 'On dit')],
      rows: [
        ['1,20 €', 'un euro vingt'],
        ['4,50 €', 'quatre euros cinquante'],
        ['6,80 €', 'six euros quatre-vingts'],
        ['3,90 €', b('trois euros quatre-vingt-dix (in Belgium and Switzerland: nonante)', 'trois euros quatre-vingt-dix (en Belgique et en Suisse : nonante)')],
      ],
    },
    examples: [
      { fr: 'Je voudrais **un café crème**, s’il vous plaît.', note: b('Un café crème has hot milk in it.', 'Un café crème contient du lait chaud.') },
      { fr: '**L’addition**, s’il vous plaît !', note: b('What you say when you want to pay.', 'On le dit quand on veut payer.') },
      { fr: '**J’ai** faim et **j’ai** soif.', note: b('Avoir, not être. Je suis faim does not exist.', 'Avoir, et non être. Je suis faim n’existe pas.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'sms', prompt: b('In Rennes, Perrine is giving away a guitar. Malik wants it. Complete their messages.', 'À Rennes, Perrine donne une guitare. Malik la veut. Complétez leurs messages.'),
      text: 'Bonjour Perrine ! Votre guitare est encore à donner ?\n\nOui ! Venez demain au café Marguerite, à dix heures. Il fait beau : on peut s’asseoir dehors, en ___.\n\nSuper ! Le matin, je prends toujours mon petit ___ au café. On mange bien, là-bas ?\n\nTrès bien ! Prenez une ___ : du bon pain, du beurre et de la confiture. Moi, à dix heures, je n’ai pas ___, je ne mange rien. Mais j’ai toujours ___ : je bois un grand jus d’orange.\n\nD’accord ! Et pour vous dire merci, je vous ___ un café.\n\nC’est gentil. À demain ! Je suis facile à trouver.',
      gaps: [
        { a: 'terrasse', o: ['terrasse', 'cuisine', 'salle'], why: b('**La terrasse** is the tables outside.', '**La terrasse** : les tables qui sont dehors.') },
        { a: 'déjeuner', o: ['déjeuner', 'dîner', 'midi'], why: b('The first meal of the day, in France: **le petit déjeuner**.', 'En France, le premier repas de la journée est **le petit déjeuner**.') },
        { a: 'tartine', o: ['tartine', 'tarte', 'tasse'], why: b('Bread with butter or jam on it: **une tartine**. Une tarte is a pie.', 'Du pain avec du beurre ou de la confiture : **une tartine**. Une tarte est un gâteau, souvent aux fruits.') },
        { a: 'faim', o: ['faim', 'soif', 'sommeil'], why: b('She eats nothing: she is not hungry, elle n’a pas **faim**.', 'Elle ne mange rien : elle n’a pas **faim**.') },
        { a: 'soif', o: ['soif', 'faim', 'froid'], why: b('She drinks a big glass of juice: elle a **soif**.', 'Elle boit un grand jus de fruits : elle a **soif**.') },
        { a: 'offre', o: ['offre', 'coûte', 'bois'], why: b('**Offrir** un café: to buy someone a coffee.', '**Offrir** un café à quelqu’un : le payer pour lui.') },
      ],
      learn: b('**Avoir faim**, **avoir soif**: in French you have hunger, you have thirst. **J’ai faim**, never je suis faim.', 'La faim et la soif se disent avec **avoir** : **J’ai faim, j’ai soif.** Avec être, la phrase est fausse.'),
    },
    {
      kind: 'categorize', prompt: b('Ten o’clock. Malik sits down and reads the menu. What goes where?', 'Dix heures. Malik s’assoit et lit la carte. Où va chaque chose ?'),
      buckets: ['boissons chaudes', 'boissons froides', 'à manger'],
      items: [
        { text: 'l’expresso', bucket: 0 }, { text: 'le café crème', bucket: 0 }, { text: 'la tisane', bucket: 0 },
        { text: 'le jus de pomme', bucket: 1 }, { text: 'la limonade', bucket: 1 }, { text: 'l’eau gazeuse', bucket: 1 }, { text: 'la bière', bucket: 1 },
        { text: 'le croque-monsieur', bucket: 2 }, { text: 'la tartine', bucket: 2 }, { text: 'la part de tarte', bucket: 2 }, { text: 'l’omelette', bucket: 2 },
      ],
      explain: b('**Une tisane** is made with plants and hot water. **L’eau gazeuse** has bubbles, l’eau plate has none. **Un croque-monsieur** is a hot sandwich with ham and cheese.', '**Une tisane** se prépare avec des plantes et de l’eau chaude. **L’eau gazeuse** a des bulles, l’eau plate n’en a pas. **Un croque-monsieur** est un sandwich chaud au jambon et au fromage.'),
      learn: b('In France, **un café** is a small, strong espresso. For a big cup with milk, ask for **un café crème**.', 'En France, **un café** est petit et fort : c’est un expresso. Pour une grande tasse avec du lait, demandez **un café crème**.'),
    },
    {
      kind: 'talk', who: 'La serveuse', prompt: b('The waitress comes, smiling. Answer for Malik.', 'La serveuse arrive, souriante. Répondez à la place de Malik.'),
      scene: b('Malik wants a coffee with milk, a croissant and free water. Perrine is not there yet, he thinks.', 'Malik veut un café avec du lait, un croissant et de l’eau gratuite. Il pense que Perrine n’est pas encore là.'),
      turns: [
        { them: 'Bonjour ! Vous êtes seul ?' },
        { say: ['Pour l’instant, oui. J’attends quelqu’un.', 'Pour l’instant, oui. J’entends quelqu’un.', 'Pour l’instant, oui. J’apprends quelqu’un.'], why: b('**Attendre**: to wait for. Entendre is to hear, apprendre is to learn.', '**Attendre** : rester là jusqu’à l’arrivée de quelqu’un. Entendre, c’est avec les oreilles. Apprendre, c’est étudier.') },
        { them: 'Très bien. Qu’est-ce que je vous sers ?' },
        { say: ['Je voudrais un café crème, s’il vous plaît.', 'Je voudrais un café noir, s’il vous plaît.', 'Je voudrais une crème au café, s’il vous plaît.'], why: b('He wants milk in it: **un café crème**. Un café noir has no milk, une crème au café is a dessert.', 'Il veut du lait dedans : **un café crème**. Un café noir est sans lait, une crème au café est un dessert.') },
        { them: 'Vous mangez quelque chose ?' },
        { say: ['Oui, j’ai faim. Un croissant, s’il vous plaît.', 'Oui, je suis faim. Un croissant, s’il vous plaît.', 'Oui, je fais faim. Un croissant, s’il vous plaît.'], why: b('**Avoir** faim: j’ai faim.', 'On dit **avoir** faim : j’ai faim.') },
        { them: 'Vous voulez de l’eau aussi ?' },
        { say: ['Oui, juste une carafe, merci.', 'Oui, juste une bouteille, merci.', 'Oui, juste une carotte, merci.'], why: b('**Une carafe d’eau** is tap water, and it is free in France. You pay for a bottle. Une carotte is a carrot!', '**Une carafe d’eau** contient de l’eau du robinet, gratuite en France. Une bouteille se paie. Et une carotte est un légume !') },
        { them: 'Vous réglez maintenant ?' },
        { say: ['Non, je paie à la fin, si vous voulez bien.', 'Non, je mange à la fin, si vous voulez bien.', 'Non, je commande à la fin, si vous voulez bien.'], why: b('**Régler** means payer. You will often hear it in cafés and shops.', '**Régler** veut dire payer. On l’entend souvent dans les cafés et les magasins.') },
      ],
      learn: b('In France, **une carafe d’eau** is free. In Belgium, it often costs money, or you must take a bottle.', 'En France, **une carafe d’eau** est gratuite. En Belgique, elle est souvent payante, ou bien il faut prendre une bouteille.'),
    },
    {
      kind: 'table', prompt: b('Half past ten. Nobody. Malik reads the prices to pass the time. Write them in words, without « centimes ».', 'Dix heures et demie. Personne. Malik lit les prix pour passer le temps. Écrivez-les en lettres, sans « centimes ».'),
      cols: [b('On the menu', 'Sur la carte'), b('Price', 'Prix'), b('You say', 'On dit')],
      rows: [
        ['un croissant', '1,20 €', 'un euro vingt'],
        ['un expresso', '2 €', { a: ['deux euros'] }],
        ['un café crème', '3,50 €', { a: ['trois euros cinquante', 'trois euros et cinquante', 'trois euros cinquante centimes', 'trois euros et cinquante centimes', 'trois cinquante', 'trois euros et demi'] }],
        ['un jus de pomme', '4,30 €', { a: ['quatre euros trente', 'quatre euros et trente', 'quatre euros trente centimes', 'quatre euros et trente centimes', 'quatre trente'] }],
        ['une part de tarte', '5,80 €', { a: ['cinq euros quatre-vingts', 'cinq euros quatre-vingt', 'cinq euros quatre vingts', 'cinq euros quatre vingt', 'cinq euros et quatre-vingts', 'cinq euros et quatre-vingt', 'cinq quatre-vingts', 'cinq quatre-vingt', 'cinq quatre vingts', 'cinq euros quatre-vingts centimes', 'cinq euros quatre-vingt centimes', 'cinq euros quatre vingts centimes', 'cinq euros et quatre-vingts centimes', 'cinq euros huitante', 'cinq huitante'] }],
        ['un croque-monsieur', '7,90 €', { a: ['sept euros quatre-vingt-dix', 'sept euros quatre vingt dix', 'sept euros quatre-vingt dix', 'sept euros et quatre-vingt-dix', 'sept euros nonante', 'sept euros et nonante', 'sept nonante', 'sept euros nonante centimes', 'sept quatre-vingt-dix', 'sept quatre vingt dix', 'sept euros quatre-vingt-dix centimes', 'sept euros quatre vingt dix centimes', 'sept euros et quatre-vingt-dix centimes'] }],
      ],
      why: b('First the euros, then the number: **trois euros cinquante**. 80 is **quatre-vingts** (4 × 20), 90 is **quatre-vingt-dix** (80 + 10).', 'D’abord les euros, puis le nombre : **trois euros cinquante**. 80 se dit **quatre-vingts** (4 × 20), 90 se dit **quatre-vingt-dix** (80 + 10).'),
      learn: b('90 is **quatre-vingt-dix** in France and in Québec, but **nonante** in Belgium and in Switzerland.', '90 se dit **quatre-vingt-dix** en France et au Québec, mais **nonante** en Belgique et en Suisse.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Malik listens to the other tables. Who is speaking?', 'Malik écoute les autres tables. Qui parle ?'), choices: [b('the waiter', 'le serveur'), b('the customer', 'le client')],
      items: [
        { fr: 'Vous avez choisi ?', a: 0, why: b('**Choisir**: to choose. The waiter is ready to write.', '**Choisir** : dire ce qu’on veut. Le serveur est prêt à écrire.') },
        { fr: 'Je vais prendre le plat du jour.', a: 1, why: b('**Le plat du jour** is the dish of the day.', '**Le plat du jour** change tous les jours.') },
        { fr: 'Je vous apporte la carte des desserts ?', a: 0 },
        { fr: 'Désolé, il n’y a plus de croissants.', a: 0, why: b('**Il n’y a plus de**: there are none left.', '**Il n’y a plus de** : c’est fini, tout est vendu.') },
        { fr: 'Est-ce que vous prenez la carte bancaire ?', a: 1 },
        { fr: 'Gardez la monnaie.', a: 1, why: b('Keep the change: the customer leaves **un pourboire**, a tip.', 'Le client ne reprend pas ses pièces : il laisse **un pourboire**.') },
        { fr: 'Voici votre monnaie.', a: 0, why: b('**La monnaie** is the small money you get back.', '**La monnaie** : les pièces qu’on vous rend quand vous payez.') },
        { fr: 'Je peux avoir une autre cuillère ?', a: 1 },
        { fr: 'C’est pour manger ou pour boire un verre ?', a: 0, why: b('**Boire un verre**: to have a drink.', '**Boire un verre** : prendre une boisson, souvent avec des amis.') },
        { fr: 'C’était délicieux, merci !', a: 1 },
      ],
      learn: b('**La monnaie** is not money in general. It is coins, or the change you get back. The general word is **l’argent**.', '**La monnaie**, ce sont les pièces, ou ce qu’on vous rend quand vous payez. Le mot général est **l’argent**.'),
    },
    {
      kind: 'order', prompt: b('Eleven o’clock. Still no Perrine, and a second café crème. Malik wants to pay. One word is not needed.', 'Onze heures. Toujours pas de Perrine, et un deuxième café crème. Malik veut payer. Un mot est en trop.'),
      words: ['Je', 'peux', 'avoir', 'l’addition', 's’il', 'vous', 'plaît'], extra: ['chèque'],
      alt: [['s’il', 'vous', 'plaît', 'Je', 'peux', 'avoir', 'l’addition'], ['Je', 'peux', 's’il', 'vous', 'plaît', 'avoir', 'l’addition'], ['Je', 'peux', 'avoir', 's’il', 'vous', 'plaît', 'l’addition']],
      tr: 'Can I have the bill, please?',
      explain: b('In a café you ask for **l’addition**. Un chèque is a way to pay, not the bill.', 'Au café, on demande **l’addition**. Un chèque sert à payer.'),
      learn: b('In a café or a restaurant, the bill is **l’addition**. In a hotel, it is **la note**. For the phone or electricity, **la facture**.', 'Au café, on paie **l’addition**. À l’hôtel, on paie **la note**. Pour le téléphone ou l’électricité, on paie **la facture**.'),
    },
    {
      kind: 'match', prompt: b('Malik looks around him. Match each word with its meaning.', 'Malik regarde autour de lui. Associez chaque mot à son sens.'),
      pairs: [
        ['l’addition', b('the bill', 'le papier avec le total à payer')],
        ['le pourboire', b('the tip', 'un peu d’argent pour dire merci au serveur')],
        ['la carte', b('the menu', 'la liste des plats et des boissons')],
        ['le comptoir', b('the counter, the bar', 'le bar : on boit debout')],
        ['le tablier', b('the apron', 'le vêtement de travail du serveur')],
        ['la cuillère', b('the spoon', 'pour mettre du sucre dans son café')],
      ],
      learn: b('In a French café, a coffee is often cheaper **au comptoir** (standing at the bar) than **en salle** or **en terrasse**.', 'En France, le café est souvent moins cher **au comptoir**, debout, qu’assis **en salle** ou **en terrasse**.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Where is Perrine? Finish the story. Two words are not needed.', 'Où est Perrine ? Terminez l’histoire. Deux mots sont en trop.'),
      text: 'Malik attend depuis une ___. Sa ___ de café est vide. La serveuse pose l’___ sur la table : « Ça fait huit euros vingt, s’il vous plaît. »\n\nMalik ouvre son portefeuille : il a seulement un ___ de cinq euros !\n\n« Vous prenez la ___ ? » demande Malik.\n\n« Oui, mais à partir de dix euros. »\n\nLa serveuse sourit. Elle enlève son ___ bleu et pose une vieille guitare devant lui.\n\n« Perrine, c’est moi ! Je travaille ici tous les matins. Et gardez vos cinq euros : aujourd’hui, c’est moi qui vous ___ ! »',
      bank: ['compte', 'prix'],
      gaps: [
        { a: 'heure', why: b('From ten to eleven: he has been waiting for **une heure**.', 'De dix heures à onze heures : il attend depuis **une heure**.') },
        { a: 'tasse', why: b('You drink coffee from **une tasse**.', 'On boit le café dans **une tasse**.') },
        { a: 'addition', why: b('The paper with the total: **l’addition**.', 'Le papier avec le total : **l’addition**.') },
        { a: 'billet', why: b('5 euros is **un billet** (a note). 1 and 2 euros are pièces (coins).', 'Cinq euros, c’est **un billet**. Un euro et deux euros sont des pièces.') },
        { a: 'carte', why: b('He asks if he can pay by card: **Vous prenez la carte ?**', 'Il veut payer par **carte** bancaire. Souvent, il y a un minimum.') },
        { a: 'tablier', why: b('She wears **un tablier** (an apron) over her clothes. Her work is over.', 'Elle porte **un tablier** sur ses vêtements. Elle l’enlève : son travail est fini.') },
        { a: 'invite', why: b('**Je vous invite**: it is on me, I pay.', '**Je vous invite** : c’est moi qui paie.') },
      ],
      learn: b('In a café, **Je t’invite** means « I am paying ». If you ask someone out, be ready to take out your card!', 'Au café, **Je t’invite** veut dire « c’est moi qui paie ». Dites-le seulement si vous avez votre portefeuille !'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'same', level: 'A1', fr: 'Je peux **régler** par carte ?', options: ['payer', 'réserver', 'entrer', 'compter'], point: b('Paying', 'Payer'), why: b('**Régler** the bill is to pay it.', '**Régler** l’addition, c’est la payer.') },
      { task: 'gap', level: 'A1', fr: 'Dans ce café, le verre d’eau est ___ : on ne paie rien.', options: ['gratuit', 'libre', 'cher', 'vide'], point: b('Prices', 'Les prix'), why: b('You pay nothing: **gratuit**. Libre is for a person or a seat: cette table est libre.', 'On ne paie rien : c’est **gratuit**. Libre se dit d’une personne ou d’une place : cette table est libre.') },
      { task: 'situation', level: 'A1', fr: 'Vous mangez au restaurant et vous n’avez plus de pain. Vous dites au serveur :', options: ['Je pourrais avoir du pain, s’il vous plaît ?', 'Je pourrais avoir l’addition, s’il vous plaît ?', 'Je voudrais une boulangerie, s’il vous plaît.', 'Vous voulez encore du pain, monsieur ?'], point: b('Asking politely', 'Demander poliment'), why: b('**Je pourrais avoir… ?** is a polite way to ask for something.', '**Je pourrais avoir… ?** est une façon polie de demander quelque chose.') },
      { task: 'gap', level: 'A1', fr: 'Comme dessert, je voudrais une ___ de gâteau au chocolat.', options: ['part', 'tasse', 'carafe', 'bouteille'], point: b('How much? Une part, une tasse, une carafe', 'Quelle quantité ? Une part, une tasse, une carafe'), why: b('A piece of cake, tart or pizza: **une part**.', 'Un morceau de gâteau, de tarte ou de pizza : **une part**.') },
      { task: 'situation', level: 'A1', fr: 'Vous êtes au restaurant avec un ami. Les plats arrivent. Votre ami vous dit :', options: ['Bon appétit !', 'Bon courage !', 'Bonne nuit !', 'Bon voyage !'], point: b('What to say at the table', 'Que dire à table'), why: b('Before the meal, you say **Bon appétit !**', 'Avant le repas, on se dit **Bon appétit !**') },
    ],
  },
};

export default drill;
