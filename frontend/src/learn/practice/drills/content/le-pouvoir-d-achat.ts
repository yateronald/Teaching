// B2 vocabulary, a workshop: prices, budget, savings and business, from Laval to Kinshasa.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'le-pouvoir-d-achat',
  memo: {
    title: b('Talking about money without mixing words up', 'Parler d’argent sans confondre les mots'),
    body: b(
      '**Up**: une hausse, une augmentation; augmenter, grimper, flamber. **Down**: une baisse, une réduction; baisser, reculer, chuter, s’effondrer. **No change**: stagner, se maintenir.\n\nPrices go up **de** 5 %, or go **de** 10 **à** 12 euros.\n\n**To save** money: **épargner** or **économiser**. To save a life: **sauver**.\n\n**Prêter or emprunter?** The one who gives **prête**, the one who receives **emprunte**.\n\nA business is **rentable** when it earns more than it costs. What is left is **le bénéfice**.',
      '**Vers le haut** : une hausse, une augmentation ; augmenter, grimper, flamber. **Vers le bas** : une baisse, une réduction ; baisser, reculer, chuter, s’effondrer. **Sans changement** : stagner, se maintenir.\n\nUn prix augmente **de** 5 %, ou passe **de** 10 **à** 12 euros.\n\nOn **épargne** ou on **économise** de l’argent ; on sauve une vie.\n\n**Prêter ou emprunter ?** Celui qui donne **prête**, celui qui reçoit **emprunte**.\n\nUne entreprise est **rentable** quand elle rapporte plus qu’elle ne coûte. Ce qui reste, c’est **le bénéfice**.',
    ),
    table: {
      head: [b('When the budget is…', 'Quand le budget est…'), b('You say', 'On dit')],
      rows: [
        [b('comfortable', 'confortable'), 'mettre de côté, épargner, placer son argent'],
        [b('tight', 'serré'), 'se serrer la ceinture, avoir du mal à joindre les deux bouts'],
        [b('in the red', 'dans le rouge'), 'être à découvert, s’endetter'],
      ],
    },
    examples: [
      { fr: 'Le pain est passé **de** 1 euro **à** 1,20 euro.', note: b('Passer de… à…: the price before and the price after.', 'Passer de… à… : le prix d’avant et le prix d’après.') },
      { fr: 'Ce manteau est **en solde**.', note: b('No s here, but the season is called les soldes.', 'Sans s ici, mais la période s’appelle les soldes.') },
      { fr: 'Face à la **concurrence**, le magasin a baissé ses prix.', note: b('The other shops, taken together.', 'Les autres magasins, pris ensemble.') },
    ],
  },
  steps: [
    {
      kind: 'flash', seconds: 8, prompt: b('In Nice, Habib hosts a radio programme on prices. He reads out the figures of the week: up, down, or no change?', 'À Nice, Habib présente une émission de radio sur les prix. Il lit les chiffres de la semaine : ça monte, ça descend, ou ça ne bouge pas ?'),
      choices: [b('up', 'ça monte'), b('down', 'ça descend'), b('no change', 'ça ne bouge pas')],
      items: [
        { fr: 'Les loyers ont grimpé de 4 %.', a: 0, why: b('**Grimper**: to climb.', '**Grimper** : monter, comme sur un arbre ou une montagne.') },
        { fr: 'Les ventes de voitures reculent.', a: 1, why: b('**Reculer**: to move back, so to go down.', '**Reculer** : aller en arrière, donc baisser.') },
        { fr: 'Le prix du café flambe.', a: 0, why: b('**Flamber**, like a flame: to go up very fast.', '**Flamber**, comme une flamme : augmenter très vite.') },
        { fr: 'Le taux d’intérêt reste inchangé.', a: 2 },
        { fr: 'Le cours du cuivre s’est effondré.', a: 1, why: b('**S’effondrer**: to collapse, like a wall.', '**S’effondrer** : tomber d’un coup, comme un mur.') },
        { fr: 'Les salaires stagnent.', a: 2, why: b('**Stagner**, like still water: not to move, and it is a pity.', '**Stagner**, comme une eau qui dort : ne pas bouger, et on le regrette.') },
        { fr: 'Le prix du blé a chuté.', a: 1, why: b('**Chuter**: to fall sharply.', '**Chuter** : tomber fortement.') },
        { fr: 'Les tarifs ont été revus à la hausse.', a: 0, why: b('**Revoir à la hausse**: to raise. The opposite is revoir à la baisse.', '**Revoir à la hausse** : augmenter. Le contraire est revoir à la baisse.') },
        { fr: 'La demande se maintient.', a: 2, why: b('**Se maintenir**: to stay at the same level.', '**Se maintenir** : rester au même niveau.') },
        { fr: 'La facture de gaz a doublé.', a: 0 },
        { fr: 'Le nombre de clients a fondu.', a: 1, why: b('**Fondre**, like snow: to go down fast.', '**Fondre**, comme la neige : diminuer vite.') },
      ],
      learn: b('« **L’inflation ralentit** » does not mean that prices fall: they still go up, but less quickly.', '« **L’inflation ralentit** » ne veut pas dire que les prix baissent : ils continuent d’augmenter, mais moins vite.'),
    },
    {
      kind: 'match', prompt: b('A listener asks what the experts’ words mean. Give Habib a hand.', 'Un auditeur demande ce que veulent dire les mots des experts. Aidez Habib à répondre.'),
      pairs: [
        ['le pouvoir d’achat', b('what you can buy with your income', 'ce qu’on peut acheter avec ses revenus')],
        ['l’épargne', b('money put aside', 'l’argent qu’on met de côté')],
        ['le découvert', b('having less than zero in the bank', 'le fait d’avoir un compte au-dessous de zéro')],
        ['la concurrence', b('rival businesses', 'les entreprises rivales')],
        ['le bénéfice', b('what a business has left when all is paid', 'ce qui reste à une entreprise qui a tout payé')],
        ['un impôt', b('money paid to the State', 'une somme versée à l’État')],
        ['le gaspillage', b('throwing away what is still good', 'le fait de jeter ce qui peut encore servir')],
      ],
      learn: b('In France, the price on the label includes the tax: **TTC**, toutes taxes comprises. In Québec, it usually does not: add about 15% at the till.', 'En France, le prix affiché comprend la taxe : il est **TTC**, toutes taxes comprises. Au Québec, on ajoute souvent environ 15 % à la caisse.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Colette writes to the programme from Laval, in Québec. Complete her message.', 'Colette écrit à l’émission depuis Laval, au Québec. Complétez son message.'),
      text: 'Bonjour Habib,\n\nJ’habite à Laval avec mes deux enfants. En trois ans, mon salaire n’a pas bougé, alors que les prix ont ___ de 12 %. Autrement dit, mon pouvoir d’achat ___.\n\nLe 20 du mois, mon compte est déjà à ___ et j’ai bien du mal à ___ les deux bouts.\n\nJ’ai donc décidé de ___ mes dépenses : je cuisine davantage et je compare tous les prix. Depuis, nous ___ 40 dollars par semaine. Et vous, avez-vous d’autres idées ?\n\nColette',
      gaps: [
        { a: 'augmenté', o: ['augmenté', 'élevé', 'soulevé'], why: b('**Augmenter** works without an object: les prix augmentent. Élever goes with un enfant, soulever with une caisse.', 'Les prix **augmentent**. On élève un enfant et on soulève une caisse.') },
        { a: 'baisse', o: ['baisse', 'se baisse', 'abaisse'], why: b('A figure **baisse**. Se baisser is to bend down, abaisser needs an object.', 'Un chiffre **baisse**. Une personne se baisse pour ramasser quelque chose, et abaisser demande un complément.') },
        { a: 'découvert', o: ['découvert', 'manque', 'dette'], why: b('**Être à découvert**: to be overdrawn.', '**Être à découvert** : avoir un compte au-dessous de zéro.') },
        { a: 'joindre', o: ['joindre', 'rejoindre', 'coller'], why: b('**Joindre les deux bouts**: to make ends meet, from one pay day to the next.', '**Joindre les deux bouts** : arriver à la fin du mois sans manquer d’argent.') },
        { a: 'réduire', o: ['réduire', 'raccourcir', 'rétrécir'], why: b('You can **réduire** des dépenses. Raccourcir is for a skirt or a text, rétrécir for a jumper in the wash.', 'On **réduit** ses dépenses. On raccourcit une jupe, et un pull rétrécit au lavage.') },
        { a: 'économisons', o: ['économisons', 'sauvons', 'retenons'], why: b('To save money: **économiser** or épargner. Sauver is for a person in danger.', 'On **économise** ou on épargne de l’argent. On sauve une personne en danger.') },
      ],
      learn: b('In Québec, you will hear « sauver de l’argent », copied from English. An exam expects the standard form: on **économise** de l’argent, on **sauve** des vies.', 'Au Québec, on entend « sauver de l’argent », un calque de l’anglais. Un examen attend la forme standard : on **économise** de l’argent, on **sauve** des vies.'),
    },
    {
      kind: 'rank', prompt: b('At the market on the cours Saleya, in Nice, Habib listens to the customers. From the lowest price to the highest.', 'Au marché du cours Saleya, à Nice, Habib écoute les clients. Allez du prix le plus bas au plus élevé.'),
      ends: [b('The lowest price', 'Le prix le plus bas'), b('The highest price', 'Le prix le plus élevé')],
      items: [
        { fr: 'C’est gratuit.', tr: 'It is free.' },
        { fr: 'C’est donné !', tr: 'It is dirt cheap!' },
        { fr: 'Le prix est raisonnable.', tr: 'The price is fair.' },
        { fr: 'C’est un peu cher.', tr: 'It is a little expensive.' },
        { fr: 'C’est hors de prix !', tr: 'It costs a fortune!' },
      ],
      why: b('**C’est donné** is a manner of speaking: you pay, but very little. **Hors de prix** is far beyond a normal price.', '**C’est donné** est une façon de parler : on paie, mais très peu. **Hors de prix** : bien au-dessus d’un prix normal.'),
      learn: b('« **Ce n’est pas donné** » is the polite way to say that something is expensive, without offending the seller.', '« **Ce n’est pas donné** » : une façon discrète de dire que c’est cher, sans vexer le vendeur.'),
    },
    {
      kind: 'talk', who: 'Le service client', prompt: b('Habib’s advice: call your phone company. Colette tries. Answer for her.', 'Le conseil d’Habib : appelez votre opérateur de téléphone. Colette essaie. Répondez à sa place.'),
      scene: b('She pays too much and she knows the prices of the others. She stays polite, but she does not give in.', 'Elle paie trop cher et elle connaît les prix des autres. Elle reste polie, mais elle ne cède pas.'),
      turns: [
        { them: 'Bonjour, que puis-je faire pour vous ?' },
        { say: ['Je paie 75 dollars par mois. Auriez-vous un tarif plus avantageux ?', 'Je paie 75 dollars par mois. Auriez-vous un tarif plus avancé ?', 'Je paie 75 dollars par mois. Auriez-vous un tarif plus avare ?'], why: b('**Avantageux**: a good deal for the customer. Avare is for a person who hates to spend.', '**Avantageux** : intéressant pour le client. Avare se dit d’une personne qui déteste dépenser.') },
        { them: 'Votre forfait est pourtant très complet, Madame.' },
        { say: ['Trop complet : je ne consomme même pas la moitié des données.', 'Trop complet : je ne consume même pas la moitié des données.', 'Trop complet : je ne consacre même pas la moitié des données.'], why: b('**Consommer**: to use, to eat or drink. Consumer is to destroy by fire.', '**Consommer** : utiliser, manger ou boire. Consumer, c’est détruire par le feu.') },
        { them: 'Je peux vous accorder une remise de cinq dollars.' },
        { say: ['C’est peu : vos concurrents proposent le même service à 45 dollars.', 'C’est peu : vos coureurs proposent le même service à 45 dollars.', 'C’est peu : vos compétitions proposent le même service à 45 dollars.'], why: b('**Un concurrent**: a rival business. Un coureur is a runner.', '**Un concurrent** : une entreprise rivale. Un coureur court, sur une piste ou à vélo.') },
        { them: 'Et si je ne peux pas descendre aussi bas ?' },
        { say: ['Dans ce cas, je résilie mon contrat dès aujourd’hui.', 'Dans ce cas, je licencie mon contrat dès aujourd’hui.', 'Dans ce cas, je démissionne mon contrat dès aujourd’hui.'], why: b('**Résilier** un contrat, un abonnement, un bail. Licencier is for a worker.', 'On **résilie** un contrat, un abonnement, un bail. On licencie un salarié.') },
        { them: 'Ne quittez pas… C’est d’accord pour 45 dollars, sans engagement.' },
        { say: ['Marché conclu ! Pouvez-vous me le confirmer par écrit ?', 'Marché fermé ! Pouvez-vous me le confirmer par écrit ?', 'Marché terminé ! Pouvez-vous me le confirmer par écrit ?'], why: b('**Marché conclu !** It’s a deal! Conclure un marché: to make a deal.', '**Marché conclu !** Nous sommes d’accord. Conclure un marché : se mettre d’accord sur une affaire.') },
      ],
      learn: b('**Sans engagement**: you can leave when you like. **Avec un engagement de deux ans**, leaving early usually costs money.', '**Sans engagement** : vous partez quand vous voulez. **Avec un engagement de deux ans**, partir plus tôt coûte souvent de l’argent.'),
    },
    {
      kind: 'odd', prompt: b('Colette sorts her money words. Three go together. Which one does not?', 'Colette range ses mots de l’argent. Trois vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['une majoration', 'un rabais', 'une remise', 'une ristourne'], why: b('**Une majoration** makes you pay more. The other three make you pay less.', '**Une majoration** fait payer plus. Les trois autres font payer moins.') },
        { words: ['l’épargne', 'la dette', 'l’emprunt', 'le découvert'], why: b('**L’épargne** is money you have. The other three are money you owe.', '**L’épargne** est de l’argent qu’on possède. Les trois autres désignent de l’argent qu’on doit.') },
        { words: ['rentable', 'ruineux', 'déficitaire', 'endetté'], why: b('**Rentable** earns money. The other three speak of money lost or owed.', '**Rentable** : qui rapporte de l’argent. Les trois autres parlent d’argent perdu ou dû.') },
        { words: ['dépensier', 'économe', 'prévoyant', 'raisonnable'], why: b('**Dépensier** loves to spend. The other three are careful with money.', 'Une personne **dépensière** aime dépenser. Les trois autres font attention à leur argent.') },
      ],
      learn: b('**Prêter à**, **emprunter à**: same preposition, opposite directions. « La banque prête à Colette, Colette emprunte à la banque. »', '**Prêter à** et **emprunter à** : même préposition, sens contraires. La banque prête à Colette, et Colette emprunte à la banque.'),
    },
    {
      kind: 'rewrite', prompt: b('Habib likes short sentences. Replace the words in bold with the exact word. Its first letters are given.', 'Habib aime les phrases courtes. Remplacez les mots en gras par le mot exact. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Chaque mois, il **met** 50 euros **de côté**. (épar…)', start: 'Chaque mois, il', answers: ['épargne 50 euros', 'épargne cinquante euros', 'épargne 50 €'], why: b('**Épargner**: to put money aside.', '**Épargner** : mettre de l’argent de côté.') },
        { from: 'Ce petit café **rapporte de l’argent**. (ren…)', start: 'Ce petit café est', answers: ['rentable'], why: b('**Rentable**: which earns more than it costs.', '**Rentable** : qui rapporte plus qu’il ne coûte.') },
        { from: 'Nous **jetons** trop de nourriture **pour rien**. (gasp…)', start: 'Nous', answers: ['gaspillons trop de nourriture'], why: b('**Gaspiller** de la nourriture, de l’eau, son temps, son argent: to waste.', '**Gaspiller** de la nourriture, de l’eau, son temps, son argent : l’utiliser mal, pour rien.') },
        { from: 'J’ai acheté ce vélo **déjà utilisé**. (d’occ…)', start: 'J’ai acheté ce vélo', answers: ['d’occasion'], why: b('**D’occasion**: second hand. The opposite is **neuf**.', '**D’occasion** : qui a déjà servi. Le contraire est **neuf**.') },
      ],
      learn: b('**Le solde** of an account is what is left on it. **Les soldes** are the sales. And a dress is **en solde**, without an s.', '**Le solde** d’un compte, c’est ce qui reste dessus. **Les soldes** sont une période de promotions. Et une robe est **en solde**, sans s.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('In Kinshasa, Osée has heard the programme too: he wants to make mango juice. Complete his letter to the bank. Two words are not needed.', 'À Kinshasa, Osée a lui aussi écouté l’émission : il veut fabriquer du jus de mangue. Complétez sa lettre à la banque. Deux mots sont en trop.'),
      text: 'Madame, Monsieur,\n\nJe souhaite ouvrir un atelier de jus de mangue. Pour démarrer, je dois ___ 8 000 dollars dans une machine. J’ai déjà la moitié de cette somme et je voudrais ___ le reste sur trois ans.\n\nDans mon quartier, la ___ est faible : une seule entreprise vend des jus frais.\n\nMes prix de vente couvriront tous mes ___, et l’atelier sera ___ dès la deuxième année. La moitié des ___ servira à embaucher deux personnes.\n\nJe reste à votre disposition pour en parler.\n\nOsée Ilunga',
      bank: ['prêter', 'épargne'],
      gaps: [
        { a: 'investir', why: b('**Investir** de l’argent **dans** une machine, une entreprise, un projet.', '**Investir** de l’argent **dans** une machine, une entreprise, un projet.') },
        { a: 'emprunter', why: b('He asks the bank for money: he **emprunte**. The bank prête.', 'Il demande de l’argent à la banque : c’est lui qui **emprunte**. La banque, elle, prête.') },
        { a: 'concurrence', why: b('One rival only: **la concurrence est faible**.', 'Un seul rival : **la concurrence est faible**.') },
        { a: 'frais', why: b('**Couvrir ses frais**: to earn enough to pay for everything the business costs.', '**Couvrir ses frais** : gagner assez pour payer tout ce que l’activité coûte.') },
        { a: 'rentable', why: b('It will earn more than it costs: **rentable**.', 'Il rapportera plus qu’il ne coûtera : il sera **rentable**.') },
        { a: 'bénéfices', why: b('**Les bénéfices**: what is left when everything is paid.', '**Les bénéfices** : ce qui reste quand tout est payé.') },
      ],
      learn: b('**Rentabiliser** un achat: to use it enough to be worth its price. « J’ai rentabilisé mon vélo en trois mois. »', '**Rentabiliser** un achat : s’en servir assez pour que son prix en vaille la peine. « J’ai rentabilisé mon vélo en trois mois. »'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Le carburant connaît une nouvelle ___ : dix centimes de plus en un mois.', options: ['hausse', 'baisse', 'hauteur', 'remise'], point: b('Up and down', 'La hausse et la baisse'), why: b('Dix centimes **de plus**: **une hausse**. La hauteur is for a wall or a mountain.', 'Dix centimes **de plus** : c’est **une hausse**. La hauteur concerne un mur ou une montagne.') },
      { task: 'same', level: 'B2', fr: 'Depuis la naissance des jumeaux, ils **se serrent la ceinture**.', options: ['dépensent moins', 'mangent mieux', 'travaillent plus', 'dorment peu'], point: b('A tight budget', 'Un budget serré'), why: b('**Se serrer la ceinture**: to spend less, because you must.', '**Se serrer la ceinture** : dépenser moins, par nécessité.') },
      { task: 'gap', level: 'B2', fr: 'La ligne de car va fermer. Trop peu ___, elle coûte plus qu’elle ne rapporte.', options: ['rentable', 'dépensière', 'fortunée', 'solvable'], point: b('The words of business', 'Les mots de l’entreprise'), why: b('**Rentable**: which earns more than it costs. Dépensier and fortuné (rich) describe people.', '**Rentable** : qui rapporte plus qu’il ne coûte. Dépensier et fortuné (riche) décrivent des personnes.') },
      { task: 'same', level: 'B2', fr: 'Près de la plage, les restaurants pratiquent des prix **exorbitants**.', options: ['excessifs', 'corrects', 'fixes', 'variables'], point: b('Cheap or expensive', 'Bon marché ou cher'), why: b('**Exorbitant**: far too high.', '**Exorbitant** : beaucoup trop élevé.') },
      { task: 'situation', level: 'B2', fr: 'Au magasin, le dernier vase est un peu abîmé. Vous voulez le payer moins cher. Vous dites :', options: ['Pourriez-vous faire un geste sur le prix ?', 'Pourriez-vous me rendre la monnaie ?', 'Pourriez-vous faire une gestion du prix ?', 'Pourriez-vous régler la facture ?'], point: b('Asking for a lower price', 'Demander une réduction'), why: b('**Faire un geste**: to agree to a small favour, here on the price.', '**Faire un geste** : accorder une petite faveur, ici sur le prix.') },
      { task: 'error', level: 'B2', fr: '[[En comparant les prix]], [[ma voisine a sauvé]] [[une centaine d’euros]] [[sur ses courses]].', answer: 1, fix: 'ma voisine a économisé', point: b('Saving money', 'Faire des économies'), why: b('For money: **économiser** or épargner. « Sauver de l’argent » is heard in Québec, but the standard verb is économiser. Sauver is for a person in danger.', 'Pour l’argent : **économiser** ou épargner. « Sauver de l’argent » s’entend au Québec, mais le verbe standard est économiser. On sauve une personne en danger.') },
    ],
  },
};

export default drill;
