import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Prepare for the first section of the modernized TEF Compréhension orale (40 questions in 40 minutes, single-play tunnel format, zero guessing penalty). At A1 level, train your ear to recognize places, speakers, everyday requests, and polite social formulas immediately on the first and only play.',
    'Préparez dès le niveau A1 l’épreuve modernisée de Compréhension orale du TEF (40 questions en 40 minutes, format tunnel à écoute unique, sans point négatif). Entraînez votre oreille à identifier lieux, interlocuteurs, demandes simples et formules de politesse dès la première et unique écoute.',
  ),
  outcomes: [
    b('Navigate the 2026 TEF Listening rules calmly (single play, tunnel order, zero blank answers)', 'Maîtriser les règles du TEF CO 2026 (écoute unique, ordre imposé, aucune case vide)'),
    b('Identify shops, clinics, cafés, stations, and post offices from 1-2 spoken clues', 'Reconnaître commerces, cliniques, cafés, gares et postes à partir de deux indices sonores'),
    b('Understand polite greetings, offers, apologies, and gentle refusals in French & Québec French', 'Comprendre salutations, offres, excuses et refus polis en français de France et du Québec'),
    b('Pinpoint speaker intention (asking, thanking, offering help, apologizing) under 25-second timers', 'Repérer l’intention du locuteur (demander, remercier, proposer, s’excuser) sous chrono de 25 secondes'),
  ],
};

const C = 'tef26-co-01';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-01-l1-tef-format-place-clues', 'tef26-co-01-l1-format-tef-et-reperage-lieu'],
    b('TEF CO format & place recognition', 'Format TEF CO 2026 et repérage du lieu'),
    b('Learn the single-play TEF Listening rules and catch instant audio clues for pharmacies, cafés, stations, and post offices.', 'Découvrir les règles d’écoute unique du TEF et repérer aussitôt pharmacie, restaurant, gare ou bureau de poste.'),
    [
      b('Understand the 40-question, 40-minute single-play tunnel rules with zero negative penalty', 'Connaître le format de 40 questions en 40 minutes à écoute unique sans point négatif'),
      b('Recognize everyday places from 2 keyword clues in short 10-to-30-word clips', 'Identifier un lieu du quotidien grâce à deux mots clés dans des messages courts'),
      b('Distinguish customer vs staff roles on single play', 'Distinguer client et employé dès la première écoute'),
    ],
    12,
    [
      exam(
        b('TEF Listening 2026: 40 Questions, Single Play, Zero Penalty', 'TEF Compréhension orale 2026 : 40 questions, écoute unique, zéro pénalité'),
        b(
          'In the modernized **TEF Compréhension orale**, you answer **40 MCQs in 40 minutes**. Audio clips play **ONLY ONCE** in a **tunnel format** (you cannot pause, replay, or jump back to an earlier item). Good news: there is **zero penalty** for wrong answers! In Part 1, match each short recording immediately to the right **place**, **object**, or **person**.',
          'Dans le **TEF Compréhension orale** modernisé, vous répondez à **40 QCM en 40 minutes**. Chaque enregistrement passe **UNE SEULE FOIS** en **format tunnel** (impossible de réécouter ou de revenir en arrière). Bonne nouvelle : il n’y a **aucun point négatif** ! Dès les premières questions, associez chaque court audio au bon **lieu**, **objet** ou **interlocuteur**.',
        ),
      ),
      card(
        b('Catch two sound clues in the first three seconds', 'Saisir deux indices sonores en trois secondes'),
        b(
          'Never wait for every word. Catch **one noun** and **one action verb** to lock in the place immediately:',
          'N’attendez pas de tout comprendre. Saisissez **un nom clé** et **un verbe d’action** pour trouver le lieu tout de suite :',
        ),
        {
          ex: [
            ['Voici votre ordonnance et ces comprimés.', b('Prescription + tablets = at the pharmacy.', 'Ordonnance + comprimés = à la pharmacie.')],
            ['Le train pour Lyon part du quai numéro trois.', b('Train + platform number = at the train station.', 'Train + numéro de quai = à la gare.')],
            ['Voulez-vous un dessert ou l’addition ?', b('Dessert + bill = at the restaurant.', 'Dessert + addition = au restaurant.')],
            ['Je voudrais envoyer ce colis au Canada.', b('Send + parcel = at the post office.', 'Envoyer + colis = au bureau de poste.')],
          ],
        },
      ),
      flash(
        b('Essential place clue words', 'Mots clés essentiels pour identifier le lieu'),
        [
          ['une ordonnance', b('a medical prescription', 'papier du médecin pour acheter un médicament')],
          ['le quai', b('train platform', 'bord où s’arrête le train en gare')],
          ['l’addition (f.)', b('the restaurant bill / check', 'note à payer à la fin du repas')],
          ['un colis', b('a parcel / package', 'paquet envoyé par la poste')],
          ['le guichet', b('service counter / ticket window', 'comptoir d’accueil ou de vente')],
          ['la caisse', b('checkout / cash desk', 'endroit où l’on paie ses achats')],
        ],
      ),
      hear(
        'Bonjour monsieur, prenez ces comprimés deux fois par jour avec un grand verre d’eau. Voici aussi votre ordonnance.',
        b('Where is this scene taking place?', 'Où se passe cette scène ?'),
        [
          b('At a pharmacy', 'À la pharmacie'),
          b('At a train station', 'À la gare'),
          b('At a restaurant', 'Au restaurant'),
          b('At a post office', 'Au bureau de poste'),
        ],
        {
          voice: 'f',
          timer: 20,
          explain: b('"Comprimés" (tablets) + "ordonnance" (prescription) clearly place this conversation at a pharmacy.', 'Les mots « comprimés » et « ordonnance » situent clairement l’échange à la pharmacie.'),
        },
      ),
      hear(
        'Vous avez déjà choisi votre plat ? Aujourd’hui, nous avons une excellente soupe de légumes et du poisson grillé.',
        b('Who is speaking here?', 'Qui parle ici ?'),
        [
          b('A restaurant server', 'Un serveur de restaurant'),
          b('A bus driver', 'Un chauffeur de bus'),
          b('A pharmacist', 'Un pharmacien'),
          b('A postal clerk', 'Un employé de la poste'),
        ],
        {
          voice: 'm',
          timer: 20,
          explain: b('"Choisir votre plat", "soupe de légumes", and "poisson grillé" show a waiter taking an order.', '« Votre plat », « soupe » et « poisson grillé » indiquent un serveur au restaurant.'),
        },
      ),
      hear(
        'Attention, mesdames et messieurs, le train pour Lyon va partir dans cinq minutes sur le quai numéro trois.',
        b('Where does the listener hear this announcement?', 'Où entend-on cette annonce ?'),
        [
          b('In a train station', 'Dans une gare'),
          b('In a bakery', 'Dans une boulangerie'),
          b('In a hospital room', 'Dans une chambre d’hôpital'),
          b('In a clothing store', 'Dans un magasin de vêtements'),
        ],
        {
          voice: 'f2',
          timer: 20,
          explain: b('"Train pour Lyon" + "quai numéro trois" identify a train station departure announcement.', '« Train pour Lyon » et « quai numéro trois » désignent une annonce en gare.'),
        },
      ),
      hear(
        'Bonjour madame, je voudrais envoyer ce colis au Canada, s’il vous plaît. Faites attention, c’est assez fragile.',
        b('Where is the man speaking?', 'Où se trouve cet homme ?'),
        [
          b('At a post office', 'Au bureau de poste'),
          b('At a coffee shop', 'Dans un café'),
          b('At a hotel reception', 'À la réception d’un hôtel'),
          b('At a metro entrance', 'À l’entrée du métro'),
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('"Envoyer ce colis" (send this parcel) tells you immediately he is at a post office counter.', '« Envoyer ce colis » montre immédiatement qu’il est au bureau de poste.'),
        },
      ),
      sort(
        b('Listen to each phrase and sort it by place: Pharmacy, Train Station, or Restaurant.', 'Écoutez chaque phrase et classez-la selon le lieu : Pharmacie, Gare ou Restaurant.'),
        [b('Pharmacy', 'Pharmacie'), b('Train station', 'Gare'), b('Restaurant', 'Restaurant')],
        [
          ['Je voudrais l’addition, s’il vous plaît.', 2],
          ['Votre train arrive sur la voie cinq.', 1],
          ['Avez-vous une ordonnance du médecin ?', 0],
          ['Ce sirop est très efficace contre la toux.', 0],
          ['Une table pour deux personnes, merci.', 2],
          ['Le billet pour Montréal est au guichet.', 1],
        ],
        { listen: true },
      ),
      pairs(
        P.match,
        [
          ['une ordonnance', b('a prescription', 'document du médecin')],
          ['le quai numéro trois', b('platform number three', 'voie d’embarquement du train')],
          ['un colis fragile', b('a fragile parcel', 'paquet postal à protéger')],
          ['l’addition', b('the restaurant bill', 'note finale du repas')],
        ],
      ),
      gap(
        P.completeText,
        'Bonjour madame, je ___ envoyer ce ___ à Québec et prendre deux timbres au ___, s’il vous plaît.',
        [['voudrais'], ['colis'], ['guichet']],
        {
          choices: [
            ['voudrais', 'prends', 'cherche'],
            ['colis', 'quai', 'plat'],
            ['guichet', 'sirop', 'dessert'],
          ],
          explain: b('Je voudrais (polite request), envoyer ce colis (send this parcel), au guichet (at the counter).', '« Je voudrais envoyer ce colis… au guichet ».'),
        },
      ),
      ord(
        P.order,
        'Je voudrais envoyer ce petit colis au Canada, s’il vous plaît.',
        {
          tr: b('I would like to send this small parcel to Canada, please.', 'Je voudrais envoyer ce petit colis au Canada, s’il vous plaît.'),
          extra: ['manger'],
          explain: b('Je voudrais + envoyer + ce petit colis + au Canada, + s’il vous plaît.', 'Formule polie de base : « Je voudrais + infinitif ».'),
        },
      ),
    ],
    [
      b('Modernized TEF Listening gives 40 MCQs in 40 minutes with single play and zero negative penalty.', 'Le TEF CO modernisé compte 40 QCM en 40 min, à écoute unique et sans point négatif.'),
      b('Never leave a question unanswered: always choose your best guess before the timer moves on.', 'Ne laissez jamais de question vide : choisissez toujours la meilleure réponse avant la fin du chrono.'),
      b('Use two key words (noun + verb) to identify the location within three seconds.', 'Repérez deux mots clés (nom + verbe) pour identifier le lieu en trois secondes.'),
    ],
    [
      ['une ordonnance', b('prescription', 'document médical pour obtenir un traitement')],
      ['le quai', b('train platform', 'quai de départ ou d’arrivée en gare')],
      ['un colis', b('parcel / package', 'paquet expédié par voie postale')],
      ['l’addition (f.)', b('bill / check', 'montant à payer au restaurant')],
      ['le guichet', b('ticket / service counter', 'comptoir d’accueil ou de paiement')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-01-l2-speakers-polite-formulas', 'tef26-co-01-l2-interlocuteurs-et-politesse'],
    b('Speakers, offers & polite formulas', 'Interlocuteurs, offres et politesse'),
    b('Stay calm during single play while matching greetings, hotel/clinic/bakery roles, and polite replies.', 'Garder son calme à l’écoute unique pour reconnaître rôles (boulangerie, hôtel, clinique) et réponses polies.'),
    [
      b('Avoid freezing on an unknown word during single-play tunnel audio', 'Ne pas bloquer sur un mot inconnu durant une écoute unique'),
      b('Identify staff vs clients via standard offers (Vous désirez ?, Avez-vous une réservation ?)', 'Identifier employés et clients grâce aux offres courantes (Vous désirez ?, Réservation ?)'),
      b('Match polite French and Québec replies (Je vous en prie, Bienvenue, Ce n’est rien)', 'Associer formules de politesse de France et du Québec (Je vous en prie, Bienvenue)'),
    ],
    12,
    [
      trap(
        b('Single-play trap: Freezing on a missed word', 'Piège de l’écoute unique : bloquer sur un mot raté'),
        b(
          'In the TEF tunnel format, you only hear each clip **once**. If you miss one adjective, **do not stop listening**! Keep catching the polite cues (**Bonjour, vous désirez ?**, **Votre réservation**, **Excusez-moi**) and the question word (**Où ?**, **Qui ?**, **Que demande… ?**).',
          'En format tunnel, chaque piste ne passe qu’**une fois**. Si un mot vous échappe, **continuez d’écouter** jusqu’au bout ! Repérez les formules clés (**Vous désirez ?**, **Réservation**, **Excusez-moi**) et le mot interrogatif (**Où ?**, **Qui ?**).',
        ),
      ),
      tip(
        b('Polite replies in France vs Québec', 'Réponses polies en France et au Québec'),
        b(
          '• **Merci beaucoup !** -> **Je vous en prie** / **De rien** (France) or **Bienvenue !** (everyday Québec!).\n• **Excusez-moi !** -> **Ce n’est rien** / **Pas de problème.**\n• **Bonjour, vous désirez ?** -> What would you like? (shopkeeper / baker opening line).',
          '• **Merci beaucoup !** -> **Je vous en prie** / **De rien** (France) ou **Bienvenue !** (courant au Québec).\n• **Excusez-moi !** -> **Ce n’est rien** / **Pas de problème.**\n• **Bonjour, vous désirez ?** -> Formule classique du commerçant pour accueillir un client.',
        ),
      ),
      flash(
        b('Polite everyday formulas', 'Formules courantes de politesse'),
        [
          ['Vous désirez ?', b('How may I help you? / What would you like?', 'Que souhaitez-vous ? (commerce)')],
          ['Je vous en prie.', b('You are welcome. / Please go ahead.', 'De rien, avec plaisir (poli).')],
          ['Ce n’est rien.', b('It is nothing / No problem at all.', 'Ce n’est pas grave du tout.')],
          ['Bienvenue ! (Québec)', b('You are welcome! (in reply to merci)', 'Équivalent québécois de « de rien ».')],
          ['Bonne fin de journée !', b('Have a nice rest of the day!', 'Au revoir poli en milieu ou fin de journée.')],
          ['Avec plaisir.', b('Gladly / With pleasure.', 'Volontiers, de bon cœur.')],
        ],
      ),
      hear(
        'Bonjour madame, vous désirez ? Nous avons de très bonnes baguettes chaudes et des pains au chocolat qui sortent du four.',
        b('Who is speaking in this recording?', 'Qui parle dans cet enregistrement ?'),
        [
          b('A baker', 'Un boulanger'),
          b('A hotel receptionist', 'Un réceptionniste d’hôtel'),
          b('A doctor', 'Un médecin'),
          b('A train conductor', 'Un contrôleur de train'),
        ],
        {
          voice: 'm',
          timer: 20,
          explain: b('"Vous désirez ?" + "baguettes chaudes" + "pains au chocolat qui sortent du four" identify a baker.', '« Baguettes chaudes » et « pains au chocolat » identifient sans doute un boulanger.'),
        },
      ),
      hear(
        'Bonjour monsieur, vous avez une réservation ? Parfait, voici la clé de votre chambre au deuxième étage. Le petit déjeuner commence à sept heures.',
        b('Where is this exchange happening?', 'Où cet échange a-t-il lieu ?'),
        [
          b('At a hotel reception desk', 'À la réception d’un hôtel'),
          b('At a bakery', 'Dans une boulangerie'),
          b('At a library', 'Dans une bibliothèque'),
          b('At a pharmacy', 'Dans une pharmacie'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Réservation", "clé de votre chambre", and "petit déjeuner" signal a hotel check-in.', '« Réservation », « clé de chambre » et « petit déjeuner » correspondent à l’accueil d’un hôtel.'),
        },
      ),
      hear(
        'Excusez-moi, madame, où se trouvent les livres en français facile ? Je cherche un petit roman simple pour commencer à lire.',
        b('Who is speaking here?', 'Qui parle dans cet extrait ?'),
        [
          b('A visitor at a library or bookshop', 'Une visiteuse dans une bibliothèque ou librairie'),
          b('A pharmacist', 'Une pharmacienne'),
          b('A waiter in a café', 'Une serveuse de café'),
          b('A train station employee', 'Une employée de gare'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('"Où se trouvent les livres" + "je cherche un petit roman" show a reader asking staff in a library or bookstore.', 'Elle cherche un petit roman en français facile : elle est à la bibliothèque ou en librairie.'),
        },
      ),
      hear(
        'Asseyez-vous un instant dans la salle d’attente, s’il vous plaît. Le docteur Martin va vous recevoir dans dix minutes.',
        b('Where is the listener?', 'Où se trouve la personne qui écoute ?'),
        [
          b('At a medical clinic / doctor’s office', 'Chez le médecin / à la clinique'),
          b('At a post office', 'Au bureau de poste'),
          b('At a bakery', 'À la boulangerie'),
          b('At an airport gate', 'À la porte d’embarquement'),
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('"Salle d’attente" + "Le docteur Martin va vous recevoir" place the listener at a doctor’s office.', '« Salle d’attente » et « le docteur Martin » situent la scène chez le médecin.'),
        },
      ),
      mc(
        P.best,
        [
          b('Merci beaucoup ! Bonne fin de journée à vous aussi !', 'Merci beaucoup ! Bonne fin de journée à vous aussi !'),
          b('Excusez-moi, je suis désolé pour le retard.', 'Excusez-moi, je suis désolé pour le retard.'),
          b('Je voudrais la clé de la chambre douze.', 'Je voudrais la clé de la chambre douze.'),
          b('Prenez ces comprimés avec de l’eau.', 'Prenez ces comprimés avec de l’eau.'),
        ],
        {
          fr: 'Dans un magasin, la vendeuse vous dit : « Voici votre ticket et votre monnaie. Bonne journée ! » Que répondez-vous ?',
          explain: b('Thank the clerk and wish them a good day back politely.', 'On remercie poliment en souhaitant également une bonne journée.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je vous en prie.', b('You are welcome.', 'Réponse polie à « merci »')],
          ['Vous désirez ?', b('What would you like?', 'Question du vendeur au client')],
          ['Ce n’est rien.', b('No problem / Do not worry.', 'Réponse aimable à « excusez-moi »')],
          ['Voici votre clé.', b('Here is your key.', 'Remise de clé à la réception')],
        ],
      ),
      gap(
        P.completeText,
        'Bonjour, avez-vous une ___ ? Oui, au nom de Martin. Merci ! Voici la clé de votre ___, au ___ étage.',
        [['réservation'], ['chambre'], ['deuxième']],
        {
          choices: [
            ['réservation', 'addition', 'ordonnance'],
            ['chambre', 'baguette', 'lettre'],
            ['deuxième', 'chaud', 'fragile'],
          ],
          explain: b('Réservation (hotel booking), chambre (room), deuxième étage (second floor).', 'Dialogue type à la réception : réservation, clé de chambre, deuxième étage.'),
        },
      ),
      say(
        'Bonjour madame, je voudrais deux croissants et une baguette, s’il vous plaît.',
        b('Hello madam, I would like two croissants and a baguette, please.', 'Bonjour madame, je voudrais deux croissants et une baguette, s’il vous plaît.'),
        { tip: b('Link "deux_croissants" smoothly and pause briefly before "s’il vous plaît".', 'Enchaînez bien « je voudrais deux croissants » puis terminez poliment par « s’il vous plaît ».'), },
      ),
    ],
    [
      b('In single-play tunnel listening, keep listening forward even if one unfamiliar word passes.', 'À l’écoute unique, ne vous bloquez jamais sur un mot inconnu : gardez votre attention sur la suite.'),
      b('Learn standard staff greetings: « Vous désirez ? » (shops), « Avez-vous une réservation ? » (hotel/restaurant).', 'Repérez les formules d’accueil : « Vous désirez ? » (commerce), « Avez-vous une réservation ? » (hôtel/restaurant).'),
      b('In Québec audio, « Bienvenue ! » after « Merci » means « You are welcome! ».', 'Au Québec, « Bienvenue ! » en réponse à « Merci » signifie « De rien ! ».'),
    ],
    [
      ['Vous désirez ?', b('What would you like?', 'Formule d’accueil d’un commerçant')],
      ['Je vous en prie.', b('You are welcome.', 'Réponse polie après un remerciement')],
      ['une réservation', b('a reservation / booking', 'chambre ou table retenue à l’avance')],
      ['la salle d’attente', b('waiting room', 'pièce où l’on attend le médecin')],
      ['le petit déjeuner', b('breakfast', 'repas du matin')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-01-l3-everyday-town-exchanges', 'tef26-co-01-l3-echanges-commerces-et-ville'],
    b('Everyday exchanges in town & shops', 'Échanges quotidiens en ville et commerces'),
    b('Follow short 2-sentence interactions at the market, clothing store, metro counter, and café.', 'Suivre des échanges courts au marché, magasin de vêtements, métro et café dès la première écoute.'),
    [
      b('Follow two-turn shop exchanges (question -> answer or offer -> choice)', 'Suivre un échange simple en deux temps (demande -> offre ou conseil)'),
      b('Identify payment questions, clothing sizes, and simple metro directions by ear', 'Comprendre modes de paiement, tailles de vêtements et trajets simples en métro'),
      b('Respond naturally inside a guided bakery counter dialogue', 'Choisir la réplique naturelle dans un échange guidé en boulangerie'),
    ],
    13,
    [
      card(
        b('Tracking short exchanges: Question -> Key Detail', 'Suivre un échange court : Demande -> Détail clé'),
        b(
          'Many TEF CO A1 clips pack a complete transaction into 15-25 words. Listen for **what the speaker wants** (`Je voudrais…`, `Est-ce que… ?`) or **what is suggested** (`Voulez-vous essayer… ?`, `Prenez la ligne verte`).',
          'Beaucoup de pistes A1 du TEF tiennent en 15 à 25 mots. Repérez **ce que demande le locuteur** (`Je voudrais…`, `Est-ce que… ?`) ou **ce qui est proposé** (`Voulez-vous essayer… ?`, `Prenez la ligne verte`).',
        ),
        {
          ex: [
            ['Vous payez par carte ou en espèces ?', b('Are you paying by card or cash?', 'Mode de paiement proposé en caisse.')],
            ['Voulez-vous essayer la taille en dessous ?', b('Would you like to try the size down?', 'Conseil du vendeur en magasin.')],
            ['Est-ce que cette table est libre ?', b('Is this table free?', 'Demande polie au café ou restaurant.')],
          ],
        },
      ),
      hear(
        'Bonjour madame, je voudrais un kilo de tomates rouges et une bouteille de lait, s’il vous plaît. Vous avez aussi du fromage ?',
        b('Where is this customer shopping?', 'Où cette cliente fait-elle ses courses ?'),
        [
          b('At a grocery store or market', 'À l’épicerie ou au marché'),
          b('At a bank counter', 'Au guichet d’une banque'),
          b('At a pharmacy', 'À la pharmacie'),
          b('At a cinema box office', 'À la caisse d’un cinéma'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Un kilo de tomates", "bouteille de lait", and "du fromage" show everyday grocery shopping.', '« Tomates », « bouteille de lait » et « fromage » désignent clairement une épicerie ou un marché.'),
        },
      ),
      hear(
        'Cette veste bleue vous va très bien, mais les manches sont un peu longues. Voulez-vous essayer la taille en dessous ?',
        b('What does the shop assistant suggest?', 'Que propose le vendeur au client ?'),
        [
          b('Trying a smaller size of the blue jacket', 'Essayer une taille plus petite de cette veste'),
          b('Choosing a green coat instead of a jacket', 'Choisir un manteau vert à la place'),
          b('Paying at the counter immediately', 'Aller payer à la caisse tout de suite'),
          b('Returning tomorrow morning for a refund', 'Revenir demain matin pour un remboursement'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('"Les manches sont un peu longues" + "essayer la taille en dessous" means trying one size smaller.', 'Les manches étant longues, le vendeur propose d’essayer la taille en dessous (plus petite).'),
        },
      ),
      hear(
        'Pour aller au centre-ville, prenez la ligne verte jusqu’à la station Saint-Laurent. Un billet simple coûte trois euros cinquante.',
        b('What information does the speaker give?', 'Quelle information donne la personne qui parle ?'),
        [
          b('Which metro line to take, where to get off, and the ticket price', 'Quelle ligne de métro prendre, où descendre et le prix du billet'),
          b('Where to park a car near the airport', 'Où garer une voiture près de l’aéroport'),
          b('What time the last evening bus leaves', 'À quelle heure part le dernier bus du soir'),
          b('Which platform the high-speed train uses', 'De quel quai part le train à grande vitesse'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('She gives the metro line ("ligne verte"), the stop ("station Saint-Laurent"), and the fare ("trois euros cinquante").', 'Elle précise la ligne verte, l’arrêt Saint-Laurent et le tarif du billet simple.'),
        },
      ),
      hear(
        'Excusez-moi, monsieur, est-ce que cette table près de la fenêtre est libre ? Mon amie arrive dans cinq minutes.',
        b('Why does the speaker ask this question?', 'Pourquoi cette personne pose-t-elle cette question ?'),
        [
          b('To check if she and her friend can sit at a table by the window', 'Pour savoir si elle peut s’asseoir avec son amie près de la fenêtre'),
          b('To ask where the window exit is located', 'Pour demander où se trouve la sortie'),
          b('To pay for two coffees before leaving', 'Pour régler deux cafés avant de partir'),
          b('To complain that the café window is broken', 'Pour signaler que la fenêtre est cassée'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Est-ce que cette table… est libre ?" asks if a seat is available; "mon amie arrive" confirms she wants to sit there.', '« Est-ce que cette table est libre ? » sert à vérifier si une place est disponible dans un café.'),
        },
      ),
      dlg(
        b('At the neighbourhood bakery', 'À la boulangerie du quartier'),
        b('You buy bread and choose how to pay at the counter.', 'Vous achetez du pain et précisez votre moyen de paiement au comptoir.'),
        [['Boulanger', 'm'], ['Client', 'f2']],
        [
          [0, 'Bonjour madame, vous désirez ?', 'Hello madam, what would you like?'],
          [1, 'Bonjour monsieur, je voudrais une baguette bien cuite et deux croissants, s’il vous plaît.', 'Hello sir, I would like a well-baked baguette and two croissants, please.'],
          [0, 'Très bien, ça fait quatre euros vingt. Vous payez comment ?', 'Very good, that comes to four euros twenty. How are you paying?'],
          [1, {
            options: [
              'Par carte sans contact, s’il vous plaît. Merci beaucoup !',
              'Voici mon passeport et la clé de la chambre.',
              'Le train part sur le quai numéro deux.',
            ],
            explain: b('Answer the payment question directly ("par carte sans contact") and stay polite.', 'Répondez directement à la question sur le paiement (« par carte sans contact »).'),
          }],
        ],
      ),
      dict(
        'Bonjour monsieur, vous payez par carte ou en espèces ?',
        {
          voice: 'm2',
          hint: b('Notice "en espèces" (always plural with s!).', 'Attention : « en espèces » prend toujours un s final.'),
        },
      ),
      sort(
        b('Sort each phrase by who says it: Customer / Passenger or Shop / Service Staff.', 'Classez chaque phrase selon le locuteur : Client / Voyageur ou Employé / Commerçant.'),
        [b('Customer / Passenger', 'Client / Voyageur'), b('Shop / Service staff', 'Commerçant / Employé')],
        [
          ['Je voudrais essayer la taille au-dessus, s’il vous plaît.', 0],
          ['Vous payez par carte ou en espèces ?', 1],
          ['Est-ce que cette table est libre ?', 0],
          ['Voici votre monnaie et votre ticket.', 1],
          ['Où se trouve l’arrêt de bus, s’il vous plaît ?', 0],
        ],
      ),
      gap(
        P.completeText,
        'Cette chemise est trop petite : je peux ___ la ___ au-dessus ? Bien sûr, la cabine est à gauche. Et je règle en ___.',
        [['essayer'], ['taille'], ['espèces']],
        {
          choices: [
            ['essayer', 'envoyer', 'partir'],
            ['taille', 'gare', 'ligne'],
            ['espèces', 'billets', 'tables'],
          ],
          explain: b('Essayer (try on), la taille au-dessus (the size up), payer en espèces (pay in cash).', '« Essayer la taille au-dessus » et « régler en espèces ».'),
        },
      ),
      ord(
        P.order,
        'Est-ce que cette table près de la fenêtre est libre ?',
        {
          tr: b('Is this table near the window free?', 'Est-ce que cette table près de la fenêtre est libre ?'),
          extra: ['fermée'],
          explain: b('Est-ce que + cette table près de la fenêtre + est libre + ? (keep space before ?).', 'Question directe avec « Est-ce que » + nom + lieu + « est libre ? ».'),
        },
      ),
      say(
        'Merci beaucoup, je vais payer par carte sans contact.',
        b('Thank you very much, I am going to pay by contactless card.', 'Merci beaucoup, je vais payer par carte sans contact.'),
        { tip: b('Pronounce "sans contact" cleanly with the nasal "sans".', 'Prononcez nettement la voyelle nasale dans « sans contact ».'), },
      ),
    ],
    [
      b('Listen for quick practical cues: « taille en dessous » (size smaller), « par carte ou en espèces » (card or cash).', 'Repérez les indices pratiques : « taille en dessous », « par carte ou en espèces ».'),
      b('« Est-ce que cette table est libre ? » is the standard polite way to check seating in a café.', '« Est-ce que cette table est libre ? » permet de vérifier poliment une place libre.'),
      b('Notice « en espèces » always ends with -s when meaning cash.', 'Retenez l’orthographe « en espèces » toujours au pluriel pour désigner l’argent liquide.'),
    ],
    [
      ['en espèces', b('in cash', 'en billets et pièces de monnaie')],
      ['la taille en dessous', b('the size smaller / size down', 'la pointure ou taille immédiatement inférieure')],
      ['essayer (un vêtement)', b('to try on (clothes)', 'mettre un vêtement pour vérifier la taille')],
      ['un billet simple', b('a one-way single ticket', 'titre de transport pour un trajet')],
      ['sans contact', b('contactless (card payment)', 'paiement rapide en posant la carte')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-01-l4-speaker-intentions', 'tef26-co-01-l4-intentions-demandes-refus'],
    b('Speaker intentions: ask, offer, apologize, refuse', 'Repérer l’intention : demander, proposer, s’excuser, refuser'),
    b('Identify why someone is speaking in short TEF A1 dialogues: apologizing for delays, offering help, or declining politely.', 'Identifier l’intention du locuteur au TEF A1 : s’excuser d’un retard, proposer son aide ou refuser poliment.'),
    [
      b('Distinguish four core TEF A1 intentions: ask permission, offer help, apologize, decline', 'Distinguer quatre intentions clés : demander l’autorisation, aider, s’excuser, refuser'),
      b('Catch polite refusal pivots (« C’est gentil, mais… ») before the reason arrives', 'Repérer la bascule d’un refus poli (« C’est gentil, mais… ») avant la justification'),
      b('Use pouvoir in polite requests and simple permissions accurately', 'Employer pouvoir correctement pour formuler une demande polie'),
    ],
    13,
    [
      tip(
        b('Listen for « Pourquoi cette personne parle-t-elle ? » cues', 'Repérer les indices pour « Pourquoi cette personne parle-t-elle ? »'),
        b(
          'In TEF CO A1, speakers reveal their intention in the very first words:\n• **Je suis désolé(e)…** = Apologizing for a problem or delay (*s’excuser*).\n• **Voulez-vous que je vous aide… ?** = Offering help (*proposer son aide*).\n• **Est-ce que je peux… ?** = Asking permission (*demander l’autorisation*).\n• **C’est très gentil, mais…** = Declining politely (*refuser poliment*).',
          'Au TEF CO A1, l’intention apparaît dès les premiers mots :\n• **Je suis désolé(e)…** = S’excuser d’un retard ou incident.\n• **Voulez-vous que je vous aide… ?** = Proposer son aide.\n• **Est-ce que je peux… ?** = Demander une autorisation.\n• **C’est très gentil, mais…** = Refuser poliment une proposition.',
        ),
      ),
      hear(
        'Excusez-moi, madame, je suis vraiment désolée d’arriver si tard. Mon autobus était bloqué dans la circulation ce matin.',
        b('What is the speaker doing here?', 'Que fait la personne qui parle ?'),
        [
          b('Apologizing for being late because of traffic', 'Elle s’excuse de son retard à cause des embouteillages'),
          b('Asking where the bus stop is located', 'Elle demande où se trouve l’arrêt de bus'),
          b('Thanking the woman for a ride by car', 'Elle remercie la dame de l’avoir conduite'),
          b('Offering to drive someone home', 'Elle propose de raccompagner quelqu’un'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Excusez-moi… je suis vraiment désolée d’arriver si tard" signals an apology for a delay.', '« Excusez-moi » suivi de « désolée d’arriver si tard » indique une excuse.'),
        },
      ),
      hear(
        'Votre valise a l’air très lourde ! Voulez-vous que je vous aide à la monter dans le train ?',
        b('What is the man’s intention?', 'Quelle est l’intention de cet homme ?'),
        [
          b('To offer help carrying a heavy suitcase', 'Proposer son aide pour porter une valise lourde'),
          b('To ask which train goes to the airport', 'Demander quel train va à l’aéroport'),
          b('To complain that a suitcase is blocking the door', 'Se plaindre qu’une valise bloque la porte'),
          b('To apologize for stepping on someone’s bag', 'S’excuser d’avoir heurté un sac'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('"Voulez-vous que je vous aide à…" is a direct, polite offer of assistance.', '« Voulez-vous que je vous aide à… » exprime clairement une proposition d’aide.'),
        },
      ),
      hear(
        'C’est vraiment très gentil de m’inviter au restaurant ce soir, mais je suis fatiguée et je préfère rester tranquillement chez moi.',
        b('How does the woman respond to the dinner invitation?', 'Comment la femme répond-elle à l’invitation au restaurant ?'),
        [
          b('She declines politely because she feels tired and wants to stay home.', 'Elle refuse poliment parce qu’elle est fatiguée et préfère rester chez elle.'),
          b('She accepts gladly and asks what time dinner starts.', 'Elle accepte volontiers et demande l’heure du dîner.'),
          b('She suggests inviting three extra friends to the restaurant.', 'Elle propose d’inviter trois autres amis au restaurant.'),
          b('She complains about the choice of restaurant.', 'Elle critique le choix du restaurant.'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('"C’est vraiment très gentil… mais je préfère rester chez moi" is the classic French structure for a polite refusal.', '« C’est très gentil… mais » introduit un refus poli justifié par la fatigue.'),
        },
      ),
      hear(
        'Pardon, monsieur, est-ce que je peux ouvrir un peu la fenêtre ? Il fait vraiment chaud dans cette salle.',
        b('Why does the speaker address the man?', 'Dans quel but ce locuteur s’adresse-t-il à l’homme ?'),
        [
          b('To ask permission to open the window because the room is hot', 'Pour demander la permission d’ouvrir la fenêtre car il fait chaud'),
          b('To ask what time the class finishes today', 'Pour demander à quelle heure le cours finit'),
          b('To apologize for breaking the window', 'Pour s’excuser d’avoir cassé la fenêtre'),
          b('To turn on the heating in winter', 'Pour allumer le chauffage en hiver'),
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('"Pardon, est-ce que je peux ouvrir un peu la fenêtre ?" politely asks permission.', '« Est-ce que je peux ouvrir la fenêtre ? » demande poliment une autorisation.'),
        },
      ),
      dlg(
        b('An invitation between neighbours', 'Une invitation entre voisins'),
        b('Your neighbour invites you for coffee tonight, and you decline politely while staying friendly.', 'Votre voisin vous invite à prendre un café ce soir et vous déclinez poliment.'),
        [['Sébastien', 'm'], ['Nadia', 'f']],
        [
          [0, 'Salut Nadia ! Tu veux venir prendre un café chez moi vers dix-neuf heures ce soir ?', 'Hi Nadia! Do you want to come over for coffee around 7 p.m. tonight?'],
          [1, {
            options: [
              'C’est très gentil, Sébastien, mais je travaille tard ce soir. Une autre fois avec plaisir !',
              'Oui, voici ma valise lourde dans le train.',
              'Prenez la ligne verte jusqu’à Saint-Laurent.',
            ],
            explain: b('Thank first ("C’est très gentil"), give a brief reason after "mais", and keep the door open warmly ("avec plaisir").', 'Remerciez d’abord, donnez une courte raison après « mais », puis gardez une ouverture aimable.'),
          }],
          [0, 'Pas de souci ! On se voit samedi matin si tu es libre.', 'No worries! Let us meet Saturday morning if you are free.'],
        ],
      ),
      dict(
        'Je suis désolée pour le retard, le métro était arrêté.',
        {
          voice: 'f2',
          hint: b('Watch "désolée" (extra -e for a female speaker!) and "arrêté".', 'Attention à l’accord féminin « désolée » et à « arrêté ».'),
        },
      ),
      sort(
        b('Sort each sentence by intention: Asking / Offering help or Apologizing / Declining politely.', 'Classez chaque phrase selon l’intention : Demander / Proposer son aide ou S’excuser / Refuser poliment.'),
        [b('Ask permission / Offer help', 'Demander / Proposer'), b('Apologize / Refuse politely', 'S’excuser / Refuser')],
        [
          ['Voulez-vous que je porte votre sac ?', 0],
          ['Je suis désolé de déranger.', 1],
          ['Est-ce que je peux emprunter votre stylo ?', 0],
          ['C’est gentil, mais je ne suis pas libre ce soir.', 1],
          ['Puis-je ouvrir la porte, s’il vous plaît ?', 0],
        ],
      ),
      gap(
        P.completeText,
        'Excusez-moi, je suis ___ pour ce retard. Pas de ___ ! Et c’est très ___, mais je ne peux pas rester dîner.',
        [['désolé'], ['problème'], ['gentil']],
        {
          choices: [
            ['désolé', 'lourd', 'chaud'],
            ['problème', 'valise', 'fenêtre'],
            ['gentil', 'bloqué', 'tard'],
          ],
          explain: b('Désolé pour ce retard (sorry for the delay), pas de problème (no problem), c’est très gentil mais… (that is very kind, yet…).', 'Trois enchaînements polis essentiels au A1.'),
        },
      ),
      ord(
        P.order,
        'C’est très gentil, mais je ne peux pas venir ce soir.',
        {
          tr: b('That is very kind, yet I cannot come tonight.', 'C’est très gentil, mais je ne peux pas venir ce soir.'),
          extra: ['toujours'],
          explain: b('C’est très gentil, + mais + je ne peux pas venir + ce soir.', 'Formule type de refus poli avec « mais je ne peux pas ».'),
        },
      ),
      conj(
        'pouvoir',
        b('Present tense (asking permission politely at A1)', 'Présent (demander une permission poliment)'),
        [
          ['je', 'peux'],
          ['tu', 'peux'],
          ['il / elle', 'peut'],
          ['nous', 'pouvons'],
          ['vous', 'pouvez'],
          ['ils / elles', 'peuvent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch stem change: peux, peux, peut in singular; pouvons, pouvez, peuvent in plural.', 'Changement de radical : je peux / il peut, nous pouvons / ils peuvent.'),
        },
      ),
    ],
    [
      b('Listen for the pivot « mais » after « C’est très gentil »: it nearly always signals a polite refusal.', 'Guettez « mais » après « C’est très gentil » : cela annonce presque toujours un refus poli.'),
      b('« Voulez-vous que je vous aide ? » is an offer; « Est-ce que je peux… ? » asks permission.', '« Voulez-vous que je vous aide ? » offre un service ; « Est-ce que je peux… ? » demande une permission.'),
      b('Never confuse « désolé(e) » (sorry) with « fatigué(e) » (tired) in listening distractors.', 'Ne confondez pas « désolé(e) » (excuse) et « fatigué(e) » (cause de refus).'),
    ],
    [
      ['désolé(e) pour', b('sorry about / for', 'qui présente ses excuses pour')],
      ['bloqué(e) dans', b('stuck in (traffic)', 'immobilisé dans les embouteillages')],
      ['lourd(e)', b('heavy', 'qui pèse beaucoup')],
      ['emprunter', b('to borrow', 'prendre temporairement pour rendre ensuite')],
      ['pas de souci', b('no worries / no problem', 'aucun problème (familier poli)')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-01-l5-devoir-note-tef', 'tef26-co-01-l5-devoir-note-tef'],
    b('Graded TEF Assignment: A1 Listening Situations', 'Devoir noté type TEF : situations et échanges A1'),
    b('Complete a timed single-play A1 listening assignment covering pharmacy, restaurant, post office, station, bank, apology, and appointment calls.', 'Réussir un devoir noté à écoute unique sur pharmacie, restaurant, poste, gare, banque, excuse et rendez-vous A1.'),
    [
      b('Answer 7 single-play A1 recordings accurately within 25-to-30-second countdowns', 'Répondre juste dès la première écoute à 7 extraits chronométrés de 25 à 30 secondes'),
      b('Combine place, speaker role, and speaker intention on a realistic capstone announcement', 'Croiser lieu, interlocuteur et consigne sur un message de synthèse final'),
      b('Apply zero-penalty exam discipline across every scored A1 task', 'Respecter la discipline d’examen sans blanc ni blocage sur chaque tâche notée'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: A1 Situation Match & Exchanges', 'Devoir noté type TEF : situations et échanges A1'),
        b(
          '**TEF A1 Listening Rules**: Listen **once** to each clip and pick your answer before the 25-30s timer ends. Catch **who**, **where**, and **what action is needed**, and never leave an item blank (0 penalty!).',
          '**Consignes du devoir TEF A1** : écoutez chaque piste **une seule fois** et répondez dans les 25 à 30 secondes. Repérez **qui parle**, **où** et **quelle action est attendue** sans jamais laisser de vide (zéro pénalité !).',
        ),
      ),
      hear(
        'Prenez une cuillère de ce sirop après le repas du soir. Si vous avez encore mal à la gorge lundi, retournez voir votre médecin.',
        b('Who is giving this advice?', 'Qui donne ce conseil ?'),
        [
          b('A pharmacist', 'Une pharmacienne'),
          b('A baker', 'Une boulangère'),
          b('A librarian', 'Une bibliothécaire'),
          b('A hotel receptionist', 'Une réceptionniste d’hôtel'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Sirop", "mal à la gorge", and "retournez voir votre médecin" identify a pharmacist.', '« Sirop », « mal à la gorge » et « médecin » renvoient clairement à une pharmacienne.'),
        },
      ),
      hear(
        'Bonsoir monsieur, nous voudrions une table pour deux personnes près de la terrasse, s’il vous plaît. Nous n’avons pas réservé.',
        b('Where is this couple speaking?', 'Où ce couple parle-t-il ?'),
        [
          b('At the entrance of a restaurant', 'À l’entrée d’un restaurant'),
          b('At a hospital reception', 'À l’accueil d’un hôpital'),
          b('At a train ticket office', 'Au guichet d’une gare'),
          b('At a clothing shop', 'Dans un magasin de vêtements'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('"Une table pour deux personnes près de la terrasse" + "pas réservé" clearly take place at a restaurant.', 'Demander une table pour deux en terrasse sans réservation se passe au restaurant.'),
        },
      ),
      hear(
        'Bonjour monsieur, j’ai trouvé cet avis jaune dans ma boîte aux lettres ce matin. Je viens chercher un colis, voici ma carte d’identité.',
        b('Where is the woman standing?', 'Où cette femme se trouve-t-elle ?'),
        [
          b('At a post office', 'Au bureau de poste'),
          b('At a bakery', 'À la boulangerie'),
          b('At a cinema', 'Au cinéma'),
          b('At a café terrace', 'En terrasse d’un café'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('Delivery notice ("avis dans ma boîte aux lettres") + "chercher un colis" + ID card = post office.', 'Avis de passage + retrait de colis avec carte d’identité = au bureau de poste.'),
        },
      ),
      hear(
        'Mesdames et messieurs, le train de quatorze heures pour Marseille partira finalement du quai numéro six, et non du quai quatre.',
        b('From which platform will the Marseille train leave?', 'De quel quai le train pour Marseille va-t-il partir ?'),
        [
          b('Platform 6', 'Du quai numéro 6'),
          b('Platform 4', 'Du quai numéro 4'),
          b('Platform 14', 'Du quai numéro 14'),
          b('Platform 2', 'Du quai numéro 2'),
        ],
        {
          voice: 'm2',
          timer: 25,
          explain: b('"Finalement du quai numéro six, et non du quai quatre" updates the old platform 4 to platform 6.', '« Finalement du quai numéro six, et non du quai quatre » indique le changement vers le quai 6.'),
        },
      ),
      hear(
        'Bonjour monsieur, j’ai perdu ma carte bancaire ce matin dans le métro. Je voudrais la bloquer tout de suite et commander une nouvelle carte.',
        b('Why is this woman speaking to an advisor?', 'Pourquoi cette femme s’adresse-t-elle à un conseiller ?'),
        [
          b('To block her lost bank card and order a replacement', 'Pour bloquer sa carte bancaire perdue et en commander une nouvelle'),
          b('To buy a new metro pass at the station', 'Pour acheter un nouveau titre de métro'),
          b('To close her library account before moving', 'Pour fermer son compte à la bibliothèque'),
          b('To report a lost suitcase at the airport', 'Pour signaler une valise perdue à l’aéroport'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('"J’ai perdu ma carte bancaire… la bloquer tout de suite" describes an urgent bank-card block.', 'Elle a perdu sa carte bancaire et souhaite la bloquer immédiatement à sa banque.'),
        },
      ),
      hear(
        'Allô Julie, c’est Marc. Désolé, je suis encore en réunion à midi, mais je suis libre à treize heures trente si tu veux déjeuner ensemble.',
        b('What does Marc propose to Julie?', 'Que propose Marc à Julie ?'),
        [
          b('Having lunch later at 1:30 p.m. instead of noon', 'Déjeuner plus tard à 13 h 30 au lieu de midi'),
          b('Cancelling lunch completely until next week', 'Annuler le déjeuner jusqu’à la semaine prochaine'),
          b('Coming to her office meeting at noon', 'Assister à sa réunion de bureau à midi'),
          b('Meeting at 12:30 p.m. at the train station', 'Se retrouver à 12 h 30 à la gare'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('He apologizes for still being in a meeting at noon and proposes 1:30 p.m. ("treize heures trente") instead.', 'Retenu en réunion à midi, il propose de reporter le déjeuner à treize heures trente.'),
        },
      ),
      dict(
        'Voici votre billet pour Québec et la clé de votre chambre.',
        {
          voice: 'f2',
          hint: b('Watch "Québec" (capital Q, accent aigu) and "clé".', 'Attention à la majuscule de « Québec » et à « clé ».'),
        },
      ),
      gap(
        P.completeText,
        'Bonjour madame, j’ai ___ mon sac dans le bus : je viens demander s’il est au ___ des objets trouvés. Pas de ___, donnez-moi votre nom.',
        [['oublié'], ['guichet'], ['problème']],
        {
          choices: [
            ['oublié', 'payé', 'invité'],
            ['guichet', 'plat', 'sirop'],
            ['problème', 'colis', 'retard'],
          ],
          explain: b('Oublié mon sac (left my bag behind), au guichet (at the desk), pas de problème (no problem).', '« J’ai oublié mon sac… au guichet… Pas de problème ».'),
        },
      ),
      ord(
        P.order,
        'Vous pouvez payer par carte à la caisse centrale.',
        {
          tr: b('You can pay by card at the central checkout.', 'Vous pouvez payer par carte à la caisse centrale.'),
          extra: ['jamais'],
          explain: b('Vous pouvez payer + par carte + à la caisse centrale.', 'Ordre simple : sujet + verbe modal + infinitif + moyen + lieu.'),
        },
      ),
      conj(
        'vouloir',
        b('Present tense (polite A1 wants and requests)', 'Présent (formuler une demande au présent)'),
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
          explain: b('Je veux, il veut in singular; nous voulons, ils veulent in plural (note: je voudrais is even softer/politer!).', 'Singulier en -x/-t (je veux, il veut) ; pluriel en voul-/veul- (nous voulons, ils veulent).'),
        },
      ),
      hear(
        'Bonjour madame, ici le salon de coiffure du Centre. Votre rendez-vous de vendredi à dix heures est confirmé, mais merci d’arriver dix minutes avant pour choisir la coupe.',
        b('Capstone check: Who called, when is the appointment, and what extra instruction is given?', 'Synthèse : qui appelle, quand est le rendez-vous et quelle consigne est ajoutée ?'),
        [
          b('A hair salon confirming Friday at 10:00 a.m. and asking her to arrive 10 minutes early', 'Un salon de coiffure qui confirme vendredi à 10 h et demande d’arriver 10 minutes en avance'),
          b('A medical clinic moving Friday’s appointment to 10:10 a.m.', 'Une clinique médicale qui déplace le rendez-vous à 10 h 10'),
          b('A hair salon cancelling Friday’s appointment because of a meeting', 'Un salon de coiffure qui annule le rendez-vous de vendredi'),
          b('A bakery confirming a Friday order for ten croissants', 'Une boulangerie qui confirme une commande pour dix heures'),
        ],
        {
          voice: 'm2',
          timer: 30,
          explain: b('Salon de coiffure du Centre -> Friday at 10 a.m. confirmed -> please arrive 10 minutes early ("dix minutes avant") to pick the haircut.', 'Le salon de coiffure confirme vendredi à 10 h et demande d’arriver 10 minutes avant.'),
        },
      ),
    ],
    [
      b('Listen for correction markers like « finalement » and « et non »: they replace an old platform or time.', 'Repérez « finalement » et « et non » qui remplacent une ancienne heure ou un ancien quai.'),
      b('Keep all three pillars clear on short messages: Who + Purpose + Extra Condition (e.g. arrive 10 min early).', 'Retenez les trois repères sur un message court : Qui + Motif + Consigne pratique.'),
      b('Stay relaxed across single-play TEF CO audio: zero penalty means every best guess protects your score.', 'Restez serein à l’écoute unique : sans point négatif, répondez toujours avant la fin du chrono.'),
    ],
    [
      ['finalement', b('in the end / after all', 'en fin de compte, après changement')],
      ['bloquer une carte', b('to block / freeze a bank card', 'annuler temporairement une carte perdue')],
      ['l’avis de passage (m.)', b('postal delivery notice', 'papier laissé quand un colis n’a pas pu être remis')],
      ['confirmé(e)', b('confirmed', 'validé officiellement')],
      ['dix minutes avant', b('ten minutes early / beforehand', 'avec dix minutes d’avance')],
    ],
  ),
];

export default lessons;
