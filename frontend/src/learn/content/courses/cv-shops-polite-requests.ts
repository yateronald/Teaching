import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Every great café or bakery visit in French relies on short, polite phrases. In this A1 course, you will learn how to greet shopkeepers properly, ask prices, order with « Je voudrais », borrow a pen, check opening hours, and leave with a warm « Bonne journée ! ».',
    'Chaque visite réussie dans une boulangerie ou un café repose sur de courtes formules polies. Dans ce cours A1, apprenez à saluer les commerçants, demander un prix, commander avec « Je voudrais », emprunter un stylo, vérifier les horaires et dire « Bonne journée ! ».',
  ),
  outcomes: [
    b('Greet shop staff properly and ask prices clearly at any counter', 'Saluer un commerçant et demander les prix clairement au comptoir'),
    b('Ask politely for small items, water, napkins, or to borrow a pen', 'Demander poliment un verre d’eau, une serviette ou emprunter un stylo'),
    b('Conjugate vouloir in the present tense for polite requests', 'Conjuguer vouloir au présent pour formuler des demandes'),
    b('Check opening hours and close every interaction gracefully', 'Vérifier les horaires d’ouverture et prendre congé poliment'),
  ],
};

const C = 'cv-shops-polite-requests';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['asking-prices-and-ordering-politely', 'demander-un-prix-et-commander'],
    b('Asking prices & ordering politely', 'Demander un prix et commander poliment'),
    b('Start every shop interaction with Bonjour, ask what something costs, and order with Je voudrais.', 'Commencer chaque achat par Bonjour, demander un prix et commander avec Je voudrais.'),
    [
      b('Always open with Bonjour before asking a question', 'Toujours dire Bonjour avant de poser une question'),
      b('Ask prices naturally with C’est combien ? or Combien coûte… ?', 'Demander un prix avec C’est combien ? ou Combien coûte… ?'),
      b('Order food or items politely with Je voudrais… s’il vous plaît', 'Commander poliment avec Je voudrais… s’il vous plaît'),
    ],
    13,
    [
      card(
        b('Golden shop phrases', 'Les phrases d’or en magasin'),
        b(
          'In French shops and cafés, **Bonjour !** + **s’il vous plaît** + **merci** work magic. To order or buy, say **Je voudrais…** (I would like…)—softer than *Je veux*. To ask a price, use **C’est combien ?** or **Ça coûte combien ?**',
          'Dans les commerces et cafés, **Bonjour !** + **s’il vous plaît** + **merci** ouvrent toutes les portes. Pour commander, dites **Je voudrais…** (plus doux que *Je veux*). Pour un prix, demandez **C’est combien ?** ou **Ça coûte combien ?**',
        ),
        {
          table: {
            head: [b('Phrase', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['Bonjour !', b('Hello!', 'indispensable en entrant')],
              ['Je voudrais un café, s’il vous plaît.', b('I would like a coffee, please.', 'commande polie')],
              ['C’est combien, s’il vous plaît ?', b('How much is it, please?', 'demander le prix')],
              ['Ça fait combien en tout ?', b('How much is it all together?', 'demander le total')],
              ['Je peux payer par carte ?', b('Can I pay by card?', 'vérifier le mode de paiement')],
            ],
          },
          ex: [
            ['Bonjour madame ! Je voudrais deux croissants, s’il vous plaît.', 'Hello madam! I would like two croissants, please.'],
            ['Excusez-moi, cette bouteille d’eau, c’est combien ?', 'Excuse me, how much is this bottle of water?'],
          ],
        },
      ),
      culture(
        b('Never skip « Bonjour » in French shops', 'Ne sautez jamais le « Bonjour »'),
        b(
          'In France, walking straight up to a baker or cashier and saying *« Un café ! »* or *« C’est combien ? »* without **Bonjour** first is seen as very rude. Even when you only look around, say **Bonjour !** when entering a small shop.',
          'En France, arriver devant un vendeur et dire tout de suite *« Un café ! »* ou *« C’est combien ? »* sans **Bonjour** paraît très impoli. Même si vous regardez seulement, dites **Bonjour !** en entrant.',
        ),
      ),
      flash(
        b('Counter essentials', 'Au comptoir'),
        [
          ['Je voudrais…', b('I would like…', 'demander poliment')],
          ['s’il vous plaît', b('please (polite)', 'formule de politesse')],
          ['C’est combien ?', b('How much is it?', 'demander le prix')],
          ['et avec ceci ?', b('and anything else?', 'question du vendeur')],
          ['Ce sera tout, merci.', b('That will be all, thank you.', 'terminer sa commande')],
        ],
      ),
      mc(
        P.best,
        [
          'Bonjour ! Je voudrais une baguette et un croissant, s’il vous plaît.',
          'Donnez une baguette et un croissant.',
          'Combien coûte merci croissant ?',
          'Je suis une baguette, s’il vous plaît.',
        ],
        {
          fr: 'Vous entrez dans une boulangerie le matin :',
          explain: b('Start with Bonjour !, use Je voudrais…, and add s’il vous plaît.', 'Commencez par Bonjour !, employez Je voudrais… et ajoutez s’il vous plaît.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour monsieur ! ___ ce sandwich, s’il vous plaît ? — Il ___ cinq euros.',
        [['C’est combien'], ['coûte']],
        {
          choices: [
            ['C’est combien', 'C’est merci', 'Je suis'],
            ['coûte', 'voudrais', 'achète'],
          ],
          explain: b('C’est combien…? asks the price; Il coûte… states how much it costs.', 'C’est combien… ? demande le prix ; Il coûte… donne le montant.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je voudrais…', b('I would like…', 'commande polie')],
          ['Et avec ceci ?', b('Anything else?', 'le vendeur demande la suite')],
          ['Ce sera tout.', b('That will be all.', 'fin de commande')],
          ['Ça fait quatre euros.', b('That comes to four euros.', 'montant total à payer')],
        ],
      ),
      ord(
        P.order,
        'Je voudrais un café, s’il vous plaît.',
        {
          tr: b('I would like a coffee, please.', 'Je voudrais un café, s’il vous plaît.'),
          extra: ['combien'],
          explain: b('Je voudrais + un café, + s’il vous plaît.', 'Je voudrais + un café, + s’il vous plaît.'),
        },
      ),
      dlg(
        b('At the neighbourhood bakery', 'À la boulangerie du quartier'),
        b('You buy bread and ask the price of a pastry.', 'Vous achetez du pain et demandez le prix d’une pâtisserie.'),
        [['Boulangère', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour monsieur ! Vous désirez ?', b('Hello sir! What would you like?', 'Bonjour monsieur ! Vous désirez ?')],
          [1, {
            options: [
              'Bonjour madame ! Je voudrais une baguette tradition, s’il vous plaît.',
              'Une baguette tradition maintenant.',
              'Bonjour ! Vous êtes combien ?',
            ],
            explain: b('Always greet back (Bonjour madame !) and order with Je voudrais…', 'Répondez par Bonjour madame ! et commandez avec Je voudrais…'),
          }],
          [0, 'Voilà ! Et avec ceci ?', b('Here you go! Anything else?', 'Voilà ! Et avec ceci ?')],
          [1, {
            options: [
              'C’est combien, la tarte aux fraises ? — Ah super, j’en prends une. Ce sera tout, merci !',
              'C’est combien, merci au revoir !',
              'Non, je voudrais une autre boulangerie.',
            ],
            explain: b('Ask the price politely with C’est combien… ? and close with Ce sera tout, merci !', 'Demandez le prix avec C’est combien… ? et terminez par Ce sera tout, merci !'),
          }],
        ],
      ),
      mc(
        b('What does « Et avec ceci ? » mean at a shop counter?', 'Que veut dire « Et avec ceci ? » à la caisse ?'),
        [
          b('Would you like anything else?', 'Souhaitez-vous autre chose ?'),
          b('Do you have a credit card?', 'Avez-vous une carte bancaire ?'),
          b('Where do you live?', 'Où habitez-vous ?'),
          b('Please open the door.', 'Ouvrez la porte s’il vous plaît.'),
        ],
        {
          explain: b('Vendors say « Et avec ceci ? » to ask if you want any additional items.', 'Les commerçants disent « Et avec ceci ? » pour savoir si vous voulez autre chose.'),
        },
      ),
    ],
    [
      b('Always say Bonjour before ordering or asking a price.', 'Dites toujours Bonjour avant de commander ou demander un prix.'),
      b('Order with Je voudrais… s’il vous plaît and finish with Ce sera tout, merci.', 'Commandez avec Je voudrais… s’il vous plaît et terminez par Ce sera tout, merci.'),
      b('Ask prices simply: C’est combien ? or Ça coûte combien ?', 'Demandez un prix simplement : C’est combien ? ou Ça coûte combien ?'),
    ],
    [
      ['Je voudrais', b('I would like', 'formule polie de commande')],
      ['C’est combien ?', b('How much is it?', 'demander le prix')],
      ['Et avec ceci ?', b('Anything else?', 'question du vendeur')],
      ['Ce sera tout', b('That will be all', 'je ne prends rien d’autre')],
      ['coûter', b('to cost', 'avoir un prix')],
    ],
  ),

  lesson(
    C,
    2,
    ['borrowing-a-pen-small-favours', 'emprunter-un-stylo-et-petits-services'],
    b('Borrowing a pen & small requests', 'Emprunter un stylo et petits services'),
    b('Ask for a pen, a glass of water, a napkin, or the restroom key politely, and conjugate vouloir.', 'Demander un stylo, un verre d’eau, une serviette ou les toilettes poliment, et conjuguer vouloir.'),
    [
      b('Ask for small items or favours using Est-ce que je peux… ?', 'Demander un petit service avec Est-ce que je peux… ?'),
      b('Ask to borrow something with Est-ce que je peux vous emprunter… ?', 'Emprunter un objet avec Est-ce que je peux vous emprunter… ?'),
      b('Conjugate vouloir in the present tense', 'Conjuguer vouloir au présent'),
    ],
    13,
    [
      card(
        b('Polite everyday requests', 'Petites demandes du quotidien'),
        b(
          'In a café, post office, or shop, use **Excusez-moi** + **Est-ce que je peux… ?** Useful A1 requests: **Est-ce que je peux vous emprunter un stylo ?** (borrow a pen), **Je peux avoir un verre d’eau, s’il vous plaît ?** (a glass of water), **Vous avez une serviette ?** (a napkin), and **Où sont les toilettes, s’il vous plaît ?**',
          'Dans un café, un bureau ou un magasin, dites **Excusez-moi** + **Est-ce que je peux… ?** Exemples utiles : **Est-ce que je peux vous emprunter un stylo ?**, **Je peux avoir un verre d’eau, s’il vous plaît ?**, **Vous avez une serviette ?** et **Où sont les toilettes, s’il vous plaît ?**',
        ),
        {
          ex: [
            ['Excusez-moi, est-ce que je peux vous emprunter un stylo deux minutes ?', 'Excuse me, may I borrow a pen from you for two minutes?'],
            ['Je peux avoir une carafe d’eau et une serviette, s’il vous plaît ?', 'May I have a jug of water and a napkin, please?'],
          ],
        },
      ),
      tip(
        b('Je voudrais vs Je veux', 'Je voudrais ou Je veux ?'),
        b(
          '**Vouloir** means *to want*, and it is important to know its conjugation (**je veux, nous voulons**). However, when speaking to a server or cashier, always soften it to **Je voudrais** (*I would like*)—saying *« Je veux un café ! »* sounds demanding.',
          '**Vouloir** signifie *désirer*, et il est essentiel de connaître sa conjugaison (**je veux, nous voulons**). Mais au café ou en boutique, dites plutôt **Je voudrais** : *« Je veux un café ! »* paraît brusque.',
        ),
      ),
      flash(
        b('Small café & shop items', 'Petits objets utiles'),
        [
          ['un stylo', b('a pen', 'pour écrire ou signer')],
          ['un sac', b('a bag', 'pour porter ses achats')],
          ['une serviette', b('a napkin / serviette', 'papier ou tissu pour s’essuyer')],
          ['un verre d’eau', b('a glass of water', 'eau gratuite dans un café en France')],
          ['les toilettes', b('the restrooms / toilets', 'toujours au pluriel en français')],
        ],
      ),
      conj(
        'vouloir',
        b('present tense', 'présent'),
        [
          ['je', 'veux'],
          ['tu', 'veux'],
          ['il / elle', 'veut'],
          ['nous', 'voulons'],
          ['vous', 'voulez'],
          ['ils / elles', 'veulent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the x in je veux, tu veux, and -eu- changing to -ou- in nous voulons, vous voulez!', 'Remarquez le x à je veux, tu veux, et le changement -eu- → -ou- pour nous voulons, vous voulez !'),
        },
      ),
      mc(
        P.best,
        [
          'Excusez-moi, est-ce que je peux vous emprunter un stylo ?',
          'Donnez-moi un stylo maintenant.',
          'Où est votre stylo ? Je veux.',
          'Est-ce que je peux acheter les toilettes ?',
        ],
        {
          fr: 'Vous devez signer un formulaire mais vous n’avez pas de stylo :',
          explain: b('Excusez-moi, est-ce que je peux vous emprunter un stylo ? is polite and clear.', 'Excusez-moi, est-ce que je peux vous emprunter un stylo ? est poli et précis.'),
        },
      ),
      sort(
        b('Sort into Polite request or Too blunt/rude.', 'Classez : demande polie ou trop directe.'),
        [b('Polite & natural', 'Poli et naturel'), b('Too blunt', 'Trop brusque')],
        [
          ['Excusez-moi, je peux avoir de l’eau ?', 0],
          ['Je voudrais un thé, s’il vous plaît.', 0],
          ['Où sont les toilettes, s’il vous plaît ?', 0],
          ['Un thé. Vite.', 1],
          ['Je veux un stylo maintenant.', 1],
          ['Donnez-moi un sac.', 1],
        ],
      ),
      gap(
        P.complete,
        'Excusez-moi, je ___ avoir une serviette, s’il vous plaît ? Et où ___ les toilettes ?',
        [['peux'], ['sont']],
        {
          choices: [
            ['peux', 'veux', 'suis'],
            ['sont', 'est', 'ont'],
          ],
          explain: b('Je peux avoir… ? = May I have…?; les toilettes is always plural → où sont les toilettes ?', 'Je peux avoir… ? pour demander ; les toilettes est toujours pluriel → où sont… ?'),
        },
      ),
      dlg(
        b('At a café terrace', 'À la terrasse d’un café'),
        b('You ask the waiter for water, napkins, and a pen to sign the card slip.', 'Vous demandez au serveur de l’eau, des serviettes et un stylo.'),
        [['Vous', 'f'], ['Serveur', 'm']],
        [
          [0, {
            options: [
              'Excusez-moi monsieur, est-ce que nous pouvons avoir une carafe d’eau, s’il vous plaît ?',
              'Monsieur, nous voulons vite l’eau maintenant.',
              'Excusez-moi, où sont votre stylo d’eau ?',
            ],
            explain: b('Excusez-moi + est-ce que nous pouvons avoir… + s’il vous plaît is completely natural.', 'Excusez-moi + est-ce que nous pouvons avoir… + s’il vous plaît est très poli.'),
          }],
          [1, 'Bien sûr, je vous apporte ça tout de suite ! Vous voulez autre chose ?', b('Of course, I will bring that right away! Would you like anything else?', 'Bien sûr, je vous apporte ça tout de suite ! Vous voulez autre chose ?')],
          [0, {
            options: [
              'Oui, est-ce que je peux aussi vous emprunter un stylo pour remplir ce papier ?',
              'Oui, je veux les toilettes sur la table.',
              'Non, donnez-moi votre serviette de stylo.',
            ],
            explain: b('Est-ce que je peux vous emprunter un stylo… ? asks politely to borrow a pen.', 'Est-ce que je peux vous emprunter un stylo… ? est parfait pour emprunter.'),
          }],
          [1, 'Tenez, voilà un stylo ! Prenez votre temps.', b('Here you go, a pen! Take your time.', 'Tenez, voilà un stylo ! Prenez votre temps.')],
        ],
      ),
      ord(
        P.order,
        'Où sont les toilettes, s’il vous plaît ?',
        {
          tr: b('Where are the restrooms, please?', 'Où sont les toilettes, s’il vous plaît ?'),
          extra: ['est'],
          explain: b('Où sont + les toilettes, + s’il vous plaît ?', 'Où sont + les toilettes, + s’il vous plaît ?'),
        },
      ),
    ],
    [
      b('Soften requests with Excusez-moi, Je peux avoir… ?, and s’il vous plaît.', 'Adoucissez chaque demande avec Excusez-moi, Je peux avoir… ? et s’il vous plaît.'),
      b('Use Je voudrais instead of Je veux at counters and cafés.', 'Préférez Je voudrais à Je veux au comptoir ou au café.'),
      b('les toilettes is always plural: Où sont les toilettes ?', 'les toilettes est toujours pluriel : Où sont les toilettes ?'),
    ],
    [
      ['emprunter', b('to borrow', 'prendre temporairement et rendre')],
      ['un stylo', b('a pen', 'objet pour écrire')],
      ['une serviette', b('a napkin', 'papier pour s’essuyer')],
      ['un verre d’eau', b('a glass of water', 'eau servie au verre')],
      ['les toilettes', b('the restrooms', 'toujours au pluriel')],
    ],
  ),

  lesson(
    C,
    3,
    ['opening-hours-and-closing-politely', 'horaires-d-ouverture-et-au-revoir'],
    b('Opening hours & closing politely', 'Horaires d’ouverture et formules de départ'),
    b('Ask when a shop opens or closes, say you are just browsing, and say goodbye warmly.', 'Demander à quelle heure ouvre ou ferme un commerce, dire qu’on regarde seulement et partir poliment.'),
    [
      b('Confirm opening and closing hours with Vous ouvrez / fermez à quelle heure ?', 'Demander les horaires avec Vous ouvrez / fermez à quelle heure ?'),
      b('Tell a helpful clerk politely « Je regarde juste, merci »', 'Répondre gentiment « Je regarde juste, merci » à un vendeur'),
      b('Use the right parting wish: Bonne journée ! Bonne soirée ! Bon week-end !', 'Choisir le bon souhait de départ : Bonne journée ! Bonne soirée ! Bon week-end !'),
    ],
    13,
    [
      card(
        b('Checking hours & leaving nicely', 'Vérifier les horaires et partir poliment'),
        b(
          'Need to check hours? Ask: **Vous ouvrez à quelle heure ?** (What time do you open?), **Vous fermez à quelle heure ?** (What time do you close?), or **Vous êtes ouverts le dimanche ?** If a clerk asks *« Je peux vous aider ? »* while you browse, smile and say: **« Merci, je regarde juste ! »** When leaving—even if you bought nothing—always say **Merci, bonne journée !** or **Merci, bonne soirée !**',
          'Pour vérifier les horaires, demandez : **Vous ouvrez à quelle heure ?**, **Vous fermez à quelle heure ?**, ou **Vous êtes ouverts le dimanche ?** Si un vendeur vous propose son aide, répondez simplement : **« Merci, je regarde juste ! »** En sortant — même sans rien acheter — dites **Merci, bonne journée !** ou **Merci, bonne soirée !**',
        ),
        {
          ex: [
            ['Excusez-moi, vous fermez à quelle heure ce soir ?', 'Excuse me, what time do you close tonight?'],
            ['Merci beaucoup, au revoir et bonne soirée !', 'Thank you very much, goodbye and have a nice evening!'],
          ],
        },
      ),
      trap(
        b('Bonjour vs Bonne journée !', 'Bonjour ou Bonne journée ?'),
        b(
          'Use **Bonjour** when you **arrive** and greet someone. Use **Bonne journée** (daytime) or **Bonne soirée** (evening) when you **leave**! Saying *Bonjour* as you walk out sounds backwards.',
          'Dites **Bonjour** en **arrivant**. Dites **Bonne journée** (la journée) ou **Bonne soirée** (le soir) en **partant** ! Dire *Bonjour* au moment de sortir surprend toujours.',
        ),
      ),
      flash(
        b('Hours & goodbyes', 'Horaires et au revoir'),
        [
          ['Vous ouvrez à quelle heure ?', b('What time do you open?', 'demander l’heure d’ouverture')],
          ['Vous fermez à quelle heure ?', b('What time do you close?', 'demander l’heure de fermeture')],
          ['Je regarde juste, merci.', b('I am just looking, thanks.', 'quand on n’a pas encore choisi')],
          ['Bonne journée !', b('Have a nice day!', 'en partant en journée')],
          ['Bon week-end !', b('Have a nice weekend!', 'le vendredi ou samedi')],
        ],
      ),
      mc(
        P.best,
        [
          'Bonjour ! Non merci, je regarde juste pour le moment !',
          'Non, je ne veux pas vous aider.',
          'Bonjour, vous fermez à merci !',
          'Oui, au revoir et bonne journée.',
        ],
        {
          fr: 'Dans une librairie, une vendeuse dit : « Bonjour ! Je peux vous aider ? » Vous voulez seulement regarder les livres :',
          explain: b('Je regarde juste (or Je regarde seulement) politely declines help while browsing.', 'Je regarde juste est la réponse polie et habituelle quand on flâne dans une boutique.'),
        },
      ),
      gap(
        P.complete,
        'Excusez-moi, vous ___ à quelle heure le samedi ? — À dix-neuf heures ! — Merci beaucoup, ___ !',
        [['fermez'], ['bonne journée']],
        {
          choices: [
            ['fermez', 'regarde', 'voulez'],
            ['bonne journée', 'bonjour', 'enchanté'],
          ],
          explain: b('vous fermez = you close; bonne journée = parting wish during the day.', 'vous fermez = heure de fermeture ; bonne journée = formule en partant.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Vous êtes ouverts le dimanche ?', b('Are you open on Sundays?', 'vérifier l’ouverture dominicale')],
          ['Je regarde juste.', b('I am just browsing.', 'je ne cherche rien de précis encore')],
          ['À quelle heure… ?', b('At what time…?', 'demander un horaire')],
          ['Bonne soirée !', b('Have a good evening!', 'en partant le soir')],
        ],
      ),
      dlg(
        b('Checking the pharmacy hours', 'Vérifier les horaires à la pharmacie'),
        b('You ask about Sunday hours before heading out.', 'Vous demandez les horaires du dimanche avant de sortir.'),
        [['Vous', 'f'], ['Pharmacien', 'm']],
        [
          [0, 'Excusez-moi monsieur, vous êtes ouverts le samedi après-midi ?', b('Excuse me sir, are you open on Saturday afternoon?', 'Excusez-moi monsieur, vous êtes ouverts le samedi après-midi ?')],
          [1, 'Oui, nous sommes ouverts de neuf heures à dix-neuf heures sans pause.', b('Yes, we are open from nine a.m. to seven p.m. without a break.', 'Oui, nous sommes ouverts de 9 h à 19 h sans pause.')],
          [0, {
            options: [
              'Parfait ! Et vous fermez le dimanche ?',
              'Parfait ! Et vous regardez juste le dimanche ?',
              'Bonjour ! Vous êtes à quelle heure le dimanche ?',
            ],
            explain: b('Et vous fermez le dimanche ? checks Sunday closing naturally.', 'Et vous fermez le dimanche ? vérifie simplement si c’est fermé le dimanche.'),
          }],
          [1, 'Oui, le dimanche c’est fermé. Merci et bonne journée à vous !', b('Yes, on Sunday it is closed. Thank you and have a nice day!', 'Oui, le dimanche c’est fermé. Merci et bonne journée à vous !')],
          [0, {
            options: [
              'Merci beaucoup ! Au revoir, bonne journée !',
              'Bonjour monsieur, à jamais !',
              'Ce sera tout, bonjour !',
            ],
            explain: b('Echo Bonne journée ! warmly when walking out.', 'Répondez par Merci beaucoup ! Au revoir, bonne journée ! en sortant.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Excusez-moi, vous ouvrez à quelle heure demain ?',
        {
          tr: b('Excuse me, what time do you open tomorrow?', 'Excusez-moi, vous ouvrez à quelle heure demain ?'),
          extra: ['ferme'],
          explain: b('Excusez-moi, + vous ouvrez + à quelle heure + demain ?', 'Excusez-moi, + vous ouvrez + à quelle heure + demain ?'),
        },
      ),
      write(
        b('Write a short shop exchange', 'Écrire un court échange dans un café'),
        b('Write a 4-line polite mini-dialogue (20–45 words) in a café or bakery: greet the server, order one drink or pastry, ask the closing time, and say goodbye politely.', 'Écrivez un mini-dialogue poli de 4 répliques (20–45 mots) dans un café ou une boulangerie : dites bonjour, commandez une boisson ou pâtisserie, demandez l’heure de fermeture et dites au revoir poliment.'),
        20,
        45,
        [
          b('Polite greeting and Je voudrais order', 'Bonjour et commande avec Je voudrais'),
          b('Question about closing time', 'Question sur l’heure de fermeture'),
          b('Warm goodbye (Bonne journée / soirée)', 'Au revoir poli (Bonne journée / soirée)'),
        ],
        '— Bonjour ! Je voudrais un thé et un croissant, s’il vous plaît. — Voilà ! — Merci ! Vous fermez à quelle heure ce soir ? — À vingt heures. — Parfait, merci beaucoup et bonne journée !',
        { phrases: ['Je voudrais', 'fermez à quelle heure', 'bonne journée'] },
      ),
    ],
    [
      b('Ask hours clearly: Vous ouvrez / fermez à quelle heure ? Vous êtes ouverts le dimanche ?', 'Demandez les horaires : Vous ouvrez / fermez à quelle heure ? Vous êtes ouverts le dimanche ?'),
      b('Decline help politely when browsing: « Merci, je regarde juste ! »', 'Quand vous regardez seulement : « Merci, je regarde juste ! »'),
      b('Say Bonjour on arrival, and Bonne journée / Bonne soirée when leaving.', 'Dites Bonjour en arrivant, et Bonne journée / Bonne soirée en partant.'),
    ],
    [
      ['ouvrir', b('to open', 'commencer l’accueil des clients')],
      ['fermer', b('to close', 'terminer la journée')],
      ['Je regarde juste', b('I am just looking', 'je visite sans besoin d’aide')],
      ['Bonne journée !', b('Have a nice day!', 'au revoir en journée')],
      ['le week-end', b('the weekend', 'samedi et dimanche')],
    ],
  ),
];

export default lessons;
