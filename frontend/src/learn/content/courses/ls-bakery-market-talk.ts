import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At French bakeries and open-air markets, exchanges move fast and follow friendly spoken rhythms. Learn to recognise everyday counter questions like “Je vous écoute ?” and “C’est tout ?”, catch weights and portions, and hear euro-and-cent totals without missing a beat.',
    'Dans les boulangeries, les cafés et sur les marchés, les échanges vont vite tout en suivant des formules précises. Entraînez-vous à repérer les questions du comptoir, les poids, les portions et les prix en euros sans perdre le fil.',
  ),
  outcomes: [
    b('Catch polite counter prompts like Je vous écoute, Et avec ceci ?, and C’est tout ?', 'Repérer les questions du comptoir : Je vous écoute, Et avec ceci ?, C’est tout ?'),
    b('Understand market weights and containers: un demi-kilo, une barquette, une tranche', 'Comprendre poids et contenants au marché : un demi-kilo, une barquette, une tranche'),
    b('Decode euro prices accurately even when centimes is left unspoken', 'Saisir les prix en euros et centimes même quand le mot centimes disparaît'),
    b('Respond naturally to ripeness, crust, and payment questions at the stall', 'Répondre avec aisance aux questions sur la maturité, la cuisson et le paiement'),
  ],
};

const BAKERY_TRANSCRIPT: Doc = {
  look: 'page',
  title: b('Spoken transcript – Morning bakery counter', 'Transcription – Au comptoir de la boulangerie'),
  text: 'Boulangère : Bonjour ! Je vous écoute !\nClient : Bonjour madame ! Je voudrais une baguette de tradition pas trop cuite et deux croissants au beurre, s’il vous plaît.\nBoulangère : Très bien ! Et avec ceci ?\nClient : Euh… un café allongé à emporter, s’il vous plaît.\nBoulangère : Ça marche ! C’est tout pour vous ?\nClient : Oui, ce sera tout, merci !',
};

const MARKET_TRANSCRIPT: Doc = {
  look: 'page',
  title: b('Spoken transcript – At the fruit stall', 'Transcription – À l’étal du maraîcher'),
  text: 'Vendeur : Bonjour ! Qu’est-ce qu’il vous faut aujourd’hui ?\nCliente : Bonjour ! Je voudrais un demi-kilo de fraises et quatre tomates.\nVendeur : Les tomates, c’est pour manger aujourd’hui ou plus tard ?\nCliente : Pour ce soir, en salade.\nVendeur : D’accord, je vous en choisis quatre bien mûres ! Pour les fraises, il y a cinq cent vingt grammes, ça va comme ça ?\nCliente : Oui, parfait !',
};

const PRICE_TRANSCRIPT: Doc = {
  look: 'receipt',
  title: b('Spoken transcript – Register & payment', 'Transcription – Passage en caisse'),
  text: 'Vendeuse : Alors, deux baguettes à un euro trente et une tartelette à trois euros vingt… Ça vous fait cinq euros quatre-vingts, s’il vous plaît !\nClient : Voilà dix euros.\nVendeuse : Merci ! Vous avez la petite monnaie ou dix centimes ? Non ? Pas de souci, je vous rends quatre euros vingt. Bonne journée !',
};

const C = 'ls-bakery-market-talk';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['bakery-market-orders-counters', 'boulangerie-marche-commandes-comptoir'],
    b('Counter prompts & café orders', 'Questions du comptoir et commandes'),
    b('Recognise what bakers and servers ask fast at the counter and respond politely.', 'Repérer les questions rapides des vendeurs au comptoir et répondre naturellement.'),
    [
      b('Understand opening cues: Je vous écoute and Qu’est-ce que je vous sers ?', 'Comprendre les formules d’accueil : Je vous écoute et Qu’est-ce que je vous sers ?'),
      b('Catch follow-ups: Et avec ceci ? and C’est tout ?', 'Reconnaître les relances : Et avec ceci ? et C’est tout ?'),
      b('Distinguish sur place from à emporter', 'Distinguer sur place et à emporter'),
    ],
    13,
    [
      card(
        b('How French counter staff speed up orders', 'Les formules rapides du comptoir'),
        b(
          'At a busy counter, staff use short, warm questions right after **Bonjour !**: **Je vous écoute** (What can I get you?), **Et avec ceci ?** (Anything else?), and **C’est tout ?** / **Ce sera tout ?** (Is that everything?). At a café, expect **Sur place ou à emporter ?** (Here or to go?).',
          'Au comptoir, les commerçants enchaînent des questions courtes après **Bonjour !** : **Je vous écoute**, **Et avec ceci ?** et **C’est tout ?** / **Ce sera tout ?**. Au café, on ajoute **Sur place ou à emporter ?**.',
        ),
        {
          ex: [
            ['Bonjour monsieur ! Je vous écoute !', 'Hello sir! What can I get you?'],
            ['Et avec ceci ? — Ce sera tout, merci !', 'Anything else with that? — That will be all, thank you!'],
          ],
        },
      ),
      flash(
        b('Essential counter cues', 'Formules clés au comptoir'),
        [
          ['Je vous écoute', b('I’m listening / how can I help?', 'formule polie pour prendre la commande')],
          ['Et avec ceci ?', b('And anything else with that?', 'question pour ajouter un autre produit')],
          ['C’est tout ?', b('Is that everything?', 'vérification de fin de commande')],
          ['À emporter', b('to go / takeaway', 'à prendre avec soi hors du café')],
          ['Sur place', b('for here / dine in', 'consommé dans le café')],
        ],
      ),
      doc(
        BAKERY_TRANSCRIPT,
        b('What does the customer add when the baker asks « Et avec ceci ? »?', 'Qu’ajoute le client quand la boulangère demande « Et avec ceci ? » ?'),
        [
          b('A long black coffee to go', 'Un café allongé à emporter'),
          b('A well-baked country loaf', 'Un pain de campagne bien cuit'),
          b('Two croissants to eat at a table', 'Deux croissants sur place'),
          b('A bottle of cold water', 'Une bouteille d’eau fraîche'),
        ],
        {
          explain: b('After « Et avec ceci ? », he replies: « un café allongé à emporter, s’il vous plaît ».', 'En réponse à « Et avec ceci ? », il demande un café allongé à emporter.'),
        },
      ),
      mc(
        P.meaning,
        [
          'Le vendeur demande si vous voulez autre chose.',
          'Le vendeur dit que le magasin ferme maintenant.',
          'Le vendeur demande votre numéro de téléphone.',
          'Le vendeur demande comment vous payez.',
        ],
        {
          fr: 'Vous entendez : « Et avec ceci ? » Que veut dire le vendeur ?',
          explain: b('« Et avec ceci ? » always asks whether you would like to add another item.', '« Et avec ceci ? » propose d’ajouter un autre article à la commande.'),
        },
      ),
      dlg(
        b('Morning stop at the bakery-café', 'Passage matinal au comptoir'),
        b('Follow the clerk’s fast questions and pick the natural A1 answers.', 'Suivez les questions rapides au comptoir et choisissez les bonnes réponses.'),
        [['Serveuse', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! Je vous écoute, qu’est-ce qui vous ferait plaisir ?', 'Hello! What can I get for you?'],
          [1, {
            options: [
              'Bonjour ! Un café crème et un pain au chocolat, s’il vous plaît.',
              'Oui, je suis un café crème merci.',
              'Non, c’est tout hier.',
            ],
            explain: b('Open with Bonjour! + item + s’il vous plaît.', 'Répondez poliment avec Bonjour ! + commande + s’il vous plaît.'),
          }],
          [0, 'Très bien. Ce sera sur place ou à emporter ?', 'Very well. Is that for here or to go?'],
          [1, {
            options: [
              'À emporter, s’il vous plaît.',
              'Sur la baguette, merci.',
              'Je suis deux croissants.',
            ],
            explain: b('Choose between sur place (here) and à emporter (to go).', 'On choisit entre « sur place » et « à emporter ».'),
          }],
          [0, 'Et avec ceci, autre chose ?', 'And anything else with that?'],
          [1, 'Non merci, ce sera tout !', 'No thank you, that will be all!'],
        ],
      ),
      sort(
        b('Sort each line: Vendor question or Customer reply?', 'Classez : question du vendeur ou réponse du client ?'),
        [b('Vendor asks', 'Le vendeur demande'), b('Customer replies', 'Le client répond')],
        [
          ['Je vous écoute !', 0],
          ['Une tradition bien cuite, s’il vous plaît.', 1],
          ['Et avec ceci ?', 0],
          ['À emporter, merci.', 1],
          ['C’est tout pour vous ?', 0],
          ['Oui, ce sera tout !', 1],
        ],
      ),
      gap(
        P.complete,
        'Bonjour ! Je ___ une baguette pas trop ___ et un café crème, s’il vous plaît.',
        [['voudrais'], ['cuite']],
        {
          choices: [
            ['voudrais', 'suis', 'pars'],
            ['cuite', 'ouverte', 'grande'],
          ],
          explain: b('Je voudrais = I would like; pas trop cuite = not over-baked (for a baguette).', '« Je voudrais » est la formule polie et « pas trop cuite » précise la cuisson de la baguette.'),
        },
      ),
      ord(
        P.order,
        'Bonjour, je voudrais deux croissants au beurre.',
        {
          tr: 'Hello, I would like two butter croissants.',
          extra: ['sommes'],
          explain: b('Greeting + Je voudrais + quantity + item.', 'Salutation + « je voudrais » + quantité + produit.'),
        },
      ),
    ],
    [
      b('Je vous écoute = I’m ready for your order; Et avec ceci ? = Anything else?', 'Je vous écoute lance la commande ; Et avec ceci ? propose un ajout.'),
      b('Reply « Non merci, c’est tout ! » or « Ce sera tout ! » to close your order.', 'Répondez « Non merci, c’est tout ! » ou « Ce sera tout ! » pour conclure.'),
      b('Specify sur place (eat in) vs à emporter (takeaway) at cafés and bakeries.', 'Précisez sur place ou à emporter au café comme en boulangerie.'),
    ],
    [
      ['Je vous écoute', b('how can I help you?', 'que désirez-vous ?')],
      ['Et avec ceci ?', b('anything else with that?', 'désirez-vous autre chose ?')],
      ['ce sera tout', b('that will be all', 'je ne prends rien d’autre')],
      ['à emporter', b('to go / takeaway', 'à consommer ailleurs')],
      ['sur place', b('to eat/drink here', 'à consommer dans le lieu')],
    ],
  ),

  lesson(
    C,
    2,
    ['bakery-market-weights-quantities', 'boulangerie-marche-poids-quantites'],
    b('Weights, portions & ripeness at the market', 'Poids, portions et maturité au marché'),
    b('Catch weights in grams and kilos, containers, and vendor ripeness checks at market stalls.', 'Comprendre les poids en grammes et kilos, les contenants et les questions de maturité au marché.'),
    [
      b('Recognise weights: un kilo, un demi-kilo, cinq cents grammes', 'Comprendre les poids : un kilo, un demi-kilo, cinq cents grammes'),
      b('Spot containers and cuts: une barquette, une tranche, une botte', 'Identifier contenants et portions : une barquette, une tranche, une botte'),
      b('Answer vendor questions about ripeness (C’est pour aujourd’hui ?)', 'Répondre aux questions sur la maturité (C’est pour aujourd’hui ?)'),
    ],
    13,
    [
      card(
        b('Understanding weights and stall checks', 'Poids et petites questions du marché'),
        b(
          'Market vendors weigh fruit and cheese aloud: listen for **un demi-kilo** (= 500 g), **trois cents grammes**, **une barquette** (a punnet of berries), and **une tranche** (a slice). Vendors also ask **C’est pour aujourd’hui ?** to pick **bien mûr** (ripe now) or firmer produce, and **Il y en a un peu plus, ça va ?** when the scale goes slightly over.',
          'Sur les marchés, les commerçants pèsent à voix haute : **un demi-kilo** (500 g), **trois cents grammes**, **une barquette**, **une tranche**. Ils demandent aussi **C’est pour aujourd’hui ?** pour choisir des fruits **bien mûrs** ou plus fermes, et **Il y en a un peu plus, ça va ?** quand la balance dépasse légèrement.',
        ),
        {
          ex: [
            ['Un demi-kilo de tomates bien mûres, s’il vous plaît.', 'Half a kilo of nice ripe tomatoes, please.'],
            ['J’ai mis cinq cent vingt grammes, ça vous va ?', 'It’s 520 grams, is that okay for you?'],
          ],
        },
      ),
      flash(
        b('Market weights & portions', 'Poids et portions du marché'),
        [
          ['un demi-kilo', b('half a kilo (500 grams)', 'cinq cents grammes')],
          ['une barquette', b('a small punnet / berry box', 'petit récipient pour fraises ou framboises')],
          ['bien mûr', b('nice and ripe (ready today)', 'prêt à être mangé tout de suite')],
          ['une tranche', b('a slice (cheese, ham, melon)', 'morceau coupé finement')],
          ['ça va comme ça ?', b('is that amount okay?', 'la quantité sur la balance convient-elle ?')],
        ],
      ),
      doc(
        MARKET_TRANSCRIPT,
        b('Why does the vendor ask when the customer will eat the tomatoes?', 'Pourquoi le vendeur demande-t-il quand la cliente mangera les tomates ?'),
        [
          b('So he can select very ripe tomatoes ready for tonight’s salad', 'Pour lui choisir des tomates bien mûres prêtes pour ce soir'),
          b('Because the stall closes in thirty minutes', 'Parce que son étal ferme dans trente minutes'),
          b('Because he wants to charge double after 6 p.m.', 'Parce que le prix change le soir'),
          b('Because he ran out of strawberries completely', 'Parce qu’il n’a plus du tout de fraises'),
        ],
        {
          explain: b('Hearing « pour ce soir », he says: « je vous en choisis quatre bien mûres ! ».', 'Comme c’est pour le soir même, il choisit des tomates bien mûres.'),
        },
      ),
      mc(
        P.best,
        [
          'Si vous acceptez 310 grammes au lieu de 300 grammes',
          'Si vous voulez payer en pièces rouges uniquement',
          'Si vous préférez acheter un kilo complet de pain',
          'Si vous avez oublié votre sac à la maison',
        ],
        {
          fr: 'Le fromager dit : « Il y a trois cent dix grammes au lieu de trois cents, je vous le laisse ? » Que vérifie-t-il ?',
          explain: b('Vendors cannot cut exact grams to the digit, so they check if 10–20 grams extra is fine.', 'La coupe dépasse de 10 grammes ; il demande si ce poids un peu plus grand convient.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un demi-kilo', b('500 grams', 'cinq cents grammes')],
          ['une barquette', b('a small punnet', 'petite boîte de fruits')],
          ['une botte de radis', b('a bunch of radishes', 'bouquet lié de radis')],
          ['bien mûr', b('very ripe', 'mûr à point pour aujourd’hui')],
          ['un beau morceau', b('a nice piece / wedge', 'une belle part coupée')],
        ],
      ),
      dlg(
        b('Buying fruit & cheese at the stall', 'Acheter fruits et fromage au marché'),
        b('Answer the cheesemonger and fruit seller cleanly.', 'Répondez simplement aux questions du vendeur.'),
        [['Commerçant', 'm'], ['Vous', 'f2']],
        [
          [0, 'Bonjour ! Qu’est-ce que je vous mets aujourd’hui ?', 'Hello! What can I pack for you today?'],
          [1, {
            options: [
              'Une barquette de framboises et un demi-kilo de pêches, s’il vous plaît.',
              'Oui, je mets une barquette sur la balance.',
              'Non, je suis cinq cents grammes.',
            ],
            explain: b('State container/weight + item + s’il vous plaît.', 'Indiquez contenant/poids + produit + s’il vous plaît.'),
          }],
          [0, 'Les pêches, c’est pour aujourd’hui ou pour dans trois jours ?', 'Are the peaches for today or in three days?'],
          [1, {
            options: [
              'Pour aujourd’hui, bien mûres si possible !',
              'Oui, elles pèsent trois jours.',
              'Par carte sans contact, merci.',
            ],
            explain: b('Match the timing question: « Pour aujourd’hui, bien mûres ! ».', 'Précisez quand vous les mangez : « Pour aujourd’hui, bien mûres ! ».'),
          }],
          [0, 'J’ai cinq cent dix grammes de pêches, ça va comme ça ?', 'I have 510 grams of peaches, is that okay?'],
          [1, 'Oui, c’est parfait, merci !', 'Yes, that’s perfect, thank you!'],
        ],
      ),
      gap(
        P.complete,
        'Je voudrais un ___ de pommes et une ___ de framboises bien mûres.',
        [['kilo'], ['barquette']],
        {
          choices: [
            ['kilo', 'verre', 'billet'],
            ['barquette', 'chaise', 'fenêtre'],
          ],
          explain: b('un kilo de pommes (weight) and une barquette de framboises (berry punnet).', 'On achète les pommes au kilo et les framboises en barquette.'),
        },
      ),
      tip(
        b('« Qu’est-ce que je vous mets ? »', 'Comprendre « Qu’est-ce que je vous mets ? »'),
        b(
          'At markets, **mettre** means “to put into your bag / pack for you”. When a vendor asks **« Qu’est-ce que je vous mets ? »** or **« Je vous mets deux tranches ? »**, they are simply asking what to weigh and pack for you.',
          'Au marché, **mettre** signifie placer dans votre sac ou sur la balance. Quand le vendeur dit **« Qu’est-ce que je vous mets ? »**, il demande simplement ce qu’il prépare pour vous.',
        ),
      ),
    ],
    [
      b('un demi-kilo = 500 g; une barquette = punnet; une botte = bunch.', 'un demi-kilo = 500 g ; une barquette = petit contenant ; une botte = bouquet.'),
      b('C’est pour aujourd’hui ? lets the seller pick ripe (bien mûr) or firmer fruit.', 'C’est pour aujourd’hui ? permet de choisir des fruits bien mûrs ou plus fermes.'),
      b('Il y en a un peu plus, ça va ? checks if you accept a few extra grams.', 'Il y en a un peu plus, ça va ? vérifie si un léger dépassement de poids vous convient.'),
    ],
    [
      ['un demi-kilo', b('half a kilo (500 g)', 'cinq cents grammes')],
      ['une barquette', b('a punnet / small tray', 'petite boîte de fruits')],
      ['bien mûr', b('nice and ripe', 'prêt à manger aujourd’hui')],
      ['une tranche', b('a slice', 'fine part coupée')],
      ['ça va comme ça ?', b('is that amount okay?', 'ce poids vous convient-il ?')],
    ],
  ),

  lesson(
    C,
    3,
    ['bakery-market-prices-euros', 'boulangerie-marche-prix-euros'],
    b('Prices, euros, cents & payment', 'Prix, euros, centimes et paiement'),
    b('Hear prices accurately when centimes is omitted and handle cash or card checkout politely.', 'Saisir les prix à l’oral sans le mot centimes et gérer le paiement en espèces ou par carte.'),
    [
      b('Decode spoken euro amounts such as quatre euros quatre-vingts (4,80 €)', 'Décoder les prix à l’oral comme quatre euros quatre-vingts (4,80 €)'),
      b('Avoid confusing vingt (20) and quatre-vingts (80) after euros', 'Ne pas confondre vingt (20) et quatre-vingts (80) après euros'),
      b('Understand payment and change questions like Vous avez la petite monnaie ?', 'Comprendre les questions de paiement comme Vous avez la petite monnaie ?'),
    ],
    13,
    [
      card(
        b('How French prices sound aloud', 'Comment sonnent les prix en français'),
        b(
          'Vendors almost never say the word *centimes* in totals: **deux euros trente** = **2,30 €**, **sept euros cinquante** = **7,50 €**, **neuf euros quatre-vingt-dix** = **9,90 €**. Listen for **Ça vous fait…** (That comes to…), **Par carte ou en espèces ?** (Card or cash?), **sans contact** (tap/contactless), and **Vous avez l’appoint / la petite monnaie ?** (Do you have small coins?).',
          'À l’oral, on omet presque toujours le mot *centimes* : **deux euros trente** = **2,30 €**, **sept euros cinquante** = **7,50 €**. Repérez **Ça vous fait…** (total), **Par carte ou en espèces ?**, **sans contact** et **Vous avez la petite monnaie ?**.',
        ),
        {
          ex: [
            ['Ça vous fait six euros quarante, s’il vous plaît.', 'That comes to €6.40, please.'],
            ['Je règle par carte, sans contact.', 'I’m paying by contactless card.'],
          ],
        },
      ),
      trap(
        b('Watch where « euros » lands: 4,20 € vs 6,80 €', 'Attention à la place du mot « euros » !'),
        b(
          'Listen closely to **quatre-vingts** (80) vs **quatre euros vingt** (4,20 €)! In **quatre euros vingt**, *euros* comes before *vingt* (= €4.20). In **six euros quatre-vingts**, *quatre-vingts* comes after *euros* (= €6.80). And **quatre euros quatre-vingt-dix** = €4.90!',
          'Écoutez bien où tombe **euros** ! Dans **quatre euros vingt**, *euros* précède *vingt* (= 4,20 €). Dans **six euros quatre-vingts**, *quatre-vingts* arrive après *euros* (= 6,80 €), et **quatre euros quatre-vingt-dix** = 4,90 € !',
        ),
      ),
      doc(
        PRICE_TRANSCRIPT,
        b('How much is the total and how much change does the customer get back?', 'Quel est le montant total et combien la vendeuse rend-elle au client ?'),
        [
          b('Total is €5.80; she hands back €4.20 in change from €10.', 'Le total est de 5,80 € et la vendeuse rend 4,20 € sur un billet de 10 €.'),
          b('Total is €4.20; she hands back €5.80 in change.', 'Le total est de 4,20 € et elle rend 5,80 €.'),
          b('Total is €5.40; the customer pays by contactless card.', 'Le total est de 5,40 € et le client paie par carte.'),
          b('Total is €10.00; the vendor gives ten cents back.', 'Le total est de 10,00 € et elle rend dix centimes.'),
        ],
        {
          explain: b('« Ça vous fait cinq euros quatre-vingts » (€5.80) paid with €10 -> €4.20 back (« je vous rends quatre euros vingt »).', 'Total de 5,80 € réglé avec 10 € : il reste 4,20 € de monnaie rendue.'),
        },
      ),
      mc(
        P.best,
        [
          '8,90 €',
          '8,19 €',
          '18,90 €',
          '4,90 €',
        ],
        {
          fr: 'Vous entendez : « Pour les fraises et les pêches, ça vous fait huit euros quatre-vingt-dix ! » Quel est le bon montant ?',
          explain: b('huit = 8; quatre-vingt-dix = 90 -> 8,90 €.', 'huit (8) euros quatre-vingt-dix (90) = 8,90 €.'),
        },
      ),
      sort(
        b('Sort each phrase: Stating a total or Paying / closing?', 'Classez : annoncer le prix ou payer et saluer ?'),
        [b('Price & change', 'Prix et monnaie'), b('Paying & closing', 'Paiement et départ')],
        [
          ['Ça vous fait neuf euros trente.', 0],
          ['Je paie sans contact, s’il vous plaît.', 1],
          ['Je vous rends deux euros.', 0],
          ['Voici un billet de dix euros.', 1],
          ['C’est quatre euros quatre-vingts le kilo.', 0],
          ['Merci, bonne fin de journée !', 1],
        ],
      ),
      gap(
        P.complete,
        'Ça vous ___ six euros ___ ! Vous réglez par carte ou en espèces ?',
        [['fait'], ['cinquante']],
        {
          choices: [
            ['fait', 'mange', 'parle'],
            ['cinquante', 'lundi', 'beaucoup'],
          ],
          explain: b('Ça vous fait [amount] = That comes to [amount]; six euros cinquante = €6.50.', '« Ça vous fait… » annonce le total, suivi ici de « cinquante » centimes.'),
        },
      ),
      ord(
        P.order,
        'Ça vous fait cinq euros vingt, s’il vous plaît.',
        {
          tr: 'That comes to five euros twenty, please.',
          extra: ['carte'],
          explain: b('Ça vous fait + euro amount + s’il vous plaît.', 'Formule type de caisse : « Ça vous fait » + montant + « s’il vous plaît ».'),
        },
      ),
      write(
        b('Write a short market or bakery exchange', 'Écrivez un court échange au marché ou à la boulangerie'),
        b('Write 20–40 words showing a polite counter order: greet the vendor, ask for two items (include a weight or quantity), answer « C’est tout ? », and say how you pay.', 'Écrivez 20 à 40 mots pour passer une commande polie : saluez, demandez deux produits avec un poids ou une quantité, répondez à « C’est tout ? » et précisez votre mode de paiement.'),
        20,
        40,
        [
          b('Include a polite greeting and je voudrais', 'Inclure une salutation et je voudrais'),
          b('Specify one quantity or weight (deux, un demi-kilo, une barquette…)', 'Préciser une quantité ou un poids'),
          b('Close with « C’est tout » and payment method (carte / espèces)', 'Terminer avec « C’est tout » et le moyen de paiement'),
        ],
        'Bonjour madame ! Je voudrais un demi-kilo de tomates bien mûres et une baguette bien cuite, s’il vous plaît. Oui, merci, ce sera tout ! Je paie par carte sans contact. Bonne journée !',
      ),
    ],
    [
      b('Drop of centimes: deux euros trente = €2.30; huit euros quatre-vingts = €8.80.', 'On omet centimes : deux euros trente = 2,30 € ; huit euros quatre-vingts = 8,80 €.'),
      b('Listen closely for where euros falls (quatre euros vingt = €4.20 vs six euros quatre-vingts = €6.80).', 'Repérez la place du mot euros (4,20 € contre 6,80 €).'),
      b('Ça vous fait… states the total; en espèces = in cash; sans contact = contactless.', 'Ça vous fait… annonce le total ; en espèces = en liquide ; sans contact = par carte posée.'),
    ],
    [
      ['ça vous fait…', b('that comes to…', 'le total s’élève à…')],
      ['la petite monnaie', b('small change / coins', 'petites pièces pour compléter')],
      ['en espèces', b('in cash', 'en billets et pièces')],
      ['sans contact', b('contactless card tap', 'paiement rapide en posant la carte')],
      ['je vous rends…', b('I’m giving you … back in change', 'voici votre monnaie rendue')],
    ],
  ),
];

export default lessons;
